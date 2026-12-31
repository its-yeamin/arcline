import assert from 'node:assert/strict'

export async function testCamera(page,restore,read,backup){
 const click=id=>page.click('#'+id)
 const saved=async()=>{await page.waitForSelector('#saved:text("Saved locally")',{state:'attached'});return read()}
 const camera={yaw:0,pitch:0,d:10,target:[0,0,0],flat:false}
 const data={name:'Camera test',format:'Arcline',version:1,guide:null,camera,strokes:[{p:[-1,0,0,.03,1,0,0,.03],color:'#143fa0'}]}
 await restore({name:'camera.arcline.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))},'Imported as Camera test')
 assert.deepEqual((await saved()).camera,camera)
 const cdp=await page.context().newCDPSession(page)
 const touch=(type,points=[])=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:points.map((x,id)=>({x,y:380,id}))})
 await touch('Start',[600]);await page.waitForTimeout(650);await touch('End')
 assert.ok((await saved()).camera.pin.every(v=>Math.abs(v)<.001))
 const triple=[210,300,390]
 await touch('Start',triple)
 await cdp.send('Input.dispatchTouchEvent',{type:'touchMove',touchPoints:triple.map((x,id)=>({x,y:460,id}))})
 await touch('End')
 assert.ok((await saved()).camera.focal>50)
 for(let i=0;i<2;i++){await touch('Start',triple);await touch('End')}
 assert.equal((await saved()).camera.flat,true)
 await click('openCamera');await click('showThirds');await click('showStats')
 await click('frameInk');assert.equal((await saved()).camera.pin,undefined)
 await click('pinCam');await page.mouse.click(600,380)
 assert.ok((await saved()).camera.pin)
 for(const [type,x,buttons] of [['mousePressed',350,1],['mouseMoved',450,1],['mouseReleased',450,0]]){
  await cdp.send('Input.dispatchMouseEvent',{type,x,y:300,button:'left',buttons,pointerType:'pen'})
 }
 assert.ok(Math.abs((await saved()).camera.yaw)>.1)
 for(const b of await page.locator('#cardinal button').all()){
  await b.click()
  assert.equal((await saved()).camera.flat,true)
 }
 await page.locator('#cardinal button').first().click()
 await page.fill('#focalNumber','85');await page.press('#focalNumber','Enter')
 const first=(await saved()).camera
 assert.equal(first.focal,85);assert.equal(first.flat,false)
 await click('shotTab');await click('addShot')
 await page.waitForSelector('#shotList img[src]')
 await click('navTab')
 for(const mode of ['Pan','Orbit','Zoom','Lens']){
  await page.locator('#cameraTools').getByText(mode,{exact:true}).click()
  const before=(await saved()).camera
  await page.mouse.move(400,300);await page.mouse.down();await page.mouse.move(470,352,{steps:4});await page.mouse.up()
  assert.notDeepEqual((await saved()).camera,before)
 }
 const second=(await saved()).camera
 await click('shotTab');await click('addShot')
 page.once('dialog',d=>d.accept('Detail'))
 await click('renameShot');await click('shotUp')
 assert.equal((await saved()).shots[0].name,'Detail')
 await page.locator('#timeline').evaluate(el=>{
  el.value=.5;el.dispatchEvent(new Event('input'));el.dispatchEvent(new Event('change'))
 })
 const mid=(await saved()).camera
 assert.ok(mid.focal>first.focal&&mid.focal<second.focal)
 await click('nextShot');assert.deepEqual((await saved()).camera,first)
 await click('prevShot');assert.deepEqual((await saved()).camera,second)
 await page.selectOption('#shotSpeed','2')
 await click('playShots');await page.waitForFunction(()=>document.querySelector('#playShots').textContent==='Play')
 assert.deepEqual((await saved()).camera,first)
 await page.locator('#shotList button').first().click()
 await click('closeCamera')
 const file=await backup(),parsed=JSON.parse(file.buffer)
 assert.deepEqual(parsed.shots.map(s=>s.camera),[second,first])
 assert.equal(parsed.strokes.length,1)
 await restore({...file,buffer:Buffer.from(JSON.stringify({...parsed,name:'Camera copy'}))},'Imported as Camera copy')
 await page.reload()
 await page.getByRole('button',{name:'Open Camera copy',exact:true}).click()
 assert.deepEqual((await saved()).shots,parsed.shots)
 await click('openCamera');await click('shotTab')
 for(const check of await page.locator('#shotList input').all())await check.check()
 page.once('dialog',d=>d.accept())
 await click('deleteShot');assert.deepEqual((await saved()).shots,[])
 await click('closeCamera')
 console.log('PASS camera gestures, pin, projections, navigation, lens, shots, playback, backup, offline reload and deletion')
}
