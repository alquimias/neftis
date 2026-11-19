'use client';

import { ReelCounter } from '#registry/default/reel-counter';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { reelCounterProps } from '#lib/docs/api/reel-counter';

const basicCode = `import { ReelCounter } from "./components";

<ReelCounter text="1,284" />`;

export default function ReelCounterDoc() {
  return (
    <DocPage
      title="ReelCounter"
      slug="reel-counter"
      description="Slot-machine digit reveal: each numeral column spins through 0-9 before landing on the real value."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <span className="text-site-title tabular-nums">
            <ReelCounter text="1,284" />
          </span>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={reelCounterProps} />
      </DocSection>
    </DocPage>
  );
}
