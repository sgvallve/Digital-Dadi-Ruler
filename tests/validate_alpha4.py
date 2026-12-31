# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
"""Playback scheduling, transposition, explanations and responsive analysis."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox','--autoplay-policy=no-user-gesture-required'])
    page=browser.new_page(viewport={'width':320,'height':900}); errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_content((root/'Digital-Dadi-Ruler-v1.1.1-standalone.html').read_text())
    page.evaluate("showModule('progress');haMode=true;haState.text='| Cmaj7 | A7 | D7 | G7 | Cmaj7 |';renderProgress()")
    assert page.evaluate("haAnalyse(haPlaybackBars(haState),'C','major').filter(r=>r.dominantTarget).map(r=>r.dominantTarget)")==['D7','G7','Cmaj7']
    assert page.evaluate("haAnalyse(haParse('| G Em | Am7 D7 |',8),'G','major').every(r=>r.local.includes('G|major')&&r.events.includes(78))")
    assert page.evaluate("haAnalyse(haParse('| C | F | G | C |',8),'C','major').every(r=>r.events.includes(71)&&!r.events.includes(70))")
    assert not page.evaluate("haAnalyse(haParse('| C | Fm | G | C |',8),'C','major').some(r=>r.events.includes(71))")
    assert not page.evaluate("haAnalyse(haParse('| C7 | C7 | C7 | C7 | F | F | C7 | C7 | G7 | F7 | C7 | G7 |',8),'C','major').some(r=>r.events.includes(79))")
    transposed=page.evaluate("roots.map(dest=>{let s={tonic:'C',meter:'4/4',scale:'major',text:'| C/E Dm7 | G7 | Cmaj7 | — |'};let old=haPlaybackBars(s);haTranspose(s,dest);let b=haPlaybackBars(s);let d=mod(pc(dest)-pc('C'));return b.length===4&&b[3].length===0&&b[0].length===2&&b.flat().every((r,i)=>mod(pc(r[0])-pc(old.flat()[i][0]))===d&&r[1]===old.flat()[i][1]&&r[2]===old.flat()[i][2])&&mod(pc(b[0][0][4])-pc('E'))===d&&!!s.beforeTranspose;})")
    assert all(transposed),transposed
    assert page.evaluate("Object.keys(haPatternHelp).every(id=>['en','ca','es','fr'].every(l=>haText[l][id])&&haPatternHelp[id].length===5)")
    assert page.evaluate("haAnalyse(haParse('| C/E | C/D |',8),'C','major').every(r=>mod(Math.min(...haVoicing(r).notes))===pc(r.bass))")
    assert page.evaluate("haAnalyse(haParse('| C/E | C/D |',8),'C','major').every(r=>{let v=haVoicing(r);return !v.fs||mod(Math.min(...v.notes))===pc(r.bass)})")
    for l in ['en','ca','es','fr']:
        page.evaluate("l=>{lang=l;translate();haState.text=haExamples[7][2];haState.imported=null;haState.diagrams=true;renderProgress()}",l)
        assert page.locator('#haResults .ha-cell').count()==10
        assert page.evaluate('document.documentElement.scrollWidth')<=320
        assert page.evaluate("[...document.querySelectorAll('#haResults > p.ha-key')].every(e=>e.scrollWidth<=e.clientWidth+1)")
        page.locator('#haResults .ha-evidence button').first.click();assert page.locator('#helpDialog[open]').count()==1;page.locator('#helpClose').click()
    page.evaluate("lang='en';translate();haState.text='| C/E Dm7 | G7 | C | — |';haState.imported=null;haState.diagrams=false;haState.bpm=240;haState.repeats=1;haState.meter='2/4';renderProgress()")
    page.locator('#haResults select[aria-label="Transpose to"]').select_option('D')
    page.get_by_role('button',name='Apply transposition',exact=True).click();assert page.evaluate("haState.tonic==='D'&&haState.text.includes('D/F♯')")
    page.get_by_role('button',name='Restore original progression',exact=True).click();assert page.evaluate("haState.tonic==='C'&&haState.text.includes('C/E')")
    # Instrument the shared audio scheduler, still calling its real implementation.
    page.evaluate("()=>{window.testAudio=[];const a4Schedule=scheduleRhythm;scheduleRhythm=(n,v,t,d)=>{testAudio.push({n,t,d});a4Schedule(n,v,t,d)}}")
    page.get_by_role('button',name='▶ Play progression',exact=True).click();page.wait_for_function("document.querySelector('[data-ha-row=\"1:1\"].ha-playing')")
    assert page.locator('.ha-cell.ha-playing').count()==1
    assert page.evaluate('testAudio.length')==4
    assert page.evaluate('Math.abs(testAudio[0].d-.25)<.001 && Math.abs(testAudio[2].d-.5)<.001')
    assert page.evaluate('mod(Math.min(...testAudio[0].n))===pc("E")')
    page.wait_for_function("document.querySelector('[data-ha-row=\"1:2\"].ha-playing')")
    page.wait_for_function("document.querySelectorAll('.ha-playing').length===0",timeout=5000)
    page.evaluate("stopAudio();haState.text='| C |';haState.imported=null;haState.repeats=2;renderProgress();testAudio=[]")
    page.get_by_role('button',name='▶ Play progression',exact=True).click()
    page.wait_for_function("testAudio.length===2")
    page.wait_for_function("audioStatus===null&&document.querySelectorAll('.ha-playing').length===0",timeout=5000)
    assert page.evaluate('testAudio.length')==2
    page.evaluate("showModule('chord');$('key').value='A';$('scale').value='natural';render(true);testAudio=[];haScaleDirection=2;haScaleSpeed=.32;renderScaleSummaryAlpha1()")
    page.get_by_role('button',name='▶ Listen to scale',exact=True).click();page.wait_for_function("document.querySelector('.ha-scale-playing')")
    assert page.evaluate('testAudio.length')==15
    assert page.evaluate('testAudio.map(x=>x.n[0])')==[69,71,72,74,76,77,79,81,79,77,76,74,72,71,69]
    page.locator('#scaleSummary').get_by_role('button',name=page.evaluate('audioLabels[lang][0]'),exact=True).click()
    assert page.locator('.ha-scale-playing').count()==0
    assert not errors,errors
    print(json.dumps({'diatonic_patterns':9,'transposition_destinations':len(transposed),'context_help_entries':page.evaluate('Object.keys(haPatternHelp).length'),'languages':4,'layout_width':320,'playback_events':4,'finite_repetition_events':2,'scale_playback_events':15,'page_errors':errors}))
    browser.close()
