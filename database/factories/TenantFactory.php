<?php

namespace Database\Factories;

use App\Models\Tenant;
use Illuminate\Database\Eloquent\Factories\Factory;

class TenantFactory extends Factory
{
    protected $model = Tenant::class;

    public function definition(): array
    {
        return [
            'phone' => $this->faker->phoneNumber,
            'move_in_date' => now()->subMonths(2),
            'move_out_date' => null,
        ];
    }
}

