import { Link, usePage } from '@inertiajs/react';

export default function AppLayout({ children }) {
  const { auth } = usePage().props;

  return (
    <div className="min-h-screen bg-gray-100">
      <nav className="bg-white shadow p-4 flex justify-between">
        <span className="font-bold">Inertia App</span>

        {auth?.user && (
          <span>Hi, {auth.user.name}</span>
        )}
      </nav>

      <main className="p-6">
        {children}
      </main>
    </div>
  );
}
