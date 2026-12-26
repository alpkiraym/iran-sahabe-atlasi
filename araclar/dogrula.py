#!/usr/bin/env python3
"""Atlas verisini doğrular. HATA varsa çıkış kodu 1; UYARI çıkış kodunu değiştirmez.

Kullanım: python3 araclar/dogrula.py [depo_dizini]
Yalnızca standart kitaplık kullanır; hiçbir dosyayı değiştirmez.
"""
import importlib.util, json, math, re, sys
from collections import Counter, defaultdict
from pathlib import Path

ROLLER = {"fetih", "sefer", "vali", "kadi", "sehit", "vefat", "yerlesti", "kabir", "liste", "diger"}
DURUMLAR = {"devam", "degisti", "harabe", "bolge"}
KUTU = (25.0, 39.8, 44.0, 63.4)  # İran'ı saran kaba kutu: enlem min/maks, boylam min/maks
# Tarifi ile işareti uyuşmayan yerler: beklenen konum ve kaynağı. Veri değiştirilmez, yalnızca uyarılır.
BEKLENEN = {"tabeseyn": (33.596, 56.928, "Tabes şehri, en.wikipedia.org/wiki/Tabas")}

sys.dont_write_bytecode = True
_s = importlib.util.spec_from_file_location("lpf_uret", Path(__file__).resolve().parent / "lpf_uret.py")
lpf = importlib.util.module_from_spec(_s)
_s.loader.exec_module(lpf)


def km(a, b, c, d):
    a, b, c, d = map(math.radians, (a, b, c, d))
    h = math.sin((c - a) / 2) ** 2 + math.cos(a) * math.cos(c) * math.sin((d - b) / 2) ** 2
    return 12742 * math.asin(math.sqrt(h))


def dogrula(kok):
    H, U = [], []
    Y, S, B, F = (lpf.oku(kok, a) for a in ("yerler", "sahabiler", "baglantilar", "dipnotlar"))
    for ad, T, k in (("yerler", Y, "yer_id"), ("sahabiler", S, "sahabi_no"), ("dipnotlar", F, "dipnot_no")):
        H += [f"{ad}.csv: yinelenen {k}={v}" for v, n in Counter(r[k] for r in T).items() if n > 1]
    ym = {y["yer_id"]: y for y in Y}
    sm = {s["sahabi_no"]: s for s in S}
    fm = {f["dipnot_no"]: f["metin"] for f in F}
    H += [f"sahabiler.csv: yinelenen ad {a}" for a, n in Counter(s["ad"] for s in S).items() if n > 1]
    if [int(s["sahabi_no"]) for s in S] != list(range(1, len(S) + 1)):
        H.append("sahabiler.csv: sahabi_no kesintisiz değil")

    for y in Y:
        k = y["yer_id"]
        H += [f"yerler.csv {k}: boş alan {a}" for a in ("ad", "bugunku_karsilik", "eyalet", "makale_sayfa") if not y[a]]
        if y["durum"] not in DURUMLAR:
            H.append(f"yerler.csv {k}: geçersiz durum {y['durum']}")
        if bool(y["enlem"]) != bool(y["boylam"]):
            H.append(f"yerler.csv {k}: enlem/boylamdan yalnızca biri dolu")
        elif not y["enlem"]:
            if y["durum"] != "bolge":
                H.append(f"yerler.csv {k}: bölge olmadığı hâlde koordinatı yok")
        else:
            e, b = float(y["enlem"]), float(y["boylam"])
            if not (KUTU[0] <= e <= KUTU[1] and KUTU[2] <= b <= KUTU[3]):
                H.append(f"yerler.csv {k}: koordinat İran kutusunun dışında ({e}, {b})")
            if k in BEKLENEN:
                be, bb, kay = BEKLENEN[k]
                u = km(e, b, be, bb)
                if u > 50:
                    U.append(f"yerler.csv {k}: işaret ({e}, {b}) beklenen yerden {u:.0f} km uzakta ({be}, {bb}; {kay})")

    sayY, sayS, cift = defaultdict(set), defaultdict(set), Counter()
    for i, b in enumerate(B, 2):
        yer = f"baglantilar.csv satır {i} (sahabi_no={b['sahabi_no']}, yer_id={b['yer_id']})"
        s, y = sm.get(b["sahabi_no"]), ym.get(b["yer_id"])
        if not s: H.append(f"{yer}: sahâbî yok")
        elif s["ad"] != b["sahabi"]: H.append(f"{yer}: ad uyuşmuyor: {b['sahabi']} / {s['ad']}")
        if not y: H.append(f"{yer}: yer yok")
        elif y["ad"] != b["yer"]: H.append(f"{yer}: yer adı uyuşmuyor: {b['yer']} / {y['ad']}")
        cift[b["sahabi_no"], b["yer_id"]] += 1
        sayY[b["yer_id"]].add(b["sahabi_no"]); sayS[b["sahabi_no"]].add(b["yer_id"])
        kotu = set(b["roller"].split(";")) - ROLLER
        if kotu: H.append(f"{yer}: geçersiz rol {sorted(kotu)}")
        if b["kaynak_turu"] not in ("ek_tablo", "yalniz_metin"): H.append(f"{yer}: geçersiz kaynak_turu")
        dn = [d.strip() for d in b["dipnotlar"].split(";") if d.strip()]
        yok = [d for d in dn if d not in fm]
        if yok: H.append(f"{yer}: olmayan dipnot {yok}")
        elif " | ".join(fm[d] for d in dn) != b["klasik_kaynaklar"]: H.append(f"{yer}: klasik_kaynaklar dipnot metniyle uyuşmuyor")
        if not dn: U.append(f"{yer}: dipnot yok")
        if b["yil"]:
            m = re.fullmatch(r"(\d{1,3})/(\d{3,4})", b["yil"])
            if not m: H.append(f"{yer}: yıl biçimi {b['yil']}")
            else:
                h, g = int(m[1]), int(m[2])
                t = 622.54 + (h - 1) * 0.970224
                if g not in (int(t), int(t + 0.97)): H.append(f"{yer}: hicrî/mîlâdî yıl uyuşmuyor {b['yil']}")
                v = re.match(r"\d+", s["vefat"]) if s else None
                if v and h > int(v[0]): U.append(f"{yer}: yıl {b['yil']} vefattan ({s['vefat']}) sonra")
    H += [f"baglantilar.csv: yinelenen bağlantı {c}" for c, n in cift.items() if n > 1]
    H += [f"yerler.csv {k}: sahabi_sayisi={y['sahabi_sayisi']}, hesaplanan {len(sayY[k])}" for k, y in ym.items() if int(y["sahabi_sayisi"]) != len(sayY[k])]
    H += [f"sahabiler.csv {k}: yer_sayisi={s['yer_sayisi']}, hesaplanan {len(sayS[k])}" for k, s in sm.items() if int(s["yer_sayisi"]) != len(sayS[k])]

    # GeoJSON
    G = {f["properties"]["yer_id"]: f for f in json.loads((kok / "veri/yerler.geojson").read_text(encoding="utf-8"))["features"] if "yer_id" in f["properties"]}
    for k in sorted(set(ym) ^ set(G)):
        if k in ym and not ym[k]["enlem"]: U.append(f"yerler.geojson: {k} yok (koordinatsız bölge)")
        else: H.append(f"yerler.geojson: {k} yalnızca bir dosyada var")
    for k in set(ym) & set(G):
        c, y = G[k]["geometry"]["coordinates"], ym[k]
        if c != [float(y["boylam"] or 0), float(y["enlem"] or 0)]: H.append(f"yerler.geojson {k}: koordinat CSV'den farklı")
        if set(map(str, G[k]["properties"]["sahabiler"])) != sayY[k]: H.append(f"yerler.geojson {k}: sahâbî listesi CSV'den farklı")
        H += [f"yerler.geojson {k}: {a} CSV'den farklı" for a in ("ad", "bugunku_karsilik", "eyalet", "durum") if G[k]["properties"][a] != y[a]]

    # Sayfaya gömülü veri
    html = (kok / "index.html").read_text(encoding="utf-8")
    D = json.JSONDecoder().raw_decode(html, html.index("const D=") + 8)[0]
    if set(D["yerler"]) != set(ym): H.append("index.html: yer kümesi CSV'den farklı")
    for k in set(D["yerler"]) & set(ym):
        d, y = D["yerler"][k], ym[k]
        ll = [float(y["enlem"]), float(y["boylam"])] if y["enlem"] else None
        if (d["ad"], d["bugun"], d["eyalet"], d["durum"], d.get("ll") or None) != (y["ad"], y["bugunku_karsilik"], y["eyalet"], y["durum"], ll):
            H.append(f"index.html yer {k}: gömülü veri CSV'den farklı")
    if {(str(s["no"]), s["ad"], str(s["h"]), s["o"]) for s in D["sahabiler"]} != {(s["sahabi_no"], s["ad"], s["hadis_sayisi"], s["vefat"]) for s in S}:
        H.append("index.html: sahâbî verisi CSV'den farklı")
    if Counter((str(n), y, ";".join(r), yl, s, nt, ";".join(map(str, f)), {"t": "ek_tablo", "m": "yalniz_metin"}[k]) for n, y, r, yl, s, nt, f, k in D["b"]) != \
       Counter((b["sahabi_no"], b["yer_id"], b["roller"], b["yil"], b["makale_sayfa"], b["not"], b["dipnotlar"].replace(" ", ""), b["kaynak_turu"]) for b in B):
        H.append("index.html: bağlantı verisi CSV'den farklı")
    H += [f"index.html dipnot {k}: CSV'den farklı" for k, v in D["fn"].items() if fm.get(k) != v]
    if "ÖRNEKTİR" not in html: H.append("index.html: ÖRNEKTİR ibaresi yok")

    # schema.org işaretlemesi
    m = re.search(r'<script type="application/ld\+json">(.*?)</script>', html, re.S)
    if m:
        J = json.loads(m[1])
        for n, ad in ((len(S), "sahâbî"), (len(Y), "yer"), (len(B), "bağlantı")):
            if f"{n} {ad}" not in J["description"]: H.append(f"JSON-LD açıklaması güncel değil: {n} {ad} bekleniyor")
        for d in J["distribution"]:
            if not (kok / d["contentUrl"].replace(lpf.SITE, "")).is_file(): H.append(f"JSON-LD: dosya yok {d['contentUrl']}")
    else: U.append("index.html: schema.org Dataset işaretlemesi yok")

    # LPF
    p = kok / "veri/yerler.lpf.json"
    if not p.is_file(): U.append("veri/yerler.lpf.json yok")
    elif p.read_text(encoding="utf-8") != lpf.metin(kok): H.append("veri/yerler.lpf.json güncel değil: araclar/lpf_uret.py çalıştırın")
    return H, U, f"{len(S)} sahâbî, {len(Y)} yer, {len(B)} bağlantı, {len(F)} dipnot"


if __name__ == "__main__":
    kok = Path(sys.argv[1]) if len(sys.argv) > 1 else Path(__file__).resolve().parent.parent
    H, U, ozet = dogrula(kok)
    for x in U: print("UYARI", x)
    for x in H: print("HATA ", x)
    print(f"{ozet}: {len(H)} hata, {len(U)} uyarı")
    sys.exit(1 if H else 0)
