import {
  blockList,
  componentNavList,
  compoundList,
  pageList,
  systemNavList,
  type ComponentEntry,
} from './components';

export interface Section {
  slug: string;
  /** The sidebar's group label, and the title of the section's Showcase. */
  name: string;
  description: string;
  entries: ComponentEntry[];
}

/** The site's groups of doc pages, in sidebar order. The sidebar, the mobile
 *  menu, ⌘K, the sitemap and /showcase/<slug> all read this list. */
export const SECTIONS: Section[] = [
  {
    slug: 'system',
    name: 'System',
    description: 'The rules every component shares: hover, motion, size, surface and type.',
    entries: systemNavList,
  },
  {
    slug: 'components',
    name: 'Components',
    description: 'One element each, ready to drop into a screen.',
    entries: componentNavList,
  },
  {
    slug: 'compounds',
    name: 'Compounds',
    description: 'Families of parts you nest. The parent holds the state.',
    entries: compoundList,
  },
  {
    slug: 'pages',
    name: 'Pages',
    description: 'Whole screens that install as one item.',
    entries: pageList,
  },
  {
    slug: 'blocks',
    name: 'Blocks',
    description: 'Compositions of the components, for a region of a screen.',
    entries: blockList,
  },
];

export const sectionHref = (slug: string) => `/showcase/${slug}`;

/** The Showcase's views, in order: the home selection, then each section. The
 *  links under the title, the previous and next buttons and the arrow keys
 *  all follow it. */
export const SHOWCASE_VIEWS: { href: string; name: string }[] = [
  { href: '/', name: 'Showcase' },
  ...SECTIONS.map(({ slug, name }) => ({ href: sectionHref(slug), name })),
];
