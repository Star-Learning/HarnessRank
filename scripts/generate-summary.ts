import { githubText, supabase, upsertHeaders } from './lib/runtime';

type PluginRow = { id: string; repositories: { full_name: string; readme_sha: string | null }; ai_summaries: Array<{ readme_sha: string | null }> };
type Summary = { summary: string; features: string[]; pros: string[]; cons: string[]; target_users: string };

function parseJson(content: string): Summary {
  const cleaned = content.replace(/^```(?:json)?\s*/i, '').replace(/\s*```$/, '');
  const value = JSON.parse(cleaned) as Summary;
  if (!value.summary || !Array.isArray(value.features) || !Array.isArray(value.pros) || !Array.isArray(value.cons) || !value.target_users) throw new Error('DeepSeek returned an incomplete summary.');
  return value;
}

async function main() {
  const apiKey = process.env.DEEPSEEK_API_KEY;
  if (!apiKey) return console.log('AI Summary unavailable: DEEPSEEK_API_KEY is not configured.');
  const baseUrl = (process.env.DEEPSEEK_BASE_URL || 'https://api.deepseek.com').replace(/\/$/, '');
  const model = process.env.DEEPSEEK_MODEL || 'deepseek-chat';
  const plugins = await supabase<PluginRow[]>('plugins?select=id,repositories(full_name,readme_sha),ai_summaries(readme_sha)&status=eq.published');
  const pending = plugins.filter((plugin) => !plugin.ai_summaries[0] || plugin.ai_summaries[0].readme_sha !== plugin.repositories.readme_sha);

  for (const plugin of pending) {
    const encoded = plugin.repositories.full_name.split('/').map(encodeURIComponent).join('/');
    const readme = await githubText(`repos/${encoded}/readme`);
    if (!readme) { console.log(`skipped ${plugin.repositories.full_name}: README missing`); continue; }
    const response = await fetch(`${baseUrl}/chat/completions`, { method: 'POST', headers: { Authorization: `Bearer ${apiKey}`, 'Content-Type': 'application/json' }, body: JSON.stringify({ model, temperature: 0.2, response_format: { type: 'json_object' }, messages: [{ role: 'system', content: 'You analyze open-source plugin READMEs. Return only valid JSON. Do not invent capabilities or installation details.' }, { role: 'user', content: `Summarize this DeepSeek Harness plugin README. Return {"summary":"one sentence purpose","features":["3-6 items"],"target_users":"who benefits","pros":["2-4 evidence-based items"],"cons":["2-4 cautions or limitations"]}. README:\n\n${readme.slice(0, 40_000)}` }] }) });
    if (!response.ok) throw new Error(`DeepSeek request failed (${response.status}): ${await response.text()}`);
    const payload = await response.json() as { choices?: Array<{ message?: { content?: string } }> };
    const summary = parseJson(payload.choices?.[0]?.message?.content || '');
    await supabase('ai_summaries?on_conflict=plugin_id', { method: 'POST', headers: upsertHeaders(), body: JSON.stringify({ plugin_id: plugin.id, ...summary, model, readme_sha: plugin.repositories.readme_sha, generated_at: new Date().toISOString() }) });
    console.log(`summarized ${plugin.repositories.full_name}`);
  }
  console.log(`summary complete: ${pending.length} candidate plugins`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
