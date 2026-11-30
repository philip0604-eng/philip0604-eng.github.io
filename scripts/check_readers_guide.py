#!/usr/bin/env python3
from pathlib import Path
from collections import Counter
import json,re
root=Path(__file__).resolve().parent.parent
records=json.loads((root/'research.json').read_text(encoding='utf-8'))
counts=Counter(r['theme'] for r in records)
assert len(records)==80 and len(set(r['slug'] for r in records))==80
home=(root/'index.html').read_text(encoding='utf-8')
listing=(root/'research/index.html').read_text(encoding='utf-8')
assert re.search(r'class="hero-stats".*?<strong>80</strong>',home,re.S)
for name, num in counts.items():
    assert re.search(r'\d\d / %02d WORKS</span>.*?<h3>%s</h3>'%(num,re.escape(name.replace('&','&amp;'))),home,re.S),name
assert 'collection of 80 works' in home and 'Explore all 80 papers' in home
assert len(re.findall(r'class="addition-entry"',home))==10
for p in (x for x in records if x.get('number',0)>70):
    assert 'href="papers/'+p['slug']+'.html"' in home
assert len(re.findall(r'class="paper-card"',listing))>=80
for p in records:
    assert (root/'papers'/(p['slug']+'.html')).is_file(),p['slug']
    assert (root/'pdfs'/p['pdf']).is_file(),p['pdf']
for s in ['reading-guide','ai-reading-guide','compare-papers']:
    assert 'id="'+s+'"' in home
print('Archive verified:',len(records),'papers;',dict(counts))
