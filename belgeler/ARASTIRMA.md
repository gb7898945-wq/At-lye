# Araştırma notları
Kural: her aşamadan önce o konu araştırılır, sonra kod yazılır.

## H3 deri bağlama (2027-01-01)
Beden
- MakeHuman temel modeli ve hedefleri CC0 (uygulama kodu AGPL, MPFB kodu GPL: kod alınmaz, yalnız varlık).
  https://github.com/threos/makehuman-macos/blob/master/LICENSE.md

Ağırlık (hangi nokta hangi kemiği ne kadar izler)
- Hazır ağırlık dosyası: MPFB ağırlıkları JSON tutar. Lisansı ve kemik eşlemesi henüz doğrulanmadı.
  https://github.com/makehumancommunity/mpfb2
- Jeodezik voksel: delikli veya parçalı modelde de çalışır; eklemler modelin içinde olmalı; yakın parçaları (el ile gövde) karıştırabilir.
  https://help.autodesk.com/cloudhelp/2017/ENU/MayaLT/files/GUID-5EFDB81B-E332-4D6C-B1BB-0B989AD2F2C7.htm
- Isı yayılımı (bone heat): bozuk örgüde hata verebilir. https://arxiv.org/html/2406.00238v2

Bükme yöntemi (genel bilgi, Bilge'de ölçülecek)
- Doğrusal karışım (LBS): three.js'te hazır, hızlı; eklemde büzülür.
- Çift dördey (DQS): hacmi daha iyi korur, şişme yapabilir; özel shader ister; kemik ölçeklemeyi desteklemez.

Karar önerisi (onay bekliyor)
1. MakeHuman bedeni, iskelet bedene oturtulur.
2. Hazır ağırlık (doğrulanırsa); kullanıcının kendi modeli için sonra voksel.
3. Önce LBS + burulma kemikleri, ekran görüntüsüyle ölç; yetmezse DQS.

## K1 kas bağlantıları (2027-01-01)
- Yaygın yöntem (OpenSim): kas, başlangıçtan bitişe en kısa yol; gerekirse ara noktalar ve sarma yüzeyleri.
  https://pmc.ncbi.nlm.nih.gov/articles/PMC4404026
- Geniş kas birden çok yolla gösterilir (büyük kalça, göğüs, deltoid). https://pmc.ncbi.nlm.nih.gov/articles/PMC2903973
- Seçim: ara noktalı çizgi yolu; sarma yüzeyi yok. OpenSim verisi ve kodu alınmadı.
- H3'teki MakeHuman önerisi iptal: lisanslı hazır varlık istenmiyor.

## İskelet görünümü ve sistemi (2027-01-02)
Koddaki durum
- Omur 21 (gerçekte boyun 7, sırt 12, bel 5 = 24); kaburga 10 çift, hepsi Spine2'ye bağlı (alt kaburgalar bel bükümünü izlemiyor).
- Kürek düz üçgen, köprücükle tek parça; kol kalkınca kendiliğinden oynamıyor.
- İskelet 214 ayrı parça (kas hariç).

Omuz ritmi
- Üst kol ile kürek dönmesi toplamda yaklaşık 2:1, açıya göre değişir; ilk 30 derecede kürek az oynar.
  https://pmc.ncbi.nlm.nih.gov/articles/PMC3377910
- Kol kalkarken köprücük: uzun ekseninde ~30 geriye döner, ~15 geri çekilir, genelde <10 yükselir.
  https://pmc.ncbi.nlm.nih.gov/articles/PMC3010321/

Benzer sistem
- SKEL: kürek göğüs kafesi üstünde kayar, omurga eğri olarak modellenir. Araştırma amaçlı; veri ve kod alınmaz, yalnız fikir.
  https://skel.is.tue.mpg.de

Hazır modeller (alınmayacak, yalnız gözle başvuru)
- Z-Anatomy CC BY-SA 4.0: https://github.com/Z-Anatomy/Models-of-human-anatomy
- BodyParts3D CC lisanslı: https://dbarchive.biosciencedbc.jp/en/bodyparts3d/lic.html

Seçim
- Kemik adları ve ana eklemler korunur (kayıtlı pozlar, GLB). Ara omur ve kürek yardımcı düğüm olur, dönmeyi paylaşır.
- Biçimler kendi kodumuzla (profil döndürme, kesit dizme).

## Tüm iskelet: gerçekçi görünüm ve hareket (kapsamlı araştırma, 2027-01)
Ölçüler (modelle karşılaştırma; boy 1.74 m)
- Uyluk .43, kaval .415, ön kol .255 m: Drillis-Contini oranlarına uyuyor (oran sayıları aramada doğrulanamadı, bilinen ders kitabı değerleri). Üst kol .305, oran .324 verir.
- Üst kol başı çapı erkek ort. ~49 mm (modelde 38): https://www.forbes5.pitt.edu/node/405
- Uyluk başı ~42-46 mm, boyun-gövde açısı ~125, anteversiyon ~10:
  https://pmc.ncbi.nlm.nih.gov/articles/PMC7118580/table/T1 ve https://pmc.ncbi.nlm.nih.gov/articles/PMC7000424/table/tbl1
- Leğen girişi erkek: enine 135, ön-arka 125 mm: https://pmc.ncbi.nlm.nih.gov/articles/PMC5768563
- Kürek boyu ~141, eni ~95 mm (modele uyuyor): https://pmc.ncbi.nlm.nih.gov/articles/PMC12478672
- Kafatası (Türkiye, erkek): uzunluk ~182, elmacık genişliği ~133 mm: https://dergipark.org.tr/tr/download/article-file/4875598

Hareket sınırları
- Gövde (göğüs+bel): öne ~85, geriye ~40, yana ~45, dönme ~35: https://learnmuscles.com/blog/2026/02/17/motions-lumbar-spine/
  Modelde üç omurga kemiği 30'ar: her yöne ~90. Geri, yan ve dönme fazla.
- Boyun toplam: öne-arkaya ~120, yana ~80, dönme ~140 (iki yön toplamı); modelde tek yöne ~110 mümkün.
  https://www.sciencedirect.com/topics/agricultural-and-biological-sciences/functional-spinal-unit
- White-Panjabi tek tek omur değerleri güncel ölçümlerle (özellikle göğüste) uyuşmuyor: https://onlinelibrary.wiley.com/doi/full/10.1002/jsp2.70052

Göktürk dönemi
- Göktürklere özgü boy/kemik ölçüsü bulunamadı. Gömü buluntuları (atla gömme) var: https://journals.plos.org/plosone/article?id=10.1371%2Fjournal.pone.0274537
- Atlı yaşam izleri (kalça çukurunun dikey ovalleşmesi, uyluk boynunda ek yüz, güçlü kas yapışma yerleri); Avar (7-8. yy) çalışması: https://czasopisma.uni.lodz.pl/ar/article/download/14148/14118/36138
  Tek başına güvenilir değil: https://par.nsf.gov/servlets/purl/10543082

Yöntem
- Karmaşık biçimler (leğen, kafatası, kemik uçları): mesafe alanı + yumuşak birleştirme + yürüyen küpler, açılışta bir kez. Telefonda süre ölçülecek.
- Görünüm: fildişi renk, köşe renginde hafif leke ve girinti gölgesi, yumuşak ışık. Anlık SSAO telefonda pahalı.
- Hız: kemik başına geometri birleştirme.
