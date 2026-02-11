import { Head, Link, useForm } from "@inertiajs/react";

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        name: "",
        address: "",
        description:"",
    });

    const submit = (e) => {
        e.preventDefault();
        post(route("owner.kosts.store"));
    };

    return (
        <>
            <Head title="Tambah Kost" />

            <div className="max-w-3xl mx-auto">
                <h1 className="text-2xl font-semibold mb-6">
                    Tambah Kost
                </h1>

                <form onSubmit={submit} className="space-y-5">
                    {/* Nama Kost */}
                    <div>
                        <label className="block font-medium mb-1">
                            Nama Kost
                        </label>
                        <input
                            type="text"
                            className="w-full border rounded px-3 py-2"
                            value={data.name}
                            onChange={(e) =>
                                setData("name", e.target.value)
                            }
                        />
                        {errors.name && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.name}
                            </p>
                        )}
                    </div>

                    {/* Alamat */}
                    <div>
                        <label className="block font-medium mb-1">
                            Alamat
                        </label>
                        <textarea
                            className="w-full border rounded px-3 py-2"
                            rows="3"
                            value={data.address}
                            onChange={(e) =>
                                setData("address", e.target.value)
                            }
                        />
                        {errors.address && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.address}
                            </p>
                        )}
                    </div>

                    {/* Deskripsi Kost */}
                    <div>
                        <label className="block font-medium mb-1">
                            Deskripsi
                        </label>
                        <textarea
                            className="w-full border rounded px-3 py-2"
                            rows={4}
                            value={data.description}
                            onChange={(e) => setData("description", e.target.value)}
                            placeholder="Contoh: Kost dekat kampus, lingkungan aman, bebas jam malam, tersedia parkir motor."
                        />
                        {errors.description && (
                            <p className="text-red-500 text-sm mt-1">
                                {errors.description}
                            </p>
                        )}
                    </div>

                    {/* Actions */}
                    <div className="flex gap-3">
                        <button
                            type="submit"
                            disabled={processing}
                            className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:opacity-50"
                        >
                            Simpan
                        </button>

                        {/* <Link
                            href={route("kosts.index")}
                            className="px-4 py-2 border rounded"
                        >
                            Batal
                        </Link> */}
                    </div>
                </form>
            </div>
        </>
    );
}
