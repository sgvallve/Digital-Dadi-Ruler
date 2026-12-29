/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Tonal analysis is optional, independent of playback and persistent storage.
function progressionDegree871(chord, tonic, scale){
 if(!scales[scale])return null;
 const degree=mod7(letters.indexOf(chord.root[0])-letters.indexOf(tonic[0]));
 const offset=mod(pc(chord.root)-pc(tonic)-scales[scale][degree]);
 const alteration=offset>6?offset-12:offset;
 const roman=['I','II','III','IV','V','VI','VII'][degree];
 const suffix=chordName(chord).slice(note(chord.root).length);
 const pitches=new Set(scales[scale].map(n=>mod(pc(tonic)+n)));
 return {label:(alteration<0?'♭'.repeat(-alteration):'♯'.repeat(alteration))+roman+suffix,diatonic:chord.notes.every(n=>pitches.has(pc(n)))};
}
function progressionDegreeBadge871(chord,side){
 const s=progression, d=progressionDegree871(chord,side?s.to:s.from,s.keyScale);
 if(!d)return null;
 const wrap=el('span',d.label);wrap.className='degree871';
 if(!d.diatonic){wrap.append(el('small',keyText871[lang][2]));wrap.classList.add('non-diatonic871');}
 return wrap;
}
function progressionKeyControl871(s){
 const l=keyText871[lang];
 return group8(field8(l[0],select8([['',l[1]],...Object.keys(scales).map(k=>[k,dict[k]])],s.keyScale||'',v=>{s.keyScale=v;renderProgress()})),helpButton(l[0],keyHelp871[lang],true));
}
