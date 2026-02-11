import { Link } from '@inertiajs/react';

export default function Index({ kost, rooms, stats }) {
    return (
        <div className="p-6 max-w-6xl mx-auto">
            {/* Header */}
            <div className="mb-6">
                <Link
                    href={route('owner.kosts.show', kost.id)}
                    className="text-sm text-blue-600 hover:underline"
                >
                    ← Back to Kost
                </Link>

                <h1 className="text-2xl font-bold mt-2">
                    Rooms — {kost.name}
                </h1>
                <p className="text-gray-600">{kost.address}</p>
            </div>

            {/* Stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
                <div className="border rounded p-4">
                    <p className="text-sm text-gray-500">Total Rooms</p>
                    <p className="text-xl font-bold">{stats.totalRooms}</p>
                </div>

                <div className="border rounded p-4">
                    <p className="text-sm text-gray-500">Occupied</p>
                    <p className="text-xl font-bold">{stats.occupiedRooms}</p>
                </div>

                <div className="border rounded p-4">
                    <p className="text-sm text-gray-500">Monthly Revenue</p>
                    <p className="text-xl font-bold">
                        Rp {stats.monthlyRevenue.toLocaleString('id-ID')}
                    </p>
                </div>
            </div>

            {/* Actions */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Room List</h2>

                <Link
                    href={route('owner.kost.rooms.create', kost.id)}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    + Add Room
                </Link>
            </div>

            {/* Room List */}
            <div className="space-y-3">
                {rooms.length === 0 && (
                    <p className="text-gray-500">No rooms yet.</p>
                )}

                {rooms.map(room => (
                    <div
                        key={room.id}
                        className="border rounded p-4 flex justify-between items-center"
                    >
                        <div>
                            <p className="font-semibold">
                                Room {room.room_number}
                            </p>

                            <p className="text-sm text-gray-600">
                                Price: Rp {room.price.toLocaleString('id-ID')}
                            </p>

                            {room.tenant ? (
                                <p className="text-sm text-green-600">
                                    Occupied by {room.tenant.user.name}
                                </p>
                            ) : (
                                <p className="text-sm text-gray-400">
                                    Vacant
                                </p>
                            )}
                        </div>

                        <div className="flex gap-2">
                            <Link
                                href={route('owner.kost.rooms.show', room.id)}
                                className="text-blue-600 text-sm hover:underline"
                            >
                                View
                            </Link>

                            {!room.tenant && (
                                <Link
                                    href={route('owner.tenants.create', room.id)}
                                    className="text-green-600 text-sm hover:underline"
                                >
                                    Add Tenant
                                </Link>
                            )}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    );
}
