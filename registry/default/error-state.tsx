'use client';

import { CircleAlert } from 'lucide-react';
import { Banner, BannerDescription } from '#components/ui/banner';
import { cn } from '#lib/utils';

// ---------------------------------------------------------------------------
// ErrorState is a Banner preset for a failed load: inline, error status, the
// alert glyph. It shares EmptyState's line-icon language so a list that
// fails to load reads as the same system as a list that loads empty.
// ---------------------------------------------------------------------------

export interface ErrorStateProps {
  message: string;
  className?: string;
}

function ErrorState({ message, className }: ErrorStateProps) {
  return (
    <Banner status="error" variant="inline" icon={CircleAlert} className={cn('mb-4', className)}>
      <BannerDescription>{message}</BannerDescription>
    </Banner>
  );
}

ErrorState.displayName = 'ErrorState';

export { ErrorState };
