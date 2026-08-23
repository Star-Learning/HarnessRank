'use client';

import { useState, type FormEvent } from 'react';
import { useLanguage } from '@/components/language-provider';

type FormState = { type: 'idle' | 'loading' | 'success' | 'error'; message: string };

export function SubmitForm() {
  const [url, setUrl] = useState('');
  const [state, setState] = useState<FormState>({ type: 'idle', message: '' });
  const { language } = useLanguage();

  async function submit(event: FormEvent) {
    event.preventDefault();
    setState({ type: 'loading', message: language === 'zh' ? '正在检查仓库…' : 'Checking repository…' });
    try {
      const response = await fetch('/api/submissions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) });
      const data = await response.json() as { message?: string };
      if (!response.ok) throw new Error(data.message || (language === 'zh' ? '提交失败' : 'Submission failed'));
      setState({ type: 'success', message: language === 'zh' ? '插件提交成功。' : data.message || 'Plugin submitted successfully.' });
      setUrl('');
    } catch (error) {
      setState({ type: 'error', message: error instanceof Error ? error.message : (language === 'zh' ? '提交失败' : 'Submission failed') });
    }
  }

  return (
    <form className="submit-form" onSubmit={submit}>
      <label htmlFor="repository-url">{language === 'zh' ? 'GitHub 仓库地址' : 'GitHub Repository URL'}</label>
      <div><input id="repository-url" type="url" required pattern="https://github.com/[^/]+/[^/]+/?" placeholder="https://github.com/user/repository" value={url} onChange={(event) => setUrl(event.target.value)} /><button disabled={state.type === 'loading'} type="submit">{state.type === 'loading' ? (language === 'zh' ? '检查中…' : 'Checking…') : (language === 'zh' ? '提交插件' : 'Submit plugin')} <span>→</span></button></div>
      {state.message && <p className={`form-message ${state.type}`} role="status">{state.message}</p>}
    </form>
  );
}
