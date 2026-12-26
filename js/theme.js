(()=>{
 const key='smsmed-preview';
 const choice=new URLSearchParams(location.search).get('tasarim');
 let mode=choice;
 try{if(!mode)mode=sessionStorage.getItem(key);
 if(choice)sessionStorage.setItem(key,choice)}catch{}
 window.smsTheme=['atlas','grafit','meridyen'].includes(mode)?mode:'atlas';
 document.documentElement.dataset.theme=window.smsTheme;
})();
