'use client';

import type { ReactNode } from 'react';
import { Badge } from '#components/ui/badge';
import {
  Card,
  CardDescription,
  CardFooter,
  CardGroup,
  CardHeader,
  CardMedia,
  CardTitle,
} from '#components/ui/card';
import { SectionHeader } from '#components/ui/section-header';
import { useIcons, type IconComponent } from '#lib/icon-context';

// ---------------------------------------------------------------------------
// The first things to set up in a new account, as a checklist on its home
// screen: each step is a row that opens where the step gets done, and says
// whether it is done, next, or still pending. The header counts how many are
// done, so the list reads as progress rather than as a to-do pile.
//
// The block never decides what counts as done. The page reads its own data and
// passes `done` per step, and stops rendering the block once every step is
// done: a finished checklist on the home screen is noise.
//
// Rows are inline Cards in one outlined CardGroup, the same row a dashboard's
// "what's next" queue uses, so the two sit together without a second visual
// language. Every row is clickable, done ones too: a done step is still the
// way back to that setting, and a row that hovers but does not click would
// promise something it cannot keep.
//
// Only the first pending step carries the accent badge. One "next" keeps the
// eye on a single action; marking every pending step would flatten the order
// the steps were written in.
// ---------------------------------------------------------------------------

export interface SetupChecklistStep {
  id: string;
  title: string;
  /** One line on what the step is for, or what is still missing. */
  description?: string;
  /** The step's own icon. A done step shows a check instead. */
  icon?: IconComponent;
  done: boolean;
  /** Where the step gets done. Pass `href` for a link, `onSelect` for a router push. */
  href?: string;
  onSelect?: () => void;
}

export interface SetupChecklistLabels {
  /** The header's description when none is passed: how many steps are done. */
  progress?: (done: number, total: number) => string;
  done?: string;
  next?: string;
  pending?: string;
}

const LABELS: Required<SetupChecklistLabels> = {
  progress: (done, total) => `${done} of ${total} done`,
  done: 'Done',
  next: 'Next',
  pending: 'Pending',
};

export interface SetupChecklistProps {
  title: string;
  /** Replaces the progress count under the title. */
  description?: string;
  steps: readonly SetupChecklistStep[];
  /** The header's trailing slot, e.g. a button that hides the checklist. */
  actions?: ReactNode;
  labels?: SetupChecklistLabels;
  className?: string;
}

function SetupChecklist({
  title,
  description,
  steps,
  actions,
  labels,
  className,
}: SetupChecklistProps) {
  const icons = useIcons();
  const copy = { ...LABELS, ...labels };
  const doneCount = steps.filter((step) => step.done).length;
  const nextId = steps.find((step) => !step.done)?.id;

  return (
    <section data-slot="setup-checklist" className={className}>
      <SectionHeader
        variant="accent"
        title={title}
        description={description ?? copy.progress(doneCount, steps.length)}
        actions={actions}
      />
      <CardGroup orientation="inline" border="outlined" className="mt-4">
        {steps.map((step) => {
          const isNext = step.id === nextId;
          return (
            <Card
              key={step.id}
              href={step.href}
              onClick={step.onSelect}
              label={step.title}
              className="cursor-pointer"
            >
              <CardMedia icon={step.done ? icons.check : step.icon} />
              <CardHeader>
                <CardTitle className="whitespace-nowrap">{step.title}</CardTitle>
                {step.description ? (
                  <CardDescription className="truncate">{step.description}</CardDescription>
                ) : null}
              </CardHeader>
              <CardFooter>
                <Badge color={step.done ? 'green' : isNext ? 'accent' : 'gray'}>
                  {step.done ? copy.done : isNext ? copy.next : copy.pending}
                </Badge>
              </CardFooter>
            </Card>
          );
        })}
      </CardGroup>
    </section>
  );
}

SetupChecklist.displayName = 'SetupChecklist';

export { SetupChecklist };
