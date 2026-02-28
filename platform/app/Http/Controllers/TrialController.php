<?php
namespace App\Http\Controllers;

use App\Services\ClinicalTrialsGovService;
use Illuminate\Http\JsonResponse;

class TrialController extends Controller
{
    public function index(ClinicalTrialsGovService $ctGov): JsonResponse
    {
        $condition = config('services.clinical_trials.condition', 'Angelman Syndrome');

        try {
            $trials = $ctGov->searchTrials($condition);

            return response()->json(['data' => $trials]);
        } catch (\Exception $e) {
            return response()->json([
                'error'   => 'Failed to fetch trials',
                'message' => $e->getMessage(),
            ], 500);
        }
    }
}
