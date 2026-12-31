'use client';

import { useState } from 'react';
import { DataTableToolbar } from '#registry/blocks/data-table-toolbar';
import { DataTable, useDataTable, type ColumnDef } from '#components/ui/data-table';

type Person = { name: string; role: string };

const data: Person[] = [
  { name: 'Ana Ruiz', role: 'Designer' },
  { name: 'Luis Mora', role: 'Engineer' },
  { name: 'Sara Gil', role: 'Manager' },
];

const columns: ColumnDef<Person>[] = [
  { accessorKey: 'name', header: 'Name' },
  { accessorKey: 'role', header: 'Role' },
];

export default function Demo() {
  const table = useDataTable({ data, columns });
  const [views, setViews] = useState<
    NonNullable<Parameters<typeof DataTableToolbar>[0]['views']>
  >([]);
  return (
    <div className="flex w-full flex-col gap-2">
      <DataTableToolbar table={table} views={views} onViewsChange={(next) => setViews(next)} />
      <DataTable table={table} />
    </div>
  );
}
