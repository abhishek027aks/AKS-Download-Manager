// Public release data only. Keep the pinned publisher key in sync with ADM.
import { createPublicKey, verify } from 'node:crypto';
import { readFileSync, writeFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const repo = 'abhishek027aks/AKS-Download-Manager';
const base = 'https://github.com/' + repo + '/releases';
const tagPattern = /^v(?:0|[1-9]\d{0,5})(?:\.(?:0|[1-9]\d{0,5})){2}$/;
const key = createPublicKey({
  format: 'jwk', key: {
    kty: 'OKP', crv: 'Ed25519',
    x: Buffer.from('61571098964ace2d6ae7318c758fb72e81e25c60908d57746b23e8be932a5c12', 'hex').toString('base64url')
  }
});
const rank = tag => tag.slice(1).split('.').reduce((a,n) => a * 1000000n + BigInt(n), 0n);
export function newest(releases, current) {
  assert(tagPattern.test(current));
  const valid = releases.filter(r => !r.draft && tagPattern.test(r.tag_name));
  const selected = valid.reduce((best,r) => !best || rank(r.tag_name) > rank(best.tag_name) ? r : best, null);
  assert(selected && rank(selected.tag_name) >= rank(current), 'No eligible release. Refusing a downgrade.');
  return selected;
}

async function get(url, limit) {
  const headers = {'User-Agent':'ADM-release-sync'};
  if (new URL(url).origin === 'https://api.github.com' && process.env.GH_TOKEN) {
    headers.Authorization = 'Bearer ' + process.env.GH_TOKEN;
  }
  const res = await fetch(url, {signal: AbortSignal.timeout(30000),headers});
  assert(res.ok, 'GitHub returned HTTP ' + res.status);
  let bytes = 0;
  const chunks = [];
  for await (const chunk of res.body) {
    bytes += chunk.length;
    assert(bytes <= limit, 'Unexpected response size');
    chunks.push(chunk);
  }
  return Buffer.concat(chunks).toString('utf8');
}

export async function verified(release, read = get, publisher = key) {
  const tag = release.tag_name;
  assert(tagPattern.test(tag) && !release.draft);
  const dir = base + '/download/' + tag + '/';
  const asset = name => {
    const file = release.assets.find(a => a.name === name);
    assert(file && file.state === 'uploaded' && file.browser_download_url === dir + name, 'Missing or incomplete asset: ' + name);
    return file;
  };
  const exe = asset('ADM_Setup.exe');
  const manifest = asset('ADM_Update.json');
  const checksum = asset('SHA256SUMS.txt');
  const envelope = JSON.parse(await read(manifest.browser_download_url, 16384));
  const data = Buffer.from(envelope.payload, 'base64');
  assert(verify(null, data, publisher, Buffer.from(envelope.signature, 'base64')), 'Invalid publisher signature');
  const m = JSON.parse(data);
  assert(m.product === 'ADM-windows-x64' && 'v' + m.version === tag);
  assert(Number.isSafeInteger(m.size) && m.size > 0 && m.size <= 2 ** 30 && m.size === exe.size);
  assert(/^[a-f0-9]{64}$/.test(m.sha256) && exe.digest === 'sha256:' + m.sha256, 'Installer digest mismatch');
  const sums = await read(checksum.browser_download_url, 16384);
  const entries = sums.split(/\r?\n/).filter(line => /\s\*?ADM_Setup\.exe$/.test(line.trim()));
  assert(entries.length === 1 && entries[0].trim().split(/\s+/)[0].toLowerCase() === m.sha256, 'Checksum mismatch');
  const date = new Intl.DateTimeFormat('en-GB',{dateStyle:'long',timeZone:'Asia/Kolkata'}).format(new Date(release.published_at));
  const label = tag + (release.prerelease ? ' preview' : '');
  return { tag, label, date, size: (m.size / 1048576).toFixed(1) + ' MiB', sha: m.sha256 };
}

export function render(files, version) {
  const {tag,label,date,size,sha} = version;
  const replace = (input, regex, count, value) => {
    assert.equal(input.match(regex)?.length, count, 'Unexpected template: ' + regex);
    return input.replace(regex,value);
  };
  const link = (input, count) => replace(input, /\/releases\/(download|tag)\/v\d+\.\d+\.\d+(?=\/|["')])/g, count, '/releases/$1/' + tag);
  let html = link(files['index.html'],6);
  html = replace(html, /v\d+\.\d+\.\d+(?: preview)?(?= <span>| &nbsp;)/g,2,label);
  html = replace(html, /\d+\.\d+ MiB/g,2,size);
  html = replace(html, /name="adm-sha256" content="[a-f0-9]{64}"/g,1,'name="adm-sha256" content="' + sha + '"');
  let md = link(files['README.md'],6);
  md = replace(md,/Download ADM \d+\.\d+\.\d+(?: preview)? for Windows/g,1,'Download ADM ' + label.slice(1) + ' for Windows');
  md = replace(md,/x64 · v\d+\.\d+\.\d+(?: preview)? · [^*\n]+/g,1,'x64 · ' + label + ' · ' + date);
  md = replace(md,/\d+\.\d+ MiB/g,1,size);
  md = replace(md,/assets\/download\.svg(?:\?v=[\d.]+)?/g,2,'assets/download.svg?v=' + tag.slice(1));
  const svg = replace(files['assets/download.svg'],/v\d+\.\d+\.\d+(?: preview)?   ·   \d+\.\d+ MiB/g,1,label+'   ·   '+size);
  return {'index.html':html,'README.md':md,'assets/download.svg':svg};
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const files = Object.fromEntries(['index.html','README.md','assets/download.svg'].map(p=>[p,readFileSync(p,'utf8')]));
  const current = files['index.html'].match(/releases\/tag\/(v[\d.]+)/)[1];
  const releases = JSON.parse(await get('https://api.github.com/repos/'+repo+'/releases?per_page=30',2_000_000));
  const version = await verified(newest(releases,current));
  const updated = render(files,version);
  for (const [name,body] of Object.entries(updated)) {
    if (body !== files[name]) writeFileSync(name,body);
  }
  console.log('Verified',version.label,version.size,version.sha);
}
