# Bilge: durum
Yeni sohbette önce YALNIZ bu dosyayı oku. Diğerlerini sadece görev gerektirirse aç.

## Kurallar
- Telefon (Samsung Galaxy A16) hedef; Claude ücretsiz plan: küçük adım, az token.
- Dosyalar tek tek verilir (ZIP yok), yükleme yeri ve bağlantısı yazılır.
- Gereksiz dosya açılmaz. Yeni .md yalnız bir konu büyüyünce eklenir.
- Klasör düzeni: ana sayfada yalnız index.html, README.md ve klasörler. Yeni sayfa sayfalar/, belge belgeler/, kod modülü js/ içine.
- Kullanıcıda bilgisayar yok; yükleme adımları telefondan yapılabilecek şekilde yazılır.
- Tek tek aşama: bir adım sun, telefon sonucunu bekle.
- Her aşamadan önce konu derinlemesine araştırılır (ARASTIRMA.md).
- Öneri: [~] sunuldu, kullanıcı telefonda "çalıştı" derse [x].

## Harita
- index.html: modelleme
- sayfalar/iskelet.html: iskelet, poz, kemik boyu, burulma
- belgeler/DURUM.md: bu dosya
- belgeler/YOL.md: aşamalar ve teknik kararlar
- belgeler/ARASTIRMA.md: aşama öncesi araştırma notları

## Görevler
- [~] A1: düz gri model, parmakla Çek/İt/Yumuşat, geri al, UV, GLB, otomatik kayıt
- [~] A2: simetri, düzleştir, eklem bükme testi (alan çökmesi ölçümü)

- [~] A3: kil, sıkıştır, taşı, yoğunlaştır, GLB yükleme

- [~] A4: insan iskeleti (sırada kas, sonra deri)

- [~] H1: eklem kuralları (menteşe ve sınırlar)
- [~] H2: burulma kemikleri (ön kol, üst kol) ve Burulma modu

## Son not
Hedef: iskeletin görünüşü değil, hareket gerçekçiliği.
Sıra: H1 eklem kuralları, H2 burulma kemikleri, H3 deri bağlama, H4 IK, H5 animasyon; kas sonra.
H1 ve H2 sunuldu, telefonda denenmedi (2027-01-01). H3'e H2 denendikten sonra geç.
H2 notu: LeftArmTwist, LeftForeArmTwist (ve sağ) burulmanın yarısını taşır; kayda girmez, her karede hesaplanır. Burulma sınırı ±85°. H3'te deri ağırlıkları bu kemiklere verilecek.
Depo: https://github.com/gb7898945-wq/At-lye
