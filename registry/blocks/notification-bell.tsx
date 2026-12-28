'use client';

import { AnimatePresence, motion } from 'motion/react';
import { Button } from '#components/ui/button';
import {
  DropdownContent,
  DropdownLabel,
  DropdownMenu,
  DropdownSeparator,
  DropdownTrigger,
} from '#components/ui/dropdown';
import { MenuItem } from '#components/ui/menu-item';
import { useIcons } from '#lib/icon-context';
import { typeClass } from '#lib/size-context';
import { spring } from '#lib/springs';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// The bell of an app header: a count of what is unread on an icon button, and
// a menu with the latest notifications under it.
//
// The menu is the library's Dropdown, so arrows, typeahead, Esc and the
// gliding highlight come with it. The page owns the data: it passes the rows
// already worded, and hears which one was picked and when all are read.
//
// A screen reader gets the count twice, on purpose: in the button's name when
// focus lands on it, and from a status region when it changes on its own.
// ---------------------------------------------------------------------------

export interface NotificationBellItem {
  id: string;
  title: string;
  /** Who, by when, how long ago: one line, already formatted. */
  description?: string;
  read: boolean;
}

export interface NotificationBellLabels {
  /** The menu's heading and the button's name with nothing unread. */
  title?: string;
  /** The button's name, and what is announced when the count changes. */
  unreadCount?: (count: number) => string;
  /** Joins an unread row's accessible name. */
  unread?: string;
  markAllRead?: string;
  empty?: string;
  error?: string;
}

const LABELS: Required<NotificationBellLabels> = {
  title: 'Notifications',
  unreadCount: (count) => `Notifications, ${count} unread`,
  unread: 'Unread',
  markAllRead: 'Mark all as read',
  empty: "You're all caught up",
  error: "Notifications didn't load",
};

export interface NotificationBellProps {
  /** The latest ones, newest first. */
  items: readonly NotificationBellItem[];
  /** Every unread one, including those past `items`. */
  unread: number;
  /** A row was picked: open what it is about, and mark it read. */
  onSelect: (item: NotificationBellItem) => void;
  onMarkAllRead: () => void;
  /** The last row: the way to the full list. */
  viewAll?: { label: string; onSelect: () => void };
  /** The last load failed and there is nothing to show. */
  error?: boolean;
  /** Anything left out keeps its English default. */
  labels?: NotificationBellLabels;
  className?: string;
}

function NotificationBell({
  items,
  unread,
  onSelect,
  onMarkAllRead,
  viewAll,
  error = false,
  labels,
  className,
}: NotificationBellProps) {
  const icons = useIcons();
  const Bell = icons.bell;
  const copy = { ...LABELS, ...labels };
  const name = unread > 0 ? copy.unreadCount(unread) : copy.title;

  return (
    <span className={cn('relative inline-flex shrink-0', className)}>
      <DropdownMenu>
        <DropdownTrigger
          render={
            <Button variant="ghost" size="icon" aria-label={name}>
              <Bell strokeWidth={1.5} />
            </Button>
          }
        />
        <DropdownContent align="end" className="w-96 max-w-[calc(100vw-2rem)]" collisionPadding={8}>
          <DropdownLabel>{copy.title}</DropdownLabel>
          {items.length === 0 && (
            <p className={cn('px-2 pt-2 pb-4 text-muted-foreground', typeClass('body'))}>
              {error ? copy.error : copy.empty}
            </p>
          )}
          {items.map((item, index) => (
            <MenuItem
              key={item.id}
              index={index}
              label={item.title}
              description={item.description}
              aria-label={[item.title, item.description, !item.read && copy.unread]
                .filter(Boolean)
                .join(', ')}
              // The dot's slot stays on read rows, so every title lines up.
              leading={
                <span
                  aria-hidden
                  className={cn(
                    'size-1.5 rounded-full',
                    !item.read && 'bg-[var(--fluid-accent,#6B97FF)]',
                  )}
                />
              }
              onSelect={() => onSelect(item)}
            />
          ))}
          {(unread > 0 || viewAll) && <DropdownSeparator />}
          {unread > 0 && (
            <MenuItem
              index={items.length}
              label={copy.markAllRead}
              closeOnClick={false}
              onSelect={onMarkAllRead}
            />
          )}
          {viewAll && (
            <MenuItem
              index={items.length + (unread > 0 ? 1 : 0)}
              label={viewAll.label}
              onSelect={viewAll.onSelect}
            />
          )}
        </DropdownContent>
      </DropdownMenu>
      <AnimatePresence initial={false}>
        {unread > 0 && (
          <motion.span
            key="count"
            aria-hidden
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.5, transition: spring.fast.exit }}
            transition={spring.fast}
            className={cn(
              'pointer-events-none absolute top-0 right-0 flex h-4 min-w-4 items-center justify-center rounded-full bg-foreground px-1 text-background tabular-nums',
              typeClass('caption', 'compact'),
            )}
          >
            {unread > 99 ? '99+' : unread}
          </motion.span>
        )}
      </AnimatePresence>
      <span role="status" className="sr-only">
        {unread > 0 ? name : ''}
      </span>
    </span>
  );
}

NotificationBell.displayName = 'NotificationBell';

export { NotificationBell };
