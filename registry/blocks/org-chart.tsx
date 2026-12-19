'use client';

import '@xyflow/react/dist/base.css';

import {
  Background,
  BackgroundVariant,
  BaseEdge,
  getNodesBounds,
  getViewportForBounds,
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
  type Viewport,
} from '@xyflow/react';
import { animate, motion, useReducedMotion } from 'motion/react';
import {
  createContext,
  memo,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
} from 'react';
import { Avatar, AvatarFallback, AvatarImage } from '#components/ui/avatar';
import { Badge, badgeColors, type BadgeColor } from '#components/ui/badge';
import { Button } from '#components/ui/button';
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
// stretching into one endless row; every member keeps its own line.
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
// one control over the canvas is a Neftis Toolbar (zoom, centred at the
// bottom), the cards are Neftis Avatar, Badge and Button,
// and only `base.css` (positioning, no colors) is imported.
//
// The block never fetches or formats domain data: the page hands over the
// tree already ordered and the labels already translated.
// ---------------------------------------------------------------------------

/** Card size in px. The layout needs it up front to space the tree; the
 *  card's classes (w-60, h-24) must match. */
const NODE_WIDTH = 240;
const NODE_HEIGHT = 96;
/** The compact card a member takes when hanging off a branch (w-52, h-16):
 *  one row, no tags, so the card it hangs from reads as the larger unit. */
const COMPACT_WIDTH = 208;
const COMPACT_HEIGHT = 64;
const GAP_X = 24;
const GAP_Y = 56;
const MIN_ZOOM = 0.2;
const MAX_ZOOM = 2.5;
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
}

const DEFAULT_LABELS: OrgChartLabels = {
  zoom: 'Zoom',
  zoomIn: 'Zoom in',
  zoomOut: 'Zoom out',
  fit: 'Fit to screen',
  reports: (n) => `${n} ${n === 1 ? 'report' : 'reports'}`,
  members: (n) => `${n} ${n === 1 ? 'member' : 'members'}`,
};

export interface OrgChartProps {
  /** Top-level people. Several roots sit side by side. */
  roots: OrgChartPerson[];
  /** Group hues: an open unit card outlines its members in its group's. */
  groups?: OrgChartGroup[];
  /** Levels open on first render. 1 shows only the roots. Default 3. */
  defaultExpandedDepth?: number;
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
  /** Everyone below, not counting the person. */
  reports: number;
}

function indexTree(roots: OrgChartPerson[]): Map<string, Entry> {
  const index = new Map<string, Entry>();
  const visit = (person: OrgChartPerson, parentId: string | null, depth: number): number => {
    const entry: Entry = { person, parentId, depth, reports: 0 };
    index.set(person.id, entry);
    for (const child of person.children ?? [])
      entry.reports += 1 + visit(child, person.id, depth + 1);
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
// 50 is 8 columns wide, not 50.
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

const hangColumns = (count: number) => Math.ceil(Math.sqrt(count));
const hangs = (v: Visible) => v.kids.length >= HANG_MIN && v.kids.every((k) => k.kids.length === 0);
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
    let x = 0;
    for (const v of forest) {
      place(v, x, 0);
      x += widths.get(v)! + GAP_X * 2;
    }
  }
  return { nodes: people, edges };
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
  const { collapsed, toggle, openGroups, labels } = useChart();
  const shape = useShape();
  const size = useSize('compact');
  const icons = useIcons();
  const ChevronDown = icons['chevron-down'];

  const open = !collapsed.has(person.id);
  const isUnit = person.kind === 'unit';
  const folds = reports > 0;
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
        <span
          className={cn('truncate text-foreground', size.type.body)}
          style={{ fontVariationSettings: fontWeights.semibold }}
        >
          {person.name}
        </span>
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
      onClick={isUnit && folds ? () => toggle(person.id) : undefined}
      className={cn(
        'flex border border-border bg-card text-left',
        compact ? 'h-16 w-52 items-center gap-2 px-3' : 'h-24 w-60 flex-col justify-between p-3',
        isUnit ? 'border-dashed' : 'shadow-[var(--shadow-2)]',
        isUnit && folds && 'nodrag nopan cursor-pointer hover:bg-hover',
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

function Canvas({
  roots,
  groups = [],
  defaultExpandedDepth = 3,
  labels: labelsProp,
  'aria-label': ariaLabel,
  className,
}: OrgChartProps) {
  const labels = useMemo(() => ({ ...DEFAULT_LABELS, ...labelsProp }), [labelsProp]);
  const index = useMemo(() => indexTree(roots), [roots]);
  const [collapsed, setCollapsed] = useState(() => initialCollapsed(index, defaultExpandedDepth));
  // A branch just unfolded: bring it into view once it is laid out.
  const pendingBranch = useRef<string | null>(null);
  // The data the view was last fitted to: new data refits the whole chart.
  const fittedIndex = useRef(index);

  // New data (a filter changed) starts from the default fold again.
  const [lastIndex, setLastIndex] = useState(index);
  if (lastIndex !== index) {
    setLastIndex(index);
    setCollapsed(initialCollapsed(index, defaultExpandedDepth));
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
    glide(getViewportForBounds(getNodesBounds(nodes), width, height, MIN_ZOOM, 1, 0.1));
  };

  useEffect(() => {
    const { width, height } = box();
    if (width === 0) return;
    if (fittedIndex.current !== index) {
      fittedIndex.current = index;
      void flow.setViewport(
        getViewportForBounds(getNodesBounds(nodes), width, height, MIN_ZOOM, 1, 0.1),
      );
      return;
    }
    const branch = pendingBranch.current;
    if (branch) {
      pendingBranch.current = null;
      // The unfolded card and everything one level below it,
      // never zooming in further than the reader already is.
      const shown = nodes.filter(
        (n) => n.id === branch || (n.type === 'person' && index.get(n.id)?.parentId === branch),
      );
      const current = flow.getViewport().zoom;
      glide(getViewportForBounds(getNodesBounds(shown), width, height, MIN_ZOOM, current, 0.1));
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [nodes]);

  const toggle = useCallback(
    (id: string) => {
      if (collapsed.has(id)) pendingBranch.current = id;
      setCollapsed((prev) => {
        const next = new Set(prev);
        if (next.has(id)) next.delete(id);
        else next.add(id);
        return next;
      });
    },
    [collapsed],
  );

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
    () => ({ collapsed, toggle, openGroups, labels }),
    [collapsed, toggle, openGroups, labels],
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
          fitView
          fitViewOptions={{ maxZoom: 1, padding: 0.1 }}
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
