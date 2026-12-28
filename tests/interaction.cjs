// Explicit Run must work even on phones that reduce automatic motion.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync('js/'+name+'.js','utf8');
for(const reduce of [true,false]){
 const page={matchMedia:()=>({matches:reduce,addEventListener(){}}),navigator:{},addEventListener(){},smsLocale:{pick:v=>v[0]}};
 page.window=page;
 let panel;
 page.document={createElement:()=>({querySelectorAll:()=>[],querySelector:()=>({})})};
 vm.runInNewContext(read('experience'),page);
 const host={append:p=>{panel=p},querySelector:()=>null};
 const press=mode=>panel.onclick({target:{dataset:{mode}}});
 for(let id=0;id<14;id++){
   const state=page.smsControls(host,id,()=>{});
   press('run');
   if(id<4)press('back');
   for(let n=0;n<24;n++)assert(state.tick(1/24,reduce));
   assert(Math.abs(state.time-1)<.0001);
   state.suspended=true;
   assert.equal(state.tick(.1,true),false);
   press('run');assert(state.tick(.1,reduce));
   press('normal');assert.equal(state.tick(.1,reduce),false);
 }
}
const pages=['showroom','theatre','showcase','experience','desk','about'].map(read).join('\n');
assert.doesNotMatch(pages,/Sinematik tur|Odamda gör|360° Döndür|Ürün konfigüratörü|Karşılaştır\||distanceToPin|[.]or-options|immersive-ar/);
assert.doesNotMatch(read('scene'),/fullDiagram/);
assert.doesNotMatch(read('inspect'),/button\.onpointermove/);
console.log('14 Run controls with normal and reduced motion OK');
