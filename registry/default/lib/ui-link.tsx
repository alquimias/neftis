'use client';

import {
  createContext,
  forwardRef,
  useContext,
  type AnchorHTMLAttributes,
  type ForwardRefExoticComponent,
  type ReactNode,
  type RefAttributes,
} from 'react';

// ---------------------------------------------------------------------------
// UiLink is how a component renders a link without hardcoding next/link (or
// any other router's Link): the app wraps its tree in UiLinkProvider once,
// pointing it at the router's own Link component, and every UiLink inside
// resolves to it. Nothing wrapped, it falls back to a plain anchor, so a
// component that uses UiLink works standalone in a non-Next project too.
// ---------------------------------------------------------------------------

export type UiLinkProps = Omit<AnchorHTMLAttributes<HTMLAnchorElement>, 'href'> & {
  to: string;
};

export type UiLinkComponent = ForwardRefExoticComponent<UiLinkProps & RefAttributes<HTMLAnchorElement>>;

const DefaultUiLink = forwardRef<HTMLAnchorElement, UiLinkProps>(function DefaultUiLink(
  { to, ...props },
  ref,
) {
  return <a ref={ref} href={to} {...props} />;
});
DefaultUiLink.displayName = 'DefaultUiLink';

const UiLinkContext = createContext<UiLinkComponent>(DefaultUiLink);

export function UiLinkProvider({
  component,
  children,
}: {
  component: UiLinkComponent;
  children: ReactNode;
}) {
  return <UiLinkContext.Provider value={component}>{children}</UiLinkContext.Provider>;
}

export function useUiLink(): UiLinkComponent {
  return useContext(UiLinkContext);
}

export const UiLink = forwardRef<HTMLAnchorElement, UiLinkProps>(function UiLink(props, ref) {
  const Component = useUiLink();
  // The provider stores a stable component (the router's Link, or the plain
  // anchor fallback); the linter can't see that none is created per render.
  // eslint-disable-next-line react-hooks/static-components
  return <Component ref={ref} {...props} />;
});
