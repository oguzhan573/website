// Explicit Run must work even on phones that reduce automatic motion.
const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const read=name=>fs.readFileSync('js/'+name+'.js','utf8');
for(const reduce of [true,false]){
 const page={matchMedia:()=>({matches:reduce,addEventListener(){}}),navigator:{},addEventListener(){},smsLocale:{pick:v=>v[0]}};
 page.window=page;
 let panel;
 page.document={createElement:()=>({querySelectorAll:()=>[],querySelector:()=>({})})};
 vm.runInNewContext(read('experience'),page);
 for(const [i,left,right] of [[0,[-100,0],[-100,0]],[1,[-100,0],[-100,0]],[2,[-100,100],[-100,100]],[3,[-100,0],[0,100]]]){
   assert.deepEqual([...page.smsFootLimits(i,'footLeft')],left);
   assert.deepEqual([...page.smsFootLimits(i,'footRight')],right);
 }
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
   if(id<4){
     assert.match(panel.innerHTML,/Up-Down/);
     assert.equal(panel.innerHTML.includes('data-mode="slide"'),id!==3);
     press('legs');assert.equal(state.tick(.1,reduce),false);
     panel.oninput({target:{dataset:{foot:'footLeft'},value:'-55'}});
     assert.equal(state.footLeft,-.55);assert.equal(state.footRight,0);
     press('lift');assert.equal(state.footLeft,-.55);
   }
   press('normal');assert.equal(state.tick(.1,reduce),false);
   assert.equal(state.footLeft,0);
 }
 for(const id of [32,34,44,45,48,49,50,53,55,56,58]){
   panel=null;
   const state=page.smsControls(host,id,()=>{});
   assert.equal(panel,null);assert.equal(state.mode,'normal');
   assert.equal(state.tick(.1,false),false);
 }
}
const pages=['showroom','theatre','showcase','experience','desk','about'].map(read).join('\n');
assert.doesNotMatch(pages,/Sinematik tur|Odamda gör|360° Döndür|Ürün konfigüratörü|Karşılaştır\||distanceToPin|[.]or-options|immersive-ar/);
assert.doesNotMatch(read('scene'),/fullDiagram/);
assert.doesNotMatch(read('inspect'),/button\.onpointermove/);
console.log('14 Run controls with normal and reduced motion OK');
