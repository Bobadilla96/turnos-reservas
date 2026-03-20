import { MOCK_USERS } from '@/data/users';
import { AuthUser } from '@/types';

const AUTH_KEY = 'turnos_auth_user';

function toAuthUser(user: (typeof MOCK_USERS)[number]): AuthUser {
  return {
    id: user.id,
    name: user.name,
    email: user.email,
    phone: user.phone,
    role: user.role
  };
}

export function getDemoUsers(): AuthUser[] {
  return MOCK_USERS.map(toAuthUser);
}

export function login(email: string, password: string): { ok: boolean; user?: AuthUser; message: string } {
  if (typeof window === 'undefined') {
    return { ok: false, message: 'Login solo disponible en cliente.' };
  }

  const found = MOCK_USERS.find((user) => user.email === email && user.password === password);

  if (!found) {
    return { ok: false, message: 'Credenciales invalidas.' };
  }

  const user = toAuthUser(found);
  localStorage.setItem(AUTH_KEY, JSON.stringify(user));
  return { ok: true, user, message: 'Login exitoso.' };
}

export function logout(): void {
  if (typeof window === 'undefined') {
    return;
  }

  localStorage.removeItem(AUTH_KEY);
}

export function getCurrentUser(): AuthUser | null {
  if (typeof window === 'undefined') {
    return null;
  }

  const raw = localStorage.getItem(AUTH_KEY);
  if (!raw) {
    return null;
  }

  try {
    return JSON.parse(raw) as AuthUser;
  } catch {
    return null;
  }
}

export function isAuthenticated(): boolean {
  return Boolean(getCurrentUser());
}

export function isAdminLike(user: AuthUser | null): boolean {
  return user?.role === 'admin' || user?.role === 'staff';
}

export { AUTH_KEY };
