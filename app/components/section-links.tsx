'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Button } from '#registry/radix/button';
import { SHOWCASE_VIEWS } from '#lib/docs/sections';
import { cn } from '#lib/utils';

/** The Showcase's views in a row: the home selection, then each section. */
export function SectionLinks({ className }: { className?: string }) {
  const pathname = usePathname();
  return (
    <nav aria-label="Showcase sections" className={cn('flex flex-wrap gap-1', className)}>
      {SHOWCASE_VIEWS.map(({ href, name }) => {
        const current = pathname === href;
        return (
          <Button key={href} asChild size="sm" variant={current ? 'secondary' : 'ghost'}>
            <Link href={href} aria-current={current ? 'page' : undefined}>
              {name}
            </Link>
          </Button>
        );
      })}
    </nav>
  );
}
