import {mkdirSync,copyFileSync,writeFileSync} from 'node:fs'
mkdirSync('docs',{recursive:true})
for(const file of ['app.js','app.webmanifest','icon192.png','icon512.png','index.html','style.css','sw.js','three-license.txt','bvh-license.txt','tubes.wasm']){
 copyFileSync('dist/'+file,'docs/'+file)
}
writeFileSync('docs/.nojekyll','')
