import type { Metadata } from 'next';
import { Geist, Geist_Mono } from 'next/font/google';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { LanguageProvider } from '@/components/language-provider';
import './globals.css';

const geistSans = Geist({ variable: '--font-geist-sans', subsets: ['latin'] });
const geistMono = Geist_Mono({ variable: '--font-geist-mono', subsets: ['latin'] });
const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || 'https://harnessrank.dev';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'HarnessRank — DeepSeek Harness 插件排行榜', template: '%s | HarnessRank' },
  description: '按热度、质量和社区信号发现值得关注的 DeepSeek Harness 插件。',
  openGraph: { title: 'HarnessRank — DeepSeek Harness 插件排行榜', description: '发现 DeepSeek Harness 插件生态中真正值得关注的项目。', type: 'website', siteName: 'HarnessRank', images: [{ url: '/og.png', width: 1200, height: 630, alt: 'HarnessRank — DeepSeek Harness 插件排行榜' }] },
  twitter: { card: 'summary_large_image', title: 'HarnessRank — DeepSeek Harness Plugin Intelligence', description: 'Open-source plugin rankings powered by GitHub activity, compatibility, and real momentum.', images: ['/og.png'] },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="zh-CN" suppressHydrationWarning><body className={`${geistSans.variable} ${geistMono.variable}`}><LanguageProvider><SiteHeader />{children}<SiteFooter /></LanguageProvider></body></html>;
}
