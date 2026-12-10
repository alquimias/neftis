'use client';

import { Plus } from 'lucide-react';
import { Button, type ButtonProps } from '#components/ui/button';
import { UiLink } from '#registry/default/lib/ui-link';

// ---------------------------------------------------------------------------
// CreateButton is Button pinned to the one shape every "new X" entry point
// shares: primary variant, a leading plus. `href` renders it as a link
// (asChild + an anchor) instead of a button element.
//
// The link goes through UiLink, so an app that pointed UiLinkProvider at its
// router's Link navigates in-page instead of reloading the document. With no
// provider UiLink is a plain anchor, which is what this rendered before.
// ---------------------------------------------------------------------------

export type CreateButtonProps = Omit<ButtonProps, 'variant' | 'leadingIcon' | 'asChild'> & {
  href?: string;
};

function CreateButton({ children, href, ...props }: CreateButtonProps) {
  if (href) {
    return (
      <Button variant="primary" leadingIcon={Plus} asChild {...props}>
        <UiLink to={href}>{children}</UiLink>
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
