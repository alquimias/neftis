'use client';

import type { ComponentEntry } from '#lib/docs/components';
import { previewMap } from '#app/components/bento-previews';
import { TileGrid, type Tile } from '#app/components/tile-grid';
import { cn } from '#lib/utils';

/**
 * Band layout. At xl (3 cols) the grid reads as horizontal bands: each 2-wide
 * card (medium/large) pairs with smalls filling the remaining column — a
 * large (2 rows) takes two smalls, a medium takes one. `side: "right"` pins
 * that band's wide card to columns 2–3 (xl:col-start-2); the dense auto-flow
 * backfills column 1 with the neighboring smalls, so the wide card alternates
 * left/right band by band.
 *
 * The size mix is balanced so the grid fills with NO holes at xl:
 * smalls needed = 2·(larges) + 1·(mediums) = 2·6 + 7 = 19 = smalls available.
 * At md (2 cols) only smalls take one column, so an odd small count leaves a
 * half row: the last small then spans the full row there (and goes back to
 * one column at xl). Adding a card or changing a gridSize breaks the xl
 * equation — rebalance before shipping or the bottom rows develop holes.
 */
const displayOrder: { slug: string; side?: 'right' }[] = [
  { slug: 'input-message' }, // band 1 · medium left
  { slug: 'thinking-indicator' },
  { slug: 'color-picker', side: 'right' }, // band 2 · large right
  { slug: 'switch' },
  { slug: 'combobox' },
  { slug: 'card' }, // band 3 · medium left
  { slug: 'select' },
  { slug: 'command-menu', side: 'right' }, // band 4 · large right
  { slug: 'tooltip' },
  { slug: 'badge' },
  { slug: 'sidebar' }, // band 5 · large left
  { slug: 'radio-group' },
  { slug: 'chat-message' },
  { slug: 'thinking-steps', side: 'right' }, // band 6 · large right
  { slug: 'tabs' },
  { slug: 'checkbox-group' },
  { slug: 'ask-user-questions' }, // band 7 · large left
  { slug: 'slider' },
  { slug: 'dropdown' },
  { slug: 'banner', side: 'right' }, // band 8 · medium right
  { slug: 'input-copy' },
  { slug: 'accordion' }, // band 9 · medium left
  { slug: 'input-group' },
  { slug: 'carousel-dots', side: 'right' }, // band 10 · medium right
  { slug: 'button' },
  { slug: 'table-of-contents' }, // band 11 · medium left
  { slug: 'breadcrumb' },
  { slug: 'data-table', side: 'right' }, // band 12 · large right
  { slug: 'table' },
  { slug: 'dialog' },
  { slug: 'calendar' }, // band 13 · medium left
  { slug: 'date-picker' },
];

/** Stage padding overrides, by slug (the default is px-6 py-16). Tall previews
 *  spend less of the row on it: a whole app shell, the command menu's panel,
 *  and the two medium tiles that show a list (a 4-row table, 4 inline cards). */
export const STAGE_PADDING: Record<string, string> = {
  sidebar: 'px-4 py-8',
  table: 'px-6 py-6',
  'data-table': 'px-6 py-6',
  card: 'px-6 py-5',
  'command-menu': 'px-6 py-8',
  calendar: 'px-4 py-2',
  // The page scrolls inside the tile, edge to edge, under its own fades.
  'table-of-contents': 'px-0 py-0',
};

interface BentoGridProps {
  components: ComponentEntry[];
}

/** Grid footprint per card size. The reveal-scroll wrapper is the grid
 *  item, so it carries the span; the card inside fills it. */
const sizeClasses: Record<string, string> = {
  large: 'md:col-span-2 md:row-span-2',
  medium: 'md:col-span-2',
  small: 'col-span-1',
};

/** The home page's Showcase: a hand-placed selection. Each section's own view
 *  (section-showcase.tsx) shows every entry instead. */
export function BentoGrid({ components }: BentoGridProps) {
  const componentMap = new Map(components.map((c) => [c.slug, c]));
  const ordered = displayOrder.flatMap(({ slug, side }) => {
    const entry = componentMap.get(slug);
    return entry ? [{ entry, side }] : [];
  });
  // An odd number of smalls leaves a half row at md: the last one fills it.
  const smalls = ordered.filter(({ entry }) => (entry.gridSize ?? 'small') === 'small');
  const wideAtMd = smalls.length % 2 === 1 ? smalls[smalls.length - 1]?.entry.slug : undefined;

  const tiles: Tile[] = ordered.flatMap(({ entry, side }) => {
    const Preview = previewMap[entry.slug];
    if (!Preview) return [];
    return [
      {
        entry,
        Preview,
        className: cn(
          sizeClasses[entry.gridSize ?? 'small'],
          side === 'right' && 'xl:col-start-2',
          entry.slug === wideAtMd && 'md:col-span-2 xl:col-span-1',
        ),
        stageClassName: STAGE_PADDING[entry.slug],
      },
    ];
  });

  return <TileGrid tiles={tiles} />;
}
