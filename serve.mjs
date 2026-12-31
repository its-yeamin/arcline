import http from 'node:http'
import fs from 'node:fs'
const root=new URL('./dist/',import.meta.url), files=fs.readdirSync(root)
const types={html:'text/html',css:'text/css',js:'text/javascript',wasm:'application/wasm',webmanifest:'application/manifest+json',svg:'image/svg+xml',png:'image/png'}
http.createServer((req,res)=>{
 let file=req.url.split('?')[0].slice(1)||'index.html'
 if(!files.includes(file)||!['GET','HEAD'].includes(req.method)){res.writeHead(404);res.end();return}
 res.writeHead(200,{'Content-Type':types[file.split('.').pop()]||'text/plain','Cache-Control':'no-cache'})
 fs.createReadStream(new URL(file,root)).pipe(res)
}).listen(4174,process.argv.includes('--lan')?'0.0.0.0':'127.0.0.1',()=>console.log('Arcline running on port 4174'))

