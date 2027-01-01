const $=id=>document.getElementById(id)

// Tap latches finger drawing. A second finger can draw while this is held.
// Dragging the button repositions it without changing the chosen tool.
export function fingerSwitch(toggle){
 const el=$('finger')
 let press,position,used=false
 function place(){
  if(!position)return
  const w=Math.max(1,innerWidth-52),h=Math.max(1,innerHeight-52)
  el.style.left=4+position.x*w+'px'
  el.style.top=4+position.y*h+'px'
  el.style.bottom='auto'
 }
 try{
  const p=JSON.parse(localStorage.getItem('arcline-finger'))
  if(p&&[p.x,p.y].every(v=>Number.isFinite(v)&&v>=0&&v<=1))position=p
 }catch{}
 place()
 window.addEventListener('resize',place)
 el.oncontextmenu=e=>e.preventDefault()
 el.onpointerdown=e=>{
  if(press||e.button)return
  used=false
  const r=el.getBoundingClientRect()
  press={id:e.pointerId,x:e.clientX,y:e.clientY,left:r.left,top:r.top}
  el.setPointerCapture(press.id)
 }
 el.onpointermove=e=>{
  if(press?.id!==e.pointerId||press.drawing)return
  const dx=e.clientX-press.x,dy=e.clientY-press.y
  if(!used&&Math.hypot(dx,dy)<8)return
  used=true
  const clamp=x=>Math.max(0,Math.min(x,1))
  position={x:clamp((press.left+dx-4)/Math.max(1,innerWidth-52)),y:clamp((press.top+dy-4)/Math.max(1,innerHeight-52))}
  place()
 }
 el.onpointerup=el.onlostpointercapture=el.onpointercancel=e=>{
  if(press?.id!==e.pointerId)return
  if(used&&!press.drawing)try{localStorage.setItem('arcline-finger',JSON.stringify(position))}catch{}
  press=null;el.classList.remove('held')
 }
 el.onclick=e=>{if(!used||!e.detail)toggle()}
 return ()=>{
  if(!press||used&&!press.drawing)return false
  press.drawing=used=true;el.classList.add('held')
  return true
 }
}

export function mirrorShortcut(toggle,options){
 const button=$('quickMirror')
 let timer,held
 button.oncontextmenu=e=>e.preventDefault()
 button.onpointerdown=e=>{
  if(e.button)return
  held=false
  timer=setTimeout(()=>{held=true;options()},420)
 }
 button.onpointerleave=button.onpointerup=button.onpointercancel=()=>clearTimeout(timer)
 button.onclick=e=>{if(!held||!e.detail)toggle()}
}
