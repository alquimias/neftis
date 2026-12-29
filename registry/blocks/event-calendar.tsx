'use client';

import '@fullcalendar/react/skeleton.css';

import FullCalendar, {
  joinClassNames,
  useCalendarController,
  type CalendarOptions,
  type DayCellInfo,
  type DayHeaderInfo,
  type EventInput,
  type LocaleInput,
} from '@fullcalendar/react';
import dayGridPlugin from '@fullcalendar/react/daygrid';
import interactionPlugin from '@fullcalendar/react/interaction';
import listPlugin from '@fullcalendar/react/list';
import timeGridPlugin from '@fullcalendar/react/timegrid';
import esLocale from '@fullcalendar/react/locales/es';
import { useEffect, useMemo, useRef } from 'react';
import { badgeColors, type BadgeColor } from '#components/ui/badge';
import { Tabs, TabsItem } from '#components/ui/tabs';
import { Toolbar, ToolbarButton } from '#components/ui/toolbar';
import { fontWeights } from '#lib/font-weight';
import { useIcons } from '#lib/icon-context';
import { typeClass, useSize } from '#lib/size-context';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// A calendar of events by month, week, day or as an agenda. FullCalendar is
// the engine: it lays out the grid, splits multi-day events across weeks,
// collapses a crowded day into "+N" and opens its popover. Everything it
// draws is styled here from the Neftis theme, and the controls above it are
// Neftis pieces:
//
// - FullCalendar's stock themes and its built-in toolbar are not used. Only
//   `skeleton.css` (structure, no colors) is imported, and every part of the
//   grid takes its classes from the options below: theme variables for color,
//   the type scale for text, the surface ladder for the popover.
// - The toolbar is a Neftis Toolbar (previous, today, next) and, when the
//   page offers more than one view, Neftis Tabs to switch between them. Both
//   drive the calendar through FullCalendar's controller.
// - An event's hue comes from the Badge palette (`color`), tinted toward the
//   background the way the solid Badge is, so a status reads the same in the
//   calendar as in a table next to it.
//
// The block never fetches or formats domain data. The page hands over the
// events with their dates and a hue; the block reports which period is on
// screen (`onPeriodChange`) and which event or day was pressed.
//
// Motion: none of its own. Moving between periods swaps the grid in place,
// the way a table swaps its page; the Toolbar and Tabs keep their own springs.
//
// Only the MIT views are registered (day grid, time grid, list). Resource and
// timeline views are FullCalendar's paid Scheduler and are not part of this
// block.
// ---------------------------------------------------------------------------

/** The views the block offers, by the name the page uses. */
export type EventCalendarView = 'month' | 'week' | 'day' | 'agenda';

const VIEW_TYPE: Record<EventCalendarView, string> = {
  month: 'dayGridMonth',
  week: 'timeGridWeek',
  day: 'timeGridDay',
  agenda: 'listMonth',
};

const VIEW_BY_TYPE: Record<string, EventCalendarView> = {
  dayGridMonth: 'month',
  timeGridWeek: 'week',
  timeGridDay: 'day',
  listMonth: 'agenda',
};

/** Spanish labels, the default. Pass `labels` to translate the block. */
const DEFAULT_LABELS = {
  previous: 'Anterior',
  next: 'Siguiente',
  today: 'Hoy',
  views: 'Vista del calendario',
  month: 'Mes',
  week: 'Semana',
  day: 'Día',
  agenda: 'Agenda',
};

export type EventCalendarLabels = typeof DEFAULT_LABELS;

export interface EventCalendarEvent {
  id: string;
  title: string;
  /** `yyyy-mm-dd` for an all-day event, or an ISO date-time. */
  start: string | Date;
  /** Exclusive end, FullCalendar's convention: an all-day event on the 3rd
   *  and 4th ends on the 5th. Omit for a one-day or point event. */
  end?: string | Date;
  /** Defaults to true when `start` is a bare `yyyy-mm-dd`. */
  allDay?: boolean;
  /** Badge hue for the event. Gray when omitted. */
  color?: BadgeColor;
}

export interface EventCalendarPeriod {
  /** First day of the period shown (the 1st of the month in month view). */
  start: Date;
  /** Exclusive end of the period shown. */
  end: Date;
  view: EventCalendarView;
}

export interface EventCalendarProps {
  events: EventCalendarEvent[];
  /** The views offered, in tab order. One view hides the tabs. Default month. */
  views?: EventCalendarView[];
  /** The view to open on. Defaults to the first of `views`. */
  defaultView?: EventCalendarView;
  /** A date inside the period to show. When it changes, the calendar moves
   *  there; the page can keep it in the URL. */
  date?: string | Date;
  /** Called with the period on screen after every move or view change. */
  onPeriodChange?: (period: EventCalendarPeriod) => void;
  /** Makes every event a control and reports its id when pressed. */
  onEventPress?: (id: string) => void;
  /** Makes every day a control and reports it (local midnight) when pressed. */
  onDayPress?: (date: Date) => void;
  /** Events shown per day in month view before "+N" collapses the rest. */
  maxEventsPerDay?: number;
  /** FullCalendar locale. Spanish by default. */
  locale?: LocaleInput;
  /** 0 = Sunday … 6 = Saturday. Monday by default. */
  firstDay?: number;
  labels?: Partial<EventCalendarLabels>;
  className?: string;
  'aria-label'?: string;
}

// Neutral tones, all from the theme.
const FOCUS = 'focus-visible:outline-1 focus-visible:outline-[color:var(--focus-ring)]';
const FOCUS_INSET = `${FOCUS} focus-visible:-outline-offset-1`;
const HOVER = 'hover:bg-hover';
const LINE = 'border-border';
const MUTED_LINE = 'border-[color:color-mix(in_oklab,var(--border)_50%,transparent)]';

// Event fills: the hue mixed toward the background, opaque so grid lines never
// show through, and a step darker under the pointer.
const EVENT_FILL = 'bg-[color-mix(in_oklab,var(--fc-event-color)_16%,var(--background))]';
const EVENT_FILL_HOVER =
  'hover:bg-[color-mix(in_oklab,var(--fc-event-color)_24%,var(--background))]';
const EVENT_TEXT = 'text-[color:color-mix(in_oklab,var(--fc-event-color)_35%,var(--foreground))]';

const dayHeaderBorder = (info: DayHeaderInfo) =>
  joinClassNames(!info.inPopover && joinClassNames('border', info.isNarrow ? 'border-transparent' : MUTED_LINE));

const dayCellBorder = (info: DayCellInfo) => (info.isMajor ? LINE : MUTED_LINE);

function toEventInput(event: EventCalendarEvent): EventInput {
  return {
    id: event.id,
    title: event.title,
    start: event.start,
    end: event.end,
    allDay: event.allDay,
    color: badgeColors[event.color ?? 'gray'],
  };
}

/** A month, week, day or agenda calendar, drawn with the Neftis theme. */
function EventCalendar({
  events,
  views = ['month'],
  defaultView,
  date,
  onPeriodChange,
  onEventPress,
  onDayPress,
  maxEventsPerDay = 3,
  locale = esLocale,
  firstDay = 1,
  labels: labelsProp,
  className,
  'aria-label': ariaLabel,
}: EventCalendarProps) {
  const labels = { ...DEFAULT_LABELS, ...labelsProp };
  const controller = useCalendarController();
  const sizeClasses = useSize();
  const icons = useIcons();
  const ChevronRight = icons['chevron-right'];
  const X = icons.x;

  const compact = sizeClasses.variant === 'compact' ? 'compact' : 'default';
  const caption = typeClass('caption', compact);
  const micro = typeClass('micro', compact);
  const body = typeClass('body', compact);

  const initialView = VIEW_TYPE[defaultView ?? views[0] ?? 'month'];
  const currentView = VIEW_BY_TYPE[controller.view?.type ?? initialView] ?? 'month';
  const eventInputs = useMemo(() => events.map(toEventInput), [events]);

  // Follow `date` from the page. The first render opens on it through
  // `initialDate`; later changes move the calendar.
  const dateKey = date === undefined ? '' : new Date(date).toDateString();
  const lastDateKey = useRef(dateKey);
  useEffect(() => {
    if (!date || dateKey === lastDateKey.current) return;
    lastDateKey.current = dateKey;
    controller.gotoDate(date);
  }, [controller, date, dateKey]);

  const onPeriodChangeRef = useRef(onPeriodChange);
  onPeriodChangeRef.current = onPeriodChange;

  const title = controller.view?.title ?? '';

  const options: CalendarOptions = {
    plugins: [dayGridPlugin, timeGridPlugin, listPlugin, interactionPlugin],
    initialView,
    initialDate: date,
    locale,
    firstDay,
    events: eventInputs,
    headerToolbar: false,
    height: 'auto',
    dayMaxEvents: maxEventsPerDay,
    eventDisplay: 'block',
    eventInteractive: Boolean(onEventPress),
    dayNarrowWidth: 100,
    datesSet: (info) => {
      // `currentStart` is the 1st of the month in month view, where the grid
      // itself starts on the Monday before it.
      onPeriodChangeRef.current?.({
        start: info.view.currentStart,
        end: info.view.currentEnd,
        view: VIEW_BY_TYPE[info.view.type] ?? 'month',
      });
    },
    eventClick: onEventPress
      ? (info) => {
          info.jsEvent.preventDefault();
          onEventPress(info.event.id);
        }
      : undefined,
    dateClick: onDayPress ? (info) => onDayPress(info.date) : undefined,

    /* Root and view ------------------------------------------------------ */

    className: 'bg-card text-foreground',
    viewClass: (info) =>
      joinClassNames(
        'border',
        LINE,
        !info.borderlessX && 'rounded-lg',
        !info.isHeightAuto && 'overflow-hidden',
      ),

    /* Events -------------------------------------------------------------- */

    eventClass: FOCUS,
    blockEventClass: (info) =>
      joinClassNames(
        'group relative border-transparent',
        EVENT_FILL,
        info.isInteractive && EVENT_FILL_HOVER,
      ),
    blockEventInnerClass: EVENT_TEXT,
    blockEventTimeClass: (info) =>
      joinClassNames('overflow-hidden whitespace-nowrap', info.isShort ? 'order-1 shrink-100' : 'shrink-1'),
    blockEventTitleClass: (info) =>
      joinClassNames('overflow-hidden whitespace-nowrap', info.isShort ? 'shrink-1' : 'shrink-100'),
    rowEventClass: (info) =>
      joinClassNames(
        'mb-px border-y',
        info.isStart && joinClassNames('border-s', info.isNarrow ? 'rounded-s-sm' : 'rounded-s-md'),
        info.isEnd && joinClassNames('border-e', info.isNarrow ? 'rounded-e-sm' : 'rounded-e-md'),
      ),
    rowEventInnerClass: (info) =>
      joinClassNames('flex flex-row items-center', info.isNarrow ? `py-px ${micro}` : `py-0.5 ${caption}`),
    rowEventTimeClass: (info) => (info.isNarrow ? 'ps-0.5' : 'ps-1.5'),
    rowEventTitleClass: (info) => (info.isNarrow ? 'px-0.5' : 'px-1.5'),
    columnEventClass: (info) =>
      joinClassNames(
        'border-x ring ring-[color:var(--background)]',
        info.isStart && joinClassNames('rounded-t-md border-t', info.isNarrow ? 'mt-px' : 'mt-0.5'),
        info.isEnd && joinClassNames('rounded-b-md border-b', info.isNarrow ? 'mb-px' : 'mb-0.5'),
      ),
    columnEventInnerClass: (info) =>
      joinClassNames(
        'flex',
        info.isShort
          ? 'flex-row items-center gap-1 p-1'
          : joinClassNames('flex-col', info.isNarrow ? 'px-1 py-0.5' : 'px-1.5 py-1'),
        info.isShort || info.isNarrow ? micro : caption,
      ),
    columnEventTitleClass: (info) => joinClassNames(!info.isShort && 'py-0.5'),
    eventShortHeight: 40,

    /* "+N" link and its popover ------------------------------------------ */

    moreLinkClass: FOCUS,
    moreLinkInnerClass: 'overflow-hidden whitespace-nowrap',
    rowMoreLinkClass: (info) =>
      joinClassNames('mb-px self-start rounded-md', info.isNarrow ? 'mx-px' : 'mx-1', HOVER),
    rowMoreLinkInnerClass: (info) =>
      joinClassNames('text-muted-foreground', info.isNarrow ? `p-px ${micro}` : `px-1 py-0.5 ${caption}`),
    columnMoreLinkClass: `my-0.5 rounded-md bg-muted ${HOVER}`,
    columnMoreLinkInnerClass: `p-1 ${micro} text-muted-foreground`,
    popoverClass: 'm-1 min-w-56 overflow-hidden rounded-lg border border-border bg-surface-3 shadow-surface-3',
    popoverCloseClass: `absolute end-2 top-2 rounded-md p-0.5 text-muted-foreground ${HOVER} ${FOCUS}`,
    popoverCloseContent: () => <X className="size-4" aria-hidden />,

    /* Day headers -------------------------------------------------------- */

    dayHeaderAlign: (info) => (info.inPopover ? 'start' : 'center'),
    dayHeaderClass: (info) => joinClassNames(info.inPopover && `border-b ${LINE}`),
    dayHeaderInnerClass: (info) =>
      joinClassNames(
        'flex flex-row items-center gap-1 rounded-sm text-muted-foreground uppercase',
        info.inPopover ? 'm-2 px-1' : 'mx-2 my-2 px-1',
        caption,
        info.hasNavLink && HOVER,
      ),
    dayHeaderContent: (info) =>
      info.dayNumberText && !info.inPopover ? (
        <>
          {info.textParts.map((part, i) =>
            part.type === 'day' ? (
              <span
                key={i}
                className={cn(
                  'flex size-6 items-center justify-center rounded-full',
                  info.isToday ? 'bg-foreground text-background' : 'text-foreground',
                )}
                style={{ fontVariationSettings: fontWeights.semibold }}
              >
                {part.value}
              </span>
            ) : (
              <span key={i} className="whitespace-pre">
                {part.value}
              </span>
            ),
          )}
        </>
      ) : (
        info.text
      ),

    /* Day cells ---------------------------------------------------------- */

    dayCellClass: (info) =>
      joinClassNames('border', (info.isOther || info.isDisabled) && 'bg-muted/40', onDayPress && HOVER),
    dayCellTopClass: (info) => joinClassNames('flex flex-row', info.isNarrow ? 'min-h-0.5' : 'min-h-1'),
    dayCellTopInnerClass: (info) =>
      joinClassNames(
        'flex items-center justify-center whitespace-nowrap rounded-full',
        info.isNarrow ? `m-0.5 h-5 min-w-5 px-1 ${micro}` : `m-1 h-6 min-w-6 px-1.5 ${caption}`,
        info.isToday
          ? 'bg-foreground text-background'
          : info.isOther
            ? 'text-muted-foreground'
            : 'text-foreground',
        info.hasNavLink && !info.isToday && HOVER,
      ),
    dayCellTopContent: (info) => (
      <span
        style={{ fontVariationSettings: info.isToday ? fontWeights.semibold : fontWeights.normal }}
      >
        {info.text}
      </span>
    ),
    dayCellInnerClass: (info) => joinClassNames(info.inPopover && 'p-2'),

    /* Time grid ---------------------------------------------------------- */

    dayLaneClass: (info) => joinClassNames('border', info.isMajor ? LINE : MUTED_LINE),
    dayLaneInnerClass: (info) => (info.isStack ? 'm-1' : info.isNarrow ? 'mx-px' : 'mx-1'),
    slotLaneClass: (info) => joinClassNames('border', MUTED_LINE, info.isMinor && 'border-dotted'),

    /* Agenda ------------------------------------------------------------- */

    listDayClass: (info) => joinClassNames(!info.isLast && `border-b ${MUTED_LINE}`, 'flex flex-row items-start gap-2'),
    listDayHeaderClass: 'shrink-0 w-1/4 max-w-48 py-3 ps-4 flex flex-col items-start',
    listDayHeaderInnerClass: (info) =>
      joinClassNames(
        'rounded-full px-2 py-0.5',
        body,
        info.level
          ? 'text-muted-foreground'
          : info.isToday
            ? 'bg-foreground text-background'
            : 'text-foreground',
        info.hasNavLink && !info.isToday && HOVER,
      ),
    listDayBodyClass: 'my-2 me-4 grow min-w-0',

    /* Shared table pieces ------------------------------------------------ */

    tableHeaderClass: 'bg-card',
    fillerClass: `border ${MUTED_LINE}`,
    dayHeaderRowClass: `border ${MUTED_LINE}`,
    dayRowClass: `border ${LINE}`,
    slotHeaderRowClass: `border ${LINE}`,
    slotHeaderInnerClass: `text-muted-foreground ${micro}`,
    navLinkClass: FOCUS_INSET,
    highlightClass: 'bg-[color-mix(in_oklab,var(--focus-ring)_12%,transparent)]',
    nonBusinessHoursClass: 'bg-muted/40',
    nowIndicatorLineClass: '-m-px border-1 border-destructive',
    nowIndicatorDotClass: '-m-[6px] size-0 rounded-full border-6 border-destructive ring-2 ring-[color:var(--background)]',

    views: {
      dayGrid: {
        dayHeaderClass: dayHeaderBorder,
        dayHeaderDividerClass: `border-b ${LINE}`,
        dayCellClass: dayCellBorder,
        dayCellBottomClass: (info) => joinClassNames(!info.isNarrow && 'min-h-1'),
        listItemEventClass: (info) =>
          joinClassNames('mb-px p-px', info.isNarrow ? 'mx-px rounded-sm' : 'mx-1 rounded-md', HOVER),
        listItemEventInnerClass: (info) =>
          joinClassNames('flex flex-row items-center', info.isNarrow ? micro : caption),
        rowEventClass: (info) =>
          joinClassNames(
            info.isStart && (info.isNarrow ? 'ms-0.5' : 'ms-1'),
            info.isEnd && (info.isNarrow ? 'me-0.5' : 'me-1'),
          ),
      },
      timeGrid: {
        dayHeaderClass: dayHeaderBorder,
        dayHeaderDividerClass: `border-b ${LINE}`,
        dayCellClass: dayCellBorder,
        dayCellBottomClass: 'min-h-3',
        rowEventClass: (info) =>
          joinClassNames(
            info.isStart && (info.isNarrow ? 'ms-0.5' : 'ms-1'),
            info.isEnd && (info.isNarrow ? 'me-0.5' : 'me-1'),
          ),
        allDayHeaderClass: 'items-center',
        allDayHeaderInnerClass: `m-2 text-muted-foreground ${micro}`,
        allDayDividerClass: `border-b ${LINE}`,
        slotHeaderClass: 'justify-end',
        slotHeaderInnerClass: (info) => joinClassNames('relative mx-2 my-1 -top-3', info.isFirst && 'hidden'),
        slotHeaderDividerClass: `border-e ${MUTED_LINE}`,
      },
      list: {
        listItemEventClass: (info) =>
          joinClassNames(
            'group items-center gap-3 rounded-md px-2 py-2',
            info.isInteractive && HOVER,
            FOCUS_INSET,
          ),
        listItemEventBeforeClass: 'size-2 shrink-0 rounded-full bg-[color:var(--fc-event-color)]',
        listItemEventInnerClass: `flex flex-row items-center gap-3 ${body}`,
        listItemEventTimeClass:
          'shrink-0 w-1/3 max-w-40 overflow-hidden text-ellipsis whitespace-nowrap text-muted-foreground',
        listItemEventTitleClass: 'grow min-w-0 overflow-hidden whitespace-nowrap text-foreground',
        noEventsClass: 'grow flex flex-col items-center justify-center',
        noEventsInnerClass: `py-12 text-muted-foreground ${body}`,
      },
    },
  };

  return (
    <section
      data-slot="event-calendar"
      aria-label={ariaLabel}
      className={cn('flex w-full min-w-0 flex-col gap-3', className)}
    >
      <div className="flex flex-wrap items-center gap-3">
        <Toolbar aria-label={ariaLabel ? `${ariaLabel}: ${labels.views}` : labels.views}>
          <ToolbarButton label={labels.previous} onClick={() => controller.prev()}>
            <ChevronRight className="rotate-180" aria-hidden />
          </ToolbarButton>
          <ToolbarButton onClick={() => controller.today()}>{labels.today}</ToolbarButton>
          <ToolbarButton label={labels.next} onClick={() => controller.next()}>
            <ChevronRight aria-hidden />
          </ToolbarButton>
        </Toolbar>
        <h2
          aria-live="polite"
          className={cn('min-w-0 flex-1 truncate first-letter:uppercase', typeClass('title', compact))}
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          {title}
        </h2>
        {views.length > 1 ? (
          <Tabs
            aria-label={labels.views}
            selectedIndex={Math.max(0, views.indexOf(currentView))}
            onSelect={(index) => controller.changeView(VIEW_TYPE[views[index] ?? 'month'])}
          >
            {views.map((view, index) => (
              <TabsItem key={view} index={index} label={labels[view]} />
            ))}
          </Tabs>
        ) : null}
      </div>
      <FullCalendar controller={controller} {...options} />
    </section>
  );
}

export { EventCalendar };
export default EventCalendar;
