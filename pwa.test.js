import assert from 'node:assert/strict';
import {readFileSync, existsSync} from 'node:fs';
import vm from 'node:vm';

const manifest = JSON.parse(readFileSync('manifest.webmanifest','utf8'));
assert.equal(manifest.start_url,'./');
assert.equal(manifest.scope,'./');
assert.equal(manifest.id,'./');
assert.equal(manifest.display,'standalone');
for (const icon of manifest.icons) {
  const bytes = readFileSync(icon.src);
  assert.equal(bytes.subarray(1,4).toString(),'PNG');
  assert.equal(`${bytes.readUInt32BE(16)}x${bytes.readUInt32BE(20)}`, icon.sizes);
}
const html = readFileSync('index.html','utf8');
assert.match(html,/rel="manifest" href="manifest.webmanifest"/);
assert.match(html,/id="installer"/);
assert.match(html,/apple-touch-icon/);
console.log('PWA : manifeste, liens et dimensions PNG conformes.');

const scope = 'https://example.test/projet_code_secret_heg/';
const listeners = {};
let installedRequests, deleted=[], claimed=false, network=[];
const cache = {addAll: async requests => {installedRequests=requests;},match:async key=>'cached:'+key};
const prefix='code-secret-heg-'+scope;
const context = {URL,Request,Map,Promise,
  self:{registration:{scope},clients:{claim:async()=>{claimed=true;}},addEventListener:(name,fn)=>listeners[name]=fn},
  caches:{open:async()=>cache,keys:async()=>[prefix+'old',prefix+'1.3.0','other-project'],delete:async name=>{deleted.push(name);}},
  fetch:async request=>{network.push(request.url);return 'network';}
};
vm.runInNewContext(readFileSync('sw.js','utf8'),context);
let work;
listeners.install({waitUntil:p=>work=p}); await work;
assert.equal(installedRequests.length,15);
for (const request of installedRequests) {
  assert.equal(request.cache,'reload');
  const relative=new URL(request.url).pathname.replace('/projet_code_secret_heg/','');
  assert.ok(existsSync(relative || 'index.html'), relative);
}
listeners.activate({waitUntil:p=>work=p}); await work;
assert.deepEqual(deleted,[prefix+'old']); assert.equal(claimed,true);
async function request(path,method='GET',mode='navigate') {
  let response;
  listeners.fetch({request:{url:new URL(path,scope).href,method,mode},respondWith:p=>response=p});
  return response;
}
assert.equal(await request('./?test=1'), 'cached:'+scope+'index.html');
assert.equal(await request('./index.html?x=1'), 'cached:'+scope+'index.html');
assert.equal(await request('./style.css?v=97c6cd98','GET','cors'), 'cached:'+scope+'style.css?v=97c6cd98');
assert.equal(await request('/another-project/'),undefined);
assert.equal(await request('https://external.test/'),undefined);
assert.equal(await request('./','POST'),undefined);
assert.equal(await request('./missing.html'),undefined);
cache.match=async()=>undefined;
assert.equal(await request('./app.js','GET','cors'),'network');
assert.equal(network.length,1);
cache.addAll=async()=>{throw Error('asset missing');};
listeners.install({waitUntil:p=>work=p}); await assert.rejects(work,/asset missing/);
assert.doesNotMatch(readFileSync('sw.js','utf8'),/self\.skipWaiting\(/);
console.log('PWA : précache, échec installation, nettoyage ciblé, mode test, périmètre et repli réseau conformes.');

function ui({standalone=false,serviceWorker}={}) {
  const events={}, elements={};
  for(const id of ['install-button','install-status','offline-status']) elements[id]={hidden:id==='install-button',textContent:'',addEventListener:(name,fn)=>{elements[id][name]=fn;}};
  const ctx={document:{getElementById:id=>elements[id]},navigator:{standalone, ...(serviceWorker?{serviceWorker}:{})},window:{isSecureContext:true,matchMedia:()=>({matches:standalone}),addEventListener:(name,fn)=>events[name]=fn}};
  vm.runInNewContext(readFileSync('pwa.js','utf8'),ctx);
  return {events,elements};
}
const u=ui();
assert.equal(u.elements['install-button'].hidden,true);
assert.match(u.elements['offline-status'].textContent,/ne permet pas/);
let prevented=false,prompted=0;
u.events.beforeinstallprompt({preventDefault:()=>prevented=true,prompt:async()=>prompted++,userChoice:Promise.resolve({outcome:'dismissed'})});
assert.equal(prevented,true); assert.equal(u.elements['install-button'].hidden,false);
await u.elements['install-button'].click();
assert.equal(prompted,1); assert.match(u.elements['install-status'].textContent,/annulée/);
await u.elements['install-button'].click(); assert.equal(prompted,1);
u.events.appinstalled(); assert.equal(u.elements['install-button'].hidden,true);
assert.equal(ui({standalone:true}).elements['install-button'].hidden,true);
const failed=ui({serviceWorker:{register:()=>Promise.reject(Error('offline'))}});
await new Promise(resolve=>setImmediate(resolve));
assert.match(failed.elements['offline-status'].textContent,/n’a pas pu/);
console.log('PWA : proposition, annulation, installation et erreur de préparation gérées (interface simulée).');
