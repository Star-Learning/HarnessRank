'use client';

import { useState, type FormEvent } from 'react';

type FormState = { type: 'idle' | 'loading' | 'success' | 'error'; message: string };

export function SubmitForm() {
  const [url, setUrl] = useState('');
  const [state, setState] = useState<FormState>({ type: 'idle', message: '' });

  async function submit(event: FormEvent) {
    event.preventDefault();
    setState({ type: 'loading', message: 'Checking repository…' });
    try {
      const response = await fetch('/api/submissions', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ url }) });
      const data = await response.json() as { message?: string };
      if (!response.ok) throw new Error(data.message || 'Submission failed');
      setState({ type: 'success', message: data.message || 'Plugin submitted successfully.' });
      setUrl('');
    } catch (error) {
      setState({ type: 'error', message: error instanceof Error ? error.message : 'Submission failed' });
    }
  }

  return (
    <form className="submit-form" onSubmit={submit}>
      <label htmlFor="repository-url">GitHub Repository URL</label>
      <div><input id="repository-url" type="url" required pattern="https://github.com/[^/]+/[^/]+/?" placeholder="https://github.com/user/repository" value={url} onChange={(event) => setUrl(event.target.value)} /><button disabled={state.type === 'loading'} type="submit">{state.type === 'loading' ? 'Checking…' : 'Submit plugin'} <span>→</span></button></div>
      {state.message && <p className={`form-message ${state.type}`} role="status">{state.message}</p>}
    </form>
  );
}
