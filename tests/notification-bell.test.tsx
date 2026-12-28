// @vitest-environment jsdom
/** The header bell: its count reaches a screen reader, and the menu reports
 *  what was picked, by pointer and by keyboard. */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { NotificationBell, type NotificationBellProps } from '#registry/blocks/notification-bell';

afterEach(cleanup);

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;
Element.prototype.scrollIntoView ??= () => {};
window.matchMedia ??= ((query: string) => ({
  matches: false,
  media: query,
  onchange: null,
  addEventListener: () => {},
  removeEventListener: () => {},
  addListener: () => {},
  removeListener: () => {},
  dispatchEvent: () => false,
})) as unknown as typeof window.matchMedia;

const items = [
  { id: 'a', title: 'Contract', description: 'Ana, ends Jan 4', read: false },
  { id: 'b', title: 'Leave approved', read: true },
];

function setup(props: Partial<NotificationBellProps> = {}) {
  const onSelect = vi.fn();
  const onMarkAllRead = vi.fn();
  const viewAll = { label: 'View all', onSelect: vi.fn() };
  const all = { items, unread: 1, onSelect, onMarkAllRead, viewAll, ...props };
  const view = render(<NotificationBell {...all} />);
  const open = () => fireEvent.keyDown(screen.getByRole('button'), { key: 'Enter' });
  return { ...view, all, onSelect, onMarkAllRead, viewAll, open };
}

describe('NotificationBell', () => {
  it('says the count in its name and announces a change', () => {
    const { rerender, all } = setup();
    expect(screen.getByRole('button', { name: 'Notifications, 1 unread' })).toBeTruthy();
    rerender(<NotificationBell {...all} unread={120} />);
    expect(screen.getByRole('status').textContent).toBe('Notifications, 120 unread');
    expect(screen.getByText('99+')).toBeTruthy();
    rerender(<NotificationBell {...all} unread={0} />);
    expect(screen.getByRole('button', { name: 'Notifications' })).toBeTruthy();
    expect(screen.getByRole('status').textContent).toBe('');
  });

  it('opens with the keyboard and reports the picked row', () => {
    const { open, onSelect } = setup();
    open();
    expect(screen.getByRole('menuitem', { name: 'Leave approved' })).toBeTruthy();
    fireEvent.keyDown(screen.getByRole('menuitem', { name: 'Contract, Ana, ends Jan 4, Unread' }), {
      key: 'Enter',
    });
    expect(onSelect).toHaveBeenCalledExactlyOnceWith(items[0]);
  });

  it('marks all as read without closing, and drops the row once done', () => {
    const { open, onMarkAllRead, rerender, all } = setup();
    open();
    fireEvent.click(screen.getByRole('menuitem', { name: 'Mark all as read' }));
    expect(onMarkAllRead).toHaveBeenCalledOnce();
    rerender(<NotificationBell {...all} unread={0} />);
    expect(screen.queryByRole('menuitem', { name: 'Mark all as read' })).toBeNull();
    expect(screen.getByRole('menuitem', { name: 'View all' })).toBeTruthy();
  });

  it('tells an empty list from a failed load', () => {
    const { open, rerender, all } = setup({ items: [], unread: 0 });
    open();
    expect(screen.getByText("You're all caught up")).toBeTruthy();
    rerender(<NotificationBell {...all} error />);
    expect(screen.getByText("Notifications didn't load")).toBeTruthy();
  });
});
