'use client';

import { useMemo } from 'react';
import Link from 'next/link';
import { format } from 'date-fns';
import { CalendarCheck2, Clock4, ListTodo, TriangleAlert } from 'lucide-react';
import { AppointmentCard } from '@/components/appointment-card';
import { useBookingStore } from '@/store/booking.store';

function StatCard({ title, value, icon }: { title: string; value: number; icon: React.ReactNode }) {
  return (
    <article className="surface p-4">
      <div className="flex items-center justify-between gap-3">
        <p className="text-sm font-semibold text-slate-600">{title}</p>
        <span className="text-indigo-600">{icon}</span>
      </div>
      <p className="mt-2 text-2xl font-bold text-slate-900">{value}</p>
    </article>
  );
}

export default function DashboardHomePage() {
  const appointments = useBookingStore((state) => state.appointments);
  const professionals = useBookingStore((state) => state.professionals);
  const services = useBookingStore((state) => state.services);

  const today = format(new Date(), 'yyyy-MM-dd');

  const todayAppointments = useMemo(
    () => appointments.filter((appointment) => appointment.date === today),
    [appointments, today]
  );

  const pending = todayAppointments.filter((appointment) => appointment.status === 'pending').length;
  const confirmed = todayAppointments.filter((appointment) => appointment.status === 'confirmed').length;
  const cancelled = todayAppointments.filter((appointment) => appointment.status === 'cancelled').length;

  return (
    <div className="grid gap-4">
      <section className="surface p-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">Dashboard</p>
        <h1 className="mt-2 text-2xl font-semibold">Resumen del dia</h1>
        <p className="mt-1 text-sm muted">Vista rapida del estado operativo de turnos.</p>
      </section>

      <section className="grid gap-3 md:grid-cols-2 xl:grid-cols-4">
        <StatCard title="Turnos hoy" value={todayAppointments.length} icon={<CalendarCheck2 className="h-5 w-5" />} />
        <StatCard title="Pendientes" value={pending} icon={<Clock4 className="h-5 w-5" />} />
        <StatCard title="Confirmados" value={confirmed} icon={<ListTodo className="h-5 w-5" />} />
        <StatCard title="Cancelados" value={cancelled} icon={<TriangleAlert className="h-5 w-5" />} />
      </section>

      <section className="surface p-4">
        <div className="flex items-center justify-between gap-3">
          <h2 className="text-lg font-semibold">Turnos de hoy</h2>
          <Link href="/dashboard/appointments" className="text-sm font-semibold text-indigo-700">
            Ver todos
          </Link>
        </div>

        <div className="mt-4 grid gap-3 md:grid-cols-2">
          {todayAppointments.length ? (
            todayAppointments.slice(0, 6).map((appointment) => (
              <AppointmentCard
                key={appointment.id}
                appointment={appointment}
                professional={professionals.find((item) => item.id === appointment.professionalId)}
                service={services.find((item) => item.id === appointment.serviceId)}
              />
            ))
          ) : (
            <p className="rounded-xl border border-dashed border-slate-300 p-5 text-sm muted">No hay turnos para hoy.</p>
          )}
        </div>
      </section>
    </div>
  );
}
