'use client';

import { CreateButton } from '#registry/default/create-button';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { createButtonProps } from '#lib/docs/api/create-button';

const basicCode = `import { CreateButton } from "./components";

<CreateButton onClick={() => {}}>New project</CreateButton>`;

const linkCode = `import { CreateButton } from "./components";

<CreateButton href="/projects/new">New project</CreateButton>`;

export default function CreateButtonDoc() {
  return (
    <DocPage
      title="CreateButton"
      slug="create-button"
      description="Button pinned to the shape every &quot;new X&quot; entry point shares: primary, a leading plus."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <CreateButton onClick={() => {}}>New project</CreateButton>
        </ComponentPreview>
      </DocSection>

      <DocSection title="As a link">
        <ComponentPreview code={linkCode}>
          <CreateButton href="#">New project</CreateButton>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={createButtonProps} />
      </DocSection>
    </DocPage>
  );
}
