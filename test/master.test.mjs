// A composite bullet merges two or more verified bullets into one line (for compact layouts).
// It is only honest if it says nothing its parts don't: every part must exist, and every number in
// the composite must already appear somewhere in a part's text or variants. Runs against the
// configured master.yaml (the fictional example candidate on a fresh clone).
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { loadMaster } from '../scripts/lib/config.mjs';

const master = loadMaster();
const bullets = [];
(function walk(o) {
  if (Array.isArray(o)) return o.forEach(walk);
  if (o && typeof o === 'object') {
    if (Array.isArray(o.bullets)) bullets.push(...o.bullets);
    for (const v of Object.values(o)) walk(v);
  }
})(master);
const byId = new Map(bullets.map(b => [b.id, b]));
const composites = bullets.filter(b => b.composed_of);

// "2,116" / "$464K" / "5,000+" / "14" → "2116" / "464k" / "5000" / "14"
const numbers = s => (String(s).match(/\d[\d,.]*\s*[kKmM]?/g) ?? []).map(n => n.replace(/[,\s]/g, '').replace(/\.$/, '').toLowerCase());
const allText = b => [b.text, ...Object.values(b.variants ?? {})].join(' ');

test('the configured master has at least one composite bullet to check', () => {
  assert.ok(composites.length > 0, 'add a composed_of bullet so this guard is exercised');
});

for (const c of composites) {
  test(`composite ${c.id}: every part exists`, () => {
    assert.ok(Array.isArray(c.composed_of) && c.composed_of.length >= 2, 'composed_of lists 2+ bullet ids');
    for (const id of c.composed_of) {
      assert.ok(byId.has(id), `part "${id}" is not a bullet in master.yaml`);
      assert.ok(!byId.get(id).composed_of, `part "${id}" is itself a composite`);
    }
  });

  test(`composite ${c.id}: introduces no number its parts don't contain`, () => {
    const source = new Set(c.composed_of.flatMap(id => numbers(allText(byId.get(id)))));
    for (const n of numbers(allText(c))) assert.ok(source.has(n), `"${n}" in ${c.id} appears in none of ${c.composed_of.join(', ')}`);
  });
}
