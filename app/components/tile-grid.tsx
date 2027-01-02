'use client';

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import type { ComponentEntry } from '#lib/docs/components';
import { useReleaseMarks } from '#lib/changelog/marks';
import { BentoCard, BentoTileContext } from '#app/components/bento-card';
import { cn } from '#lib/utils';

/** One tile of a Showcase grid: the entry, its live preview, and the grid
 *  classes that place it. */
export interface Tile {
  entry: ComponentEntry;
  Preview: ComponentType;
  className?: string;
  /** Overrides the stage's padding (px-6 py-16). */
  stageClassName?: string;
}

/**
 * Column count driven from React state (not just CSS breakpoints) so the
 * cards can FLIP-animate between grid layouts. A pure media-query change
 * reflows the grid outside React's commit, which means Motion never
 * sees the "before" positions and the re-slot snaps. By applying the column
 * template in the render that follows the matchMedia flip, the layout change
 * happens inside the commit and each card animates from its old slot.
 *
 * `null` = pre-hydration: the SSR markup keeps the plain responsive classes
 * (identical computed layout), so there is no first-paint flash on any
 * viewport and no animation on mount.
 */
function useGridCols(): 1 | 2 | 3 | null {
  const [cols, setCols] = useState<1 | 2 | 3 | null>(null);

  useEffect(() => {
    const md = window.matchMedia('(min-width: 768px)');
    const xl = window.matchMedia('(min-width: 1280px)');
    // A window resize listener (reading mq.matches) rather than MediaQueryList
    // "change" events: same signal in real browsers, but it also fires under
    // synthetic resize dispatch, which emulated/test environments rely on.
    // setCols with an unchanged value skips the re-render, so per-frame resize
    // events inside a breakpoint band cost nothing.
    const update = () => setCols(xl.matches ? 3 : md.matches ? 2 : 1);
    update();
    window.addEventListener('resize', update);
    return () => window.removeEventListener('resize', update);
  }, []);

  return cols;
}

/**
 * How many tiles render their live preview from the start (bands 1 and 2,
 * the first screen at xl). The rest mount as they come within
 * LAZY_MARGIN of the viewport: a live preview brings its hover hooks,
 * observers and loops, and a visitor who never scrolls shouldn't pay for
 * thirty of them. Mounted once, a tile stays mounted.
 */
const EAGER_TILES = 5;
const LAZY_MARGIN = '1200px 0px';

function TileStage({ eager, children }: { eager: boolean; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(eager);

  useEffect(() => {
    const el = ref.current;
    if (mounted || !el) return;
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) setMounted(true);
      },
      { rootMargin: LAZY_MARGIN },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mounted]);

  return (
    <div
      ref={ref}
      className={cn(
        'reveal-scroll flex size-full min-h-0 items-center justify-center',
        // Below md the rows size to their previews: an empty stage holds
        // roughly a preview's height so tiles don't all crowd into the
        // margin at once and mount together.
        !mounted && 'max-md:min-h-[200px]',
      )}
    >
      {mounted ? children : null}
    </div>
  );
}

/** The grid every Showcase view draws: the home page's and one per section.
 *  Each caller places its own tiles. */
export function TileGrid({ tiles }: { tiles: Tile[] }) {
  const cols = useGridCols();
  const { isNew } = useReleaseMarks();

  return (
    <div
      className={cn(
        'grid gap-3 bento-grid',
        cols === null && 'grid-cols-1 md:grid-cols-2 xl:grid-cols-3',
      )}
      style={cols !== null ? { gridTemplateColumns: `repeat(${cols}, minmax(0, 1fr))` } : undefined}
    >
      {tiles.map(({ entry, Preview, className, stageClassName }, order) => (
        // The wrapper is the grid item and the reveal-scroll section. The
        // card inside keeps its framer layout transform, which a CSS
        // animation on the same element would override.
        <div key={entry.slug} className={cn('reveal-scroll flex', className)}>
          <BentoCard
            slug={entry.slug}
            name={entry.name}
            isNew={isNew(entry.slug)}
            className="min-w-0 flex-1"
            previewClassName={stageClassName}
            animateLayout
          >
            <BentoTileContext.Provider value={true}>
              {/* The component follows its card in (a nested
                  reveal-scroll runs half a range behind). It fills the
                  stage and re-centers, so previews lay out as before. */}
              <TileStage eager={order < EAGER_TILES}>
                <Preview />
              </TileStage>
            </BentoTileContext.Provider>
          </BentoCard>
        </div>
      ))}
    </div>
  );
}
