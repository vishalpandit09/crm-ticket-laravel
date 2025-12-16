import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { useForm, Link } from "@inertiajs/react";

export default function Edit({ ticket, users }) {
    const { data, setData, put, errors } = useForm({
        subject: ticket.subject,
        description: ticket.description,
        assigned_to: ticket.assignedTo?.id ?? "",
        status: ticket.status,
    });

    const submit = (e) => {
        e.preventDefault();
        put(route("admin.tickets.update", ticket.id));
    };

    return (
        <AuthenticatedLayout header={<h2 className="text-xl font-bold">Edit Ticket (Admin)</h2>}>
            <div className="p-6">
                <Link href={route("admin.tickets")} className="text-blue-600">
                    ← Back
                </Link>

                <form onSubmit={submit} className="space-y-4 mt-4">
                    <div>
                        <label>Subject</label>
                        <input
                            className="border p-2 w-full"
                            value={data.subject}
                            onChange={e => setData("subject", e.target.value)}
                        />
                    </div>

                    <div>
                        <label>Description</label>
                        <textarea
                            className="border p-2 w-full"
                            value={data.description}
                            onChange={e => setData("description", e.target.value)}
                        />
                    </div>

                    <div>
                        <label>Assign To</label>
                        <select
                            className="border p-2 w-full"
                            value={data.assigned_to}
                            onChange={e => setData("assigned_to", e.target.value)}
                        >
                            <option value="">Not Assigned</option>
                            {users.map(user => (
                                <option key={user.id} value={user.id}>
                                    {user.name} (#{user.id})
                                </option>
                            ))}
                        </select>
                    </div>

                    <div>
                        <label>Status</label>
                        <select
                            className="border p-2 w-full"
                            value={data.status}
                            onChange={e => setData("status", e.target.value)}
                        >
                            <option value="open">Open</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="closed">Closed</option>
                        </select>
                    </div>

                    <button className="bg-blue-600 text-white px-4 py-2 rounded">
                        Update Ticket
                    </button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
