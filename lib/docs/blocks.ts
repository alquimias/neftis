import type { ComponentEntry } from './components';

/** Registry blocks with a doc page at /docs/<slug>, served by app/docs/[block]. */
export const blockList: ComponentEntry[] = [
  {
    slug: 'app-status-bar',
    name: 'App status bar',
    description: 'The strip at the foot of an app shell: workspace, route, user, environment, health and version.',
  },
  {
    slug: 'brand-intro',
    name: 'Brand intro',
    description: 'A mark, eyebrow, display title and description for the quiet panel of an auth screen.',
  },
  {
    slug: 'changelog-timeline',
    name: 'Changelog timeline',
    description: 'A dated release feed for the quiet panel of an auth screen.',
  },
  {
    slug: 'dashboard-panel',
    name: 'Dashboard panel',
    description: 'An outlined card for a dashboard, and a ranked list of parts of a whole.',
  },
  {
    slug: 'data-table-toolbar',
    name: 'Data table toolbar',
    description: 'Saved views, filters, columns and search over a DataTable.',
  },
  {
    slug: 'detail-rows',
    name: 'Detail rows',
    description: 'Label and value rows, and label and control rows, for panels that report.',
  },
  {
    slug: 'dialog-sidebar',
    name: 'Settings dialog',
    description: 'A settings dialog with a sidebar of sections and a scrolling panel of controls.',
  },
  {
    slug: 'event-calendar',
    name: 'Event calendar',
    description: 'Events by month, week, day or as an agenda.',
  },
  {
    slug: 'list-detail',
    name: 'List detail',
    description: 'A searchable list beside the detail of the chosen item.',
  },
  {
    slug: 'login-screen',
    name: 'Login screen',
    description: 'A full sign-in page with a brand side and a release timeline.',
  },
  {
    slug: 'marketing-card',
    name: 'Marketing card',
    description: 'Capability and anchor cards for a landing page, with their grid.',
  },
  {
    slug: 'marketing-chip',
    name: 'Marketing chip',
    description: 'Status chips, dots, squares, avatars and meters for product mockups.',
  },
  {
    slug: 'marketing-closing',
    name: 'Marketing closing',
    description: 'The closing ask of a landing page, on a brand band.',
  },
  {
    slug: 'marketing-cta',
    name: 'Marketing CTA',
    description: 'The 48px call to action of a landing page.',
  },
  {
    slug: 'marketing-definition-list',
    name: 'Marketing definition list',
    description: 'A short table of claims as a definition list.',
  },
  {
    slug: 'marketing-faq',
    name: 'Marketing FAQ',
    description: 'Questions and answers on native details and summary.',
  },
  {
    slug: 'marketing-footer',
    name: 'Marketing footer',
    description: 'The foot of a landing page: brand, columns and legal row.',
  },
  {
    slug: 'marketing-frame',
    name: 'Marketing frame',
    description: 'A ruled landing layout with a section index that follows the reader.',
  },
  {
    slug: 'marketing-hero',
    name: 'Marketing hero',
    description: 'The top of a landing page: eyebrow, headline, lead and actions.',
  },
  {
    slug: 'marketing-mock-frame',
    name: 'Marketing mock frame',
    description: 'The frame a landing page draws the product inside.',
  },
  {
    slug: 'marketing-numbered-list',
    name: 'Marketing numbered list',
    description: 'A numbered argument in monospaced figures.',
  },
  {
    slug: 'marketing-placeholder',
    name: 'Marketing placeholder',
    description: 'A hatched tile or tag for content that is not here yet.',
  },
  {
    slug: 'marketing-pricing-card',
    name: 'Marketing pricing card',
    description: 'One plan in a row of plans.',
  },
  {
    slug: 'marketing-quote',
    name: 'Marketing quote',
    description: 'A testimonial and its attribution.',
  },
  {
    slug: 'marketing-section',
    name: 'Marketing section',
    description: 'The band a landing section is built on, and the type that opens it.',
  },
  {
    slug: 'marketing-theme-toggle',
    name: 'Marketing theme toggle',
    description: 'A 2-state theme button for a landing page top bar.',
  },
  {
    slug: 'marketing-topbar',
    name: 'Marketing topbar',
    description: 'The sticky bar at the top of a landing page.',
  },
  {
    slug: 'notification-bell',
    name: 'Notification bell',
    description: 'A bell with an unread count and a menu of the latest notifications.',
  },
  {
    slug: 'org-chart',
    name: 'Org chart',
    description: 'An org chart on a pan-and-zoom canvas.',
  },
  {
    slug: 'org-tree',
    name: 'Org tree',
    description: 'An org chart as a nested, foldable list.',
  },
  {
    slug: 'page-breadcrumbs',
    name: 'Page breadcrumbs',
    description: 'A route trail where only the steps that changed animate in.',
  },
  {
    slug: 'population-pyramid',
    name: 'Population pyramid',
    description: 'Two groups compared by age band around a centre axis.',
  },
  {
    slug: 'profile-card',
    name: 'Profile card',
    description: 'The identity card of one person.',
  },
  {
    slug: 'queued-stack',
    name: 'Queued message stack',
    description: 'A stack of queued composer messages that fans out on hover.',
  },
  {
    slug: 'select-field',
    name: 'Select field',
    description: 'A labeled select as one form row.',
  },
  {
    slug: 'settings-layout',
    name: 'Settings layout',
    description: 'The layout of an account or profile screen.',
  },
  {
    slug: 'setup-checklist',
    name: 'Setup checklist',
    description: 'The first things to set up in a new account.',
  },
  {
    slug: 'sidebar-inset-topbar',
    name: 'Sidebar inset topbar',
    description: 'The topbar of the main region beside a sidebar.',
  },
  {
    slug: 'sidebar-search-field',
    name: 'Sidebar search field',
    description: 'The search field of a sidebar header.',
  },
  {
    slug: 'sidebar-user-footer',
    name: 'Sidebar user footer',
    description: 'The identity row and user menu of a sidebar footer.',
  },
  {
    slug: 'sidebar-workspace-header',
    name: 'Sidebar workspace header',
    description: 'The workspace brand row and switcher of a sidebar header.',
  },
  {
    slug: 'timeline',
    name: 'Timeline',
    description: 'A vertical record of dated entries.',
  },
];
