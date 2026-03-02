<?php
namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class PatientTrialAnalysis extends Model
{
    protected $fillable = [
        'patient_id',
        'nct_id',
        'status',
        'reasoning_json',
    ];

    protected function casts(): array
    {
        return [
            'reasoning_json' => 'array',
        ];
    }

    public function patient(): BelongsTo
    {
        return $this->belongsTo(Patient::class);
    }
}
