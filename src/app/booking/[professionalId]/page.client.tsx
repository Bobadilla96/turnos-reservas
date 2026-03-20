'use client';

import { useMemo } from 'react';
import { addDays, format } from 'date-fns';
import { useRouter } from 'next/navigation';
import { ArrowLeft, ChevronRight } from 'lucide-react';
import { BookingSummary } from '@/components/booking-wizard/booking-summary';
import { DatePicker } from '@/components/booking-wizard/date-picker';
import { TimeSlotGrid } from '@/components/booking-wizard/time-slot-grid';
import { SiteHeader } from '@/components/layout/site-header';
import { getAvailableDates, getAvailableSlots } from '@/lib/availability';
import { useBookingStore } from '@/store/booking.store';

type BookingDatePageClientProps = {
  professionalId: string;
};

export function BookingDatePageClient({ professionalId: professionalIdParam }: BookingDatePageClientProps) {
  const router = useRouter();

  const services = useBookingStore((state) => state.services);
  const professionals = useBookingStore((state) => state.professionals);
  const appointments = useBookingStore((state) => state.appointments);
  const wizard = useBookingStore((state) => state.wizard);
  const setWizard = useBookingStore((state) => state.setWizard);

  const professionalId = Number(professionalIdParam);
  const professional = professionals.find((item) => item.id === professionalId);
  const service = services.find((item) => item.id === wizard.serviceId);

  const selectedDate = wizard.date || format(new Date(), 'yyyy-MM-dd');

  const professionalAppointments = useMemo(
    () => appointments.filter((item) => item.professionalId === professionalId),
    [appointments, professionalId]
  );

  const availableDates = useMemo(() => {
    if (!professional || !service) {
      return [];
    }

    const from = format(new Date(), 'yyyy-MM-dd');
    const to = format(addDays(new Date(), 30), 'yyyy-MM-dd');

    return getAvailableDates(professional, from, to, service.duration, professionalAppointments);
  }, [professional, service, professionalAppointments]);

  const slots = useMemo(() => {
    if (!professional || !service) {
      return [];
    }

    return getAvailableSlots(professional, selectedDate, service.duration, professionalAppointments);
  }, [professional, selectedDate, service, professionalAppointments]);

  if (!professional || !service) {
    return (
      <>
        <SiteHeader />
        <main className="page-shell">
          <section className="surface p-6 text-sm muted">
            Debes seleccionar servicio y profesional antes de elegir fecha y hora.
          </section>
        </main>
      </>
    );
  }

  return (
    <>
      <SiteHeader />
      <main className="page-shell grid gap-4">
        <section className="surface p-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-indigo-500">Reserva online</p>
          <h1 className="mt-2 text-2xl font-semibold">Paso 3: Selecciona fecha y hora</h1>
          <p className="mt-1 text-sm muted">Las fechas en verde tienen al menos un slot libre.</p>
        </section>

        <section className="grid gap-4 xl:grid-cols-[1fr_320px]">
          <article className="surface grid gap-4 p-4">
            <DatePicker
              value={selectedDate}
              availableDates={availableDates}
              onChange={(date) => setWizard({ date, slotTime: '' })}
            />

            <div>
              <p className="mb-2 text-sm font-semibold text-slate-700">Horarios disponibles</p>
              <TimeSlotGrid
                slots={slots}
                selectedTime={wizard.slotTime}
                onSelect={(slotTime) =>
                  setWizard({
                    professionalId,
                    date: selectedDate,
                    slotTime
                  })
                }
              />
            </div>

            <div className="flex flex-wrap justify-between gap-2">
              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700"
                onClick={() => router.push('/booking')}
              >
                <ArrowLeft className="h-4 w-4" />
                Volver
              </button>

              <button
                type="button"
                className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-3 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
                disabled={!wizard.slotTime || !wizard.date}
                onClick={() => router.push('/booking/confirmation')}
              >
                Continuar
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </article>

          <div className="h-fit xl:sticky xl:top-24">
            <BookingSummary
              service={service}
              professional={professional}
              date={wizard.date}
              time={wizard.slotTime}
            />
          </div>
        </section>
      </main>
    </>
  );
}
