import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {Box3,Color,Vector3} from 'three'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'
import {OBJLoader} from 'three/addons/loaders/OBJLoader.js'
import {MTLLoader} from 'three/addons/loaders/MTLLoader.js'
import {unzipSync,strFromU8} from 'three/addons/libs/fflate.module.js'

export async function testModel(page,restore,read){
 const groups=['Outline','Lights','Secret'].map((name,i)=>({name,id:i+1,hidden:i===2}))
 function stroke(group,material,color,y,profile='Round'){
  const brush={profile,color,width:5,opacity:80,pressure:'Both',response:100,material,glow:50,pattern:'None',intensity:70,angle:0,contrast:60}
  return {group,brush,color,normal:[0,0,1],p:[-1,y,0,.1,0,y,0,.15,1,y,0,.2],flow:[.25,.5,.75]}
 }
 const data={name:'Model test',format:'Arcline',version:1,groups,activeGroup:1,guide:null,
  camera:{yaw:1,pitch:.1,d:8,target:[0,0,0],flat:false},
  strokes:[stroke(1,'Shaded','#ff4500',0),stroke(1,'Shadeless','#00ff00',1,'Ribbon'),
   stroke(2,'Glow','#0000ff',-1,'Chisel'),stroke(3,'Glow','#ffffff',20),stroke(2,'Cutout','#000000',30)]}
 const load=()=>restore({name:'mesh.arcline.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))},'Imported as Model test')
 const open=async()=>{
  await page.click('#files')
  await page.locator('#menu').getByText('Export 3D model',{exact:true}).click()
  await page.waitForSelector('#modelExport')
 }
 async function download(ext){
  await page.selectOption('#modelFormat',ext)
  const pending=page.waitForEvent('download')
  await page.click('#saveModel')
  const file=await pending
  assert(file.suggestedFilename().endsWith('.'+ext))
  return readFile(await file.path())
 }
 async function glb(){
  const raw=await download('glb')
  assert.equal(raw.toString('ascii',0,4),'glTF')
  assert.equal(raw.readUInt32LE(8),raw.length)
  return (await new GLTFLoader().parseAsync(Uint8Array.from(raw).buffer,'')).scene
 }
 function inspect(scene,expected){
  const bounds=new Box3().setFromObject(scene)
  let triangles=0
  scene.traverse(m=>{
   if(!m.isMesh)return
   const geo=m.geometry,{position,normal}=geo.attributes
   const count=geo.index?.count||position.count
   triangles+=count/3
   const a=new Vector3(),b=new Vector3(),c=new Vector3()
   const vertex=(v,i)=>v.fromBufferAttribute(position,geo.index?geo.index.getX(i):i)
   let volume=0
   for(let i=0;i<count;i+=3){
    vertex(a,i);vertex(b,i+1);vertex(c,i+2)
    volume+=a.dot(b.cross(c))/6
   }
   assert(volume>0,'Expected outward facing triangles')
   for(let i=0;i<normal.count;i++)assert(Math.abs(a.fromBufferAttribute(normal,i).length()-1)<1e-5)
  })
  assert.equal(triangles,expected)
  return bounds
 }
 await load()
 const before=await read()
 await page.click('#select');await page.click('#pickAll')
 await open()
 await page.screenshot({path:'node_modules/export-model.png'})
 assert.match(await page.textContent('#modelGroups'),/2 visible groups · 3 strokes/)
 const scene=await glb()
 const box=inspect(scene,132)
 assert(box.max.y<2)
 assert.deepEqual(scene.children.map(c=>c.name),['Outline','Lights'])
 const meshes=[]
 scene.traverse(m=>{if(m.isMesh)meshes.push(m)})
 const first=meshes[0],colors=first.geometry.attributes.color
 assert.equal(new Color().fromBufferAttribute(colors,0).getHexString(),'ff4500')
 assert.equal(colors.getW(0),.25);assert.equal(colors.getW(23),.75)
 assert.equal(first.material.opacity,.8)
 assert(meshes[1].material.isMeshBasicMaterial)
 assert.equal(meshes[2].material.emissive.b,.5)
 await open()
 const archive=unzipSync(await download('zip'))
 const obj=strFromU8(archive['model.obj']),mtl=strFromU8(archive['model.mtl'])
 assert.match(obj,/mtllib model.mtl/)
 const mats=new MTLLoader().parse(mtl,'')
 const model=new OBJLoader().setMaterials(mats).parse(obj)
 assert(inspect(model,132).equals(box))
 assert.equal(model.children.length,2)
 assert.equal(model.children[0].material[0].color.getHexString(),'ff4500')
 assert.equal(model.children[0].material[0].opacity,.4)
 await open()
 const single=new OBJLoader().parse((await download('obj')).toString())
 assert(inspect(single,132).equals(box))
 assert.equal(new Color().fromBufferAttribute(single.children[0].geometry.attributes.color,0).getHexString(),'ff4500')
 assert.deepEqual(await read(),before)
 data.solo=2
 await load();await open()
 await page.check('#modelCutters')
 await page.selectOption('#modelDetail','16')
 const solo=await glb()
 assert.equal(solo.children.length,1)
 assert(inspect(solo,184).max.y>29)
 // A long pen gesture can exceed the 16-bit index range by itself.
 const long=stroke(2,'Shaded','#345678',0)
 delete long.flow
 long.p=[]
 for(let i=0;i<4200;i++)long.p.push(i*.001,0,0,.01)
 data.strokes=[long,stroke(2,'Shadeless','#00ff00',1),stroke(2,'Shadeless','#00ff00',2)]
 await load();await open()
 const large=await glb()
 assert.equal(large.children[0].children[0].geometry.index.array.BYTES_PER_ELEMENT,4)
 inspect(large,4206*16*2-12)
 data.strokes=[]
 await load();await open()
 assert(await page.isDisabled('#saveModel'))
 await page.click('#closeModel')
 console.log('PASS offline GLB, OBJ + MTL ZIP, RGB OBJ, bounds, normals, winding, vertex alpha, emission, materials, Solo and Cutout')
}
