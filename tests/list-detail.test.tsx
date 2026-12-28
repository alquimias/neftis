// @vitest-environment jsdom
/** List beside detail: the chosen row is marked for assistive tech, the arrow
 *  keys walk the rows, and search, paging and back only report. */
import { afterEach, describe, expect, it, vi } from 'vitest';
import { cleanup, fireEvent, render, screen } from '@testing-library/react';
import { ListDetail, type ListDetailProps } from '#registry/blocks/list-detail';

afterEach(cleanup);

class ResizeObserverStub {
  observe() {}
  unobserve() {}
  disconnect() {}
}
globalThis.ResizeObserver ??= ResizeObserverStub as unknown as typeof ResizeObserver;

const items = [
  { id: 'a', title: 'Ana Ríos', description: 'Driver', meta: '1/2', status: '1 expired' },
  { id: 'b', title: 'Beto Sáenz', meta: '0/2' },
  { id: 'c', title: 'Caro Toro' },
];

function setup(props: Partial<ListDetailProps> = {}) {
  const onSelect = vi.fn();
  const onSearchChange = vi.fn();
  const onPageChange = vi.fn();
  const onBack = vi.fn();
  const all: ListDetailProps = {
    label: 'Workers',
    items,
    selectedId: 'a',
    onSelect,
    search: '',
    onSearchChange,
    page: 1,
    totalPages: 3,
    onPageChange,
    onBack,
    children: <p>Folder</p>,
    ...props,
  };
  const view = render(<ListDetail {...all} />);
  return { ...view, all, onSelect, onSearchChange, onPageChange, onBack };
}

const row = (name: RegExp) => screen.getByRole('button', { name });

describe('ListDetail', () => {
  it('marks only the chosen row and reports a pick', () => {
    const { onSelect } = setup();
    expect(row(/Ana Ríos/).getAttribute('aria-current')).toBe('true');
    expect(row(/Beto Sáenz/).getAttribute('aria-current')).toBeNull();
    expect(row(/Ana Ríos/).textContent).toContain('1 expired');
    fireEvent.click(row(/Beto Sáenz/));
    expect(onSelect).toHaveBeenCalledWith('b');
  });

  it('walks the rows with the arrow keys, Home and End', () => {
    setup();
    row(/Ana Ríos/).focus();
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(row(/Beto Sáenz/));
    fireEvent.keyDown(document.activeElement!, { key: 'End' });
    expect(document.activeElement).toBe(row(/Caro Toro/));
    fireEvent.keyDown(document.activeElement!, { key: 'ArrowDown' });
    expect(document.activeElement).toBe(row(/Caro Toro/));
    fireEvent.keyDown(document.activeElement!, { key: 'Home' });
    expect(document.activeElement).toBe(row(/Ana Ríos/));
  });

  it('reports the search text and the page asked for', () => {
    const { onSearchChange, onPageChange } = setup();
    fireEvent.change(screen.getByRole('textbox'), { target: { value: 'an' } });
    expect(onSearchChange).toHaveBeenCalledWith('an');
    expect(
      (screen.getByRole('button', { name: 'Previous page' }) as HTMLButtonElement).disabled,
    ).toBe(true);
    fireEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onPageChange).toHaveBeenCalledWith(2);
    expect(screen.getByText('Page 1 of 3')).toBeTruthy();
  });

  it('shows no pager for a single page', () => {
    setup({ totalPages: 1 });
    expect(screen.queryByRole('button', { name: 'Next page' })).toBeNull();
  });

  it('says so when nothing matches, and holds rows back while loading', () => {
    const { rerender, all } = setup({ items: [] });
    expect(screen.getByText('No results')).toBeTruthy();
    rerender(<ListDetail {...all} loading />);
    expect(screen.queryByText('No results')).toBeNull();
    expect(screen.queryByRole('button', { name: /Ana/ })).toBeNull();
  });

  it('says which pane a narrow screen shows, and offers the way back', () => {
    const { rerender, all, onBack, container } = setup();
    const root = () => container.querySelector('[data-slot="list-detail"]')!;
    expect(root().getAttribute('data-detail-open')).toBeNull();
    rerender(<ListDetail {...all} detailOpen />);
    expect(root().getAttribute('data-detail-open')).toBe('true');
    fireEvent.click(screen.getByRole('button', { name: 'Back to the list' }));
    expect(onBack).toHaveBeenCalled();
  });
});
