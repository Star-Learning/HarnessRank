import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://harnessrank.dev';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'HarnessRank — DeepSeek Harness Plugin Intelligence', template: '%s | HarnessRank' },
  description: 'Discover DeepSeek Harness plugins ranked by momentum, quality, and compatibility—not just stars.',
  openGraph: { title: 'HarnessRank — DeepSeek Harness Plugin Intelligence', description: 'Discover what is moving in the DeepSeek Harness plugin ecosystem.', type: 'website', siteName: 'HarnessRank', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'HarnessRank — DeepSeek Harness Plugin Intelligence' }] },
  twitter: { card: 'summary_large_image', title: 'HarnessRank — DeepSeek Harness Plugin Intelligence', description: 'Open-source plugin rankings powered by GitHub activity, compatibility, and real momentum.', images: ['/og.png'] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="en" suppressHydrationWarning><body className={`${geistSans.variable} ${geistMono.variable}`}><SiteHeader />{children}<SiteFooter /></body></html>;
}
