'use client';

import { useEffect, useRef, useState } from 'react';
import { useForm } from 'react-hook-form';
import { motion } from 'motion/react';
import {
  Bold,
  Copy,
  Italic,
  Link2,
  Pencil,
  Redo2,
  Trash2,
  Underline,
  Undo2,
  Users,
} from 'lucide-react';
import { Button } from '#components/ui/button';
import { Avatar, AvatarFallback, AvatarImage } from '#registry/radix/avatar';
import { Progress } from '#registry/radix/progress';
import { Separator } from '#registry/radix/separator';
import { ScrollArea } from '#registry/base/scroll-area';
import { ConfirmDialog } from '#registry/default/confirm-dialog';
import { CreateButton } from '#registry/default/create-button';
import { DigitPopIn } from '#registry/default/digit-pop-in';
import { EmptyState } from '#registry/default/empty-state';
import { ErrorState } from '#registry/default/error-state';
import { Field, FieldLabel } from '#registry/default/field';
import { Input } from '#registry/default/input';
import { PageHeader } from '#registry/default/page-header';
import { PageTransitionLoader } from '#registry/default/page-transition-loader';
import { ReelCounter } from '#registry/default/reel-counter';
import { SectionHeader } from '#registry/default/section-header';
import { SpotlightTarget, SpotlightTour } from '#registry/default/spotlight-tour';
import { StatCard } from '#registry/default/stat-card';
import { SuccessCheck } from '#registry/default/success-check';
import { TableRowActionsMenu } from '#registry/default/table-row-actions-menu';
import {
  Toolbar,
  ToolbarButton,
  ToolbarGroup,
  ToolbarSeparator,
  ToolbarToggle,
} from '#registry/default/toolbar';
import { DateRangeFilter } from '#registry/blocks/date-range-filter';
import { EntityFormDialogShell } from '#registry/blocks/entity-form-dialog-shell';
import { Checkbox, FormInputField, InputGroup } from '#registry/blocks/form-fields';
import { FormSection, FormShell } from '#registry/blocks/form-shell';
import { fluidIcons } from '#registry/default/lib/icons-fluid';
import { fontWeights } from '#registry/default/lib/font-weight';
import { useShape } from '#registry/default/lib/shape-context';
import { exitFallbackMs, spring } from '#registry/default/lib/springs';
import { surfaceClasses } from '#registry/default/lib/surface-classes';
import { cn } from '#registry/default/lib/utils';

// ---------------------------------------------------------------------------
// Previews for the entries with no home Showcase tile and no changelog one,
// each sized for a section Showcase tile. Ids carry a `sc-` prefix so they
// never meet the doc pages' own.
// ---------------------------------------------------------------------------

// ─── System ──────────────────────────────────────────────────────────────────

const ICON_SAMPLE = Object.entries(fluidIcons).slice(0, 24);

export function IconsPreview() {
  return (
    <div className="grid grid-cols-6 gap-5 text-foreground" aria-hidden>
      {ICON_SAMPLE.map(([name, Icon]) => (
        <Icon key={name} size={20} strokeWidth={1.5} />
      ))}
    </div>
  );
}

const TIERS = ['fast', 'moderate', 'slow'] as const;

export function MotionPreview() {
  const round = useShape().variant === 'sharp' ? 'rounded-none' : 'rounded-full';
  const [atEnd, setAtEnd] = useState(false);
  return (
    <div className="flex w-full max-w-md flex-col gap-4">
      {TIERS.map((tier) => (
        <div key={tier} className="flex items-center gap-4">
          <span className="w-20 shrink-0 text-site-body text-muted-foreground">{tier}</span>
          <div
            className={cn(
              'flex h-8 flex-1 items-center bg-muted px-1',
              round,
              atEnd ? 'justify-end' : 'justify-start',
            )}
          >
            <motion.div
              layout
              transition={spring[tier]}
              className={cn('size-6 bg-foreground', round)}
            />
          </div>
        </div>
      ))}
      <Button variant="secondary" className="self-center" onClick={() => setAtEnd((v) => !v)}>
        Run the springs
      </Button>
    </div>
  );
}

const REVEAL_LINES = ['w-3/5', 'w-full', 'w-4/5'];

export function RevealPreview() {
  // Remounting the page is what plays its reveal again.
  const [run, setRun] = useState(0);
  const shape = useShape();
  return (
    <div className="flex w-full max-w-60 flex-col items-center gap-6">
      <div key={run} className="reveal-landing w-full">
        <div className="flex w-full flex-col gap-3">
          {REVEAL_LINES.map((width) => (
            <div key={width} className={cn('h-5 bg-muted', shape.item, width)} />
          ))}
        </div>
      </div>
      <Button variant="secondary" onClick={() => setRun((n) => n + 1)}>
        Replay
      </Button>
    </div>
  );
}

const RELEASES = Array.from({ length: 24 }, (_, i) => `v1.${23 - i}.0`);

export function ScrollbarsPreview() {
  const shape = useShape();
  return (
    <ScrollArea
      className={cn('h-44 w-full max-w-60 border border-border', shape.container)}
      viewportClassName="scroll-fade-y"
    >
      <ul className="flex flex-col gap-2 p-4 text-site-body text-muted-foreground">
        {RELEASES.map((release) => (
          <li key={release}>{release}</li>
        ))}
      </ul>
    </ScrollArea>
  );
}

const LEVELS = [1, 2, 3, 4, 5, 6, 7, 8] as const;

export function SurfacesPreview() {
  const shape = useShape();
  return (
    <div className="grid grid-cols-4 gap-3">
      {LEVELS.map((level) => (
        <div
          key={level}
          className={cn(
            'flex size-12 items-center justify-center text-site-caption tabular-nums text-muted-foreground',
            shape.container,
            surfaceClasses(level),
          )}
        >
          {level}
        </div>
      ))}
    </div>
  );
}

export function TypographyPreview() {
  return (
    <div className="flex flex-col gap-3 text-foreground">
      <span className="text-site-display" style={{ fontVariationSettings: fontWeights.bold }}>
        Display
      </span>
      <span className="text-site-title" style={{ fontVariationSettings: fontWeights.semibold }}>
        Title
      </span>
      <span className="text-site-subtitle" style={{ fontVariationSettings: fontWeights.semibold }}>
        Subtitle
      </span>
      <span className="text-site-body">Body</span>
      <span className="text-site-caption text-muted-foreground">Caption</span>
    </div>
  );
}

// ─── Components ──────────────────────────────────────────────────────────────

export function ConfirmDialogPreview() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button variant="destructive" onClick={() => setOpen(true)}>
        Delete project
      </Button>
      <ConfirmDialog
        open={open}
        onOpenChange={setOpen}
        title="Delete this project?"
        description="This can't be undone. The project and its files are gone for good."
        onConfirm={() => setOpen(false)}
      />
    </>
  );
}

export function CreateButtonPreview() {
  return <CreateButton onClick={() => {}}>New project</CreateButton>;
}

export function DateRangeFilterPreview() {
  const [range, setRange] = useState({ from: '', to: '' });
  return <DateRangeFilter from={range.from} to={range.to} onChange={setRange} />;
}

const AMOUNTS = ['1,284.50', '2,031.75', '986.20'];

export function DigitPopInPreview() {
  const [i, setI] = useState(0);
  return (
    <div className="flex flex-col items-center gap-6">
      <span className="text-site-display tabular-nums text-foreground">
        <DigitPopIn text={AMOUNTS[i]} />
      </span>
      <Button variant="secondary" onClick={() => setI((i + 1) % AMOUNTS.length)}>
        Change the value
      </Button>
    </div>
  );
}

export function EmptyStatePreview() {
  return (
    <EmptyState
      title="No projects yet"
      description="Create your first project to get started."
      action={{ label: 'New project', onClick: () => {}, create: true }}
    />
  );
}

export function EntityFormDialogPreview() {
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button onClick={() => setOpen(true)}>New team</Button>
      <EntityFormDialogShell
        open={open}
        onOpenChange={setOpen}
        title="New team"
        submitLabel="Create"
        isSaving={false}
        onSubmit={(e) => {
          e.preventDefault();
          setOpen(false);
        }}
      >
        <Field>
          <FieldLabel htmlFor="sc-team-name">Name</FieldLabel>
          <Input id="sc-team-name" placeholder="Team name" />
        </Field>
      </EntityFormDialogShell>
    </>
  );
}

export function ErrorStatePreview() {
  return <ErrorState message="Could not load projects. Try again." />;
}

export function PageHeaderPreview() {
  return (
    <PageHeader
      title="Projects"
      description="Everything your team is building."
      actions={<Button>New project</Button>}
    />
  );
}

export function PageTransitionLoaderPreview() {
  return <PageTransitionLoader className="py-12" />;
}

export function ProgressPreview() {
  return (
    <div className="w-full max-w-60">
      <Progress value={42} label="Upload progress" />
    </div>
  );
}

const COUNTS = ['1,284', '1,307', '1,452'];

export function ReelCounterPreview() {
  const [i, setI] = useState(0);
  return (
    <div className="flex flex-col items-center gap-6">
      <span className="text-site-display tabular-nums text-foreground">
        <ReelCounter text={COUNTS[i]} />
      </span>
      <Button variant="secondary" onClick={() => setI((i + 1) % COUNTS.length)}>
        Roll the count
      </Button>
    </div>
  );
}

export function SectionHeaderPreview() {
  return <SectionHeader title="Billing" description="Plan, invoices and payment method." />;
}

export function SeparatorPreview() {
  return (
    <div className="w-full max-w-60 text-site-body text-foreground">
      <p>Profile</p>
      <Separator className="my-3" />
      <p>Settings</p>
    </div>
  );
}

export function StatCardPreview() {
  return (
    <div className="w-full max-w-xs">
      <StatCard
        icon={<Users className="size-4" />}
        label="Active users"
        value={1284}
        description="Last 30 days"
        trend="+12% vs previous period"
      />
    </div>
  );
}

export function SuccessCheckPreview() {
  const [show, setShow] = useState(true);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stop = () => {
    if (timer.current) clearTimeout(timer.current);
  };
  useEffect(() => stop, []);
  return (
    <div className="flex flex-col items-center gap-6">
      <SuccessCheck show={show} />
      <Button
        variant="secondary"
        onClick={() => {
          stop();
          setShow(false);
          // Drawn again once the exit has played.
          timer.current = setTimeout(() => setShow(true), exitFallbackMs(spring.slow));
        }}
      >
        Replay
      </Button>
    </div>
  );
}

export function ToolbarPreview() {
  return (
    <Toolbar aria-label="Formatting">
      <ToolbarButton label="Undo">
        <Undo2 />
      </ToolbarButton>
      <ToolbarButton label="Redo">
        <Redo2 />
      </ToolbarButton>
      <ToolbarSeparator />
      <ToolbarGroup type="multiple" aria-label="Style">
        <ToolbarToggle value="bold" label="Bold">
          <Bold />
        </ToolbarToggle>
        <ToolbarToggle value="italic" label="Italic">
          <Italic />
        </ToolbarToggle>
        <ToolbarToggle value="underline" label="Underline">
          <Underline />
        </ToolbarToggle>
      </ToolbarGroup>
      <ToolbarSeparator />
      <ToolbarButton label="Add link">
        <Link2 />
      </ToolbarButton>
    </Toolbar>
  );
}

// ─── Compounds ───────────────────────────────────────────────────────────────

export function AvatarPreview() {
  return (
    <div className="flex items-center gap-3">
      <Avatar>
        <AvatarImage src="/metadata/apple-touch-icon.png" alt="" />
        <AvatarFallback>AR</AvatarFallback>
      </Avatar>
      <Avatar>
        <AvatarFallback>ML</AvatarFallback>
      </Avatar>
    </div>
  );
}

export function FormFieldsPreview() {
  const { control } = useForm<{ email: string }>({ defaultValues: { email: '' } });
  return (
    <InputGroup className="w-full max-w-sm gap-4">
      <FormInputField control={control} name="email" label="Email" placeholder="jane@example.com" />
      <Checkbox id="sc-form-fields-remember" label="Remember me" />
    </InputGroup>
  );
}

export function FormShellPreview() {
  return (
    <FormShell containerClassName="max-w-md">
      <FormSection title="Profile">
        <Field>
          <FieldLabel htmlFor="sc-form-shell-name">Name</FieldLabel>
          <Input id="sc-form-shell-name" placeholder="Jane Doe" />
        </Field>
      </FormSection>
    </FormShell>
  );
}

export function SpotlightTourPreview() {
  const [open, setOpen] = useState(false);
  return (
    <div className="flex flex-col items-center gap-4">
      <div className="flex gap-2">
        <SpotlightTarget id="sc-spotlight-inbox">
          <Button variant="secondary">Inbox</Button>
        </SpotlightTarget>
        <SpotlightTarget id="sc-spotlight-compose">
          <Button variant="secondary">Compose</Button>
        </SpotlightTarget>
      </div>
      <Button onClick={() => setOpen(true)}>Start tour</Button>
      <SpotlightTour
        open={open}
        onOpenChange={setOpen}
        steps={[
          {
            id: 'inbox',
            target: 'sc-spotlight-inbox',
            title: 'Your inbox',
            description: 'Everything lands here first.',
          },
          {
            id: 'compose',
            target: 'sc-spotlight-compose',
            title: 'Compose',
            description: 'Start a new message from here.',
            side: 'bottom',
          },
        ]}
      />
    </div>
  );
}

export function TableRowActionsMenuPreview() {
  return (
    <div className="flex w-full max-w-xs items-center justify-between rounded-lg border border-border px-3 py-2">
      <span className="text-site-body text-foreground">Q3 report.pdf</span>
      <TableRowActionsMenu
        items={[
          { id: 'rename', label: 'Rename', icon: Pencil, onSelect: () => {} },
          { id: 'duplicate', label: 'Duplicate', icon: Copy, onSelect: () => {} },
          {
            id: 'delete',
            label: 'Delete',
            icon: Trash2,
            onSelect: () => {},
            destructive: true,
            separatorBefore: true,
          },
        ]}
      />
    </div>
  );
}
