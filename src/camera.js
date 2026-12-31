import * as S from './scene.js'
const $=id=>document.getElementById(id)
const clamp=(v,min,max)=>Math.max(min,Math.min(max,v))
const angles={Front:[0,0],Back:[Math.PI,0],Left:[-Math.PI/2,0],Right:[Math.PI/2,0],Top:[0,Math.PI/2-.0001],Bottom:[0,-Math.PI/2+.0001]}
const lensOf=c=>clamp(S.focal(c),10,500)

export function cameraPanel({state,store,save,toast,prepare}){
 const panel=$('cameraPanel'),list=$('shotList'),timeline=$('timeline')
 let active=-1,position=0,mode='Orbit',picking=false,playing=false,frame=0,direction=1,token=0
 const marked=new Set()
 let thumbnails=new WeakMap()
 const shots=()=>state().doc?.shots||[]
 const open=()=>!panel.hidden
 function sync(){
  if(!open())return
  const {yaw,pitch,d,flat,pin}=S.view
  const lens=Math.round(lensOf(S.view))
  $('perspective').classList.toggle('on',!flat)
  $('ortho').classList.toggle('on',flat)
  $('focalSlider').value=lens
  if(document.activeElement!==$('focalNumber'))$('focalNumber').value=lens
  for(const b of $('lenses').children)b.classList.toggle('on',!flat&&+b.textContent===lens)
  for(const b of $('cameraTools').children)b.classList.toggle('on',!picking&&mode===b.textContent)
  $('pinCam').textContent=picking?'Cancel':pin?'Unpin':'Pick pivot'
  $('pinCam').classList.toggle('on',picking||!!pin)
  $('pinHint').textContent=picking?'Tap a stroke or floor point on the canvas.':pin?'Orbit is pinned. Hide the marker with Pivot below.':'Hold one finger on a stroke or the floor to pin the orbit center.'
  const stats=$('camStats')
  stats.hidden=!$('showStats').checked
  const degrees=v=>Math.round(v*180/Math.PI)
  stats.textContent='XYZ  '+S.activeCamera().position.toArray().map(n=>n.toFixed(2)).join('  ')+'\nYaw '+degrees(yaw)+'°   Pitch '+degrees(pitch)+'°\nDistance '+d.toFixed(2)+'   '+(flat?'Ortho':lens+' mm')
 }
 S.onCameraChange(sync)
 function pause(persist=false){
  if(!playing)return
  playing=false;cancelAnimationFrame(frame);$('playShots').textContent='Play'
  if(persist)save()
 }
 function close(){
  if(!open())return
  pause(true);picking=false;token++
  panel.hidden=$('thirds').hidden=$('camStats').hidden=true
  $('editor').classList.remove('cameraMode')
  list.replaceChildren();marked.clear()
 }
 function tab(saved){
  pause(true);picking=false
  $('navTab').classList.toggle('on',!saved)
  $('shotTab').classList.toggle('on',saved)
  $('navigation').hidden=saved;$('shots').hidden=!saved
  if(saved)populate()
  else token++
  sync()
 }
 $('openCamera').onclick=()=>{
  thumbnails=new WeakMap()
  prepare();panel.hidden=false
  $('editor').classList.add('cameraMode')
  $('thirds').hidden=!$('showThirds').checked
  tab(false)
 }
 $('closeCamera').onclick=close
 $('navTab').onclick=()=>tab(false)
 $('shotTab').onclick=()=>tab(true)
 $('showPivot').onchange=S.update
 $('showThirds').onchange=()=>{$('thirds').hidden=!$('showThirds').checked}
 $('showStats').onchange=sync
 function reset(){
  pause();S.home(state().name==='Cloud Racer');save()
 }
 function lens(value){
  pause();S.view.focal=clamp(Math.round(value),10,500)
  S.view.flat=false;S.update()
 }
 function projection(flat=!S.view.flat){
  pause();S.view.flat=flat;S.update();save()
 }
 $('perspective').onclick=()=>projection(false)
 $('ortho').onclick=()=>projection(true)
 $('focalSlider').oninput=e=>lens(+e.target.value)
 $('focalSlider').onchange=save
 $('focalNumber').onchange=e=>{
  lens(+e.target.value);e.target.value=S.view.focal;save()
 }
 $('focalNumber').onkeydown=e=>{if(e.key==='Enter')e.target.blur()}
 for(const b of $('lenses').children)b.onclick=()=>{lens(+b.textContent);save()}
 for(const b of $('cameraTools').children)b.onclick=()=>{mode=b.textContent;picking=false;sync()}
 for(const b of $('cardinal').children)b.onclick=()=>{
  const [yaw,pitch]=angles[b.textContent]
  Object.assign(S.view,{yaw,pitch,flat:true})
  if(S.view.pin)S.view.target.fromArray(S.view.pin)
  S.update();save()
 }
 $('resetCam').onclick=reset
 $('frameInk').onclick=()=>{
  const {ink,selected}=state()
  if(S.frameInk(selected.size?[...selected]:ink))save()
  else toast('No visible strokes to frame')
 }
 function release(){delete S.view.pin;S.update();save();toast('Pivot released')}
 $('pinCam').onclick=()=>{
  if(S.view.pin)return release()
  picking=!picking;sync()
 }
 function pin(x,y){
  const pt=S.pinPoint(state().ink,x,y)
  const armed=picking
  picking=false
  if(pt){
   S.view.pin=pt.toArray()
   S.view.target.copy(pt);S.update();save();toast('Pivot pinned')
  }else if(armed){sync();toast('No ink or floor here')}
  else if(S.view.pin)release()
  else{reset();toast('View reset')}
 }
 function targets(){return marked.size?[...marked].sort((a,b)=>a-b):active<0?[]:[active]}
 function feedback(){
  const n=shots().length,chosen=targets()
  for(const [i,row] of [...list.children].entries()){
   row.classList.toggle('activeShot',i===active)
   row.firstChild.checked=marked.has(i)
  }
  $('shotUp').disabled=!chosen.length||chosen[0]===0
  $('shotDown').disabled=!chosen.length||chosen.at(-1)===n-1
  $('renameShot').disabled=chosen.length!==1
  $('deleteShot').disabled=!chosen.length
  $('updateShot').disabled=active<0||marked.size>0
  $('addShot').disabled=n>=64
  $('playShots').disabled=timeline.disabled=n<2
  $('prevShot').disabled=position<=0
  $('nextShot').disabled=position>=n-1
  timeline.max=Math.max(1,n-1);timeline.value=position
 }
 function recall(i){
  pause()
  if(!shots()[i])return
  marked.clear();active=i;position=i
  S.restore(shots()[i].camera);feedback();save()
  list.children[i]?.scrollIntoView({block:'nearest'})
 }
 function toggle(i){
  pause(true)
  if(!marked.delete(i))marked.add(i)
  feedback()
 }
 async function populate(){
  const id=++token,items=shots(),doc=state().doc
  list.replaceChildren()
  if(!items.length)list.textContent='Frame the drawing, then save your first view.'
  for(const [i,s] of items.entries()){
   const row=document.createElement('div'),check=document.createElement('input'),b=document.createElement('button')
   const img=new Image(),label=document.createElement('span'),info=document.createElement('small')
   check.type='checkbox';check.setAttribute('aria-label','Mark '+s.name);check.onchange=()=>toggle(i)
   const cached=thumbnails.get(s.camera)
   if(cached)img.src=cached
   img.alt='';label.textContent=s.name
   info.textContent=s.camera.flat?'Ortho':Math.round(lensOf(s.camera))+' mm'
   b.append(img,label,info);b.title=s.name;b.setAttribute('aria-label','Recall '+s.name)
   let timer,held
   b.onpointerdown=()=>{held=false;timer=setTimeout(()=>{held=true;toggle(i)},480)}
   b.oncontextmenu=e=>e.preventDefault()
   b.onpointercancel=b.onpointerup=b.onpointerleave=()=>clearTimeout(timer)
   b.onclick=()=>{if(!held){if(marked.size)toggle(i);else recall(i)}held=false}
   row.append(check,b);list.append(row)
  }
  feedback()
  list.children[active]?.scrollIntoView({block:'nearest'})
  // Thumbnails reflect today's visible drawing and are never embedded in backups.
  const aspect=innerWidth/innerHeight
  for(const [i,s] of items.entries()){
   if(thumbnails.has(s.camera))continue
   await new Promise(requestAnimationFrame)
   if(id!==token)return
   try{
    const thumb=await S.cover({...doc,camera:s.camera},Math.round(160*Math.min(1,aspect)),Math.round(160/Math.max(1,aspect)))
    if(id!==token)return
    thumbnails.set(s.camera,thumb)
    list.children[i].querySelector('img').src=thumb
   }catch{if(id===token)list.children[i].querySelector('img').alt='View'}
  }
 }
 function replace(items,index){
  pause();marked.clear();active=index;position=Math.max(0,index)
  store(items);populate()
 }
 $('addShot').onclick=()=>{
  const items=shots().slice(),index=active<0?items.length:active+1
  let n=1
  while(items.some(s=>s.name==='View '+n))n++
  items.splice(index,0,{name:'View '+n,camera:S.cameraState()})
  replace(items,index)
 }
 $('updateShot').onclick=()=>{
  const items=shots().slice()
  if(!confirm('Replace the camera in '+items[active].name+'?'))return
  items[active]={...items[active],camera:S.cameraState()};replace(items,active)
 }
 $('renameShot').onclick=()=>{
  const i=targets()[0],items=shots().slice()
  const name=prompt('View name',items[i].name)?.trim().slice(0,64)
  if(!name)return
  items[i]={...items[i],name};replace(items,active)
 }
 $('deleteShot').onclick=()=>{
  const chosen=targets()
  if(!confirm('Delete '+chosen.length+' saved view(s)?'))return
  const items=shots(),remaining=items.filter((s,i)=>!chosen.includes(i))
  replace(remaining,remaining.indexOf(items[active]))
 }
 function reorder(delta){
  const items=shots().slice(),current=items[active],chosen=targets(),multi=marked.size
  for(const i of delta>0?chosen.reverse():chosen)items.splice(i+delta,0,items.splice(i,1)[0])
  replace(items,items.indexOf(current))
  if(multi){for(const i of chosen)marked.add(i+delta);feedback()}
 }
 $('shotUp').onclick=()=>reorder(-1)
 $('shotDown').onclick=()=>reorder(1)
 $('prevShot').onclick=()=>recall(Math.ceil(position)-1)
 $('nextShot').onclick=()=>recall(Math.floor(position)+1)
 function seek(value){
  const items=shots(),i=Math.floor(value),a=items[i].camera,b=items[i+1]?.camera
  const u=value-i,t=u*u*(3-2*u),mix=(x,y)=>x+(y-x)*t
  position=value
  if(!b||u===0)S.restore(a)
  else{
   const turn=b.yaw-a.yaw
   S.restore({yaw:a.yaw+Math.atan2(Math.sin(turn),Math.cos(turn))*t,pitch:mix(a.pitch,b.pitch),
    d:Math.exp(mix(Math.log(a.d),Math.log(b.d))),target:a.target.map((x,k)=>mix(x,b.target[k])),
    focal:mix(lensOf(a),lensOf(b)),flat:t<.5?a.flat:b.flat})
  }
  active=Math.round(position);feedback()
 }
 timeline.oninput=()=>{pause();seek(+timeline.value)}
 timeline.onchange=save
 $('playShots').onclick=()=>{
  if(playing)return pause(true)
  marked.clear()
  const end=shots().length-1
  if(position>=end)seek(0)
  playing=true;direction=1;$('playShots').textContent='Pause'
  let last=performance.now()
  function tick(now){
   if(!playing)return
   const dt=clamp(now-last,0,100);last=now
   let next=position+direction*dt*Number($('shotSpeed').value)/1800
   if(next>=end||next<0){
    const repeat=$('repeatShots').value
    if(repeat==='Once'){seek(next<0?0:end);pause(true);return}
    if(repeat==='Swing'){direction*=-1;next=next>=end?2*end-next:-next}
    else{direction=1;next=next>=end?next-end:0}
   }
   seek(next);frame=requestAnimationFrame(tick)
  }
  frame=requestAnimationFrame(tick)
 }
 return {open,close,reset,lens,projection,pin,pause,
  resetProject(){close();position=0;active=-1;mode='Orbit'},
  get mode(){return picking?'Pivot':mode},
  get picking(){return picking}}
}
