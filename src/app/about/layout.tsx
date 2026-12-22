import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About',
  description: 'Who BDAA is, how to join, when we meet and who runs the club.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
