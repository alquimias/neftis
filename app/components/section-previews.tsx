'use client';

import { useEffect, useRef, useState, type ComponentType, type ReactNode } from 'react';
import dynamic from 'next/dynamic';
import { ChangelogPreview, SHOWCASE_PREVIEW_SLUGS, ShowcasePreview } from '#app/changelog/previews';
import { BlockDemo } from '#lib/docs/blocks/block-demo';
import type * as EntryPreviews from '#app/components/entry-previews';

// ---------------------------------------------------------------------------
// The live preview of any doc page, for the section Showcases. In order: the
// block's own demo, the preview written for the entry (entry-previews.tsx),
// the home Showcase's tile, and the changelog's (a system page's demo, or the
// first demo of a component's page). Each loads in its own client-only chunk.
// ---------------------------------------------------------------------------

const entryPreview = (name: keyof typeof EntryPreviews) =>
  dynamic(() => import('#app/components/entry-previews').then((m) => m[name]), { ssr: false });

const pagePreview = (name: 'AppShellPreview' | 'LoginPreview' | 'RegisterPreview') =>
  dynamic(() => import('#app/components/page-previews').then((m) => m[name]), { ssr: false });

const PAGE_PREVIEWS: Record<string, ComponentType> = {
  'sidebar-app': pagePreview('AppShellPreview'),
  login: pagePreview('LoginPreview'),
  register: pagePreview('RegisterPreview'),
};

const ENTRY_PREVIEWS: Record<string, ComponentType> = {
  avatar: entryPreview('AvatarPreview'),
  chart: dynamic(() => import('#app/components/chart-preview').then((m) => m.ChartPreview), {
    ssr: false,
  }),
  'confirm-dialog': entryPreview('ConfirmDialogPreview'),
  'create-button': entryPreview('CreateButtonPreview'),
  'date-range-filter': entryPreview('DateRangeFilterPreview'),
  'digit-pop-in': entryPreview('DigitPopInPreview'),
  'empty-state': entryPreview('EmptyStatePreview'),
  'entity-form-dialog-shell': entryPreview('EntityFormDialogPreview'),
  'error-state': entryPreview('ErrorStatePreview'),
  'form-fields': entryPreview('FormFieldsPreview'),
  'form-shell': entryPreview('FormShellPreview'),
  icons: entryPreview('IconsPreview'),
  motion: entryPreview('MotionPreview'),
  'page-header': entryPreview('PageHeaderPreview'),
  'page-transition-loader': entryPreview('PageTransitionLoaderPreview'),
  progress: entryPreview('ProgressPreview'),
  'reel-counter': entryPreview('ReelCounterPreview'),
  reveal: entryPreview('RevealPreview'),
  scrollbars: entryPreview('ScrollbarsPreview'),
  'section-header': entryPreview('SectionHeaderPreview'),
  separator: entryPreview('SeparatorPreview'),
  'spotlight-tour': entryPreview('SpotlightTourPreview'),
  'stat-card': entryPreview('StatCardPreview'),
  'success-check': entryPreview('SuccessCheckPreview'),
  surfaces: entryPreview('SurfacesPreview'),
  'table-row-actions-menu': entryPreview('TableRowActionsMenuPreview'),
  toolbar: entryPreview('ToolbarPreview'),
  typography: entryPreview('TypographyPreview'),
};

/** Holds a preview taller than its tile: scales it down until all of it
 *  shows. Below md the rows size to their previews, so nothing scales. */
function FitStage({ children }: { children: ReactNode }) {
  const stageRef = useRef<HTMLDivElement>(null);
  const contentRef = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const stage = stageRef.current;
    const content = contentRef.current;
    if (!stage || !content) return;
    // Layout heights, which the scale itself doesn't change.
    const ro = new ResizeObserver(() => {
      if (content.offsetHeight > 0)
        setScale(Math.min(1, stage.clientHeight / content.offsetHeight));
    });
    ro.observe(stage);
    ro.observe(content);
    return () => ro.disconnect();
  }, []);

  return (
    <div ref={stageRef} className="flex size-full min-h-0 items-center justify-center">
      <div
        ref={contentRef}
        className="flex w-full shrink-0 justify-center"
        style={scale < 1 ? { transform: `scale(${scale})` } : undefined}
      >
        {children}
      </div>
    </div>
  );
}

const cache = new Map<string, ComponentType>();

/** The preview component for a slug: the same one on every call, so a tile
 *  keeps its state when the grid renders again. */
export function sectionPreview(section: string, slug: string): ComponentType {
  const key = `${section}/${slug}`;
  const known = cache.get(key);
  if (known) return known;

  const Page = PAGE_PREVIEWS[slug];
  const Entry = ENTRY_PREVIEWS[slug];
  let Preview: ComponentType;
  if (section === 'blocks')
    Preview = function BlockTile() {
      return (
        <FitStage>
          <BlockDemo slug={slug} />
        </FitStage>
      );
    };
  else if (Page) Preview = Page;
  else if (Entry)
    Preview = function EntryTile() {
      return (
        <FitStage>
          <Entry />
        </FitStage>
      );
    };
  else if (SHOWCASE_PREVIEW_SLUGS.has(slug))
    Preview = function ShowcaseTile() {
      return <ShowcasePreview slug={slug} />;
    };
  else
    Preview = function DocTile() {
      return (
        <FitStage>
          <ChangelogPreview slug={slug} />
        </FitStage>
      );
    };
  cache.set(key, Preview);
  return Preview;
}
