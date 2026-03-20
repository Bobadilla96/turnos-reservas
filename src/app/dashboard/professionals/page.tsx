'use client';

import { useMemo, useState } from 'react';
import { DayOfWeek } from '@/types';
import { ProfessionalCard } from '@/components/professional-card';
import { useBookingStore } from '@/store/booking.store';

const DAYS: DayOfWeek[] = ['mon', 'tue', 'wed', 'thu', 'fri', 'sat', 'sun'];

export default function ProfessionalsPage() {
  const professionals = useBookingStore((state) => state.professionals);
  const updateProfessionalSchedule = useBookingStore((state) => state.updateProfessionalSchedule);
  const toggleProfessionalBlockedDate = useBookingStore((state) => state.toggleProfessionalBlockedDate);

  const [selectedProfessionalId, setSelectedProfessionalId] = useState<number>(professionals[0]?.id ?? 0);
  const [selectedDay, setSelectedDay] = useState<DayOfWeek>('mon');
  const [start, setStart] = useState('09:00');
  const [end, setEnd] = useState('12:00');
  const [blockedDate, setBlockedDate] = useState('');

  const professional = useMemo(
    () => professionals.find((item) => item.id === selectedProfessionalId),
    [professionals, selectedProfessionalId]
  );

  if (!professional) {
    return null;
  }

  const dayRanges = professional.schedule[selectedDay] ?? [];

  return (
    <div className="grid gap-4">
      <section className="surface p-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">Profesionales</p>
        <h1 className="mt-2 text-2xl font-semibold">Gestion de horarios y bloqueos</h1>
      </section>

      <section className="grid gap-4 lg:grid-cols-[1fr_360px]">
        <article className="surface p-4">
          <h2 className="text-lg font-semibold">Equipo</h2>
          <div className="mt-3 grid gap-3 md:grid-cols-2">
            {professionals.map((item) => (
              <ProfessionalCard
                key={item.id}
                professional={item}
                selected={item.id === selectedProfessionalId}
                onSelect={() => setSelectedProfessionalId(item.id)}
              />
            ))}
          </div>
        </article>

        <article className="surface grid h-fit gap-4 p-4">
          <h2 className="text-lg font-semibold">Editar agenda</h2>

          <label className="grid gap-1 text-sm font-semibold text-slate-700">
            Dia
            <select className="rounded-xl border border-slate-300 px-3 py-2" value={selectedDay} onChange={(event) => setSelectedDay(event.target.value as DayOfWeek)}>
              {DAYS.map((day) => (
                <option key={day} value={day}>{day}</option>
              ))}
            </select>
          </label>

          <div className="grid gap-2 sm:grid-cols-2">
            <label className="grid gap-1 text-sm font-semibold text-slate-700">
              Inicio
              <input type="time" className="rounded-xl border border-slate-300 px-3 py-2" value={start} onChange={(event) => setStart(event.target.value)} />
            </label>
            <label className="grid gap-1 text-sm font-semibold text-slate-700">
              Fin
              <input type="time" className="rounded-xl border border-slate-300 px-3 py-2" value={end} onChange={(event) => setEnd(event.target.value)} />
            </label>
          </div>

          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              className="rounded-xl bg-indigo-600 px-3 py-2 text-sm font-semibold text-white"
              onClick={() => {
                updateProfessionalSchedule(selectedProfessionalId, selectedDay, [...dayRanges, { start, end }]);
              }}
            >
              Agregar rango
            </button>
            <button
              type="button"
              className="rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700"
              onClick={() => updateProfessionalSchedule(selectedProfessionalId, selectedDay, [])}
            >
              Limpiar dia
            </button>
          </div>

          <div className="rounded-xl bg-slate-50 p-3">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Rangos actuales ({selectedDay})</p>
            <ul className="mt-2 grid gap-1 text-sm text-slate-700">
              {dayRanges.length ? dayRanges.map((range, index) => <li key={`${range.start}-${range.end}-${index}`}>{range.start} - {range.end}</li>) : <li>Sin horarios cargados</li>}
            </ul>
          </div>

          <div className="grid gap-2 border-t border-slate-200 pt-3">
            <label className="grid gap-1 text-sm font-semibold text-slate-700">
              Bloquear fecha especifica
              <input type="date" className="rounded-xl border border-slate-300 px-3 py-2" value={blockedDate} onChange={(event) => setBlockedDate(event.target.value)} />
            </label>
            <button
              type="button"
              className="rounded-xl border border-rose-300 bg-rose-50 px-3 py-2 text-sm font-semibold text-rose-700"
              onClick={() => {
                if (!blockedDate) {
                  return;
                }
                toggleProfessionalBlockedDate(selectedProfessionalId, blockedDate);
              }}
            >
              Alternar bloqueo
            </button>

            <div className="rounded-xl bg-slate-50 p-3 text-sm">
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-slate-500">Fechas bloqueadas</p>
              <p className="mt-1 text-slate-700">{professional.blockedDates?.length ? professional.blockedDates.join(', ') : 'Sin fechas bloqueadas'}</p>
            </div>
          </div>
        </article>
      </section>
    </div>
  );
}
