<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Models\Kost;

class KostFactory extends Factory
{
    protected $model = Kost::class;

    public function definition(): array
    {
        return [
            'name' => 'Kost ' . $this->faker->company,
            'address' => $this->faker->address,
            'description' => $this->faker->sentence,
        ];
    }
}
