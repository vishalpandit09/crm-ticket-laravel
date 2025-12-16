import { useForm, Link } from "@inertiajs/react";
import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";

export default function Create({ users }) {
    const { data, setData, post, errors } = useForm({
        subject: "",
        description: "",
        assigned_to: "",
        attachment: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post("/tickets", { forceFormData: true });
    };

    return (
        <AuthenticatedLayout
            header={<h1 className="text-2xl font-bold">Create Ticket</h1>}
        >
            <div className="p-6">

                <form onSubmit={submit} className="space-y-4">

                    <div>
                        <label>Subject</label>
                        <input
                            type="text"
                            className="border p-2 w-full"
                            value={data.subject}
                            onChange={(e) => setData("subject", e.target.value)}
                        />
                        {errors.subject && (
                            <p className="text-red-500">{errors.subject}</p>
                        )}
                    </div>

                    <div>
                        <label>Description</label>
                        <textarea
                            className="border p-2 w-full"
                            value={data.description}
                            onChange={(e) =>
                                setData("description", e.target.value)
                            }
                        ></textarea>
                        {errors.description && (
                            <p className="text-red-500">
                                {errors.description}
                            </p>
                        )}
                    </div>

                    <div>
                        <label>Attachment</label>
                        <input
                            type="file"
                            className="border p-2 w-full"
                            onChange={(e) =>
                                setData("attachment", e.target.files[0])
                            }
                        />
                    </div>

                    <div>
                        <label>Assign To</label>
                        <select
                            className="border p-2 w-full"
                            value={data.assigned_to}
                            onChange={(e) =>
                                setData("assigned_to", e.target.value)
                            }
                        >
                            <option value="">Select User</option>
                            {users.map((user) => (
                                <option key={user.id} value={user.id}>
                                    {user.name} (#{user.id})
                                </option>
                            ))}
                        </select>
                    </div>

                    <button
                        type="submit"
                        className="px-4 py-2 bg-blue-600 text-white rounded"
                    >
                        Create
                    </button>
                </form>
            </div>
        </AuthenticatedLayout>
    );
}
