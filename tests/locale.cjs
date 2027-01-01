// Run with node tests/locale.cjs. Only model metadata is needed, no WebGL.
const assert=require('node:assert/strict');
const fs=require('node:fs');
const path=require('node:path');
const vm=require('node:vm');
const read=file=>fs.readFileSync(path.join(__dirname,'..',file),'utf8');
const page={document:{getElementById:()=>null,documentElement:{}},THREE:{}};
page.window=page;
vm.createContext(page);
for(const file of ['catalog','locale','studio','parts','specs']){
  vm.runInContext(read('js/'+file+'.js'),page,{filename:file});
}
const {codes,apply,pick,content}=page.smsLocale;
for(const [id,terms] of Object.entries(vm.runInContext('smsTerms',page))){
  assert.equal(terms.length,codes.length,id);
  assert.ok(terms.every(s=>s.trim()),id);
}
const {items,groups,sections,copy}=vm.runInContext('({items,groups,sections,copy})',page);
assert.equal(codes.join(','),'tr,en,ru,zh,ar,fr,de,es');
const phrases=new Set();
function collect(list){
  if(Array.isArray(list[0]))return list[0].forEach((_,i)=>collect(list.map(row=>row[i])));
  phrases.add(list[0]);
}
for(const list of [...Object.values(copy),...sections,...groups.flatMap(g=>[g.name,g.description]),...items.filter(i=>!i.retired).map(i=>i.name)])collect(list);
// Include the inline Turkish/English/Russian strings used by the controls,
// the WhatsApp conversation, the CNC timeline and the part annotations.
for(const file of ['app','about','chat','inspect','machining','showroom','specs','studio']){
  const js=read('js/'+file+'.js');
  for(const m of js.matchAll(/['"]([^'"\n|]+)\|[^'"\n|]+\|[^'"\n]*[а-яё][^'"\n]*['"]/giu))phrases.add(m[1]);
  for(const m of js.matchAll(/'([^'\n|]+)',\s*'[^'\n|]+',\s*'[^'\n|]*[а-яё][^'\n|]*'/giu))phrases.add(m[1]);
}
phrases.delete(copy.tagline[0]);
phrases.delete('CNC');
const missing=[];
for(const [index,code] of codes.entries()){
  apply(index);
  assert.equal(page.document.documentElement.lang,code);
  assert.equal(page.document.documentElement.dir,code==='ar'?'rtl':'ltr');
  for(const [key,translations] of Object.entries(content)){
    assert.ok(translations[index]?.trim(),code+' '+key);
    if(key.endsWith('Article'))assert.ok(translations[index].includes('~'),code+' '+key);
  }
  if(index>=3)for(const term of phrases){
    if(pick([term,'__fallback__'])==='__fallback__')missing.push(code+' '+term);
  }
  for(const [i,item] of items.entries()){
    if(item.retired)continue;
    const {rows,labels,source}=page.smsSpecs(i,index);
    const names=page.smsPartNames(i,index),overview=page.smsOverview(i,index);
    assert.ok(names.length>=2 && names.length<=4 && overview.length===names.length);
    for(const label of [...names,...overview])assert.ok(label?.trim()&&!/Minderle|undefined|\d+ mm|\d+ lx|\|/.test(label),code+' '+i+' '+label);
    assert.equal(new Set(rows.map(row=>row[0])).size,rows.length,code+' '+item.id);
    assert.ok(source&&!source.includes('@'),item.id);
    if(i===5||i===7)assert.equal(rows.some(row=>row[1].includes('PSV')),i===5);
    if(i===3)assert.ok(!rows.some(row=>row[1]==='250 mm'));
    if(i===0||i===1)assert.ok(rows.some(row=>row[1]===(i===0?'400 mm':'250 mm')));
    assert.ok(rows.length&&labels.length,item.id);
    for(const text of [pick(item.name),...rows.flat(),...labels]){
      assert.ok(text?.trim()&&!/undefined|\|/.test(text),code+' '+item.id+' '+text);
    }
  }
}
assert.deepEqual(missing,[]);
console.log(codes.length+' languages, '+items.filter(x=>!x.retired).length+' products, '+phrases.size+' phrases checked.');
