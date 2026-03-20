'use client';

import { useMemo, useState } from 'react';
import { AppointmentCard } from '@/components/appointment-card';
import { AppointmentCalendar } from '@/components/calendar/appointment-calendar';
import { useBookingStore } from '@/store/booking.store';
import { AppointmentStatus, CalendarEventItem } from '@/types';

const STATUS_COLORS: Record<AppointmentStatus, string> = {
  confirmed: '#2563eb',
  pending: '#f59e0b',
  cancelled: '#ef4444',
  completed: '#16a34a',
  no_show: '#64748b'
};

export default function DashboardCalendarPage() {
  const appointments = useBookingStore((state) => state.appointments);
  const professionals = useBookingStore((state) => state.professionals);
  const services = useBookingStore((state) => state.services);
  const createAppointment = useBookingStore((state) => state.createAppointment);
  const currentUser = useBookingStore((state) => state.currentUser);

  const [professionalFilter, setProfessionalFilter] = useState<'all' | number>('all');
  const [selectedAppointmentId, setSelectedAppointmentId] = useState<number | null>(null);

  const filteredAppointments = useMemo(() => {
    if (professionalFilter === 'all') {
      return appointments;
    }

    return appointments.filter((appointment) => appointment.professionalId === professionalFilter);
  }, [appointments, professionalFilter]);

  const events: CalendarEventItem[] = useMemo(
    () =>
      filteredAppointments.map((appointment) => {
        const color = STATUS_COLORS[appointment.status];
        const service = services.find((item) => item.id === appointment.serviceId);

        return {
          id: String(appointment.id),
          title: `${service?.name ?? 'Turno'} - ${appointment.clientName}`,
          start: `${appointment.date}T${appointment.startTime}:00`,
          end: `${appointment.date}T${appointment.endTime}:00`,
          backgroundColor: color,
          borderColor: color,
          textColor: '#ffffff'
        };
      }),
    [filteredAppointments, services]
  );

  const selectedAppointment = appointments.find((appointment) => appointment.id === selectedAppointmentId) ?? null;

  return (
    <div className="grid gap-4">
      <section className="surface p-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">Calendario</p>
        <h1 className="mt-2 text-2xl font-semibold">Vista semanal y diaria</h1>

        <div className="mt-3 flex flex-wrap items-center gap-2">
          <label className="text-sm font-semibold text-slate-700">Filtrar profesional</label>
          <select
            value={professionalFilter}
            onChange={(event) => {
              const value = event.target.value;
              setProfessionalFilter(value === 'all' ? 'all' : Number(value));
            }}
            className="rounded-xl border border-slate-300 px-3 py-2 text-sm"
          >
            <option value="all">Todos</option>
            {professionals.map((professional) => (
              <option key={professional.id} value={professional.id}>
                {professional.name}
              </option>
            ))}
          </select>
        </div>
      </section>

      <section className="grid gap-4 xl:grid-cols-[1fr_340px]">
        <AppointmentCalendar
          events={events}
          onEventClick={(appointmentId) => setSelectedAppointmentId(appointmentId)}
          onDateSelect={
            currentUser?.role === 'admin' || currentUser?.role === 'staff'
              ? ({ date, startTime }) => {
                  const targetProfessionalId =
                    professionalFilter === 'all' ? professionals[0]?.id : professionalFilter;
                  const serviceId = services[0]?.id;

                  if (!targetProfessionalId || !serviceId || !currentUser) {
                    return;
                  }

                  createAppointment({
                    professionalId: targetProfessionalId,
                    serviceId,
                    date,
                    startTime,
                    clientId: currentUser.id,
                    clientName: currentUser.name,
                    clientEmail: currentUser.email,
                    clientPhone: currentUser.phone,
                    status: 'pending',
                    notes: 'Creado desde calendario'
                  });
                }
              : undefined
          }
        />

        <div className="grid h-fit gap-3">
          <p className="text-sm font-semibold text-slate-700">Detalle de turno</p>
          {selectedAppointment ? (
            <AppointmentCard
              appointment={selectedAppointment}
              professional={professionals.find((item) => item.id === selectedAppointment.professionalId)}
              service={services.find((item) => item.id === selectedAppointment.serviceId)}
            />
          ) : (
            <p className="surface p-4 text-sm muted">Haz clic en un evento para ver su detalle.</p>
          )}
        </div>
      </section>
    </div>
  );
}
