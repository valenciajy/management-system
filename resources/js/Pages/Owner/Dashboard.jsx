import { Head } from '@inertiajs/react';

export default function Dashboard({ totalRooms, occupiedRooms, monthlyIncome }) {
    return (
        <div className="p-6">
            <Head title="Owner Dashboard" />

            <h1 className="text-2xl font-bold mb-4">Owner Dashboard</h1>

            <ul className="space-y-2">
                <li>Total Rooms: {totalRooms}</li>
                <li>Occupied Rooms: {occupiedRooms}</li>
                <li>Monthly Income: Rp {monthlyIncome}</li>
            </ul>
        </div>
    );
}
