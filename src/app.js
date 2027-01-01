import {magnify,hideLens} from './color.js'
import {fingerSwitch,mirrorShortcut} from './workspace.js'
import {viewSwitches} from './view-switches.js'
import {lighten} from './lighten.js'
import {restyle} from './restyle.js'
import {importMesh,maxModels,maxFaces} from './import-mesh.js'
import {fitModel} from './mesh-layer.js'
import {liquify} from './liquify.js'
import {exportModel} from './export-model.js'
import {exportImage} from './export-image.js'
import {board} from './board.js'
import {importImage,fitted,placement} from './reference.js'
import {aidPanel} from './aid-panel.js'
import {stabilize,track,corrected,reflections} from './assist.js'
import {grouped,visible,shown} from './groups.js'
import {worldPanel} from './environment.js'
import {guideEditor,guideGestures} from './guide-edit.js'
import {stagePanel} from './stage.js'
import {studio} from './studio.js'
import {stroke,point} from './brush.js'
import './icons.js'
import {connect,read,create,write} from './storage.js'
import {library} from './library.js'
import {downloadProject,readProject} from './project.js'
import {racer} from './sample.js'
import * as S from './scene.js'
import {controller} from './transform.js'
import {builder} from './builder.js'
import {shapes} from './surfaces.js'
import {cameraPanel} from './camera.js'
let lib,item,session=null
const $=id=>document.getElementById(id),canvas=$('stage'),menu=$('menu')
let tool='pen',finger=false,current,doc,history=[],future=[],timer,db,saving=0
let draft=null,touches=new Map(),gesture=null,lastTap=null,blockUntil=0
let selected=new Set()
let sampleKey='color'
const sampling=()=>tool==='drop'||tool==='pixel'||tool==='inject'
const brushes=studio({
 sampleColor(mode,key){
  sampleKey=key;stage.close();aids.hide();setTool(mode)
  toast(mode==='pixel'?'Drag to sample a visible pixel · Lift to use':'Sample active group ink or a reference board · Lift to use',0)
 },
 pen:()=>setTool('pen'),toast,
 persist(activeBrush,presets){
  doc={...doc,activeBrush,presets}
  save()
 }
})
const selecting=()=>tool==='select'||tool==='subtract'
let ink=[]
const tracing=()=>doc?.models?.find(r=>r.mode==='trace')||doc?.images?.find(r=>r.mode==='trace')
const untrace=items=>items.map(r=>r.mode==='trace'?{...r,mode:'view'}:r)
const showBoard=board(imageAction,color=>{
 if(tool==='drop'||tool==='pixel')brushes.sampled(color,sampleKey)
 else brushes.color(color)
},toast,()=>tool==='drop'||tool==='pixel')
const environment=worldPanel({state:()=>({doc,item}),toast,
 store(environment,commit){doc={...doc,environment};if(commit)save()}
})
const stage=stagePanel({environment,modelAction,startLighten,
 imageAction,
 state:()=>({doc,selected}),toast,edit,
 activate(change){doc={...doc,...change};draw();save()},
 pick(lines){setTool('select');choose(new Set(lines))},
 editGuide,saveGuide:keepGuide,useGuide:guide=>{if(session)return;if(tracing())return traceWarning();edit({guide});setTool('pen')},
 hideBrush:()=>brushes.hide()
})
const aids=aidPanel(toast,()=>{stage.close();brushes.hide()},S.flashAxes)
const rig=cameraPanel({state:()=>({doc,name:current,ink,selected}),save,toast,
 store(shots){doc={...doc,shots};save()},
 prepare(){stage.close();aids.hide();brushes.hide();cursor.hidden=true;toast('')}
})
for(const id of ['openStage','brushes','color','size','alpha','presetTab'])$(id).addEventListener('click',aids.hide)
$('reflect').onclick=()=>{
 const copies=reflections(selected,aids.mask)
 if(!copies.length)return toast('Selection lies on the mirror plane')
 edit({strokes:doc.strokes.concat(copies)},new Set(copies))
}
const drawingGuide=()=>draft?.tool==='guide'
const viewTools=viewSwitches(toast,drawingGuide,()=>{
 gesture=lastTap=lastTriple=null
 // Keep tracking the drawing finger when a second finger toggles the lock.
 for(const id of touches.keys())if(id!==draft?.id)touches.delete(id)
})
const controls=controller({
 placement:()=>session?.placement?.(),
 begin:()=>!draft&&!gesture&&selecting()?(session?.liquid?session.selection():selected):null,
 finish:changes=>session?.liquid?session.transformed(changes):edit({strokes:doc.strokes.map(s=>changes.get(s)||s)},new Set(changes.values()))
})
function selectionUI(lines=selected){
 const enabled=selecting()
 $('selection').hidden=!enabled
 $('guideTools').hidden=tool!=='guide'&&(tool!=='pen'||!!doc?.guide||!!tracing())
 $('select').classList.toggle('minus',tool==='subtract')
 $('bend').disabled=!doc?.guide
 $('surface').hidden=enabled
 $('close').hidden=enabled||(!doc?.guide&&!tracing())
 $('polarity').textContent=tool==='subtract'?'Deselect':'Select'
 $('select').classList.toggle('on',enabled)
 $('editor').classList.toggle('selecting',enabled)
 for(const id of ['clearPick','duplicate','removePick','reflect','liquify','restyle'])$(id).disabled=!lines.size
 controls.show(enabled?lines.size:0,enabled&&!draft?lines:null)
}
function choose(lines){
 selected=lines
 stage.refresh()
 S.paint(ink,selected)
 selectionUI()
}
function startLighten(ids){
 if(session||draft||gesture)return
 if(!ink.some(s=>!ids||ids.has(s.group)))return toast('Choose a visible group with ink')
 stage.close();aids.hide();brushes.hide();setTool('pen');toast('')
 session=lighten({doc,ink,ids,toast,
  saveCopy:db?async strokes=>{
   const data={...doc,strokes,camera:S.cameraState()}
   const info=await create(db,current+' · Light',data,item.folder)
   return {info,data}
  }:null,
  exit(result){
   session=null
   if(result?.saved){
    const {info,data}=result.saved
    enter(info,data);toast('Opened copy · '+info.name)
   }else if(result?.strokes){
    edit(result);toast('Lightened · Undo to restore')
   }else draw()
  }
 })
}
$('restyle').onclick=()=>{
 if(!selected.size||session||draft||gesture)return
 stage.close();aids.hide();brushes.hide();toast('')
 session=restyle({selected,ink,presets:doc.presets,exit(changes,next){
  session=null
  if(changes.size){
   edit({strokes:doc.strokes.map(s=>changes.get(s)||s)},next)
   toast('Style applied · Tap Clear to see true colors')
  }else choose(next)
 }})
}
$('liquify').onclick=()=>{
 if(!selected.size||session||draft||gesture)return
 stage.close();aids.hide();toast('')
 const total=doc.strokes.reduce((n,s)=>n+s.p.length/4,0)
 session=liquify({selected,ink,total,controls,exit(changes,apply){
  session=null
  if(apply){
   selected=new Set()
   setTool('pen')
  }
  if(changes)edit({strokes:doc.strokes.map(s=>changes.get(s)||s)})
  else draw()
 }})
}
$('pickAll').onclick=()=>choose(new Set(ink))
$('clearPick').onclick=()=>choose(new Set())
$('duplicate').onclick=()=>{
 if(!selected.size)return
 const copies=doc.strokes.filter(s=>selected.has(s)).map(s=>({...s,p:s.p.slice()}))
 edit({strokes:doc.strokes.concat(copies)},new Set(copies))
 toast(copies.length+' copied in place · Drag Move to separate',2000)
}
$('removePick').onclick=()=>{
 if(selected.size)edit({strokes:doc.strokes.filter(s=>!selected.has(s))})
}
function toast(msg,time=2400){
 clearTimeout(timer);$('toast').hidden=!msg;$('toast').textContent=msg
 if(time)timer=setTimeout(()=>toast('',0),time)
}
async function save(){
 const rev=++saving
 $('saved').textContent='Saving…'
 if(!db){$('saved').textContent='Session only';return false}
 try{
  await write(db,item,{...doc,camera:S.cameraState()})
  if(rev===saving)$('saved').textContent='Saved locally'
  return true
 }catch(err){
  $('saved').textContent='Save failed';toast(err.message+' Export a backup.',5000)
  return false
 }
}
function draw(){
 ink=visible(doc)
 if(selected.size){
  const allowed=new Set(ink)
  selected=new Set([...selected].filter(s=>allowed.has(s)))
 }
 stage.refresh()
 S.paint(ink,selected);S.showGuide(tracing()?null:doc.guide)
 S.showModels(doc.models);S.showImages(doc.images);showBoard(doc.images)
 $('surface').lastChild.textContent=tracing()?.mesh?'Tracing model':tracing()?'Tracing image':doc.guide?doc.guide.kind+' guide':'Add guide'
 $('surface').title=$('surface').lastChild.textContent+' · Guide options'
 $('clipboard').classList.toggle('on',!!doc.images?.some(r=>r.mode==='board'))
 $('close').hidden=!doc.guide;$('undo').disabled=!history.length;$('redo').disabled=!future.length
 selectionUI()
}
function edit(change,next=new Set()){
 history.push({doc,selected});if(history.length>60)history.shift()
 selected=next
 future=[];doc={...doc,...change};draw();save()
}
function step(from,to){
 if(!from.length||draft||session)return
 to.push({doc,selected})
 stage.clear()
 const state=from.pop(),shots=doc.shots,world=doc.environment
 doc=doc.activeBrush?{...state.doc,activeBrush:doc.activeBrush,...(doc.presets?{presets:doc.presets}:{})}:state.doc
 if(shots)doc={...doc,shots}
 if(world)doc={...doc,environment:world}
 selected=selecting()?state.selected:new Set()
 draw();save()
}
async function open(key){
 const [info,data]=await Promise.all([read(db,'library',key),read(db,'docs',key)])
 if(!info||!data)throw Error('Project unavailable. Refresh the library.')
 enter(info,data)
}
function enter(info,data){
 rig.resetProject();lastTriple=lastTap=null;cancel();saving++;selected=new Set()
 item=info;current=info.name;history=[];future=[];stage.close();aids.reset();doc=grouped(data);brushes.init(data)
 $('library').hidden=true;$('editor').hidden=false
 viewTools.enter()
 S.environment(data.environment);S.restore(data.camera)
 $('name').textContent=current;setTool('pen');draw()
 $('saved').textContent=db?'Saved locally':'Session only'
 if(db)localStorage.setItem('arcline-active',current)
 toast(current==='Cloud Racer'?'Drag to orbit · Pinch to zoom':'Draw with your pen · One finger orbits',3000)
}
async function goHome(){
 if(!db||draft)return
 if(await save()){
  stage.close();ink=[];doc=null;current=null;history=[];future=[];selected=new Set()
  S.environment();S.paint([]);S.showGuide(null);S.showImages();S.showModels();showBoard()
  lib.show();viewTools.leave()
 }
}
$('backHome').onclick=goHome
function popup(anchor,items){
 const b=(typeof anchor==='string'?$(anchor):anchor).getBoundingClientRect()
 menu.replaceChildren()
 for(let [label,action] of items){
 let el=document.createElement('button');el.textContent=label;el.classList.toggle('danger',label==='Delete');el.onclick=()=>{menu.hidden=true;action()};menu.append(el)
 }
 menu.hidden=false
 menu.style.left=Math.max(6,Math.min(innerWidth-menu.offsetWidth-6,b.left))+'px'
 menu.style.top=Math.max(4,Math.min(innerHeight-menu.offsetHeight-4,b.top<innerHeight/2?b.bottom+10:b.top-menu.offsetHeight-10))+'px'
 menu.scrollTop=0
}
document.addEventListener('pointerdown',e=>{
 const guideLock=drawingGuide()&&e.target.closest?.('#viewLock')
 if(controls.busy()||(draft&&e.target!==canvas&&!guideLock)||(gesture&&e.target.closest?.('#gizmo'))){e.preventDefault();e.stopPropagation();return}
 if(!menu.contains(e.target))menu.hidden=true
},true)
function hideInterface(hide){
 if(hide){
  stage.close();brushes.hide();aids.hide();toast('')
 }
 $('editor').classList.toggle('clean',hide)
 $('restoreUI').hidden=!hide
}
$('restoreUI').onclick=()=>hideInterface(false)
$('files').onclick=()=>popup('files',[
 ['Hide interface',()=>hideInterface(true)],['Drawing assists',()=>$('aids').click()],
 ['Project library',goHome],['＋ New sketch',newDoc],['Lighten',()=>startLighten()],['Export image',()=>exportImage(doc,current,toast)],['Export 3D model',()=>exportModel(doc,current,toast)],['Export project',exportCurrent],['Import project',()=>$('backup').click()]
])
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
  const copy=await create(db,name,data,lib.folder())
  enter(copy,data)
  toast('Imported as '+copy.name,3500)
 }catch(err){toast(err.message,5000)}
}
async function newDoc(){
 try{
  const name='Sketch '+new Date().toLocaleTimeString('en-GB')
  const old=S.cameraState()
  S.home()
  const data={strokes:[],guide:S.makeGuide('Plane'),camera:S.cameraState()}
  S.restore(old)
  const info=db?await create(db,name,data,lib.folder()):{name}
  enter(info,data)
 }catch(err){toast(err.message,5000)}
}
$('add').onclick=newDoc
$('undo').onclick=()=>session?.liquid?session.step(false):step(history,future)
$('redo').onclick=()=>session?.liquid?session.step(true):step(future,history)
const cursor=$('eraseCursor'),diameter=$('eraseSize')
let vacuum=false
try{
 const size=Number(localStorage.getItem('arcline-eraser'))
 if(size>=2&&size<=160)diameter.value=size
}catch{}
function ring(x,y){
 cursor.style.left=x+'px';cursor.style.top=y+'px'
 cursor.hidden=false
}
function eraseUI(){
 const active=tool==='erase'
 cursor.hidden=true
 cursor.style.width=cursor.style.height=diameter.value+'px'
 cursor.classList.toggle('whole',vacuum)
 $('editor').classList.toggle('erasing',active)
 $('eraseTools').hidden=!active
 $('eraseValue').textContent=diameter.value+' px'
 $('erase').lastChild.textContent=active&&vacuum?'Vacuum':'Erase'
 $('erase').classList.toggle('whole',active&&vacuum)
 $('eraseTip').textContent=vacuum?'Remove entire strokes on contact.':'Cut through the center of a stroke.'
 for(const id of ['partial','vacuum']){
  const on=(id==='vacuum')===vacuum
  $(id).classList.toggle('on',on)
  $(id).setAttribute('aria-pressed',String(on))
 }
}
diameter.oninput=()=>{
 eraseUI();ring(innerWidth/2,innerHeight/2)
 try{localStorage.setItem('arcline-eraser',diameter.value)}catch{}
}
diameter.onchange=diameter.onpointerup=diameter.onblur=()=>{cursor.hidden=true}
$('partial').onclick=()=>{vacuum=false;eraseUI()}
$('vacuum').onclick=()=>{vacuum=true;eraseUI()}
canvas.onpointerleave=()=>{cursor.hidden=true;session?.hide?.()}
function setTool(t){
 if(t==='guide'&&tracing())return traceWarning()
 stage.clear()
 if(session)return
 if(t!=='pen')brushes.hide()
 $('inject').classList.toggle('on',t==='inject')
 $('color').classList.toggle('on',t==='drop'||t==='pixel')
 if(!['select','subtract'].includes(t)&&selected.size)choose(new Set())
 tool=t;for(let id of ['pen','guide','erase'])$(id).classList.toggle('on',id===t)
 selectionUI()
 if(t==='erase')aids.hide()
 else vacuum=false
 eraseUI()
 canvas.style.cursor=t==='erase'?'none':sampling()?'copy':'crosshair'
 if(t==='guide')toast('Trace a profile to make a curved sheet',0);else toast('')
}
for(let t of ['pen','erase','guide'])$(t).onclick=()=>{
 if(t==='pen'&&tool==='pen')aids.toggleCorrection()
 else{
  if(t==='erase')vacuum=tool==='erase'&&!vacuum
  setTool(t)
 }
}
$('select').onclick=()=>{
 setTool(tool==='select'?'subtract':'select')
 toast(tool==='select'?'Sweep across strokes to add · Tap Select again to subtract':'Sweep across strokes to remove',1900)
}
function traceWarning(){toast('Tap × to stop tracing before making a guide.')}
function modelFit(ref,units){return fitModel(ref,S.view.target,S.worldPixel(),units)}
function storeModel(index,ref){
 const models=ref.mode==='trace'?untrace(doc.models||[]):(doc.models||[]).slice()
 models[index]=ref
 edit({models,...(ref.mode==='trace'&&doc.images?{images:untrace(doc.images)}:{})})
}
function placeModel(index,ref){
 stage.close();aids.hide();brushes.hide();setTool('pen')
 S.showGuide(null)
 session=placement(ref,index,doc.models||[],controls,S.showModels,modelFit,result=>{
  session=null
  if(result){
   storeModel(index,result)
   toast('Trace the model with your pen · Orbit to reach other faces')
  }else draw()
 },toast)
}
function modelAction(action,i,value){
 if(session||draft||!doc)return
 const models=doc.models||[],ref=models[i]
 if(action==='import'){
  if(models.length>=maxModels)return toast('Up to four models per sketch.')
  $('meshFile').click();return
 }
 if(!ref)return
 if(action==='place')return placeModel(i,ref)
 if(action==='preview')return S.showModels(models.map((r,j)=>i===j?{...r,opacity:value}:r))
 if(action==='delete'){
  if(confirm('Remove '+ref.name+'? Traced strokes will stay.'))edit({models:models.filter((_,j)=>i!==j)})
  return
 }
 if(action==='rename'){
  const name=prompt('Model name',ref.name)?.trim().slice(0,80)
  if(name)storeModel(i,{...ref,name})
  return
 }
 if(action==='opacity')return storeModel(i,{...ref,opacity:value})
 setTool('pen')
 storeModel(i,{...ref,mode:action})
 if(action==='trace')stage.close()
}
$('meshFile').onchange=async e=>{
 const file=e.target.files[0],owner=item,existing=doc?.models,models=existing||[]
 e.target.value=''
 if(!file||!doc)return
 try{
  toast('Preparing mesh…',0)
  const ref=await importMesh(file,maxFaces-models.reduce((n,r)=>n+r.mesh.faces,0))
  if(owner!==item||!doc)return
  if(session||draft||models.length>=maxModels||doc.models!==existing)return toast('Finish the current action and try importing again.')
  placeModel(models.length,{...ref,matrix:modelFit(ref)})
 }catch(err){toast(err.message,4500)}
}
function fit(ref){return fitted(ref,S.activeCamera(),S.view.target,S.worldPixel())}
function storeImage(index,ref){
 const images=(doc.images||[]).map(r=>r.mode===ref.mode&&['trace','board'].includes(ref.mode)?{...r,mode:'view'}:r)
 images[index]=ref
 edit({images,...(ref.mode==='trace'&&doc.models?{models:untrace(doc.models)}:{})})
}
function placeImage(index,ref){
 stage.close();aids.hide();brushes.hide();setTool('pen')
 S.showGuide(null)
 session=placement(ref,index,doc.images||[],controls,S.showImages,fit,result=>{
  session=null
  if(result){
   storeImage(index,result)
   toast(result.mode==='board'?'Drag the board handle to move · Pinch to zoom':'Trace inside the blue border · × stops tracing')
  }else draw()
 })
}
function imageAction(action,i,value){
 if(session||draft||!doc)return
 const images=doc.images||[],ref=images[i]
 if(action==='import'){
  if(images.length>=2)return toast('Two images per sketch · Remove a reference to add another')
  $('photoFile').click()
  return
 }
 if(!ref)return
 if(action==='place'){
  placeImage(i,{...ref,mode:'trace',matrix:ref.mode==='board'?fit(ref):ref.matrix})
  return
 }
 if(action==='preview'){
  if(ref.mode==='board')$('boardPhoto').style.opacity=value/100
  else S.showImages(images.map((r,j)=>i===j?{...r,opacity:value}:r))
  return
 }
 if(action==='delete'){
  if(confirm('Remove '+ref.name+'? Traced strokes will stay.'))edit({images:images.filter((_,j)=>i!==j)})
  return
 }
 if(action==='rename'){
  const name=prompt('Image name',ref.name)?.trim().slice(0,80)
  if(name)storeImage(i,{...ref,name})
  return
 }
 if(action==='opacity'){storeImage(i,{...ref,opacity:value});return}
 setTool('pen')
 storeImage(i,{...ref,mode:action})
 if(action==='trace'||action==='board')stage.close()
}
$('photoFile').onchange=async e=>{
 const file=e.target.files[0],owner=item
 e.target.value=''
 if(!file)return
 try{
  toast('Preparing reference…',0)
  const ref=await importImage(file)
  if(!doc||owner!==item)return
  const index=doc.images?.length||0
  if(session||draft||index>=2)return toast('Finish the current action and try importing again.')
  placeImage(index,{...ref,matrix:fit(ref)})
 }catch(err){toast(err.message,4500)}
}
function startGuide(kind){
 if(session||draft)return
 if(tracing())return traceWarning()
 if(kind==='Bend'&&!doc.guide){toast('Add a guide before bending.');return}
 if(kind==='Loft'&&ink.length<2){toast('Draw at least two strokes before lofting.');return}
 aids.hide();stage.close();setTool('guide');toast('')
 try{
  session=builder(kind,{...doc,strokes:ink},controls,guide=>{
   session=null
   setTool('pen')
   if(guide)edit({guide:kind==='Bend'&&doc.guide.opacity!==undefined?{...guide,opacity:doc.guide.opacity}:guide})
   else draw()
  },toast)
 }catch(err){
  setTool('pen');draw();toast(err.message)
 }
}
const primitiveItems=shapes.map(k=>[k,()=>startGuide(k)])
function editGuide(index=-1){
 if(session||draft||gesture)return
 if(tracing())return traceWarning()
 const source=index<0?doc.guide:doc.surfaces[index]
 if(!source)return
 stage.close();aids.hide();brushes.hide();setTool('pen')
 session=guideEditor(source,index>=0,controls,result=>{
  session=null
  if(!result||result===source)draw()
  else if(index<0)edit({guide:result})
  else edit({surfaces:doc.surfaces.map((g,i)=>i===index?result:g)})
 })
}
guideGestures(()=>!session&&!draft&&!gesture&&!tracing()?doc?.guide:null,guide=>edit({guide}),keepGuide,toast)
function keepGuide(){
 if(!doc.guide||session||draft)return
 if(tracing())return traceWarning()
 const surfaces=doc.surfaces||[]
 if(surfaces.length>=12){toast('Remove a saved guide first. Each sketch holds 12.');return}
 edit({surfaces:[...surfaces,doc.guide],guide:null})
 setTool('pen')
 toast('Guide saved · Find it under Add guide')
}
function listGuides(){
 popup('surface',doc.surfaces.map((guide,i)=>[String(i+1)+' · '+(guide.name||guide.kind),()=>{
  popup('surface',[
   ['Use '+guide.kind+' guide',()=>{edit({guide});setTool('pen')}],
   ['Edit saved guide',()=>editGuide(i)],['Remove saved guide',()=>{edit({surfaces:doc.surfaces.filter((_,k)=>k!==i)});toast('Removed · Undo to restore')}]
  ])
 }]))
}
$('bend').onclick=()=>startGuide('Bend')
$('loft').onclick=()=>startGuide('Loft')
$('shapes').onclick=()=>popup('shapes',primitiveItems)
$('surface').onclick=()=>tracing()?stage.resources():popup('surface',[
 ['Import image',()=>imageAction('import')],['Import model',()=>modelAction('import')],
 ...(doc.guide?[['Edit guide',()=>editGuide()],['Save guide',keepGuide]]:[]),
 ...(doc.surfaces?.length?[['Saved guides ('+doc.surfaces.length+')',listGuides]]:[]),
 ['View-facing plane',()=>place('Plane')],['Draw a curved guide',()=>setTool('guide')],
 ['Bend',()=>startGuide('Bend')],['Loft',()=>startGuide('Loft')],...primitiveItems,['Free ink at view depth',closeGuide]])
function place(kind){edit({guide:S.makeGuide(kind)});setTool('pen')}
function closeGuide(){if(doc.guide)edit({guide:null});setTool('pen');toast('Free ink · strokes land at orbit depth')}
$('close').onclick=()=>tracing()?.mesh?modelAction('view',doc.models.indexOf(tracing())):tracing()?imageAction('view',doc.images.indexOf(tracing())):closeGuide()
$('home').onclick=rig.reset
$('axis').onclick=()=>{if(!viewTools.locked){S.snap();save()}}
$('grid').onclick=environment.grid
$('grid').classList.add('on')
$('projection').onclick=()=>rig.projection()
const heldFinger=fingerSwitch(()=>{
 finger=!finger
 $('finger').classList.toggle('on',finger)
 $('finger').setAttribute('aria-pressed',String(finger))
 toast(finger?'Finger drawing on':'Finger drawing off')
})
mirrorShortcut(aids.toggleMirror,()=>{if($('assistPanel').hidden)$('aids').click()})
$('clipboard').onclick=()=>{
 const images=doc.images||[],index=images.findIndex(r=>r.mode==='board')
 if(index>=0)return imageAction('hidden',index)
 if(!images.length)return imageAction('import')
 if(images.length===1)return imageAction('board',0)
 popup('clipboard',images.map((r,i)=>[r.name,()=>imageAction('board',i)]))
}
$('inject').onclick=()=>{
 const arm=tool!=='inject'
 setTool(arm?'inject':'pen')
 if(arm)toast('Drag over active group ink to sample its brush',0)
}
$('info').onclick=()=>$('intro').showModal()
$('dismiss').onclick=()=>$('intro').close()
function cancel(){
 hideLens()
 controls.cancel()
 session?.abort?.()
 cursor.hidden=true
 draft=null;gesture=null;touches.clear()
 if(!session?.liquid)S.preview([])
 if(doc&&!session){S.paint(ink,selected);selectionUI()}
}
function sample(e){
 const x=e.clientX,y=e.clientY,d=draft
 if(d.liquid){session.move(x,y);return}
 if(d.frame){
  if(d.tool==='pixel'){
   const rgb=d.frame.getContext('2d').getImageData(x,y,1,1).data
   d.source={color:'#'+Array.from(rgb.slice(0,3),v=>v.toString(16).padStart(2,'0')).join('')}
  }else d.source=d.inject(x,y)
  const b=d.source?.stroke?.brush
  magnify(x,y,d.frame,x,y,d.source?.color,!d.source?'Active group only':
   d.tool==='inject'&&b?b.profile+' · '+b.width+' px · '+b.opacity+'% · '+b.pressure+' pressure · '+b.material:
   d.tool==='pixel'?'Canvas pixel':d.tool==='inject'?'Round · Legacy ink':'Ink color')
  return
 }
 if(d.rails){
  const prev=d.prev||{x,y}
  const steps=Math.max(1,Math.ceil(Math.hypot(x-prev.x,y-prev.y)/6))
  for(let i=1;i<=steps;i++){
   const line=d.rails(prev.x+(x-prev.x)*i/steps,prev.y+(y-prev.y)*i/steps)
   if(line)d.hits.add(line)
  }
  d.prev={x,y};return
 }
 if(d.pick){
  if(d.hold&&Math.hypot(x-d.hold.x,y-d.hold.y)>8)d.hold=null
  const steps=d.prev?Math.max(1,Math.ceil(Math.hypot(x-d.prev.x,y-d.prev.y)/6)):1
  for(let i=1;i<=steps;i++){
   const s=d.pick(x+((d.prev?.x??x)-x)*(1-i/steps),y+((d.prev?.y??y)-y)*(1-i/steps))
   if(s&&d.working.has(s)!==(d.tool==='select')){
    if(d.tool==='select')d.working.add(s);else d.working.delete(s)
    d.dirty=true
   }
  }
  d.prev={x,y};return
 }
 if(d.erase){
  ring(x,y)
  if(d.erase.sweep(x,y))d.dirty=true
  return
 }
 const p={x,y,pressure:e.pointerType==='pen'?e.pressure:0}
 if(aids.correct){
  track(d,p,kind=>{
   if(draft!==d)return
   toast(kind==='Circle'?'Drag for radius':kind==='Line'?'Move the endpoint':'Drag to bend the arc')
   preview()
  })
  if(d.lock)return
 }
 d.filtered=stabilize(d.filtered,d.raw,p,aids.smooth)
 d.raw=p
 project(d,d.filtered)
}
function project(d,p){
 if(d.tool==='pen'&&tracing()?.mesh){
  // Sample between pen events to catch narrow gaps and curved silhouettes.
  const a=d.screen
  d.screen=p
  if(a){
   const count=Math.ceil(Math.hypot(p.x-a.x,p.y-a.y)/2)
   for(let i=1;i<count;i++){
    const t=i/count
    projectPoint(d,{x:a.x+(p.x-a.x)*t,y:a.y+(p.y-a.y)*t,pressure:a.pressure+(p.pressure-a.pressure)*t},true)
   }
  }
  projectPoint(d,p,true)
 }else projectPoint(d,p,false)
}
function projectPoint(d,{x,y,pressure},mesh){
 const pt=d.tool==='guide'?S.onPlane(x,y):S.hit(x,y)
 if(!pt){d.last=null;return}
 const px=S.worldPixel()
 if(d.last&&d.last.distanceTo(pt)<px*(d.tool==='guide'?4:1.15))return
 if(!d.last||(d.tool!=='guide'&&d.last.distanceTo(pt)>px*(mesh?10:100))){
 d.part=d.tool==='guide'?{color:'#1595bf',p:[]}:stroke(brushes.get(),S.activeCamera().getWorldDirection(pt.clone()).negate().toArray());d.lines.push(d.part)
 }
 d.last=pt
 if(d.tool==='guide')d.part.p.push(...pt.toArray(),px*1.5)
 else point(d.part,pt.toArray(),px,pressure)
}
function shapeLines(d){
 const path=corrected(d.path,d.lock,d.tip)
 if(!path)return
 const result={tool:d.tool,lines:[]}
 for(const p of path)project(result,p)
 return result.lines
}
function mirrored(lines){
 return aids.mask?lines.concat(reflections(lines,aids.mask)):lines
}
let scheduled=false
function preview(){
 if(scheduled)return
 scheduled=true
 requestAnimationFrame(()=>{scheduled=false;updatePreview()})
}
function updatePreview(){
 if(!draft)return
 if(draft.liquid){session.preview();return}
 if(draft.pick){
  if(draft.dirty){S.sweep(ink,draft.working);selectionUI(draft.working);draft.dirty=false}
  return
 }
 if(draft.erase){
  if(draft.dirty){S.paint(draft.erase.result(ink));draft.dirty=false}
 }
 else{
  const lines=(draft.lock?shapeLines(draft):draft.lines).filter(l=>l.p.length>=8)
  S.preview(draft.tool==='pen'?mirrored(lines):lines)
 }
}
function commit(){
 const d=draft;draft=null
 if(d.liquid){session.finish();return}
 S.preview([])
 clearTimeout(d.timer)
 if(d.raw&&aids.smooth&&!d.lock)project(d,d.raw)
 if(d.path)d.lines=shapeLines(d)??d.lines
 if(d.frame){
  hideLens()
  if(!d.source)toast('No ink here · Try another stroke in the active group')
  else if(d.tool==='inject')brushes.sample(d.source.stroke)
  else brushes.sampled(d.source.color,sampleKey)
  return
 }
 if(d.rails){session.add(d.hits);return}
 if(d.pick){choose(d.working);return}
 if(d.erase){
  cursor.hidden=true
  if(d.erase.changed)edit({strokes:d.erase.result(doc.strokes)})
  return
 }
 if(d.tool==='guide'){
 const p=d.lines[0]?.p||[],points=[]
 for(let i=0;i<p.length;i+=4)points.push(p.slice(i,i+3))
 if(session?.isBend){session.trace(points);return}
 if(points.length<2){toast('Trace a longer profile');return}
 edit({guide:S.makeGuide('Curve',points)});setTool('pen')
 const a=points[0],b=points.at(-1)
 if(viewTools.locked){toast('Guide ready · Unlock the camera to orbit the sheet');return}
 S.orbit(-105,Math.abs(a[1]-b[1])<.45?85:35);save();toast('Guide ready · Draw on the blue sheet');return
 }
 if(!d.lines.length){toast(tracing()?.mesh?'Draw on a model face':tracing()?'Trace inside the image border':'Outside the guide · Draw on the blue area');return}
 for(let {p,flow,tone} of d.lines)if(p.length===4){p.push(p[0]+p[3]*.1,p[1],p[2],p[3]);if(flow)flow.push(flow[0]);if(tone)tone.push(tone[0])}
 for(const line of d.lines)line.group=doc.activeGroup
 edit({strokes:doc.strokes.concat(mirrored(d.lines))})
}
function pair(){
 const [a,b]=touches.values()
 return {x:(a.x+b.x)/2,y:(a.y+b.y)/2,len:Math.max(1,Math.hypot(a.x-b.x,a.y-b.y))}
}
let lastTriple=null,wheelTimer
function center(){
 let x=0,y=0
 for(const p of touches.values()){x+=p.x;y+=p.y}
 return {x:x/touches.size,y:y/touches.size}
}
function navigation(x,y,id,touch){
 const g=gesture={x,y,id,tx:x,ty:y,lens:S.focal(),mode:rig.open()?rig.mode:'Orbit',start:touch?performance.now():undefined}
 if(touch&&!session&&g.mode==='Orbit')setTimeout(()=>{
  if(gesture!==g||g.moved||touches.size!==1)return
  g.held=true;lastTap=null;rig.pin(x,y)
 },520)
}
canvas.oncontextmenu=e=>e.preventDefault()
canvas.onpointerdown=e=>{
 const x=e.clientX,y=e.clientY,id=e.pointerId
 if(!draft&&!gesture&&environment.sample(x,y))return
 const fingerInk=finger||(e.pointerType==='touch'&&heldFinger())
 // A lock blocks navigation at gesture start, including pinch, long-press
 // pivot, triple taps and mouse drags. Tool input still follows Finger draw.
 if(viewTools.locked){
  if(session?.solid||session?.styling)return
  if(e.pointerType==='touch'&&(touches.size||(!fingerInk&&!sampling())))return
  if(e.pointerType==='mouse'&&(e.button!==0||e.shiftKey))return
 }
 rig.pause(true)
 canvas.setPointerCapture(id)
 if(e.pointerType==='touch'){
 if(draft?.type==='pen'||performance.now()<blockUntil)return
 cursor.hidden=true
 session?.hide?.()
 touches.set(id,{x,y})
 if(touches.size>=2){
 if(draft?.type==='touch'){
  hideLens()
  if(draft.liquid)session.abort()
  else{S.preview([]);if(!session)choose(selected)}
  draft=null
 }
 if(gesture?.blocked||gesture?.triple)gesture={blocked:true}
 else if(touches.size===3&&!session)gesture={triple:true,start:performance.now(),...center(),lens:S.focal()}
 else gesture=touches.size===2?{pair:pair()}:{blocked:true}
 lastTap=null;return
 }
 if((!fingerInk&&!sampling())||session?.solid||session?.styling||rig.open())return navigation(x,y,id,true)
 }else if(e.pointerType==='pen'){
 if(draft||gesture)cancel()
 touches.clear()
 }else if(e.button!==0||e.shiftKey){gesture={x,y,id,pan:e.button===1};return}
 if(draft)return
 if(rig.open()||session?.styling)return navigation(x,y,id,false)
 if(session?.solid){gesture={x,y,id};return}
 if(session?.liquid){
  draft={type:e.pointerType,id,liquid:true}
  session.begin(x,y);return
 }
 draft={type:e.pointerType,id,tool:!session&&e.button===5?'erase':tool,lines:[]}
 if(draft.tool==='erase')draft.erase=S.beginErase(ink,+diameter.value/2,vacuum)
 if(draft.tool==='pen'&&!shown(doc,doc.groups.find(g=>g.id===doc.activeGroup))){
  draft=null;toast('Active group hidden · Show it in Stage before drawing');return
 }
 if(sampling()&&draft.tool===tool){
  draft.frame=S.sampleFrame()
  if(tool!=='pixel')draft.inject=S.picker(ink.filter(s=>s.group===doc.activeGroup),true,'sample')
 }
 if(session?.isLoft){
  draft.rails=S.picker(ink,true);draft.hits=new Set()
 }
 if(selecting()&&draft.tool!=='erase'){
  draft.pick=S.picker(ink);draft.working=new Set(selected)
  if(tool==='select'&&doc.guide&&!tracing()&&S.hit(x,y)){
   const d=draft
   d.hold={x,y}
   setTimeout(()=>{
    if(draft!==d||!d.hold)return
    draft=null;touches.delete(id);choose(selected);editGuide()
   },520)
  }
 }
 sample(e);preview()
}
canvas.onpointermove=e=>{
 const id=e.pointerId,x=e.clientX,y=e.clientY
 if(!draft&&!gesture&&session?.liquid&&e.pointerType!=='touch')session.cursorAt(x,y)
 if(!rig.open()&&!draft&&!gesture&&tool==='erase'&&e.pointerType!=='touch')ring(x,y)
 if(draft?.id===id){
 if(touches.has(id))touches.set(id,{x,y})
 const co=e.getCoalescedEvents?.()
 for(let s of co?.length?co:[e])sample(s)
 preview();return
 }
 if(touches.has(id)){
 touches.set(id,{x,y})
 if(gesture?.triple&&touches.size===3){
  const g=gesture,p=center()
  if(Math.hypot(p.x-g.x,p.y-g.y)>8)g.moved=true
  if(g.moved){
   rig.lens(g.lens*Math.exp((p.y-g.y)*.01))
   if(!rig.open())toast(S.view.focal+' mm',700)
  }
  return
 }
 if(touches.size===2&&gesture?.pair){
 let a=gesture.pair,b=pair();S.panZoom(a.x,a.y,b.x,b.y,a.len/b.len);gesture.pair=b;return
 }
 }
 if(gesture?.id===id){
 const g=gesture
 if(g.held||g.mode==='Pivot')return
 if(!g.moved&&g.start!==undefined&&Math.hypot(x-g.tx,y-g.ty)<5)return
 g.moved=true
 if(g.pan||g.mode==='Pan')S.panZoom(g.x,g.y,x,y,1)
 else if(g.mode==='Zoom')S.panZoom(g.tx,g.ty,g.tx,g.ty,Math.exp((y-g.y)*.01))
 else if(g.mode==='Lens')rig.lens(g.lens*Math.exp((y-g.ty)*.01))
 else S.orbit(x-g.x,y-g.y)
 g.x=x;g.y=y
 }
}
canvas.onpointerup=e=>{
 const id=e.pointerId
 if(touches.delete(id)&&(gesture?.triple||gesture?.blocked)){
  if(!touches.size){
   const g=gesture,now=performance.now()
   gesture=null
   if(g.triple&&!g.moved&&now-g.start<350){
    if(lastTriple&&now-lastTriple.time<450&&Math.hypot(g.x-lastTriple.x,g.y-lastTriple.y)<80){
     rig.projection();lastTriple=null
    }else lastTriple={...g,time:now}
   }else{lastTriple=null;save()}
  }
  return
 }
 if(draft?.id===id){
 if(draft.type==='pen')blockUntil=performance.now()+120
 if(draft.frame||draft.pick||draft.rails||draft.erase||draft.liquid)sample(e)
 if(draft.lock)draft.tip={x:e.clientX,y:e.clientY,pressure:draft.tip.pressure}
 commit()
 }
 if(gesture?.id===id){
 const g=gesture,now=performance.now()
 if(g.mode==='Pivot')rig.pin(g.tx,g.ty)
 else if(g.mode==='Orbit'&&!g.moved&&!g.held&&now-g.start<300){
 if(lastTap&&now-lastTap.time<320&&Math.hypot(g.x-lastTap.x,g.y-lastTap.y)<30){S.snap();lastTap=null}
 else lastTap={x:g.x,y:g.y,time:now}
 }
 if(!g.held&&g.mode!=='Pivot')save()
 gesture=null
 }
 if(gesture?.pair&&touches.size<2){gesture=null;save()}
}
canvas.onlostpointercapture=canvas.onpointercancel=e=>{
 if(draft?.id===e.pointerId||gesture?.id===e.pointerId||touches.has(e.pointerId))cancel()
}
canvas.onwheel=e=>{e.preventDefault();if(!viewTools.locked&&!draft&&!controls.busy()){
 rig.pause();S.panZoom(e.clientX,e.clientY,e.clientX,e.clientY,Math.exp(e.deltaY*.001))
 const project=item
 clearTimeout(wheelTimer);wheelTimer=setTimeout(()=>{if(doc&&item===project)save()},180)
}}
window.addEventListener('blur',cancel)
window.addEventListener('resize',()=>{menu.hidden=true;cancel()})
window.onkeydown=e=>{
 if(session?.styling){
  if(e.key==='Escape')session.cancel()
  else if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='z'&&e.target.tagName!=='INPUT'){
   e.preventDefault();session.step?.(e.shiftKey)
  }
  return
 }
 if(!doc||$('intro').open||$('imageExport').open||$('modelExport').open||draft||(e.target.tagName==='INPUT'&&e.target!==diameter&&!session?.liquid))return
 const k=e.key.toLowerCase()
 if(rig.open()){
  if(k==='escape')rig.close()
  else if(!$('shots').hidden&&e.target.tagName!=='SELECT'&&['arrowleft','arrowright'].includes(k)){
   e.preventDefault();$(k==='arrowleft'?'prevShot':'nextShot').click()
  }
  return
 }
 if(controls.busy()){if(k==='escape')controls.cancel();return}
 if(!session&&!e.metaKey&&!e.ctrlKey&&!e.altKey&&(k==='u'||k==='escape'&&!$('restoreUI').hidden)){
  e.preventDefault();hideInterface($('restoreUI').hidden);return
 }
 if(k==='escape'&&!$('stagePanel').hidden){stage.close();return}
 if(k==='escape'&&(!$('studio').hidden||sampling())){brushes.hide();setTool('pen');return}
 if(session?.liquid){
  if(k==='escape')session.cancel()
  else if((e.metaKey||e.ctrlKey)&&k==='z'){e.preventDefault();session.step(e.shiftKey)}
  else if(k==='enter'&&!['BUTTON','SELECT'].includes(e.target.tagName))session.apply()
  return
 }
 if(session){if(k==='escape')session.cancel();else if(k==='Enter'&&e.target.tagName!=='BUTTON')$('doneGuide').click();return}
 if(k==='escape'&&!$('assistPanel').hidden){aids.hide();return}
 if(k==='x'&&e.shiftKey&&!e.ctrlKey&&!e.metaKey){e.preventDefault();aids.toggleMirror();return}
 if(selecting()&&e.altKey&&e.shiftKey&&k==='d'){e.preventDefault();if(aids.mask)$('reflect').click();return}
 if(selecting()&&k==='escape'){choose(new Set());return}
 if(selecting()&&k==='a'&&(e.ctrlKey||e.metaKey)){e.preventDefault();$('pickAll').click();return}
 if(selecting()&&k==='d'&&e.shiftKey){e.preventDefault();$('duplicate').click();return}
 if(selecting()&&(k==='delete'||k==='backspace')){e.preventDefault();$('removePick').click();return}
 if(!e.ctrlKey&&!e.metaKey&&(k==='w'||k==='v')){$('select').click();return}
 if((e.metaKey||e.ctrlKey)&&k==='z'){e.preventDefault();$(e.shiftKey?'redo':'undo').click()}
 else if(!e.ctrlKey&&!e.metaKey&&['p','e','g'].includes(k))k==='e'?$('erase').click():setTool(k==='p'?'pen':'guide')
}
S.home(true)
const example={strokes:racer(),guide:null,camera:S.cameraState()}
try{
 db=await connect(example,()=>toast('Close other Arcline tabs to finish the library upgrade.',0))
 db.onversionchange=()=>{db.close();toast('Reload Arcline to update the library.',0)}
 lib=library(db,{open,start:newDoc,toast,popup,lighten:async key=>{await open(key);startLighten()}})
 lib.show()
}catch(err){
 console.error(err);db=null
 enter({name:'Cloud Racer'},example)
 toast('Storage unavailable · Session only',0)
}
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
