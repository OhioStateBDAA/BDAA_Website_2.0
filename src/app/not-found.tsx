import type { Metadata } from 'next';
import Link from 'next/link';
import { PageHero } from '@/components/layout/PageHero';

export const metadata: Metadata = { title: 'Page not found' };

export default function NotFound() {
  return (
    <main id="main-content" tabIndex={-1} className="bg-white">
      <PageHero title="Page not found" text="This page doesn’t exist or has moved.">
        <Link href="/">Go to the homepage</Link>
      </PageHero>
    </main>
  );
}
