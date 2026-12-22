// "Built before listed": a project renders only if it is shipped or honestly in progress AND has a
// public repo. Plus the redesigned layout (headline instead of summary, Education first) and the
// job-less base résumé. Runs against a fixture master (the example candidate plus test projects).
import { test, after } from 'node:test';
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, writeFileSync, readFileSync, existsSync, rmSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath } from 'node:url';
import YAML from 'yaml';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const tmp = mkdtempSync(join(tmpdir(), 'jobhunt-proj-'));
const master = YAML.parse(readFileSync(join(ROOT, 'resume', 'master.example.yaml'), 'utf8'));
const proj = (id, extra, bulletId) => ({ id, name: id, role: 'Sole author', start: '2026-12', verified: 'test',
  ...extra, bullets: [{ id: bulletId, text: `Built ${id} for the test suite`, tags: ['python'] }] });
master.projects.push(
  proj('proj-draft', { status: 'idea' }, 'pd-1'),
  proj('proj-old', { status: 'retired', repo_url: 'github.com/example/old' }, 'po-1'),
  proj('proj-wip', { status: 'in_progress', repo_url: 'github.com/example/wip' }, 'pw-1'),
);
const masterPath = join(tmp, 'master.yaml');
writeFileSync(masterPath, YAML.stringify(master));

const env = { ...process.env, JOBHUNT_DB: join(tmp, 'jobs.db'), JOBHUNT_MASTER: masterPath };
process.env.JOBHUNT_DB = env.JOBHUNT_DB;
const { open, upsert } = await import('../scripts/lib/db.mjs');
const JOB = { id: 'projtest' + Date.now().toString(16), track: 'internship', title: 'Software Engineer Intern (Summer 2027)',
  company: 'Example Corp', location: 'San Diego, CA', url: 'https://example.com/job', category: 'Software' };
upsert(open(), JOB, 'test');
const appDir = join(ROOT, 'applications', JOB.id);
after(() => { rmSync(tmp, { recursive: true, force: true }); rmSync(appDir, { recursive: true, force: true }); });

const run = (...args) => spawnSync(process.execPath, ['scripts/render-resume.mjs', ...args],
  { cwd: ROOT, env, encoding: 'utf8', timeout: 120000 });
const select = projectPicks => { mkdirSync(appDir, { recursive: true });
  writeFileSync(join(appDir, 'selection.json'), JSON.stringify({ experiencePicks: master.layouts.internship.experience, projectPicks })); };
const chrome = ['/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/usr/bin/google-chrome',
  '/usr/bin/google-chrome-stable', '/usr/bin/chromium'].some(existsSync) || process.env.CHROME_PATH;

test('a project with no public repo cannot be put on a résumé — the build fails and writes nothing', () => {
  rmSync(join(appDir, 'resume.pdf'), { force: true });
  select([{ org: 'Draft', sub: '', bulletIds: ['pd-1'] }]);
  const r = run(JOB.id);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /proj-draft.*(repo_url|not shipped)/);
  assert.equal(existsSync(join(appDir, 'resume.pdf')), false);
});

test('a retired project cannot be put on a résumé', () => {
  select([{ org: 'Old', sub: '', bulletIds: ['po-1'] }]);
  const r = run(JOB.id);
  assert.notEqual(r.status, 0);
  assert.match(r.stderr, /proj-old.*retired/);
});

test('an in-progress project with a repo renders, dated from its start to "Present"', { skip: !chrome && 'no Chrome' }, () => {
  select([{ org: 'WIP', sub: '', dates: 'IGNORED', bulletIds: ['pw-1'] }]);
  const r = run(JOB.id);
  assert.equal(r.status, 0, r.stderr);
  const html = readFileSync(join(appDir, 'resume.html'), 'utf8');
  assert.match(html, /Dec 2026 – Present/);
  assert.doesNotMatch(html, /IGNORED/);
});

test('layout: a one-line headline instead of a summary, then Education → Experience → Projects → Skills', { skip: !chrome && 'no Chrome' }, () => {
  select([{ org: 'WIP', sub: '', bulletIds: ['pw-1'] }]);
  assert.equal(run(JOB.id).status, 0);
  const html = readFileSync(join(appDir, 'resume.html'), 'utf8');
  assert.doesNotMatch(html, /<h2>Summary<\/h2>/);
  const at = h => html.indexOf(`<h2>${h}</h2>`);
  assert.ok(at('Education') > 0 && at('Education') < at('Experience') && at('Experience') < at('Projects') && at('Projects') < at('Skills'));
  // the tailored headline mirrors the job's title, cleaned of term noise, and claims no held title
  const headline = html.match(/<p class="headline">([^<]*)<\/p>/)?.[1] ?? '';
  assert.match(headline, /Software Engineer Intern/);
  assert.doesNotMatch(headline, /Summer 2027/);
});

test('--base builds a résumé with no job: only the résumé files, no cover letter or answers', { skip: !chrome && 'no Chrome' }, () => {
  const out = join(tmp, 'base');
  const r = run('--base', '--out', out);
  assert.equal(r.status, 0, r.stderr);
  for (const f of ['resume.pdf', 'resume.html', 'trace.json']) assert.ok(existsSync(join(out, f)), f);
  for (const f of ['cover.md', 'answers.json', 'apply.url']) assert.equal(existsSync(join(out, f)), false, f);
  const headline = readFileSync(join(out, 'resume.html'), 'utf8').match(/<p class="headline">([^<]*)<\/p>/)?.[1]?.replace(/&amp;/g, '&');
  assert.equal(headline, master.headline_variants.find(h => h.id === 'base').text);
});

test('skills marked list: false (e.g. scaffold-level only) never appear on a résumé', { skip: !chrome && 'no Chrome' }, () => {
  const m = YAML.parse(readFileSync(masterPath, 'utf8'));
  m.skills.languages_programming.push({ id: 'sk-hidden', name: 'Cobolish', level: 'exposure', list: false });
  const p = join(tmp, 'master-hidden.yaml'); writeFileSync(p, YAML.stringify(m));
  const out = join(tmp, 'hidden');
  const r = spawnSync(process.execPath, ['scripts/render-resume.mjs', '--base', '--out', out],
    { cwd: ROOT, env: { ...env, JOBHUNT_MASTER: p }, encoding: 'utf8', timeout: 120000 });
  assert.equal(r.status, 0, r.stderr);
  assert.doesNotMatch(readFileSync(join(out, 'resume.html'), 'utf8'), /Cobolish/);
});

test('a job title containing replacement patterns ($&, $1) renders literally', { skip: !chrome && 'no Chrome' }, () => {
  const { open: openDb, upsert: up } = { open, upsert };
  const id = 'dollar' + Date.now().toString(16);
  up(openDb(), { ...JOB, id, title: 'Data $& Analytics $1 Intern' }, 'test');
  const r = run(id);
  try {
    assert.equal(r.status, 0, r.stderr);
    const html = readFileSync(join(ROOT, 'applications', id, 'resume.html'), 'utf8');
    assert.match(html, /Data \$&amp; Analytics \$1 Intern/);
  } finally { rmSync(join(ROOT, 'applications', id), { recursive: true, force: true }); }
});
