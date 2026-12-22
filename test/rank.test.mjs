// Ranking the project pool: which ideas to build first. Behavior that matters: keywords match whole
// words (and case where it disambiguates), coverage counts a job only with enough matching keywords,
// and the build queue rewards new coverage per build day while covering every track.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { keywordHits, coveredJobs, scoreProjects, pickQueue } from '../scripts/lib/rank.mjs';

test('keywords match whole words, case-insensitively', () => {
  assert.deepEqual(keywordHits('We use React and Node.js', ['react', 'node', 'reactive']), ['react', 'node']);
  assert.deepEqual(keywordHits('Familiar with CI/CD and C++', ['ci/cd', 'c++']), ['ci/cd', 'c++']);
});

test('a keyword written with capitals matches case-sensitively (Go the language, not "go above")', () => {
  assert.deepEqual(keywordHits('You will go above and beyond', ['Go']), []);
  assert.deepEqual(keywordHits('Services written in Go and Python', ['Go']), ['Go']);
  assert.deepEqual(keywordHits('excel in a fast-paced team', ['Excel']), []);
});

test('a job counts as covered only when it mentions enough of the project keywords', () => {
  const jobs = [
    { id: 'a', text: 'python and sql and dashboards' },
    { id: 'b', text: 'python only' },
  ];
  assert.deepEqual([...coveredJobs(['python', 'sql', 'dashboard'], jobs, 2)], ['a']);
});

const P = (id, tracks, access, effort, kws) => ({ id, tracks, user_access: access, effort_days: effort, jd_keywords: kws });
const JOBS = [
  { id: 1, text: 'react typescript node' }, { id: 2, text: 'react typescript' },
  { id: 3, text: 'python sql forecasting' }, { id: 4, text: 'python sql' },
  { id: 5, text: 'excel kpi stakeholder' },
];

test('score rises with coverage, real-user access and tracks served, and falls with build days', () => {
  const [fast, slow] = scoreProjects([
    P('fast', ['swe'], 1, 1, ['react', 'typescript']),
    P('slow', ['swe'], 1, 3, ['react', 'typescript']),
  ], JOBS, { minHits: 2 });
  assert.ok(fast.score > slow.score);
  const [users, none] = scoreProjects([
    P('users', ['swe'], 1, 2, ['react', 'typescript']),
    P('none', ['swe'], 0, 2, ['react', 'typescript']),
  ], JOBS, { minHits: 2 });
  assert.ok(users.score > none.score);
});

test('the queue prefers new coverage over a near-duplicate and covers every track', () => {
  const pool = [
    P('web1', ['swe'], 1, 2, ['react', 'typescript']),
    P('web2', ['swe'], 1, 2, ['react', 'typescript', 'node']),   // same jobs as web1
    P('data', ['data_ai'], 1, 2, ['python', 'sql']),
    P('biz', ['business'], 0, 2, ['Excel', 'kpi', 'stakeholder']),
  ];
  const scored = scoreProjects(pool, JOBS, { minHits: 2 });
  const queue = pickQueue(scored, JOBS, { size: 3, tracks: ['swe', 'data_ai', 'business'], minHits: 2 });
  const ids = queue.map(q => q.id);
  assert.equal(ids.length, 3);
  assert.ok(!(ids.includes('web1') && ids.includes('web2')), 'two projects covering the same jobs');
  for (const t of ['swe', 'data_ai', 'business']) assert.ok(queue.some(q => q.tracks.includes(t)), `track ${t} missing`);
});

test('generic words (research, product, training, users…) never count toward coverage', () => {
  const jobs = [{ id: 'g', text: 'Join our research team to improve product training for users' }];
  assert.equal(coveredJobs(['research', 'product', 'training', 'users'], jobs, 2).size, 0);
  assert.equal(coveredJobs(['research', 'python', 'sql'], [{ id: 'p', text: 'research with python and sql' }], 2).size, 1);
});

test('a cheap project that adds almost no new jobs does not take a queue slot from one that adds many', () => {
  const jobs = Array.from({ length: 12 }, (_, i) => ({ id: i, text: i < 10 ? 'python sql pandas' : 'react typescript' }));
  const pool = [
    P('big', ['data_ai'], 1, 3, ['python', 'sql', 'pandas']),        // 10 jobs, 3 days
    P('tiny', ['swe'], 1, 1, ['react', 'typescript']),               // 2 jobs, 1 day
  ];
  const queue = pickQueue(scoreProjects(pool, jobs, { minHits: 2 }), jobs, { size: 1, tracks: [] });
  assert.equal(queue[0].id, 'big');
});

test('by default the queue targets software and data only — a weak business project is not forced in', () => {
  const pool = [
    P('web', ['swe'], 1, 2, ['react', 'typescript']),
    P('data', ['data_ai'], 1, 2, ['python', 'sql']),
    P('web2', ['swe'], 1, 2, ['node', 'typescript', 'react']),
    P('biz', ['business'], 0, 3, ['Excel', 'kpi', 'stakeholder']),
  ];
  const jobs = [...JOBS, { id: 6, text: 'node typescript backend' }];
  const ids = pickQueue(scoreProjects(pool, jobs, { minHits: 2 }), jobs, { size: 3 }).map(q => q.id);
  assert.ok(!ids.includes('biz'), `business project was forced in: ${ids}`);
});
