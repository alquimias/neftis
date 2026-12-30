'use client';

import { useEffect, useRef, useState } from 'react';
import { SuccessCheck } from '#registry/default/success-check';
import { Button } from '#registry/radix/button';
import { exitFallbackMs, spring } from '#lib/springs';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { successCheckProps } from '#lib/docs/api/success-check';

const replayCode = `import { useState } from "react";
import { SuccessCheck, Button } from "./components";
import { exitFallbackMs, spring } from "@/lib/springs";

const [show, setShow] = useState(true);

function replay() {
  setShow(false);
  // Bring it back once the exit has finished.
  setTimeout(() => setShow(true), exitFallbackMs(spring.slow));
}

<SuccessCheck show={show} />
<Button variant="secondary" onClick={replay}>Animate</Button>`;

function ReplayDemo() {
  const [show, setShow] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  const replay = () => {
    if (timer.current) clearTimeout(timer.current);
    setShow(false);
    timer.current = setTimeout(() => setShow(true), exitFallbackMs(spring.slow));
  };

  return (
    <div className="flex flex-col items-center gap-6">
      <SuccessCheck show={show} />
      <Button variant="secondary" onClick={replay}>
        Animate
      </Button>
    </div>
  );
}

export default function SuccessCheckDoc() {
  return (
    <DocPage
      title="SuccessCheck"
      slug="success-check"
      description="Confirmation mark for a finished action: a success disc rises in, then its check draws itself."
    >
      <DocSection title="Basic">
        <ComponentPreview code={replayCode}>
          <ReplayDemo />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={successCheckProps} />
      </DocSection>
    </DocPage>
  );
}
