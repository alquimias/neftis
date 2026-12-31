'use client';

import { MarketingTopbar } from '#registry/blocks/marketing-topbar';

export default function Demo() {
  return (
    <MarketingTopbar
      className="w-full"
      brand="Acme"
      items={[
        { label: 'Modules', href: '#modules' },
        { label: 'Pricing', href: '#pricing' },
      ]}
      signIn={{ label: 'Sign in', href: '#' }}
      signUp={{ label: 'Create account', href: '#' }}
    />
  );
}
