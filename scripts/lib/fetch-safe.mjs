// Fetching URLs that came from third-party job feeds (scripts/check-live.mjs). Such a URL must
// never reach this machine or the local network (a feed could point at localhost services), and
// one slow or huge page must not stall the run: time and bytes are capped for the whole response.
import { lookup } from 'node:dns/promises';
import { isIP } from 'node:net';

const V4_PRIVATE = [
  [0x00000000, 8], [0x0a000000, 8], [0x64400000, 10], [0x7f000000, 8], [0xa9fe0000, 16],
  [0xac100000, 12], [0xc0000000, 24], [0xc0a80000, 16], [0xc6120000, 15], [0xe0000000, 3],
];
const v4ToInt = a => a.split('.').reduce((n, o) => (n * 256) + Number(o), 0);

export function isPublicAddress(addr) {
  const mapped = addr.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
  if (mapped) return isPublicAddress(mapped[1]);
  if (isIP(addr) === 4) {
    const n = v4ToInt(addr);
    return !V4_PRIVATE.some(([base, bits]) => (n >>> (32 - bits)) === (base >>> (32 - bits)));
  }
  if (isIP(addr) === 6) {
    const a = addr.toLowerCase();
    return !(a === '::' || a === '::1' || /^f[cd]/.test(a) || /^fe[89ab]/.test(a) || /^ff/.test(a));
  }
  return false;
}

// Throws unless the URL is http(s) and every address its host resolves to is public.
export async function checkUrl(url) {
  const u = new URL(url);
  if (u.protocol !== 'http:' && u.protocol !== 'https:') throw new Error(`refused scheme ${u.protocol}`);
  const host = u.hostname.replace(/^\[|\]$/g, '');
  const addrs = isIP(host) ? [host] : (await lookup(host, { all: true })).map(r => r.address);
  if (!addrs.length || !addrs.every(isPublicAddress)) throw new Error(`refused non-public host ${host}`);
  return u;
}

// GET with redirects followed by hand (each hop re-checked), one deadline covering headers AND body,
// and a hard cap on bytes read. Returns { status, url, text }.
// Residual risk, accepted: DNS could change between checkUrl and the connection (rebinding); the
// targets are job-posting links and the requests are unauthenticated GETs.
export async function safeGet(url, { headers = {}, timeoutMs = 20000, maxBytes = 1_000_000, maxHops = 5 } = {}) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    let current = url;
    for (let hop = 0; hop <= maxHops; hop++) {
      await checkUrl(current);
      const r = await fetch(current, { redirect: 'manual', signal: ctl.signal, headers });
      if (r.status >= 300 && r.status < 400 && r.headers.get('location')) {
        current = new URL(r.headers.get('location'), current).href;
        await r.body?.cancel();
        continue;
      }
      let text = '', bytes = 0;
      const decoder = new TextDecoder();
      for await (const chunk of r.body ?? []) {
        bytes += chunk.byteLength;
        text += decoder.decode(chunk, { stream: true });
        if (bytes >= maxBytes) { ctl.abort(); break; }
      }
      return { status: r.status, url: current, text };
    }
    throw new Error(`more than ${maxHops} redirects`);
  } finally { clearTimeout(timer); }
}

// Linear scan: drops <script>/<style> blocks and all tags, leaving text separated by spaces.
export function stripTags(html) {
  let out = '', i = 0;
  const lower = html.toLowerCase();
  while (i < html.length) {
    const lt = html.indexOf('<', i);
    if (lt === -1) { out += html.slice(i); break; }
    out += html.slice(i, lt);
    const block = lower.startsWith('<script', lt) ? '</script>' : lower.startsWith('<style', lt) ? '</style>' : null;
    if (block) {
      const end = lower.indexOf(block, lt);
      i = end === -1 ? html.length : end + block.length;
    } else {
      const gt = html.indexOf('>', lt);
      i = gt === -1 ? html.length : gt + 1;
    }
    out += ' ';
  }
  return out;
}
