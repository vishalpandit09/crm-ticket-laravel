<?php

use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;
use App\Http\Controllers\TicketController;
use App\Http\Controllers\Admin\UserController;
use App\Http\Controllers\Admin\TicketController as AdminTicketController;



Route::get('/', function () {
    return redirect() -> route('login');
});

Route::get('/dashboard', function () {
    return Inertia::render('Dashboard');
})->middleware(['auth', 'verified'])->name('dashboard');

Route::middleware(['auth', 'blocked'])->group(function () {

    Route::get('/tickets', [\App\Http\Controllers\TicketController::class, 'index'])
        ->name('tickets.index');

    Route::resource('tickets', \App\Http\Controllers\TicketController::class)
        ->except(['index']);

    
    Route::get('/dashboard', fn () => Inertia::render('Dashboard'))
        ->name('dashboard');

});

Route::middleware(['auth', 'blocked', 'admin'])
    ->prefix('admin')
    ->name('admin.')
    ->group(function () {

        Route::get('/users', [UserController::class, 'index'])
            ->name('users');

        Route::post('/users/{user}/toggle-block', [UserController::class, 'toggleBlock'])
            ->name('users.toggle');
    });

Route::middleware(['auth', 'blocked', 'admin'])
    ->prefix('admin')
    ->group(function () {

        Route::get('/tickets', [AdminTicketController::class, 'index'])
            ->name('admin.tickets');

        Route::get('/tickets/{ticket}/edit', [AdminTicketController::class, 'edit'])
            ->name('admin.tickets.edit');

        Route::put('/tickets/{ticket}', [AdminTicketController::class, 'update'])
            ->name('admin.tickets.update');

        Route::delete('/tickets/{ticket}', [AdminTicketController::class, 'destroy'])
            ->name('admin.tickets.destroy');
    });


Route::post('/logout', function () {
    Auth::logout();
    request()->session()->invalidate();
    request()->session()->regenerateToken();
    return redirect('/');
})->name('logout');



require __DIR__.'/auth.php';
