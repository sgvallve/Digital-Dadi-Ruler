# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
from pathlib import Path
from http.server import ThreadingHTTPServer, SimpleHTTPRequestHandler
from functools import partial
from threading import Thread
from playwright.sync_api import sync_playwright
import json, os
root=Path(__file__).resolve().parents[1]
class Quiet(SimpleHTTPRequestHandler):
    def log_message(self,*args): pass
server=ThreadingHTTPServer(('127.0.0.1',0),partial(Quiet,directory=str(root.parent)))
Thread(target=server.serve_forever,daemon=True).start()
url=f'http://127.0.0.1:{server.server_port}/{root.name}/'
try:
    with sync_playwright() as p:
        b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
        ctx=b.new_context(viewport={'width':390,'height':844},is_mobile=True,has_touch=True)
        page=ctx.new_page();errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
        page.goto(url);page.wait_for_function('navigator.serviceWorker.controller !== null',timeout=20000)
        page.wait_for_function("document.querySelector('#pwaStatus').textContent.includes('Disponible')")
        manifest=page.evaluate("fetch(document.querySelector('link[rel=manifest]').href).then(r=>r.json())")
        assert manifest['display']=='standalone' and manifest['scope']=='./'
        for icon in manifest['icons']:
            assert page.evaluate('(src)=>fetch(src).then(r=>r.ok)',icon['src'])
        for language in ['ca','es','en','fr']:
            page.evaluate('(l)=>{lang=l;translate();showModule("home");renderModules()}',language)
            assert page.locator('#pwaPanel').is_visible()
            page.locator('#pwaHelp').click();assert page.locator('#pwaInstructions').is_visible();page.locator('#pwaHelp').click()
        ctx.set_offline(True);page.reload();page.wait_for_function('navigator.serviceWorker.controller !== null')
        for module in ['chord','interval','progress','exercise']:
            page.evaluate('(m)=>showModule(m)',module)
            assert page.evaluate('module8')==module
            assert not page.locator('#pwaPanel').is_visible()
        page.evaluate('showModule("home")')
        assert page.locator('#pwaPanel').is_visible()
        assert not errors,errors
        print(json.dumps({'manifest':True,'icons':True,'subdirectory_scope':True,'languages':4,'offline_reload':True,'offline_modules':4,'page_errors':errors},indent=2))
        b.close()
finally:
    server.shutdown();server.server_close()
