# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
from pathlib import Path
import re
root=Path(__file__).resolve().parent
html=(root/'index.html').read_text(encoding='utf-8')
html=re.sub(r'<link rel="stylesheet" href="([^"]+)">',lambda m:'<style>\n'+(root/m[1].split("?",1)[0]).read_text(encoding='utf-8')+'\n</style>',html)
html=re.sub(r'<script src="js/pwa\.js(?:\?[^"]*)?"></script>', '', html)
html=re.sub(r'<script src="([^"]+)"></script>',lambda m:'<script>\n'+(root/m[1].split("?",1)[0]).read_text(encoding='utf-8')+'\n</script>',html)
html=re.sub(r'<link rel="(?:manifest|apple-touch-icon)"[^>]*>', '', html)
import base64
html=re.sub(r'(<link rel="icon"[^>]*href=")([^"]+)("[^>]*>)',lambda m:m[1]+'data:image/png;base64,'+base64.b64encode((root/m[2]).read_bytes()).decode()+m[3],html)
(root/'Digital-Dadi-Ruler-v1.1.1-standalone.html').write_text(html,encoding='utf-8')
# Refresh the PWA precache list and fingerprint whenever a release is built.
import hashlib,json
source=(root/'index.html').read_text(encoding='utf-8')
manifest=json.loads((root/'manifest.webmanifest').read_text())
files=list(dict.fromkeys(['./index.html']+['./'+x for x in re.findall(r'<(?:script src|link rel="stylesheet" href)="([^"]+)"',source)]+['./'+i['src'] for i in manifest['icons']]+['./'+x for x in re.findall(r'<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*href="([^"]+)"',source)]))
worker=root/'service-worker.js'
s=worker.read_text(encoding='utf-8')
s=re.sub(r'const FILES=\[.*?\];','const FILES='+json.dumps(files,indent=2)+';',s,flags=re.S)
s=re.sub(r'const CACHE=PREFIX\+"[^"]*";','const CACHE=PREFIX+"BUILD";',s)
digest=hashlib.sha256(s.encode()+b''.join((root/f.split("?",1)[0]).read_bytes() for f in files if f!='./')).hexdigest()[:16]
worker.write_text(s.replace('const CACHE=PREFIX+"BUILD";',f'const CACHE=PREFIX+"{digest}";'),encoding='utf-8')
