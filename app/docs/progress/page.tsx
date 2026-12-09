'use client';

import { useEffect, useState } from 'react';
import { Progress } from '#registry/radix/progress';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { progressProps } from '#lib/docs/api/progress';

const basicCode = `import { Progress } from "./components";

<Progress value={42} label="Upload progress" />`;

const burstCode = `import { Progress } from "./components";
import { useEffect, useState } from "react";

const [value, setValue] = useState(0);

useEffect(() => {
  const id = setInterval(() => {
    setValue((prev) => (prev >= 100 ? 0 : prev + Math.round(Math.random() * 20)));
  }, 900);
  return () => clearInterval(id);
}, []);

<Progress value={value} label="Upload progress" />`;

const indeterminateCode = `<Progress value={null} label="Loading" />`;

const sizeCode = `<Progress value={65} size="compact" label="Compact track" />`;

export default function ProgressDoc() {
  const [value, setValue] = useState(42);

  useEffect(() => {
    const id = setInterval(() => {
      setValue((prev) => (prev >= 100 ? 0 : prev + Math.round(Math.random() * 20)));
    }, 900);
    return () => clearInterval(id);
  }, []);

  return (
    <DocPage
      title="Progress"
      slug="progress"
      description="Filled track that springs to a new value, with an indeterminate sweep."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <div className="w-full max-w-sm">
            <Progress value={42} label="Upload progress" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Bursty updates">
        <ComponentPreview code={burstCode}>
          <div className="w-full max-w-sm">
            <Progress value={value} label="Upload progress" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Indeterminate">
        <ComponentPreview code={indeterminateCode}>
          <div className="w-full max-w-sm">
            <Progress value={null} label="Loading" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="Compact size">
        <ComponentPreview code={sizeCode}>
          <div className="w-full max-w-sm">
            <Progress value={65} size="compact" label="Compact track" />
          </div>
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={progressProps} />
      </DocSection>
    </DocPage>
  );
}
