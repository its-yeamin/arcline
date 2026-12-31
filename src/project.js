// v1 stores final world-space samples (x,y,z,radius), independent of screen DPI.
const maxBytes=32*1024*1024
const format='Arcline',version=1
const finite=x=>Number.isFinite(x)&&Math.abs(x)<=1e7
const positive=x=>finite(x)&&x>0
const vector=(v,n=3)=>Array.isArray(v)&&v.length===n&&v.every(finite)
function requireValid(ok){
 if(!ok)throw new Error('Invalid Arcline project. Choose an intact backup.')
}

function validate({strokes,guide,camera,surfaces}){
 requireValid(Array.isArray(strokes))
 let count=0
 const lines=strokes.map(line=>{
  requireValid(line&&typeof line.color==='string'&&/^#[0-9a-f]{6}$/i.test(line.color))
  const {color,p}=line
  requireValid(Array.isArray(p)&&p.length>=8&&p.length%4===0)
  count+=p.length/4
  if(count>300000)throw new Error('Project exceeds the 300,000 point limit.')
  requireValid(p.every((x,i)=>i%4===3?positive(x):finite(x)))
  return {color,p}
 })
 const sheet=validateGuide(guide)
 requireValid(camera)
 const {yaw,pitch,d,target,flat}=camera
 requireValid(finite(yaw)&&finite(pitch)&&Math.abs(pitch)<=Math.PI/2&&positive(d)&&vector(target)&&typeof flat==='boolean')
 const result={strokes:lines,guide:sheet,camera:{yaw,pitch,d,target,flat}}
 if(surfaces!==undefined){
  requireValid(Array.isArray(surfaces)&&surfaces.length<=12&&surfaces.every(Boolean))
  result.surfaces=surfaces.map(validateGuide)
 }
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
 return {name,data:validate(parsed)}
}
