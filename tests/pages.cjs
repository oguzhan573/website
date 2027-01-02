const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
for(const f of fs.readdirSync('js').filter(n=>n.endsWith('.js')))new vm.Script(read('js/'+f),{filename:f});
const products=fs.readdirSync('urun').filter(n=>n.endsWith('.html')).map(n=>'urun/'+n);
const sitemap=read('sitemap.xml');
assert.equal(products.length,59);
assert.ok(!products.includes('urun/yedek_parca-2.html')&&!sitemap.includes('/yedek_parca-2.html'));
for(const f of ['index.html','cnc.html','arka-plan-taslak.html','urunler.html',...products]){
 const html=read(f);
 for(const file of ['js/passage.js','js/reading.js','etkilesim.css']){
   assert.ok(html.includes(file+'?v='),f+' missing '+file);
 }
 for(const m of html.matchAll(/(?:src|href)="((?:js|assets)\/[^"?]+|[a-z-]+\.css)(?:\?v=([a-f0-9]+))?"/g)){
   const path=m[1];
   assert.ok(fs.existsSync(path),path);
   if(path.startsWith('js/')||path.endsWith('.css')){
     const tag=require('node:crypto').createHash('sha256').update(read(path).replace(/\r\n/g,'\n')).digest('hex').slice(0,10);
     assert.equal(m[2],tag,f+' has stale '+path);
   }
 }
 if(!f.startsWith('urun/'))continue;
 const schema=JSON.parse(html.match(/application\/ld\+json">(.*)<\/script>/)[1]);
 assert.ok(schema.url.endsWith(f)&&sitemap.includes(schema.url));
 assert.ok(fs.existsSync(new URL(schema.image).pathname.slice(1)));
 assert.ok(schema.additionalProperty.length);
 assert.ok(html.includes('data-product="'+f.slice(5,-5)+'"'));
}
const labels=read('js/experience.js').replace(/\r/g,'').split('const rows=')[1].split(';\nconst messages')[0].trim().split(/\r?\n/);
for(const row of labels)assert.equal(row.split('|').filter(v=>v.trim()).length,9,row);
assert.ok(read('index.html').includes('id="or-open" data-or-mode="room"'));
const theatre=read('js/theatre.js').split('const strings=')[1].split(';')[0];
for(const row of theatre.trim().split(/\r?\n/))assert.equal(row.split('|').filter(v=>v.trim()).length,9,row);
const tools=read('js/desk.js').split('const rows=`')[1].split('`;')[0].split(/\r?\n/);
const words=new Set();
for(const row of tools){
 const [key,...values]=row.split('|');
 assert.ok(key&&!words.has(key),key);
 assert.ok(values.length===8&&values.every(v=>v.trim()),key);
 words.add(key);
}
for(const f of ['index.html','arka-plan-taslak.html','urunler.html',...products]){
  if(f==='index.html'||f==='arka-plan-taslak.html')assert.ok(read(f).includes('id="company-toggle"'),f);
  else assert.ok(read(f).includes('js/showroom.js')&&read(f).includes('js/showcase.js')&&read(f).includes('showcase.css')&&!read(f).includes('js/collection.js'),f);
  for(const file of ['js/records.js','js/room.js','js/theatre.js','theatre.css','desk.css','js/desk.js'])assert.ok(read(f).includes(file),f+' missing '+file);
}
console.log(products.length+' static pages, metadata and '+(labels.length+tools.length)+' multilingual controls OK');
