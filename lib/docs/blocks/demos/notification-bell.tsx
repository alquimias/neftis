'use client';

import { useState } from 'react';
import { NotificationBell } from '#registry/blocks/notification-bell';

const initial = [
  { id: '1', title: 'Report ready', description: 'Monthly safety report', read: false },
  { id: '2', title: 'New member', description: 'Luis joined the workspace', read: true },
];

export default function Demo() {
  const [items, setItems] = useState(initial);
  const markAll = () => setItems(items.map((item) => ({ ...item, read: true })));
  return (
    <NotificationBell
      items={items}
      unread={items.filter((item) => !item.read).length}
      onSelect={(picked) =>
        setItems(items.map((item) => (item.id === picked.id ? { ...item, read: true } : item)))
      }
      onMarkAllRead={markAll}
    />
  );
}
