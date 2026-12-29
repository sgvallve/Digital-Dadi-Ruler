/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Interval theory: diatonic distance and chromatic distance are independent.
const IntervalTheory86 = (() => {
  const letters = ['C','D','E','F','G','A','B'];
  const natural = [0,2,4,5,7,9,11];
  const mod = (n,m) => ((n%m)+m)%m;
  const baseline = degree => natural[mod(degree-1,7)] + 12*Math.floor((degree-1)/7);
  const perfect = degree => [0,3,4].includes(mod(degree-1,7));
  function quality(degree,semitones){
    const delta=semitones-baseline(degree);
    if(perfect(degree)) return delta===0?'P':delta>0?'A'.repeat(delta):'d'.repeat(-delta);
    return delta===0?'M':delta===-1?'m':delta>0?'A'.repeat(delta):'d'.repeat(-delta-1);
  }
  function parse(note,octave){
    const letter=letters.indexOf(note[0]);
    const accidental=[...note.slice(1)].reduce((n,c)=>n+(c==='♯'?1:c==='♭'?-1:0),0);
    return {note,octave:+octave,diatonic:+octave*7+letter,midi:(+octave+1)*12+natural[letter]+accidental};
  }
  function spell(midi,diatonic){
    const letter=mod(diatonic,7),octave=Math.floor(diatonic/7);
    const delta=midi-((octave+1)*12+natural[letter]);
    return parse(letters[letter]+(delta<0?'♭'.repeat(-delta):'♯'.repeat(delta)),octave);
  }
  function build(a,degree,semitones,dir){return spell(a.midi+dir*semitones,a.diatonic+dir*(degree-1));}
  function identify(a,b){
    const dir=Math.sign(b.diatonic-a.diatonic)||Math.sign(b.midi-a.midi)||1;
    const degree=Math.abs(b.diatonic-a.diatonic)+1;
    const semitones=dir*(b.midi-a.midi);
    return {degree,semitones:Math.abs(b.midi-a.midi),quality:quality(degree,semitones),dir};
  }
  const choices=[];
  for(let degree=1;degree<=15;degree++){
    const offsets=perfect(degree)?[-1,0,1]:[-2,-1,0,1];
    for(const delta of offsets){const semitones=baseline(degree)+delta;if(semitones>=0&&semitones<=24&&!(degree===1&&delta<0))choices.push({degree,semitones,quality:quality(degree,semitones),key:`${degree}:${semitones}`});}
  }
  function inverse(d){
    const octaves=d.degree===1?0:Math.floor((d.degree-2)/7);
    const degree=d.degree-7*octaves, baseSemi=d.semitones-12*octaves;
    if(baseSemi<0||baseSemi>12)return null;
    const inverted=9-degree, semitones=12-baseSemi;
    return {degree:inverted,semitones,quality:quality(inverted,semitones)};
  }
  function alternatives(a,b){
    const dir=Math.sign(b.midi-a.midi)||1, distance=Math.abs(b.midi-a.midi),out=[];
    for(const d of choices.filter(d=>d.semitones===distance)){
      const target=build(a,d.degree,d.semitones,dir);
      if(target.note.length<=3)out.push({...d,target});
    }
    return out;
  }
  return {parse,spell,build,identify,inverse,alternatives,choices,quality};
})();
