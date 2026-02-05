<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('payments', function (Blueprint $table) {
            $table->id();
            $table->foreignId('tenant_id')
                ->constrained('tenants')
                ->cascadeOnDelete();
            $table->decimal('amount', 12, 2);
            $table->string('payment_month'); // e.g. 2026-01
            $table->date('payment_date')->nullable();
            $table->enum('method', ['cash', 'transfer', 'ewallet']);
            $table->enum('status', ['paid', 'unpaid', 'late'])
                ->default('unpaid');
            $table->timestamps();

            $table->unique(['tenant_id', 'payment_month']);
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('payments');
    }
};
