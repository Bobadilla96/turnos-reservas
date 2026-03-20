import { addDays, format } from 'date-fns';
import { Appointment } from '@/types';

function dateFromOffset(daysFromToday: number): string {
  return format(addDays(new Date(), daysFromToday), 'yyyy-MM-dd');
}

type Seed = Omit<Appointment, 'id' | 'createdAt' | 'date'> & {
  dateOffset: number;
};

const SEED_APPOINTMENTS: Seed[] = [
  { professionalId: 1, clientId: 'u-client', clientName: 'Lucia Benitez', clientEmail: 'client@saludviva.demo', clientPhone: '+595 981 303 303', serviceId: 1, dateOffset: -2, startTime: '09:00', endTime: '09:30', status: 'completed', notes: 'Control general completado' },
  { professionalId: 2, clientId: 'u-client', clientName: 'Lucia Benitez', clientEmail: 'client@saludviva.demo', clientPhone: '+595 981 303 303', serviceId: 3, dateOffset: -1, startTime: '08:40', endTime: '09:00', status: 'completed' },
  { professionalId: 4, clientId: 'u-client', clientName: 'Lucia Benitez', clientEmail: 'client@saludviva.demo', clientPhone: '+595 981 303 303', serviceId: 6, dateOffset: -1, startTime: '11:30', endTime: '12:00', status: 'cancelled', notes: 'Paciente reprograma' },
  { professionalId: 1, clientId: 'u-client', clientName: 'Lucia Benitez', clientEmail: 'client@saludviva.demo', clientPhone: '+595 981 303 303', serviceId: 2, dateOffset: 0, startTime: '10:00', endTime: '11:00', status: 'confirmed' },
  { professionalId: 1, clientId: 'c-100', clientName: 'Juan Ayala', clientEmail: 'juan@correo.com', clientPhone: '+595 984 111 222', serviceId: 1, dateOffset: 0, startTime: '15:00', endTime: '15:30', status: 'pending' },
  { professionalId: 2, clientId: 'c-101', clientName: 'Patricia Diaz', clientEmail: 'patri@correo.com', clientPhone: '+595 985 111 333', serviceId: 4, dateOffset: 0, startTime: '09:20', endTime: '09:35', status: 'confirmed' },
  { professionalId: 3, clientId: 'c-102', clientName: 'Carolina Escobar', clientEmail: 'caro@correo.com', clientPhone: '+595 986 111 444', serviceId: 5, dateOffset: 1, startTime: '10:00', endTime: '10:45', status: 'confirmed' },
  { professionalId: 4, clientId: 'c-103', clientName: 'Jose Amarilla', clientEmail: 'jose@correo.com', clientPhone: '+595 987 111 555', serviceId: 8, dateOffset: 1, startTime: '12:30', endTime: '13:00', status: 'pending' },
  { professionalId: 5, clientId: 'c-104', clientName: 'Veronica Nuñez', clientEmail: 'vero@correo.com', clientPhone: '+595 983 111 666', serviceId: 7, dateOffset: 2, startTime: '13:00', endTime: '13:40', status: 'confirmed' },
  { professionalId: 1, clientId: 'c-105', clientName: 'Miguel Riveros', clientEmail: 'miguel@correo.com', clientPhone: '+595 981 444 777', serviceId: 4, dateOffset: 2, startTime: '16:00', endTime: '16:15', status: 'pending' },
  { professionalId: 2, clientId: 'c-106', clientName: 'Elena Sosa', clientEmail: 'elena@correo.com', clientPhone: '+595 982 444 888', serviceId: 3, dateOffset: 3, startTime: '10:20', endTime: '10:40', status: 'confirmed' },
  { professionalId: 3, clientId: 'c-107', clientName: 'Rocio Ortega', clientEmail: 'rocio@correo.com', clientPhone: '+595 983 444 999', serviceId: 5, dateOffset: 3, startTime: '15:00', endTime: '15:45', status: 'pending' },
  { professionalId: 4, clientId: 'c-108', clientName: 'Fernando Baez', clientEmail: 'fer@correo.com', clientPhone: '+595 984 777 111', serviceId: 6, dateOffset: 4, startTime: '11:00', endTime: '11:30', status: 'confirmed' },
  { professionalId: 5, clientId: 'c-109', clientName: 'Monica Alarcon', clientEmail: 'monica@correo.com', clientPhone: '+595 985 777 222', serviceId: 8, dateOffset: 4, startTime: '14:20', endTime: '14:50', status: 'pending' },
  { professionalId: 1, clientId: 'c-110', clientName: 'Mario Benitez', clientEmail: 'mario@correo.com', clientPhone: '+595 986 777 333', serviceId: 2, dateOffset: 5, startTime: '09:30', endTime: '10:30', status: 'confirmed' },
  { professionalId: 2, clientId: 'c-111', clientName: 'Sonia Romero', clientEmail: 'sonia@correo.com', clientPhone: '+595 987 777 444', serviceId: 4, dateOffset: 6, startTime: '08:00', endTime: '08:15', status: 'cancelled' },
  { professionalId: 3, clientId: 'c-112', clientName: 'Aldo Benegas', clientEmail: 'aldo@correo.com', clientPhone: '+595 981 888 111', serviceId: 5, dateOffset: 7, startTime: '10:45', endTime: '11:30', status: 'confirmed' },
  { professionalId: 4, clientId: 'c-113', clientName: 'Luz Mendez', clientEmail: 'luz@correo.com', clientPhone: '+595 982 888 222', serviceId: 8, dateOffset: 8, startTime: '13:30', endTime: '14:00', status: 'pending' },
  { professionalId: 5, clientId: 'c-114', clientName: 'Marta Caceres', clientEmail: 'marta@correo.com', clientPhone: '+595 983 888 333', serviceId: 7, dateOffset: 9, startTime: '15:00', endTime: '15:40', status: 'confirmed' },
  { professionalId: 1, clientId: 'c-115', clientName: 'Nora Villalba', clientEmail: 'nora@correo.com', clientPhone: '+595 984 888 444', serviceId: 1, dateOffset: 10, startTime: '17:00', endTime: '17:30', status: 'pending' }
];

export const MOCK_APPOINTMENTS: Appointment[] = SEED_APPOINTMENTS.map((appointment, index) => ({
  id: index + 1,
  professionalId: appointment.professionalId,
  clientId: appointment.clientId,
  clientName: appointment.clientName,
  clientEmail: appointment.clientEmail,
  clientPhone: appointment.clientPhone,
  serviceId: appointment.serviceId,
  date: dateFromOffset(appointment.dateOffset),
  startTime: appointment.startTime,
  endTime: appointment.endTime,
  status: appointment.status,
  notes: appointment.notes,
  createdAt: new Date().toISOString()
}));
