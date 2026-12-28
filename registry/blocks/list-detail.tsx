'use client';

import { useEffect, useRef, type KeyboardEvent, type ReactNode } from 'react';
import { Button } from '#components/ui/button';
import { FluidHoverHighlight } from '#components/ui/fluid-hover-highlight';
import { InputField, InputGroup } from '#components/ui/input-group';
import { Skeleton } from '#components/ui/skeleton';
import { useFluidHover, useRegisterFluidHoverItem } from '#hooks/use-fluid-hover';
import { fontWeights } from '#lib/font-weight';
import { useIcons } from '#lib/icon-context';
import { useShape } from '#lib/shape-context';
import { useSize } from '#lib/size-context';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// A list beside the thing chosen in it: search, filters, rows and paging on
// the leading side, the chosen item's detail on the trailing one.
//
// The layout answers to the block's OWN width. With room for both it draws two
// columns; without it shows one pane, the list or the detail, and the detail
// carries the way back. Which of the two a narrow block shows is `detailOpen`,
// apart from `selectedId`: a wide screen may mark a first row by default while
// a phone still opens on the list.
//
// The page owns the data. It searches, filters and pages wherever it wants and
// passes rows already worded, so the block never fetches or formats.
//
// Rows are buttons, so Tab reaches them; the arrows, Home and End walk them
// too. The chosen one carries aria-current, a heavier title and the active
// fill, and one fluid hover highlight glides over the rest.
// ---------------------------------------------------------------------------

export interface ListDetailItem {
  id: string;
  title: string;
  /** One line under the title. */
  description?: string;
  /** A short figure on the trailing edge, such as progress. */
  meta?: ReactNode;
  /** The row's state, under the description. Word it: never color alone. */
  status?: ReactNode;
}

export interface ListDetailLabels {
  search?: string;
  empty?: string;
  back?: string;
  previous?: string;
  next?: string;
  page?: (page: number, totalPages: number) => string;
}

const LABELS: Required<ListDetailLabels> = {
  search: 'Search',
  empty: 'No results',
  back: 'Back to the list',
  previous: 'Previous page',
  next: 'Next page',
  page: (page, totalPages) => `Page ${page} of ${totalPages}`,
};

export interface ListDetailProps {
  /** Names the list for assistive tech. */
  label: string;
  items: readonly ListDetailItem[];
  selectedId?: string | null;
  onSelect: (id: string) => void;
  /** A narrow block shows the detail instead of the list. */
  detailOpen?: boolean;
  /** The back button of a narrow block: the page closes the detail. */
  onBack: () => void;
  search: string;
  onSearchChange: (value: string) => void;
  /** Controls under the search, such as Select fields. */
  filters?: ReactNode;
  page?: number;
  totalPages?: number;
  onPageChange?: (page: number) => void;
  loading?: boolean;
  /** The detail of the chosen item, or what to say when there is none. */
  children: ReactNode;
  labels?: ListDetailLabels;
  className?: string;
}

function ListDetail({
  label,
  items,
  selectedId = null,
  onSelect,
  detailOpen = false,
  onBack,
  search,
  onSearchChange,
  filters,
  page = 1,
  totalPages = 1,
  onPageChange,
  loading = false,
  children,
  labels,
  className,
}: ListDetailProps) {
  const icons = useIcons();
  const Back = icons['arrow-left'];
  const Previous = icons['arrow-left'];
  const Next = icons['arrow-right'];
  const sizeClasses = useSize();
  const copy = { ...LABELS, ...labels };
  const listRef = useRef<HTMLUListElement>(null);
  const backRef = useRef<HTMLDivElement>(null);
  const hover = useFluidHover(listRef);
  const shape = useShape();
  const wasOpen = useRef(detailOpen);

  const rows = () => [
    ...(listRef.current?.querySelectorAll<HTMLButtonElement>('button[data-row]') ?? []),
  ];

  // On a narrow block the pane that was focused goes away with the switch, so
  // focus follows: to the back button, and back to the chosen row. On a wide
  // one the back button is not displayed and nothing moves.
  useEffect(() => {
    if (wasOpen.current === detailOpen) return;
    wasOpen.current = detailOpen;
    const back = backRef.current;
    if (!back || getComputedStyle(back).display === 'none') return;
    if (detailOpen) back.querySelector('button')?.focus();
    else (rows().find((row) => row.getAttribute('aria-current')) ?? rows()[0])?.focus();
  }, [detailOpen]);

  const onKeyDown = (event: KeyboardEvent<HTMLUListElement>) => {
    const all = rows();
    const at = all.indexOf(event.target as HTMLButtonElement);
    const to = {
      ArrowDown: Math.min(at + 1, all.length - 1),
      ArrowUp: Math.max(at - 1, 0),
      Home: 0,
      End: all.length - 1,
    }[event.key];
    if (at < 0 || to === undefined) return;
    event.preventDefault();
    all[to]?.focus();
  };

  return (
    <div
      data-slot="list-detail"
      data-detail-open={detailOpen || undefined}
      className={cn('@container/list-detail group/list-detail w-full min-w-0', className)}
    >
      <div className="flex min-w-0 items-start gap-6">
        <div
          data-slot="list-detail-list"
          className="flex min-w-0 flex-1 flex-col gap-3 group-data-[detail-open]/list-detail:hidden @3xl/list-detail:w-80 @3xl/list-detail:flex-none @3xl/list-detail:group-data-[detail-open]/list-detail:flex"
        >
          <InputGroup className="w-full">
            <InputField
              index={0}
              label={copy.search}
              labelHidden
              placeholder={copy.search}
              icon={icons.search}
              value={search}
              onChange={onSearchChange}
            />
          </InputGroup>
          {filters}
          {loading ? (
            <div aria-busy className="flex flex-col gap-2">
              {[0, 1, 2, 3, 4].map((n) => (
                <Skeleton key={n} className="h-14 w-full" />
              ))}
            </div>
          ) : items.length === 0 ? (
            <p className={cn('px-3 py-6 text-center text-muted-foreground', sizeClasses.type.body)}>
              {copy.empty}
            </p>
          ) : (
            <ul
              ref={listRef}
              aria-label={label}
              onKeyDown={onKeyDown}
              onMouseEnter={hover.handlers.onMouseEnter}
              onMouseMove={hover.handlers.onMouseMove}
              onMouseLeave={hover.handlers.onMouseLeave}
              className="relative flex flex-col gap-0.5"
            >
              <FluidHoverHighlight hover={hover} className={shape.bg} />
              {items.map((item, index) => (
                <Row
                  key={item.id}
                  item={item}
                  index={index}
                  selected={item.id === selectedId}
                  registerItem={hover.registerItem}
                  onSelect={onSelect}
                />
              ))}
            </ul>
          )}
          {totalPages > 1 && onPageChange ? (
            <div className="flex items-center justify-between gap-2">
              <span className={cn('text-muted-foreground', sizeClasses.type.caption)}>
                {copy.page(page, totalPages)}
              </span>
              <div className="flex gap-1">
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={copy.previous}
                  disabled={page <= 1}
                  onClick={() => onPageChange(page - 1)}
                >
                  <Previous strokeWidth={1.5} />
                </Button>
                <Button
                  variant="ghost"
                  size="icon"
                  aria-label={copy.next}
                  disabled={page >= totalPages}
                  onClick={() => onPageChange(page + 1)}
                >
                  <Next strokeWidth={1.5} />
                </Button>
              </div>
            </div>
          ) : null}
        </div>
        <div
          data-slot="list-detail-detail"
          className="hidden min-w-0 flex-1 flex-col gap-3 group-data-[detail-open]/list-detail:flex @3xl/list-detail:flex"
        >
          <div ref={backRef} className="@3xl/list-detail:hidden">
            <Button variant="ghost" onClick={onBack}>
              <Back strokeWidth={1.5} />
              {copy.back}
            </Button>
          </div>
          {children}
        </div>
      </div>
    </div>
  );
}

function Row({
  item,
  index,
  selected,
  registerItem,
  onSelect,
}: {
  item: ListDetailItem;
  index: number;
  selected: boolean;
  registerItem: (index: number, element: HTMLElement | null) => void;
  onSelect: (id: string) => void;
}) {
  const ref = useRef<HTMLLIElement>(null);
  const shape = useShape();
  const sizeClasses = useSize();
  useRegisterFluidHoverItem(registerItem, index, ref);

  return (
    <li ref={ref} className="relative">
      <button
        type="button"
        data-row
        aria-current={selected ? 'true' : undefined}
        onClick={() => onSelect(item.id)}
        className={cn(
          'relative flex w-full cursor-pointer flex-col gap-0.5 px-3 py-2 text-left outline-none focus-visible:ring-1 focus-visible:ring-ring',
          selected && 'bg-active',
          shape.bg,
        )}
      >
        <span className="flex w-full items-start justify-between gap-3">
          {/* The semibold sizer keeps the row from reflowing on selection. */}
          <span className={cn('inline-grid min-w-0 text-foreground', sizeClasses.type.body)}>
            <span
              aria-hidden
              className="invisible col-start-1 row-start-1 truncate"
              style={{ fontVariationSettings: fontWeights.semibold }}
            >
              {item.title}
            </span>
            <span
              className="col-start-1 row-start-1 truncate"
              style={{
                fontVariationSettings: selected ? fontWeights.semibold : fontWeights.normal,
              }}
            >
              {item.title}
            </span>
          </span>
          {item.meta ? (
            <span
              className={cn(
                'shrink-0 text-muted-foreground tabular-nums',
                sizeClasses.type.caption,
              )}
            >
              {item.meta}
            </span>
          ) : null}
        </span>
        {item.description ? (
          <span className={cn('truncate text-muted-foreground', sizeClasses.type.caption)}>
            {item.description}
          </span>
        ) : null}
        {item.status ? <span className="flex flex-wrap gap-1 pt-0.5">{item.status}</span> : null}
      </button>
    </li>
  );
}

ListDetail.displayName = 'ListDetail';

export { ListDetail };
