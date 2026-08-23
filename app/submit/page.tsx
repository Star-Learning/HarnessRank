import type { Metadata } from 'next';
import { SubmitForm } from '@/components/submit-form';

export const metadata: Metadata = { title: 'Submit a Plugin', description: 'Submit a GitHub repository for inclusion in HarnessRank.' };

export default function SubmitPage() {
  return <main className="submit-page"><section><span className="kicker">OPEN INDEX / COMMUNITY SUBMISSIONS</span><h1>Put your plugin<br /><em>on the radar.</em></h1><p>Share a public GitHub repository. We&apos;ll verify its metadata, plugin structure, documentation, and duplication status before it enters the index.</p><SubmitForm /></section><aside><span className="kicker">WHAT HAPPENS NEXT</span><ol><li><b>01</b><span><strong>Repository check</strong><small>We verify the URL and fetch GitHub metadata.</small></span></li><li><b>02</b><span><strong>Plugin detection</strong><small>Topics, configuration, and runtime files are inspected.</small></span></li><li><b>03</b><span><strong>Pending review</strong><small>Valid submissions enter the moderation queue.</small></span></li><li><b>04</b><span><strong>Indexed</strong><small>Approved plugins join the next ranking update.</small></span></li></ol><div className="submit-note"><strong>No account required.</strong><p>HarnessRank is an open index. Submission does not guarantee approval or compatibility status.</p></div></aside></main>;
}
