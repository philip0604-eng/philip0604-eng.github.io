#!/usr/bin/env python3
"""Validate 120-paper release using only the Python standard library (safe for GitHub Actions)."""
from pathlib import Path
from collections import Counter
import json, hashlib, re, html
root = Path(__file__).resolve().parent.parent
p = json.loads((root / 'research.json').read_text(encoding='utf-8'))
v = json.loads((root / 'site-version.json').read_text(encoding='utf-8'))
f = json.loads((root / 'assets/data/six-connected-fields.json').read_text(encoding='utf-8'))
n = json.loads((root / 'assets/data/archive-highlights.json').read_text(encoding='utf-8'))
s = json.loads((root / 'assets/data/research-series.json').read_text(encoding='utf-8'))
expected = {'Monetary Architecture':30, 'Global Development':20, 'Inequality':16, 'Fiscal & Financial Stability':25, 'Innovation':17, 'Political Economy':12}
assert len(p) == len({x['slug'] for x in p}) == 120
assert Counter(x['theme'] for x in p) == expected
assert len(list((root / 'pdfs').glob('*.pdf'))) == 120
assert len(list((root / 'papers').glob('*.html'))) == 120
assert v['total_papers'] == f['total_papers'] == f['unique_papers'] == 120
assert f['field_counts'] == expected
assert [g['count'] for g in f['fields']] == list(expected.values())
assert len(n['new_papers']) == v['new_papers'] == 10
assert len(n['highlighted_threads']) == 12
assert (root / 'pdf-access-check.html').exists()
assert len(s['series']) == 6 and s['total_series_papers'] == 30
h = (root / 'index.html').read_text(encoding='utf-8')
r = (root / 'research/index.html').read_text(encoding='utf-8')
assert h.count('class="addition-entry"') == 10
assert h.count('class="addition-pathway"') == 15  # 3 new-release pathways and 12 wider highlighted threads
assert h.count('class="research-series-card"') == 6
assert h.count('class="selected-card focus-card finance-tile"') == 12
assert r.count('class="paper-card"') == 120
assert all(len(g['papers']) == expected[g['field']] for g in f['fields'])
for x in p:
    assert (root / 'papers' / (x['slug'] + '.html')).exists(), x['slug']
    pdf = root / 'pdfs' / x['pdf']
    assert pdf.exists() and pdf.stat().st_size == int(x['bytes']), x['slug']
    page_html = (root / 'papers' / (x['slug'] + '.html')).read_text(encoding='utf-8')
    assert '../pdfs/' + x['pdf'] in page_html, x['slug']
    assert page_html.count('class="article-aside"') == 1, ('missing or repeated sidebar',x['slug'])
    assert page_html.count('class="aside-panel"') == 1, ('missing details panel',x['slug'])
    assert 'DOCUMENT DETAILS' in page_html, ('missing title',x['slug'])
    assert 'class="btn btn-dark btn-full"' in page_html, ('missing sidebar PDF download',x['slug'])
    assert 'class="pdf-view"' in page_html, ('missing sidebar browser view',x['slug'])
    assert page_html.count('../pdfs/' + x['pdf']) == 2, ('PDF access should be available only from sidebar',x['slug'])
    assert 'class="paper-access-actions"' not in page_html, ('duplicate hero PDF panel',x['slug'])
    assert 'class="document-callout"' not in page_html, ('duplicate content PDF panel',x['slug'])
    assert '<dd>'+html.escape(x['theme'])+'</dd>' in page_html or '<dd>'+x['theme']+'</dd>' in page_html, ('category metadata mismatch',x['slug'])
    assert '<dd>Working paper</dd>' in page_html, ('status mismatch',x['slug'])

for x in n['new_papers']:
    filepath = root / 'pdfs' / (x['slug'] + '.pdf')
    assert hashlib.sha256(filepath.read_bytes()).hexdigest() == v['new_pdf_sha256'][filepath.name]
for x in n['highlighted_threads']:
    assert len(x['papers']) == 3
    assert all(any(rec['slug'] == slug for rec in p) for slug in x['papers'])
for key, count in [('All',120)] + list(expected.items()):
    button = re.search(r'<button\b[^>]*data-filter="'+re.escape(html.escape(key,quote=True))+r'"[^>]*>.*?<span>(\d+)</span>',r,re.S)
    assert button, key
    assert int(button.group(1)) == count, (key,button.group(1),count)
print('PASS — 120 uniform Document Details sidebars; unique PDF controls; 120 unique PDFs and article pages; categories 30/20/16/25/17/12; 10 newest, 12 updated threads; Finance 12 and six 5-paper series retained.')

# r16 — comprehensive editorial guide must describe each manuscript exactly once.
ideas_text = (root / 'ideas/index.html').read_text(encoding='utf-8')
assert 'NEXT QUESTION' not in ideas_text
assert "04 / READER'S GUIDE" in h
linked_slugs = re.findall(r'href="\.\./papers/([a-z0-9-]+)\.html"', ideas_text)
assert len(linked_slugs) == len(set(linked_slugs)) == 120, ('editorial links',len(linked_slugs))
assert set(linked_slugs) == {rec['slug'] for rec in p}
for ident, field in [('money','Monetary Architecture'),('development','Global Development'),('inequality','Inequality'),('stability','Fiscal & Financial Stability'),('innovation','Innovation'),('collective-choice','Political Economy')]:
    section = re.search(r'<article\b[^>]*id="'+re.escape(ident)+r'".*?</article>', ideas_text, re.S)
    assert section, ('missing essay',ident)
    section_slugs = re.findall(r'href="\.\./papers/([a-z0-9-]+)\.html"',section.group(0))
    field_set = {rec['slug'] for rec in p if rec['theme']==field}
    assert len(section_slugs) == len(field_set) and set(section_slugs)==field_set, (ident,len(section_slugs),len(field_set))
print('PASS — all six r16 essays explain and link every one of the 120 papers once, without omissions or duplicates.')
