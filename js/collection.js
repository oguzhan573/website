// Personal catalogue. Store public product IDs only, no customer information.
window.smsCollection=(()=>{
 const {t,modal,name,product,share,whatsapp,qr}=smsDesk;
 const storage='smsmed.saved.v1';
 const lookup=new Map(items.map((item,i)=>[item.id,i]));
 function read(){
   try{
     const ids=JSON.parse(localStorage.getItem(storage)||'[]');
     return new Set(ids.filter(id=>lookup.has(id)));
   }catch{return new Set()}
 }
 let saved=read();
 function refresh(){
   document.querySelectorAll('[data-star]').forEach(b=>{
     const has=saved.has(b.dataset.star);
     b.setAttribute('aria-pressed',has);
     b.textContent=has?'★':'☆';
     b.title=t(has?'remove':'save');
     b.setAttribute('aria-label',b.title+' · '+name(lookup.get(b.dataset.star)));
   });
   for(const b of document.querySelectorAll('.saved-open')){
     b.textContent='★ '+saved.size;b.title=t('saved');
     b.setAttribute('aria-label',b.title+' · '+saved.size);
   }
 }
 function toggle(id){
   if(saved.has(id))saved.delete(id);else saved.add(id);
   try{localStorage.setItem(storage,JSON.stringify([...saved]))}catch{}
   refresh();
 }
 addEventListener('storage',e=>{if(!e.key||e.key===storage){saved=read();refresh()}});
 addEventListener('pageshow',e=>{if(e.persisted){saved=read();refresh()}});
 function button(parent,caption,click,cls=''){
   const b=document.createElement('button');b.type='button';b.className=cls;
   b.textContent=caption;b.onclick=click;parent.append(b);return b;
 }
 function link(parent,title,href,external=false){
   const a=document.createElement('a');a.href=href;a.textContent=title;
   if(external){a.target='_blank';a.rel='noopener'}
   parent.append(a);return a;
 }
 function line(parent,i){
   const row=document.createElement('div');row.className='desk-line';
   const img=new Image(58,50);img.alt='';img.loading='lazy';img.src=items[i].image;
   row.append(img);link(row,name(i),'urun/'+items[i].id+'.html');
   parent.append(row);return row;
 }
 function favourites(){
   const {body,open}=modal(t('saved'));
   function list(){
     body.replaceChildren();
     if(!saved.size){body.textContent=t('empty');return}
     const ids=[...saved].map(k=>lookup.get(k));
     const actions=document.createElement('div');actions.className='desk-actions';body.append(actions);
     const download=button(actions,t('pdf'),async()=>{
       download.disabled=true;
       try{
         await catalogue(ids,(n)=>download.textContent=n+' / '+ids.length);
       }catch(error){
         // Some file:// browsers cannot export canvases with local pictures.
         await printSheets(ids);
       }finally{download.textContent=t('pdf');download.disabled=false}
     },'sheet-primary');
     for(const i of ids){
       const row=line(body,i);
       const del=button(row,'×',()=>{toggle(items[i].id);list()});
       del.setAttribute('aria-label',t('remove')+' · '+name(i));
     }
   }
   list();open();
 }

 // Only manufacturer-confirmed pairings with a document reference belong here.
 const verified=new Map();
 const related=[
   [22,24,31,16,27,33,21,20,30],[26,24,31,16,21,20,30],[28,24,31,16,21,20,30],[26,24,31,16,21,20,30],
   [42,51,47,43,44,53],[42,51,47,43,44,53],[43,44,51],[37,38,39,40,47,58],
   [],[],[],[],[],[23,24,31,30],[],[]
 ];
 function finder(initial){
   const {body,open}=modal(t('finder'));
   const select=document.createElement('select');select.setAttribute('aria-label',t('choose'));
   select.add(new Option(t('choose'),''));
   items.slice(0,16).forEach((_,i)=>select.add(new Option(name(i),String(i))));
   const result=document.createElement('div');result.setAttribute('aria-live','polite');
   body.append(select,result);
   function show(){
     result.replaceChildren();if(select.value==='')return;
     const i=Number(select.value),matches=verified.get(items[i].id)||[];
     const check=id=>whatsapp([t('quote'),name(i),...(id==null?[]:[name(id)]),product(i)]);
     const message=document.createElement('p');
     message.textContent=t(matches.length?'verified':related[i].length?'verify':'noMatch');
     result.append(message);
     link(result,t('check')+' ↗',check(),true).className='sheet-primary';
     for(const entry of matches){
       const row=line(result,lookup.get(entry.id));link(row,smsLocale.pick(copy.sheet),entry.source,true);
     }
     if(!matches.length)for(const id of related[i]){
       const row=line(result,id);link(row,t('check')+' ↗',check(id),true);
     }
   }
   select.onchange=show;
   if(initial>=0&&initial<16){select.value=String(initial);show()}
   open();
 }
 function toolbar(single,first,group){
   const box=document.createElement('div');box.className='collection-bar';
   if(single<0)document.querySelector('.filters').append(box);
   else document.querySelector('.film .copy').append(box);
   button(box,'',favourites,'saved-open');
   button(box,t('finder'),()=>finder(single>=0?single:group>=0?first:-1));
   refresh();
 }
 function decorate(article,i){
   const host=article.querySelector('.model-title');
   const controls=document.createElement('div');controls.className='title-actions';
   const id=items[i].id;
   button(controls,'',()=>toggle(id)).dataset.star=id;
   button(controls,'QR',()=>share(name(i),product(i))).setAttribute('aria-label',t('share')+' · QR');
   host.prepend(controls);
 }
 return {toolbar,decorate,refresh};

 async function printSheets(ids){
   const print=document.createElement('div');print.id='print-saved';
   for(const i of ids){
     const article=document.createElement('section'),spec=smsSpecs(i,smsLocale.current());
     article.innerHTML='<h2></h2><img alt=""><div class="print-qr">'+qr(product(i)).createSvgTag(3,12)+'</div><dl></dl><p></p>';
     article.querySelector('h2').textContent='SMSMED · '+name(i);
     article.querySelector('img').src=items[i].image;
     for(const [label,value] of spec.rows){
       const row=document.createElement('div');row.textContent=label+' — '+value;article.querySelector('dl').append(row);
     }
     article.querySelector('p').textContent=spec.source+' · info@smsmedikal.com.tr';
     print.append(article);
   }
   document.body.append(print);
   await Promise.allSettled([...print.querySelectorAll('img')].map(img=>img.decode()));
   addEventListener('afterprint',()=>print.remove(),{once:true});window.print();
 }

 // Draw one A4 sheet at a time. Canvas supplies native shaping for all eight languages.
 async function catalogue(ids,progress){
   await document.fonts.ready;
   const c=document.createElement('canvas');c.width=1240;c.height=1754;
   const ctx=c.getContext('2d'),rtl=document.documentElement.dir==='rtl';
   const pdf=pdfWriter();
   for(const [page,i] of ids.entries()){
     progress(page+1);
     const img=new Image();img.src=([0,5].includes(i)&&window.smsSurfaces?.[i===0?0:1])||items[i].image;
     try{await img.decode()}catch{}
     const bg='#071b33',ink='#09233b',blue='#00689e';
     const rect=(color,x,y,w,h)=>{ctx.fillStyle=color;ctx.fillRect(x,y,w,h)};
     const label=(str,x,y,size,color=ink,bold=false,width=1060,right=rtl)=>{
       ctx.font=(bold?'700 ':'500 ')+size+'px Manrope,Arial,sans-serif';
       ctx.fillStyle=color;ctx.direction=right?'rtl':'ltr';ctx.textAlign=right?'right':'left';
       ctx.fillText(str,right?x+width:x,y,width);
     };
     rect('#fff',0,0,1240,1754);rect(bg,0,0,1240,144);rect('#43c7ea',0,144,1240,7);
     label('SMSMED',78,96,59,'#fff',true,410,false);
     label(String(page+1).padStart(2,'0')+'   /   '+ids.length,930,90,29,'#ceefff',false,220,false);
     label(smsLocale.pick(sections[items[i].section]),80,224,30,blue,true);
     label(name(i),80,307,56,ink,true);
     const specs=smsSpecs(i,smsLocale.current()),rows=specs.rows;
     const end=1490,top=rows.length>22?749:910;
     if(img.naturalWidth){
       const r=Math.min(1000/img.naturalWidth,(top-412)/img.naturalHeight);
       const w=img.naturalWidth*r,h=img.naturalHeight*r;
       ctx.drawImage(img,(1240-w)/2,(top+310-h)/2,w,h);
     }
     const columns=rows.length>14?2:1,count=Math.ceil(rows.length/columns);
     const gap=Math.min(85,(end-top)/count),width=columns===1?1080:526;
     rows.forEach(([k,v],idx)=>{
       const col=Math.floor(idx/count),row=idx%count;
       const x=80+(rtl?columns-1-col:col)*554,y=top+row*gap;
       rect(row%2?'#fff':'#edf4f8',x,y,width,gap);
       if(columns===1){
         label(k,x+(rtl?642:16),y+gap*.63,24,blue,true,420);
         label(v,x+(rtl?16:458),y+gap*.63,24,ink,false,602);
       }else{
         label(k,x+14,y+gap*.4,Math.min(20,gap*.34),blue,true,width-28);
         label(v,x+14,y+gap*.84,Math.min(22,gap*.37),ink,false,width-28);
       }
     });
     rect(bg,0,1522,1240,232);
     label(specs.source,80,1595,23,'#cff1ff',false,814);
     label('www.smsmedikal.com.tr    /    info@smsmedikal.com.tr',80,1672,29,'#fff',true,820,false);
     const code=qr(product(i)),n=code.getModuleCount(),scale=Math.floor(202/(n+8));
     rect('#fff',954,1537,202,202);
     const left=954+Math.floor((202-scale*n)/2),y=1537+Math.floor((202-scale*n)/2);
     for(let r=0;r<n;r++)for(let x=0;x<n;x++)if(code.isDark(r,x))rect('#000',left+x*scale,y+r*scale,scale,scale);
     const jpg=await new Promise(resolve=>c.toBlob(resolve,'image/jpeg',.94));
     if(!jpg)throw Error('JPEG');
     pdf.page(jpg);
   }
   const url=URL.createObjectURL(pdf.finish()),a=document.createElement('a');
   a.href=url;a.download='SMSMED-'+document.documentElement.lang+'.pdf';
   document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),60000);
 }

 function pdfWriter(){
   // Byte offsets include the JPEG streams. No fonts or images leave the browser.
   const parts=[],offsets=[0],pages=[];let bytes=0;
   function put(data){parts.push(data);bytes+=typeof data==='string'?data.length:data.size}
   function object(id,data){offsets[id]=bytes;put(id+' 0 obj\n'+data+'\nendobj\n')}
   put('%PDF-1.4\n');object(1,'<< /Type /Catalog /Pages 2 0 R >>');
   return {
     page(blob){
       const id=3+pages.length*3;pages.push(id+' 0 R');
       object(id,'<< /Type /Page /Parent 2 0 R /MediaBox [0 0 595 842] /Resources << /XObject << /Im '+(id+1)+' 0 R >> >> /Contents '+(id+2)+' 0 R >>');
       offsets[id+1]=bytes;
       put((id+1)+' 0 obj\n<< /Type /XObject /Subtype /Image /Width 1240 /Height 1754 /ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length '+blob.size+' >>\nstream\n');
       put(blob);put('\nendstream\nendobj\n');
       const ops='q 595 0 0 842 0 0 cm /Im Do Q\n';
       object(id+2,'<< /Length '+ops.length+' >>\nstream\n'+ops+'endstream');
     },
     finish(){
       object(2,'<< /Type /Pages /Count '+pages.length+' /Kids ['+pages.join(' ')+'] >>');
       const at=bytes;
       put('xref\n0 '+offsets.length+'\n0000000000 65535 f \n');
       for(const n of offsets.slice(1))put(String(n).padStart(10,'0')+' 00000 n \n');
       put('trailer\n<< /Size '+offsets.length+' /Root 1 0 R >>\nstartxref\n'+at+'\n%%EOF\n');
       return new Blob(parts,{type:'application/pdf'});
     }
   };
 }
})();
