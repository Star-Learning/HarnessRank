import { calculateScore, type ScoreInput } from '../lib/scoring/index';
import { supabase } from './lib/runtime';

type PluginRow = { id: string; compatibility_status: ScoreInput['compatibility']; score_inputs: ScoreInput; repositories: { stars: number } };
type Snapshot = { date: string; stars: number };

function dateDaysAgo(days: number) { return new Date(Date.now() - days * 86_400_000).toISOString().slice(0, 10); }
function growth(current: number, previous: number | undefined) { return previous === undefined ? 0 : ((current - previous) / Math.max(1, previous)) * 100; }

async function main() {
  const plugins = await supabase<PluginRow[]>('plugins?select=id,compatibility_status,score_inputs,repositories(stars)&status=eq.published');
  for (const plugin of plugins) {
    const snapshots = await supabase<Snapshot[]>(`snapshots?plugin_id=eq.${plugin.id}&date=gte.${dateDaysAgo(35)}&select=date,stars&order=date.asc`);
    const atOrBefore = (days: number) => [...snapshots].reverse().find((item) => item.date <= dateDaysAgo(days))?.stars;
    const growth7d = growth(plugin.repositories.stars, atOrBefore(7));
    const growth30d = growth(plugin.repositories.stars, atOrBefore(30));
    const input: ScoreInput = { ...plugin.score_inputs, growth7dRate: growth7d, growth30dRate: growth30d, compatibility: plugin.compatibility_status };
    const score = calculateScore(input);
    await supabase(`plugins?id=eq.${plugin.id}`, { method: 'PATCH', headers: { Prefer: 'return=minimal' }, body: JSON.stringify({ growth_7d: growth7d.toFixed(2), growth_30d: growth30d.toFixed(2), harness_score: score.harnessScore, momentum_score: score.momentum, score_inputs: input }) });
    console.log(`ranked ${plugin.id} score=${score.harnessScore} momentum=${score.momentum}`);
  }
  console.log(`ranking complete: ${plugins.length} plugins`);
}

main().catch((error) => { console.error(error); process.exitCode = 1; });
