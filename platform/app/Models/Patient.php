<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Patient extends Model
{
    use HasFactory;

    protected $fillable = [
        'patient_identifier',
        'medical_notes',
        'ai_analysis_status',
        'ai_reasoning_json',
    ];

    protected function casts(): array
    {
        return [
            'ai_reasoning_json' => 'array',
        ];
    }
}
