import type { ComponentEntry } from './components';

/** Registry blocks with a doc page at /docs/<slug>, served by app/docs/[block].
 *
 *  A block that is only a part of another piece stays out: it says nothing on
 *  its own, and the piece that holds it already shows it. It still installs
 *  by name. Out for that reason: the 4 sidebar parts (App Shell and Sidebar
 *  show them), changelog-timeline (Login), queued-stack (InputMessage) and
 *  marketing-theme-toggle (Marketing topbar). */
export const blockList: ComponentEntry[] = [
  {
    slug: 'app-status-bar',
    name: 'App status bar',
    description:
      'The strip at the foot of an app shell: workspace, route, user, environment, health and version.',
    gridSize: 'medium',
  },
  {
    slug: 'brand-intro',
    name: 'Brand intro',
    description:
      'A mark, eyebrow, display title and description for the quiet panel of an auth screen.',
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
    gridSize: 'medium',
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
    gridSize: 'large',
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
    gridSize: 'large',
  },
  {
    slug: 'marketing-card',
    name: 'Marketing card',
    description: 'Capability and anchor cards for a landing page, with their grid.',
    gridSize: 'medium',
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
    gridSize: 'medium',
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
    gridSize: 'medium',
  },
  {
    slug: 'marketing-frame',
    name: 'Marketing frame',
    description: 'A ruled landing layout with a section index that follows the reader.',
    gridSize: 'large',
  },
  {
    slug: 'marketing-hero',
    name: 'Marketing hero',
    description: 'The top of a landing page: eyebrow, headline, lead and actions.',
    gridSize: 'large',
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
    gridSize: 'medium',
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
    slug: 'marketing-topbar',
    name: 'Marketing topbar',
    description: 'The sticky bar at the top of a landing page.',
    gridSize: 'medium',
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
    gridSize: 'large',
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
    slug: 'timeline',
    name: 'Timeline',
    description: 'A vertical record of dated entries.',
  },
];
