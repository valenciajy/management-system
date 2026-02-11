<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\Kost;
use App\Models\Room;
use Illuminate\Http\Request;
use Inertia\Inertia;

class RoomController extends Controller
{
    /**
     * List rooms for a kost
     */
    public function index(Kost $kost)
    {
        abort_if($kost->user_id !== request()->user()->id, 403);

        $rooms = $kost->rooms()
            ->with('tenant.user') // ✅ hasOne tenant
            ->get();

        return Inertia::render('Owner/Kost/Rooms/Index', [
            'kost' => $kost,
            'rooms' => $rooms,
            'stats' => [
                'totalRooms' => $rooms->count(),
                'occupiedRooms' => $rooms->filter(fn ($r) => $r->tenant)->count(),
                'monthlyRevenue' => $rooms
                    ->filter(fn ($r) => $r->tenant)
                    ->sum('price'),
            ],
        ]);
    }

    /**
     * Show create room form
     */
    public function create(Kost $kost)
    {
        abort_if($kost->user_id !== request()->user()->id, 403);

        return Inertia::render('Owner/Kost/Rooms/Create', [
            'kost' => $kost,
        ]);
    }

    /**
     * Store a new room
     */
    public function store(Request $request, Kost $kost)
    {
        abort_if($kost->user_id !== request()->user()->id, 403);

        $validated = $request->validate([
            'room_number' => 'required|string|max:50',
            'price' => 'required|numeric|min:0',
        ]);

        $kost->rooms()->create([
            'room_number' => $validated['room_number'],
            'price' => $validated['price'],
            'status' => 'available',
        ]);

        return redirect()
            ->route('owner.rooms.index', $kost->id)
            ->with('success', 'Room created successfully');
    }

    /**
     * Show edit room form
     */
    public function edit(Kost $kost, Room $room)
    {
        abort_if(
            $kost->user_id !== request()->user()->id ||
            $room->kost_id !== $kost->id,
            403
        );

        return Inertia::render('Owner/Kost/Rooms/Edit', [
            'kost' => $kost,
            'room' => $room,
        ]);
    }

    /**
     * Update room
     */
    public function update(Request $request, Kost $kost, Room $room)
    {
        abort_if(
            $kost->user_id !== request()->user()->id ||
            $room->kost_id !== $kost->id,
            403
        );

        $validated = $request->validate([
            'room_number' => 'required|string|max:50',
            'price' => 'required|numeric|min:0',
            'status' => 'required|in:available,occupied',
        ]);

        $room->update($validated);

        return redirect()
            ->route('owner.rooms.index', $kost->id)
            ->with('success', 'Room updated successfully');
    }

    /**
     * Delete room
     */
    public function destroy(Kost $kost, Room $room)
    {
        abort_if(
            $kost->user_id !== request()->user()->id ||
            $room->kost_id !== $kost->id,
            403
        );

        // Optional safety: prevent deleting occupied room
        if ($room->tenant) {
            return back()->withErrors([
                'room' => 'Cannot delete a room with an active tenant.',
            ]);
        }

        $room->delete();

        return back()->with('success', 'Room deleted successfully');
    }
}
