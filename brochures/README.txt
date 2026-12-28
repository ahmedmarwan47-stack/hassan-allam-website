Brochure PDFs hosted with the site, listed in src/data/brochures.ts (which
decides where each "Download brochure" button points).

They are HAP's own brochures (all 36 from "Hassan Allam Properties Images")
made light for the web in two steps:
  1. scripts/hap-brochures/webpdf.py: images at 1600 px, JPEG quality 62,
     Illustrator editing data removed:
       python3 -I scripts/hap-brochures/webpdf.py "<original>.pdf" tmp.pdf 1600 62
  2. pikepdf (pip install pikepdf): streams recompressed and the file saved
     with Fast Web View (linearized), so the first page shows while the rest
     is still downloading:
       p = pikepdf.open("tmp.pdf"); p.remove_unreferenced_resources()
       p.save("public/brochures/<name>.pdf", linearize=True, compress_streams=True,
              recompress_flate=True, object_stream_mode=pikepdf.ObjectStreamMode.generate)

Naming: <project-id>.pdf, or <project>-<part>.pdf when a project has
several (park-central-great-lawn-b1.pdf, phoenix-cluster-03.pdf …).
