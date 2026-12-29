/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Key and harmonization question templates; all answers derive from shared theory.
exTypes100.push(...Array.from({length:8},(_,i)=>({topic:4,mode:i<2?1:0})),...Array.from({length:7},()=>({topic:5,mode:0})));
function exAddKeys103(cfg,ks,add){
 const n=cfg.level,all=keySignatures90, sig=k=>k===0?'0':`${Math.abs(k)}${k>0?'♯':'♭'}`;
 const byPitch=(p,minor)=>all.find(k=>pc(k[minor?1:0])===mod(p));
 const keyOpts=(answer,minor)=>[...new Map(all.filter(k=>pc(k[minor?1:0])!==pc(answer)).map(k=>[pc(k[minor?1:0]),k[minor?1:0]+(minor?'m':'')])).values()];
 const chordId=c=>pc(c.root)+':'+[...c.pcs].sort((a,b)=>a-b).join(',');
 const scaleNames=(r,s)=>scales[s].map((x,i)=>spell(r,x,i+1));
 for(const k of ks){const [r,m,count]=k;
  add(20,[],m+'m',keyOpts(m,true),{signature:count,explain:`${r} / ${m}m · ${sig(count)}`});
  for(const minor of [false,true]){let root=minor?m:r;add(21,[root+(minor?'m':'')],String(count),ks.map(x=>String(x[2])),{staffOptions:true,explain:`${root}${minor?'m':''} · ${sig(count)}`});}
  add(22,[r],m+'m',keyOpts(m,true),{explain:`${r} / ${m}m · ${sig(count)}`});
  add(23,[m+'m'],r,keyOpts(r,false),{explain:`${r} / ${m}m · ${sig(count)}`});
  let parallel=all.find(x=>x[1]===r);if(parallel)add(24,[r],r+'m',keyOpts(r,true),{explain:`${r} → ${r}m`});
  if(n===2){let eq=all.find(x=>x[0]!==r&&pc(x[0])===pc(r));if(eq)add(25,[r],eq[0],keyOpts(r,false),{explain:`${r} (${sig(count)}) = ${eq[0]} (${sig(eq[2])})`});}
  if(n>0)for(let [type,offset] of [[26,7],[27,5]]){let target=all.find(x=>x[0]===spell(r,offset,type===26?5:4))||byPitch(pc(r)+offset,false);add(type,[r],target[0],keyOpts(target[0],false),{explain:`${r} → ${target[0]} · ${type===26?'V':'IV'}`});}
  for(let size of (n===0?[3]:n===1?[3,4]:[3,4,5,6,7])){
   let cs=harmonizeChords872(r,'major',size), labels=cs.map(exChordLabel100), ids=new Set(cs.map(chordId)), list=labels.join(' – ');
   for(let i=0;i<7;i++){
    add(28,[labels[i],r,String(size)],exRoman100[i],exRoman100,{harmonyRoot:r,harmonySize:size,harmonyDegree:i,explain:`${exRoman100[i]} · ${labels[i]} · ${cs[i].notes.join(' – ')}`});
    add(29,[r,labels.map((x,j)=>i===j?'?':x).join(' – ')],labels[i],labels,{explain:list,harmonyRoot:r,harmonySize:size,harmonyDegree:i});
   }
   let outside=names.flatMap(root=>['major','m','7','m7','maj7'].map(t=>exChord100(root,t))).filter(c=>!ids.has(chordId(c))&&c.pcs.some(p=>!scales.major.map(x=>mod(pc(r)+x)).includes(p)));
   let bad=exShuffle100(outside).at(0);if(bad)add(30,[r,String(size)],exChordLabel100(bad),labels,{explain:`${list} · ${exChordLabel100(bad)}: ${bad.notes.join(' – ')}`});
   if(n===2){let other=(all.find(x=>x[0]===spell(r,7,5))||byPitch(pc(r)+7,false))[0],otherCs=harmonizeChords872(other,'major',size),otherIds=new Set(otherCs.map(chordId)),common=cs.filter(c=>otherIds.has(chordId(c))),wrong=cs.filter(c=>!otherIds.has(chordId(c)));if(common.length&&wrong.length){let c=exShuffle100(common)[0];add(32,[r,other,String(size)],exChordLabel100(c),wrong.map(exChordLabel100),{explain:common.map(exChordLabel100).join(' – ')});}}
  }
  if(n>0){for(let [root,scale,label] of [[r,'major',r],[m,'minor',m+'m']]){let v=exChord100(spell(root,7,5),'7');add(31,[label],exChordLabel100(v),names.filter(x=>pc(x)!==pc(v.root)).map(x=>x+'7'),{explain:`V7 · ${exChordLabel100(v)} · ${v.notes.join(' – ')}`});}
   let ii=exChordLabel100(harmonizeChords872(r,'major',3)[1]),v=exChordLabel100(exChord100(spell(r,7,5),'7'));add(33,[ii,v],r,keyOpts(r,false),{explain:`${ii} – ${v} – ${r} · IIm – V7 – I`});
  }
  if(n===2){let v=exChord100(spell(m,7,5),'7'),sc=scaleNames(m,'natural'),outside=v.notes.filter(x=>!sc.some(y=>pc(y)===pc(x)));if(outside.length===1)add(34,[exChordLabel100(v),m],outside[0],v.notes,{explain:`${m}m: ${sc.join(' – ')} · ${exChordLabel100(v)}: ${v.notes.join(' – ')}`});}
 }
}
