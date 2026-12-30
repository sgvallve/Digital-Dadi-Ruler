/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Each entry contains an independent explanation and a concrete musical example.
const haPatternHelp={
18:['A dominant chord targets a degree other than the tonic. The root is a fifth above the target.','Una dominant apunta a un grau diferent de la tònica. La fonamental es troba una quinta justa per sobre de l’acord de destinació.','Una dominante apunta a un grado distinto de la tónica. Su fundamental está una quinta por encima del destino.','Une dominante vise un degré autre que la tonique. Sa fondamentale est une quinte au-dessus de la cible.','C – A7 – Dm'],
19:['A dominant seventh may be replaced by another a tritone away, sharing its third and seventh enharmonically.','Una setena de dominant es pot substituir per una altra a un tritò de distància: comparteixen la tercera i la setena enharmònicament.','Una séptima de dominante puede sustituirse por otra a un tritono, compartiendo tercera y séptima enarmónicamente.','Une septième de dominante peut être remplacée par une autre à un triton, partageant tierce et septième enharmoniquement.','Dm7 – D♭7 – Cmaj7'],
20:['The ♭VII7 can resolve to the major tonic; it often follows ivm7.','El ♭VII7 pot resoldre a la tònica major; sovint va precedit del IVm7.','El ♭VII7 puede resolver a la tónica mayor; suele ir precedido de IVm7.','Le ♭VII7 peut résoudre vers la tonique majeure, souvent après IVm7.','B♭7 – Cmaj7'],
21:['A diminished chord can connect neighbouring chords by chromatic root motion.','Un acord disminuït pot connectar acords veïns mitjançant un moviment cromàtic de les fonamentals.','Un disminuido puede conectar acordes vecinos mediante movimiento cromático de fundamentales.','Un diminué peut relier des accords voisins par mouvement chromatique des fondamentales.','C – C♯dim7 – Dm'],
22:['A chord may borrow notes from the parallel minor without establishing a new tonic.','Un acord pot prendre notes de la tonalitat menor paral·lela sense establir una nova tònica.','Un acorde puede tomar notas de la tonalidad menor paralela sin establecer una nueva tónica.','Un accord peut emprunter des notes au mineur parallèle sans établir une nouvelle tonique.','C – F – Fm – C'],
23:['A predominant ii (or iiø in minor) leads to V7 and then a tonic.','L’acord predominant II (o IIø en menor) condueix a V7 i després a la tònica.','El predominante II (o IIø en menor) conduce a V7 y luego a la tónica.','Le prédominant II (ou IIø en mineur) mène à V7 puis à la tonique.','Dm7 – G7 – Cmaj7 / Bm7♭5 – E7 – Am'],
24:['The dominant resolves a fifth down; its third and seventh tend to resolve by step.','La dominant resol una quinta avall; la tercera i la setena tendeixen a resoldre per graus conjunts.','La dominante resuelve una quinta abajo; su tercera y séptima tienden a resolver por grados conjuntos.','La dominante résout une quinte plus bas ; tierce et septième tendent à résoudre conjointement.','G7 – C'],
25:['A turnaround leads back to the tonic and can restart a phrase.','Un turnaround condueix de nou a la tònica i permet reiniciar una frase.','Un turnaround conduce de nuevo a la tónica y permite reiniciar una frase.','Un turnaround ramène à la tonique et permet de reprendre une phrase.','Cmaj7 – Am7 – Dm7 – G7 – Cmaj7'],
26:['Coltrane changes connect tonal centres a major third apart by dominant resolutions. This is not a melodic arpeggio pattern.','Els Coltrane changes connecten centres tonals separats per terceres majors mitjançant resolucions de dominant. No són un patró melòdic d’arpegis.','Los Coltrane changes conectan centros tonales separados por terceras mayores mediante dominantes. No son un patrón melódico de arpegios.','Les Coltrane changes relient des centres tonals distants de tierces majeures par des dominantes. Ce n’est pas un motif mélodique d’arpèges.','G7 – Cmaj7 – B7 – Emaj7 – E♭7 – A♭maj7'],
60:['A minor seventh or half-diminished chord precedes a dominant a fourth above; the expected tonic need not follow.','Un acord menor de setena o semidisminuït precedeix una dominant una quarta per sobre; no cal que aparegui la tònica esperada.','Un menor de séptima o semidisminuido precede una dominante una cuarta por encima; no es necesaria la tónica esperada.','Un mineur septième ou demi-diminué précède une dominante une quarte au-dessus ; la tonique attendue peut manquer.','Dm7 – G7'],
61:['The ii chord precedes a tritone substitute for its expected dominant.','L’acord II precedeix una substitució de tritò de la dominant esperada.','El acorde II precede una sustitución de tritono de la dominante esperada.','Le degré II précède un substitut tritonique de la dominante attendue.','Dm7 – D♭7 – Cmaj7'],
62:['The borrowed minor subdominant resolves to the major tonic, often with ♭6 moving to 5.','La subdominant menor prestada resol a la tònica major, sovint amb ♭6 cap a 5.','La subdominante menor prestada resuelve a la tónica mayor, a menudo con ♭6 hacia 5.','La sous-dominante mineure empruntée résout vers la tonique majeure, souvent avec ♭6 vers 5.','Fm – C'],
63:['A suspended chord replaces the third with a second or fourth; resolution restores the third.','Un acord suspès substitueix la tercera per una segona o quarta; la resolució recupera la tercera.','Un acorde suspendido sustituye la tercera por segunda o cuarta; la resolución recupera la tercera.','Un accord suspendu remplace la tierce par une seconde ou quarte ; la résolution rétablit la tierce.','Csus4 – C'],
64:['The dominant resolves to a different chord instead of the expected tonic.','La dominant resol a un altre acord en lloc de la tònica esperada.','La dominante resuelve a otro acorde en lugar de la tónica esperada.','La dominante résout vers un autre accord plutôt que la tonique attendue.','G7 – Am'],
65:['Dominant ♭9 chords with roots a minor third apart share an enharmonic diminished seventh above the roots. A plain seventh is only a possible contextual substitute.','Els dominants amb ♭9 i fonamentals separades per terceres menors comparteixen una setena disminuïda enharmònica sobre les fonamentals. Amb setenes simples és només una possibilitat contextual.','Los dominantes con ♭9 separados por terceras menores comparten una séptima disminuida enarmónica sobre las fundamentales. Con séptimas simples es solo una posibilidad contextual.','Les dominantes ♭9 séparées de tierces mineures partagent une septième diminuée enharmonique au-dessus des fondamentales. Avec des septièmes simples, ce n’est qu’une possibilité contextuelle.','G7♭9 / B♭7♭9 / D♭7♭9 / E7♭9'],
66:['The third of the tonic is in the bass. This may smooth the bass line but does not prove a substitution for V.','La tercera de la tònica és al baix. Pot facilitar la conducció del baix però no demostra una substitució de V.','La tercera de la tónica está en el bajo. Puede suavizar la línea de bajo, pero no demuestra una sustitución de V.','La tierce de la tonique est à la basse. Cela peut faciliter la conduite de basse, sans prouver une substitution de V.','C – C/E – F'],
67:['A chromatic dominant suggests a target that is not reached immediately.','Una dominant cromàtica suggereix una destinació a la qual no s’arriba immediatament.','Una dominante cromática sugiere un destino que no se alcanza inmediatamente.','Une dominante chromatique suggère une cible non atteinte immédiatement.','A7 – C (expected Dm)'],
68:['The minor subdominant and ♭VII7 lead to the major tonic by the backdoor.','La subdominant menor i ♭VII7 condueixen a la tònica major per la via backdoor.','La subdominante menor y ♭VII7 llevan a la tónica mayor por la vía backdoor.','La sous-dominante mineure et ♭VII7 mènent à la tonique majeure par le backdoor.','Fm7 – B♭7 – Cmaj7'],
69:['A turnaround may use a chain of secondary dominants instead of diatonic minor chords.','Un turnaround pot utilitzar una cadena de dominants secundàries en lloc dels acords menors diatònics.','Un turnaround puede usar una cadena de dominantes secundarias en lugar de acordes menores diatónicos.','Un turnaround peut utiliser une chaîne de dominantes secondaires au lieu des accords mineurs diatoniques.','Cmaj7 – A7 – D7 – G7 – Cmaj7'],
79:['A twelve-bar blues uses tonic, subdominant and dominant areas, with many possible variants.','El blues de dotze compassos utilitza les àrees de tònica, subdominant i dominant, amb moltes variants.','El blues de doce compases utiliza las áreas de tónica, subdominante y dominante, con muchas variantes.','Le blues en douze mesures utilise les zones de tonique, sous-dominante et dominante, avec de nombreuses variantes.','C7 C7 C7 C7 | F7 F7 C7 C7 | G7 F7 C7 G7'],
80:['A chord shared by two keys can serve as a pivot, but the new tonic must be confirmed by context.','Un acord compartit per dues tonalitats pot servir de pivot, però el context ha de confirmar la nova tònica.','Un acorde común a dos tonalidades puede servir de pivote, pero el contexto debe confirmar la nueva tónica.','Un accord commun à deux tonalités peut servir de pivot, mais le contexte doit confirmer la nouvelle tonique.','Cmaj7 – Am7 – D7 – Gmaj7'],
82:['Each dominant leads to the next root a fifth below. A dominant seventh receiving a resolution is not necessarily a new tonic.','Cada dominant condueix a la fonamental següent, una quinta avall. Una setena de dominant que rep una resolució no és necessàriament una nova tònica.','Cada dominante conduce a la fundamental siguiente, una quinta abajo. Una séptima de dominante que recibe una resolución no es necesariamente una nueva tónica.','Chaque dominante mène à la fondamentale suivante, une quinte plus bas. Une septième de dominante qui reçoit une résolution n’est pas nécessairement une nouvelle tonique.','A7 – D7 – G7 – C']};
const haBasicHelp=[['Tonic, subdominant and dominant establish the main harmonic functions.','La tònica, la subdominant i la dominant estableixen les funcions harmòniques principals.','La tónica, la subdominante y la dominante establecen las funciones principales.','La tonique, la sous-dominante et la dominante établissent les fonctions principales.'],['The dominant returns to the tonic after the subdominant.','La dominant retorna a la tònica després de la subdominant.','La dominante retorna a la tónica tras la subdominante.','La dominante revient à la tonique après la sous-dominante.'],['The dominant contrasts with and returns to the tonic.','La dominant contrasta amb la tònica i hi retorna.','La dominante contrasta con la tónica y retorna a ella.','La dominante contraste avec la tonique et y revient.'],['The subdominant returns to the tonic without a dominant.','La subdominant retorna a la tònica sense passar per la dominant.','La subdominante retorna a la tónica sin dominante.','La sous-dominante revient à la tonique sans dominante.'],['The subdominant prepares the dominant, which resolves to the tonic.','La subdominant prepara la dominant, que resol a la tònica.','La subdominante prepara la dominante, que resuelve a la tónica.','La sous-dominante prépare la dominante, qui résout vers la tonique.'],['The relative minor prolongs the tonic area before IV and V.','El menor relatiu prolonga l’àrea de tònica abans de IV i V.','El relativo menor prolonga el área de tónica antes de IV y V.','Le relatif mineur prolonge la zone de tonique avant IV et V.'],['A frequent pop progression linking tonic, dominant, relative minor and subdominant.','Progressió habitual del pop que connecta tònica, dominant, menor relatiu i subdominant.','Progresión habitual del pop que conecta tónica, dominante, relativo menor y subdominante.','Progression pop fréquente reliant tonique, dominante, relatif mineur et sous-dominante.'],['A rotation of I–V–VIm–IV beginning on the relative minor.','Una rotació de I–V–VIm–IV que comença pel menor relatiu.','Una rotación de I–V–VIm–IV que empieza en el relativo menor.','Une rotation de I–V–VIm–IV commençant par le relatif mineur.'],['A diatonic turnaround moving through VI and II to V.','Un turnaround diatònic que passa per VI i II fins a V.','Un turnaround diatónico que pasa por VI y II hasta V.','Un turnaround diatonique passant par VI et II vers V.']];
haBasicHelp.forEach((v,i)=>haPatternHelp[70+i]=[...v,haExamples[22+i][2]]);
const haWorkedExamples={
  "18": [
    "In C major, A7 (A C♯ E G) is chromatic VI7 because C♯ is outside the scale. It is V7 in D minor, so its function is V7/II in C. C♯ tends to D and G to F. Dm is diatonic IIm. This tonicizes Dm without proving modulation.",
    "En C major, A7 (A C♯ E G) és el VI7 cromàtic perquè C♯ no pertany a l’escala. És el V7 de D menor i, per tant, funciona com a V7/II en C. C♯ tendeix a D i G a F. Dm és el IIm diatònic. Es tonicalitza Dm sense demostrar una modulació.",
    "En C mayor, A7 (A C♯ E G) es VI7 cromático porque C♯ no pertenece a la escala. Es V7 de D menor y funciona como V7/II en C. C♯ tiende a D y G a F. Dm es IIm diatónico. Se toniciza Dm sin demostrar modulación.",
    "En C majeur, A7 (A C♯ E G) est VI7 chromatique car C♯ est hors gamme. C’est V7 de D mineur, donc V7/II en C. C♯ tend vers D et G vers F. Dm est IIm diatonique. Cette tonicisation ne prouve pas une modulation."
  ],
  "19": [
    "In C, Dm7 is IIm7; D♭7 is chromatic ♭II7 and can replace G7. F and C♭ (= B) retain the dominant tritone; D♭ moves to C. Cmaj7 is Imaj7.",
    "En C, Dm7 és IIm7; D♭7 és ♭II7 cromàtic i pot substituir G7. F i C♭ (= B) conserven el tritò de dominant; D♭ resol a C. Cmaj7 és Imaj7.",
    "En C, Dm7 es IIm7; D♭7 es ♭II7 cromático y puede sustituir G7. F y C♭ (= B) conservan el tritono; D♭ resuelve a C. Cmaj7 es Imaj7.",
    "En C, Dm7 est IIm7 ; D♭7 est ♭II7 chromatique et peut remplacer G7. F et C♭ (= B) conservent le triton ; D♭ va vers C. Cmaj7 est Imaj7."
  ],
  "20": [
    "In C major, B♭7 (B♭ D F A♭) is chromatic ♭VII7; A♭ can descend to G and F to E in Cmaj7 (Imaj7). This is an alternative resolution, not V7/I.",
    "En C major, B♭7 (B♭ D F A♭) és ♭VII7 cromàtic; A♭ pot baixar a G i F a E de Cmaj7 (Imaj7). És una resolució alternativa, no V7/I.",
    "En C mayor, B♭7 (B♭ D F A♭) es ♭VII7 cromático; A♭ puede bajar a G y F a E de Cmaj7 (Imaj7). Es una resolución alternativa, no V7/I.",
    "En C majeur, B♭7 (B♭ D F A♭) est ♭VII7 chromatique ; A♭ peut descendre vers G et F vers E de Cmaj7 (Imaj7). Ce n’est pas V7/I."
  ],
  "21": [
    "In C, C♯dim7 (C♯ E G B♭) is chromatic ♯Idim7 and can act as a leading-tone chord to Dm (IIm). The bass C–C♯–D moves by semitones.",
    "En C, C♯dim7 (C♯ E G B♭) és ♯Idim7 cromàtic i pot actuar com a acord de sensible de Dm (IIm). El baix C–C♯–D avança per semitons.",
    "En C, C♯dim7 (C♯ E G B♭) es ♯Idim7 cromático y puede actuar como acorde de sensible de Dm (IIm). El bajo C–C♯–D avanza por semitonos.",
    "En C, C♯dim7 (C♯ E G B♭) est ♯Idim7 chromatique et peut servir d’accord de sensible de Dm (IIm). La basse C–C♯–D avance par demi-tons."
  ],
  "22": [
    "In C major, F (F A C) is IV; Fm (F A♭ C) is chromatic IVm borrowed from C minor. A–A♭–G connects F, Fm and C.",
    "En C major, F (F A C) és IV; Fm (F A♭ C) és IVm cromàtic prestat de C menor. A–A♭–G enllaça F, Fm i C.",
    "En C mayor, F (F A C) es IV; Fm (F A♭ C) es IVm cromático prestado de C menor. A–A♭–G enlaza F, Fm y C.",
    "En C majeur, F (F A C) est IV ; Fm (F A♭ C) est IVm chromatique emprunté à C mineur. A–A♭–G relie F, Fm et C."
  ],
  "23": [
    "In C major, Dm7–G7–Cmaj7 = IIm7–V7–Imaj7, all diatonic. In A minor, Bm7♭5–E7–Am = IIø7–V7–Im; G♯ in E7 is borrowed from harmonic minor if the reference is natural minor.",
    "En C major, Dm7–G7–Cmaj7 = IIm7–V7–Imaj7, tots diatònics. En A menor, Bm7♭5–E7–Am = IIø7–V7–Im; G♯ d’E7 prové de la menor harmònica si la referència és la menor natural.",
    "En C mayor, Dm7–G7–Cmaj7 = IIm7–V7–Imaj7, todos diatónicos. En A menor, Bm7♭5–E7–Am = IIø7–V7–Im; G♯ de E7 procede de la menor armónica si la referencia es natural.",
    "En C majeur, Dm7–G7–Cmaj7 = IIm7–V7–Imaj7, tous diatoniques. En A mineur, Bm7♭5–E7–Am = IIø7–V7–Im ; G♯ de E7 vient du mineur harmonique si la référence est naturelle."
  ],
  "24": [
    "In C major, G7 (G B D F) is V7 and C is I. B tends to C, F to E; these semitone motions explain the resolution.",
    "En C major, G7 (G B D F) és V7 i C és I. B tendeix a C i F a E; aquests moviments de semitò expliquen la resolució.",
    "En C mayor, G7 (G B D F) es V7 y C es I. B tiende a C y F a E; estos semitonos explican la resolución.",
    "En C majeur, G7 (G B D F) est V7 et C est I. B tend vers C, F vers E ; ces demi-tons expliquent la résolution."
  ],
  "25": [
    "In C major the chords are Imaj7–VIm7–IIm7–V7–Imaj7, all diatonic. The last V7 leads back to I.",
    "En C major els acords són Imaj7–VIm7–IIm7–V7–Imaj7, tots diatònics. El V7 final retorna a I.",
    "En C mayor los acordes son Imaj7–VIm7–IIm7–V7–Imaj7, todos diatónicos. V7 retorna a I.",
    "En C majeur les accords sont Imaj7–VIm7–IIm7–V7–Imaj7, tous diatoniques. V7 ramène à I."
  ],
  "26": [
    "G7–Cmaj7, B7–Emaj7 and E♭7–A♭maj7 are local V7–Imaj7 pairs. C, E and A♭ form a major-third cycle; the latter two centres use chromatic notes relative to C.",
    "G7–Cmaj7, B7–Emaj7 i E♭7–A♭maj7 són parells locals V7–Imaj7. C, E i A♭ formen un cicle de terceres majors; els dos darrers centres utilitzen notes cromàtiques respecte de C.",
    "G7–Cmaj7, B7–Emaj7 y E♭7–A♭maj7 son pares locales V7–Imaj7. C, E y A♭ forman un ciclo de terceras mayores; los dos últimos centros son cromáticos respecto de C.",
    "G7–Cmaj7, B7–Emaj7 et E♭7–A♭maj7 sont des couples locaux V7–Imaj7. C, E et A♭ forment un cycle de tierces majeures ; les deux derniers centres utilisent des notes chromatiques par rapport à C."
  ],
  "60": [
    "Dm7–G7 = IIm7–V7 in C major. Both are diatonic; C is expected but absent, so the tonal centre is only suggested.",
    "Dm7–G7 = IIm7–V7 en C major. Tots dos són diatònics; s’espera C, però no hi apareix. El centre tonal només és suggerit.",
    "Dm7–G7 = IIm7–V7 en C mayor. Ambos son diatónicos; se espera C, pero no aparece. El centro tonal es solo sugerido.",
    "Dm7–G7 = IIm7–V7 en C majeur. Tous deux sont diatoniques ; C est attendu mais absent. Le centre tonal est seulement suggéré."
  ],
  "61": [
    "In C major, Dm7 (IIm7) prepares D♭7 (chromatic ♭II7), a possible substitute for G7, followed by Cmaj7 (Imaj7).",
    "En C major, Dm7 (IIm7) prepara D♭7 (♭II7 cromàtic), possible substitut de G7, seguit de Cmaj7 (Imaj7).",
    "En C mayor, Dm7 (IIm7) prepara D♭7 (♭II7 cromático), posible sustituto de G7, seguido de Cmaj7 (Imaj7).",
    "En C majeur, Dm7 (IIm7) prépare D♭7 (♭II7 chromatique), substitut possible de G7, puis Cmaj7 (Imaj7)."
  ],
  "62": [
    "Fm (F A♭ C) is chromatic IVm in C major; A♭ tends to G and F to E, while C can remain common. This is a minor plagal resolution, not a literal dominant.",
    "Fm (F A♭ C) és IVm cromàtic en C major; A♭ tendeix a G i F a E, mentre que C pot mantenir-se. És una resolució plagal menor, no una dominant literal.",
    "Fm (F A♭ C) es IVm cromático en C mayor; A♭ tiende a G y F a E, mientras C puede mantenerse. Es una resolución plagal menor, no una dominante literal.",
    "Fm (F A♭ C) est IVm chromatique en C majeur ; A♭ tend vers G et F vers E, tandis que C peut rester commun. C’est une résolution plagale mineure."
  ],
  "63": [
    "In C major, Csus4 (C F G) and C (C E G) are both diatonic tonic-root chords. F resolves to E; the root remains C.",
    "En C major, Csus4 (C F G) i C (C E G) són diatònics i tenen la tònica com a fonamental. F resol a E; la fonamental continua sent C.",
    "En C mayor, Csus4 (C F G) y C (C E G) son diatónicos y tienen raíz de tónica. F resuelve a E; la raíz sigue siendo C.",
    "En C majeur, Csus4 (C F G) et C (C E G) sont diatoniques, de fondamentale tonique. F se résout vers E ; la fondamentale reste C."
  ],
  "64": [
    "In C major, G7 (V7) leads to Am (VIm) rather than I. Both are diatonic; B can resolve to C, but the bass moves G–A.",
    "En C major, G7 (V7) condueix a Am (VIm) en lloc de I. Tots dos són diatònics; B pot resoldre a C, però el baix fa G–A.",
    "En C mayor, G7 (V7) conduce a Am (VIm) en vez de I. Ambos son diatónicos; B puede resolver a C, pero el bajo hace G–A.",
    "En C majeur, G7 (V7) mène à Am (VIm) plutôt qu’à I. Tous deux sont diatoniques ; B peut aller vers C, mais la basse fait G–A."
  ],
  "65": [
    "Omit the roots of G7♭9, B♭7♭9, D♭7♭9 and E7♭9: the shared pitch classes are B D F A♭. In C major, E7–C is chromatic III7–I and only a possible contextual substitute, not an ordinary V7–I.",
    "Si ometem les fonamentals de G7♭9, B♭7♭9, D♭7♭9 i E7♭9, les notes enharmòniques comunes són B D F A♭. En C major, E7–C és III7 cromàtic–I i només suggereix una possible substitució contextual.",
    "Al omitir las raíces de G7♭9, B♭7♭9, D♭7♭9 y E7♭9, las notas enarmónicas comunes son B D F A♭. En C mayor, E7–C es III7 cromático–I y solo sugiere una posible sustitución contextual.",
    "Sans les fondamentales de G7♭9, B♭7♭9, D♭7♭9 et E7♭9, les notes enharmoniques communes sont B D F A♭. En C majeur, E7–C est III7 chromatique–I et ne suggère qu’une substitution contextuelle possible."
  ],
  "66": [
    "In C major, C–C/E–F = I–I in first inversion–IV. All chord notes are diatonic; the bass C–E–F connects the chords. No original V is implied.",
    "En C major, C–C/E–F = I–I en primera inversió–IV. Totes les notes són diatòniques; el baix C–E–F enllaça els acords. No es pot inferir un V original.",
    "En C mayor, C–C/E–F = I–I en primera inversión–IV. Todas las notas son diatónicas; el bajo C–E–F enlaza los acordes. No se infiere un V original.",
    "En C majeur, C–C/E–F = I–I au premier renversement–IV. Toutes les notes sont diatoniques ; la basse C–E–F relie les accords. Aucun V original n’est déduit."
  ],
  "67": [
    "In C, A7 is chromatic VI7 (C♯ outside the scale). It suggests V7/II, but C follows instead of Dm; the expected resolution is not observed.",
    "En C, A7 és VI7 cromàtic (C♯ fora de l’escala). Suggereix V7/II, però el segueix C en lloc de Dm; no s’observa la resolució esperada.",
    "En C, A7 es VI7 cromático (C♯ fuera de la escala). Sugiere V7/II, pero sigue C en lugar de Dm; no se observa la resolución esperada.",
    "En C, A7 est VI7 chromatique (C♯ hors gamme). Il suggère V7/II, mais C suit au lieu de Dm ; la résolution attendue manque."
  ],
  "68": [
    "In C major, Fm7–B♭7–Cmaj7 = IVm7–♭VII7–Imaj7. The first two chords are chromatic, related to C minor; A♭ can descend to G and F to E at the tonic.",
    "En C major, Fm7–B♭7–Cmaj7 = IVm7–♭VII7–Imaj7. Els dos primers acords són cromàtics i relacionats amb C menor; A♭ pot baixar a G i F a E en arribar a la tònica.",
    "En C mayor, Fm7–B♭7–Cmaj7 = IVm7–♭VII7–Imaj7. Los dos primeros acordes son cromáticos y relacionados con C menor; A♭ puede bajar a G y F a E en la tónica.",
    "En C majeur, Fm7–B♭7–Cmaj7 = IVm7–♭VII7–Imaj7. Les deux premiers accords sont chromatiques et liés à C mineur ; A♭ peut descendre vers G et F vers E à la tonique."
  ],
  "69": [
    "In C major, Imaj7–VI7–II7–V7–Imaj7. A7 (C♯) and D7 (F♯) are chromatic; A7 targets D7, D7 targets G7, and G7 resolves to Cmaj7. The intermediate dominants are not established tonics.",
    "En C major, Imaj7–VI7–II7–V7–Imaj7. A7 (C♯) i D7 (F♯) són cromàtics; A7 és la dominant de D7, D7 la de G7 i G7 resol a Cmaj7. Les dominants intermèdies no són tòniques establertes.",
    "En C mayor, Imaj7–VI7–II7–V7–Imaj7. A7 (C♯) y D7 (F♯) son cromáticos; A7 apunta a D7, D7 a G7 y G7 resuelve a Cmaj7. Las dominantes intermedias no son tónicas establecidas.",
    "En C majeur, Imaj7–VI7–II7–V7–Imaj7. A7 (C♯) et D7 (F♯) sont chromatiques ; A7 vise D7, D7 vise G7 et G7 mène à Cmaj7. Les dominantes intermédiaires ne sont pas des toniques établies."
  ],
  "79": [
    "In C blues, C7 (I7) and F7 (IV7) contain B♭ and E♭ respectively, chromatic in C major. G7 (V7) is diatonic. Blues harmony does not require each dominant-quality chord to resolve as V7.",
    "En un blues en C, C7 (I7) i F7 (IV7) contenen B♭ i E♭, respectivament, cromàtiques en C major. G7 (V7) és diatònic. En el blues no cal que cada acord de setena de dominant resolgui com a V7.",
    "En un blues en C, C7 (I7) y F7 (IV7) contienen B♭ y E♭, respectivamente, cromáticas en C mayor. G7 (V7) es diatónico. No toda séptima de dominante debe resolver como V7.",
    "Dans un blues en C, C7 (I7) et F7 (IV7) contiennent B♭ et E♭, chromatiques en C majeur. G7 (V7) est diatonique. Toute septième de dominante ne doit pas se résoudre comme V7."
  ],
  "80": [
    "Am7 is VIm7 in C major and IIm7 in G major; D7 is chromatic II7 in C (F♯) and V7 in G. Gmaj7 suggests Imaj7 in G; further context is needed to establish modulation.",
    "Am7 és VIm7 en C major i IIm7 en G major; D7 és II7 cromàtic en C (F♯) i V7 en G. Gmaj7 suggereix Imaj7 en G; cal més context per establir una modulació.",
    "Am7 es VIm7 en C mayor e IIm7 en G mayor; D7 es II7 cromático en C (F♯) y V7 en G. Gmaj7 sugiere Imaj7 en G; hace falta más contexto para establecer modulación.",
    "Am7 est VIm7 en C majeur et IIm7 en G majeur ; D7 est II7 chromatique en C (F♯) et V7 en G. Gmaj7 suggère Imaj7 en G ; le contexte doit confirmer la modulation."
  ],
  "82": [
    "In C major, VI7–II7–V7–I. A7 targets D7, D7 targets G7, and G7 targets C. A7 and D7 are chromatic. Each root moves down a fifth (or up a fourth); this does not establish a new key at every chord.",
    "En C major, VI7–II7–V7–I. A7 és la dominant de D7, D7 la de G7 i G7 la de C. A7 i D7 són cromàtics. Cada fonamental baixa una quinta (o puja una quarta); això no estableix una tonalitat nova a cada acord.",
    "En C mayor, VI7–II7–V7–I. A7 apunta a D7, D7 a G7 y G7 a C. A7 y D7 son cromáticos. Cada raíz baja una quinta (o sube una cuarta); no se establece una nueva tonalidad en cada acorde.",
    "En C majeur, VI7–II7–V7–I. A7 vise D7, D7 vise G7 et G7 vise C. A7 et D7 sont chromatiques. Chaque fondamentale descend d’une quinte (ou monte d’une quarte) ; cela n’établit pas une nouvelle tonalité à chaque accord."
  ],
  "70": [
    "In C major: C–F–G = I–IV–V. All chord notes belong to C major; the pattern alone does not establish the key in another context.",
    "En C major: C–F–G = I–IV–V. Totes les notes dels acords pertanyen a C major; el patró tot sol no determina la tonalitat en un altre context.",
    "En C mayor: C–F–G = I–IV–V. Todas las notas pertenecen a C mayor; el patrón por sí solo no determina la tonalidad en otro contexto.",
    "En C majeur : C–F–G = I–IV–V. Toutes les notes appartiennent à C majeur ; le motif seul ne détermine pas la tonalité dans un autre contexte."
  ],
  "71": [
    "In C major: C–F–G7–C = I–IV–V7–I. All chord notes belong to C major; the pattern alone does not establish the key in another context.",
    "En C major: C–F–G7–C = I–IV–V7–I. Totes les notes dels acords pertanyen a C major; el patró tot sol no determina la tonalitat en un altre context.",
    "En C mayor: C–F–G7–C = I–IV–V7–I. Todas las notas pertenecen a C mayor; el patrón por sí solo no determina la tonalidad en otro contexto.",
    "En C majeur : C–F–G7–C = I–IV–V7–I. Toutes les notes appartiennent à C majeur ; le motif seul ne détermine pas la tonalité dans un autre contexte."
  ],
  "72": [
    "In C major: C–G–C = I–V–I. All chord notes belong to C major; the pattern alone does not establish the key in another context.",
    "En C major: C–G–C = I–V–I. Totes les notes dels acords pertanyen a C major; el patró tot sol no determina la tonalitat en un altre context.",
    "En C mayor: C–G–C = I–V–I. Todas las notas pertenecen a C mayor; el patrón por sí solo no determina la tonalidad en otro contexto.",
    "En C majeur : C–G–C = I–V–I. Toutes les notes appartiennent à C majeur ; le motif seul ne détermine pas la tonalité dans un autre contexte."
  ],
  "73": [
    "In C major: C–F–C = I–IV–I. All chord notes belong to C major; the pattern alone does not establish the key in another context.",
    "En C major: C–F–C = I–IV–I. Totes les notes dels acords pertanyen a C major; el patró tot sol no determina la tonalitat en un altre context.",
    "En C mayor: C–F–C = I–IV–I. Todas las notas pertenecen a C mayor; el patrón por sí solo no determina la tonalidad en otro contexto.",
    "En C majeur : C–F–C = I–IV–I. Toutes les notes appartiennent à C majeur ; le motif seul ne détermine pas la tonalité dans un autre contexte."
  ],
  "74": [
    "In C major: F–G–C = IV–V–I. All chord notes belong to C major; the pattern alone does not establish the key in another context.",
    "En C major: F–G–C = IV–V–I. Totes les notes dels acords pertanyen a C major; el patró tot sol no determina la tonalitat en un altre context.",
    "En C mayor: F–G–C = IV–V–I. Todas las notas pertenecen a C mayor; el patrón por sí solo no determina la tonalidad en otro contexto.",
    "En C majeur : F–G–C = IV–V–I. Toutes les notes appartiennent à C majeur ; le motif seul ne détermine pas la tonalité dans un autre contexte."
  ],
  "75": [
    "In C major: C–Am–F–G = I–VIm–IV–V. All chord notes belong to C major; the pattern alone does not establish the key in another context.",
    "En C major: C–Am–F–G = I–VIm–IV–V. Totes les notes dels acords pertanyen a C major; el patró tot sol no determina la tonalitat en un altre context.",
    "En C mayor: C–Am–F–G = I–VIm–IV–V. Todas las notas pertenecen a C mayor; el patrón por sí solo no determina la tonalidad en otro contexto.",
    "En C majeur : C–Am–F–G = I–VIm–IV–V. Toutes les notes appartiennent à C majeur ; le motif seul ne détermine pas la tonalité dans un autre contexte."
  ],
  "76": [
    "In C major: C–G–Am–F = I–V–VIm–IV. All chord notes belong to C major; the pattern alone does not establish the key in another context.",
    "En C major: C–G–Am–F = I–V–VIm–IV. Totes les notes dels acords pertanyen a C major; el patró tot sol no determina la tonalitat en un altre context.",
    "En C mayor: C–G–Am–F = I–V–VIm–IV. Todas las notas pertenecen a C mayor; el patrón por sí solo no determina la tonalidad en otro contexto.",
    "En C majeur : C–G–Am–F = I–V–VIm–IV. Toutes les notes appartiennent à C majeur ; le motif seul ne détermine pas la tonalité dans un autre contexte."
  ],
  "77": [
    "In C major: Am–F–C–G = VIm–IV–I–V. All chord notes belong to C major; the pattern alone does not establish the key in another context.",
    "En C major: Am–F–C–G = VIm–IV–I–V. Totes les notes dels acords pertanyen a C major; el patró tot sol no determina la tonalitat en un altre context.",
    "En C mayor: Am–F–C–G = VIm–IV–I–V. Todas las notas pertenecen a C mayor; el patrón por sí solo no determina la tonalidad en otro contexto.",
    "En C majeur : Am–F–C–G = VIm–IV–I–V. Toutes les notes appartiennent à C majeur ; le motif seul ne détermine pas la tonalité dans un autre contexte."
  ],
  "78": [
    "In C major: C–Am–Dm–G = I–VIm–IIm–V. All chord notes belong to C major; the pattern alone does not establish the key in another context.",
    "En C major: C–Am–Dm–G = I–VIm–IIm–V. Totes les notes dels acords pertanyen a C major; el patró tot sol no determina la tonalitat en un altre context.",
    "En C mayor: C–Am–Dm–G = I–VIm–IIm–V. Todas las notas pertenecen a C mayor; el patrón por sí solo no determina la tonalidad en otro contexto.",
    "En C majeur : C–Am–Dm–G = I–VIm–IIm–V. Toutes les notes appartiennent à C majeur ; le motif seul ne détermine pas la tonalité dans un autre contexte."
  ]
};
const haWorkedHead={en:["Definition","Worked analysis","Interpretation and limitations"],ca:["Definició","Anàlisi de l’exemple","Interpretació i limitacions"],es:["Definición","Análisis del ejemplo","Interpretación y limitaciones"],fr:["Définition","Analyse de l’exemple","Interprétation et limites"]};
function haPatternLink(id){const l=haText[lang],h=haPatternHelp[id];const div=el('div');div.className='ha-evidence';div.append(el('span',l[id]||'—'));if(h){const index=['en','ca','es','fr'].indexOf(lang);div.append(helpButton(l[id],'<h3>'+haWorkedHead[lang][0]+'</h3><p>'+h[index]+'</p><h3>'+haWorkedHead[lang][1]+'</h3><p><strong>'+l[4]+':</strong> '+h[4]+'</p><p>'+haWorkedExamples[id][index]+'</p><h3>'+haWorkedHead[lang][2]+'</h3><p>'+l[29]+'</p>',true));}return div;}
