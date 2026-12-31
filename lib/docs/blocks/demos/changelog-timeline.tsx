'use client';

import { ChangelogTimeline } from '#registry/blocks/auth/changelog-timeline';

const updates = [
  { version: '2.4', date: 'Nov 12', title: 'Faster search', summary: 'Results stream as you type.' },
  { version: '2.3', date: 'Oct 28', title: 'Dark mode', summary: 'Follows the system by default.' },
];

export default function Demo() {
  return <ChangelogTimeline updates={updates} className="h-80 w-full max-w-md" />;
}
