"""Stáhne kandidátní ilustrace pro hru Odhal pohádku z Wikimedia Commons i s autorem a licencí.
Spouští se v GitHub Actions (.github/workflows/obrazky.yml). Bere jen volná díla a licence Creative Commons."""
import html, io, json, os, re, time, urllib.parse, urllib.request
from PIL import Image

API = "https://commons.wikimedia.org/w/api.php"
UA = "PohadkovyKviz/3.0 (https://github.com/pjaja/pohadkovy_kviz; vzdelavaci kviz)"
import sys
SEZNAM = sys.argv[1] if len(sys.argv) > 1 else "tools/odhal-seznam.json"
OUT = sys.argv[2] if len(sys.argv) > 2 else "obrazky/odhal/kandidati"
OK_LICENSE = re.compile(r"public domain|^pd\b|^cc0|^cc[ -]by([ -]sa)?\b|volné dílo", re.I)

def get(url, tries=4):
    for i in range(tries):
        try:
            with urllib.request.urlopen(urllib.request.Request(url, headers={"User-Agent": UA}), timeout=60) as r:
                return r.read()
        except Exception as e:
            print("  opakuji:", e); time.sleep(5 * (i + 1))
    return None

def api(**params):
    params.update(action="query", format="json", prop="imageinfo", iiprop="url|size|mime|extmetadata", iiurlwidth="1280")
    raw = get(API + "?" + urllib.parse.urlencode(params))
    time.sleep(1)
    pages = json.loads(raw).get("query", {}).get("pages", {}) if raw else {}
    return sorted(pages.values(), key=lambda p: p.get("index", 0))

def text(meta, key):
    value = re.sub(r"<[^>]+>", " ", (meta.get(key) or {}).get("value", ""))
    return " ".join(html.unescape(value).split())[:200]

def usable(page):
    info = (page.get("imageinfo") or [None])[0]
    if not info or info.get("mime") not in ("image/jpeg", "image/png", "image/tiff"):
        return None
    meta = info.get("extmetadata", {})
    license_name = text(meta, "LicenseShortName")
    if not OK_LICENSE.search(license_name) or info.get("width", 0) < 450 or info.get("height", 0) < 380:
        return None
    return {"soubor": page["title"][5:], "autor": text(meta, "Artist") or "neznámý autor", "nazev": text(meta, "ObjectName") or page["title"][5:],
            "licence": license_name, "licence_url": text(meta, "LicenseUrl"), "puvodni_url": info["descriptionurl"],
            "datum": text(meta, "DateTimeOriginal"), "stazeni": info.get("thumburl") or info["url"]}

def main():
    os.makedirs(OUT, exist_ok=True)
    meta_path = OUT + "/metadata.json"
    result = json.load(open(meta_path, encoding="utf-8")) if os.path.exists(meta_path) else {}
    for story in json.load(open(SEZNAM, encoding="utf-8")):
        print(story["id"])
        found = result.get(story["id"], [])
        if story.get("hotovo") or len(found) >= 4:
            continue
        seen = {item["soubor"] for item in found}
        pages = []
        for name in story.get("files", []):
            pages += api(titles="File:" + name)
        for query in story["q"]:
            pages += api(generator="search", gsrsearch=query, gsrnamespace="6", gsrlimit="20")
        for cat in story.get("cats", []):
            pages += api(generator="categorymembers", gcmtitle="Category:" + cat, gcmtype="file", gcmlimit="30")
        for page in pages:
            if len(found) >= 6:
                break
            item = usable(page)
            if not item or item["soubor"] in seen:
                continue
            seen.add(item["soubor"])
            data = get(item.pop("stazeni"))
            time.sleep(1)
            if not data:
                continue
            image = Image.open(io.BytesIO(data)).convert("RGB")
            image.thumbnail((1200, 1200))
            path = f"{OUT}/{story['id']}-{len(found) + 1}.webp"
            image.save(path, "WEBP", quality=82, method=6)
            item.update(cesta=path, sirka=image.width, vyska=image.height)
            found.append(item)
            if len(found) >= 6:
                break
        result[story["id"]] = found
        print("  nalezeno", len(found))
    json.dump(result, open(OUT + "/metadata.json", "w", encoding="utf-8"), ensure_ascii=False, indent=1)
    print("celkem obrázků:", sum(map(len, result.values())), "· bez obrázku:", [k for k, v in result.items() if not v])

main()
