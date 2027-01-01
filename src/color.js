const $=id=>document.getElementById(id)
const clamp=v=>Math.max(0,Math.min(1,v))
function hsv(hex,hue=0){
 const [r,g,b]=hex.slice(1).match(/../g).map(c=>parseInt(c,16)/255)
 const v=Math.max(r,g,b),d=v-Math.min(r,g,b)
 const h=d?((v===r?(g-b)/d:v===g?(b-r)/d+2:(r-g)/d+4)*60+360)%360:hue
 return [h,v?d/v:0,v]
}
function rgb(h,s,v){
 return '#'+[5,3,1].map(n=>{
  const k=(n+h/60)%6
  return Math.round(255*v*(1-s*Math.max(0,Math.min(k,4-k,1)))).toString(16).padStart(2,'0')
 }).join('')
}
export function wheel(canvas,change){
 let hue=0,sat=0,val=1,drag=null,hex
 const ctx=canvas.getContext('2d')
 const circle=(x,y,r)=>{ctx.beginPath();ctx.arc(x,y,r,0,Math.PI*2)}
 const mark=(x,y)=>{
  circle(x,y,7);ctx.lineWidth=4;ctx.strokeStyle='#17273f';ctx.stroke()
  ctx.lineWidth=2;ctx.strokeStyle='#fff';ctx.stroke()
 }
 function paint(){
  ctx.setTransform(2,0,0,2,256,256);ctx.clearRect(-128,-128,256,256)
  const ring=ctx.createConicGradient(-Math.PI/2,0,0)
  for(let i=0;i<=6;i++)ring.addColorStop(i/6,'hsl('+i*60+' 100% 50%)')
  circle(0,0,110);ctx.lineWidth=26;ctx.strokeStyle=ring;ctx.stroke()
  const wash=ctx.createLinearGradient(-64,0,64,0),shade=ctx.createLinearGradient(0,-64,0,64)
  wash.addColorStop(0,'white');wash.addColorStop(1,rgb(hue,1,1))
  shade.addColorStop(0,'transparent');shade.addColorStop(1,'black')
  for(const fill of [wash,shade]){ctx.fillStyle=fill;ctx.fillRect(-64,-64,128,128)}
  const a=hue*Math.PI/180
  mark(110*Math.sin(a),-110*Math.cos(a));mark(sat*128-64,64-val*128)
 }
 function send(commit){
  hex=rgb(hue,sat,val);paint();change(hex,commit)
 }
 function coords(e){
  const r=canvas.getBoundingClientRect()
  return [(e.clientX-r.left)*256/r.width-128,(e.clientY-r.top)*256/r.height-128]
 }
 function move(e,done=false){
  if(e.pointerId!==drag?.id)return
  const [x,y]=coords(e)
  if(drag.ring)hue=(Math.atan2(x,-y)*180/Math.PI+360)%360
  else {sat=clamp(x/128+.5);val=clamp(.5-y/128)}
  send(done)
 }
 canvas.onpointerdown=e=>{
  if(drag||e.button)return
  const [x,y]=coords(e),ring=Math.hypot(x,y)>92
  if(!ring&&Math.max(Math.abs(x),Math.abs(y))>70)return
  canvas.setPointerCapture(e.pointerId)
  drag={id:e.pointerId,ring,start:[hue,sat,val]};move(e)
 }
 canvas.onpointermove=e=>move(e)
 canvas.onpointerup=e=>{if(e.pointerId===drag?.id){move(e,true);drag=null}}
 canvas.onlostpointercapture=canvas.onpointercancel=e=>{
  if(drag?.id!==e.pointerId)return
  ;[hue,sat,val]=drag.start;drag=null;send(true)
 }
 return color=>{
  if(!color||hex===color)return
  hex=color;[hue,sat,val]=hsv(color,hue);paint()
 }
}

export function quickColor(button,get,set,open){
 let drag
 button.oncontextmenu=e=>e.preventDefault()
 button.onpointerdown=e=>{
  if(e.button||drag)return
  button.setPointerCapture(e.pointerId)
  const [h,s,v]=hsv(get())
  drag={id:e.pointerId,h,s,v,x:e.clientX,y:e.clientY,original:get(),start:performance.now()}
 }
 button.onpointermove=e=>{
  if(e.pointerId!==drag?.id)return
  const {h,s,v,x,y,start}=drag
  if(performance.now()-start<300||Math.hypot(e.clientX-x,e.clientY-y)<3&&!drag.color)return
  drag.color=rgb(h,clamp(s+(e.clientX-x)/150),clamp(v+(y-e.clientY)/150))
  set(drag.color,false)
 }
 button.onpointerup=e=>{
  if(e.pointerId!==drag?.id)return
  const color=drag.color;drag=null
  if(color)set(color,true)
  else open()
 }
 button.onlostpointercapture=button.onpointercancel=e=>{
  if(drag?.id===e.pointerId){const old=drag.original;drag=null;set(old,false)}
 }
 button.onclick=e=>{if(!e.detail)open()}
}

export function magnify(x,y,image,u,v,color,details=''){
 const panel=$('sampleLens'),canvas=$('lensZoom'),ctx=canvas.getContext('2d')
 panel.hidden=false
 panel.style.left=Math.max(4,Math.min(innerWidth-panel.offsetWidth-4,x-panel.offsetWidth/2))+'px'
 panel.style.top=(y>panel.offsetHeight+35?y-panel.offsetHeight-28:y+32)+'px'
 ctx.clearRect(0,0,180,180);ctx.imageSmoothingEnabled=false
 ctx.drawImage(image,Math.floor(u)-11,Math.floor(v)-11,23,23,0,0,180,180)
 ctx.lineWidth=5;ctx.strokeStyle='#142332';ctx.strokeRect(85,85,10,10)
 ctx.lineWidth=2;ctx.strokeStyle='white';ctx.strokeRect(85,85,10,10)
 $('sampleChip').style.background=color||'transparent'
 $('sampleHex').textContent=color?.toUpperCase()||'No ink'
 $('sampleDetails').textContent=details
}
export function hideLens(){$('sampleLens').hidden=true}
