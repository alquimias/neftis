'use client';

import { useState } from 'react';
import { DateRangeFilter } from '#registry/blocks/date-range-filter';
import { ComponentPreview } from '#lib/docs/ComponentPreview';
import { PropsTable } from '#lib/docs/PropsTable';
import { DocPage, DocSection } from '#lib/docs/DocPage';
import { apiReference } from '#lib/docs/api/date-range-filter';

const basicCode = `import { useState } from "react";
import { DateRangeFilter } from "@/components/date-range-filter";

function Example() {
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");
  return (
    <DateRangeFilter
      from={from}
      to={to}
      onFromChange={setFrom}
      onToChange={setTo}
      onClear={() => { setFrom(""); setTo(""); }}
    />
  );
}`;

function Example() {
  const [from, setFrom] = useState('');
  const [to, setTo] = useState('');
  return (
    <DateRangeFilter
      from={from}
      to={to}
      onFromChange={setFrom}
      onToChange={setTo}
      onClear={() => {
        setFrom('');
        setTo('');
      }}
    />
  );
}

export default function DateRangeFilterDoc() {
  return (
    <DocPage
      title="Date range filter"
      slug="date-range-filter"
      description="A From/To date range for a list toolbar: two native date inputs, inclusive and independent, with a Clear button that appears once either end is set."
    >
      <DocSection title="Basic">
        <ComponentPreview code={basicCode}>
          <Example />
        </ComponentPreview>
      </DocSection>

      <DocSection title="API Reference">
        <PropsTable props={apiReference[0].props} />
      </DocSection>
    </DocPage>
  );
}
