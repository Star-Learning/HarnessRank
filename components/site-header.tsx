import Link from 'next/link';
import { I18nText, LanguageSwitch } from '@/components/language-provider';

export function SiteHeader() {
  return (
    <header className="site-header">
      <Link className="brand" href="/" aria-label="HarnessRank home"><span className="brand-mark">H</span><span>HarnessRank</span></Link>
      <nav className="desktop-nav" aria-label="Primary navigation">
        <Link href="/"><I18nText zh="排行榜" en="Leaderboard" /></Link><Link href="/submit"><I18nText zh="提交项目" en="Submit" /></Link>
      </nav>
      <div className="header-actions">
        <LanguageSwitch />
        <a className="github-link" href="https://github.com/topics/dsh-plugin" rel="noreferrer" target="_blank">GitHub <span aria-hidden="true">↗</span></a>
        <details className="mobile-menu">
          <summary aria-label="Open navigation"><I18nText zh="菜单" en="Menu" /></summary>
          <nav><Link href="/"><I18nText zh="排行榜" en="Leaderboard" /></Link><Link href="/submit"><I18nText zh="提交项目" en="Submit" /></Link></nav>
        </details>
      </div>
    </header>
  );
}
