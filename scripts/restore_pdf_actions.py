#!/usr/bin/env python3
"""Restore prominent PDF reading/downloading controls across all paper pages.
Safe/idempotent; consumes the archive's research.json metadata.
"""
from pathlib import Path
from html import escape
import json,re
ROOT=Path(__file__).resolve().parent.parent
papers=json.loads((ROOT/'research.json').read_text(encoding='utf-8'))

# Locate the end of the first .article-author element without rewriting the rest of HTML.
def matching_div_end(source,start):
    t=re.compile(r'<div\b[^>]*>|</div\s*>',re.I)
    depth=0
    for x in t.finditer(source,start):
        if x.group(0).lower().startswith('<div'):
            depth+=1
        else:
            depth-=1
            if depth==0:return x.end()
    raise ValueError('unbalanced article author div')

count=0
for rec in papers:
    p=ROOT/'papers'/(rec['slug']+'.html')
    doc=p.read_text(encoding='utf-8')
    if 'class="paper-access-actions"' in doc:
        continue
    match=re.search(r'<div\s+class="article-author"\s*>',doc)
    if match is None:raise ValueError(f'missing author block: {rec["slug"]}')
    pos=matching_div_end(doc,match.start())
    pdf='../pdfs/'+rec['pdf']+'?v=r13-pdf-access-120'
    href=escape(pdf,quote=True)
    # A prominent access section directly beneath the author/heading.
    links=(
        '<div class="paper-access-actions" aria-label="Read or download this research paper">'
        '<span class="paper-access-label">FULL RESEARCH PAPER <span aria-hidden="true">·</span> PDF</span>'
        '<div class="paper-access-buttons">'
        f'<a class="btn btn-primary paper-open-action" href="{href}" target="_blank" rel="noopener" aria-label="Read {escape(rec["title"],quote=True)} in browser">Read PDF in browser <span aria-hidden="true">↗</span></a>'
        f'<a class="btn btn-outline paper-download-action" href="{href}" download aria-label="Download {escape(rec["title"],quote=True)} as PDF">Download PDF <span aria-hidden="true">↓</span></a>'
        '</div>'
        f'<span class="paper-access-hint">{rec["pages"]} pages · Open access · No registration required</span>'
        '</div>'
    )
    doc=doc[:pos]+links+doc[pos:]
    # Ensure the in-content full-document callout has an explicit download action too.
    callout_start=doc.find('<div class="document-callout">')
    if callout_start<0:raise ValueError(f'missing full-document callout: {rec["slug"]}')
    target=doc.find('</a>',callout_start)
    if target<0 or target>callout_start+1500:raise ValueError(f'missing callout link: {rec["slug"]}')
    target+=len('</a>')
    addition=f'<a class="btn btn-outline paper-download-inline" href="{href}" download>Download PDF <span aria-hidden="true">↓</span></a>'
    doc=doc[:target]+addition+doc[target:]
    # Force current visual styles to avoid stale CSS across releases.
    doc=re.sub(r'assets/css/style\.css(?:\?v=[^"\']*)?', 'assets/css/style.css?v=r13-pdf-access-120',doc)
    p.write_text(doc,encoding='utf-8')
    count+=1
print(f'Enhanced {count} article pages with prominent browser-open and download links, plus in-content download actions.')
