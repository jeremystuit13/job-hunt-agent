// The liveness checker fetches URLs that came from third-party job feeds, so it must never be
// steered at this machine or the local network, and must bound time and bytes per page.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import { isPublicAddress, checkUrl, stripTags } from '../scripts/lib/fetch-safe.mjs';

test('private, loopback and link-local addresses are refused', () => {
  for (const a of ['127.0.0.1', '10.1.2.3', '192.168.0.5', '172.16.9.9', '169.254.169.254', '0.0.0.0', '::1', 'fc00::1', 'fe80::1', '::ffff:127.0.0.1'])
    assert.equal(isPublicAddress(a), false, a);
  for (const a of ['8.8.8.8', '151.101.1.69', '2606:4700::6810:84e5']) assert.equal(isPublicAddress(a), true, a);
});

test('only http and https URLs to public hosts pass', async () => {
  await assert.rejects(checkUrl('file:///etc/passwd'), /scheme/);
  await assert.rejects(checkUrl('http://localhost:3000/'), /non-public/);
  await assert.rejects(checkUrl('http://127.0.0.1/'), /non-public/);
  await checkUrl('https://8.8.8.8/');
});

test('tag stripping is linear and drops script and style contents', () => {
  assert.equal(stripTags('<p>a<script>x</script>b<style>y</style>c</p>'), ' a b c ');
  const t = Date.now(); stripTags('<script' + 'a'.repeat(200000)); assert.ok(Date.now() - t < 500, 'must not be quadratic');
});
