'use client';
import { socialLinks } from '@/data/socialLinks';
import { notionHub } from '@/data/events';
import React from 'react';
import { Container } from './Container';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

const columns = [
  {
    title: 'Explore',
    links: [
      { label: 'About us', href: '/about' },
      { label: 'Project series', href: '/projects' },
      { label: 'Events', href: '/events' },
      { label: 'Blog', href: '/blog' },
    ],
  },
  {
    title: 'Get involved',
    links: [
      { label: 'Join the GroupMe', href: socialLinks.groupMe },
      { label: 'Project Hub', href: notionHub.url },
      { label: 'Become a partner', href: '/partners#sponsorship-application' },
    ],
  },
  {
    title: 'Connect',
    links: [
      { label: 'LinkedIn', href: 'https://www.linkedin.com/company/big-data-analytics-association/' },
      { label: 'Instagram', href: socialLinks.instagram },
      { label: 'Email us', href: 'mailto:info@bdaa-osu.edu' },
    ],
  },
];

interface FooterProps {
  currentYear: number;
}

export function Footer({ currentYear }: FooterProps) {
  const newsletterUrl = process.env.NEXT_PUBLIC_NEWSLETTER_URL;

  return (
    <footer className="bg-[var(--background)] text-[var(--text-black)]">
      
      {/* MAIN FOOTER CONTENT */}
      <div className="border-t border-black/[0.06]">
        <Container>
          <div className="mx-auto max-w-7xl py-10 md:py-12">

            {/* SECTION HEADING */}
            <div className="mb-7 text-center">
              <div className="mx-auto mb-4 h-1 w-9 rounded-full bg-[#A3191F]" />

              <h2 className="font-display text-3xl font-bold tracking-tight md:text-4xl">
                Let&apos;s stay connected.
              </h2>

              <p className="mt-2 text-sm text-gray-500">
                Discover ways to get involved with BDAA.
              </p>
            </div>

            {/* FOUR HORIZONTAL CARDS */}
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-4">

              {/* GROUPME */}
              <Link
                href={socialLinks.groupMe}
                className="group flex min-h-[190px] flex-col justify-between rounded-xl border border-black/[0.07] bg-[#F1E8E1]/80 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#A3191F]/30 hover:shadow-lg"
              >
                <div>
                  <h3 className="mb-2 text-lg font-semibold tracking-tight">
                    Join the GroupMe
                  </h3>

                  <p className="text-[13px] leading-relaxed text-gray-600">
                    A safe space for exchanging ideas, events,
                    job opportunities and opportunities for
                    personal and career development.
                  </p>
                </div>

                <ArrowRight className="mt-3 h-5 w-5 self-end text-[#A3191F] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* PARTNERS */}
              <Link
                href="/partners#sponsorship-application"
                className="group flex min-h-[190px] flex-col justify-between rounded-xl border border-black/[0.07] bg-white/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#A3191F]/30 hover:shadow-lg"
              >
                <div>
                  <h3 className="mb-2 text-lg font-semibold tracking-tight">
                    Become a partner
                  </h3>
                  <p className="text-[13px] leading-relaxed text-gray-600">
                    Sponsor BDAA, host a tech talk, or bring a dataset for our project teams.
                  </p>
                </div>

                <ArrowRight className="h-5 w-5 self-end text-[#A3191F] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* EVENTS */}
              <Link
                href="/events"
                className="group flex min-h-[190px] flex-col justify-between rounded-xl border border-black/[0.07] bg-white/70 p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#A3191F]/30 hover:shadow-lg"
              >
                <div>
                  <h3 className="mb-2 text-lg font-semibold tracking-tight">
                    Join an event
                  </h3>
                  <p className="text-[13px] leading-relaxed text-gray-600">
                    See weekly meetings, workshops and special events.
                  </p>
                </div>

                <ArrowRight className="h-5 w-5 self-end text-[#A3191F] transition-transform duration-300 group-hover:translate-x-1" />
              </Link>

              {/* NEWSLETTER */}
              <div className="flex min-h-[190px] flex-col rounded-xl border border-black/[0.07] bg-[#F5F5F5]/80 p-5">
                <h3 className="mb-2 text-lg font-semibold tracking-tight">
                  Subscribe to newsletter
                </h3>

                {newsletterUrl ? (
                  <a
                    href={newsletterUrl}
                    className="mt-2 inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-[#A3191F] px-3 py-2 text-sm font-semibold text-white transition-colors hover:bg-[#861B21]"
                  >
                    Sign up for the newsletter
                    <ArrowRight className="h-4 w-4" />
                  </a>
                ) : (
                  <p className="text-[13px] leading-relaxed text-gray-600">
                    Newsletter signup is temporarily unavailable.{' '}
                    <a
                      href={socialLinks.groupMe}
                      className="font-semibold underline underline-offset-4 hover:text-[#A3191F]"
                    >
                      Join GroupMe for updates
                    </a>
                    .
                  </p>
                )}
              </div>

            </div>
          </div>
        </Container>
      </div>
      
      {/* FOOTER NAVIGATION */}
      <div className="border-t border-black/[0.07]">
        <Container>
          <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 py-10 md:grid-cols-[1.6fr_1fr_1fr_1fr]">
            <div className="col-span-2 md:col-span-1">
              <div className="relative mb-3 h-14 w-36">
                <Image src="/BDAALogo.png" alt="BDAA Logo" sizes="144px" fill className="object-contain object-left" />
              </div>
              <p className="max-w-[260px] text-sm text-gray-600">
                The Big Data and Analytics Association at The Ohio State University.
              </p>
            </div>
            {columns.map(column => (
              <nav key={column.title} aria-label={column.title}>
                <h3 className="mb-2 text-sm font-semibold">{column.title}</h3>
                <ul>
                  {column.links.map(link => (
                    <li key={link.label}>
                      <Link
                        href={link.href}
                        className="inline-block py-1.5 text-sm text-gray-600 transition-colors duration-200 hover:text-[#A3191F]"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>
        </Container>
      </div>

      {/* COPYRIGHT */}
      <Container>
        <div className="mx-auto max-w-7xl border-t border-black/[0.06] py-4">
          <p className="text-center text-xs tracking-wide text-gray-400">
            © {currentYear} Big Data Analytics Association. All rights reserved.
          </p>
        </div>
      </Container>

    </footer>
  );
}
