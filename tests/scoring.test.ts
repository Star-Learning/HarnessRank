import assert from 'node:assert/strict';
import test from 'node:test';
import { calculateScore, type ScoreInput } from '../lib/scoring/index';

const healthy: ScoreInput = { growth7dRate: 20, growth30dRate: 60, daysSinceLastCommit: 1, commits30d: 30, releases90d: 2, compatibility: 'passed', documentationSections: 6, forks: 120, contributors: 20, openIssues: 15, completenessChecks: 5, securityChecks: 3, pluginAgeDays: 60 };

test('scores stay inside the public 0-100 range', () => {
  const result = calculateScore(healthy);
  assert.ok(result.harnessScore >= 0 && result.harnessScore <= 100);
  assert.ok(result.momentum >= 0 && result.momentum <= 100);
});

test('latest-version failure materially lowers score and momentum', () => {
  const passed = calculateScore(healthy);
  const failed = calculateScore({ ...healthy, compatibility: 'failed' });
  assert.ok(passed.harnessScore - failed.harnessScore >= 20);
  assert.ok(passed.momentum - failed.momentum >= 20);
});

test('fast young plugins outrank stagnant old plugins on momentum', () => {
  const fast = calculateScore({ ...healthy, growth7dRate: 80, growth30dRate: 100, pluginAgeDays: 14 });
  const stagnant = calculateScore({ ...healthy, growth7dRate: 0, growth30dRate: 0, pluginAgeDays: 900 });
  assert.ok(fast.momentum > stagnant.momentum);
});
