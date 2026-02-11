import { Button } from '@headlessui/react';
import { Link } from '@inertiajs/react';

export default function Dashboard({ totalRooms, occupiedRooms, monthlyIncome, kosts }) {
    return (
        <div className="p-6">
            <h1 className="text-2xl font-bold mb-6">Owner Dashboard</h1>
            
            <Link
                href={route("logout")}
                method="post"
                as="button"
                className="bg-red-600 text-white px-4 py-2 rounded hover:bg-red-700 transition"
            >
                Log Out
            </Link>


            <div className="grid grid-cols-3 gap-4 mb-8">
                <div>Total Rooms: {totalRooms}</div>
                <div>Occupied: {occupiedRooms}</div>
                <div>Income: Rp {monthlyIncome}</div>
            </div>

            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-semibold">Rumah Kost</h2>
                <Link
                    href={route('owner.kosts.create')}
                    className="bg-blue-600 text-white px-4 py-2 rounded"
                >
                    + Add Kost
                </Link>
            </div>

            <ul className="space-y-2">
                {kosts.map(kost => (
                    <li key={kost.id} className="border p-4 rounded">
                        <Link
                            href={route('owner.kosts.show', kost.id)}
                            className="font-semibold text-blue-600"
                        >
                            {kost.name}
                        </Link>
                        <p className="text-sm text-gray-600">{kost.address}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}
