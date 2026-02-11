import { Link } from "@inertiajs/react";

export default function Show({ kost, stats, tenants }) {
    return (
        <div className="p-6 max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-6 flex justify-between items-start">
            <div>
                <h1 className="text-2xl font-bold">{kost.name}</h1>
                <p className="text-gray-600">{kost.address}</p>
                {kost.description && (
                    <p className="text-sm text-gray-500 mt-2">
                        {kost.description}
                    </p>
                )}
            </div>

            <Link
                href={route("owner.kost.rooms.index", kost.id)}
                className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 transition"
            >
                Manage Rooms
            </Link>
        </div>


            {/* Stats */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
                <div className="border rounded p-4">
                    <p className="text-sm text-gray-500">Total Rooms</p>
                    <p className="text-xl font-semibold">
                        {stats.totalRooms}
                    </p>
                </div>

                <div className="border rounded p-4">
                    <p className="text-sm text-gray-500">Active Tenants</p>
                    <p className="text-xl font-semibold">
                        {stats.activeTenants}
                    </p>
                </div>

                <div className="border rounded p-4">
                    <p className="text-sm text-gray-500">Monthly Revenue</p>
                    <p className="text-xl font-semibold">
                        Rp {stats.monthlyRevenue.toLocaleString("id-ID")}
                    </p>
                </div>
            </div>

            {/* Tenants */}
            <div className="mb-4 flex justify-between items-center">
                <h2 className="text-xl font-semibold">Tenants</h2>
            </div>

            {tenants.length === 0 ? (
                <p className="text-gray-500">
                    Belum ada tenant aktif.
                </p>
            ) : (
                <div className="overflow-x-auto">
                    <table className="w-full border">
                        <thead className="bg-gray-100">
                            <tr>
                                <th className="border px-4 py-2 text-left">
                                    Tenant
                                </th>
                                <th className="border px-4 py-2">
                                    Room
                                </th>
                                <th className="border px-4 py-2">
                                    Status
                                </th>
                                <th className="border px-4 py-2 text-right">
                                    Monthly Price
                                </th>
                            </tr>
                        </thead>
                        <tbody>
                            {tenants.map((tenant) => (
                                <tr key={tenant.id}>
                                    <td className="border px-4 py-2">
                                        {tenant.name}
                                    </td>
                                    <td className="border px-4 py-2 text-center">
                                        {tenant.room_number}
                                    </td>
                                    <td className="border px-4 py-2 text-center">
                                        <span
                                            className={`px-2 py-1 rounded text-sm ${
                                                tenant.status === "active"
                                                    ? "bg-green-100 text-green-700"
                                                    : "bg-gray-100 text-gray-600"
                                            }`}
                                        >
                                            {tenant.status}
                                        </span>
                                    </td>
                                    <td className="border px-4 py-2 text-right">
                                        Rp {tenant.price.toLocaleString("id-ID")}
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
            )}
        </div>
    );
}
