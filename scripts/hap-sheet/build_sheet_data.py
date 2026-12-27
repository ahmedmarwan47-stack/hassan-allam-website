"""Turn HAP's "Unit Types" workbook into site data (src/data/hapSheet.ts).

  python3 -I scripts/hap-sheet/build_sheet_data.py "/path/to/HAP Unit Types.xlsx"

The workbook (sent by HAP, Dec 2026) has three sheets we use:
  Unit list           every layout: project, building, unit type, model,
                      bedrooms, bathrooms, areas, maid's/driver's room, floor
  Summary by project  one row per project + neighborhood + unit type, with
                      the bedroom / bathroom / area ranges
  Amenities           every amenity per project (and per neighborhood)

Each summary row becomes one unit type card (and page) on the site, with the
matching layouts from the unit list. Commercial rows (N/A sizes: am:pm and
am:pm Verde) are skipped — those projects have no homes. No extra packages:
the .xlsx is read with zipfile + regular expressions.
"""
import html, json, os, re, sys, zipfile

ROOT = os.path.dirname(os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
OUT = os.path.join(ROOT, "src", "data", "hapSheet.ts")

# Workbook project / neighborhood names → our project slugs and neighborhood
# slugs (the SwanLake Residences neighborhoods have their own pages).
PROJECT = {
    "The Valleys": "the-valleys-mostakbal-city",
    "Park Central": "park-central-mostakbal-city",
    "KEYS 52": "keys-52",
    "SwanLake Residences": "swanlake-residences-new-cairo",
    "SwanLake West": "swanlake-west",
    "SwanLake El Gouna": "encore-swanlake-elgouna",  # its units are Encore's
    "Haptown": "haptown-mostakbal-city",
    "Seasons": "seasons-residence",
    "Parkview": "parkview-katameya",
    "SwanLake Katameya": "swanlake-katameya",
    "SwanLake October": "swanlake-october",
    "SwanLake North Coast": "swanlake-north-coast",
    "Little Venice": "little-venice-ain-sokhna",
    "XCHANGE": "xchange-mostakbal-city",
    "am:pm Verde": "ampm-verde-new-cairo",
    "am:pm": "swanlake-residences-new-cairo",  # the hub inside SwanLake Residences
}
NEIGHBORHOOD_PAGE = {
    "The Selina": "selina",
    "The Giselle": "giselle",
    "The Scarlet": "scarlet",
    "The Amaia": "amaia",
    "The Phoenix": "phoenix",
    "The Iris": "iris",
}
# Unit type (as written in the workbook) → the site's unit category, which
# picks the card's icon and the interest form's "Interested in" option.
CATEGORY = {
    "Standalone villa": "Villa",
    "One-story villa": "Villa",
    "Single-story villa": "Villa",
    "SOLOS villa": "Villa",
    "Twin villa": "Twin House",
    "Twin house": "Twin House",
    "Townhouse": "Townhouse",
    "Apartment": "Apartment",
    "Serviced apartment": "Apartment",
    "MONOS apartment": "Apartment",
    "Duplex": "Duplex",
    "Duplex apartment": "Duplex",
    "Penthouse": "Penthouse",
    "Penthouse apartment with roof": "Penthouse",
}
# Amenity "Type" column → our amenity icon and the group title on the page.
AMENITY_GROUP = {
    "Sports and wellness": ("fitness", "Sports & Wellness"),
    "Shops": ("retail", "Shops"),
    "Offices and co-working": ("office", "Offices & Co-working"),
    "Services and security": ("healthcare", "Services & Security"),
    "Parks and outdoors": ("leisure", "Parks & Outdoors"),
    "Water and beach": ("hospitality", "Water & Beach"),
    "Kids and family": ("leisure", "Kids & Family"),
    "Food and drink": ("dining", "Food & Drink"),
    "Hotel and clubhouse": ("hospitality", "Hotel & Clubhouse"),
}


def read_book(path):
    z = zipfile.ZipFile(path)
    strings = []
    if "xl/sharedStrings.xml" in z.namelist():
        ss = z.read("xl/sharedStrings.xml").decode("utf8")
        for si in re.findall(r"<si>(.*?)</si>", ss, re.S):
            strings.append(html.unescape("".join(re.findall(r"<t[^>]*>([^<]*)</t>", si))))
    wb = z.read("xl/workbook.xml").decode("utf8")
    rels = z.read("xl/_rels/workbook.xml.rels").decode("utf8")
    target = dict(re.findall(r'Id="([^"]+)"[^>]*Target="([^"]+)"', rels))
    target.update({k: v for v, k in re.findall(r'Target="([^"]+)"[^>]*Id="([^"]+)"', rels)})
    sheets = {}
    for name, rid in re.findall(r'<sheet [^>]*name="([^"]+)"[^>]*r:id="([^"]+)"', wb):
        xml = z.read("xl/" + target[rid].lstrip("/").removeprefix("xl/")).decode("utf8")
        rows = []
        for row in re.findall(r"<row[^>]*>(.*?)</row>", xml, re.S):
            cells = {}
            for attrs, inner in re.findall(r"<c ([^>]*?)(?:/>|>(.*?)</c>)", row, re.S):
                col = re.search(r'r="([A-Z]+)', attrs).group(1)
                v = re.search(r"<v>([^<]*)</v>", inner or "")
                kind = re.search(r't="(\w+)"', attrs)
                if v:
                    val = strings[int(v.group(1))] if kind and kind.group(1) == "s" else v.group(1)
                else:
                    t = re.search(r"<t[^>]*>([^<]*)</t>", inner or "")
                    val = html.unescape(t.group(1)) if t else ""
                if val.strip():
                    cells[col] = val.strip()
            if cells:
                rows.append(cells)
        header = rows[0]
        sheets[html.unescape(name)] = [{header[c]: r[c] for c in r if c in header} for r in rows[1:]]
    return sheets


def num(s):
    """'1,155' → 1155; '784 (average)' stays text; '' → None."""
    if s is None or s == "" or s == "N/A":
        return None
    try:
        f = float(s.replace(",", ""))
        return int(f) if f == int(f) else f
    except ValueError:
        return s


def slugify(s):
    return re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")


def title_case(s):
    keep = {"SOLOS", "MONOS"}
    small = {"with", "and", "of"}
    words = s.split()
    return " ".join(
        w if w in keep else (w if (i and w in small) else w[:1].upper() + w[1:]) for i, w in enumerate(words)
    ).replace("One-story", "One-Story").replace("Single-story", "Single-Story")


def main(path):
    book = read_book(path)
    units, summary, amenities = book["Unit list"], book["Summary by project"], book["Amenities"]

    out_units = []
    for s in summary:
        if s.get("Area from (m²)") in (None, "N/A"):
            continue  # commercial (am:pm, am:pm Verde): no homes
        project = PROJECT[s["Project"]]
        hood = s["Neighborhood"]
        page = NEIGHBORHOOD_PAGE.get(hood)
        # Layouts of this row: same project and type, building starting with
        # the neighborhood ("The Great Lawn – Building 1" → "The Great Lawn").
        base = re.sub(r"\s*\(.*\)$", "", hood)
        rows = [
            u for u in units
            if u["Project"] == s["Project"] and u["Unit type"] == s["Unit type"]
            and (u["Neighborhood or building"].startswith(base) or hood == s["Project"])
        ]
        multi = len({x["Neighborhood"] for x in summary if x["Project"] == s["Project"]}) > 1
        type_slug = slugify(s["Unit type"])
        prefix = page or re.sub(r"^the-", "", slugify(base))
        slug = (type_slug if type_slug.startswith(prefix) else f"{prefix}-{type_slug}") if multi else type_slug
        layouts = []
        for u in rows:
            building = u["Neighborhood or building"]
            sub = re.sub(r"^" + re.escape(base) + r"\s*[–-]?\s*", "", building).strip()
            if sub.startswith("("):
                sub = ""
            layouts.append({
                k: v for k, v in {
                    "model": u.get("Model or unit no."),
                    "building": sub or None,
                    "bedrooms": num(u.get("Bedrooms")),
                    "bathrooms": num(u.get("Bathrooms")),
                    "guestToilets": num(u.get("Guest toilets")),
                    "area": num(u.get("Area (m²)")),
                    "areaTo": num(u.get("Area up to (m²)")),
                    "garden": num(u.get("Garden (m²)")),
                    "roof": num(u.get("Roof terrace (m²)")),
                    "land": u.get("Land (m²)"),
                    "maid": u.get("Maid's room") == "Yes",
                    "driver": u.get("Driver's room") == "Yes",
                    "floor": u.get("Floor"),
                }.items() if v not in (None, "", False) or k in ("maid",)
            })
        rng = lambda a, b: [num(s[a]), num(s[b])]
        out_units.append({
            "slug": slug,
            "project": project,
            "neighborhood": page,
            "neighborhoodName": None if hood == s["Project"] else base,
            "type": title_case(s["Unit type"]),
            "category": CATEGORY[s["Unit type"]],
            "bedrooms": rng("Bedrooms from", "Bedrooms to"),
            "bathrooms": rng("Bathrooms from", "Bathrooms to"),
            "area": rng("Area from (m²)", "Area to (m²)"),
            "layouts": layouts,
        })
        if len(rows) != int(s["Rows in the list"]):
            print(f"! {s['Project']} / {hood} / {s['Unit type']}: {len(rows)} layouts, summary says {s['Rows in the list']}",
                  file=sys.stderr)

    out_amen = []
    for a in amenities:
        if a.get("Type") == "Not listed":
            continue
        icon, group = AMENITY_GROUP[a["Type"]]
        hood = a["Neighborhood"]
        project = PROJECT[a["Project"]]
        # SwanLake El Gouna's units are all Encore's, but its whole-project
        # amenities (Zouni Taverna, the experience center…) are its own page's;
        # Encore's are Encore's whole project.
        if a["Project"] == "SwanLake El Gouna":
            project = "swanlake-el-gouna" if hood == "Whole project" else "encore-swanlake-elgouna"
            hood = "Whole project"
        out_amen.append({
            "project": project,
            "scope": "ampm" if a["Project"] == "am:pm" else (NEIGHBORHOOD_PAGE.get(hood) or ("project" if hood == "Whole project" else slugify(hood))),
            "name": a["Amenity"],
            **({"details": a["Details"]} if a.get("Details") else {}),
            "group": group,
            "icon": icon,
        })

    with open(OUT, "w") as f:
        f.write("// GENERATED by scripts/hap-sheet/build_sheet_data.py from HAP's\n")
        f.write("// \"Unit Types\" workbook — do not edit by hand; re-run the script.\n")
        f.write('import type { FeatureIconName } from "@/components/sections/project-detail/icons";\n\n')
        f.write("""export interface SheetLayout {
  model: string;
  /** Building or cluster inside the neighborhood, when the brochure gives one. */
  building?: string;
  bedrooms: number;
  bathrooms: number;
  guestToilets?: number;
  area: number;
  /** Upper bound when the brochure gives a range. */
  areaTo?: number;
  garden?: number;
  roof?: number;
  /** Plot size as written in the brochure ("784 (average)", "1,155 to 1,240"). */
  land?: string;
  maid: boolean;
  driver?: boolean;
  floor?: string;
}

export interface SheetUnitType {
  slug: string;
  project: string;
  /** Neighborhood page slug (SwanLake Residences), when it has one. */
  neighborhood: string | null;
  /** Neighborhood or building group as named by HAP ("The Great Lawn"). */
  neighborhoodName: string | null;
  type: string;
  category: "Apartment" | "Duplex" | "Penthouse" | "Townhouse" | "Twin House" | "Villa";
  bedrooms: [number, number];
  bathrooms: [number, number];
  area: [number, number];
  layouts: SheetLayout[];
}

export interface SheetAmenity {
  project: string;
  /** "project" (whole project), a neighborhood page slug, "ampm", or another area. */
  scope: string;
  name: string;
  details?: string;
  group: string;
  icon: FeatureIconName;
}

""")
        f.write("export const SHEET_UNIT_TYPES: SheetUnitType[] = " + json.dumps(out_units, indent=1, ensure_ascii=False) + ";\n\n")
        f.write("export const SHEET_AMENITIES: SheetAmenity[] = " + json.dumps(out_amen, indent=1, ensure_ascii=False) + ";\n")
    print(f"{len(out_units)} unit types, {sum(len(u['layouts']) for u in out_units)} layouts, {len(out_amen)} amenities → {OUT}")


if __name__ == "__main__":
    main(sys.argv[1])
