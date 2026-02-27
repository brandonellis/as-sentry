<?php
namespace App\Services;

use Illuminate\Support\Facades\Cache;
use Illuminate\Support\Facades\Http;

class ClinicalTrialsGovService
{
    private const API_BASE          = 'https://clinicaltrials.gov/api/v2';
    private const CACHE_TTL_SECONDS = 86400; // 24 hours

    /**
     * Fetch a single study by NCT ID and return its protocol section.
     */
    public function fetchStudy(string $nctId): array
    {
        $cacheKey = "ct_gov_study_{$nctId}";

        return Cache::store('file')->remember($cacheKey, self::CACHE_TTL_SECONDS, function () use ($nctId) {
            $response = Http::timeout(15)
                ->get(self::API_BASE . "/studies/{$nctId}");

            if ($response->failed()) {
                throw new \RuntimeException(
                    "ClinicalTrials.gov API request failed for {$nctId}: "
                    . $response->status() . ' — ' . $response->body()
                );
            }

            return $response->json('protocolSection') ?? [];
        });
    }

    /**
     * Extract the eligibility criteria text from a study.
     */
    public function getEligibilityCriteria(string $nctId): string
    {
        $protocol = $this->fetchStudy($nctId);

        return $protocol['eligibilityModule']['eligibilityCriteria'] ?? '';
    }

    /**
     * Extract structured eligibility fields (age range, sex, etc.).
     */
    public function getEligibilityFields(string $nctId): array
    {
        $protocol = $this->fetchStudy($nctId);
        $module   = $protocol['eligibilityModule'] ?? [];

        return [
            'criteria_text'      => $module['eligibilityCriteria'] ?? '',
            'min_age'            => $module['minimumAge'] ?? null,
            'max_age'            => $module['maximumAge'] ?? null,
            'sex'                => $module['sex'] ?? null,
            'healthy_volunteers' => $module['healthyVolunteers'] ?? false,
        ];
    }

    /**
     * Extract trial metadata (title, phase, status, sponsor).
     */
    public function getTrialMetadata(string $nctId): array
    {
        $protocol = $this->fetchStudy($nctId);

        $identification = $protocol['identificationModule'] ?? [];
        $status         = $protocol['statusModule'] ?? [];
        $design         = $protocol['designModule'] ?? [];
        $description    = $protocol['descriptionModule'] ?? [];

        return [
            'nct_id'         => $identification['nctId'] ?? $nctId,
            'study_id'       => $identification['orgStudyIdInfo']['id'] ?? null,
            'title'          => $identification['briefTitle'] ?? '',
            'official_title' => $identification['officialTitle'] ?? '',
            'sponsor'        => $identification['organization']['fullName'] ?? '',
            'status'         => $status['overallStatus'] ?? '',
            'phases'         => $design['phases'] ?? [],
            'brief_summary'  => $description['briefSummary'] ?? '',
        ];
    }

    /**
     * Parse the age string (e.g., "4 Years") into an integer.
     */
    public static function parseAge(string $ageString): ?int
    {
        if (preg_match('/(\d+)\s*Years?/i', $ageString, $matches)) {
            return (int) $matches[1];
        }

        return null;
    }
}
