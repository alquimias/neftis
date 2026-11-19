import type { ApiTable, PropDef } from '#lib/docs/api/types';

export const spotlightTourProps: PropDef[] = [
  { name: 'open', type: 'boolean', description: 'Whether the tour is showing.' },
  { name: 'steps', type: 'SpotlightStep[]', description: 'The tour, in order.' },
  {
    name: 'step',
    type: 'number',
    description: 'Current step index, controlled. Omit to let the tour manage it itself.',
  },
  { name: 'defaultStep', type: 'number', default: '0', description: 'Starting step index, uncontrolled.' },
  { name: 'onStepChange', type: '(index: number) => void', description: 'Called as the step changes.' },
  { name: 'onOpenChange', type: '(open: boolean) => void', description: 'Called on skip, Escape, or completion.' },
  { name: 'onComplete', type: '() => void', description: 'Called after Done on the last step.' },
  {
    name: 'onSkip',
    type: '() => void',
    description: 'Called by Escape or the Skip button, before onOpenChange(false). Closes the tour when omitted.',
  },
  {
    name: 'onBack',
    type: '() => void',
    description: "Called by Back on the tour's first step (e.g. to return to a parent carousel).",
  },
  { name: 'labels', type: 'SpotlightTourLabels', description: 'Overrides next/back/skip/done copy.' },
  { name: 'dots', type: 'ReactNode', description: "Replaces the tour's own dots." },
  { name: 'showDots', type: 'boolean', default: 'true', description: 'Shows the step dots.' },
  { name: 'showSkip', type: 'boolean', default: 'true', description: 'Shows the Skip button.' },
  {
    name: 'showBack',
    type: 'boolean',
    description: 'Shows Back. Defaults to true past the first step, or on the first step if onBack is given.',
  },
];

export const spotlightStepProps: PropDef[] = [
  { name: 'id', type: 'string', description: "The step's own id." },
  {
    name: 'target',
    type: 'string | (() => Element | null | undefined)',
    description:
      'A data-spotlight id, a CSS selector, or a live element getter. Polled for up to 1.8s if not found immediately.',
  },
  { name: 'title', type: 'ReactNode', description: '' },
  { name: 'description', type: 'ReactNode', description: '' },
  { name: 'eyebrow', type: 'string', description: 'Small label above the title.' },
  {
    name: 'side',
    type: '"top" | "right" | "bottom" | "left" | "auto"',
    default: '"auto"',
    description: 'Preferred side for the card. The tour falls back to whichever side overflows the viewport least.',
  },
  { name: 'padding', type: 'number', default: '10', description: "The hole's padding around the target." },
  { name: 'radius', type: 'number', description: "Overrides the hole's corner radius." },
  { name: 'onEnter', type: '() => void | Promise<void>', description: 'Called when the step becomes current.' },
];

export const spotlightTourProviderProps: PropDef[] = [
  {
    name: 'useSpotlightTour()',
    type: '{ start, stop, running }',
    description:
      'start(steps, { onComplete? }) runs a tour from anywhere under the provider; stop() ends it early; running reflects whether one is active.',
  },
];

export const apiReference: ApiTable[] = [
  { title: 'SpotlightTour', props: spotlightTourProps },
  { title: 'SpotlightStep', props: spotlightStepProps },
  { title: 'SpotlightTourProvider', props: spotlightTourProviderProps },
];
