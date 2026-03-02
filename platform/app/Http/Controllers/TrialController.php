<?php
namespace App\Http\Controllers;

use App\Services\ClinicalTrialsGovService;
use Illuminate\Http\JsonResponse;
use Illuminate\Support\Facades\Log;

class TrialController extends Controller
{
    public function index(ClinicalTrialsGovService $ctGov): JsonResponse
    {
        $condition = config('services.clinical_trials.condition', 'Angelman Syndrome');

        try {
            $trials = $ctGov->searchTrials($condition);

            return response()->json(['data' => $trials]);
        } catch (\Exception $e) {
            Log::error('Failed to fetch trials', [
                'condition' => $condition,
                'error'     => $e->getMessage(),
            ]);

            return response()->json([
                'error'   => 'Failed to fetch trials',
                'message' => 'Unable to retrieve trials at this time. Please try again later.',
            ], 500);
        }
    }
}
