import { Service } from '@/types';

export const MOCK_SERVICES: Service[] = [
  {
    id: 1,
    name: 'Consulta General',
    description: 'Consulta medica general para diagnostico inicial.',
    duration: 30,
    price: 250000,
    category: 'Consultas',
    professionalIds: [1, 2]
  },
  {
    id: 2,
    name: 'Control Anual',
    description: 'Chequeo integral con evaluacion y recomendaciones.',
    duration: 60,
    price: 390000,
    category: 'Consultas',
    professionalIds: [1, 5]
  },
  {
    id: 3,
    name: 'Consulta Pediatrica',
    description: 'Atencion especializada para ninos y adolescentes.',
    duration: 20,
    price: 220000,
    category: 'Pediatria',
    professionalIds: [2]
  },
  {
    id: 4,
    name: 'Vacunacion',
    description: 'Aplicacion de vacunas con control posterior.',
    duration: 15,
    price: 120000,
    category: 'Procedimientos',
    professionalIds: [1, 2]
  },
  {
    id: 5,
    name: 'Consulta Nutricional',
    description: 'Evaluacion de habitos y plan de alimentacion.',
    duration: 45,
    price: 280000,
    category: 'Nutricion',
    professionalIds: [3]
  },
  {
    id: 6,
    name: 'Control Dermatologico',
    description: 'Revision de piel y plan de tratamiento.',
    duration: 30,
    price: 320000,
    category: 'Dermatologia',
    professionalIds: [4]
  },
  {
    id: 7,
    name: 'Evaluacion Cardiologica',
    description: 'Consulta cardiologica con electro basico.',
    duration: 40,
    price: 450000,
    category: 'Cardiologia',
    professionalIds: [5]
  },
  {
    id: 8,
    name: 'Seguimiento de Tratamiento',
    description: 'Control de evolucion y ajustes del tratamiento.',
    duration: 30,
    price: 230000,
    category: 'Seguimiento',
    professionalIds: [1, 4, 5]
  }
];
