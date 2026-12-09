import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const tableRowActionsMenuProps: PropDef[] = [
  {
    name: 'items',
    type: 'TableRowActionItem[]',
    description:
      'A flat, data-driven list. Each item: id, label, icon?, onSelect, disabled?, destructive?, hidden?, separatorBefore?. hidden items are filtered out before indices are assigned, so they never leave a gap in the fluid hover order.',
  },
  {
    name: 'children',
    type: 'ReactNode',
    description:
      'TableRowMenuItem elements, for a row that needs a submenu or an item the data shape above can\'t express. Takes over from items when given.',
  },
  { name: 'label', type: 'string', default: '"Actions"', description: "The trigger button's aria-label." },
  { name: 'disabled', type: 'boolean', default: 'false', description: 'Disables the trigger.' },
  {
    name: 'loading',
    type: 'boolean',
    default: 'false',
    description: 'Disables the trigger and swaps the icon for a spinner.',
  },
];

export const tableRowMenuItemProps: PropDef[] = [
  {
    name: '...props',
    type: 'MenuItem props, minus index',
    description:
      'icon, label, onSelect, disabled, destructive and the rest of MenuItem. The index is assigned automatically from render order.',
  },
];

export const apiReference: ApiTable[] = [
  { title: 'TableRowActionsMenu', props: tableRowActionsMenuProps },
  { title: 'TableRowMenuItem', props: tableRowMenuItemProps },
];
