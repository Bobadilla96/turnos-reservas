import { CalendarDays, Clock4, UserRound } from 'lucide-react';
import { AppointmentCardProps } from '@/types';
import { StatusBadge } from './ui/status-badge';

export function AppointmentCard({ appointment, professional, service }: AppointmentCardProps) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-base font-semibold text-slate-900">{service?.name ?? 'Servicio'}</p>
          <p className="text-sm text-slate-600">{professional?.name ?? 'Profesional'}</p>
        </div>
        <StatusBadge status={appointment.status} />
      </div>

      <div className="mt-4 grid gap-2 text-sm text-slate-600 sm:grid-cols-2">
        <p className="inline-flex items-center gap-2"><CalendarDays className="h-4 w-4" /> {appointment.date}</p>
        <p className="inline-flex items-center gap-2"><Clock4 className="h-4 w-4" /> {appointment.startTime} - {appointment.endTime}</p>
        <p className="inline-flex items-center gap-2 sm:col-span-2"><UserRound className="h-4 w-4" /> {appointment.clientName}</p>
      </div>
    </article>
  );
}
