'use client';

import { useState } from 'react';
import { LogOut } from 'lucide-react';
import { ConfirmDialog } from '#registry/default/confirm-dialog';
import { Button } from '#components/ui/button';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { apiReference } from '#lib/docs/api/confirm-dialog';

const basicCode = `import { ConfirmDialog } from "./components";
import { useState } from "react";

const [open, setOpen] = useState(false);

<ConfirmDialog
  open={open}
  onOpenChange={setOpen}
  title="Delete this project?"
  description="This can't be undone. The project and its files are gone for good."
  onConfirm={() => {
    deleteProject();
    setOpen(false);
  }}
/>`;

const iconCode = `import { ConfirmDialog } from "./components";
import { LogOut } from "lucide-react";

<ConfirmDialog
  open={open}
  onOpenChange={setOpen}
  title="Sign out of every device?"
  description="Every session, including this one, ends immediately."
  icon={LogOut}
  confirmLabel="Sign out"
  onConfirm={signOutEverywhere}
/>`;

function BasicDemo() {
  const [open, setOpen] = useState(false);
  const [deleted, setDeleted] = useState(false);
  return (
    <div className="flex flex-col items-start gap-2">
      <Button
        variant="destructive"
        onClick={() => {
          setDeleted(false);
          setOpen(true);
        }}
      >
        Delete project
      </Button>
      <p className="h-5 text-site-caption text-muted-foreground" aria-live="polite">
        {deleted ? 'Project deleted' : ' '}
      </p>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete this project?"
        description="This can't be undone. The project and its files are gone for good."
        onConfirm={() => {
          setDeleted(true);
          setOpen(false);
        }}
      />
    </div>
  );
}

function IconDemo() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-start gap-2">
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Sign out everywhere
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Sign out of every device?"
        description="Every session, including this one, ends immediately."
        icon={LogOut}
        confirmLabel="Sign out"
        onConfirm={() => setOpen(false)}
      />
    </div>
  );
}

export default function ConfirmDialogDoc() {
  return (
    <DocPage
      title="ConfirmDialog"
      slug="confirm-dialog"
      description="The shape every destructive confirmation needs: an icon in a tinted circle, a title and description, Cancel and a destructive action."
    >
      <DocSection title="Usage">
        <p className="text-site-body text-muted-foreground">
          A Dialog preset for one question: are you sure. The icon sits in a circle tinted with
          the destructive color (Trash2 by default), the title and description follow it, and the
          footer is always Cancel then the destructive action, right-aligned.
        </p>
        <ComponentPreview code={basicCode}>
          <BasicDemo />
        </ComponentPreview>
      </DocSection>

      <DocSection title="A different icon and action">
        <p className="text-site-body text-muted-foreground">
          Not every confirmation deletes something. Swap the icon and the confirm label for
          whatever the action actually does; the destructive button color stays, since the action
          still can&apos;t be undone from inside the dialog.
        </p>
        <ComponentPreview code={iconCode}>
          <IconDemo />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable groups={apiReference} />
      </DocSection>
    </DocPage>
  );
}
