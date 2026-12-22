import type { Metadata } from "next";
import { Geist } from "next/font/google";
import { Archivo } from "next/font/google";
import "./globals.css";
import { Footer } from "@/components/layout/Footer";
import { siteUrl } from "@/data/site";


const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});



const archivo = Archivo({
  subsets: ["latin"],
  variable: "--font-display",
  weight: ["700", "800"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "BDAA | Big Data and Analytics Association at Ohio State", template: "%s | BDAA" },
  description: "Ohio State's student organization for data analytics. Weekly meetings, semester projects, tech talks and the Data I/O hackathon. Open to every major.",
  // Used for link previews in GroupMe, iMessage, LinkedIn and similar apps.
  openGraph: { type: 'website', siteName: 'BDAA', images: [{ url: '/og.jpg', width: 1200, height: 630, alt: 'BDAA officers at Ohio State' }] },
  twitter: { card: 'summary_large_image' },
  icons: {
    icon: '/favicon.ico',
    shortcut: '/favicon.ico',
    apple: '/BDAALogo.png',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${archivo.variable} antialiased`}
      >
        {children}
        <Footer currentYear={new Date().getFullYear()} />
      </body>
    </html>
  );
}
