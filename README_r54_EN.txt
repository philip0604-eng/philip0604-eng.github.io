DONGHYUN LEE — INDEPENDENT RESEARCH
Archive update r54 / 19 December 2026
350 manuscripts (300 existing + 50 newly supplied PDFs)

INSTALLATION — incremental update, not a complete backup
1. Retain a backup of the current r53 repository.
2. Extract this single combined update ZIP. Merge the pdfs/ contents into
   the existing repository's pdfs/ directory. Keep every existing PDF.
3. Copy the remaining website files into the existing repository
   root (the directory containing index.html); merge folders and replace matching
   website files. Do not delete any other repository files.
4. Commit and push the files to the GitHub Pages publishing branch.
5. After deployment, visit site-version.html and check that the archive reports 350
   manuscripts. Try a new paper's abstract and both PDF access actions.

The original r53 homepage's CSS rules and visual palette, including the signature
research card, are retained. The ten additional five-paper series bring the
archive to 52 research series. Each curated section has 40 distinct selected
papers (10 per page), with no overlap between the three sections. The previous
curated choices remain on the first three pages.

Static integrity checks are recorded in r54-validation.json. Existing PDF paths
were checked against the r53 backup manifest; 50 new PDF binaries were verified
with SHA-256. This is an upload package, not confirmation of live deployment.
