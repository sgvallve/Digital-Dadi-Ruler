/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Conventional key signatures, ordered by circle of fifths. The signed count
// is positive for sharps and negative for flats. Enharmonic pairs retain spelling.
const circleKeys90=[
 ['C','A',0],['G','E',1],['D','B',2],['A','F♯',3],['E','C♯',4],['B','G♯',5],
 ['F♯','D♯',6],['D♭','B♭',-5],['A♭','F',-4],['E♭','C',-3],['B♭','G',-2],['F','D',-1]
];
const alternateKeys90=[['C♭','A♭',-7],['G♭','E♭',-6],['C♯','A♯',7]];
const keySignatures90=[...circleKeys90,...alternateKeys90];
const sharpOrder90=['F♯','C♯','G♯','D♯','A♯','E♯','B♯'];
const flatOrder90=['B♭','E♭','A♭','D♭','G♭','C♭','F♭'];
function keySignature90(root,mode){return keySignatures90.find(k=>k[mode==='major'?0:1]===root);}
