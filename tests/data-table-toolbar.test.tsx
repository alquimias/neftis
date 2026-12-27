// @vitest-environment jsdom
import { cleanup, fireEvent, render, screen, waitFor } from '@testing-library/react';
import { useState } from 'react';
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest';
import { DataTable, useDataTable, type ColumnDef } from '#components/ui/data-table';
import { DataTableToolbar, type DataTableView } from '#registry/blocks/data-table-toolbar';

interface Row {
  id: string;
  name: string;
  status: string;
}
const ROWS: Row[] = [
  { id: '1', name: 'Ada', status: 'open' },
  { id: '2', name: 'Bob', status: 'closed' },
];
const COLUMNS: ColumnDef<Row>[] = [
  { accessorKey: 'name', header: 'Name' },
  {
    accessorKey: 'status',
    header: 'Status',
    meta: {
      filter: { type: 'options', options: ['open', 'closed'], multiple: false, operators: false },
    },
  },
];

const onViews = vi.fn();

function Demo({ savable = true }: { savable?: boolean }) {
  const [views, setViews] = useState<DataTableView[]>([]);
  const table = useDataTable<Row>({ data: ROWS, columns: COLUMNS, getRowId: (row) => row.id });
  return (
    <>
      <DataTableToolbar
        table={table}
        views={savable ? views : undefined}
        onViewsChange={
          savable
            ? (next) => {
                onViews(next);
                setViews(next);
              }
            : undefined
        }
      />
      <DataTable table={table} />
    </>
  );
}

async function addStatusFilter() {
  fireEvent.pointerDown(screen.getByRole('button', { name: 'Filter' }), { button: 0 });
  fireEvent.click(await screen.findByRole('menuitem', { name: 'Status' }));
}

beforeAll(() => {
  globalThis.DOMRect ??= class {
    width = 0;
    left = 0;
    right = 0;
  } as unknown as typeof DOMRect;
  globalThis.ResizeObserver ??= class {
    observe() {}
    unobserve() {}
    disconnect() {}
  };
  Element.prototype.scrollIntoView ??= () => {};
  Range.prototype.getBoundingClientRect ??= () => new DOMRect();
  globalThis.CSS ??= { escape: (value: string) => value } as unknown as typeof CSS;
  window.matchMedia ??= (query: string) =>
    ({
      matches: false,
      media: query,
      addEventListener() {},
      removeEventListener() {},
    }) as unknown as MediaQueryList;
});
afterEach(() => {
  cleanup();
  onViews.mockClear();
});

describe('DataTableToolbar', () => {
  it('takes one option at a time, with no condition menu, when the filter says so', async () => {
    render(<Demo />);
    await addStatusFilter();
    fireEvent.click(await screen.findByRole('menuitemcheckbox', { name: 'open' }));
    expect(screen.getByText('Ada')).toBeTruthy();
    expect(screen.queryByText('Bob')).toBeNull();
    expect(screen.queryByRole('button', { name: 'Status: is' })).toBeNull();

    fireEvent.pointerDown(await screen.findByRole('button', { name: 'Status is open' }), {
      button: 0,
    });
    fireEvent.click(await screen.findByRole('menuitemcheckbox', { name: 'closed' }));
    expect(screen.queryByText('Ada')).toBeNull();
    expect(screen.getByText('Bob')).toBeTruthy();
  });

  it('saves the filters as a view and goes back to all the rows', async () => {
    render(<Demo />);
    expect(screen.queryByRole('tablist')).toBeNull();
    await addStatusFilter();
    fireEvent.click(await screen.findByRole('menuitemcheckbox', { name: 'open' }));
    fireEvent.click(await screen.findByRole('button', { name: 'Save view' }));

    expect(onViews.mock.calls[0][0]).toMatchObject([
      {
        id: 1,
        state: { columnFilters: [{ id: 'status', value: { kind: 'options', values: ['open'] } }] },
      },
    ]);
    const all = await screen.findByRole('tab', { name: 'All' });
    fireEvent.mouseDown(all, { button: 0 });
    fireEvent.click(all);
    await waitFor(() => expect(screen.getByText('Bob')).toBeTruthy());
  });

  it('offers no views when nobody keeps them', async () => {
    render(<Demo savable={false} />);
    await addStatusFilter();
    fireEvent.click(await screen.findByRole('menuitemcheckbox', { name: 'open' }));
    expect(screen.queryByRole('button', { name: 'Save view' })).toBeNull();
  });
});
