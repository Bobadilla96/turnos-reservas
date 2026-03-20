import { Professional } from '@/types';

export const MOCK_PROFESSIONALS: Professional[] = [
  {
    id: 1,
    name: 'Dra. Ana Garcia',
    avatar: 'AG',
    specialty: 'Medicina General',
    bio: 'Especialista en consultas clinicas con enfoque preventivo.',
    schedule: {
      mon: [{ start: '09:00', end: '13:00' }, { start: '15:00', end: '19:00' }],
      tue: [{ start: '09:00', end: '13:00' }],
      wed: [{ start: '09:00', end: '13:00' }, { start: '15:00', end: '19:00' }],
      thu: [{ start: '09:00', end: '13:00' }],
      fri: [{ start: '09:00', end: '13:00' }, { start: '15:00', end: '18:00' }]
    },
    slotDuration: 30,
    breakBetween: 5,
    blockedDates: []
  },
  {
    id: 2,
    name: 'Dr. Carlos Lopez',
    avatar: 'CL',
    specialty: 'Pediatria',
    bio: 'Pediatra certificado para atencion infantil y controles.',
    schedule: {
      mon: [{ start: '08:00', end: '14:00' }],
      wed: [{ start: '08:00', end: '14:00' }],
      fri: [{ start: '08:00', end: '14:00' }],
      sat: [{ start: '09:00', end: '12:00' }]
    },
    slotDuration: 20,
    breakBetween: 10,
    blockedDates: []
  },
  {
    id: 3,
    name: 'Lic. Sofia Benitez',
    avatar: 'SB',
    specialty: 'Nutricion',
    bio: 'Planificacion nutricional para adultos y deportistas.',
    schedule: {
      tue: [{ start: '10:00', end: '18:00' }],
      thu: [{ start: '10:00', end: '18:00' }],
      sat: [{ start: '09:00', end: '13:00' }]
    },
    slotDuration: 45,
    breakBetween: 10,
    blockedDates: []
  },
  {
    id: 4,
    name: 'Dra. Laura Martinez',
    avatar: 'LM',
    specialty: 'Dermatologia',
    bio: 'Consultas dermatologicas, tratamientos y controles.',
    schedule: {
      mon: [{ start: '11:00', end: '18:00' }],
      tue: [{ start: '11:00', end: '16:00' }],
      thu: [{ start: '11:00', end: '18:00' }]
    },
    slotDuration: 30,
    breakBetween: 10,
    blockedDates: []
  },
  {
    id: 5,
    name: 'Dr. Diego Acuna',
    avatar: 'DA',
    specialty: 'Cardiologia',
    bio: 'Controles cardiovasculares y seguimiento clinico.',
    schedule: {
      wed: [{ start: '13:00', end: '19:00' }],
      thu: [{ start: '13:00', end: '19:00' }],
      fri: [{ start: '13:00', end: '19:00' }]
    },
    slotDuration: 40,
    breakBetween: 10,
    blockedDates: []
  }
];
