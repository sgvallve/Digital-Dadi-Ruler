# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']); page=b.new_page(); errors=[];page.on('pageerror',lambda e: errors.append(str(e))); page.set_content((root/'Digital-Dadi-Ruler-v1.1.1-standalone.html').read_text()); checks=[]
 for width in [320,1200]:
  page.set_viewport_size({'width':width,'height':900})
  for lng in ['ca','es','en','fr']:
   for dark in [False,True]:
    page.evaluate('([l,d])=>{lang=l;translate();document.body.classList.toggle("dark",d);showModule("home");renderModules()}',[lng,dark])
    assert page.locator('#homeIntro12').is_visible()
    assert page.locator('#homeNotice12').is_visible()
    assert page.locator('#homeIntro12 [data-home-lang]:visible').count()==1
    assert page.locator('#homeIntro12 a:visible').count()==2
    assert page.evaluate('document.documentElement.scrollWidth')<=width
    for m in ['chord','interval','progress','exercise']:
     page.evaluate('(m)=>showModule(m)',m)
     assert not page.locator('#homeIntro12').is_visible(),m
     assert not page.locator('#homeNotice12').is_visible(),m
    checks.append(dict(width=width,language=lng,dark=dark))
 assert json.loads(page.locator("script[type='application/ld+json']").text_content())["softwareVersion"]=="1.1.1"
 assert json.loads(page.locator("script[type='application/ld+json']").text_content())["license"]=="https://creativecommons.org/licenses/by-nc-sa/4.0/"
 assert page.locator("footer a[rel~=license]").is_visible()
 assert not errors,errors
 print(json.dumps({'checks':checks,'page_errors':errors},indent=2)); b.close()
