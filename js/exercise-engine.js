/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// A question is immutable session data: no DOM, no persistent storage.
const exShuffle100=a=>{a=[...a];for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const exRoman100=['I','II','III','IV','V','VI','VII'];
const exTypes100=[{topic:0,mode:1},{topic:1,mode:0},{topic:2,mode:2},{topic:3,mode:0},{topic:4,mode:1},{topic:5,mode:0},{topic:6,mode:3},{topic:1,mode:2},{topic:3,mode:2},{topic:0,mode:0},{topic:1,mode:1}];
exTypes100.push({topic:3,mode:1},{topic:3,mode:1},{topic:2,mode:1},{topic:2,mode:1},{topic:3,mode:0},{topic:3,mode:0},{topic:3,mode:0},{topic:3,mode:0},{topic:3,mode:1});
function exChord100(r,k){return progressionChord872(r,k)}
function exChordLabel100(c){let k=Object.keys(presets).find(k=>presets[k].length===c.ds.length&&presets[k].every(x=>c.ds.some(d=>d[2]===x)));return k?exSymbol100(c.root,k):c.root+" ("+c.ds.map(d=>d[2]).join(" ")+")"}
function exSymbol100(r,k){return r+(k==='major'?'':k)}
function exPool100(cfg){let pool=[],n=cfg.level,rs=n===0?['C','D','E','F','G','A','B']:names,ks=keySignatures90.filter(k=>Math.abs(k[2])<=(n===0?2:n===1?5:7));
function add(type,args,answer,options,extra={}){let {topic,mode}=exTypes100[type];if(!cfg.topics.includes(topic)||!cfg.modes.includes(mode))return;let opts=[...new Set(options)].filter(x=>x!==answer);if(!extra.multi&&opts.length===0)return;pool.push({type,topic,mode,args,answer,options:exShuffle100([answer,...exShuffle100(opts).slice(0,3)]),...extra})}
for(let s=0;s<6;s++)for(let f=cfg.lo;f<=cfg.hi;f++){let p=mod(cfg.tuning[s]+f);if(n===0&&!base.includes(p))continue;add(0,[],names[p],n===0?letters:names,{s,f,tuning:cfg.tuning,explain:`${names[mod(cfg.tuning[s])]} + ${f} = ${names[p]}`})}
for(let r of rs){for(let d=1;d<=(n===0?7:n===1?12:19);d++){let a=names[mod(pc(r)+d)];add(1,[d,r],a,names,{explain:`${r} + ${d} = ${a}`});add(7,[r],a,names,{audio:[[60+pc(r)],[60+pc(r)+d]],explain:`${r} → ${a} · ${d}`})}
for(let [i,k] of ['major','m','dim','aug'].entries()){if(n===0&&i>1)continue;let c=exChord100(r,k);add(2,[],String(i),n===0?['0','1']:['0','1','2','3'],{audio:[c.ds.map(d=>60+pc(r)+d[0])],quality:true,explain:c.notes.join(' – ')})}
let types=n===0?['major','m','dim']:n===1?['major','m','dim','aug','7','maj7','m7','m7♭5','6']:Object.keys(presets);for(let k of types){let c=exChord100(r,k);let a=c.pcs.map(x=>names[x]);add(3,[exSymbol100(r,k)],a,[],{multi:true,options:names,explain:c.notes.join(' – '),root:r,chordType:k})}
for(let k of n===0?['6','7','maj7']:['6','7','maj7','add9']){let c=exChord100(r,k),d=c.ds.at(-1),a=names[mod(pc(r)+d[0])];add(8,[r],a,[...names].filter(x=>!exChord100(r,'major').pcs.includes(pc(x))),{audio:[exChord100(r,'major').ds.map(d=>60+pc(r)+d[0]),c.ds.map(d=>60+pc(r)+d[0])],explain:exSymbol100(r,k)+' · '+c.notes.join(' – ')})}
}
for(let k of ks){let r=k[0],count=k[2];add(4,[count===0?'0':`${Math.abs(count)}${count>0?'♯':'♭'}`],r,ks.map(x=>x[0]),{signature:count,explain:`${r} / ${k[1]}m`});let cs=harmonizeChords872(r,'major',n===0?3:4);cs.forEach((c,i)=>add(5,[exRoman100[i],r,String(n===0?3:4)],exChordLabel100(c),cs.map(exChordLabel100),{explain:c.notes.join(' – '),harmonyRoot:r,harmonySize:n===0?3:4,harmonyDegree:i})); }
// Use existing harmonic templates, with a difficulty-dependent repertoire.
for(let model of progressionPresets876){
 if(n===0 && model.category!=='major')continue;
 if(n===1 && (model.category==='chromatic'||model.bars.length>12))continue;
 for(let k of ks){let r=model.scale==='major'?k[0]:k[1];
 let bars=model.bars.map(b=>b.map(t=>presetChord876(t,r))),rows=bars.flat(),chords=rows.map(([root,type])=>exChord100(root,type)),labels=rows.map(([root,type])=>exSymbol100(root,type));
 let beats=bars.flatMap(b=>b.map(()=>1/b.length));
 for(let i=0;i<rows.length;i++){let c=chords[i],opts=[...labels,...['major','m','7','m7','maj7'].map(k=>exSymbol100(c.root,k))];
 // Avoid enharmonically equivalent distractors.
 opts=opts.filter(x=>x===labels[i]||!rows.some(([root,type],j)=>labels[j]===x&&pc(root)===pc(c.root)&&type===rows[i][1]));
 add(6,[r],labels[i],opts,{model:model.id,minor:model.scale!=='major',progress:labels.map((x,j)=>i===j?'?':x),hiddenIndex:i,beats,audio:chords.map(c=>c.ds.map(d=>48+pc(c.root)+d[0])),explain:labels.join(' – ')});
 }
 }
}
// Reverse fretboard questions: one specified string, one answer pitch class.
for(let s=0;s<6;s++)for(let f=cfg.lo;f<=cfg.hi;f++){let p=mod(cfg.tuning[s]+f);if(n===0&&!base.includes(p))continue;let matches=[];for(let j=cfg.lo;j<=cfg.hi;j++)if(mod(cfg.tuning[s]+j)===p)matches.push(String(j));if(matches.length!==1)continue;let opts=Array.from({length:cfg.hi-cfg.lo+1},(_,i)=>String(cfg.lo+i));if(opts.length<2)continue;add(9,[names[p],6-s,cfg.lo,cfg.hi],String(f),opts,{explain:`${names[mod(cfg.tuning[s])]} + ${f} = ${names[p]}`});}
// Two positions on one string: interval size is unambiguous in semitones.
for(let s=0;s<6;s++)for(let f=cfg.lo;f<cfg.hi;f++)for(let g=f+1;g<=Math.min(cfg.hi,f+(n===0?7:n===1?12:19));g++){let d=g-f;if(n===0&&![2,3,4,5,7].includes(d))continue;add(10,[],String(d),Array.from({length:n===0?7:n===1?12:19},(_,i)=>String(i+1)),{s,f,f2:g,tuning:cfg.tuning,explain:`${names[mod(cfg.tuning[s]+f)]} → ${names[mod(cfg.tuning[s]+g)]} · ${d}`});}

exAddChords102(cfg,rs,add);
exAddKeys103(cfg,ks,add);
exAddProgressions104(cfg,ks,add);
exAddAudio105(cfg,rs,add);
exAddListening106(cfg,ks,add);
return exShuffle100([...new Map(pool.map(q=>[JSON.stringify([q.type,q.args,q.answer,q.s,q.f,q.f2,q.shape,q.signature,q.progress,q.audio]),q])).values()])}
