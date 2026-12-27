const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const read=f=>fs.readFileSync(f,'utf8');
for(const f of fs.readdirSync('js').filter(n=>n.endsWith('.js')))new vm.Script(read('js/'+f),{filename:f});
const products=fs.readdirSync('urun').filter(n=>n.endsWith('.html')).map(n=>'urun/'+n);
const sitemap=read('sitemap.xml');
assert.equal(products.length,60);
for(const f of ['index.html','cnc.html','arka-plan-taslak.html','urunler.html',...products]){
 const html=read(f);
 for(const m of html.matchAll(/(?:src|href)="((?:js|assets)\/[^"]+|[a-z]+\.css)"/g))assert.ok(fs.existsSync(m[1]),m[1]);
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
for(const f of ['index.html','urunler.html',...products]){
  for(const file of ['js/room.js','js/theatre.js','theatre.css'])assert.ok(read(f).includes(file),f+' missing '+file);
}
console.log(products.length+' static pages, metadata and '+labels.length+' multilingual controls OK');
