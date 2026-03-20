'use client';

import { addMinutes, format, parse } from 'date-fns';
import { create } from 'zustand';
import { createJSONStorage, persist } from 'zustand/middleware';
import { MOCK_APPOINTMENTS } from '@/data/appointments';
import { MOCK_BUSINESS } from '@/data/businesses';
import { MOCK_PROFESSIONALS } from '@/data/professionals';
import { MOCK_SERVICES } from '@/data/services';
import { BookingDraft, BookingStoreState, TimeRange } from '@/types';

const INITIAL_WIZARD: BookingDraft = {
  serviceId: null,
  professionalId: null,
  date: '',
  slotTime: '',
  clientName: '',
  clientEmail: '',
  clientPhone: '',
  notes: ''
};

function createId(seed: number): number {
  return seed + Math.floor(Date.now() / 1000);
}

function deriveEndTime(date: string, startTime: string, duration: number): string {
  const start = parse(`${date} ${startTime}`, 'yyyy-MM-dd HH:mm', new Date());
  return format(addMinutes(start, duration), 'HH:mm');
}

const defaultSettings = {
  defaultSlotDuration: 30,
  cancellationHours: 24
};

export const useBookingStore = create<BookingStoreState>()(
  persist(
    (set, get) => ({
      business: MOCK_BUSINESS,
      services: MOCK_SERVICES,
      professionals: MOCK_PROFESSIONALS,
      appointments: MOCK_APPOINTMENTS,
      currentUser: null,
      settings: defaultSettings,
      wizard: INITIAL_WIZARD,
      setCurrentUser: (user) => set({ currentUser: user }),
      setWizard: (payload) =>
        set((state) => ({
          wizard: {
            ...state.wizard,
            ...payload
          }
        })),
      resetWizard: () => set({ wizard: INITIAL_WIZARD }),
      createAppointment: (payload) => {
        const state = get();
        const service = state.services.find((item) => item.id === payload.serviceId);
        const duration = service?.duration ?? state.settings.defaultSlotDuration;

        const appointment = {
          id: createId(state.appointments.length + 1),
          professionalId: payload.professionalId,
          serviceId: payload.serviceId,
          clientId: payload.clientId,
          clientName: payload.clientName,
          clientEmail: payload.clientEmail,
          clientPhone: payload.clientPhone,
          date: payload.date,
          startTime: payload.startTime,
          endTime: deriveEndTime(payload.date, payload.startTime, duration),
          status: payload.status ?? 'confirmed',
          notes: payload.notes,
          createdAt: new Date().toISOString()
        };

        set((current) => ({
          appointments: [...current.appointments, appointment]
        }));

        return appointment;
      },
      updateAppointmentStatus: (id, status) =>
        set((state) => ({
          appointments: state.appointments.map((appointment) =>
            appointment.id === id ? { ...appointment, status } : appointment
          )
        })),
      deleteAppointment: (id) =>
        set((state) => ({
          appointments: state.appointments.filter((appointment) => appointment.id !== id)
        })),
      updateProfessionalSchedule: (professionalId, day, ranges) =>
        set((state) => ({
          professionals: state.professionals.map((professional) => {
            if (professional.id !== professionalId) {
              return professional;
            }

            const sanitized: TimeRange[] = ranges
              .filter((range) => range.start && range.end)
              .map((range) => ({ start: range.start, end: range.end }));

            return {
              ...professional,
              schedule: {
                ...professional.schedule,
                [day]: sanitized
              }
            };
          })
        })),
      toggleProfessionalBlockedDate: (professionalId, date) =>
        set((state) => ({
          professionals: state.professionals.map((professional) => {
            if (professional.id !== professionalId) {
              return professional;
            }

            const blockedDates = professional.blockedDates ?? [];
            const nextBlocked = blockedDates.includes(date)
              ? blockedDates.filter((item) => item !== date)
              : [...blockedDates, date];

            return {
              ...professional,
              blockedDates: nextBlocked
            };
          })
        })),
      addService: (service) =>
        set((state) => ({
          services: [...state.services, { ...service, id: createId(state.services.length + 10) }]
        })),
      updateService: (id, payload) =>
        set((state) => ({
          services: state.services.map((service) =>
            service.id === id
              ? {
                  ...service,
                  ...payload
                }
              : service
          )
        })),
      deleteService: (id) =>
        set((state) => ({
          services: state.services.filter((service) => service.id !== id)
        })),
      updateBusiness: (payload) =>
        set((state) => ({
          business: {
            ...state.business,
            ...payload
          }
        })),
      updateSettings: (payload) =>
        set((state) => ({
          settings: {
            ...state.settings,
            ...payload
          }
        }))
    }),
    {
      name: 'turnos-reservas-store',
      storage: createJSONStorage(() => localStorage)
    }
  )
);
