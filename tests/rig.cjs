const vm=require('node:vm'),fs=require('node:fs'),assert=require('node:assert/strict');
const context={console};context.window=context;vm.createContext(context);
for(const file of ['assets/lib/three.min','js/studio','js/precision','js/model-kit','js/models','js/accessories','js/instruments','js/rig']){
 vm.runInContext(fs.readFileSync(file+'.js','utf8'),context,{filename:file});
}
for(let i=0;i<60;i++){
 const root=context.smsInstrument(i),meta=root.userData,key={shadow:{}};
 assert.ok(meta.diameter>0&&meta.w>0&&meta.h>0,i);
 const states=['normal','parts','xray',...(i<14?['run']:[]),'normal'];
 for(const mode of states){
   meta.demo={mode,time:1.25,axis:'all'};
   context.document={createElement:()=>({getContext:()=>({fillRect(){},beginPath(){},lineTo(){},stroke(){}})})};
   meta.rig(mode==='parts'?1:0,key);delete context.document;
   root.updateMatrixWorld(true);
   root.traverse(m=>assert.ok(m.matrixWorld.elements.every(Number.isFinite),i+' '+mode));
   if(mode==='normal')for(const m of root.children.filter(x=>x.isMesh)){
      assert.equal(m.position.length(),0);assert.equal(m.quaternion.w,1);assert.equal(m.material,m.userData.shell);
   }
 }
 context.smsReleaseModel(root);
}
console.log('60 model transforms OK');
