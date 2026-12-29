/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Presets are relative harmonic templates; no persistent storage.
const presetCategories876=['major','minor','blues','jazz','chromatic'];
let presetSelection876={category:'major',id:'major0',open:false};
function presetChord876(token,tonic){
 const m=token.match(/^([♭♯]*)(VII|VI|IV|V|III|II|I)(.*)$/);
 if(!m)throw Error('Invalid preset degree: '+token);
 const degree=['I','II','III','IV','V','VI','VII'].indexOf(m[2])+1;
 const semi=scales.major[degree-1]+[...m[1]].reduce((n,x)=>n+(x==='♯'?1:-1),0);
 const type=m[3]||'major';
 if(!Object.prototype.hasOwnProperty.call(presets,type))throw Error('Invalid preset chord type: '+type);
 let root=spell(tonic,semi,degree);
 // The portable file format supports at most double accidentals.
 if(root.length>3)root=names[mod(pc(tonic)+semi)];
 return [root,type,1];
}
function presetBars876(preset,tonic,cap){return preset.bars.map(b=>distribute82(b.map(t=>presetChord876(t,tonic)),cap));}
function progressionPresetsControl876(s){
 const l=presetText876[lang],box=el('details');box.className='progression-presets876';box.open=presetSelection876.open;
 box.ontoggle=()=>{presetSelection876.open=box.open};
 const summary=el('summary',l.title);summary.append(helpButton(l.title,presetHelp876[lang],true));box.append(summary);
 const body=el('div');box.append(body);
 const status=el('p');status.className='io-feedback741 preset-status876';status.setAttribute('role','status');status.setAttribute('aria-live','polite');
 function refresh(){
  const category=presetSelection876.category,choices=progressionPresets876.filter(p=>p.category===category);
  const p=choices.find(p=>p.id===presetSelection876.id)||choices[0];presetSelection876.id=p.id;
  const bars=presetBars876(p,s.from,meterUnits());
  body.replaceChildren(group8(field8(l.category,select8(presetCategories876.map((k,i)=>[k,l.cats[i]]),category,v=>{presetSelection876.category=v;refresh()})),field8(l.preset,select8(choices.map(p=>[p.id,p.name[lang]]),p.id,v=>{presetSelection876.id=v;refresh()}))));
  body.append(el('p',p.description[lang]),el('p',l.reference+': '+note(s.from)+' · '+dict[p.scale]+' · '+bars.length+' '+l.bars+' · '+l.meter+': '+s.meter));
  const heading=el('h4',l.preview),preview=el('div');preview.className='preset-preview876';
  bars.forEach((b,i)=>{
   if(p.sections?.[i]){const section=el('strong',p.sections[i]);section.className='preset-section876';preview.append(section)}
   const card=el('div');card.className='preset-bar876';card.append(el('small',String(i+1)),el('strong',b.map(r=>chordName(makePreset(r[0],r[1]))).join(' · ')),el('span',p.bars[i].join(' · ')));preview.append(card);
  });
  body.append(heading,el('small',l.degrees),preview,el('p',l.replace),btn(l.load,()=>{
   stopAudio();s.bars=structuredClone(bars);s.keyScale=p.scale;s.transpose=false;renderProgress();
   const fresh=document.querySelector('.progression-presets876');if(fresh){fresh.open=true;fresh.querySelector('.preset-status876').textContent='✓ '+l.loaded+': '+bars.length+' '+l.bars;}
  }));
  status.textContent='';body.append(status);
 }
 refresh();return box;
}
