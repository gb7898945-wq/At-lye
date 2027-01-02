# Bilge: durum ve devir metni (2027-01-02)
Yeni sohbette önce YALNIZ bu dosyayı oku. Diğerlerini görev gerektirirse aç.

## Proje
Telefonda çalışan 3B modelleme ve iskelet uygulaması. Tek HTML + three.js 0.160.0 (CDN, importmap).
Ana hedef görünüş değil, hareket gerçekçiliği.
- Depo: https://github.com/gb7898945-wq/At-lye
- Modelleme: https://gb7898945-wq.github.io/At-lye/
- İskelet: https://gb7898945-wq.github.io/At-lye/sayfalar/iskelet.html
- Yükleme (js): https://github.com/gb7898945-wq/At-lye/upload/main/js
- Yükleme (sayfalar): https://github.com/gb7898945-wq/At-lye/upload/main/sayfalar
- Yükleme (belgeler): https://github.com/gb7898945-wq/At-lye/upload/main/belgeler

## Kurallar
- Tüm geliştirmelerde Göktürk dönemi (her dönemi) baz alınır.
- Hedef telefon Samsung Galaxy A16; bölünmüş ekran da kullanılıyor (yaklaşık 384x408).
- Ücretsiz plan: küçük adım, az token, gereksiz dosya açma.
- Dosyalar tek tek verilir (ZIP yok); yükleme yeri ve tıklanır klasör bağlantısı (ana sayfa dahil) ve atölye bağlantısı her teslimde yazılır.
- Kullanıcıda bilgisayar yok; adımlar telefondan yapılacak şekilde yazılır.
- Bir adım sun, telefon sonucunu bekle. Her aşamadan önce araştır.
- [~] sunuldu; kullanıcı "çalıştı / tamam" derse [x].
- Yeni .md yalnız bir konu büyüyünce eklenir.
- Ana sayfada yalnız index.html, README.md ve klasörler: sayfalar/, belgeler/, js/.
- Lisanslı hazır varlık kullanılmaz (beden, ağırlık, kas verisi bizim).

## Harita
- index.html: modelleme (son sohbetlerde test edilmedi)
- sayfalar/iskelet.html: iskelet ve tüm poz araçları
- js/kas.js: kas bağlantıları (başlangıç, ara nokta, bitiş)
- js/alan.js: mesafe alanı araçları (kalca.js ve kafa.js kullanır)
- js/kafa.js: kafatası, alt çene, dişler
- js/kalca.js: leğen ve uyluk kemiği (mesafe alanı + yüzey ağı, açılışta bir kez üretilir)
- js/omuz.js: kürek, köprücük, üst kol başı; kürek dönmesi yalnız görünüş ve kas ucu (pozları değiştirmez)
- js/omurga.js: 24 omur, 12 çift kaburga, göğüs kemiği; kemik dönmesini eğri boyunca paylaşır (kaburga ucu göğüs kemiğini izler)
- js/uclar.js: üst kol, ulna, radius, kaval, baldır kemiği ve diz kapağı (diz bükümünün yarısını izler)
- js/gorunum.js: fildişi renk, girinti gölgesi, güneş ışığı, parça birleştirme
- js/el.js: bilek, tarak ve parmak kemikleri
- js/ayak.js: ayak bileği, tarak ve ayak parmağı kemikleri (2-5. parmakta orta+uç tek eklem)
- js/omur.js: omur biçimleri (atlas, eksen dahil) ve diskler (omurga.js kullanır)
- belgeler/: DURUM.md, YOL.md, ARASTIRMA.md

## iskelet.html kod haritası (aramak için)
- Koordinat: x = figürün solu, y = yukarı, z = önü. Kemik adları Mixamo tarzı (Hips, LeftArm, LeftForeArm...).
- `E`, `K`, `B`, `dinlenme`: kemik listesi, bilgi, three kemikleri, dinlenme konumu
- `burul()`: burulma kemikleri ve döner kemiği (radius)
- Sınırlar: `mentese()` tek eksenli eklem, `aralik()` eksen eksen, `sinirla()` (bilek, omuz `omuzAsim()`), `dizYaz/dizOku` (diz + kaval dönmesi), `kendiEksen()` (ön kol/kaval dönmesi)
- `dondur()`: bir eklemi dünya ekseninde çevirir
- Sürükleme: `tutBasla()`, `surukle()`, `uzuv()` (el/ayak IK), `coz()`, `tasi()` (leğenden beden)
- Sabitleme: `pinler`, `sabitle()`, `zincirCoz()` (genel), `durusAl()`, `pinYenile()`
- Çarpışma: `KAP`, `CIFT`, `gecme()`, `carpmadan()` (her hareket buradan geçer)
- Halkalar: `halkaEksen()`, `halkaGuncelle()`, `halkaBul()`, `halkaCevir()`, `secHalka`
- Pozlar: `HAZIR`, `uzuvKur()`, `govde()`, `bilek()`, `parmaklar()`, `yereKoy()`
- Kayıt (localStorage): 'bilge-iskelet3' (son poz), 'bilge-pozlar' (adlı pozlar)

## Durum
- [x] Parmak sürükleme yönü, doğrudan tutup sürükleme, kamera, el/ayaktan IK, parmak çarpışması, alt çekmece
- [x] Sabitleme: her kemik, istenen sayıda ("📌 Sabitle", sabit kemik mavi, "Hepsini bırak")
- [x] Leğenden tutunca beden taşınır; sabitler ve boştaki ayaklar yerinde kalır
- [x] Döndürme halkaları; halkaya dokun = seç (sarı), boşluktan da döner; "◎ Halkalar" gizler
- [x] Omuz: öne/yana ~180, geri ~57, karşıya ~54, kendi ekseninde ~-105/+115
- [x] Eklem sınırları (derece): dirsek 150; ön kol 80/80; bilek bükme 80, geri 70, yana 20/30; diz 135; kaval (diz bükülüyken) içe 30, dışa 40; kalça 120/30, açma 45, kapama 30, dönme 45; ayak bileği 20/50, içe 35, dışa 15; bel+sırt 90/30/30/30; boyun 45/45/45, dönme 75; parmak 90/100/90; başparmak 55/50/80; ayak parmağı 70/45, uç 50
- [x] Ön kol ve dizde yeşil halka (kendi ekseninde dönme)
- [x] Poz kaydet / yükle / sil; hazır pozlar: taş heykel (bağdaş, kadeh), yay germe ayakta, diz çökerek, atlı okçu. Telefonda çalıştı (2027-01-02).

- [x] Çoklu seçimde döndürme halkaları: en üstteki eklemde durur, açı seçili her kemiğe uygulanır.

## Sıradaki iş
KARAR (2027-01-02, öğleden sonra): iskelet bekliyor, sıra KAS SİSTEMİ. Sıra ve araştırma: ARASTIRMA.md "K2 kas sistemi" (1'den başlandı).
1. [x] Kas uçları yeni kemiklere oturtuldu 2. [x] Sarma yüzeyleri 3. [~] Eksik kaslar: a) [x] ön dişli, eşkenar, kürek kaldırıcı, manşet, büyük yuvarlak b) [x] parmak ve başparmak (zihgir) kasları 4. [x] Biçim: kiriş/karın ayrı, yassı kesit 5. [~] Kas-kas teması (onay bekliyor)
KARAR (2027-01-02): deri durdu. Önce iskelet yeniden yapılacak; sıra önerisi ARASTIRMA.md "İskelet yeniden inceleme" (ONAYLANDI).
1. [x] El 2. [x] Ayak 3. [x] Omurga 4. [x] Kürek ve omuz 5. [x] Göğüs, kol, bacak
6. [~] Yeniden inceleme, sırayla: a) [~] diz bükülünce diz kapağı boşta kalıyordu (düzeltildi, onay bekliyor)
   b) [ ] el tarak kemikleri kısa c) [ ] ayak bileği kemikleri yuvarlak yumru gibi görünüyor d) [ ] kas uçları yeni kemik biçimlerine göre denetlenecek
Not: elde tarak kemikleri kısa (~5 cm; gerçekte ~7 cm). Parmak eklemleri kayıtlı pozlar bozulmasın diye taşınmadı.
Kullanıcı kararı: deriden (H3) önce iskelet görünümü ve sistemi. Ayrıntı: ARASTIRMA.md "İskelet".
1. [x] İ1 Omurga ve göğüs: 24 omur, 12 çift kaburga.
2. [x] İ2 Omuz kuşağı: ayrı kürek, kol 30 dereceyi geçince kendiliğinden döner.
3. İ3 Kemik biçimleri, sırayla: a) [x] leğen + uyluk, b) [x] kafatası, c) [x] diğer kemik uçları + diz kapağı
4. [x] İ4 Görünüm ve hız: fildişi renk, girinti gölgesi, ışık, geometri birleştirme
4b. İ5 Gerçekçi hareket sınırları + hazır pozlar: ASKIDA (kullanıcı talimat verene kadar dokunulmaz)
5. Sonra H3 deri bağlama; el pozları (zihgir, yay kabzası, kadeh) ve kamera kilidi ertelendi.
- H3 için: jeodezik voksel ağırlık; önce LBS + burulma kemikleri ölç, yetmezse DQS. MakeHuman iptal.
- H2 notu: ArmTwist/ForeArmTwist burulmanın yarısını taşır; H3'te deri ağırlıkları bunlara verilecek.
- Fikir (konuşulmadı): yay, kadeh, at gibi Göktürk nesneleri.

- [x] (2027-01-02) Açılış hızı: kemik ağı hesabı hızlandı; kaslar "Kasları ekle" ile gelir. Parmak/bilek kirişleri makara gibi döner, kaslar göğüs kafesine girmez (telefonda çalıştı).

## Bilinen eksikler
- Kürek kayması ve dışa dönmesi yaklaşık değerlerle (gerçek telefonda onay bekliyor); göğüs kafesine temas hesabı yok.
- Kaslar ana kemiklere bağlı: büyük bükümde ara omur ve kaburgalardan biraz ayrılabilir.
- Kas-kas teması yalnız yolu iter, kesit ezilmez; kas-kemik ve çarpışma kaba kapsül hesabı (erken/geç durabilir, kaymaz).
- Kemik boyu ve Burulma modlarında çarpışma denetimi yok.
- Zemin çarpışması yok. Leğen sürüklenince dönmez (çekmece veya halka ile döner).
- Sabit noktalar kaydedilmez. Simetri açıkken hazır poz düzeltilirse diğer taraf aynalanır.
- Telefonda hız ölçülmedi. K1 kas: parmak ve derin omuz kasları eksik.
- Okçuluk pozları genel bilgiyle kuruldu, Göktürk'e özgü belgelenmiş duruş değil.

## Test yöntemi (sahte telefon)
Playwright + Chromium, dokunmatik, 384x730 ve 384x408. `npm i three@0.160.0`, CDN istekleri yerel dosyaya yönlendirilir; yerel http sunucu. Dokunuş: CDP `Input.dispatchTouchEvent` (ilk harekette 12px ver, yoksa uzun basma sayılır). `de('Hazır')` öncesine `window.__t={...}` test kancası eklenir. Küçük ekranda `tap` sayfayı kaydırır; önce `scrollTo(0,0)`. Bu gerçek telefon değildir.

## Kaynaklar
- Eklem açıları: https://goniometer.io/range-of-motion , https://www.physio-pedia.com/Range_of_Motion_Normative_Values (kaval, ayak parmağı ucu, başparmak kökü, köprücük değerleri yaklaşık)
- Göktürk taş heykel duruşu: https://dergipark.org.tr/tr/download/article-file/1724514
- Benzer uygulamalar: https://www.justsketch.me/docs/ , https://apps.apple.com/app/id1141755970 , https://github.com/RainbowCockroach/poser , https://github.com/PoseStudio/PoseStudio/releases/tag/v0.6.1
