// Ranking the résumé project pool (resume/projects-pool.yaml) against real job descriptions.
// Decided 2026-12-20: hybrid score = JD coverage × real-user access × tracks served ÷ build days
// (days through a square root, see perDay).

const escapeRe = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

// Whole-word match. A keyword written with a capital letter ("Go", "Excel", "R") matches only that
// casing, because the lowercase word is ordinary English ("go above and beyond", "excel in a team").
function matcher(kw) {
  const caseSensitive = /[A-Z]/.test(kw);
  const left = /^\w/.test(kw) ? '(?<![\\w])' : '';
  const right = /\w$/.test(kw) ? '(?![\\w])' : '';
  return new RegExp(left + escapeRe(kw) + right, caseSensitive ? '' : 'i');
}

export function keywordHits(text, keywords) {
  return keywords.filter(kw => matcher(kw).test(text));
}

// Words that appear in job descriptions of every kind, so they say nothing about fit. Found on the
// real board (2026-12-20): "research" alone hit 65 of 288 descriptions, "product" 54, "training" 52.
// score.mjs excludes generic tags from its fit score for the same reason.
const GENERIC = new Set(['research', 'product', 'training', 'requirements', 'health', 'privacy',
  'performance', 'collaboration', 'users', 'analysis', 'documentation', 'presentation', 'teamwork',
  'strategy', 'metrics', 'design', 'ux', 'stakeholder', 'reporting', 'evaluation', 'reliability']);

// Jobs that mention at least `minHits` of the (non-generic) keywords — one stray word doesn't make a match.
export function coveredJobs(keywords, jobs, minHits = 2) {
  const res = keywords.filter(k => !GENERIC.has(k.toLowerCase())).map(matcher);
  const out = new Set();
  for (const j of jobs) if (res.filter(r => r.test(j.text)).length >= minHits) out.add(j.id);
  return out;
}

const ALL_TRACKS = 3;
// coverage counts most (it is the evidence employers ask for this), real users next (the research's
// strongest signal), breadth last (one build written up for several tracks).
const W = { coverage: 0.5, access: 0.3, breadth: 0.2 };
const value = (covered, maxCovered, p) =>
  W.coverage * (maxCovered ? covered / maxCovered : 0) + W.access * (p.user_access ?? 0) + W.breadth * (p.tracks.length / ALL_TRACKS);

// Build days count through a square root: a cheaper build wins a tie, but a 1-day project that
// touches few jobs can't outrank a 3-day one that touches many (seen on the real board, 2026-12-20:
// a linear penalty queued a 1-day idea that added 2 new jobs).
const perDay = (v, days) => v / Math.sqrt(days);

export function scoreProjects(pool, jobs, { minHits = 2 } = {}) {
  const withCov = pool.map(p => ({ ...p, covered: coveredJobs(p.jd_keywords, jobs, minHits) }));
  const max = Math.max(1, ...withCov.map(p => p.covered.size));
  return withCov
    .map(p => {
      const v = value(p.covered.size, max, p);
      return { ...p, coverage: p.covered.size, coverage_pct: jobs.length ? p.covered.size / jobs.length : 0, value: v, score: perDay(v, p.effort_days) };
    })
    .sort((a, b) => b.score - a.score);
}

// Greedy build queue: each pick maximizes value from jobs NOT already covered, per (√) build day.
// A project that adds no new jobs is skipped while anything else adds some, and the last slots are
// reserved for tracks still uncovered, so the queue serves every target track.
// Default targets are software and data: the business/consulting track was dropped 2026-12-20
// (no real business client available). Pass `tracks` to target others.
export function pickQueue(scored, jobs, { size = 4, tracks = ['swe', 'data_ai'] } = {}) {
  const max = Math.max(1, ...scored.map(p => p.coverage));
  const union = new Set();
  const queue = [];
  let candidates = [...scored];
  while (queue.length < size && candidates.length) {
    const missing = tracks.filter(t => !queue.some(q => q.tracks.includes(t)));
    const slotsLeft = size - queue.length;
    let pool = slotsLeft <= missing.length ? candidates.filter(p => p.tracks.some(t => missing.includes(t))) : candidates;
    if (!pool.length) pool = candidates;
    const ranked = pool.map(p => {
      const fresh = [...p.covered].filter(id => !union.has(id)).length;
      return { p, fresh, s: perDay(value(fresh, max, p), p.effort_days) };
    });
    // A pick must add a real share of new jobs: at least a quarter of what the best remaining idea adds.
    const bestFresh = Math.max(0, ...ranked.map(r => r.fresh));
    const adding = ranked.filter(r => r.fresh > 0 && r.fresh >= bestFresh / 4);
    const best = (adding.length ? adding : ranked).sort((a, b) => b.s - a.s)[0];
    queue.push({ ...best.p, new_coverage: best.fresh, marginal_score: best.s });
    for (const id of best.p.covered) union.add(id);
    candidates = candidates.filter(p => p.id !== best.p.id);
  }
  return queue;
}
