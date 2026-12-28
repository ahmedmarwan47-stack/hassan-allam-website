"""Pull each unit model's render and floor plans out of HAP's brochures.

usage: python -I unit_images.py <brochures folder> <results.json> <site root>

results.json lists layouts with {file, renderPage, planPages} (see
build_unit_data.py). For a render page the page's largest photo is taken
at its own resolution (no text panel around it); a floor-plan page is
drawn whole, since its plans are vector drawings. Everything is saved as
JPEG: renders (at most 2400 px wide) under public/images/hap/units/<brochure>/
so the site's image pipeline makes its sizes; floor-plan pages under
public/plans/<brochure>/ as one 1800 px image each (to-webp.mjs then turns
them into WebP), kept out of that pipeline as there are hundreds.
Prints a map {"<file>#<page>": "<site path>"}. Needs PyMuPDF.
"""
import json, os, re, sys
import pymupdf

SRC, RESULTS, SITE = sys.argv[1], sys.argv[2], sys.argv[3]
MAXW = 2400
OUT = os.path.join(SITE, "public", "images", "hap", "units")
PLANS = os.path.join(SITE, "public", "plans")


def slug(s):
    s = re.sub(r"\.pdf$", "", os.path.basename(s), flags=re.I).lower().replace("&", "and")
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def save(pix, path):
    if pix.alpha or pix.n not in (1, 3):
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix, 0)
    if pix.width > MAXW:  # shrink in steps of two, then exactly
        z = MAXW / pix.width
        doc = pymupdf.open(); pg = doc.new_page(width=pix.width, height=pix.height)
        pg.insert_image(pg.rect, pixmap=pix)
        pix = pg.get_pixmap(matrix=pymupdf.Matrix(z, z))
    pix.save(path, jpg_quality=92 if "/plans/" in path else 84)


def render_photo(doc, n, path):
    """The largest picture shown on page n, at its own resolution."""
    page = doc[n - 1]
    best, area = None, 0
    for img in page.get_images(full=True):
        for r in page.get_image_rects(img[0]):
            a = abs(r)
            if a > area:
                best, area = (img[0], r), a
    if not best or area < abs(page.rect) * 0.2:
        # No big single photo: draw the page itself.
        z = MAXW / page.rect.width
        save(page.get_pixmap(matrix=pymupdf.Matrix(z, z)), path); return
    xref, rect = best
    pix = pymupdf.Pixmap(doc, xref)
    if pix.n - pix.alpha >= 4:  # CMYK → RGB
        pix = pymupdf.Pixmap(pymupdf.csRGB, pix)
    # Crop to the part that is actually visible on the page.
    vis = rect & page.rect
    if vis != rect and rect.width and rect.height:
        sx, sy = pix.width / rect.width, pix.height / rect.height
        clip = pymupdf.IRect(int((vis.x0 - rect.x0) * sx), int((vis.y0 - rect.y0) * sy),
                             int((vis.x1 - rect.x0) * sx), int((vis.y1 - rect.y0) * sy))
        z = min(1, MAXW / max(1, clip.width))
        tmp = pymupdf.open(); pg = tmp.new_page(width=pix.width, height=pix.height)
        pg.insert_image(pg.rect, pixmap=pix)
        pix = pg.get_pixmap(matrix=pymupdf.Matrix(z, z), clip=pymupdf.Rect(clip))
    save(pix, path)


def render_page(doc, n, path):
    page = doc[n - 1]
    z = 1800 / page.rect.width
    save(page.get_pixmap(matrix=pymupdf.Matrix(z, z)), path)


want = {}  # (file, page) -> kind
for f in json.load(open(RESULTS)):
    for e in f["entries"]:
        for l in e["layouts"]:
            if l.get("renderPage"):
                want.setdefault((l["file"], l["renderPage"]), "render")
            for p in l.get("planPages") or []:
                want[(l["file"], p)] = "plan"

out, docs = {}, {}
for (file, n), kind in sorted(want.items()):
    doc = docs.get(file) or docs.setdefault(file, pymupdf.open(os.path.join(SRC, file)))
    plan = kind == "plan"
    d = os.path.join(PLANS if plan else OUT, slug(file)); os.makedirs(d, exist_ok=True)
    name = f"{'plan' if plan else 'render'}-p{n:02d}.jpg"
    path = os.path.join(d, name)
    if not os.path.exists(path) and not os.path.exists(path[:-4] + ".webp"):
        (render_page if plan else render_photo)(doc, n, path)
    site = f"/plans/{slug(file)}/{name[:-4]}.webp" if plan else f"/images/hap/units/{slug(file)}/{name}"
    out[f"{file}#{n}"] = site
print(json.dumps(out, indent=1))
