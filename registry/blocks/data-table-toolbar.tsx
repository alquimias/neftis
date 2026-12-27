'use client';

import { useState, type ReactNode } from 'react';
import type { Table } from '@tanstack/react-table';
import { AnimatePresence, motion } from 'motion/react';
import { Button } from '#components/ui/button';
import {
  DataTableFilterChips,
  DataTableFilters,
  DataTableSearch,
  DataTableViewOptions,
  type DataTableExtras,
  type TableState,
} from '#components/ui/data-table';
import { TooltipGroup } from '#components/ui/tooltip';
import { spring } from '#lib/springs';
import { cn } from '#lib/utils';
import { ViewTabs } from './data-table-view-tabs';

// ---------------------------------------------------------------------------
// The rows over a DataTable, already composed: the saved views on the left,
// the Filter, Columns and Search buttons at the right end, and the filter
// chips on their own row under them. Every screen with a table gets the same
// bar, so a reader finds each control in the same place.
//
// The table owns its state and the caller keeps the views (storage, a
// database): the bar only reads and sets both. A view is applied through the
// table's own setters, one per slice, so it reaches a table whose filters,
// sort or search are controlled from outside (a URL, a server).
// ---------------------------------------------------------------------------

type DataTableViewState = Pick<
  TableState,
  'columnFilters' | 'globalFilter' | 'sorting' | 'columnOrder' | 'columnVisibility'
>;

/** A saved view: the table's state, named. Plain JSON. */
interface DataTableView {
  /** Stable through renames and reorders. */
  id: number;
  name: string;
  state: DataTableViewState;
}

interface DataTableToolbarLabels {
  /** The first tab: the table as it starts. */
  allView?: string;
  saveView?: string;
  /** The name a new view starts with, before it is renamed. */
  newView?: (count: number) => string;
  views?: string;
  viewName?: string;
  deleteView?: string;
}

const LABELS: Required<DataTableToolbarLabels> = {
  allView: 'All',
  saveView: 'Save view',
  newView: (count) => `View ${count}`,
  views: 'Views',
  viewName: 'View name',
  deleteView: 'Delete view',
};

/** JSON with sorted keys, so two states compare by their values. */
function stableJson(value: unknown): string {
  return JSON.stringify(value, (_, v) =>
    v && typeof v === 'object' && !Array.isArray(v)
      ? Object.fromEntries(Object.entries(v).sort(([a], [b]) => a.localeCompare(b)))
      : v,
  );
}

/** What two views are compared by. Only the hidden columns count: an empty
 *  visibility and one listing every column as shown say the same thing. */
function viewKey(state: Partial<DataTableViewState>): string {
  const visibility = state.columnVisibility ?? {};
  return stableJson([
    state.columnFilters ?? [],
    state.globalFilter ?? '',
    state.sorting ?? [],
    state.columnOrder ?? [],
    Object.keys(visibility)
      .filter((id) => visibility[id] === false)
      .sort(),
  ]);
}

function viewStateOf(state: Partial<TableState>): DataTableViewState {
  return {
    columnFilters: state.columnFilters ?? [],
    globalFilter: state.globalFilter ?? '',
    sorting: state.sorting ?? [],
    columnOrder: state.columnOrder ?? [],
    columnVisibility: state.columnVisibility ?? {},
  };
}

interface DataTableToolbarProps<TData> {
  /** What `useDataTable` returns. */
  table: Table<TData>;
  /** The search button and its field. @default true */
  search?: boolean;
  /** The search's placeholder, also its accessible name. Defaults to the
   *  table's `labels.searchPlaceholder`. */
  searchPlaceholder?: string;
  /** The Filter button and the chips row. @default true */
  filters?: boolean;
  /** The Columns menu. @default true */
  columns?: boolean;
  /** The saved views, for a table people come back to. Omitted, the bar has
   *  no views. */
  views?: readonly DataTableView[];
  onViewsChange?: (views: DataTableView[]) => void;
  /** Anything left out keeps its English default. */
  labels?: DataTableToolbarLabels;
  /** Controls of the table's own (an export button), after the icons. */
  children?: ReactNode;
  className?: string;
}

function DataTableToolbar<TData>({
  table,
  search = true,
  searchPlaceholder,
  filters = true,
  columns = true,
  views,
  onViewsChange,
  labels: ownLabels,
  children,
  className,
}: DataTableToolbarProps<TData>) {
  // The table is one object for its whole life: compiled, this part would
  // never see it change (see useDataTable).
  'use no memo';
  const labels = { ...LABELS, ...ownLabels };
  // Saved views save what the filters set: off without them.
  const saved = filters && onViewsChange ? (views ?? []) : [];
  const canSave = filters && !!onViewsChange;
  const now = viewKey(table.getState());
  // The open view, by id. A table that mounts already filtered (a shared
  // URL) opens on the view that says the same, if there is one.
  const [openId, setOpenId] = useState<number | null>(
    () => saved.find((view) => viewKey(view.state) === now)?.id ?? null,
  );
  const openAt = saved.findIndex((view) => view.id === openId);
  const openState = openAt === -1 ? viewStateOf(table.initialState) : saved[openAt].state;
  const changed = viewKey(openState) !== now;
  const [nameNext, setNameNext] = useState<number | null>(null);

  const apply = (state: DataTableViewState) => {
    (table as Partial<DataTableExtras>).captureLayout?.();
    table.setColumnFilters(state.columnFilters);
    table.setGlobalFilter(state.globalFilter);
    table.setSorting(state.sorting);
    table.setColumnOrder(state.columnOrder);
    table.setColumnVisibility(state.columnVisibility);
    table.setPageIndex(0);
  };
  const openView = (tab: number) => {
    const view = tab === 0 ? null : saved[tab - 1];
    if (view === undefined) return;
    apply(view ? view.state : viewStateOf(table.initialState));
    setOpenId(view?.id ?? null);
  };
  const saveView = () => {
    const id = saved.reduce((max, view) => Math.max(max, view.id), 0) + 1;
    onViewsChange?.([
      ...saved,
      { id, name: labels.newView(saved.length + 1), state: viewStateOf(table.getState()) },
    ]);
    setOpenId(id);
    // Its name is asked for in place, on the new tab.
    setNameNext(saved.length + 1);
  };
  const deleteView = (at: number) => {
    const view = saved[at];
    onViewsChange?.(saved.filter((_, i) => i !== at));
    if (view?.id === openId) openView(0);
  };
  const moveView = (from: number, to: number) => {
    const next = [...saved];
    const [moved] = next.splice(from - 1, 1);
    next.splice(to - 1, 0, moved);
    onViewsChange?.(next);
  };

  return (
    <div data-slot="data-table-toolbar" className={cn('flex w-full flex-col gap-2', className)}>
      <div className="flex flex-wrap items-center gap-1">
        {/* The views take the row's free room and scroll sideways inside it.
            They fade in with the first saved one: the row is already there,
            so nothing moves. */}
        <div className="min-w-0 flex-1">
          <AnimatePresence initial={false}>
            {saved.length > 0 && (
              <motion.div
                key="views"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0, transition: spring.fast.exit }}
                transition={spring.fast}
              >
                <ViewTabs
                  first={labels.allView}
                  views={saved}
                  selected={openAt + 1}
                  onSelect={openView}
                  onRename={(at, name) =>
                    onViewsChange?.(
                      saved.map((view, i) => (i === at ? { ...view, name } : view)),
                    )
                  }
                  onDelete={deleteView}
                  onMove={moveView}
                  nameRequest={nameNext}
                  onNameRequested={() => setNameNext(null)}
                  labels={labels}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
        {/* The icons share one tooltip bubble that glides between them. */}
        <TooltipGroup>
          {filters && <DataTableFilters table={table} />}
          {columns && <DataTableViewOptions table={table} />}
          {search && <DataTableSearch table={table} placeholder={searchPlaceholder} />}
        </TooltipGroup>
        {children && <div className="ml-1 flex flex-wrap items-center gap-2">{children}</div>}
      </div>
      {filters && (
        <DataTableFilterChips table={table}>
          {canSave && changed && (
            <Button variant="ghost" onClick={saveView}>
              {labels.saveView}
            </Button>
          )}
        </DataTableFilterChips>
      )}
    </div>
  );
}

export { DataTableToolbar };
export type { DataTableToolbarProps, DataTableToolbarLabels, DataTableView, DataTableViewState };
