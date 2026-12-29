# Copyright © 2026 Santi Garcia-Vallvé. SPDX-License-Identifier: CC-BY-NC-SA-4.0
"""Check the PWA precache against the exact runtime references without a browser."""
from pathlib import Path
import json, re
root=Path(__file__).resolve().parents[1]
html=(root/'index.html').read_text()
manifest=json.loads((root/'manifest.webmanifest').read_text())
worker=(root/'service-worker.js').read_text()
files=json.loads(re.search(r'const FILES=(\[.*?\]);',worker,re.S)[1])
expected={'./index.html','./manifest.webmanifest'}|{'./'+x for x in re.findall(r'<(?:script src|link rel="stylesheet" href)="([^"]+)"',html)}|{'./'+i['src'] for i in manifest['icons']}
assert len(files)==len(set(files)) and set(files)==expected
assert all((root/f).is_file() for f in files)
assert all(f.startswith(('./js/','./css/','./assets/icon-')) or f in ('./index.html','./manifest.webmanifest') for f in files)
print(json.dumps({'precache_files':len(files),'bytes':sum((root/f).stat().st_size for f in files),'runtime_only':True},indent=2))
