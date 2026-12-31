'use client';

import { Timeline, TimelineItem } from '#registry/blocks/timeline';

export default function Demo() {
  return (
    <Timeline aria-label="Policy versions" className="w-full max-w-md">
      <TimelineItem date="Jan 2027" title="Version 3" description="Adds remote work." current />
      <TimelineItem date="Mar 2026" title="Version 2" note="Replaced" />
    </Timeline>
  );
}
