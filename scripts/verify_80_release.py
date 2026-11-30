#!/usr/bin/env python3
from pathlib import Path
import json,hashlib,re
root=Path(__file__).resolve().parent.parent
items=json.loads((root/'research.json').read_text(encoding='utf8'))
routes=json.loads((root/'AUTHOR_SELECTED_ROUTES.json').read_text(encoding='utf8'))
release=json.loads((root/'site-version.json').read_text(encoding='utf8'))
assert len(items)==80 and len({p['slug'] for p in items})==80, 'Catalog must have 80 distinct papers'
assert release['total_papers']==80 and release['new_papers']==10, 'Release manifest does not match'
expected={'monetary-inflation':18,'persistent-inequality':9,'institutional-access':24,'financial-resilience':16,'innovation-guarantees':11,'collective-choice':2}
assert {k:len(v['papers']) for k,v in routes.items()}==expected,'Incorrect research-question counts'
assigned=[item[0] for group in routes.values() for item in group['papers']]
assert len(assigned)==80 and set(assigned)=={p['slug'] for p in items},'Missing or duplicated research-question assignments'
new=[p for p in items if int(p['number'])>=71]
assert len(new)==10 and sorted(release['new_paper_slugs'])==sorted(p['slug'] for p in new), 'Wrong new-paper list'
for item in items:
 p=root/'papers'/(item['slug']+'.html'); pdf=root/'pdfs'/item['pdf']
 assert p.is_file() and pdf.is_file(),f'Missing article or PDF: {item["slug"]}'
 assert pdf.stat().st_size==int(item['bytes']),f'PDF size differs from catalog: {item["slug"]}'
 assert 'AI-CURATED READING GUIDE' in p.read_text(encoding='utf8'),f'Missing guide: {item["slug"]}'
for item in new:
 assert hashlib.sha256((root/'pdfs'/item['pdf']).read_bytes()).hexdigest()==release['new_pdf_sha256'][item['pdf']], 'New PDF checksum mismatch'
home=(root/'index.html').read_text(encoding='utf8')
listing=(root/'research/index.html').read_text(encoding='utf8')
assert re.search(r'class="hero-stats".*?<strong>80</strong>',home,re.S),'Homepage count incorrect'
assert len(re.findall(r'class="addition-entry"',home))==10,'The original ten recent paper cards must remain'
assert 'Twelve threads across the archive' in home, 'Twelve threads heading missing'
assert len(re.findall(r'class="addition-pathway"', home))==12, 'Exactly 12 reading threads required'
assert all(t in home for t in ['From a market pause to a clearing mechanism', 'Educational and cultural infrastructure', 'Welfare through prices and participation']), 'The original three threads must be retained'
assert len(re.findall(r'class="paper-card"',listing))==80,'Research library must have 80 cards'
for item in new:
 assert f'../papers/{item["slug"]}.html' in listing, 'Missing new catalog link'
assert (root/'.github/workflows/pages.yml').is_file(), 'Missing workflow'
assert (root/'assets/css/style.css').is_file(), 'Missing styling'
print('PASS — 80 unique papers and PDFs, all classified, new PDF checksums, old homepage cards retained')
