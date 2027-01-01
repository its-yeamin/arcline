import {readWorld} from './world.js'
import {validateModels} from './import-mesh.js'
import {decode} from './reference.js'
import {checkBrush,settings} from './brush.js'
// v1 stores final world-space samples (x,y,z,radius), independent of screen DPI.
const maxBytes=32*1024*1024
const format='Arcline',version=1
const finite=x=>Number.isFinite(x)&&Math.abs(x)<=1e7
const positive=x=>finite(x)&&x>0
const vector=(v,n=3)=>Array.isArray(v)&&v.length===n&&v.every(finite)
function requireValid(ok){
 if(!ok)throw new Error('Invalid Arcline project. Choose an intact backup.')
}

function validate({strokes,guide,camera,surfaces,presets,activeBrush,groups,activeGroup,solo,images,shots,environment,models}){
 requireValid(Array.isArray(strokes))
 const ids=new Set()
 if(groups!==undefined){
  requireValid(Array.isArray(groups)&&groups.length>0&&groups.length<=512)
  groups=groups.map(g=>{
   requireValid(Number.isSafeInteger(g?.id)&&g.id>0&&!ids.has(g.id)&&typeof g.name==='string'&&g.name.trim()&&g.name.length<=64&&typeof g.hidden==='boolean')
   ids.add(g.id)
   return {id:g.id,name:g.name,hidden:g.hidden}
  })
  requireValid(ids.has(activeGroup)&&(solo==null||ids.has(solo)))
 }
 let count=0
 const lines=strokes.map(line=>{
  requireValid(line&&typeof line.color==='string'&&/^#[0-9a-f]{6}$/i.test(line.color))
  const {color,p}=line
  requireValid(Array.isArray(p)&&p.length>=8&&p.length%4===0)
  count+=p.length/4
  if(count>300000)throw new Error('Project exceeds the 300,000 point limit.')
  requireValid(p.every((x,i)=>i%4===3?positive(x):finite(x)))
  const copy={color,p}
  if(groups){requireValid(ids.has(line.group));copy.group=line.group}
  if(line.brush!==undefined){
   requireValid(checkBrush(line.brush)&&color===line.brush.color&&vector(line.normal)&&Math.abs(Math.hypot(...line.normal)-1)<.001)
   copy.brush=settings(line.brush)
   copy.normal=line.normal
   if(line.tone!==undefined){
    requireValid(vector(line.tone,p.length/4)&&line.tone.every(t=>t>=0&&t<=1))
    copy.tone=line.tone
   }
   if(line.flow!==undefined){
    requireValid(vector(line.flow,p.length/4)&&line.flow.every(f=>f>=0&&f<=1))
    copy.flow=line.flow
   }
  }
  return copy
 })
 const sheet=validateGuide(guide)
 const result={strokes:lines,guide:sheet,camera:validateCamera(camera)}
 if(environment!==undefined)result.environment=readWorld(environment,requireValid)
 if(shots!==undefined){
  requireValid(Array.isArray(shots)&&shots.length<=64)
  result.shots=shots.map(s=>{
   requireValid(typeof s?.name==='string'&&s.name.trim()&&s.name.length<=64)
   return {name:s.name,camera:validateCamera(s.camera)}
  })
 }
 if(groups)Object.assign(result,{groups,activeGroup,...(solo!==undefined?{solo}:{})})
 if(images!==undefined){
  requireValid(Array.isArray(images)&&images.length<=2)
  result.images=images.map(ref=>{
   requireValid(ref&&typeof ref.name==='string'&&ref.name.trim()&&ref.name.length<=80)
   const {name,data,aspect,mode,matrix,opacity}=ref
   requireValid(typeof data==='string'&&data.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(data))
   requireValid(positive(aspect)&&['trace','view','hidden','board'].includes(mode))
   requireValid(Number.isInteger(opacity)&&opacity>=0&&opacity<=100)
   requireValid(vector(matrix,16)&&matrix[3]===0&&matrix[7]===0&&matrix[11]===0&&matrix[15]===1)
   return {name,data,aspect,mode,matrix,opacity}
  })
  for(const mode of ['trace','board'])requireValid(images.filter(r=>r.mode===mode).length<=1)
 }
 if(models!==undefined){
  result.models=validateModels(models,requireValid)
  requireValid([...result.models,...(result.images||[])].filter(r=>r.mode==='trace').length<=1)
 }
 if(activeBrush!==undefined){
  requireValid(checkBrush(activeBrush))
  result.activeBrush=settings(activeBrush)
 }
 if(presets!==undefined){
  requireValid(Array.isArray(presets)&&presets.length<=64)
  result.presets=presets.map(preset=>{
   requireValid(typeof preset?.name==='string'&&preset.name.trim().length>0&&preset.name.length<=48&&checkBrush(preset.brush))
   return {name:preset.name,brush:settings(preset.brush)}
  })
 }
 if(surfaces!==undefined){
  requireValid(Array.isArray(surfaces)&&surfaces.length<=12&&surfaces.every(Boolean))
  result.surfaces=surfaces.map(validateGuide)
 }
 return result
}

function validateCamera(camera){
 requireValid(camera)
 const {yaw,pitch,d,target,flat,focal,pin}=camera
 requireValid(finite(yaw)&&finite(pitch)&&Math.abs(pitch)<=Math.PI/2&&positive(d)&&vector(target)&&typeof flat==='boolean')
 const result={yaw,pitch,d,target,flat}
 if(focal!==undefined){requireValid(finite(focal)&&focal>=10&&focal<=500);result.focal=focal}
 if(pin!==undefined){requireValid(vector(pin));result.pin=pin}
 return result
}

function validateGuide(guide){
 let sheet=null
 if(guide?.kind==='Bend'||guide?.kind==='Loft'){
  const {kind,pos,uv,ids}=guide
  requireValid(Array.isArray(pos)&&pos.length>=9&&pos.length<=180000&&pos.length%3===0&&pos.every(finite))
  requireValid(vector(uv,pos.length/3*2))
  requireValid(Array.isArray(ids)&&ids.length>=3&&ids.length<=360000&&ids.length%3===0)
  requireValid(ids.every(i=>Number.isInteger(i)&&i>=0&&i<pos.length/3))
  sheet={kind,pos,uv,ids}
 }else if(guide?.matrix!==undefined){
  const {kind,size,segments,matrix}=guide
  requireValid(['Cube','Pyramid','Tube','Sphere'].includes(kind)&&positive(size))
  requireValid(Number.isInteger(segments)&&segments>=1&&segments<=64)
  requireValid(vector(matrix,16)&&matrix[3]===0&&matrix[7]===0&&matrix[11]===0&&matrix[15]===1)
  sheet={kind,size,segments,matrix}
 }else if(guide!==null){
  requireValid(guide&&['Curve','Plane','Sphere'].includes(guide.kind))
  const {kind,center,q,w,h,points}=guide
  requireValid(vector(center)&&vector(q,4)&&Math.abs(Math.hypot(...q)-1)<.001&&positive(w)&&positive(h))
  if(kind==='Curve')requireValid(Array.isArray(points)&&points.length>=2&&points.length<=100000&&points.every(v=>vector(v)))
  sheet={kind,center,q,w,h,points:kind==='Curve'?points:undefined}
 }
 if(sheet){
  const {opacity,pose,name}=guide
  if(opacity!==undefined){
   requireValid(Number.isInteger(opacity)&&opacity>=0&&opacity<=95)
   sheet.opacity=opacity
  }
  if(name!==undefined){
   requireValid(typeof name==='string'&&name.trim()&&name.length<=64)
   sheet.name=name
  }
  if(pose!==undefined){
   requireValid(!sheet.matrix&&vector(pose,16)&&pose[3]===0&&pose[7]===0&&pose[11]===0&&pose[15]===1)
   sheet.pose=pose
  }
 }
 return sheet
}

export function downloadProject(name,doc){
 const blob=new Blob([JSON.stringify({format,version,name,...validate(doc)})],{type:'application/json'})
 if(blob.size>maxBytes)throw new Error('Project exceeds the 32 MB backup limit.')
 const link=document.createElement('a')
 link.download=name.replace(/[^\p{L}\p{N} _()-]/gu,'-')+'.arcline.json'
 link.href=URL.createObjectURL(blob)
 document.body.append(link)
 link.click()
 link.remove()
 setTimeout(()=>URL.revokeObjectURL(link.href),60000)
}

export async function readProject(file){
 if(file.size>maxBytes)throw new Error('Choose a project under 32 MB.')
 const text=await file.text()
 let parsed
 try{parsed=JSON.parse(text)}catch{requireValid(false)}
 requireValid(parsed?.format===format)
 if(parsed.version!==version)throw new Error('Unsupported backup version. Check for an Arcline update.')
 requireValid(typeof parsed.name==='string'&&parsed.name.trim().length>0)
 const name=parsed.name.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,'').trim().slice(0,80)
 requireValid(name)
 const data=validate(parsed)
 if(data.environment?.backdrop)try{await decode(data.environment.backdrop)}catch{requireValid(false)}
 if(data.images)try{await Promise.all(data.images.map(decode))}catch{requireValid(false)}
 return {name,data}
}
