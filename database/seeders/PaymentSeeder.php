<?php

namespace Database\Seeders;

use App\Models\Payment;
use App\Models\Tenant;
use Illuminate\Database\Seeder;
use Carbon\Carbon;

class PaymentSeeder extends Seeder
{
    public function run(): void
    {
        $tenant = Tenant::first();

        collect([0, 1, 2])->each(function ($i) use ($tenant) {
            $month = Carbon::now()->subMonths($i);

            Payment::create([
                'tenant_id' => $tenant->id,
                'amount' => rand(800000, 2000000),
                'payment_month' => $month->format('Y-m'),
                'payment_date' => $month->endOfMonth(),
                'method' => 'transfer',
                'status' => 'paid',
            ]);
        });
    }
}

