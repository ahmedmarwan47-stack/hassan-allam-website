Brochure PDFs hosted with the site, listed in src/data/brochures.ts (which
decides where each "Download brochure" button points).

They are HAP's own brochures compressed for the web with
scripts/hap-brochures/webpdf.py (images at 2000 px, JPEG quality 70,
Illustrator editing data removed): e.g.
  python3 -I scripts/hap-brochures/webpdf.py "<original>.pdf" public/brochures/<name>.pdf 2000 70

Naming: <project-id>.pdf, or <project>-<part>.pdf when a project has
several (park-central-great-lawn-b1.pdf, iris-cluster-03-r03.pdf …).
