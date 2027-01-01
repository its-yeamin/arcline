import assert from 'node:assert/strict'

export async function testRestyle(page,restore,read,backup){
 const click=id=>page.click('#'+id)
 const saved=async()=>{await page.waitForSelector('#saved:text("Saved locally")',{state:'attached'});return read()}
 const base={profile:'Round',color:'#223344',width:8,opacity:80,pressure:'Both',response:85,material:'Shaded',glow:50,pattern:'Dots',intensity:70,angle:0,contrast:60}
 function line(y,brush,group=1){
  return {p:[-2,y,0,.03,0,y,0,.08,2,y,0,.05],group,brush,color:brush.color,normal:[0,0,1],flow:[.3,1,.6]}
 }
 const data={name:'Restyle test',format:'Arcline',version:1,guide:null,camera:{yaw:0,pitch:0,d:10,target:[0,0,0],flat:false},
  groups:[{name:'Visible',id:1,hidden:false},{name:'Hidden',id:2,hidden:true}],activeGroup:1,
  strokes:[line(0,base),line(1,{...base,width:16,opacity:60,profile:'Pencil'}),line(-1,{...base,color:'#551100'}),line(0,base,2),
   {color:'#119922',group:1,p:[-1,2,0,.04,1,2,0,.04]}],
  presets:[{name:'Light pen',brush:{...base,pressure:'Off',material:'Glow',width:10}}]}
 await restore({name:'style.arcline.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))},'Imported as Restyle test')
 const original=await saved()
 await click('select')
 assert.ok(await page.isDisabled('#restyle'))
 await page.mouse.click(565,380);await click('restyle')
 assert.equal(await page.textContent('#styleCount'),'1 stroke')
 await page.click('[data-match="color"]')
 assert.equal(await page.textContent('#styleCount'),'2 strokes')
 assert.equal(await page.textContent('#styleProfile'),'Mixed')
 const eye=await page.locator('#styleLocate').boundingBox()
 await page.mouse.move(eye.x+15,eye.y+15);await page.mouse.down()
 await page.waitForSelector('#styleLocate.on')
 await page.mouse.up();await page.waitForSelector('#styleLocate.on',{state:'hidden'})
 const input=async(selector,value)=>{
  await page.fill(selector,String(value));await page.press(selector,'Enter')
 }
 await input('#inkHex','ef6710')
 await page.screenshot({path:'node_modules/restyle.png'})
 await click('styleApply')
 const colored=await saved()
 for(let i=0;i<2;i++){
  const s=original.strokes[i]
  assert.deepEqual(colored.strokes[i],{...s,color:'#ef6710',brush:{...s.brush,color:'#ef6710'}})
 }
 assert.deepEqual(colored.strokes.slice(2),original.strokes.slice(2))
 await click('restyle')
 const slider=page.getByLabel('Selected width',{exact:true}),rect=await slider.boundingBox()
 await page.mouse.move(rect.x+10,rect.y+rect.height/2);await page.mouse.down()
 await page.mouse.move(rect.x+rect.width*.65,rect.y+rect.height/2,{steps:10});await page.mouse.up()
 await click('styleUndo')
 assert.ok(await page.isDisabled('#styleUndo'))
 await click('styleRedo')
 await input('[aria-label="Selected width value"]',24)
 await input('[aria-label="Selected opacity value"]',42)
 await page.locator('#inkProfiles').getByText('Chisel').click()
 await page.locator('#inkMaterials').getByText('Glow').click()
 await input('[aria-label="Selected glow value"]',92)
 await click('styleCompare')
 await click('styleApply')
 const edited=await saved()
 for(let i=0;i<2;i++){
  const s=colored.strokes[i],b={...s.brush,width:24,opacity:42,profile:'Chisel',material:'Glow',glow:92}
  assert.deepEqual(edited.strokes[i],{...s,brush:b,p:s.p.map((v,k)=>k%4===3?v*(24/s.brush.width):v)})
 }
 assert.deepEqual(edited.strokes.slice(2),original.strokes.slice(2))
 await click('undo');assert.deepEqual((await saved()).strokes,colored.strokes)
 await click('redo');assert.deepEqual((await saved()).strokes,edited.strokes)
 await click('restyle');await page.selectOption('#inkPreset','0');await click('styleCancel')
 assert.deepEqual((await saved()).strokes,edited.strokes)
 await click('pickAll');await click('restyle')
 await page.selectOption('#inkPreset','0');await click('styleApply')
 const final=await saved()
 assert.equal(final.strokes[4].brush.material,'Glow')
 assert.equal(final.strokes[0].brush.pressure,'Both')
 assert.deepEqual(final.strokes[3],data.strokes[3])
 assert.deepEqual(final.activeBrush,original.activeBrush)
 const file=await backup()
 assert.deepEqual(JSON.parse(file.buffer).strokes,final.strokes)
 await page.reload()
 await page.getByRole('button',{name:'Open Restyle test',exact:true}).click()
 assert.deepEqual((await saved()).strokes,final.strokes)
 console.log('PASS mixed selection, match, color, width, opacity, profile, glow, undo, cancel, preset, pressure, hidden ink, backup and offline reopen')
}
