# İran Coğrafyası Dijital Sahâbe Atlası

> **ÖRNEKTİR.** Bu çalışma bir örnektir. Verilerin makaleden çıkarılması yazar tarafından henüz gözden geçirilmemiştir. Hata görürseniz lütfen [düzeltme önerin](https://github.com/alpkiraym/iran-sahabe-atlasi/issues).

İran coğrafyasında bulunan **122 sahâbî** ile **44 yer** arasındaki **216 bağlantıyı** gösteren etkileşimli harita ve açık veri seti.

**Atlas:** https://alpkiraym.github.io/iran-sahabe-atlasi/

Veriler şu makaleden alınmıştır:

> Alpkıray, Abdulcelil. “İran Coğrafyasındaki Sahâbe Hareketliliğinin Dijital Konumlandırması”. *Akademik Siyer Dergisi* 14 (Aralık 2026), 230-271. https://doi.org/10.47169/samer.1983044

## Atlasta neler var

- **Harita:** Her yer, orada bulunan sahâbî sayısına göre büyüyen bir daireyle gösterilir. Renk yerin bugünkü durumunu belirtir; lejanttaki renklere tıklayarak süzülebilir.
- **Yer ve sahâbî kartları:** Her bağlantıda rol (birden fazla olabilir), yıl, makaledeki sayfa ve makalenin dipnotlarındaki klasik kaynaklar açılır bir listede verilir.
- **Zaman ekseni:** Yılı bilinen 93 bağlantı yıl yıl izlenebilir; oynat düğmesiyle fetihler sırayla görülür.
- **Süzgeçler:** Rol, yer durumu, Irak'taki merkez (Kûfe/Basra) ve "yalnızca metinde geçen" bağlantılar için süzgeç vardır.
- **Tablo:** Bütün bağlantılar sıralanabilir; süzülen görünüm CSV olarak indirilebilir.
- **Kalıcı bağlantılar:** Her yerin ve her sahâbînin kendi adresi vardır (`#yer=isfahan`, `#s=28`); dipnotta kullanılabilir.
- **Düzeltme önerme:** Her kartta, hazır doldurulmuş bir GitHub "issue" açan düğme vardır.
- **Türkçe / English** arayüz. Notlar makaleden çıkarıldığı için Türkçedir.

## Veri dosyaları (`veri/`)

### `yerler.csv`
| alan | açıklama |
|---|---|
| `yer_id` | kalıcı kimlik (örn. `isfahan`) |
| `ad` | makaledeki klasik ad |
| `bugunku_karsilik` | bugünkü yer ya da kalıntı |
| `eyalet` | bugünkü İran eyaleti |
| `durum` | `devam` adını koruyor · `degisti` adı değişmiş · `harabe` yıkılmış/terk · `bolge` bölge adı |
| `makale_madde`, `makale_sayfa` | makaledeki başlık numarası ve sayfa |
| `enlem`, `boylam` | WGS84 koordinat (bölge adlarında boş) |
| `konum_kaynagi` | `yazar` = yazarın Google Haritalarım haritası · `bu_calisma` = bu veri setinde eklendi |
| `sahabi_sayisi` | yerle bağlantılı farklı sahâbî sayısı |

### `sahabiler.csv`
| alan | açıklama |
|---|---|
| `sahabi_no` | makalenin ek tablosundaki sıra numarası (1-122) |
| `ad` | sahâbînin adı |
| `hadis_sayisi` | ek tablodaki rivayet sayısı |
| `yer_sayisi` | bağlantılı yer sayısı |
| `vefat` | makalede “öl.” olarak yazılı vefat tarihi |
| `irak_merkezi`, `irak_merkezi_not` | makalede belirtilen Kûfe ya da Basra bağlantısı ve dayanağı |

### `baglantilar.csv`
| alan | açıklama |
|---|---|
| `sahabi_no`, `sahabi` | sahâbî |
| `yer_id`, `yer` | yer |
| `roller` | `;` ile ayrılmış roller: `fetih` fetih/komuta · `sefer` sefere katıldı · `vali` valilik/idare · `kadi` kadılık · `sehit` şehit oldu · `vefat` vefat etti · `yerlesti` yerleşti · `kabir` kabri · `liste` yerel tarihteki listede adı geçer · `diger` |
| `yil` | hicrî/mîlâdî yıl (makalede veriliyorsa) |
| `makale_sayfa` | bilginin makaledeki sayfası |
| `not` | makale metninden kısa özet |
| `dipnotlar` | makalenin ilgili dipnot numaraları |
| `klasik_kaynaklar` | o dipnotların metni |
| `kaynak_turu` | `ek_tablo` makalenin ek tablosunda · `yalniz_metin` yalnızca makalenin metninde anlatılır |

### `dipnotlar.csv`
Makalenin 253 dipnotunun tam metni (`dipnot_no`, `metin`).

### `yerler.geojson`
Yerler ve iki türbe (Şuşter'de Berâ b. Mâlik, Sebzevar'da Ebû Rifâa). Dosya QGIS'e doğrudan yüklenebilir.

### `yerler.lpf.json`
Yerlerin [Linked Places Format](https://github.com/LinkedPasts/linked-places-format) (GeoJSON-LD) karşılığı. `araclar/lpf_uret.py` CSV dosyalarından üretir. Dış sözlük eşleşmesi içermez. Konumu tartışmalı yerler `certainty` alanıyla işaretlidir.

## Doğrulama

Veriyi değiştirdikten sonra (Python 3, ek paket gerekmez):

```
python3 araclar/lpf_uret.py
python3 araclar/dogrula.py
```

`dogrula.py` kimlikleri, sayıları, dipnotları, yılları, koordinatları ve CSV, GeoJSON, LPF ile sayfaya gömülü verinin uyumunu denetler. Hiçbir dosyayı değiştirmez.

## Yöntem

1. Sahâbî–yer eşleşmeleri ve hadis sayıları makalenin ek tablosundan (s. 267-271) alındı. Ek tabloda olmayan bir bağlantı eklenmedi.
2. Her bağlantının rolü, yılı ve notu makalenin metninden çıkarıldı; makalenin ilgili dipnotları bağlantıya eklendi. Makale bir bağlantıda birden fazla iş anlatıyorsa hepsi rol olarak yazıldı. Metinde açıklaması bulunmayan tek bağlantı (Nu'mân b. Mukarrin–Cürcân) bu durumu belirten bir notla bırakıldı.
3. Ek tabloda olmayıp makalenin metninde anlatılan 4 bağlantı `yalniz_metin` olarak eklendi.
4. Vefat tarihleri ve Kûfe/Basra bilgisi yalnızca makalede yazılı olanlardan alındı.
5. Koordinatlar yazarın "İran Coğrafyası Dijital Sahabe Atlası" adlı Google Haritalarım haritasından alındı. Yazarın haritasında olmayan Râmhürmüz için bugünkü şehrin konumu kullanıldı. Fâris ve Hûzistân bölge adı olduğundan haritada nokta olarak gösterilmedi.

## Makaleyle karşılaştırma notları

- **İsfahan:** Makale 22 sahâbî der. Ek tabloda Abdullah b. Büdeyl'in satırında İsfahan iki kez geçer; tekrar sayılmayınca sayı 21 olur.
- **Cürcân:** Makale 16 sahâbî der; ek tabloda Cürcân'la eşleşen 15 farklı ad vardır.
- **Nu'mân b. Mukarrin:** Ek tabloda Cürcân ve Râmhürmüz ile eşleşir. Râmhürmüz makalenin 43 yeri arasında sayılmaz; Cürcân bağlantısı ise metinde açıklanmaz.
- **Erdeşîr-Hurre:** Sonuç bölümünde hem "adı değişen" hem "harabe" yerler arasında sayılır. Bu veri setinde "adı değişmiş" olarak işaretlendi.
- **Süveyd b. Mukarrin:** s. 237'de Nihâvend'de komutayı devralan olarak anılır; s. 243'te komutayı Huzeyfe b. Yemân alır.
- **Makalenin İngilizce atıf satırı (s. 230):** yazar adı yanlışlıkla "Ercan, Yakup" yazılmıştır.

## Lisans

Makale **CC BY-NC 4.0** lisanslıdır. Bu veri seti de aynı lisansla yayımlanır: kaynak gösterilerek ve ticari olmayan amaçla kullanılabilir.

Harita altlıkları: Esri, Maxar, Earthstar Geographics, HERE, Garmin, © OpenStreetMap katkıcıları.

## Telefonda uygulama gibi kullanma

Site ana ekrana eklenebilir (`site.webmanifest`, `sw.js`). iPhone'da Paylaş › Ana Ekrana Ekle, Android'de ⋮ › Ana ekrana ekle. Veriler internet yokken de açılır; uydu görüntüsü yalnızca internet varken gelir.

`yer/` ve `sahabi/` sayfaları ile `sitemap.xml`, `python3 araclar/sayfalar_uret.py` ile üretilir. Veri değişince yeniden çalıştırın.

`kutuphane/`: Leaflet 1.9.4 (BSD-2), leaflet-gesture-handling 1.2.2 (MIT), ülke sınırları Natural Earth (kamu malı).

## Uygulama bölümleri

- **Bugün:** günün sahâbîsi ve paylaşım görseli. **Öğren:** yarışma, harita turları, ders paketi (`ders/`). **Daha:** gece modu, dil (TR/EN/AR), tablo, veri.
- Kod: `kutuphane/ogren.js` (bölümler), `atlas.css` (biçim ve gece modu), `ar.js` (Arapça; henüz gözden geçirilmedi).
- Sorular, turlar ve ders paketi yalnızca bu depodaki veriden çıkar. Tâbeseyn, konumu kesinleşmediği için sorularda kullanılmaz.
- Bir tura doğrudan bağlantı: `#tur=1` … `#tur=5`.
- `kutuphane/` içindeki bir dosya değişince `index.html` ve `sw.js` içindeki `?v=` sayısını ve `sw.js` içindeki `AD` adını artırın.
