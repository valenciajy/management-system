<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;
use App\Http\Controllers\Owner\DashboardController;
use App\Http\Controllers\Owner\KostController;
use App\Http\Controllers\Owner\RoomController;

Route::get('/', function () {
    return redirect()->route('dashboard');
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');

    Route::get('/users', [UserController::class, 'index'])->name('users.index');
    Route::get('/users/create', [UserController::class, 'create']);
    Route::post('/users', [UserController::class, 'store']);

});

Route::middleware(['auth', 'role:owner'])
    ->prefix('owner')
    ->name('owner.')
    ->group(function () {

        Route::get('/dashboard', [DashboardController::class, 'index'])
            ->name('dashboard');

        // Route::get('/kosts', [KostController::class, 'index'])
        //     ->name('kosts.index');

        Route::get('/kosts/create', [KostController::class, 'create'])
            ->name('kosts.create');

        Route::post('/kosts', [KostController::class, 'store'])
            ->name('kosts.store');

        Route::get('/kosts/{kost}', [KostController::class, 'show'])
            ->name('kosts.show');

        // Rooms under a kost ✅
        Route::get('/kosts/{kost}/rooms', [RoomController::class, 'index'])
            ->name('kost.rooms.index');

        Route::get('/kosts/{kost}/rooms/create', [RoomController::class, 'create'])
            ->name('kost.rooms.create');

        Route::post('/kosts/{kost}/rooms', [RoomController::class, 'store'])
            ->name('kost.rooms.store');

        Route::get('/kosts/{kost}/rooms/{room}/edit', [RoomController::class, 'edit'])
            ->name('kost.rooms.edit');

        Route::put('/kosts/{kost}/rooms/{room}', [RoomController::class, 'update'])
            ->name('kost.rooms.update');

        Route::delete('/kosts/{kost}/rooms/{room}', [RoomController::class, 'destroy'])
            ->name('kost.rooms.destroy');

            
    });




require __DIR__.'/auth.php';
