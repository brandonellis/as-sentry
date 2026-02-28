<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('patient_trial_analyses', function (Blueprint $table) {
            $table->id();
            $table->foreignId('patient_id')->constrained()->onDelete('cascade');
            $table->string('nct_id', 20)->index();
            $table->enum('status', ['pending', 'processing', 'eligible', 'ineligible', 'reviewed'])
                ->default('pending');
            $table->json('reasoning_json')->nullable();
            $table->timestamps();

            $table->unique(['patient_id', 'nct_id']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('patient_trial_analyses');
    }
};
