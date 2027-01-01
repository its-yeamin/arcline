import {build} from 'esbuild'
import {cpSync,readFileSync,writeFileSync,readdirSync} from 'node:fs'
import {createHash} from 'node:crypto'
cpSync('public','dist',{recursive:true})
await build({entryPoints:['src/app.js'],bundle:true,minify:true,format:'esm',outfile:'dist/app.js'})
cpSync('node_modules/three/LICENSE','dist/three-license.txt')
writeFileSync('dist/bvh-license.txt',readFileSync('node_modules/three-mesh-bvh/LICENSE','utf8').trimEnd()+'\n')
const files=readdirSync('dist').filter(x=>x!=='sw.js')
const hash=createHash('sha256')
for(const x of files)hash.update(readFileSync('dist/'+x))
writeFileSync('dist/sw.js',readFileSync('src/sw.js','utf8').replace('VERSION',hash.digest('hex').slice(0,12)).replace('FILES',JSON.stringify(['./',...files])))
