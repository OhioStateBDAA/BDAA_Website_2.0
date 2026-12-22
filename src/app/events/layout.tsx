import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Events',
  description: 'Upcoming BDAA events, weekly meeting times and past events at Ohio State.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
