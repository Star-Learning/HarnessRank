import { supabase, upsertHeaders } from './lib/runtime';

type Row = { id: string; harness_score: number; momentum_score: number; repositories: { stars: number; forks: number; open_issues: number } };

async function main() {
  const plugins = await supabase<Row[]>('plugins?select=id,harness_score,momentum_score,repositories(stars,forks,open_issues)&status=eq.published');
  const date = new Date().toISOString().slice(0, 10);
  if (plugins.length === 0) return console.log('No published plugins to snapshot.');
  const rows = plugins.map((plugin) => ({ plugin_id: plugin.id, date, stars: plugin.repositories.stars, forks: plugin.repositories.forks, issues: plugin.repositories.open_issues, harness_score: plugin.harness_score, momentum_score: plugin.momentum_score }));
  await supabase('snapshots?on_conflict=plugin_id,date', { method: 'POST', headers: { ...upsertHeaders(), Prefer: 'resolution=merge-duplicates,return=minimal' }, body: JSON.stringify(rows) });
  console.log(`snapshot complete: ${rows.length} plugins for ${date}`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
