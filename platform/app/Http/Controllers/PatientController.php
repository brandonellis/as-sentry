<?php
namespace App\Http\Controllers;

use App\Models\Patient;
use App\Models\PatientTrialAnalysis;
use App\Services\TrialMatchingService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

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
            return response()->json([
                'error'   => 'Analysis failed',
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function approve(Request $request, Patient $patient): JsonResponse
    {
        $nctId = $request->input('nct_id');

        if ($nctId) {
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

        if ($patient->ai_analysis_status !== 'eligible') {
            return response()->json([
                'error' => 'Only eligible patients can be approved for review.',
            ], 422);
        }

        $patient->update(['ai_analysis_status' => 'reviewed']);

        return response()->json(['data' => $patient->fresh()]);
    }
}
