<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('patients', function (Blueprint $table) {
            $table->id();
            $table->string('patient_identifier')->unique();
            $table->text('medical_notes');
            $table->enum('ai_analysis_status', ['pending', 'processing', 'eligible', 'ineligible', 'reviewed'])
                ->default('pending');
            $table->json('ai_reasoning_json')->nullable();
            $table->timestamps();
            $table->softDeletes();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('patients');
    }
};
