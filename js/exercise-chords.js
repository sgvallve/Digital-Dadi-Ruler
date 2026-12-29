/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Exact, playable guitar voicings for exercises; no omitted chord tones.
const exShapeCache102=new Map();
function exShapes102(c,cfg){
 const max=Math.min(+$('frets').value,cfg.level===0?5:cfg.level===1?9:15),key=JSON.stringify([c.pcs,cfg.tuning,max]);
 if(exShapeCache102.has(key))return exShapeCache102.get(key);
 let result=[],seen=new Set();
 function add(fs){if(fs.some(f=>f>max)||!fingers(fs))return;let pitches=fs.flatMap((f,i)=>f<0?[]:[cfg.tuning[i]+f]);let pcs=[...new Set(pitches.map(mod))];if(pcs.length!==c.pcs.length||pcs.some(p=>!c.pcs.includes(p)))return;let k=fs.join();if(seen.has(k))return;seen.add(k);result.push({fs,pitches,bass:mod(Math.min(...pitches)),score:Math.max(...fs)+Math.max(0,Math.min(...fs.filter(f=>f>=0)))})}
 for(let fs of Object.values(common))add(fs);
 let count=c.pcs.length;
 if(count<=4)for(let first=0;first<=6-count;first++)for(let start=0;start<=max;start++){
  function walk(i,fs){if(i===first+count){add(fs);return}for(let f=start;f<=Math.min(max,start+3);f++)if(c.pcs.includes(mod(cfg.tuning[i]+f))){let copy=fs.slice();copy[i]=f;walk(i+1,copy)}}
  walk(first,Array(6).fill(-1));
 }
 result.sort((a,b)=>a.score-b.score);let selected=[];for(let p of c.pcs)selected.push(...result.filter(x=>x.bass===p).slice(0,2));
 if(exShapeCache102.size>512)exShapeCache102.clear();exShapeCache102.set(key,selected);return selected;
}
function exAddChords102(cfg,rs,add){let n=cfg.level;if(!cfg.topics.some(x=>x===2||x===3))return;
 let types=n===0?['major','m']:n===1?['major','m','dim','aug','7','maj7','m7','m7♭5','6']:['major','m','dim','aug','7','maj7','m7','m7♭5','6','m6','dim7','mMaj7','sus2','sus4','add9'];
 for(let r of rs)for(let k of types){let c=exChord100(r,k),label=exSymbol100(r,k),notes=c.pcs.map(p=>names[p]),quality=['major','m','dim','aug'].indexOf(k),opts=types.map(t=>exSymbol100(r,t));
  if(cfg.modes.includes(1))for(let v of exShapes102(c,cfg)){let data={shape:v.fs,tuning:[...cfg.tuning],root:r,chordType:k,explain:label+' · '+v.pitches.map(p=>names[mod(p)]).join(' – ')};
   add(11,[r],notes,[],{...data,multi:true,options:names});
   add(12,[r],label,opts,data);
   if(quality>=0){add(13,[r],String(quality),n===0?['0','1']:['0','1','2','3'],{...data,quality:true});let inversion=c.ds.findIndex(d=>mod(pc(r)+d[0])===v.bass);if(n>0&&inversion>=0)add(14,[label],String(inversion),['0','1','2'],{...data,inversion:true,explain:data.explain+' · '+names[v.bass]});}
   let choices=exShuffle100(opts.filter(x=>x!==label)).slice(0,3).map(x=>'@'+x);add(19,[r],[...notes,'@'+label],[],{...data,multi:true,combined:true,options:[...names,...exShuffle100(['@'+label,...choices])]});
  }
  if(cfg.modes.includes(0)){
   if(c.pcs.length>=3){let missing=c.pcs.at(-1),given=c.pcs.slice(0,-1).map(p=>names[p]);add(15,[label,given.join(' – ')],names[missing],names.filter(x=>!given.includes(x)),{explain:c.notes.join(' – ')});}
   for(let delta of (n===0?[2,5,7]:[1,2,3,4,5,7,9])){let target=names[mod(pc(r)+delta)];add(17,[label,delta],exSymbol100(target,k),names.map(x=>exSymbol100(x,k)),{explain:label+' → '+exSymbol100(target,k)});}
   if(n>0){for(let d of c.ds.slice(1)){let a=d[2];add(18,[label,spell(r,d[0],d[1])],a,[...new Set(defs.map(x=>x[2]))],{explain:label+' · '+c.notes.join(' – ')+' · '+a});}
    let matches=[];for(let root of names)for(let t of types){if(pc(root)===pc(r))continue;let other=exChord100(root,t);if(other.pcs.length===c.pcs.length&&other.pcs.every(p=>c.pcs.includes(p)))matches.push(exSymbol100(root,t));}
    if(matches.length){let answer=matches[0],wrong=names.map(x=>exSymbol100(x,k)).filter(x=>x!==label&&!matches.includes(x));add(16,[label],answer,wrong,{explain:label+' = '+answer+' · '+c.notes.join(' – ')});}
   }
  }
 }
}
function exDiagram102(q,reveal=false){let fs=q.shape,positive=fs.filter(f=>f>0),base=positive.length?Math.min(...positive):1,left=$('hand').value==='left',x=i=>25+(left?5-i:i)*25,c=exChord100(q.root,q.chordType),div=el('div');div.className='ex-diagram102';let svg='<svg viewBox="0 0 180 170" role="img" aria-label="'+fs.map(v=>v<0?'×':v).join(' – ')+'">';for(let i=0;i<6;i++)svg+=`<path d="M${x(i)} 25V125" stroke="currentColor"/>`;for(let i=0;i<5;i++)svg+=`<path d="M25 ${25+i*25}H150" stroke="currentColor" stroke-width="${i===0&&base===1?3:1}"/>`;svg+=`<text x="5" y="42" fill="currentColor" font-size="11">${base}</text>`;fs.forEach((f,i)=>{let p=mod(q.tuning[i]+f),d=c.ds.find(d=>mod(pc(q.root)+d[0])===p),color=reveal&&d?colors[d[1]]||'#375f8d':'#64748b';if(f<=0)svg+=`<text x="${x(i)}" y="18" text-anchor="middle" fill="currentColor">${f===0?'○':'×'}</text>`;else svg+=`<circle cx="${x(i)}" cy="${37.5+(f-base)*25}" r="8" fill="${color}" stroke="currentColor"/>`;if(reveal&&f>=0)svg+=`<text x="${x(i)}" y="143" text-anchor="middle" font-size="9" fill="currentColor">${exFormat100(names[p])}</text>`;svg+=`<text x="${x(i)}" y="160" text-anchor="middle" font-size="9" fill="currentColor">${exFormat100(names[mod(q.tuning[i])])}</text>`});div.innerHTML=svg+'</svg>';return div}
