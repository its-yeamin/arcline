import {defaults,limits} from './world.js'
import {importImage} from './reference.js'
import * as S from './scene.js'

const $=id=>document.getElementById(id)
export function worldPanel({state,store,toast}){
 let page='World',armed=null,root
 const current=()=>state().doc?.environment||defaults
 function write(change,commit=true){
  const next={...current(),...change}
  S.environment(next);store(next,commit)
  sync(next)
 }
 function sync(e){
  $('stageRender').classList.toggle('on',e.render)
  $('stageRender').setAttribute('aria-pressed',String(e.render))
  if(!root?.isConnected)return
  for(const field of root.querySelectorAll('[data-field]')){
   const key=field.dataset.field,value=e[key]
   if(field.type==='checkbox')field.checked=value
   else if(field.tagName==='BUTTON')field.classList.toggle('on',field.dataset.choice===value)
   else if(field.tagName==='OUTPUT'){
    const suffix=field.dataset.unit
    field.textContent=key==='aperture'?'ƒ/'+(value/10).toFixed(1):value+suffix
   }else if(field!==document.activeElement||field.type!=='text')field.value=value
  }
  for(const row of root.querySelectorAll('[data-when]'))row.hidden=!e[row.dataset.when]
  if(!e.render&&armed==='tint'){
   armed=null;root.querySelector('[data-pick]').textContent='Pick'
  }
  const needs=root.querySelector('fieldset')
  needs.disabled=!e.render
  root.querySelector('.envOff').hidden=e.render
  if(page==='World'){
   $('envPhoto').disabled=!e.backdrop
   $('removeBackdrop').hidden=!e.backdrop
   $('photoImport').textContent=e.backdrop?'Replace photo':'Import photo'
  }else if(page==='Lighting'){
   const ball=$('lightPad'),a=e.heading*Math.PI/180,b=e.altitude*Math.PI/180
   ball.style.setProperty('--x',50+43*Math.sin(a)*Math.cos(b)+'%')
   ball.style.setProperty('--y',50-43*Math.sin(b)+'%')
   ball.style.setProperty('--tint',e.tint)
   $('sunInfo').textContent=e.altitude<=0?'Light is below the horizon. Floor shadows are off.':'Drag the sphere to aim the sun. Use Shaded ink for shadows.'
  }
 }
 function toggle(key,name,title=name){
  return '<label title="'+title+'"><input type="checkbox" id="env-'+key+'" data-field="'+key+'">'+name+'</label>'
 }
 function range(key,label,unit='%',when=''){
  const [min,max]=limits[key]
  return '<label class="envRange" '+(when?'data-when="'+when+'"':'')+'>'+label+
   '<output data-field="'+key+'" data-unit="'+unit+'"></output><input type="range" id="env-'+key+'" data-field="'+key+'" min="'+min+'" max="'+max+'"></label>'
 }
 function color(key,title){
  return '<div class="envLine"><b>'+title+'</b><input type="color" aria-label="'+title+'" data-field="'+key+'">'+
   '<input type="text" aria-label="'+title+' hex" maxlength="7" data-field="'+key+'">'+
   '<button data-pick="'+key+'" title="Sample '+title+'">Pick</button></div>'
 }
 function mount(rows){
  armed=null
  root=document.createElement('article')
  root.className='environment'
  rows.append(root)
  const tabs=['World','Lighting','Effects'].map(s=>'<button data-tab="'+s+'" class="'+(s===page?'on':'')+'">'+s+'</button>').join('')
  let content='',fx=''
  if(page==='World'){
   content='<div class="envLine">'+toggle('grid','Grid','Floor grid')+toggle('axes','XYZ axes')+'<button id="envReset">Reset all</button></div>'+
    '<div class="envLine envTypes">'+['Studio','Color','Photo'].map(s=>'<button id="env'+s+'" data-field="background" data-choice="'+s+'">'+s+'</button>').join('')+'</div>'+
    color('world','World color')+'<div class="envLine"><button id="photoImport"></button><button id="removeBackdrop">Remove photo</button></div>'+
    '<small>Photos stay fixed as you orbit. Fog uses the world color.</small>'
   fx=toggle('fog','Fog')+range('density','Density','%','fog')
  }else if(page==='Lighting'){
   fx='<div class="envLine"><div id="lightPad"></div><div><button id="envAlign">Align to camera</button><small id="sunInfo"></small></div></div>'+
    range('heading','Heading','°')+range('altitude','Altitude','°')+color('tint','Light tint')+range('sun','Sun intensity')+
    '<div class="envLine">'+toggle('shadows','Ground shadows')+toggle('toon','Toon')+'</div>'+range('opacity','Shadow opacity','%','shadows')
  }else{
   fx=toggle('glow','Glow halos')+range('spread','Spread','%','glow')+
    toggle('blur','Depth of field')+range('aperture','Aperture','','blur')+
    '<small data-when="blur">Focus follows the camera pivot. Lower ƒ values increase blur.</small>'+
    toggle('grain','Film grain')+range('noise','Amount','%','grain')+toggle('pixels','Pixelation')+range('block','Block size',' px','pixels')
  }
  root.innerHTML='<div class="envLine">'+toggle('render','Rendering')+'<button id="envProjection">Projection</button><button id="envHome">Reset view</button></div>'+
   '<nav>'+tabs+'</nav>'+content+'<small class="envOff">Enable Rendering to adjust lighting and effects.</small><fieldset>'+fx+'</fieldset>'
  for(const b of root.querySelectorAll('[data-tab]'))b.onclick=()=>{page=b.dataset.tab;root.remove();mount(rows);rows.scrollTop=0}
  $('envProjection').onclick=()=>$('projection').click()
  $('envHome').onclick=()=>$('home').click()
  for(const b of root.querySelectorAll('[data-choice]'))b.onclick=()=>write({background:b.dataset.choice})
  for(const b of root.querySelectorAll('[data-pick]'))b.onclick=()=>{
   if(!current().render&&page==='Lighting')return
   armed=armed?null:b.dataset.pick;b.textContent=armed?'Cancel':'Pick'
   toast(armed?'Tap a color on the canvas':'')
  }
  for(const el of root.querySelectorAll('input')){
   const key=el.dataset.field
   const set=commit=>{
    let value=el.value
    if(el.type==='text'||el.type==='color'){
     if(!/^#?[a-f0-9]{6}$/i.test(value)){el.value=current()[key];return}
     if(!value.startsWith('#'))value='#'+value
     el.value=value
    }else value=el.type==='checkbox'?el.checked:+value
    write({[key]:value,...(key==='world'&&current().background==='Studio'?{background:'Color'}:{})},commit)
   }
   if(el.type==='range'||el.type==='color')el.oninput=()=>set(false)
   if(el.type==='text')el.onkeydown=e=>{if(e.key==='Enter')el.blur()}
   el.onchange=()=>set(true)
   el.onpointercancel=()=>write({})
  }
  if(page==='World'){
   $('envReset').onclick=()=>{if(confirm('Reset this environment and remove its backdrop?'))write(defaults)}
   $('removeBackdrop').onclick=()=>write({backdrop:null,background:current().background==='Photo'?'Color':current().background})
   $('photoImport').onclick=()=>{
    const file=document.createElement('input'),project=state().item
    file.type='file';file.accept='image/png,image/jpeg,image/webp'
    file.onchange=async()=>{
     if(!file.files[0])return
     try{
      const {data,aspect}=await importImage(file.files[0])
      if(project===state().item)write({backdrop:{data,aspect},background:'Photo'})
     }catch(err){toast(err.message)}
    }
    file.click()
   }
  }else if(page==='Lighting'){
   $('envAlign').onclick=()=>write(S.cameraLight())
   const pad=$('lightPad')
   let start
   pad.onpointerdown=e=>{
    if(!current().render||start)return
    pad.setPointerCapture(e.pointerId)
    start={id:e.pointerId,x:e.clientX,y:e.clientY,...current()}
   }
   pad.onpointermove=e=>{
    if(start?.id!==e.pointerId)return
    const heading=Math.round(start.heading+2*(e.clientX-start.x))
    write({heading:((heading+180)%360+360)%360-180,altitude:Math.max(-90,Math.min(90,Math.round(start.altitude+start.y-e.clientY)))},false)
   }
   pad.onlostpointercapture=()=>{if(start){start=null;write({})}}
  }
  sync(current())
 }
 $('stageRender').onclick=()=>write({render:!current().render})
 return {mount,reset(){armed=null;page='World'},grid(){write({grid:!current().grid})},
  sample(x,y){
   if(!armed||!root?.isConnected||$('stagePanel').hidden)return false
   const value=S.sampleColor(x,y)
   write({[armed]:value,...(armed==='world'?{background:'Color'}:{})})
   root.querySelector('[data-pick]').textContent='Pick';armed=null;toast(value)
   return true
  }}
}
