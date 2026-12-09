import { docMetadata } from '#lib/docs/metadata';

export const metadata = docMetadata('progress');

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
