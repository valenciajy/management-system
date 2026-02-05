import AppLayout from '@/Layouts/AppLayout';
import { useForm } from '@inertiajs/react';

export default function Create() {
  const { data, setData, post, errors } = useForm({
    name: '',
    email: '',
    password: '',
  });

  function submit(e) {
    e.preventDefault();
    post('/users');
  }

  return (
    <AppLayout>
      <form onSubmit={submit} className="space-y-4 max-w-md">
        <input
          placeholder="Name"
          onChange={e => setData('name', e.target.value)}
        />
        {errors.name && <div>{errors.name}</div>}

        <input
          placeholder="Email"
          onChange={e => setData('email', e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          onChange={e => setData('password', e.target.value)}
        />

        <button className="bg-blue-600 text-white px-4 py-2">
          Save
        </button>
      </form>
    </AppLayout>
  );
}
