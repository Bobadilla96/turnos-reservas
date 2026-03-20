'use client';

import { FormEvent, useState } from 'react';
import { useBookingStore } from '@/store/booking.store';

export default function SettingsPage() {
  const business = useBookingStore((state) => state.business);
  const services = useBookingStore((state) => state.services);
  const professionals = useBookingStore((state) => state.professionals);
  const settings = useBookingStore((state) => state.settings);
  const addService = useBookingStore((state) => state.addService);
  const updateService = useBookingStore((state) => state.updateService);
  const deleteService = useBookingStore((state) => state.deleteService);
  const updateBusiness = useBookingStore((state) => state.updateBusiness);
  const updateSettings = useBookingStore((state) => state.updateSettings);

  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [duration, setDuration] = useState('30');
  const [price, setPrice] = useState('200000');
  const [category, setCategory] = useState('General');
  const [professionalIds, setProfessionalIds] = useState<string[]>([]);

  const submitService = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!name || !duration || !price) {
      return;
    }

    addService({
      name,
      description,
      duration: Number(duration),
      price: Number(price),
      category,
      professionalIds: professionalIds.map(Number)
    });

    setName('');
    setDescription('');
    setDuration('30');
    setPrice('200000');
    setCategory('General');
    setProfessionalIds([]);
  };

  return (
    <div className="grid gap-4">
      <section className="surface p-5">
        <p className="text-xs font-bold uppercase tracking-[0.2em] text-indigo-500">Configuracion</p>
        <h1 className="mt-2 text-2xl font-semibold">Servicios, negocio y politicas</h1>
      </section>

      <section className="grid gap-4 xl:grid-cols-2">
        <article className="surface grid gap-3 p-4">
          <h2 className="text-lg font-semibold">CRUD de servicios</h2>
          <form className="grid gap-2" onSubmit={submitService}>
            <input className="rounded-xl border border-slate-300 px-3 py-2 text-sm" placeholder="Nombre" value={name} onChange={(event) => setName(event.target.value)} />
            <textarea className="min-h-20 rounded-xl border border-slate-300 px-3 py-2 text-sm" placeholder="Descripcion" value={description} onChange={(event) => setDescription(event.target.value)} />
            <div className="grid gap-2 sm:grid-cols-3">
              <input className="rounded-xl border border-slate-300 px-3 py-2 text-sm" placeholder="Duracion" type="number" value={duration} onChange={(event) => setDuration(event.target.value)} />
              <input className="rounded-xl border border-slate-300 px-3 py-2 text-sm" placeholder="Precio" type="number" value={price} onChange={(event) => setPrice(event.target.value)} />
              <input className="rounded-xl border border-slate-300 px-3 py-2 text-sm" placeholder="Categoria" value={category} onChange={(event) => setCategory(event.target.value)} />
            </div>

            <label className="text-sm font-semibold text-slate-700">Profesionales</label>
            <div className="grid gap-1 sm:grid-cols-2">
              {professionals.map((professional) => (
                <label key={professional.id} className="inline-flex items-center gap-2 text-sm text-slate-700">
                  <input
                    type="checkbox"
                    checked={professionalIds.includes(String(professional.id))}
                    onChange={(event) => {
                      if (event.target.checked) {
                        setProfessionalIds((current) => [...current, String(professional.id)]);
                      } else {
                        setProfessionalIds((current) => current.filter((id) => id !== String(professional.id)));
                      }
                    }}
                  />
                  {professional.name}
                </label>
              ))}
            </div>

            <button type="submit" className="rounded-xl bg-indigo-600 px-3 py-2 text-sm font-semibold text-white">
              Agregar servicio
            </button>
          </form>

          <div className="grid gap-2">
            {services.map((service) => (
              <article key={service.id} className="rounded-xl border border-slate-200 p-3 text-sm">
                <p className="font-semibold text-slate-900">{service.name}</p>
                <p className="text-slate-600">{service.duration} min · Gs. {service.price.toLocaleString('es-PY')}</p>
                <div className="mt-2 flex flex-wrap gap-2">
                  <button
                    type="button"
                    className="rounded-lg border border-slate-300 px-2 py-1 text-xs font-semibold text-slate-700"
                    onClick={() => {
                      const nextDuration = Number(prompt('Nueva duracion (min)', String(service.duration)));
                      if (Number.isFinite(nextDuration) && nextDuration > 0) {
                        updateService(service.id, { duration: nextDuration });
                      }
                    }}
                  >
                    Editar duracion
                  </button>
                  <button
                    type="button"
                    className="rounded-lg border border-slate-300 px-2 py-1 text-xs font-semibold text-slate-700"
                    onClick={() => {
                      const nextPrice = Number(prompt('Nuevo precio', String(service.price)));
                      if (Number.isFinite(nextPrice) && nextPrice > 0) {
                        updateService(service.id, { price: nextPrice });
                      }
                    }}
                  >
                    Editar precio
                  </button>
                  <button
                    type="button"
                    className="rounded-lg border border-rose-300 bg-rose-50 px-2 py-1 text-xs font-semibold text-rose-700"
                    onClick={() => deleteService(service.id)}
                  >
                    Eliminar
                  </button>
                </div>
              </article>
            ))}
          </div>
        </article>

        <article className="surface grid gap-4 p-4">
          <h2 className="text-lg font-semibold">Datos del negocio y politicas</h2>

          <label className="grid gap-1 text-sm font-semibold text-slate-700">
            Nombre del negocio
            <input className="rounded-xl border border-slate-300 px-3 py-2" value={business.name} onChange={(event) => updateBusiness({ name: event.target.value })} />
          </label>

          <label className="grid gap-1 text-sm font-semibold text-slate-700">
            Direccion
            <input className="rounded-xl border border-slate-300 px-3 py-2" value={business.address} onChange={(event) => updateBusiness({ address: event.target.value })} />
          </label>

          <label className="grid gap-1 text-sm font-semibold text-slate-700">
            Telefono
            <input className="rounded-xl border border-slate-300 px-3 py-2" value={business.phone} onChange={(event) => updateBusiness({ phone: event.target.value })} />
          </label>

          <div className="grid gap-2 sm:grid-cols-2">
            <label className="grid gap-1 text-sm font-semibold text-slate-700">
              Duracion slot por defecto (min)
              <input
                className="rounded-xl border border-slate-300 px-3 py-2"
                type="number"
                value={settings.defaultSlotDuration}
                onChange={(event) => updateSettings({ defaultSlotDuration: Number(event.target.value) })}
              />
            </label>

            <label className="grid gap-1 text-sm font-semibold text-slate-700">
              Horas minimas para cancelar
              <input
                className="rounded-xl border border-slate-300 px-3 py-2"
                type="number"
                value={settings.cancellationHours}
                onChange={(event) => updateSettings({ cancellationHours: Number(event.target.value) })}
              />
            </label>
          </div>
        </article>
      </section>
    </div>
  );
}
