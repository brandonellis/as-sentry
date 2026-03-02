<?php
namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\PatientTrialAnalysis;
use App\Services\TrialMatchingService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Log;

class PatientController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $nctId    = $request->query('nct_id');
        $patients = Patient::orderBy('created_at', 'desc')->get();

        if ($nctId) {
            $analyses = PatientTrialAnalysis::where('nct_id', $nctId)
                ->whereIn('patient_id', $patients->pluck('id'))
                ->get()
                ->keyBy('patient_id');

            $patients = $patients->map(function ($patient) use ($analyses) {
                $analysis = $analyses->get($patient->id);

                $patient->ai_analysis_status = $analysis ? $analysis->status : 'pending';
                $patient->ai_reasoning_json  = $analysis ? $analysis->reasoning_json : null;

                return $patient;
            });
        }

        return response()->json(['data' => $patients]);
    }

    public function show(Request $request, Patient $patient): JsonResponse
    {
        $nctId = $request->query('nct_id');

        if ($nctId) {
            $analysis                    = $patient->analysisForTrial($nctId);
            $patient->ai_analysis_status = $analysis ? $analysis->status : 'pending';
            $patient->ai_reasoning_json  = $analysis ? $analysis->reasoning_json : null;
        }

        return response()->json(['data' => $patient]);
    }

    public function analyze(Request $request, Patient $patient, TrialMatchingService $service): JsonResponse
    {
        try {
            $nctId  = $request->input('nct_id');
            $result = $service->analyze($patient, $nctId);

            $patient->refresh();

            if ($nctId) {
                $analysis                    = $patient->analysisForTrial($nctId);
                $patient->ai_analysis_status = $analysis ? $analysis->status : 'pending';
                $patient->ai_reasoning_json  = $analysis ? $analysis->reasoning_json : null;
            }

            return response()->json([
                'data'     => $patient,
                'analysis' => $result,
            ]);
        } catch (\Exception $e) {
            Log::error('Patient analysis failed', [
                'patient_id' => $patient->id,
                'nct_id'     => $nctId,
                'error'      => $e->getMessage(),
            ]);

            return response()->json([
                'error'   => 'Analysis failed',
                'message' => 'An error occurred during analysis. Please try again.',
            ], 500);
        }
    }

    public function approve(Request $request, Patient $patient): JsonResponse
    {
        $nctId = $request->input('nct_id');

        if (! $nctId) {
            return response()->json([
                'error' => 'Trial NCT ID is required for approval.',
            ], 422);
        }

        $analysis = $patient->analysisForTrial($nctId);

        if (! $analysis || $analysis->status !== 'eligible') {
            return response()->json([
                'error' => 'Only eligible patients can be approved for review.',
            ], 422);
        }

        $analysis->update(['status' => 'reviewed']);
        $patient->ai_analysis_status = 'reviewed';

        return response()->json(['data' => $patient]);
    }
}
