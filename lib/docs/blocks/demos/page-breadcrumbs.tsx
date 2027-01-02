'use client';

import { useState } from 'react';
import { PageBreadcrumbs } from '#registry/blocks/page-breadcrumbs';
import { Button } from '#components/ui/button';

export default function Demo() {
  const [deep, setDeep] = useState(false);
  const items = [{ label: 'Home', to: '#' }, { label: 'People', to: '#' }];
  return (
    <div className="flex flex-col items-center gap-4">
      <PageBreadcrumbs items={deep ? [...items, { label: 'Ana Ruiz' }] : items} />
      <Button variant="secondary" onClick={() => setDeep(!deep)}>
        {deep ? 'Go back' : 'Open a person'}
      </Button>
    </div>
  );
}
