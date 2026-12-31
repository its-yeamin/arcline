// Contiguous buffers owned by JS. Input xyzw (w = world radius), output XYZ rings.
// Project the previous normal onto the new tangent plane to avoid frame flips.
export function tube(base: usize, out: usize, n: i32, sides: i32): void {
  let a:f32=0,b:f32=1,c:f32=0;
  for(let i=0;i<n;i++){
    const p=base+16*i, l=i==0?p:p-16, r=i==n-1?p:p+16;
    let x=load<f32>(r)-load<f32>(l),y=load<f32>(r+4)-load<f32>(l+4),z=load<f32>(r+8)-load<f32>(l+8);
    let len=Mathf.sqrt(x*x+y*y+z*z);
    if(len<0.000001){x=0;y=0;z=1;len=1}
    x/=len;y/=len;z/=len;
    let d=a*x+b*y+c*z;
    if(Mathf.abs(d)>.999){a=0;b=0;c=0;if(Mathf.abs(x)<.8)a=1;else b=1;d=a*x+b*y}
    a-=d*x;b-=d*y;c-=d*z;
    let k=Mathf.sqrt(a*a+b*b+c*c);a/=k;b/=k;c/=k;
    const u=y*c-z*b,v=z*a-x*c,w=x*b-y*a;
    let radius=load<f32>(p+12);
    for(let j=0;j<sides;j++){
      const angle:f32=6.28318530718*f32(j)/f32(sides);
      const s=radius*Mathf.sin(angle),t=radius*Mathf.cos(angle);
      store<f32>(out,load<f32>(p)+a*t+u*s);
      store<f32>(out+4,load<f32>(p+4)+b*t+v*s);
      store<f32>(out+8,load<f32>(p+8)+c*t+w*s);
      out+=12;
    }
  }
}
