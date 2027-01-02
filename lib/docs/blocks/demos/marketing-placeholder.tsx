'use client';

import { MarketingPlaceholder } from '#registry/blocks/marketing-placeholder';

export default function Demo() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <MarketingPlaceholder label="Client logo" />
      <MarketingPlaceholder label="Price pending" variant="tag" />
    </div>
  );
}
