const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
// Canvas labels do not affect mechanical transforms.
const paint=new Proxy({},{get:(o,key)=>o[key]||(()=>{})});
const scope={console,document:{createElement:()=>({getContext:()=>paint})}};
scope.window=scope;
vm.createContext(scope);
for(const file of ['assets/lib/three.min.js','js/machine-models.js']){
  vm.runInContext(fs.readFileSync(file,'utf8'),scope,{filename:file});
}
for(let i=0;i<4;i++){
  const machine=scope.smsMachine(i),meta=machine.userData;
  const doors=machine.children.filter(m=>m.name==='slide');
  assert.equal(doors.length,i===3?2:1);
  for(const n of [0,.5,1,0]){
    meta.openDoor(n);
    for(const door of doors)assert.ok(n?Math.abs(door.position.x)>100:door.position.x===0);
    if(i===3)assert.ok(doors[0].position.x===-doors[1].position.x);
  }
  const phases=new Set();
  const table=machine.getObjectByName('fixed-table');
  const head=machine.getObjectByName('mill-head');
  if(i===3)assert.ok(table&&head);
  machine.updateMatrixWorld(true);
  const initial=table?.matrixWorld.clone();
  for(let time=0;time<=meta.duration+5;time+=.25){
    meta.machineAt(time);phases.add(meta.phase);
    assert.ok(meta.inspectionPoint.toArray().every(Number.isFinite));
    machine.updateMatrixWorld(true);
    machine.traverse(m=>assert.ok(m.matrixWorld.elements.every(Number.isFinite)));
    if(i===3){
      assert.ok(table.matrixWorld.equals(initial),'Frontier table moved at '+time);
      for(const [start,duration,radius] of [[1,8,117],[18.25,4.5,55]]){
        if(time<start||time>start+duration)continue;
        const angle=(time-start)*Math.PI*2/duration;
        const x=head.position.x-table.position.x,z=head.position.z-table.position.z;
        assert.ok(Math.abs(x-radius*Math.cos(angle))<1e-6);
        assert.ok(Math.abs(z+radius*Math.sin(angle))<1e-6);
      }
    }
  }
  for(const phase of ['unload','reload',i<2?'index':'swap',i<2?'turn':i===2?'slot':'face']){
    assert.ok(phases.has(phase),i+' missing '+phase);
  }
}
console.log('4 CNC enclosures, doors, tool changes and stock exchange cycles OK');
