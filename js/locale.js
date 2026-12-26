// Shared selection for the home page, catalogue, CNC and support widget.
window.smsLocale=(()=>{
  const codes=['tr','en','ru','zh','ar'];
  const current=()=>Math.max(0,codes.indexOf(document.documentElement.lang));
  const content=Object.fromEntries(`split|Parçalara ayır|Explode view|Разобрать|分解视图|تفكيك الأجزاء
join|Birleştir|Reassemble|Собрать|重新组装|إعادة التجميع
local|Yerli üretim|Made in Türkiye|Произведено в Турции|土耳其本土制造|صناعة تركية محلية
localText|Ankara’da mekanik tasarım, elektronik ve yazılımı aynı üretim sürecinde buluşturuyoruz.|In Ankara, we bring mechanical design, electronics and software together on one production line.|В Анкаре мы объединяем механику, электронику и программное обеспечение в одном производстве.|我们在安卡拉将机械设计、电子与软件开发融入同一生产流程。|نجمع في أنقرة بين التصميم الميكانيكي والإلكترونيات والبرمجيات في عملية إنتاج واحدة.
mechanical|Mekanik|Mechanical|Механика|机械工程|الميكانيكا
mechanicalText|Parça tasarımı, CNC işleme ve montaj|Part design, CNC machining and assembly|Разработка деталей, обработка на ЧПУ и сборка|零件设计、数控加工与装配|تصميم القطع وتشغيلها وتجميعها
electronics|Elektronik|Electronics|Электроника|电子工程|الإلكترونيات
electronicsText|Kontrol kartları ve devre onarımı|Control boards and circuit repair|Платы управления и ремонт схем|控制板与电路维修|لوحات التحكم وإصلاح الدوائر
software|Yazılım|Software|ПО|软件开发|البرمجيات
softwareText|Cihaz yazılımı ve kontrol sistemleri|Device software and control systems|ПО для оборудования и системы управления|设备软件与控制系统|برمجيات الأجهزة وأنظمة التحكم
quality|Kalite|Quality|Качество|质量控制|الجودة
qualityText|Ölçüm, montaj kontrolü ve son testler|Measurement, assembly checks and final testing|Измерения, проверка сборки и испытания|测量、装配检查与最终测试|القياس وفحص التجميع والاختبارات النهائية
blog|Blog|Blog|Блог|博客|المدوّنة
tablePost|Ameliyat masası nedir?|What is an operating table?|Что такое операционный стол?|什么是手术台？|ما هي طاولة العمليات؟
lampPost|Tavan tipi ameliyat lambası nasıl çalışır?|How do ceiling-mounted surgical lights work?|Как устроен потолочный хирургический светильник?|吊顶式手术灯如何工作？|كيف يعمل مصباح العمليات السقفي؟
cncPost|Teknik çizimden CNC parçasına|From drawing to machined part|От чертежа до детали|从图纸到数控零件|من الرسم إلى القطعة المصنّعة
tableArticle|Ameliyat masası, hastayı cerrahi işlem sırasında destekleyen ve konumu ayarlanabilen bir platformdur. Tabla, taşıyıcı kolon ve taban birlikte çalışır. Parçalı tablalarda baş, sırt ve bacak bölümleri ayrı ayrı ayarlanabilir.~Yan raylar kol desteği ve benzeri aksesuarları taşır. Bir aksesuarın masaya uyumunu belirleyen iki ayrıntı rayın ölçüsü ve bağlantı klempinin yapısıdır.~Modelleri karşılaştırırken toplam boyun yanında yükseklik aralığını, hareket mekanizmasını ve standart aksesuarları teknik broşürde bulabilirsiniz.|An operating table supports the patient during surgery. Its tabletop, column and base work together. On sectional models the head, back and leg sections can be adjusted individually.~Side rails support accessories such as arm rests. Rail size and clamp geometry determine whether an accessory fits.~Compare the height range, operating mechanism and included accessories in each model’s technical sheet.|Операционный стол поддерживает пациента во время операции. Он состоит из столешницы, колонны и основания. В секционных моделях части стола регулируются отдельно.~На боковых рейках крепятся опоры для рук. Совместимость зависит от профиля рейки и зажима.~В паспорте модели указаны высота, механизм регулировки и комплектация.|手术台在手术过程中承托患者。台面、立柱和底座共同构成支撑结构。分段式台面可分别调节头板、背板和腿板。~侧轨可安装托臂架等附件。附件是否适配取决于侧轨尺寸与夹具结构。~比较型号时可查阅技术资料中的高度范围、调节方式与标准附件。|تدعم طاولة العمليات المريض أثناء الجراحة وتتكون من سطح وعمود وقاعدة. تتيح الطاولات المقسمة ضبط أقسام الرأس والظهر والساقين بشكل مستقل.~تُثبت مساند الذراع على القضبان الجانبية ويحدد مقطع القضيب وتصميم المشبك توافق الملحقات.~يوضح الكتيب الفني مجال الارتفاع وآلية الحركة والملحقات المتوفرة لكل طراز.
lampArticle|Tavan tipi ameliyat lambasında ışık başlığı, tavana sabitlenen mafsallı kollara bağlıdır. Kollar başlığı çalışma alanına taşır. Başlığın açısı ise ışığın yönünü belirler.~Çift başlıklı modellerde iki ayrı yönden aydınlatma sağlanabilir. Mobil modellerde aynı görevi tekerlekli bir taşıyıcı üstlenir ve lamba farklı alanlara taşınabilir.~Teknik özelliklerde lüks (lx) çalışma yüzeyindeki aydınlık düzeyini, kelvin (K) ise ışığın renk sıcaklığını ifade eder.|A ceiling mount carries articulated arms. Moving the arms positions the light head, while tilting the head directs the beam.~Two heads allow light from two directions. A mobile lamp uses a wheeled stand instead of a ceiling mount.~Lux (lx) describes illuminance at the work surface. Kelvin (K) describes the colour temperature of the light.|К потолку крепятся шарнирные рычаги, которые позволяют перемещать светильник и направлять луч.~Два блока дают свет с двух направлений. Передвижные модели устанавливаются на стойке с колёсами.~Освещённость измеряется в люксах (лк), цветовая температура — в кельвинах (К).|吊顶式手术灯通过关节臂悬挂灯头。移动关节臂可改变灯头位置，调整灯头角度可改变照射方向。~双灯头提供两个照射方向。移动式灯具使用带脚轮的支架。~勒克斯 (lx) 表示工作面照度，开尔文 (K) 表示色温。|يتصل رأس المصباح بأذرع مفصلية مثبتة في السقف. تحرك الأذرع الرأس وتحدد زاويته اتجاه الضوء.~يتيح وجود رأسين الإضاءة من اتجاهين، بينما يستند المصباح المتنقل إلى حامل بعجلات.~تقاس الاستضاءة على السطح باللوكس ودرجة حرارة اللون بالكلفن.
cncArticle|Teknik çizimde bir deliğin çapı kadar merkezinin diğer yüzeylere uzaklığı da önemlidir. Bu ölçüler parçanın montaj sırasında nasıl oturacağını belirler.~Malzeme ve toleranslar netleşince takım yolu hazırlanır. Düz yüzeyler ve cepler frezede, dönel yüzeyler tornada işlenebilir. İşlem sonunda ölçüler çizimle karşılaştırılır.|Hole diameter and position both affect assembly. The drawing defines how the part fits.~After material and tolerances are agreed, we plan the tool path. Milling produces faces and pockets. Turning produces cylindrical features. Final dimensions are checked against the drawing.|Диаметр и положение отверстия определяют посадку детали.~После согласования материала и допусков задают траекторию инструмента. Плоскости фрезеруют, цилиндрические поверхности точат. Размеры сверяют с чертежом.|孔径和孔位都会影响装配，图纸明确了零件之间的配合关系。~确定材料和公差后，工程师规划刀具路径。铣削加工平面和型腔，车削加工回转面。最后按图纸核对尺寸。|يحدد قطر الثقب وموقعه مدى توافق القطعة عند التجميع.~بعد تحديد المادة والتفاوتات نخطط لمسار الأداة. تُفرز السطوح والجيوب وتُخرط الأجزاء الأسطوانية، ثم نطابق الأبعاد مع الرسم.`.split('\n').map(line=>{
    const [key,...values]=line.split('|');
    return [key,values];
  }));
  const words=new Map(),phrases=[];
  for(const line of `Hakkımızda|关于我们|من نحن
Ürünler|产品|المنتجات
Teknik Servis|技术服务|الخدمة الفنية
İletişim|联系我们|التواصل
Ana sayfa|首页|الرئيسية
Ürünleri keşfet|探索产品|اكتشف المنتجات
Satış sonrası destek|售后支持|دعم ما بعد البيع
SMSMED MEDİKAL ürünlerinin*|SMSMED MEDİKAL 在交付安装后提供操作培训、定期保养、维修与备件供应。我们及时跟进客户反馈，协助解决问题。|تقدم SMSMED MEDİKAL التدريب بعد التسليم والتركيب والصيانة الدورية والإصلاح وتوريد قطع الغيار، ونتابع طلبات العملاء لحلها بسرعة.
Türkiye’de ve ülke dışında*|我们为土耳其和海外客户提供保养合约、保修服务、安装、设备培训和备件供应。|نوفر عقود الصيانة والإصلاح ضمن الضمان والتركيب والتدريب وتوريد قطع الغيار في تركيا وخارجها.
7/24 Teknik Destek|全天候技术支持|دعم فني على مدار الساعة
CNC Çözümlerimiz|数控加工方案|حلول التصنيع الرقمي
Hassas İşleme|精密加工|التشغيل الدقيق
CNC frezelemede dönen*|数控铣削通过旋转刀具加工平面、沟槽和型腔。车削通过旋转工件加工圆柱面。|في التفريز تدور الأداة لتشكيل السطوح والقنوات، وفي الخراطة تدور القطعة لتشكيل الأسطح الأسطوانية.
Servis talebi oluştur|申请维修|طلب خدمة
Bize ulaşın|联系方式|اتصل بنا
Bize yazın|留言|راسلنا
Konu|主题|الموضوع
Mesajınız|留言内容|رسالتك
Aşağı kaydır|向下滚动|مرّر للأسفل
Devam et|继续|تابع
Başa dön|返回顶部|العودة للأعلى
Animasyonu duraklat|暂停动画|إيقاف الحركة مؤقتًا
Animasyonu oynat|播放动画|تشغيل الحركة
Kapat|关闭|إغلاق
Menü|菜单|القائمة
Dil seçimi|选择语言|اختيار اللغة
Tüm ürünler|全部产品|جميع المنتجات
Ürünleri incele|查看产品|استعرض المنتجات
Ürün veya model ara|搜索产品或型号|ابحث عن منتج أو طراز
Ürün grubu|产品类别|فئة المنتج
Ürün bulunamadı*|未找到产品，请尝试其他名称或型号。|لم نجد منتجًا. جرّب اسمًا أو طرازًا آخر.
Teknik broşür|技术手册|الكتيب الفني
Bilgi iste|咨询产品|طلب معلومات
hakkında bilgi almak istiyorum.|，我想了解这款产品。|أود الحصول على معلومات عنه.
Ad soyad|姓名|الاسم الكامل
Şehir / Ülke|城市 / 国家|المدينة / الدولة
Telefon|电话|الهاتف
E-posta|邮箱|البريد الإلكتروني
Servis talebiniz|服务需求|طلب الخدمة
E-posta taslağı aç|打开邮件草稿|فتح مسودة البريد
Talebiniz e-posta*|申请将在邮件应用中打开，请检查后发送。|سيفتح الطلب في تطبيق البريد، راجعه قبل الإرسال.
E-posta açılmadıysa*|如邮件应用未打开，请复制内容并发送至 info@smsmedikal.com.tr。|إذا لم يفتح التطبيق انسخ النص وأرسله إلى info@smsmedikal.com.tr
İmleci ürünün*|将指针移出产品即可重新组装。|أبعد المؤشر لإعادة التجميع.
Üretim Hattımız|生产线|خط الإنتاج
CNC çözümlerini incele|查看数控加工方案|استكشف حلول التصنيع الرقمي
Yeşil kontrol kartı*|绿色控制板为示意图。|لوحة التحكم الخضراء توضيحية.
Elektronik kart onarımı*|电路板维修与软件支持|إصلاح اللوحات الإلكترونية ودعم البرمجيات
Ürünlerimizle ilgili*|请告诉我们您的产品问题或数控加工项目需求。|شاركنا سؤالك عن المنتجات أو تفاصيل مشروعك.
Yol tarifi al|获取路线|الاتجاهات
360° İncele|360° 查看|عرض 360°
Kaliteli Ürün|优质产品|منتجات عالية الجودة
Yedek Parça|备件|قطع الغيار
7/24 Teknik Servis|全天候服务|خدمة على مدار الساعة
Müşteri Memnuniyeti|客户满意度|رضا العملاء
MEDİKAL|医疗|الطبية
25 yılı aşan*|我们拥有超过25年的行业经验，自成立以来一直生产手术台、麻醉机和蒸汽灭菌器，服务网络覆盖土耳其各地。|نشارككم خبرة تتجاوز 25 عامًا في تصنيع طاولات العمليات وأجهزة التخدير والتعقيم بالبخار، مع شبكة خدمة تغطي تركيا.
Vizyonumuz|愿景|رؤيتنا
Türkiye’de satışı*|在土耳其生产医疗设备并将其出口到世界各地。|تصنيع الأجهزة الطبية محليًا في تركيا وتصديرها إلى أنحاء العالم.
Misyonumuz|使命|رسالتنا
Sağlık sektöründe*|通过技术创新扩大医疗设备的本土生产，减少对进口的依赖，提高客户满意度。|زيادة الإنتاج المحلي والحد من الاعتماد على الواردات ودعم الاقتصاد بالابتكار وتحسين رضا العملاء.
Kalite, zamanında*|品质优良，按时交付，价格合理。|الجودة والتسليم في الموعد والسعر المناسب.
Bunlar firmamızın*|质量与诚信是我们长期发展的基础。感谢您的支持，我们将继续为您服务。|هذه مبادئنا الثابتة، فالجودة والنزاهة أساس استمراريتنا. نشكركم على ثقتكم ونواصل خدمتكم.
İhracat ağımız|出口网络|شبكة التصدير
Ankara’dan dünyaya|从安卡拉走向世界|من أنقرة إلى العالم
Türkiye’de ürettiğimiz*|我们在土耳其制造的设备已出口至以下国家。|صدّرنا أجهزتنا المصنّعة في تركيا إلى الدول التالية.
Yıl deneyim|年经验|عامًا من الخبرة
Ürün satışı|件产品已售|منتج مباع
İhracat ülkesi|个出口市场|دولة تصدير
Ameliyat Masaları|手术台|طاولات العمليات
Anestezi Cihazları|麻醉机|أجهزة التخدير
Ameliyat Lambaları|手术灯|مصابيح العمليات
Jinekolojik Masalar|妇科检查床|طاولات الفحص النسائي
Veteriner Masaları|兽医手术台|الطاولات البيطرية
Yedek Parçalar|备件|قطع الغيار
Ameliyat masası yedek parçaları|手术台备件|قطع غيار طاولات العمليات
Anestezi cihazı yedek parçaları|麻醉机备件|قطع غيار أجهزة التخدير
EH-5F, EM-4F*|比较 EH-5F、EM-4F、通用和骨科手术台。|قارن بين طاولات EH-5F وEM-4F والطاولات العامة وطاولات العظام.
Manuel, otomatik*|查看手动、自动、便携式麻醉机与 CWH-1020 呼吸机。|استعرض أجهزة التخدير اليدوية والآلية والمحمولة وجهاز التنفس CWH-1020.
Tavana monte*|探索吊顶式与移动式 LED 和卤素照明设备。|اكتشف مصابيح LED والهالوجين السقفية والمتحركة.
Üç fonksiyonlu*|查看三功能妇科检查床的设计和技术参数。|تعرّف على مواصفات طاولة الفحص النسائي ثلاثية الوظائف.
Veteriner klinikleri*|了解兽医诊所手术台与X光检查台。|اكتشف طاولات الجراحة والأشعة للعيادات البيطرية.
Ameliyat masaları için*|手术台支架与控制器、麻醉回路及配件。|دعامات ووحدات تحكم لطاولات العمليات ودوائر وملحقات التخدير.
Ürün fotoğrafı|产品照片|صورة المنتج
Etkileşimli 3D model|交互式三维模型|نموذج تفاعلي ثلاثي الأبعاد
Teknik bilgiler|技术参数|المواصفات الفنية
Sürükleyerek döndür|拖动旋转|اسحب للتدوير
360° Döndür|旋转 360°|تدوير 360°
Döndürmek için sürükleyin*|拖动旋转，双指缩放|اسحب للتدوير وقرّب بإصبعين
Sürükleyerek döndürün ·*|拖动旋转，滚轮缩放，右键拖动平移|اسحب للتدوير واستخدم العجلة للتكبير والزر الأيمن للتحريك
Taşı|平移|تحريك
Sıfırla|重置|إعادة ضبط
Nasıl yardımcı olabiliriz?|需要什么帮助？|كيف يمكننا مساعدتك؟
Dijital asistan|数字助手|المساعد الرقمي
Mesajınızı yazın…|请输入留言…|اكتب رسالتك…
Mesajınız WhatsApp*|消息会在 WhatsApp 中作为草稿打开。请勿提供患者信息。|ستفتح رسالتك كمسودة في واتساب. لا تشارك بيانات المرضى.
WhatsApp’a aktar|转至 WhatsApp|متابعة عبر واتساب
WhatsApp’ı aç|打开 WhatsApp|فتح واتساب
İptal|取消|إلغاء
Merhaba, SMSMED*|您好，欢迎来到 SMSMED。有什么可以帮您？|أهلًا بكم في SMSMED، كيف يمكننا مساعدتكم؟
Teknik servis|技术服务|الخدمة الفنية
Yedek parça|备件|قطع الغيار
Ürün bilgisi|产品信息|معلومات المنتج
Genel bilgi|一般咨询|استفسار عام
Irak|伊拉克|العراق
Azerbaycan|阿塞拜疆|أذربيجان
Libya|利比亚|ليبيا
Kıbrıs|塞浦路斯|قبرص
Cezayir|阿尔及利亚|الجزائر
Suudi Arabistan|沙特阿拉伯|السعودية
Suriye|叙利亚|سوريا
Gürcistan|格鲁吉亚|جورجيا
Kazakistan|哈萨克斯坦|كازاخستان
Afganistan|阿富汗|أفغانستان
Katar|卡塔尔|قطر
Nijerya|尼日利亚|نيجيريا
Güney Afrika Cumhuriyeti|南非|جنوب أفريقيا
Kenya|肯尼亚|كينيا
EH-5F Ameliyat Masası|EH-5F 手术台|طاولة عمليات EH-5F
Üniversal Ameliyat Masası|通用手术台|طاولة عمليات عامة
Ortopedik Ameliyat Masası|骨科手术台|طاولة جراحة العظام
EM-4F Ameliyat Masası|EM-4F 手术台|طاولة عمليات EM-4F
Manuel Anestezi Cihazı|手动麻醉机|جهاز تخدير يدوي
Otomatik Anestezi Cihazı|自动麻醉机|جهاز تخدير آلي
Portatif Anestezi Cihazı|便携麻醉机|جهاز تخدير محمول
CWH-1020 Ventilatör|CWH-1020 呼吸机|جهاز تنفس CWH-1020
300 LED Ameliyat Lambası|300 LED 手术灯|مصباح عمليات LED 300
500 LED Ameliyat Lambası|500 LED 手术灯|مصباح عمليات LED 500
700/500 LED Ameliyat Lambası|700／500 LED 手术灯|مصباح عمليات LED 700⁄500
500 Portatif Halojen Lamba|500 移动式卤素灯|مصباح هالوجين متنقل 500
700/500 Halojen Ameliyat Lambası|700／500 卤素手术灯|مصباح عمليات هالوجين 700⁄500
3 Fonksiyonlu Jinekolojik Masa|三功能妇科检查床|طاولة نسائية بثلاث وظائف
Veteriner Cerrahi Masası|兽医手术台|طاولة جراحة بيطرية
Veteriner Röntgen Masası|兽医X光检查台|طاولة أشعة بيطرية
Anestezi Çerçevesi|麻醉屏架|إطار حاجز التخدير
Baş Desteği|头托|مسند الرأس
Çocuk Baş Simidi|儿童头圈|حلقة رأس للأطفال
Diz Desteği|膝托|مسند الركبة
Ayarlı Klemp · 304 Paslanmaz Döküm Kelepçe|可调夹具 · 304不锈钢铸造|مشبك قابل للضبط من فولاذ 304 المصبوب المقاوم للصدأ
El Tutacağı|手柄|مقبض يد
Hidrolik Masa Kumandası|液压床控制器|تحكم بالطاولة الهيدروليكية
Jinekolojik Diz Desteği|妇科膝托|مسند ركبة للفحص النسائي
Kol Desteği|托臂架|مسند الذراع
Lateral Femur Desteği|股骨侧支架|مسند الفخذ الجانبي
Masa Kumandası|手术台手控器|وحدة تحكم بالطاولة
Omuz Desteği|肩托|مسند الكتف
Bacak Pozisyonlandırma Botu|腿部定位靴|حذاء تثبيت الساق
Proktoloji Aksesuar Takımı|肛肠科附件套装|ملحقات جراحة المستقيم
Sabit Mengene|固定夹|مشبك ثابت
Serum Askısı|输液架|حامل المحاليل
El Bağlama Kemeri|腕部固定带|حزام تثبيت المعصم
Yan Destek|侧托|دعامة جانبية
Vücut Kemeri|身体固定带|حزام الجسم
Yetişkin Baş Simidi|成人头圈|حلقة رأس للكبار
Geniş Yan Destek|加宽侧托|دعامة جانبية عريضة
Çocuk Ventilatör Devresi · Tek su tutuculu, 120 cm / 15 mm|儿童呼吸回路 · 单集水杯 120 cm|دائرة تنفس للأطفال بمصيدة واحدة 120 سم
Çocuk Ventilatör Devresi · Çift su tutuculu, 120 cm / 15 mm|儿童呼吸回路 · 双集水杯 120 cm|دائرة تنفس للأطفال بمصيدتين 120 سم
Yetişkin Ventilatör Devresi · Tek su tutuculu, 120 cm / 22 mm|成人呼吸回路 · 单集水杯 120 cm|دائرة تنفس للكبار بمصيدة واحدة 120 سم
Yetişkin Ventilatör Devresi · 105 cm / 22 mm|成人呼吸回路 · 105 cm，22 mm|دائرة تنفس للكبار 105 سم، 22 مم
Yetişkin Hasta Devresi · 105 cm / 22 mm|成人患者回路 · 105 cm，22 mm|دائرة مريض للكبار 105 سم، 22 مم
Absorber Sistem|吸收系统|نظام امتصاص
Anestezi Balonu|麻醉储气囊|كيس التخدير
Anestezi Maskesi|麻醉面罩|قناع تخدير
Batarya|电池|بطارية
D-Lide Flow Sensör|D-Lide 流量传感器|مستشعر تدفق D-Lide
Hasta Devresi Askı Kolu|呼吸回路支撑臂|ذراع دعم الدائرة
Dräger Su Tutucu|Dräger 集水杯|مصيدة مياه Dräger
Mindray Su Tutucu 1|Mindray 集水杯 1|مصيدة مياه Mindray 1
Mindray Su Tutucu 2|Mindray 集水杯 2|مصيدة مياه Mindray 2
Vaporizatör|麻醉蒸发器|مبخر التخدير
Jackson Rees Sistemi|Jackson Rees 系统|نظام جاكسون ريس
Kanister Bakım Kiti|吸收罐维护套件|طقم صيانة الحاوية
Kateter Mount|导管连接管|وصلة القسطرة
Konnektörler|接头|موصلات
Laringoskop Seti|喉镜套装|طقم منظار الحنجرة
Narko Bebek Sistemi|婴儿麻醉系统|نظام تخدير الرضع
Hasta Devresi Su Tutucu|呼吸回路集水杯|مصيدة مياه لدائرة المريض
Ambu Seti|手动复苏器套件|طقم إنعاش يدوي
Parçalı minder|分段床垫|وسادة مقسمة
Tabla|台面|سطح الطاولة
Makaslı mekanizma|剪式升降机构|آلية رفع مقصية
Sırt bölümü|背板|قسم الظهر
Mafsallı kol|关节臂|ذراع مفصلية
Mobil ayak|移动底座|قاعدة متحركة
Lamba başlığı|灯头|رأس المصباح
Vaporizatör|麻醉蒸发器|مبخر التخدير
Rotametre|转子流量计|مقياس التدفق
Kolon|立柱|عمود
Minderle|含床垫|مع الوسادة
Traksiyon seti|牵引套件|طقم الجر
Körük|风箱|منفاخ
7″ TFT ekran|7英寸TFT屏|شاشة TFT مقاس 7 بوصات
Deri döşeme|皮革面料|تنجيد جلدي
Elektrostatik boya|静电喷涂|طلاء كهروستاتيكي
Röntgen tablası|X光台面|سطح الأشعة
El tutacağı|手柄|مقبض يد
Sabit mengene|固定夹|مشبك ثابت
Kol minderi|臂垫|وسادة الذراع
Femur desteği|股骨支架|مسند الفخذ
Bot kayışı|靴带|حزام الحذاء
Taşıyıcı kol|支撑臂|ذراع حامل
Hazne|容器|حاوية
Bağlantı ucu|连接头|طرف التوصيل
Ayarlı klemp|可调夹|مشبك قابل للضبط
Sıkma kolu|夹紧杆|ذراع الشد
Tuş takımı|键盘|لوحة مفاتيح
Spiral kablo|螺旋线|سلك لولبي
Destek kayışı|固定带|حزام دعم
Destek mili|支撑杆|قضيب الدعم
Destek minderi|支撑垫|وسادة الدعم
Sıkma düğmesi|紧固旋钮|مقبض الشد
Vidalı kol|螺杆|ذراع ملولب
Askı kancası|挂钩|خطاف
Sabitleme vidası|固定螺钉|برغي تثبيت
Kavisli minder|弧形垫|وسادة منحنية
Yükseklik|高度|الارتفاع
Minderle yükseklik|含垫高度|الارتفاع مع الوسادة
Taşıma kapasitesi|承重|الحمولة
Lateral eğim|侧倾|الميل الجانبي
Opsiyonel kaydırma|可选平移|انزلاق اختياري
Hareket sistemi|驱动系统|نظام الحركة
Elektrohidrolik|电液驱动|كهروهيدروليكي
Kontrol|控制|التحكم
Kablolu el kumandası|有线手控器|جهاز تحكم يدوي سلكي
Aksesuarlar|附件|ملحقات
Serum askısı ve diz destekleri|输液架与膝托|حامل محاليل ومساند الركبة
Donanım|配置|التجهيزات
Destek|支撑|الدعم
Ayak tutucular|脚托|مساند القدم
Taşıma|运输|النقل
Tekerlekli taşıyıcı|带轮支架|حامل بعجلات
Gaz girişleri|进气口|مداخل الغاز
O₂ · N₂O · Hava|O₂ · N₂O · 空气|O₂ · N₂O · هواء
Giriş basıncı|入口压力|ضغط الدخول
CO₂ absorber|二氧化碳吸收器|ماص ثاني أكسيد الكربون
Çekmece seçenekleri|抽屉配置|خيارات الأدراج
Tasarım|设计|التصميم
Portatif|便携式|محمول
Akış göstergesi|流量指示器|مؤشر التدفق
Taşıyıcı|支架|حامل
Ekran|显示屏|شاشة
Tidal hacim|潮气量|الحجم الجاري
Modlar|模式|الأنماط
Batarya|电池|بطارية
Işık kaynağı|光源|مصدر الضوء
Halojen|卤素|هالوجين
Aydınlık düzeyi|照度|الاستضاءة
Renk sıcaklığı|色温|درجة حرارة اللون
Montaj|安装|التركيب
Tavan|吊顶|سقفي
Uzatılmış boy|延伸长度|الطول الممدد
Ayak uzatması|腿部延伸|تمديد القدم
Gövde|主体|الهيكل
Konum|位置|الوضعية
Trendelenburg / Ters Trendelenburg|头低脚高及反向倾斜|ترندلينبورغ وعكسه
Ayarlanabilir|可调|قابل للتعديل
Opsiyon|选配|خيار
Yanal eğim|侧倾|ميل جانبي
Röntgen|X光|أشعة سينية
Taban|底座|القاعدة
Ürün grubu|产品类别|فئة المنتج
Malzeme|材料|الخامة
304 paslanmaz çelik|304不锈钢|فولاذ 304 مقاوم للصدأ
Uzunluk|长度|الطول
Çap|直径|القطر
Su tutucu|集水杯|مصيدة مياه
Tuş düzeni|按键排列|ترتيب الأزرار
Paslanmaz çelik çubuk|不锈钢杆|قضيب فولاذ مقاوم للصدأ
Dikişsiz poliüretan minder|无缝聚氨酯垫|وسادة بولي يوريثان بلا درزات
Kontrol kumandası|手控器|وحدة التحكم
Paslanmaz çelik yan ray|不锈钢侧轨|قضيب جانبي مقاوم للصدأ
Akış ölçer|流量计|مقياس التدفق
Kontrol ekranı|控制屏|شاشة التحكم
CO₂ absorberi|二氧化碳吸收器|ماص ثاني أكسيد الكربون
Tavan bağlantısı|天花固定座|وصلة السقف
Kontrol paneli|控制面板|لوحة التحكم
LED modülü|LED 模块|وحدة LED
Ayak minderi|脚垫|وسادة القدم
Sırt minderi|背垫|وسادة الظهر
Yükseltme kolonu|升降立柱|عمود الرفع
Tekerlek|脚轮|عجلة
Ayak pedalı|脚踏开关|دواسة
Kontrol tuşları|控制键|أزرار التحكم
Ön panel|前面板|اللوحة الأمامية
Kumanda gövdesi|控制器外壳|هيكل وحدة التحكم
Balon gövdesi|气囊主体|جسم الكيس
Çerçeve kolu|框架臂|ذراع الإطار
Baş minderi|头垫|وسادة الرأس
Diz minderi|膝垫|وسادة الركبة
2 × 5 tuş takımı|2 × 5 键盘|لوحة أزرار 2 × 5
Kablo çıkışı|出线口|مخرج الكابل
Üst minder|上垫|وسادة علوية
Absorber haznesi|吸收罐|حاوية الامتصاص
Maske kenarı|面罩边缘|حافة القناع
Artı kutup|正极|قطب موجب
Batarya gövdesi|电池外壳|هيكل البطارية
Sensör gövdesi|传感器外壳|هيكل المستشعر
Askı bağlantısı|支架接头|وصلة الحامل
Ayar düğmesi|调节钮|مقبض الضبط
Alt gövde|下壳体|الهيكل السفلي
Devre hortumu|回路软管|أنبوب الدائرة
Conta|密封圈|حشية
Izgara|格栅|شبكة
Esnek hortum|软管|أنبوب مرن
T bağlantı|T形接头|وصلة T
Y bağlantı|Y形接头|وصلة Y
Sap|手柄|مقبض
Bıçak|镜片|شفرة
Üst hazne|上容器|حاوية علوية
Su haznesi|集水容器|خزان الماء
İç halka|内圈|حلقة داخلية
Kemer|绑带|حزام
Toka|搭扣|إبزيم
CNC Çözümlerimiz|数控加工方案|حلول التصنيع الرقمي
← Ana sayfa|← 首页|← الرئيسية
Üretim süreci|生产流程|مراحل الإنتاج
İletişim ↗|联系我们 ↗|تواصل معنا ↗
Etkileşimli 3D model|交互式三维模型|نموذج تفاعلي ثلاثي الأبعاد
Videoyu oynat|播放视频|تشغيل الفيديو
Videoyu duraklat|暂停视频|إيقاف الفيديو
İşlem detayı|加工特写|تفاصيل التشغيل
Genel görünüm|全景|العرض الكامل
İşlenen parça alınıyor|取出工件|إخراج القطعة
Yeni parça bağlanıyor|装入毛坯|تثبيت قطعة جديدة
Kaynaklar|来源|المصادر
Çalıştığımız alanlar|服务领域|مجالات عملنا
Savunma|国防|الدفاع
Havacılık|航空|الطيران
Medikal|医疗|القطاع الطبي
Ar-Ge|研发|البحث والتطوير
T01 · Kaba tornalama|T01 · 粗车|T01 · خراطة أولية
T01 → T02 · Taret dönüşü|T01 → T02 · 刀塔换位|T01 → T02 · دوران البرج
T02 · İlk kanal|T02 · 第一道槽|T02 · المجرى الأول
T02 · İkinci kanal|T02 · 第二道槽|T02 · المجرى الثاني
T01 → T02 · Takım değişimi|T01 → T02 · 换刀|T01 → T02 · تغيير الأداة
T01 · Geniş kanal|T01 · 宽槽|T01 · مجرى عريض
T02 · Dar kanal|T02 · 窄槽|T02 · مجرى ضيق
T01 · Dış kanal|T01 · 外槽|T01 · مجرى خارجي
T02 · İç kanal|T02 · 内槽|T02 · مجرى داخلي
Takım geri çekiliyor|退刀|سحب الأداة
Sürükleyerek döndürün. Yakınlaştırmak için + tuşunu kullanın.|拖动旋转，点击 + 放大。|اسحب للتدوير واضغط + للتكبير.
3D görünüm için WebGL 2 gerekir.|三维视图需要 WebGL 2。|يتطلب العرض WebGL 2.
Malzemeler|材料|المواد
İşlediğimiz Malzemeler|加工材料|المواد التي نشغّلها
Talepten teslimata|从询价到交付|من الطلب إلى التسليم
Önceki aşama|上一步|المرحلة السابقة
Sonraki aşama|下一步|المرحلة التالية
Duraklat|暂停|إيقاف مؤقت
Oynat|播放|تشغيل
Aşama|阶段|مرحلة
Projenizi konuşalım ↗|讨论项目 ↗|ناقش مشروعك معنا ↗
Yakınlaştır|放大|تكبير
Uzaklaştır|缩小|تصغير
Görünümü sıfırla|重置视图|إعادة العرض
Döndür|旋转|تدوير
Durdur|停止|إيقاف
Tasarım ve prototip|设计与原型|التصميم والنمذجة
Tasarımda parçanın nereye bağlanacağı, h*|明确安装位置、接触面和公差，通过原型验证装配与间隙。|نحدد موضع التركيب وأسـطح التلامس والتفاوتات ثم نتحقق من التجميع والخلوص باستخدام النموذج.
CNC frezeleme ve tornalama|数控铣削与车削|التفريز والخراطة
Frezelemede dönen kesici düz yüzeyler, k*|铣削用于平面和型腔，车削用于回转面。根据材料和表面要求规划路径。|نستخدم التفريز للأسطح والجيوب والخراطة للقطع الأسطوانية ونختار المسار حسب المادة والتشطيب.
Kalıp ve fikstür|模具与夹具|القوالب والمثبتات
Fikstür, işleme ve ölçüm boyunca parçayı*|夹具在加工和测量时保持基准一致。数字模型用于检查模具配合。|يحافظ المثبت على مرجع القياس أثناء التشغيل ونفحص توافق أجزاء القالب رقميًا.
3D ölçüm ve kalite kontrol|三维测量与质检|القياس ثلاثي الأبعاد والجودة
Deliklerin konumu, yüzeylerin düzlüğü ve*|根据图纸检查孔位、平面度和轴距，并使用三坐标测量机记录偏差。|نفحص مواقع الثقوب واستواء الأسطح والمسافات ونوثق النتائج باستخدام جهاز قياس الإحداثيات.
Talep ve teknik resim|需求与图纸|الطلب والرسم الفني
Parçanın kullanım yerini, adedini ve hed*|请提供用途、数量、交付时间及图纸或三维模型，便于确认关键尺寸。|أرسل الاستخدام والعدد والموعد والرسم أو النموذج لمراجعة الأبعاد الحرجة.
Malzeme ve teklif|选材与报价|المواد وعرض السعر
Malzeme sınıfı, yüzey işlemi ve tolerans*|确定材料、表面处理和公差后，根据批量估算成本与交期。|نحدد المادة والتشطيب والتفاوتات ثم نقدر التكلفة وموعد التسليم حسب الكمية.
Montaj ve son kontrol|装配与终检|التجميع والفحص النهائي
Montaj gereken projelerde parçaları bir *|检查装配、孔位和间隙，并核对图纸及数量。|نفحص التجميع ومحاذاة الثقوب والخلوص ونقارن الأبعاد والكميات بالطلب.
Paketleme ve teslimat|包装与交付|التعبئة والتسليم
İşlenmiş yüzeyleri taşıma sırasında koru*|保护加工表面，按订单包装并随检验文件发货。|نحمي الأسطح ونعبئ القطع وفق الطلب ونشحنها مع وثائق الفحص.
Yatay torna|卧式车床|مخرطة أفقية
Y eksenli torna|Y 轴车床|مخرطة بمحور Y
Dik işleme merkezi|立式加工中心|مركز تشغيل رأسي
5 eksenli işleme merkezi|五轴加工中心|مركز تشغيل بخمسة محاور
CNC Torna|数控车床|مخرطة CNC
CNC Freze|数控铣床|فريزة CNC
Eksenler|轴|المحاور
Azami çap × boy|最大直径 × 长度|أقصى قطر × طول
X / Y / Z hareketi|轴行程|حركة المحاور
İş mili devri|主轴转速|سرعة المغزل
Takım kapasitesi|刀位数|سعة الأدوات
dev/dk|转每分钟|دورة بالدقيقة
Kapıyı kapat|关门|أغلق الباب
Kapıyı aç|开门|افتح الباب
Demir|铁|حديد
Bağlantı plakaları ve taşıyıcı parçalar *|连接板与支撑件根据载荷和使用环境选材，并考虑防腐处理。|نختار مادة ألواح الربط والدعامات وفق الحمل والبيئة ونقيّم الحاجة إلى حماية من التآكل.
Paslanmaz çelik|不锈钢|فولاذ مقاوم للصدأ
Temizlik ve korozyon direncinin önemli o*|适用于对清洁度和耐腐蚀性要求较高的零件。|للقطع التي تتطلب سهولة التنظيف ومقاومة التآكل.
Pirinç|黄铜|نحاس أصفر
Dişli bağlantılarda ve küçük torna parça*|可用于螺纹连接件和小型车削件。|للوصلات الملولبة والقطع الصغيرة المشغلة بالخراطة.
Alüminyum|铝|ألمنيوم
Hafif gövdelerde, bağlantı plakalarında *|适用于轻型机壳、连接板和原型。|للهياكل الخفيفة ولوحات الربط والنماذج الأولية.
Bronz|青铜|برونز
Kılavuz burçlarda ve kaymalı yataklarda *|用于导向套和滑动轴承，按摩擦条件选材。|لجلب التوجيه والمحامل الانزلاقية حسب ظروف الاحتكاك.`.split('\n')){
    const [key,...values]=line.split('|');
    if(key.endsWith('*'))phrases.push([key.slice(0,-1),values]);
    else words.set(key,values);
  }
  function pick(options,index=current()){
    const first=options[0];
    if(Array.isArray(first))return first.map((_,i)=>pick(options.map(o=>o[i]),index));
    if(typeof options[index]==='string')return options[index];
    if(index<3)return first;
    const pair=words.get(first)||phrases.find(([key])=>first.startsWith(key))?.[1];
    return pair?.[index-3]||options[1]||first;
  }
  function apply(index){
    document.documentElement.lang=codes[index];
    document.documentElement.dir=index===4?'rtl':'ltr';
  }
  return {codes,current,content,pick,apply};
})();
