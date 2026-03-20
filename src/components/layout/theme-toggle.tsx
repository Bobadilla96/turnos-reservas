'use client';

import { Moon, Sun } from 'lucide-react';
import { useEffect, useState } from 'react';

function initialTheme(): boolean {
  if (typeof window === 'undefined') {
    return false;
  }

  return window.localStorage.getItem('turnos_theme') === 'dark';
}

export function ThemeToggle() {
  const [dark, setDark] = useState<boolean>(initialTheme);

  useEffect(() => {
    document.documentElement.classList.toggle('dark', dark);
    localStorage.setItem('turnos_theme', dark ? 'dark' : 'light');
  }, [dark]);

  return (
    <button
      type="button"
      className="inline-flex items-center gap-2 rounded-xl border border-slate-300 bg-white px-3 py-2 text-sm font-semibold text-slate-700"
      onClick={() => setDark((current) => !current)}
    >
      {dark ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
      {dark ? 'Claro' : 'Oscuro'}
    </button>
  );
}
