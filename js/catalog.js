// Each set of labels follows the same order: Turkish, English, Russian.
const copy = {
  companyMenu:['Kurumsal','Company','Компания'],
  about: ['Hakkımızda','About us','О нас'],
  products: ['Ürünler','Products','Продукция'],
  service: ['Teknik Servis','Technical service','Сервис'],
  contact: ['İletişim','Contact','Контакты'],
  tagline: Array(3).fill('Sophisticated Molding, Software & Medical'),
  aboutTitle: ['25 yılı aşan deneyim','Over 25 years of experience','Более 25 лет опыта'],
  company: ['Ankara’da ameliyat masaları, anestezi cihazları ve buharlı otoklavlar üretiyoruz. Türkiye genelindeki servis ağımızla kurulumdan bakıma kadar her aşamada destek veriyoruz.',
    'We manufacture operating tables, anaesthesia machines and steam autoclaves in Ankara. Our service network supports installation and maintenance throughout Türkiye.',
    'В Анкаре мы производим операционные столы, наркозные аппараты и паровые автоклавы. Наша сервисная сеть обеспечивает монтаж и обслуживание по всей Турции.'],
  export: ['Ürünlerimizi Azerbaycan, Gürcistan, Katar ve Kenya’nın da aralarında bulunduğu ülkelere ihraç ediyoruz.',
    'Our export markets include Azerbaijan, Georgia, Qatar and Kenya.',
    'Мы экспортируем оборудование в Азербайджан, Грузию, Катар, Кению и другие страны.'],
  discover:['Ürünleri keşfet','Explore products','Перейти к продукции'],
  aftercare:['Satış sonrası destek','After-sales support','Поддержка после продажи'],
  maintenance:['SMSMED MEDİKAL ürünlerinin teslim ve montajı sonrası kullanıcı eğitimlerinin verilmesi, ürünlerinin periyodik bakım ve onarımı, yedek parça sağlanması konusunda satış sonrasında da müşterilerine kaliteyi sunmaktadır. Müşteri odaklı hizmet anlayışı ile müşteri şikayetlerinin çözümlenmesi süreçlerini hızlı ve kusursuz bir şekilde yönetmektedir.',
    'After delivery and installation, SMSMED MEDİKAL provides user training, scheduled maintenance, repairs and spare parts. Our service team puts customers first and works to resolve every issue promptly and thoroughly.',
    'После доставки и монтажа SMSMED MEDİKAL обеспечивает обучение пользователей, регулярное техническое обслуживание, ремонт и поставку запчастей. Мы внимательно относимся к обращениям клиентов и оперативно решаем возникающие вопросы.'],
  coverage:['Türkiye’de ve ülke dışında temsilcisi olduğu ve kurulumunu yaptığı Tıbbi Cihazlar için; Sözleşmeli Bakım, Garantili Bakım Onarım, Kurulum, Cihaz eğitimi, Yedek parça tedarik hizmeti vermektedir.',
    'For the medical devices we represent and install in Türkiye and abroad, we offer maintenance contracts, warranty service and repairs, installation, device training and spare parts supply.',
    'Для медицинского оборудования, которое мы представляем и устанавливаем в Турции и за рубежом, доступны договорное обслуживание, гарантийный ремонт, установка, обучение и поставка запчастей.'],
  hotline:['7/24 Teknik Destek','24/7 Technical Support','Поддержка 24/7'],
  cncTitle:['CNC Çözümlerimiz','Our CNC Solutions','Наши решения ЧПУ'],
  machining:['Hassas İşleme','Precision Machining','Точная обработка'],
  cncText:['CNC frezelemede dönen kesici, metal parçanın yüzeyinde programlanan yolu izler. Görselde kesicinin bir bağlantı plakasındaki dairesel kanalı nasıl işlediğini inceleyebilirsiniz.','In CNC milling, the rotating tool follows a programmed path across the metal surface. Watch the cutter machine a circular groove into a mounting plate.','При фрезеровании с ЧПУ вращающаяся фреза движется по заданной траектории. Здесь она обрабатывает круговую канавку в монтажной пластине.'],
  cncContact:['Parçanızı konuşalım','Discuss your part','Обсудить деталь'],
  request:['Servis talebi oluştur','Request service','Заявка на обслуживание'],
  hello:['Bize ulaşın','Get in touch','Связаться с нами'],
  write:['Bize yazın','Write to us','Написать нам'],
  subject:['Konu','Subject','Тема'],
  enquiry:['Mesajınız','Message','Сообщение'],
  scroll:['Aşağı kaydır','Scroll down','Листайте вниз'],
  next:['Devam et','Continue','Далее'],
  top:['Başa dön','Back to top','В начало'],
  pause:['Animasyonu duraklat','Pause animation','Остановить анимацию'],
  play:['Animasyonu oynat','Play animation','Включить анимацию'],
  close:['Kapat','Close','Закрыть'],
  menu:['Menü','Menu','Меню'],
  lang:['Dil seçimi','Language','Язык'],
  catalog:['Tüm ürünler','All products','Вся продукция'],
  view:['Ürünleri incele','View products','Смотреть товары'],
  search:['Ürün veya model ara','Search products or models','Поиск по названию или модели'],
  category:['Ürün grubu','Product category','Категория'],
  empty:['Ürün bulunamadı. Farklı bir ad veya model deneyin.','No products found. Try another name or model.','Товары не найдены. Попробуйте другое название или модель.'],
  sheet:['Teknik broşür','Brochure','Брошюра'],
  quote:['Bilgi iste','Enquire','Узнать больше'],
  message:['hakkında bilgi almak istiyorum.','Please send me information about this product.','Пришлите, пожалуйста, информацию об этом товаре.'],
  fullname:['Ad soyad','Full name','Имя и фамилия'],
  city:['Şehir / Ülke','City / Country','Город / Страна'],
  phone:['Telefon','Phone','Телефон'],
  email:['E-posta','Email','Эл. почта'],
  note:['Servis talebiniz','Service details','Описание заявки'],
  send:['E-posta taslağı aç','Open email draft','Открыть черновик письма'],
  mailHint:['Talebiniz e-posta uygulamanızda açılır. Göndermeden önce bilgileri kontrol edebilirsiniz.',
    'Your request will open in your email app. Review it there before sending.',
    'Заявка откроется в почтовом приложении. Проверьте её перед отправкой.'],
  draft:['E-posta açılmadıysa metni kopyalayıp info@smsmedikal.com.tr adresine gönderebilirsiniz.',
    'If your email app did not open, copy the text and email it to info@smsmedikal.com.tr.',
    'Если почтовое приложение не открылось, скопируйте текст и отправьте его на info@smsmedikal.com.tr.'],
};

const groups = [
  {
    slug:'ameliyat-masalari', name:['Ameliyat Masaları','Operating Tables','Операционные столы'],
    description:['EH-5F, EM-4F, üniversal ve ortopedik ameliyat masası modellerini karşılaştırın.',
      'Explore the EH-5F and EM-4F alongside our universal and orthopaedic operating tables.',
      'Сравните EH-5F и EM-4F с универсальными и ортопедическими моделями.'],
    photo:'ameliyat_masasi-1'
  },
  {
    slug:'anestezi-cihazlari', name:['Anestezi Cihazları','Anaesthesia Machines','Наркозные аппараты'],
    description:['Manuel, otomatik ve portatif anestezi cihazlarını ve CWH-1020 ventilatörü inceleyin.',
      'View manual, automatic and portable anaesthesia machines and the CWH-1020 ventilator.',
      'Ручные, автоматические и портативные аппараты для анестезии и аппарат ИВЛ CWH-1020.'],
    photo:'anestezi_cihazi-2'
  },
  {
    slug:'lambalar', name:['Ameliyat Lambaları','Surgical Lights','Хирургические светильники'],
    description:['Tavana monte ve mobil aydınlatma sistemlerinde LED ve halojen seçeneklerini keşfedin.',
      'Discover LED and halogen lighting options for ceiling-mounted and mobile systems.',
      'Светодиодные и галогенные модели с потолочным креплением или на мобильной стойке.'],
    photo:'lambalar-1'
  },
  {
    slug:'jinekolojik-masalar',name:['Jinekolojik Masalar','Gynaecology Tables','Гинекологические столы'],
    description:['Üç fonksiyonlu jinekolojik masanın tasarımını ve teknik özelliklerini inceleyin.',
      'See the design and specifications of our three-function gynaecology table.',
      'Изучите конструкцию и характеристики трёхфункционального гинекологического стола.'],
    photo:'jinekolojik_masa-1'
  },
  {
    slug:'veteriner-masalari',name:['Veteriner Masaları','Veterinary Tables','Ветеринарные столы'],
    description:['Veteriner klinikleri için cerrahi masa ve röntgen masası seçeneklerine göz atın.',
      'Explore surgical and X-ray tables for veterinary clinics.',
      'Операционные и рентгеновские столы для ветеринарных клиник.'],
    photo:'veteriner_masasi-2'
  },
  {
    slug:'yedek-parcalar',name:['Yedek Parçalar','Spare Parts','Запасные части'],
    description:['Ameliyat masaları için destek ve kumandalar, anestezi cihazları için devre ve aksesuarlar.',
      'Table supports and hand controls, breathing circuits and anaesthesia accessories.',
      'Опоры и пульты для операционных столов, дыхательные контуры и принадлежности для анестезии.'],
    photo:'yedek_parca-7'
  }
];

const sections = [
  ...groups.slice(0,5).map(group=>group.name),
  ['Ameliyat masası yedek parçaları','Operating table spares','Запчасти для столов'],
  ['Anestezi cihazı yedek parçaları','Anaesthesia accessories','Принадлежности для анестезии']
];

const items = [];
function register(section, file, titles, docs = []) {
  titles.forEach((name, index) => {
    const id = file + '-' + (index+1);
    const sheet = docs[index] ? 'assets/docs/' + id + '.' + docs[index] : null;
    items.push({id, section, name, sheet, image:'assets/products/'+id+'.webp'});
  });
}

register(0,'ameliyat_masasi',[
  ['EH-5F Ameliyat Masası','EH-5F Operating Table','Операционный стол EH-5F'],
  ['Üniversal Ameliyat Masası','Universal Operating Table','Универсальный операционный стол'],
  ['Ortopedik Ameliyat Masası','Orthopaedic Operating Table','Ортопедический стол'],
  ['EM-4F Ameliyat Masası','EM-4F Operating Table','Операционный стол EM-4F']
], ['pdf','pdf','pdf','pdf']);
register(1,'anestezi_cihazi',[
  ['Manuel Anestezi Cihazı','Manual Anaesthesia Machine','Ручной наркозный аппарат'],
  ['Otomatik Anestezi Cihazı','Automatic Anaesthesia Machine','Автоматический наркозный аппарат'],
  ['Portatif Anestezi Cihazı','Portable Anaesthesia Machine','Портативный наркозный аппарат'],
  ['CWH-1020 Ventilatör','CWH-1020 Ventilator','Аппарат ИВЛ CWH-1020']
], ['pdf','pdf','pdf','pdf']);
register(2,'lambalar',[
  ['300 LED Ameliyat Lambası','300 LED Surgical Light','Светодиодный светильник 300'],
  ['500 LED Ameliyat Lambası','500 LED Surgical Light','Светодиодный светильник 500'],
  ['700/500 LED Ameliyat Lambası','700/500 LED Surgical Light','Светодиодный светильник 700/500'],
  ['500 Portatif Halojen Lamba','500 Mobile Halogen Light','Мобильная галогенная лампа 500'],
  ['700/500 Halojen Ameliyat Lambası','700/500 Halogen Surgical Light','Галогенный светильник 700/500']
], ['png','png','pdf','png','pdf']);
register(3,'jinekolojik_masa',[
  ['3 Fonksiyonlu Jinekolojik Masa','Three-Function Gynaecology Table','Трёхфункциональный гинекологический стол']
], ['pdf']);
register(4,'veteriner_masasi',[
  ['Veteriner Cerrahi Masası','Veterinary Surgical Table','Ветеринарный операционный стол'],
  ['Veteriner Röntgen Masası','Veterinary X-ray Table','Ветеринарный рентгеновский стол']
], ['pdf','pdf']);
register(5,'yedek_parca',[
  ['Anestezi Çerçevesi','Anaesthesia Screen Frame','Рамка для анестезии'],
  ['Baş Desteği','Head Support','Подголовник'],
  ['Çocuk Baş Simidi','Paediatric Head Ring','Детское подголовное кольцо'],
  ['Diz Desteği','Knee Support','Опора для колена'],
  ['Ayarlı Klemp · 304 Paslanmaz Döküm Kelepçe','Adjustable Clamp · 304 Stainless Steel Clamp','Регулируемый зажим · Нержавеющая сталь 304'],
  ['El Tutacağı','Hand Grip','Рукоятка'],
  ['Hidrolik Masa Kumandası','Hydraulic Table Control','Пульт гидравлического стола'],
  ['Jinekolojik Diz Desteği','Gynaecological Knee Support','Подколенная опора'],
  ['Kol Desteği','Arm Support','Подлокотник'],
  ['Lateral Femur Desteği','Lateral Femoral Support','Боковая опора для бедра'],
  ['Masa Kumandası','Table Hand Control','Пульт стола'],
  ['Omuz Desteği','Shoulder Support','Плечевая опора'],
  ['Bacak Pozisyonlandırma Botu','Leg Positioning Boot','Ботинок для фиксации ноги'],
  ['Proktoloji Aksesuar Takımı','Proctology Accessory Set','Проктологический набор'],
  ['Sabit Mengene','Fixed Clamp','Фиксированный зажим'],
  ['Serum Askısı','IV Stand','Инфузионная стойка'],
  ['El Bağlama Kemeri','Wrist Strap','Ремень для кисти'],
  ['Yan Destek','Lateral Support','Боковая опора'],
  ['Vücut Kemeri','Body Strap','Ремень для туловища'],
  ['Yetişkin Baş Simidi','Adult Head Ring','Подголовное кольцо для взрослых'],
  ['Geniş Yan Destek','Wide Lateral Support','Широкая боковая опора']
]);
register(6,'anestezi_aksesuar',[
  ['Çocuk Ventilatör Devresi · Tek su tutuculu, 120 cm / 15 mm','Paediatric Ventilator Circuit · 1 trap, 120 cm / 15 mm','Детский контур ИВЛ · 1 влагоуловитель, 120 см / 15 мм'],
  ['Çocuk Ventilatör Devresi · Çift su tutuculu, 120 cm / 15 mm','Paediatric Ventilator Circuit · 2 traps, 120 cm / 15 mm','Детский контур ИВЛ · 2 влагоуловителя, 120 см / 15 мм'],
  ['Yetişkin Ventilatör Devresi · Tek su tutuculu, 120 cm / 22 mm','Adult Ventilator Circuit · 1 trap, 120 cm / 22 mm','Взрослый контур ИВЛ · 1 влагоуловитель, 120 см / 22 мм'],
  ['Yetişkin Ventilatör Devresi · 105 cm / 22 mm','Adult Ventilator Circuit · 105 cm / 22 mm','Взрослый контур ИВЛ · 105 см / 22 мм'],
  ['Yetişkin Hasta Devresi · 105 cm / 22 mm','Adult Patient Circuit · 105 cm / 22 mm','Дыхательный контур для взрослых · 105 см / 22 мм'],
  ['Absorber Sistem','Absorber System','Система абсорбции'],
  ['Anestezi Balonu','Reservoir Bag','Дыхательный мешок'],
  ['Anestezi Maskesi','Anaesthesia Mask','Наркозная маска'],
  ['Batarya','Battery','Аккумулятор'],
  ['D-Lide Flow Sensör','D-Lide Flow Sensor','Датчик потока D-Lide'],
  ['Hasta Devresi Askı Kolu','Circuit Support Arm','Держатель контура'],
  ['Dräger Su Tutucu','Dräger Water Trap','Влагоуловитель Dräger'],
  ['Mindray Su Tutucu 1','Mindray Water Trap 1','Влагоуловитель Mindray 1'],
  ['Mindray Su Tutucu 2','Mindray Water Trap 2','Влагоуловитель Mindray 2'],
  ['Vaporizatör','Vaporiser','Испаритель'],
  ['Jackson Rees Sistemi','Jackson Rees System','Система Джексона — Риса'],
  ['Kanister Bakım Kiti','Canister Maintenance Kit','Комплект обслуживания канистры'],
  ['Kateter Mount','Catheter Mount','Катетерный соединитель'],
  ['Konnektörler','Connectors','Коннекторы'],
  ['Laringoskop Seti','Laryngoscope Set','Набор ларингоскопов'],
  ['Narko Bebek Sistemi','Infant Anaesthesia System','Система анестезии для младенцев'],
  ['Hasta Devresi Su Tutucu','Patient Circuit Water Trap','Влагоуловитель дыхательного контура'],
  ['Ambu Seti','Resuscitation Bag Set','Набор Амбу']
]);
