<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use Inertia\Inertia;

class UserController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Users/Index', [
            'users' => User::latest()->get(),
        ]);
    }

    public function toggleBlock(User $user)
    {

        if ($user->id === auth()->id()) {
            return back()->withErrors(['error' => 'You cannot block yourself']);
        }

        $user->update([
            'is_blocked' => !$user->is_blocked,
        ]);

        return redirect()->route('admin.users')
            ->with('success', 'User status updated');
    }
}
