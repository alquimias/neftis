'use client';

import { useState } from 'react';
import { QueuedStack } from '#registry/blocks/queued-stack';

export default function Demo() {
  const [queue, setQueue] = useState([
    { id: '1', text: 'Summarize the last audit', files: [] as File[] },
    { id: '2', text: 'List overdue actions', files: [] as File[] },
    { id: '3', text: 'Draft the report', files: [] as File[] },
  ]);
  return (
    <div className="relative h-56 w-full max-w-md">
      <QueuedStack
        queue={queue}
        onQueueChange={setQueue}
        onEdit={() => {}}
        onRemove={(item) => setQueue(queue.filter((q) => q.id !== item.id))}
        bottom={0}
      />
    </div>
  );
}
