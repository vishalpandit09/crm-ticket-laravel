import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { Link } from "@inertiajs/react";

export default function Show({ ticket }) {
    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-bold">Ticket Details</h2>}
        >
            <div className="p-6 space-y-4">

                <Link
                    href="/tickets"
                    className="px-3 py-1 bg-gray-300 rounded"
                >
                    ← Back to Tickets
                </Link>

                <div className="bg-white shadow p-4 rounded">
                    <h3 className="text-lg font-bold">{ticket.subject}</h3>

                    <p className="text-gray-700 mt-2">{ticket.description}</p>

                    <div className="mt-4">
                        <strong>Status:</strong> {ticket.status}
                    </div>

                    <div className="mt-2">
                        <strong>Author:</strong> {ticket.user.name}
                    </div>
                    <div className="mt-2 ">
                        <strong>Author Id:</strong> {ticket.user.id}
                    </div>

                    <div className="mt-2">
                        <strong>Assigned To:</strong>{" "}
                        {ticket.assigned_to
                            ? `${ticket.assigned_to.name}`
                            : "Not assigned"}
                    </div>
                    <div className="mt-2">
                        <strong>Assignee Id:</strong>{" "}
                        {ticket.assigned_to
                            ? `${ticket.assigned_to.id}`
                            : "Not assigned"}
                    </div>
                    

                    <div className="mt-4">
                        <strong>Attachment:</strong>{" "}
                        {ticket.attachment ? (
                            <a
                                href={`/storage/${ticket.attachment}`}
                                target="_blank"
                                className="text-blue-600"
                            >
                                View / Download
                            </a>
                        ) : (
                            "None"
                        )}
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}
