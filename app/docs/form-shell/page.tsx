'use client';

import { FormShell, FormSection, FormShellSkeleton } from '#registry/blocks/form-shell';
import { Field, FieldLabel } from '#registry/default/field';
import { Input } from '#registry/default/input';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { apiReference } from '#lib/docs/api/form-shell';

const basicCode = `import { FormShell, FormSection } from "@/components/form-shell";
import { Field, FieldLabel } from "@/components/ui/field";
import { Input } from "@/components/ui/input";

<FormShell>
  <FormSection title="Profile">
    <Field>
      <FieldLabel htmlFor="name">Name</FieldLabel>
      <Input id="name" />
    </Field>
  </FormSection>
</FormShell>`;

const skeletonCode = `import { FormShellSkeleton } from "@/components/form-shell";

<FormShellSkeleton rows={4} />`;

export default function FormShellDoc() {
  return (
    <DocPage
      title="Form shell"
      slug="form-shell"
      description="The card a long form sits in, with FormSection grouping it by an accent rule instead of a full-width divider."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <FormShell containerClassName="max-w-md">
            <FormSection title="Profile">
              <Field>
                <FieldLabel htmlFor="form-shell-name">Name</FieldLabel>
                <Input id="form-shell-name" placeholder="Jane Doe" />
              </Field>
            </FormSection>
          </FormShell>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Loading">
        <p className="text-site-body text-muted-foreground">
          Same border, padding and radius as FormShell, so the card doesn&rsquo;t change size once
          the real fields mount.
        </p>
        <ComponentPreview code={skeletonCode}>
          <FormShellSkeleton rows={4} />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={apiReference[0].props} />
        <PropsTable props={apiReference[1].props} />
      </DocSection>
    </DocPage>
  );
}
