// Shared, localised product controls. Locale order matches smsLocale.codes.
(()=>{
const rows=`normal|Normal|Normal|Обычный|标准|عادي|Normal|Normal|Normal
parts|Parçalarına ayır|Explode|Разобрать|分解|تفكيك|Vue éclatée|Zerlegen|Desmontar
xray|X-Ray|X-Ray|Рентген|透视|شفاف|Rayons X|Röntgen|Rayos X
run|Çalıştır|Run demo|Демонстрация|演示|تشغيل|Démonstration|Vorführen|Demostración
all|Otomatik|Auto|Авто|自动|تلقائي|Auto|Auto|Auto
lift|Yükseklik|Height|Высота|高度|الارتفاع|Hauteur|Höhe|Altura
back|Sırtlık|Backrest|Спинка|靠背|الظهر|Dossier|Rücken|Respaldo
legs|Ayaklar|Legs|Ножные секции|腿板|الأرجل|Jambières|Beinteile|Piernas
tilt|Eğim|Tilt|Наклон|倾斜|الميل|Inclinaison|Neigung|Inclinación
power|Işık şiddeti|Brightness|Яркость|亮度|السطوع|Intensité|Helligkeit|Intensidad
demo|Temsili gösterim · Teknik çizim değildir|Illustration only · Not an engineering drawing|Иллюстрация, не технический чертёж|示意图，非工程图|عرض توضيحي وليس رسماً هندسياً|Illustration sans valeur de plan technique|Schematische Darstellung, keine technische Zeichnung|Ilustración orientativa, sin valor de plano técnico
compare|Karşılaştır|Compare|Сравнить|对比|مقارنة|Comparer|Vergleichen|Comparar
linked|Eş zamanlı döndürme|Linked rotation|Синхронное вращение|同步旋转|دوران متزامن|Rotation synchronisée|Synchron drehen|Giro sincronizado
print|Teknik föy · PDF|Data sheet · PDF|Спецификация · PDF|参数表 · PDF|المواصفات · PDF|Fiche technique · PDF|Datenblatt · PDF|Ficha técnica · PDF
details|Ürün sayfası|Product page|Страница изделия|产品页面|صفحة المنتج|Fiche produit|Produktseite|Página de producto
catalog|Kataloğa dön|Back to catalogue|К каталогу|返回目录|العودة إلى الكتالوج|Retour au catalogue|Zum Katalog|Volver al catálogo
quality|Kalite ve belgeler|Quality and documents|Качество и документы|质量与文件|الجودة والوثائق|Qualité et documents|Qualität und Dokumente|Calidad y documentos
factory|Üretim tesisimiz|Our production facility|Наше производство|生产基地|منشأة الإنتاج|Notre usine|Unsere Fertigung|Nuestra planta
headline|Türkiye’de tasarlıyoruz. Dünyaya üretiyoruz.|Designed in Türkiye. Made for the world.|Проектируем в Турции. Производим для мира.|土耳其设计，面向全球生产。|نصمّم في تركيا وننتج للعالم.|Conçu en Turquie. Fabriqué pour le monde.|In der Türkei entwickelt. Für die Welt gefertigt.|Diseñamos en Turquía. Fabricamos para el mundo.
sample|Temsili üretim görüntüleri|Illustrative production footage|Иллюстративная съёмка|生产示意影像|لقطات إنتاج توضيحية|Images de production illustratives|Beispielaufnahmen der Fertigung|Imágenes ilustrativas de producción
cert|Ürüne ait uygunluk belgesini talep edin|Request product conformity documentation|Запросить документы о соответствии|索取产品合规文件|طلب وثائق المطابقة|Demander les documents de conformité|Konformitätsunterlagen anfordern|Solicitar documentos de conformidad
process|Üretim sürecini izle|Follow production|Проследить производство|查看生产流程|متابعة الإنتاج|Suivre la fabrication|Fertigung verfolgen|Ver la fabricación
route|İhracat rotası|Export route|Маршрут экспорта|出口路线|مسار التصدير|Itinéraire d’exportation|Exportroute|Ruta de exportación`;
const messages=Object.fromEntries(rows.split('\n').map(line=>{const [key,...a]=line.split('|');return [key,a]}));
const tr=window.smsText=key=>smsLocale.pick(messages[key]||copy[key]||[key]);
const small=navigator.connection?.saveData||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4||matchMedia('(max-width:720px)').matches;
let samples=0,total=0;
window.smsBudget={small,ratio:small?1.35:2,sample(ms){
 if(ms<5||ms>175)return;
 samples++;total+=ms;
 if(samples<36)return;
 const old=this.ratio;
 if(total/samples>37)this.ratio=Math.max(1,this.ratio-.2);
 else if(total/samples<19)this.ratio=Math.min(small?1.35:2,this.ratio+.1);
 samples=total=0;return old!==this.ratio;
}};
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
window.smsControls=(host,index,refresh)=>{
 const table=index<4||index===13,lamp=index>=8&&index<13;
 const state={mode:'normal',axis:'all',power:.85,time:0,amount:0};
 const panel=document.createElement('div');panel.className='lab';
 const buttons=keys=>keys.map(key=>'<button type="button" data-mode="'+key+'">'+tr(key)+'</button>').join('');
 panel.innerHTML='<div class="lab-modes">'+buttons(['normal','parts','xray',...(index<14?['run']:[])])+'</div>'+
 '<div class="lab-motion" hidden>'+(table?buttons(['all','lift','back',...(index===2?[]:['legs']),'tilt']):lamp?'<label>'+tr('power')+' <input type="range" min="0" max="100" value="85"></label>':'')+'</div>'+
 '<small hidden>'+tr('demo')+'</small>';
 host.append(panel);
 const update=()=>{
   panel.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String([state.mode,state.axis].includes(b.dataset.mode))));
   panel.querySelector('.lab-motion').hidden=state.mode!=='run'||!(table||lamp);
   panel.querySelector('small').hidden=state.mode==='normal';
   host.closest('.studio,dialog')?.classList.toggle('is-scan',state.mode==='xray');
   refresh();
 };
 panel.onclick=e=>{
   const k=e.target.dataset.mode;if(!k)return;
   if(['normal','parts','xray','run'].includes(k)){state.mode=k;state.axis='all'}
   else state.axis=k;
   state.time=0;update();
   const stage=host.querySelector('.stage');
   if(stage){
     const top=stage.getBoundingClientRect().top,margin=(document.getElementById('liste')?.offsetHeight||0)+8;
     if(top<margin-8 && panel.getBoundingClientRect().bottom+margin-top<innerHeight-8)
       window.scrollBy({top:top-margin,behavior:reduce.matches?'instant':'smooth'});
   }
 };
 panel.oninput=e=>{state.power=e.target.value/100;refresh()};
 state.handset=()=>{
   if(index!==0)return;
   state.mode='run';state.axis='lift';state.time=0;update();
 };
 state.reset=()=>{state.time=0;state.mode='normal';state.axis='all';state.amount=0;update()};
 state.tick=(dt,stop)=>{
   const end=Number(state.mode==='parts'),still=stop||reduce.matches;
   if(Math.abs(end-state.amount)>.001&&!still)state.amount+=(end-state.amount)*(1-Math.exp(-dt*7));
   else state.amount=end;
   if(state.mode==='run')state.time=still?2:state.time+dt;
   return state.amount!==end||(!still&&state.mode==='run');
 };
 state.reset();
 return state;
};
})();
