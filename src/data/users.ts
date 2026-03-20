import { User } from '@/types';

export const MOCK_USERS: User[] = [
  {
    id: 'u-admin',
    name: 'Valeria Gomez',
    email: 'admin@saludviva.demo',
    phone: '+595 981 101 101',
    role: 'admin',
    password: 'demo123'
  },
  {
    id: 'u-staff',
    name: 'Martin Ruiz',
    email: 'staff@saludviva.demo',
    phone: '+595 981 202 202',
    role: 'staff',
    password: 'demo123'
  },
  {
    id: 'u-client',
    name: 'Lucia Benitez',
    email: 'client@saludviva.demo',
    phone: '+595 981 303 303',
    role: 'client',
    password: 'demo123'
  }
];
