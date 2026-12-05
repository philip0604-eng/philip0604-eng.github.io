#!/usr/bin/env python3
"""Validate completeness, document IDs, six-category counts and six series for GitHub Pages."""
from collections import Counter
from pathlib import Path
import json,re,hashlib
ROOT=Path(__file__).resolve().parent.parent
p=json.loads((ROOT/'research.json').read_text(encoding='utf-8'))
v=json.loads((ROOT/'site-version.json').read_text(encoding='utf-8'))
fields=json.loads((ROOT/'assets/data/six-connected-fields.json').read_text(encoding='utf-8'))
series=json.loads((ROOT/'assets/data/research-series.json').read_text(encoding='utf-8'))
focus=json.loads((ROOT/'assets/data/research-in-focus.json').read_text(encoding='utf-8'))
expected={'Monetary Architecture':30,'Global Development':19,'Inequality':14,'Fiscal & Financial Stability':25,'Innovation':14,'Political Economy':8}
assert len(p)==110 and len({x['slug'] for x in p})==110
assert Counter(x['theme'] for x in p)==expected
assert len(list((ROOT/'pdfs').glob('*.pdf')))==110
assert len(list((ROOT/'papers').glob('*.html')))==110
assert v['total_papers']==fields['total_papers']==110
assert v['new_papers']==30 and len(v['new_paper_slugs'])==30
assert v['research_series_papers']==30
assert fields['field_counts']==expected
assert sum(x['count'] for x in fields['fields'])==110
assert all(len(x['papers'])==expected[x['field']] for x in fields['fields'])
assert [x['theme'] for x in p if x['slug'] in v['new_paper_slugs']].count('Monetary Architecture')==10
for x in p:
 assert (ROOT/'papers'/(x['slug']+'.html')).is_file(),x['slug']
 file=ROOT/'pdfs'/x['pdf']
 assert file.is_file() and file.stat().st_size==int(x['bytes']),x['slug']
 assert f'../pdfs/{x["pdf"]}' in (ROOT/'papers'/(x['slug']+'.html')).read_text(encoding='utf-8'),x['slug']
for item in v['new_paper_slugs']:
 z=next(x for x in p if x['slug']==item)
 assert hashlib.sha256((ROOT/'pdfs'/z['pdf']).read_bytes()).hexdigest()==v['new_pdf_sha256'][z['pdf']]
assert len(series['series'])==6 and series['total_series_papers']==30
assert len({x['slug'] for group in series['series'] for x in group['papers']})==30
for g in series['series']:
 assert len(g['papers'])==5
 assert (ROOT/'series'/(g['slug']+'.html')).is_file()
 assert (ROOT/'assets/images/series'/(g['slug']+'.webp')).is_file()
 for x in g['papers']:
  assert any(q['slug']==x['slug'] and q['theme']==g['theme'] for q in p)
h=(ROOT/'index.html').read_text(encoding='utf-8')
r=(ROOT/'research/index.html').read_text(encoding='utf-8')
assert 'data-series-count="6"' in h and 'data-series-papers="30"' in h
assert h.count('class="research-series-card"')==6
assert h.count('class="selected-card focus-card finance-tile"')==12
assert len(focus['featured_papers'])==12 and v['focus_selection_count']==12
assert 'id="research-series"' in h and 'Six themes, thirty papers' in h
for val in ["30","19","14","25","14","8"]: assert val in h
assert r.count('class="paper-card"')==110
for key,n in expected.items():
 assert f'data-filter="{key.replace("&", "&amp;")}"' in r
assert '110 works' in r and '110 papers' in h
assert (ROOT/'scripts/prepare_deploy.py').is_file()
print('PASS — 110 unique PDFs and article pages; categories 30 / 19 / 14 / 25 / 14 / 8; six five-paper sequences; 12 preserved Finance focus cards.')
