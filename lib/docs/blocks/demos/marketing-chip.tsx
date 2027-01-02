'use client';

import {
  MarketingAvatar,
  MarketingChip,
  MarketingDot,
  MarketingMeter,
  MarketingSquare,
} from '#registry/blocks/marketing-chip';

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <MarketingChip>Brand</MarketingChip>
      <MarketingChip tone="green">Done</MarketingChip>
      <MarketingChip tone="red">Overdue</MarketingChip>
      <MarketingDot tone="green" />
      <MarketingSquare size={20} />
      <MarketingAvatar>AR</MarketingAvatar>
      <div className="w-24">
        <MarketingMeter value={0.7} />
      </div>
    </div>
  );
}
