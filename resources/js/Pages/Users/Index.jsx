import AppLayout from '@/Layouts/AppLayout';
import { Link } from '@inertiajs/react';

export default function Index({ users }) {
  return (
    <AppLayout>
      <Link href="/users/create" className="text-blue-600">Create User</Link>

      <ul className="mt-4">
        {users.data.map(user => (
          <li key={user.id}>{user.name}</li>
        ))}
      </ul>

      {/* Pagination */}
      <div className="mt-4 flex gap-2">
        {users.links.map(link => (
          <Link
            key={link.label}
            href={link.url ?? ''}
            dangerouslySetInnerHTML={{ __html: link.label }}
            className={`px-2 ${link.active ? 'font-bold' : ''}`}
          />
        ))}
      </div>
    </AppLayout>
  );
}
