'use client';

import { useState } from 'react';
import { ListDetail } from '#registry/blocks/list-detail';

const items = [
  { id: '1', title: 'Forklift inspection', description: 'Warehouse' },
  { id: '2', title: 'Fire drill', description: 'Headquarters' },
  { id: '3', title: 'Ergonomics review', description: 'Offices' },
];

export default function Demo() {
  const [selected, setSelected] = useState('1');
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState('');
  return (
    <ListDetail
      label="Activities"
      items={items.filter((item) => item.title.toLowerCase().includes(search.toLowerCase()))}
      selectedId={selected}
      onSelect={(id) => {
        setSelected(id);
        setOpen(true);
      }}
      detailOpen={open}
      onBack={() => setOpen(false)}
      search={search}
      onSearchChange={setSearch}
      className="w-full"
    >
      <p className="p-4">{items.find((item) => item.id === selected)?.title}</p>
    </ListDetail>
  );
}
