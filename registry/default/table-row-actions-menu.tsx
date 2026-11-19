'use client';

import { createContext, useContext, type ComponentProps, type ReactNode } from 'react';
import { EllipsisVertical, Loader2 } from 'lucide-react';
import { Button } from '#components/ui/button';
import {
  DropdownContent,
  DropdownMenu,
  DropdownSeparator,
  DropdownTrigger,
} from '#components/ui/dropdown';
import { MenuItem } from '#components/ui/menu-item';
import type { IconComponent } from '#lib/icon-context';

// ---------------------------------------------------------------------------
// TableRowActionsMenu is the "..." button a table row opens for its own
// actions. Give it `items` for the common case (a flat list, built-in
// separators); drop in children (TableRowMenuItem) when a row needs a
// submenu or a one-off item the data-driven shape can't express. Either way
// the indices MenuItem's fluid hover needs are assigned here, in order, so
// callers never juggle them by hand.
// ---------------------------------------------------------------------------

export interface TableRowActionItem {
  id: string;
  label: string;
  icon?: IconComponent;
  onSelect: () => void;
  disabled?: boolean;
  destructive?: boolean;
  /** Filtered out before indices are assigned, so a hidden item never
   *  leaves a gap in the fluid hover order. */
  hidden?: boolean;
  separatorBefore?: boolean;
}

export interface TableRowActionsMenuProps {
  label?: string;
  disabled?: boolean;
  loading?: boolean;
  children?: ReactNode;
  items?: TableRowActionItem[];
}

const MenuIndexContext = createContext<(() => number) | null>(null);

type TableRowMenuItemProps = Omit<ComponentProps<typeof MenuItem>, 'index'>;

/** A MenuItem inside TableRowActionsMenu's children, with its index assigned
 *  automatically in render order. Only valid inside TableRowActionsMenu. */
export function TableRowMenuItem(props: TableRowMenuItemProps) {
  const nextIndex = useContext(MenuIndexContext);
  if (!nextIndex) {
    throw new Error('TableRowMenuItem must be used within TableRowActionsMenu');
  }
  return <MenuItem index={nextIndex()} {...props} />;
}

export function TableRowActionsMenu({
  label = 'Actions',
  disabled = false,
  loading = false,
  children,
  items,
}: TableRowActionsMenuProps) {
  const visibleItems = items?.filter((item) => !item.hidden) ?? [];

  let itemIndex = 0;
  const nextIndex = () => itemIndex++;

  const content = children ? (
    <MenuIndexContext.Provider value={nextIndex}>{children}</MenuIndexContext.Provider>
  ) : (
    visibleItems.flatMap((item) => {
      const parts: ReactNode[] = [];
      if (item.separatorBefore) {
        parts.push(<DropdownSeparator key={`sep-${item.id}`} />);
      }
      parts.push(
        <MenuItem
          key={item.id}
          index={nextIndex()}
          label={item.label}
          icon={item.icon}
          onSelect={item.onSelect}
          disabled={item.disabled}
          destructive={item.destructive}
        />,
      );
      return parts;
    })
  );

  // Nothing to open: no point rendering a trigger for an empty menu.
  if (!children && visibleItems.length === 0) return null;

  return (
    <div className="flex justify-center">
      <DropdownMenu>
        <DropdownTrigger
          render={
            <Button
              type="button"
              variant="ghost"
              size="icon"
              aria-label={label}
              disabled={disabled || loading}
            >
              {loading ? (
                <Loader2 className="size-4 animate-spin" aria-hidden="true" />
              ) : (
                <EllipsisVertical className="size-4" aria-hidden="true" />
              )}
            </Button>
          }
        />
        <DropdownContent align="end" sideOffset={4} className="min-w-[160px]">
          {content}
        </DropdownContent>
      </DropdownMenu>
    </div>
  );
}
