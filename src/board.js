import {magnify,hideLens} from './color.js'
const $=id=>document.getElementById(id)
export function board(action,color,toast,armed){
 let sample
 const panel=$('board'),frame=$('boardFrame'),photo=$('boardPhoto'),alpha=$('boardAlpha'),picker=$('boardPick')
 const points=new Map()
 let index,source,locked=false,picking=false,zoom=1,x=0,y=0,last
 function clamp(v,min,max){return Math.max(min,Math.min(v,max))}
 function constrain(){
  if(panel.hidden)return
  panel.style.left=clamp(panel.offsetLeft,4,innerWidth-panel.offsetWidth-4)+'px'
  panel.style.top=clamp(panel.offsetTop,4,innerHeight-panel.offsetHeight-4)+'px'
 }
 function pose(){
  const dx=frame.clientWidth*zoom*.5,dy=frame.clientHeight*zoom*.5
  x=clamp(x,-dx,dx);y=clamp(y,-dy,dy)
  photo.style.transform='translate('+x+'px,'+y+'px) scale('+zoom+')'
 }
 function pick(on){picking=on;picker.classList.toggle('on',on)}
 function lock(on){
  locked=on;$('lockBoard').textContent=on?'Unlock':'Lock'
  for(const id of ['gripBoard','boardResize','boardPick','boardAlpha','boardPlace','hideBoard'])$(id).disabled=on
  pick(false);points.clear()
 }
 $('lockBoard').onclick=()=>lock(!locked)
 $('hideBoard').onclick=()=>action('hidden',index)
 $('boardPlace').onclick=()=>action('place',index)
 alpha.oninput=()=>{photo.style.opacity=alpha.value/100}
 alpha.onchange=()=>action('opacity',index,+alpha.value)
 picker.onclick=()=>pick(!picking)
 for(const id of ['gripBoard','boardResize']){
  const b=$(id)
  b.onpointerdown=e=>{
   if(locked)return
   b.setPointerCapture(e.pointerId)
   const left=panel.offsetLeft,top=panel.offsetTop,w=panel.offsetWidth,h=panel.offsetHeight
   b.onpointermove=p=>{
    if(!b.hasPointerCapture(p.pointerId))return
    const dx=p.clientX-e.clientX,dy=p.clientY-e.clientY
    if(id==='gripBoard'){
     panel.style.left=left+dx+'px';panel.style.top=top+dy+'px'
    }else{
     panel.style.width=clamp(w+dx,236,innerWidth-left-4)+'px'
     panel.style.height=clamp(h+dy,230,innerHeight-top-4)+'px'
     pose()
    }
    constrain()
   }
  }
 }
 function gesture(){
  const [a,b]=points.values()
  if(!a)return null
  return b?{x:(a.x+b.x)/2,y:(a.y+b.y)/2,len:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}:a
 }
 function inspect(e){
   const r=photo.getBoundingClientRect()
   const scale=Math.min(r.width/photo.naturalWidth,r.height/photo.naturalHeight)
   const u=Math.floor((e.clientX-r.left-r.width/2)/scale+photo.naturalWidth/2)
   const v=Math.floor((e.clientY-r.top-r.height/2)/scale+photo.naturalHeight/2)
   sample.hex=null
   if(!(u>=0&&u<photo.naturalWidth&&v>=0&&v<photo.naturalHeight)){hideLens();return}
   const c=document.createElement('canvas').getContext('2d')
   c.drawImage(photo,u,v,1,1,0,0,1,1)
   const rgb=c.getImageData(0,0,1,1).data.slice(0,3)
   const hex='#'+Array.from(rgb,n=>n.toString(16).padStart(2,'0')).join('')
   sample.hex=hex
   magnify(e.clientX,e.clientY,photo,u,v,hex,'Reference image')
 }
 frame.onpointerdown=e=>{
  if(locked||sample)return
  if(picking||armed()){
   frame.setPointerCapture(e.pointerId)
   sample={id:e.pointerId};inspect(e);return
  }
  frame.setPointerCapture(e.pointerId)
  points.set(e.pointerId,{x:e.clientX,y:e.clientY});last=gesture()
 }
 frame.onpointermove=e=>{
  if(sample?.id===e.pointerId)return inspect(e)
  if(!points.has(e.pointerId))return
  points.set(e.pointerId,{x:e.clientX,y:e.clientY})
  const next=gesture()
  x+=next.x-last.x;y+=next.y-last.y
  if(next.len&&last.len)zoom=clamp(zoom*next.len/last.len,1,12)
  last=next;pose()
 }
 frame.onpointercancel=frame.onlostpointercapture=frame.onpointerup=e=>{
  if(sample?.id===e.pointerId){
   const hex=sample.hex
   sample=null;hideLens()
   if(hex&&e.type==='pointerup'){color(hex);pick(false);toast('Sampled '+hex)}
  }
  points.delete(e.pointerId);last=gesture()
 }
 frame.onwheel=e=>{if(!locked){e.preventDefault();zoom=clamp(zoom*Math.exp(-e.deltaY*.002),1,12);pose()}}
 frame.ondblclick=()=>{if(!locked){x=y=0;zoom=1;pose()}}
 window.addEventListener('resize',constrain)
 return (images=[])=>{
  index=images.findIndex(r=>r.mode==='board')
  const ref=images[index]
  panel.hidden=!ref
  if(!ref){source=null;photo.removeAttribute('src');points.clear();return}
  if(source!==ref.data){
   source=ref.data;photo.src=source;x=y=0;zoom=1;lock(false);pose()
  }
  alpha.value=ref.opacity;photo.style.opacity=ref.opacity/100;constrain()
 }
}
