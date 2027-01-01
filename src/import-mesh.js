import * as T from 'three'

// Bake static geometry only. No material libraries, image URLs or external
// buffers are requested from the network. All limits apply before expansion.
export const maxFaces=120000,maxModels=4
function valid(ok,msg='Invalid or unsupported mesh data.'){
 if(!ok)throw Error(msg)
}
function pack(bytes){
 let text=''
 for(let i=0;i<bytes.length;i+=24576)text+=btoa(String.fromCharCode(...bytes.subarray(i,i+24576)))
 return text
}
export function unpack(text){
 const raw=atob(text),bytes=new Uint8Array(raw.length)
 for(let i=0;i<raw.length;i++)bytes[i]=raw.charCodeAt(i)
 return bytes
}
export function validateModels(models,check){
 check(Array.isArray(models)&&models.length<=maxModels)
 let total=0
 return models.map(m=>{
  check(m&&typeof m.name==='string'&&m.name.trim()&&m.name.length<=80)
  const {name,mesh,mode,matrix,opacity}=m
  check(['trace','view','hidden'].includes(mode)&&Number.isInteger(opacity)&&opacity>=0&&opacity<=100)
  check(Array.isArray(matrix)&&matrix.length===16&&matrix.every(v=>Number.isFinite(v)&&Math.abs(v)<1e7)&&matrix[3]===0&&matrix[7]===0&&matrix[11]===0&&matrix[15]===1&&new T.Matrix4().fromArray(matrix).determinant()>0)
  check(mesh&&Number.isInteger(mesh.faces)&&mesh.faces>0&&(total+=mesh.faces)<=maxFaces)
  const {faces,size,positions,colors}=mesh
  check(Number.isFinite(size)&&size>0&&size<1e10)
  check(typeof positions==='string'&&positions.length===48*faces&&typeof colors==='string'&&colors.length===12*faces)
  try{
   const p=new Float32Array(unpack(positions).buffer)
   check(p.length===faces*9&&p.every(v=>Number.isFinite(v)&&Math.abs(v)<=.501)&&unpack(colors).length===faces*9)
  }catch{check(false)}
  return {name,mode,matrix,opacity,mesh:{faces,size,positions,colors}}
 })
}

const neutral=[.58,.65,.73]
function obj(text,emit){
 const points=[]
 for(const raw of text.split('\n')){
  const line=raw.split('#',1)[0].trim()
  if(!/^(v|f)\s/.test(line))continue
  valid(line.length<65536)
  const [type,...args]=line.split(/\s+/)
  if(type==='v'){
   valid(points.length<500000&&args.length>=3)
   const pos=new T.Vector3().fromArray(args.slice(0,3).map(Number))
   const rgb=args.length>=6?new T.Color().fromArray(args.slice(3,6).map(Number)).convertSRGBToLinear().toArray():neutral
   points.push({pos,rgb})
  }else{
   valid(args.length>=3&&args.length<=512,'Use OBJ polygons with 3–512 corners.')
   const face=args.map(token=>{
    const i=Number(token.split('/',1)[0])
    valid(Number.isInteger(i)&&i!==0&&i<=points.length&&i>=-points.length,'Invalid OBJ face index.')
    return points[i<0?points.length+i:i-1]
   })
   if(face.length===3){emit(...face);continue}
   // Project onto the dominant plane for ear clipping of concave polygons.
   const n=new T.Vector3(),v=new T.Vector3()
   face.forEach(({pos},i)=>n.add(v.crossVectors(pos,face[(i+1)%face.length].pos)))
   const major=[Math.abs(n.x),Math.abs(n.y),Math.abs(n.z)]
   const k=major.indexOf(Math.max(...major))
   const polygon=face.map(({pos})=>new T.Vector2(pos.getComponent((k+1)%3),pos.getComponent((k+2)%3)))
   const flip=T.ShapeUtils.isClockWise(polygon)
   for(const [a,b,c] of T.ShapeUtils.triangulateShape(polygon,[]))emit(face[a],face[flip?c:b],face[flip?b:c])
  }
 }
}

// Static GLB 2.0. Traverse the active scene, respecting node transforms,
// byte strides, index widths, vertex colors and base color factors.
function glb(buffer,emit){
 const v=new DataView(buffer),word=i=>v.getUint32(i,true)
 valid(v.byteLength>=28&&word(0)===0x46546c67&&word(4)===2&&word(8)===v.byteLength&&word(16)===0x4e4f534a,'Choose a GLB 2.0 file.')
 const end=20+word(12),bin=end+8
 valid(bin<=v.byteLength&&word(end+4)===0x004e4942&&bin+word(end)<=v.byteLength)
 const g=JSON.parse(new TextDecoder().decode(new Uint8Array(buffer,20,end-20)))
 valid(g.asset?.version==='2.0'&&g.buffers?.length===1&&!g.buffers[0].uri,'Use a self-contained GLB 2.0 model.')
 const access=id=>{
  const a=g.accessors?.[id],b=g.bufferViews?.[a?.bufferView]
  valid(a&&b&&b.buffer===0&&!a.sparse&&!b.extensions?.EXT_meshopt_compression,'Use uncompressed mesh data without sparse accessors.')
  const spec={5120:[1,'getInt8'],5121:[1,'getUint8'],5122:[2,'getInt16'],5123:[2,'getUint16'],5125:[4,'getUint32'],5126:[4,'getFloat32']}[a.componentType]
  const lanes={VEC3:3,VEC4:4,SCALAR:1}[a.type]
  valid(spec&&lanes&&Number.isInteger(a.count)&&a.count>0)
  const [bytes,method]=spec,stride=b.byteStride??bytes*lanes,off=a.byteOffset??0,start=b.byteOffset??0
  valid([stride,off,start,b.byteLength].every(x=>Number.isSafeInteger(x)&&x>=0)&&stride>=bytes*lanes&&off+stride*(a.count-1)+bytes*lanes<=b.byteLength&&start+b.byteLength<=word(end))
  const signed=[5120,5122].includes(a.componentType)
  const div=a.normalized?2**(bytes*8-(signed?1:0))-1:1
  return {count:a.count,lanes,type:a.componentType,get(i,j=0){
   valid(Number.isInteger(i)&&i>=0&&i<a.count)
   const x=v[method](bin+start+off+i*stride+j*bytes,true)/div
   return a.normalized?Math.max(-1,x):x
  }}
 }
 function primitive(p,matrix){
  const mode=p.mode??4
  if(mode<4)return
  valid([4,5,6].includes(mode)&&!p.extensions?.KHR_draco_mesh_compression,'Export uncompressed GLB triangles without Draco.')
  const pos=access(p.attributes.POSITION),idx=p.indices!=null?access(p.indices):null
  const color=p.attributes.COLOR_0!=null?access(p.attributes.COLOR_0):null
  valid(pos.lanes===3&&(!color||color.lanes>=3)&&(!idx||idx.lanes===1&&[5121,5123,5125].includes(idx.type)))
  const factor=g.materials?.[p.material]?.pbrMetallicRoughness?.baseColorFactor||[1,1,1]
  function vertex(j){
   const i=idx?idx.get(j):j
   const pt=new T.Vector3(pos.get(i),pos.get(i,1),pos.get(i,2)).applyMatrix4(matrix)
   return {pos:pt,rgb:[0,1,2].map(k=>factor[k]*(color?color.get(i,k):1))}
  }
  const count=idx?.count??pos.count
  valid(count>=3&&(mode!==4||count%3===0))
  for(let i=2;i<count;i+=mode===4?3:1){
   const flip=mode===5&&i%2
   emit(vertex(mode===6?0:flip?i-1:i-2),vertex(flip?i-2:i-1),vertex(i))
  }
 }
 const seen=new Set()
 function visit(index,parent,level){
  const node=g.nodes?.[index]
  valid(node&&level<128&&!seen.has(index)&&seen.size<20000)
  seen.add(index)
  valid(node.skin==null&&!node.extensions?.EXT_mesh_gpu_instancing,'Bake skinned or instanced meshes before importing.')
  const local=new T.Matrix4()
  if(node.matrix)local.fromArray(node.matrix)
  else local.compose(new T.Vector3(...(node.translation||[0,0,0])),new T.Quaternion(...(node.rotation||[0,0,0,1])),new T.Vector3(...(node.scale||[1,1,1])))
  const matrix=parent.clone().multiply(local)
  if(node.mesh!=null)for(const p of g.meshes[node.mesh].primitives)primitive(p,matrix)
  for(const child of node.children||[])visit(child,matrix,level+1)
 }
 for(const i of g.scenes?.[g.scene??0]?.nodes||[])visit(i,new T.Matrix4(),0)
}

export async function importMesh(file,remaining){
 valid(file.size>0&&file.size<=32*1024*1024,'Choose a nonempty OBJ or GLB file up to 32 MB.')
 const positions=new Float64Array(remaining*9),colors=new Uint8Array(remaining*9)
 const box=new T.Box3()
 let offset=0
 function emit(a,b,c){
  valid(offset<positions.length,'This sketch supports 120,000 triangles in total. Simplify the model first.')
  for(const {pos,rgb} of [a,b,c]){
   valid([pos.x,pos.y,pos.z,...rgb].every(Number.isFinite))
   pos.toArray(positions,offset);box.expandByPoint(pos)
   for(const channel of rgb)colors[offset++]=Math.round(255*T.MathUtils.clamp(channel,0,1))
  }
 }
 try{
  if(/\.obj$/i.test(file.name))obj(await file.text(),emit)
  else if(/\.glb$/i.test(file.name))glb(await file.arrayBuffer(),emit)
  else throw Error('Choose an OBJ or GLB file.')
 }catch(err){
  if(err instanceof TypeError||err instanceof SyntaxError||err instanceof RangeError)throw Error('Invalid model. Check the original file.')
  throw err
 }
 const size=Math.max(...box.getSize(new T.Vector3()).toArray())
 valid(offset&&Number.isFinite(size)&&size>0&&size<1e10,'No usable triangle surfaces found.')
 const center=box.getCenter(new T.Vector3()).toArray(),normalized=new Float32Array(offset)
 for(let i=0;i<offset;i++){
  normalized[i]=(positions[i]-center[i%3])/size
  valid(Math.abs(normalized[i])<=.501,'Center the model closer to its origin before importing.')
 }
 return {name:file.name.trim().slice(0,80)||'Model',mode:'trace',opacity:85,
  mesh:{size,faces:offset/9,positions:pack(new Uint8Array(normalized.buffer)),colors:pack(colors.subarray(0,offset))}}
}
