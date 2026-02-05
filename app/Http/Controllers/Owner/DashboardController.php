<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\Room;
use App\Models\Payment;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function index()
    {
        $user = request()->user();

        $roomsQuery = Room::whereHas('kost', fn ($q) =>
            $q->where('user_id', $user->id)
        );

        return Inertia::render('Owner/Dashboard', [
            'totalRooms' => $roomsQuery->count(),
            'occupiedRooms' => (clone $roomsQuery)->where('status', 'occupied')->count(),
            'monthlyIncome' => Payment::whereHas('tenant.room.kost', fn ($q) =>
                $q->where('user_id', $user->id)
            )->where('status', 'paid')->sum('amount'),
        ]);
    }
}
