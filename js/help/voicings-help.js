/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
const voicingHelp8531={
  "ca": [
    "Consideracions sobre les digitacions",
    "Les digitacions suggerides són orientatives i representen formes habituals de tocar els acords a la guitarra.",
    "Un mateix acord es pot tocar amb diferents combinacions de dits. La tria depèn de la mida de la mà, la flexibilitat, la tècnica, l’estil musical i els acords anterior i posterior.",
    "Alguns guitarristes utilitzen el polze de la mà que prem les cordes per tocar notes a la sisena corda, especialment en blues, folk i fingerpicking. També es poden prémer diverses cordes amb un mateix dit, fent una celleta completa o parcial.",
    "Els números dels dits són suggeriments, no indicacions obligatòries. Adapta’ls a la teva tècnica i comoditat.",
    "Recomanades: formes habituals i còmodes. Obertes: amb alguna corda a l’aire. Transportables: sense cordes a l’aire, desplaçables pel mànec dins dels trasts disponibles. Compactes: com a màxim dos intervals de trast entre les notes premudes."
  ],
  "es": [
    "Consideraciones sobre las digitaciones",
    "Las digitaciones sugeridas son orientativas y representan formas habituales de tocar los acordes en la guitarra.",
    "Un mismo acorde se puede tocar con distintas combinaciones de dedos. La elección depende del tamaño de la mano, la flexibilidad, la técnica, el estilo musical y los acordes anterior y posterior.",
    "Algunos guitarristas utilizan el pulgar de la mano que pisa las cuerdas para tocar notas en la sexta cuerda, especialmente en blues, folk y fingerpicking. También se pueden pisar varias cuerdas con un mismo dedo, haciendo una cejilla completa o parcial.",
    "Los números de los dedos son sugerencias, no indicaciones obligatorias. Adáptalos a tu técnica y comodidad.",
    "Recomendadas: formas habituales y cómodas. Abiertas: con alguna cuerda al aire. Transportables: sin cuerdas al aire, desplazables por el mástil dentro de los trastes disponibles. Compactas: como máximo dos intervalos de traste entre las notas pulsadas."
  ],
  "en": [
    "Fingering considerations",
    "Suggested fingerings are indicative and represent common ways of playing chords on the guitar.",
    "The same chord can be played with different finger combinations. The choice depends on hand size, flexibility, technique, musical style and the preceding and following chords.",
    "Some guitarists use the fretting-hand thumb to play notes on the sixth string, especially in blues, folk and fingerpicking. A single finger can also fret several strings with a full or partial barre.",
    "Finger numbers are suggestions, not mandatory instructions. Adapt them to your technique and comfort.",
    "Recommended: common, comfortable shapes. Open: at least one open string. Movable: no open strings, allowing the shape to shift within the available frets. Compact: at most two fret intervals between fretted notes."
  ],
  "fr": [
    "Conseils sur les doigtés",
    "Les doigtés proposés sont indicatifs et représentent des façons courantes de jouer les accords à la guitare.",
    "Un même accord peut être joué avec différentes combinaisons de doigts. Le choix dépend de la taille de la main, de la souplesse, de la technique, du style musical et des accords précédent et suivant.",
    "Certains guitaristes utilisent le pouce de la main qui frette les cordes pour jouer des notes sur la sixième corde, notamment en blues, folk et fingerpicking. Un même doigt peut aussi appuyer sur plusieurs cordes en faisant un barré complet ou partiel.",
    "Les numéros de doigts sont des suggestions, pas des consignes obligatoires. Adaptez-les à votre technique et à votre confort.",
    "Recommandés : formes usuelles et confortables. Ouverts : au moins une corde à vide. Transposables : sans corde à vide, déplaçables dans les limites des cases disponibles. Compacts : au maximum deux intervalles de case entre les notes frettées."
  ]
};
function voicingHelpText8531(l){return voicingHelp8531[l].slice(0,5).join("\n\n")}

// Structured help, with fixed international note names in every language.
const voicingStructured8551={
ca:{
  fingering:[
    ['Què és una digitació?','És la distribució de les notes d’un acord entre les cordes i els trasts de la guitarra, i la manera de prémer-les amb els dits.'],
    ['Diferents digitacions d’un acord','Les notes poden aparèixer en diferents octaves, repetir-se o canviar d’ordre. La nota més greu determina la inversió. En afinació estàndard, C es pot tocar amb ×32010 (oberta), ×35553 o 8–10–10–9–8–8 (transportables). Les xifres indiquen els trasts de la sisena a la primera corda.'],
    ['Com llegir els diagrames?','× indica una corda silenciada; ○, una corda a l’aire. Els números 1–4 indiquen els dits suggerits: índex, mig, anular i petit. Els colors indiquen els intervals respecte de la fonamental.'],
    ['Consideracions sobre els dits','Les digitacions són orientatives: la mida de la mà, la flexibilitat, la tècnica i el context musical influeixen en la tria. Alguns guitarristes utilitzen el polze de la mà que prem les cordes per tocar la sisena corda, especialment en blues, folk i fingerpicking. Una celleta completa o parcial permet prémer diverses cordes amb un dit. Els números dels dits no són obligatoris.'],
    ['Com se seleccionen les digitacions?','L’aplicació combina formes habituals amb digitacions calculades, segons l’afinació activa. Prioritza la correcció musical, la comoditat i la diversitat de posicions; no mostra totes les combinacions possibles.'],
    ['Com utilitzar aquesta secció?','Tria la nota al baix, la preferència, la zona del mànec i, si cal, la nota més aguda. Recorre les digitacions i alterna entre la visualització dels dits i de les notes. Escolta l’acord o l’arpegi per sentir les cordes successivament.']
  ],
  preference:[
    ['Què és la preferència de digitació?','Permet adaptar les formes suggerides a la manera de tocar i a les necessitats musicals.'],
    ['Tipus de preferències','Recomanades: formes habituals i còmodes. Obertes: almenys una corda a l’aire. Transportables: sense cordes a l’aire; es poden desplaçar mantenint els intervals. Compactes: separació màxima de dos trasts entre les notes premudes.'],
    ['Exemple pràctic','En afinació estàndard, Dm7 es pot tocar amb ××0211 (oberta i compacta), ×57565 (transportable, habitual amb celleta) o 10–12–10–10–10–10 (transportable en una altra zona).'],
    ['Quina preferència convé escollir?','Les obertes són útils per aprofitar la ressonància de les cordes a l’aire; les transportables faciliten canviar de tonalitat; les compactes redueixen l’extensió de la mà. Les recomanades són un bon punt de partida.'],
    ['Consideracions','Les categories no són excloents. Una forma pot ser compacta, transportable i recomanada. Els resultats depenen de l’afinació i dels altres filtres. No totes les formes transportables necessiten celleta.']
  ]},
es:{
  fingering:[
    ['¿Qué es una digitación?','Es la distribución de las notas de un acorde entre las cuerdas y los trastes de la guitarra, y la forma de pulsarlas con los dedos.'],
    ['Distintas digitaciones de un acorde','Las notas pueden aparecer en distintas octavas, repetirse o cambiar de orden. La nota más grave determina la inversión. En afinación estándar, C se puede tocar con ×32010 (abierta), ×35553 u 8–10–10–9–8–8 (transportables). Las cifras indican los trastes de la sexta a la primera cuerda.'],
    ['¿Cómo leer los diagramas?','× indica una cuerda silenciada; ○, una cuerda al aire. Los números 1–4 indican los dedos sugeridos: índice, medio, anular y meñique. Los colores indican los intervalos respecto a la fundamental.'],
    ['Consideraciones sobre los dedos','Las digitaciones son orientativas: el tamaño de la mano, la flexibilidad, la técnica y el contexto musical influyen en la elección. Algunos guitarristas usan el pulgar de la mano que pisa las cuerdas para tocar la sexta cuerda, especialmente en blues, folk y fingerpicking. Una cejilla completa o parcial permite pulsar varias cuerdas con un dedo. Los números de los dedos no son obligatorios.'],
    ['¿Cómo se seleccionan las digitaciones?','La aplicación combina formas habituales con digitaciones calculadas según la afinación activa. Prioriza la corrección musical, la comodidad y la diversidad de posiciones; no muestra todas las combinaciones posibles.'],
    ['¿Cómo utilizar esta sección?','Elige la nota en el bajo, la preferencia, la zona del mástil y, si hace falta, la nota más aguda. Recorre las digitaciones y alterna entre la visualización de los dedos y de las notas. Escucha el acorde o el arpegio para oír las cuerdas sucesivamente.']
  ],
  preference:[
    ['¿Qué es la preferencia de digitación?','Permite adaptar las formas sugeridas a la técnica y las necesidades musicales.'],
    ['Tipos de preferencias','Recomendadas: formas habituales y cómodas. Abiertas: al menos una cuerda al aire. Transportables: sin cuerdas al aire; se pueden desplazar manteniendo los intervalos. Compactas: separación máxima de dos trastes entre las notas pulsadas.'],
    ['Ejemplo práctico','En afinación estándar, Dm7 se puede tocar con ××0211 (abierta y compacta), ×57565 (transportable, habitual con cejilla) o 10–12–10–10–10–10 (transportable en otra zona).'],
    ['¿Qué preferencia elegir?','Las abiertas aprovechan la resonancia de las cuerdas al aire; las transportables facilitan cambiar de tonalidad; las compactas reducen la extensión de la mano. Las recomendadas son un buen punto de partida.'],
    ['Consideraciones','Las categorías no son excluyentes. Una forma puede ser compacta, transportable y recomendada. Los resultados dependen de la afinación y de los demás filtros. No todas las formas transportables requieren cejilla.']
  ]},
en:{
  fingering:[
    ['What is a fingering?','It describes how chord notes are distributed across guitar strings and frets, and how the fingers press those strings.'],
    ['Different voicings of a chord','Notes may occur in different octaves, be repeated or change order. The lowest note determines the inversion. In standard tuning, C can be played as ×32010 (open), ×35553 or 8–10–10–9–8–8 (movable). The numbers indicate frets from the sixth to the first string.'],
    ['How to read the diagrams','× indicates a muted string; ○ indicates an open string. Numbers 1–4 suggest the index, middle, ring and little fingers. Colors indicate intervals relative to the root.'],
    ['Fingering considerations','Fingerings are suggestions: hand size, flexibility, technique and musical context influence the choice. Some guitarists use the fretting-hand thumb to play the sixth string, especially in blues, folk and fingerpicking. A full or partial barre allows one finger to fret multiple strings. Finger numbers are not mandatory.'],
    ['How are voicings selected?','The application combines familiar shapes and calculated voicings for the active tuning. It prioritizes musical correctness, comfort and diversity of positions rather than displaying every possible combination.'],
    ['How to use this section','Choose the bass note, preference, fretboard area and, if needed, highest note. Browse voicings and switch between finger and note views. Play the chord or use the arpeggio to hear the strings in sequence.']
  ],
  preference:[
    ['What is a voicing preference?','It adapts the suggested shapes to your playing technique and musical needs.'],
    ['Preference types','Recommended: familiar, comfortable shapes. Open: at least one open string. Movable: no open strings; the shape can shift while preserving its intervals. Compact: at most two fret intervals between fretted notes.'],
    ['Practical example','In standard tuning, Dm7 can be played as ××0211 (open and compact), ×57565 (movable, commonly barred) or 10–12–10–10–10–10 (movable in a different area).'],
    ['Which preference should I choose?','Open voicings take advantage of open-string resonance; movable shapes make key changes easier; compact shapes reduce hand stretch. Recommended shapes are a good starting point.'],
    ['Considerations','Categories overlap. A shape may be compact, movable and recommended. Results depend on the tuning and other filters. Not all movable shapes require a barre.']
  ]},
fr:{
  fingering:[
    ['Qu’est-ce qu’un doigté ?','C’est la répartition des notes d’un accord sur les cordes et les cases de la guitare, et la façon de les jouer avec les doigts.'],
    ['Différents doigtés d’un accord','Les notes peuvent apparaître dans différentes octaves, être répétées ou changer d’ordre. La note la plus grave détermine le renversement. En accordage standard, C peut se jouer ×32010 (ouvert), ×35553 ou 8–10–10–9–8–8 (transposables). Les chiffres indiquent les cases de la sixième à la première corde.'],
    ['Comment lire les diagrammes ?','× indique une corde étouffée ; ○, une corde à vide. Les chiffres 1–4 suggèrent l’index, le majeur, l’annulaire et l’auriculaire. Les couleurs indiquent les intervalles par rapport à la fondamentale.'],
    ['Conseils sur les doigts','Les doigtés sont indicatifs : la taille de la main, la souplesse, la technique et le contexte musical influencent le choix. Certains guitaristes utilisent le pouce de la main qui frette les cordes pour jouer la sixième corde, notamment en blues, folk et fingerpicking. Un barré complet ou partiel permet de fretter plusieurs cordes avec un doigt. Les numéros de doigts ne sont pas obligatoires.'],
    ['Comment les doigtés sont-ils sélectionnés ?','L’application combine des formes usuelles et des doigtés calculés selon l’accordage actif. Elle privilégie la justesse musicale, le confort et la diversité des positions plutôt que toutes les combinaisons possibles.'],
    ['Comment utiliser cette section ?','Choisissez la note de basse, la préférence, la zone du manche et, si nécessaire, la note la plus aiguë. Parcourez les doigtés et alternez entre l’affichage des doigts et des notes. Écoutez l’accord ou l’arpège pour entendre les cordes successivement.']
  ],
  preference:[
    ['Qu’est-ce que la préférence de doigté ?','Elle adapte les formes proposées à votre technique et à vos besoins musicaux.'],
    ['Types de préférences','Recommandés : formes usuelles et confortables. Ouverts : au moins une corde à vide. Transposables : sans corde à vide, déplaçables en conservant les intervalles. Compacts : écart maximal de deux cases entre les notes frettées.'],
    ['Exemple pratique','En accordage standard, Dm7 peut se jouer ××0211 (ouvert et compact), ×57565 (transposable, couramment avec barré) ou 10–12–10–10–10–10 (transposable dans une autre zone).'],
    ['Quelle préférence choisir ?','Les formes ouvertes profitent de la résonance des cordes à vide ; les transposables facilitent les changements de tonalité ; les compactes réduisent l’extension de la main. Les formes recommandées sont un bon point de départ.'],
    ['Remarques','Les catégories ne sont pas exclusives. Une forme peut être compacte, transposable et recommandée. Les résultats dépendent de l’accordage et des autres filtres. Toutes les formes transposables ne nécessitent pas de barré.']
  ]}
};
function structuredVoicingHelp(l,preference){return '<div class="structured-help855">'+voicingStructured8551[l][preference?'preference':'fingering'].map(([title,body])=>'<h3>'+title+'</h3><p>'+body+'</p>').join('')+'</div>'}

// Display help: fixed international note names, standard tuning example.
const visualizationText8552={
ca:{titles:['Què és?','Modalitats de visualització','Exemple pràctic','Interpretació dels símbols','Quina modalitat convé utilitzar?','Consideracions'],modes:['Digitació','Notes de l’acord'],body:['Permet representar les mateixes posicions d’un acord de dues maneres, segons la informació que es vol consultar.','Digitació: mostra els dits suggerits per prémer les cordes. Notes de l’acord: mostra les notes que sonen. En totes dues modalitats, els colors indiquen els intervals respecte de la fonamental.','Acord C major en afinació estàndard (×32010). Els dos diagrames representen exactament les mateixes posicions.','×: corda silenciada. ○: corda a l’aire. 1: índex; 2: dit del mig; 3: anular; 4: petit. En la modalitat de notes, les cordes a l’aire també mostren la nota i el seu color.','Digitació: per aprendre a col·locar els dits. Notes de l’acord: per comprendre l’estructura musical, reconèixer inversions i preparar arranjaments.','Canviar la visualització no modifica la digitació ni el so. Els números són orientatius: es poden adaptar a la tècnica personal, incloent-hi el polze a la sisena corda i les celletes completes o parcials.'],legend:['Fonamental','Tercera major','Quinta justa']},
es:{titles:['¿Qué es?','Modalidades de visualización','Ejemplo práctico','Interpretación de los símbolos','¿Qué modalidad elegir?','Consideraciones'],modes:['Digitación','Notas del acorde'],body:['Permite representar las mismas posiciones de un acorde de dos maneras, según la información que se quiera consultar.','Digitación: muestra los dedos sugeridos para pisar las cuerdas. Notas del acorde: muestra las notas que suenan. En ambas modalidades, los colores indican los intervalos respecto a la fundamental.','Acorde C mayor en afinación estándar (×32010). Ambos diagramas representan exactamente las mismas posiciones.','×: cuerda silenciada. ○: cuerda al aire. 1: índice; 2: medio; 3: anular; 4: meñique. En la modalidad de notas, las cuerdas al aire también muestran la nota y su color.','Digitación: para aprender a colocar los dedos. Notas del acorde: para comprender la estructura musical, reconocer inversiones y preparar arreglos.','Cambiar la visualización no modifica la digitación ni el sonido. Los números son orientativos: se pueden adaptar a la técnica personal, incluido el pulgar en la sexta cuerda y las cejillas completas o parciales.'],legend:['Fundamental','Tercera mayor','Quinta justa']},
en:{titles:['What is it?','Display modes','Practical example','Reading the symbols','Which mode should I choose?','Considerations'],modes:['Fingering','Chord notes'],body:['It displays the same chord positions in two ways, depending on the information you need.','Fingering: shows suggested fretting fingers. Chord notes: shows the sounding notes. In both modes, colors indicate intervals relative to the root.','C major in standard tuning (×32010). Both diagrams represent exactly the same positions.','×: muted string. ○: open string. 1: index; 2: middle; 3: ring; 4: little finger. In note view, open strings also display their note and color.','Fingering: learn where to place your fingers. Chord notes: understand chord structure, recognize inversions and prepare arrangements.','Changing display mode does not change the voicing or sound. Finger numbers are suggestions and can be adapted to your technique, including the fretting-hand thumb on the sixth string and full or partial barres.'],legend:['Root','Major third','Perfect fifth']},
fr:{titles:['Qu’est-ce que c’est ?','Modes d’affichage','Exemple pratique','Lecture des symboles','Quel mode choisir ?','Remarques'],modes:['Doigté','Notes de l’accord'],body:['Cette option représente les mêmes positions d’un accord de deux façons, selon les informations recherchées.','Doigté : indique les doigts suggérés. Notes de l’accord : indique les notes jouées. Dans les deux modes, les couleurs représentent les intervalles par rapport à la fondamentale.','Accord C majeur en accordage standard (×32010). Les deux diagrammes représentent exactement les mêmes positions.','× : corde étouffée. ○ : corde à vide. 1 : index ; 2 : majeur ; 3 : annulaire ; 4 : auriculaire. En mode notes, les cordes à vide affichent aussi leur note et leur couleur.','Doigté : apprendre à placer les doigts. Notes de l’accord : comprendre sa structure, reconnaître les renversements et préparer des arrangements.','Changer de mode ne modifie ni le doigté ni le son. Les numéros sont indicatifs et adaptables à votre technique, notamment le pouce sur la sixième corde et les barrés complets ou partiels.'],legend:['Fondamentale','Tierce majeure','Quinte juste']}
};
function visualizationHelp8552(l){
 const h=visualizationText8552[l],fs=[-1,3,2,0,1,0],nn=['','C','E','G','C','E'],dg=[0,1,3,5,1,3],ff=['',3,2,'',1,''];
 const left=$('hand').value==='left';
 function diagram(notes){
  let s='<svg viewBox="0 0 260 195" role="img" aria-label="'+h.modes[+notes]+' · C ×32010">';
  for(let i=0;i<6;i++){let x=35+(left?5-i:i)*38;s+=`<line x1="${x}" x2="${x}" y1="48" y2="168" stroke="currentColor"/><text x="${x}" y="12" text-anchor="middle" fill="currentColor" font-size="11">${6-i}</text>`;}
  for(let f=0;f<=5;f++)s+=`<line x1="35" x2="225" y1="${48+24*f}" y2="${48+24*f}" stroke="currentColor"/>`;
  for(let i=0;i<6;i++){let x=35+(left?5-i:i)*38,f=fs[i],y=f===0?29:48+(f-.5)*24;
   if(f<0||(!notes&&f===0)){s+=`<text x="${x}" y="34" text-anchor="middle" fill="currentColor" font-size="20">${f<0?'×':'○'}</text>`;continue;}
   s+=`<rect x="${x-17}" y="${y-10}" width="34" height="20" rx="9" fill="${colors[dg[i]]}" class="${dg[i]===1?'root-mark':''}"/><text x="${x}" y="${y+4}" text-anchor="middle" font-size="12" fill="white">${notes?nn[i]:ff[i]}</text>`;
   if(f===0)s+=`<text x="${x}" y="44" text-anchor="middle" font-size="10" fill="currentColor">○</text>`;
  }
  return s+'<text x="5" y="63" fill="currentColor" font-size="11">1</text></svg>';
 }
 const examples='<div class="display-help-grid8552">'+h.modes.map((m,i)=>'<div class="caged-card85"><h4>'+m+'</h4>'+diagram(!!i)+'</div>').join('')+'</div><div class="display-help-legend8552">'+[1,3,5].map((d,i)=>`<span><i class="${d===1?'root-mark':''}" style="background:${colors[d]}"></i>${h.legend[i]} (${['C','E','G'][i]})</span>`).join('')+'</div>';
 return '<div class="structured-help855">'+h.titles.map((title,i)=>'<h3>'+title+'</h3><p>'+h.body[i]+'</p>'+(i===2?examples:'')).join('')+'</div>';
}
