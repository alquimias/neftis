'use client';

import { cn } from '#lib/utils';

type LoginScreenDividerProps = {
  className?: string;
};

/**
 * The vertical rule that splits the brand side from the form side of the
 * login, from `lg` up. A travelling beam used to run along it; it needed a
 * dependency the apps consuming this don't carry, so the rule is static —
 * which is what a reader with "reduce motion" on already saw.
 */
export function LoginScreenDivider({ className }: LoginScreenDividerProps) {
  return (
    <div
      aria-hidden
      className={cn(
        'pointer-events-none absolute top-0 bottom-0 left-[44%] z-10 hidden w-px -translate-x-1/2 bg-border/80 lg:block dark:bg-white/12',
        className,
      )}
    />
  );
}
