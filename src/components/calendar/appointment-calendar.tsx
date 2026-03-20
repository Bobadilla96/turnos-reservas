'use client';

import FullCalendar from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/daygrid';
import interactionPlugin from '@fullcalendar/interaction';
import timeGridPlugin from '@fullcalendar/timegrid';
import type { DateSelectArg, EventClickArg } from '@fullcalendar/core';
import { AppointmentCalendarProps } from '@/types';

export function AppointmentCalendar({
  events,
  onEventClick,
  onDateSelect
}: AppointmentCalendarProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-3 shadow-sm">
      <FullCalendar
        plugins={[dayGridPlugin, timeGridPlugin, interactionPlugin]}
        initialView="timeGridWeek"
        headerToolbar={{
          left: 'prev,next today',
          center: 'title',
          right: 'dayGridMonth,timeGridWeek,timeGridDay'
        }}
        locale="es"
        buttonText={{
          today: 'Hoy',
          month: 'Mes',
          week: 'Semana',
          day: 'Dia'
        }}
        allDaySlot={false}
        slotMinTime="07:00:00"
        slotMaxTime="20:00:00"
        selectable={Boolean(onDateSelect)}
        selectMirror
        events={events}
        eventClick={(arg: EventClickArg) => {
          const asNumber = Number(arg.event.id);
          if (Number.isFinite(asNumber) && onEventClick) {
            onEventClick(asNumber);
          }
        }}
        select={(selection: DateSelectArg) => {
          if (!onDateSelect) {
            return;
          }

          const startDate = selection.startStr.slice(0, 10);
          const startTime = selection.startStr.slice(11, 16);
          const endTime = selection.endStr.slice(11, 16);

          onDateSelect({
            date: startDate,
            startTime,
            endTime
          });
        }}
      />
    </div>
  );
}
