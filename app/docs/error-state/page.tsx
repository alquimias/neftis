'use client';

import { ErrorState } from '#registry/default/error-state';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { errorStateProps } from '#lib/docs/api/error-state';

const basicCode = `import { ErrorState } from "./components";

<ErrorState message="Could not load projects. Try again." />`;

export default function ErrorStateDoc() {
  return (
    <DocPage
      title="ErrorState"
      slug="error-state"
      description="Banner preset for a failed load: inline, error status, the alert glyph."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <ErrorState message="Could not load projects. Try again." />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={errorStateProps} />
      </DocSection>
    </DocPage>
  );
}
