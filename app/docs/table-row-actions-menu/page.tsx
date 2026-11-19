'use client';

import { useState } from 'react';
import { Pencil, Copy, Trash2, Archive } from 'lucide-react';
import {
  TableRowActionsMenu,
  TableRowMenuItem,
} from '#registry/default/table-row-actions-menu';
import { DropdownSeparator } from '#components/ui/dropdown';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { apiReference } from '#lib/docs/api/table-row-actions-menu';

const basicCode = `import { TableRowActionsMenu } from "./components";
import { Pencil, Copy, Trash2 } from "lucide-react";

<TableRowActionsMenu
  items={[
    { id: "rename", label: "Rename", icon: Pencil, onSelect: rename },
    { id: "duplicate", label: "Duplicate", icon: Copy, onSelect: duplicate },
    { id: "delete", label: "Delete", icon: Trash2, onSelect: remove, destructive: true, separatorBefore: true },
  ]}
/>`;

const childrenCode = `import { TableRowActionsMenu, TableRowMenuItem } from "./components";
import { DropdownSeparator } from "./components";
import { Pencil, Archive, Trash2 } from "lucide-react";

<TableRowActionsMenu>
  <TableRowMenuItem icon={Pencil} label="Rename" onSelect={rename} />
  <TableRowMenuItem icon={Archive} label="Archive" onSelect={archive} />
  <DropdownSeparator />
  <TableRowMenuItem icon={Trash2} label="Delete" onSelect={remove} destructive />
</TableRowActionsMenu>`;

function BasicDemo() {
  const [last, setLast] = useState<string | null>(null);
  return (
    <div className="flex w-full max-w-xs items-center justify-between rounded-lg border border-border px-3 py-2">
      <span className="text-site-body text-foreground">Q3 report.pdf</span>
      <TableRowActionsMenu
        items={[
          { id: 'rename', label: 'Rename', icon: Pencil, onSelect: () => setLast('Rename') },
          { id: 'duplicate', label: 'Duplicate', icon: Copy, onSelect: () => setLast('Duplicate') },
          {
            id: 'delete',
            label: 'Delete',
            icon: Trash2,
            onSelect: () => setLast('Delete'),
            destructive: true,
            separatorBefore: true,
          },
        ]}
      />
      <p className="sr-only" aria-live="polite">
        {last ? `Chose ${last}` : ''}
      </p>
    </div>
  );
}

function ChildrenDemo() {
  return (
    <div className="flex w-full max-w-xs items-center justify-between rounded-lg border border-border px-3 py-2">
      <span className="text-site-body text-foreground">Roadmap.fig</span>
      <TableRowActionsMenu>
        <TableRowMenuItem icon={Pencil} label="Rename" onSelect={() => {}} />
        <TableRowMenuItem icon={Archive} label="Archive" onSelect={() => {}} />
        <DropdownSeparator />
        <TableRowMenuItem icon={Trash2} label="Delete" onSelect={() => {}} destructive />
      </TableRowActionsMenu>
    </div>
  );
}

export default function TableRowActionsMenuDoc() {
  return (
    <DocPage
      title="TableRowActionsMenu"
      slug="table-row-actions-menu"
      description="The ellipsis button a table row opens for its own actions, built on Dropdown and MenuItem."
    >
      <DocSection title="Usage">
        <p className="text-site-body text-muted-foreground">
          <code>items</code> covers the common case: a flat list, built-in separators
          (<code>separatorBefore</code>), and destructive styling for the row that matters most.
          Hidden items are filtered out before indices are assigned, so a conditionally hidden
          action never leaves a gap in the fluid hover order.
        </p>
        <ComponentPreview code={basicCode}>
          <BasicDemo />
        </ComponentPreview>
      </DocSection>

      <DocSection title="A submenu or a one-off item">
        <p className="text-site-body text-muted-foreground">
          Pass children instead of items when a row needs something the data shape can&apos;t
          express, such as a submenu. <code>TableRowMenuItem</code> picks up its index from
          render order, same as a plain MenuItem would inside any Dropdown.
        </p>
        <ComponentPreview code={childrenCode}>
          <ChildrenDemo />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable groups={apiReference} />
      </DocSection>
    </DocPage>
  );
}
