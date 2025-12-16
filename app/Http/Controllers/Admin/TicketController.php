<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Ticket;
use App\Models\User;
use Inertia\Inertia;
use Illuminate\Http\Request;

class TicketController extends Controller
{
    public function index()
    {
        return Inertia::render('Admin/Tickets/Index', [
            'tickets' => Ticket::with(['user', 'assignedTo'])->latest()->get(),
        ]);
    }

    public function edit(Ticket $ticket)
    {
        return Inertia::render('Admin/Tickets/Edit', [
            'ticket' => $ticket->load(['user', 'assignedTo']),
            'users' => User::select('id', 'name')->get(),
        ]);
    }

    public function update(Request $request, Ticket $ticket)
    {
        $request->validate([
            'subject' => 'required|string|max:255',
            'description' => 'required|string',
            'assigned_to' => 'nullable|exists:users,id',
            'status' => 'required|string',
        ]);

        $ticket->update($request->only([
            'subject',
            'description',
            'assigned_to',
            'status',
        ]));

        return redirect()->route('admin.tickets')
            ->with('success', 'Ticket updated by admin');
    }

    public function destroy(Ticket $ticket)
    {
        $ticket->delete();

        return back()->with('success', 'Ticket deleted by admin');
    }
}
