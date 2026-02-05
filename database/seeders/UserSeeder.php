<?php

namespace Database\Seeders;

use App\Models\User;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Owner Kost',
            'email' => 'owner@kost.test',
            'password' => Hash::make('password'),
            'role' => 'owner',
        ]);

        User::create([
            'name' => 'Tenant One',
            'email' => 'tenant@kost.test',
            'password' => Hash::make('password'),
            'role' => 'tenant',
        ]);
    }
}
