import { describe, expect, it } from 'vitest';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { SECTIONS } from '#lib/docs/sections';
import { placeTiles } from '#lib/docs/showcase-layout';
import { docOrder } from '#lib/docs/components';
import { SHOWCASE_PREVIEW_SLUGS, hasPreview } from '#app/changelog/previews';

/** Lays the tiles out as the browser does (grid-auto-flow: dense) and returns
 *  how many cells stay empty. */
function holes(placed: ReturnType<typeof placeTiles>, columns: 2 | 3) {
  const grid: boolean[][] = [];
  const taken = (r: number, c: number) => grid[r]?.[c] ?? false;
  for (const tile of placed) {
    const span = columns === 3 ? tile.cols : tile.mdCols;
    const start = columns === 3 && tile.right ? 1 : undefined;
    place: for (let r = 0; ; r++) {
      for (let c = start ?? 0; c <= (start ?? columns - span); c++) {
        const cells = Array.from({ length: tile.rows * span }, (_, i) => [
          r + Math.floor(i / span),
          c + (i % span),
        ]);
        if (cells.some(([y, x]) => taken(y, x))) continue;
        for (const [y, x] of cells) (grid[y] ??= Array(columns).fill(false))[x] = true;
        break place;
      }
    }
  }
  return grid.flat().filter((cell) => !cell).length;
}

describe('section Showcases', () => {
  it('cover every doc page once', () => {
    const slugs = SECTIONS.flatMap((s) => s.entries.map((e) => e.slug));
    expect(slugs).toEqual(docOrder.map((e) => e.slug));
  });

  it.each(SECTIONS)('$slug shows every entry in a grid with no holes', ({ entries }) => {
    const placed = placeTiles(entries);
    expect(placed.map((p) => p.entry.slug).sort()).toEqual(entries.map((e) => e.slug).sort());
    expect(holes(placed, 3)).toBe(0);
    expect(holes(placed, 2)).toBe(0);
  });

  it('fills the grid for any mix of sizes', () => {
    const sizes = ['large', 'medium', 'small'] as const;
    for (let n = 0; n < 3 ** 6; n++) {
      const entries = Array.from({ length: 6 }, (_, i) => ({
        gridSize: sizes[Math.floor(n / 3 ** i) % 3],
      }));
      expect(holes(placeTiles(entries), 3), JSON.stringify(entries)).toBe(0);
      expect(holes(placeTiles(entries), 2), JSON.stringify(entries)).toBe(0);
    }
  });

  it('has a live preview for every entry', () => {
    const previews = readFileSync(
      join(process.cwd(), 'app/components/section-previews.tsx'),
      'utf8',
    );
    const demos = readFileSync(join(process.cwd(), 'lib/docs/blocks/block-demo.tsx'), 'utf8');
    const keyed = (source: string, slug: string) =>
      new RegExp(`^  '?${slug}'?: `, 'm').test(source);
    const missing = SECTIONS.flatMap(({ slug: section, entries }) =>
      entries
        .filter(({ slug }) =>
          section === 'blocks'
            ? !keyed(demos, slug)
            : !keyed(previews, slug) && !SHOWCASE_PREVIEW_SLUGS.has(slug) && !hasPreview(slug),
        )
        .map(({ slug }) => slug),
    );
    expect(missing).toEqual([]);
  });
});
