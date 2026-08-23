import Link from 'next/link';
import { I18nText } from '@/components/language-provider';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div><Link className="brand footer-brand" href="/"><span className="brand-mark">H</span><span>HarnessRank</span></Link><p><I18nText zh="面向 DeepSeek Harness 生态的开源插件情报与排行。" en="Open-source plugin intelligence for the DeepSeek Harness ecosystem." /></p></div>
      <div className="footer-links"><Link href="/"><I18nText zh="排行榜" en="Leaderboard" /></Link><Link href="/submit"><I18nText zh="提交插件" en="Submit a plugin" /></Link><a href="https://github.com/topics/dsh-plugin">GitHub topic ↗</a></div>
      <div className="footer-meta"><span><I18nText zh="数据更新 / 6小时" en="DATA REFRESH / 6H" /></span><span><I18nText zh="开放构建" en="BUILT IN THE OPEN" /></span></div>
    </footer>
  );
}
