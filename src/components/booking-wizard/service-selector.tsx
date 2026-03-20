import clsx from 'clsx';
import { Clock3, Wallet } from 'lucide-react';
import { Service, ServiceSelectorProps } from '@/types';

export function ServiceSelector({ services, selectedServiceId, onSelect }: ServiceSelectorProps) {
  const grouped = services.reduce<Record<string, Service[]>>((acc, service) => {
    if (!acc[service.category]) {
      acc[service.category] = [];
    }
    acc[service.category].push(service);
    return acc;
  }, {});

  return (
    <div className="grid gap-4">
      {Object.entries(grouped).map(([category, categoryServices]) => (
        <section key={category} className="grid gap-2">
          <p className="text-xs font-bold uppercase tracking-[0.2em] text-slate-500">{category}</p>
          <div className="grid gap-3 md:grid-cols-2">
            {categoryServices.map((service) => (
              <button
                key={service.id}
                type="button"
                onClick={() => onSelect(service.id)}
                className={clsx(
                  'rounded-2xl border bg-white p-4 text-left transition hover:-translate-y-0.5 hover:shadow-md',
                  selectedServiceId === service.id
                    ? 'border-indigo-500 ring-2 ring-indigo-200'
                    : 'border-slate-200'
                )}
              >
                <p className="font-semibold text-slate-900">{service.name}</p>
                <p className="mt-1 text-sm text-slate-600">{service.description}</p>
                <div className="mt-3 flex flex-wrap gap-3 text-xs font-semibold text-slate-500">
                  <span className="inline-flex items-center gap-1"><Clock3 className="h-3.5 w-3.5" /> {service.duration} min</span>
                  <span className="inline-flex items-center gap-1"><Wallet className="h-3.5 w-3.5" /> Gs. {service.price.toLocaleString('es-PY')}</span>
                </div>
              </button>
            ))}
          </div>
        </section>
      ))}
    </div>
  );
}
