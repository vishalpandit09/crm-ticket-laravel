import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { router, Link } from "@inertiajs/react";

export default function Index({ tickets }) {
    return (
        <AuthenticatedLayout header={<h1 className="text-xl font-bold">Admin – All Tickets</h1>}>
            <div className="p-6">
                <table className="w-full border">
                    <thead>
                        <tr className="bg-gray-100">
                            <th>ID</th>
                            <th>Subject</th>
                            <th>Status</th>
                            <th>Author</th>
                            <th>Assigned</th>
                            <th>Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tickets.map(ticket => (
                            <tr key={ticket.id}>
                                <td>{ticket.id}</td>
                                <td>{ticket.subject}</td>
                                <td>{ticket.status}</td>
                                <td>{ticket.user.name}</td>
                                <td>{ticket.assigned_to?.name ?? ""}</td>
                                <td>
                                    <Link
                                        href={route("admin.tickets.edit", ticket.id)}
                                        className="text-blue-600 mr-2"
                                    >
                                        Edit
                                    </Link>

                                    <button
                                        onClick={() => {
                                            if (confirm("Delete ticket?")) {
                                                router.delete(route("admin.tickets.destroy", ticket.id));
                                            }
                                        }}
                                        className="text-red-600"
                                    >
                                        Delete
                                    </button>
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
