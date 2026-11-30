#!/usr/bin/env python3
"""Validate 80-paper archive, research-route display counts and separation of reading threads.

Uses only the Python standard library so it runs on a default GitHub Actions Python installation.
"""
from pathlib import Path
from html.parser import HTMLParser
import hashlib, json, re

root=Path(__file__).resolve().parent.parent
items=json.loads((root/'research.json').read_text(encoding='utf-8'))
routes=json.loads((root/'AUTHOR_SELECTED_ROUTES.json').read_text(encoding='utf-8'))
release=json.loads((root/'site-version.json').read_text(encoding='utf-8'))
assert len(items)==80 and len({p['slug'] for p in items})==80, 'Catalog must contain exactly 80 unique papers'
assert release['total_papers']==80 and release['new_papers']==10
expected={'monetary-inflation':18,'persistent-inequality':9,'institutional-access':24,'financial-resilience':16,'innovation-guarantees':11,'collective-choice':2}
assert {key:len(r['papers']) for key,r in routes.items()}==expected, 'Unexpected route counts'
assigned=[p[0] for route in routes.values() for p in route['papers']]
assert len(assigned)==80 and set(assigned)=={p['slug'] for p in items}, 'Duplicate or missing route assignments'
new=sorted((p for p in items if int(p['number'])>=71),key=lambda x:int(x['number']))
older={p['slug'] for p in items if int(p['number'])<=70}
assert len(new)==10 and len(older)==70
assert release['recent_paper_slugs']==[p['slug'] for p in new]
assert release['new_paper_slugs']==[p['slug'] for p in new]
for item in items:
 slug=item['slug'];page=root/'papers'/(slug+'.html');pdf=root/'pdfs'/item['pdf']
 assert page.is_file() and pdf.is_file(), f'Missing page/PDF: {slug}'
 assert pdf.stat().st_size==int(item['bytes']), f'PDF size differs: {slug}'
 assert 'AI-CURATED READING GUIDE' in page.read_text(encoding='utf-8'), f'Missing AI guide: {slug}'
for item in new:
 pdf=root/'pdfs'/item['pdf']
 assert hashlib.sha256(pdf.read_bytes()).hexdigest()==release['new_pdf_sha256'][item['pdf']],f'PDF SHA mismatch: {item["pdf"]}'

class HomepageParser(HTMLParser):
 def __init__(self):
  super().__init__(convert_charrefs=True)
  self.ancestors=[];self.recent=[];self.cards={'new':[],'archive':[]};self.current_card=None
  self.question_cards=[];self.question_card=None;self.question_caption=False
 def handle_starttag(self,tag,attrs):
  attrs=dict(attrs);classes=set(attrs.get('class','').split())
  # Track the nesting of non-void elements; use real HTML section boundaries.
  if tag=='a' and 'question-card' in classes:
   self.question_card={'href':attrs.get('href',''),'aria':attrs.get('aria-label',''),'caption':''}
  if tag=='span' and 'question-caption' in classes and self.question_card:self.question_caption=True
  in_recent=any(t=='section' and at.get('id')=='recently-added' for t,at in self.ancestors)
  if tag=='a' and in_recent and 'addition-entry' in classes:
   self.recent.append(attrs.get('href',''))
  if tag=='article' and 'addition-pathway' in classes:
   groups=[at.get('aria-labelledby') for t,at in self.ancestors if t=='div' and at.get('aria-labelledby')]
   group='new' if 'new-reading-threads-heading' in groups else ('archive' if 'archive-highlights-heading' in groups else None)
   if group:self.current_card={'group':group,'links':[]}
  if tag=='a' and self.current_card and attrs.get('href','').startswith('papers/'):
   self.current_card['links'].append(attrs['href'])
  if tag not in {'area','base','br','col','embed','hr','img','input','link','meta','param','source','track','wbr'}:
   self.ancestors.append((tag,attrs))
 def handle_data(self,data):
  if self.question_card and self.question_caption:self.question_card['caption']+=data
 def handle_endtag(self,tag):
  if tag=='span' and self.question_caption:self.question_caption=False
  if tag=='a' and self.question_card:
   self.question_cards.append(self.question_card);self.question_card=None
  if tag=='article' and self.current_card:
   assert self.current_card['links'], 'Thread card without paper links'
   self.cards[self.current_card['group']].append(self.current_card['links'])
   self.current_card=None
  for i in range(len(self.ancestors)-1,-1,-1):
   if self.ancestors[i][0]==tag:
    del self.ancestors[i:]
    break

html=(root/'index.html').read_text(encoding='utf-8')
assert 'Three threads, ten new papers' in html and 'Twelve highlighted threads' in html
assert re.search(r'class="hero-stats".*?<strong>80</strong>',html,re.S), 'Homepage total not 80'
assert 'id="from-the-archive"' in html
parser=HomepageParser();parser.feed(html)
expected_recent=['papers/'+p['slug']+'.html' for p in new]
assert parser.recent==expected_recent, 'Homepage recent 10 does not match newest 10'
assert len(parser.cards['new'])==3 and len(parser.cards['archive'])==12, 'Wrong thread card counts'
def slugs(kind):
 return [href.removeprefix('papers/').removesuffix('.html') for card in parser.cards[kind] for href in card]
newslugs=slugs('new');oldslugs=slugs('archive')
assert len(newslugs)==10 and len(set(newslugs))==10 and set(newslugs)=={p['slug'] for p in new}, 'New threads must cover newest 10 exactly once'
assert all(slug in older for slug in oldslugs), 'Earlier-archive thread refers to a new manuscript'
assert newslugs==release['new_threads_paper_slugs'] and oldslugs==release['archive_highlights_paper_slugs'], 'Thread and release manifest mismatch'
for href in parser.recent + [f'papers/{slug}.html' for slug in newslugs+oldslugs]:
 assert (root/href).is_file(), f'Broken article link: {href}'
# The displayed homepage numbers must match the authoritative six route datasets.
for key,count in expected.items():
 matches=[card for card in parser.question_cards if card['href']==f'research/index.html?route={key}']
 assert len(matches)==1, f'Missing or duplicate homepage question card: {key}'
 card=matches[0]
 word='paper' if count==1 else 'papers'
 assert f'· {count} selected {word}' in card['caption'],f'Wrong homepage caption for {key}: {card["caption"]}'
 assert f'— {count} author-selected {word}' in card['aria'], f'Wrong accessible description for {key}'
listing=(root/'research/index.html').read_text(encoding='utf-8')
assert len(re.findall(r'class="paper-card"',listing))==80
for paper in new:assert f'../papers/{paper["slug"]}.html' in listing
assert (root/'.github/workflows/pages.yml').is_file()

# Author-selected Finance focus: 12 equal cards in exact order; selection may change.
focus=json.loads((root/'assets/data/research-in-focus.json').read_text(encoding='utf-8'))
selected=focus['featured_papers']
assert len(selected)==12 and len({p['slug'] for p in selected})==12, 'Focus should include 12 unique papers'
assert all(p['slug'] in {q['slug'] for q in items} for p in selected), 'Focus contains unknown paper'
assert release['focus_selection_slugs']==[p['slug'] for p in selected], 'Focus version manifest mismatch'
start=html.index('id="featured"')
end=html.index('</section>',start)
featured_html=html[start:end]
links=re.findall(r'<h3 id="focus-title-\d{2}"><a href="papers/([^"/]+)\.html"',featured_html)
assert links==[p['slug'] for p in selected], 'Focus cards differ from curation manifest'
assert len(re.findall(r'class="selected-card focus-card',featured_html))==12, 'Focus card count mismatch'
assert 'RESEARCH IN FOCUS' in featured_html and 'Finance<span class="terminal-period">' in featured_html, 'Focus must be titled Finance'
assert 'Selected research on monetary architecture, credit creation, sovereign debt, and financial resilience.' in featured_html, 'Finance introduction missing'
assert 'focus-card--lead' not in featured_html, 'Finance spotlight cards must have equal design'
assert html.count('class="selected-card focus-card finance-tile"') == 12, 'Not exactly twelve rendered finance cards'
assert 'id="finance-focus-r9-critical"' in html and 'data-focus-release="2026-11-30-finance-12-visible-r9"' in html, 'Updated Finance design or source HTML missing'
assert 'name="research-release" content="2026-11-30-finance-12-visible-r9"' in html, 'HTML still carries old release id'
assert (root/'focus-check.html').is_file(), 'Public Focus check page is missing'
assert release['focus_title']=='Finance' and focus['topic']=='Finance', 'Finance topic manifest missing'
assert [card['slug'] for card in selected]==[
 'monetary-design-and-inflation','beyond-interest-rates','liquidity-segmentation-and-welfare-resilience',
 'precision-monetary-policy','global-sovereign-debt-resets-and-fiscal-resilience',
 'productivity-linked-purpose-bound-money-and-sovereign-debt-sustainability',
 'countercyclical-credit-creation','a-new-architecture-for-financial-stability',
 'microfoundations-of-systemic-market-restoration','unity-in-diversity',
 'the-global-credit-archive','the-unification-of-public-finance'], 'Author-selected Finance order changed'
assert 'papers/monetary-design-and-inflation.html' in html.split('</section>',1)[0], 'Hero should match first selected Finance paper'

print('PASS — 80 manuscripts, Democracy: 2, recent 10, new threads: 3, archive threads: 12, Finance focus: 12 equal cards in author order')
