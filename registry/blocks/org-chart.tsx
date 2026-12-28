'use client';

import '@xyflow/react/dist/base.css';

import {
  Background,
  BackgroundVariant,
  BaseEdge,
  getNodesBounds,
  Handle,
  Panel,
  Position,
  ReactFlow,
  ReactFlowProvider,
  useReactFlow,
  useViewport,
  type Edge,
  type EdgeProps,
  type EdgeTypes,
  type Node,
  type NodeProps,
  type NodeTypes,
  type Rect,
  type Viewport,
} from '@xyflow/react';
import { animate, motion, useReducedMotion } from 'motion/react';
import {
  createContext,
  memo,
  useCallback,
  useContext,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '#components/ui/avatar';
import { Badge, badgeColors, type BadgeColor } from '#components/ui/badge';
import { Button } from '#components/ui/button';
import {
  Combobox,
  ComboboxContent,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxItem,
  ComboboxList,
} from '#components/ui/combobox';
import { Toolbar, ToolbarButton, ToolbarSeparator } from '#components/ui/toolbar';
import { fontWeights } from '#lib/font-weight';
import { useIcons } from '#lib/icon-context';
import { useShape } from '#lib/shape-context';
import { useSize } from '#lib/size-context';
import { spring } from '#lib/springs';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// An org chart on a canvas: one card per person, joined top-down by
// right-angled lines, on a dotted plane you pan and zoom. React Flow draws
// the canvas; the layout below places the cards, so every node has exactly
// one parent and branches never overlap. A flat team (four or more people
// with no reports) hangs in a few columns off shared trunks instead of
// stretching into one endless row; every member keeps its own line. Several
// roots wrap into rows, so a dozen areas never run off to the right.
//
// A node can be a `unit` instead of a person: an area or team card with no
// avatar, for grouping people the data leaves without a manager.
//
// Each card shows an avatar (photo or initials), a name, a line of detail and
// up to two tags (more collapse into "+N"). Members hanging off a branch take
// a compact one-row card without tags, smaller than the card they hang from.
// A person with reports carries a count of everyone below them; pressing it
// folds or unfolds that branch and the tree is laid out again. Branches
// deeper than `defaultExpandedDepth` start folded, so a large company opens
// on its top levels.
//
// A unit card is pressed as a whole: a click anywhere on it unfolds its
// members and outlines them, and the unit, in the hue of its group (the
// `groups` the page passes in), the way Badge tints its solid variant. A
// second click folds it and drops the outline.
//
// Motion: only the viewport moves on its own. Zoom buttons, fit and the glide
// onto an unfolded branch run on `spring.moderate` — the canvas is the largest thing
// on the page, but the travel is a camera move, not a surface entering. The
// count chevron turns on `spring.fast`. Re-layout after a fold is not
// animated: a large tree should not replay a transition per card, the same
// call OrgTree makes. Reduced motion jumps the camera instead of gliding.
//
// React Flow's own Controls, MiniMap and default theme are not used: the
// controls over the canvas are a Neftis Toolbar (zoom, centred at the bottom)
// and a Neftis Combobox (search, top left), the cards are Neftis Avatar, Badge and Button,
// and only `base.css` (positioning, no colors) is imported.
//
// The camera never opens on a chart too small to read. The first view and the
// glide onto an unfolded branch stop shrinking at READABLE_ZOOM and start from
// the top card instead; the fit button is the one way down to the whole chart.
// Folding keeps the pressed card where it is on screen.
//
// `searchable` adds a field over the canvas: picking a person unfolds the
// branches above them, centres their card at full size and outlines it.
// `onPersonPress` makes each person's card a control, for the page to open
// whatever it knows about them.
//
// The block never fetches or formats domain data: the page hands over the
// tree already ordered and the labels already translated.
// ---------------------------------------------------------------------------

/** Card size in px. The layout needs it up front to space the tree; the
 *  card's classes (w-60, h-24) must match. */
const NODE_WIDTH = 240;
const NODE_HEIGHT = 96;
/** The compact card a member takes when hanging off a branch (w-60, h-16):
 *  one row, no tags, so the card it hangs from reads as the larger unit. As
 *  wide as a full card, so a long name wraps to two lines instead of cutting. */
const COMPACT_WIDTH = 240;
const COMPACT_HEIGHT = 64;
const GAP_X = 24;
const GAP_Y = 56;
const MIN_ZOOM = 0.2;
const MAX_ZOOM = 2.5;
/** The smallest zoom the camera picks by itself: body text stays legible. */
const READABLE_ZOOM = 0.8;
/** Space the camera keeps clear, in px: the search field and the zoom toolbar
 *  sit over the top and bottom edges. */
const INSET_X = 32;
const INSET_Y = 64;
/** Roots wrap once a row passes five cards, or the widest root if larger. */
const ROW_CARDS = 5;
const ZOOM_STEP = 1.25;
const MAX_TAGS = 2;

export interface OrgChartTag {
  label: string;
  /** Badge hue. Gray when omitted. */
  color?: BadgeColor;
}

export interface OrgChartPerson {
  id: string;
  name: string;
  /** A line under the name, e.g. the job title. */
  detail?: string;
  /** Shown when there is no photo. Defaults to the first letters of the name. */
  initials?: string;
  imageUrl?: string;
  tags?: OrgChartTag[];
  /** Id of a group in `groups`; an open unit card outlines its members in
   *  that group's hue. */
  group?: string;
  /** The people who report to this one, already ordered. */
  children?: OrgChartPerson[];
  /** `unit` draws a team or area card instead of a person: no avatar, a
   *  dashed outline, and the whole card folds and unfolds its members. */
  kind?: 'person' | 'unit';
  /** Overrides `defaultExpandedDepth` for this node on first render. */
  defaultOpen?: boolean;
}

export interface OrgChartGroup {
  id: string;
  label: string;
  color: BadgeColor;
}

export interface OrgChartLabels {
  /** Names the zoom toolbar. */
  zoom: string;
  zoomIn: string;
  zoomOut: string;
  fit: string;
  /** Read by assistive tech on the fold control, e.g. "9 reports". */
  reports: (count: number) => string;
  /** Text of a unit card's fold button, e.g. "50 members". */
  members: (count: number) => string;
  /** Names the search field and fills it while empty. */
  search: string;
  /** Shown when nobody matches the search. */
  searchEmpty: string;
}

const DEFAULT_LABELS: OrgChartLabels = {
  zoom: 'Zoom',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  fit: 'Fit to screen',
  reports: (n) => `${n} ${n === 1 ? 'report' : 'reports'}`,
  members: (n) => `${n} ${n === 1 ? 'member' : 'members'}`,
  search: 'Find a person',
  searchEmpty: 'Nobody matches.',
};

export interface OrgChartProps {
  /** Top-level people. Several roots sit side by side. */
  roots: OrgChartPerson[];
  /** Group hues: an open unit card outlines its members in its group's. */
  groups?: OrgChartGroup[];
  /** Levels open on first render. 1 shows only the roots. Default 3. */
  defaultExpandedDepth?: number;
  /** Adds a field that finds a person and takes the camera to their card. */
  searchable?: boolean;
  /** Makes each person's card pressable, e.g. to open their details. Unit
   *  cards keep folding on a press. */
  onPersonPress?: (person: OrgChartPerson) => void;
  labels?: Partial<OrgChartLabels>;
  /** Names the canvas for assistive tech, e.g. "Organigrama". */
  'aria-label'?: string;
  className?: string;
}

// ---------------------------------------------------------------------------
// Tree index
// ---------------------------------------------------------------------------

interface Entry {
  person: OrgChartPerson;
  parentId: string | null;
  depth: number;
  /** Every person below: unit cards and the node itself are not counted. */
  reports: number;
}

function indexTree(roots: OrgChartPerson[]): Map<string, Entry> {
  const index = new Map<string, Entry>();
  const visit = (person: OrgChartPerson, parentId: string | null, depth: number): number => {
    const entry: Entry = { person, parentId, depth, reports: 0 };
    index.set(person.id, entry);
    for (const child of person.children ?? [])
      entry.reports += (child.kind === 'unit' ? 0 : 1) + visit(child, person.id, depth + 1);
    return entry.reports;
  };
  for (const root of roots) visit(root, null, 1);
  return index;
}

function initialCollapsed(index: Map<string, Entry>, depth: number): Set<string> {
  const collapsed = new Set<string>();
  for (const [id, entry] of index) {
    if ((entry.person.children?.length ?? 0) === 0) continue;
    const open = entry.person.defaultOpen ?? entry.depth < depth;
    if (!open) collapsed.add(id);
  }
  return collapsed;
}

/** Lower case, no accents: "jose" finds "José". */
const plain = (text: string) =>
  text
    .normalize('NFD')
    .replace(/\p{Diacritic}/gu, '')
    .toLowerCase();

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return (
    (parts[0]?.[0] ?? '') + (parts.length > 1 ? (parts.at(-1)?.[0] ?? '') : '')
  ).toUpperCase();
}

// ---------------------------------------------------------------------------
// Layout
//
// Top-down: a parent sits centred over the row its children span, and each
// subtree takes the width it needs, so branches never overlap. A flat team
// (HANG_MIN or more people, none with reports showing) would make one endless
// row, so it hangs instead: a bus runs under the parent, drops into a few
// trunks, and every member hangs off a trunk on its own short branch. Each
// member keeps its own line, the shape still reads as a tree, and a team of
// 50 is 6 columns wide, not 50. Unit cards never hang: a row of teams keeps its
// shape while one of them is open.
//
// Roots sit side by side and wrap like words on a line, each row as tall as
// its tallest tree. An open unit has its row to itself, so opening one moves
// the others below it instead of off to the right.
// ---------------------------------------------------------------------------

type PersonNode = Node<{ person: OrgChartPerson; reports: number; compact: boolean }, 'person'>;

const HANG_MIN = 4;
/** Room left of a hanging column for its trunk. */
const TRUNK_INDENT = 24;
const HANG_GAP_Y = 16;

interface Visible {
  person: OrgChartPerson;
  kids: Visible[];
}

/** Columns that make the block of members about twice as wide as tall, the
 *  shape of the canvas it opens on. */
const hangColumns = (count: number) =>
  Math.ceil(
    Math.sqrt((count * 2 * (COMPACT_HEIGHT + HANG_GAP_Y)) / (TRUNK_INDENT + COMPACT_WIDTH + GAP_X)),
  );
const hangs = (v: Visible) =>
  v.kids.length >= HANG_MIN && v.kids.every((k) => k.kids.length === 0 && k.person.kind !== 'unit');
const hangWidth = (columns: number) =>
  columns * (TRUNK_INDENT + COMPACT_WIDTH) + (columns - 1) * GAP_X;

const edge = (source: string, target: string): Edge =>
  ({
    id: `${source}->${target}`,
    source,
    target,
    type: 'smoothstep',
    pathOptions: { borderRadius: 8 },
    focusable: false,
    selectable: false,
  }) as Edge;

const hangingEdge = (source: string, target: string, busY: number, trunkX: number): Edge => ({
  id: `${source}->${target}`,
  source,
  target,
  targetHandle: 'side',
  type: 'hanging',
  data: { busY, trunkX },
  focusable: false,
  selectable: false,
});

function layout(
  roots: OrgChartPerson[],
  index: Map<string, Entry>,
  collapsed: Set<string>,
): { nodes: PersonNode[]; edges: Edge[] } {
  const visible = (p: OrgChartPerson): Visible => ({
    person: p,
    kids: collapsed.has(p.id) ? [] : (p.children ?? []).map(visible),
  });
  const forest = roots.map(visible);

  const widths = new Map<Visible, number>();
  const measure = (v: Visible): number => {
    let w = NODE_WIDTH;
    if (hangs(v)) w = Math.max(w, hangWidth(hangColumns(v.kids.length)));
    else if (v.kids.length > 0)
      w = Math.max(w, v.kids.reduce((sum, k) => sum + measure(k), 0) + GAP_X * (v.kids.length - 1));
    widths.set(v, w);
    return w;
  };

  const heightOf = (v: Visible): number => {
    if (v.kids.length === 0) return NODE_HEIGHT;
    if (hangs(v)) {
      const rows = Math.ceil(v.kids.length / hangColumns(v.kids.length));
      return NODE_HEIGHT + GAP_Y + rows * (COMPACT_HEIGHT + HANG_GAP_Y) - HANG_GAP_Y;
    }
    return NODE_HEIGHT + GAP_Y + Math.max(...v.kids.map(heightOf));
  };

  const people: PersonNode[] = [];
  const edges: Edge[] = [];
  const card = (p: OrgChartPerson, x: number, y: number, compact = false) =>
    people.push({
      id: p.id,
      type: 'person',
      position: { x, y },
      width: compact ? COMPACT_WIDTH : NODE_WIDTH,
      height: compact ? COMPACT_HEIGHT : NODE_HEIGHT,
      // React Flow turns pointer events off on a node that is neither
      // draggable, selectable nor connectable, which would leave the fold
      // button dead. The card stays still; its controls still take clicks.
      style: { pointerEvents: 'all' },
      data: { person: p, reports: index.get(p.id)?.reports ?? 0, compact },
    });

  const place = (v: Visible, left: number, top: number) => {
    const w = widths.get(v)!;
    card(v.person, left + w / 2 - NODE_WIDTH / 2, top);
    const below = top + NODE_HEIGHT + GAP_Y;
    if (hangs(v)) {
      // Filled down each column first, so a trunk holds a run of the order.
      const columns = hangColumns(v.kids.length);
      const rows = Math.ceil(v.kids.length / columns);
      const x0 = left + (w - hangWidth(columns)) / 2;
      const busY = top + NODE_HEIGHT + GAP_Y / 2;
      v.kids.forEach((k, i) => {
        const columnLeft = x0 + Math.floor(i / rows) * (TRUNK_INDENT + COMPACT_WIDTH + GAP_X);
        card(
          k.person,
          columnLeft + TRUNK_INDENT,
          below + (i % rows) * (COMPACT_HEIGHT + HANG_GAP_Y),
          true,
        );
        edges.push(hangingEdge(v.person.id, k.person.id, busY, columnLeft + TRUNK_INDENT / 2));
      });
      return;
    }
    const kidsWidth =
      v.kids.reduce((sum, k) => sum + widths.get(k)!, 0) + GAP_X * (v.kids.length - 1);
    let x = left + (w - kidsWidth) / 2;
    for (const k of v.kids) {
      place(k, x, below);
      edges.push(edge(v.person.id, k.person.id));
      x += widths.get(k)! + GAP_X;
    }
  };

  forest.forEach(measure);
  if (forest.length >= HANG_MIN && forest.every((v) => v.kids.length === 0)) {
    // Nobody reports to anybody: a plain grid, with no lines to draw.
    const columns = hangColumns(forest.length);
    forest.forEach((v, i) =>
      card(
        v.person,
        (i % columns) * (NODE_WIDTH + GAP_X),
        Math.floor(i / columns) * (NODE_HEIGHT + HANG_GAP_Y),
      ),
    );
  } else {
    const gap = GAP_X * 2;
    const limit = Math.max(
      ROW_CARDS * NODE_WIDTH + (ROW_CARDS - 1) * gap,
      ...forest.map((v) => widths.get(v)!),
    );
    let x = 0;
    let y = 0;
    let rowHeight = 0;
    let alone = false;
    for (const v of forest) {
      const w = widths.get(v)!;
      // An open unit takes the row, so its neighbours land whole below it.
      const openUnit = v.person.kind === 'unit' && v.kids.length > 0;
      if (x > 0 && (alone || openUnit || x + w > limit)) {
        x = 0;
        y += rowHeight + GAP_Y;
        rowHeight = 0;
      }
      place(v, x, y);
      x += w + gap;
      rowHeight = Math.max(rowHeight, heightOf(v));
      alone = openUnit;
    }
  }
  return { nodes: people, edges };
}

/** Where the camera lands to show `bounds`: as large as fits between `min`
 *  and `max`. What still does not fit starts at its top, centred on `anchor`. */
function viewOf(
  bounds: Rect,
  anchor: Rect,
  width: number,
  height: number,
  min: number,
  max: number,
): Viewport {
  const roomX = Math.max(1, width - INSET_X * 2);
  const roomY = Math.max(1, height - INSET_Y * 2);
  const zoom = Math.max(
    min,
    Math.min(max, roomX / Math.max(1, bounds.width), roomY / Math.max(1, bounds.height)),
  );
  const focus = bounds.width * zoom <= roomX ? bounds : anchor;
  return {
    x: width / 2 - (focus.x + focus.width / 2) * zoom,
    y:
      bounds.height * zoom <= roomY
        ? height / 2 - (bounds.y + bounds.height / 2) * zoom
        : INSET_Y - bounds.y * zoom,
    zoom,
  };
}

/** Bus, trunk, branch: down from the parent to the bus, along it to the
 *  member's trunk, down the trunk, and across into the card's side. The
 *  shared stretches overlap exactly, so siblings read as one branch. */
function HangingEdge({ id, sourceX, sourceY, targetX, targetY, data }: EdgeProps<HangingEdgeType>) {
  const { busY, trunkX } = data!;
  const r = 8;
  const dx = Math.sign(trunkX - sourceX);
  const path =
    Math.abs(trunkX - sourceX) < r * 2
      ? `M ${sourceX} ${sourceY} L ${sourceX} ${busY} L ${trunkX} ${busY} L ${trunkX} ${targetY - r} Q ${trunkX} ${targetY} ${trunkX + r} ${targetY} L ${targetX} ${targetY}`
      : [
          `M ${sourceX} ${sourceY}`,
          `L ${sourceX} ${busY - r}`,
          `Q ${sourceX} ${busY} ${sourceX + dx * r} ${busY}`,
          `L ${trunkX - dx * r} ${busY}`,
          `Q ${trunkX} ${busY} ${trunkX} ${busY + r}`,
          `L ${trunkX} ${targetY - r}`,
          `Q ${trunkX} ${targetY} ${trunkX + r} ${targetY}`,
          `L ${targetX} ${targetY}`,
        ].join(' ');
  return <BaseEdge id={id} path={path} />;
}

type HangingEdgeType = Edge<{ busY: number; trunkX: number }, 'hanging'>;

const edgeTypes: EdgeTypes = { hanging: HangingEdge };

// ---------------------------------------------------------------------------
// Shared state for the cards
// ---------------------------------------------------------------------------

interface ChartState {
  collapsed: Set<string>;
  toggle: (id: string) => void;
  /** Hue of each group whose unit card is open. */
  openGroups: Map<string, BadgeColor>;
  /** The person the search landed on. */
  foundId: string | null;
  onPersonPress?: (person: OrgChartPerson) => void;
  labels: OrgChartLabels;
}

const ChartContext = createContext<ChartState | null>(null);

function useChart(): ChartState {
  const value = useContext(ChartContext);
  if (!value) throw new Error('OrgChart cards must render inside OrgChart');
  return value;
}

// ---------------------------------------------------------------------------
// Card
// ---------------------------------------------------------------------------

const PersonCard = memo(function PersonCard({ data }: NodeProps<PersonNode>) {
  const { person, reports, compact } = data;
  const { collapsed, toggle, openGroups, foundId, onPersonPress, labels } = useChart();
  const shape = useShape();
  const size = useSize('compact');
  const icons = useIcons();
  const ChevronDown = icons['chevron-down'];

  const open = !collapsed.has(person.id);
  const isUnit = person.kind === 'unit';
  const folds = (person.children?.length ?? 0) > 0;
  const found = foundId === person.id;
  const press = !isUnit && onPersonPress ? () => onPersonPress(person) : undefined;
  const tags = person.tags ?? [];
  const shown = tags.slice(0, MAX_TAGS);
  const hidden = tags.length - shown.length;

  // A group outline takes the hue at full strength over a 6% tint, the same
  // color-mix Badge uses for its solid fill.
  const hue = person.group ? openGroups.get(person.group) : undefined;
  const tone = hue && (!isUnit || open) ? badgeColors[hue] : null;
  const style: CSSProperties = tone
    ? {
        borderColor: tone,
        backgroundColor: `color-mix(in srgb, ${tone} 6%, var(--card))`,
      }
    : {};
  if (found) {
    style.borderColor = 'var(--foreground)';
    style.boxShadow = '0 0 0 1px var(--foreground)';
  }

  const nameClass = cn(
    'text-left text-foreground',
    isUnit ? 'truncate' : 'line-clamp-2',
    size.type.body,
  );
  const nameStyle = { fontVariationSettings: fontWeights.semibold };

  const handles = (
    <>
      <Handle type="target" position={Position.Top} isConnectable={false} className="invisible" />
      <Handle
        id="side"
        type="target"
        position={Position.Left}
        isConnectable={false}
        className="invisible"
      />
      <Handle
        type="source"
        position={Position.Bottom}
        isConnectable={false}
        className="invisible"
      />
    </>
  );

  const identity = (
    <div className="flex min-w-0 flex-1 items-center gap-2.5">
      {isUnit ? null : (
        <Avatar size={compact ? 'sm' : 'default'}>
          {person.imageUrl ? <AvatarImage src={person.imageUrl} alt="" /> : null}
          <AvatarFallback>{person.initials ?? initialsOf(person.name)}</AvatarFallback>
        </Avatar>
      )}
      <div className="flex min-w-0 flex-col">
        {press ? (
          // The card takes the pointer; the name is the keyboard's way in.
          <button
            type="button"
            title={person.name}
            onClick={(event) => {
              event.stopPropagation();
              press();
            }}
            className={cn(
              nameClass,
              'cursor-pointer rounded-sm outline-none focus-visible:ring-1 focus-visible:ring-ring',
            )}
            style={nameStyle}
          >
            {person.name}
          </button>
        ) : (
          <span title={person.name} className={nameClass} style={nameStyle}>
            {person.name}
          </span>
        )}
        {person.detail ? (
          <span className={cn('truncate text-muted-foreground', size.type.caption)}>
            {person.detail}
          </span>
        ) : null}
      </div>
    </div>
  );

  const fold = folds ? (
    <Button
      variant="secondary"
      size="compact"
      onClick={(event) => {
        // The unit card takes the click too; only one of them may fold it.
        event.stopPropagation();
        toggle(person.id);
      }}
      aria-expanded={open}
      aria-label={`${person.name}: ${isUnit ? labels.members(reports) : labels.reports(reports)}`}
      className="nodrag nopan shrink-0 gap-0.5 pr-2"
    >
      <span className="tabular-nums">{isUnit ? labels.members(reports) : reports}</span>
      <motion.span
        aria-hidden
        className="inline-flex"
        initial={false}
        animate={{ rotate: open ? 180 : 0 }}
        transition={spring.fast}
      >
        <ChevronDown size={size.icon} />
      </motion.span>
    </Button>
  ) : null;

  return (
    <div
      data-slot="org-chart-card"
      data-compact={compact || undefined}
      data-open={isUnit && folds ? open : undefined}
      data-found={found || undefined}
      onClick={isUnit && folds ? () => toggle(person.id) : press}
      className={cn(
        'flex border border-border bg-card text-left',
        compact ? 'h-16 w-60 items-center gap-2 px-3' : 'h-24 w-60 flex-col justify-between p-3',
        isUnit ? 'border-dashed' : 'shadow-[var(--shadow-2)]',
        isUnit && folds && 'nodrag nopan cursor-pointer hover:bg-hover',
        press && 'cursor-pointer hover:bg-hover',
        shape.container,
      )}
      style={style}
    >
      {handles}
      {compact ? (
        <>
          {identity}
          {fold}
        </>
      ) : (
        <>
          {identity}
          <div className="flex min-w-0 items-center gap-1">
            <div className="flex min-w-0 flex-1 items-center gap-1 overflow-hidden">
              {shown.map((tag) => (
                <Badge
                  key={tag.label}
                  size="compact"
                  color={tag.color ?? 'gray'}
                  className="min-w-0"
                >
                  {tag.label}
                </Badge>
              ))}
              {hidden > 0 ? (
                <Badge size="compact" color="gray" className="shrink-0">{`+${hidden}`}</Badge>
              ) : null}
            </div>
            {fold}
          </div>
        </>
      )}
    </div>
  );
});

const nodeTypes: NodeTypes = { person: PersonCard };

// ---------------------------------------------------------------------------
// Canvas
// ---------------------------------------------------------------------------

type CameraMove =
  /** First view, or new data. */
  | { kind: 'all' }
  /** A card was folded or unfolded; `at` is where it sat before. */
  | { kind: 'branch'; id: string; at: { x: number; y: number } | null; opened: boolean }
  /** The search landed on someone. */
  | { kind: 'person'; id: string };

function Canvas({
  roots,
  groups = [],
  defaultExpandedDepth = 3,
  searchable = false,
  onPersonPress,
  labels: labelsProp,
  'aria-label': ariaLabel,
  className,
}: OrgChartProps) {
  const labels = useMemo(() => ({ ...DEFAULT_LABELS, ...labelsProp }), [labelsProp]);
  const index = useMemo(() => indexTree(roots), [roots]);
  const [collapsed, setCollapsed] = useState(() => initialCollapsed(index, defaultExpandedDepth));
  const [foundId, setFoundId] = useState<string | null>(null);
  // Where the camera goes once the next layout is in place.
  const [move, setMove] = useState<CameraMove>({ kind: 'all' });

  // New data (a filter changed) starts from the default fold again.
  const [lastIndex, setLastIndex] = useState(index);
  if (lastIndex !== index) {
    setLastIndex(index);
    setCollapsed(initialCollapsed(index, defaultExpandedDepth));
    setFoundId(null);
    setMove({ kind: 'all' });
  }

  const { nodes, edges } = useMemo(
    () => layout(roots, index, collapsed),
    [roots, index, collapsed],
  );

  const flow = useReactFlow();
  const { zoom } = useViewport();
  const reduceMotion = useReducedMotion() ?? false;
  const containerRef = useRef<HTMLDivElement>(null);
  const stopGlide = useRef<(() => void) | null>(null);
  const shape = useShape();
  const size = useSize('compact');
  const icons = useIcons();

  const glide = useCallback(
    (target: Viewport) => {
      stopGlide.current?.();
      if (reduceMotion) {
        void flow.setViewport(target);
        return;
      }
      const from = flow.getViewport();
      const controls = animate(0, 1, {
        ...spring.moderate,
        onUpdate: (t) =>
          void flow.setViewport({
            x: from.x + (target.x - from.x) * t,
            y: from.y + (target.y - from.y) * t,
            zoom: from.zoom + (target.zoom - from.zoom) * t,
          }),
      });
      stopGlide.current = () => controls.stop();
    },
    [flow, reduceMotion],
  );

  const box = () => {
    const rect = containerRef.current?.getBoundingClientRect();
    return { width: rect?.width ?? 0, height: rect?.height ?? 0 };
  };

  const zoomBy = (factor: number) => {
    const { width, height } = box();
    const current = flow.getViewport();
    const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, current.zoom * factor));
    // Keep the point under the centre of the canvas where it is.
    const cx = (width / 2 - current.x) / current.zoom;
    const cy = (height / 2 - current.y) / current.zoom;
    glide({ x: width / 2 - cx * next, y: height / 2 - cy * next, zoom: next });
  };

  const fit = () => {
    const { width, height } = box();
    if (nodes.length === 0 || width === 0) return;
    const bounds = getNodesBounds(nodes);
    glide(viewOf(bounds, bounds, width, height, MIN_ZOOM, 1));
  };

  const showAll = () => {
    const { width, height } = box();
    const first = nodes.find((n) => n.id === roots[0]?.id);
    if (!first || width === 0) return;
    const view = viewOf(
      getNodesBounds(nodes),
      getNodesBounds([first]),
      width,
      height,
      READABLE_ZOOM,
      1,
    );
    stopGlide.current?.();
    void flow.setViewport(view);
  };

  useLayoutEffect(() => {
    if (move.kind === 'all') {
      showAll();
      return;
    }
    const { width, height } = box();
    const card = nodes.find((n) => n.id === move.id);
    if (!card || width === 0) return;
    const rect = getNodesBounds([card]);
    if (move.kind === 'person') {
      const zoom = Math.max(1, flow.getViewport().zoom);
      glide(viewOf(rect, rect, width, height, zoom, zoom));
      return;
    }
    // The layout may have moved the pressed card: keep it under the pointer.
    stopGlide.current?.();
    const { x, y, zoom } = flow.getViewport();
    if (move.at) {
      void flow.setViewport({
        x: x + (move.at.x - card.position.x) * zoom,
        y: y + (move.at.y - card.position.y) * zoom,
        zoom,
      });
    }
    if (!move.opened) return;
    // The unfolded card and everything one level below it, never zooming in
    // past the reader unless they are too far out to read.
    const shown = nodes.filter((n) => n.id === move.id || index.get(n.id)?.parentId === move.id);
    glide(
      viewOf(
        getNodesBounds(shown),
        rect,
        width,
        height,
        READABLE_ZOOM,
        Math.max(READABLE_ZOOM, zoom),
      ),
    );
    // One move, one glide: `nodes` changes in the same render as `move`.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [move]);

  const toggle = useCallback(
    (id: string) => {
      const opened = collapsed.has(id);
      setCollapsed((prev) => {
        const next = new Set(prev);
        if (opened) next.delete(id);
        else next.add(id);
        return next;
      });
      setMove({
        kind: 'branch',
        id,
        at: nodes.find((n) => n.id === id)?.position ?? null,
        opened,
      });
    },
    [collapsed, nodes],
  );

  const people = useMemo(
    () =>
      searchable
        ? [...index.values()]
            .filter(({ person }) => person.kind !== 'unit')
            .map(({ person }) => ({
              value: person.id,
              label: person.name,
              detail: person.detail,
              text: plain(`${person.name} ${person.detail ?? ''}`),
            }))
            .sort((a, b) => a.label.localeCompare(b.label))
        : [],
    [searchable, index],
  );

  const find = (id: string) => {
    setFoundId(id || null);
    if (!id) return;
    setCollapsed((prev) => {
      const next = new Set(prev);
      for (let at = index.get(id)?.parentId; at; at = index.get(at)?.parentId) next.delete(at);
      return next;
    });
    setMove({ kind: 'person', id });
  };

  const openGroups = useMemo(() => {
    const hues = new Map(groups.map((g) => [g.id, g.color] as const));
    const open = new Map<string, BadgeColor>();
    for (const { person } of index.values()) {
      if (person.kind !== 'unit' || !person.group || collapsed.has(person.id)) continue;
      const hue = hues.get(person.group);
      if (hue) open.set(person.group, hue);
    }
    return open;
  }, [groups, index, collapsed]);

  const state = useMemo<ChartState>(
    () => ({ collapsed, toggle, openGroups, foundId, onPersonPress, labels }),
    [collapsed, toggle, openGroups, foundId, onPersonPress, labels],
  );

  const MinusIcon = icons.minus;
  const PlusIcon = icons.plus;
  const FitIcon = icons.maximize;

  return (
    <ChartContext.Provider value={state}>
      <div
        ref={containerRef}
        data-slot="org-chart"
        role="region"
        aria-label={ariaLabel}
        className={cn(
          'relative h-full min-h-96 w-full overflow-hidden',
          shape.container,
          className,
        )}
      >
        <ReactFlow
          nodes={nodes}
          edges={edges}
          nodeTypes={nodeTypes}
          edgeTypes={edgeTypes}
          onInit={showAll}
          minZoom={MIN_ZOOM}
          maxZoom={MAX_ZOOM}
          nodesDraggable={false}
          nodesConnectable={false}
          elementsSelectable={false}
          zoomOnDoubleClick={false}
          proOptions={{ hideAttribution: true }}
          style={
            { '--xy-edge-stroke': 'var(--border)', '--xy-edge-stroke-width': 1.5 } as CSSProperties
          }
        >
          <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="var(--border)" />

          {searchable ? (
            <Panel position="top-left" className="w-64">
              <Combobox
                items={people}
                value={foundId ?? ''}
                onValueChange={find}
                filter={(item, query) =>
                  plain(query)
                    .split(/\s+/)
                    .every((word) => item.text.includes(word))
                }
              >
                <ComboboxInput
                  icon={icons.search}
                  aria-label={labels.search}
                  placeholder={labels.search}
                  clearable
                  className="bg-card"
                />
                <ComboboxContent>
                  <ComboboxEmpty>{labels.searchEmpty}</ComboboxEmpty>
                  <ComboboxList>
                    {(item) => {
                      const { value, label, detail } = item as (typeof people)[number];
                      return (
                        <ComboboxItem key={value} value={value}>
                          <span className="flex min-w-0 flex-col">
                            <span className="truncate">{label}</span>
                            {detail ? (
                              <span
                                className={cn('truncate text-muted-foreground', size.type.caption)}
                              >
                                {detail}
                              </span>
                            ) : null}
                          </span>
                        </ComboboxItem>
                      );
                    }}
                  </ComboboxList>
                </ComboboxContent>
              </Combobox>
            </Panel>
          ) : null}
          <Panel position="bottom-center">
            <Toolbar aria-label={labels.zoom} size="compact" className="bg-card">
              <ToolbarButton label={labels.zoomOut} onClick={() => zoomBy(1 / ZOOM_STEP)}>
                <MinusIcon />
              </ToolbarButton>
              <span
                className={cn('w-12 text-center tabular-nums text-foreground', size.type.caption)}
              >
                {`${Math.round(zoom * 100)}%`}
              </span>
              <ToolbarButton label={labels.zoomIn} onClick={() => zoomBy(ZOOM_STEP)}>
                <PlusIcon />
              </ToolbarButton>
              <ToolbarSeparator />
              <ToolbarButton label={labels.fit} onClick={fit}>
                <FitIcon />
              </ToolbarButton>
            </Toolbar>
          </Panel>
        </ReactFlow>
      </div>
    </ChartContext.Provider>
  );
}

/** The org chart canvas. Give it a height: it fills its parent. */
function OrgChart(props: OrgChartProps) {
  return (
    <ReactFlowProvider>
      <Canvas {...props} />
    </ReactFlowProvider>
  );
}

export { OrgChart };
