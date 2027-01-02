'use client';

import { MarketingCard, MarketingAnchorCard, MarketingGrid } from '#registry/blocks/marketing-card';

export default function Demo() {
  return (
    <div className="flex w-full flex-col gap-4">
      <MarketingGrid min={200}>
        <MarketingCard title="Risk matrix">Every hazard with its owner.</MarketingCard>
        <MarketingCard title="Training">Who is due, and when.</MarketingCard>
      </MarketingGrid>
      <MarketingAnchorCard title="Accounting" description="Entries that balance before they post.">
        Product preview
      </MarketingAnchorCard>
    </div>
  );
}
