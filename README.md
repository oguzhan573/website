# SMSMED Medikal

Bu klasör Türkçe, İngilizce, Rusça, Çince, Arapça, Fransızca, Almanca ve İspanyolca çalışan statik bir tanıtım sitesi içerir. Klasörü bütün olarak saklayın. ZIP dosyası kullanıyorsanız önce dosyaları çıkarın ve ardından `index.html` dosyasını güncel bir tarayıcıda açın. Kurulum veya derleme gerekmez.

## Yayına alma

`index.html`, `urunler.html`, `cnc.html`, `kaynaklar.html`, `urun/`, `sitemap.xml`, `lab.css`, `cnc.css`, `style.css`, `experience.css`, `about.css`, `urunler.css`, `fonts.css`, `etkilesim.css`, `chat.css`, `theatre.css`, `desk.css`, `showcase.css`, `assets/` ve `js/` öğelerini aynı dizin yapısıyla web sunucusuna yükleyin. Canlı sitede değişiklik yapılmadı. Mevcut alt sayfalara giden bağlantılar korunacaksa eski adreslerden aşağıdaki bölümlere yönlendirme tanımlanabilir.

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

## Ürün inceleme ve karşılaştırma

- Yerel önizleme için `node preview.cjs` çalıştırılıp [ana sayfa](http://127.0.0.1:4323/) açılabilir. Site statik dosyalarla çalışır.
- Katalog veya sayfa şablonu değişince proje kökünde `node build-products.cjs` ile 60 ürün sayfasını ve site haritasını güncelleyin. Varsayılan alan adı `https://www.smsmedikal.com.tr` olarak tanımlıdır. Başka bir alan adına kurulumda `SITE_ORIGIN` ortam değişkenini ayarlayın.
- İki ürünün görünümü Karşılaştır penceresinde birlikte döner. Mavi satırlar farklı veya yalnızca bir ürün için mevcut bilgileri gösterir. Çizgi, veri bulunmadığını belirtir.
- Teknik föy düğmesi, seçili dildeki ürün adını, fotoğrafını ve katalog bilgilerini tarayıcının yazdırma ekranına taşır. PDF olarak kaydetme tarayıcı üzerinden yapılır. Özgün broşür bağlantıları ayrıca korunur.
- Çalıştır modu ürün işlevlerini temsili olarak gösterir. Parçaların yerleri, iç mekanizmalar, gösterge grafikleri ve hareket mesafeleri üretim, klinik kullanım veya servis talimatı niteliği taşımaz.
- İhracat haritasındaki bayraklar [flag-icons](https://github.com/lipis/flag-icons) projesinden gelir. [Lisans](assets/flags/LICENSE.txt) simgelerle birlikte saklanır.
- Üretim sekmesinde mevcut CNC çekimi temsili olarak kullanılır. Tesise ait görüntüler geldiğinde `js/work.js` içindeki `footage` yolu güncellenebilir.
- Test için `node tests/locale.cjs`, `node tests/rig.cjs`, `node tests/pages.cjs`, `node tests/desk.cjs` ve `node tests/showcase.cjs` komutlarını çalıştırabilirsiniz.

## Sinematik tur ve üretim

- Ürün kartındaki **Sinematik tur** genel görünümden belirli parçalara yaklaşır. Oklar bölümler arasında geçer. Zaman çubuğunu sürükleyerek istediğiniz kareyi inceleyebilirsiniz. Hareketi azaltma tercihi etkinse oynatmayı ziyaretçi başlatır.
- **Karşılaştır** penceresi döndürme, yakınlaştırma, parçaları ayırma ve her iki modelin de desteklediği çalışma hareketlerini eş zamanlı gösterir. **Farkları göster** çizimlerde şekli veya malzemesi farklı olan başlıca parçaları renklendirir. Ölçü ve performans değerlerini teknik tablodan kontrol edin.
- Üretim akışında CNC görüntüsünün ardından elektronik kart, yazılım, montaj ve son kontrol aşamalarını 3D olarak inceleyebilirsiniz.

## Odamda gör

- EH-5F ve Üniversal ameliyat masalarının yatay tabla uzunluğu, genişliği ve minderli en düşük yüksekliği ilgili broşür ölçülerine göre ölçeklendi. Aksesuarlar ve dış sınırlar yaklaşık olarak gösterilir. Yerleşim ve montaj için üretici ölçülerini doğrulayın.
- Telefonla yerinde önizleme için siteyi HTTPS üzerinden yayımlayın. Sunucuda `.glb` dosyaları için `model/gltf-binary`, `.usdz` için `model/vnd.usdz+zip` kullanın. Ürün sayfasının sonuna `#ar` eklenmesi AR penceresini açar. Yerel QR kodu yayımlanan siteyi hedefler.
- Dosyaları yeniden üretmek için proje kökünde önce `npm install --prefix tools/ar`, ardından `node tools/ar/build.mjs` çalıştırın. Bu adımlara yalnızca modeller değişirse ihtiyaç duyulur. Betik geometriyi sadeleştirir, boyutları kontrol eder ve GLB dosyalarını doğrular.

## Teknik belgeler ve projeler

- [Teknik belgeler](urunler.html#belgeler) bölümünde kategori ve model adına göre arama yapılır. Özgün broşürler ve yazdırılabilir teknik föyler ayrı sekmelerdedir.
- Modele ait doğrulanmış ek belgeleri ve yayın izni olan proje fotoğraflarını `js/records.js` örneğine göre tanımlayın. Başlık ve açıklama dizilerinde sekiz dilin sırasını koruyun. Proje kaydı yoksa ihracat haritasının altında galeri görünmez.

## Ürün inceleme ve paylaşım

- Ürün başlığından QR kodunu açabilir, teknik bilgileri ürün sayfasından yazdırabilirsiniz.
- Katalog ve ameliyathane bağlantıları yerel önizlemede `https://www.smsmedikal.com.tr/` adresine yönelir. Yayımlanan sürüm kendi adresini kullanır. QR kodları cihazda [qrcode-generator 2.0.4](assets/lib/qrcode-LICENSE.txt) ile oluşturulur.
- Parça etiketine tıklayın veya dokunun. Yakın plandan dönmek için aynı etiketi veya sıfırlama düğmesini kullanın. Telefonlarda uzaktaki modeller ve gölge haritaları serbest bırakılır. Ekran çözünürlüğü ve ölçülen kare süresi çizim kalitesini belirler.

## Sanal ameliyathane

Ana menüde **Ürünler** ile **Teknik Servis** arasındaki **Sanal ameliyathane** bağlantısını kullanın. Dört masa, üç anestezi cihazı, CWH-1020 ventilatör ve beş lambanın ürün sayfalarında **Sanal ameliyathanede dene** ve **Ürün konfigüratörü** doğrudan ilgili modeli açar.

- Modeli sürükleyerek döndürün, tekerlekle veya iki parmakla yakınlaştırın. Kamera alanına odaklanınca yön tuşları bakış açısını değiştirir ve W/A/S/D sahnede ilerletir. Genel görünüm, masa, anestezi cihazı ve lamba için hazır kamera açıları vardır.
- Açılır listelerden dört ameliyat masası, üç anestezi cihazı veya CWH-1020 ventilatör ve beş lamba arasından seçim yapabilirsiniz. Cihazın açma düğmesi ve ışık şiddeti ayarı bağımsızdır. Masa modeli değiştiğinde aksesuarlar ve masa konumu yeni modelin başlangıç ayarlarına döner.
- Masadaki kumandaya dokunarak öne getirin. Fare, dokunmatik ekran veya klavyede boşluk ya da Enter ile tuşu basılı tutun. Bıraktığınızda hareket durur. Ayak bölümü manuel olduğu için kumandada yer almaz. Kırmızı tuş masayı başlangıç konumuna döndürür. Aynı alanı kullanan el tutacakları ve kol destekleri birbirinin yerini alır.
- Cihaz kumandasında gösterimi açıp kapatabilir, animasyon hızını değiştirebilir ve parçaları yakından inceleyebilirsiniz. Lamba kumandası ışık şiddetini ve kolun açısını değiştirir. Bunlar yalnızca görsel simülasyon ayarlarıdır.
- Anestezi ve lamba konfigüratörlerindeki teklif bağlantısı yalnızca seçilen modeli içerir. Oda görünümünde ise cihazlar ve açık masa aksesuarları birlikte WhatsApp taslağına eklenir. Gönderimi ziyaretçi yapar.
- **Oda düzeni** listesinden Standart, Sağdan erişim veya Mobil ekipman seçildiğinde kamera ilgili alana geçer.
- Paylaşım bağlantısı dil, oda düzeni, cihazlar, aksesuarlar, masa konumu, cihazın açık veya kapalı oluşu, animasyon hızı, ışık düzeyi ve kol konumunu içerir. Önceki sürümün bağlantıları da açılır. Konfigürasyon sunucuya kaydedilmez.
- Oda ve aksesuar yerleşimleri tanıtım amaçlıdır. Gerçek cihaz kontrolü, klinik kullanım talimatı veya doğrulanmış aksesuar uyumluluk listesi değildir.
- `js/room.js` oda geometrisini, `js/theatre.js` kamerayı ve kumandayı yönetir. Aksesuarların bağlantıları `js/precision.js`, hareketler `js/rig.js` içindedir. Testler için `node tests/pages.cjs`, `node tests/locale.cjs` ve `node tests/rig.cjs` çalıştırın.

## Açılış ve 360° inceleme

- Ana sayfada dört saniyeye kısaltılan `assets/intro.mp4` sessiz oynar. **Atla** veya Esc ile geçebilirsiniz. Bölüm bağlantıları doğrudan açılır. Hareketi azaltma tercihi açılışı devre dışı bırakır.
- Kaydırdığınızda üst menü sağda dairesel bir menüye dönüşür. Fareyi logoya götürün veya dokunun. **Ana sayfa** ile başa dönebilirsiniz. Üst menüde **Ürünler** üzerine geldiğinizde kategorilerin açıklamaları görünür.
- Ana logo ekrandan çıktığında sol üstteki 3B logoya tıklayarak başa dönebilirsiniz. Ürün menüsündeki altı kategoriye uzanan oklar `js/branches.js` içinde çizilir. Fare veya klavye ile bir kategoriye geldiğinizde o kategoriye uzanan ok aydınlanır.
- Logo için sağladığınız PNG, `assets/logo.png` adıyla saklandı. Vektör yolları `index.html` içinde, 3B geometri `js/scene.js` içinde tanımlıdır. Işık izi ve geçişler `js/motion.js` içindedir.
- Ürünler arasında kaydırdığınızda modeller DNA çevresinde döner. Bir modeli sürükleyerek döndürün. Ürüne veya **360° İncele** düğmesine tıklayarak tam ekran görünümü açın.
- Tam ekranda fare tekerleği, iki parmak veya + ve − düğmeleriyle %50 ile %600 arasında yakınlaştırabilirsiniz. Sağ tuşla sürükleyerek veya taşıma düğmesini seçerek görüntüyü kaydırın. Klavyede oklar döndürür, Shift ve oklar taşır, 0 sıfırlar ve Esc kapatır.
- Açılış `js/intro.js`, sarmal `js/dna.js`, inceleme kontrolleri `js/inspect.js` ve ürünlerin yörüngesi `js/scene.js` dosyalarındadır.

## İçerik ve iletişim

- `js/catalog.js` içinde Türkçe, İngilizce ve Rusça temel metinler, ürün adları ve broşür eşleştirmeleri bulunur. Diğer beş dilin karşılıkları ve ortak içerikler `js/locale.js` dosyasındadır. Dil seçimi ana sayfada, katalogda, CNC ve kaynaklar sayfalarında saklanır. Çevirileri denetlemek için `node tests/locale.cjs` komutunu çalıştırın. Kayıt sırasını değiştirirken aynı numaralı görsel ve broşürü de kontrol edin.
- Ürün fotoğrafları `assets/products/`, üreticinin sunduğu 16 broşür `assets/docs/` altındadır. Broşürler özgün dillerinde tutuldu. [EH-5F teknik broşürünün](https://smsmedikal.com.tr/pdf/EH-5F_Ameliyat_masasi.pdf) yerel kopyası da eklendi.
- Teknik bilgi satırları ve sekiz dildeki terimler `js/specs.js` dosyasındadır. Kaynak eşleştirmesinde 13 PDF ve 3 PNG kullanılır. Üç broşür sadece görsel içerir. Ayrı broşürü olmayan 44 aksesuar için SMSMED katalog adları ve fotoğrafta görünen parçalar esas alınır. 300 LED broşüründe LED ömrü tanıtım metninde 50.000, teknik tabloda 60.000 saat olarak verildiği için iki değer ayrı gösterilir. Değişikliklerden sonra `node build-products.cjs` ile statik verileri güncelleyin.
- Katalogdaki 60 ürüne ait 3B modeller, SMSMED'in ürün fotoğrafları ve broşürlerine göre çizildi. Görünmeyen yüzler ve derinlikler tahminidir. Teknik ölçüler için üreticinin belgelerini kullanın. WebGL 2 desteği olmayan tarayıcılarda statik logo ve ürün fotoğrafları gösterilir.
- `js/parts.js` parça gruplarının adlarını ve okların model üzerindeki bağlantı noktalarını içerir. Normal görünümde ürün tipine göre iki ila dört önemli parça işaretlenir. Ayrılmış görünümde etiket ve ok gösterilmez. Hareket ve bağlantı kontrolleri için `node tests/rig.cjs` çalıştırın.
- Ürün geometrileri `js/precision.js`, `js/models.js`, `js/instruments.js` ve `js/accessories.js` dosyalarındadır. Ortak parçalar `js/model-kit.js`, malzemeler `js/precision.js`, kamera ve stüdyo ışığı `js/studio.js` içindedir. `assets/surfaces.js` ve `assets/markings.js` ürün fotoğraflarından alınan baskıları çevrimdışı kullanmak için saklar.
- **Ürünleri incele** ekranı ürün fotoğrafını ve modelini birlikte gösterir. Modeli tıklayarak döndürün, sürükleyerek elle kontrol edin. Modeller tanıtım amaçlıdır. Üretim veya bakım ölçüleri için kullanmayın.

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

- Kurumsal menüsü Hakkımızda, Yerli üretim ve Blog bölümlerine gider. Üretim tesisimiz penceresinde beş aşama sırayla aydınlanır. Bir aşamaya dokunarak ayrıntıları okuyabilirsiniz. Ülke seçimi Ankara’dan temsili noktaya kuş uçuşu mesafeyi gösterir. Distribütörlük ve iş ortaklığı formları e-posta taslağı hazırlar.

- Açıklamalar, sayaçlar ve ülkeler `js/about.js` içinde düzenlenebilir. 100+ satış değeri proje talebinde verilen örnektir. Yayına almadan önce gerçek sayıyı kontrol edin.
- [Natural Earth](https://www.naturalearthdata.com/) kıyı çizgileri world-atlas 2 üzerinden alınmıştır. Küredeki konumlar ülkeleri temsilen seçilmiş şehirlerdir. Bunlar müşterilerin veya teslimat adreslerinin koordinatları değildir.
- Tam ekran incelemeyi kapatınca model varsayılan konumuna döner. Ana sayfada sürüklenen ürünler kısa süre sonra kendiliğinden başlangıç konumuna gelir.

## Kaynaklar

İçerik, fotoğraflar ve broşürler [SMSMED](https://www.smsmedikal.com.tr/index.html) sitesinden alındı. Sayfa geçişleri için [EDL](https://staging17.edl-inc.com/#chiropractic), menü hareketleri için [MBI](https://www.mbidirectmail.com/) referans alındı. Ürün sunumu için [Baykar AKINCI](https://baykartech.com/tr/neler-yapiyoruz/akinci) ve [KIZILELMA](https://baykartech.com/tr/neler-yapiyoruz/kizilelma) sayfaları incelendi. Three.js, Chakra Petch ve Manrope yerel olarak yüklenir. Lisans dosyaları kütüphane ve yazı tiplerinin yanında bulunur.
## Etkileşimler
Üç tasarım örneği ayrı `onizleme` dalındaki `ornekler.html` sayfasında saklanıyor. DNA bölümünde imleci modelin üzerine getirin. İmleç yarım saniye model üzerinde durduğunda parçalar ayrılır. Modelden ayrıldığınızda parçalar birleşir. Parçaların konumları ve hareketi temsilidir.

Konum haritası ve yol tarifi internet bağlantısı gerektirir. Tasarım araştırmasında [Taste Skill](https://github.com/leonxlnx/taste-skill) ve [Dribbble](https://dribbble.com/tags/website-template) incelendi.

## Parça görünümü ve CNC

Ana sayfadaki altı üründe fareyi modelin üzerine götürün. Parçalar kendiliğinden ayrılır ve imleç dışarı çıktığında yeniden birleşir. Fare tekerleği sayfayı kaydırır. Ana sayfadaki 360° penceresinde model bütün halde kalır. **Parçalarına ayır** ve desteklenen modellerdeki **Çalıştır** düğmeleri yalnızca ürün inceleme sayfalarındadır. Yeşil elektronik kartlar örnek çizimlerdir. Modeller servis ve söküm talimatı olarak kullanılmamalıdır. Katalogdaki 3D modellerin parça açıklamaları oklarla gösterilir.

`#cnc` bölümünde döner kesicinin dairesel kanaldaki hareketi gösterilir. Ürünler ve CNC animasyonu aynı Three.js sahne altyapısını kullanır. Tezgâhlar ekranda kaldığı sürece kesim, takım değişimi ve yeni parça bağlama işlemlerini tekrarlar.

Sohbet penceresi mesajı, varsa ziyaretçinin seçtiği konu başlığıyla birlikte SMSMED’in WhatsApp sohbetine taslak olarak aktarır. Gönderimi ziyaretçi WhatsApp’ta tamamlar. Hızlı konu seçenekleri ve hedef numara `js/chat.js` dosyasındadır.

### CNC inceleme sayfası

Başlık videosu [Vandurit inserti tarafından çekilen CNC lathe](https://commons.wikimedia.org/wiki/File:CNC_lathe.webm) kaydından hazırlandı. [CC BY 3.0](https://creativecommons.org/licenses/by/3.0/) kapsamında, ses kanalı çıkarılarak MP4'e dönüştürüldü. İlk görüntü aynı çekimden alındı. Video ve görsel, ekran boyutuna göre kırpılır. Sayfa altındaki kaynak ve lisans bağlantılarını yayında koruyun.

“İşlem detayı” düğmesi, 3D sahnede kesici takımın çalıştığı alana yaklaşır. Animasyonlar, torna ve freze işlemlerini açıklayan görsel canlandırmalardır. Kesme hızı ve ilerleme değerleri üretim parametresi olarak kullanılmaz.

**CNC Çözümlerimiz** başlığının altındaki [Üretim Hattımız](cnc.html) bağlantısı dört etkileşimli tezgâh açar. Modelleri sürükleyerek döndürebilir, kapıları açabilir ve + ile yakınlaştırabilirsiniz. Üç boyutlu sahneler `js/machine-models.js` içinde oluşturulur.

Temsili modeller için Haas UK ürün fotoğrafları ve yerleşim çizimleri referans alındı. Teknik değerler aşağıdaki örnek konfigürasyonlara aittir. SMSMED'in kendi makine parkıyla eşleşmesi doğrulanmadı.

| Teknik bilgiler | Kabin ve yerleşim |
| --- | --- |
| [ST-10](https://www.haas.co.uk/lathes/st-10/) | [ST-10/15 çizimi](https://haascnc.com/content/dam/haascnc/pdp_feed/mld/st-10_st-15_mld_12_2024.pdf) |
| [ST-30Y](https://www.haas.co.uk/lathes/st-30y/) | [ST-30/30Y çizimi](https://pub-aem.haascnc.com/content/dam/haascnc/pdp_feed/mld/st-30y_35y_10-2022.pdf) |
| [VF-2](https://www.haas.co.uk/machines/vf-2/) | [VF-2 çizimi](https://legacy-aem.haascnc.com/content/dam/haascnc/pdp_feed/mld/vf-2_mld__1_2023.pdf) |
| 4 eksenli CNC freze | Sabit tabla, X/Y/Z ve döner C ekseni. Marka, model ve kapasite verileri doğrulanana kadar örnek geometri kullanılır. |

Süreç başlıkları için Skydef Mühendislik’in [prototip](https://www.skydef.com.tr/hizmetlerimiz/prototip-calismalari/), [hassas imalat](https://www.skydef.com.tr/hizmetlerimiz/hassas-talasli-imalat/), [kalıp](https://www.skydef.com.tr/hizmetlerimiz/kalip-uretimi/), [fikstür](https://www.skydef.com.tr/hizmetlerimiz/motor-montaj-fiksturleri/) ve [ölçüm](https://www.skydef.com.tr/hizmetlerimiz/3d-olcum-hizmeti/) sayfaları incelendi.

[Üretim süreci](cnc.html#surec) talep aşamasından teslimata kadar sekiz adımda oynatılır. Hareket azaltma tercihi açıkken adımlar elle seçilebilir.

### Ürün gruplarının arka plan videoları

Ürün sayfası yalnızca açık grubun sessiz MP4 videosunu ve önizleme karesini yükler. Dosyalar `assets/films` dizininde yer alır. Hareket azaltma etkinse video elle başlatılabilir. Görüntüler, ürünlerin kullanım ortamlarını gösteren [Pexels lisanslı](https://www.pexels.com/license/) stok çekimlerdir.

| Sayfa | Kaynak |
| --- | --- |
| Tüm ürünler | [Ameliyathane hazırlığı](https://www.pexels.com/video/view-of-a-operation-theater-6288275/) |
| Ameliyat masaları | [Ameliyathane masası, 18–28 sn](https://www.pexels.com/video/point-of-view-of-a-person-walking-in-the-clinic-6998655/) |
| Anestezi cihazları | [Ameliyathanede hasta takibi](https://www.pexels.com/video/medical-equipment-in-the-operating-room-4976486/) |
| Ameliyat lambaları | [Ameliyathane aydınlatması, 31–39 sn](https://www.pexels.com/video/point-of-view-of-a-person-walking-in-the-clinic-6998655/) |
| Jinekolojik masalar | [Ultrason muayenesi](https://www.pexels.com/video/a-pregnant-woman-undergoing-ultrasound-procedure-7088516/) |
| Veteriner masaları | [Veteriner muayenesi](https://www.pexels.com/video/veterinarian-examining-the-dog-on-the-table-6234592/) |
| Yedek parçalar | [Tıbbi cihazın kontrol paneli](https://www.pexels.com/video/close-up-shot-of-a-medical-equipment-6130571/) |

Teknik servis bölümünde [elektronik kart üzerinde çalışan bir teknisyenin fotoğrafı](https://www.pexels.com/photo/technician-soldering-a-circuit-board-in-lab-37426133/) kullanılmıştır.

### Ana sayfa

[Bize yazın](index.html#bize-yazin) formu iletişim bölümünde, haritanın ardından yer alır. Form, ziyaretçinin e-posta uygulamasında bir taslak açar. Mesajı ziyaretçi gönderir.

Ana sayfanın hareketli arka planı, [@bur4q tarafından OpenShaders için hazırlanan](https://openshaders.com/@bur4q) ve proje için sağlanan WebGPU efektinden uyarlandı. `js/grain.js` dosyasında WebGL 2 desteği de bulunur.
