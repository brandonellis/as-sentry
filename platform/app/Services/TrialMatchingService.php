<?php
namespace App\Services;

use App\Models\Patient;
use App\Models\PatientTrialAnalysis;
use Google\Auth\ApplicationDefaultCredentials;
use Illuminate\Support\Facades\Http;
use Illuminate\Support\Facades\Log;

class TrialMatchingService
{
    private string $projectId;
    private string $location;
    private string $model;
    private int $maxTokens;
    private string $apiVersion;
    private ClinicalTrialsGovService $ctGov;
    private string $nctId;

    public function __construct(ClinicalTrialsGovService $ctGov)
    {
        $this->projectId  = config('services.vertex.project_id');
        $this->location   = config('services.vertex.location');
        $this->model      = config('services.vertex.model');
        $this->maxTokens  = config('services.vertex.max_tokens');
        $this->apiVersion = config('services.vertex.api_version');
        $this->ctGov      = $ctGov;
        $this->nctId      = config('services.clinical_trials.default_nct_id');
    }

    public function analyze(Patient $patient, ?string $nctId = null): array
    {
        if ($nctId) {
            $this->nctId = $nctId;
        }

        $analysis = PatientTrialAnalysis::updateOrCreate(
            ['patient_id' => $patient->id, 'nct_id' => $this->nctId],
            ['status' => 'processing', 'reasoning_json' => null],
        );

        try {
            $aiResult      = $this->callVertexAI($patient->medical_notes);
            $guardedResult = $this->applyGuardrails($aiResult);

            $metadata               = $this->ctGov->getTrialMetadata($this->nctId);
            $guardedResult['trial'] = [
                'nct_id'  => $metadata['nct_id'],
                'title'   => $metadata['title'],
                'status'  => $metadata['status'],
                'phases'  => $metadata['phases'],
                'sponsor' => $metadata['sponsor'],
                'url'     => "https://clinicaltrials.gov/study/{$metadata['nct_id']}",
            ];

            $status = $guardedResult['is_match_likely'] ? 'eligible' : 'ineligible';

            $analysis->update([
                'status'         => $status,
                'reasoning_json' => $guardedResult,
            ]);

            $patient->update([
                'ai_analysis_status' => $status,
                'ai_reasoning_json'  => $guardedResult,
            ]);

            return $guardedResult;
        } catch (\Exception $e) {
            Log::error('TrialMatchingService failed', [
                'patient_id' => $patient->id,
                'nct_id'     => $this->nctId,
                'error'      => $e->getMessage(),
            ]);

            $analysis->update(['status' => 'pending']);

            throw $e;
        }
    }

    private function callVertexAI(string $medicalNotes): array
    {
        $accessToken = $this->getAccessToken();
        $endpoint    = $this->buildEndpoint();

        $response = Http::withToken($accessToken)
            ->timeout(60)
            ->post($endpoint, [
                'contents'         => [
                    [
                        'role'  => 'user',
                        'parts' => [
                            ['text' => $this->buildPrompt($medicalNotes)],
                        ],
                    ],
                ],
                'generationConfig' => [
                    'maxOutputTokens'  => $this->maxTokens,
                    'temperature'      => 0.1,
                    'responseMimeType' => 'application/json',
                ],
            ]);

        if ($response->failed()) {
            throw new \RuntimeException(
                'Vertex AI request failed: ' . $response->status() . ' — ' . $response->body()
            );
        }

        $body       = $response->json();
        $candidates = $body['candidates'] ?? [];

        if (empty($candidates)) {
            throw new \RuntimeException(
                'Vertex AI returned no candidates. Response: ' . substr(json_encode($body), 0, 500)
            );
        }

        $text = $candidates[0]['content']['parts'][0]['text'] ?? '';

        return $this->parseAIResponse($text);
    }

    private function buildEndpoint(): string
    {
        return sprintf(
            'https://%s-aiplatform.googleapis.com/%s/projects/%s/locations/%s/publishers/google/models/%s:generateContent',
            $this->location,
            $this->apiVersion,
            $this->projectId,
            $this->location,
            $this->model,
        );
    }

    private function getAccessToken(): string
    {
        $credPath = config('services.vertex.credentials_path');
        if ($credPath && ! getenv('GOOGLE_APPLICATION_CREDENTIALS')) {
            putenv("GOOGLE_APPLICATION_CREDENTIALS={$credPath}");
        }

        try {
            $credentials = ApplicationDefaultCredentials::getCredentials('https://www.googleapis.com/auth/cloud-platform');
            $credentials->fetchAuthToken();
            $token = $credentials->getLastReceivedToken();
        } catch (\Exception $e) {
            throw new \RuntimeException(
                'Failed to obtain Google Cloud access token. Ensure ADC is configured. ' . $e->getMessage(),
                0,
                $e
            );
        }

        if (empty($token['access_token'])) {
            throw new \RuntimeException(
                'Google ADC returned an empty access token. Check GOOGLE_APPLICATION_CREDENTIALS.'
            );
        }

        return $token['access_token'];
    }

    private function buildPrompt(string $medicalNotes): string
    {
        $eligibility  = $this->ctGov->getEligibilityFields($this->nctId);
        $metadata     = $this->ctGov->getTrialMetadata($this->nctId);
        $criteriaText = $eligibility['criteria_text'];
        $trialTitle   = $metadata['title'];
        $trialPhases  = implode(' / ', $metadata['phases'] ?? []);
        $trialStatus  = $metadata['status'];
        $minAge       = $eligibility['min_age'] ?? 'Not specified';
        $maxAge       = $eligibility['max_age'] ?? 'Not specified';

        return <<<PROMPT
You are a Clinical Trial Coordinator AI assistant. Your task is to evaluate a patient's medical notes against the eligibility criteria for a clinical trial.

## Trial Information (fetched from ClinicalTrials.gov — {$this->nctId})

- **Title**: {$trialTitle}
- **Phase**: {$trialPhases}
- **Status**: {$trialStatus}
- **Age Range**: {$minAge} – {$maxAge}

## Official Eligibility Criteria:

{$criteriaText}

## Instructions:

Carefully read the medical notes below. Evaluate the patient against the inclusion AND exclusion criteria listed above. Focus on these key dimensions:

1. **Genotype** — Does the patient have the required genetic confirmation?
2. **Age** — Is the patient within the trial's age range ({$minAge} – {$maxAge})?
3. **Medication Stability** — Has the patient been stable on medications (no changes) for the required period?
4. **Ambulation** — Can the patient ambulate independently or with assistance (wheelchair-primary is excluded)?

Also check for any exclusion criteria that would disqualify the patient.

You MUST respond with ONLY a valid JSON object (no markdown, no code fences, no additional text) with this exact structure:

{
  "is_match_likely": <boolean>,
  "extracted_data": {
    "age": <number or null>,
    "genotype": "<string or null>",
    "medication_stability_days": <number or null>,
    "ambulation_status": "<string: 'independent', 'minimal_assistance', 'wheelchair_dependent', or 'unknown'>"
  },
  "reasoning_trace": [
    "Step 1: <your reasoning about genotype>",
    "Step 2: <your reasoning about age>",
    "Step 3: <your reasoning about medication stability>",
    "Step 4: <your reasoning about ambulation>",
    "Step 5: <any exclusion criteria check>"
  ]
}

## Patient Medical Notes:

{$medicalNotes}
PROMPT;
    }

    private function parseAIResponse(string $text): array
    {
        $text = trim($text);

        if (str_starts_with($text, '```')) {
            $text = preg_replace('/^```(?:json)?\s*/i', '', $text);
            $text = preg_replace('/\s*```$/', '', $text);
        }

        $decoded = json_decode($text, true);

        if (json_last_error() !== JSON_ERROR_NONE) {
            throw new \RuntimeException(
                'Failed to parse AI response as JSON: ' . json_last_error_msg() . ' — Raw: ' . substr($text, 0, 500)
            );
        }

        $required = ['is_match_likely', 'extracted_data', 'reasoning_trace'];
        foreach ($required as $key) {
            if (! array_key_exists($key, $decoded)) {
                throw new \RuntimeException("AI response missing required key: {$key}");
            }
        }

        return $decoded;
    }

    /**
     * Deterministic Guardrail — overrides AI decision when hard criteria are violated.
     *
     * Age limits are parsed from the ClinicalTrials.gov eligibility module so they
     * stay in sync with the official trial registration.
     */
    private function applyGuardrails(array $aiResult): array
    {
        $data       = $aiResult['extracted_data'] ?? [];
        $age        = $data['age'] ?? null;
        $genotype   = $data['genotype'] ?? null;
        $ambulation = $data['ambulation_status'] ?? null;
        $overrides  = [];

        $eligibility = $this->ctGov->getEligibilityFields($this->nctId);
        $minAge      = ClinicalTrialsGovService::parseAge($eligibility['min_age'] ?? '');
        $maxAge      = ClinicalTrialsGovService::parseAge($eligibility['max_age'] ?? '');

        if ($age !== null && $minAge !== null && $maxAge !== null && ($age < $minAge || $age > $maxAge)) {
            $overrides[] = "GUARDRAIL OVERRIDE: Age {$age} is outside the required range ({$minAge}–{$maxAge}). Forced to Ineligible.";
        }

        if ($genotype !== null && ! str_contains(strtolower($genotype), 'deletion')) {
            $overrides[] = "GUARDRAIL OVERRIDE: Genotype '{$genotype}' is not 'Deletion'. Forced to Ineligible.";
        }

        if ($ambulation !== null && strtolower($ambulation) === 'wheelchair_dependent') {
            $overrides[] = "GUARDRAIL OVERRIDE: Patient is wheelchair-dependent. Forced to Ineligible.";
        }

        if (! empty($overrides)) {
            $aiResult['is_match_likely']     = false;
            $aiResult['reasoning_trace']     = array_merge($aiResult['reasoning_trace'], $overrides);
            $aiResult['guardrail_triggered'] = true;
        } else {
            $aiResult['guardrail_triggered'] = false;
        }

        return $aiResult;
    }
}
