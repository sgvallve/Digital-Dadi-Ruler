/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
function haParse(text,cap=8){
 const basses=[];const clean=text.replace(/[^|\s]+/g,token=>{const m=token.match(/^(.+)\/([A-G][#♯b♭]{0,2})$/);if(!m){if(!/^(—|-|–)$/.test(token))basses.push(null);return token;}basses.push(ioNormalize874(m[2]));return m[1];});
 const bars=ioParseText874(clean,cap);let i=0;for(const bar of bars)for(const r of bar){const bass=basses[i++];if(bass)r[4]=bass;}return bars;
}
function haAnalyse(bars,tonic,scale){
 const rows=bars.flatMap((bar,i)=>bar.length?bar.map((r,j)=>({bar:i+1,position:j+1,barSize:bar.length,units:r[2],type:r[1],choice:r[3]||null,c:makePreset(r[0],r[1]),bass:r[4]||null,events:[],local:[],functions:[],resolution:[]})):[null]);
 const p=r=>pc(r.c.root), has=(r,n)=>r.c.pcs.includes(mod(p(r)+n)), symbol=(r,x)=>r.c.ds.some(d=>d[2]===x), maj=r=>symbol(r,'3')&&!symbol(r,'♭3')&&symbol(r,'5'), min=r=>symbol(r,'♭3')&&!symbol(r,'3')&&symbol(r,'5'), dom=r=>symbol(r,'3')&&symbol(r,'♭7')&&!symbol(r,'7'), half=r=>symbol(r,'♭3')&&symbol(r,'♭5')&&symbol(r,'♭7'), dim=r=>symbol(r,'♭3')&&symbol(r,'♭5')&&!symbol(r,'5')&&!symbol(r,'♭7'), target=r=>(maj(r)&&!dom(r)&&!symbol(r,'♭7'))||min(r), delta=(a,b)=>mod(p(a)-p(b));
 const add=(rs,id,t=null)=>rs.forEach(r=>{if(!r.events.includes(id))r.events.push(id);if(t){let k=t.c.root+'|'+(min(t)?'natural':'major');if(!r.local.includes(k))r.local.push(k)}});
 const degreeRoot=r=>{let i=mod7(letters.indexOf(r.c.root[0])-letters.indexOf(tonic[0])),n=mod(pc(r.c.root)-pc(tonic)-scales[scale][i]);if(n>6)n-=12;return (n<0?'♭'.repeat(-n):'♯'.repeat(n))+['I','II','III','IV','V','VI','VII'][i]};
 let resolves=[];
 const isMajor=scale==='major', root=pc(tonic), rel=r=>mod(p(r)-root), sus=r=>!symbol(r,'3')&&!symbol(r,'♭3')&&(symbol(r,'2')||symbol(r,'4'));
 const families=isMajor?[[0,4,9],[2,5],[7,11]]:[[0,3,8],[2,5],[7,11]];
 const familyDegrees=isMajor?[[0,2,5],[1,3],[4,6]]:[[0,2,5],[1,3],[4,6]];

 for(let i=0;i<rows.length;i++){let a=rows[i],b=rows[i+1],c=rows[i+2];if(!a)continue;let d=progressionDegree871(a.c,tonic,scale);a.degree=d.label;a.diatonic=d.diatonic;
 if(a.bass){const offset=mod(pc(a.bass)-p(a));a.degree+='/'+a.bass;if(!scales[scale].some(n=>mod(root+n)===pc(a.bass)))a.diatonic=false;const degree=a.c.ds.find(x=>mod(x[0])===offset)?.[1];a.inversion=degree===1?0:degree===3?1:degree===5?2:degree===7?3:degree===undefined?4:5;if(rel(a)===0&&a.inversion===1&&target(a))add([a],66);}
 if(a.diatonic){const f=families.findIndex(xs=>xs.includes(rel(a)));if(f>=0&&!(f===2&&!dom(a)&&!maj(a)&&!dim(a)&&!half(a))){a.family=f;const roman=['I','II','III','IV','V','VI','VII'];a.alternatives=familyDegrees[f].filter(i=>scales[scale][i]!==rel(a)&&families[f].includes(scales[scale][i])).map(i=>roman[i]);}}
 if(b){
   // ii–V without requiring a following tonic; minor/major target is provisional.
   if(dom(b)&&delta(b,a)===5&&((min(a)&&symbol(a,'♭7'))||half(a))){add([a,b],60);a.functions.push('ii–V → '+spell(b.c.root,5,4));}
   if(dom(b)&&delta(b,a)===11&&((min(a)&&symbol(a,'♭7'))||half(a))){add([a,b],61);a.functions.push('ii–subV → '+spell(a.c.root,10,7));}
   if(rel(a)===5&&min(a)&&rel(b)===0&&maj(b)&&!dom(b))add([a,b],62,b);
   if(rel(a)===0&&sus(a)&&rel(b)===0&&(maj(b)||min(b))&&!dom(b))add([a,b],63,b);
   if(dom(a)&&rel(a)===7&&rel(b)===(isMajor?9:8)&&target(b))add([a,b],64);
   if(dom(a)&&target(b)&&rel(a)!==7&&(delta(a,b)===4||(delta(a,b)===10&&symbol(a,'♭9')))){add([a,b],65);}
   
   
 }
 if(dom(a)&&(!b||![0,7,1,10,4].includes(delta(a,b)))&&rel(a)!==7){let t=spell(a.c.root,5,4);let fake=makePreset(t,'m');if(progressionDegree871(fake,tonic,scale).diatonic||progressionDegree871(makePreset(t,'major'),tonic,scale).diatonic){add([a],67);a.functions.push('V7 → '+t+'?');}}
 if(b&&c&&min(a)&&dom(b)&&maj(c)&&!dom(c)&&delta(a,c)===5&&delta(b,c)===10)add([a,b,c],68,c);
 if(!d.diatonic&&scale==='major'&&a.c.pcs.every(x=>scales.natural.some(n=>mod(pc(tonic)+n)===x)))add([a],22);
 if(b&&target(b)&&dom(a)){let rel=delta(a,b);if(rel===7){add([a,b],24,b);resolves.push({i:i+1,r:b});b.resolution.push(b.c.root+'|'+(min(b)?'natural':'major'));if(p(b)!==pc(tonic)){add([a],18,b);a.functions.push('V7/'+degreeRoot(b));}}if(rel===1){add([a,b],19,b);a.functions.push('subV7/'+degreeRoot(b));b.resolution.push(b.c.root+'|'+(min(b)?'natural':'major'));}if(rel===10&&maj(b)&&!has(b,10)){add([a,b],20,b);a.functions.push('♭VII7/'+degreeRoot(b));b.resolution.push(b.c.root+'|major');}}
 if(b&&dom(a)&&delta(a,b)===7&&(target(b)||dom(b))){a.dominantTarget=chordName(b.c)+(b.bass?'/'+note(b.bass):'');if(dom(b)){a.functions.push('V7/'+degreeRoot(b));add([a],18);add([a,b],82);}}
 if(b&&c&&target(c)&&dom(b)&&delta(b,c)===7&&delta(a,c)===2&&((maj(c)&&min(a)&&symbol(a,'♭7'))||(min(c)&&(half(a)||(min(a)&&symbol(a,'♭7')))))){add([a,b,c],23,c);let different=p(c)!==pc(tonic)||(min(c)===(scale==='major'));if(different){const localScale=min(c)?'natural':'major';if(d.diatonic&&progressionDegree871(a.c,c.c.root,localScale).diatonic)a.pivot=true;}}
 if(b&&c&&dim(b)&&delta(b,a)===1&&delta(c,b)===1&&target(c))add([b],21,c);
 if(b&&c&&rows[i+3]&&rows[i+4]){let e=rows[i+3],f=rows[i+4];if(maj(a)&&min(b)&&min(c)&&dom(e)&&maj(f)&&p(a)===p(f)&&delta(b,a)===9&&delta(c,a)===2&&delta(e,a)===7)add([a,b,c,e,f],25,f);if(maj(a)&&dom(b)&&dom(c)&&dom(e)&&target(f)&&p(a)===p(f)&&delta(b,a)===9&&delta(c,a)===2&&delta(e,a)===7)add([a,b,c,e,f],69,f);}
 }
 for(let i=0;i+2<resolves.length;i++){let z=resolves.slice(i,i+3);if(z.every(x=>maj(x.r)&&!has(x.r,10))&&[4,8].includes(delta(z[1].r,z[0].r))&&delta(z[2].r,z[1].r)===delta(z[1].r,z[0].r)&&z[2].i-z[0].i<=8&&rows.slice(z[0].i,z[2].i+1).every(Boolean))for(const x of z)add([x.r],26,x.r);}
 // Longer diatonic patterns take precedence over their own shorter fragments.
 if(isMajor){const patterns=[[[0,5,7,0],71],[[0,9,5,7],75],[[0,7,9,5],76],[[9,5,0,7],77],[[0,9,2,7],78],[[0,5,7],70],[[0,7,0],72],[[0,5,0],73],[[5,7,0],74]];
 const covered=new Set();for(const [seq,id] of patterns)for(let i=0;i+seq.length<=rows.length;i++){const part=rows.slice(i,i+seq.length);if(part.every((r,j)=>r&&rel(r)===seq[j]&&(seq[j]===9||seq[j]===2?min(r):seq[j]===7?maj(r)||dom(r):maj(r)&&!dom(r))&&r.diatonic)&&!part.every((_,j)=>covered.has(i+j))){add(part,id);part.forEach((_,j)=>covered.add(i+j));}}
 }
 // Recognise the common twelve-bar blues skeleton, including quick change and jazz endings.
 for(let i=0;i+12<=bars.length;i++){let b=bars.slice(i,i+12);const rootAt=(j,n,seventh=false)=>b[j].some(r=>{const ds=makePreset(r[0],r[1]).ds;return mod(pc(r[0])-root)===n&&ds.some(d=>d[2]==='3')&&(!seventh||ds.some(d=>d[2]==='♭7'));});if([0,2,3,6].every(j=>rootAt(j,0,true))&&(rootAt(1,0,true)||rootAt(1,5,true))&&[4,5].every(j=>rootAt(j,5,true))&&(rootAt(8,7,true)||rootAt(9,7,true)||rootAt(11,7,true))){add(rows.filter(r=>r&&r.bar>=i+1&&r.bar<=i+12),79);}}
 for(const r of rows.filter(Boolean)){if(!r.local.length)r.local.push(tonic+'|'+scale);}
 return rows.filter(Boolean);
}
