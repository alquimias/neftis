import { docMetadata } from '#lib/docs/metadata';

export const metadata = docMetadata('section-header');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
