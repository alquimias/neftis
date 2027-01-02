'use client';

import Link from 'next/link';
import { SECTIONS, SHOWCASE_VIEWS, sectionHref } from '#lib/docs/sections';
import { placeTiles, type Placed } from '#lib/docs/showcase-layout';
import type { ComponentEntry } from '#lib/docs/components';
import { STAGE_PADDING as CHANGELOG_PADDING } from '#app/changelog/previews';
import { SectionLinks } from '#app/components/section-links';
import { sectionPreview } from '#app/components/section-previews';
import { TileGrid, type Tile } from '#app/components/tile-grid';
import { Button } from '#registry/radix/button';
import { Tooltip } from '#registry/radix/tooltip';
import { fontWeights } from '#registry/default/lib/font-weight';
import { useIcon } from '#lib/icon-context';
import { useSizeVariant } from '#lib/size-context';
import { cn } from '#lib/utils';

/** Stage padding by slug, where the section's default is too much or too
 *  little (the home Showcase's overrides, same reasons). */
const STAGE_PADDING: Record<string, string> = {
  ...CHANGELOG_PADDING,
  table: 'px-6 py-6',
  'data-table': 'px-6 py-6',
  calendar: 'px-4 py-2',
  'table-of-contents': 'px-0 py-0',
};

function stagePadding(section: string, slug: string) {
  // A page fills its tile, edge to edge.
  if (section === 'pages') return 'p-0';
  // The marketing blocks' own page color, carried to the tile's edges.
  if (section === 'blocks' && slug.startsWith('marketing-')) return 'px-2 py-4 bg-marketing-bg';
  return STAGE_PADDING[slug] ?? 'px-6 py-8';
}

const XL_COLS = { 1: 'xl:col-span-1', 2: 'xl:col-span-2', 3: 'xl:col-span-3' } as const;

function tileClass({ cols, rows, mdCols, right }: Placed<ComponentEntry>) {
  return cn(
    mdCols === 2 && 'md:col-span-2',
    rows === 2 && 'md:row-span-2',
    XL_COLS[cols],
    right && 'xl:col-start-2',
  );
}

/** One section of the site as the home page shows its selection: every entry
 *  live, in the same grid. */
export function SectionShowcase({ slug }: { slug: string }) {
  const ArrowRight = useIcon('arrow-right');
  const iconSize = useSizeVariant() === 'compact' ? ('icon-compact' as const) : ('icon' as const);
  const section = SECTIONS.find((s) => s.slug === slug);
  if (!section) return null;

  const at = SHOWCASE_VIEWS.findIndex((view) => view.href === sectionHref(slug));
  const previous = SHOWCASE_VIEWS[at - 1];
  const next = SHOWCASE_VIEWS[at + 1];

  const tiles: Tile[] = placeTiles(section.entries).map((placed) => ({
    entry: placed.entry,
    Preview: sectionPreview(slug, placed.entry.slug),
    className: tileClass(placed),
    stageClassName: stagePadding(slug, placed.entry.slug),
  }));

  return (
    <div className="reveal-landing-subtle mt-12 lg:mt-0">
      <div className="w-full max-w-[680px] mx-auto py-20 sm:py-28 px-6">
        <div className="flex items-center justify-between gap-4">
          <h1
            className="text-site-display text-foreground leading-none"
            style={{ fontVariationSettings: fontWeights.bold }}
          >
            {section.name}
          </h1>
          <div className="flex items-center gap-1 shrink-0 -my-2">
            <Tooltip content={previous.name} shortcut="←">
              <Link
                href={previous.href}
                aria-label={`Previous: ${previous.name}`}
                className="outline-none"
                tabIndex={-1}
              >
                <Button variant="ghost" size={iconSize}>
                  <ArrowRight className="rotate-180" />
                </Button>
              </Link>
            </Tooltip>
            {next ? (
              <Tooltip content={next.name} shortcut="→">
                <Link
                  href={next.href}
                  aria-label={`Next: ${next.name}`}
                  className="outline-none"
                  tabIndex={-1}
                >
                  <Button variant="ghost" size={iconSize}>
                    <ArrowRight />
                  </Button>
                </Link>
              </Tooltip>
            ) : (
              <Button variant="ghost" size={iconSize} disabled aria-label="No next section">
                <ArrowRight />
              </Button>
            )}
          </div>
        </div>
        <p className="mt-2 text-site-body text-muted-foreground">{section.description}</p>
        <SectionLinks className="mt-4" />
      </div>
      <div className="w-full max-w-[1200px] mx-auto px-6 pb-16">
        <TileGrid tiles={tiles} />
      </div>
    </div>
  );
}
