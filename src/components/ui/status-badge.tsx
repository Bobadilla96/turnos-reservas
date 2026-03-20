import clsx from 'clsx';
import { AppointmentStatus, StatusBadgeProps } from '@/types';

const LABELS: Record<AppointmentStatus, string> = {
  pending: 'Pendiente',
  confirmed: 'Confirmado',
  cancelled: 'Cancelado',
  completed: 'Completado',
  no_show: 'No show'
};

const COLORS: Record<AppointmentStatus, string> = {
  pending: 'bg-amber-100 text-amber-700 border-amber-200',
  confirmed: 'bg-sky-100 text-sky-700 border-sky-200',
  cancelled: 'bg-rose-100 text-rose-700 border-rose-200',
  completed: 'bg-emerald-100 text-emerald-700 border-emerald-200',
  no_show: 'bg-slate-200 text-slate-700 border-slate-300'
};

export function StatusBadge({ status }: StatusBadgeProps) {
  return (
    <span className={clsx('inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold', COLORS[status])}>
      {LABELS[status]}
    </span>
  );
}
