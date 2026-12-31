# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
"""Offline smoke tests for the four modules and shared presentation settings."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']); page=b.new_page(viewport={'width':1200,'height':900}); errors=[];page.on('pageerror',lambda e: errors.append(str(e))); page.set_content((root/'Digital-Dadi-Ruler-v1.1.1-standalone.html').read_text()); checks=[]
 for width in [1200,320]:
  page.set_viewport_size({'width':width,'height':900})
  for lng in ['ca','es','en','fr']:
   page.evaluate('(l)=>{lang=l;translate();renderModules()}',lng)
   for dark in [False,True]:
    page.evaluate('(d)=>document.body.classList.toggle("dark",d)',dark)
    page.evaluate("showModule('home')")
    assert page.locator('.module-launch svg.home-art11').count()==4
    assert page.evaluate('document.documentElement.scrollWidth')<=width
    for i,m in enumerate(['chord','interval','progress','exercise']):
     page.locator('.module-launch').nth(i).click()
     assert page.locator('#'+m+'Module').is_visible(),m
     assert page.evaluate('document.documentElement.scrollWidth')<=width,(m,width,lng,dark)
     page.evaluate("showModule('home')")
    checks.append(dict(width=width,language=lng,dark=dark,modules=4))
 page.set_viewport_size({'width':1200,'height':900});page.evaluate("lang='ca';translate();document.body.classList.remove('dark');showModule('home')")
 page.locator('.module-grid').screenshot(path='/tmp/dadi12-home.png')
 assert not errors,errors
 print(json.dumps({'checks':checks,'page_errors':errors},indent=2)); b.close()
