// From the project root run npm install --prefix tools/ar then node tools/ar/build.mjs.
// Flatten only the visible rest pose. No network access or browser is needed.
import fs from 'node:fs';
import vm from 'node:vm';
import assert from 'node:assert/strict';
import * as T from 'three';
import {mergeGeometries,mergeVertices} from 'three/addons/utils/BufferGeometryUtils.js';
import {USDZExporter} from 'three/addons/exporters/USDZExporter.js';
import {GLTFExporter} from 'three/addons/exporters/GLTFExporter.js';
import {MeshoptSimplifier as simplify} from 'meshoptimizer';
import validator from 'gltf-validator';

globalThis.FileReader=class {
  async readAsArrayBuffer(blob){this.result=await blob.arrayBuffer();this.onloadend()}
};
const app={console};app.window=app;vm.createContext(app);
for(const file of ['assets/lib/three.min','js/studio','js/parts','js/precision','js/model-kit','js/models','js/accessories','js/instruments','js/room','js/rig']){
  vm.runInContext(fs.readFileSync(file+'.js','utf8'),app,{filename:file});
}
await simplify.ready;
fs.mkdirSync('assets/ar',{recursive:true});
// Calibrate against the flat top, not the envelope of the side supports.
// Nominal length, width and minimum height with pads from assets/docs/ameliyat_masasi-{1,2}.pdf.
for(const [id,head,foot,width,zReference,top] of [
  [0,-1284,926,.55,548,.75],[1,-1124.5,967,.6,565,.78]
]){
  const source=app.smsInstrument(id),meta=source.userData;
  const floor=meta.center.y+meta.floor/meta.scale+.002/meta.scale;
  const topY=Math.max(...source.children.filter(m=>m.userData.piece===(id?'seat':'pad')).map(m=>m.geometry.boundingBox.max.y))/meta.scale+meta.center.y;
  const groups=new Map(),scene=new T.Scene();
  for(const mesh of source.children){
    if(!mesh.visible||!mesh.isMesh)continue;
    const g=new T.BufferGeometry(),a=mesh.geometry.attributes;
    for(const k of ['position','normal'])g.setAttribute(k,new T.BufferAttribute(Float32Array.from(a[k].array),3));
    if(mesh.geometry.index)g.setIndex(Array.from(mesh.geometry.index.array));
    const s=1/meta.scale;
    g.scale(s,s,s).translate(meta.center.x-(head+foot)/2,meta.center.y-floor,meta.center.z);
    g.scale(2.15/(foot-head),top/(topY-floor),width/zReference);
    const mat=mesh.material;
    if(!groups.has(mat))groups.set(mat,[]);
    groups.get(mat).push(g.index?g.toNonIndexed():g);
  }
  let count=0;
  for(const [m,parts] of groups){
    const g=mergeVertices(mergeGeometries(parts),.00001);
    const indices=new Uint32Array(g.index.array);
    const [reduced]=simplify.simplify(indices,g.attributes.position.array,3,3*Math.floor(indices.length*.23/3),.0009,['ErrorAbsolute']);
    const [remap,n]=simplify.compactMesh(reduced);
    const geometry=new T.BufferGeometry();
    for(const k of ['position','normal']){
      const array=new Float32Array(3*n),original=g.attributes[k].array;
      for(let j=0;j<remap.length;j++)if(remap[j]<n)array.set(original.subarray(j*3,j*3+3),remap[j]*3);
      geometry.setAttribute(k,new T.BufferAttribute(array,3));
    }
    geometry.setIndex(Array.from(reduced));geometry.normalizeNormals();
    const material=new T.MeshStandardMaterial({color:new T.Color(m.color.r,m.color.g,m.color.b),roughness:m.roughness,metalness:m.metalness});
    scene.add(new T.Mesh(geometry,material));
    count+=reduced.length/3;
  }
  scene.updateMatrixWorld(true);
  const bounds=new T.Box3().setFromObject(scene);
  assert.ok(Math.abs(bounds.min.y)<.004&&Math.abs(bounds.max.x-bounds.min.x-2.15)<.025);
  const base='assets/ar/ameliyat_masasi-'+(id+1);
  const glb=new Uint8Array(await new GLTFExporter().parseAsync(scene,{binary:true}));
  const result=await validator.validateBytes(glb);
  assert.equal(result.issues.numErrors,0,JSON.stringify(result.issues.messages.slice(0,3)));
  const usdz=await new USDZExporter().parseAsync(scene,{quickLookCompatible:true});
  assert.equal(Buffer.from(usdz).readUInt32LE(),0x04034b50);
  fs.writeFileSync(base+'.glb',glb);fs.writeFileSync(base+'.usdz',usdz);
  console.log(base,count,'triangles',bounds.getSize(new T.Vector3()).toArray(),glb.length,usdz.length);
}
