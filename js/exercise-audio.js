/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Ear-training questions: explicit MIDI pitches, independent of chord diagram selection.
// Each audio event contains exactly the notes that should sound together.
exTypes100.push({topic:1,mode:2},{topic:1,mode:2},{topic:3,mode:2},{topic:3,mode:2},{topic:3,mode:2},{topic:3,mode:2},{topic:3,mode:2},{topic:2,mode:2});
function exAddAudio105(cfg,rs,add){
 if(!cfg.modes.includes(2))return;
 const n=cfg.level, intervals=n===0?[2,3,4,5,7,12]:Array.from({length:12},(_,i)=>i+1), options=intervals.map(String);
 const pitches=(r,k)=>exChord100(r,k).ds.map(d=>48+pc(r)+d[0]);
 const label=(r,k)=>exSymbol100(r,k), pitchName=m=>names[mod(m)], show=ms=>ms.map(pitchName).join(' – ');
 for(const r of rs){
  const root=60+pc(r);
  for(const d of intervals){
   for(const direction of [1,-1]){const ms=[root,root+direction*d];add(44,[r],String(d),options,{intervalAudio:true,audio:ms.map(m=>[m]),explain:show(ms)+' · '+d});}
   add(45,[],String(d),options,{intervalAudio:true,audio:[[root,root+d]],explain:show([root,root+d])+' · '+d});
  }
  const types=n===0?['major','m']:n===1?['major','m','7','maj7','m7','m7♭5']:['major','m','7','maj7','m7','m7♭5','6','m6','dim7','mMaj7','add9','sus4','9'];
  for(const k of types){let ms=pitches(r,k);add(46,[r],label(r,k),types.map(t=>label(r,t)),{audio:[ms],explain:label(r,k)+' · '+show(ms)});}
  if(n>0)for(const k of ['7','maj7'])add(47,[r],label(r,k),['7','maj7'].map(t=>label(r,t)),{audio:[pitches(r,k)],explain:label(r,k)+' · '+show(pitches(r,k))});
  const extensions=n===0?['major','6','7','maj7']:['major','6','7','maj7','add9'];
  for(const k of extensions)add(48,[r],label(r,k),extensions.map(t=>label(r,t)),{audio:[pitches(r,'major'),pitches(r,k)],explain:label(r,k)+' · '+show(pitches(r,k))});
  for(const k of n===0?['major','m']:['major','m','dim','aug','7','maj7','m7']){
   const ms=pitches(r,k), triad=ms.length===3;
   for(let inv=0;inv<ms.length;inv++){
    const voicing=[...ms.slice(inv),...ms.slice(0,inv).map(m=>m+12)].sort((a,b)=>a-b), choices=ms.map(pitchName);
    add(49,[label(r,k)],pitchName(voicing[0]),choices,{audio:[[ms[0]],voicing],explain:show(voicing)});
    add(50,[label(r,k)],pitchName(voicing.at(-1)),choices,{audio:[[ms[0]],voicing],explain:show(voicing)});
    if(triad&&(n>0||inv<2))add(51,[label(r,k)],String(inv),['0','1','2'],{inversion:true,audio:[[ms[0]],voicing],explain:show(voicing)});
   }
  }
 }
}
