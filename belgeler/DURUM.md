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

## Bu sohbette yapılanlar (hepsi iskelet.html)
- [~] Parmak sürükleme ters gidiyordu (küçük kemikte "yakın tutuş" hesabı yönü ters veriyordu). Artık `surukle()` kemik ucunu ekranda parmağın yönüne götürüyor.
- [~] Seçmeden doğrudan tutup sürükleme.
- [~] Kamera tepetaklak olmuyor; iki parmaktan biri kalkınca savrulmuyor.
- [~] El/ayaktan çekince tüm kol/bacak (IK): `uzuv()`. Dirsek/diz kendiliğinden bükülür.
- [~] Çarpışma: `KAP` kapsülleri (gövde, baş, kol, el, bacak, ayak, parmak boğumları), `CIFT`, `gecme()`, `carpmadan()`. Temasta hareket durur.
- [~] Kaydırıcılar altta çekmece: yukarı kaydır aç, aşağı kaydır kapat, dokun değiştir.

Kullanıcı çekmeceli sürümü telefonda açtı (ekran görüntüsü) ve el kemiklerinin iç içe geçtiğini bildirdi. Parmak çarpışması bundan SONRA eklendi; telefonda henüz denenmedi. Hiçbir maddeye "çalıştı" denmedi.

## Sıradaki iş
1. Parmak çarpışmasının telefon sonucunu al (denemeden önce Sıfırla: eski kayıtlı poz iç içe olabilir).
2. El/ayak sabitleme (pin) ve kalçadan tüm bedeni taşıma (ayaklar yerde kalsın).
3. Seçili eklemde döndürme halkaları (içeri/dışarı sorunu).
4. Poz kaydetme, hazır el pozları, kamera kilidi.

## Bilinen eksikler
- Kas-kas teması ve ezilme yok. Kas-kemik çarpışması yaklaşık.
- Çarpışma kaba kapsül hesabı: erken/geç durabilir, kayarak devam etmez, tamamen durur.
- Kemik boyu ve Burulma modlarında çarpışma denetimi yok.
- Telefonda hız ölçülmedi (çarpışma hesabı yavaşlatabilir).
- Dirsek ve diz tek yönde bükülür (bilinçli).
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
