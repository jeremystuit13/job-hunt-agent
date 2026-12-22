// Fetching URLs that came from third-party job feeds (scripts/check-live.mjs). Such a URL must
// never reach this machine or the local network (a feed could point at localhost services), and
// one slow or huge page must not stall the run: time and bytes are capped for the whole response.
import { lookup } from 'node:dns/promises';
import { lookup as lookupCb } from 'node:dns';
import { isIP, BlockList } from 'node:net';
import { Agent, fetch as undiciFetch } from 'undici';

// Numeric classification (a string regex missed "::ffff:7f00:1", the form URL parsing produces).
// IPv4: every non-global range. IPv6: only global unicast 2000::/3 counts as public, minus 6to4
// (2002::/16) and NAT64 (64:ff9b::/96), which embed IPv4 addresses; IPv4-mapped (::ffff:0:0/96)
// is decoded and judged as IPv4.
const V4_BLOCK = new BlockList();
for (const [net, bits] of [['0.0.0.0', 8], ['10.0.0.0', 8], ['100.64.0.0', 10], ['127.0.0.0', 8], ['169.254.0.0', 16],
  ['172.16.0.0', 12], ['192.0.0.0', 24], ['192.0.2.0', 24], ['192.168.0.0', 16], ['198.18.0.0', 15],
  ['198.51.100.0', 24], ['203.0.113.0', 24], ['224.0.0.0', 3]]) V4_BLOCK.addSubnet(net, bits, 'ipv4');
const V6_GLOBAL = new BlockList(); V6_GLOBAL.addSubnet('2000::', 3, 'ipv6');
const V6_EMBEDS_V4 = new BlockList(); V6_EMBEDS_V4.addSubnet('2002::', 16, 'ipv6'); V6_EMBEDS_V4.addSubnet('64:ff9b::', 96, 'ipv6');

function mappedV4(a) {
  const dotted = a.match(/^::ffff:(\d+\.\d+\.\d+\.\d+)$/i);
  if (dotted) return dotted[1];
  const hex = a.match(/^::ffff:([0-9a-f]{1,4}):([0-9a-f]{1,4})$/i);
  if (hex) { const hi = parseInt(hex[1], 16), lo = parseInt(hex[2], 16); return `${hi >> 8}.${hi & 255}.${lo >> 8}.${lo & 255}`; }
  return null;
}

export function isPublicAddress(addr) {
  const a = String(addr).replace(/^\[|\]$/g, '').replace(/%.*$/, '');
  const v4 = isIP(a) === 4 ? a : isIP(a) === 6 ? mappedV4(a) : null;
  if (v4) return !V4_BLOCK.check(v4, 'ipv4');
  if (isIP(a) === 6) return V6_GLOBAL.check(a, 'ipv6') && !V6_EMBEDS_V4.check(a, 'ipv6');
  return false;
}

// Validates at connection time: the socket only ever connects to addresses this lookup returned,
// so a DNS answer that changes after an earlier check (rebinding) is still refused.
const guardedAgent = new Agent({
  connect: {
    lookup(hostname, options, cb) {
      lookupCb(hostname, { ...options, all: true }, (err, addrs) => {
        if (err) return cb(err);
        const list = Array.isArray(addrs) ? addrs : [{ address: addrs, family: options.family }];
        const bad = list.find(x => !isPublicAddress(x.address));
        if (bad) return cb(new Error(`refused non-public address ${bad.address} for ${hostname}`));
        options.all ? cb(null, list) : cb(null, list[0].address, list[0].family);
      });
    },
  },
});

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
// checkUrl covers literal-IP hosts (no lookup happens for those); the agent covers names at connect time.
export async function safeGet(url, { headers = {}, timeoutMs = 20000, maxBytes = 1_000_000, maxHops = 5, _skipPrecheck = false } = {}) {
  const ctl = new AbortController();
  const timer = setTimeout(() => ctl.abort(), timeoutMs);
  try {
    let current = url;
    for (let hop = 0; hop <= maxHops; hop++) {
      if (!_skipPrecheck) await checkUrl(current);
      let r;
      try { r = await undiciFetch(current, { redirect: 'manual', signal: ctl.signal, headers, dispatcher: guardedAgent }); }
      catch (e) { const cause = e.cause?.message ?? ''; throw /non-public/.test(cause) ? new Error(cause) : e; }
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
