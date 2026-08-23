import Link from 'next/link';

export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div><Link className="brand footer-brand" href="/"><span className="brand-mark">H</span><span>HarnessRank</span></Link><p>Open-source plugin intelligence for the DeepSeek Harness ecosystem.</p></div>
      <div className="footer-links"><Link href="/ranking">Ranking</Link><Link href="/categories">Categories</Link><Link href="/submit">Submit a plugin</Link><a href="https://github.com/topics/dsh-plugin">GitHub topic ↗</a></div>
      <div className="footer-meta"><span>DATA REFRESH / 6H</span><span>BUILT IN THE OPEN</span></div>
    </footer>
  );
}
