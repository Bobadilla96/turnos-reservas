'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import { ThemeToggle } from './theme-toggle';

const LINKS = [
  { href: '/', label: 'Inicio' },
  { href: '/booking', label: 'Reservar' },
  { href: '/my-appointments', label: 'Mis turnos' },
  { href: '/dashboard', label: 'Dashboard' }
];

export function SiteHeader() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200/80 bg-white/90 backdrop-blur">
      <div className="mx-auto flex w-full max-w-7xl items-center gap-3 px-4 py-3">
        <Link href="/" className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-3 py-1 text-sm font-bold text-white">
          SV
          <span className="font-semibold">Salud Viva</span>
        </Link>

        <nav className="ml-2 hidden gap-1 md:flex">
          {LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'rounded-lg px-3 py-2 text-sm font-semibold transition',
                pathname === item.href ? 'bg-indigo-50 text-indigo-700' : 'text-slate-600 hover:bg-slate-100'
              )}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="ml-auto">
          <ThemeToggle />
        </div>
      </div>
    </header>
  );
}
