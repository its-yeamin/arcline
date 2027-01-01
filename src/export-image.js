import {imageScene} from './scene.js'

const $=id=>document.getElementById(id)
const nextFrame=()=>new Promise(resolve=>requestAnimationFrame(resolve))
function dimensions(ratio,long){
 return ratio>=1?[long,Math.max(1,Math.round(long/ratio))]:[Math.max(1,Math.round(long*ratio)),long]
}
export function download(blob,name,ext){
 const link=document.createElement('a')
 link.href=URL.createObjectURL(blob)
 link.download=(name.replace(/[^\p{L}\p{N} _()-]/gu,'-').trim()||'Arcline')+'.'+ext
 document.body.append(link);link.click();link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}

export function exportImage(doc,name,toast){
 const modal=$('imageExport'),settings=$('exportSettings'),save=$('saveImage')
 const preview=$('exportPreview'),status=$('exportStatus'),size=$('exportSize')
 const format=$('exportFormat'),bg=$('exportBackground'),planes=$('exportPlanes')
 const ratio=$('exportRatio'),custom=$('exportCustom')
 if(modal.open)return
 if(doc.environment)bg.value='studio'
 let shot
 try{shot=imageScene(doc)}catch{toast('Unable to prepare image. Try hiding some groups.');return}
 let version=0,busy=false,closed=false,options
 const screen=Math.min(4096,Math.max($('stage').width,$('stage').height))
 $('exportCamera').textContent=shot.flat?'Orthographic':'Perspective'
 $('planeRow').hidden=!shot.planes
 planes.checked=false
 ratio.value='view'
 settings.disabled=false
 function message(text,error=false){
  status.textContent=text;status.classList.toggle('error',error)
 }
 async function refresh(){
  if(busy||closed)return
  const id=++version
  save.disabled=true
  const png=format.value==='png'
  bg.querySelector('[value=transparent]').disabled=!png
  if(!png&&bg.value==='transparent')bg.value='solid'
  save.textContent=png?'Download PNG':'Download JPEG'
  $('solidRow').hidden=bg.value!=='solid'
  $('customRow').hidden=size.value!=='custom'
  const long=size.value==='custom'?+custom.value:size.value==='screen'?screen:+size.value
  if(!Number.isInteger(long)||long<64||long>4096){
   $('exportPixels').textContent='—'
   message('Choose a whole number from 64 to 4096.',true);return
  }
  const [a,b]=ratio.value.split(':').map(Number)
  const aspect=ratio.value==='view'?shot.aspect:a/b
  const [width,height]=dimensions(aspect,long)
  $('exportPixels').textContent=width+' × '+height+' px'
  $('exportHint').textContent=(ratio.value==='view'?'Full camera view. ':'Centered crop. ')+
   (bg.value==='transparent'?'Checkerboard indicates transparency. Glow halos and floor shadows are off.':'Guides, grid and editor controls are omitted.')
  options={width,height,background:bg.value,color:$('exportColor').value,include:planes.checked,format:format.value}
  message('Preparing preview…')
  await nextFrame()
  if(closed||version!==id)return
  const [pw,ph]=dimensions(aspect,640)
  preview.width=pw;preview.height=ph
  try{
   await shot.draw(preview,options)
   if(closed||version!==id)return
   message(planes.checked?'Includes visible reference images and models.':shot.hasInk?'':'No visible strokes to export.')
   save.disabled=false
  }catch(err){if(!closed&&version===id)message(err.message,true)}
 }
 settings.oninput=refresh
 $('closeExport').onclick=()=>modal.close()
 modal.onclose=()=>{
  closed=true;version++
  shot.dispose()
  settings.oninput=save.onclick=modal.onclose=null
 }
 save.onclick=async()=>{
  if(busy||save.disabled)return
  busy=true;settings.disabled=save.disabled=true
  const out=document.createElement('canvas')
  out.width=options.width;out.height=options.height
  const progress=async fraction=>{
   message('Rendering '+Math.round(100*fraction)+'%')
   await nextFrame()
   if(closed||!modal.open)throw Error('Cancelled')
  }
  try{
   await progress(0)
   await shot.draw(out,options,progress)
   message('Encoding image…')
   const mime='image/'+options.format
   const blob=await new Promise(resolve=>out.toBlob(resolve,mime,.95))
   if(closed||!modal.open)return
   if(!blob||blob.type!==mime)throw Error('Image too large for this device. Choose a lower resolution.')
   download(blob,name,options.format==='jpeg'?'jpg':'png')
   modal.close()
   toast('Download requested · '+out.width+' × '+out.height+' px')
  }catch(err){
   if(!closed)message(err.message,true)
  }finally{
   out.width=out.height=1
   if(!closed){busy=false;settings.disabled=save.disabled=false}
  }
 }
 modal.showModal()
 refresh()
}
