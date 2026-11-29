#!/usr/bin/env python3
"""Fail fast on broken catalog, incorrect release manifest, missing PDFs or stale 60-paper labels."""
from pathlib import Path
from collections import Counter
import hashlib,json,re,sys
root=Path(__file__).resolve().parent.parent
records=json.loads((root/'research.json').read_text(encoding='utf8'))
routes=json.loads((root/'AUTHOR_SELECTED_ROUTES.json').read_text(encoding='utf8'))
version=json.loads((root/'site-version.json').read_text(encoding='utf8'))
expected={'monetary-inflation':18,'persistent-inequality':9,'institutional-access':18,'financial-resilience':13,'innovation-guarantees':11,'collective-choice':1}
assert len(records)==70,'Expected 70 catalog records'
slugs=[p['slug'] for p in records]
assert len(set(slugs))==70,'Duplicate catalog slugs'
assert {k:len(v['papers']) for k,v in routes.items()}==expected,'Incorrect research-question counts'
all_selected=[p[0] for v in routes.values() for p in v['papers']]
assert len(all_selected)==70 and len(set(all_selected))==70 and set(slugs)==set(all_selected),'Papers must be in exactly one research question'
new=sorted([p for p in records if int(p['number'])>=61],key=lambda p:int(p['number']))
assert len(new)==10,'Expected ten additions numbered 61–70'
assert version['total_papers']==70 and version['new_papers']==10
assert version['release_id']=='2026-11-30-r4','Release marker mismatch'
assert version['new_paper_slugs']==[p['slug'] for p in new],'Manifest lists wrong recent papers'
assert set(version['new_pdf_sha256'])=={p['pdf'] for p in new},'Manifest lists wrong new PDFs'
for p in records:
  paper=(root/'papers'/(p['slug']+'.html'))
  pdf=root/'pdfs'/p['pdf']
  assert paper.is_file(),f'Missing article page: {p["slug"]}'
  assert pdf.is_file() and pdf.stat().st_size>10000,f'Missing PDF: {p["pdf"]}'
  assert int(p['bytes'])==pdf.stat().st_size,f'PDF file size differs from catalog: {p["pdf"]}'
  assert 'AI-CURATED READING GUIDE' in paper.read_text(encoding='utf8'),f'Missing guide: {p["slug"]}'
for name,sha in version['new_pdf_sha256'].items():
  assert hashlib.sha256((root/'pdfs'/name).read_bytes()).hexdigest()==sha,f'New PDF checksum mismatch: {name}'
home=(root/'index.html').read_text(encoding='utf8')
listing=(root/'research/index.html').read_text(encoding='utf8')
release=(root/'site-version.html').read_text(encoding='utf8')
js=(root/'assets/js/main.js').read_text(encoding='utf8')
assert 'All 70 paper pages' in home and 'All 60 manuscript pages' not in home,'Stale count in home guide'
assert re.search(r'class="hero-stats".*?<strong>70</strong>',home,re.S),'Hero count not 70'
assert len(re.findall(r'class="addition-entry"',home))==10,'Homepage must display ten additions'
assert len(re.findall(r'class="paper-card"',listing))==70,'Library must display 70 cards'
assert 'all 60 independent' not in listing.lower(),'Stale library description'
for p in new:
  link=f'papers/{p["slug"]}.html'
  assert f'href="{link}"' in home,f'Recent paper not linked from homepage: {link}'
  assert link in release,f'New paper missing from release check: {link}'
  assert f'../{link}' in listing,f'New paper missing from library: {link}'
for k,r in routes.items():
  assert r['intro'] in js, f'JS route copy differs from metadata: {k}'
for content in [home,listing,release]:
  assert '2026-11-30-r4' in content,'Stale release/cache version'
assert version['revised_pdf']['slug']=='globalizing-public-education', 'Incorrect revised manuscript marker'
assert version['revised_pdf']['sha256']==hashlib.sha256((root/'pdfs/globalizing-public-education.pdf').read_bytes()).hexdigest(), 'Revised PDF checksum mismatch'
assert '?v=20261130-r4' in (root/'papers/globalizing-public-education.html').read_text(encoding='utf8'), 'Revised PDF cache-busting link missing'
assert (root/'.github/workflows/pages.yml').is_file(),'Missing GitHub Pages workflow'
assert (root/'assets/css/style.css').is_file(),'Missing stylesheet'
print('PASS: 70 paper records; ten correct new PDFs; 6 unique routes; home, research, release check, metadata & JS synchronized.')
