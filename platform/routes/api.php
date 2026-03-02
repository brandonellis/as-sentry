<?php

use App\Http\Controllers\PatientController;
use App\Http\Controllers\TrialController;
use Illuminate\Support\Facades\Route;

Route::get('/health', function () {
    return response()->json([
        'status'    => 'ok',
        'message'   => 'AS Sentry Platform API is running',
        'timestamp' => now()->toIso8601String(),
    ]);
});

Route::get('/trials', [TrialController::class, 'index']);

Route::prefix('patients')->group(function () {
    Route::get('/', [PatientController::class, 'index']);
    Route::get('/{patient}', [PatientController::class, 'show']);
    Route::post('/{patient}/analyze', [PatientController::class, 'analyze']);
    Route::post('/{patient}/approve', [PatientController::class, 'approve']);
});
