# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
"""Test analysis patterns, ambiguity, inversion notation and teaching examples."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':320,'height':900}); errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_content((root/'Digital-Dadi-Ruler-v1.1.0-standalone.html').read_text())
    cases=[('C','major','| Dm7 | G7 |',60),('C','major','| Dm7 | Db7 | Cmaj7 |',61),('C','major','| Fm | C |',62),('C','major','| Csus4 | C |',63),('C','major','| Csus2 | C |',63),('C','major','| G7 | Am |',64),('C','major','| E7 | Cmaj7 |',65),('C','major','| C/E | C |',66),('C','major','| A7 | C |',67),('C','major','| A7 |',67),('C','major','| Fm7 | Bb7 | Cmaj7 |',68),('A','natural','| Bm7b5 | E7 | Am |',23),('C','major','| G7 | Cmaj7 | B7 | Emaj7 | Eb7 | Abmaj7 |',26)]
    neg=[('C','major','| Dm7 | — | G7 |',60),('C','major','| Dm7 | Gm7 |',60),('C','major','| F | C |',62),('C','major','| Csus4 | D |',63),('C','major','| G7 | Am |',65),('C','major','| C/G | C |',66),('C','major','| A7 | Dm |',67),('C','major','| Fm7 | Bbmaj7 | Cmaj7 |',68),('C','major','| Cmaj7 | Emaj7 | Abmaj7 |',26),('C','major','| G7 | Cmaj7 | — | B7 | Emaj7 | Eb7 | Abmaj7 |',26)]
    analyse='([t,s,x])=>haAnalyse(haParse(x,8),t,s)'
    for t,s,x,code in cases:
        rows=page.evaluate(analyse,[t,s,x]);assert any(code in r['events'] for r in rows),(x,code,rows)
    for t,s,x,code in neg:
        rows=page.evaluate(analyse,[t,s,x]);assert not any(code in r['events'] for r in rows),(x,code,rows)
    rows=page.evaluate(analyse,['C','major','| C | Em | Am | Dm | F | G | Bdim |']);assert [r['family'] for r in rows]==[0,0,0,1,1,2,2];assert rows[0]['alternatives']==['III','VI']
    rows=page.evaluate(analyse,['C','major','| C/E C/G | Cmaj7/B | C/D | C/F# |']);assert [r['inversion'] for r in rows]==[1,2,3,4,4];assert [r['diatonic'] for r in rows]==[True,True,True,True,False]
    assert [r['bass'] for r in rows]==['E','G','B','D','F♯']
    transposed=page.evaluate("Array.from({length:12},(_,i)=>{let r=names[i],d=spell(r,2,2),v=spell(r,7,5),sub=spell(r,1,2),iv=spell(r,5,4),b7=spell(r,10,7),third=spell(r,4,3);let checks=[[[[d,'m7',8]],[[v,'7',8]]],[[[d,'m7',8]],[[sub,'7',8]]],[[[iv,'m7',8]],[[b7,'7',8]],[[r,'maj7',8]]],[[[r,'major',8,null,third]]]];return checks.map((bars,j)=>haAnalyse(bars,r,'major').some(x=>x.events.includes([60,61,68,66][j])));})")
    assert all(all(x) for x in transposed),transposed
    expected=[23,23,18,19,20,21,22,23,26,25,18,18,60,61,62,63,64,65,66,67,68,69,70,71,72,73,74,75,76,77,78]
    actual=page.evaluate('haExamples.map(([t,s,x])=>haAnalyse(haParse(x,8),t,s).flatMap(r=>r.events))');assert len(actual)==len(expected);assert all(e in a for e,a in zip(expected,actual)),actual
    page.evaluate("showModule('progress');haMode=true;haState.text='| C/E | Fm7 | Bb7 | Cmaj7 |';renderProgress()")
    for language in ['en','ca','es','fr']:
        page.evaluate('(l)=>{lang=l;translate();renderModules()}',language)
        assert page.locator('#haResults tr').count()==5
        assert page.evaluate('document.documentElement.scrollWidth')<=320
        assert 'undefined' not in page.locator('#haResults').inner_text()
    assert not errors,errors
    print(json.dumps({'positive_cases':len(cases),'negative_cases':len(neg),'transposed_checks':48,'examples':len(actual),'inversion_checks':5,'family_checks':7,'languages':4,'page_errors':errors}))
    browser.close()
