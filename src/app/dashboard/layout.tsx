'use client';

import { useEffect } from 'react';
import { usePathname, useRouter } from 'next/navigation';
import { DashboardNav } from '@/components/layout/dashboard-nav';
import { getCurrentUser, isAdminLike, logout } from '@/lib/auth';
import { useBookingStore } from '@/store/booking.store';

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const router = useRouter();
  const setCurrentUser = useBookingStore((state) => state.setCurrentUser);

  useEffect(() => {
    const user = getCurrentUser();
    setCurrentUser(user);

    if (!user) {
      router.replace(`/login?from=${encodeURIComponent(pathname)}`);
      return;
    }

    if (!isAdminLike(user)) {
      router.replace('/my-appointments');
    }
  }, [pathname, router, setCurrentUser]);

  return (
    <main className="page-shell grid gap-4 lg:grid-cols-[280px_1fr]">
      <DashboardNav
        onLogout={() => {
          logout();
          setCurrentUser(null);
          router.push('/login');
        }}
      />
      <section className="grid gap-4">{children}</section>
    </main>
  );
}
