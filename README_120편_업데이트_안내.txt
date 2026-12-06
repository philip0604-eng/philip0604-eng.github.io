120-PAPER RESEARCH ARCHIVE — UPDATE GUIDE (r12)
================================================
This release adds ten PDFs to the prior 110-paper site. No existing paper was removed.

Revised homepage sections:
- "New to the archive": exactly the ten PDFs supplied in the latest update, in upload order.
- "Twelve highlighted threads": twelve newly written reading pathways combining new and existing papers.
- "Research series in depth": six existing five-paper sequences, unchanged (30 papers in this section).
- "Research in focus — Finance": existing 12 featured papers, unchanged.

Site totals: 120 papers / 6 fields.
Monetary Architecture: 30
Global Development: 20
Inequality: 16
Fiscal & Financial Stability: 25
Innovation: 17
Political Economy: 12

Important: Do not upload the ZIP as a single file to GitHub. Extract the ZIP and copy its contents
into the TOP LEVEL of your GitHub Pages repository using GitHub Desktop → Repository → Show in Explorer.
Commit and Push origin; then check https://philip0604-eng.github.io/fields-check.html.

The smaller UPDATE ZIP should be used with an existing r11 site. The FULL ZIP is a complete snapshot.

For future changes, the primary metadata lives in:
- research.json (individual paper titles, themes, abstracts, and file paths)
- assets/data/six-connected-fields.json (field counts and author selected ordering)
- assets/data/archive-highlights.json (new arrivals and 12 cross-archive pathways)
- site-version.json (release and new-paper checksums)
The site is static: changing metadata alone does not regenerate the HTML. Rebuild and synchronize
homepage/archive HTML when adding future papers. scripts/verify_120_release.py tests this release.

IMPORTANT: New article pages are editorial descriptions of the supplied abstracts. The PDFs are
copied byte-for-byte and remain the definitive manuscripts. No scientific results were verified.
