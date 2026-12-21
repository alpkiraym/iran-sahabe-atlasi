# İran Coğrafyası Dijital Sahâbe Atlası

İran coğrafyasında bulunan **122 sahâbî** ile **44 yer** arasındaki **212 bağlantıyı** gösteren etkileşimli harita ve açık veri seti.

**Atlas:** https://alpkiraym.github.io/iran-sahabe-atlasi/

Veriler şu makaleden alınmıştır:

> Alpkıray, Abdulcelil. “İran Coğrafyasındaki Sahâbe Hareketliliğinin Dijital Konumlandırması”. *Akademik Siyer Dergisi* 14 (Aralık 2026), 230-271. https://doi.org/10.47169/samer.1983044

## Atlasta neler var

- Haritada her yer, orada bulunan sahâbî sayısına göre büyüyen bir daireyle gösterilir. Renk, yerin bugünkü durumunu belirtir: adını koruyor, adı değişmiş, harabe ya da bölge.
- Bir yere tıklayınca orada bulunan sahâbîler, yaptıkları iş, yıl ve makaledeki sayfa listelenir.
- Bir sahâbî seçilince bulunduğu bütün yerler haritada vurgulanır.
- Rol süzgeci vardır: fetih, sefer, valilik, kadılık, şehadet, vefat, yerleşme, kabir.
- Bütün bağlantılar sıralanabilir bir tabloda görülebilir.
- Her yerin ve her sahâbînin kendi bağlantısı vardır, örneğin `#yer=isfahan` ya da `#s=28`. Bu bağlantılar dipnotta kullanılabilir.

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

### `baglantilar.csv`
| alan | açıklama |
|---|---|
| `sahabi_no`, `sahabi` | sahâbî |
| `yer_id`, `yer` | yer |
| `rol` | `fetih` fetih/komuta · `sefer` sefere katıldı · `vali` valilik/idare · `kadi` kadılık · `sehit` şehit oldu · `vefat` vefat etti · `yerlesti` yerleşti · `kabir` kabri · `liste` yerel tarihteki listede adı geçer · `diger` |
| `yil` | hicrî/mîlâdî yıl (makalede veriliyorsa) |
| `makale_sayfa` | bilginin makaledeki sayfası |
| `not` | makale metninden kısa özet |

### `yerler.geojson`
Yerler ve iki türbe (Şuşter'de Berâ b. Mâlik, Sebzevar'da Ebû Rifâa). Dosya QGIS'e doğrudan yüklenebilir.

## Yöntem

1. Sahâbî–yer eşleşmeleri ve hadis sayıları makalenin ek tablosundan (s. 267-271) alındı. Ek tabloda olmayan bir bağlantı eklenmedi.
2. Her bağlantının rolü, yılı ve notu makalenin metninden çıkarıldı. Metinde açıklaması bulunmayan bağlantının notu boş bırakıldı ya da bu durum belirtildi.
3. Koordinatlar yazarın "İran Coğrafyası Dijital Sahabe Atlası" adlı Google Haritalarım haritasından alındı. Yazarın haritasında olmayan Râmhürmüz için bugünkü şehrin konumu kullanıldı. Fâris ve Hûzistân bölge adı olduğundan haritada nokta olarak gösterilmedi.

## Makaleyle karşılaştırma notları

- **İsfahan:** Makale 22 sahâbî der. Ek tabloda Abdullah b. Büdeyl'in satırında İsfahan iki kez geçer; tekrar sayılmayınca sayı 21 olur.
- **Cürcân:** Makale 16 sahâbî der; ek tabloda Cürcân'la eşleşen 15 farklı ad vardır.
- **Nu'mân b. Mukarrin:** Ek tabloda Cürcân ve Râmhürmüz ile eşleşir. Râmhürmüz makalenin 43 yeri arasında sayılmaz; Cürcân bağlantısı ise metinde açıklanmaz.
- **Erdeşîr-Hurre:** Sonuç bölümünde hem "adı değişen" hem "harabe" yerler arasında sayılır. Bu veri setinde "adı değişmiş" olarak işaretlendi.
- **Makalenin İngilizce atıf satırı (s. 230):** yazar adı yanlışlıkla "Ercan, Yakup" yazılmıştır.

## Lisans

Makale **CC BY-NC 4.0** lisanslıdır. Bu veri seti de aynı lisansla yayımlanır: kaynak gösterilerek ve ticari olmayan amaçla kullanılabilir.

Harita altlıkları: Esri, Maxar, Earthstar Geographics, HERE, Garmin, © OpenStreetMap katkıcıları.
