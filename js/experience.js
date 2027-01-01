// Shared, localised product controls. Locale order matches smsLocale.codes.
(()=>{
const rows=`normal|Normal|Normal|Обычный|标准|عادي|Normal|Normal|Normal
parts|Parçalarına ayır|Explode|Разобрать|分解|تفكيك|Vue éclatée|Zerlegen|Desmontar
run|Çalıştır|Run demo|Демонстрация|演示|تشغيل|Démonstration|Vorführen|Demostración
all|Otomatik|Auto|Авто|自动|تلقائي|Auto|Auto|Auto
lift|Yükseklik|Height|Высота|高度|الارتفاع|Hauteur|Höhe|Altura
upDown|Up-Down|Up-Down|Вверх-вниз|升降|رفع وخفض|Montée-descente|Auf-Ab|Subir y bajar
manualLegs|Ayaklar · Manuel|Legs · Manual|Ножные секции · Вручную|手动调节腿板|الأرجل · يدوي|Jambières · Manuel|Beinteile · Manuell|Piernas · Manual
footLeft|Sol ayak|Left leg|Левая нога|左腿|الساق اليسرى|Jambe gauche|Linkes Bein|Pierna izquierda
footRight|Sağ ayak|Right leg|Правая нога|右腿|الساق اليمنى|Jambe droite|Rechtes Bein|Pierna derecha
back|Sırtlık|Backrest|Спинка|靠背|الظهر|Dossier|Rücken|Respaldo
legs|Ayaklar|Legs|Ножные секции|腿板|الأرجل|Jambières|Beinteile|Piernas
tilt|Eğim|Tilt|Наклон|倾斜|الميل|Inclinaison|Neigung|Inclinación
trend|Trendelenburg|Trendelenburg|Тренделенбург|头低足高位|ترندلينبورغ|Trendelenburg|Trendelenburg|Trendelenburg
slide|Sliding|Sliding|Продольный сдвиг|纵向平移|انزلاق طولي|Translation longitudinale|Längsverschiebung|Deslizamiento longitudinal
lateral|Lateral|Lateral tilt|Боковой наклон|侧倾|إمالة جانبية|Inclinaison latérale|Seitneigung|Inclinación lateral
power|Işık şiddeti|Brightness|Яркость|亮度|السطوع|Intensité|Helligkeit|Intensidad
demo|Temsili gösterim · Teknik çizim değildir|Illustration only · Not an engineering drawing|Иллюстрация, не технический чертёж|示意图，非工程图|عرض توضيحي وليس رسماً هندسياً|Illustration sans valeur de plan technique|Schematische Darstellung, keine technische Zeichnung|Ilustración orientativa, sin valor de plano técnico
print|Teknik föy · PDF|Data sheet · PDF|Спецификация · PDF|参数表 · PDF|المواصفات · PDF|Fiche technique · PDF|Datenblatt · PDF|Ficha técnica · PDF
details|Ürün sayfası|Product page|Страница изделия|产品页面|صفحة المنتج|Fiche produit|Produktseite|Página de producto
catalog|Kataloğa dön|Back to catalogue|К каталогу|返回目录|العودة إلى الكتالوج|Retour au catalogue|Zum Katalog|Volver al catálogo
factory|Üretim tesisimiz|Our production facility|Наше производство|生产基地|منشأة الإنتاج|Notre usine|Unsere Fertigung|Nuestra planta
headline|Türkiye’de tasarlıyoruz. Dünyaya üretiyoruz.|Designed in Türkiye. Made for the world.|Проектируем в Турции. Производим для мира.|土耳其设计，面向全球生产。|نصمّم في تركيا وننتج للعالم.|Conçu en Turquie. Fabriqué pour le monde.|In der Türkei entwickelt. Für die Welt gefertigt.|Diseñamos en Turquía. Fabricamos para el mundo.
sample|Temsili üretim görüntüleri|Illustrative production footage|Иллюстративная съёмка|生产示意影像|لقطات إنتاج توضيحية|Images de production illustratives|Beispielaufnahmen der Fertigung|Imágenes ilustrativas de producción
process|Üretim sürecini izle|Follow production|Проследить производство|查看生产流程|متابعة الإنتاج|Suivre la fabrication|Fertigung verfolgen|Ver la fabricación
route|İhracat rotası|Export route|Маршрут экспорта|出口路线|مسار التصدير|Itinéraire d’exportation|Exportroute|Ruta de exportación`;
const messages=Object.fromEntries(rows.split('\n').map(line=>{const [key,...a]=line.split('|');return [key,a]}));
const tr=window.smsText=key=>smsLocale.pick(messages[key]||copy[key]||[key]);
const compact=matchMedia('(max-width:720px)');
const modest=!!navigator.connection?.saveData||navigator.deviceMemory<=4||navigator.hardwareConcurrency<=4;
const cap=()=>modest||compact.matches?1.35:2;
let samples=0,total=0,slow=0;
window.smsBudget={get small(){return cap()<2||this.ratio<=1},ratio:cap(),sample(ms){
 if(ms<5||ms>1500)return false;
 slow=ms>65?slow+1:0;
 samples++;total+=Math.min(ms,120);
 if(samples<32&&slow<6)return false;
 const old=this.ratio;
 if(slow>=6)this.ratio=Math.max(.85,this.ratio-.35);
 else if(total/samples>37)this.ratio=Math.max(.85,this.ratio-.2);
 else if(total/samples<19)this.ratio=Math.min(cap(),this.ratio+.1);
 samples=total=slow=0;return old!==this.ratio;
}};
compact.addEventListener('change',()=>{
 smsBudget.ratio=Math.min(cap(),smsBudget.ratio);
 samples=total=slow=0;
});
const reduce=matchMedia('(prefers-reduced-motion:reduce)');
// The mask, batteries, water traps and loose instrument sets have no disassembly demo.
const inspectionOnly=new Set([32,34,44,45,48,49,50,53,55,56,58]);
// Shared travel limits. The right EM-4F leaf starts folded down.
window.smsFootLimits=(index,side)=>index===2?[-100,100]:index===3&&side==='footRight'?[0,100]:[-100,0];
window.smsControls=(host,index,refresh)=>{
 if(inspectionOnly.has(index))return {mode:'normal',amount:0,tick:()=>false,reset:refresh};
 const table=index<4||index===13,lamp=index>=8&&index<13;
 const manual=index<4;
 const state={mode:'normal',axis:'all',power:.85,time:0,amount:0,footLeft:0,footRight:0};
 const panel=document.createElement('div');panel.className='lab';
 const caption=k=>manual&&k==='lift'?'upDown':manual&&k==='legs'?'manualLegs':k;
 const buttons=keys=>keys.map(key=>'<button type="button" data-mode="'+key+'">'+tr(caption(key))+'</button>').join('');
 const feet=manual?'<div class="lab-feet" hidden>'+['footLeft','footRight'].map(side=>{
   const [min,max]=smsFootLimits(index,side);
   return '<label>'+tr(side)+'<input type="range" data-foot="'+side+'" min="'+min+'" max="'+max+'" value="0" dir="ltr"></label>';
 }).join('')+'</div>':'';
 panel.innerHTML='<div class="lab-modes">'+buttons(['normal','parts',...(index<14?['run']:[])])+'</div>'+
 '<div class="lab-motion" hidden>'+(table?buttons(['all','lift','back','legs',...(manual?['trend',...(index===3?[]:['slide']),'lateral']:['tilt'])]):lamp?'<label>'+tr('power')+' <input type="range" min="0" max="100" value="85"></label>':'')+'</div>'+feet+
 '<small hidden>'+tr('demo')+'</small>';
 host.append(panel);
 const update=()=>{
   panel.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',String([state.mode,state.axis].includes(b.dataset.mode))));
   panel.querySelector('.lab-motion').hidden=state.mode!=='run'||!(table||lamp);
   if(manual)panel.querySelector('.lab-feet').hidden=state.mode!=='run'||state.axis!=='legs';
   panel.querySelector('small').hidden=state.mode==='normal';
   refresh();
 };
 panel.onclick=e=>{
   const k=e.target.dataset.mode;if(!k)return;
   if(k==='normal')resetFeet();
   if(['normal','parts','run'].includes(k)){state.mode=k;state.axis='all'}
   else state.axis=k;
   state.suspended=false;state.time=0;update();
   const stage=host.querySelector('.stage');
   if(stage){
     const top=stage.getBoundingClientRect().top,margin=(document.getElementById('liste')?.offsetHeight||0)+8;
     if(top<margin-8 && panel.getBoundingClientRect().bottom+margin-top<innerHeight-8)
       window.scrollBy({top:top-margin,behavior:reduce.matches?'instant':'smooth'});
   }
 };
 panel.oninput=({target})=>{
   const key=target.dataset.foot;
   if(key==='footLeft'||key==='footRight')state[key]=Number(target.value)/100;
   else state.power=target.value/100;
   refresh();
 };
 function resetFeet(){
   state.footLeft=state.footRight=0;
   panel.querySelectorAll('[data-foot]').forEach(input=>input.value='0');
 }
 state.reset=()=>{state.time=0;state.mode='normal';state.axis='all';state.amount=0;resetFeet();update()};
 state.tick=(dt,stop)=>{
   // Reduced motion applies to automatic transitions. "Run" is a direct user action.
   const end=Number(state.mode==='parts'),still=stop||reduce.matches;
   if(Math.abs(end-state.amount)>.001&&!still)state.amount+=(end-state.amount)*(1-Math.exp(-dt*7));
   else state.amount=end;
   const running=state.mode==='run'&&!state.suspended&&!(manual&&state.axis==='legs');
   if(running)state.time+=dt;
   return state.amount!==end||running;
 };
 state.reset();
 return state;
};
})();
