// Static, indexable product documents. No build service or third-party scripts.
const fs=require('node:fs'),vm=require('node:vm');
const src=f=>fs.readFileSync(f,'utf8').replace(/\r\n/g,'\n');
const w={document:{getElementById:()=>null,documentElement:{lang:'tr'}}};w.window=w;vm.createContext(w);
for(const name of ['catalog','locale','studio','specs'])vm.runInContext(src('js/'+name+'.js'),w);
const {items,groups}=vm.runInContext('({items,groups})',w);
const html=src('urunler.html');
const safe=s=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const domain=process.env.SITE_ORIGIN||'https://www.smsmedikal.com.tr';
const origin=new URL(domain).origin;
const links=['index.html','urunler.html','cnc.html'];
fs.mkdirSync('urun',{recursive:true});
for(const [i,item] of items.entries()){
 if(item.retired)continue;
 const path='urun/'+item.id+'.html',url=origin+'/'+path;
 const group=groups[Math.min(5,item.section)],name=item.name[0],{rows:specs,source}=w.smsSpecs(i,0);
 const description=name+' · '+specs.slice(0,3).map(pair=>pair.join(' ')).join(' · ')+'. '+group.name[0]+' / SMSMED Medikal';
 const schema={'@context':'https://schema.org','@type':'Product',name,url,description,image:origin+'/'+item.image,
   brand:{'@type':'Brand',name:'SMSMED'},category:group.name[0],
   additionalProperty:specs.map(([name,value])=>({'@type':'PropertyValue',name,value}))};
 const tags=[
   '<title>'+safe(name)+' | SMSMED Medikal</title>',
   '<link rel="canonical" href="'+url+'">',
   '<meta name="description" content="'+safe(description)+'">',
   ...Object.entries({title:name,url,image:schema.image,description,type:'website'}).map(([k,v])=>'<meta property="og:'+k+'" content="'+safe(v)+'">'),
   '<script type="application/ld+json">'+JSON.stringify(schema)+'</script>'
 ].join('\n  ');
 const fallback='<noscript><h1>'+safe(name)+'</h1><img width="320" alt="'+safe(name)+'" src="'+item.image+'"><dl>'+
   specs.map(([a,b])=>'<div><dt>'+safe(a)+'</dt><dd>'+safe(b)+'</dd></div>').join('')+'</dl><p>'+safe(source)+'</p><a href="urunler.html">Tüm ürünler</a></noscript>';
 fs.writeFileSync(path,html.replace('<head>','<head>\n  <base href="../">').replace(/<title>.*<\/title>/,tags)
   .replace('<body>','<body data-product="'+item.id+'">\n  '+fallback));
 links.push(path);
}
fs.writeFileSync('sitemap.xml','<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+links.map(p=>'  <url><loc>'+origin+'/'+p+'</loc></url>').join('\n')+'\n</urlset>\n');
console.log(items.filter(x=>!x.retired).length+' product pages and sitemap ready');

// Static hosting caches scripts independently of HTML. Refresh the URL of
// each changed script and stylesheet across both homepage and product pages.
const {createHash}=require('node:crypto');
const versions=new Map();
for(const file of [...links,'arka-plan-taslak.html','kaynaklar.html']){
 const before=src(file);
 const updated=before.replace(/((?:href|src)=")((?:js\/[\w-]+\.js)|[\w-]+\.css)(?:\?v=[a-z0-9]+)?"/g,(_,prefix,path)=>{
   if(!versions.has(path))versions.set(path,createHash('sha256').update(src(path)).digest('hex').slice(0,10));
   return prefix+path+'?v='+versions.get(path)+'"';
 });
 if(updated!==before)fs.writeFileSync(file,updated);
}
