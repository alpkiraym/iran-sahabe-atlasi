#!/usr/bin/env python3
"""index.html içindeki veriden yer/ ve sahabi/ sayfalarını ve sitemap.xml'i üretir.
Kullanım: python3 araclar/sayfalar_uret.py   (veri değişince yeniden çalıştırın)"""
import json, re
from html import escape as h
from pathlib import Path
K = Path(__file__).resolve().parent.parent
U = 'https://alpkiraym.github.io/iran-sahabe-atlasi/'
D = json.JSONDecoder().raw_decode(re.search(r'const D=(\{.*)', (K/'index.html').read_text(encoding='utf-8')).group(1))[0]
Y, S = D['yerler'], {s['no']: s for s in D['sahabiler']}
ROL = dict(fetih='Fetih / komuta', sefer='Sefere katıldı', vali='Valilik / idare', kadi='Kadılık', sehit='Şehit oldu', vefat='Vefat etti', yerlesti='Yerleşti', kabir='Kabri', liste='Yerel tarihte adı geçer', diger='Diğer')
DUR = dict(devam='Adını koruyor', degisti='Adı değişmiş', harabe='Harabe / terk edilmiş', bolge='Bölge')
CSS = 'body{margin:0;background:#f4f2ec;color:#1d2326;font:16px/1.55 system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}header{background:#14352f;padding:calc(10px + env(safe-area-inset-top)) 16px 10px}header a{color:#fff;text-decoration:none;font-weight:700;display:flex;gap:10px;align-items:center}header img{border-radius:8px}.r{background:#b5562b;color:#fff;text-align:center;font-size:13px;font-weight:600;padding:4px 10px}main{max-width:760px;margin:auto;padding:16px}h1{margin:.3em 0 .1em;font-size:28px;line-height:1.2}.a{color:#5d666b}a{color:#0d6b5b}article{background:#fff;border:1px solid #dcd8cd;border-radius:10px;padding:12px 14px;margin:10px 0}article h2{font-size:17px;margin:0}article p{margin:5px 0}ol{font-size:13.5px;color:#3d4549;padding-left:36px;margin:6px 0}.d{display:inline-block;background:#0d6b5b;color:#fff;text-decoration:none;border-radius:9px;padding:10px 16px;margin:8px 0;font-weight:600}li{margin:4px 0}footer{font-size:13px;color:#5d666b;border-top:1px solid #dcd8cd;margin-top:20px;padding-top:10px}'

def sayfa(yol, baslik, acik, govde):
    (K/yol).parent.mkdir(exist_ok=True)
    adres = U + yol.replace('index.html', '')
    (K/yol).write_text(f'''<!DOCTYPE html>
<html lang="tr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>{h(baslik)} | Sahâbe Atlası</title><meta name="description" content="{h(acik)}"><link rel="canonical" href="{adres}">
<meta property="og:type" content="article"><meta property="og:locale" content="tr_TR"><meta property="og:site_name" content="İran Coğrafyası Dijital Sahâbe Atlası"><meta property="og:title" content="{h(baslik)}"><meta property="og:description" content="{h(acik)}"><meta property="og:url" content="{adres}"><meta property="og:image" content="{U}og.png?v=2"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" type="image/png" href="../favicon-32.png"><link rel="apple-touch-icon" href="../apple-touch-icon.png"><link rel="manifest" href="../site.webmanifest"><meta name="theme-color" content="#14352f"><style>{CSS}</style></head>
<body><header><a href="../"><img src="../icon-192.png" width="34" height="34" alt="">İran Coğrafyası Dijital Sahâbe Atlası</a></header>
<div class="r">ÖRNEKTİR · Veriler yazar tarafından henüz onaylanmamıştır.</div><main>
{govde}
<footer>Kaynak: Abdulcelil Alpkıray, “İran Coğrafyasındaki Sahâbe Hareketliliğinin Dijital Konumlandırması”, <i>Akademik Siyer Dergisi</i> 14 (2026), 230-271. <a href="https://doi.org/10.47169/samer.1983044">doi.org/10.47169/samer.1983044</a> · CC BY-NC 4.0<br><a href="../yer/">Bütün yerler</a> · <a href="../sahabi/">Bütün sahâbîler</a></footer>
</main></body></html>
''', encoding='utf-8')
    return adres

def kayit(b, ad, bag):
    no, y, rol, yil, s, no_t, fn, src = b
    alt = ' · '.join(x for x in [', '.join(ROL[r] for r in rol), str(yil or ''), f'Makale s. {s}' if s else '', 'yalnızca metinde' if src == 'm' else ''] if x)
    dn = '<ol>' + ''.join(f'<li value="{n}">{h(D["fn"][str(n)])}</li>' for n in fn) + '</ol>' if fn else ''
    return f'<article><h2><a href="{bag}">{h(ad)}</a></h2><p class="a">{h(alt)}</p>{f"<p>{h(no_t)}</p>" if no_t else ""}{dn}</article>'

url = [U]
def liste(ks, bul): return ''.join(f'<li><a href="{k}.html">{h(a)}</a></li>' for k, a in ks)
for i, y in Y.items():
    bs = [b for b in D['b'] if b[1] == i]; n = len({b[0] for b in bs})
    url.append(sayfa(f'yer/{i}.html', f'{y["ad"]}: sahâbîler', f'{y["ad"]} ({y["bugun"]}): makalede geçen {n} sahâbî, rolleri ve klasik kaynakları.',
        f'<h1>{h(y["ad"])}</h1><p class="a">{h(y["bugun"])} · {h(y["eyalet"])} · {DUR[y["durum"]]} · Makale s. {h(y["s"])}</p><a class="d" href="../#yer={i}">Haritada aç</a><p>{n} sahâbî</p>' + ''.join(kayit(b, S[b[0]]['ad'], f'../sahabi/{b[0]}.html') for b in bs)))
for no, s in S.items():
    bs = [b for b in D['b'] if b[0] == no]; yl = list(dict.fromkeys(Y[b[1]]['ad'] for b in bs))
    url.append(sayfa(f'sahabi/{no}.html', f'{s["ad"]}: İran\'da bulunduğu yerler', f'{s["ad"]}: {", ".join(yl)}. Rolleri, makaledeki sayfaları ve klasik kaynakları.',
        f'<h1>{h(s["ad"])}</h1><p class="a">Rivayet ettiği hadis: {s["h"]}' + (f' · Vefatı: {h(s["o"])}' if s.get('o') else '') + f' · Ek tabloda {no}. sıra</p><a class="d" href="../#s={no}">Haritada aç</a><p>{len(yl)} yer</p>' + ''.join(kayit(b, Y[b[1]]['ad'], f'../yer/{b[1]}.html') for b in bs)))
url.append(sayfa('yer/index.html', 'Bütün yerler', f'Atlastaki {len(Y)} yerin listesi.', f'<h1>Yerler ({len(Y)})</h1><ul>{liste([(k, v["ad"]) for k, v in sorted(Y.items(), key=lambda x: x[1]["ad"])], 0)}</ul>'))
url.append(sayfa('sahabi/index.html', 'Bütün sahâbîler', f'Atlastaki {len(S)} sahâbînin listesi.', f'<h1>Sahâbîler ({len(S)})</h1><ul>{liste([(k, v["ad"]) for k, v in S.items()], 0)}</ul>'))
(K/'sitemap.xml').write_text('<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' + '\n'.join(f'<url><loc>{u}</loc></url>' for u in url) + '\n</urlset>\n', encoding='utf-8')
print(len(url), 'adres')
