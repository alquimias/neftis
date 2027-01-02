import type { ComponentEntry } from './components';

/** Where a Showcase tile sits: the cells it spans at xl (3 columns) and at md
 *  (2 columns), and whether it starts on column 2 at xl. */
export interface Placed<T> {
  entry: T;
  cols: 1 | 2 | 3;
  rows: 1 | 2;
  mdCols: 1 | 2;
  right: boolean;
}

/**
 * Places any list of entries with no holes, as the home page's hand-placed
 * grid does. Each wide tile (large or medium) takes the smalls that fill the
 * column beside it, 2 for a large and 1 for a medium, and wide tiles
 * alternate left and right. A wide tile with too few smalls left takes the
 * full row. The smalls left over close the grid in rows of 3, and the last
 * one stretches to the row's end.
 */
export function placeTiles<T extends Pick<ComponentEntry, 'gridSize'>>(entries: T[]): Placed<T>[] {
  const wides = entries.filter((e) => e.gridSize === 'large' || e.gridSize === 'medium');
  const smalls = entries.filter((e) => !wides.includes(e));
  const lastSmall = smalls.length - 1;
  const small = (entry: T, i: number, cols: 1 | 2 | 3 = 1): Placed<T> => ({
    entry,
    cols,
    rows: 1,
    mdCols: smalls.length % 2 === 1 && i === lastSmall ? 2 : 1,
    right: false,
  });

  const placed: Placed<T>[] = [];
  let used = 0;
  let right = false;
  for (const entry of wides) {
    const rows = entry.gridSize === 'large' ? 2 : 1;
    const paired = used + rows <= smalls.length;
    placed.push({ entry, cols: paired ? 2 : 3, rows, mdCols: 2, right: paired && right });
    if (!paired) continue;
    for (let i = 0; i < rows; i++, used++) placed.push(small(smalls[used], used));
    right = !right;
  }

  const over = (smalls.length - used) % 3;
  for (; used < smalls.length; used++) {
    const stretch = used === lastSmall && over > 0;
    placed.push(small(smalls[used], used, stretch ? (over === 1 ? 3 : 2) : 1));
  }
  return placed;
}
