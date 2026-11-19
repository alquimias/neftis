'use client';

import { DigitPopIn } from '#registry/default/digit-pop-in';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { digitPopInProps } from '#lib/docs/api/digit-pop-in';

const basicCode = `import { DigitPopIn } from "./components";

<DigitPopIn text="1,284.50" />`;

export default function DigitPopInDoc() {
  return (
    <DocPage
      title="DigitPopIn"
      slug="digit-pop-in"
      description="Pops a numeric string in character by character on mount, staggered left to right."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <span className="text-site-title tabular-nums">
            <DigitPopIn text="1,284.50" />
          </span>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={digitPopInProps} />
      </DocSection>
    </DocPage>
  );
}
