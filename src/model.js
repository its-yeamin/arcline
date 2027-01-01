import {BufferGeometry,BufferAttribute,Color} from 'three'
import {Zip,ZipDeflate} from 'three/addons/libs/fflate.module.js'
import {pigment,profiles,defaults} from './brush.js'
import {visible} from './groups.js'
import {tubePositions,tubeIndices} from './scene.js'

// Preserve Stage ordering. Batch equal materials without joining their paths.
export function plan(doc,sides,cutters){
 const groups=new Map(doc.groups.map(g=>[g.id,{name:g.name,parts:new Map()}]))
 let strokes=0,vertices=0,skipped=0
 for(const s of visible(doc)){
  const b=s.brush||defaults
  if(!b.opacity||s.flow?.every(f=>!f))continue
  if(b.material==='Cutout'&&!cutters){skipped++;continue}
  const group=groups.get(s.group)
  const key=[b.material,s.color,b.opacity,b.material==='Glow'?b.glow:0,!!s.flow].join('_')
  if(!group.parts.has(key))group.parts.set(key,[])
  const parts=group.parts.get(key)
  let part=parts.at(-1)
  const n=s.p.length/4*sides
  if(!part||part.vertices+n>64000){
   part={lines:[],vertices:0,brush:b,color:s.color}
   parts.push(part)
  }
  part.lines.push(s);part.vertices+=n
  strokes++;vertices+=n
 }
 return {groups:[...groups.values()].filter(g=>g.parts.size),sides,strokes,skipped,vertices,triangles:2*vertices-4*strokes}
}

// No extra shadow or glow shells. Each stroke is capped and wound outwards.
function mesh(part,sides,glb){
 const {lines,vertices}=part
 const pos=new Float32Array(vertices*3)
 const colors=glb?new Float32Array(vertices*4):null
 const indices=new (vertices>65535?Uint32Array:Uint16Array)((2*vertices-4*lines.length)*3)
 let v=0,k=0
 for(const s of lines){
  const b=s.brush||defaults,n=s.p.length/4
  tubePositions(pos,3*v,s.p,profiles.indexOf(b.profile),s.normal||[0,0,1],sides)
  k=tubeIndices(indices,k,v,n,sides)
  if(colors){
   const shade=pigment(s)
   let c
   for(let i=0;i<n;i++)for(let j=0;j<sides;j++,v++){
    if(!j)c=shade(i)
    c.toArray(colors,4*v);colors[4*v+3]=s.flow?.[i]??1
   }
  }else v+=n*sides
 }
 const geo=new BufferGeometry()
 geo.setAttribute('position',new BufferAttribute(pos,3))
 geo.setIndex(new BufferAttribute(indices,1))
 geo.computeVertexNormals()
 const normals=geo.attributes.normal.array
 for(let i=0;i<normals.length;i+=3){
  if(!normals[i]&&!normals[i+1]&&!normals[i+2])normals[i+1]=1
 }
 geo.computeBoundingBox()
 return {pos,colors,normals,indices,bounds:geo.boundingBox}
}

const encode=text=>new TextEncoder().encode(text)
const rgb=hex=>new Color(hex).convertLinearToSRGB().toArray().map(n=>+n.toFixed(7)).join(' ')
function appearance(part){
 const {brush:b,color}=part
 return {name:b.material+'_'+color.slice(1),lit:b.material==='Shaded',glow:b.material==='Glow'?b.glow/100:0,alpha:b.opacity/100}
}

// Write little-endian glTF chunks as Blob parts. No base64 or full-scene
// intermediate string is needed, even for large tablet sketches.
function binaryWriter(){
 const json={asset:{version:'2.0',generator:'Arcline'},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[]}
 const chunks=[],materials=new Map()
 let bytes=0,primitives
 function accessor(array,type,size,bounds){
  const target=type==='SCALAR'?34963:34962
  const bufferView=json.bufferViews.push({buffer:0,byteOffset:bytes,byteLength:array.byteLength,target})-1
  const componentType=array instanceof Float32Array?5126:array instanceof Uint16Array?5123:5125
  chunks.push(new Blob([array]));bytes+=array.byteLength
  const padding=(4-bytes%4)%4
  if(padding){chunks.push(new Uint8Array(padding));bytes+=padding}
  const a={bufferView,componentType,count:array.length/size,type}
  if(bounds){a.min=bounds.min.toArray();a.max=bounds.max.toArray()}
  return json.accessors.push(a)-1
 }
 function material(part){
  const {name,lit,alpha,glow}=appearance(part)
  const blend=alpha<1||!!part.lines[0].flow
  const key=[name,alpha,glow,blend].join('_')
  if(materials.has(key))return materials.get(key)
  const m={name,pbrMetallicRoughness:{baseColorFactor:[1,1,1,alpha],metallicFactor:0,roughnessFactor:.78}}
  if(blend)m.alphaMode='BLEND'
  if(part.brush.material==='Glow')m.emissiveFactor=new Color(part.color).multiplyScalar(glow).toArray()
  else if(!lit){
   m.extensions={KHR_materials_unlit:{}}
   json.extensionsUsed=['KHR_materials_unlit']
  }
  const i=json.materials.push(m)-1
  materials.set(key,i);return i
 }
 return {
  group(name){
   primitives=[]
   const mesh=json.meshes.push({name,primitives})-1
   json.scenes[0].nodes.push(json.nodes.push({name,mesh})-1)
  },
  add(part,{pos,normals,colors,indices,bounds}){
   const attributes={POSITION:accessor(pos,'VEC3',3,bounds),NORMAL:accessor(normals,'VEC3',3),COLOR_0:accessor(colors,'VEC4',4)}
   primitives.push({attributes,indices:accessor(indices,'SCALAR',1),material:material(part)})
  },
  end(){
   json.buffers=[{byteLength:bytes}]
   const text=encode(JSON.stringify(json)),pad=new Uint8Array((4-text.length%4)%4).fill(32)
   const size=text.length+pad.length
   const header=new Uint32Array([0x46546c67,2,28+size+bytes,size,0x4e4f534a])
   return new Blob([header,text,pad,new Uint32Array([bytes,0x004e4942]),...chunks],{type:'model/gltf-binary'})
  }
 }
}

/*!
fflate 0.8.2 — MIT License
Copyright (c) 2023 Arjun Barrett

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
*/
function objWriter(bundle){
 const chunks=[],materials=new Map()
 let offset=1,text='# Arcline, Y up\n',mtl='',failure,groupId=0
 const zip=bundle?new Zip((err,chunk)=>{if(err)failure=err;else chunks.push(chunk)}):null
 const file=bundle?new ZipDeflate('model.obj',{level:1}):null
 if(bundle){zip.add(file);text+='mtllib model.mtl\n'}
 function flush(final=false){
  if(bundle)file.push(encode(text),final)
  else chunks.push(new Blob([text]))
  text=''
  if(failure)throw failure
 }
 function mat(part,s){
  const {name,lit,alpha,glow}=appearance(part)
  const opacity=alpha*(s.flow?s.flow.reduce((a,b)=>a+b,0)/s.flow.length:1)
  const key=[name,opacity,glow].join('_')
  if(!materials.has(key)){
   const id=name+'_'+(materials.size+1)
   materials.set(key,id)
   mtl+='newmtl '+id+'\nKd '+rgb(s.color)+'\nd '+opacity+'\nillum '+(lit?2:0)+'\n'
   if(lit)mtl+='Ks 0.12 0.12 0.12\nNs 18\n'
   if(glow)mtl+='Ke '+new Color(s.color).multiplyScalar(glow).convertLinearToSRGB().toArray().join(' ')+'\n'
   mtl+='\n'
  }
  return materials.get(key)
 }
 return {
  group(name){
   text+='o '+(++groupId)+'_'+name.replace(/[^\p{L}\p{N}_.-]/gu,'_')+'\n'
  },
  add(part,{pos,normals,indices},sides){
   let color=bundle?'':' '+rgb(part.color)
   let first=0,endVertex=0,lineIndex=0,shade
   for(let i=0;i<pos.length;i+=3){
    if(!bundle&&i===endVertex){
     const s=part.lines[lineIndex++]
     first=i;endVertex+=s.p.length/4*sides*3
     shade=s.tone?pigment(s):null
     if(!shade)color=' '+rgb(s.color)
    }
    if(shade&&(i-first)%(3*sides)===0)color=' '+rgb(shade((i-first)/(3*sides)))
    text+='v '+pos[i]+' '+pos[i+1]+' '+pos[i+2]+color+'\n'
    text+='vn '+normals[i]+' '+normals[i+1]+' '+normals[i+2]+'\n'
    if(text.length>262144)flush()
   }
   let start=0,last
   for(const s of part.lines){
    const end=start+(s.p.length/4*sides*2-4)*3
    if(bundle){
     const id=mat(part,s)
     if(id!==last)text+='usemtl '+id+'\n'
     last=id
    }
    for(let i=start;i<end;i+=3){
     const a=offset+indices[i],b=offset+indices[i+1],c=offset+indices[i+2]
     text+='f '+a+'//'+a+' '+b+'//'+b+' '+c+'//'+c+'\n'
     if(text.length>262144)flush()
    }
    start=end
   }
   offset+=pos.length/3
  },
  end(){
   flush(true)
   if(bundle){
    const materialFile=new ZipDeflate('model.mtl',{level:1})
    zip.add(materialFile);materialFile.push(encode(mtl),true);zip.end()
    if(failure)throw failure
   }
   return new Blob(chunks,{type:bundle?'application/zip':'model/obj'})
  }
 }
}

export async function makeModel(plan,format,progress){
 const glb=format==='glb'
 const writer=glb?binaryWriter():objWriter(format==='zip')
 let done=0,last=performance.now()
 for(const group of plan.groups){
  writer.group(group.name)
  for(const parts of group.parts.values())for(const part of parts){
   writer.add(part,mesh(part,plan.sides,glb),plan.sides)
   done+=part.vertices
   if(performance.now()-last>40){await progress(done/plan.vertices);last=performance.now()}
  }
 }
 return writer.end()
}
