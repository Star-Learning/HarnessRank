import Link from 'next/link';
import { I18nText } from '@/components/language-provider';

export default function NotFound() {
  return <main className="not-found"><span className="kicker">404 / <I18nText zh="没有信号" en="NO SIGNAL" /></span><h1><I18nText zh="没有找到插件。" en="Plugin not found." /></h1><p><I18nText zh="该记录可能已迁移或离开索引。" en="The record may have moved or left the index." /></p><Link className="primary-button" href="/"><I18nText zh="返回排行榜" en="Return to ranking" /> <span>→</span></Link></main>;
}
