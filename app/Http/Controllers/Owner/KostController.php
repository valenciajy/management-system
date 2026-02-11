<?php

namespace App\Http\Controllers\Owner;

use App\Http\Controllers\Controller;
use App\Models\Kost;
use Illuminate\Http\Request;
use Inertia\Inertia;
use App\Models\Tenant;

class KostController extends Controller
{
    public function index()
    {
        $user = request()->user();

        return Inertia::render('Owner/Kost/Index', [
            'kosts' => Kost::where('user_id', $user->id)->get(),
        ]);
    }

    public function create()
    {
        return Inertia::render('Owner/Kost/Create');
    }

    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string',
            'address' => 'required|string',
            'description' => 'nullable|string',
        ]);

        $request->user()->kosts()->create($data);

        return redirect()->route('owner.kosts.index');
    }

public function show(Kost $kost)
{
    // SECURITY: owner can only view their own kost
    abort_if($kost->user_id !== request()->user()->id, 403);

    // Rooms
    $rooms = $kost->rooms()->with('tenant')->get();

    // Stats
    $totalRooms = $rooms->count();

    $activeTenants = $rooms
        ->where('status', 'occupied')
        ->count();
    // dd($activeTenants);

    $monthlyRevenue = $rooms
        ->where('status', 'occupied')
        ->sum('price');

    // Tenant list
    $tenants = Tenant::with(['room', 'user'])
        ->whereHas('room', function ($q) use ($kost) {
            $q->where('kost_id', $kost->id);
        })
        ->get()
        ->map(fn ($tenant) => [
            'id' => $tenant->id,
            'name' => $tenant->user->name,   // 👈 from users table
            'room_number' => $tenant->room->room_number,
            'price' => $tenant->room->price,
        ])
        ->values();

    // dd($tenants);

    return Inertia::render('Owner/Kost/Show', [
        'kost' => $kost->only(['id', 'name', 'address', 'description']),
        'stats' => [
            'totalRooms' => $totalRooms,
            'activeTenants' => $activeTenants,
            'monthlyRevenue' => $monthlyRevenue,
        ],
        'tenants' => $tenants,
    ]);
}
}
