// Data from the corresponding local SMSMED sheets. For items without a
// sheet the descriptions identify visible parts or catalogue designations.
window.smsSpecs=function(i,l){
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
  const row=(a,b)=>rows.push([t(a),t(b)]);
  const height='Yükseklik|Height|Высота';
  if(i===1||i===3){
    row(board,'600 × 2150 mm');row(height,'730 – 1030 mm');
    row('Minderle yükseklik|Height with pad|С матрасом','780 – 1080 mm');
    row('Taşıma kapasitesi|Load capacity|Нагрузка','300 kg');
    row('Lateral eğim|Lateral tilt|Боковой наклон','±20°');
    row(back,'+60° / −40°');
    row('Opsiyonel kaydırma|Optional slide|Сдвиг (опция)','250 mm');
  }else if(i===0){
    row(board,'550 × 2150 mm');row(height,'700 – 1050 mm');
    row('Minderle yükseklik|Height with pad|С матрасом','750 – 1100 mm');
    row('Taşıma kapasitesi|Load capacity|Нагрузка','300 kg');
    row('Hareket sistemi|Drive|Привод','Elektrohidrolik|Electrohydraulic|Электрогидравлический');
    row('Kontrol|Control|Управление','Kablolu el kumandası|Wired handset|Проводной пульт');
    row('Aksesuarlar|Accessories|Принадлежности','Serum askısı ve diz destekleri|IV stand and knee rests|Стойка и опоры коленей');
  }else if(i===2){
    row('Donanım|Equipment|Оснащение',labels[1]);row('Destek|Support|Опора','Ayak tutucular|Foot supports|Фиксаторы стоп');
    row('Taşıma|Transport|Перемещение','Tekerlekli taşıyıcı|Trolley|Тележка');
  }else if(i===4||i===5){
    row('Gaz girişleri|Gas supply|Подача газа','O₂ · N₂O · Hava|O₂ · N₂O · Air|O₂ · N₂O · Воздух');
    row('Giriş basıncı|Inlet pressure|Давление','3 – 8 bar');
    row('CO₂ absorber|CO₂ absorber|Абсорбер CO₂',i===4?'1,5 / 2 L':'1 / 2 L');
    row('Çekmece seçenekleri|Drawer options|Ящики','2 / 3');
  }else if(i===6){
    row('Tasarım|Design|Конструкция','Portatif|Portable|Переносная');
    row('Akış göstergesi|Flow indicator|Индикатор потока','O₂ · N₂O');row('Taşıyıcı|Support|Опора',wheels);
  }else if(i===7){
    row('Ekran|Display|Дисплей','7″ TFT');row('Tidal hacim|Tidal volume|Дыхательный объём','20 – 1500 mL');
    row('Modlar|Modes|Режимы','VCV · PCV · PSV · SIMV · SIGH');
    row('Batarya|Battery|Батарея','12 V · > 2 h');
  }else if(i<13){
    row('Işık kaynağı|Light source|Источник света',i<11?'LED':'Halojen|Halogen|Галоген');
    row('Aydınlık düzeyi|Illuminance|Освещённость',['10.000 – 120.000','140.000','160.000 / 140.000','120.000','150.000 / 120.000'][i-8]+' lx');
    row('Renk sıcaklığı|Colour temperature|Цветовая температура',i===8?'4500 ± 500 K':i<11?'3600 – 5500 K':'4300 ± 500 K');
    row('Montaj|Mount|Крепление',i===9||i===11?wheels:'Tavan|Ceiling|Потолок');
  }else if(i===13){
    row(board,'620 × 1300 mm');row('Uzatılmış boy|Extended length|С удлинителем','1650 mm');
    row(height,'800 – 1000 mm');row(back,'60°');row('Ayak uzatması|Leg extension|Ножная секция','90°');row('Gövde|Body|Корпус',labels[1]);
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
    if(i===22||i===26)row('Tuş düzeni|Key layout|Клавиши','2 × 5');
    if(!labels.length){
      if(i>=37&&i<=41)labels.push(rows[1][1],'Ø '+rows[2][1]);
      else if(i===26)labels.push('2 × 5');
      else labels.push(smsLocale.pick(items[i].name,l).split(' · ')[0]);
    }
  }
  return {rows,labels:smsParts[i]?.map(([,point,name])=>t(name))||labels.map(t)};
};
