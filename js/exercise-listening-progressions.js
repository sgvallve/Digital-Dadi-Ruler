/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Ear training: short progressions with explicit pitches and positional playback cues.
exTypes100.push({topic:6,mode:2},{topic:6,mode:3},{topic:6,mode:3},{topic:6,mode:3});
function exAddListening106(cfg,ks,add){
 if(!cfg.topics.includes(6))return;
 const n=cfg.level;
 const label=(r,t)=>{const [a,b]=presetChord876(t,r);return exSymbol100(a,b)}, seq=(r,ts)=>ts.map(t=>label(r,t)).join(' – ');
 const audio=(r,ts)=>ts.map(t=>{const [a,b]=presetChord876(t,r);return exChord100(a,b).ds.map(d=>48+pc(a)+d[0])});
 const blind=ts=>ts.map(()=>'?');
 const models=progressionPresets876.filter(m=>m.scale==='major'&&m.bars.length<=4&&m.bars.every(b=>b.length===1)&&(n===0?m.category==='major':n===1?['major','jazz'].includes(m.category):true)).map(m=>m.bars.flat());
 for(const k of ks){const r=k[0];
  for(const ts of models){const a=seq(r,ts),wrong=models.filter(x=>x.length===ts.length&&x.filter((t,i)=>label(r,t)!==label(r,ts[i])).length>=2).map(x=>seq(r,x));if(new Set(wrong).size<2)continue;
   add(53,[r],a,wrong,{progress:blind(ts),audio:audio(r,ts),explain:a+' · '+ts.join(' – ')});
  }
  if(n>0)for(const ts of [['I','IV','V7','I'],['I','VIm','IIm7','V7'],['I','V','VIm','IV']])for(let i=0;i<ts.length;i++){
   const candidates=['I','IV','V','VIm','IIm','IIIm'].filter(t=>t.replace(/m?7$/,'')!==ts[i].replace(/m?7$/,'')&&label(r,t)!==label(r,ts[i]));
   // Change the root, not merely one chord tone.
   const [oldRoot]=presetChord876(ts[i],r);const replacement=candidates.find(t=>{const [newRoot]=presetChord876(t,r);return [3,4,5,7,8,9].includes(mod(pc(newRoot)-pc(oldRoot)))});if(!replacement)continue;
   const other=[...ts];other[i]=replacement;const labels=ts.map(t=>label(r,t));add(54,[r],String(i+1),ts.map((_,j)=>String(j+1)),{progress:labels,secondProgress:blind(ts),audio:[...audio(r,ts),...audio(r,other)],split:ts.length,explain:seq(r,ts)+' → '+seq(r,other)+' · '+(i+1)});
  }
  if(n===2){const sets=[['IIm7','V7','Imaj7'],['IIm7','♭II7','Imaj7'],['IVm7','♭VII7','Imaj7']];for(const ts of sets.slice(1))add(55,[r],seq(r,ts),sets.map(x=>seq(r,x)),{progress:sets[0].map(t=>label(r,t)),secondProgress:blind(ts),audio:[...audio(r,sets[0]),...audio(r,ts)],split:3,explain:seq(r,sets[0])+' → '+seq(r,ts)+' · '+ts.join(' – ')});}
 }
}
