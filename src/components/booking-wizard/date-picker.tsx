import clsx from 'clsx';
import { addDays, format } from 'date-fns';
import { DatePickerProps } from '@/types';

export function DatePicker({ value, onChange, availableDates }: DatePickerProps) {
  const nextSeven = Array.from({ length: 7 }, (_, index) => {
    const date = format(addDays(new Date(), index), 'yyyy-MM-dd');
    return {
      date,
      label: format(addDays(new Date(), index), 'dd MMM')
    };
  });

  return (
    <div className="grid gap-3">
      <label className="grid gap-1 text-sm font-semibold text-slate-700">
        Fecha
        <input
          type="date"
          className="rounded-xl border border-slate-300 px-3 py-2"
          value={value}
          onChange={(event) => onChange(event.target.value)}
        />
      </label>

      <div className="grid gap-2 sm:grid-cols-4 lg:grid-cols-7">
        {nextSeven.map((item) => {
          const available = availableDates.includes(item.date);
          const selected = value === item.date;

          return (
            <button
              key={item.date}
              type="button"
              disabled={!available}
              onClick={() => onChange(item.date)}
              className={clsx(
                'rounded-xl border px-2 py-2 text-sm transition',
                selected
                  ? 'border-indigo-500 bg-indigo-50 text-indigo-700'
                  : available
                    ? 'border-emerald-300 bg-emerald-50 text-emerald-700 hover:bg-emerald-100'
                    : 'cursor-not-allowed border-slate-200 bg-slate-100 text-slate-400'
              )}
            >
              {item.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
