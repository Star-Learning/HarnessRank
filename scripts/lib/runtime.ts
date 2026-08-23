import process from 'node:process';

for (const file of ['.env.local', '.env']) {
  try { process.loadEnvFile(file); } catch { /* Optional local environment file. */ }
}

export function required(name: string) {
  const value = process.env[name];
  if (!value) throw new Error(`Missing required environment variable: ${name}`);
  return value;
}

export const githubToken = () => required('GITHUB_TOKEN');
export const supabaseUrl = () => required('NEXT_PUBLIC_SUPABASE_URL');
export const supabaseKey = () => required('SUPABASE_SERVICE_ROLE_KEY');

const githubHeaders = () => ({
  Accept: 'application/vnd.github+json',
  Authorization: `Bearer ${githubToken()}`,
  'X-GitHub-Api-Version': '2022-11-28',
  'User-Agent': 'HarnessRank-Crawler',
});

async function checkGitHubResponse(response: Response) {
  if (response.ok) return;
  const remaining = response.headers.get('x-ratelimit-remaining');
  const reset = Number(response.headers.get('x-ratelimit-reset') || 0) * 1000;
  if ((response.status === 403 || response.status === 429) && remaining === '0') {
    const seconds = Math.ceil((reset - Date.now()) / 1000);
    throw new Error(`GitHub rate limit exhausted; retry after ${Math.max(1, seconds)} seconds.`);
  }
  throw new Error(`GitHub API failed (${response.status}): ${await response.text()}`);
}

export async function githubJson<T>(path: string): Promise<T> {
  const response = await fetch(`https://api.github.com/${path.replace(/^\//, '')}`, { headers: githubHeaders() });
  await checkGitHubResponse(response);
  return response.json() as Promise<T>;
}

export async function githubText(path: string): Promise<string> {
  const response = await fetch(`https://api.github.com/${path.replace(/^\//, '')}`, { headers: { ...githubHeaders(), Accept: 'application/vnd.github.raw+json' } });
  if (response.status === 404) return '';
  await checkGitHubResponse(response);
  return response.text();
}

export async function githubGraphql<T>(query: string, variables: Record<string, unknown>): Promise<T> {
  const response = await fetch('https://api.github.com/graphql', { method: 'POST', headers: { ...githubHeaders(), 'Content-Type': 'application/json' }, body: JSON.stringify({ query, variables }) });
  await checkGitHubResponse(response);
  const payload = await response.json() as { data?: T; errors?: Array<{ message: string }> };
  if (!payload.data || payload.errors?.length) throw new Error(`GitHub GraphQL failed: ${payload.errors?.map((item) => item.message).join('; ')}`);
  return payload.data;
}

export async function supabase<T>(path: string, init: RequestInit = {}): Promise<T> {
  const key = supabaseKey();
  const response = await fetch(`${supabaseUrl()}/rest/v1/${path}`, {
    ...init,
    headers: { apikey: key, Authorization: `Bearer ${key}`, 'Content-Type': 'application/json', ...(init.headers || {}) },
  });
  if (!response.ok) throw new Error(`Supabase request failed (${response.status}): ${await response.text()}`);
  if (response.status === 204 || response.headers.get('content-length') === '0') return undefined as T;
  return response.json() as Promise<T>;
}

export function upsertHeaders() {
  return { Prefer: 'resolution=merge-duplicates,return=representation' };
}
