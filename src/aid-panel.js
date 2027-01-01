import {stabilize} from './assist.js'
const $=id=>document.getElementById(id)
export function aidPanel(toast,open,flash){
 const panel=$('assistPanel'),quick=$('smoothQuick'),canvas=$('scratch'),ctx=canvas.getContext('2d')
 const buttons=[...$('planes').children]
 let strength=0,memory=40,correct=false,mirror=false,axes=1,drag,prev,raw
 try{
  const prefs=JSON.parse(localStorage.getItem('arcline-stabilization'))
  if(prefs?.memory>0&&prefs.memory<=100){memory=Number(prefs.memory);strength=prefs.on?memory:0}
 }catch{}
 function hide(){panel.hidden=true}
 function sync(){
  $('smooth').value=strength
  $('strength').textContent=quick.textContent=strength+'%'
  quick.classList.toggle('on',!!strength)
  $('pen').classList.toggle('ruler',correct)
  $('aids').classList.toggle('on',correct||mirror)
  $('aids').lastChild.textContent=mirror?'XYZ'.split('').filter((v,i)=>axes&(1<<i)).join(''):'Assist'
  $('reflect').hidden=!mirror
  function mark(b,on){b.classList.toggle('on',on);b.setAttribute('aria-pressed',String(on))}
  mark($('correct'),correct);mark($('mirror'),mirror);mark($('quickMirror'),mirror)
  buttons.forEach((b,i)=>mark(b,mirror&&!!(axes&(1<<i))))
 }
 function set(value){
  strength=Math.min(100,Math.max(0,Math.round(value)))
  if(strength)memory=strength
  try{localStorage.setItem('arcline-stabilization',JSON.stringify({on:!!strength,memory}))}catch{}
  sync()
 }
 $('smooth').oninput=e=>set(+e.target.value)
 quick.onpointerdown=e=>{
  quick.setPointerCapture(e.pointerId)
  drag={y:e.clientY,start:strength}
 }
 quick.onpointermove=e=>{
  if(!drag)return
  const delta=drag.y-e.clientY
  if(Math.abs(delta)>4)drag.moved=true
  if(drag.moved)set(drag.start+delta)
 }
 quick.onpointerup=()=>{if(drag&&!drag.moved)set(strength?0:memory);drag=null}
 quick.onpointercancel=()=>{drag=null}
 quick.onclick=e=>{if(!e.detail)set(strength?0:memory)}
 function toggleCorrection(){correct=!correct;sync();toast(correct?'Correction on · Line, arc or circle':'Freehand')}
 function toggleMirror(){
  mirror=!mirror;sync()
  if(mirror)flash(axes)
  toast(mirror?'Mirror · '+$('aids').lastChild.textContent:'Mirror off')
 }
 $('correct').onclick=toggleCorrection
 $('mirror').onclick=toggleMirror
 buttons.forEach((b,i)=>b.onclick=()=>{
  const next=mirror?axes^(1<<i):1<<i
  if(next)axes=next
  mirror=!!next
  sync()
  if(mirror)flash(axes)
  toast(mirror?'Mirror · '+$('aids').lastChild.textContent:'Mirror off')
 })
 $('aids').onclick=()=>{
  if(!panel.hidden)return hide()
  open();panel.hidden=false
  ctx.clearRect(0,0,540,144);ctx.fillStyle='#567084';ctx.font='25px system-ui';ctx.fillText('Try a stroke here',166,82)
 }
 $('closeAids').onclick=hide
 canvas.onpointerdown=e=>{
  canvas.setPointerCapture(e.pointerId)
  ctx.clearRect(0,0,540,144);ctx.beginPath()
  ctx.strokeStyle='#203044';ctx.lineWidth=5;ctx.lineCap='round'
  prev=raw=null;canvas.onpointermove(e)
 }
 canvas.onpointermove=e=>{
  if(!canvas.hasPointerCapture(e.pointerId))return
  const rect=canvas.getBoundingClientRect(),p={x:e.clientX-rect.left,y:e.clientY-rect.top}
  const q=stabilize(prev,raw,p,strength)
  ctx.lineTo(q.x*540/rect.width,q.y*144/rect.height);ctx.stroke()
  prev=q;raw=p
 }
 sync()
 return {hide,toggleCorrection,toggleMirror,get smooth(){return strength},get correct(){return correct},get mask(){return mirror?axes:0},
 reset(){hide();mirror=correct=false;sync()}}
}
