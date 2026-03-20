import {
  addMinutes,
  differenceInHours,
  format,
  getDay,
  isBefore,
  isEqual,
  parse,
  parseISO,
  startOfMinute
} from 'date-fns';
import { DayOfWeek } from '@/types';

const DAY_MAP: DayOfWeek[] = ['sun', 'mon', 'tue', 'wed', 'thu', 'fri', 'sat'];

export function getDayKey(date: string): DayOfWeek {
  return DAY_MAP[getDay(parseISO(date))];
}

export function timeToMinutes(time: string): number {
  const [h, m] = time.split(':').map(Number);
  return h * 60 + m;
}

export function minutesToTime(minutes: number): string {
  const h = Math.floor(minutes / 60)
    .toString()
    .padStart(2, '0');
  const m = (minutes % 60).toString().padStart(2, '0');
  return `${h}:${m}`;
}

export function joinDateTime(date: string, time: string): Date {
  return parse(`${date} ${time}`, 'yyyy-MM-dd HH:mm', new Date());
}

export function getEndTime(date: string, startTime: string, duration: number): string {
  return format(addMinutes(joinDateTime(date, startTime), duration), 'HH:mm');
}

export function nowRounded(): Date {
  return startOfMinute(new Date());
}

export function isPastSlot(date: string, time: string): boolean {
  const slotDate = joinDateTime(date, time);
  return isBefore(slotDate, nowRounded());
}

export function canCancelByPolicy(date: string, time: string, minHoursBefore: number): boolean {
  const slotDate = joinDateTime(date, time);
  const hours = differenceInHours(slotDate, new Date());
  return hours >= minHoursBefore;
}

export function formatDisplayDate(date: string): string {
  return format(parseISO(date), 'dd/MM/yyyy');
}

export function isTodayIso(date: string): boolean {
  return isEqual(startOfMinute(parseISO(date)), startOfMinute(new Date()));
}
