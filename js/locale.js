// Shared selection for the home page, catalogue, CNC and support widget.
window.smsLocale=(()=>{
  const codes=['tr','en','ru','zh','ar','fr','de','es'];
  const current=()=>Math.max(0,codes.indexOf(document.documentElement.lang));
  const content=Object.fromEntries(`split|Parçalara ayır|Explode view|Разобрать|分解视图|تفكيك الأجزاء|Vue éclatée|Zerlegen|Desmontar
join|Birleştir|Reassemble|Собрать|重新组装|إعادة التجميع|Réassembler|Zusammenbauen|Montar
local|Yerli üretim|Made in Türkiye|Произведено в Турции|土耳其本土制造|صناعة تركية محلية|Fabrication en Turquie|Fertigung in der Türkei|Fabricación en Turquía
localText|Ankara’da mekanik tasarım, elektronik ve yazılımı aynı üretim sürecinde buluşturuyoruz.|In Ankara, we bring mechanical design, electronics and software together on one production line.|В Анкаре мы объединяем механику, электронику и программное обеспечение в одном производстве.|我们在安卡拉将机械设计、电子与软件开发融入同一生产流程。|نجمع في أنقرة بين التصميم الميكانيكي والإلكترونيات والبرمجيات في عملية إنتاج واحدة.|À Ankara, nous réunissons conception mécanique, électronique et développement logiciel sur un même site de production.|In Ankara verbinden wir mechanische Konstruktion, Elektronik und Softwareentwicklung in einem gemeinsamen Fertigungsprozess.|En Ankara integramos el diseño mecánico, la electrónica y el software en un mismo proceso de fabricación.
mechanical|Mekanik|Mechanical|Механика|机械工程|الميكانيكا|Mécanique|Mechanik|Mecánica
mechanicalText|Parça tasarımı, CNC işleme ve montaj|Part design, CNC machining and assembly|Разработка деталей, обработка на ЧПУ и сборка|零件设计、数控加工与装配|تصميم القطع وتشغيلها وتجميعها|Conception de pièces, usinage CNC et assemblage|Bauteilkonstruktion, CNC-Bearbeitung und Montage|Diseño de piezas, mecanizado CNC y montaje
electronics|Elektronik|Electronics|Электроника|电子工程|الإلكترونيات|Électronique|Elektronik|Electrónica
electronicsText|Kontrol kartları ve devre onarımı|Control boards and circuit repair|Платы управления и ремонт схем|控制板与电路维修|لوحات التحكم وإصلاح الدوائر|Réparation de cartes de commande et de circuits électroniques|Reparatur von Steuerplatinen und Schaltungen|Reparación de placas de control y circuitos
software|Yazılım|Software|ПО|软件开发|البرمجيات|Logiciels|Software|Software
softwareText|Cihaz yazılımı ve kontrol sistemleri|Device software and control systems|ПО для оборудования и системы управления|设备软件与控制系统|برمجيات الأجهزة وأنظمة التحكم|Logiciels embarqués et systèmes de commande|Gerätesoftware und Steuerungssysteme|Software de equipos y sistemas de control
quality|Kalite|Quality|Качество|质量控制|الجودة|Qualité|Qualität|Calidad
qualityText|Ölçüm, montaj kontrolü ve son testler|Measurement, assembly checks and final testing|Измерения, проверка сборки и испытания|测量、装配检查与最终测试|القياس وفحص التجميع والاختبارات النهائية|Mesures, contrôle du montage et essais finaux|Vermessung, Montagekontrolle und Endprüfung|Medición, control de montaje y pruebas finales
blog|Blog|Blog|Блог|博客|المدوّنة|Blog|Blog|Blog
tablePost|Ameliyat masası nedir?|What is an operating table?|Что такое операционный стол?|什么是手术台？|ما هي طاولة العمليات؟|Qu’est-ce qu’une table d’opération ?|Was ist ein Operationstisch?|¿Qué es una mesa de operaciones?
lampPost|Tavan tipi ameliyat lambası nasıl çalışır?|How do ceiling-mounted surgical lights work?|Как устроен потолочный хирургический светильник?|吊顶式手术灯如何工作？|كيف يعمل مصباح العمليات السقفي؟|Comment fonctionne un éclairage opératoire plafonnier ?|Wie funktioniert eine deckenmontierte OP-Leuchte?|¿Cómo funciona una lámpara quirúrgica de techo?
cncPost|Teknik çizimden CNC parçasına|From drawing to machined part|От чертежа до детали|从图纸到数控零件|من الرسم إلى القطعة المصنّعة|Du dessin technique à la pièce usinée|Von der Zeichnung zum CNC-Bauteil|Del plano técnico a la pieza mecanizada
tableArticle|Ameliyat masası, hastayı cerrahi işlem sırasında destekleyen ve konumu ayarlanabilen bir platformdur. Tabla, taşıyıcı kolon ve taban birlikte çalışır. Parçalı tablalarda baş, sırt ve bacak bölümleri ayrı ayrı ayarlanabilir.~Yan raylar kol desteği ve benzeri aksesuarları taşır. Bir aksesuarın masaya uyumunu belirleyen iki ayrıntı rayın ölçüsü ve bağlantı klempinin yapısıdır.~Modelleri karşılaştırırken toplam boyun yanında yükseklik aralığını, hareket mekanizmasını ve standart aksesuarları teknik broşürde bulabilirsiniz.|An operating table supports the patient during surgery. Its tabletop, column and base work together. On sectional models the head, back and leg sections can be adjusted individually.~Side rails support accessories such as arm rests. Rail size and clamp geometry determine whether an accessory fits.~Compare the height range, operating mechanism and included accessories in each model’s technical sheet.|Операционный стол поддерживает пациента во время операции. Он состоит из столешницы, колонны и основания. В секционных моделях части стола регулируются отдельно.~На боковых рейках крепятся опоры для рук. Совместимость зависит от профиля рейки и зажима.~В паспорте модели указаны высота, механизм регулировки и комплектация.|手术台在手术过程中承托患者。台面、立柱和底座共同构成支撑结构。分段式台面可分别调节头板、背板和腿板。~侧轨可安装托臂架等附件。附件是否适配取决于侧轨尺寸与夹具结构。~比较型号时可查阅技术资料中的高度范围、调节方式与标准附件。|تدعم طاولة العمليات المريض أثناء الجراحة وتتكون من سطح وعمود وقاعدة. تتيح الطاولات المقسمة ضبط أقسام الرأس والظهر والساقين بشكل مستقل.~تُثبت مساند الذراع على القضبان الجانبية ويحدد مقطع القضيب وتصميم المشبك توافق الملحقات.~يوضح الكتيب الفني مجال الارتفاع وآلية الحركة والملحقات المتوفرة لكل طراز.|Une table d’opération est une plateforme réglable qui soutient le patient pendant l’intervention. Elle se compose d’un plateau, d’une colonne et d’un socle. Sur un plateau articulé, les sections destinées à la tête, au dos et aux jambes se règlent séparément.~Les rails latéraux accueillent les accessoires, comme les appuis-bras. La compatibilité dépend des dimensions du rail et du type de fixation.~Pour comparer les modèles, consultez la longueur totale, la plage de réglage en hauteur, le mécanisme et les accessoires de série dans la fiche technique.|Ein Operationstisch ist eine verstellbare Plattform, die den Patienten während des Eingriffs trägt. Tischplatte, Säule und Fuß bilden eine Einheit. Bei mehrteiligen Tischplatten lassen sich Kopf-, Rücken- und Beinteil einzeln verstellen.~An den Seitenschienen lässt sich Zubehör wie eine Armauflage befestigen. Ob es passt, hängt vom Schienenprofil und der Befestigungsklemme ab.~Die technischen Datenblätter geben Auskunft über Gesamtlänge, Höhenbereich, Verstellmechanismus und serienmäßiges Zubehör.|Una mesa de operaciones es una plataforma regulable que sostiene al paciente durante la intervención. Consta de tablero, columna y base. En los modelos articulados se pueden ajustar por separado las secciones de la cabeza, la espalda y las piernas.~Los rieles laterales permiten fijar accesorios como los apoyabrazos. La compatibilidad depende de las dimensiones del riel y del tipo de abrazadera.~Para comparar modelos, consulte en la ficha técnica la longitud total, el intervalo de alturas, el mecanismo de ajuste y los accesorios de serie.
lampArticle|Tavan tipi ameliyat lambasında ışık başlığı, tavana sabitlenen mafsallı kollara bağlıdır. Kollar başlığı çalışma alanına taşır. Başlığın açısı ise ışığın yönünü belirler.~Çift başlıklı modellerde iki ayrı yönden aydınlatma sağlanabilir. Mobil modellerde aynı görevi tekerlekli bir taşıyıcı üstlenir ve lamba farklı alanlara taşınabilir.~Teknik özelliklerde lüks (lx) çalışma yüzeyindeki aydınlık düzeyini, kelvin (K) ise ışığın renk sıcaklığını ifade eder.|A ceiling mount carries articulated arms. Moving the arms positions the light head, while tilting the head directs the beam.~Two heads allow light from two directions. A mobile lamp uses a wheeled stand instead of a ceiling mount.~Lux (lx) describes illuminance at the work surface. Kelvin (K) describes the colour temperature of the light.|К потолку крепятся шарнирные рычаги, которые позволяют перемещать светильник и направлять луч.~Два блока дают свет с двух направлений. Передвижные модели устанавливаются на стойке с колёсами.~Освещённость измеряется в люксах (лк), цветовая температура — в кельвинах (К).|吊顶式手术灯通过关节臂悬挂灯头。移动关节臂可改变灯头位置，调整灯头角度可改变照射方向。~双灯头提供两个照射方向。移动式灯具使用带脚轮的支架。~勒克斯 (lx) 表示工作面照度，开尔文 (K) 表示色温。|يتصل رأس المصباح بأذرع مفصلية مثبتة في السقف. تحرك الأذرع الرأس وتحدد زاويته اتجاه الضوء.~يتيح وجود رأسين الإضاءة من اتجاهين، بينما يستند المصباح المتنقل إلى حامل بعجلات.~تقاس الاستضاءة على السطح باللوكس ودرجة حرارة اللون بالكلفن.|La tête d’éclairage est reliée au plafond par des bras articulés. Ils la placent au-dessus du champ opératoire et son inclinaison détermine la direction du faisceau.~Avec deux têtes, la lumière arrive de deux directions. Sur les modèles mobiles, un pied à roulettes remplace la fixation au plafond et permet de déplacer la lampe.~L’éclairement de la surface de travail se mesure en lux (lx) et la température de couleur en kelvins (K).|Gelenkarme verbinden den Leuchtenkopf mit der Decke. Mit den Armen wird der Kopf über dem Arbeitsbereich positioniert. Seine Neigung bestimmt die Lichtrichtung.~Zwei Leuchtenköpfe ermöglichen eine Beleuchtung aus zwei Richtungen. Bei mobilen Modellen ersetzt ein fahrbares Stativ die Deckenhalterung und ermöglicht den Ortswechsel.~Die Beleuchtungsstärke auf der Arbeitsfläche wird in Lux (lx) angegeben, die Farbtemperatur in Kelvin (K).|Los brazos articulados unen el cabezal de la lámpara al techo y permiten situarlo sobre el campo quirúrgico. La inclinación del cabezal determina la dirección del haz.~Los modelos de dos cabezales iluminan desde dos direcciones. En los modelos móviles, un soporte con ruedas sustituye al anclaje de techo y permite trasladar la lámpara.~Los lux (lx) indican la iluminancia de la superficie de trabajo y los kelvin (K), la temperatura de color de la luz.
cncArticle|Teknik çizimde bir deliğin çapı kadar merkezinin diğer yüzeylere uzaklığı da önemlidir. Bu ölçüler parçanın montaj sırasında nasıl oturacağını belirler.~Malzeme ve toleranslar netleşince takım yolu hazırlanır. Düz yüzeyler ve cepler frezede, dönel yüzeyler tornada işlenebilir. İşlem sonunda ölçüler çizimle karşılaştırılır.|Hole diameter and position both affect assembly. The drawing defines how the part fits.~After material and tolerances are agreed, we plan the tool path. Milling produces faces and pockets. Turning produces cylindrical features. Final dimensions are checked against the drawing.|Диаметр и положение отверстия определяют посадку детали.~После согласования материала и допусков задают траекторию инструмента. Плоскости фрезеруют, цилиндрические поверхности точат. Размеры сверяют с чертежом.|孔径和孔位都会影响装配，图纸明确了零件之间的配合关系。~确定材料和公差后，工程师规划刀具路径。铣削加工平面和型腔，车削加工回转面。最后按图纸核对尺寸。|يحدد قطر الثقب وموقعه مدى توافق القطعة عند التجميع.~بعد تحديد المادة والتفاوتات نخطط لمسار الأداة. تُفرز السطوح والجيوب وتُخرط الأجزاء الأسطوانية، ثم نطابق الأبعاد مع الرسم.|Sur un dessin technique, la distance entre le centre d’un trou et les surfaces de référence est aussi importante que son diamètre. Ces cotes déterminent l’ajustement au montage.~Une fois la matière et les tolérances définies, nous préparons les trajectoires d’outil. Le fraisage permet de réaliser les faces planes et les poches, le tournage les surfaces de révolution. Les cotes finales sont contrôlées à partir du dessin.|In der technischen Zeichnung ist der Abstand der Bohrungsmitte zu den Bezugsflächen ebenso wichtig wie der Durchmesser. Diese Maße bestimmen, wie das Bauteil bei der Montage passt.~Sobald Werkstoff und Toleranzen feststehen, planen wir die Werkzeugwege. Ebene Flächen und Taschen werden gefräst, rotationssymmetrische Flächen gedreht. Abschließend vergleichen wir die Maße mit der Zeichnung.|En un plano técnico, la distancia entre el centro de un orificio y las superficies de referencia es tan importante como el diámetro. Estas cotas determinan el ajuste de la pieza durante el montaje.~Una vez definidos el material y las tolerancias, planificamos la trayectoria de la herramienta. Las caras planas y las cavidades se fresan y las superficies de revolución se tornean. Al final se comprueban las dimensiones con el plano.`.split('\n').map(line=>{
    const [key,...values]=line.split('|');
    return [key,values];
  }));
  content.description=[
    'SMSMED ameliyat masaları, anestezi cihazları, ameliyathane lambaları ve yedek parçaları. Ürünleri inceleyin, teknik servis ve satış ekibine ulaşın.',
    'Explore SMSMED operating tables, anaesthesia equipment, surgical lights and spare parts. Contact our service and sales teams.',
    'Операционные столы, наркозные аппараты, светильники и запчасти SMSMED. Изучите каталог и свяжитесь с отделами сервиса и продаж.',
    '了解 SMSMED 手术台、麻醉机、手术灯和备件，联系技术服务与销售团队。',
    'اكتشف طاولات العمليات وأجهزة التخدير والمصابيح الجراحية وقطع الغيار من SMSMED وتواصل مع فريق الخدمة والمبيعات.',
    'Découvrez les tables d’opération, appareils d’anesthésie, lampes opératoires et pièces détachées SMSMED. Contactez nos équipes techniques et commerciales.',
    'Entdecken Sie OP-Tische, Anästhesiegeräte, OP-Leuchten und Ersatzteile von SMSMED. Kontaktieren Sie unseren Service und Vertrieb.',
    'Descubra las mesas de operaciones, equipos de anestesia, lámparas quirúrgicas y repuestos de SMSMED. Contacte con los equipos de servicio técnico y ventas.'
  ];
  const words=new Map(),phrases=[];
  for(const line of `Kurumsal|公司|الشركة|Entreprise|Unternehmen|Empresa
Hakkımızda|关于我们|من نحن|À propos|Über uns|Quiénes somos
Ürünler|产品|المنتجات|Produits|Produkte|Productos
Teknik Servis|技术服务|الخدمة الفنية|Service technique|Technischer Service|Servicio técnico
İletişim|联系我们|التواصل|Contact|Kontakt|Contacto
Ana sayfa|首页|الرئيسية|Accueil|Startseite|Inicio
Ürünleri keşfet|探索产品|اكتشف المنتجات|Découvrir les produits|Produkte entdecken|Descubrir productos
Satış sonrası destek|售后支持|دعم ما بعد البيع|Service après-vente|Kundendienst|Servicio posventa
SMSMED MEDİKAL ürünlerinin*|SMSMED MEDİKAL 在交付安装后提供操作培训、定期保养、维修与备件供应。我们及时跟进客户反馈，协助解决问题。|تقدم SMSMED MEDİKAL التدريب بعد التسليم والتركيب والصيانة الدورية والإصلاح وتوريد قطع الغيار، ونتابع طلبات العملاء لحلها بسرعة.|Après la livraison et l’installation de ses équipements, SMSMED MEDİKAL assure la formation des utilisateurs, l’entretien périodique, les réparations et la fourniture de pièces de rechange. Notre équipe traite chaque réclamation avec soin et s’attache à la résoudre rapidement.|Nach Lieferung und Montage bietet SMSMED MEDİKAL Anwenderschulungen, regelmäßige Wartung, Reparaturen und Ersatzteilversorgung an. Wir bearbeiten die Anliegen unserer Kunden sorgfältig und sorgen für eine schnelle Lösung bei Reklamationen.|Tras la entrega e instalación de los equipos, SMSMED MEDİKAL ofrece formación a los usuarios, mantenimiento periódico, reparaciones y suministro de repuestos. Atendemos cada reclamación con cuidado y trabajamos para resolverla con rapidez.
Türkiye’de ve ülke dışında*|我们为土耳其和海外客户提供保养合约、保修服务、安装、设备培训和备件供应。|نوفر عقود الصيانة والإصلاح ضمن الضمان والتركيب والتدريب وتوريد قطع الغيار في تركيا وخارجها.|Pour les dispositifs médicaux que nous représentons et installons en Turquie et à l’étranger, nous proposons des contrats de maintenance, l’entretien et la réparation sous garantie, l’installation, la formation et la fourniture de pièces détachées.|Für die von uns in der Türkei und im Ausland vertriebenen und installierten Medizinprodukte bieten wir Wartungsverträge, Wartung und Reparatur im Rahmen der Garantie, Installation, Geräteschulungen und Ersatzteile an.|Para los dispositivos médicos que representamos e instalamos en Turquía y en el extranjero ofrecemos contratos de mantenimiento, mantenimiento y reparación en garantía, instalación, formación y suministro de repuestos.
7/24 Teknik Destek|全天候技术支持|دعم فني على مدار الساعة|Assistance technique 24 h/24 et 7 j/7|Technischer Support rund um die Uhr|Asistencia técnica 24/7
CNC Çözümlerimiz|数控加工方案|حلول التصنيع الرقمي|Solutions CNC|CNC-Lösungen|Soluciones CNC
Hassas İşleme|精密加工|التشغيل الدقيق|Usinage de précision|Präzisionsbearbeitung|Mecanizado de precisión
Dört eksenli Frontier VMC 65*|探索四轴 Frontier VMC 65 的加工过程，360° 查看两台数控车床和两台立式加工中心。|استكشف طريقة العمل على ماكينة Frontier VMC 65 رباعية المحاور وشاهد مخرطتين ومركزي تشغيل رأسيين بزاوية 360 درجة.|Découvrez l’usinage sur le Frontier VMC 65 à quatre axes. Explorez nos deux tours CNC et nos deux centres verticaux à 360°.|Entdecken Sie die Bearbeitung mit der vierachsigen Frontier VMC 65. Betrachten Sie unsere zwei CNC-Drehmaschinen und zwei vertikalen Bearbeitungszentren in 360°.|Descubra el mecanizado en el Frontier VMC 65 de cuatro ejes. Explore en 360° los dos tornos CNC y los dos centros de mecanizado verticales.
Servis talebi oluştur|申请维修|طلب خدمة|Demander une intervention|Service anfordern|Solicitar servicio
Bize ulaşın|联系方式|اتصل بنا|Nous contacter|Kontakt aufnehmen|Contáctenos
Bize yazın|留言|راسلنا|Écrivez-nous|Schreiben Sie uns|Escríbanos
Konu|主题|الموضوع|Objet|Betreff|Asunto
Mesajınız|留言内容|رسالتك|Votre message|Ihre Nachricht|Su mensaje
Aşağı kaydır|向下滚动|مرّر للأسفل|Défiler vers le bas|Nach unten scrollen|Desplazar hacia abajo
Devam et|继续|تابع|Continuer|Weiter|Continuar
Başa dön|返回顶部|العودة للأعلى|Retour en haut|Nach oben|Volver arriba
Animasyonu duraklat|暂停动画|إيقاف الحركة مؤقتًا|Suspendre l’animation|Animation anhalten|Pausar animación
Animasyonu oynat|播放动画|تشغيل الحركة|Lire l’animation|Animation starten|Reproducir animación
Kapat|关闭|إغلاق|Fermer|Schließen|Cerrar
Menü|菜单|القائمة|Menu|Menü|Menú
Dil seçimi|选择语言|اختيار اللغة|Langue|Sprache|Idioma
Tüm ürünler|全部产品|جميع المنتجات|Tous les produits|Alle Produkte|Todos los productos
Ürünleri incele|查看产品|استعرض المنتجات|Voir les produits|Produkte ansehen|Ver productos
Ürün veya model ara|搜索产品或型号|ابحث عن منتج أو طراز|Produit ou modèle|Produkt oder Modell|Producto o modelo
Ürün grubu|产品类别|فئة المنتج|Catégorie|Produktgruppe|Categoría
Ürün bulunamadı*|未找到产品，请尝试其他名称或型号。|لم نجد منتجًا. جرّب اسمًا أو طرازًا آخر.|Aucun produit trouvé. Essayez un autre nom ou modèle.|Kein Produkt gefunden. Versuchen Sie einen anderen Namen oder ein anderes Modell.|No se encontraron productos. Pruebe con otro nombre o modelo.
Teknik broşür|技术手册|الكتيب الفني|Fiche technique|Datenblatt|Ficha técnica
Bilgi iste|咨询产品|طلب معلومات|Demander des informations|Anfrage senden|Solicitar información
hakkında bilgi almak istiyorum.|，我想了解这款产品。|أود الحصول على معلومات عنه.|Je souhaite obtenir des informations sur ce produit.|Ich hätte gern weitere Informationen zu diesem Produkt.|Me gustaría recibir información sobre este producto.
Ad soyad|姓名|الاسم الكامل|Nom et prénom|Vor- und Nachname|Nombre y apellidos
Şehir / Ülke|城市 / 国家|المدينة / الدولة|Ville / Pays|Stadt / Land|Ciudad / País
Telefon|电话|الهاتف|Téléphone|Telefon|Teléfono
E-posta|邮箱|البريد الإلكتروني|E-mail|E-Mail|Correo electrónico
Servis talebiniz|服务需求|طلب الخدمة|Votre demande d’intervention|Ihre Serviceanfrage|Su solicitud de servicio
E-posta taslağı aç|打开邮件草稿|فتح مسودة البريد|Ouvrir le brouillon|E-Mail-Entwurf öffnen|Abrir borrador de correo
Talebiniz e-posta*|申请将在邮件应用中打开，请检查后发送。|سيفتح الطلب في تطبيق البريد، راجعه قبل الإرسال.|Votre demande s’ouvrira dans votre messagerie. Vérifiez les informations avant l’envoi.|Die Anfrage öffnet sich in Ihrem E-Mail-Programm. Prüfen Sie die Angaben vor dem Versand.|La solicitud se abrirá en su aplicación de correo. Puede revisar los datos antes de enviarla.
E-posta açılmadıysa*|如邮件应用未打开，请复制内容并发送至 info@smsmedikal.com.tr。|إذا لم يفتح التطبيق انسخ النص وأرسله إلى info@smsmedikal.com.tr|Si votre messagerie ne s’ouvre pas, copiez le texte et envoyez-le à info@smsmedikal.com.tr.|Falls sich Ihr E-Mail-Programm nicht öffnet, kopieren Sie den Text und senden Sie ihn an info@smsmedikal.com.tr.|Si no se abre su aplicación de correo, copie el texto y envíelo a info@smsmedikal.com.tr.
İmleci ürünün*|将指针移出产品即可重新组装。|أبعد المؤشر لإعادة التجميع.|Éloignez le pointeur du produit pour le réassembler.|Bewegen Sie den Mauszeiger vom Produkt weg, um die Teile wieder zusammenzufügen.|Aleje el cursor del producto para volver a montarlo.
Üretim Hattımız|生产线|خط الإنتاج|Notre atelier|Unsere Fertigung|Nuestra planta
CNC çözümlerini incele|查看数控加工方案|استكشف حلول التصنيع الرقمي|Découvrir nos solutions CNC|CNC-Lösungen ansehen|Ver soluciones CNC
Yeşil kontrol kartı*|绿色控制板为示意图。|لوحة التحكم الخضراء توضيحية.|La carte de commande verte est une illustration.|Die grüne Steuerplatine dient der Veranschaulichung.|La placa de control verde es ilustrativa.
Elektronik kart onarımı*|电路板维修与软件支持|إصلاح اللوحات الإلكترونية ودعم البرمجيات|Réparation de cartes électroniques et assistance logicielle|Reparatur von Leiterplatten und Software-Support|Reparación de placas electrónicas y asistencia de software
Ürünlerimizle ilgili*|请告诉我们您的产品问题或数控加工项目需求。|شاركنا سؤالك عن المنتجات أو تفاصيل مشروعك.|Posez-nous vos questions sur nos produits ou présentez-nous votre projet CNC.|Stellen Sie uns Ihre Produktfrage oder beschreiben Sie Ihr CNC-Projekt.|Envíenos sus preguntas sobre nuestros productos o los detalles de su proyecto CNC.
Yol tarifi al|获取路线|الاتجاهات|Itinéraire|Route planen|Cómo llegar
360° İncele|360° 查看|عرض 360°|Vue à 360°|360°-Ansicht|Vista 360°
Kaliteli Ürün|优质产品|منتجات عالية الجودة|Produits de qualité|Qualitätsprodukte|Productos de calidad
Yedek Parça|备件|قطع الغيار|Pièces de rechange|Ersatzteile|Repuestos
7/24 Teknik Servis|全天候服务|خدمة على مدار الساعة|Service technique 24 h/24|Technischer Service rund um die Uhr|Servicio técnico 24/7
Müşteri Memnuniyeti|客户满意度|رضا العملاء|Satisfaction client|Kundenzufriedenheit|Satisfacción del cliente
MEDİKAL|医疗|الطبية|MÉDICAL|MEDIZIN|MEDICAL
25 yılı aşan*|我们拥有超过25年的行业经验，自成立以来一直生产手术台、麻醉机和蒸汽灭菌器，服务网络覆盖土耳其各地。|نشارككم خبرة تتجاوز 25 عامًا في تصنيع طاولات العمليات وأجهزة التخدير والتعقيم بالبخار، مع شبكة خدمة تغطي تركيا.|Depuis plus de 25 ans, nous mettons notre savoir-faire au service de nos clients. Nous fabriquons des tables d’opération, des appareils d’anesthésie et des autoclaves à vapeur depuis la création de notre entreprise. Notre réseau de vente et de service après-vente couvre toute la Turquie.|Seit über 25 Jahren stellen wir unseren Kunden unser Fachwissen zur Verfügung. Seit unserer Gründung fertigen wir Operationstische, Anästhesiegeräte und Dampfautoklaven. Unser Vertriebs- und Servicenetz umfasst die gesamte Türkei.|Ponemos más de 25 años de experiencia al servicio de nuestros clientes. Desde nuestra fundación fabricamos mesas de operaciones, equipos de anestesia y autoclaves de vapor. Nuestra red de venta y posventa cubre toda Turquía.
Vizyonumuz|愿景|رؤيتنا|Notre vision|Unsere Vision|Nuestra visión
Türkiye’de satışı*|在土耳其生产医疗设备并将其出口到世界各地。|تصنيع الأجهزة الطبية محليًا في تركيا وتصديرها إلى أنحاء العالم.|Fabriquer en Turquie les dispositifs médicaux commercialisés et produits dans le pays et les exporter dans le monde entier.|In der Türkei angebotene und vor Ort hergestellte Medizinprodukte selbst fertigen und weltweit exportieren.|Fabricar en Turquía dispositivos médicos de producción y comercialización nacional y exportarlos a todo el mundo.
Misyonumuz|使命|رسالتنا|Notre mission|Unsere Mission|Nuestra misión
Sağlık sektöründe*|通过技术创新扩大医疗设备的本土生产，减少对进口的依赖，提高客户满意度。|زيادة الإنتاج المحلي والحد من الاعتماد على الواردات ودعم الاقتصاد بالابتكار وتحسين رضا العملاء.|Développer la production locale de dispositifs médicaux pour soutenir l’économie nationale et réduire la dépendance aux importations. Notre ouverture à l’innovation nous permet de progresser et de viser la pleine satisfaction de nos clients.|Wir stärken die heimische Wirtschaft durch mehr lokale Produktion in der Medizintechnik und verringern die Abhängigkeit von Importen. Mit Offenheit für Innovationen verbessern wir unsere Arbeit kontinuierlich und streben höchste Kundenzufriedenheit an.|Impulsar la producción nacional en el sector sanitario y la industria médica para contribuir a la economía y reducir la dependencia exterior. La innovación y la mejora continua nos permiten buscar la máxima satisfacción de nuestros clientes.
Kalite, zamanında*|品质优良，按时交付，价格合理。|الجودة والتسليم في الموعد والسعر المناسب.|Qualité, respect des délais et prix justes.|Qualität, Termintreue und faire Preise.|Calidad, entregas puntuales y precios justos.
Bunlar firmamızın*|质量与诚信是我们长期发展的基础。感谢您的支持，我们将继续为您服务。|هذه مبادئنا الثابتة، فالجودة والنزاهة أساس استمراريتنا. نشكركم على ثقتكم ونواصل خدمتكم.|Ces principes guident notre travail. Nous misons sur la qualité et l’intégrité du service pour assurer la continuité de notre production. Merci de votre confiance et de votre soutien. Nous restons à vos côtés aujourd’hui et demain.|Diese Grundsätze prägen unser Unternehmen. Ehrlicher Service und Qualität sind die Grundlage für eine dauerhaft zuverlässige Fertigung. Wir danken Ihnen für Ihr Vertrauen und sind auch in Zukunft für Sie da.|Estos principios guían a nuestra empresa. Creemos que la honestidad en el servicio y la calidad son esenciales para mantener una producción fiable. Agradecemos su confianza y seguiremos a su lado en el futuro.
İhracat ağımız|出口网络|شبكة التصدير|Nos exportations|Unsere Exportmärkte|Nuestra red de exportación
Ankara’dan dünyaya|从安卡拉走向世界|من أنقرة إلى العالم|D’Ankara au monde entier|Von Ankara in die Welt|De Ankara al mundo
Türkiye’de ürettiğimiz*|我们在土耳其制造的设备已出口至以下国家。|صدّرنا أجهزتنا المصنّعة في تركيا إلى الدول التالية.|Nous avons exporté nos équipements fabriqués en Turquie vers les pays suivants.|Unsere in der Türkei gefertigten Geräte haben wir in folgende Länder exportiert.|Hemos exportado nuestros equipos fabricados en Turquía a los siguientes países.
Yıl deneyim|年经验|عامًا من الخبرة|ans d’expérience|Jahre Erfahrung|años de experiencia
Ürün satışı|件产品已售|منتج مباع|produits vendus|verkaufte Produkte|productos vendidos
İhracat ülkesi|个出口市场|دولة تصدير|pays desservis|Exportländer|países de destino
Ameliyat Masaları|手术台|طاولات العمليات|Tables d’opération|Operationstische|Mesas de operaciones
Anestezi Cihazları|麻醉机|أجهزة التخدير|Appareils d’anesthésie|Anästhesiegeräte|Equipos de anestesia
Ameliyat Lambaları|手术灯|مصابيح العمليات|Éclairage opératoire|OP-Leuchten|Lámparas quirúrgicas
Jinekolojik Masalar|妇科检查床|طاولات الفحص النسائي|Tables de gynécologie|Gynäkologische Tische|Mesas ginecológicas
Veteriner Masaları|兽医手术台|الطاولات البيطرية|Tables vétérinaires|Veterinärtische|Mesas veterinarias
Yedek Parçalar|备件|قطع الغيار|Pièces détachées|Ersatzteile|Repuestos
Ameliyat masası yedek parçaları|手术台备件|قطع غيار طاولات العمليات|Pièces pour tables d’opération|Ersatzteile für OP-Tische|Repuestos para mesas de operaciones
Anestezi cihazı yedek parçaları|麻醉机备件|قطع غيار أجهزة التخدير|Pièces pour appareils d’anesthésie|Ersatzteile für Anästhesiegeräte|Repuestos para equipos de anestesia
EH-5F, EM-4F*|查看 EH-5F、EM-4F、通用及骨科手术台。|استكشف طاولات العمليات EH-5F وEM-4F والطاولات العامة وطاولات العظام.|Découvrez les tables EH-5F, EM-4F, universelles et orthopédiques.|Entdecken Sie EH-5F, EM-4F, Universal- und Orthopädie-OP-Tische.|Descubra las mesas EH-5F, EM-4F, universales y ortopédicas.
Manuel, otomatik*|查看手动、自动、便携式麻醉机与 CWH-1020 呼吸机。|استعرض أجهزة التخدير اليدوية والآلية والمحمولة وجهاز التنفس CWH-1020.|Découvrez nos appareils d’anesthésie manuels, automatiques et portables ainsi que le respirateur CWH-1020.|Entdecken Sie manuelle, automatische und tragbare Anästhesiegeräte sowie das Beatmungsgerät CWH-1020.|Conozca los equipos de anestesia manuales, automáticos y portátiles y el ventilador CWH-1020.
Tavana monte*|探索吊顶式与移动式 LED 和卤素照明设备。|اكتشف مصابيح LED والهالوجين السقفية والمتحركة.|Découvrez les éclairages LED et halogènes sur pied ou au plafond.|Entdecken Sie mobile und deckenmontierte LED- und Halogenleuchten.|Descubra los sistemas de iluminación LED y halógena de techo y móviles.
Üç fonksiyonlu*|查看三功能妇科检查床的设计和技术参数。|تعرّف على مواصفات طاولة الفحص النسائي ثلاثية الوظائف.|Découvrez la conception et les caractéristiques de la table de gynécologie à trois fonctions.|Erfahren Sie mehr über Aufbau und technische Daten des gynäkologischen Tisches mit drei Funktionen.|Conozca el diseño y las características de la mesa ginecológica de tres funciones.
Veteriner klinikleri*|了解兽医诊所手术台与X光检查台。|اكتشف طاولات الجراحة والأشعة للعيادات البيطرية.|Découvrez les tables de chirurgie et de radiologie pour cliniques vétérinaires.|Entdecken Sie Operations- und Röntgentische für Tierkliniken.|Descubra las mesas quirúrgicas y radiológicas para clínicas veterinarias.
Ameliyat masaları için*|手术台支架与控制器、麻醉回路及配件。|دعامات ووحدات تحكم لطاولات العمليات ودوائر وملحقات التخدير.|Supports et commandes pour tables d’opération, circuits et accessoires pour appareils d’anesthésie.|Stützen und Bedienelemente für OP-Tische sowie Schlauchsysteme und Zubehör für Anästhesiegeräte.|Soportes y mandos para mesas de operaciones, circuitos y accesorios para equipos de anestesia.
Ürün fotoğrafı|产品照片|صورة المنتج|Photo du produit|Produktfoto|Foto del producto
Etkileşimli 3D model|交互式三维模型|نموذج تفاعلي ثلاثي الأبعاد|Modèle 3D interactif|Interaktives 3D-Modell|Modelo 3D interactivo
Teknik bilgiler|技术参数|المواصفات الفنية|Caractéristiques techniques|Technische Daten|Datos técnicos
Sürükleyerek döndür|拖动旋转|اسحب للتدوير|Faire glisser pour tourner|Zum Drehen ziehen|Arrastre para girar
Döndürmek için sürükleyin*|拖动旋转，双指缩放|اسحب للتدوير وقرّب بإصبعين|Glissez pour tourner, pincez pour zoomer|Zum Drehen ziehen, mit zwei Fingern zoomen|Arrastre para girar y use dos dedos para ampliar
Sürükleyerek döndürün ·*|拖动旋转，滚轮缩放，右键拖动平移|اسحب للتدوير واستخدم العجلة للتكبير والزر الأيمن للتحريك|Glisser pour tourner · Molette pour zoomer · Clic droit pour déplacer|Ziehen zum Drehen · Mausrad zum Zoomen · Rechte Maustaste zum Verschieben|Arrastre para girar · Rueda para ampliar · Botón derecho para desplazar
Taşı|平移|تحريك|Déplacer|Verschieben|Mover
Sıfırla|重置|إعادة ضبط|Réinitialiser|Zurücksetzen|Restablecer
Nasıl yardımcı olabiliriz?|需要什么帮助？|كيف يمكننا مساعدتك؟|Comment pouvons-nous vous aider ?|Wie können wir Ihnen helfen?|¿Cómo podemos ayudarle?
Dijital asistan|数字助手|المساعد الرقمي|Assistant virtuel|Digitaler Assistent|Asistente virtual
Mesajınızı yazın…|请输入留言…|اكتب رسالتك…|Votre message…|Ihre Nachricht…|Escriba su mensaje…
Mesajınız WhatsApp*|消息会在 WhatsApp 中作为草稿打开。请勿提供患者信息。|ستفتح رسالتك كمسودة في واتساب. لا تشارك بيانات المرضى.|Votre message s’ouvrira dans WhatsApp comme brouillon. N’incluez aucune donnée de patient.|Ihre Nachricht wird als Entwurf in WhatsApp geöffnet. Bitte geben Sie keine Patientendaten ein.|Su mensaje se abrirá como borrador en WhatsApp. No incluya datos de pacientes.
WhatsApp’a aktar|转至 WhatsApp|متابعة عبر واتساب|Continuer sur WhatsApp|Weiter zu WhatsApp|Continuar en WhatsApp
WhatsApp’ı aç|打开 WhatsApp|فتح واتساب|Ouvrir WhatsApp|WhatsApp öffnen|Abrir WhatsApp
İptal|取消|إلغاء|Annuler|Abbrechen|Cancelar
Merhaba, SMSMED*|您好，欢迎来到 SMSMED。有什么可以帮您？|أهلًا بكم في SMSMED، كيف يمكننا مساعدتكم؟|Bonjour et bienvenue chez SMSMED ! Comment puis-je vous aider ?|Willkommen bei SMSMED! Wie kann ich Ihnen helfen?|¡Hola! Le damos la bienvenida a SMSMED. ¿Cómo puedo ayudarle?
Teknik servis|技术服务|الخدمة الفنية|Assistance technique|Kundendienst|Servicio técnico
Yedek parça|备件|قطع الغيار|Pièces détachées|Ersatzteile|Repuestos
Ürün bilgisi|产品信息|معلومات المنتج|Infos produits|Produktinfo|Información de productos
Genel bilgi|一般咨询|استفسار عام|Informations générales|Allgemeine Informationen|Información general
Irak|伊拉克|العراق|Irak|Irak|Irak
Azerbaycan|阿塞拜疆|أذربيجان|Azerbaïdjan|Aserbaidschan|Azerbaiyán
Libya|利比亚|ليبيا|Libye|Libyen|Libia
Kıbrıs|塞浦路斯|قبرص|Chypre|Zypern|Chipre
Cezayir|阿尔及利亚|الجزائر|Algérie|Algerien|Argelia
Suudi Arabistan|沙特阿拉伯|السعودية|Arabie saoudite|Saudi-Arabien|Arabia Saudí
Suriye|叙利亚|سوريا|Syrie|Syrien|Siria
Gürcistan|格鲁吉亚|جورجيا|Géorgie|Georgien|Georgia
Kazakistan|哈萨克斯坦|كازاخستان|Kazakhstan|Kasachstan|Kazajistán
Afganistan|阿富汗|أفغانستان|Afghanistan|Afghanistan|Afganistán
Katar|卡塔尔|قطر|Qatar|Katar|Catar
Nijerya|尼日利亚|نيجيريا|Nigéria|Nigeria|Nigeria
Güney Afrika Cumhuriyeti|南非|جنوب أفريقيا|Afrique du Sud|Südafrika|Sudáfrica
Kenya|肯尼亚|كينيا|Kenya|Kenia|Kenia
EH-5F Ameliyat Masası|EH-5F 手术台|طاولة عمليات EH-5F|Table d’opération EH-5F|OP-Tisch EH-5F|Mesa de operaciones EH-5F
Üniversal Ameliyat Masası|通用手术台|طاولة عمليات عامة|Table d’opération universelle|Universal-OP-Tisch|Mesa de operaciones universal
Ortopedik Ameliyat Masası|骨科手术台|طاولة جراحة العظام|Table d’opération orthopédique|Orthopädischer OP-Tisch|Mesa quirúrgica ortopédica
EM-4F Ameliyat Masası|EM-4F 手术台|طاولة عمليات EM-4F|Table d’opération EM-4F|OP-Tisch EM-4F|Mesa de operaciones EM-4F
Manuel Anestezi Cihazı|手动麻醉机|جهاز تخدير يدوي|Appareil d’anesthésie manuel|Manuelles Anästhesiegerät|Equipo de anestesia manual
Otomatik Anestezi Cihazı|自动麻醉机|جهاز تخدير آلي|Appareil d’anesthésie automatique|Automatisches Anästhesiegerät|Equipo de anestesia automático
Portatif Anestezi Cihazı|便携麻醉机|جهاز تخدير محمول|Appareil d’anesthésie portable|Tragbares Anästhesiegerät|Equipo de anestesia portátil
CWH-1020 Ventilatör|CWH-1020 呼吸机|جهاز تنفس CWH-1020|Respirateur CWH-1020|Beatmungsgerät CWH-1020|Ventilador CWH-1020
300 LED Ameliyat Lambası|300 LED 手术灯|مصباح عمليات LED 300|Lampe opératoire LED 300|LED-OP-Leuchte 300|Lámpara quirúrgica LED 300
500 LED Ameliyat Lambası|500 LED 手术灯|مصباح عمليات LED 500|Lampe opératoire LED 500|LED-OP-Leuchte 500|Lámpara quirúrgica LED 500
700/500 LED Ameliyat Lambası|700／500 LED 手术灯|مصباح عمليات LED 700⁄500|Lampe opératoire LED 700/500|LED-OP-Leuchte 700/500|Lámpara quirúrgica LED 700/500
500 Portatif Halojen Lamba|500 移动式卤素灯|مصباح هالوجين متنقل 500|Lampe halogène portable 500|Tragbare Halogenleuchte 500|Lámpara halógena portátil 500
700/500 Halojen Ameliyat Lambası|700／500 卤素手术灯|مصباح عمليات هالوجين 700⁄500|Lampe opératoire halogène 700/500|Halogen-OP-Leuchte 700/500|Lámpara quirúrgica halógena 700/500
3 Fonksiyonlu Jinekolojik Masa|三功能妇科检查床|طاولة نسائية بثلاث وظائف|Table de gynécologie à 3 fonctions|Gynäkologischer Tisch mit 3 Funktionen|Mesa ginecológica de 3 funciones
Veteriner Cerrahi Masası|兽医手术台|طاولة جراحة بيطرية|Table de chirurgie vétérinaire|Veterinär-OP-Tisch|Mesa de cirugía veterinaria
Veteriner Röntgen Masası|兽医X光检查台|طاولة أشعة بيطرية|Table de radiologie vétérinaire|Veterinär-Röntgentisch|Mesa de radiología veterinaria
Anestezi Çerçevesi|麻醉屏架|إطار حاجز التخدير|Arceau d’anesthésie|Narkosebügel|Arco de anestesia
Baş Desteği|头托|مسند الرأس|Appui-tête|Kopfstütze|Reposacabezas
Çocuk Baş Simidi|儿童头圈|حلقة رأس للأطفال|Anneau de tête pédiatrique|Kopfring für Kinder|Anillo cefálico pediátrico
Diz Desteği|膝托|مسند الركبة|Appui-genou|Kniestütze|Soporte de rodilla
Ayarlı Klemp · 304 Paslanmaz Döküm Kelepçe|可调夹具 · 304不锈钢铸造|مشبك قابل للضبط من فولاذ 304 المصبوب المقاوم للصدأ|Pince réglable · Acier inoxydable moulé 304|Verstellbare Klemme · Edelstahlguss 304|Abrazadera ajustable · Acero inoxidable fundido 304
El Tutacağı|手柄|مقبض يد|Poignée|Handgriff|Asidero
Hidrolik Masa Kumandası|液压床控制器|تحكم بالطاولة الهيدروليكية|Télécommande de table hydraulique|Handsteuerung für Hydrauliktisch|Mando de mesa hidráulica
Jinekolojik Diz Desteği|妇科膝托|مسند ركبة للفحص النسائي|Appui-genou gynécologique|Gynäkologische Kniestütze|Soporte ginecológico de rodilla
Kol Desteği|托臂架|مسند الذراع|Appui-bras|Armstütze|Reposabrazos
Lateral Femur Desteği|股骨侧支架|مسند الفخذ الجانبي|Appui fémoral latéral|Seitliche Oberschenkelstütze|Soporte lateral de fémur
Masa Kumandası|手术台手控器|وحدة تحكم بالطاولة|Télécommande de table|Tischsteuerung|Mando de la mesa
Omuz Desteği|肩托|مسند الكتف|Appui-épaule|Schulterstütze|Soporte de hombro
Bacak Pozisyonlandırma Botu|腿部定位靴|حذاء تثبيت الساق|Botte de positionnement de jambe|Beinlagerungsstiefel|Bota de posicionamiento de pierna
Proktoloji Aksesuar Takımı|肛肠科附件套装|ملحقات جراحة المستقيم|Kit d’accessoires de proctologie|Proktologie-Zubehörset|Kit de accesorios de proctología
Sabit Mengene|固定夹|مشبك ثابت|Étau fixe|Feste Spannklemme|Mordaza fija
Serum Askısı|输液架|حامل المحاليل|Porte-sérum|Infusionsständer|Portasueros
El Bağlama Kemeri|腕部固定带|حزام تثبيت المعصم|Sangle de maintien de la main|Handfixiergurt|Correa de sujeción de mano
Yan Destek|侧托|دعامة جانبية|Appui latéral|Seitenstütze|Soporte lateral
Vücut Kemeri|身体固定带|حزام الجسم|Sangle de maintien du corps|Körpergurt|Cinturón de sujeción corporal
Yetişkin Baş Simidi|成人头圈|حلقة رأس للكبار|Anneau de tête adulte|Kopfring für Erwachsene|Anillo cefálico para adultos
Geniş Yan Destek|加宽侧托|دعامة جانبية عريضة|Appui latéral large|Breite Seitenstütze|Soporte lateral ancho
Çocuk Ventilatör Devresi · Tek su tutuculu, 120 cm / 15 mm|儿童呼吸回路 · 单集水杯 120 cm|دائرة تنفس للأطفال بمصيدة واحدة 120 سم|Circuit de ventilation pédiatrique · 1 piège à eau, 120 cm / 15 mm|Beatmungsschlauchsystem für Kinder · 1 Wasserfalle, 120 cm / 15 mm|Circuito de ventilación pediátrico · 1 trampa de agua, 120 cm / 15 mm
Çocuk Ventilatör Devresi · Çift su tutuculu, 120 cm / 15 mm|儿童呼吸回路 · 双集水杯 120 cm|دائرة تنفس للأطفال بمصيدتين 120 سم|Circuit de ventilation pédiatrique · 2 pièges à eau, 120 cm / 15 mm|Beatmungsschlauchsystem für Kinder · 2 Wasserfallen, 120 cm / 15 mm|Circuito de ventilación pediátrico · 2 trampas de agua, 120 cm / 15 mm
Yetişkin Ventilatör Devresi · Tek su tutuculu, 120 cm / 22 mm|成人呼吸回路 · 单集水杯 120 cm|دائرة تنفس للكبار بمصيدة واحدة 120 سم|Circuit de ventilation adulte · 1 piège à eau, 120 cm / 22 mm|Beatmungsschlauchsystem für Erwachsene · 1 Wasserfalle, 120 cm / 22 mm|Circuito de ventilación para adultos · 1 trampa de agua, 120 cm / 22 mm
Yetişkin Ventilatör Devresi · 105 cm / 22 mm|成人呼吸回路 · 105 cm，22 mm|دائرة تنفس للكبار 105 سم، 22 مم|Circuit de ventilation adulte · 105 cm / 22 mm|Beatmungsschlauchsystem für Erwachsene · 105 cm / 22 mm|Circuito de ventilación para adultos · 105 cm / 22 mm
Yetişkin Hasta Devresi · 105 cm / 22 mm|成人患者回路 · 105 cm，22 mm|دائرة مريض للكبار 105 سم، 22 مم|Circuit patient adulte · 105 cm / 22 mm|Patientenschlauchsystem für Erwachsene · 105 cm / 22 mm|Circuito de paciente adulto · 105 cm / 22 mm
Absorber Sistem|吸收系统|نظام امتصاص|Système d’absorption|Absorbersystem|Sistema de absorción
Anestezi Balonu|麻醉储气囊|كيس التخدير|Ballon d’anesthésie|Narkosebeutel|Balón de anestesia
Anestezi Maskesi|麻醉面罩|قناع تخدير|Masque d’anesthésie|Narkosemaske|Mascarilla de anestesia
Batarya|电池|بطارية|Batterie|Akku|Batería
D-Lide Flow Sensör|D-Lide 流量传感器|مستشعر تدفق D-Lide|Capteur de débit D-Lide|D-Lide-Flowsensor|Sensor de flujo D-Lide
Hasta Devresi Askı Kolu|呼吸回路支撑臂|ذراع دعم الدائرة|Bras porte-circuit patient|Tragarm für Patientenschläuche|Brazo de soporte del circuito de paciente
Dräger Su Tutucu|Dräger 集水杯|مصيدة مياه Dräger|Piège à eau Dräger|Dräger-Wasserfalle|Trampa de agua Dräger
Mindray Su Tutucu 1|Mindray 集水杯 1|مصيدة مياه Mindray 1|Piège à eau Mindray 1|Mindray-Wasserfalle 1|Trampa de agua Mindray 1
Mindray Su Tutucu 2|Mindray 集水杯 2|مصيدة مياه Mindray 2|Piège à eau Mindray 2|Mindray-Wasserfalle 2|Trampa de agua Mindray 2
Vaporizatör|麻醉蒸发器|مبخر التخدير|Évaporateur|Verdampfer|Vaporizador
Jackson Rees Sistemi|Jackson Rees 系统|نظام جاكسون ريس|Système Jackson Rees|Jackson-Rees-System|Sistema Jackson Rees
Kanister Bakım Kiti|吸收罐维护套件|طقم صيانة الحاوية|Kit d’entretien du bac absorbant|Wartungssatz für Absorberbehälter|Kit de mantenimiento del canister
Kateter Mount|导管连接管|وصلة القسطرة|Raccord annelé pour cathéter|Katheteranschluss|Conector de catéter
Konnektörler|接头|موصلات|Raccords|Konnektoren|Conectores
Laringoskop Seti|喉镜套装|طقم منظار الحنجرة|Kit de laryngoscopie|Laryngoskop-Set|Kit de laringoscopio
Narko Bebek Sistemi|婴儿麻醉系统|نظام تخدير الرضع|Système d’anesthésie pour nourrissons|Narkosesystem für Säuglinge|Sistema de anestesia para bebés
Hasta Devresi Su Tutucu|呼吸回路集水杯|مصيدة مياه لدائرة المريض|Piège à eau du circuit patient|Wasserfalle für Patientenschlauchsystem|Trampa de agua del circuito de paciente
Ambu Seti|手动复苏器套件|طقم إنعاش يدوي|Kit de réanimation manuelle|Beatmungsbeutel-Set|Kit de reanimación manual
Parçalı minder|分段床垫|وسادة مقسمة|Coussin segmenté|Mehrteiliges Polster|Colchoneta segmentada
Tabla|台面|سطح الطاولة|Plateau|Tischplatte|Tablero
Makaslı mekanizma|剪式升降机构|آلية رفع مقصية|Mécanisme à ciseaux|Scherenmechanismus|Mecanismo de tijera
Sırt bölümü|背板|قسم الظهر|Dossier|Rückenteil|Respaldo
Mafsallı kol|关节臂|ذراع مفصلية|Bras articulé|Gelenkarm|Brazo articulado
Mobil ayak|移动底座|قاعدة متحركة|Pied mobile|Fahrfuß|Base móvil
Lamba başlığı|灯头|رأس المصباح|Coupole|Leuchtenkopf|Cabezal de lámpara
Rotametre|转子流量计|مقياس التدفق|Rotamètre|Rotameter|Rotámetro
Kolon|立柱|عمود|Colonne|Säule|Columna
Minderle|含床垫|مع الوسادة|Avec coussin|Mit Polster|Con colchoneta
Traksiyon seti|牵引套件|طقم الجر|Kit de traction|Extensionsset|Kit de tracción
Körük|风箱|منفاخ|Soufflet|Faltenbalg|Fuelle
7″ TFT ekran|7英寸TFT屏|شاشة TFT مقاس 7 بوصات|Écran TFT 7″|7″-TFT-Display|Pantalla TFT de 7″
Deri döşeme|皮革面料|تنجيد جلدي|Revêtement en cuir|Lederbezug|Tapizado de cuero
Elektrostatik boya|静电喷涂|طلاء كهروستاتيكي|Peinture électrostatique|Elektrostatische Beschichtung|Pintura electrostática
Röntgen tablası|X光台面|سطح الأشعة|Plateau de radiologie|Röntgentischplatte|Tablero radiológico
El tutacağı|手柄|مقبض يد|Poignée|Handgriff|Asidero
Sabit mengene|固定夹|مشبك ثابت|Étau fixe|Feste Spannklemme|Mordaza fija
Kol minderi|臂垫|وسادة الذراع|Coussin de bras|Armpolster|Almohadilla de brazo
Femur desteği|股骨支架|مسند الفخذ|Appui fémoral|Oberschenkelstütze|Soporte de fémur
Bot kayışı|靴带|حزام الحذاء|Sangle de botte|Stiefelriemen|Correa de la bota
Taşıyıcı kol|支撑臂|ذراع حامل|Bras porteur|Tragarm|Brazo de soporte
Hazne|容器|حاوية|Réservoir|Behälter|Depósito
Bağlantı ucu|连接头|طرف التوصيل|Embout|Anschluss|Extremo de conexión
Ayarlı klemp|可调夹|مشبك قابل للضبط|Pince réglable|Verstellbare Klemme|Abrazadera ajustable
Sıkma kolu|夹紧杆|ذراع الشد|Levier de serrage|Klemmhebel|Palanca de apriete
Tuş takımı|键盘|لوحة مفاتيح|Clavier|Tastenfeld|Teclado
Spiral kablo|螺旋线|سلك لولبي|Câble spiralé|Spiralkabel|Cable en espiral
Destek kayışı|固定带|حزام دعم|Sangle de maintien|Haltegurt|Correa de soporte
Destek mili|支撑杆|قضيب الدعم|Tige de support|Stützstange|Barra de soporte
Destek minderi|支撑垫|وسادة الدعم|Coussin d’appui|Stützpolster|Almohadilla de apoyo
Sıkma düğmesi|紧固旋钮|مقبض الشد|Molette de serrage|Klemmknopf|Perilla de apriete
Vidalı kol|螺杆|ذراع ملولب|Levier fileté|Gewindehebel|Palanca roscada
Askı kancası|挂钩|خطاف|Crochet de suspension|Aufhängehaken|Gancho de suspensión
Sabitleme vidası|固定螺钉|برغي تثبيت|Vis de fixation|Feststellschraube|Tornillo de fijación
Kavisli minder|弧形垫|وسادة منحنية|Coussin incurvé|Gebogenes Polster|Cojín curvo
Yükseklik|高度|الارتفاع|Hauteur|Höhe|Altura
Minderle yükseklik|含垫高度|الارتفاع مع الوسادة|Hauteur avec coussin|Höhe mit Polster|Altura con colchoneta
Taşıma kapasitesi|承重|الحمولة|Capacité de charge|Tragfähigkeit|Capacidad de carga
Lateral eğim|侧倾|الميل الجانبي|Inclinaison latérale|Seitliche Neigung|Inclinación lateral
Opsiyonel kaydırma|可选平移|انزلاق اختياري|Translation en option|Optionale Verschiebung|Desplazamiento opcional
Hareket sistemi|驱动系统|نظام الحركة|Système de mouvement|Antriebssystem|Sistema de movimiento
Elektrohidrolik|电液驱动|كهروهيدروليكي|Électrohydraulique|Elektrohydraulisch|Electrohidráulico
Kontrol|控制|التحكم|Commande|Steuerung|Control
Kablolu el kumandası|有线手控器|جهاز تحكم يدوي سلكي|Télécommande filaire|Kabelgebundene Handsteuerung|Mando con cable
Aksesuarlar|附件|ملحقات|Accessoires|Zubehör|Accesorios
Serum askısı ve diz destekleri|输液架与膝托|حامل محاليل ومساند الركبة|Porte-sérum et appuis-genoux|Infusionsständer und Kniestützen|Portasueros y soportes de rodilla
Donanım|配置|التجهيزات|Équipement|Ausstattung|Equipamiento
Destek|支撑|الدعم|Support|Stütze|Soporte
Ayak tutucular|脚托|مساند القدم|Repose-pieds|Fußhalter|Reposapiés
Taşıma|运输|النقل|Transport|Transport|Transporte
Tekerlekli taşıyıcı|带轮支架|حامل بعجلات|Chariot à roulettes|Fahrgestell|Carro con ruedas
Gaz girişleri|进气口|مداخل الغاز|Entrées de gaz|Gaseingänge|Entradas de gas
O₂ · N₂O · Hava|O₂ · N₂O · 空气|O₂ · N₂O · هواء|O₂ · N₂O · Air|O₂ · N₂O · Luft|O₂ · N₂O · Aire
Giriş basıncı|入口压力|ضغط الدخول|Pression d’entrée|Eingangsdruck|Presión de entrada
CO₂ absorber|二氧化碳吸收器|ماص ثاني أكسيد الكربون|Absorbeur de CO₂|CO₂-Absorber|Absorbedor de CO₂
Çekmece seçenekleri|抽屉配置|خيارات الأدراج|Options de tiroirs|Schubladenoptionen|Opciones de cajones
Tasarım|设计|التصميم|Conception|Bauweise|Diseño
Portatif|便携式|محمول|Portable|Tragbar|Portátil
Akış göstergesi|流量指示器|مؤشر التدفق|Indicateur de débit|Durchflussanzeige|Indicador de flujo
Taşıyıcı|支架|حامل|Support|Träger|Soporte
Ekran|显示屏|شاشة|Écran|Display|Pantalla
Tidal hacim|潮气量|الحجم الجاري|Volume courant|Atemzugvolumen|Volumen corriente
Modlar|模式|الأنماط|Modes|Modi|Modos
Işık kaynağı|光源|مصدر الضوء|Source lumineuse|Lichtquelle|Fuente de luz
Halojen|卤素|هالوجين|Halogène|Halogen|Halógena
Aydınlık düzeyi|照度|الاستضاءة|Éclairement|Beleuchtungsstärke|Iluminancia
Renk sıcaklığı|色温|درجة حرارة اللون|Température de couleur|Farbtemperatur|Temperatura de color
Montaj|安装|التركيب|Montage|Montage|Montaje
Tavan|吊顶|سقفي|Plafond|Decke|Techo
Uzatılmış boy|延伸长度|الطول الممدد|Longueur déployée|Ausgezogene Länge|Longitud extendida
Ayak uzatması|腿部延伸|تمديد القدم|Rallonge de pied|Fußteilverlängerung|Extensión de pies
Gövde|主体|الهيكل|Structure|Gehäuse|Estructura
Konum|位置|الوضعية|Position|Position|Posición
Trendelenburg / Ters Trendelenburg|头低脚高及反向倾斜|ترندلينبورغ وعكسه|Trendelenburg / Trendelenburg inversé|Trendelenburg / Anti-Trendelenburg|Trendelenburg / Trendelenburg inverso
Ayarlanabilir|可调|قابل للتعديل|Réglable|Verstellbar|Ajustable
Opsiyon|选配|خيار|Option|Option|Opción
Yanal eğim|侧倾|ميل جانبي|Inclinaison latérale|Seitliche Neigung|Inclinación lateral
Röntgen|X光|أشعة سينية|Radiologie|Röntgen|Rayos X
Taban|底座|القاعدة|Base|Sockel|Base
Malzeme|材料|الخامة|Matériau|Material|Material
304 paslanmaz çelik|304不锈钢|فولاذ 304 مقاوم للصدأ|Acier inoxydable 304|Edelstahl 304|Acero inoxidable 304
Uzunluk|长度|الطول|Longueur|Länge|Longitud
Çap|直径|القطر|Diamètre|Durchmesser|Diámetro
Su tutucu|集水杯|مصيدة مياه|Piège à eau|Wasserfalle|Trampa de agua
Tuş düzeni|按键排列|ترتيب الأزرار|Disposition des touches|Tastenanordnung|Distribución de teclas
Paslanmaz çelik çubuk|不锈钢杆|قضيب فولاذ مقاوم للصدأ|Tige en acier inoxydable|Edelstahlstange|Barra de acero inoxidable
Dikişsiz poliüretan minder|无缝聚氨酯垫|وسادة بولي يوريثان بلا درزات|Coussin en polyuréthane sans couture|Nahtloses PU-Polster|Colchoneta de poliuretano sin costuras
Kontrol kumandası|手控器|وحدة التحكم|Télécommande|Handsteuerung|Mando de control
Paslanmaz çelik yan ray|不锈钢侧轨|قضيب جانبي مقاوم للصدأ|Rail latéral en inox|Seitenschiene aus Edelstahl|Riel lateral de acero inoxidable
Akış ölçer|流量计|مقياس التدفق|Débitmètre|Durchflussmesser|Caudalímetro
Kontrol ekranı|控制屏|شاشة التحكم|Écran de commande|Bedienbildschirm|Pantalla de control
CO₂ absorberi|二氧化碳吸收器|ماص ثاني أكسيد الكربون|Absorbeur de CO₂|CO₂-Absorber|Absorbedor de CO₂
Tavan bağlantısı|天花固定座|وصلة السقف|Fixation au plafond|Deckenhalterung|Anclaje al techo
Kontrol paneli|控制面板|لوحة التحكم|Panneau de commande|Bedienfeld|Panel de control
LED modülü|LED 模块|وحدة LED|Module LED|LED-Modul|Módulo LED
Ayak minderi|脚垫|وسادة القدم|Coussin de pied|Fußpolster|Almohadilla de pies
Sırt minderi|背垫|وسادة الظهر|Coussin dorsal|Rückenpolster|Almohadilla de respaldo
Yükseltme kolonu|升降立柱|عمود الرفع|Colonne élévatrice|Hubsäule|Columna elevadora
Tekerlek|脚轮|عجلة|Roulette|Rolle|Rueda
Ayak pedalı|脚踏开关|دواسة|Pédale|Fußpedal|Pedal
Kontrol tuşları|控制键|أزرار التحكم|Touches de commande|Bedientasten|Teclas de control
Ön panel|前面板|اللوحة الأمامية|Panneau avant|Frontplatte|Panel frontal
Kumanda gövdesi|控制器外壳|هيكل وحدة التحكم|Boîtier de commande|Steuergehäuse|Carcasa del mando
Balon gövdesi|气囊主体|جسم الكيس|Corps du ballon|Beutelkörper|Cuerpo del balón
Çerçeve kolu|框架臂|ذراع الإطار|Bras de l’arceau|Bügelarm|Brazo del arco
Baş minderi|头垫|وسادة الرأس|Coussin de tête|Kopfpolster|Almohadilla de cabeza
Diz minderi|膝垫|وسادة الركبة|Coussin de genou|Kniepolster|Almohadilla de rodilla
2 × 5 tuş takımı|2 × 5 键盘|لوحة أزرار 2 × 5|Clavier 2 × 5|Tastenfeld 2 × 5|Teclado de 2 × 5
Kablo çıkışı|出线口|مخرج الكابل|Sortie du câble|Kabelausgang|Salida de cable
Üst minder|上垫|وسادة علوية|Coussin supérieur|Oberes Polster|Almohadilla superior
Absorber haznesi|吸收罐|حاوية الامتصاص|Bac de l’absorbeur|Absorberbehälter|Recipiente del absorbedor
Maske kenarı|面罩边缘|حافة القناع|Bord du masque|Maskenrand|Borde de mascarilla
Artı kutup|正极|قطب موجب|Borne positive|Pluspol|Polo positivo
Batarya gövdesi|电池外壳|هيكل البطارية|Boîtier de batterie|Akkugehäuse|Carcasa de la batería
Sensör gövdesi|传感器外壳|هيكل المستشعر|Boîtier du capteur|Sensorgehäuse|Carcasa del sensor
Askı bağlantısı|支架接头|وصلة الحامل|Fixation du support|Aufhängung|Anclaje del soporte
Ayar düğmesi|调节钮|مقبض الضبط|Molette de réglage|Einstellknopf|Perilla de ajuste
Alt gövde|下壳体|الهيكل السفلي|Partie inférieure|Unterteil|Cuerpo inferior
Devre hortumu|回路软管|أنبوب الدائرة|Tuyau du circuit|Beatmungsschlauch|Tubo del circuito
Conta|密封圈|حشية|Joint|Dichtung|Junta
Izgara|格栅|شبكة|Grille|Gitter|Rejilla
Esnek hortum|软管|أنبوب مرن|Tuyau flexible|Flexibler Schlauch|Tubo flexible
T bağlantı|T形接头|وصلة T|Raccord en T|T-Stück|Conector en T
Y bağlantı|Y形接头|وصلة Y|Raccord en Y|Y-Stück|Conector en Y
Sap|手柄|مقبض|Manche|Griff|Mango
Bıçak|镜片|شفرة|Lame|Spatel|Pala
Üst hazne|上容器|حاوية علوية|Réservoir supérieur|Oberer Behälter|Depósito superior
Su haznesi|集水容器|خزان الماء|Réservoir d’eau|Wasserbehälter|Depósito de agua
İç halka|内圈|حلقة داخلية|Anneau intérieur|Innenring|Anillo interior
Kemer|绑带|حزام|Sangle|Gurt|Correa
Toka|搭扣|إبزيم|Boucle|Schnalle|Hebilla
← Ana sayfa|← 首页|← الرئيسية|← Accueil|← Startseite|← Inicio
Üretim süreci|生产流程|مراحل الإنتاج|Processus de fabrication|Fertigungsprozess|Proceso de fabricación
İletişim ↗|联系我们 ↗|تواصل معنا ↗|Contact ↗|Kontakt ↗|Contacto ↗
Videoyu oynat|播放视频|تشغيل الفيديو|Lire la vidéo|Video abspielen|Reproducir vídeo
Videoyu duraklat|暂停视频|إيقاف الفيديو|Mettre la vidéo en pause|Video pausieren|Pausar vídeo
İşlem detayı|加工特写|تفاصيل التشغيل|Détail de l’usinage|Bearbeitungsdetail|Detalle del mecanizado
Genel görünüm|全景|العرض الكامل|Vue d’ensemble|Gesamtansicht|Vista general
İşlenen parça alınıyor|取出工件|إخراج القطعة|Retrait de la pièce usinée|Werkstück wird entnommen|Retirada de la pieza mecanizada
Yeni parça bağlanıyor|装入毛坯|تثبيت قطعة جديدة|Serrage de la nouvelle pièce|Neues Werkstück wird eingespannt|Sujeción de la nueva pieza
Kaynaklar|来源|المصادر|Sources|Quellen|Fuentes
Otomotiv|汽车工业|صناعة السيارات|Automobile|Automobilindustrie|Automoción
Çalıştığımız alanlar|服务领域|مجالات عملنا|Secteurs d’activité|Branchen|Sectores
Savunma|国防|الدفاع|Défense|Verteidigung|Defensa
Havacılık|航空|الطيران|Aéronautique|Luftfahrt|Aeronáutica
Medikal|医疗|القطاع الطبي|Médical|Medizintechnik|Medicina
Ar-Ge|研发|البحث والتطوير|R&D|F&E|I+D
T01 · Kaba tornalama|T01 · 粗车|T01 · خراطة أولية|T01 · Tournage d’ébauche|T01 · Schruppdrehen|T01 · Torneado de desbaste
T01 → T02 · Taret dönüşü|T01 → T02 · 刀塔换位|T01 → T02 · دوران البرج|T01 → T02 · Rotation de la tourelle|T01 → T02 · Revolverschwenk|T01 → T02 · Giro de torreta
T02 · İlk kanal|T02 · 第一道槽|T02 · المجرى الأول|T02 · Première gorge|T02 · Erste Nut|T02 · Primera ranura
T02 · İkinci kanal|T02 · 第二道槽|T02 · المجرى الثاني|T02 · Deuxième gorge|T02 · Zweite Nut|T02 · Segunda ranura
T01 → T02 · Takım değişimi|T01 → T02 · 换刀|T01 → T02 · تغيير الأداة|T01 → T02 · Changement d’outil|T01 → T02 · Werkzeugwechsel|T01 → T02 · Cambio de herramienta
T01 · Geniş kanal|T01 · 宽槽|T01 · مجرى عريض|T01 · Rainure large|T01 · Breite Nut|T01 · Ranura ancha
T02 · Dar kanal|T02 · 窄槽|T02 · مجرى ضيق|T02 · Rainure étroite|T02 · Schmale Nut|T02 · Ranura estrecha
T01 · Dış kanal|T01 · 外槽|T01 · مجرى خارجي|T01 · Rainure extérieure|T01 · Äußere Nut|T01 · Ranura exterior
T02 · İç kanal|T02 · 内槽|T02 · مجرى داخلي|T02 · Rainure intérieure|T02 · Innere Nut|T02 · Ranura interior
Takım geri çekiliyor|退刀|سحب الأداة|Retrait de l’outil|Werkzeug fährt zurück|Retirada de la herramienta
Sürükleyerek döndürün. Yakınlaştırmak için + tuşunu kullanın.|拖动旋转，点击 + 放大。|اسحب للتدوير واضغط + للتكبير.|Glissez pour tourner. Utilisez + pour agrandir.|Zum Drehen ziehen. Mit + vergrößern.|Arrastre para girar. Pulse + para ampliar.
3D görünüm için WebGL 2 gerekir.|三维视图需要 WebGL 2。|يتطلب العرض WebGL 2.|WebGL 2 est requis pour la vue 3D.|Die 3D-Ansicht erfordert WebGL 2.|La vista 3D requiere WebGL 2.
Malzemeler|材料|المواد|Matériaux|Werkstoffe|Materiales
İşlediğimiz Malzemeler|加工材料|المواد التي نشغّلها|Matériaux usinés|Unsere Werkstoffe|Materiales que mecanizamos
Talepten teslimata|从询价到交付|من الطلب إلى التسليم|De la demande à la livraison|Von der Anfrage bis zur Lieferung|De la solicitud a la entrega
Önceki aşama|上一步|المرحلة السابقة|Étape précédente|Vorheriger Schritt|Etapa anterior
Sonraki aşama|下一步|المرحلة التالية|Étape suivante|Nächster Schritt|Etapa siguiente
Duraklat|暂停|إيقاف مؤقت|Pause|Pausieren|Pausar
Oynat|播放|تشغيل|Lecture|Abspielen|Reproducir
Aşama|阶段|مرحلة|Étape|Schritt|Etapa
Projenizi konuşalım ↗|讨论项目 ↗|ناقش مشروعك معنا ↗|Parlons de votre projet ↗|Projekt besprechen ↗|Hablemos de su proyecto ↗
Yakınlaştır|放大|تكبير|Zoom avant|Vergrößern|Acercar
Uzaklaştır|缩小|تصغير|Zoom arrière|Verkleinern|Alejar
Görünümü sıfırla|重置视图|إعادة العرض|Réinitialiser la vue|Ansicht zurücksetzen|Restablecer vista
Döndür|旋转|تدوير|Faire tourner|Drehen|Girar
Durdur|停止|إيقاف|Arrêter|Anhalten|Detener
Tasarım ve prototip|设计与原型|التصميم والنمذجة|Conception et prototypage|Konstruktion und Prototypenbau|Diseño y prototipado
Tasarımda parçanın nereye bağlanacağı, h*|明确安装位置、接触面和公差，通过原型验证装配与间隙。|نحدد موضع التركيب وأسـطح التلامس والتفاوتات ثم نتحقق من التجميع والخلوص باستخدام النموذج.|La conception définit les points de fixation, les surfaces de contact et les tolérances dimensionnelles. Le prototype permet de vérifier le montage et les jeux des pièces mobiles avant la production en série.|Bei der Konstruktion legen wir Befestigungspunkte, Kontaktflächen und Maßtoleranzen fest. Am Prototyp prüfen wir vor der Serienfertigung die Montage und das Spiel beweglicher Teile.|El diseño define los puntos de fijación, las superficies de contacto y las tolerancias dimensionales. El prototipo permite verificar el montaje y las holguras de las piezas móviles antes de la producción en serie.
CNC frezeleme ve tornalama|数控铣削与车削|التفريز والخراطة|Fraisage et tournage CNC|CNC-Fräsen und -Drehen|Fresado y torneado CNC
Frezelemede dönen kesici düz yüzeyler, k*|铣削用于平面和型腔，车削用于回转面。根据材料和表面要求规划路径。|نستخدم التفريز للأسطح والجيوب والخراطة للقطع الأسطوانية ونختار المسار حسب المادة والتشطيب.|En fraisage, un outil rotatif usine les faces planes, les rainures et les poches. En tournage, la pièce tourne pour usiner les diamètres intérieurs et extérieurs de pièces cylindriques comme les bagues. La trajectoire dépend du matériau et de l’état de surface recherché.|Beim Fräsen erzeugt ein rotierendes Werkzeug ebene Flächen, Nuten und Taschen. Beim Drehen rotiert das Werkstück. So bearbeiten wir Innen- und Außendurchmesser zylindrischer Teile wie Buchsen. Die Werkzeugbahn richtet sich nach Werkstoff und gewünschter Oberflächengüte.|En el fresado, una herramienta giratoria mecaniza caras planas, ranuras y cavidades. En el torneado gira la pieza para mecanizar diámetros interiores y exteriores de piezas cilíndricas como los casquillos. La trayectoria depende del material y del acabado deseado.
Kalıp ve fikstür|模具与夹具|القوالب والمثبتات|Moules et montages d’usinage|Formen und Spannvorrichtungen|Moldes y utillajes
Fikstür, işleme ve ölçüm boyunca parçayı*|夹具在加工和测量时保持基准一致。数字模型用于检查模具配合。|يحافظ المثبت على مرجع القياس أثناء التشغيل ونفحص توافق أجزاء القالب رقميًا.|Le montage maintient la pièce sur les mêmes références pour l’usinage et la mesure. Lors de la conception du moule, le modèle numérique permet de vérifier l’ajustement des bagues, noyaux et éléments interchangeables et de repérer les interférences avant la fabrication.|Die Vorrichtung hält das Werkstück bei Bearbeitung und Messung an denselben Bezugspunkten. Bei der Formenkonstruktion prüfen wir die Passung von Buchsen, Kernen und Wechselteilen am digitalen Modell. So erkennen wir Kollisionen vor der Fertigung.|El utillaje mantiene la pieza en las mismas referencias durante el mecanizado y la medición. En el modelo digital del molde se comprueba el ajuste de casquillos, núcleos y elementos intercambiables para detectar interferencias antes de fabricar.
3D ölçüm ve kalite kontrol|三维测量与质检|القياس ثلاثي الأبعاد والجودة|Mesure 3D et contrôle qualité|3D-Messtechnik und Qualitätskontrolle|Medición 3D y control de calidad
Deliklerin konumu, yüzeylerin düzlüğü ve*|根据图纸检查孔位、平面度和轴距，并使用三坐标测量机记录偏差。|نفحص مواقع الثقوب واستواء الأسطح والمسافات ونوثق النتائج باستخدام جهاز قياس الإحداثيات.|Nous comparons la position des trous, la planéité des surfaces et les entraxes au plan. Les résultats de la machine à mesurer tridimensionnelle (MMT) peuvent être consignés avec les valeurs nominales et les tolérances admises.|Wir vergleichen Bohrungspositionen, Ebenheit und Achsabstände mit der technischen Zeichnung. Die Messwerte des Koordinatenmessgeräts (KMG) können mit Sollmaßen und zulässigen Toleranzen dokumentiert werden.|Comparamos la posición de los orificios, la planitud y las distancias entre ejes con el plano. Los resultados de la máquina de medición por coordenadas (MMC) pueden documentarse junto con los valores nominales y las tolerancias permitidas.
Talep ve teknik resim|需求与图纸|الطلب والرسم الفني|Demande et plan technique|Anfrage und technische Zeichnung|Solicitud y plano técnico
Parçanın kullanım yerini, adedini ve hed*|请提供用途、数量、交付时间及图纸或三维模型，便于确认关键尺寸。|أرسل الاستخدام والعدد والموعد والرسم أو النموذج لمراجعة الأبعاد الحرجة.|Indiquez l’usage de la pièce, la quantité et la date de livraison souhaitée. À partir du plan ou du modèle 3D, nous définirons avec vous les cotes critiques et les pièces associées.|Nennen Sie uns Einsatzzweck, Stückzahl und gewünschten Liefertermin. Anhand der Zeichnung oder des 3D-Modells klären wir gemeinsam kritische Maße und angrenzende Bauteile.|Indíquenos el uso de la pieza, la cantidad y la fecha de entrega deseada. A partir del plano o modelo 3D identificaremos juntos las cotas críticas y las piezas con las que encajará.
Malzeme ve teklif|选材与报价|المواد وعرض السعر|Matériau et devis|Werkstoff und Angebot|Material y presupuesto
Malzeme sınıfı, yüzey işlemi ve tolerans*|确定材料、表面处理和公差后，根据批量估算成本与交期。|نحدد المادة والتشطيب والتفاوتات ثم نقدر التكلفة وموعد التسليم حسب الكمية.|Nous précisons la nuance du matériau, le traitement de surface et les tolérances. Selon la quantité, nous calculons le temps d’usinage et le coût, puis vous soumettons le devis et le calendrier de livraison.|Wir klären Werkstoffsorte, Oberflächenbehandlung und Toleranzen. Anhand der Stückzahl berechnen wir Bearbeitungszeit und Kosten und legen Ihnen Angebot und Lieferplan zur Freigabe vor.|Concretamos el grado del material, el tratamiento superficial y las tolerancias. En función de la cantidad calculamos el tiempo de mecanizado y el coste y le presentamos el presupuesto y el plan de entrega para su aprobación.
Montaj ve son kontrol|装配与终检|التجميع والفحص النهائي|Montage et contrôle final|Montage und Endkontrolle|Montaje y control final
Montaj gereken projelerde parçaları bir *|检查装配、孔位和间隙，并核对图纸及数量。|نفحص التجميع ومحاذاة الثقوب والخلوص ونقارن الأبعاد والكميات بالطلب.|Si le projet nécessite un montage, nous assemblons les pièces et vérifions l’alignement des trous et les jeux de fonctionnement. Le contrôle final porte sur les surfaces et les quantités par rapport à la commande.|Bei Montageprojekten fügen wir die Teile zusammen und prüfen Bohrungsflucht und Bewegungsspiel. Abschließend gleichen wir Oberflächen und Stückzahl mit der Bestellung ab.|En proyectos con montaje, ensamblamos las piezas y comprobamos la alineación de los orificios y las holguras de movimiento. En el control final verificamos las superficies y la cantidad respecto al pedido.
Paketleme ve teslimat|包装与交付|التعبئة والتسليم|Emballage et livraison|Verpackung und Lieferung|Embalaje y entrega
İşlenmiş yüzeyleri taşıma sırasında koru*|保护加工表面，按订单包装并随检验文件发货。|نحمي الأسطح ونعبئ القطع وفق الطلب ونشحنها مع وثائق الفحص.|L’emballage protège les surfaces usinées pendant le transport. Nous expédions les pièces à l’adresse convenue avec les documents de contrôle prévus dans la commande.|Wir verpacken die Teile so, dass die bearbeiteten Flächen beim Transport geschützt sind. Wir liefern sie mit den vereinbarten Prüfunterlagen an die gewünschte Adresse.|Embalamos las piezas para proteger las superficies mecanizadas durante el transporte. Las enviamos a la dirección acordada junto con los documentos de control especificados en el pedido.
Makine tipi|机床类型|نوع الماكينة|Type de machine|Maschinentyp|Tipo de máquina
4 eksenli dik işleme merkezi|四轴立式加工中心|مركز تشغيل رأسي رباعي المحاور|Centre vertical 4 axes|4-Achs-Vertikalzentrum|Centro vertical de 4 ejes
Kabin|防护罩|المقصورة|Cabine|Einhausung|Cabina
Tek sürgülü kapı|单扇滑门|باب منزلق واحد|Porte coulissante|Einzelschiebetür|Puerta corredera simple
Çift sürgülü kapı|双扇滑门|بابان منزلقان|Deux portes coulissantes|Doppelschiebetür|Puertas correderas dobles
Kumanda paneli|操作面板|لوحة التحكم|Pupitre|Bedienpult|Panel de control
Sağ konsol|右侧控制台|وحدة يمنى|Console à droite|Rechte Konsole|Consola derecha
Askılı konsol|悬挂式控制台|وحدة معلقة|Console suspendue|Hängepult|Consola suspendida
Gövdeye gömülü|嵌入式|مدمجة|Intégré|Integriert|Integrado
Ayrı ekran ve eğimli tuş paneli|显示器和倾斜键盘|شاشة ولوحة مفاتيح مائلة|Écran et clavier incliné|Display und geneigtes Tastenfeld|Pantalla y teclado inclinado
Gözlem alanı|观察窗|نوافذ المراقبة|Hublots|Sichtfenster|Ventanillas
Ön pencere|前部|أمامية|Avant|Vorn|Frontal
Ön ve yan pencereler|前部和侧面|أمامية وجانبية|Avant et latéral|Vorn und seitlich|Frontales y laterales
Yatay torna|卧式车床|مخرطة أفقية|Tour horizontal|Horizontaldrehmaschine|Torno horizontal
Y eksenli torna|Y 轴车床|مخرطة بمحور Y|Tour à axe Y|Drehmaschine mit Y-Achse|Torno con eje Y
Dik işleme merkezi|立式加工中心|مركز تشغيل رأسي|Centre d’usinage vertical|Vertikalbearbeitungszentrum|Centro de mecanizado vertical
4 eksenli işleme merkezi|四轴加工中心|مركز تشغيل بأربعة محاور|Centre d’usinage 4 axes|4-Achs-Bearbeitungszentrum|Centro de mecanizado de 4 ejes
Doğrusal eksenler|直线轴|المحاور الخطية|Axes linéaires|Linearachsen|Ejes lineales
Döner tabla|回转工作台|طاولة دوارة|Plateau rotatif|Rundtisch|Mesa giratoria
CNC Torna|数控车床|مخرطة CNC|Tour CNC|CNC-Drehmaschine|Torno CNC
CNC Freze|数控铣床|فريزة CNC|Fraiseuse CNC|CNC-Fräsmaschine|Fresadora CNC
Eksenler|轴|المحاور|Axes|Achsen|Ejes
Azami çap × boy|最大直径 × 长度|أقصى قطر × طول|Diamètre × longueur maxi|Max. Durchmesser × Länge|Diámetro × longitud máx.
X / Y / Z hareketi|轴行程|حركة المحاور|Courses X / Y / Z|Verfahrwege X / Y / Z|Recorridos X / Y / Z
İş mili devri|主轴转速|سرعة المغزل|Vitesse de broche|Spindeldrehzahl|Velocidad del husillo
Takım kapasitesi|刀位数|سعة الأدوات|Capacité en outils|Werkzeugplätze|Capacidad de herramientas
dev/dk|转每分钟|دورة بالدقيقة|tr/min|U/min|rpm
Kapıyı kapat|关门|أغلق الباب|Fermer la porte|Tür schließen|Cerrar puerta
Kapıyı aç|开门|افتح الباب|Ouvrir la porte|Tür öffnen|Abrir puerta
Demir|铁|حديد|Fer|Eisen|Hierro
Bağlantı plakaları ve taşıyıcı parçalar *|连接板与支撑件根据载荷和使用环境选材，并考虑防腐处理。|نختار مادة ألواح الربط والدعامات وفق الحمل والبيئة ونقيّم الحاجة إلى حماية من التآكل.|Pour les plaques de liaison et les pièces porteuses, la nuance dépend des charges et du milieu d’utilisation. En milieu humide, nous étudions également la protection des surfaces.|Für Verbindungsplatten und tragende Teile wählen wir die Werkstoffsorte nach Last und Einsatzumgebung. Bei Feuchtigkeit prüfen wir auch den Oberflächenschutz.|Para placas de unión y piezas de soporte elegimos el grado según la carga y el entorno de uso. En ambientes húmedos evaluamos también la protección superficial.
Paslanmaz çelik|不锈钢|فولاذ مقاوم للصدأ|Acier inoxydable|Edelstahl|Acero inoxidable
Temizlik ve korozyon direncinin önemli o*|适用于对清洁度和耐腐蚀性要求较高的零件。|للقطع التي تتطلب سهولة التنظيف ومقاومة التآكل.|Lorsque l’hygiène et la résistance à la corrosion sont essentielles, nous étudions ensemble l’alliage et l’état de surface. Sur les brides et les arbres, nous vérifions les portées selon le plan.|Bei hohen Anforderungen an Hygiene und Korrosionsbeständigkeit stimmen wir Legierung und Oberflächengüte aufeinander ab. An Flanschen und Wellen prüfen wir die Passflächen nach Zeichnung.|Cuando importan la higiene y la resistencia a la corrosión, evaluamos conjuntamente la aleación y el acabado superficial. Verificamos las superficies de ajuste de bridas y ejes según el plano.
Pirinç|黄铜|نحاس أصفر|Laiton|Messing|Latón
Dişli bağlantılarda ve küçük torna parça*|可用于螺纹连接件和小型车削件。|للوصلات الملولبة والقطع الصغيرة المشغلة بالخراطة.|Nous exploitons la facilité d’usinage du laiton pour les raccords filetés et les petites pièces tournées. Le filetage, le diamètre intérieur et la portée d’étanchéité sont définis selon le projet.|Für Gewindeverbindungen und kleine Drehteile nutzen wir die gute Zerspanbarkeit von Messing. Gewindemaß, Innendurchmesser und Dichtfläche legen wir projektbezogen fest.|Aprovechamos la facilidad de mecanizado del latón en conexiones roscadas y piezas torneadas pequeñas. Definimos la rosca, el diámetro interior y la superficie de sellado según el proyecto.
Alüminyum|铝|ألمنيوم|Aluminium|Aluminium|Aluminio
Hafif gövdelerde, bağlantı plakalarında *|适用于轻型机壳、连接板和原型。|للهياكل الخفيفة ولوحات الربط والنماذج الأولية.|Nous fraisons des poches, rainures et perçages dans les boîtiers légers, plaques de liaison et prototypes. Pour les parois minces, les points de serrage dépendent de la géométrie de la pièce.|In Leichtbaugehäuse, Verbindungsplatten und Prototypen fräsen wir Taschen, Nuten und Bohrungen. Bei dünnen Wänden wählen wir die Spannpunkte entsprechend der Bauteilgeometrie.|Fresamos cavidades, ranuras y orificios en carcasas ligeras, placas de unión y prototipos. En paredes delgadas elegimos los puntos de sujeción según la geometría de la pieza.
Bronz|青铜|برونز|Bronze|Bronze|Bronce
25 yılı aşan deneyim|超过25年的经验|أكثر من 25 عامًا من الخبرة|Plus de 25 ans d’expérience|Über 25 Jahre Erfahrung|Más de 25 años de experiencia
Ankara’da ameliyat masaları*|我们在安卡拉生产手术台、麻醉机和蒸汽灭菌器，并在土耳其全国提供安装与维护服务。|نصنع طاولات العمليات وأجهزة التخدير والتعقيم بالبخار في أنقرة ونقدم خدمات التركيب والصيانة في جميع أنحاء تركيا.|Nous fabriquons à Ankara des tables d’opération, des appareils d’anesthésie et des autoclaves à vapeur. Notre réseau assure l’installation et la maintenance dans toute la Turquie.|In Ankara fertigen wir OP-Tische, Anästhesiegeräte und Dampfautoklaven. Unser Servicenetz betreut Installation und Wartung in der ganzen Türkei.|Fabricamos mesas quirúrgicas, equipos de anestesia y autoclaves de vapor en Ankara. Nuestra red presta servicios de instalación y mantenimiento en toda Turquía.
Ürünlerimizi Azerbaycan*|我们的产品出口至阿塞拜疆、格鲁吉亚、卡塔尔、肯尼亚等国。|نصدّر منتجاتنا إلى دول منها أذربيجان وجورجيا وقطر وكينيا.|Nous exportons notamment en Azerbaïdjan, en Géorgie, au Qatar et au Kenya.|Wir exportieren unter anderem nach Aserbaidschan, Georgien, Katar und Kenia.|Exportamos a países como Azerbaiyán, Georgia, Catar y Kenia.
Parçanızı konuşalım|与我们讨论您的零件|لنتحدث عن قطعتك|Parlons de votre pièce|Bauteil besprechen|Hablemos de su pieza
Hassas CNC Talaşlı İmalat*|我们采用精密数控机床，按照您项目规定的公差进行加工。|نستخدم آلات التشغيل الدقيقة بالتحكم الرقمي لإنتاج قطع ضمن حدود التفاوت المحددة لمشروعكم.|Nos machines d’usinage CNC de précision fabriquent vos pièces dans les tolérances prévues pour votre projet.|Mit unseren CNC-Präzisionsmaschinen fertigen wir Ihre Bauteile innerhalb der für Ihr Projekt vorgegebenen Toleranzen.|Con nuestras máquinas CNC de precisión fabricamos sus piezas dentro de las tolerancias especificadas para su proyecto.
Cihazın modelini ve sorunu yazabilir misiniz?|请说明设备型号和故障。|ما طراز الجهاز وما المشكلة؟|Pouvez-vous préciser le modèle de l’appareil et décrire le problème ?|Welches Gerätemodell verwenden Sie und welches Problem tritt auf?|¿Puede indicar el modelo del equipo y describir el problema?
Hangi yedek parçayı arıyorsunuz?|您需要哪种备件？|ما قطعة الغيار التي تبحث عنها؟|Quelle pièce détachée recherchez-vous ?|Welches Ersatzteil suchen Sie?|¿Qué repuesto busca?
Hangi ürünle ilgileniyorsunuz?|您对哪款产品感兴趣？|ما المنتج الذي يهمك؟|Quel produit vous intéresse ?|Für welches Produkt interessieren Sie sich?|¿Qué producto le interesa?
Hangi malzemeyi işlemek istiyorsunuz? Kaç parça gerekiyor?|请说明材料和数量。|ما المواد والكمية المطلوبة؟|Quel matériau souhaitez-vous usiner ? Combien de pièces vous faut-il ?|Welchen Werkstoff möchten Sie bearbeiten lassen? Wie viele Teile benötigen Sie?|¿Qué material desea mecanizar? ¿Cuántas piezas necesita?
WhatsApp destek hattı|WhatsApp 客服|دعم واتساب|Assistance WhatsApp|WhatsApp-Support|Atención por WhatsApp
Bugün|今天|اليوم|Aujourd’hui|Heute|Hoy
Düzenle|编辑|تعديل|Modifier|Bearbeiten|Editar
Sizi WhatsApp’a yönlendiriyorum…|正在打开 WhatsApp…|جارٍ تحويلك إلى واتساب…|Je vous redirige vers WhatsApp…|Ich leite Sie zu WhatsApp weiter…|Le redirijo a WhatsApp…
Elektronik kart üzerinde lehimleme|电路板焊接|لحام لوحة إلكترونية|Soudure sur une carte électronique|Lötarbeiten an einer Leiterplatte|Soldadura en una placa electrónica
Kılavuz burçlarda ve kaymalı yataklarda *|用于导向套和滑动轴承，按摩擦条件选材。|لجلب التوجيه والمحامل الانزلاقية حسب ظروف الاحتكاك.|Pour les bagues de guidage et paliers lisses, nous tenons compte du jeu entre l’alésage et l’arbre. Le choix de l’alliage de bronze dépend de la charge, du mouvement et de la lubrification.|Bei Führungsbuchsen und Gleitlagern berücksichtigen wir das Spiel zwischen Bohrung und Welle. Die Bronzelegierung wählen wir nach Belastung, Bewegung und Schmierbedingungen.|Para casquillos guía y cojinetes lisos tenemos en cuenta la holgura entre el diámetro interior y el eje. Elegimos la aleación de bronce según la carga, el movimiento y las condiciones de lubricación.`.split('\n')){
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
  const names=['Türkçe','English','Русский','中文','العربية','Français','Deutsch','Español'];
  const menu=document.getElementById('languages');
  if(menu)menu.replaceChildren(...codes.map((code,i)=>{
    const button=document.createElement('button');
    button.lang=code;
    button.textContent=names[i];
    return button;
  }));
  // Standalone pages build their catalogue and 3D labels once, on load.
  function initPage(){
    const saved=()=>{
      try{return localStorage.getItem('smsmed-lang')}catch{return null}
    };
    const url=new URL(location.href);
    const index=Math.max(0,codes.indexOf(url.searchParams.get('lang')||saved()));
    apply(index);
    const control=document.querySelector('.page-language');
    const select=control.querySelector('select');
    control.querySelector('span').textContent=codes[index].toUpperCase();
    select.setAttribute('aria-label',pick(['Dil seçimi','Language','Язык']));
    codes.forEach((code,i)=>{
      const option=new Option(names[i],code,i===index,i===index);
      option.lang=code;
      select.add(option);
    });
    select.onchange=()=>{
      url.searchParams.delete('lang');
      try{localStorage.setItem('smsmed-lang',select.value)}
      catch{url.searchParams.set('lang',select.value)}
      if(url.href===location.href)location.reload();
      else location.replace(url.href);
    };
    addEventListener('pageshow',event=>{
      if(event.persisted&&!url.searchParams.has('lang')&&saved()&&saved()!==codes[index])location.reload();
    });
    return index;
  }
  return {codes,current,content,pick,apply,initPage};
})();
