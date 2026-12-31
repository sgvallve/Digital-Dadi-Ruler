# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
"""Check revised home text and all worked harmonic examples in four languages."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import json, os
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox'])
    page=browser.new_page(viewport={'width':320,'height':900}); errors=[]
    page.on('pageerror',lambda e: errors.append(str(e)))
    page.set_content((root/'Digital-Dadi-Ruler-v1.1.1-standalone.html').read_text())
    ids=page.evaluate('Object.keys(haPatternHelp).map(Number)')
    assert len(ids)==31
    assert page.evaluate('Object.keys(haPatternHelp).every(id=>haWorkedExamples[id]?.length===4&&haWorkedExamples[id].every(x=>x.length>40))')
    count=0
    for lng,phrase in [('ca','No cal crear cap compte'),('en','No account is required'),('es','No se requiere ninguna cuenta'),('fr','Aucun compte')]:
        page.evaluate('l=>{lang=l;translate();showModule("home");renderModules()}',lng)
        assert phrase in page.locator('#homeIntro12 [data-home-lang]:visible').inner_text()
        if lng=='ca':
            assert 'Explora les tonalitats, els acords, les escales, els intervals musicals' in page.locator('#homeIntro12 [data-home-lang]:visible').inner_text()
        assert page.evaluate('document.documentElement.scrollWidth')<=320
        # Open each actual help button, including examples not in the current progression.
        for id in ids:
            page.evaluate('id=>{const box=haPatternLink(id);document.body.append(box);box.querySelector("button").click();box.remove()}',id)
            assert page.locator('#helpDialog[open]').count()==1
            assert page.evaluate('id=>document.getElementById("helpBody").textContent.includes(haWorkedExamples[id][["en","ca","es","fr"].indexOf(lang)])',id), (lng,id)
            if lng=='ca' and id==18:
                assert 'VI7 cromàtic' in page.locator('#helpBody').inner_text()
                assert 'V7/II' in page.locator('#helpBody').inner_text()
            page.locator('#helpClose').click(); count+=1
    assert not errors,errors
    print(json.dumps({'worked_help_dialogs':count,'languages':4,'home_privacy':True,'page_errors':errors}))
    browser.close()
