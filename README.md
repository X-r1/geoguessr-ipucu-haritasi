# GeoGuessr ipucu haritası

Gördüğün ipuçlarını seç, uyan ülkeler dünya haritasında parlasın.

**Aç ve kullan: https://x-r1.github.io/geoguessr-ipucu-haritasi/**

120 ülke ve bölge, 11 ipucu grubu: trafik yönü, orta çizgi, kenar çizgisi, plaka, elektrik direği, yol kenarı dubası, uyarı levhası, viraj oku, dur levhası, alfabe ve Google aracı.

Antrenman ve öğrenme içindir. Dereceli maçta kullanma.

## Çalıştırma

Kurulum yok, yukarıdaki bağlantıdan açılır. Kendi bilgisayarında çalıştırmak için depoyu indir (**Code → Download ZIP**), ZIP’ten çıkar ve `index.html` dosyasını tarayıcıda aç. D3, TopoJSON ve yazı tipi internetten yüklendiği için bağlantı gerekir.

## Nasıl eşleştiriyor?

- Aynı gruptan birden fazla seçenek seçersen **herhangi biri** yeter.
- Farklı gruplardan seçersen ülkenin **hepsine** uyması gerekir.
- Elektrik direği, duba ve viraj oku listeleri eksiktir. Listede olmayan ülke için "verisi yok" yazar.

## Dosyalar

| Dosya | İçerik |
|---|---|
| `index.html` | Sayfa ve stiller |
| `data.js` | Ülkeler ve ipuçları |
| `match.js` | Eşleştirme kuralları |
| `art.js` | İpucu çizimleri |
| `app.js` | Harita ve arayüz |
| `world.js` | Harita verisi |

Yanlış bir ülke görürsen issue açabilir ya da `data.js` içindeki ülke kodlarını düzeltip pull request gönderebilirsin.

## Kaynaklar

- İpuçları: Geomastr, GeoTips ve Wikipedia. Alfabeler, dur levhaları, bazı plakalar ve küçük ülkelerin bir kısmı genel bilgiyle dolduruldu, hata olabilir.
- Harita: [Natural Earth](https://www.naturalearthdata.com/) 1:50m, [world-atlas](https://github.com/topojson/world-atlas) 2.0.2 üzerinden. Lisansı: `LICENSE-world-atlas.txt`.

GeoGuessr ile resmi bir bağlantısı yoktur.
