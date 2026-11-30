#!/usr/bin/env python3
"""Validate full 80-paper release and editorial separation of the recent and archive sections."""
from pathlib import Path
import hashlib,json,re
from html.parser import HTMLParser
root=Path(__file__).resolve().parent.parent
items=json.loads((root/'research.json').read_text(encoding='utf8'))
routes=json.loads((root/'AUTHOR_SELECTED_ROUTES.json').read_text(encoding='utf8'))
release=json.loads((root/'site-version.json').read_text(encoding='utf8'))
assert len(items)==80 and len({p['slug'] for p in items})==80, 'Catalog must have 80 unique manuscripts'
assert release['total_papers']==80 and release['new_papers']==10
expected={'monetary-inflation':18,'persistent-inequality':9,'institutional-access':24,'financial-resilience':16,'innovation-guarantees':11,'collective-choice':2}
assert {k:len(v['papers']) for k,v in routes.items()}==expected, 'Wrong six-research-question counts'
assigned=[x[0] for group in routes.values() for x in group['papers']]
assert len(assigned)==80 and set(assigned)=={p['slug'] for p in items}, 'Duplicate or missing research-question assignments'
new=sorted((p for p in items if int(p['number'])>=71),key=lambda x:int(x['number']))
older={p['slug'] for p in items if int(p['number'])<=70}
assert len(new)==10 and len(older)==70
assert release['recent_paper_slugs']==[p['slug'] for p in new]
assert release['new_paper_slugs']==[p['slug'] for p in new]
for item in items:
 slug=item['slug'];page=root/'papers'/(slug+'.html');pdf=root/'pdfs'/item['pdf']
 assert page.is_file() and pdf.is_file(),f'Missing article or PDF: {slug}'
 assert pdf.stat().st_size==int(item['bytes']),f'PDF size mismatch: {slug}'
 assert 'AI-CURATED READING GUIDE' in page.read_text(encoding='utf8'),f'Missing AI guide: {slug}'
for item in new:
 assert hashlib.sha256((root/'pdfs'/item['pdf']).read_bytes()).hexdigest()==release['new_pdf_sha256'][item['pdf']],'New PDF checksum mismatch'

class ArchiveParser(HTMLParser):
 def __init__(self):
  super().__init__();self.in_recent=False;self.in_new=False;self.in_archive=False
  self.recent=[];self.new_threads=[];self.archive_threads=[]
  self.group=None;self.thread_depth=0;self.thread_links=None
 def handle_starttag(self,tag,attrs):
  a=dict(attrs);classes=set((a.get('class') or '').split())
  if tag=='div' and 'additions-grid' in classes:self.in_recent=True
  if tag=='div' and 'addition-pathways' in classes:
   ident=a.get('aria-labelledby');self.group='new' if ident=='new-reading-threads-heading' else ('archive' if ident=='archive-highlights-heading' else None)
  if tag=='article' and 'addition-pathway' in classes and self.group:
   self.thread_depth=1;self.thread_links=[]
  elif tag=='div' and self.thread_depth:self.thread_depth+=1
  if tag=='a':
   href=a.get('href','')
   if self.in_recent and 'addition-entry' in classes:self.recent.append(href)
   if self.thread_depth and href.startswith('papers/'):
    self.thread_links.append(href)
 def handle_endtag(self,tag):
  if tag=='div' and self.in_recent and self.group is None:
   # Do not terminate for nested grid cards: the grid contains only anchors.
   self.in_recent=False
  if tag=='div' and self.thread_depth:self.thread_depth-=1
  if tag=='article' and self.thread_depth:
   assert self.thread_links
   (self.new_threads if self.group=='new' else self.archive_threads).append(self.thread_links)
   self.thread_depth=0;self.thread_links=None
  # Group state ends at a new section or after the end of archive block; handled by parsing both headings.

txt=(root/'index.html').read_text(encoding='utf8')
assert 'Three threads, ten new papers' in txt and 'Twelve highlighted threads' in txt
assert re.search(r'class="hero-stats".*?<strong>80</strong>',txt,re.S)
from bs4 import BeautifulSoup
s=BeautifulSoup(txt,'html.parser')
block=s.select_one('#recently-added')
assert block is not None
recent_links=[x['href'] for x in block.select('.additions-grid > a.addition-entry')]
expected_recent=['papers/'+p['slug']+'.html' for p in new]
assert recent_links==expected_recent,(recent_links,expected_recent)
newbox=block.select_one('.addition-pathways[aria-labelledby="new-reading-threads-heading"]')
archive_section=s.select_one('section#from-the-archive')
assert archive_section and archive_section.parent==block.parent and not block.select_one('[aria-labelledby="archive-highlights-heading"]')
archivebox=archive_section.select_one('.addition-pathways[aria-labelledby="archive-highlights-heading"]')
assert newbox and archivebox
newcards=newbox.select('article.addition-pathway')
oldcards=archivebox.select('article.addition-pathway')
assert len(newcards)==3 and len(oldcards)==12, (len(newcards),len(oldcards))
def cardlinks(cards):
 return [link['href'].removeprefix('papers/').removesuffix('.html') for card in cards for link in card.select('.addition-pathway-links a')]
newslugs=cardlinks(newcards);oldslugs=cardlinks(oldcards)
assert len(newslugs)==10 and len(set(newslugs))==10 and set(newslugs)=={p['slug'] for p in new}
assert all(slug in older for slug in oldslugs),'Recent paper incorrectly featured in earlier-archive highlights'
assert newslugs==release['new_threads_paper_slugs'] and oldslugs==release['archive_highlights_paper_slugs']
for href in recent_links + ['papers/'+slug+'.html' for slug in newslugs+oldslugs]:
 assert (root/href).is_file(), 'Broken thread/article link: '+href
listing=(root/'research/index.html').read_text(encoding='utf8')
assert len(re.findall(r'class="paper-card"',listing))==80
for p in new: assert f'../papers/{p["slug"]}.html' in listing
assert (root/'.github/workflows/pages.yml').is_file() and (root/'assets/css/style.css').is_file()
print('PASS — 80 PDFs and article pages; recent 10 = 71–80; 3 new threads contain all new 10 exactly once; 12 highlights contain exclusively older 70')
