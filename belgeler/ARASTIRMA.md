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
