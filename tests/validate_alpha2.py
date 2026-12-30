# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':320,'height':900});errors=[];page.on('pageerror',lambda e: errors.append(str(e)));page.set_content((root/'Digital-Dadi-Ruler-v1.1.0-standalone.html').read_text());print('initial',errors,flush=True)
 page.evaluate("showModule('progress');haMode=true;renderProgress()")
 results=page.evaluate('haExamples.map(([t,s,x])=>haAnalyse(haParse(x,8),t,s).flatMap(r=>r.events))');print(results,flush=True)
 for actual,expected in zip(results,[23,23,18,19,20,21,22,23,26,25,18,18]):assert expected in actual,(expected,actual)
 assert page.evaluate("haAnalyse(ioParseText874('| Dm7 | — | G7 | C |',8),'C','major').every(r=>!r.events.includes(23))")
 assert page.evaluate("haAnalyse(ioParseText874('| Dm7 | Gm7 | C |',8),'C','major').every(r=>!r.events.includes(23))")
 for l in ['en','ca','es','fr']:
  page.evaluate('(l)=>{lang=l;translate();renderModules()}',l)
  assert page.locator('#haResults tr').count()>1
  assert page.evaluate('document.documentElement.scrollWidth')<=320
  page.evaluate("showModule('chord');renderScaleSummaryAlpha1()")
  assert page.locator('#scaleSummary .scale-chip-alpha1').count()==7
  page.locator('#scaleSummary button.help').click();assert page.locator('#helpDialog[open]').count()==1;page.locator('#helpClose').click()
  page.evaluate("showModule('progress')")
 assert page.evaluate("haAnalyse(ioParseText874(haExamples[7][2],8),'C','major').some(r=>r.pivot)")
 assert page.evaluate("haAnalyse(ioParseText874(haExamples[2][2],8),'C','major').some(r=>r.functions.includes('V7/II'))")
 assert page.evaluate("haAnalyse(ioParseText874(haExamples[3][2],8),'C','major').some(r=>r.functions.includes('subV7/I'))")
 transposed=page.evaluate("Array.from({length:12},(_,i)=>{let r=names[i],d=spell(r,2,2),v=spell(r,7,5);return haAnalyse([[[d,'m7',8]],[[v,'7',8]],[[r,'maj7',8]]],r,'major').filter(x=>x.events.includes(23)).length})")
 assert transposed==[3]*12,transposed
 page.evaluate("lang='en';translate();haMode=false;showModule('progress')")
 before=page.evaluate('JSON.stringify(progression)')
 page.get_by_role('button',name='Analyse a progression',exact=True).click()
 page.get_by_role('button',name='Use current progression',exact=True).click()
 assert page.evaluate('JSON.stringify(progression)')==before
 page.locator('#progressModule input[type=file]').set_input_files({'name':'test.txt','mimeType':'text/plain','buffer':b'| Dm7 | G7 | Cmaj7 |'})
 page.wait_for_function("haState.text==='| Dm7 | G7 | Cmaj7 |'")
 assert page.locator('#haResults tr').count()==4
 data=page.evaluate('JSON.stringify(ioPack874(progression))')
 page.locator('#progressModule input[type=file]').set_input_files({'name':'test.json','mimeType':'application/json','buffer':data.encode()})
 page.wait_for_function('haState.text===ioText874(progression)')
 assert page.evaluate('JSON.stringify(progression)')==before
 page.locator('#progressModule textarea').fill('| X7 |')
 page.get_by_role('button',name='Analyse',exact=True).click()
 assert '⚠' in page.locator('#haResults').inner_text()
 page.get_by_role('button',name='Build a progression',exact=True).click()
 assert page.evaluate('JSON.stringify(progression)')==before
 assert not errors,errors
 print(json.dumps({'examples':len(results),'negative_cases':2,'transposed_major_keys':12,'txt_json_import':True,'builder_unchanged':True,'languages':4,'page_errors':errors,'width':320}),flush=True);b.close()
