import assert from 'node:assert/strict'
export async function testLighten(page,restore,read,backup){
 const click=id=>page.click('#'+id)
 const saved=async()=>{await page.waitForSelector('#saved:text("Saved locally")',{state:'attached'});return read()}
 const amount=v=>page.locator('#lightAmount').fill(String(v))
 const brush={profile:'Round',color:'#223b87',lightColor:'#fa5632',width:8,opacity:100,pressure:'All',response:100,material:'Shaded',glow:50,pattern:'None',intensity:70,angle:0,contrast:60}
 function line(group,profile='Round'){
  const p=[],tone=[],flow=[]
  for(let i=0;i<=400;i++){
   const x=(i-200)/80
   p.push(x,1.8-group*.65+.26*Math.sin(x*5),.05*Math.cos(x*7),i===43?.14:.05)
   flow.push(i===85?.1:1);tone.push(i===190?0:i/400)
  }
  return {group,p,flow,tone,color:brush.color,normal:[0,0,1],brush:{...brush,profile}}
 }
 const data={name:'Lighten test',format:'Arcline',version:1,guide:null,camera:{yaw:0,pitch:0,d:10,target:[0,0,0],flat:false},
  groups:['Top','Middle','Bottom','Hidden','Tip'].map((name,i)=>({name,id:i+1,hidden:i===3})),activeGroup:1,
  strokes:[line(1),line(2),line(3),line(4),line(5,'Taper')]}
 await restore({name:'light.arcline.json',mimeType:'application/json',buffer:Buffer.from(JSON.stringify(data))},'Imported as Lighten test')
 const source=(await saved()).strokes
 await click('openStage')
 for(const g of ['Top','Bottom'])await page.getByLabel('Mark '+g,{exact:true}).click()
 await page.locator('#groupActions').getByText('Lighten').click()
 assert.equal(await page.locator('#lightGroups input:checked').count(),2)
 assert.equal(await page.locator('#lightGroups input:disabled').count(),1)
 await amount(0);assert.ok(await page.isDisabled('#lightApply'))
 await amount(90)
 await page.waitForSelector('#lightApply:enabled')
 assert.equal(await page.textContent('#lightBefore'),'802')
 const after=Number(await page.textContent('#lightAfter'))
 assert.ok(after<400&&after>=4)
 await page.screenshot({path:'node_modules/lighten-preview.png'})
 const frame=()=>page.screenshot({clip:{x:350,y:180,width:550,height:400}})
 const preview=await frame()
 const box=await page.locator('#lightCompare').boundingBox()
 await page.mouse.move(box.x+20,box.y+20);await page.mouse.down()
 await page.waitForSelector('#lightCompare.on')
 const original=await frame()
 assert.ok(!original.equals(preview))
 await page.mouse.up()
 await page.waitForSelector('#lightCompare:not(.on)')
 assert.deepEqual((await saved()).strokes,source)
 await click('lightApply')
 const output=(await saved()).strokes
 assert.equal(output[0].p.length/4+output[2].p.length/4,after)
 for(const i of [1,3,4])assert.deepEqual(output[i],source[i])
 for(const i of [0,2]){
  const a=source[i],b=output[i]
  for(const k of [0,1,2]){
   const bounds=s=>{const values=s.p.filter((_,j)=>j%4===k);return [Math.min(...values),Math.max(...values)]}
   assert.deepEqual(bounds(a),bounds(b))
  }
  assert.deepEqual(a.p.slice(0,4),b.p.slice(0,4));assert.deepEqual(a.p.slice(-4),b.p.slice(-4))
  assert.ok(b.p.includes(.14)&&b.flow.includes(.1)&&b.tone.filter(t=>t===0).length===2)
  assert.equal(b.flow.length,b.p.length/4);assert.equal(b.tone.length,b.flow.length)
  for(let j=0;j<b.flow.length;j++){
   const index=Math.round(80*b.p[4*j]+200)
   assert.equal(b.tone[j],a.tone[index]);assert.equal(b.flow[j],a.flow[index])
  }
 }
 await click('undo');assert.deepEqual((await saved()).strokes,source)
 await click('redo');assert.deepEqual((await saved()).strokes,output)
 await click('files');await page.locator('#menu').getByText('Lighten').click()
 await click('lightCancel');assert.deepEqual((await saved()).strokes,output)
 await click('backHome')
 await page.getByRole('button',{name:'Options for Lighten test',exact:true}).click()
 await page.locator('#menu').getByText('Lighten').click()
 await click('lightCopy')
 await page.waitForSelector('#name:text("Lighten test · Light")')
 const copy=(await saved()).strokes
 assert.ok(copy[1].p.length<source[1].p.length)
 for(const i of [3,4])assert.deepEqual(copy[i],source[i])
 assert.deepEqual(JSON.parse((await backup()).buffer).strokes,copy)
 await click('backHome')
 await page.getByRole('button',{name:'Open Lighten test',exact:true}).click()
 assert.deepEqual((await saved()).strokes,output)
 console.log('PASS Lighten groups, compare, bounds, pressure, undo, cancel, independent copy and backup · 802 → '+after+' points')
}
