'use client';
import { socialLinks } from '@/data/socialLinks';
import React from 'react';
import { Container } from './Container';
import Image from 'next/image';
import Link from 'next/link';

interface FooterProps {
  currentYear: number;
}

export function Footer({ currentYear }: FooterProps) {
  return (
    <footer className="bg-[#FAF8F5] text-[var(--text-black)]">
      {/* FOOTER NAVIGATION */}
      <div className="border-t border-black/[0.07]">
        <Container>
          <div className="mx-auto max-w-7xl flex flex-col items-center py-8">

            {/* CENTERED LOGO */}
            <div className="relative mb-3 h-14 w-36">
              <Image
                src="/BDAALogo.png"
                alt="BDAA Logo"
                sizes="144px"
                fill
                className="object-contain"
              />
            </div>

            {/* EMAIL */}
            <a
              href="mailto:ohiostatebdaa@gmail.com"
              className="mb-6 text-sm text-gray-500 underline decoration-gray-300 underline-offset-4 transition-colors hover:text-[#B83E38]"
            >
              ohiostatebdaa@gmail.com
            </a>

            {/* HORIZONTAL LINKS */}
            <nav
              aria-label="Footer navigation"
              className="flex flex-wrap items-center justify-center gap-x-3 gap-y-2"
            >
              {[
                { label: 'Meet BDAA', href: '/about' },
                { label: 'Events', href: '/events' },
                { label: 'Blog', href: '/blog' },
                { label: 'Partnerships', href: '/partners' },
                { label: 'GroupMe', href: socialLinks.groupMe },
                {
                  label: 'LinkedIn',
                  href: 'https://www.linkedin.com/company/big-data-analytics-association/'
                },
                {
                  label: 'Instagram',
                  href: 'https://www.instagram.com/bdaaosu/'
                }
              ].map((link, index) => (
                <React.Fragment key={link.label}>
                  {index > 0 && (
                    <span
                      aria-hidden="true"
                      className="text-gray-300 select-none"
                    >
                      |
                    </span>
                  )}

                  <Link
                    href={link.href}
                    className="text-sm font-medium text-gray-500 transition-colors duration-200 hover:text-[#B83E38]"
                  >
                    {link.label}
                  </Link>
                </React.Fragment>
              ))}
            </nav>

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
