# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
"""Run from the modular project: python build.py && python tests/validate_exercises.py.
Requires playwright and Chromium (set CHROMIUM_PATH to an installed executable).
No network access or changes to the application data are needed.
"""
from pathlib import Path
import os, json
from playwright.sync_api import sync_playwright
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':320,'height':800})
    errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_content((root/'Digital-Dadi-Ruler-v1.1.0-standalone.html').read_text())
    result=page.evaluate('''() => {
      const report=[], issues=[], types=new Set();
      const check=(test,msg,q)=>{if(!test&&issues.length<50)issues.push([msg,q.type,q.args,q.answer,q.options])};
      const same=(a,b)=>a.length===b.length&&a.every(v=>b.includes(v));
      for(const [label,t] of [['Standard',[40,45,50,55,59,64]],['Drop D',[38,45,50,55,59,64]],['DADGAD',[38,45,50,55,57,62]]]) for(let level=0;level<3;level++){
       const cfg={topics:[0,1,2,3,4,5,6],modes:[0,1,2,3],level,lo:0,hi:5,tuning:t};
       const pool=exPool100(cfg);const ids=new Set();
       for(const q of pool){types.add(q.type);let id=exQuestionId107(q);check(!ids.has(id),'duplicate',q);ids.add(id);
        check(q.options.length>=2,'options',q);check(new Set(q.options).size===q.options.length,'duplicate options',q);
        const a=q.multi?q.answer:[q.answer];check(a.every(x=>q.options.includes(x)),'missing answer',q);check(exCheck100(q,q.answer),'correct answer rejected',q);
        if(!q.multi)check(q.options.filter(x=>exCheck100(q,x)).length===1,'multiple accepted',q);
        for(const lng of ['ca','es','en','fr']){let old=lang;lang=lng;let prompt=exPrompt100(q);check(!/undefined|NaN|\\{\\d+\\}/.test(prompt),'unresolved prompt '+lng,q);check(q.options.every(v=>typeof exDisplay100(q,v)==='string'&&!/undefined|NaN/.test(exDisplay100(q,v))),'bad label '+lng,q);check(!/undefined|NaN/.test(exExplanation108(q)),'bad explanation '+lng,q);lang=old;}
        if(q.shape){let c=exChord100(q.root,q.chordType),ps=[...new Set(q.shape.flatMap((f,i)=>f<0?[]:[mod(t[i]+f)]))];check(same(ps,c.pcs),'shape pitch classes',q);check(!!fingers(q.shape),'shape fingers',q);if(q.type===14){let bass=mod(Math.min(...q.shape.flatMap((f,i)=>f<0?[]:[t[i]+f])));check(mod(pc(q.root)+c.ds[+q.answer][0])===bass,'inversion',q)}}
        if(q.audio){check(q.audio.every(a=>a.length&&a.every(Number.isInteger)),'invalid MIDI',q);if(q.progress)check(q.audio.length===q.progress.length+(q.secondProgress?.length||0),'progression audio count',q);if(q.type===44||q.type===45){let a=q.audio.flat();check(Math.abs(a[1]-a[0])===+q.answer,'interval sound',q)}if(q.type===49||q.type===50){let a=q.audio.at(-1);check(names[mod(q.type===49?Math.min(...a):Math.max(...a))]===q.answer,'extreme pitch',q)}if(q.type===54){let changed=[];for(let i=0;i<q.split;i++)if(JSON.stringify(q.audio[i])!==JSON.stringify(q.audio[i+q.split]))changed.push(i+1);check(changed.length===1&&changed[0]===+q.answer,'changed chord',q)}}
        if(q.type===0)check(names[mod(t[q.s]+q.f)]===q.answer,'fret',q);if(q.type===10)check(q.f2-q.f===+q.answer,'semitones',q);
        if(q.staffOptions)check(+q.answer>=-7&&+q.answer<=7,'signature',q);
        if(q.type===54)check(exOrderedOptions107(q).join(',')==='1,2,3,4','numeric order',q);
       }report.push({tuning:label,level,count:pool.length,types:new Set(pool.map(q=>q.type)).size});
      }return {report,types:[...types].sort((a,b)=>a-b),issues};
    }''')
    print(json.dumps(result,ensure_ascii=False,indent=2))
    assert not result['issues'], 'Exercise checks failed'
    assert len(result['types'])==54, result['types']
    page.evaluate("showModule('exercise')")
    assert page.evaluate('document.documentElement.scrollWidth')<=320
    assert not errors, errors
    browser.close()
