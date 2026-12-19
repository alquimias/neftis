'use client';

import { motion } from 'motion/react';
import { useState, type ReactNode } from 'react';
import { useIcons } from '#lib/icon-context';
import { useSize } from '#lib/size-context';
import { spring } from '#lib/springs';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// An org chart as a nested list: each node shows a name and a line of detail,
// and a node with reports folds and unfolds them. It is a tree in the ARIA
// sense (`role="tree"`, `aria-expanded` on the nodes that fold), so a screen
// reader announces depth and state.
//
// Folding is the only thing that moves: the chevron turns on `spring.fast`.
// The reports appear and disappear without animation, because the page holds
// the data and a long tree should not replay a transition per level. A hairline
// runs down the left of each group of reports to show who reports to whom.
//
// Every value arrives as a prop or a child. The block never formats, sorts or
// fetches: the page hands over the tree already ordered.
// ---------------------------------------------------------------------------

export interface OrgTreeProps {
  children: ReactNode;
  className?: string;
  /** Names the tree for assistive tech, e.g. "Organigrama". */
  'aria-label'?: string;
}

export interface OrgTreeNodeProps {
  /** The person or unit, e.g. a worker's name. */
  title: string;
  /** A line under the title, e.g. the job title and area. */
  description?: string;
  /** Small text on the trailing edge, e.g. how many reports the node has. */
  note?: string;
  /** Starts unfolded. Only matters for a node that has reports. */
  defaultOpen?: boolean;
  /** The nodes that report to this one. Without them the node does not fold. */
  children?: ReactNode;
  className?: string;
}

/** The root list that holds the top-level nodes. */
function OrgTree({ children, className, 'aria-label': ariaLabel }: OrgTreeProps) {
  return (
    <ul
      role="tree"
      data-slot="org-tree"
      aria-label={ariaLabel}
      className={cn('flex w-full min-w-0 flex-col gap-1', className)}
    >
      {children}
    </ul>
  );
}

/** One node: a row with the name and detail, and its reports folded beneath. */
function OrgTreeNode({
  title,
  description,
  note,
  defaultOpen = true,
  children,
  className,
}: OrgTreeNodeProps) {
  const [open, setOpen] = useState(defaultOpen);
  const icons = useIcons();
  const sizeClasses = useSize();
  const ChevronRight = icons['chevron-right'];
  const folds = children !== undefined && children !== null && children !== false;

  const contenido = (
    <>
      <span aria-hidden className="flex size-5 shrink-0 items-center justify-center text-muted-foreground">
        {folds ? (
          <motion.span
            className="inline-flex"
            initial={false}
            animate={{ rotate: open ? 90 : 0 }}
            transition={spring.fast}
          >
            <ChevronRight size={sizeClasses.icon - 2} />
          </motion.span>
        ) : null}
      </span>
      <span className="flex min-w-0 flex-1 flex-col text-left">
        <span className={cn('truncate text-foreground', sizeClasses.type.body)}>{title}</span>
        {description ? (
          <span className={cn('truncate text-muted-foreground', sizeClasses.type.caption)}>
            {description}
          </span>
        ) : null}
      </span>
      {note ? (
        <span className={cn('shrink-0 text-muted-foreground', sizeClasses.type.caption)}>{note}</span>
      ) : null}
    </>
  );

  const fila = 'flex w-full min-w-0 items-center gap-2 rounded-md px-2 py-1.5';

  return (
    <li
      role="treeitem"
      aria-expanded={folds ? open : undefined}
      aria-selected={false}
      data-slot="org-tree-node"
      className={cn('min-w-0', className)}
    >
      {folds ? (
        <button
          type="button"
          onClick={() => setOpen((o) => !o)}
          className={cn(fila, 'cursor-pointer focus-visible:ring-1 focus-visible:outline-none')}
        >
          {contenido}
        </button>
      ) : (
        <div className={fila}>{contenido}</div>
      )}
      {folds && open ? (
        <ul role="group" className="ml-4 flex flex-col gap-1 border-l border-border pl-2">
          {children}
        </ul>
      ) : null}
    </li>
  );
}

export { OrgTree, OrgTreeNode };
