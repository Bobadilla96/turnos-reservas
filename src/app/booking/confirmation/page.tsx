'use client';

import { FormEvent, useMemo, useState } from 'react';
import Link from 'next/link';
import { format, parse } from 'date-fns';
import { CheckCircle2, CircleArrowLeft } from 'lucide-react';
import { BookingSummary } from '@/components/booking-wizard/booking-summary';
import { SiteHeader } from '@/components/layout/site-header';
import { useBookingStore } from '@/store/booking.store';
import { Appointment, CreatedBooking } from '@/types';

function buildGoogleCalendarUrl(appointment: Appointment, serviceName: string): string {
  const start = parse(`${appointment.date} ${appointment.startTime}`, 'yyyy-MM-dd HH:mm', new Date());
  const end = parse(`${appointment.date} ${appointment.endTime}`, 'yyyy-MM-dd HH:mm', new Date());

  const gStart = format(start, "yyyyMMdd'T'HHmmss");
  const gEnd = format(end, "yyyyMMdd'T'HHmmss");

  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: `Turno - ${serviceName}`,
    dates: `${gStart}/${gEnd}`,
    details: `Reserva confirmada para ${appointment.clientName}`,
    location: 'Centro Salud Viva'
  });

  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}

export default function BookingConfirmationPage() {
  const services = useBookingStore((state) => state.services);
  const professionals = useBookingStore((state) => state.professionals);
  const wizard = useBookingStore((state) => state.wizard);
  const currentUser = useBookingStore((state) => state.currentUser);
  const createAppointment = useBookingStore((state) => state.createAppointment);
  const resetWizard = useBookingStore((state) => state.resetWizard);

  const selectedService = useMemo(
    () => services.find((service) => service.id === wizard.serviceId),
    [services, wizard.serviceId]
  );

  const selectedProfessional = useMemo(
    () => professionals.find((professional) => professional.id === wizard.professionalId),
    [professionals, wizard.professionalId]
  );

  const [name, setName] = useState(wizard.clientName || currentUser?.name || '');
  const [email, setEmail] = useState(wizard.clientEmail || currentUser?.email || '');
  const [phone, setPhone] = useState(wizard.clientPhone || currentUser?.phone || '');
  const [notes, setNotes] = useState(wizard.notes || '');
  const [created, setCreated] = useState<CreatedBooking | null>(null);

  const submit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!selectedService || !selectedProfessional || !wizard.date || !wizard.slotTime) {
      return;
    }

    const appointment = createAppointment({
      professionalId: selectedProfessional.id,
      serviceId: selectedService.id,
      date: wizard.date,
      startTime: wizard.slotTime,
      clientId: currentUser?.id ?? email,
      clientName: name,
      clientEmail: email,
      clientPhone: phone,
      notes,
      status: currentUser?.role === 'client' ? 'pending' : 'confirmed'
    });

    setCreated({
      appointment,
      serviceName: selectedService.name,
      professionalName: selectedProfessional.name
    });
    resetWizard();
  };

  if (created) {
    const calendarUrl = buildGoogleCalendarUrl(created.appointment, created.serviceName);

    return (
      <>
        <SiteHeader />
        <main className="page-shell">
          <section className="surface mx-auto grid max-w-2xl gap-4 p-6 text-center">
            <CheckCircle2 className="mx-auto h-14 w-14 text-emerald-500" />
            <h1 className="text-2xl font-semibold">Turno confirmado</h1>
            <p className="muted">
              {created.appointment.clientName}, tu reserva para {created.serviceName} con {created.professionalName} fue registrada el {created.appointment.date} a las {created.appointment.startTime}.
            </p>
            <div className="flex flex-wrap justify-center gap-2">
              <a
                href={calendarUrl}
                target="_blank"
                rel="noreferrer"
                className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white"
              >
                Agregar a Google Calendar
              </a>
              <Link href="/my-appointments" className="rounded-xl border border-slate-300 px-4 py-2 text-sm font-semibold text-slate-700">
                Ver mis turnos
              </Link>
            </div>
          </section>
        </main>
      </>
    );
  }

  if (!selectedService || !selectedProfessional || !wizard.date || !wizard.slotTime) {
    return (
      <>
        <SiteHeader />
        <main className="page-shell">
          <section className="surface p-5 text-sm muted">
            Faltan datos del flujo de reserva. Vuelve a seleccionar servicio, profesional y horario.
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
          <h1 className="mt-2 text-2xl font-semibold">Paso 4: Confirmar turno</h1>
          <p className="mt-1 text-sm muted">Completa tus datos para finalizar la reserva.</p>
        </section>

        <section className="grid gap-4 xl:grid-cols-[1fr_320px]">
          <form className="surface grid gap-3 p-4" onSubmit={submit}>
            <label className="grid gap-1 text-sm font-semibold text-slate-700">
              Nombre completo
              <input className="rounded-xl border border-slate-300 px-3 py-2" value={name} onChange={(event) => setName(event.target.value)} required />
            </label>
            <label className="grid gap-1 text-sm font-semibold text-slate-700">
              Email
              <input className="rounded-xl border border-slate-300 px-3 py-2" type="email" value={email} onChange={(event) => setEmail(event.target.value)} required />
            </label>
            <label className="grid gap-1 text-sm font-semibold text-slate-700">
              Telefono
              <input className="rounded-xl border border-slate-300 px-3 py-2" value={phone} onChange={(event) => setPhone(event.target.value)} required />
            </label>
            <label className="grid gap-1 text-sm font-semibold text-slate-700">
              Notas (opcional)
              <textarea className="min-h-24 rounded-xl border border-slate-300 px-3 py-2" value={notes} onChange={(event) => setNotes(event.target.value)} />
            </label>

            <div className="flex flex-wrap justify-between gap-2">
              <Link href={`/booking/${selectedProfessional.id}`} className="inline-flex items-center gap-2 rounded-xl border border-slate-300 px-3 py-2 text-sm font-semibold text-slate-700">
                <CircleArrowLeft className="h-4 w-4" />
                Volver
              </Link>
              <button type="submit" className="rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white">
                Confirmar turno
              </button>
            </div>
          </form>

          <BookingSummary
            service={selectedService}
            professional={selectedProfessional}
            date={wizard.date}
            time={wizard.slotTime}
          />
        </section>
      </main>
    </>
  );
}
