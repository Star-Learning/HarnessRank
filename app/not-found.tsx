import Link from 'next/link';

export default function NotFound() {
  return <main className="not-found"><span className="kicker">404 / NO SIGNAL</span><h1>Plugin not found.</h1><p>The record may have moved or left the index.</p><Link className="primary-button" href="/ranking">Return to ranking <span>→</span></Link></main>;
}
