import { Link } from "@inertiajs/react";

export default function Index({ kosts }) {
    return (
        <div className="max-w-6xl mx-auto p-6">
            {/* Header */}
            <div className="flex justify-between items-center mb-6">
                <h1 className="text-2xl font-bold">
                    Rumah Kost Saya
                </h1>

                <Link
                    href={route("owner.kosts.create")}
                    className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
                >
                    + Tambah Kost
                </Link>
            </div>

            {/* Kost List */}
            {kosts.length === 0 ? (
                <div className="text-gray-500 text-center py-10">
                    Belum ada rumah kost. Silakan tambah kost baru.
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {kosts.map((kost) => (
                        <Link
                            key={kost.id}
                            href={route("owner.kosts.show", kost.id)}
                            className="border rounded-lg p-4 hover:shadow-md transition"
                        >
                            <h2 className="text-lg font-semibold mb-1">
                                {kost.name}
                            </h2>

                            <p className="text-sm text-gray-600 mb-2">
                                {kost.address}
                            </p>

                            {kost.description && (
                                <p className="text-sm text-gray-500 line-clamp-2">
                                    {kost.description}
                                </p>
                            )}
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
