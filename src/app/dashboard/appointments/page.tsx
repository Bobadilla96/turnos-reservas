'use client';

import { useMemo, useState } from 'react';
import { useBookingStore } from '@/store/booking.store';
import { AppointmentStatus } from '@/types';
import { StatusBadge } from '@/components/ui/status-badge';

const STATUS_FILTERS: Array<'all' | AppointmentStatus> = ['all', 'pending', 'confirmed', 'cancelled', 'completed', 'no_show'];

export default function DashboardAppointmentsPage() {
  const appointments = useBookingStore((state) => state.appointments);
  const professionals = useBookingStore((state) => state.professionals);
  const services = useBookingStore((state) => state.services);
  const updateAppointmentStatus = useBookingStore((state) => state.updateAppointmentStatus);

  const [dateFilter, setDateFilter] = useState('');
  const [professionalFilter, setProfessionalFilter] = useState<'all' | number>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | AppointmentStatus>('all');

  const filtered = useMemo(() => {
    return appointments.filter((appointment) => {
      if (dateFilter && appointment.date !== dateFilter) {
        return false;
      }

      if (professionalFilter !== 'all' && appointment.professionalId !== professionalFilter) {
        return false;
      }

      if (statusFilter !== 'all' && appointment.status !== statusFilter) {
        return false;
      }

      return true;
    });
  }, [appointments, dateFilter, professionalFilter, statusFilter]);

  return (
    <div className="grid gap-4">
      <section className="surface p-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">Turnos</p>
        <h1 className="mt-2 text-2xl font-semibold">Listado operativo</h1>

        <div className="mt-4 grid gap-2 md:grid-cols-3">
          <label className="grid gap-1 text-sm font-semibold text-slate-700">
            Fecha
            <input
              type="date"
              className="rounded-xl border border-slate-300 px-3 py-2"
              value={dateFilter}
              onChange={(event) => setDateFilter(event.target.value)}
            />
          </label>

          <label className="grid gap-1 text-sm font-semibold text-slate-700">
            Profesional
            <select
              className="rounded-xl border border-slate-300 px-3 py-2"
              value={professionalFilter}
              onChange={(event) => {
                const value = event.target.value;
                setProfessionalFilter(value === 'all' ? 'all' : Number(value));
              }}
            >
              <option value="all">Todos</option>
              {professionals.map((professional) => (
                <option key={professional.id} value={professional.id}>
                  {professional.name}
                </option>
              ))}
            </select>
          </label>

          <label className="grid gap-1 text-sm font-semibold text-slate-700">
            Estado
            <select
              className="rounded-xl border border-slate-300 px-3 py-2"
              value={statusFilter}
              onChange={(event) => setStatusFilter(event.target.value as 'all' | AppointmentStatus)}
            >
              {STATUS_FILTERS.map((status) => (
                <option key={status} value={status}>
                  {status === 'all' ? 'Todos' : status}
                </option>
              ))}
            </select>
          </label>
        </div>
      </section>

      <section className="surface overflow-hidden">
        <div className="overflow-x-auto">
          <table className="min-w-full text-sm">
            <thead className="bg-slate-50 text-left text-xs uppercase tracking-[0.16em] text-slate-500">
              <tr>
                <th className="px-3 py-3">Fecha</th>
                <th className="px-3 py-3">Hora</th>
                <th className="px-3 py-3">Paciente</th>
                <th className="px-3 py-3">Servicio</th>
                <th className="px-3 py-3">Profesional</th>
                <th className="px-3 py-3">Estado</th>
                <th className="px-3 py-3">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {filtered.map((appointment) => (
                <tr key={appointment.id} className="border-t border-slate-100">
                  <td className="px-3 py-3">{appointment.date}</td>
                  <td className="px-3 py-3">{appointment.startTime} - {appointment.endTime}</td>
                  <td className="px-3 py-3">{appointment.clientName}</td>
                  <td className="px-3 py-3">{services.find((item) => item.id === appointment.serviceId)?.name ?? '-'}</td>
                  <td className="px-3 py-3">{professionals.find((item) => item.id === appointment.professionalId)?.name ?? '-'}</td>
                  <td className="px-3 py-3"><StatusBadge status={appointment.status} /></td>
                  <td className="px-3 py-3">
                    <div className="flex flex-wrap gap-1">
                      {appointment.status === 'pending' ? (
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(appointment.id, 'confirmed')}
                          className="rounded-lg border border-emerald-300 bg-emerald-50 px-2 py-1 text-xs font-semibold text-emerald-700"
                        >
                          Confirmar
                        </button>
                      ) : null}
                      <button
                        type="button"
                        onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                        className="rounded-lg border border-rose-300 bg-rose-50 px-2 py-1 text-xs font-semibold text-rose-700"
                      >
                        Cancelar
                      </button>
                      <button
                        type="button"
                        onClick={() => updateAppointmentStatus(appointment.id, 'completed')}
                        className="rounded-lg border border-indigo-300 bg-indigo-50 px-2 py-1 text-xs font-semibold text-indigo-700"
                      >
                        Completar
                      </button>
                      <button
                        type="button"
                        onClick={() => updateAppointmentStatus(appointment.id, 'no_show')}
                        className="rounded-lg border border-slate-300 bg-slate-100 px-2 py-1 text-xs font-semibold text-slate-700"
                      >
                        No show
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!filtered.length ? <p className="p-4 text-sm muted">No hay turnos con esos filtros.</p> : null}
      </section>
    </div>
  );
}
