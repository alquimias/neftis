import type { Metadata } from 'next';
import { SectionShowcase } from '#app/components/section-showcase';
import { sectionMetadata } from '#lib/docs/metadata';
import { SECTIONS } from '#lib/docs/sections';

export const dynamicParams = false;

export function generateStaticParams() {
  return SECTIONS.map(({ slug }) => ({ section: slug }));
}

type Props = { params: Promise<{ section: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  return sectionMetadata((await params).section);
}

export default async function Page({ params }: Props) {
  return <SectionShowcase slug={(await params).section} />;
}
