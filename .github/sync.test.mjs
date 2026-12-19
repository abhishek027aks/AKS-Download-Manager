import {test} from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import {generateKeyPairSync,sign} from 'node:crypto';
import {newest,render,verified} from './sync.mjs';

const {privateKey,publicKey} = generateKeyPairSync('ed25519');
const files = Object.fromEntries(['index.html','README.md','assets/download.svg'].map(name=>[name,readFileSync(name,'utf8')]));
const sha = 'a'.repeat(64);
const tag = 'v1.0.10';
const size = 150 * 1048576;
const data = Buffer.from(JSON.stringify({version:tag.slice(1),size,sha256:sha,product:'ADM-windows-x64'}));
const envelope = JSON.stringify({payload:data.toString('base64'),signature:sign(null,data,privateKey).toString('base64')});
const read = async url => url.endsWith('.json') ? envelope : sha+'  ADM_Setup.exe\r\n';
const release = {tag_name:tag,prerelease:false,published_at:'2026-12-20T05:30:00Z',
  assets:['ADM_Setup.exe','ADM_Update.json','SHA256SUMS.txt'].map(name=>({
    name,state:'uploaded',size,digest:'sha256:'+sha,
    browser_download_url:'https://github.com/abhishek027aks/AKS-Download-Manager/releases/download/'+tag+'/'+name
  }))};

test('select newest numeric version, ignore drafts and unrelated tags',()=>{
  const list=[{tag_name:'v1.0.9'},release,{tag_name:'v1.1.0',draft:true},{tag_name:'v2.0.0-test'}];
  assert.equal(newest(list,'v1.0.9'),release);
  assert.throws(()=>newest(list,'v1.0.11'));
});

test('switch all links and labels together and preserve screenshot captions',async()=>{
  const version=await verified(release,read,publicKey);
  const updated=render(files,version);
  const page=updated['index.html'];
  assert.equal(page.split('/download/'+tag+'/ADM_Setup.exe').length-1,3);
  assert.equal(page.split('/tag/'+tag).length-1,2);
  assert(page.includes('/download/'+tag+'/SHA256SUMS.txt'));
  assert(page.includes('150.0 MiB') && page.includes(sha) && !page.includes(tag+' preview'));
  assert(page.includes('ADM 1.0.2 desktop dashboard'));
  assert(updated['README.md'].includes('v1.0.10 · 20 December 2026'));
  assert(updated['assets/download.svg'].includes('v1.0.10   ·   150.0 MiB'));
  assert.deepEqual(render(updated,version),updated);
  const preview=await verified({...release,prerelease:true},read,publicKey);
  assert(render(updated,preview)['index.html'].includes(tag+' preview'));
});

test('reject incomplete, redirected or mismatched releases',async()=>{
  for (const patch of [{digest:'sha256:'+'b'.repeat(64)},{size:1},{state:'new'},{browser_download_url:'https://example.org/'}]){
    const copy=structuredClone(release);
    Object.assign(copy.assets[0],patch);
    await assert.rejects(verified(copy,read,publicKey));
  }
  await assert.rejects(verified({...release,assets:release.assets.slice(0,2)},read,publicKey));
  await assert.rejects(verified(release,read));
  await assert.rejects(verified(release,async url=>url.endsWith('.txt')?'invalid':read(url),publicKey));
});
