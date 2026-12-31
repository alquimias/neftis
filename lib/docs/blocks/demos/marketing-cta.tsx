'use client';

import { MarketingCta, MarketingCtaRow } from '#registry/blocks/marketing-cta';

export default function Demo() {
  return (
    <MarketingCtaRow>
      <MarketingCta>Create account</MarketingCta>
      <MarketingCta variant="outline">See a demo</MarketingCta>
      <MarketingCta variant="ink" size="plan">Choose plan</MarketingCta>
    </MarketingCtaRow>
  );
}
