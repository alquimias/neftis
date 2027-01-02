'use client';

import { MarketingPricingCard } from '#registry/blocks/marketing-pricing-card';
import { MarketingCta } from '#registry/blocks/marketing-cta';

export default function Demo() {
  return (
    <MarketingPricingCard
      className="w-full max-w-xs"
      featured
      featuredLabel="Recommended"
      name="Business"
      description="For teams with several areas."
      price="$49"
      period="per month"
      features={['Every module', 'Unlimited records', 'Email support']}
      action={<MarketingCta size="plan" block>Choose plan</MarketingCta>}
    />
  );
}
