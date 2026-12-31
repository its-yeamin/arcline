import './icons.js'
import {downloadProject,readProject,storeCopy} from './project.js'
import {racer} from './sample.js'
import * as S from './scene.js'
const $=id=>document.getElementById(id),canvas=$('stage'),menu=$('menu')
let tool='pen',finger=false,pressure=true,width=5,color='#202e42',current,doc,history=[],future=[],timer,db,saving=0
let draft=null,touches=new Map(),gesture=null,lastTap=null,blockUntil=0
function toast(msg,time=2400){
 clearTimeout(timer);$('toast').hidden=!msg;$('toast').textContent=msg
 if(time)timer=setTimeout(()=>toast('',0),time)
}
function record(key,value){
 return new Promise((ok,fail)=>{
 const tx=db.transaction('docs',value?'readwrite':'readonly')
 const store=tx.objectStore('docs'),req=value?store.put(value,key):store.get(key)
 tx.oncomplete=()=>ok(req.result);tx.onabort=()=>fail(tx.error)
 })
}
function save(){
 const rev=++saving
 $('saved').textContent='Saving…'
 if(!db){$('saved').textContent='Session only';return}
 record(current,{...doc,camera:S.cameraState()}).then(()=>{if(rev===saving)$('saved').textContent='Saved locally'}).catch(()=>{$('saved').textContent='Save failed';toast('Save failed · keep this page open')})
}
function draw(){
 S.paint(doc.strokes);S.showGuide(doc.guide)
 $('surface').lastChild.textContent=doc.guide?doc.guide.kind+' guide':'Add guide'
 $('close').hidden=!doc.guide;$('undo').disabled=!history.length;$('redo').disabled=!future.length
}
function edit(change){
 history.push(doc);if(history.length>60)history.shift()
 future=[];doc={...doc,...change};draw();save()
}
function step(from,to){
 if(!from.length||draft)return
 to.push(doc);doc=from.pop();draw();save()
}
async function open(key,fresh=false,copy=null){
 cancel();let data=copy||(db&&!fresh?await record(key):null)
 current=key;history=[];future=[]
 S.home(key==='Cloud Racer')
 S.restore(data?.camera)
 doc=data||{strokes:key==='Cloud Racer'?racer():[],guide:key==='Cloud Racer'?null:S.makeGuide('Plane')}
 $('name').textContent=key;setTool('pen');draw()
 if(db){
  localStorage.setItem('arcline-active',key)
  if(copy){saving++;$('saved').textContent='Saved locally'}else save()
 }else $('saved').textContent='Session only'
 toast(key==='Cloud Racer'?'Drag to orbit · Pinch to zoom': 'Draw on the sheet with your pen · One finger orbits',3800)
}
function popup(anchor,items){
 const b=$(anchor).getBoundingClientRect()
 menu.replaceChildren()
 for(let [label,action] of items){
 let el=document.createElement('button');el.textContent=label;el.onclick=()=>{menu.hidden=true;action()};menu.append(el)
 }
 menu.hidden=false
 menu.style.left=Math.max(6,Math.min(innerWidth-menu.offsetWidth-6,b.left))+'px'
 menu.style.top=Math.max(4,Math.min(innerHeight-menu.offsetHeight-4,b.top<innerHeight/2?b.bottom+10:b.top-menu.offsetHeight-10))+'px'
 menu.scrollTop=0
}
document.addEventListener('pointerdown',e=>{
 if(draft?.type==='pen'&&e.pointerType==='touch'&&e.target!==canvas){e.preventDefault();e.stopPropagation();return}
 if(!menu.contains(e.target))menu.hidden=true
},true)
$('files').onclick=async()=>{
 const names=db?await new Promise(ok=>{const r=db.transaction('docs').objectStore('docs').getAllKeys();r.onsuccess=()=>ok(r.result)}):[]
 popup('files',[['＋ New sketch',newDoc],['Export project',exportCurrent],['Import project',()=>$('backup').click()],...[...new Set([current,...names.reverse(),'Cloud Racer'])].map(k=>[(k===current?'✓ ':'')+k,()=>open(k)])])
}
function exportCurrent(){
 try{
  downloadProject(current,{...doc,camera:S.cameraState()})
  toast('Download requested · Check Downloads for your .arcline.json file')
 }catch(err){toast(err.message,5000)}
}
$('backup').onchange=async e=>{
 const file=e.target.files[0]
 e.target.value=''
 if(!file)return
 if(!db){toast('Device storage unavailable. Enable storage to import.',5000);return}
 try{
  const {name,data}=await readProject(file)
  const key=await storeCopy(db,name,data)
  await open(key,false,data)
  toast('Imported as '+key,3500)
 }catch(err){toast(err.message,5000)}
}
async function newDoc(){let name='Sketch '+new Date().toLocaleTimeString('en-GB');while(db&&await record(name))name+='+';open(name,true)}
$('add').onclick=newDoc
$('undo').onclick=()=>step(history,future);$('redo').onclick=()=>step(future,history)
function setTool(t){
 tool=t;for(let id of ['pen','guide','erase'])$(id).classList.toggle('on',id===t)
 canvas.style.cursor=t==='erase'?'cell':'crosshair'
 if(t==='guide')toast('Trace a profile to make a curved sheet',0);else toast('')
}
for(let t of ['pen','erase','guide'])$(t).onclick=()=>setTool(t)
$('surface').onclick=()=>popup('surface',[['View-facing plane',()=>place('Plane')],['Sphere',()=>place('Sphere')],['Draw a curved guide',()=>setTool('guide')],['Free ink at view depth',closeGuide]])
function place(kind){edit({guide:S.makeGuide(kind)});setTool('pen')}
function closeGuide(){if(doc.guide)edit({guide:null});setTool('pen');toast('Free ink · strokes land at orbit depth')}
$('close').onclick=closeGuide
$('home').onclick=()=>S.home(current==='Cloud Racer')
$('axis').onclick=S.snap
$('grid').onclick=()=>$('grid').classList.toggle('on',S.toggleFloor())
$('grid').classList.add('on')
$('projection').onclick=()=>{S.view.flat=!S.view.flat;S.update()}
$('finger').onclick=()=>{$('finger').classList.toggle('on',finger=!finger);toast(finger?'Finger ink on · Two fingers pan and zoom':'One finger orbits')}
$('pressure').onclick=()=>{$('pressure').classList.toggle('on',pressure=!pressure);toast(pressure?'Pen pressure on':'Fixed stroke width')}
$('pressure').classList.add('on')
$('info').onclick=()=>$('intro').showModal()
$('dismiss').onclick=()=>$('intro').close()
function brush(){
 $('value').textContent=width+' px';$('dot').style.width=$('dot').style.height=Math.min(24,width+2)+'px'
 $('picker').value=color;$('color').style.setProperty('--color',color)
 for(let b of $('colors').children)b.classList.toggle('selected',b.title===color)
}
for(let sw of ['#202e42','#f24930','#ffb42c','#1ca689','#317ce2','#9354d8','#ffffff']){
 const b=document.createElement('button');b.innerHTML='<span></span>';b.title=sw;b.style.setProperty('--sw',sw)
 b.onclick=()=>{color=sw;setTool('pen');brush()};$('colors').append(b)
}
$('picker').oninput=e=>{color=e.target.value;setTool('pen');brush()}
$('size').onclick=()=>{
 popup('size',[]);menu.innerHTML='<label>Stroke width<input type="range" min="1" max="40" value="'+width+'"></label>'
 menu.style.left='84px';menu.style.top=Math.min(innerHeight-130,$('size').getBoundingClientRect().top)+'px'
 menu.querySelector('input').oninput=e=>{width=Number(e.target.value);brush()}
}
brush()
function cancel(){
 draft=null;gesture=null;touches.clear();S.preview([]);if(doc)S.paint(doc.strokes)
}
function sample(e){
 const x=e.clientX,y=e.clientY,d=draft
 if(d.tool==='erase'){
 const s=S.eraseAt(d.remaining,x,y)
 if(s){d.remaining=d.remaining.filter(v=>v!==s);d.dirty=true}
 return
 }
 const pt=d.tool==='guide'?S.onPlane(x,y):S.hit(x,y)
 if(!pt){d.last=null;return}
 const px=S.worldPixel()
 if(d.last&&d.last.distanceTo(pt)<px*(d.tool==='guide'?4:1.15))return
 if(!d.last||(d.tool!=='guide'&&d.last.distanceTo(pt)>px*100)){
 d.part={color:d.tool==='guide'?'#1595bf':color,p:[]};d.lines.push(d.part)
 }
 d.last=pt
 const force=pressure&&e.pointerType==='pen'&&e.pressure>0?.25+e.pressure*1.35:1
 d.part.p.push(...pt.toArray(),px*(d.tool==='guide'?1.5:width*force*.5))
}
let scheduled=false
function preview(){
 if(scheduled)return
 scheduled=true
 requestAnimationFrame(()=>{scheduled=false;updatePreview()})
}
function updatePreview(){
 if(!draft)return
 if(draft.dirty){S.paint(draft.remaining);draft.dirty=false}
 else S.preview(draft.lines.filter(l=>l.p.length>=8))
}
function commit(){
 const d=draft;draft=null;S.preview([])
 if(d.tool==='erase'){if(d.remaining.length!==doc.strokes.length)edit({strokes:d.remaining});return}
 if(d.tool==='guide'){
 const p=d.lines[0]?.p||[],points=[]
 for(let i=0;i<p.length;i+=4)points.push(p.slice(i,i+3))
 if(points.length<2){toast('Trace a longer profile');return}
 edit({guide:S.makeGuide('Curve',points)});setTool('pen')
 const a=points[0],b=points.at(-1)
 S.orbit(-105,Math.abs(a[1]-b[1])<.45?85:35);save();toast('Guide ready · Draw on the blue sheet');return
 }
 if(!d.lines.length){toast('Outside the guide · Draw on the blue area');return}
 for(let {p} of d.lines)if(p.length===4)p.push(p[0]+p[3]*.1,p[1],p[2],p[3])
 edit({strokes:doc.strokes.concat(d.lines)})
}
function pair(){
 const [a,b]=touches.values()
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,len:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onpointerdown=e=>{
 const x=e.clientX,y=e.clientY,id=e.pointerId
 canvas.setPointerCapture(id)
 if(e.pointerType==='touch'){
 if(draft?.type==='pen'||performance.now()<blockUntil)return
 touches.set(id,{x,y})
 if(touches.size>=2){
 if(draft?.type==='touch'){draft=null;S.preview([]);S.paint(doc.strokes)}
 gesture={pair:pair()};lastTap=null;return
 }
 if(!finger){gesture={x,y,id,start:performance.now(),tx:x,ty:y};return}
 }else if(e.pointerType==='pen'){
 if(draft||gesture)cancel()
 touches.clear()
 }else if(e.button!==0||e.shiftKey){gesture={x,y,id,pan:e.button===1};return}
 if(draft)return
 draft={type:e.pointerType,id,tool:e.button===5?'erase':tool,lines:[],remaining:doc.strokes}
 sample(e);preview()
}
canvas.onpointermove=e=>{
 const id=e.pointerId,x=e.clientX,y=e.clientY
 if(draft?.id===id){
 if(touches.has(id))touches.set(id,{x,y})
 const co=e.getCoalescedEvents?.()
 for(let s of co?.length?co:[e])sample(s)
 preview();return
 }
 if(touches.has(id)){
 touches.set(id,{x,y})
 if(touches.size===2&&gesture?.pair){
 let a=gesture.pair,b=pair();S.panZoom(a.x,a.y,b.x,b.y,a.len/b.len);gesture.pair=b;return
 }
 }
 if(gesture?.id===id){
 const g=gesture
 if(g.pan)S.panZoom(g.x,g.y,x,y,1);else S.orbit(x-g.x,y-g.y)
 g.x=x;g.y=y
 }
}
canvas.onpointerup=e=>{
 const id=e.pointerId
 if(gesture&&(gesture.id===id||gesture.pair))save()
 touches.delete(id)
 if(draft?.id===id){
 if(draft.type==='pen')blockUntil=performance.now()+120
 commit()
 }
 if(gesture?.id===id){
 const g=gesture,now=performance.now()
 if(now-g.start<300&&Math.hypot(g.tx-g.x,g.ty-g.y)<9){
 if(lastTap&&now-lastTap.time<320&&Math.hypot(g.x-lastTap.x,g.y-lastTap.y)<30){S.snap();lastTap=null}
 else lastTap={x:g.x,y:g.y,time:now}
 }
 gesture=null
 }
 if(gesture?.pair&&touches.size<2)gesture=null
}
canvas.onlostpointercapture=canvas.onpointercancel=e=>{
 if(draft?.id===e.pointerId||gesture?.id===e.pointerId||touches.has(e.pointerId))cancel()
}
canvas.onwheel=e=>{e.preventDefault();if(!draft)S.panZoom(e.clientX,e.clientY,e.clientX,e.clientY,Math.exp(e.deltaY*.001))}
window.addEventListener('blur',cancel)
window.addEventListener('resize',()=>{menu.hidden=true;cancel()})
window.onkeydown=e=>{
 if($('intro').open||draft||e.target.tagName==='INPUT')return
 const k=e.key.toLowerCase()
 if((e.metaKey||e.ctrlKey)&&k==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
 else if(!e.ctrlKey&&!e.metaKey&&['p','e','g'].includes(k))setTool({p:'pen',e:'erase',g:'guide'}[k])
}
try{
 db=await new Promise((ok,fail)=>{
 const r=indexedDB.open('arcline',1);r.onupgradeneeded=()=>r.result.createObjectStore('docs')
 r.onsuccess=()=>ok(r.result);r.onerror=()=>fail(r.error)
 })
 await open(localStorage.getItem('arcline-active')||'Cloud Racer')
}catch(err){console.error(err);db=null;await open('Cloud Racer');toast('Storage unavailable · Session only',0)}
const statusLine=$('offline')
statusLine.textContent='Offline mode unavailable. Use HTTPS in a supported browser.'
if('serviceWorker' in navigator&&isSecureContext){
 statusLine.textContent='Preparing offline files…'
 navigator.serviceWorker.register('./sw.js').then(async registration=>{
   const worker=registration.installing
   if(worker)worker.addEventListener('statechange',()=>{
     if(worker.state==='redundant'&&!registration.active)statusLine.textContent='Offline setup failed. Reopen online and try again.'
   })
   await navigator.serviceWorker.ready
   statusLine.textContent='Ready offline · Sketches stay on this device. Clearing site data removes them.'
 }).catch(()=>{statusLine.textContent='Offline setup failed. Reopen online and try again.'})
}


