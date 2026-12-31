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
