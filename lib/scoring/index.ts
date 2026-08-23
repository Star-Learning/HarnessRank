export type ScoreInput = {
  growth7dRate: number;
  growth30dRate: number;
  daysSinceLastCommit: number;
  commits30d: number;
  releases90d: number;
  compatibility: 'passed' | 'previous' | 'unknown' | 'failed';
  documentationSections: number;
  forks: number;
  contributors: number;
  openIssues: number;
  completenessChecks: number;
  securityChecks: number;
  pluginAgeDays: number;
};

const clamp = (value: number) => Math.max(0, Math.min(100, value));
const logScale = (value: number, ceiling: number) => clamp((Math.log1p(Math.max(0, value)) / Math.log1p(ceiling)) * 100);

export function calculateScore(input: ScoreInput) {
  const growth = clamp(.6 * Math.min(input.growth7dRate * 3, 100) + .4 * Math.min(input.growth30dRate, 100));
  const recency = clamp(100 - input.daysSinceLastCommit * 3.5);
  const activity = clamp(.55 * recency + .3 * logScale(input.commits30d, 50) + .15 * Math.min(input.releases90d * 34, 100));
  const compatibilityMap = { passed: 100, previous: 70, unknown: 40, failed: 0 } as const;
  const compatibility = compatibilityMap[input.compatibility];
  const documentation = clamp((input.documentationSections / 6) * 100);
  const community = clamp(.45 * logScale(input.forks, 500) + .35 * logScale(input.contributors, 100) + .2 * logScale(input.openIssues, 100));
  const completeness = clamp((input.completenessChecks / 5) * 100);
  const security = clamp((input.securityChecks / 3) * 100);
  const harnessScore = Math.round(growth * .25 + activity * .2 + compatibility * .2 + documentation * .1 + community * .1 + completeness * .1 + security * .05);
  const freshness = clamp(100 - input.pluginAgeDays / 3.65);
  const momentum = Math.round(growth * .35 + activity * .2 + compatibility * .2 + community * .15 + freshness * .1);

  return { harnessScore, momentum, components: { growth, activity, compatibility, documentation, community, completeness, security, freshness } };
}
