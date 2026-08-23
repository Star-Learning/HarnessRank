import Link from 'next/link';
import { ThemeToggle } from '@/components/theme-toggle';

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="HarnessRank home"><span className="brand-mark">H</span><span>HarnessRank</span></Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <Link href="/trending">Trending</Link><Link href="/ranking">Ranking</Link><Link href="/categories">Categories</Link><Link href="/submit">Submit</Link>
      </nav>
      <div className="header-actions">
        <ThemeToggle />
        <a className="github-link" href="https://github.com/topics/dsh-plugin" rel="noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation">Menu</summary>
          <nav><Link href="/trending">Trending</Link><Link href="/ranking">Ranking</Link><Link href="/categories">Categories</Link><Link href="/submit">Submit</Link></nav>
        </details>
      </div>
    </header>
  );
}
