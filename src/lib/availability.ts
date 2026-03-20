import { eachDayOfInterval, format, isToday, parseISO } from 'date-fns';
import { Appointment, Professional, TimeSlot } from '@/types';
import { getDayKey, isPastSlot, minutesToTime, timeToMinutes } from './date-helpers';

function overlap(startA: number, endA: number, startB: number, endB: number): boolean {
  return startA < endB && startB < endA;
}

function isRangeWorking(professional: Professional, dayKey: string, start: number, end: number): boolean {
  const ranges = professional.schedule[dayKey] ?? [];
  return ranges.some((range) => {
    const rangeStart = timeToMinutes(range.start);
    const rangeEnd = timeToMinutes(range.end);
    return start >= rangeStart && end <= rangeEnd;
  });
}

function relevantAppointments(existingAppointments: Appointment[]): Appointment[] {
  return existingAppointments.filter((appointment) => appointment.status !== 'cancelled');
}

export function isSlotAvailable(
  professional: Professional,
  date: string,
  time: string,
  serviceDuration: number,
  existingAppointments: Appointment[]
): boolean {
  if (professional.blockedDates?.includes(date)) {
    return false;
  }

  const dayKey = getDayKey(date);
  const start = timeToMinutes(time);
  const end = start + serviceDuration;

  if (!isRangeWorking(professional, dayKey, start, end)) {
    return false;
  }

  if (isToday(parseISO(date)) && isPastSlot(date, time)) {
    return false;
  }

  const withBreak = relevantAppointments(existingAppointments).filter((item) => item.date === date);

  for (const appointment of withBreak) {
    const appointmentStart = timeToMinutes(appointment.startTime);
    const appointmentEnd = timeToMinutes(appointment.endTime);

    const breakStart = appointmentStart - professional.breakBetween;
    const breakEnd = appointmentEnd + professional.breakBetween;

    if (overlap(start, end, breakStart, breakEnd)) {
      return false;
    }
  }

  return true;
}

export function getAvailableSlots(
  professional: Professional,
  date: string,
  serviceDuration: number,
  existingAppointments: Appointment[]
): TimeSlot[] {
  const dayKey = getDayKey(date);
  const ranges = professional.schedule[dayKey] ?? [];

  if (!ranges.length || professional.blockedDates?.includes(date)) {
    return [];
  }

  const slots: TimeSlot[] = [];
  const appointmentsInDate = relevantAppointments(existingAppointments).filter((item) => item.date === date);

  for (const range of ranges) {
    const rangeStart = timeToMinutes(range.start);
    const rangeEnd = timeToMinutes(range.end);

    for (let start = rangeStart; start + serviceDuration <= rangeEnd; start += professional.slotDuration) {
      const time = minutesToTime(start);
      const available = isSlotAvailable(
        professional,
        date,
        time,
        serviceDuration,
        appointmentsInDate
      );

      let appointmentId: number | undefined;

      if (!available) {
        const found = appointmentsInDate.find((appointment) => {
          const aStart = timeToMinutes(appointment.startTime);
          const aEnd = timeToMinutes(appointment.endTime);
          return overlap(start, start + serviceDuration, aStart, aEnd);
        });
        appointmentId = found?.id;
      }

      slots.push({ time, available, appointmentId });
    }
  }

  const unique = new Map<string, TimeSlot>();
  slots.forEach((slot) => {
    if (!unique.has(slot.time)) {
      unique.set(slot.time, slot);
    }
  });

  return Array.from(unique.values()).sort((a, b) => a.time.localeCompare(b.time));
}

export function getAvailableDates(
  professional: Professional,
  fromDate: string,
  toDate: string,
  serviceDuration: number,
  existingAppointments: Appointment[]
): string[] {
  const intervalDays = eachDayOfInterval({
    start: parseISO(fromDate),
    end: parseISO(toDate)
  });

  const result: string[] = [];

  for (const day of intervalDays) {
    const date = format(day, 'yyyy-MM-dd');
    const slots = getAvailableSlots(professional, date, serviceDuration, existingAppointments);

    if (slots.some((slot) => slot.available)) {
      result.push(date);
    }
  }

  return result;
}
