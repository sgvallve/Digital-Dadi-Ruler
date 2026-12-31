// Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
// Simulated service worker events: these do not substitute for a browser/device upgrade test.
import vm from 'node:vm';
import fs from 'node:fs';
import assert from 'node:assert/strict';
const scope='https://example.test/Digital-Dadi-Ruler/';
const prefix='dadi-ruler:'+scope+':';
const handlers={}, stores=new Map(),fetches=[];
let network='online',failInstall=false,claimed=false;
const key=r=>String(r.url||r);
const caches={async open(name){if(!stores.has(name))stores.set(name,new Map());const store=stores.get(name);return {async addAll(rs){assert(!failInstall,'install failure');for(const r of rs)store.set(key(r),new Response('cached:'+key(r)));},async match(r){return store.get(key(r))?.clone();}};},async keys(){return [...stores.keys()];},async delete(name){return stores.delete(name);}};
const sandbox={URL,Request,Response,AbortController,setTimeout,clearTimeout,caches,self:{registration:{scope},location:new URL(scope),clients:{async claim(){claimed=true;}},addEventListener:(name,cb)=>handlers[name]=cb},fetch:async(r,opts)=>{fetches.push([key(r),opts]);if(network==='offline')throw Error('offline');return new Response('live:'+key(r),{status:network==='servererror'?503:200});}};
vm.createContext(sandbox);vm.runInContext(fs.readFileSync(new URL('../service-worker.js',import.meta.url),'utf8'),sandbox);
const current=vm.runInContext('CACHE',sandbox),files=vm.runInContext('FILES',sandbox);
const lifecycle=async name=>{let task;handlers[name]({waitUntil(p){task=p;}});return task;};
const fetchEvent=async(url,mode='cors',method='GET')=>{let task;handlers.fetch({request:{url,mode,method},respondWith(p){task=p;}});return task;};
await caches.open(prefix+'old');await caches.open('another-app');
failInstall=true;await assert.rejects(lifecycle('install'));assert(stores.has(prefix+'old'));failInstall=false;await lifecycle('install');assert.equal(stores.get(current).size,files.length);
await lifecycle('activate');assert(claimed);assert(!stores.has(prefix+'old'));assert(stores.has('another-app'));
let r=await fetchEvent(scope,'navigate');assert.equal(await r.text(),'live:'+scope);assert.equal(fetches.at(-1)[1].cache,'no-store');
const index=new URL('index.html',scope).href;
for(const state of ['offline','servererror']){network=state;r=await fetchEvent(scope,'navigate');assert.equal(await r.text(),'cached:'+index);}
assert.equal(await (await fetchEvent(index,'navigate')).text(),'cached:'+index);
const script=new URL('js/app.js?v=1.1.1',scope).href;const before=fetches.length;r=await fetchEvent(script);assert.equal(await r.text(),'cached:'+script);assert.equal(fetches.length,before);
assert.equal(await fetchEvent(new URL('js/app.js?v=1.1.2',scope).href),undefined);
assert.equal(await fetchEvent(new URL('version.json',scope).href),undefined);
assert.equal(await fetchEvent('https://example.test/other/','navigate'),undefined);
assert.equal(await fetchEvent('https://elsewhere.test/','navigate'),undefined);
assert.equal(await fetchEvent(scope,'navigate','POST'),undefined);
console.log(JSON.stringify({precache:files.length,failed_install_preserves_old:true,scope_isolation:true,online_navigation:true,offline_and_http_error_fallback:true,versioned_asset_cache:true,manual_version_bypass:true,simulated:true}));
