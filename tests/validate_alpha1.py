# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']); page=b.new_page(viewport={'width':320,'height':900}); errors=[];page.on('pageerror',lambda e: errors.append(str(e)));page.set_content((root/'Digital-Dadi-Ruler-v1.1.1-standalone.html').read_text());page.evaluate("showModule('chord')"); checks=0
 for l in ['en','ca','es','fr']:
  page.evaluate('(l)=>{lang=l;translate();renderModules()}',l)
  for sc in ['major','natural','harmonic','melodic']:
   page.evaluate('(sc)=>{$("key").value="A";$("scale").value=sc;$("size").value="3";dominantSeven94=false;render(true)}',sc)
   assert page.locator('#scaleSummary .scale-chip-alpha1').count()==7
   assert page.evaluate('harmony().every(isDiatonic821)')
   assert page.locator('#size optgroup option').count()==3
   assert page.evaluate('document.documentElement.scrollWidth')<=320
   page.locator('#dominantSeven94').check()
   assert page.evaluate('isDiatonic821(harmony()[4])')==(sc!='natural')
   assert page.locator('.dominant-warning94').count()==(sc=='natural')
   page.locator('#dominantSeven94').uncheck()
   page.evaluate('$("size").value="4";render(true)')
   assert page.evaluate('harmony().every(isDiatonic821)')
   checks+=1
  assert page.locator('#harmonyTempoAlpha1 option').count()==3
 assert not errors,errors
 print(json.dumps({'language_scale_combinations':checks,'page_errors':errors,'width':320}))
 b.close()
