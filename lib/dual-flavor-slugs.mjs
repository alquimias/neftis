/**
 * Single source of truth for which Neftis components have both
 * a Radix and a Base UI flavour.
 *
 * Consumed by:
 *  - `scripts/postbuild-registry.mjs` (decides which JSONs to emit under
 *    `r/radix/` and `r/base/`, and how to URL-rewrite cross-component deps)
 *  - `lib/base-context.tsx` (decides whether the right-panel "Primitive"
 *    toggle should affect the install URL on a given doc page)
 *
 * Adding a new dual-flavour component: append its slug here and that's it.
 */
export const DUAL_FLAVOR_SLUGS = [
  'accordion',
  'button',
  'checkbox',
  'checkbox-group',
  'combobox',
  'date-picker',
  'dialog',
  'dropdown',
  'mobile-drawer',
  'progress',
  'radio-group',
  'scroll-area',
  'select',
  'separator',
  'sidebar',
  'slider',
  'switch',
  'tabs',
  'thinking-steps',
  'tooltip',
];

/**
 * Single-source components whose dependencies include a dual-flavour one.
 * The postbuild emits a `base/` and a `radix/` payload for each (with the
 * matching flavour of every dependency), so a Base UI install must point at
 * `r/base/<slug>.json`. Hand-maintained here so the client-side install URL
 * needs no manifest; tests/registry-consistency.test.mjs keeps it equal to
 * the set the postbuild derives from registry.json.
 */
export const FLAVORED_SINGLE_SOURCE_SLUGS = [
  'ask-user-questions',
  'banner',
  'breadcrumb',
  'calendar',
  'card',
  'code-block',
  'color-picker',
  'command-menu',
  'confirm-dialog',
  'confirmation',
  'context-menu',
  'create-button',
  'dashboard-panel',
  'data-table',
  'data-table-toolbar',
  'date-range-filter',
  'dialog-sidebar',
  'empty-state',
  'entity-form-dialog-shell',
  'event-calendar',
  'form-fields',
  'input-copy',
  'notification-bell',
  'table-of-contents',
  'input-message',
  'list-detail',
  'login',
  'login-screen',
  'message-scroller',
  'org-chart',
  'queued-stack',
  'register',
  'select-field',
  'sidebar-app',
  'sidebar-inset-topbar',
  'sidebar-search-field',
  'sidebar-user-footer',
  'sidebar-workspace-header',
  'spotlight-tour',
  'table-row-actions-menu',
  'toolbar',
];

/**
 * Items whose install pulls in fluid hover, directly or through a
 * dependency. Each has a standard-hover twin under `r/standard/`, which the
 * install URL points at when the site's Hover setting is Standard.
 * Hand-maintained like the list above; tests/registry-consistency.test.mjs
 * keeps it equal to the closure the postbuild derives from registry.json.
 */
export const FLUID_HOVER_SLUGS = [
  'accordion',
  'ask-user-questions',
  'breadcrumb',
  'calendar',
  'card',
  'carousel-dots',
  'checkbox-group',
  'color-picker',
  'combobox',
  'command-menu',
  'context-menu',
  'dashboard-panel',
  'data-table',
  'data-table-toolbar',
  'date-picker',
  'date-range-filter',
  'dialog-sidebar',
  'dropdown',
  'empty-state',
  'event-calendar',
  'form-fields',
  'form-shell',
  'input-group',
  'input-message',
  'list-detail',
  'login-screen',
  'marketing-frame',
  'notification-bell',
  'org-chart',
  'page-breadcrumbs',
  'profile-card',
  'queued-stack',
  'radio-group',
  'select',
  'select-field',
  'setup-checklist',
  'sidebar',
  'sidebar-app',
  'sidebar-inset-topbar',
  'sidebar-search-field',
  'sidebar-user-footer',
  'sidebar-workspace-header',
  'spotlight-tour',
  'stat-card',
  'table',
  'table-of-contents',
  'table-row-actions-menu',
  'tabs',
  'toolbar',
  'use-fluid-hover',
  'use-merge-split',
];
