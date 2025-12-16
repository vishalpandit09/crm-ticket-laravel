<?php

namespace App\Http\Controllers;

use App\Models\Ticket;
use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Inertia\Inertia;

class TicketController extends Controller
{
    public function index()
    {
        $user = auth()->user();

        $tickets = Ticket::with(['user', 'assignedTo'])
            ->when(!$user->isAdmin(), function ($query) use ($user) {
                $query->where('user_id', $user->id)
                    ->orWhere('assigned_to', $user->id);
            })
            ->latest()
            ->get();

        return Inertia::render('Tickets/Index', [
            'tickets' => $tickets,
        ]);
    }



    public function create()
    {
        $users = User::select('id', 'name')->get();

        return Inertia::render('Tickets/Create', [
            'users' => $users,
        ]);
    }

    public function store(Request $request)
    {
        $request->validate([
            'subject'     => 'required|string|max:255',
            'description' => 'required|string',
            'attachment'  => 'nullable|file|mimes:jpg,jpeg,png,pdf,doc,docx',
        ]);

        $filePath = null;

        if ($request->hasFile('attachment')) {
            $filePath = $request->file('attachment')->store('tickets', 'public');
        }

        Ticket::create([
            'user_id'     => Auth::id(),
            'assigned_to' => $request->assigned_to,
            'subject'     => $request->subject,
            'description' => $request->description,
            'attachment'  => $filePath,
        ]);

        return redirect()->route('tickets.index')
            ->with('success', 'Ticket Created Successfully!');
    }

    public function show(Ticket $ticket)
    {
        $user = auth()->user();

        if (
            !$user->isAdmin() &&
            $ticket->user_id !== $user->id &&
            $ticket->assigned_to !== $user->id
        ) {
            abort(403, 'Unauthorized');
        }

        return Inertia::render('Tickets/Show', [
            'ticket' => $ticket->load(['user', 'assignedTo']),
        ]);
    }



    public function edit(Ticket $ticket)
    {
        $user = auth()->user();

        if (
            $user->id !== $ticket->user_id &&
            $user->id !== $ticket->assigned_to &&
            $user->role !== 'admin'
        ) {
            abort(403, 'Unauthorized');
        }

        $permissions = [
            'can_edit_all' => $user->id === $ticket->user_id || $user->role === 'admin',
            'can_update_status_only' => $user->id === $ticket->assigned_to,
        ];

        return Inertia::render('Tickets/Edit', [
            'ticket' => $ticket->load(['user', 'assignedTo']),
            'users' => User::select('id', 'name')->get(),
            'permissions' => $permissions,
        ]);
    }


    public function update(Request $request, Ticket $ticket)
    {
        $user = auth()->user();

        
        if ($user->id === $ticket->user_id || $user->role === 'admin') {

            $request->validate([
                'subject'     => 'required|string|max:255',
                'description' => 'required|string',
                'assigned_to' => 'nullable|exists:users,id',
                'status'      => 'required|string',
                'attachment'  => 'nullable|file|mimes:jpg,jpeg,png,pdf,doc,docx',
            ]);

            $filePath = $ticket->attachment;

            if ($request->hasFile('attachment')) {
                $filePath = $request->file('attachment')->store('tickets', 'public');
            }

            $ticket->update([
                'subject'     => $request->subject,
                'description' => $request->description,
                'assigned_to' => $request->assigned_to,
                'status'      => $request->status,
                'attachment'  => $filePath,
            ]);
        }

        
        elseif ($user->id === $ticket->assigned_to) {
            $request->validate([
                'status' => 'required|string',
            ]);

            $ticket->update([
                'status' => $request->status,
            ]);
        }

        else {
            abort(403, 'Unauthorized');
        }

        return redirect()->route('tickets.index')
            ->with('success', 'Ticket Updated Successfully!');
    }

    public function destroy(Ticket $ticket)
    {
        $user = auth()->user();

        if (!$user->isAdmin() && $ticket->user_id !== $user->id) {
            abort(403);
        }

        $ticket->delete();

        return redirect()->route('tickets.index')
            ->with('success', 'Ticket Deleted Successfully!');
    }

}
