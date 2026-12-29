/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Interval module UI. The chord and progression views are not modified.
function intervalLabel86(d){
 const l=intervalUI86[lang],degree=l.degrees[d.degree-1]||String(d.degree),q=d.quality;
 let adjective=(d.degree!==1?l.feminine?.[q[0]]:null)||l.q[q[0]]||q||l.q.P;
 if(q.length>1)adjective=(q.length===2?l.double:q.length+'×')+' '+adjective;
 return lang==='en'?`${adjective} ${degree.toLowerCase()}`:`${degree} ${adjective}`;
}
function intervalStateDefaults86(){return {mode:0,root:'C',end:'G',dir:1,choice:'5:7',octave:3,endOctave:3,patternAll:false,revealed:false,picks:[],anchor:null};}
function intervalPitchText86(p){return note(p.note)+p.octave;}
function intervalPoint86(pos){const midi=tuning[pos.string]+pos.fret;return IntervalTheory86.parse(names[mod(midi)],Math.floor(midi/12)-1);}
// Enumerate only pitches playable on the currently displayed fretboard.
function intervalPlayable86(max){return new Set(tuning.flatMap(m=>Array.from({length:max+1},(_,f)=>m+f)));}
function intervalOctaves86(n,playable){const T=IntervalTheory86;const zero=T.parse(n,0).midi;return [...new Set([...playable].filter(m=>(m-zero)%12===0).map(m=>(m-zero)/12))].sort((a,b)=>a-b);}
function normalizeIntervalNote86(s,key,octKey,playable){const T=IntervalTheory86;let os=intervalOctaves86(s[key],playable);if(!os.length){const target=T.parse(s[key],s[octKey]).midi;const nearest=[...playable].sort((a,b)=>Math.abs(a-target)-Math.abs(b-target))[0];s[key]=names[mod(nearest)];os=intervalOctaves86(s[key],playable);}if(!os.includes(+s[octKey]))s[octKey]=os.reduce((best,o)=>Math.abs(o-s[octKey])<Math.abs(best-s[octKey])?o:best,os[0]);}
function intervalNoteFields86(label,key,octKey,s,change,playable){const l=intervalUI86[lang],items=rootItems();for(const letter of letters)for(const acc of ['♭♭','♯♯']){const n=letter+acc;if(!items.some(x=>x[0]===n))items.push([n,note(n)]);}if(!items.some(x=>x[0]===s[key]))items.push([s[key],note(s[key])]);const available=items.filter(x=>intervalOctaves86(x[0],playable).length);const octaves=intervalOctaves86(s[key],playable).map(o=>[o,String(o)]);return [field8(label,select8(available,s[key],v=>{s[key]=v;change()})),field8(l.oct,select8(octaves,s[octKey],v=>{s[octKey]=+v;change()}))];}
function renderIntervals86(){
 parkFrets();stopAudio();const p=$('intervalModule'),l=intervalUI86[lang],t=mt(),s=intervalState,T=IntervalTheory86;
 const oldScroll=p.querySelector('.scroll')?.scrollLeft||0;
 p.replaceChildren(el('h2',t[2]));
 const modes=group8(...l.modes.map((title,i)=>{const pair=el('span');pair.className='tabpair';const b=btn(title,()=>{if(s.mode!==i){s.picks=[];s.revealed=false;s.mode=i;renderInterval()}});b.classList.toggle('active',s.mode===i);b.setAttribute('aria-pressed',String(s.mode===i));pair.append(b,helpButton(title,intervalHelpHTML86(i),true));return pair;}));p.append(modes);
 const max=+$('frets').value;
 s.picks=s.picks.filter(x=>x.fret<=max);if(s.anchor?.fret>max)s.anchor=null;
 if(s.mode===1&&s.picks.length){const a=intervalPoint86(s.picks[0]);s.root=a.note;s.octave=a.octave;if(s.picks.length===2){const b=intervalPoint86(s.picks[1]);s.end=b.note;s.endOctave=b.octave;}}
 const playable=intervalPlayable86(max);
 const contextKey=tuning.join(',')+':'+max;if(s.contextKey!==contextKey){s.revealed=false;s.contextKey=contextKey;}
 normalizeIntervalNote86(s,'root','octave',playable);normalizeIntervalNote86(s,'end','endOctave',playable);
 const refresh=()=>{s.picks=[];s.revealed=false;renderInterval()};
 let a=T.parse(s.root,s.octave),b,d;
 if(s.mode===2){if(!s.anchor)s.anchor={string:1,fret:3};a=intervalPoint86(s.anchor);}
 const availableChoices=T.choices.filter(x=>s.mode===2&&s.patternAll?[...playable].some(m=>mod(m)===mod(a.midi+s.dir*x.semitones)):playable.has(a.midi+s.dir*x.semitones));
 let choice=availableChoices.find(x=>x.key===s.choice)||availableChoices.find(x=>x.key==='5:7')||availableChoices[0];
 if(s.mode!==1)s.choice=choice.key;
 if(s.mode===1){b=T.parse(s.end,s.endOctave);d=T.identify(a,b);}else{d={...choice,dir:s.dir};b=T.build(a,d.degree,d.semitones,s.dir);if(s.mode===0){s.end=b.note;s.endOctave=b.octave;}}
 const controls=group8();controls.classList.add('interval-controls861');
 if(s.mode!==2)controls.append(...intervalNoteFields86(t[21],'root','octave',s,refresh,playable));
 if(s.mode===1)controls.append(...intervalNoteFields86(t[22],'end','endOctave',s,refresh,playable));
 else controls.append(field8(l.direction,select8([[1,t[8]],[-1,t[9]]],s.dir,v=>{s.dir=+v;renderInterval()})),field8(t[12],select8(availableChoices.map(x=>[x.key,`${intervalLabel86(x)} · ${x.semitones}`]),choice.key,v=>{s.choice=v;renderInterval()})));
 if(s.mode===2)controls.append(field8(l.display,select8([[0,l.exact],[1,l.all]],+s.patternAll,v=>{s.patternAll=!!+v;renderInterval()})));
 if(s.mode===2)p.append(el('p',l.patternIntro));
 p.append(controls);
 const result=el('div');result.className='module-result';
 const waiting=s.mode===1&&s.picks.length===1;
 if(s.mode===2)result.append(el('p',`${l.ref}: ${intervalPitchText86(a)} · ${l.string} ${6-s.anchor.string} · ${l.fret} ${s.anchor.fret}`));
 if(waiting)result.append(el('h3',`${intervalPitchText86(a)} → …`));
 else{
 if(s.mode!==1||s.revealed)result.append(el('h3',`${intervalPitchText86(a)} → ${intervalPitchText86(b)} · ${intervalLabel86(d)}`),el('p',`${d.semitones} ${t[10]} · ${d.semitones/2} ${t[11]}`));
 else result.append(el('h3',`${intervalPitchText86(a)} → ${intervalPitchText86(b)}`),btn(l.reveal,()=>{s.revealed=true;renderInterval()}));
 result.append(group8(btn(t[23],()=>play([a.midi,b.midi],+$('volume').value,.8)),btn(t[24],()=>play([a.midi,b.midi],+$('volume').value,0)),btn(audioLabels[lang][0],stopAudio)));

 }
 if(s.mode!==2)p.append(result);
 const heading=el('h3',dict.fretboard),slot=el('div'),board=el('div');board.className='scroll';p.append(heading,boardTuning843(),slot);moveFrets(slot);
 if(s.mode===1)p.append(el('p',l.pick),btn(l.reset,()=>{s.picks=[];s.revealed=false;renderInterval()}));
 p.append(board);if(s.mode===2)p.append(result);
 const chord={root:a.note,ds:[],notes:[]};drawBoard(board,chord);
 let hits=0;
 for(const cell of board.querySelectorAll('[data-midi]')){
 const midi=+cell.dataset.midi,point={string:+cell.dataset.string,fret:+cell.dataset.fret};
 const selected=x=>x&&x.string===point.string&&x.fret===point.fret;
 let rootHit=s.mode===2?selected(s.anchor):s.mode===1&&s.picks.length?selected(s.picks[0]):midi===a.midi;
 let endHit=!waiting&&(s.mode===2&&s.patternAll?mod(midi)===mod(b.midi):s.mode===1&&s.picks.length===2?selected(s.picks[1]):midi===b.midi);
 if(endHit)hits++;
 if(rootHit||endHit){const text=cell.querySelector('text'),rect=document.createElementNS('http://www.w3.org/2000/svg','rect');rect.setAttribute('x',+text.getAttribute('x')-17);rect.setAttribute('y',+text.getAttribute('y')-13);rect.setAttribute('width',34);rect.setAttribute('height',18);rect.setAttribute('rx',8);rect.setAttribute('fill',rootHit?colors[1]:(s.mode===1&&!s.revealed?'#526f82':(colors[(d.degree-1)%7+1]||'#276b68')));if(rootHit)rect.setAttribute('class','root-mark');cell.insertBefore(rect,text);text.setAttribute('fill','white');text.textContent=note(rootHit?a.note:b.note);}
 if(s.mode!==0){cell.onclick=()=>{if(s.mode===1){s.revealed=false;if(s.picks.length>=2)s.picks=[];s.picks.push(point);}else s.anchor=point;renderInterval();};}
 }
 if(s.mode===2&&!hits)p.append(el('p',l.missing));board.scrollLeft=oldScroll;
}
