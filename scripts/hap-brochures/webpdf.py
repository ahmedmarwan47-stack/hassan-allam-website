"""Shrink a print PDF for the web: every large image is resampled to at most
MAXPX on its long side and re-saved as an sRGB JPEG (via macOS sips); text,
vectors and fonts are copied byte for byte. The file is rebuilt with a fresh
cross-reference stream.

usage: python3 -I webpdf.py <in.pdf> <out.pdf> [maxpx=2400] [quality=72]

macOS only (uses sips). The site's brochures were made with maxpx 2000 and
quality 70, then listed in src/data/brochures.ts. It also drops
Illustrator's private editing data (AIPDFPrivateData), which viewers never
read. Check the page count and a few pages of the result before using it.
"""
import os, re, struct, subprocess, sys, tempfile, zlib

SRGB = "/System/Library/ColorSync/Profiles/sRGB Profile.icc"
src, dst = sys.argv[1], sys.argv[2]
MAXPX = int(sys.argv[3]) if len(sys.argv) > 3 else 2400
QUALITY = int(sys.argv[4]) if len(sys.argv) > 4 else 72
MIN_BYTES = 150_000  # leave small images alone

data = open(src, "rb").read()
if b"/Encrypt" in data:
    sys.exit("encrypted PDF, skipped")

OBJ = re.compile(rb"(\d+)\s+(\d+)\s+obj\b")

# ── 1. Walk the top-level objects in file order (last definition wins) ──
objs = {}  # num -> [gen, raw bytes]
trailer_src = []
pos = 0
while True:
    m = OBJ.search(data, pos)
    if not m:
        break
    start = m.start()
    # Make sure the match starts a line (not digits inside something else).
    if start > 0 and data[start - 1 : start] not in (b"\n", b"\r", b" ", b">", b"\t"):
        pos = m.end()
        continue
    body = m.end()
    s = data.find(b"stream", body)
    e = data.find(b"endobj", body)
    if e < 0:
        break
    if 0 <= s < e:
        # A stream: its data may contain "endobj", so skip to endstream first.
        es = data.find(b"endstream", s + 6)
        e = data.find(b"endobj", es)
    end = e + len(b"endobj")
    num, gen = int(m.group(1)), int(m.group(2))
    raw = data[start:end]
    objs[num] = [gen, raw]
    pos = end

for t in re.finditer(rb"trailer\s*<<(.*?)>>\s*startxref", data, re.S):
    trailer_src.append(t.group(1))


def dict_of(raw):
    """The object's top-level dictionary bytes (between the first << and the
    matching >>), or b"" if it isn't a dictionary."""
    i = raw.find(b"<<")
    if i < 0 or raw[: i].count(b"obj") != 1 or raw.find(b"[", 0, i) >= 0:
        return b"", -1, -1
    depth, j = 0, i
    while j < len(raw) - 1:
        two = raw[j : j + 2]
        if two == b"<<":
            depth += 1; j += 2; continue
        if two == b">>":
            depth -= 1; j += 2
            if depth == 0:
                return raw[i:j], i, j
            continue
        j += 1
    return b"", -1, -1


def stream_of(raw):
    k = raw.find(b"stream", dict_of(raw)[2])
    k += 6
    if raw[k : k + 2] == b"\r\n":
        k += 2
    elif raw[k : k + 1] in (b"\n", b"\r"):
        k += 1
    e = raw.rfind(b"endstream")
    body = raw[k:e]
    if body.endswith(b"\r\n"):
        body = body[:-2]
    elif body.endswith(b"\n") or body.endswith(b"\r"):
        body = body[:-1]
    return body


def get(d, key):
    m = re.search(rb"/" + key + rb"(?=[\s/\[<(\d])\s*(\d+\s+\d+\s+R|/[^\s/\[\]<>()]+|\[[^\]]*\]|-?[\d.]+|<<.*?>>)", d, re.S)
    return m.group(1) if m else None


def resolve(v):
    m = re.fullmatch(rb"(\d+)\s+\d+\s+R", v.strip()) if v else None
    if m and int(m.group(1)) in objs:
        raw = objs[int(m.group(1))][1]
        body = raw[OBJ.match(raw).end() :]
        body = body[: body.rfind(b"endobj")].strip()
        return body
    return v


# ── 2. Trailer facts: Root, Info, ID (from the last xref stream or trailer) ──
xref_dicts = [dict_of(r)[0] for _, r in objs.values() if re.search(rb"/Type\s*/XRef", dict_of(r)[0] or b"")]
tdicts = xref_dicts + trailer_src
root = info = idv = None
for d in tdicts:
    root = get(d, rb"Root") or root
    info = get(d, rb"Info") or info
    idv = get(d, rb"ID") or idv
if not root:
    sys.exit("no /Root found")

# ── 3. Objects stored inside object streams ──
in_objstm = {}
objstm_text = []
for num, (gen, raw) in sorted(objs.items()):
    d = dict_of(raw)[0]
    if not re.search(rb"/Type\s*/ObjStm", d):
        continue
    try:
        payload = zlib.decompress(stream_of(raw))
    except Exception:
        sys.exit(f"cannot read object stream {num}")
    objstm_text.append(payload)
    n = int(get(d, rb"N"))
    nums = list(map(int, payload.split()[: 2 * n]))
    for idx in range(n):
        in_objstm[nums[2 * idx]] = (num, idx)

# ── 3b. Illustrator's private editing data (PieceInfo → AIPrivateData):
# only Illustrator reads it; viewers treat the dropped references as null.
ai_private = set()
for blob in [r for _, r in objs.values()] + objstm_text:
    for m in re.finditer(rb"/AI(?:PDF)?PrivateData\d+\s+(\d+)\s+\d+\s+R", blob):
        ai_private.add(int(m.group(1)))
ai_bytes = sum(len(objs[n][1]) for n in ai_private if n in objs)
for n in ai_private:
    objs.pop(n, None)
    in_objstm.pop(n, None)

# ── 4. Recompress images ──
tmp = tempfile.mkdtemp(dir=os.path.dirname(os.path.abspath(dst)))


def tiff(path, w, h, comps, pixels):
    photometric = {1: 1, 3: 2, 4: 5}[comps]
    tags = [
        (256, 4, 1, w), (257, 4, 1, h), (258, 3, comps, None), (259, 3, 1, 1),
        (262, 3, 1, photometric), (273, 4, 1, None), (277, 3, 1, comps),
        (278, 4, 1, h), (279, 4, 1, len(pixels)), (284, 3, 1, 1),
    ]
    header = 8
    ifd_size = 2 + 12 * len(tags) + 4
    bps_off = header + ifd_size
    pix_off = bps_off + 2 * comps
    out = bytearray(b"II*\x00" + struct.pack("<I", header))
    out += struct.pack("<H", len(tags))
    for tag, typ, count, val in tags:
        if tag == 258:
            val = 8 if comps == 1 else bps_off
            out += struct.pack("<HHI", tag, typ, count) + (struct.pack("<HH", val, 0) if comps == 1 else struct.pack("<I", val))
            continue
        if tag == 273:
            val = pix_off
        out += struct.pack("<HHI", tag, typ, count) + (struct.pack("<HH", val, 0) if typ == 3 else struct.pack("<I", val))
    out += struct.pack("<I", 0)
    out += struct.pack("<" + "H" * comps, *([8] * comps))
    with open(path, "wb") as f:
        f.write(out)
        f.write(pixels)


def jpeg_info(b):
    i = 2
    while i < len(b):
        if b[i] != 0xFF:
            i += 1; continue
        marker = b[i + 1]
        if marker in (0xC0, 0xC1, 0xC2):
            h, w, nf = struct.unpack(">HHB", b[i + 5 : i + 10])
            return w, h, nf
        seg = struct.unpack(">H", b[i + 2 : i + 4])[0]
        i += 2 + seg
    return None


def components(cs):
    cs = resolve(cs) if cs else None
    if cs is None:
        return None
    cs = cs.strip()
    if cs in (b"/DeviceRGB", b"/CalRGB"):
        return 3
    if cs in (b"/DeviceGray", b"/CalGray"):
        return 1
    if cs == b"/DeviceCMYK":
        return 4
    m = re.fullmatch(rb"\[\s*/ICCBased\s+(\d+\s+\d+\s+R)\s*\]", cs)
    if m:
        icc = dict_of(objs[int(m.group(1).split()[0])][1])[0]
        n = get(icc, rb"N")
        return int(n) if n in (b"1", b"3", b"4") else None
    return None


saved = 0
changed = 0
for num, (gen, raw) in list(objs.items()):
    d, ds, de = dict_of(raw)
    if not d or not re.search(rb"/Subtype\s*/Image", d):
        continue
    if re.search(rb"/ImageMask\s+true|/Decode\s*\[|/Mask\s*\[", d):
        continue
    body = stream_of(raw)
    if len(body) < MIN_BYTES:
        continue
    filt = get(d, rb"Filter")
    filt = filt.strip(b"[] ").split() if filt else []
    w, h = int(resolve(get(d, rb"Width"))), int(resolve(get(d, rb"Height")))
    bpc = resolve(get(d, rb"BitsPerComponent"))
    comps = components(get(d, rb"ColorSpace"))
    is_jpx = filt == [b"/JPXDecode"]
    if not is_jpx and (comps is None or bpc != b"8"):
        continue
    if is_jpx and re.search(rb"/SMaskInData\s+[12]", d):
        continue
    base = os.path.join(tmp, f"o{num}")
    try:
        if filt == [b"/DCTDecode"]:
            inp = base + ".jpg"
            open(inp, "wb").write(body)
        elif is_jpx:
            inp = base + (".jp2" if body[4:8] == b"jP  " else ".j2k")
            open(inp, "wb").write(body)
        elif filt == [b"/FlateDecode"]:
            parms = get(d, rb"DecodeParms") or b""
            pred = get(parms, rb"Predictor") if parms else None
            if pred not in (None, b"1"):
                continue  # PNG/TIFF-predicted rows: rare here, leave as is
            pixels = zlib.decompress(body)
            if len(pixels) != w * h * comps:
                continue
            inp = base + ".tif"
            tiff(inp, w, h, comps, pixels)
        else:
            continue
        out = base + "-web.jpg"
        cmd = ["sips", "-s", "format", "jpeg", "-s", "formatOptions", str(QUALITY), "-m", SRGB]
        if max(w, h) > MAXPX:
            cmd += ["-Z", str(MAXPX)]
        r = subprocess.run(cmd + [inp, "--out", out], capture_output=True)
        if r.returncode or not os.path.exists(out):
            continue
        new = open(out, "rb").read()
        ji = jpeg_info(new)
        if not ji or len(new) > 0.8 * len(body):
            continue
        nw, nh, nf = ji
        cs = {1: b"/DeviceGray", 3: b"/DeviceRGB", 4: b"/DeviceCMYK"}[nf]
        nd = d
        for key in (rb"Filter", rb"DecodeParms", rb"Width", rb"Height", rb"Length", rb"ColorSpace", rb"BitsPerComponent", rb"Intent"):
            nd = re.sub(rb"/" + key + rb"(?=[\s/\[<(\d])\s*(\d+\s+\d+\s+R|/[^\s/\[\]<>()]+|\[[^\]]*\]|-?[\d.]+|<<.*?>>)", b"", nd, flags=re.S)
        nd = nd[:-2] + b"/Filter/DCTDecode/Width %d/Height %d/ColorSpace%s/BitsPerComponent 8/Length %d>>" % (nw, nh, cs, len(new))
        head = raw[:ds]
        objs[num][1] = head + nd + b"\nstream\n" + new + b"\nendstream\nendobj"
        saved += len(body) - len(new)
        changed += 1
    finally:
        for p in (base + ".jpg", base + ".tif", base + ".jp2", base + ".j2k", base + "-web.jpg"):
            if os.path.exists(p):
                os.remove(p)
os.rmdir(tmp)

# ── 4b. Losslessly compress streams stored without any filter ──
flated = 0
for num, (gen, raw) in list(objs.items()):
    d, ds, de = dict_of(raw)
    if not d or raw.find(b"stream", de) < 0 or get(d, rb"Filter"):
        continue
    if re.search(rb"/Type\s*/(XRef|ObjStm|Metadata)|/DecodeParms|/Subtype\s*/Image", d):
        continue
    body = stream_of(raw)
    if len(body) < 2048:
        continue
    packed = zlib.compress(body, 9)
    if len(packed) > 0.9 * len(body):
        continue
    nd = re.sub(rb"/Length(?=[\s/\[<(\d])\s*(\d+\s+\d+\s+R|\d+)", b"", d)
    nd = nd[:-2] + b"/Filter/FlateDecode/Length %d>>" % len(packed)
    objs[num][1] = raw[:ds] + nd + b"\nstream\n" + packed + b"\nendstream\nendobj"
    saved += len(body) - len(packed)
    flated += 1

# ── 5. Write the new file ──
drop = {n for n, (_, r) in objs.items() if re.search(rb"/Type\s*/XRef", dict_of(r)[0] or b"")}
version = re.match(rb"%PDF-(\d\.\d)", data).group(1)
if version < b"1.5":
    version = b"1.5"
out = bytearray(b"%PDF-" + version + b"\n%\xe2\xe3\xcf\xd3\n")
offsets = {}
for num in sorted(objs):
    if num in drop:
        continue
    offsets[num] = len(out)
    out += objs[num][1] + b"\n"
size = max(list(offsets) + list(in_objstm)) + 2
xnum = size - 1
rows = bytearray()
for n in range(size):
    if n in offsets:
        rows += struct.pack(">BIH", 1, offsets[n], objs[n][0])
    elif n in in_objstm:
        rows += struct.pack(">BIH", 2, in_objstm[n][0], in_objstm[n][1])
    elif n == xnum:
        rows += struct.pack(">BIH", 1, len(out), 0)
    else:
        rows += struct.pack(">BIH", 0, 0, 65535 if n == 0 else 0)
packed = zlib.compress(bytes(rows), 9)
xd = b"<</Type/XRef/Size %d/W[1 4 2]/Root %s" % (size, root)
if info:
    xd += b"/Info " + info
if idv:
    xd += b"/ID" + idv
xd += b"/Filter/FlateDecode/Length %d>>" % len(packed)
xoff = len(out)
out += b"%d 0 obj\n" % xnum + xd + b"\nstream\n" + packed + b"\nendstream\nendobj\nstartxref\n%d\n%%%%EOF\n" % xoff
open(dst, "wb").write(out)
print(f"{os.path.basename(src)}: {len(data)/1e6:.1f} MB -> {len(out)/1e6:.1f} MB ({changed} images, {flated} streams, {ai_bytes/1e6:.1f} MB Illustrator data)")
