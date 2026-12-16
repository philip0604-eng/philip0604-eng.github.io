DONGHYUN LEE — RESEARCH WEBSITE UPDATE r51
Release: 2026-12-17
Baseline: existing 250-paper GitHub Pages archive with r50 navy-and-gold design.

INSTALLATION
1. Back up the existing repository.
2. Extract this archive into the repository root (the folder containing index.html).
3. Merge folders and replace existing files with matching paths. Do not delete existing files.
4. Commit and push to the branch used by GitHub Pages.
5. Refresh the published site after deployment.
This is an incremental update: the existing 250 PDFs and unchanged paper pages must remain.
The included PDFs are the 50 new source files, renamed to their website slugs, without changes to their content.
If using the split downloads, extract the website update and all three PDF bundles into the same repository root instead.

CONTENTS
300 papers; 42 five-paper series (210 series papers); 6 research fields;
60 Follow an Idea chapters; 72 curated dialogues (all 50 new papers included).
New series are assigned to their primary research fields by editorial judgment.
The r50 color palette and layout are retained. Previous curated dialogues and series are preserved.

FIELD COUNTS
Monetary Architecture: 55
Global Development: 45
Inequality: 66
Fiscal & Financial Stability: 50
Innovation: 57
Political Economy: 27
VALIDATION
300 unique paper slugs, 300 PDF files and 300 paper detail pages in the reconstructed site.
All 300 papers linked exactly once in Follow an Idea.
42 series, each containing five papers; every newly added paper included in a dialogue.
All local href/src targets in modified HTML exist in the reconstructed website.
Four updated JavaScript files passed node --check.
New PDFs are byte-identical to the supplied PDFs (SHA-256).
Live GitHub deployment has not been performed. Local HTTP browser test was blocked by the runtime; browser-level interaction is not independently confirmed.
