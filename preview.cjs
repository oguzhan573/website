// Local read-only preview. Bind only to this computer.
const fs=require('node:fs'),path=require('node:path');
const types={html:'text/html; charset=utf-8',css:'text/css',js:'text/javascript',webp:'image/webp',jpg:'image/jpeg',png:'image/png',svg:'image/svg+xml',mp4:'video/mp4',pdf:'application/pdf',glb:'model/gltf-binary',usdz:'model/vnd.usdz+zip',woff2:'font/woff2',xml:'application/xml'};
require('node:http').createServer((req,res)=>{
 const name=req.url.split('?')[0].slice(1)||'index.html';
 const type=types[path.extname(name).slice(1)];
 function fail(code){res.writeHead(code);res.end()}
 if(!type||!/^([a-z\d_-]+\/)*[a-z\d_.-]+$/i.test(name)||!['GET','HEAD'].includes(req.method))return fail(404);
 const file=path.join(__dirname,name),stat=fs.statSync(file,{throwIfNoEntry:false});
 if(!stat?.isFile())return fail(404);
 let start=0,end=stat.size-1;
 const range=/^bytes=(\d+)-(\d*)$/.exec(req.headers.range||'');
 if(range){
   start=Number(range[1]);if(range[2])end=Math.min(end,Number(range[2]));
   if(start>end)return fail(416);
   res.setHeader('Content-Range','bytes '+start+'-'+end+'/'+stat.size);
 }
 res.writeHead(range?206:200,{'Content-Type':type,'Content-Length':end-start+1,'Accept-Ranges':'bytes','Cache-Control':'no-cache'});
 if(req.method==='HEAD')return res.end();
 fs.createReadStream(file,{start,end}).on('error',()=>res.destroy()).pipe(res);
}).listen(4323,'127.0.0.1',()=>console.log('http://127.0.0.1:4323/'));
