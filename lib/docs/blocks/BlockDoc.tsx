'use client';

import dynamic from 'next/dynamic';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { CodeBlock } from '#registry/default/code-block';

// Demos render on the client only: a lazy chunk hydrated over server markup
// numbers its useId values differently. One file per block, loaded only on its
// own page; the same file is the preview and, with its imports rewritten, the Code tab.
const DEMOS: Record<string, React.ComponentType> = {
  'app-status-bar': dynamic(() => import('./demos/app-status-bar'), { ssr: false }),
  'brand-intro': dynamic(() => import('./demos/brand-intro'), { ssr: false }),
  'changelog-timeline': dynamic(() => import('./demos/changelog-timeline'), { ssr: false }),
  'dashboard-panel': dynamic(() => import('./demos/dashboard-panel'), { ssr: false }),
  'data-table-toolbar': dynamic(() => import('./demos/data-table-toolbar'), { ssr: false }),
  'detail-rows': dynamic(() => import('./demos/detail-rows'), { ssr: false }),
  'dialog-sidebar': dynamic(() => import('./demos/dialog-sidebar'), { ssr: false }),
  'event-calendar': dynamic(() => import('./demos/event-calendar'), { ssr: false }),
  'list-detail': dynamic(() => import('./demos/list-detail'), { ssr: false }),
  'login-screen': dynamic(() => import('./demos/login-screen'), { ssr: false }),
  'marketing-card': dynamic(() => import('./demos/marketing-card'), { ssr: false }),
  'marketing-chip': dynamic(() => import('./demos/marketing-chip'), { ssr: false }),
  'marketing-closing': dynamic(() => import('./demos/marketing-closing'), { ssr: false }),
  'marketing-cta': dynamic(() => import('./demos/marketing-cta'), { ssr: false }),
  'marketing-definition-list': dynamic(() => import('./demos/marketing-definition-list'), { ssr: false }),
  'marketing-faq': dynamic(() => import('./demos/marketing-faq'), { ssr: false }),
  'marketing-footer': dynamic(() => import('./demos/marketing-footer'), { ssr: false }),
  'marketing-frame': dynamic(() => import('./demos/marketing-frame'), { ssr: false }),
  'marketing-hero': dynamic(() => import('./demos/marketing-hero'), { ssr: false }),
  'marketing-mock-frame': dynamic(() => import('./demos/marketing-mock-frame'), { ssr: false }),
  'marketing-numbered-list': dynamic(() => import('./demos/marketing-numbered-list'), { ssr: false }),
  'marketing-placeholder': dynamic(() => import('./demos/marketing-placeholder'), { ssr: false }),
  'marketing-pricing-card': dynamic(() => import('./demos/marketing-pricing-card'), { ssr: false }),
  'marketing-quote': dynamic(() => import('./demos/marketing-quote'), { ssr: false }),
  'marketing-section': dynamic(() => import('./demos/marketing-section'), { ssr: false }),
  'marketing-theme-toggle': dynamic(() => import('./demos/marketing-theme-toggle'), { ssr: false }),
  'marketing-topbar': dynamic(() => import('./demos/marketing-topbar'), { ssr: false }),
  'notification-bell': dynamic(() => import('./demos/notification-bell'), { ssr: false }),
  'org-chart': dynamic(() => import('./demos/org-chart'), { ssr: false }),
  'org-tree': dynamic(() => import('./demos/org-tree'), { ssr: false }),
  'page-breadcrumbs': dynamic(() => import('./demos/page-breadcrumbs'), { ssr: false }),
  'population-pyramid': dynamic(() => import('./demos/population-pyramid'), { ssr: false }),
  'profile-card': dynamic(() => import('./demos/profile-card'), { ssr: false }),
  'queued-stack': dynamic(() => import('./demos/queued-stack'), { ssr: false }),
  'select-field': dynamic(() => import('./demos/select-field'), { ssr: false }),
  'settings-layout': dynamic(() => import('./demos/settings-layout'), { ssr: false }),
  'setup-checklist': dynamic(() => import('./demos/setup-checklist'), { ssr: false }),
  'sidebar-inset-topbar': dynamic(() => import('./demos/sidebar-inset-topbar'), { ssr: false }),
  'sidebar-search-field': dynamic(() => import('./demos/sidebar-search-field'), { ssr: false }),
  'sidebar-user-footer': dynamic(() => import('./demos/sidebar-user-footer'), { ssr: false }),
  'sidebar-workspace-header': dynamic(() => import('./demos/sidebar-workspace-header'), { ssr: false }),
  'timeline': dynamic(() => import('./demos/timeline'), { ssr: false }),
};

interface BlockDocProps {
  slug: string;
  title: string;
  description: string;
  code: string;
  /** The exported types of the block's source, verbatim. */
  types: string;
}

export function BlockDoc({ slug, title, description, code, types }: BlockDocProps) {
  const Demo = DEMOS[slug];
  return (
    <DocPage title={title} slug={slug} description={description}>
      <DocSection title="Preview">
        <ComponentPreview code={code} inspectRulers={false}>
          {/* The marketing blocks paint on their own page color. */}
          {slug.startsWith('marketing-') ? (
            <div className="flex w-full justify-center bg-marketing-bg p-4 text-marketing-ink">
              <Demo />
            </div>
          ) : (
            <Demo />
          )}
        </ComponentPreview>
      </DocSection>

      {types && (
        <DocSection title="Types">
          <CodeBlock code={types} language="tsx" />
        </DocSection>
      )}
    </DocPage>
  );
}
