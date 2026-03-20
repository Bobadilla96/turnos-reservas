import type { Metadata } from 'next';
import { Manrope, Sora } from 'next/font/google';
import './globals.css';

const manrope = Manrope({
  variable: '--font-manrope',
  subsets: ['latin']
});

const sora = Sora({
  variable: '--font-sora',
  subsets: ['latin']
});

export const metadata: Metadata = {
  title: 'Sistema de Turnos y Reservas',
  description: 'Proyecto 09 del portafolio frontend con Next.js y FullCalendar.'
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="es" className={`${manrope.variable} ${sora.variable}`}>
      <body>{children}</body>
    </html>
  );
}
