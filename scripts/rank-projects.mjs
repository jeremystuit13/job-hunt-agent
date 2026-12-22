#!/usr/bin/env node
// Ranks resume/projects-pool.yaml against the open INTERNSHIPS on the board that carry a full job
// description, and picks the build queue. Read-only: prints a table and writes data/project-ranking.json.
// Usage: node scripts/rank-projects.mjs [--size 4] [--min-hits 2]
import { readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import YAML from 'yaml';
import { open, ROOT } from './lib/db.mjs';
import { scoreProjects, pickQueue } from './lib/rank.mjs';

const arg = (name, dflt) => { const i = process.argv.indexOf(name); return i > 0 ? +process.argv[i + 1] : dflt; };
const SIZE = arg('--size', 4), MIN_HITS = arg('--min-hits', 2);

const pool = YAML.parse(readFileSync(join(ROOT, 'resume', 'projects-pool.yaml'), 'utf8')).projects
  .filter(p => !p.multiplier && p.status !== 'retired');
const jobs = open().prepare(`SELECT id, title, company, description FROM jobs
  WHERE track = 'internship' AND closed_at IS NULL AND status != 'gated' AND length(description) > 400`).all()
  .map(j => ({ ...j, text: `${j.title}\n${j.description}` }));
if (!jobs.length) throw new Error('no open jobs with descriptions in data/jobs.db — run the sweep first');

const scored = scoreProjects(pool, jobs, { minHits: MIN_HITS });
const queue = pickQueue(scored, jobs, { size: SIZE });
const byId = new Map(jobs.map(j => [j.id, j]));
const pct = x => `${(100 * x).toFixed(0)}%`;

console.log(`${pool.length} ideas ranked against ${jobs.length} open jobs with full descriptions (a match needs ≥${MIN_HITS} keywords)\n`);
console.log('rank  score  jobs matched   tracks              users  days  id');
scored.forEach((p, i) => console.log(
  `${String(i + 1).padStart(4)}  ${p.score.toFixed(3)}  ${String(p.coverage).padStart(4)} (${pct(p.coverage_pct).padStart(3)})   ${p.tracks.join(',').padEnd(18)}  ${String(p.user_access).padEnd(5)}  ${p.effort_days}     ${p.id}`));

console.log(`\nBuild queue (each pick adds the most new job coverage per build day; every track covered):`);
queue.forEach((q, i) => {
  const sample = [...q.covered].slice(0, 3).map(id => `${byId.get(id).company} — ${byId.get(id).title}`);
  console.log(`  ${i + 1}. ${q.name}  [${q.id}]  +${q.new_coverage} new jobs, ${q.coverage} total, ${q.effort_days} days, tracks ${q.tracks.join('/')}`);
  sample.forEach(s => console.log(`       e.g. ${s}`));
});

writeFileSync(join(ROOT, 'data', 'project-ranking.json'), JSON.stringify({
  generated_at: new Date().toISOString(), jobs_with_descriptions: jobs.length, min_hits: MIN_HITS,
  ranking: scored.map(({ covered, ...p }) => ({ ...p, matched_job_ids: [...covered] })),
  queue: queue.map(({ covered, ...q }) => ({ id: q.id, name: q.name, new_coverage: q.new_coverage, coverage: q.coverage })),
}, null, 2));
