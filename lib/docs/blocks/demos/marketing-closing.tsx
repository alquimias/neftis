'use client';

import { MarketingClosing } from '#registry/blocks/marketing-closing';
import { MarketingCta, MarketingCtaRow } from '#registry/blocks/marketing-cta';

export default function Demo() {
  return (
    <MarketingClosing
      title="Start this week"
      actions={
        <MarketingCtaRow>
          <MarketingCta variant="on-brand">Create account</MarketingCta>
          <MarketingCta variant="on-brand-outline">Talk to us</MarketingCta>
        </MarketingCtaRow>
      }
      footnote="No card needed."
    >
      Bring your team and your first records.
    </MarketingClosing>
  );
}
