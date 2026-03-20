'use client';

import { FormEvent, useMemo, useState } from 'react';
import { useRouter } from 'next/navigation';
import { SiteHeader } from '@/components/layout/site-header';
import { getDemoUsers, login } from '@/lib/auth';
import { useBookingStore } from '@/store/booking.store';

export default function LoginPage() {
  const router = useRouter();
  const setCurrentUser = useBookingStore((state) => state.setCurrentUser);

  const users = useMemo(() => getDemoUsers(), []);

  const [email, setEmail] = useState(users[0]?.email ?? '');
  const [password, setPassword] = useState('demo123');
  const [error, setError] = useState('');

  const onSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const result = login(email, password);

    if (!result.ok || !result.user) {
      setError(result.message);
      return;
    }

    setCurrentUser(result.user);

    const from =
      typeof window !== 'undefined'
        ? new URLSearchParams(window.location.search).get('from')
        : null;

    if (from) {
      router.push(from);
      return;
    }

    router.push(result.user.role === 'client' ? '/my-appointments' : '/dashboard');
  };

  return (
    <>
      <SiteHeader />
      <main className="page-shell flex items-center justify-center">
        <section className="surface grid w-full max-w-4xl overflow-hidden md:grid-cols-[1.05fr_0.95fr]">
          <aside className="bg-gradient-to-br from-slate-900 via-indigo-900 to-cyan-700 p-8 text-white">
            <p className="text-xs font-bold uppercase tracking-[0.24em] text-indigo-200">Acceso Seguro</p>
            <h1 className="mt-2 text-3xl font-bold">Gestiona reservas y disponibilidad en tiempo real.</h1>
            <p className="mt-3 text-sm text-indigo-100">
              Usa un perfil demo para explorar los roles: administrador, staff y cliente.
            </p>
          </aside>

          <div className="p-6 md:p-8">
            <p className="text-xs font-bold uppercase tracking-[0.22em] text-indigo-500">Login</p>
            <h2 className="mt-1 text-2xl font-semibold text-slate-900">Iniciar sesion</h2>

            <div className="mt-4 grid gap-2 sm:grid-cols-3">
              {users.map((user) => (
                <button
                  key={user.id}
                  type="button"
                  className="rounded-xl border border-slate-200 bg-white px-3 py-2 text-sm font-semibold text-slate-700"
                  onClick={() => {
                    setEmail(user.email);
                    setPassword('demo123');
                  }}
                >
                  {user.role}
                </button>
              ))}
            </div>

            <form className="mt-4 grid gap-3" onSubmit={onSubmit}>
              <label className="grid gap-1 text-sm font-semibold text-slate-700">
                Email
                <input
                  type="email"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2"
                />
              </label>

              <label className="grid gap-1 text-sm font-semibold text-slate-700">
                Password
                <input
                  type="password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="rounded-xl border border-slate-300 px-3 py-2"
                />
              </label>

              {error ? <p className="text-sm font-semibold text-rose-600">{error}</p> : null}

              <button type="submit" className="rounded-xl bg-indigo-600 px-3 py-2 text-sm font-semibold text-white">
                Entrar
              </button>
            </form>

            <p className="mt-4 rounded-xl bg-slate-100 px-3 py-2 text-xs text-slate-600">
              Credencial demo: password <strong>demo123</strong>
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
