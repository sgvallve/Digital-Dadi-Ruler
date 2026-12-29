/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Extracted declarations; shared classic-script scope.
const names=['C','C♯','D','E♭','E','F','F♯','G','A♭','A','B♭','B'];
const letters=['C','D','E','F','G','A','B'], base=[0,2,4,5,7,9,11], latin=['Do','Re','Mi','Fa','Sol','La','Si'];const roots=['C','C♯','D♭','D','D♯','E♭','E','F','F♯','G♭','G','G♯','A♭','A','A♯','B♭','B','C♭','B♯'];const defs=[[0,1,'1'],[1,2,'♭2'],[2,2,'2'],[3,3,'♭3'],[4,3,'3'],[5,4,'4'],[6,5,'♭5'],[7,5,'5'],[8,5,'♯5'],[8,6,'♭6'],[9,6,'6'],[9,7,'♭♭7'],[10,7,'♭7'],[11,7,'7'],[13,9,'♭9'],[14,9,'9'],[15,9,'♯9'],[17,11,'11'],[18,11,'♯11'],[20,13,'♭13'],[21,13,'13']];const originalDefs83=new Set(defs.map(d=>d[2]));
for(const [degree,normal] of [[3,4],[5,7],[7,11],[9,14],[11,17],[13,21]])for(let delta=-2;delta<=2;delta++){let semi=normal+delta;if(!defs.some(d=>d[0]===semi&&d[1]===degree))defs.push([semi,degree,(delta<0?'♭'.repeat(-delta):'♯'.repeat(delta))+degree]);}defs.sort((a,b)=>a[1]-b[1]||a[0]-b[0]);
const colors={1:'#242424',2:'#26834e',3:'#bd3339',4:'#254d9a',5:'#c36a16',6:'#287eaa',7:'#b58a00',9:'#26834e',11:'#254d9a',13:'#287eaa'};
const simpleDefs=[[0,1,'1'],[1,2,'♭2'],[2,2,'2'],[3,3,'♭3'],[4,3,'3'],[5,4,'4'],[6,4,'♯4'],[6,5,'♭5'],[7,5,'5'],[8,6,'♭6'],[9,6,'6'],[10,7,'♭7'],[11,7,'7'],[12,8,'8']];
