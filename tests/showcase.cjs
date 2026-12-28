const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
const window={};
vm.runInNewContext(read('js/records.js'),{window});
const {documents,projects}=window.smsRecords;
for(const entry of [...projects,...documents]){
  assert.ok(fs.existsSync('urun/'+entry.product+'.html'));
  const file=entry.file||entry.image;
  assert.ok(file.startsWith('assets/')&&fs.existsSync(file),file);
  for(const values of [entry.title,...(entry.image?[entry.summary]:[])]){
    assert.equal(values.length,8);
    assert.ok(values.every(s=>s.trim()));
  }
}
for(const i of [1,2]){
  const base='assets/ar/ameliyat_masasi-'+i;
  const glb=fs.readFileSync(base+'.glb');
  assert.equal(glb.toString('ascii',0,4),'glTF');
  assert.equal(glb.readUInt32LE(4),2);
  assert.equal(glb.readUInt32LE(8),glb.length);
  assert.equal(glb.toString('ascii',16,20),'JSON');
  const model=JSON.parse(glb.toString('utf8',20,20+glb.readUInt32LE(12)));
  const parts=model.meshes.flatMap(m=>m.primitives);
  const positions=parts.map(p=>model.accessors[p.attributes.POSITION]);
  const floor=Math.min(...positions.map(p=>p.min[1]));
  const length=Math.max(...positions.map(p=>p.max[0]))-Math.min(...positions.map(p=>p.min[0]));
  assert.ok(Math.abs(floor)<.004&&Math.abs(length-2.15)<.025);
  assert.ok(parts.every(p=>model.accessors[p.indices].count%3===0&&model.materials[p.material]));
  assert.ok(parts.reduce((sum,p)=>sum+model.accessors[p.indices].count/3,0)<100000);
  // USDZ geometry must be stored uncompressed at 64-byte aligned offsets.
  const zip=fs.readFileSync(base+'.usdz');
  let offset=0,files=0;
  while(zip.readUInt32LE(offset)===0x04034b50){
    assert.equal(zip.readUInt16LE(offset+8),0);
    const endName=offset+30+zip.readUInt16LE(offset+26);
    const start=endName+zip.readUInt16LE(offset+28);
    const size=zip.readUInt32LE(offset+18);
    assert.ok(size>0&&start+size<=zip.length);
    assert.equal(start%64,0);
    if(!files){
      assert.equal(zip.toString('utf8',offset+30,endName),'model.usda');
      const scene=zip.toString('utf8',start,start+size);
      assert.match(scene,/metersPerUnit = 1\b/);
      assert.match(scene,/upAxis = "Y"/);
    }
    files++;offset=start+size;
  }
  assert.equal(zip.readUInt32LE(offset),0x02014b50);
  assert.equal(files,model.meshes.length+1);
}
console.log('Publication entries and two GLB/USDZ pairs OK');
