# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
"""Check linked harmonic guide, spelled notes, back navigation and scheduled audio."""
from pathlib import Path
from playwright.sync_api import sync_playwright
import os,json
root=Path(__file__).resolve().parents[1]
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.getenv('CHROMIUM_PATH','/usr/bin/chromium'),args=['--no-sandbox']);page=b.new_page(viewport={'width':320,'height':900});errors=[];page.on('pageerror',lambda e: errors.append(str(e)))
 page.set_content((root/'Digital-Dadi-Ruler-v1.1.0-standalone.html').read_text())
 count=0
 for lng in ['en','ca','es','fr']:
  page.evaluate('l=>{lang=l;translate();haOpenGuide()}',lng)
  assert page.locator('.ha-guide-item').count()==32
  page.locator('.ha-guide-item button').nth(16).click()
  assert page.locator('.ha-lesson-table').count()>0
  page.locator('#helpBody > button').first.click()
  assert page.locator('.ha-guide-item').count()==32
  for id in page.evaluate('Object.keys(haLessonExamples).map(Number)'):
   page.evaluate('id=>haOpenGuide(id)',id)
   assert page.locator('.ha-lesson-table tr').count()>1
   assert page.evaluate('document.documentElement.scrollWidth')<=320
   count+=1
  page.locator('#helpClose').click()
 page.evaluate('()=>{lang="en";translate();haOpenGuide(19)}')
 notes=page.locator('.ha-lesson-table').all_text_contents()
 assert any('G · B · D · F' in x for x in notes),notes
 assert any('D♭ · F · A♭ · C♭' in x for x in notes),notes
 page.evaluate('()=>{window.lessonEvents=[];const original=scheduleRhythm;scheduleRhythm=(notes,vol,start,duration)=>{lessonEvents.push({notes,duration});return original(notes,vol,start,duration)}}')
 page.locator('#helpBody section button').first.click()
 page.wait_for_function('window.lessonEvents.length===3')
 assert page.evaluate('lessonEvents.every(x=>x.duration===1.5)')
 page.locator('#helpClose').click();page.wait_for_timeout(100)
 assert page.evaluate('audioTimers.length===0')
 assert not errors,errors
 print(json.dumps({'lesson_dialogs':count,'guide_links':32,'languages':4,'tritone_spelling':True,'audio_events':3,'errors':errors}));b.close()
