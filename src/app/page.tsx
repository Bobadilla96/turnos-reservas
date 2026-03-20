import Link from 'next/link';
import { ArrowRight, CalendarClock, Stethoscope, UserRound } from 'lucide-react';
import { SiteHeader } from '@/components/layout/site-header';
import { MOCK_SERVICES } from '@/data/services';

export default function HomePage() {
  return (
    <>
      <SiteHeader />
      <main className="page-shell grid gap-6">
        <section className="overflow-hidden rounded-[1.25rem] border border-indigo-400/30 bg-gradient-to-br from-indigo-700 via-indigo-600 to-cyan-600 px-6 py-10 text-white shadow-xl md:px-10">
          <p className="text-xs font-bold uppercase tracking-[0.25em] text-indigo-100">Proyecto 09</p>
          <h1 className="mt-2 max-w-3xl text-3xl font-bold md:text-5xl">
            Plataforma de turnos online para clinicas, consultorios y centros de salud.
          </h1>
          <p className="mt-4 max-w-2xl text-indigo-100">
            Reserva en 4 pasos, disponibilidad en tiempo real por profesional y panel de gestion con calendario operativo.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/booking" className="inline-flex items-center gap-2 rounded-xl bg-white px-4 py-2 text-sm font-semibold text-indigo-700">
              Reservar turno
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link href="/login" className="inline-flex items-center gap-2 rounded-xl border border-indigo-100/80 bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20">
              Ingresar al dashboard
            </Link>
          </div>
        </section>

        <section className="grid gap-4 md:grid-cols-3">
          <article className="surface p-4">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800"><CalendarClock className="h-4 w-4 text-indigo-600" /> Disponibilidad inteligente</p>
            <p className="mt-2 text-sm muted">Slots calculados por horario, duracion de servicio, pausas y turnos existentes.</p>
          </article>
          <article className="surface p-4">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800"><UserRound className="h-4 w-4 text-indigo-600" /> Gestion por profesional</p>
            <p className="mt-2 text-sm muted">Cada profesional mantiene su agenda semanal y fechas bloqueadas por vacaciones o eventos.</p>
          </article>
          <article className="surface p-4">
            <p className="inline-flex items-center gap-2 text-sm font-semibold text-slate-800"><Stethoscope className="h-4 w-4 text-indigo-600" /> Servicios configurables</p>
            <p className="mt-2 text-sm muted">Duraciones, precios y categorias editables desde el dashboard administrativo.</p>
          </article>
        </section>

        <section className="surface p-5">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-xl font-semibold">Servicios disponibles</h2>
            <Link href="/booking" className="text-sm font-semibold text-indigo-700">Ver flujo de reserva</Link>
          </div>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {MOCK_SERVICES.slice(0, 6).map((service) => (
              <article key={service.id} className="rounded-xl border border-slate-200 p-4">
                <p className="text-sm font-semibold text-slate-900">{service.name}</p>
                <p className="mt-1 text-sm muted">{service.description}</p>
                <p className="mt-3 text-xs font-semibold text-indigo-700">
                  {service.duration} min - Gs. {service.price.toLocaleString('es-PY')}
                </p>
              </article>
            ))}
          </div>
        </section>
      </main>
    </>
  );
}
