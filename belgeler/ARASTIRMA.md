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

