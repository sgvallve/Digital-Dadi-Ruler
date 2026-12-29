/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Independent reverse lookup of conventional key signatures; no change to active key until selected.
let signatureChoice93=0;
const identifyKeyText93={
 ca:['Identifica una tonalitat a partir de l’armadura','Selecciona l’armadura','Tonalitats possibles','L’armadura sola no determina la tonalitat de la peça.'],
 es:['Identifica una tonalidad a partir de la armadura','Selecciona la armadura','Tonalidades posibles','La armadura por sí sola no determina la tonalidad de la pieza.'],
 en:['Identify a key from its signature','Select the key signature','Possible keys','The key signature alone does not determine the key of a piece.'],
 fr:['Identifier une tonalité à partir de son armure','Choisissez l’armure','Tonalités possibles','L’armure seule ne détermine pas la tonalité du morceau.']
};
function identifyKeyPanel93(open){
 const l=identifyKeyText93[lang],k=keysText90[lang],d=el('details');d.className='identify-key93';d.open=open;
 keyDisclosure94(d,l[0],identifyKeyHelp93[lang]);
 const label=el('label',l[1]+' '),select=el('select');select.id='signatureChoice93';
 function description(n){return n===0?k.none:Math.abs(n)+' '+(n>0?(n===1?k.sharp:k.sharps):(n===-1?k.flat:k.flats));}
 for(const n of [0,1,2,3,4,5,6,7,-1,-2,-3,-4,-5,-6,-7])select.add(new Option(description(n),n));
 select.value=String(signatureChoice93);label.append(select);d.append(label);
 const result=el('div');result.className='identify-result93';d.append(result);
 function update(){const n=signatureChoice93,entry=keySignatures90.find(x=>x[2]===n),order=(n>0?sharpOrder90:flatOrder90).slice(0,Math.abs(n));result.replaceChildren(signatureStaff91(n,description(n)),el('p',order.length?order.map(note).join(' – '):k.none),el('strong',l[2]));const buttons=el('div');buttons.className='controls';for(const [i,mode] of ['major','natural'].entries())buttons.append(btn(note(entry[i])+' · '+(i?k.minor:k.major),()=>chooseKey90(entry[i],mode)));result.append(buttons,el('p',l[3]));}
 select.onchange=()=>{signatureChoice93=Number(select.value);update();};update();return d;
}
