export interface Business {
  slug: string;
  name: string;
  type: 'clinic' | 'barbershop' | 'spa' | 'consultancy';
  address: string;
  phone: string;
  logo: string;
}

export type DayOfWeek = 'mon' | 'tue' | 'wed' | 'thu' | 'fri' | 'sat' | 'sun';

export interface TimeRange {
  start: string;
  end: string;
}

export interface WeeklySchedule {
  [key: string]: TimeRange[] | undefined;
  mon?: TimeRange[];
  tue?: TimeRange[];
  wed?: TimeRange[];
  thu?: TimeRange[];
  fri?: TimeRange[];
  sat?: TimeRange[];
  sun?: TimeRange[];
}

export interface Professional {
  id: number;
  name: string;
  avatar: string;
  specialty: string;
  bio: string;
  schedule: WeeklySchedule;
  slotDuration: number;
  breakBetween: number;
  blockedDates?: string[];
}

export interface Service {
  id: number;
  name: string;
  description: string;
  duration: number;
  price: number;
  category: string;
  professionalIds: number[];
}

export type AppointmentStatus = 'pending' | 'confirmed' | 'cancelled' | 'completed' | 'no_show';

export interface Appointment {
  id: number;
  professionalId: number;
  clientId: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  serviceId: number;
  date: string;
  startTime: string;
  endTime: string;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface TimeSlot {
  time: string;
  available: boolean;
  appointmentId?: number;
}

export type UserRole = 'admin' | 'staff' | 'client';

export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
  password: string;
}

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: UserRole;
}

export interface BookingDraft {
  serviceId: number | null;
  professionalId: number | null;
  date: string;
  slotTime: string;
  clientName: string;
  clientEmail: string;
  clientPhone: string;
  notes: string;
}

export interface AppSettings {
  defaultSlotDuration: number;
  cancellationHours: number;
}

export interface BookingStoreState {
  business: Business;
  services: Service[];
  professionals: Professional[];
  appointments: Appointment[];
  currentUser: AuthUser | null;
  settings: AppSettings;
  wizard: BookingDraft;
  setCurrentUser: (user: AuthUser | null) => void;
  setWizard: (payload: Partial<BookingDraft>) => void;
  resetWizard: () => void;
  createAppointment: (payload: {
    professionalId: number;
    serviceId: number;
    date: string;
    startTime: string;
    clientId: string;
    clientName: string;
    clientEmail: string;
    clientPhone: string;
    notes?: string;
    status?: AppointmentStatus;
  }) => Appointment;
  updateAppointmentStatus: (id: number, status: AppointmentStatus) => void;
  deleteAppointment: (id: number) => void;
  updateProfessionalSchedule: (professionalId: number, day: DayOfWeek, ranges: TimeRange[]) => void;
  toggleProfessionalBlockedDate: (professionalId: number, date: string) => void;
  addService: (service: Omit<Service, 'id'>) => void;
  updateService: (id: number, payload: Partial<Service>) => void;
  deleteService: (id: number) => void;
  updateBusiness: (payload: Partial<Business>) => void;
  updateSettings: (payload: Partial<AppSettings>) => void;
}

export interface AppointmentCardProps {
  appointment: Appointment;
  professional?: Professional;
  service?: Service;
}

export interface ProfessionalCardProps {
  professional: Professional;
  selected?: boolean;
  onSelect?: () => void;
}

export interface StatusBadgeProps {
  status: AppointmentStatus;
}

export interface DashboardNavProps {
  onLogout: () => void;
}

export interface BookingSummaryProps {
  service?: Service;
  professional?: Professional;
  date: string;
  time: string;
}

export interface DatePickerProps {
  value: string;
  onChange: (date: string) => void;
  availableDates: string[];
}

export interface ProfessionalSelectorProps {
  professionals: Professional[];
  selectedProfessionalId: number | null;
  onSelect: (professionalId: number) => void;
}

export interface ServiceSelectorProps {
  services: Service[];
  selectedServiceId: number | null;
  onSelect: (serviceId: number) => void;
}

export interface TimeSlotGridProps {
  slots: TimeSlot[];
  selectedTime: string;
  onSelect: (time: string) => void;
}

export interface CalendarEventItem {
  id: string;
  title: string;
  start: string;
  end: string;
  backgroundColor?: string;
  borderColor?: string;
  textColor?: string;
  extendedProps?: Record<string, unknown>;
}

export interface AppointmentCalendarProps {
  events: CalendarEventItem[];
  onEventClick?: (eventId: number) => void;
  onDateSelect?: (payload: { date: string; startTime: string; endTime: string }) => void;
}

export interface CreatedBooking {
  appointment: Appointment;
  serviceName: string;
  professionalName: string;
}
