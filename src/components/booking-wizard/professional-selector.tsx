import { ProfessionalSelectorProps } from '@/types';
import { ProfessionalCard } from '@/components/professional-card';

export function ProfessionalSelector({
  professionals,
  selectedProfessionalId,
  onSelect
}: ProfessionalSelectorProps) {
  if (!professionals.length) {
    return (
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-500">
        No hay profesionales disponibles para este servicio.
      </div>
    );
  }

  return (
    <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3">
      {professionals.map((professional) => (
        <ProfessionalCard
          key={professional.id}
          professional={professional}
          selected={professional.id === selectedProfessionalId}
          onSelect={() => onSelect(professional.id)}
        />
      ))}
    </div>
  );
}
