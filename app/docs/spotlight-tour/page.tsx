'use client';

import { useRef, useState } from 'react';
import { SpotlightTarget, SpotlightTour } from '#registry/default/spotlight-tour';
import { Button } from '#components/ui/button';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { apiReference } from '#lib/docs/api/spotlight-tour';

const basicCode = `import { SpotlightTour, SpotlightTarget } from "./components";
import { useState } from "react";

const [open, setOpen] = useState(false);

<SpotlightTarget id="inbox">
  <button>Inbox</button>
</SpotlightTarget>
<SpotlightTarget id="compose">
  <button>Compose</button>
</SpotlightTarget>

<SpotlightTour
  open={open}
  onOpenChange={setOpen}
  steps={[
    { id: "inbox", target: "inbox", title: "Your inbox", description: "Everything lands here first." },
    { id: "compose", target: "compose", title: "Compose", description: "Start a new message.", side: "bottom" },
  ]}
/>`;

const providerCode = `import { SpotlightTourProvider, useSpotlightTour, SpotlightTarget } from "./components";

function Onboarding() {
  const tour = useSpotlightTour();
  return (
    <button onClick={() => tour.start([
      { id: "inbox", target: "inbox", title: "Your inbox" },
    ])}>
      Show me around
    </button>
  );
}

<SpotlightTourProvider>
  <SpotlightTarget id="inbox"><button>Inbox</button></SpotlightTarget>
  <Onboarding />
</SpotlightTourProvider>`;

function BasicDemo() {
  const [open, setOpen] = useState(false);
  const inboxRef = useRef<HTMLButtonElement>(null);
  const composeRef = useRef<HTMLButtonElement>(null);

  return (
    <div className="flex w-full max-w-sm flex-col gap-3">
      <div className="flex gap-2">
        <SpotlightTarget id="spotlight-demo-inbox">
          <Button ref={inboxRef} variant="secondary">
            Inbox
          </Button>
        </SpotlightTarget>
        <SpotlightTarget id="spotlight-demo-compose">
          <Button ref={composeRef} variant="secondary">
            Compose
          </Button>
        </SpotlightTarget>
      </div>
      <Button onClick={() => setOpen(true)}>Start tour</Button>
      <SpotlightTour
        open={open}
        onOpenChange={setOpen}
        steps={[
          {
            id: 'inbox',
            target: 'spotlight-demo-inbox',
            title: 'Your inbox',
            description: 'Everything lands here first.',
          },
          {
            id: 'compose',
            target: 'spotlight-demo-compose',
            title: 'Compose',
            description: 'Start a new message from here.',
            side: 'bottom',
          },
        ]}
      />
    </div>
  );
}

export default function SpotlightTourDoc() {
  return (
    <DocPage
      title="SpotlightTour"
      slug="spotlight-tour"
      description="A step-by-step tour that cuts a scrim hole around one live element at a time and anchors a card next to it."
    >
      <DocSection title="Usage">
        <p className="text-site-body text-muted-foreground">
          Mark each target with <code>SpotlightTarget</code> (it sets{' '}
          <code>data-spotlight</code> on its child), then list the steps in order. The hole
          tracks its target through resize and scroll; the card picks whichever side overflows the
          viewport least, unless <code>side</code> pins one.
        </p>
        <ComponentPreview code={basicCode}>
          <BasicDemo />
        </ComponentPreview>
      </DocSection>

      <DocSection title="Running it from anywhere">
        <p className="text-site-body text-muted-foreground">
          <code>SpotlightTourProvider</code> keeps one tour&apos;s state so nothing above it has to
          hold <code>open</code> or <code>steps</code>. Call{' '}
          <code>useSpotlightTour().start(steps)</code> from any button, menu item, or effect under
          it, anywhere in the tree.
        </p>
        <pre className="overflow-x-auto rounded-lg border border-border bg-muted/40 p-4 text-site-caption">
          <code>{providerCode}</code>
        </pre>
      </DocSection>

      <DocSection title="Keyboard">
        <p className="text-site-body text-muted-foreground">
          Escape skips the tour, → moves to the next step (or finishes on the last one), and ←
          goes back when a back button is showing. Focus moves to the card&apos;s Next/Done button
          on every step, so Enter repeats without re-tabbing.
        </p>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable groups={apiReference} />
      </DocSection>
    </DocPage>
  );
}
