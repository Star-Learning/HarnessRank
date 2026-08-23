'use client';

import { useState } from 'react';
import { useLanguage } from '@/components/language-provider';

export function CopyCommand({ command }: { command: string }) {
  const [copied, setCopied] = useState(false);
  const { language } = useLanguage();
  async function copy() {
    await navigator.clipboard.writeText(command);
    setCopied(true);
    setTimeout(() => setCopied(false), 1500);
  }
  return <div className="install-command"><code>{command}</code><button onClick={copy} type="button">{copied ? (language === 'zh' ? '已复制' : 'Copied') : (language === 'zh' ? '复制' : 'Copy')}</button></div>;
}
