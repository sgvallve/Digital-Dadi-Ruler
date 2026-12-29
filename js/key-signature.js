/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Staff positions in treble clef, measured in half-line steps above E4.
const signaturePositions91={sharp:[8,5,9,6,3,7,4],flat:[4,7,3,6,2,5,1]};
function signatureStaff91(n,label){
 const ns='http://www.w3.org/2000/svg',svg=document.createElementNS(ns,'svg');
 const add=(tag,attrs)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);svg.append(e);return e;};
 svg.setAttribute('viewBox','0 0 260 100');svg.setAttribute('class','signature-staff91');svg.setAttribute('role','img');svg.setAttribute('aria-label',label);
 for(let i=0;i<5;i++)add('line',{x1:8,x2:252,y1:30+i*10,y2:30+i*10,stroke:'currentColor','stroke-width':1});
 // Original vector treble clef; spiral centered on G4 (y=60).
 add('path',{d:'M31 85 C16 95 14 78 24 79 C31 80 28 88 23 85 M31 85 C39 80 31 51 27 30 C23 12 35 0 38 13 C43 29 18 42 17 58 C15 74 40 77 43 61 C47 45 26 44 24 58 C23 64 28 68 33 65',fill:'none',stroke:'currentColor','stroke-width':2.8,'stroke-linecap':'round','stroke-linejoin':'round'});
 const positions=signaturePositions91[n>0?'sharp':'flat'];
 for(let i=0;i<Math.abs(n);i++){
  const x=62+i*24,y=70-5*positions[i];
  const g=add('g',{'transform':`translate(${x} ${y})`,'data-position':positions[i],'data-accidental':n>0?'sharp':'flat'});
  const p=document.createElementNS(ns,'path');p.setAttribute('d',n>0?'M-3 -12 V12 M3 -14 V10 M-7 -3 L7 -7 M-7 5 L7 1':'M-3 -17 V10 C14 1 7 -9 -3 -3');p.setAttribute('stroke','currentColor');p.setAttribute('stroke-width',n>0?'1.9':'2.2');p.setAttribute('fill','none');p.setAttribute('stroke-linecap','round');g.append(p);
 }
 return svg;
}
const signatureText91={
 ca:{title:'Armadura al pentagrama',sharp:'Ordre dels sostinguts',flat:'Ordre dels bemolls',help:`<h3>Què és una armadura?</h3><p>És el conjunt de sostinguts o bemolls escrits després de la clau. Afecten totes les octaves de les notes indicades, mentre no es modifiquin amb una alteració accidental.</p><h3>Ordre i posició</h3><p>Els sostinguts apareixen en l’ordre F C G D A E B; els bemolls en l’ordre B E A D G C F. La posició vertical correspon a la nota en clau de sol. C major i A menor no tenen alteracions a l’armadura.</p><h3>Exemple i ús</h3><p>A major i F♯ menor comparteixen F♯, C♯ i G♯. Selecciona una tonalitat al cercle per veure’n l’armadura. Una alteració accidental escrita davant d’una nota pot modificar-la dins del compàs. En menor harmònica s’eleva el VII grau; en menor melòdica ascendent, el VI i el VII. Aquestes alteracions addicionals no formen part de l’armadura.</p>`},
 es:{title:'Armadura en el pentagrama',sharp:'Orden de los sostenidos',flat:'Orden de los bemoles',help:`<h3>¿Qué es una armadura?</h3><p>Los sostenidos o bemoles escritos después de la clave afectan a todas las octavas de las notas indicadas, salvo modificación por una alteración accidental.</p><h3>Orden y posición</h3><p>Los sostenidos siguen F C G D A E B; los bemoles B E A D G C F. La posición vertical corresponde a la nota en clave de sol. C mayor y A menor no tienen alteraciones en la armadura.</p><h3>Ejemplo y uso</h3><p>A mayor y F♯ menor comparten F♯, C♯ y G♯. Selecciona una tonalidad en el círculo. Una alteración accidental delante de una nota puede modificarla dentro del compás. La menor armónica eleva el VII grado; la menor melódica ascendente, el VI y VII. Estas alteraciones adicionales no forman parte de la armadura.</p>`},
 en:{title:'Key signature on the staff',sharp:'Order of sharps',flat:'Order of flats',help:`<h3>What is a key signature?</h3><p>Sharps or flats written after the clef apply to all octaves of the indicated notes unless modified by an accidental.</p><h3>Order and position</h3><p>Sharps follow F C G D A E B; flats follow B E A D G C F. Vertical positions correspond to notes in treble clef. C major and A minor have no sharps or flats in their signatures.</p><h3>Example and use</h3><p>A major and F♯ minor share F♯, C♯ and G♯. Select a key on the circle to view its signature. An accidental before a note can modify it within a measure. Harmonic minor raises degree VII; ascending melodic minor raises VI and VII. These additional accidentals are not part of the key signature.</p>`},
 fr:{title:'Armure sur la portée',sharp:'Ordre des dièses',flat:'Ordre des bémols',help:`<h3>Qu’est-ce qu’une armure ?</h3><p>Les dièses ou bémols écrits après la clé s’appliquent à toutes les octaves des notes indiquées, sauf modification par une altération accidentelle.</p><h3>Ordre et position</h3><p>Les dièses suivent F C G D A E B ; les bémols B E A D G C F. La position verticale correspond à la note en clé de sol. C majeur et A mineur n’ont aucune altération à l’armure.</p><h3>Exemple et utilisation</h3><p>A majeur et F♯ mineur partagent F♯, C♯ et G♯. Sélectionnez une tonalité sur le cycle. Une altération accidentelle devant une note peut la modifier dans la mesure. Le mineur harmonique hausse le VIIe degré ; le mineur mélodique ascendant, les VIe et VIIe degrés. Ces altérations supplémentaires ne font pas partie de l’armure.</p>`}
};
function signaturePanel91(entry){
 const l=signatureText91[lang],n=entry[2],p=el('div');p.className='signature-panel91';
 const heading=el('div');heading.className='controls';heading.append(el('strong',l.title),helpButton(l.title,l.help,true));p.append(heading);
 const order=n>0?sharpOrder90:flatOrder90;
 p.append(signatureStaff91(n,l.title+' · '+(n?order.slice(0,Math.abs(n)).map(note).join(', '):keysText90[lang].none)));
 for(const [title,notes] of [[l.sharp,sharpOrder90],[l.flat,flatOrder90]]){const row=el('div');row.className='signature-order91';row.append(el('span',title+': '),el('span',notes.map(note).join(' – ')));p.append(row);}
 return p;
}
