import { useState } from 'react';
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from '#components/ui/breadcrumb';
import { UiLink } from '#registry/default/lib/ui-link';

// ---------------------------------------------------------------------------
// PageBreadcrumbs draws a route trail from a flat list of steps: every step
// but the last is a link, the last is the current page. The app builds the
// list from its own routes and hands it over; nothing here knows about them.
//
// Built on Breadcrumb, which already puts the separator inside each crumb and
// runs one fluid hover scope across the whole trail — which is why there is no
// separator part here.
//
// On a navigation only the steps that changed arrive animated, through the
// theme's `.reveal-*` classes: the trail is diffed against the previous one
// and everything from the first difference on is wrapped in `.reveal-items`.
// Those steps arrive together rather than in a cascade, since the cascade's
// step comes from `.reveal-items`' nth-child and each changed step is the only
// child of its wrapper.
// ---------------------------------------------------------------------------
export interface BreadcrumbTrailItem {
  label: string;
  to?: string;
}

export function breadcrumbItemsMatch(a: BreadcrumbTrailItem, b: BreadcrumbTrailItem): boolean {
  return a.label === b.label && (a.to ?? '') === (b.to ?? '');
}

export function breadcrumbTrailsEqual(a: BreadcrumbTrailItem[], b: BreadcrumbTrailItem[]): boolean {
  if (a.length !== b.length) return false;
  return a.every((item, index) => breadcrumbItemsMatch(item, b[index]));
}

/** Índice del primer segmento que difiere respecto al trail anterior. */
export function getFirstChangedBreadcrumbIndex(
  prev: BreadcrumbTrailItem[] | null,
  next: BreadcrumbTrailItem[],
): number {
  if (!prev) return next.length;

  let index = 0;
  while (index < prev.length && index < next.length) {
    if (breadcrumbItemsMatch(prev[index], next[index])) {
      index++;
    } else {
      break;
    }
  }

  return index;
}

type BreadcrumbTrailSnapshot = {
  items: BreadcrumbTrailItem[];
  firstChangedIndex: number;
};

function createInitialTrailSnapshot(items: BreadcrumbTrailItem[]): BreadcrumbTrailSnapshot {
  return {
    items,
    firstChangedIndex: items.length,
  };
}

export function PageBreadcrumbs({ items }: { items: BreadcrumbTrailItem[] }) {
  const [snapshot, setSnapshot] = useState<BreadcrumbTrailSnapshot>(() =>
    createInitialTrailSnapshot(items),
  );

  let firstChangedIndex = snapshot.firstChangedIndex;
  if (!breadcrumbTrailsEqual(snapshot.items, items)) {
    firstChangedIndex = getFirstChangedBreadcrumbIndex(snapshot.items, items);
    setSnapshot({ items, firstChangedIndex });
  }

  const lastIndex = items.length - 1;

  return (
    <Breadcrumb>
      <BreadcrumbList>
        {items.map((item, index) => {
          const isLast = index === lastIndex;
          const crumb = isLast ? (
            <BreadcrumbPage>{item.label}</BreadcrumbPage>
          ) : item.to ? (
            <BreadcrumbLink asChild>
              <UiLink to={item.to}>{item.label}</UiLink>
            </BreadcrumbLink>
          ) : (
            <span className="text-muted-foreground">{item.label}</span>
          );

          return (
            <BreadcrumbItem key={`${item.label}-${index}`}>
              {index >= firstChangedIndex ? (
                <span key={`${item.label}:${item.to ?? ''}`} className="reveal-items">
                  {crumb}
                </span>
              ) : (
                crumb
              )}
            </BreadcrumbItem>
          );
        })}
      </BreadcrumbList>
    </Breadcrumb>
  );
}
