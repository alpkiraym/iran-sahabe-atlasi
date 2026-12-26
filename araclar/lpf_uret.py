#!/usr/bin/env python3
"""veri/*.csv dosyalarından Linked Places Format (GeoJSON-LD) üretir: veri/yerler.lpf.json

Kullanım: python3 araclar/lpf_uret.py [depo_dizini]
Makalede olmayan bilgi eklenmez; dış sözlük eşleşmesi (closeMatch) bilinçli olarak yoktur.
"""
import csv, json, sys
from pathlib import Path

SITE = "https://alpkiraym.github.io/iran-sahabe-atlasi/"
DOI = "https://doi.org/10.47169/samer.1983044"
BAGLAM = "https://raw.githubusercontent.com/LinkedPasts/linked-places/master/linkedplaces-context-v1.1.jsonld"
# bugunku_karsilik alanı bir eyalet, bölge ya da çevre anlatan yerler; noktaları temsilîdir.
BOLGELER = {"cilan", "deylem", "faris", "huzistan", "desteba", "mihrican", "mukran", "taberistan"}
# Konum güveni: Tevvec veride "(tahmin)" diye geçer; Tâbeseyn işareti tarifiyle uyuşmaz (bkz. dogrula.py).
GUVEN = {"tevvec": "less-certain", "tabeseyn": "uncertain"}
ULKE = {"mukran": ["IR", "PK"]}


def oku(kok, ad):
    with open(kok / "veri" / f"{ad}.csv", encoding="utf-8-sig", newline="") as f:
        return list(csv.DictReader(f))


def uret(kok):
    yillar = {}
    for b in oku(kok, "baglantilar"):
        if b["yil"]:
            yillar.setdefault(b["yer_id"], set()).add(b["yil"])
    ozellikler = []
    for y in oku(kok, "yerler"):
        k = y["yer_id"]
        adres = f"{SITE}#yer={k}"
        geo = None
        if y["enlem"]:
            geo = {"type": "Point", "coordinates": [float(y["boylam"]), float(y["enlem"])]}
            if k in GUVEN:
                geo["certainty"] = GUVEN[k]
        sinif = ["L"] if k in BOLGELER else ["P", "S"] if y["durum"] == "harabe" else ["P"]
        aciklama = [f"Bugünkü karşılığı: {y['bugunku_karsilik']}. Eyalet: {y['eyalet']}. "
                    f"Bağlantılı sahâbî sayısı: {y['sahabi_sayisi']}. ÖRNEKTİR: veri yazarca henüz gözden geçirilmedi."]
        if k in BOLGELER and geo:
            aciklama.append("Bölge adıdır; koordinat temsilî bir noktadır.")
        if k == "tabeseyn":
            aciklama.append("Koordinat, yerin tarifiyle uyuşmuyor; yazarın kararı bekleniyor.")
        o = {
            "@id": adres, "type": "Feature",
            "properties": {"title": y["ad"], "ccodes": ULKE.get(k, ["IR"]), "fclasses": sinif},
            "names": [{"toponym": y["ad"], "lang": "tr", "citations": [
                {"label": f"Alpkıray, Akademik Siyer Dergisi 14 (2026), s. {y['makale_sayfa']}", "year": 2026, "@id": DOI}]}],
            "geometry": geo,
            "links": [{"type": "subjectOf", "identifier": DOI}],
            "descriptions": [{"value": a, "lang": "tr", "source": DOI if i == 0 else SITE} for i, a in enumerate(aciklama)],
        }
        if "P" in sinif:
            o["types"] = [{"identifier": "aat:300008347", "label": "inhabited places"}]
        if k in yillar:
            sirali = sorted(yillar[k], key=lambda s: (int(s.split("/")[1]), int(s.split("/")[0])))
            miladi = sorted({int(s.split("/")[1]) for s in sirali})
            o["when"] = {"timespans": [{"start": {"in": f"{m:04d}"}, "end": {"in": f"{m:04d}"}} for m in miladi],
                         "label": "Makalede tarihli sahâbî bağlantıları (hicrî/mîlâdî): " + ", ".join(sirali)}
        ozellikler.append(o)
    return {"type": "FeatureCollection", "@context": BAGLAM, "features": ozellikler}


def metin(kok):
    return json.dumps(uret(kok), ensure_ascii=False, indent=1) + "\n"


if __name__ == "__main__":
    kok = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
    hedef = kok / "veri" / "yerler.lpf.json"
    hedef.write_text(metin(kok), encoding="utf-8")
    print(f"yazıldı: {hedef}")
