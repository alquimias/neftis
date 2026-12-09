'use client';

import { ThinkingIndicator } from '#registry/default/thinking-indicator';
import { cn } from '#lib/utils';
import { fontWeights } from '#lib/font-weight';
import { typeClass } from '#lib/size-context';

// ---------------------------------------------------------------------------
// PageTransitionLoader centers ThinkingIndicator for a route-level loading
// state. AuthLoadingState wraps it with a title/description for a full-page
// loading screen (checking a session, finishing an OAuth redirect) — the
// aria-live region announces the title once, not the indicator's own text.
// ---------------------------------------------------------------------------

interface PageTransitionLoaderProps {
  className?: string;
}

function PageTransitionLoader({ className }: PageTransitionLoaderProps) {
  return (
    <div className={cn('flex items-center justify-center', className)}>
      <ThinkingIndicator aria-hidden />
    </div>
  );
}

interface AuthLoadingStateProps {
  title: string;
  description?: string;
  className?: string;
}

function AuthLoadingState({ title, description, className }: AuthLoadingStateProps) {
  return (
    <div
      role="status"
      aria-live="polite"
      aria-busy="true"
      aria-label={title}
      className={cn('flex flex-col items-center justify-center py-12 text-center', className)}
    >
      <PageTransitionLoader className="mb-6" />
      <h2
        className={cn('text-foreground', typeClass('title'))}
        style={{ fontVariationSettings: fontWeights.semibold }}
      >
        {title}
      </h2>
      {description ? (
        <p className={cn('mt-2 text-muted-foreground', typeClass('caption'))}>{description}</p>
      ) : null}
    </div>
  );
}

PageTransitionLoader.displayName = 'PageTransitionLoader';
AuthLoadingState.displayName = 'AuthLoadingState';

export { PageTransitionLoader, AuthLoadingState };
