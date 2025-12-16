import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { useForm, Link } from "@inertiajs/react";

export default function Edit({ ticket, users, permissions }) {
    const { data, setData, post, errors } = useForm({
        _method: "put",
        subject: ticket.subject,
        description: ticket.description,
        assigned_to: ticket.assigned_to?.id ?? "",
        status: ticket.status,
        attachment: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(`/tickets/${ticket.id}`, {
            forceFormData: true,
        });
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-bold">Edit Ticket</h2>}
        >
            <div className="p-6">

                <Link
                    href="/tickets"
                    className="px-3 py-1 bg-gray-300 rounded"
                >
                    ← Back to Tickets
                </Link>

                <form onSubmit={submit} className="space-y-4 mt-4">

                    
                    {permissions.can_edit_all && (
                        <div>
                            <label>Subject</label>
                            <input
                                type="text"
                                className="border p-2 w-full"
                                value={data.subject}
                                onChange={(e) => setData("subject", e.target.value)}
                            />
                            {errors.subject && <p className="text-red-500">{errors.subject}</p>}
                        </div>
                    )}


                    
                    {permissions.can_edit_all && (
                        <div>
                            <label>Description</label>
                            <textarea
                                className="border p-2 w-full"
                                value={data.description}
                                onChange={(e) => setData("description", e.target.value)}
                            ></textarea>
                            {errors.description && <p className="text-red-500">{errors.description}</p>}
                        </div>
                    )}


                    
                    {permissions.can_edit_all && (
                        <div>
                            <label>Assign To</label>
                            <select
                                className="border p-2 w-full"
                                value={data.assigned_to}
                                onChange={(e) => setData("assigned_to", e.target.value)}
                            >
                                <option value="">Not Assigned</option>
                                {users.map((user) => (
                                    <option key={user.id} value={user.id}>
                                        {user.name} (#{user.id})
                                    </option>
                                ))}
                            </select>
                        </div>
                    )}


            
                    <div>
                        <label>Status</label>
                        <select
                            className="border p-2 w-full"
                            value={data.status}
                            onChange={(e) =>
                                setData("status", e.target.value)
                            }
                        >
                            <option value="open">Open</option>
                            <option value="in_progress">In Progress</option>
                            <option value="completed">Completed</option>
                            <option value="closed">Closed</option>
                        </select>
                    </div>

            
                    {permissions.can_edit_all && (
                        <div>
                            <label>New Attachment (optional)</label>
                            <input
                                type="file"
                                className="border p-2 w-full"
                                onChange={(e) =>
                                    setData("attachment", e.target.files[0])
                                }
                            />
                            
                            {ticket.attachment && (
                                <p className="text-blue-600 mt-1">
                                    Current:{" "}
                                    <a
                                        href={`/storage/${ticket.attachment}`}
                                        target="_blank"
                                    >
                                        View / Download
                                    </a>
                                </p>
                            )}
                        </div>
                    )}


                    <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 text-white rounded"
                    >
                        Update Ticket
                    </button>

                </form>
            </div>
        </AuthenticatedLayout>
    );
}
