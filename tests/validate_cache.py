# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
"""Check the PWA precache against the exact runtime references without a browser."""
from pathlib import Path
import json, re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
manifest=json.loads((root/'manifest.webmanifest').read_text())
worker=(root/'service-worker.js').read_text()
files=json.loads(re.search(r'const FILES=(\[.*?\]);',worker,re.S)[1])
expected={'./index.html'}|{'./'+x for x in re.findall(r'<(?:script src|link rel="stylesheet" href)="([^"]+)"',html)}|{'./'+i['src'] for i in manifest['icons']}|{'./'+x for x in re.findall(r'<link rel="(?:icon|apple-touch-icon|manifest)"[^>]*href="([^"]+)"',html)}
assert len(files)==len(set(files)) and set(files)==expected
assert all((root/f.split("?",1)[0]).is_file() for f in files)
assert all(f.startswith(('./js/','./css/','./assets/icon-','./assets/favicon-')) or f=='./index.html' or f.startswith('./manifest.webmanifest?') for f in files)
print(json.dumps({'precache_files':len(files),'bytes':sum((root/f.split("?",1)[0]).stat().st_size for f in files),'runtime_only':True},indent=2))
