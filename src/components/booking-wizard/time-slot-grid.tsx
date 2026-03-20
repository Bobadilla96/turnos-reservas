import clsx from 'clsx';
import { TimeSlotGridProps } from '@/types';

export function TimeSlotGrid({ slots, selectedTime, onSelect }: TimeSlotGridProps) {
  if (!slots.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-500">
        No hay horarios para la fecha elegida.
      </div>
    );
  }

  return (
    <div className="grid gap-2 sm:grid-cols-3 md:grid-cols-4 xl:grid-cols-5">
      {slots.map((slot) => (
        <button
          key={slot.time}
          type="button"
          disabled={!slot.available}
          onClick={() => onSelect(slot.time)}
          className={clsx(
            'rounded-xl border px-3 py-2 text-sm font-semibold transition',
            selectedTime === slot.time
              ? 'border-indigo-600 bg-indigo-600 text-white'
              : slot.available
                ? 'border-slate-300 bg-white text-slate-700 hover:border-indigo-400 hover:text-indigo-700'
                : 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
          )}
        >
          {slot.time}
        </button>
      ))}
    </div>
  );
}
