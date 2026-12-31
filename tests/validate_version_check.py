# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
"""Check manual version lookups, translated controls, errors and standalone layout."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json,os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
 page=b.new_page(viewport={'width':320,'height':900});errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
 page.add_init_script('window.versionCalls=[]')
 page.set_content((root/'Digital-Dadi-Ruler-v1.1.1-standalone.html').read_text())
 page.evaluate('''()=>{window.versionCalls=[];window.versionResponse='1.1.1';window.fetch=async (url,options)=>{versionCalls.push({url:String(url),cache:options.cache});if(versionResponse==='offline')throw Error('offline');return {ok:versionResponse!=='http-error',json:async()=>({version:versionResponse})};};}''')
 assert page.evaluate('versionCalls.length')==0
 page.locator('#settings').evaluate('(x)=>x.open=true')
 results=[]
 for lng in ['en','ca','es','fr']:
  page.evaluate('l=>{lang=l;translate();renderModules()}',lng)
  assert page.locator('#versionCheck111').is_visible()
  assert page.evaluate('document.documentElement.scrollWidth')<=320
  for value in ['1.1.1','1.1.2','1.0.0','1.10.0','offline','http-error','malformed']:
   page.evaluate('v=>window.versionResponse=v',value)
   before=page.evaluate('versionCalls.length')
   page.locator('#versionCheck111').click()
   page.wait_for_function('!document.querySelector("#versionCheck111").disabled')
   assert page.evaluate('versionCalls.length')==before+1
   status=page.locator('#versionStatus111').text_content()
   assert '1.1.1' in status
   if value[0].isdigit(): assert value in status
   assert page.evaluate('versionCalls.at(-1).cache')=='no-store'
   assert page.evaluate('versionCalls.at(-1).url').endswith('/version.json')
   results.append([lng,value,status])
  page.locator('#versionHelp111 button').click();assert page.locator('#helpBody').is_visible();page.locator('#helpClose').click()
 assert not errors,errors
 print(json.dumps({'manual_checks':len(results),'results':results,'errors':errors},ensure_ascii=False));b.close()
