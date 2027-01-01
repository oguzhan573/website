window.smsShowcase=()=>{
 const {t,name,modal}=smsDesk;
 const pick=key=>smsLocale.pick(copy[key]);
 const button=(parent,title,fn,cls='')=>{
   const b=document.createElement('button');b.type='button';b.textContent=title;
   b.className=cls;b.onclick=fn;parent.append(b);return b;
 };
 function printSheet(i){
   const {body,open}=modal(name(i),'doc-preview');
   const picture=new Image();picture.src=items[i].image;picture.alt=name(i);
   const specs=smsSpecs(i,smsLocale.current()),dl=document.createElement('dl');
   for(const [name,value] of specs.rows){
     const term=document.createElement('dt'),description=document.createElement('dd');
     term.textContent=name;description.textContent=value;dl.append(term,description);
   }
   const source=document.createElement('p');source.textContent=specs.source+' · SMSMED · info@smsmedikal.com.tr';
   body.append(picture,dl,source);
   button(body,smsText('print'),async()=>{await picture.decode().catch(()=>{});if(body.isConnected)window.print()},'sheet-primary');
   open();
 }
 function library(selected){
   const {body,open}=modal(t('library'),'library');
   const search=document.createElement('input'),results=document.createElement('div');
   search.type='search';search.placeholder=pick('search');search.setAttribute('aria-label',search.placeholder);
   const family=document.createElement('select');family.setAttribute('aria-label',pick('category'));
   family.add(new Option(pick('catalog'),-1));
   sections.forEach((name,j)=>family.add(new Option(smsLocale.pick(name),j)));
   const tools=document.createElement('div');tools.className='doc-tools';
   const kinds=document.createElement('div');kinds.className='doc-kinds';
   let sheets=false;
   for(const [j,title] of [t('files'),smsText('print')].entries()){
     const tab=button(kinds,title,()=>{
       sheets=!!j;family.value=-1;
       for(const b of kinds.children)b.setAttribute('aria-pressed',b===tab);
       list();
     });
     tab.setAttribute('aria-pressed',!j);
   }
   tools.append(kinds,search,family);
   body.append(tools,results);
   const clean=s=>s.toLocaleLowerCase(document.documentElement.lang).normalize('NFD').replace(/[^\p{L}\p{N}]/gu,'').replaceAll('ı','i');
   const docs=items.map((item,i)=>({...item,i})).filter(item=>!item.retired);
   docs.sort((a,b)=>Number(b.i===selected)-Number(a.i===selected));
   const extra=items.map(item=>smsRecords.documents.filter(d=>d.product===item.id));
   function list(){
     results.replaceChildren();
     family.querySelectorAll('option').forEach(o=>{if(+o.value!==-1)o.hidden=!sheets&&!docs.some(item=>item.section===+o.value&&(item.sheet||extra[item.i].length))});
     for(const item of docs){
       const i=item.i;
       if(!sheets&&!item.sheet&&!extra[i].length)continue;
       if(+family.value!==-1&&item.section!==+family.value)continue;
       const labels=[name(i),...item.name];
       if(!sheets)for(const doc of extra[i])labels.push(...doc.title);
       if(!clean(labels.join(' ')).includes(clean(search.value)))continue;
       const row=document.createElement('div');row.className='doc-row';
       const img=new Image();img.alt='';img.src=item.image;img.loading='lazy';
       const text=document.createElement('a');text.href='urun/'+item.id+'.html?lang='+document.documentElement.lang+'#results';
       text.textContent=name(i);text.title=t('jump');
       if(sheets){
         const preview=button(row,'PDF',()=>printSheet(i));
         preview.setAttribute('aria-label',name(i)+' · '+smsText('print'));
         row.prepend(img,text);results.append(row);continue;
       }
       row.append(img,text);results.append(row);
       if(item.sheet){
         const link=document.createElement('a');link.href=item.sheet;link.target='_blank';link.rel='noopener';
         link.textContent=item.sheet.split('.').pop().toUpperCase()+' ↗';link.setAttribute('aria-label',name(i)+' · '+link.textContent);
         const save=document.createElement('a');save.href=item.sheet;save.download=item.sheet.split('/').pop();
         save.textContent='↓';save.setAttribute('aria-label',name(i)+' ↓');
         row.append(link,save);
       }
       for(const doc of extra[i]){
         const entry=document.createElement('a');entry.className='doc-more';entry.href=doc.file;entry.target='_blank';entry.rel='noopener';
         entry.textContent=smsLocale.pick(doc.title)+' ↗';results.append(entry);
       }
     }
     if(!results.childElementCount)results.textContent=t('noFiles');
   }
   search.oninput=family.onchange=list;list();open();
 }
 const launch=document.createElement('div');launch.className='guide-links';
 document.querySelector('#next').after(launch);
 const id=items.findIndex(o=>o.id===document.body.dataset.product);
 button(launch,t('library')+' ↗',()=>library(id));
 if(location.hash==='#belgeler')library(id);
};
