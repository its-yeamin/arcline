import assert from 'node:assert/strict'

// Two overlapping squares with different depths and an indexed GLB node transform.
function fixture(){
 const p=new Float32Array([-2,-2,0,2,-2,0,2,2,0,-2,2,0,-1,-1,1,1,-1,1,1,1,1,-1,1,1])
 const idx=new Uint16Array([0,1,2,0,2,3,4,5,6,4,6,7])
 const bytes=Buffer.concat([Buffer.from(p.buffer),Buffer.from(idx.buffer)])
 const g={asset:{version:'2.0'},scene:0,scenes:[{nodes:[0]}],nodes:[{mesh:0,scale:[2,2,2],translation:[4,0,0]}],
  meshes:[{primitives:[{attributes:{POSITION:0},indices:1,material:0}]}],materials:[{pbrMetallicRoughness:{baseColorFactor:[.1,.8,.25,1]}}],
  buffers:[{byteLength:bytes.length}],bufferViews:[{buffer:0,byteLength:p.byteLength},{buffer:0,byteOffset:p.byteLength,byteLength:idx.byteLength}],
  accessors:[{bufferView:0,componentType:5126,type:'VEC3',count:8},{bufferView:1,componentType:5123,type:'SCALAR',count:12}]}
 let json=JSON.stringify(g)
 while(json.length%4)json+=' '
 return Buffer.concat([Buffer.from(new Uint32Array([0x46546c67,2,28+json.length+bytes.length,json.length,0x4e4f534a]).buffer),
  Buffer.from(json),Buffer.from(new Uint32Array([bytes.length,0x004e4942]).buffer),bytes])
}
export async function testMesh(page,restore,read,backup,openImage,pixels){
 const click=id=>page.click('#'+id)
 const saved=async()=>{await page.waitForSelector('#saved:text("Saved locally")',{state:'attached'});return read()}
 const data={name:'Mesh test',format:'Arcline',version:1,guide:null,camera:{yaw:0,pitch:0,d:10,target:[0,0,0],flat:false},strokes:[]}
 await restore({name:'mesh.arcline.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))},'Imported as Mesh test')
 const resources=async()=>{await click('openStage');await page.locator('#stageTabs').getByText('Resources').click()}
 const upload=async(name,buffer)=>{
  await page.setInputFiles('#meshFile',{name,mimeType:'application/octet-stream',buffer})
  await page.waitForSelector('#imagePlacement')
 }
 const drag=async(x,y,dx,dy)=>{
  await page.mouse.move(x,y);await page.mouse.down()
  await page.mouse.move(x+dx,y+dy,{steps:10});await page.mouse.up()
 }
 const pad=async(mode,dir,dx)=>{
  await page.click('[data-mode="'+mode+'"]');await page.click('[data-dir="'+dir+'"]')
  const b=await page.locator('#pad').boundingBox()
  await drag(b.x+50,b.y+30,dx,0)
 }
 await resources()
 const obj=Buffer.from('v -1 -1 0\nv 1 -1 0\nv 1 1 0\nv -1 1 0\nf -4 -3 -2 -1')
 const event=page.waitForEvent('filechooser')
 await click('importMesh')
 await (await event).setFiles({name:'flat.obj',mimeType:'text/plain',buffer:obj})
 await page.waitForSelector('#imagePlacement')
 await click('cancelGuide')
 assert.equal((await saved()).models,undefined)
 await resources()
 await upload('flat.obj',obj)
 await page.selectOption('#meshScale','1')
 await click('fitImage')
 await pad('Move','Z',30);await pad('Rotate','Y',40);await pad('Scale','All',30)
 await page.screenshot({path:'node_modules/mesh-placement.png'})
 await click('doneGuide')
 const first=(await saved()).models[0]
 assert.ok(first.matrix[14]>0&&Math.abs(first.matrix[2])>.1&&first.matrix[5]>4.1)
 assert.equal(first.mesh.faces,2)
 await drag(150,160,80,0)
 assert.equal((await saved()).strokes.length,0)
 await drag(530,380,150,0)
 const ink=(await saved()).strokes
 assert.equal(ink.length,1)
 assert.ok(Math.abs(ink[0].p[2]-ink[0].p.at(-2))>.1)
 await click('surface')
 await page.locator('.modelResource').getByText('Hide',{exact:true}).click()
 assert.equal((await saved()).models[0].mode,'hidden')
 await upload('stack.glb',fixture())
 await click('doneGuide')
 const next=(await saved()).models[1]
 assert.equal(next.mesh.faces,4);assert.equal(next.mesh.size,8)
 await drag(380,310,440,0)
 const drawn=(await saved()).strokes.slice(1)
 assert.equal(drawn.length,3)
 for(const [i,s] of drawn.entries()){
  for(let k=2;k<s.p.length;k+=4)assert.ok(Math.abs(s.p[k]-next.matrix[0]*(i===1?.125:-.125))<.0001)
 }
 await click('close')
 assert.equal((await saved()).models[1].mode,'view')
 await resources()
 await page.screenshot({path:'node_modules/mesh-stage.png'})
 await page.locator('.modelResource').last().getByText('Trace',{exact:true}).click()
 const final=await saved(),file=await backup()
 assert.deepEqual(JSON.parse(file.buffer).models,final.models)
 await restore({...file,buffer:Buffer.from(JSON.stringify({...JSON.parse(file.buffer),name:'Mesh copy'}))},'Imported as Mesh copy')
 await page.reload()
 await page.getByRole('button',{name:'Open Mesh copy',exact:true}).click()
 assert.deepEqual((await saved()).models,final.models)
 await drag(550,400,80,0)
 assert.equal((await saved()).strokes.length,5)
 await openImage();await page.selectOption('#exportSize','1024')
 await page.selectOption('#exportBackground','transparent')
 await page.check('#exportPlanes')
 const image=await pixels()
 assert.ok(image.top[1]>image.top[0]&&image.top[3]>0,JSON.stringify(image))
 await resources()
 page.once('dialog',d=>d.accept())
 await page.locator('.modelResource [title^="Remove "]').last().click()
 assert.equal((await saved()).models.length,1)
 assert.equal((await saved()).strokes.length,5)
 await click('undo')
 assert.equal((await saved()).models.length,2)
 await page.setInputFiles('#meshFile',{name:'bad.glb',mimeType:'application/octet-stream',buffer:Buffer.from('invalid')})
 await page.locator('#toast').filter({hasText:'GLB 2.0'}).waitFor()
 assert.deepEqual((await saved()).models,final.models)
 await click('closeStage')
 console.log('PASS OBJ, GLB, transforms, cancel, surface tracing, silhouette breaks, reference PNG, backup, offline reopen, deletion, undo and invalid file')
}
