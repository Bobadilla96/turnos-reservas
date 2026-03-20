'use client';

import { useMemo } from 'react';
import { useRouter } from 'next/navigation';
import { ChevronRight, ListChecks } from 'lucide-react';
import { BookingSummary } from '@/components/booking-wizard/booking-summary';
import { ProfessionalSelector } from '@/components/booking-wizard/professional-selector';
import { ServiceSelector } from '@/components/booking-wizard/service-selector';
import { SiteHeader } from '@/components/layout/site-header';
import { useBookingStore } from '@/store/booking.store';

export default function BookingStartPage() {
  const router = useRouter();
  const services = useBookingStore((state) => state.services);
  const professionals = useBookingStore((state) => state.professionals);
  const wizard = useBookingStore((state) => state.wizard);
  const setWizard = useBookingStore((state) => state.setWizard);

  const selectedService = useMemo(
    () => services.find((service) => service.id === wizard.serviceId),
    [services, wizard.serviceId]
  );

  const availableProfessionals = useMemo(() => {
    if (!selectedService) {
      return [];
    }

    return professionals.filter((professional) => selectedService.professionalIds.includes(professional.id));
  }, [professionals, selectedService]);

  const selectedProfessional = useMemo(
    () => professionals.find((professional) => professional.id === wizard.professionalId),
    [professionals, wizard.professionalId]
  );

  return (
    <>
      <SiteHeader />
      <main className="page-shell grid gap-4">
        <section className="surface p-5">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-indigo-500">Reserva online</p>
          <h1 className="mt-2 text-2xl font-semibold">Paso 1 y 2: Servicio y profesional</h1>
          <p className="mt-1 text-sm muted">Selecciona el servicio y luego el profesional que deseas reservar.</p>

          <div className="mt-3 inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            <ListChecks className="h-3.5 w-3.5" />
            Flujo: Servicio / Profesional / Fecha y hora / Confirmacion
          </div>
        </section>

        <section className="grid gap-4 xl:grid-cols-[1fr_320px]">
          <div className="grid gap-4">
            <article className="surface p-4">
              <h2 className="text-lg font-semibold">1. Selecciona un servicio</h2>
              <div className="mt-3">
                <ServiceSelector
                  services={services}
                  selectedServiceId={wizard.serviceId}
                  onSelect={(serviceId) =>
                    setWizard({
                      serviceId,
                      professionalId: null,
                      date: '',
                      slotTime: ''
                    })
                  }
                />
              </div>
            </article>

            <article className="surface p-4">
              <h2 className="text-lg font-semibold">2. Selecciona profesional</h2>
              <div className="mt-3">
                <ProfessionalSelector
                  professionals={availableProfessionals}
                  selectedProfessionalId={wizard.professionalId}
                  onSelect={(professionalId) => setWizard({ professionalId })}
                />
              </div>
            </article>
          </div>

          <div className="grid h-fit gap-3 xl:sticky xl:top-24">
            <BookingSummary
              service={selectedService}
              professional={selectedProfessional}
              date={wizard.date}
              time={wizard.slotTime}
            />

            <button
              type="button"
              onClick={() => {
                if (!wizard.professionalId) {
                  return;
                }
                router.push(`/booking/${wizard.professionalId}`);
              }}
              disabled={!wizard.serviceId || !wizard.professionalId}
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2 text-sm font-semibold text-white disabled:cursor-not-allowed disabled:bg-slate-300"
            >
              Continuar a fecha y hora
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </section>
      </main>
    </>
  );
}
