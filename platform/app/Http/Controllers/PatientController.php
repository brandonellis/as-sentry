<?php
namespace App\Http\Controllers;

use App\Models\Patient;
use App\Services\TrialMatchingService;
use Illuminate\Http\JsonResponse;

class PatientController extends Controller
{
    public function index(): JsonResponse
    {
        $patients = Patient::orderBy('created_at', 'desc')->get();

        return response()->json(['data' => $patients]);
    }

    public function show(Patient $patient): JsonResponse
    {
        return response()->json(['data' => $patient]);
    }

    public function analyze(Patient $patient, TrialMatchingService $service): JsonResponse
    {
        try {
            $result = $service->analyze($patient);

            return response()->json([
                'data'     => $patient->fresh(),
                'analysis' => $result,
            ]);
        } catch (\Exception $e) {
            return response()->json([
                'error'   => 'Analysis failed',
                'message' => $e->getMessage(),
            ], 500);
        }
    }

    public function approve(Patient $patient): JsonResponse
    {
        if ($patient->ai_analysis_status !== 'eligible') {
            return response()->json([
                'error' => 'Only eligible patients can be approved for review.',
            ], 422);
        }

        $patient->update(['ai_analysis_status' => 'reviewed']);

        return response()->json(['data' => $patient->fresh()]);
    }
}
