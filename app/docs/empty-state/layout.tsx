import { docMetadata } from '#lib/docs/metadata';

export const metadata = docMetadata('empty-state');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
