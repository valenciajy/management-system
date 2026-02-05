<?php

namespace Database\Factories;

use App\Models\Room;
use Illuminate\Database\Eloquent\Factories\Factory;

class RoomFactory extends Factory
{
    protected $model = Room::class;

    public function definition(): array
    {
        return [
            'room_number' => $this->faker->unique()->bothify('A##'),
            'price' => $this->faker->numberBetween(800000, 2000000),
            'status' => 'available',
        ];
    }
}
