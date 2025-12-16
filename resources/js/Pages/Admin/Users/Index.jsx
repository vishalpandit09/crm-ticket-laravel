import AuthenticatedLayout from "@/Layouts/AuthenticatedLayout";
import { router, usePage } from "@inertiajs/react";

export default function Index({ users }) {
    const { flash, errors } = usePage().props;

    const toggleBlock = (userId) => {
        if (!confirm("Are you sure?")) return;

        router.post(route("admin.users.toggle", userId));
    };

    return (
        <AuthenticatedLayout
            header={<h2 className="text-xl font-bold">Manage Users</h2>}
        >
            <div className="p-6">

                {flash?.success && (
                    <div className="mb-4 text-green-600">{flash.success}</div>
                )}

                {errors?.error && (
                    <div className="mb-4 text-red-600">{errors.error}</div>
                )}

                <table className="w-full border border-gray-300">
                    <thead className="bg-gray-100">
                        <tr>
                            <th className="border p-2">ID</th>
                            <th className="border p-2">Name</th>
                            <th className="border p-2">Email</th>
                            <th className="border p-2">Role</th>
                            <th className="border p-2">Status</th>
                            <th className="border p-2">Action</th>
                        </tr>
                    </thead>
                    <tbody>
                        {users.map((user) => (
                            <tr key={user.id}>
                                <td className="border p-2">{user.id}</td>
                                <td className="border p-2">{user.name}</td>
                                <td className="border p-2">{user.email}</td>
                                <td className="border p-2 capitalize">{user.role}</td>
                                <td className="border p-2">
                                    {user.is_blocked ? (
                                        <span className="text-red-600 font-semibold">
                                            Blocked
                                        </span>
                                    ) : (
                                        <span className="text-green-600 font-semibold">
                                            Active
                                        </span>
                                    )}
                                </td>
                                <td className="border p-2">
                                    <button
                                        onClick={() => router.post(route("admin.users.toggle", user.id))}
                                        className={`px-3 py-1 rounded text-white ${
                                            user.is_blocked
                                                ? "bg-green-600"
                                                : "bg-red-600"
                                        }`}
                                    >
                                        {user.is_blocked ? "Unblock" : "Block"}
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
