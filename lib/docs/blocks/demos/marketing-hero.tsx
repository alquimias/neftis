'use client';

import { MarketingHero } from '#registry/blocks/marketing-hero';
import { MarketingCta, MarketingCtaRow } from '#registry/blocks/marketing-cta';

export default function Demo() {
  return (
    <MarketingHero
      eyebrow="For growing teams"
      title="Run operations in one place"
      titleSize="default"
      lead="People, accounting and safety that share the same records."
      actions={
        <MarketingCtaRow>
          <MarketingCta>Create account</MarketingCta>
          <MarketingCta variant="outline">See a demo</MarketingCta>
        </MarketingCtaRow>
      }
      note="No card needed."
    />
  );
}
