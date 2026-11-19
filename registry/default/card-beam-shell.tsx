'use client';

import type { HTMLAttributes, ReactNode } from 'react';
import { Card } from '#components/ui/card';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// CardBeamShell is the bordered, hover-lit shell a dashboard's KPI and alert
// cards share, so they read as one visual system without each one redrawing
// the border/radius/hover itself. It owns only the shell — content is the
// caller's.
// ---------------------------------------------------------------------------

export interface CardBeamShellProps extends HTMLAttributes<HTMLDivElement> {
  children: ReactNode;
}

function CardBeamShell({ children, className, ...props }: CardBeamShellProps) {
  return (
    <Card
      size="compact"
      className={cn(
        'group relative overflow-hidden border border-border bg-card transition-colors duration-300 hover:border-[color:var(--fluid-accent,#6B97FF)]/40',
        className,
      )}
      {...props}
    >
      {children}
    </Card>
  );
}

CardBeamShell.displayName = 'CardBeamShell';

export { CardBeamShell };
