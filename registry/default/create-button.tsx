'use client';

import { Plus } from 'lucide-react';
import { Button, type ButtonProps } from '#components/ui/button';

// ---------------------------------------------------------------------------
// CreateButton is Button pinned to the one shape every "new X" entry point
// shares: primary variant, a leading plus. `href` renders it as a link
// (asChild + an anchor) instead of a button element.
// ---------------------------------------------------------------------------

export type CreateButtonProps = Omit<ButtonProps, 'variant' | 'leadingIcon' | 'asChild'> & {
  href?: string;
};

function CreateButton({ children, href, ...props }: CreateButtonProps) {
  if (href) {
    return (
      <Button variant="primary" leadingIcon={Plus} asChild {...props}>
        <a href={href}>{children}</a>
      </Button>
    );
  }
  return (
    <Button variant="primary" leadingIcon={Plus} {...props}>
      {children}
    </Button>
  );
}

CreateButton.displayName = 'CreateButton';

export { CreateButton };
