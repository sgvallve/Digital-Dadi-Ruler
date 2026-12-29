/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Localized pedagogical content and rich help renderer for triads.
const triadHelpTexts8511={
  "ca": [
    "Què és una tríada?",
    "Una tríada és un acord de tres notes diferents. En les tríades majors i menors són la fonamental, la tercera i la quinta. Per exemple, C major conté C, E i G.",
    "Què és una inversió?",
    "La inversió depèn de la nota que sona més greu (el baix), no de l’ordre de les altres notes. Les mateixes tres notes poden donar disposicions amb sonoritats diferents.",
    "Disposició",
    "Nota al baix",
    "Notes de greu a agut",
    "Fonamental",
    "Tercera",
    "Quinta",
    "Exemple a la guitarra",
    "C major amb afinació estàndard (E–A–D–G–B–E), a les tres primeres cordes. Els diagrames són un exemple fix en aquesta afinació, independentment de l’afinació activa.",
    "Per a què serveixen les inversions?",
    "Permeten connectar acords amb menys moviment de la mà, crear línies de baix melòdiques, variar la sonoritat i escollir la nota més aguda en un arranjament de guitarra o fingerpicking.",
    "Com utilitzar aquesta secció?",
    "Selecciona un grup de cordes, una inversió i una zona del mànec. Escolta cada digitació o prem «Mostra al mànec» per veure-la directament a la guitarra interactiva.",
    "Consideracions",
    "Si l’acord té setenes o altres extensions, es mostra la seva tríada de base quan es pot determinar inequívocament. Les digitacions de la pestanya es calculen amb l’afinació actual."
  ],
  "es": [
    "¿Qué es una tríada?",
    "Una tríada es un acorde de tres notas distintas. En las tríadas mayores y menores son la fundamental, la tercera y la quinta. Por ejemplo, C mayor contiene C, E y G.",
    "¿Qué es una inversión?",
    "La inversión depende de la nota más grave (el bajo), no del orden de las demás notas. Las mismas tres notas pueden formar disposiciones con sonoridades distintas.",
    "Disposición",
    "Nota del bajo",
    "Notas de grave a agudo",
    "Fundamental",
    "Tercera",
    "Quinta",
    "Ejemplo en la guitarra",
    "C mayor en afinación estándar (E–A–D–G–B–E), en las tres primeras cuerdas. Los diagramas son un ejemplo fijo en esta afinación, independientemente de la afinación activa.",
    "¿Para qué sirven las inversiones?",
    "Permiten conectar acordes con menos desplazamientos de la mano, crear líneas de bajo melódicas, variar la sonoridad y elegir la nota más aguda en un arreglo de guitarra o fingerpicking.",
    "¿Cómo utilizar esta sección?",
    "Selecciona un grupo de cuerdas, una inversión y una zona del mástil. Escucha cada digitación o pulsa «Mostrar en el mástil» para verla directamente en la guitarra interactiva.",
    "Consideraciones",
    "Si el acorde contiene séptimas u otras extensiones, se muestra su tríada de base cuando se puede determinar inequívocamente. Las digitaciones de la pestaña se calculan con la afinación actual."
  ],
  "en": [
    "What is a triad?",
    "A triad is a chord made of three distinct notes. In major and minor triads these are the root, third and fifth. For example, C major contains C, E and G.",
    "What is an inversion?",
    "An inversion is determined by the lowest sounding note (the bass), not the order of the other notes. The same three notes can be arranged to produce different sounds.",
    "Position",
    "Bass note",
    "Notes from low to high",
    "Root",
    "Third",
    "Fifth",
    "Guitar example",
    "C major in standard tuning (E–A–D–G–B–E), on the three highest strings. These diagrams are a fixed standard-tuning example, regardless of the active tuning.",
    "Why use inversions?",
    "They help connect chords with less hand movement, create melodic bass lines, vary chord voicings and choose the highest note for guitar arrangements or fingerpicking.",
    "How to use this section",
    "Select a string group, inversion and fretboard zone. Listen to each voicing or press “Show on fretboard” to see it directly on the interactive guitar.",
    "Notes",
    "For chords with sevenths or other extensions, the base triad is shown when it can be determined unambiguously. Fingerings in the tab are calculated for the current tuning."
  ],
  "fr": [
    "Qu’est-ce qu’une triade ?",
    "Une triade est un accord de trois notes distinctes. Dans les triades majeures et mineures, ce sont la fondamentale, la tierce et la quinte. Par exemple, C majeur contient C, E et G.",
    "Qu’est-ce qu’un renversement ?",
    "Le renversement dépend de la note la plus grave (la basse), et non de l’ordre des autres notes. Les trois mêmes notes peuvent former des dispositions de sonorités différentes.",
    "Disposition",
    "Note de basse",
    "Notes du grave à l’aigu",
    "Fondamentale",
    "Tierce",
    "Quinte",
    "Exemple à la guitare",
    "C majeur en accordage standard (E–A–D–G–B–E), sur les trois cordes les plus aiguës. Les diagrammes sont un exemple fixe en accordage standard, indépendamment de l’accordage actif.",
    "À quoi servent les renversements ?",
    "Ils permettent d’enchaîner les accords en déplaçant moins la main, de créer des lignes de basse mélodiques, de varier la sonorité et de choisir la note la plus aiguë dans un arrangement de guitare ou de fingerpicking.",
    "Comment utiliser cette section ?",
    "Sélectionnez un groupe de cordes, un renversement et une zone du manche. Écoutez chaque doigté ou cliquez sur « Afficher sur le manche » pour le voir sur la guitare interactive.",
    "Remarques",
    "Pour les accords comportant des septièmes ou d’autres extensions, la triade de base est affichée lorsqu’elle peut être déterminée sans ambiguïté. Les doigtés de l’onglet sont calculés selon l’accordage actuel."
  ]
};
function triadHelp8511(){
  const h=triadHelpTexts8511[lang],t=triadText851[lang];
  const root=el('div');root.className='structured-help8511';
  const add=(i)=>root.append(el('h3',h[i]),el('p',h[i+1]));
  add(0);add(2);
  const c=make('C',['1','3','5'].map(x=>defs.find(d=>d[2]===x)));
  const orders=[[0,1,2],[1,2,0],[2,0,1]];
  const table=el('table');table.className='triad-help-table8511';
  const thead=el('thead'),hr=el('tr');[h[4],h[5],h[6]].forEach(x=>{let cell=el('th',x);cell.scope='col';hr.append(cell)});thead.append(hr);table.append(thead);
  const tb=el('tbody');orders.forEach((order,i)=>{const tr=el('tr');tr.append(el('td',t[5+i]+' ('+'C'+(i?'/'+c.notes[i]:'')+')'),el('td',h[7+i]+' · '+c.notes[i]),el('td',order.map(j=>c.notes[j]).join(' – ')));tb.append(tr)});table.append(tb);root.append(table);
  add(10);
  const grid=el('div');grid.className='caged-grid85 triad-help-grid8511';
  [[-1,-1,-1,5,5,3],[-1,-1,-1,9,8,8],[-1,-1,-1,12,13,12]].forEach((fs,i)=>{let card=el('div');card.className='caged-card85';card.append(el('h4',t[5+i]),cagedDiagram85(c,{fs},standardTuning));grid.append(card)});root.append(grid);
  add(12);add(14);add(16);
  return root.outerHTML;
}
