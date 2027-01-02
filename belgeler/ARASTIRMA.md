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

## İskelet yeniden inceleme (2027-01-02)
Karar: deri (H3) durdu; iskelet tamam sayılmıyor.

Modelde görülen eksikler (koddan)
- Omurga: her omur silindir + koni + çubuk. Eklem çıkıntıları, omurilik kanalı, diskler, atlas/eksen ayrımı yok.
- Kürek: düz plaka. Ön yüz çukuru ve öne eğim yok. Harekette yukarı dönme ve az geriye eğilme var; dışa dönme ve göğüs üstünde öne/geri kayma yok.
- Köprücük, kaburga: her yeri aynı kalınlıkta boru; kaburga kıkırdağı ayrı değil. Göğüs kemiği 3 kutu.
- El: 8 bilek kemiği yok (tek oval); parmak kemikleri aynı kalıp.
- Ayak: 7 tarak kemiği yok (topukta tek oval); 2-5. ayak parmaklarında 3 yerine 2 parmak kemiği; ayak kemerleri kurulmadı.
- Üst kol başı çapı 38 mm (erkek ort. ~49).

Ölçü ve biçim kaynakları
- Omur boyutları (bel gövde eni ~50 mm; en uzun dikensi çıkıntı T6 ~48 mm, açı ~61°): https://ir.ymlib.yonsei.ac.kr/handle/22282913/115648
- Omur C3-T12 ayrıntılı ölçü: https://pmc.ncbi.nlm.nih.gov/articles/PMC3476578
- Kürek duruşu: öne eğim 10-20°, içe dönüş 30-40°: https://pubs.rsna.org/doi/pdf/10.1148/rg.240097?download=true
- Kürek ön yüzü çukur, diken üstü/altı çukurlar: https://teachmeanatomy.info/upper-limb/bones/scapula/
- Kol kalkarken kürek yukarı döner, geriye eğilir, dışa döner; köprücük yükselir, geri çekilir, döner: https://Www.physio-Pedia.com/Scapula
- El ve ayak kemik listesi: https://www.statpearls.com/point-of-care/17785
- El kemiği boyları: https://pmc.ncbi.nlm.nih.gov/articles/PMC10837299 (erkek tarak: 2. 73, 3. 70, 4. 63, 5. 58 mm)

Sıra (onaylandı; bitince tekrar kontrol)
1. El: 8 bilek kemiği, ayrı biçimli tarak ve parmak kemikleri
2. Ayak: 7 tarak kemiği, kemerler, eksik parmak kemikleri
3. Omurga: omur biçimleri, diskler, atlas/eksen
4. Kürek + köprücük + üst kol başı, kayma hareketi
5. Göğüs kafesi, sonra kol ve bacak gövde eğrileri

## K2 kas sistemi araştırması (2027-01-02)
Mevcut durum (koddan ve ölçümden)
- js/kas.js: 35 kas, iki yanda 70 yol; ara noktalı çizgi, iğ biçimi boru, hacim için 1/√oran kalınlaşma, kapsül itme.
- Sol taraf 70 uçtan 24'ü en yakın kemik köşesine 8 mm'den uzak (kaba ölçüm; karın gibi kirişle bağlananlar doğal olabilir). En büyükler: dış yan karın 43, iliopsoas 24, SCM 21, karın düz 20, omurga doğrultucu 19, trapez üst 18 mm.
- Eksik: ön dişli (serratus), eşkenar (romboid), kürek kaldırıcı, döndürücü manşet (4), parmak ve başparmak kasları.

Bulgular
- Kas yolu: sabit nokta + belli açıda devreye giren ara nokta + eklemle kayan nokta + sarma yüzeyi (küre, silindir, elipsoit): https://opensimconfluence.atlassian.net/wiki/spaces/OpenSim/pages/53090145
- Lif boyu, tüylülük açısı, kesit alanı (bacak, 21 kadavra): https://pmc.ncbi.nlm.nih.gov/articles/PMC2650051
- Bacak modeli verisi: https://pmc.ncbi.nlm.nih.gov/articles/PMC2903973
- Biçim: çizgi üzerinde hafif PBD + örtük yüzey, hacim korunur, kas-kemik ve kas-kas teması: https://users.cs.utah.edu/~ladislav/roussellet18dynamic/roussellet18dynamic.pdf
- Hacim PBD kas (film için; telefonda ağır, kullanılmayacak): https://diglib.eg.org/handle/10.2312/ceig20181146
- Okçulukta çekiş kolunda pazı, yay kolunda yan deltoid ve arka kol daha etkin: https://www.ncbi.nlm.nih.gov/pmc/articles/PMC10426064/
- Usta okçuda çekiş tarafında alt trapez küreği sabitler: https://doi.org/10.23736/s0022-4707.17.07826-4
- Başparmak çekişi (zihgir) için kas ölçümü bu aramada bulunmadı.

Önerilen sıra (onay bekliyor)
1. Uçları yeni kemik biçimlerine oturtmak
2. Sarma yüzeyleri: omuz, dirsek, kalça, diz
3. Eksik kaslar (önce okçuluk: ön dişli, romboid, manşet)
4. Biçim: kiriş ve kas karnı ayrı, geniş kas yelpaze, yassı kesit
5. Kas-kas teması (telefon hızı ölçülerek)

