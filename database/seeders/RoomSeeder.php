<?php

namespace Database\Seeders;

use App\Models\Kost;
use App\Models\Room;
use Illuminate\Database\Seeder;

class RoomSeeder extends Seeder
{
    public function run(): void
    {
        $kost = Kost::first();

        Room::factory()
            ->count(10)
            ->create([
                'kost_id' => $kost->id,
            ]);
    }
}

