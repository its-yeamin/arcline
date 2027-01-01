import assert from 'node:assert/strict'
import {readFile} from 'node:fs/promises'
import {GLTFLoader} from 'three/addons/loaders/GLTFLoader.js'

export async function testColor(page,restore,read,backup){
 const click=id=>page.click('#'+id)
 const saved=async()=>{await page.waitForSelector('#saved:text("Saved locally")',{state:'attached'});return read()}
 const data={name:'Color test',format:'Arcline',version:1,guide:null,camera:{yaw:0,pitch:0,d:10,target:[0,0,0],flat:false},strokes:[]}
 await restore({name:'color.arcline.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))},'Imported as Color test')
 const hex=async color=>{await page.fill('#hex',color);await page.press('#hex','Enter')}
 await click('color')
 await page.waitForSelector('#hueWheel')
 const r=await page.locator('#hueWheel').boundingBox()
 const wheel=(x,y)=>page.mouse.click(r.x+x*r.width/256,r.y+y*r.height/256)
 await wheel(128,18);await wheel(191,65)
 assert.match((await saved()).activeBrush.color,/^#f[0-9a-f]0.0./)
 await page.click('[data-tab="brush"]')
 await page.selectOption('#dynamics','Color')
 await page.fill('[aria-label="Width · px value"]','30');await page.press('[aria-label="Width · px value"]','Enter')
 await click('editRamp');await hex('#ff0000');await click('firmEnd');await hex('#0000ff')
 await page.screenshot({path:'node_modules/color-wheel.png'})
 assert.ok(await page.evaluate(()=>document.querySelector('#hex').getBoundingClientRect().bottom<=document.querySelector('#studio').getBoundingClientRect().bottom))
 await click('closeBrush')
 const cdp=await page.context().newCDPSession(page)
 const pen=(type,x,y,force)=>cdp.send('Input.dispatchMouseEvent',{type:'mouse'+type,x,y,force,pointerType:'pen',button:'left',buttons:type==='Released'?0:1})
 await pen('Pressed',450,360,.05)
 for(let i=1;i<=16;i++)await pen('Moved',450+i*25,360,i/16)
 await pen('Released',850,360,0)
 const s=(await saved()).strokes[0]
 assert.equal(s.tone.length,s.p.length/4)
 assert.ok(s.tone[0]<.1&&s.tone.at(-1)>.9)
 assert.equal(s.p[3],s.p.at(-1));assert.equal(s.flow,undefined)
 assert.equal(s.brush.lightColor,'#ff0000')
 const model=async ext=>{
  await click('files');await page.locator('#menu').getByText('Export 3D model',{exact:true}).click()
  await page.selectOption('#modelFormat',ext)
  const pending=page.waitForEvent('download');await click('saveModel')
  return readFile(await (await pending).path())
 }
 const raw=await model('glb')
 const scene=(await new GLTFLoader().parseAsync(Uint8Array.from(raw).buffer,'')).scene
 let attr
 scene.traverse(m=>{if(m.isMesh)attr=m.geometry.attributes.color})
 assert.ok(attr.getX(0)>.8&&attr.getZ(attr.count-1)>.9)
 const obj=(await model('obj')).toString().split('\n').filter(l=>l.startsWith('v ')).map(l=>l.split(' ').slice(-3).map(Number))
 assert.ok(obj[0][0]>.8&&obj.at(-1)[2]>.9)
 await click('brushes');await page.selectOption('#dynamics','Off')
 await page.click('[data-profile="Marker"]')
 await page.click('[data-tab="color"]');await click('inkDrop')
 await page.mouse.move(460,360);await page.mouse.down()
 await page.waitForSelector('#sampleLens')
 await page.mouse.move(635,360)
 await page.screenshot({path:'node_modules/color-lens.png'})
 const choice=(await page.textContent('#sampleHex')).toLowerCase()
 await page.mouse.up()
 const active=(await saved()).activeBrush
 assert.equal(active.color,choice);assert.notEqual(choice,s.color)
 assert.equal(active.profile,'Marker');assert.equal(active.width,30);assert.equal(active.pressure,'Off')
 await click('screenDrop');await page.mouse.click(705,164)
 assert.notEqual((await saved()).activeBrush.color,choice)
 await click('inject');await page.mouse.click(470,360)
 assert.deepEqual((await saved()).activeBrush,s.brush)
 await click('brushes');await page.selectOption('#dynamics','All');await click('closeBrush')
 await pen('Pressed',450,460,.1);await pen('Moved',525,460,.9);await pen('Released',525,460,0)
 const both=(await saved()).strokes[1]
 assert.ok(both.flow.at(-1)>both.flow[0]&&both.tone.at(-1)>both.tone[0]&&both.p.at(-1)>both.p[3])
 await click('erase');await click('partial');await page.mouse.click(620,360)
 const cut=(await saved()).strokes
 assert.equal(cut.length,3)
 for(const line of cut)assert.equal(line.tone.length,line.p.length/4)
 await click('pen')
 const file=await backup()
 assert.deepEqual(JSON.parse(file.buffer).strokes,cut)
 await page.reload();await page.getByRole('button',{name:'Open Color test',exact:true}).click()
 assert.deepEqual((await saved()).strokes,cut)
 const layered={...data,name:'Sampler groups',groups:[{id:1,name:'Base',hidden:false},{id:2,name:'Front',hidden:false}],activeGroup:1,
  strokes:[{group:1,color:'#00ff00',p:[-1,0,0,.03,1,0,0,.03]},{group:2,color:'#ff0000',p:[-1,0,1,.08,1,0,1,.08]}]}
 await restore({...file,buffer:Buffer.from(JSON.stringify(layered))},'Imported as Sampler groups')
 await click('color');await click('inkDrop');await page.mouse.click(600,380)
 assert.equal((await saved()).activeBrush.color,'#00ff00')
 await click('closeBrush');await click('select');await click('pickAll');await click('restyle')
 await page.click('#restyleWheel summary')
 const box=await page.locator('#selectedWheel').boundingBox()
 await page.mouse.click(box.x+box.width*.6,box.y+box.height*.52)
 await click('styleApply')
 const lines=(await saved()).strokes
 assert.equal(lines[0].color,lines[1].color)
 console.log('PASS hue wheel, ink and canvas sampling, magnifier, brush copy, pen pressure colors, GLB and RGB OBJ, partial erase, backup and offline reopen')
}
