'use client';

import { OrgChart } from '#registry/blocks/org-chart';

const roots = [
  {
    id: '1',
    name: 'Ana Ruiz',
    detail: 'Director',
    children: [
      { id: '2', name: 'Luis Mora', detail: 'Operations' },
      { id: '3', name: 'Sara Gil', detail: 'Finance' },
    ],
  },
];

export default function Demo() {
  return (
    <div className="h-[480px] w-full">
      <OrgChart roots={roots} aria-label="Organization chart" className="h-full" />
    </div>
  );
}
