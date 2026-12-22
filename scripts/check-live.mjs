// Liveness check: visits every open, in-scope job's apply link and classifies it as
// live / expired / unknown, because a source can keep listing a posting the employer already closed.
// Usage: node scripts/check-live.mjs [--limit N]   → writes data/liveness.json, prints a summary.
// Read-only unless --apply, which gates expired jobs and records dead links so score.mjs keeps them gated.
import { writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { open as openDb } from './lib/db.mjs';
import { safeGet, stripTags } from './lib/fetch-safe.mjs';
import { isStaleAd, STALE_AD_DAYS } from './lib/derive.mjs';

const ROOT = new URL('..', import.meta.url).pathname;
const args = process.argv.slice(2);
const LIMIT = args.includes('--limit') ? +args[args.indexOf('--limit') + 1] : Infinity;
const APPLY = args.includes('--apply');
const CONCURRENCY = 8, TIMEOUT_MS = 20000;
const UA = 'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36';

// Phrases employers' pages use once a posting is gone. Matched against the visible-text-ish body.
const CLOSED = /(no longer (accepting|available|open|active|posted)|position has been (filled|closed)|(?<!until the )position is (now )?(filled|closed)|job (posting )?(has )?(expired|closed)|this (job|position|posting|role|requisition) (is|has been) (no longer|closed|filled|removed)|job (is )?not found|posting (is )?(closed|unavailable)|page you('| a)re looking for (can('|no)t be found|doesn't exist)|the job you are looking for|job has been removed|vacancy (has )?(expired|closed)|sorry, this job)/i;

const db = openDb();
const jobs = db.prepare(`select id, track, title, company, url, sources, posted_at from jobs
  where closed_at is null and status != 'gated' and url is not null order by score desc`).all().slice(0, LIMIT);

const withTimeout = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);
// Every fetch goes through safeGet: public http(s) hosts only, each redirect re-checked, one deadline
// for headers and body, at most 1 MB read. `ok`/`json()` keep the call sites below unchanged.
// Pages are capped at 1 MB; whole-board JSON APIs (Ashby lists every posting) can be far larger.
async function get(url, { headers, maxBytes = 1_000_000 } = {}) {
  const r = await safeGet(url, { headers: headers ?? { 'user-agent': UA, accept: 'text/html,application/json' }, timeoutMs: TIMEOUT_MS, maxBytes });
  return { ...r, ok: r.status >= 200 && r.status < 300, json: async () => JSON.parse(r.text) };
}

// ATS-specific checks are exact; the generic page check is a heuristic.
const ashbyBoards = new Map();
async function ashbyLive(org, id) {
  if (!ashbyBoards.has(org)) ashbyBoards.set(org, (async () => {
    const r = await get(`https://api.ashbyhq.com/posting-api/job-board/${org}`, { maxBytes: 50_000_000 });
    if (!r.ok) return null;
    return new Set(((await r.json()).jobs ?? []).map(j => j.id));
  })());
  const ids = await ashbyBoards.get(org);
  return ids ? ids.has(id) : undefined;
}

async function check(job) {
  const u = new URL(job.url);
  // Ashby job pages are a JS app (always 200) — ask its public API instead.
  const ash = u.host === 'jobs.ashbyhq.com' && u.pathname.match(/^\/([^/]+)\/([0-9a-f-]{36})/i);
  if (ash) {
    const live = await ashbyLive(ash[1], ash[2]);
    if (live === undefined) return { state: 'unknown', why: 'ashby board api failed' };
    return live ? { state: 'live', why: 'in ashby board' } : { state: 'expired', why: 'not in ashby board' };
  }
  // Greenhouse job pages often 403 automated requests; its public board API 404s removed postings.
  const gh = /greenhouse\.io$/.test(u.host) && u.pathname.match(/^\/([^/]+)\/jobs\/(\d+)/);
  const ghId = u.searchParams.get('gh_jid');
  if (gh || (ghId && u.searchParams.get('for'))) {
    const [token, id] = gh ? [gh[1], gh[2]] : [u.searchParams.get('for'), ghId];
    const r = await get(`https://boards-api.greenhouse.io/v1/boards/${token}/jobs/${id}`, { headers: { 'user-agent': UA, accept: 'application/json' } });
    if (r.status === 404) return { state: 'expired', why: 'greenhouse api 404' };
    if (r.ok) return { state: 'live', why: 'greenhouse api 200' };
    return { state: 'unknown', why: `greenhouse api ${r.status}` };
  }
  // Aggregator ads (Adzuna, Google for Jobs) keep their pages up after the employer closes them, so
  // the page proves nothing; an ad still in the feed but more than 6 months old is treated as stale.
  if (isStaleAd(job)) return { state: 'expired', why: `stale: posted ${job.posted_at.slice(0, 10)}, >${STALE_AD_DAYS} days` };
  if (u.host.endsWith('adzuna.com')) return { state: 'live', why: 'in adzuna feed (page not checkable)' };
  // Workday pages are a JS app too; its JSON endpoint 404s for removed postings.
  const wd = u.host.match(/^([^.]+)\.wd\d+\.myworkdayjobs\.com$/) && u.pathname.match(/^\/(?:[a-z]{2}-[A-Z]{2}\/)?([^/]+)\/(job\/.+)$/);
  if (wd) {
    const tenant = u.host.split('.')[0];
    const r = await get(`https://${u.host}/wday/cxs/${tenant}/${wd[1]}/${wd[2]}`, { headers: { 'user-agent': UA, accept: 'application/json' } });
    if (r.status === 404 || r.status === 410) return { state: 'expired', why: `workday ${r.status}` };
    if (r.ok) return { state: 'live', why: 'workday 200' };
    return { state: 'unknown', why: `workday ${r.status}` };
  }
  const r = await get(job.url);
  if (r.status === 404 || r.status === 410) return { state: 'expired', why: `http ${r.status}` };
  if (r.status === 401 || r.status === 403 || r.status === 429 || r.status >= 500) return { state: 'unknown', why: `http ${r.status} (blocked or down)` };
  const final = r.url;
  // Greenhouse sends closed postings back to the board root with ?error=true.
  if (/greenhouse\.io/.test(final) && /[?&]error=true/.test(final)) return { state: 'expired', why: 'greenhouse error redirect' };
  const body = stripTags(r.text).replace(/\s+/g, ' ');
  const m = body.match(CLOSED);
  if (m) return { state: 'expired', why: `page says "${m[0]}"` };
  return { state: 'live', why: `http ${r.status}` };
}

const results = []; let i = 0, done = 0;
async function worker() {
  while (i < jobs.length) {
    const job = jobs[i++];
    let res;
    try { res = await withTimeout(check(job), TIMEOUT_MS + 5000); }
    catch (e) { res = { state: 'unknown', why: e.name === 'AbortError' ? 'timeout' : String(e.message).slice(0, 60) }; }
    results.push({ ...job, ...res });
    if (++done % 100 === 0) process.stderr.write(`  checked ${done}/${jobs.length}\n`);
  }
}
await Promise.all(Array.from({ length: CONCURRENCY }, worker));

writeFileSync(join(ROOT, 'data', 'liveness.json'), JSON.stringify(results, null, 1));
const by = s => results.filter(r => r.state === s);
const host = r => { try { return new URL(r.url).host; } catch { return '?'; } };
console.log(`checked ${results.length}: live ${by('live').length} · expired ${by('expired').length} · unknown ${by('unknown').length}`);
const tally = (rows) => Object.entries(rows.reduce((a, r) => (a[host(r)] = (a[host(r)] ?? 0) + 1, a), {})).sort((a, b) => b[1] - a[1]).slice(0, 10);
console.log('expired by host:', tally(by('expired')));
console.log('unknown by host:', tally(by('unknown')));
console.log('expired reasons:', Object.entries(by('expired').reduce((a, r) => { const k = r.why.replace(/".*"/, '"…"'); a[k] = (a[k] ?? 0) + 1; return a; }, {})));

if (APPLY) {
  const now = new Date().toISOString();
  // Stale ads are re-derived by score.mjs every run; only real dead links need remembering.
  db.exec(`CREATE TABLE IF NOT EXISTS dead_links (id TEXT PRIMARY KEY, why TEXT, checked_at TEXT)`);
  const dead = db.prepare(`INSERT OR REPLACE INTO dead_links (id, why, checked_at) VALUES (?, ?, ?)`);
  const gate = db.prepare(`UPDATE jobs SET status = 'gated', score = NULL, rationale = ? WHERE id = ? AND status IN ('new','gated')`);
  for (const r of by('expired')) {
    if (!r.why.startsWith('stale')) dead.run(r.id, r.why, now);
    gate.run(`Posting closed (${r.why}).`, r.id);
  }
  console.log(`gated ${by('expired').length} expired jobs (${by('expired').filter(r => !r.why.startsWith('stale')).length} recorded as dead links)`);
}
