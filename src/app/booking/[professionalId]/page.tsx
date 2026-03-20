import { MOCK_PROFESSIONALS } from '@/data/professionals';
import { BookingDatePageClient } from './page.client';

type PageProps = {
  params: Promise<{ professionalId: string }>;
};

export function generateStaticParams() {
  return MOCK_PROFESSIONALS.map((professional) => ({
    professionalId: String(professional.id)
  }));
}

export default async function BookingDatePage({ params }: PageProps) {
  const { professionalId } = await params;

  return <BookingDatePageClient professionalId={professionalId} />;
}
