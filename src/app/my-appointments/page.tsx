'use client';

import { useEffect, useMemo } from 'react';
import { isAfter, parse } from 'date-fns';
import { useRouter } from 'next/navigation';
import { AppointmentCard } from '@/components/appointment-card';
import { SiteHeader } from '@/components/layout/site-header';
import { canCancelByPolicy } from '@/lib/date-helpers';
import { getCurrentUser } from '@/lib/auth';
import { useBookingStore } from '@/store/booking.store';

function isUpcoming(date: string, time: string): boolean {
  const slot = parse(`${date} ${time}`, 'yyyy-MM-dd HH:mm', new Date());
  return isAfter(slot, new Date());
}

export default function MyAppointmentsPage() {
  const router = useRouter();

  const appointments = useBookingStore((state) => state.appointments);
  const services = useBookingStore((state) => state.services);
  const professionals = useBookingStore((state) => state.professionals);
  const settings = useBookingStore((state) => state.settings);
  const currentUser = useBookingStore((state) => state.currentUser);
  const setCurrentUser = useBookingStore((state) => state.setCurrentUser);
  const updateAppointmentStatus = useBookingStore((state) => state.updateAppointmentStatus);
  const setWizard = useBookingStore((state) => state.setWizard);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);

    if (!user) {
      router.replace('/login?from=/my-appointments');
    }
  }, [router, setCurrentUser]);

  const mine = useMemo(() => {
    if (!currentUser) {
      return [];
    }

    return appointments
      .filter(
        (appointment) =>
          appointment.clientId === currentUser.id || appointment.clientEmail === currentUser.email
      )
      .sort((a, b) => `${b.date} ${b.startTime}`.localeCompare(`${a.date} ${a.startTime}`));
  }, [appointments, currentUser]);

  const upcoming = mine.filter((appointment) => isUpcoming(appointment.date, appointment.startTime));
  const past = mine.filter((appointment) => !isUpcoming(appointment.date, appointment.startTime));

  return (
    <>
      <SiteHeader />
      <main className="page-shell grid gap-4">
        <section className="surface p-5">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">Cliente</p>
          <h1 className="mt-2 text-2xl font-semibold">Mis turnos</h1>
          <p className="mt-1 text-sm muted">Puedes cancelar con minimo {settings.cancellationHours}h de anticipacion.</p>
        </section>

        <section className="grid gap-4">
          <article className="surface p-4">
            <h2 className="text-lg font-semibold">Proximos</h2>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {upcoming.length ? (
                upcoming.map((appointment) => {
                  const canCancel = canCancelByPolicy(
                    appointment.date,
                    appointment.startTime,
                    settings.cancellationHours
                  );

                  return (
                    <div key={appointment.id} className="grid gap-2">
                      <AppointmentCard
                        appointment={appointment}
                        professional={professionals.find((item) => item.id === appointment.professionalId)}
                        service={services.find((item) => item.id === appointment.serviceId)}
                      />

                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          disabled={!canCancel || appointment.status === 'cancelled'}
                          onClick={() => updateAppointmentStatus(appointment.id, 'cancelled')}
                          className="rounded-lg border border-rose-300 bg-rose-50 px-2.5 py-1.5 text-xs font-semibold text-rose-700 disabled:cursor-not-allowed disabled:opacity-60"
                        >
                          Cancelar
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            updateAppointmentStatus(appointment.id, 'cancelled');
                            setWizard({
                              serviceId: appointment.serviceId,
                              professionalId: appointment.professionalId,
                              date: '',
                              slotTime: ''
                            });
                            router.push(`/booking/${appointment.professionalId}`);
                          }}
                          className="rounded-lg border border-indigo-300 bg-indigo-50 px-2.5 py-1.5 text-xs font-semibold text-indigo-700"
                        >
                          Reagendar
                        </button>
                      </div>
                    </div>
                  );
                })
              ) : (
                <p className="text-sm muted">No tienes turnos proximos.</p>
              )}
            </div>
          </article>

          <article className="surface p-4">
            <h2 className="text-lg font-semibold">Historial</h2>
            <div className="mt-3 grid gap-3 md:grid-cols-2">
              {past.length ? (
                past.map((appointment) => (
                  <AppointmentCard
                    key={appointment.id}
                    appointment={appointment}
                    professional={professionals.find((item) => item.id === appointment.professionalId)}
                    service={services.find((item) => item.id === appointment.serviceId)}
                  />
                ))
              ) : (
                <p className="text-sm muted">Aun no hay turnos anteriores.</p>
              )}
            </div>
          </article>
        </section>
      </main>
    </>
  );
}
