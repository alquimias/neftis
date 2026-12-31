'use client';

import { EventCalendar } from '#registry/blocks/event-calendar';

const day = (offset: number) => {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  return date.toISOString().slice(0, 10);
};

export default function Demo() {
  return (
    <EventCalendar
      aria-label="Team events"
      events={[
        { id: '1', title: 'Safety training', start: day(0), color: 'blue' },
        { id: '2', title: 'Audit', start: day(2), end: day(4), color: 'amber' },
        { id: '3', title: 'Committee', start: day(5), color: 'green' },
      ]}
      className="h-[560px] w-full"
    />
  );
}
