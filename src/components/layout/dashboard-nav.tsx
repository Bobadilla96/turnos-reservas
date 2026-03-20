'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import clsx from 'clsx';
import {
  CalendarDays,
  ClipboardList,
  LayoutDashboard,
  Settings,
  UsersRound
} from 'lucide-react';
import { DashboardNavProps } from '@/types';
import { ThemeToggle } from './theme-toggle';

const LINKS = [
  { href: '/dashboard', label: 'Resumen', icon: LayoutDashboard },
  { href: '/dashboard/calendar', label: 'Calendario', icon: CalendarDays },
  { href: '/dashboard/appointments', label: 'Turnos', icon: ClipboardList },
  { href: '/dashboard/professionals', label: 'Profesionales', icon: UsersRound },
  { href: '/dashboard/settings', label: 'Configuracion', icon: Settings }
];

export function DashboardNav({ onLogout }: DashboardNavProps) {
  const pathname = usePathname();

  return (
    <aside className="rounded-3xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.22em] text-indigo-500">Backoffice</p>
      <h2 className="mt-1 text-lg font-semibold text-slate-900">Turnos y Reservas</h2>

      <nav className="mt-4 grid gap-1.5">
        {LINKS.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href;

          return (
            <Link
              key={item.href}
              href={item.href}
              className={clsx(
                'inline-flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold transition',
                active
                  ? 'bg-indigo-600 text-white'
                  : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900'
              )}
            >
              <Icon className="h-4 w-4" />
              {item.label}
            </Link>
          );
        })}
      </nav>

      <div className="mt-6 grid gap-2">
        <ThemeToggle />
        <button
          type="button"
          onClick={onLogout}
          className="rounded-xl border border-rose-200 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700"
        >
          Cerrar sesion
        </button>
      </div>
    </aside>
  );
}
