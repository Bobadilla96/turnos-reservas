import clsx from 'clsx';
import { ProfessionalCardProps } from '@/types';

export function ProfessionalCard({ professional, selected = false, onSelect }: ProfessionalCardProps) {
  return (
    <button
      type="button"
      onClick={onSelect}
      className={clsx(
        'w-full rounded-2xl border bg-white p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md',
        selected ? 'border-indigo-500 ring-2 ring-indigo-200' : 'border-slate-200'
      )}
    >
      <div className="flex items-center gap-3">
        <div className="flex h-11 w-11 items-center justify-center rounded-full bg-indigo-600 text-sm font-bold text-white">
          {professional.avatar}
        </div>
        <div>
          <p className="font-semibold text-slate-900">{professional.name}</p>
          <p className="text-sm text-slate-600">{professional.specialty}</p>
        </div>
      </div>
      <p className="mt-3 text-sm text-slate-600">{professional.bio}</p>
    </button>
  );
}
