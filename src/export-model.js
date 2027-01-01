import {plan,makeModel} from './model.js'
import {download} from './export-image.js'

const $=id=>document.getElementById(id)
const hints={
 glb:'One file with vertex colors, pressure opacity and unlit, shaded or emissive materials.',
 zip:'Extract both files together and open model.obj beside model.mtl. Each stroke uses its firm color and average pressure opacity.',
 obj:'One OBJ with RGB vertices. Requires a viewer with vertex color support. Choose ZIP for materials and opacity.'
}
export function exportModel(doc,name,toast){
 const modal=$('modelExport'),settings=$('modelSettings'),save=$('saveModel')
 const format=$('modelFormat'),detail=$('modelDetail'),cutters=$('modelCutters'),status=$('modelStatus')
 let current,cancelled=false
 cutters.checked=false;settings.disabled=false
 function message(text,error=false){
  status.textContent=text;status.classList.toggle('error',error)
 }
 function refresh(){
  current=plan(doc,+detail.value,cutters.checked)
  const {strokes,groups,triangles,vertices,skipped}=current
  $('modelGroups').textContent=groups.length+' visible '+(groups.length===1?'group':'groups')+' · '+strokes+' '+(strokes===1?'stroke':'strokes')
  $('modelCount').textContent=vertices.toLocaleString()+' vertices · '+triangles.toLocaleString()+' triangles'
  $('modelHint').textContent=hints[format.value]
  $('cutterRow').hidden=!cutters.checked&&!skipped
  save.textContent='Download '+format.value.toUpperCase()
  save.disabled=!strokes
  if(!strokes)message('No exportable strokes visible.',true)
  else if(vertices>500000)message('Large model. Try Light detail or Solo on tablets.')
  else message(skipped?skipped+' Cutout skipped':'Y up · World scale')
 }
 settings.oninput=refresh
 $('closeModel').onclick=()=>modal.close()
 modal.onclose=()=>{
  cancelled=true;settings.oninput=save.onclick=modal.onclose=null
 }
 async function progress(fraction){
  message('Building '+Math.round(100*fraction)+'%')
  await new Promise(resolve=>requestAnimationFrame(resolve))
  if(cancelled||!modal.open)throw Error('Cancelled')
 }
 save.onclick=async()=>{
  if(save.disabled)return
  const type=format.value
  settings.disabled=save.disabled=true
  try{
   await progress(0)
   const blob=await makeModel(current,type,progress)
   await progress(1)
   download(blob,name,type)
   modal.close()
   toast(type==='zip'?'Extract model.obj and model.mtl together':'Download requested · '+type.toUpperCase())
  }catch(error){
   if(cancelled)return
   console.error(error)
   message('Export failed. Try Light detail or fewer groups.',true)
   settings.disabled=save.disabled=false
  }
 }
 refresh();modal.showModal()
}
