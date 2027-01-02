'use client';

import { MarketingFooter } from '#registry/blocks/marketing-footer';

export default function Demo() {
  return (
    <MarketingFooter
      className="w-full"
      brand="Acme"
      tagline="Operations in one place."
      contact={{ label: 'hello@example.com', href: 'mailto:hello@example.com' }}
      columns={[
        { title: 'Product', links: [{ label: 'Modules', href: '#' }, { label: 'Pricing', href: '#' }] },
        { title: 'Company', links: [{ label: 'About', href: '#' }] },
      ]}
      copyright="© Acme"
      legal={[{ label: 'Privacy', href: '#' }]}
    />
  );
}
