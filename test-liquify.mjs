import assert from 'node:assert/strict'

export async function testLiquify(page,restore,read){
 const click=id=>page.click('#'+id)
 const brush={profile:'Marker',color:'#a02c18',width:8,opacity:86,pressure:'Both',response:100,material:'Shaded',glow:50,pattern:'None',intensity:70,angle:0,contrast:60}
 function stroke(y){
  const p=[],flow=[]
  for(let i=0;i<=60;i++){
   p.push((i-30)*.075,y+(i%2?.035:-.035),0,.025+i*.0004)
   flow.push(.2+.01*i)
  }
  return {color:brush.color,p,flow,brush,normal:[0,0,1],group:1}
 }
 const data={name:'Liquify test',format:'Arcline',version:1,groups:[{id:1,name:'Ink',hidden:false}],activeGroup:1,
  strokes:[stroke(0),stroke(-.36)],camera:{yaw:0,pitch:0,d:10,target:[0,0,0],flat:false},guide:null,activeBrush:brush}
 await restore({name:'liquify.arcline.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))},'Imported as Liquify test')
 const saved=async()=>{await page.waitForSelector('#saved:text("Saved locally")',{state:'attached'});return read()}
 const original=await saved()
 const mouse=page.mouse
 async function drag(x,y,u,v){
  await mouse.move(x,y);await mouse.down();await mouse.move(u,v,{steps:10});await mouse.up()
 }
 async function start(){
  await click('select')
  assert(await page.isDisabled('#liquify'))
  await drag(600,360,600,390)
  assert.equal(await page.textContent('#count'),'1 selected')
  await click('liquify')
  await page.waitForSelector('#liqPanel')
 }
 const mode=m=>page.selectOption('#liqMode',m)
 const clip=async()=>{
  // Capture the baseline after the preview render reaches the compositor.
  await page.evaluate(()=>new Promise(resolve=>requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
  await page.waitForTimeout(100)
  return page.screenshot({clip:{x:390,y:220,width:420,height:240}})
 }
 const cdp=await page.context().newCDPSession(page)
 const pen=(type,x,y,force)=>cdp.send('Input.dispatchMouseEvent',{type:'mouse'+type,x,y,force,pointerType:'pen',button:'left',buttons:type==='Released'?0:1})
 async function expectFrame(expected){
  for(let i=0;i<8;i++)if((await clip()).equals(expected))return
  await page.screenshot({path:'node_modules/liquify-mismatch.png'})
  assert.fail('Liquify preview did not restore the expected frame')
 }
 await start()
 assert(await page.isDisabled('#undo'))
 const base=await clip()
 await pen('Pressed',600,380,.3);await pen('Moved',600,320,.8);await pen('Released',600,320,0)
 const pushed=await clip()
 assert(!pushed.equals(base))
 assert.deepEqual(await saved(),original)
 await mouse.move(600,325)
 await page.screenshot({path:'node_modules/liquify.png'})
 const box=await page.locator('#liqCompare').boundingBox()
 await mouse.move(box.x+20,box.y+20);await mouse.down()
 await expectFrame(base)
 await mouse.up()
 await expectFrame(pushed)
 await drag(600,340,600,265)
 await mouse.move(1000,120)
 assert(!(await clip()).equals(pushed))
 await click('undo')
 assert(await page.isEnabled('#undo'))
 await expectFrame(pushed)
 await click('redo');await click('liqReset')
 await expectFrame(base)
 await click('undo');await click('undo')
 await expectFrame(pushed)
 await click('liqApply')
 const applied=await saved()
 assert(applied.strokes[0].p[121]>original.strokes[0].p[121]+.2)
 assert.deepEqual(applied.strokes[1],original.strokes[1])
 assert.deepEqual(applied.strokes[0].flow,original.strokes[0].flow)
 assert.deepEqual(applied.strokes[0].brush,brush)
 for(let i=0;i<61;i++){
  const j=i*4
  assert(Math.abs(applied.strokes[0].p[j+2]-original.strokes[0].p[j+2])<1e-12)
  assert.equal(applied.strokes[0].p[j+3],original.strokes[0].p[j+3])
  if(i<19||i>41)assert.deepEqual(applied.strokes[0].p.slice(j,j+4),original.strokes[0].p.slice(j,j+4))
 }
 await click('undo');assert.deepEqual(await saved(),original)
 await click('redo');assert.deepEqual(await saved(),applied)
 await click('undo')
 await start();await mode('Pinch')
 await drag(600,370,600,390)
 await click('liqApply')
 const pinched=(await saved()).strokes[0].p
 assert(pinched.every(Number.isFinite)&&pinched[132]<original.strokes[0].p[132])
 await click('undo')
 await start();await mode('Comb')
 await page.locator('#liqStrength').press('Home')
 await drag(515,380,690,380)
 assert(await page.isDisabled('#undo'))
 await page.locator('#liqStrength').press('End')
 await page.locator('#liqRange').press('End')
 await page.locator('#liqSize').press('End')
 assert.equal(await page.textContent('#liqSizeOut'),'480 px')
 await drag(515,380,690,380)
 await click('liqSwitch')
 await page.click('[data-mode="Move"]');await page.click('[data-dir="View"]')
 const pad=await page.locator('#pad').boundingBox()
 await drag(pad.x+50,pad.y+50,pad.x+105,pad.y+50)
 await click('undo');await click('liqSwitch')
 await click('liqApply')
 const combed=await saved(),p=combed.strokes[0].p
 assert(Math.abs(p[121]-p[125])<.025)
 assert.deepEqual(p.slice(0,4),original.strokes[0].p.slice(0,4))
 assert.deepEqual(p.slice(-4),original.strokes[0].p.slice(-4))
 await start();await mode('Push')
 if(!await page.locator('#finger.on').count())await click('finger')
 const touch=(type,...points)=>cdp.send('Input.dispatchTouchEvent',{type:'touch'+type,touchPoints:points.map(([x,y],id)=>({x,y,id}))})
 await touch('Start',[600,380]);await touch('Move',[600,340]);await touch('Cancel')
 assert(await page.isDisabled('#undo'))
 await touch('Start',[600,380]);await touch('Move',[600,320]);await touch('End')
 assert(await page.isEnabled('#undo'))
 await click('finger')
 await drag(600,380,600,270);await click('liqCancel')
 assert.deepEqual(await saved(),combed)
 await page.reload()
 await page.getByRole('button',{name:'Open Liquify test',exact:true}).click()
 assert.deepEqual(await saved(),combed)
 await pen('Pressed',350,260,.1);await pen('Moved',395,260,.9);await pen('Released',395,260,0)
 const last=(await saved()).strokes.at(-1)
 assert(last.flow.at(-1)>last.flow[0]&&last.p.at(-1)>last.p[3])
 console.log('PASS Liquify Push, Pinch, Comb, strength, falloff, Compare, reset, undo, Transform, Cancel, offline reopen and pressure')
}
