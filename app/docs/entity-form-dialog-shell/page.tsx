'use client';

import { useState } from 'react';
import { EntityFormDialogShell } from '#registry/blocks/entity-form-dialog-shell';
import { Field, FieldLabel } from '#registry/default/field';
import { Input } from '#registry/default/input';
import { Button } from '#components/ui/button';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { apiReference } from '#lib/docs/api/entity-form-dialog-shell';

const basicCode = `import { useState } from "react";
import { EntityFormDialogShell } from "@/components/entity-form-dialog-shell";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

function Example() {
  const [open, setOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  return (
    <EntityFormDialogShell
      open={open}
      onOpenChange={setOpen}
      title="New team"
      submitLabel="Create"
      isSaving={isSaving}
      onSubmit={(e) => { e.preventDefault(); setIsSaving(true); }}
    >
      <Field>
        <FieldLabel htmlFor="team-name">Name</FieldLabel>
        <Input id="team-name" />
      </Field>
    </EntityFormDialogShell>
  );
}`;

function Example() {
  const [open, setOpen] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  return (
    <>
      <Button onClick={() => setOpen(true)}>New team</Button>
      <EntityFormDialogShell
        open={open}
        onOpenChange={setOpen}
        title="New team"
        submitLabel="Create"
        isSaving={isSaving}
        onSubmit={(e) => {
          e.preventDefault();
          setIsSaving(true);
          setTimeout(() => {
            setIsSaving(false);
            setOpen(false);
          }, 900);
        }}
      >
        <Field>
          <FieldLabel htmlFor="entity-dialog-name">Name</FieldLabel>
          <Input id="entity-dialog-name" placeholder="Team name" />
        </Field>
      </EntityFormDialogShell>
    </>
  );
}

export default function EntityFormDialogShellDoc() {
  return (
    <DocPage
      title="Entity form dialog shell"
      slug="entity-form-dialog-shell"
      description="The Dialog shell for a small create/edit form: an icon badge next to the title, your fields as children, and one submit button in the footer that swaps its label while saving."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <Example />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={apiReference[0].props} />
      </DocSection>
    </DocPage>
  );
}
