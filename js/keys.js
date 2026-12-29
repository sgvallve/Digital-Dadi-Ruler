/* Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0 */
// Uniform disclosure headers, with help accessible even while collapsed.
function keyDisclosure94(d,title,help){const summary=el('summary');summary.append(el('span',title),helpButton(title,help,true));d.classList.add('key-disclosure94');d.append(summary);}
// The existing tonic/scale selectors are the single source of truth.
const circleHost90=$('circleKeys90');
let circleState90='';
function chooseKey90(root,mode){
  refreshSnapshot();
  if(!$('key').querySelector(`option[value="${root}"]`))$('key').add(new Option(note(root),root));
  $('key').value=root;$('scale').value=mode;
  $('key').onchange();
}
function circleSegment90(i,outer,inner){
  const a=(i-.5)*Math.PI/6,b=(i+.5)*Math.PI/6;
  const point=(r,t)=>`${190+r*Math.sin(t)},${190-r*Math.cos(t)}`;
  return `M${point(outer,a)} A${outer},${outer} 0 0 1 ${point(outer,b)} L${point(inner,b)} A${inner},${inner} 0 0 0 ${point(inner,a)} Z`;
}
function renderKeys90(){
  const root=$('key').value,mode=$('scale').value,major=mode==='major',l=keysText90[lang];
  const state=[root,mode,lang,$('notation').value,$('size').value].join('|');
  if(state===circleState90)return;circleState90=state;
  const entry=keySignature90(root,mode);
  $('circleTitle90').textContent=l.summary;$('circleHelp90').replaceChildren(helpButton(l.summary,keysHelp90[lang],true));
  const identifyOpen=circleHost90.querySelector('.identify-key93')?.open||false;
  const alternativesOpen=circleHost90.querySelector('.wheel-alternates90')?.open||false;
  circleHost90.replaceChildren(el('p',l.hint));
  const neighbours=relatedKeys92(entry,major).filter(x=>x[2]>=3);
  const rows=circleKeys90.slice();
  if(alternateKeys90.includes(entry))rows[5+alternateKeys90.indexOf(entry)]=entry;
  const ns='http://www.w3.org/2000/svg';
  const svg=document.createElementNS(ns,'svg');svg.setAttribute('viewBox','0 0 380 380');svg.setAttribute('class','key-wheel90');svg.setAttribute('role','group');svg.setAttribute('aria-label',l.center);
  const add=(parent,tag,attrs,text)=>{const e=document.createElementNS(ns,tag);for(const [k,v] of Object.entries(attrs))e.setAttribute(k,v);if(text!==undefined)e.textContent=text;parent.append(e);return e;};
  for(const [i,k] of rows.entries()){
    const angle=i*Math.PI/6;
    for(const [j,m] of ['major','natural'].entries()){
      const active=entry===k&&major===(j===0),relative=entry===k&&!active;
      const label=note(k[j])+(j?'m':'');
      const g=add(svg,'g',{'role':'button','tabindex':'0','aria-label':note(k[j])+' '+(j?l.minor:l.major),'aria-pressed':String(active),'data-root':k[j],'data-scale':m,'class':`wheel-segment90 ${j?'minor90':'major90'} ${active?'selected90':relative?'relative90':neighbours.some(x=>pc(x[0])===pc(k[j])&&x[1]===m)?'neighbour92':''}`});
      add(g,'path',{d:circleSegment90(i,j?114:160,j?61:114)});
      const r=j?87:137;add(g,'text',{x:190+r*Math.sin(angle),y:190-r*Math.cos(angle),'text-anchor':'middle','dominant-baseline':'central','font-size':j?16:19},label);
      g.onclick=()=>chooseKey90(k[j],m);
      g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();chooseKey90(k[j],m);circleHost90.querySelector('.wheel-segment90.selected90')?.focus();}};
    }
    add(svg,'text',{x:190+177*Math.sin(angle),y:190-177*Math.cos(angle),'text-anchor':'middle','dominant-baseline':'central','class':'wheel-count90','font-size':12},k[2]===0?'0':Math.abs(k[2])+(k[2]>0?'♯':'♭'));
  }
  add(svg,'text',{x:190,y:184,'text-anchor':'middle','class':'wheel-center90','font-size':23},note(root)+(major?'':'m'));
  add(svg,'text',{x:190,y:207,'text-anchor':'middle','font-size':11},dict[mode]);
  circleHost90.append(svg);
  const legend=el('div');legend.className='wheel-legend90';for(const [label,cls] of [[l.major,'major90'],[l.minor,'minor90']]){let item=el('span');let dot=el('i');dot.className=cls;item.append(dot,document.createTextNode(label));legend.append(item);}if(entry){let item=el('span');let dot=el('i');dot.className='neighbour92';item.append(dot,document.createTextNode(relations92[lang][13]));legend.append(item);}circleHost90.append(legend);
  const info=el('div');info.className='key-info90';
  function detail(title,content){const cell=el('div');cell.append(el('strong',title),typeof content==='string'?el('span',content):content);info.append(cell);}
  detail(l.selected,note(root)+' · '+dict[mode]);
  if(entry){
    const rel=btn(note(entry[major?1:0])+' · '+(major?l.minor:l.major),()=>chooseKey90(entry[major?1:0],major?'natural':'major'));
    rel.title=l.relHint;detail(l.relative,rel);
    const n=entry[2];const order=n>0?sharpOrder90:flatOrder90;
    detail(l.signature,n===0?l.none:`${Math.abs(n)} ${n>0?(n===1?l.sharp:l.sharps):(n===-1?l.flat:l.flats)} · ${order.slice(0,Math.abs(n)).map(note).join(' – ')}`);
  }else{const p=el('p',l.outside);p.className='key-note90';info.append(p);}
  circleHost90.append(info);
  if(entry)circleHost90.append(signaturePanel91(entry));
  if(mode==='harmonic'||mode==='melodic')circleHost90.append(el('p',l.variant));
  const alternatives=el('details');alternatives.className='wheel-alternates90';alternatives.open=alternativesOpen;
  const t=enhText911[lang];
  keyDisclosure94(alternatives,t.title,enhHelp911[lang]);alternatives.append(el('p',t.intro));
  const table=el('table');table.className='enh-table911';const head=el('thead'),hr=el('tr');
  for(const name of [t.pair,l.signature,l.enh,l.signature])hr.append(el('th',name));head.append(hr);table.append(head);
  const body=el('tbody');
  for(const [i,alternate] of alternateKeys90.entries()){
    const row=el('tr');
    for(const k of [circleKeys90[i+5],alternate]){
      const cell=el('td');const group=el('div');group.className='enh-pair911';
      for(const [j,m] of ['major','natural'].entries()){
        if(j)group.append(el('span',' / '));
        const b=btn(note(k[j])+(j?'m':''),()=>chooseKey90(k[j],m));
        b.setAttribute('aria-label',note(k[j])+' '+(j?l.minor:l.major));
        b.setAttribute('aria-pressed',String(entry===k&&major===(j===0)));b.classList.toggle('active',entry===k&&major===(j===0));group.append(b);
      }cell.append(group);row.append(cell,el('td',Math.abs(k[2])+(k[2]>0?'♯':'♭')));
    }body.append(row);
  }table.append(body);alternatives.append(table,el('p',t.use));circleHost90.append(alternatives);if(entry)circleHost90.append(relatedPanel92(root,mode,entry));circleHost90.append(identifyKeyPanel93(identifyOpen));
}
const renderBefore90=render;render=function(...args){renderBefore90(...args);renderKeys90();};
for(const [language,l] of Object.entries(keysText90)){
  moduleText[language][1]=l.module;moduleText[language][4]=l.desc;uiText[language][1]=l.desc;
  id84text[language][0]=l.explore;id84text[language][25]=l.desc;
}
// Compact, decorative circle of fifths: major keys and their relative minors.
art[0]=`<svg viewBox="0 0 220 100" aria-hidden="true"><g transform="translate(110 50)">
<circle r="47" fill="#78939b0f" stroke="currentColor" stroke-opacity=".55"/>
<circle r="30" fill="#0d94881a" stroke="currentColor" stroke-opacity=".45"/>
<circle r="13" fill="none" stroke="currentColor" stroke-opacity=".45"/>
${circleKeys90.map((k,i)=>{const a=i*Math.PI/6,b=a-Math.PI/12;const x=r=>r*Math.sin(a),y=r=>-r*Math.cos(a);return `<path d="M${13*Math.sin(b)} ${-13*Math.cos(b)} L${47*Math.sin(b)} ${-47*Math.cos(b)}" stroke="currentColor" stroke-opacity=".28" stroke-width=".6"/><text x="${x(38.5)}" y="${y(38.5)}" dominant-baseline="central" text-anchor="middle" font-size="9.5" font-weight="600" fill="currentColor">${k[0]}</text><text x="${x(22)}" y="${y(22)}" dominant-baseline="central" text-anchor="middle" font-size="6.8" fill="currentColor">${k[1]}m</text>`}).join('')}
<text text-anchor="middle" dominant-baseline="central" font-size="13" font-weight="600" fill="currentColor">5</text></g></svg>`;
translate();
