import { CalendarDays, Clock3, Stethoscope, UserRound } from 'lucide-react';
import { BookingSummaryProps } from '@/types';

export function BookingSummary({ service, professional, date, time }: BookingSummaryProps) {
  return (
    <aside className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">Resumen</p>

      <div className="mt-3 grid gap-3 text-sm text-slate-700">
        <p className="inline-flex items-center gap-2"><Stethoscope className="h-4 w-4" /> {service?.name ?? 'Servicio no seleccionado'}</p>
        <p className="inline-flex items-center gap-2"><UserRound className="h-4 w-4" /> {professional?.name ?? 'Profesional no seleccionado'}</p>
        <p className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" /> {date || 'Fecha pendiente'}</p>
        <p className="inline-flex items-center gap-2"><Clock3 className="h-4 w-4" /> {time || 'Hora pendiente'}</p>
      </div>

      {service ? (
        <p className="mt-4 rounded-xl bg-slate-100 px-3 py-2 text-sm font-semibold text-slate-800">
          Precio estimado: Gs. {service.price.toLocaleString('es-PY')}
        </p>
      ) : null}
    </aside>
  );
}
