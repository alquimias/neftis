import { blockList } from './blocks';

export interface ComponentEntry {
  slug: string;
  name: string;
  description: string;
  /** The entry's tile in the Showcase views: 2 by 2 cells, 2 by 1, or 1
   *  (the default). */
  gridSize?: 'large' | 'medium' | 'small';
}

export interface SystemEntry extends ComponentEntry {
  /** Registry item the page's install advertises, when it isn't the slug
   *  (the Motion page installs `springs`). */
  installSlug?: string;
  /** What the install adds, shown under the Installation title in place of
   *  the flavor note, and in the page's Markdown. */
  installNote?: string;
}

export const systemList: SystemEntry[] = [
  {
    slug: 'fluid-hover',
    name: 'Fluid Hover',
    description:
      'Hover that glides from item to item under your cursor instead of blinking between them.',
    installSlug: 'use-fluid-hover',
    installNote: 'The useFluidHover hook and its highlight, already in every list and menu.',
    gridSize: 'medium',
  },
  {
    slug: 'icons',
    name: 'Icons',
    description:
      '68 icons for every slot the components look up, on one 24 grid. Their corners follow the Radius setting.',
    installSlug: 'icons-fluid',
    installNote:
      "Installs the 68 Fluid icons. Pass fluidIcons to FluidProvider's icons prop and every component draws them.",
  },
  {
    slug: 'motion',
    name: 'Motion',
    description:
      'Spring tokens, faster exits, fluid hover, and reflow-free weight animation — the motion rules shared by every component.',
    installSlug: 'springs',
    installNote:
      'Installs the springs lib — the fast / moderate / slow spring presets every component animates with.',
  },
  {
    slug: 'reveal',
    name: 'Reveal',
    description: '1 class reveals a whole page, on load and on scroll.',
    installNote:
      "Installs the 4 preset classes, reveal-landing, reveal-product, and their -subtle steps, plus shadcn's Skeleton for slow data.",
  },
  {
    slug: 'scrollbars',
    name: 'Scrollbars',
    description:
      "A scrollbar that stays out of the way but never disappears, over shadcn's scroll-fade baseline — restyled to the shape system, native scroll on touch.",
    installSlug: 'scroll-area',
    installNote:
      'Installs the ScrollArea component with the shape-system scrollbar and the scroll-fade edge treatment.',
  },
  {
    slug: 'sizes',
    name: 'Sizes',
    description:
      'A two-step size ladder — a 36px default and a 28px compact — shared by buttons, inputs, selects, tabs, and rows.',
    installSlug: 'size-context',
    installNote:
      'Installs the size-context lib: SizeProvider, the useSize and useTypeScale hooks, the token maps behind both steps, and the type-scale tokens.',
    gridSize: 'medium',
  },
  {
    slug: 'surfaces',
    name: 'Surfaces',
    description: 'Eight-level surface and shadow ladder for elevation in light and dark mode.',
    installSlug: 'elevated',
    installNote:
      'Installs the Elevated primitive plus the surface-context and surface-classes libs — the elevation ladder as code.',
  },
  {
    slug: 'typography',
    name: 'Typography',
    description: 'Bold rules that create consistency across the whole component library.',
    installSlug: 'typography',
    installNote: 'The 5 styles for any text, markdown included.',
  },
];

/** Every component doc page, listed or not: for lookups by slug (page
 *  metadata, install prompts, the page's own Markdown). */
export const componentEntries: ComponentEntry[] = [
  {
    slug: 'accordion',
    name: 'Accordion',
    description:
      'Collapsible sections with animated expand/collapse and fluid hover in grouped mode.',
    gridSize: 'medium',
  },
  {
    slug: 'ask-user-questions',
    name: 'AskUserQuestions',
    description:
      "Stepped question flow with single/multi-select, optional 'other' input, and skip.",
    gridSize: 'large',
  },
  {
    slug: 'avatar',
    name: 'Avatar',
    description: 'A photo or initials for a person, on the shape radius and the caption type step.',
    gridSize: 'small',
  },
  {
    slug: 'badge',
    name: 'Badge',
    description:
      'Compact label with solid, dot, and ghost variants, Tailwind color palette, and the two-step size ladder.',
    gridSize: 'small',
  },
  {
    slug: 'banner',
    name: 'Banner',
    description:
      'Status message in 5 statuses and 2 contrasts: a status icon, a title, up to 3 actions, and a dismiss that collapses its height. Inline, or fixed full-bleed at the top of the page.',
    gridSize: 'medium',
  },
  {
    slug: 'breadcrumb',
    name: 'Breadcrumb',
    description:
      'A trail of links to the current page: one fluid hover across every crumb, icons, a Dropdown on a step, and a collapsed middle.',
    gridSize: 'small',
  },
  {
    slug: 'button',
    name: 'Button',
    description: 'Versatile button with variants, sizes, loading state, and icon support.',
    gridSize: 'small',
  },
  {
    slug: 'calendar',
    name: 'Calendar',
    description:
      'Month grid for a day or a range: one fluid hover across both months, a range band that follows the pointer, booked and unavailable days, and week numbers.',
    gridSize: 'medium',
  },
  {
    slug: 'card',
    name: 'Card',
    description:
      "shadcn's compositional card, dressed in Neftis — stacked, inline, and grid layouts, borderless dividers, and 2-D fluid hover.",
    gridSize: 'medium',
  },
  {
    slug: 'carousel-dots',
    name: 'CarouselDots',
    description:
      'Dots for a carousel, static or on autoplay: fluid-hover click areas, and a current pill that fills over each slide.',
    gridSize: 'medium',
  },
  {
    slug: 'chart',
    name: 'Chart',
    description:
      'Theme-aware color layer over Recharts, exposed as CSS variables scoped to the chart.',
    gridSize: 'large',
  },
  {
    slug: 'chat-message',
    name: 'ChatMessage',
    description:
      'Chat transcript bubble with baked-in motion, user/assistant alignment, and file attachments.',
    gridSize: 'small',
  },
  {
    slug: 'checkbox',
    name: 'Checkbox',
    description:
      'A single checkbox: a hairline square that darkens on hover and a check that draws itself.',
    gridSize: 'small',
  },
  {
    slug: 'checkbox-group',
    name: 'CheckboxGroup',
    description: 'Checkbox group with merged backgrounds for contiguous selections.',
    gridSize: 'small',
  },
  {
    slug: 'code-block',
    name: 'CodeBlock',
    description:
      'Code or command output with a language header, a copy button whose check draws itself, line numbers, and a height cap.',
    gridSize: 'small',
  },
  {
    slug: 'color-picker',
    name: 'ColorPicker',
    description:
      'Color picker with HEX/RGB/HSL/OKLCH formats, alpha, swatches, and popover trigger.',
    gridSize: 'large',
  },
  {
    slug: 'combobox',
    name: 'Combobox',
    description:
      'Type-to-filter field with keyboard highlight, fluid hover, and a spring-animated list — items are data, rows are yours.',
    gridSize: 'small',
  },
  {
    slug: 'command-menu',
    name: 'CommandMenu',
    description:
      'Type to filter a list of actions, arrow through them, press Enter to run: rows with shortcut caps, groups, suggestions, and a dialog shell on a global shortcut.',
    gridSize: 'large',
  },
  {
    slug: 'confirm-dialog',
    name: 'ConfirmDialog',
    description:
      'The shape every destructive confirmation needs: icon, title, description, Cancel and a destructive action.',
    gridSize: 'small',
  },
  {
    slug: 'context-menu',
    name: 'ContextMenu',
    description: 'The Dropdown, opened where you right-click.',
    gridSize: 'small',
  },
  {
    slug: 'create-button',
    name: 'CreateButton',
    description: 'Button pinned to the shape every "new X" entry point shares.',
    gridSize: 'small',
  },
  {
    slug: 'data-table',
    name: 'DataTable',
    description:
      'A table that works like a spreadsheet: sort, filter, select and edit rows in place, all from the keyboard. Add only the parts you use.',
    gridSize: 'large',
  },
  {
    slug: 'date-picker',
    name: 'DatePicker',
    description:
      'Outline or ghost trigger for a date, a range, or a date and a time: a calendar popover with presets, and time slot lists that show each duration.',
    gridSize: 'small',
  },
  {
    slug: 'date-range-filter',
    name: 'Date range filter',
    description:
      'A From/To date range for a list toolbar: one range calendar, both ends inclusive, with a Clear button.',
    gridSize: 'small',
  },
  {
    slug: 'dialog',
    name: 'Dialog',
    description:
      'Modal dialog with smooth enter/exit animations and overlay — three widths, the largest a canvas for a sidebar.',
    gridSize: 'small',
  },
  {
    slug: 'digit-pop-in',
    name: 'DigitPopIn',
    description: 'Pops a numeric string in character by character, staggered left to right.',
    gridSize: 'small',
  },
  {
    slug: 'dropdown',
    name: 'Dropdown',
    description:
      'Menu-style dropdown with fluid hover, animated backgrounds, and an optional search field inside the popup.',
    gridSize: 'small',
  },
  {
    slug: 'empty-state',
    name: 'EmptyState',
    description:
      'Filler for a list, table or panel with nothing in it, with a create/navigate action.',
    gridSize: 'medium',
  },
  {
    slug: 'entity-form-dialog-shell',
    name: 'Entity form dialog shell',
    description:
      'The Dialog shell for a small create/edit form: an icon badge, your fields, one submit button that swaps its label while saving.',
    gridSize: 'medium',
  },
  {
    slug: 'error-state',
    name: 'ErrorState',
    description: 'Banner preset for a failed load: inline, error status, the alert glyph.',
    gridSize: 'small',
  },
  {
    slug: 'field',
    name: 'Field',
    description: 'Labels, controls, help text, and errors composed into accessible form fields.',
    gridSize: 'small',
  },
  {
    slug: 'form-fields',
    name: 'Form fields',
    description:
      'react-hook-form Controller bindings over InputField and Checkbox, plus InputFileField for native file inputs.',
    gridSize: 'small',
  },
  {
    slug: 'form-shell',
    name: 'Form shell',
    description:
      'The card a long form sits in, with FormSection grouping it by an accent rule instead of a full-width divider.',
    gridSize: 'small',
  },
  {
    slug: 'input',
    name: 'Input',
    description:
      "A single-line text field in the Select trigger's hairline, with a neutral focus border.",
    gridSize: 'small',
  },
  {
    slug: 'input-copy',
    name: 'InputCopy',
    description: 'Read-only input with copy-to-clipboard button and animated feedback.',
    gridSize: 'small',
  },
  {
    slug: 'input-group',
    name: 'InputGroup',
    description: 'Input field group with fluid hover and validation.',
    gridSize: 'small',
  },
  {
    slug: 'input-message',
    name: 'InputMessage',
    description:
      'Chat-style message composer with auto-resizing textarea and configurable action slots.',
    gridSize: 'medium',
  },
  {
    slug: 'page-header',
    name: 'PageHeader',
    description: 'Page-level title block with a trailing row of height-matched actions.',
    gridSize: 'medium',
  },
  {
    slug: 'page-transition-loader',
    name: 'PageTransitionLoader',
    description:
      'Centered loading state for a route transition, plus a full-page AuthLoadingState.',
    gridSize: 'small',
  },
  {
    slug: 'progress',
    name: 'Progress',
    description: 'Filled track that springs to a new value, with an indeterminate sweep.',
    gridSize: 'small',
  },
  {
    slug: 'radio-group',
    name: 'RadioGroup',
    description: 'Radio button group with fluid hover and animated selection.',
    gridSize: 'small',
  },
  {
    slug: 'reel-counter',
    name: 'ReelCounter',
    description: 'Slot-machine digit reveal: each column spins through 0-9 before landing.',
    gridSize: 'small',
  },
  {
    slug: 'section-header',
    name: 'SectionHeader',
    description: 'Section-level title row, plain or with a colored accent dot and a mount reveal.',
    gridSize: 'medium',
  },
  {
    slug: 'select',
    name: 'Select',
    description: 'Animated select menu with bordered/borderless variants and optional icons.',
    gridSize: 'small',
  },
  {
    slug: 'separator',
    name: 'Separator',
    description: 'A single hairline divider, horizontal or vertical, decorative or semantic.',
    gridSize: 'small',
  },
  {
    slug: 'sidebar',
    name: 'Sidebar',
    description:
      'Refined, composable sidebar with offcanvas collapse, a drag-resize rail, and a mobile drawer.',
    gridSize: 'large',
  },
  {
    slug: 'slider',
    name: 'Slider',
    description:
      'One slider, two ladder steps: the default pip/scrubber design and the compact design with range mode and value display.',
    gridSize: 'small',
  },
  {
    slug: 'spotlight-tour',
    name: 'SpotlightTour',
    description:
      'A step-by-step tour that cuts a scrim hole around one live element at a time and anchors a card next to it.',
    gridSize: 'small',
  },
  {
    slug: 'stat-card',
    name: 'StatCard',
    description:
      'KPI tile with a label, a ReelCounter-animated value, an icon, trend and description.',
    gridSize: 'medium',
  },
  {
    slug: 'success-check',
    name: 'SuccessCheck',
    description: 'Confirmation mark: a success disc rises in, then its check draws itself.',
    gridSize: 'small',
  },
  {
    slug: 'switch',
    name: 'Switch',
    description: 'Toggle switch with animated thumb and label.',
    gridSize: 'small',
  },
  {
    slug: 'table',
    name: 'Table',
    description: 'Data table with row hover effects and semantic markup.',
    gridSize: 'small',
  },
  {
    slug: 'table-of-contents',
    name: 'TableOfContents',
    description:
      "A rail of bars in the page margin, one per heading, that opens into links on hover: the row under the pointer stays put, the current section follows the scroll, and the open list sits on the menus' surface.",
    gridSize: 'medium',
  },
  {
    slug: 'table-row-actions-menu',
    name: 'TableRowActionsMenu',
    description:
      'The "..." button a table row opens for its own actions, built on Dropdown and MenuItem.',
    gridSize: 'small',
  },
  {
    slug: 'tabs',
    name: 'Tabs',
    description: 'Tab navigation with smooth pill animations.',
    gridSize: 'small',
  },
  {
    slug: 'textarea',
    name: 'Textarea',
    description: "A multi-line text field with the Input's hairline that grows with its content.",
    gridSize: 'small',
  },
  {
    slug: 'thinking-indicator',
    name: 'ThinkingIndicator',
    description: 'Animated status indicator with morphing SVG and cycling text.',
    gridSize: 'small',
  },
  {
    slug: 'thinking-steps',
    name: 'ThinkingSteps',
    description: 'Chain-of-thought display with sequential animation and collapsible steps.',
    gridSize: 'large',
  },
  {
    slug: 'tooltip',
    name: 'Tooltip',
    description: 'Floating tooltip with spring-based animations and configurable placement.',
    gridSize: 'small',
  },
  {
    slug: 'toolbar',
    name: 'Toolbar',
    description:
      'A row of controls with one tab stop: arrow keys between items, one gliding fill, tooltips on one side, and single or multiple toggle groups.',
    gridSize: 'small',
  },
];

/** Pages live at their URL but listed nowhere yet, so a link can go to a
 *  few people before the launch: not in the sidebar, ⌘K, the Showcase,
 *  /demo, prev/next, the changelog marks, the sitemap, llms.txt or the
 *  README, and noindex. Delete a slug here to launch it. */
export const UNLISTED_SLUGS: ReadonlySet<string> = new Set<string>([]);

/**
 * Public API is a family of parts you nest. The parent holds the state and
 * each part reads it (`<Select><SelectTrigger/><SelectContent/></Select>`).
 * A single element stays in the Components group. `data-table` is unlisted
 * and lands here when it launches.
 */
export const COMPOUND_SLUGS: ReadonlySet<string> = new Set([
  'accordion',
  'avatar',
  'banner',
  'breadcrumb',
  'card',
  'chart',
  'checkbox-group',
  'color-picker',
  'combobox',
  'command-menu',
  'context-menu',
  'data-table',
  'dialog',
  'dropdown',
  'field',
  'form-fields',
  'form-shell',
  'input-group',
  'radio-group',
  'select',
  'sidebar',
  'spotlight-tour',
  'table',
  'table-row-actions-menu',
  'tabs',
  'thinking-steps',
  'tooltip',
]);

const listedEntries: ComponentEntry[] = componentEntries.filter((c) => !UNLISTED_SLUGS.has(c.slug));

/** The sidebar's Compounds group, alphabetical. */
export const compoundList: ComponentEntry[] = listedEntries.filter((c) =>
  COMPOUND_SLUGS.has(c.slug),
);

/** The sidebar's Components group: one element each, alphabetical. */
export const componentNavList: ComponentEntry[] = listedEntries.filter(
  (c) => !COMPOUND_SLUGS.has(c.slug),
);

/** Every listed component page, both groups. Showcase, compare, search
 *  indexes and the README link check read this. */
export const componentList: ComponentEntry[] = listedEntries;

/** The skill page. It sits with the systems in navigation but stays out of
 *  `systemList`: it is not a registry item, and `systemList` feeds the
 *  README's install table and the install prompts. */
export const skillEntry: SystemEntry = {
  slug: 'skill',
  name: 'Skill',
  gridSize: 'medium',
  description:
    'Gives your coding agent the components and the craft behind them, then puts both to work on your project.',
};

/** The sidebar's System group, in its order: the listed systems plus the
 *  skill page, alphabetical like the rest of the list. An unlisted system
 *  stays in `systemList`, which its own page and install prompt read. */
export const systemNavList: SystemEntry[] = [...systemList, skillEntry]
  .filter((s) => !UNLISTED_SLUGS.has(s.slug))
  .sort((a, b) => a.name.localeCompare(b.name));

/** System pages announced in the sidebar before they exist: a disabled row
 *  marked Soon, in alphabetical place, and nowhere else (no URL, ⌘K,
 *  prev/next or count). Move an entry to `systemList` when its page ships. */
export const systemSoonList: Pick<SystemEntry, 'slug' | 'name'>[] = [];

/**
 * A page fills the screen. It installs as one registry item and has its own
 * doc page. A control you drop into a screen stays in Components or
 * Compounds. A composition that is not itself the screen stays a block.
 */
export const pageList: ComponentEntry[] = (
  [
    {
      slug: 'sidebar-app',
      name: 'App Shell',
      description:
        'A complete app shell: workspace header, search field, collapsible sections with badges, user footer, and an inset topbar.',
      gridSize: 'large',
    },
    {
      slug: 'login',
      name: 'Login',
      description:
        'A sign-in screen: email, password, remember me, and a link to create an account.',
      gridSize: 'large',
    },
    {
      slug: 'register',
      name: 'Register',
      description: 'An account screen: name, email, password, and a link back to sign in.',
      gridSize: 'large',
    },
  ] satisfies ComponentEntry[]
).sort((a, b) => a.name.localeCompare(b.name));

export { blockList };

/** Combined prev/next navigation order for doc pages.
 *  Used by DocPage's arrow nav. Keep in sync with the sidebar order in
 *  `app/components/sidebar.tsx` (Introduction → Changelog → systemNavList →
 *  componentNavList → compoundList → pageList → blockList). */
export const docOrder: Array<{ slug: string; name: string }> = [
  ...systemNavList.map((s) => ({ slug: s.slug, name: s.name })),
  ...componentNavList.map((c) => ({ slug: c.slug, name: c.name })),
  ...compoundList.map((c) => ({ slug: c.slug, name: c.name })),
  ...pageList.map((p) => ({ slug: p.slug, name: p.name })),
  ...blockList.map((b) => ({ slug: b.slug, name: b.name })),
];
