// Clip a projected stroke segment against the capsule swept between two input
// events. The two end disks and the connecting rectangle form a convex union.
function contact(x,y,dx,dy,s,r){
 const length2=dx*dx+dy*dy
 let lo=1,hi=0
 function disk(cx,cy){
  const u=cx-x,v=cy-y
  if(!length2){
   if(u*u+v*v<=r*r){lo=0;hi=1}
   return
  }
  const cross=u*dy-v*dx,det=r*r*length2-cross*cross
  if(det<0)return
  const dot=u*dx+v*dy,root=Math.sqrt(det)
  lo=Math.min(lo,(dot-root)/length2)
  hi=Math.max(hi,(dot+root)/length2)
 }
 disk(s.x,s.y)
 if(s.length){
  disk(s.endX,s.endY)
  let a=0,b=1
  function clip(start,delta,min,max){
   if(Math.abs(delta)<1e-10)return start>=min&&start<=max
   const t=(min-start)/delta,u=(max-start)/delta
   a=Math.max(a,Math.min(t,u));b=Math.min(b,Math.max(t,u))
   return a<=b
  }
  const u=x-s.x,v=y-s.y
  if(clip(u*s.cos+v*s.sin,dx*s.cos+dy*s.sin,0,s.length)&&
     clip(v*s.cos-u*s.sin,dy*s.cos-dx*s.sin,-r,r)){
   lo=Math.min(lo,a);hi=Math.max(hi,b)
  }
 }
 lo=Math.max(0,lo);hi=Math.min(1,hi)
 if(hi>lo)return [lo,hi]
}

// Store disjoint cut ranges in original sample coordinates. Repeated passes
// never resample a previous cut or mutate a stroke in the undo history.
function include(cuts,a,b){
 if(b-a<1e-8)return false
 let i=0
 while(i<cuts.length&&cuts[i][1]<a)i++
 if(i<cuts.length&&cuts[i][0]<=a&&cuts[i][1]>=b)return false
 let j=i
 while(j<cuts.length&&cuts[j][0]<=b){
  a=Math.min(a,cuts[j][0]);b=Math.max(b,cuts[j][1]);j++
 }
 cuts.splice(i,j-i,[a,b])
 return true
}
function fragments(stroke,cuts){
 const pieces=[],{p,flow}=stroke
 function keep(a,b){
  if(b-a<1e-6)return
  const piece={...stroke,p:[]}
  if(stroke.tone)piece.tone=[]
  if(flow)piece.flow=[]
  function append(t){
   const i=Math.floor(t),j=Math.min(i+1,p.length/4-1),f=t-i
   for(let k=0;k<4;k++)piece.p.push(p[i*4+k]*(1-f)+p[j*4+k]*f)
   if(stroke.tone)piece.tone.push(stroke.tone[i]*(1-f)+stroke.tone[j]*f)
   if(flow)piece.flow.push(flow[i]*(1-f)+flow[j]*f)
  }
  append(a)
  for(let i=Math.floor(a)+1;i<b;i++)append(i)
  append(b)
  pieces.push(piece)
 }
 let start=0
 for(const [a,b] of cuts){keep(start,a);start=b}
 keep(start,p.length/4-1)
 return pieces
}

export function eraser(lines,{radius,vacuum,flat,near,far,shield}){
 const changed=new Map()
 let prev
 function sweep(endX,endY){
  const {x,y}=prev||{x:endX,y:endY}
  prev={x:endX,y:endY}
  const length=Math.hypot(endX-x,endY-y)
  const s={x,y,endX,endY,length,cos:(endX-x)/(length||1),sin:(endY-y)/(length||1)}
  const l=Math.min(x,endX)-radius,r=Math.max(x,endX)+radius
  const t=Math.min(y,endY)-radius,b=Math.max(y,endY)+radius
  let dirty=false
  for(const line of lines){
   if(line.removed||line.left>r||line.right<l||line.top>b||line.bottom<t)continue
   const p=line.screen
   for(let i=4;i<p.length;i+=4){
    const ax=p[i-4],ay=p[i-3],bx=p[i],by=p[i+1],z0=p[i-2],z1=p[i+2]
    if(z0<near||z1<near||Math.min(z0,z1)>far)continue
    const width=vacuum?Math.max(p[i-1],p[i+3]):0
    if(Math.max(ax,bx)+width<l||Math.min(ax,bx)-width>r||Math.max(ay,by)+width<t||Math.min(ay,by)-width>b)continue
    const dx=bx-ax,dy=by-ay
    const range=contact(ax,ay,dx,dy,s,radius+width)
    if(!range)continue
    const [start,end]=range
    // Perspective projection is linear in reciprocal depth.
    const world=u=>flat?u:u*z0/((1-u)*z1+u*z0)
    const n=shield?Math.min(512,Math.max(1,Math.ceil((end-start)*Math.hypot(dx,dy)/3))):1
    for(let k=0;k<n;k++){
     const a=start+(end-start)*k/n,c=start+(end-start)*(k+1)/n,u=(a+c)*.5
     const z=z0+(z1-z0)*world(u)
     if(z>far||shield?.(ax+u*dx,ay+u*dy,z))continue
     if(vacuum){line.removed=true;break}
     const index=i/4-1
     if(include(line.cuts??=[],index+world(a),index+world(c))){
      line.pieces=null;dirty=true;changed.set(line.stroke,line)
     }
    }
    if(line.removed){dirty=true;changed.set(line.stroke,line);break}
   }
  }
  return dirty
 }
 function result(strokes){
  const output=[]
  for(const stroke of strokes){
   const line=changed.get(stroke)
   if(!line)output.push(stroke)
   else if(!line.removed){
    line.pieces??=fragments(stroke,line.cuts)
    for(const piece of line.pieces)output.push(piece)
   }
  }
  return output
 }
 return {sweep,result,get changed(){return changed.size>0}}
}
