<?php

namespace Database\Seeders;

use App\Models\Room;
use App\Models\Tenant;
use App\Models\User;
use Illuminate\Database\Seeder;

class TenantSeeder extends Seeder
{
    public function run(): void
    {
        $tenantUser = User::where('role', 'tenant')->first();
        $room = Room::where('status', 'available')->first();

        Tenant::factory()->create([
            'user_id' => $tenantUser->id,
            'room_id' => $room->id,
        ]);

        $room->update(['status' => 'occupied']);
    }
}

