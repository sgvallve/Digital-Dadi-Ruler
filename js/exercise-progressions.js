/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Theoretical progression templates. Roman symbols use the parallel major reference.
exTypes100.push(...Array.from({length:9},()=>({topic:6,mode:0})));
function exAddProgressions104(cfg,ks,add){
 if(!cfg.topics.includes(6)||!cfg.modes.includes(0))return;
 const n=cfg.level,models=progressionPresets876.filter(m=>m.bars.length<=4&&(n===0?m.category==='major':n===1?['major','minor','jazz'].includes(m.category):true));
 const label=(r,t)=>{let [root,type]=presetChord876(t,r);return exSymbol100(root,type)}, seq=(r,ts)=>ts.map(t=>label(r,t)).join(' – '), deg=ts=>ts.join(' – ');
 for(const k of ks){let r=k[0],m=k[1];
  for(const model of models){let ts=model.bars.flat(),root=model.scale==='major'?r:m, key=root+(model.scale==='major'?'':'m'),s=seq(root,ts);
   let alternatives=models.filter(x=>x.scale===model.scale&&x.bars.flat().length===ts.length).map(x=>x.bars.flat());
   let wrong=alternatives.filter(a=>seq(root,a)!==s);
   if(wrong.length>=3){add(35,[key,s],deg(ts),wrong.map(deg),{explain:deg(ts)+' = '+s});add(36,[key,deg(ts)],s,wrong.map(a=>seq(root,a)),{explain:deg(ts)+' = '+s});}
   let other=ks.filter(x=>pc(x[model.scale==='major'?0:1])!==pc(root));if(other.length>=3){let target=other[(ks.indexOf(k)+1)%other.length][model.scale==='major'?0:1];let answer=seq(target,ts);add(37,[s,key,target+(model.scale==='major'?'':'m')],answer,other.filter(x=>pc(x[model.scale==='major'?0:1])!==pc(target)).map(x=>seq(x[model.scale==='major'?0:1],ts)).concat(s),{explain:deg(ts)+' = '+answer});}
  }
  for(const [ts,i] of [[['I','IV','V7','I'],2],[['I','VIm','IIm','V7','I'],3],[['IIm7','V7','Imaj7'],1]]){if(n===0&&ts[0]==='IIm7')continue;let a=label(r,ts[i]);add(39,[r,deg(ts),ts.map((t,j)=>j===i?'?':label(r,t)).join(' – ')],a,['I','IV','V','V7','VIm','IIm7','II7'].map(t=>label(r,t)),{explain:seq(r,ts)+' · '+deg(ts)});}
  if(n>0){for(const [dom,target] of [['VI7','IIm'],['II7','V'],['III7','VIm'],['I7','IV']])add(40,[r,label(r,dom)],label(r,target),['IIm','V','VIm','IV','I'].map(t=>label(r,t)),{explain:label(r,dom)+' → '+label(r,target)+' · '+dom+' → '+target});}
  if(n===2){
   add(41,[label(r,'V7')],label(r,'♭II7'),['II7','IV7','VI7','♭VII7'].map(t=>label(r,t)),{explain:label(r,'V7')+' ↔ '+label(r,'♭II7')+' → '+r});
   for(const [ts,i] of [[['I','♯Idim7','IIm','V7'],1],[['IIm7','♯IIdim7','IIIm7'],1]])add(42,[r,ts.map((t,j)=>j===i?'?':label(r,t)).join(' – ')],label(r,ts[i]),['Idim7','IIdim7','IVdim7','Vdim7','♯IVdim7','VIdim7','♭VIdim7'].filter(t=>{let [a]=presetChord876(t,r),[b]=presetChord876(ts[i],r);return mod(pc(a)-pc(b))%3!==0}).filter((t,j,arr)=>arr.findIndex(u=>mod(pc(presetChord876(u,r)[0]))%3===mod(pc(presetChord876(t,r)[0]))%3)===j).map(t=>label(r,t)),{explain:seq(r,ts)+' · '+deg(ts)});
   add(43,[r, label(r,'IVm7')+' – ? – '+label(r,'Imaj7')],label(r,'♭VII7'),['V7','II7','VI7','IV7'].map(t=>label(r,t)),{explain:seq(r,['IVm7','♭VII7','Imaj7'])+' · IVm7 – ♭VII7 – Imaj7'});
  }
 }
}
