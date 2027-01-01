// Contiguous buffers owned by JS. Input xyzw (w = world radius), output XYZ rings.
// Project the previous normal onto the new tangent plane to avoid frame flips.
export function tube(base: usize, out: usize, n: i32, sides: i32, profile:i32, nx:f32, ny:f32, nz:f32): void {
  let a:f32=0,b:f32=1,c:f32=0;
  for(let i=0;i<n;i++){
    const p=base+16*i, l=i==0?p:p-16, r=i==n-1?p:p+16;
    let x=load<f32>(r)-load<f32>(l),y=load<f32>(r+4)-load<f32>(l+4),z=load<f32>(r+8)-load<f32>(l+8);
    let len=Mathf.sqrt(x*x+y*y+z*z);
    if(len<0.000001){x=0;y=0;z=1;len=1}
    x/=len;y/=len;z/=len;
    // Orient the broad face towards the drawing camera, then transport it along the path.
    if(i==0 && profile>=1 && profile<=3){
      a=ny*z-nz*y;b=nz*x-nx*z;c=nx*y-ny*x;
      if(a*a+b*b+c*c<.0001){a=0;b=1;c=0}
    }
    let d=a*x+b*y+c*z;
    if(Mathf.abs(d)>.999){a=0;b=0;c=0;if(Mathf.abs(x)<.8)a=1;else b=1;d=a*x+b*y}
    a-=d*x;b-=d*y;c-=d*z;
    let k=Mathf.sqrt(a*a+b*b+c*c);a/=k;b/=k;c/=k;
    const u=y*c-z*b,v=z*a-x*c,w=x*b-y*a;
    let radius=load<f32>(p+12);
    if(profile==4 && n>2){
      const progress=f32(i)/f32(n-1);
      radius*=.07+.93*Mathf.min(1,Mathf.min(progress*5,(1-progress)*3));
    }
    for(let j=0;j<sides;j++){
      const angle:f32=6.28318530718*f32(j)/f32(sides);
      let s=radius*Mathf.sin(angle),t=radius*Mathf.cos(angle);
      if(profile==1)s*=.46;
      if(profile==2){
        const k=radius/Mathf.max(Mathf.abs(s),Mathf.abs(t));
        s*=.32*k;t*=k;
        const wide=t;
        t=.8660254*wide-.5*s;s=.5*wide+.8660254*s;
      }
      if(profile==3)s*=.065;
      store<f32>(out,load<f32>(p)+a*t+u*s);
      store<f32>(out+4,load<f32>(p+4)+b*t+v*s);
      store<f32>(out+8,load<f32>(p+8)+c*t+w*s);
      out+=12;
    }
  }
}

// Screen-space brush on projected (x,y,world-units-per-pixel) samples.
// Comb reads both original neighbors even though the buffer is updated in place.
export function deform(base:usize,n:i32,mode:i32,x:f64,y:f64,dx:f64,dy:f64,
                       radius:f64,inner:f64,strength:f64):bool {
  let changed=false, lastX:f64=0,lastY:f64=0;
  const travel=Math.sqrt(dx*dx+dy*dy);
  for(let i=0;i<n;i++){
    const p=base+24*i,px=load<f64>(p),py=load<f64>(p+8);
    const u=x-px,v=y-py,d2=u*u+v*v;
    if(d2<radius*radius && load<f64>(p+16)>0){
      const t=Math.max(0.,(Math.sqrt(d2)-inner)/Math.max(.00001,radius-inner));
      const w=strength*(1.-t*t*(3.-2.*t));
      let mx=dx*w,my=dy*w;
      if(mode==1){
        const pull=1.-Math.exp(-2.*travel*w/radius);
        mx=u*pull;my=v*pull;
      }else if(mode==2){
        if(i==0||i==n-1||load<f64>(p-8)<=0||load<f64>(p+40)<=0){
          lastX=px;lastY=py;continue;
        }
        const blend=.5*(1.-Math.exp(-travel*w*.4));
        mx=((lastX+load<f64>(p+24))*.5-px)*blend;
        my=((lastY+load<f64>(p+32))*.5-py)*blend;
      }
      if(Math.abs(mx)+Math.abs(my)>1e-8){
        store<f64>(p,px+mx);store<f64>(p+8,py+my);
        changed=true;
      }
    }
    lastX=px;lastY=py;
  }
  return changed;
}

// Six f64 channels per point (xyz, radius, flow, tone), followed by one keep
// flag per point. Splitting within short spans bounds recursion and retains
// intermediate handles for subsequent Liquify edits even on straight lines.
function simplifySpan(base:usize, flags:usize, a:i32, b:i32, strength:f64):void {
  if(b-a<2)return;
  const left=base+48*a, right=base+48*b;
  const dx=load<f64>(right)-load<f64>(left);
  const dy=load<f64>(right+8)-load<f64>(left+8);
  const dz=load<f64>(right+16)-load<f64>(left+16);
  const len=dx*dx+dy*dy+dz*dz;
  let worst:f64=1, split:i32=0, previous:f64=0;
  for(let i=a+1;i<b;i++){
    const p=base+48*i;
    const x=load<f64>(p)-load<f64>(left);
    const y=load<f64>(p+8)-load<f64>(left+8);
    const z=load<f64>(p+16)-load<f64>(left+16);
    const t=len>0?(dx*x+dy*y+dz*z)/len:f64(i-a)/f64(b-a);
    if(t<previous||t>1){split=i;break;}
    previous=t;
    const u=x-dx*t,v=y-dy*t,w=z-dz*t;
    const r=load<f64>(p+24);
    const limit=r*strength*strength*.85;
    let score=(u*u+v*v+w*w)/(limit*limit);
    for(let k=24;k<=40;k+=8){
      const diff=load<f64>(p+k)-((1-t)*load<f64>(left+k)+t*load<f64>(right+k));
      const tolerance=strength*(k==24?r*.2:.08);
      score=Math.max(score,diff*diff/(tolerance*tolerance));
    }
    if(score>worst){worst=score;split=i;}
  }
  if(split){
    store<u8>(flags+split,1);
    simplifySpan(base,flags,a,split,strength);
    simplifySpan(base,flags,split,b,strength);
  }
}

export function lighten(base:usize,n:i32,strength:f64):void {
  const flags=base+48*n;
  memory.fill(flags,0,n);
  store<u8>(flags,1);
  store<u8>(flags+n-1,1);
  // Pin global extrema so that each centerline keeps its exact 3D bounds.
  for(let k=0;k<24;k+=8){
    let lo=0,hi=0;
    for(let i=1;i<n;i++){
      const v=load<f64>(base+48*i+k);
      if(v<load<f64>(base+48*lo+k))lo=i;
      if(v>load<f64>(base+48*hi+k))hi=i;
    }
    store<u8>(flags+lo,1);
    store<u8>(flags+hi,1);
  }
  const span=2+i32(strength*30);
  let start=0;
  for(let i=1;i<n;i++){
    if(i-start<span&&!load<u8>(flags+i))continue;
    store<u8>(flags+i,1);
    simplifySpan(base,flags,start,i,strength);
    start=i;
  }
}
