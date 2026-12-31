import type { Metadata } from 'next';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';
import { notFound } from 'next/navigation';
import registry from '../../../registry.json';
import { blockList } from '#lib/docs/components';
import { BlockDoc } from '#lib/docs/blocks/BlockDoc';
import { blockMetadata } from '#lib/docs/metadata';

export const dynamicParams = false;

export function generateStaticParams() {
  return blockList.map(({ slug }) => ({ block: slug }));
}

interface Props {
  params: Promise<{ block: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return blockMetadata((await params).block);
}

const read = (path: string) => readFileSync(join(process.cwd(), path), 'utf-8');

/** Where each registry source lands in an installer's project. */
const INSTALLED = new Map(
  registry.items.flatMap((item) =>
    ((item.files ?? []) as { path: string; target?: string }[]).map((file) => [
      file.path.replace(/\.tsx?$/, ''),
      file.target?.replace(/\.tsx?$/, ''),
    ]),
  ),
);

/** The demo as an installer would write it: their import paths. */
function installedCode(slug: string): string {
  return read(`lib/docs/blocks/demos/${slug}.tsx`)
    .replace(/'#registry\/([^']+)'/g, (_, path: string) => {
      const target = INSTALLED.get(`registry/${path}`);
      return `'@/${target ?? `components/ui/${path.split('/').pop()}`}'`;
    })
    .replace(/'#components\/flavored\//g, "'@/components/ui/")
    .replace(/'#/g, "'@/")
    .trim();
}

/** The exported interfaces and types of the block's main source. */
function exportedTypes(slug: string): string {
  const item = registry.items.find((entry) => entry.name === slug);
  const path = item?.files?.[0]?.path;
  if (!path) return '';
  const source = read(path);
  const found = source.match(
    /^(?:export )?(?:interface \w+(?:Props|Item|Event|Labels|Step|Row|Person)\b[^{]*\{[\s\S]*?^\}|type \w+Props = \{[\s\S]*?^\};)/gm,
  );
  return found?.join('\n\n') ?? '';
}

export default async function BlockPage({ params }: Props) {
  const { block } = await params;
  const entry = blockList.find((item) => item.slug === block);
  if (!entry) notFound();
  return (
    <BlockDoc
      slug={entry.slug}
      title={entry.name}
      description={entry.description}
      code={installedCode(entry.slug)}
      types={exportedTypes(entry.slug)}
    />
  );
}
