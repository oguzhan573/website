// Data from the corresponding local SMSMED sheets. For items without a
// sheet the descriptions identify visible parts or catalogue designations.
// tr, en, ru, zh, ar, fr, de, es in the same order as smsLocale.codes.
const smsTerms=Object.fromEntries(`visible|Görseldeki parçalar|Pictured parts|Детали на фото|图示部件|الأجزاء الظاهرة|Pièces illustrées|Abgebildete Teile|Piezas ilustradas
trigger|Basınç tetikleme|Pressure trigger|Триггер давления|压力触发|التحفيز بالضغط|Déclenchement en pression|Drucktrigger|Disparo por presión
cutoff|N₂O kesme koşulu|N₂O shutoff condition|Условие отсечки N₂O|N₂O 切断条件|شرط قطع N₂O|Condition de coupure N₂O|N₂O-Abschaltung|Corte de N₂O
valve|O₂ taze gaz valfi kapalı veya O₂ basıncı < 2,5 bar|O₂ fresh gas valve closed or O₂ pressure < 2.5 bar|Клапан свежего O₂ закрыт или давление O₂ < 2,5 бар|O₂ 新鲜气体阀关闭或 O₂ 压力 < 2.5 bar|إغلاق صمام الأكسجين الطازج أو ضغط O₂ أقل من 2.5 بار|Vanne de gaz frais O₂ fermée ou pression O₂ < 2,5 bar|O₂-Frischgasventil geschlossen oder O₂-Druck < 2,5 bar|Válvula de gas fresco O₂ cerrada o presión de O₂ < 2,5 bar
head|Baş bölümü|Head section|Головная секция|头板|قسم الرأس|Têtière|Kopfteil|Cabezal
seat|Oturma bölümü|Seat section|Сиденье|座板|قسم المقعد|Assise|Sitzteil|Asiento
back|Sırt ölçüleri|Backrest dimensions|Размеры спинки|背板尺寸|أبعاد الظهر|Dimensions du dossier|Rückenmaße|Medidas del respaldo
feet|Sağ ve sol ayak bölümleri|Right and left leg sections|Правая и левая ножные секции|左右腿板|قسما الساقين الأيمن والأيسر|Jambières droite et gauche|Beinteile rechts und links|Perneras derecha e izquierda
manual|Manuel|Manual|Ручной|手动|يدوي|Manuel|Manuell|Manual
detach|Çıkarılabilir|Removable|Съёмный|可拆卸|قابل للإزالة|Amovible|Abnehmbar|Desmontable
legs|Ayak hareketi (pistonlu)|Leg motion (piston)|Ход ножной секции (поршень)|腿板运动（活塞）|حركة الساقين (مكبس)|Mouvement des jambières (piston)|Beinverstellung (Kolben)|Movimiento de perneras (pistón)
abduction|Yana açılma|Outward rotation|Разведение|外展|فتح جانبي|Abduction|Abspreizung|Apertura lateral
electro|Elektromekanik|Electromechanical|Электромеханический|机电式|كهروميكانيكي|Électromécanique|Elektromechanisch|Electromecánico
kidney|Böbrek cerrahisi pozisyonu|Kidney surgery position|Положение для операций на почках|肾脏手术体位|وضعية جراحة الكلى|Position de chirurgie rénale|Nierenlagerung|Posición renal
bridge|Manuel böbrek elevatörü|Manual kidney elevator|Ручной почечный валик|手动腰桥|رافع الكلى اليدوي|Billot rénal manuel|Manuelle Nierenbrücke|Elevador renal manual
sections|Tüm bölümler|All sections|Все секции|所有部位|جميع الأقسام|Toutes les sections|Alle Segmente|Todas las secciones
power|Şebeke beslemesi|Mains supply|Сетевое питание|电源|التغذية الكهربائية|Alimentation secteur|Netzversorgung|Alimentación eléctrica
charge|Akü şarj voltajı|Charging voltage|Напряжение зарядки|充电电压|جهد الشحن|Tension de charge|Ladespannung|Tensión de carga
remote|El kumandası voltajı|Handset voltage|Напряжение пульта|手控器电压|جهد وحدة التحكم|Tension de télécommande|Handschalterspannung|Tensión del mando
motor|Motor beslemesi|Motor supply|Питание двигателя|电机电源|تغذية المحرك|Alimentation moteur|Motorversorgung|Alimentación del motor
battery|Kuru tip, bakım gerektirmeyen|Dry, maintenance-free|Сухая, необслуживаемая|免维护干式|جافة لا تتطلب صيانة|Sèche, sans entretien|Trocken, wartungsfrei|Seca, sin mantenimiento
runtime|Batarya süresi|Battery runtime|Время работы от батареи|电池续航|مدة تشغيل البطارية|Autonomie|Akkulaufzeit|Autonomía
cells|Akü kapasitesi|Battery capacity|Ёмкость аккумулятора|电池容量|سعة البطارية|Capacité de batterie|Akkukapazität|Capacidad de batería
reverse|Ters Trendelenburg|Reverse Trendelenburg|Обратный Тренделенбург|反特伦德伦堡位|ترندلينبورغ العكسي|Proclive|Anti-Trendelenburg|Trendelenburg inverso
air|Hava|Air|Воздух|空气|هواء|Air|Luft|Aire
gauges|Hat manometreleri|Pipeline gauges|Манометры сети|管路压力表|مقاييس ضغط الخط|Manomètres du réseau|Leitungsmanometer|Manómetros de línea
flush|Oksijen akışı (flush)|Oxygen flush|Быстрая подача O₂|快速供氧|تدفق الأكسجين السريع|Oxygène rapide|O₂-Flush|Flujo rápido de oxígeno
inlets|Tüp girişleri|Cylinder inlets|Входы баллонов|气瓶接口|مداخل الأسطوانات|Entrées bouteilles|Flaschenanschlüsse|Entradas de botellas
holder|Tüp tutucular|Cylinder holders|Держатели баллонов|气瓶架|حوامل الأسطوانات|Supports de bouteilles|Flaschenhalter|Soportes de botellas
reg|Regülatör|Regulator|Редуктор|调压器|منظّم الضغط|Détendeur|Druckregler|Regulador
safety|Emniyet valfi|Safety valve|Предохранительный клапан|安全阀|صمام الأمان|Soupape de sécurité|Sicherheitsventil|Válvula de seguridad
stations|İstasyon sayısı|Stations|Число станций|工位数|عدد المحطات|Nombre de postes|Stationen|Estaciones
sockets|Elektrik prizleri|Power sockets|Розетки|电源插座|المقابس|Prises électriques|Steckdosen|Tomas eléctricas
shelf|Monitör rafı|Monitor shelf|Полка монитора|监护仪架|رف الشاشة|Étagère moniteur|Monitorablage|Estante de monitor
flow|Debi ve sıcaklık kompanzasyonu|Flow and temperature compensation|Компенсация потока и температуры|流量和温度补偿|تعويض التدفق والحرارة|Compensation du débit et de la température|Durchfluss- und Temperaturkompensation|Compensación de caudal y temperatura
suction|Aspirasyon|Suction|Аспирация|吸引|الشفط|Aspiration|Absaugung|Aspiración
vacuum|Vakumlu, opsiyonel enjektör|Vacuum, optional injector|Вакуум, инжектор опционально|真空，可选喷射器|تفريغ، حاقن اختياري|Vide, injecteur en option|Vakuum, Injektor optional|Vacío, inyector opcional
auto|Otoklavlanabilir|Autoclavable|Автоклавируемый|可高压灭菌|قابل للتعقيم بالبخار|Autoclavable|Autoklavierbar|Autoclavable
ratio|Minimum O₂ oranı|Minimum O₂ fraction|Минимальная доля O₂|最低氧浓度|أدنى نسبة O₂|Fraction minimale d’O₂|O₂-Mindestanteil|Fracción mínima de O₂
freq|Solunum frekansı|Respiratory rate|Частота дыхания|呼吸频率|معدل التنفس|Fréquence respiratoire|Atemfrequenz|Frecuencia respiratoria
time|İnspirasyon süresi|Inspiratory time|Время вдоха|吸气时间|زمن الشهيق|Temps inspiratoire|Inspirationszeit|Tiempo inspiratorio
pressure|Hava yolu basıncı|Airway pressure|Давление в дыхательных путях|气道压力|ضغط مجرى الهواء|Pression des voies aériennes|Atemwegsdruck|Presión de vía aérea
monitor|İzleme|Monitoring|Мониторинг|监测|المراقبة|Surveillance|Überwachung|Monitorización
alarm|Alarmlar|Alarms|Сигналы тревоги|报警|الإنذارات|Alarmes|Alarme|Alarmas
loss|Şebeke kesintisi|Mains failure|Нет сетевого питания|断电|انقطاع الكهرباء|Coupure secteur|Netzausfall|Corte de red
wave|Dalga biçimleri|Waveforms|Кривые|波形|الموجات|Courbes|Kurven|Curvas
curves|Basınç–zaman, akış–zaman|Pressure–time, flow–time|Давление–время, поток–время|压力–时间、流量–时间|الضغط والزمن، التدفق والزمن|Pression–temps, débit–temps|Druck–Zeit, Fluss–Zeit|Presión–tiempo, flujo–tiempo
pneumatic|Elektronik kontrollü, pnömatik|Electronically controlled, pneumatic|Пневматический с электронным управлением|电控气动|هوائي بتحكم إلكتروني|Pneumatique à commande électronique|Elektronisch gesteuert, pneumatisch|Neumático con control electrónico
group|Hasta grubu|Patient group|Группа пациентов|患者群体|فئة المرضى|Groupe de patients|Patientengruppe|Grupo de pacientes
child|Çocuk|Paediatric|Дети|儿童|أطفال|Pédiatrique|Kinder|Pediátrico
adult|Yetişkin|Adult|Взрослые|成人|بالغون|Adulte|Erwachsene|Adultos
bariatric|Bariatrik|Bariatric|Бариатрические пациенты|减重手术患者|مرضى السمنة|Bariatrique|Bariatrisch|Bariátrico
spot|Işık alanı çapı|Spot diameter|Диаметр пятна|光斑直径|قطر البقعة|Diamètre du champ|Leuchtfelddurchmesser|Diámetro del campo
depth|Aydınlatma derinliği|Illumination depth|Глубина освещения|照明深度|عمق الإضاءة|Profondeur d’éclairage|Ausleuchtungstiefe|Profundidad de iluminación
watts|Giriş gücü|Input power|Потребляемая мощность|输入功率|قدرة الإدخال|Puissance absorbée|Leistungsaufnahme|Potencia de entrada
led|LED gücü|LED power|Мощность светодиодов|LED 功率|قدرة LED|Puissance LED|LED-Leistung|Potencia LED
life|LED ömrü|LED life|Срок службы LED|LED 寿命|عمر LED|Durée de vie LED|LED-Lebensdauer|Vida útil LED
dimmer|Işık ayarı|Dimming|Регулировка света|调光|تعديل الإضاءة|Variation d’intensité|Helligkeitsregelung|Regulación de luz
levels|Kademe sayısı|Steps|Число ступеней|档位数|عدد المستويات|Nombre de niveaux|Stufen|Niveles
focus|Odaklama|Focus|Фокусировка|对焦|التركيز|Mise au point|Fokussierung|Enfoque
electric|Elektrikli|Electric|Электрический|电动|كهربائي|Électrique|Elektrisch|Eléctrico
minimum|Minimum montaj yüksekliği|Minimum installation height|Мин. высота монтажа|最低安装高度|أدنى ارتفاع للتركيب|Hauteur minimale d’installation|Mindestmontagehöhe|Altura mínima de instalación
temp|Cerrah başı seviyesinde ısınma|Temperature rise at surgeon’s head|Нагрев на уровне головы хирурга|术者头部温升|ارتفاع الحرارة عند رأس الجرّاح|Échauffement à la tête du chirurgien|Erwärmung am Kopf des Operateurs|Calentamiento en la cabeza del cirujano
field|Cerrahi alanda ısınma|Surgical field temperature rise|Нагрев операционного поля|术野温升|ارتفاع حرارة المجال الجراحي|Échauffement du champ opératoire|Erwärmung im OP-Feld|Calentamiento del campo quirúrgico
distance|Çalışma mesafesi|Working distance|Рабочее расстояние|工作距离|مسافة العمل|Distance de travail|Arbeitsabstand|Distancia de trabajo
vertical|Dikey ayar aralığı|Vertical travel|Вертикальный ход|垂直调节范围|نطاق الضبط الرأسي|Course verticale|Vertikalverstellung|Recorrido vertical
install|Montaj yüksekliği|Installation height|Высота монтажа|安装高度|ارتفاع التركيب|Hauteur d’installation|Montagehöhe|Altura de instalación
backup|Yedek ampule geçiş|Backup bulb switchover|Переключение на резервную лампу|备用灯切换|التبديل للمصباح الاحتياطي|Passage à l’ampoule de secours|Umschaltung auf Ersatzlampe|Cambio a la bombilla de reserva
foot|Ayak kumandası|Foot control|Ножная педаль|脚踏开关|تحكم بالقدم|Pédale|Fußschalter|Pedal
hand|El kumandası|Hand control|Ручной пульт|手控器|تحكم يدوي|Télécommande|Handschalter|Mando manual
heel|Topuk desteği|Heel support|Опора пятки|脚跟支撑|مسند الكعب|Appui-talon|Fersenstütze|Apoyo de talón
tel|Teleskopik, sağa ve sola ayarlanabilir|Telescopic, adjustable left and right|Телескопическая, поворот в обе стороны|伸缩式，左右可调|تلسكوبي قابل للضبط يمينًا ويسارًا|Télescopique, réglable à gauche et à droite|Teleskopisch, beidseitig verstellbar|Telescópico, ajustable a ambos lados
layout|Bölüm sayısı|Number of sections|Число секций|分段数量|عدد الأقسام|Nombre de sections|Anzahl der Segmente|Número de secciones
cushion|Döşeme|Upholstery|Обивка|面料|التنجيد|Revêtement|Bezug|Tapizado
type|Ürün tipi|Product type|Тип изделия|产品类型|نوع المنتج|Type de produit|Produkttyp|Tipo de producto
notes|Kaynak|Source|Источник|来源|المصدر|Source|Quelle|Fuente
sms|SMSMED ürün kataloğu|SMSMED product catalogue|Каталог SMSMED|SMSMED 产品目录|كتالوج منتجات SMSMED|Catalogue SMSMED|SMSMED-Produktkatalog|Catálogo de SMSMED
brochure|Broşür|Brochure|Брошюра|产品手册|الكتيب|Brochure|Broschüre|Folleto
page|Sayfa|Page|Страница|页|الصفحة|Page|Seite|Página
photo|Ürün görseli|Product image|Изображение изделия|产品图|صورة المنتج|Photo du produit|Produktbild|Imagen del producto
external|Harici kol|External arm|Внешний кронштейн|外接支臂|ذراع خارجي|Bras externe|Externer Arm|Brazo externo
panel|Kontrol tuşları|Control buttons|Кнопки управления|控制按键|أزرار التحكم|Touches de commande|Bedientasten|Botones de control
nominal|Nominal güç|Rated power|Номинальная мощность|额定功率|القدرة الاسمية|Puissance nominale|Nennleistung|Potencia nominal
aux|Yardımcı donanım|Additional equipment|Оснащение|辅助装置|تجهيزات إضافية|Équipement complémentaire|Zusatzausstattung|Equipamiento adicional
extras|Atık küveti ve havlu askısı|Waste basin and towel rail|Лоток и полотенцедержатель|污物盆和毛巾架|حوض نفايات وحامل مناشف|Bac et porte-serviettes|Auffangschale und Handtuchhalter|Cubeta y toallero
parameters|Teknik tablo|Parameter table|Таблица параметров|参数表|جدول المواصفات|Tableau technique|Datentabelle|Tabla técnica
summary|Tanıtım metni|Overview|Описание|产品说明|الوصف|Présentation|Beschreibung|Descripción`.split('\n').map(line=>{
  const [key,...values]=line.split('|');
  return [key,values];
}));
window.smsSpecs=function(i,l=0){
  const t=str=>smsLocale.pick(str.split('|'),l);
  const pad='Parçalı minder|Sectional pads|Секции матраса';
  const board='Tabla|Tabletop|Столешница',lift='Makaslı mekanizma|Scissor lift|Подъёмник';
  const back='Sırt bölümü|Backrest|Спинная секция',arm='Mafsallı kol|Articulated arm|Шарнирный рычаг';
  const wheels='Mobil ayak|Mobile base|Мобильная опора',head='Lamba başlığı|Light head|Светильник';
  const vapor='Vaporizatör|Vaporiser|Испаритель',rot='Rotametre|Rotameter|Ротаметр';
  const labels=[
    [t(back)+' · +80° / −40°',t('Kolon|Column|Колонна')+' · 700 – 1050 mm'],[t(board)+' · 600 × 2150 mm',t('Minderle|With pad|С матрасом')+' · 780 – 1080 mm'],[pad,'Traksiyon seti|Traction set|Вытяжение'],[t(back)+' · +60° / −40°',t('Minderle|With pad|С матрасом')+' · 780 – 1080 mm'],
    [t(rot)+' · 3',vapor],[t(rot)+' · 3','CO₂ · 1 / 2 L'],[rot,vapor],
    ['Körük|Bellows|Мех','7″ TFT ekran|7″ TFT display|Экран TFT 7″'],[arm,'LED · 10.000 – 120.000 lx'],
    ['LED · 140.000 lx',wheels],['160.000 lx','140.000 lx'],['120.000 lx',wheels],['150.000 lx','120.000 lx'],
    ['Deri döşeme|Leather upholstery|Кожаная обивка','Elektrostatik boya|Electrostatic paint|Электростатическая окраска'],[board,lift],['Röntgen tablası|X-ray top|Рентген-стол',lift]
  ][i]||({
  "21":["El tutacağı|Hand grip|Рукоятка","Sabit mengene|Fixed clamp|Неподвижный зажим"],
  "24":["Kol minderi|Arm pad|Подушка","Sabit mengene|Fixed clamp|Неподвижный зажим"],
  "25":["Femur desteği|Femoral support|Опора бедра","Sabit mengene|Fixed clamp|Неподвижный зажим"],
  "28":["Bot kayışı|Boot strap|Ремешок","Taşıyıcı kol|Support arm|Опора"],
  "29":["Üst minder|Upper pad|Верхняя подушка","Destek minderi|Support pad|Опорная подушка","Sıkma kolu|Tightening lever|Зажимной рычаг"],
  "48":["Hazne|Collector|Ёмкость","Bağlantı ucu|Connector|Штуцер"],
  "49":["Hazne|Collector|Ёмкость","Bağlantı ucu|Connector|Штуцер"],
  "50":["Hazne|Collector|Ёмкость","Bağlantı ucu|Connector|Штуцер"],
  "20": [
    "Ayarlı klemp|Adjustable clamp|Регулируемый зажим",
    "Sıkma kolu|Tightening lever|Зажимной рычаг"
  ],
  "22": [
    "Tuş takımı|Keypad|Клавиатура",
    "Spiral kablo|Coiled cable|Витой кабель"
  ],
  "23": [
    "Destek kayışı|Strap|Ремень",
    "Destek mili|Support rod|Стержень"
  ],
  "27": [
    "Destek minderi|Shoulder pad|Плечевая подушка",
    "Sabit mengene|Fixed clamp|Неподвижный зажим"
  ],
  "30": [
    "Sıkma düğmesi|Clamping knob|Винт",
    "Vidalı kol|Screw lever|Рычаг"
  ],
  "31": [
    "Askı kancası|IV hook|Крючок",
    "Sabitleme vidası|Locking screw|Фиксатор"
  ],
  "33": [
    "Kavisli minder|Curved pad|Изогнутая подушка",
    "Sıkma düğmesi|Clamping knob|Винт"
  ]
}[i])||[];
  const rows=[];
  const text=s=>t(s).replace(/@(\w+)/g,(_,key)=>smsTerms[key][l]);
  const row=(a,b)=>rows.push([text(a),text(b)]);
  const height='Yükseklik|Height|Высота',capacity='Taşıma kapasitesi|Load capacity|Нагрузка';
  const drive='Hareket sistemi|Drive|Привод',battery='Batarya|Battery|Батарея',option=t('Opsiyon|Option|Опция');
  const lateral='Lateral eğim|Lateral tilt|Боковой наклон';
  const control='Kontrol|Control|Управление';
  if(i===0||i===1||i===3){
    const eh=i===0;
    row(board,eh?'550 × 2150 mm':'600 × 2150 mm');
    row(height,eh?'700 – 1050 mm':'730 – 1030 mm');
    row('Minderle yükseklik|Height with pad|С матрасом',eh?'750 – 1100 mm':'780 – 1080 mm');
    row(capacity,'300 kg');
    row(drive,eh?'Elektrohidrolik|Electrohydraulic|Электрогидравлический':'@electro');
    row('@head',eh?'310 × 550 mm':'225 × 355 mm');
    row('@back','530 × 625 mm');
    row('@seat','530 × 530 mm');
    row('@feet','2 × (255 × 710 mm)');
    row('@head · @manual',(eh?'+90°':'+55°')+' / −90° · @detach');
    row(back,(eh?'+80°':'+60°')+' / −40° (±15°)');
    row('@legs',(eh?'+30°':'+20°')+' / −90° · @detach');
    row('@abduction','90°');
    row(lateral,eh?'±30°':'±20°');
    row('Trendelenburg','30°');
    row('@reverse',eh?'30°':'25°');
    if(i!==3)row('Opsiyonel kaydırma|Optional slide|Сдвиг (опция)',eh?'400 mm':'250 mm');
    row('@kidney','125°');
    if(eh){
      row('Flex / Reflex','125 mm × 215 mm');
      row('X-Ray / C-Arm','@sections');
      row('@bridge','12 mm');
    }
    row('@power','230 V · 50 Hz');
    row('@charge','24 V DC');
    row('@remote','5 V DC');
    row('@motor','220 V AC / 24 V DC · 10 A');
    row(battery,'@battery');
    row('@cells','7 Ah · 12 V DC');
    row('@runtime','45 min');
  }else if(i===2){
    row('Donanım|Equipment|Оснащение',labels[1]);row('Destek|Support|Опора','Ayak tutucular|Foot supports|Фиксаторы стоп');
    row('Taşıma|Transport|Перемещение','Tekerlekli taşıyıcı|Trolley|Тележка');
  }else if(i<=7){
    if(i===4||i===5){
      row('Gaz girişleri|Gas supply|Подача газа','O₂ · N₂O · Hava|O₂ · N₂O · Air|O₂ · N₂O · Воздух');
      row('Giriş basıncı|Inlet pressure|Давление','3 – 8 bar · NIST');
      row('CO₂ absorber|CO₂ absorber|Абсорбер CO₂',i===4?'1,5 / 2 L':'1 / 2 L');
      row('@gauges','0 – 10 bar');
      row('@flush','50 L/min (3 – 8 bar)');
      row(t(rot)+' · O₂','0 – 10 L/min');
      row(t(rot)+' · N₂O','0 – 12 L/min');
      row(t(rot)+' · @air',i===4?'0 – 15 L/min':'0 – 12 L/min');
      row('@inlets','O₂ · N₂O');
      row('@holder','2 × 10 L');
      row('@reg · '+option,'O₂ / N₂O · PIN Index');
      row('@reg · O₂','0 – 250 bar');
      row('@reg · N₂O','0 – 100 bar');
      row('@ratio','25%');
      row('@cutoff','@valve');
      row(t(vapor)+' · @stations','Selectatec · 2 / 3');
      row(vapor,'@flow');
      row('CO₂ · @safety','100 cmH₂O · @auto');
      row('@suction','@vacuum');
      row('@shelf','1 · @external ('+option+')');
      row('@sockets','3 / 4');
      row('Çekmece seçenekleri|Drawer options|Ящики','2 / 3');
    }
    if(i===6){
      row('Tasarım|Design|Конструкция','Portatif|Portable|Переносная');
      row('Akış göstergesi|Flow indicator|Индикатор потока','O₂ · N₂O');row('Taşıyıcı|Support|Опора',wheels);
      row('Donanım|Equipment|Оснащение',vapor);
    }
    if(i===5||i===7){
      row('Ekran|Display|Дисплей','7″ TFT');
      row('Tidal hacim|Tidal volume|Дыхательный объём','20 – 1500 mL');
      row('Modlar|Modes|Режимы',i===5?'VCV · PCV · PSV · SIMV · SIGH · STANDBY · MANUAL (BAG)':'VCV · PCV · SIMV · SIGH · STANDBY · MANUAL (BAG)');
      row(control,'@pneumatic');
      row('@group','@child – @bariatric');
      row('I:E','4:1 – 1:8');
      row('@freq','1 – 100 bpm');
      row('@freq · VCV / MANUAL','4 – 65 bpm');
      row('@freq · SIMV','1 – 40 bpm');
      row('@time · SIMV','0,2 – 6,0 s (I:E ≤ 4)');
      if(i===7)row('@trigger','−20 – +20 cmH₂O');
      row('@pressure','−2 – 10 kPa');
      row('@pressure · @monitor','0 – 10 kPa');
      row('@safety','6 kPa');
      row('@monitor','VT · MV · BPM · Paw · FiO₂ · PEEP · I:E · Ppeak');
      row('@wave','@curves');
      row('@alarm','Paw · MV · FiO₂ · @loss');
      row('@power','220 V AC ±10% · 50 Hz ±2%');
      row(battery,'12 V · > 2 h');
    }
  }else if(i<13){
    row('Işık kaynağı|Light source|Источник света',i<11?'LED':'Halojen|Halogen|Галоген');
    row('Aydınlık düzeyi|Illuminance|Освещённость',['10.000 – 120.000','140.000','160.000 / 140.000','120.000','150.000 / 120.000'][i-8]+' lx');
    row('Renk sıcaklığı|Colour temperature|Цветовая температура',i===8?'4500 ± 500 K':i<11?'3600 – 5500 K':'4300 ± 500 K');
    const ceiling=t('Tavan|Ceiling|Потолок');
    row('Montaj|Mount|Крепление',i===8?ceiling+' / '+t(wheels):i===9||i===11?wheels:ceiling);
    row('CRI',i===8?'Ra ≥ 90':i<11?'Ra 95 · R9 90 · R13 92':'≥97%');
    if(i===8){
      row('@spot · D50','65 mm');row('@depth','80 cm');
      row('@led','20 × 1 W');row('@nominal','70 W');
      row('@panel','3');
      row('@life · @parameters','60.000 h');
      row('@life · @summary','50.000 h');
    }else if(i<11){
      row('@dimmer','25 – 100%');
      row('@levels','10');
      row('@spot · D50','150 / 120 mm');row('@spot · D10','280 / 230 mm');
      row('@depth','140 / 120 cm');
      row('UV','0,002 W/m²');
      row('@focus','@manual / @electric ('+option+')');
      row('@led','60 × 1 W / 45 × 1 W');
      row('@watts','85 / 65 W');row('@life','50.000 h');
      row('@minimum','2,8 m');
    }else{
      row('@spot','120 – 320 mm');row('@depth','≥800 mm');
      row('@levels','8');row('@field','≤8 °C');
      row('@distance','55 – 170 cm');row('@vertical','115 cm');
      row('@install','275 – 310 cm');
      row('@backup','≤0,5 s');
    }
    if(i!==8)row('@temp','≤2 °C');
    row('@power',i<11?'220 V · 50 Hz':'220 V ±22 V · 50 Hz ±1 Hz');
    if(i===8||i>=11)row(battery,option);
  }else if(i===13){
    row(board,'620 × 1300 mm');row('Uzatılmış boy|Extended length|С удлинителем','1650 mm');
    row(height,'800 – 1000 mm');row(capacity,'120 – 160 kg');row(back,'60°');
    row('Trendelenburg','25°');row('@reverse','35°');row(lateral,'±20°');
    row('@layout','3');
    row('Ayak uzatması|Leg extension|Ножная секция','90° · @detach');
    row(control,'@hand · @foot ('+option+')');
    row('@heel','@tel');row('@aux','@extras');
    row('Gövde|Body|Корпус',labels[1]);row('@cushion',labels[0]);
  }else if(i===14){
    row('Konum|Position|Положение','Trendelenburg / Ters Trendelenburg|Trendelenburg / Reverse|Тренделенбург / обратный');
    row(height,'Ayarlanabilir|Adjustable|Регулируемая');row('Opsiyon|Option|Опция','Yanal eğim|Lateral tilt|Боковой наклон');
  }else if(i===15){
    row(board,'Röntgen|X-ray|Рентген');row('Taşıyıcı|Support|Опора',lift);row('Taban|Base|Основание',wheels);
  }else{
    row('Ürün grubu|Product group|Группа',smsLocale.pick(sections[items[i].section],l));
    if(i===20)row('Malzeme|Material|Материал','304 paslanmaz çelik|304 stainless steel|Нержавеющая сталь 304');
    if(i>=37&&i<=41){
      row('Uzunluk|Length|Длина',i<=39?'120 cm':'105 cm');row('Çap|Diameter|Диаметр',i<=38?'15 mm':'22 mm');
      if(i<=39)row('Su tutucu|Water trap|Влагоуловитель',i===38?'2':'1');
    }
    if(i===22||i===26)row('Tuş düzeni|Key layout|Клавиши',i===22?'2 × 5 + ON/OFF':'2 × 5');
    if(i===18||i===35||i>=37&&i<=41)row('@group',i===18||i===37||i===38?'@child':'@adult');
    row('@type',smsLocale.pick(items[i].name,l).split(' · ')[0]);
    // These are visible features, not measurements or a list of supplied parts.
    const pictured=smsParts[i]?.map(([,point,name])=>name)||labels;
    if(pictured.length){
      const selected={16:[0],19:[0],21:[0],22:[0,2],23:[1],24:[0],25:[0],26:[1],36:[0],53:[0]}[i];
      const parts=selected?selected.map(k=>pictured[k]):pictured;
      row('@visible',parts.map(t).join(' · '));
    }
    if(!labels.length){
      if(i>=37&&i<=41)labels.push(rows[1][1],'Ø '+rows[2][1]);
      else if(i===26)labels.push('2 × 5');
      else labels.push(smsLocale.pick(items[i].name,l).split(' · ')[0]);
    }
  }
  const pg=['1–2',1,1,1,2,2,1,1,0,0,1,0,1,'1–2',1,1][i];
  const source=text('@notes')+' · '+(i>=16?text('@sms'):text('@brochure')+
    (pg?' · '+text('@page')+' '+pg:'')+([2,6,15].includes(i)?' · '+text('@photo'):''));
  return {rows,source,labels:smsParts[i]?.map(([,point,name])=>t(name))||labels.map(t)};
};
