# SMSMED Medikal

Bu klasör Türkçe, İngilizce ve Rusça çalışan statik bir tanıtım sitesi içerir. Klasörü bütün olarak saklayın. ZIP dosyası kullanıyorsanız önce dosyaları çıkarın ve ardından `index.html` dosyasını güncel bir tarayıcıda açın. Kurulum veya derleme gerekmez.

## Yayına alma

`index.html`, `urunler.html`, `cnc.html`, `cnc.css`, `style.css`, `experience.css`, `about.css`, `urunler.css`, `fonts.css`, `etkilesim.css`, `assets/` ve `js/` öğelerini aynı dizin yapısıyla web sunucusuna yükleyin. Canlı sitede değişiklik yapılmadı. Mevcut alt sayfalara giden bağlantılar korunacaksa eski adreslerden aşağıdaki bölümlere yönlendirme tanımlanabilir.

| Önceki sayfa | Yeni bölüm |
| --- | --- |
| hakkimizda.html | #hakkimizda |
| ameliyat_masasi.html | #ameliyat-masalari |
| anestezi_cihazi.html | #anestezi-cihazlari |
| lambalar.html | #lambalar |
| Jinekolojik_masa.html | #jinekolojik-masalar |
| veteriner_masasi.html | #veteriner-masalari |
| yedek_parca.html ve anestezi_aksesuar.html | #yedek-parcalar |
| teknik_servis.html | #teknik-servis |
| iletisim.html | #iletisim |

## Açılış ve 360° inceleme

- Ana sayfada gönderdiğiniz sekiz saniyelik `assets/intro.mp4` sessiz oynar. **Atla** veya Esc ile geçebilirsiniz. Bölüm bağlantıları doğrudan açılır. Hareketi azaltma tercihi ve sitedeki duraklatma düğmesi açılışı da devre dışı bırakır.
- Kaydırdığınızda üst menü sağda dairesel bir menüye dönüşür. Fareyi logoya götürün veya dokunun. **Ana sayfa** ile başa dönebilirsiniz. Üst menüde **Ürünler** üzerine geldiğinizde kategorilerin açıklamaları görünür.
- Ana logo ekrandan çıktığında sol üstteki 3B logoya tıklayarak başa dönebilirsiniz. Ürün menüsündeki altı kategoriye uzanan oklar `js/branches.js` içinde çizilir. Fare veya klavye ile bir kategoriye geldiğinizde o kategoriye uzanan ok aydınlanır.
- Logo için sağladığınız PNG, `assets/logo.png` adıyla saklandı. Vektör yolları `index.html` içinde, 3B geometri `js/scene.js` içinde tanımlıdır. Işık izi ve geçişler `js/motion.js` içindedir.
- Ürünler arasında kaydırdığınızda modeller DNA çevresinde döner. Bir modeli sürükleyerek döndürün. Ürüne veya **360° İncele** düğmesine tıklayarak tam ekran görünümü açın.
- Tam ekranda fare tekerleği, iki parmak veya + ve − düğmeleriyle %50 ile %600 arasında yakınlaştırabilirsiniz. Sağ tuşla sürükleyerek veya taşıma düğmesini seçerek görüntüyü kaydırın. Klavyede oklar döndürür, Shift ve oklar taşır, 0 sıfırlar ve Esc kapatır.
- Açılış `js/intro.js`, sarmal `js/dna.js`, inceleme kontrolleri `js/inspect.js` ve ürünlerin yörüngesi `js/scene.js` dosyalarındadır.

## İçerik ve iletişim

- `js/catalog.js` içinde üç dildeki metinler, ürün adları ve broşür eşleştirmeleri bulunur. Kayıt sırasını değiştirirken aynı numaralı görsel ve broşürü de kontrol edin.
- Ürün fotoğrafları `assets/products/`, üreticinin sunduğu 16 broşür `assets/docs/` altındadır. Broşürler özgün dillerinde tutuldu. [EH-5F teknik broşürünün](https://smsmedikal.com.tr/pdf/EH-5F_Ameliyat_masasi.pdf) yerel kopyası da eklendi.
- Katalogdaki 60 ürüne ait 3B modeller, SMSMED'in ürün fotoğrafları ve broşürlerine göre çizildi. Görünmeyen yüzler ve derinlikler tahminidir. Teknik ölçüler için üreticinin belgelerini kullanın. WebGL 2 desteği olmayan tarayıcılarda statik logo ve ürün fotoğrafları gösterilir.
- Ürün geometrileri `js/precision.js`, `js/models.js`, `js/instruments.js` ve `js/accessories.js` dosyalarındadır. Ortak parçalar `js/model-kit.js`, malzemeler `js/precision.js`, kamera ve stüdyo ışığı `js/studio.js` içindedir. `assets/surfaces.js` ve `assets/markings.js` ürün fotoğraflarından alınan baskıları çevrimdışı kullanmak için saklar.
- **Ürünleri incele** ekranı ürün fotoğrafını ve modelini birlikte gösterir. Modeli tıklayarak döndürün, sürükleyerek elle kontrol edin. Okları detay düğmesinden kapatabilirsiniz. Modeller tanıtım amaçlıdır. Üretim veya bakım ölçüleri için kullanmayın.

| Ürün grubu | Model için kullanılan ürün |
| --- | --- |
| Ameliyat masaları | SMSMED EH-5F |
| Anestezi cihazları | Otomatik anestezi cihazı |
| Ameliyat lambaları | SMSMED 300 tavan tipi LED lamba |
| Jinekolojik masalar | 3 fonksiyonlu jinekolojik masa |
| Veteriner masaları | Veteriner röntgen masası |
| Yedek parçalar | Hidrolik masa kumandası |

- İletişim ve teknik servis formları `info@smsmedikal.com.tr` adresine e-posta taslağı açar. Kullanıcı kendi uygulamasından gönderir. Bir sunucuya kayıt yapılmaz. Ürün bilgi talepleri `+90 533 235 14 87` numarası için WhatsApp mesajı hazırlar.
- Telefonlar ve adresler `index.html` ve `js/app.js` içinde yer alır. Yayın öncesinde iletişim bilgilerini, yabancı dildeki ürün adlarını ve temsili modelleri kontrol edin.

## Hakkımızda ve ihracat

- Açıklamalar, sayaçlar ve ülkeler `js/about.js` içinde düzenlenebilir. 100+ satış değeri proje talebinde verilen örnektir. Yayına almadan önce gerçek sayıyı kontrol edin.
- [Natural Earth](https://www.naturalearthdata.com/) kıyı çizgileri world-atlas 2 üzerinden alınmıştır. Küredeki konumlar ülkeleri temsilen seçilmiş şehirlerdir. Bunlar müşterilerin veya teslimat adreslerinin koordinatları değildir.
- Tam ekran incelemeyi kapatınca model varsayılan konumuna döner. Ana sayfada sürüklenen ürünler kısa süre sonra kendiliğinden başlangıç konumuna gelir.

## Kaynaklar

İçerik, fotoğraflar ve broşürler [SMSMED](https://www.smsmedikal.com.tr/index.html) sitesinden alındı. Sayfa geçişleri için [EDL](https://staging17.edl-inc.com/#chiropractic), menü hareketleri için [MBI](https://www.mbidirectmail.com/) referans alındı. Ürün sunumu için [Baykar AKINCI](https://baykartech.com/tr/neler-yapiyoruz/akinci) ve [KIZILELMA](https://baykartech.com/tr/neler-yapiyoruz/kizilelma) sayfaları incelendi. Three.js, Chakra Petch ve Manrope yerel olarak yüklenir. Lisans dosyaları kütüphane ve yazı tiplerinin yanında bulunur.
## Etkileşimler
Üç tasarım örneği ayrı `onizleme` dalındaki `ornekler.html` sayfasında saklanıyor. DNA bölümünde imleci modelin üzerine getirin. Modelden ayrıldığınızda parçalar birleşir. Parçaların konumları ve hareketi temsilidir.

Teknik servis için kullanılan [lehimleme fotoğrafı](https://www.pexels.com/photo/a-wire-being-soldered-on-the-motherboard-6755136/) Tima Miroshnichenko tarafından çekilmiştir. Konum haritası ve yol tarifi internet bağlantısı gerektirir. Tasarım araştırmasında [Taste Skill](https://github.com/leonxlnx/taste-skill) ve [Dribbble](https://dribbble.com/tags/website-template) incelendi.

## Parça görünümü ve CNC

Ana sayfadaki altı üründe fareyi modelin üzerine götürün. Parçalar kendiliğinden ayrılır ve imleç dışarı çıktığında yeniden birleşir. Fare tekerleği sayfayı kaydırır. Yeşil elektronik kartlar örnek çizimlerdir. Modeller servis ve söküm talimatı olarak kullanılmamalıdır. Katalogda her ürünün bilgi oklarını **Detayları gizle** düğmesiyle kapatabilirsiniz.

`#cnc` bölümünde döner kesicinin dairesel kanaldaki hareketi gösterilir. Ürünler ve CNC animasyonu aynı Three.js sahne altyapısını kullanır.

Dijital asistan mesajın konusunu tarayıcı içinde belirler. **WhatsApp’a aktar** düğmesi konu ve mesaj metnini SMSMED’in WhatsApp sohbetinde taslak olarak açar. Gönderimi ziyaretçi tamamlar. Asistanın konu örnekleri ve hedef numara `js/chat.js` dosyasındadır.

### CNC inceleme sayfası

**CNC Çözümlerimiz** bölümünden [CNC inceleme sayfasına](cnc.html) geçebilirsiniz. Dört temsili CNC tezgâhı sürüklenerek döndürülebilir. Gerçek makine bilgileriyle doğrulanana kadar teknik değerler örnek olarak gösterilir.

Süreç başlıkları için Skydef Mühendislik’in [prototip](https://www.skydef.com.tr/hizmetlerimiz/prototip-calismalari/), [hassas imalat](https://www.skydef.com.tr/hizmetlerimiz/hassas-talasli-imalat/), [kalıp](https://www.skydef.com.tr/hizmetlerimiz/kalip-uretimi/), [fikstür](https://www.skydef.com.tr/hizmetlerimiz/motor-montaj-fiksturleri/) ve [ölçüm](https://www.skydef.com.tr/hizmetlerimiz/3d-olcum-hizmeti/) sayfaları incelendi.

[Malzemeler](cnc.html#malzemeler) bölümünde seçilen metalin kullanım bilgileri gösterilir. [Üretim süreci](cnc.html#surec) talep aşamasından teslimata kadar sekiz adımda oynatılır. Hareket azaltma tercihi açıkken adımlar elle seçilebilir.

### Ana sayfa

[Bize yazın](index.html#bize-yazin) formu iletişim bölümünün altında yer alır. Form, ziyaretçinin e-posta uygulamasında bir taslak açar. Mesajı ziyaretçi gönderir.

Ana sayfanın hareketli arka planı, [@bur4q tarafından OpenShaders için hazırlanan](https://openshaders.com/@bur4q) ve proje için sağlanan WebGPU efektinden uyarlandı. `js/grain.js` dosyasında WebGL 2 desteği de bulunur.
