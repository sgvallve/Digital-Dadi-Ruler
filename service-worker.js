/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
const PREFIX='dadi-ruler:'+self.registration.scope+':';
const CACHE=PREFIX+"a11a24da8ca010ad";
const FILES=[
  "./index.html",
  "./css/styles.css?v=1.1.1",
  "./js/i18n/core.js?v=1.1.1",
  "./js/data/scales.js?v=1.1.1",
  "./js/data/intervals.js?v=1.1.1",
  "./js/data/tunings.js?v=1.1.1",
  "./js/data/chords.js?v=1.1.1",
  "./js/data/voicings.js?v=1.1.1",
  "./js/help/core-help.js?v=1.1.1",
  "./js/i18n/modules.js?v=1.1.1",
  "./js/i18n/identify.js?v=1.1.1",
  "./js/i18n/caged.js?v=1.1.1",
  "./js/i18n/triads.js?v=1.1.1",
  "./js/i18n/voicings.js?v=1.1.1",
  "./js/help/voicings-help.js?v=1.1.1",
  "./js/help/progression-help.js?v=1.1.1",
  "./js/help/structured-help.js?v=1.1.1",
  "./js/app.js?v=1.1.1",
  "./js/data/intervals-advanced.js?v=1.1.1",
  "./js/i18n/intervals-advanced.js?v=1.1.1",
  "./js/help/intervals-help.js?v=1.1.1",
  "./js/intervals.js?v=1.1.1",
  "./js/i18n/progression-editor.js?v=1.1.1",
  "./js/progression-editor.js?v=1.1.1",
  "./js/i18n/progression-key.js?v=1.1.1",
  "./js/help/progression-key.js?v=1.1.1",
  "./js/progression-key.js?v=1.1.1",
  "./js/i18n/progression-degree-entry.js?v=1.1.1",
  "./js/help/progression-degree-entry.js?v=1.1.1",
  "./js/progression-degree-entry.js?v=1.1.1",
  "./js/i18n/progression-voicings.js?v=1.1.1",
  "./js/help/progression-voicings.js?v=1.1.1",
  "./js/progression-voicings.js?v=1.1.1",
  "./js/i18n/progression-io.js?v=1.1.1",
  "./js/help/progression-io.js?v=1.1.1",
  "./js/progression-io.js?v=1.1.1",
  "./js/data/progressions.js?v=1.1.1",
  "./js/i18n/progression-presets.js?v=1.1.1",
  "./js/help/progression-presets.js?v=1.1.1",
  "./js/progression-presets.js?v=1.1.1",
  "./js/modules.js?v=1.1.1",
  "./js/identify.js?v=1.1.1",
  "./js/caged.js?v=1.1.1",
  "./js/help/triads-help.js?v=1.1.1",
  "./js/triads.js?v=1.1.1",
  "./js/simple-voicings.js?v=1.1.1",
  "./js/data/keys.js?v=1.1.1",
  "./js/i18n/keys.js?v=1.1.1",
  "./js/help/keys.js?v=1.1.1",
  "./js/key-signature.js?v=1.1.1",
  "./js/help/key-relations.js?v=1.1.1",
  "./js/key-relations.js?v=1.1.1",
  "./js/help/key-identification.js?v=1.1.1",
  "./js/key-identification.js?v=1.1.1",
  "./js/keys.js?v=1.1.1",
  "./js/harmony-diagrams.js?v=1.1.1",
  "./js/help/dominant-seven.js?v=1.1.1",
  "./js/dominant-seven.js?v=1.1.1",
  "./js/i18n/exercises.js?v=1.1.1",
  "./js/exercise-engine.js?v=1.1.1",
  "./js/exercise-chords.js?v=1.1.1",
  "./js/exercise-keys.js?v=1.1.1",
  "./js/exercise-progressions.js?v=1.1.1",
  "./js/exercise-audio.js?v=1.1.1",
  "./js/exercise-listening-progressions.js?v=1.1.1",
  "./js/help/exercises.js?v=1.1.1",
  "./js/help/exercise-concepts.js?v=1.1.1",
  "./js/i18n/exercise-session.js?v=1.1.1",
  "./js/exercise-session.js?v=1.1.1",
  "./js/exercise-validation.js?v=1.1.1",
  "./js/home-art.js?v=1.1.1",
  "./js/exercises.js?v=1.1.1",
  "./js/home-intro.js?v=1.1.1",
  "./js/i18n/harmonic-analysis.js?v=1.1.1",
  "./js/data/harmonic-analysis-examples.js?v=1.1.1",
  "./js/help/harmonic-analysis-help.js?v=1.1.1",
  "./js/harmonic-analysis-engine.js?v=1.1.1",
  "./js/i18n/harmonic-playback.js?v=1.1.1",
  "./js/help/harmonic-patterns.js?v=1.1.1",
  "./js/harmonic-playback.js?v=1.1.1",
  "./js/data/harmonic-help-examples.js?v=1.1.1",
  "./js/help/harmonic-lesson-details.js?v=1.1.1",
  "./js/help/harmonic-guide.js?v=1.1.1",
  "./js/harmonic-analysis.js?v=1.1.1",
  "./js/scale-playback-summary.js?v=1.1.1",
  "./js/version-check.js?v=1.1.1",
  "./js/pwa.js?v=1.1.1",
  "./assets/icon-192-v1.1.1.png",
  "./assets/icon-512-v1.1.1.png",
  "./assets/icon-maskable-512-v1.1.1.png",
  "./assets/favicon-16-v1.1.1.png",
  "./assets/favicon-32-v1.1.1.png",
  "./assets/favicon-64-v1.1.1.png",
  "./manifest.webmanifest?v=1.1.1"
];
const urls=new Set(FILES.map(x=>new URL(x,self.registration.scope).href));
self.addEventListener('install',event=>event.waitUntil((async()=>{const cache=await caches.open(CACHE);await cache.addAll(FILES.map(x=>new Request(new URL(x,self.registration.scope),{cache:'reload'})));})()));
// Keep the previous application intact until its last window closes.
self.addEventListener('activate',event=>event.waitUntil((async()=>{for(const key of await caches.keys())if(key.startsWith(PREFIX)&&key!==CACHE)await caches.delete(key);await self.clients.claim();})()));
// Navigation prefers the live release, but never overwrites the complete offline snapshot.
// Versioned script/style URLs prevent an older worker from serving its own cached assets to newer HTML.
self.addEventListener('fetch',event=>{
 const r=event.request,u=new URL(r.url);if(r.method!=='GET'||u.origin!==self.location.origin)return;
 const navigation=r.mode==='navigate'&&[new URL('./',self.registration.scope).pathname,new URL('index.html',self.registration.scope).pathname].includes(u.pathname);
 if(!navigation&&!urls.has(r.url))return;
 event.respondWith((async()=>{const cache=await caches.open(CACHE);
  if(navigation){const controller=new AbortController();const timer=setTimeout(()=>controller.abort(),4000);
   try{const response=await fetch(r,{cache:'no-store',signal:controller.signal});if(response.ok)return response;}catch(_){}finally{clearTimeout(timer);}
   return await cache.match(new URL('index.html',self.registration.scope))||Response.error();}
  return await cache.match(r)||fetch(r);
 })());
});
