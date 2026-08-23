'use client';

import { useState } from 'react';

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  async function copy() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }
  return <div className="install-command"><code>{command}</code><button onClick={copy} type="button">{copied ? 'Copied' : 'Copy'}</button></div>;
}
