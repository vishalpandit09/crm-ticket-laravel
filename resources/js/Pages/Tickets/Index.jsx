import { Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Index({ tickets }) {
    console.log(tickets);
    return (
        <AuthenticatedLayout
            header={<h1 className="text-2xl font-bold">Tickets</h1>}
        >
            <div className="p-6">
                <div className="flex justify-between items-center mb-4">
                    <h1 className="text-2xl font-bold">Tickets</h1>

                    <Link
                        href="/tickets/create"
                        className="px-4 py-2 bg-blue-600 text-white rounded"
                    >
                        Create Ticket
                    </Link>
                </div>

                <table className="w-full border-collapse border border-gray-300">
                    <thead>
                        <tr className="bg-gray-100">
                            <th className="border p-2">ID</th>
                            <th className="border p-2">Subject</th>
                            <th className="border p-2">Attachment</th>
                            <th className="border p-2">Status</th>
                            <th className="border p-2">Author</th>
                            <th className="border p-2">Assigned To</th>
                            <th className="border p-2">Actions</th>
                        </tr>
                    </thead>
                    <tbody>
                        {tickets.length === 0 ? (
                            <tr>
                                <td colSpan="7" className="border p-2 text-center">
                                    No tickets found
                                </td>
                            </tr>
                        ) : (
                            tickets.map((ticket) => (
                                <tr key={ticket.id}>
                                    <td className="border p-2">{ticket.id}</td>
                                    <td className="border p-2">{ticket.subject}</td>
                                    <td className="border p-2">
                                        {ticket.attachment ? (
                                            <a
                                                href={`/storage/${ticket.attachment}`}
                                                target="_blank"
                                                className="text-blue-600"
                                            >
                                                View
                                            </a>
                                        ) : (
                                            "None"
                                        )}
                                    </td>
                                    <td className="border p-2">{ticket.status}</td>
                                    <td className="border p-2">
                                        {ticket.user?.name} 
                                    </td>
                                    <td className="border p-2">
                                        
                                        {ticket.assigned_to
                                            ? `${ticket.assigned_to.name}`
                                            : "Not assigned"}
                                    </td>
                                    <td className="border p-2">
                                        <Link
                                            href={`/tickets/${ticket.id}/edit`}
                                            className="text-blue-600 mr-2"
                                        >
                                            Edit
                                        </Link>
                                        <Link
                                            href={`/tickets/${ticket.id}`}
                                            className="text-green-600"
                                        >
                                            View
                                        </Link>
                                    </td>
                                </tr>
                            ))
                        )}
                    </tbody>
                </table>
            </div>
        </AuthenticatedLayout>
    );
}
