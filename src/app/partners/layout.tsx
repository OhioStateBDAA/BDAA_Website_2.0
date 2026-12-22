import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Partners',
  description: 'How companies can work with BDAA: tech talks, datasets and sponsorship.',
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
