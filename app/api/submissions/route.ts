import { NextResponse } from 'next/server';

const githubHeaders = {
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  ...(process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {}),
};

function parseRepositoryUrl(value: unknown) {
  if (typeof value !== 'string') return null;
  try {
    const url = new URL(value.trim());
    const parts = url.pathname.replace(/\.git$/, '').split('/').filter(Boolean);
    if (url.protocol !== 'https:' || url.hostname !== 'github.com' || parts.length !== 2) return null;
    return { owner: parts[0], repo: parts[1], url: `https://github.com/${parts[0]}/${parts[1]}` };
  } catch {
    return null;
  }
}

export async function POST(request: Request) {
  let body: unknown;
  try { body = await request.json(); } catch { return NextResponse.json({ message: 'Send a valid JSON request.' }, { status: 400 }); }
  const parsed = parseRepositoryUrl((body as { url?: unknown })?.url);
  if (!parsed) return NextResponse.json({ message: 'Enter a public GitHub repository URL.' }, { status: 400 });

  const repoResponse = await fetch(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}`, { headers: githubHeaders });
  if (repoResponse.status === 404) return NextResponse.json({ message: 'GitHub repository not found or not public.' }, { status: 404 });
  if (!repoResponse.ok) return NextResponse.json({ message: 'GitHub could not verify this repository. Try again shortly.' }, { status: 502 });
  const repository = await repoResponse.json() as { id: number; full_name: string; private: boolean; topics?: string[] };
  if (repository.private) return NextResponse.json({ message: 'HarnessRank only accepts public repositories.' }, { status: 400 });

  const contentChecks = await Promise.all(['package.json', 'dsh.bundle.patch'].map(async (path) => {
    const response = await fetch(`https://api.github.com/repos/${parsed.owner}/${parsed.repo}/contents/${path}`, { headers: githubHeaders });
    return response.ok;
  }));
  const hasTopic = repository.topics?.includes('dsh-plugin') || false;
  const hasPluginFile = contentChecks.some(Boolean);
  if (!hasTopic && !hasPluginFile) return NextResponse.json({ message: 'No dsh-plugin topic or recognized Harness plugin file was found.' }, { status: 422 });

  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!supabaseUrl || !serviceKey) {
    return NextResponse.json({ message: 'Repository validated. Database storage is not configured in this preview, so the submission was not saved.' });
  }

  const headers = { apikey: serviceKey, Authorization: `Bearer ${serviceKey}`, 'Content-Type': 'application/json' };
  const duplicate = await fetch(`${supabaseUrl}/rest/v1/repositories?github_id=eq.${repository.id}&select=id`, { headers });
  const existing = duplicate.ok ? await duplicate.json() as Array<{ id: string }> : [];
  if (existing.length > 0) return NextResponse.json({ message: 'This repository is already in the HarnessRank index.' }, { status: 409 });

  const save = await fetch(`${supabaseUrl}/rest/v1/submissions`, {
    method: 'POST', headers: { ...headers, Prefer: 'return=minimal' },
    body: JSON.stringify({ repository_url: parsed.url, github_id: repository.id, full_name: repository.full_name, status: 'pending' }),
  });
  if (!save.ok) return NextResponse.json({ message: 'The repository passed validation, but the submission could not be saved.' }, { status: 502 });
  return NextResponse.json({ message: 'Plugin submitted successfully. It is now pending review.' }, { status: 201 });
}
