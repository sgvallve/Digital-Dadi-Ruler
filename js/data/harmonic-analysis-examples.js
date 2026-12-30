/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
const haExamples=[['C','major','| Dm7 | G7 | Cmaj7 |'],['A','natural','| Bm7b5 | E7 | Am |'],['C','major','| C | A7 | Dm7 | G7 | C |'],['C','major','| Dm7 | Db7 | Cmaj7 |'],['C','major','| Fm7 | Bb7 | Cmaj7 |'],['C','major','| C | C#dim7 | Dm7 | G7 | C |'],['C','major','| C | F | Fm | C |'],['C','major','| Dm7 | G7 | Cmaj7 | Am7 | D7 | Gmaj7 | Cmaj7 | Am7 | D7 | Gmaj7 |'],['C','major','| G7 | Cmaj7 | B7 | Emaj7 | Eb7 | Abmaj7 | G7 | Cmaj7 |'],['C','major','| Cmaj7 | Am7 | Dm7 | G7 | Cmaj7 |'],['B♭','major','| D7 | D7 | G7 | G7 | C7 | C7 | F7 | F7 | B♭maj7 |'],['B♭','major','| B♭7 | E♭7 | B♭7 | B♭7 | E♭7 | E♭7 | B♭7 | G7 | Cm7 | F7 | B♭7 G7 | Cm7 F7 |']];

const haExampleKinds=[0,1,2,3,4,5,6,7,8];
haExamples.push(['C','major','| Dm7 | G7 |'],['C','major','| Dm7 | Db7 | Cmaj7 |'],['C','major','| Fm | C |'],['C','major','| Csus4 | C |'],['C','major','| G7 | Am |'],['C','major','| E7 | Cmaj7 |'],['C','major','| C/E | C |'],['C','major','| A7 | C |'],['C','major','| Fm7 | Bb7 | Cmaj7 |']);
haExamples.push(['C','major','| Cmaj7 | A7 | D7 | G7 | Cmaj7 |']);

const haBasicExamples=[70,71,72,73,74,75,76,77,78];
haExamples.push(...['C F G','C F G7 C','C G C','C F C','F G C','C Am F G','C G Am F','Am F C G','C Am Dm G'].map(x=>['C','major','| '+x.split(' ').join(' | ')+' |']));
