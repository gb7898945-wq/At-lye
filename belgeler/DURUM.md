# Bilge: durum ve devir metni (2027-01-01)
Yeni sohbette önce YALNIZ bu dosyayı oku. Diğerlerini sadece görev gerektirirse aç.

## Proje
Telefonda çalışan 3B modelleme ve iskelet uygulaması. Tek HTML + three.js 0.160.0.
- Depo: https://github.com/gb7898945-wq/At-lye
- Modelleme: https://gb7898945-wq.github.io/At-lye/
- İskelet: https://gb7898945-wq.github.io/At-lye/sayfalar/iskelet.html
- Yükleme (sayfalar): https://github.com/gb7898945-wq/At-lye/upload/main/sayfalar
- Yükleme (belgeler): https://github.com/gb7898945-wq/At-lye/upload/main/belgeler

## Kurallar
- Hedef telefon Samsung Galaxy A16; kullanıcı bölünmüş ekran da kullanıyor (görünen alan yaklaşık 384x408).
- Claude ücretsiz plan: küçük adım, az token.
- Tüm geliştirmelerde Göktürk dönemi (her dönemi) baz alınır.
- Dosyalar tek tek verilir (ZIP yok), yükleme yeri ve bağlantısı yazılır (ana sayfa dahil).
- Kullanıcıda bilgisayar yok; adımlar telefondan yapılacak şekilde yazılır.
- Bir adım sun, telefon sonucunu bekle. Her aşamadan önce araştır.
- Gereksiz dosya açılmaz. Yeni .md yalnız bir konu büyüyünce eklenir.
- Ana sayfada yalnız index.html, README.md ve klasörler. Sayfa sayfalar/, belge belgeler/, kod js/ içine.
- Lisanslı hazır varlık kullanılmaz (beden, ağırlık, kas verisi bizim).
- [~] sunuldu; kullanıcı telefonda "çalıştı" derse [x].

## Harita
- index.html: modelleme
- sayfalar/iskelet.html: iskelet, poz, IK, çarpışma, çekmece
- js/kas.js: kas bağlantıları (başlangıç, ara nokta, bitiş)
- belgeler/: DURUM.md, YOL.md, ARASTIRMA.md

## Son yapılanlar (hepsi iskelet.html)
- [x] Parmak sürükleme yönü, doğrudan tutup sürükleme, kamera, el/ayaktan IK, parmak çarpışması, alt çekmece (2027-01-01 "çalıştı").
- [x] Sabitleme: her kemik, istenen sayıda. Dokun (ya da basılı tutup çoklu seç) > sol üstte "📌 Sabitle". Sabit kemik mavi. "Hepsini bırak" hepsini kaldırır. Sabit kemiği kendin sürüklersen yeni yeri sabitlenir.
- [x] Kalçadan (leğen) sürükleyince beden taşınır; sabit kemikler yerinde kalır, sabiti olmayan bacağın ayağı yerde tutulur. Yetişemezse hareket durur.
- [~] Döndürme halkaları: tek kemik seçiliyken eklemde halka çıkar (kırmızı, mavi: eğme; yeşil: kendi ekseninde). Dirsek, diz, parmakta tek halka. "◎ Halkalar" gizler. Halkaya dokun = seç (sarı, kalın); seçiliyken boşluktan sürükleyerek de döner, halkaya/boşa tekrar dokun = bırak.
- [~] Omuz sınırı: öne ve yana ~180°, geriye ~57°, karşıya ~54°, kendi ekseninde yaklaşık -105°/+115° (360° dönme kapatıldı).

- [~] Eklem sınırları (derece): dirsek 150; ön kol dönme 80/80; bilek bükme 80, geri 70, yana 20/30; diz 135; diz bükülüyken kaval dönmesi içe 30, dışa 40; kalça öne 120, geri 30, açma 45, kapama 30, dönme 45; ayak bileği 20/50, içe 35, dışa 15; bel+sırt öne 90, geri/yana/dönme 30; boyun öne-arkaya/yana 45, dönme 75; parmak kökü 90 (geri 30), orta 100, uç 90; başparmak 55/50/80; ayak parmağı kökü 70/45, uç 50.
  Kaynak: https://goniometer.io/range-of-motion (AAOS), https://www.physio-pedia.com/Range_of_Motion_Normative_Values . Kaval dönmesi, ayak parmağı ucu, başparmak kökü ve kürek köprücük sınırı bu tablolarda yok (yaklaşık değer).
- [~] Ön kol ve dizde ikinci (yeşil) halka: kendi ekseninde dönme. Döner kemiği (radius) dirsek kemiğinin üstünden döner.

## Sıradaki iş
1. Halka seçme ve omuz sınırının telefon sonucunu al (eski pozda kol takılırsa Sıfırla).
2. Poz kaydetme ve hazır pozlar (Göktürk dönemi: atlı okçu, diz çökerek yay germe gibi; önce araştır).
3. Hazır el pozları (yay çekişi, kabza tutuşu), kamera kilidi.

## Bilinen eksikler
- Kas-kas teması ve ezilme yok. Kas-kemik çarpışması yaklaşık.
- Çarpışma kaba kapsül hesabı: erken/geç durabilir, kayarak devam etmez, tamamen durur.
- Kemik boyu ve Burulma modlarında çarpışma denetimi yok.
- Telefonda hız ölçülmedi (çarpışma hesabı yavaşlatabilir).
- Dirsek ve diz tek yönde bükülür (bilinçli).
- Zemin çarpışması yok: diz veya parmak ucu yerin altına geçebilir.
- Leğen sürükleyerek döndürülmez (çekmecedeki kaydırıcılarla döner).
- Sabit noktalar kaydedilmez; sayfa yenilenince kalkar.
- index.html (modelleme) bu sohbette test edilmedi.
- K1 kas: parmak/ayak parmağı kasları, derin omuz kasları, pazının el çevirmesi eksik.

## Test yöntemi (sahte telefon)
Playwright + Chromium, dokunmatik, 384x730 ve 384x408. three@0.160.0 npm'den kurulup CDN istekleri yerel dosyaya yönlendirildi. Dokunuşlar CDP `Input.dispatchTouchEvent` ile verildi; kemiklerin ekran konumu ve iç içe geçme miktarı sayfaya eklenen test kancasıyla ölçüldü. Bu gerçek telefon değildir.

## Araştırma: benzer uygulamalar
- Magic Poser: sürükle-bırak poz, parmak kontrolü, hazır el pozları, kıvırma kaydırıcıları, renkli döndürme halkaları.
  https://apps.apple.com/app/id1141755970
  https://www.makeuseof.com/magic-poser-how-to-pose-model/
- JustSketchMe: döndürme halkaları, poz ve el pozu kütüphanesi, kamera kilidi. Bir kullanıcı yorumu: kalabalık ekranda yanlış kontrol tepki veriyor.
  https://www.justsketch.me/docs/
  https://apps.apple.com/ca/app/justsketchme/id1543663234
- Açık kaynak: eklem sabitleme https://github.com/PoseStudio/PoseStudio/releases/tag/v0.6.1
- Açık kaynak: el/ayaktan IK, ayak sabitleme, basılı tutunca sıfırla/kopyala https://github.com/RainbowCockroach/poser

## Yol haritası
H1 eklem kuralları, H2 burulma kemikleri, K1 kas bağlantıları (üçü sunuldu, onaylanmadı), H3 deri bağlama, H4 IK (el/ayak kısmı bu sohbette öne alındı), H5 animasyon.
Hedef görünüş değil, hareket gerçekçiliği.
H2 notu: LeftArmTwist, LeftForeArmTwist (ve sağ) burulmanın yarısını taşır, her karede hesaplanır, sınır ±85°. H3'te deri ağırlıkları bu kemiklere verilecek.

## Araştırma: H3 deri (ayrıntı ARASTIRMA.md)
Lisanslı hazır varlık istenmediği için MakeHuman önerisi iptal. Seçenekler: jeodezik voksel ağırlık; önce LBS + burulma kemikleri ölçülür, yetmezse DQS.

## Görevler (eski)
- [~] A1 gri model, Çek/İt/Yumuşat, geri al, UV, GLB, otomatik kayıt
- [~] A2 simetri, düzleştir, bükme testi
- [~] A3 kil, sıkıştır, taşı, yoğunlaştır, GLB yükleme
- [~] A4 insan iskeleti
