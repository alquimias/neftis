import { docMetadata } from '#lib/docs/metadata';

export const metadata = docMetadata('page-header');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
