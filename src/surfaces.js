import {Vector3,Quaternion,Matrix4,BufferGeometry,Float32BufferAttribute,BoxGeometry,CylinderGeometry,ConeGeometry,SphereGeometry,PlaneGeometry} from 'three'

const V=Vector3
export const shapes=['Cube','Pyramid','Sphere','Tube']
export function primitive(kind,size){
 return {kind,size,segments:{Cube:4,Pyramid:4,Sphere:32,Tube:24}[kind],matrix:new Matrix4().toArray()}
}

// Equal distances along a polyline keep the surface independent of input rate.
function resample(points,count){
 const lengths=[0]
 for(let i=1;i<points.length;i++)lengths.push(lengths[i-1]+points[i].distanceTo(points[i-1]))
 const total=lengths.at(-1)
 if(!(total>1e-6))throw Error('Use a longer stroke.')
 let i=1
 return Array.from({length:count},(_,j)=>{
  const d=total*j/(count-1)
  while(i<points.length-1&&lengths[i]<d)i++
  return points[i-1].clone().lerp(points[i],(d-lengths[i-1])/(lengths[i]-lengths[i-1]||1))
 })
}
function mesh(pos,uv,ids){
 const g=new BufferGeometry()
 g.setAttribute('position',new Float32BufferAttribute(pos,3))
 g.setAttribute('uv',new Float32BufferAttribute(uv,2))
 g.setIndex(ids)
 return g
}
function grid(rows){
 const pos=[],uv=[],ids=[],cols=rows[0].length
 rows.forEach((row,j)=>row.forEach((v,i)=>{
  const k=j*cols+i
  pos.push(v.x,v.y,v.z);uv.push(i/(cols-1),j/(rows.length-1))
  if(i&&j)ids.push(k-cols-1,k-cols,k,k-cols-1,k,k-1)
 }))
 return {pos,uv,ids}
}

export function geometryFor(g){
 const geo=baseGeometry(g)
 return g.pose?geo.applyMatrix4(new Matrix4().fromArray(g.pose)):geo
}
function baseGeometry(g){
 if(g.pos)return mesh(g.pos,g.uv,g.ids)
 if(g.matrix){
  const n=g.segments,s=g.size,r=s/2
  let geo
  switch(g.kind){
   case 'Cube':geo=new BoxGeometry(s,s,s,n,n,n);break
   case 'Sphere':geo=new SphereGeometry(r,n,Math.max(3,Math.ceil(n/2)));break
   case 'Tube':geo=new CylinderGeometry(r,r,s,n,12,true);break
   case 'Pyramid':geo=new ConeGeometry(r,s,n,12,false,Math.PI/4);break
  }
  return geo.applyMatrix4(new Matrix4().fromArray(g.matrix))
 }
 // Original sketches store planes and spheres as a pose, curves as a profile.
 const q=new Quaternion().fromArray(g.q)
 if(g.kind==='Curve'){
  const offset=new V(0,0,g.h*.4).applyQuaternion(q)
  const pos=[],uv=[],ids=[]
  g.points.forEach((p,i)=>{
   const v=new V(...p),k=i*2,u=i/(g.points.length-1)
   pos.push(...v.clone().sub(offset).toArray(),...v.add(offset).toArray())
   uv.push(u,0,u,1)
   if(i)ids.push(k-2,k-1,k,k,k-1,k+1)
  })
  return mesh(pos,uv,ids)
 }
 const geo=g.kind==='Sphere'?new SphereGeometry(Math.min(g.w,g.h)*.42,64,40):new PlaneGeometry(g.w,g.h)
 return geo.applyQuaternion(q).translate(...g.center)
}

export function loft(strokes,tension){
 const rails=[]
 for(const s of strokes){
  const line=[]
  for(let i=0;i<s.p.length;i+=4)line.push(new V().fromArray(s.p,i))
  const rail=resample(line,65),prev=rails.at(-1)
  if(prev){
   // Compare whole rails, including closed strokes with coincident endpoints.
   const cost=r=>prev.reduce((d,v,j)=>d+v.distanceToSquared(r[j]),0)
   const reverse=rail.slice().reverse()
   if(cost(reverse)<cost(rail))rail.reverse()
   if(cost(rail)<1e-10)throw Error('Choose a different stroke. These rails overlap.')
  }
  rails.push(rail)
 }
 const rows=[],steps=Math.max(4,Math.min(24,Math.floor(160/(rails.length-1))))
 for(let r=0;r<rails.length-1;r++){
  const a=rails[r],b=rails[r+1],before=rails[r-1]||a,after=rails[r+2]||b
  for(let j=0;j<steps;j++){
   const t=j/steps,s=1-t
   rows.push(a.map((p,i)=>{
    const start=b[i].clone().sub(before[i]).multiplyScalar(.5)
    const end=after[i].clone().sub(a[i]).multiplyScalar(.5)
    const smooth=p.clone().multiplyScalar(s*s*(1+2*t)).addScaledVector(b[i],t*t*(3-2*t))
     .addScaledVector(start,s*s*t).addScaledVector(end,-s*t*t)
    // With only two rails, soften differences in curvature across the span.
    if(rails.length===2&&i>0&&i<a.length-1){
     const k=Math.min(8,i,a.length-1-i)
     const delta=a[i-k].clone().lerp(b[i-k],t).add(a[i+k].clone().lerp(b[i+k],t)).multiplyScalar(.5)
     smooth.lerp(delta,3*s*t)
    }
    return p.clone().lerp(b[i],t).lerp(smooth,tension)
   }))
  }
 }
 rows.push(rails.at(-1))
 return {kind:'Loft',...grid(rows)}
}

// Provide enough cross-sections to bend a flat quad or sparsely segmented solid.
// Shared edge midpoints prevent cracks. UV seams stay independent.
export function bendBase(guide,camera,vertical){
 let pos,uv,ids
 if(guide.kind==='Curve'){
  const rail=resample(guide.points.map(p=>new V(...p)),129)
  const offset=new V(0,0,guide.h*.4).applyQuaternion(new Quaternion().fromArray(guide.q))
  ;({pos,uv,ids}=grid(Array.from({length:33},(_,i)=>rail.map(p=>p.clone().addScaledVector(offset,i/16-1)))))
  if(guide.pose){
   const matrix=new Matrix4().fromArray(guide.pose),p=new V()
   for(let i=0;i<pos.length;i+=3)p.fromArray(pos,i).applyMatrix4(matrix).toArray(pos,i)
  }
 }else{
  const geo=geometryFor(guide)
  pos=Array.from(geo.attributes.position.array)
  uv=Array.from(geo.attributes.uv.array)
  ids=Array.from(geo.index.array)
  geo.dispose()
  while(ids.length<3600){
   const edges=new Map(),next=[]
   function mid(a,b){
    const key=Math.min(a,b)*100000+Math.max(a,b)
    if(edges.has(key))return edges.get(key)
    const n=pos.length/3
    for(let i=0;i<3;i++)pos.push((pos[a*3+i]+pos[b*3+i])/2)
    for(let i=0;i<2;i++)uv.push((uv[a*2+i]+uv[b*2+i])/2)
    edges.set(key,n);return n
   }
   for(let i=0;i<ids.length;i+=3){
    const a=ids[i],b=ids[i+1],c=ids[i+2],x=mid(a,b),y=mid(b,c),z=mid(c,a)
    next.push(a,x,z,x,b,y,z,y,c,x,y,z)
   }
   ids=next
  }
 }
 const axis=(vertical?new V(0,-1,0):new V(1,0,0)).applyQuaternion(camera.quaternion)
 const normal=new V(0,0,1).applyQuaternion(camera.quaternion)
 const distances=[],pt=new V()
 let min=Infinity,max=-Infinity
 for(let i=0;i<pos.length;i+=3){
  const d=pt.fromArray(pos,i).dot(axis)
  min=Math.min(min,d);max=Math.max(max,d);distances.push(d)
 }
 if(max-min<1e-5)throw Error('Orbit to see the surface, then try Bend again.')
 return {sheet:{kind:'Bend',pos,uv,ids},normal,weights:distances.map(d=>(d-min)/(max-min))}
}

export function bend(base,path,strength){
 const line=resample(path.map(p=>new V(...p)),129)
 const chord=line.at(-1).clone().sub(line[0])
 if(chord.length()<1e-5)throw Error('Draw an open arc with distinct endpoints.')
 const side=base.normal.clone().cross(chord).normalize()
 const start=line[0].clone()
 const heights=line.map(p=>p.sub(start).dot(side))
 const pos=base.sheet.pos.slice(),n=base.normal
 base.weights.forEach((t,i)=>{
  const f=t*128,j=Math.min(127,Math.floor(f))
  const h=(heights[j]+(heights[j+1]-heights[j])*(f-j))*strength
  pos[i*3]+=n.x*h;pos[i*3+1]+=n.y*h;pos[i*3+2]+=n.z*h
 })
 return {...base.sheet,pos}
}
