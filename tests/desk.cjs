// Run with node tests/desk.cjs. No browser, network or package install required.
const fs=require('node:fs'),vm=require('node:vm'),assert=require('node:assert/strict');
const page={URL,location:new URL('http://127.0.0.1:4323/'),document:{
  documentElement:{lang:'tr'},getElementById:()=>null,baseURI:'http://127.0.0.1:4323/'
}};
page.window=page;vm.createContext(page);
for(const file of ['js/catalog','js/locale','assets/lib/qrcode','js/desk']){
  vm.runInContext(fs.readFileSync(file+'.js','utf8'),page,{filename:file});
}
const {smsLocale:locale,smsDesk:desk}=page;
const ids=vm.runInContext('items.map(item=>item.id)',page);
assert.equal(ids.length,60);
for(const [i,lang] of locale.codes.entries()){
  locale.apply(i);
  assert.ok(desk.t('finder')&&desk.t('package'));
  for(const [j,id] of ids.entries()){
    const url=new URL(desk.product(j));
    assert.equal(url.pathname,'/urun/'+id+'.html');
    assert.equal(url.searchParams.get('lang'),lang);
    assert.equal(url.origin,'https://www.smsmedikal.com.tr');
    assert.ok(fs.existsSync(url.pathname.slice(1)));
  }
  const q=desk.qr(desk.product(0));
  assert.ok(q.getModuleCount()>21&&q.isDark(0,0));
  const lines=[desk.t('quote'),desk.name(1),desk.name(5),desk.name(12)];
  const draft=new URL(desk.whatsapp(lines));
  assert.equal(draft.host,'wa.me');
  assert.equal(draft.searchParams.get('text'),lines.join('\n'));
}
console.log('480 localized product URLs, QR encoding and quote drafts OK');
