var Es=n=>document.getElementById(n),fl=n=>Math.max(0,Math.min(1,n));function yp(n,e=0){let[t,i,r]=n.slice(1).match(/../g).map(l=>parseInt(l,16)/255),s=Math.max(t,i,r),o=s-Math.min(t,i,r);return[o?((s===t?(i-r)/o:s===i?(r-t)/o+2:(t-i)/o+4)*60+360)%360:e,s?o/s:0,s]}function vh(n,e,t){return"#"+[5,3,1].map(i=>{let r=(i+n/60)%6;return Math.round(255*t*(1-e*Math.max(0,Math.min(r,4-r,1)))).toString(16).padStart(2,"0")}).join("")}function dl(n,e){let t=0,i=0,r=1,s=null,o,a=n.getContext("2d"),l=(g,x,m)=>{a.beginPath(),a.arc(g,x,m,0,Math.PI*2)},c=(g,x)=>{l(g,x,7),a.lineWidth=4,a.strokeStyle="#17273f",a.stroke(),a.lineWidth=2,a.strokeStyle="#fff",a.stroke()};function u(){a.setTransform(2,0,0,2,256,256),a.clearRect(-128,-128,256,256);let g=a.createConicGradient(-Math.PI/2,0,0);for(let _=0;_<=6;_++)g.addColorStop(_/6,"hsl("+_*60+" 100% 50%)");l(0,0,110),a.lineWidth=26,a.strokeStyle=g,a.stroke();let x=a.createLinearGradient(-64,0,64,0),m=a.createLinearGradient(0,-64,0,64);x.addColorStop(0,"white"),x.addColorStop(1,vh(t,1,1)),m.addColorStop(0,"transparent"),m.addColorStop(1,"black");for(let _ of[x,m])a.fillStyle=_,a.fillRect(-64,-64,128,128);let d=t*Math.PI/180;c(110*Math.sin(d),-110*Math.cos(d)),c(i*128-64,64-r*128)}function h(g){o=vh(t,i,r),u(),e(o,g)}function f(g){let x=n.getBoundingClientRect();return[(g.clientX-x.left)*256/x.width-128,(g.clientY-x.top)*256/x.height-128]}function p(g,x=!1){if(g.pointerId!==s?.id)return;let[m,d]=f(g);s.ring?t=(Math.atan2(m,-d)*180/Math.PI+360)%360:(i=fl(m/128+.5),r=fl(.5-d/128)),h(x)}return n.onpointerdown=g=>{if(s||g.button)return;let[x,m]=f(g),d=Math.hypot(x,m)>92;!d&&Math.max(Math.abs(x),Math.abs(m))>70||(n.setPointerCapture(g.pointerId),s={id:g.pointerId,ring:d,start:[t,i,r]},p(g))},n.onpointermove=g=>p(g),n.onpointerup=g=>{g.pointerId===s?.id&&(p(g,!0),s=null)},n.onlostpointercapture=n.onpointercancel=g=>{s?.id===g.pointerId&&([t,i,r]=s.start,s=null,h(!0))},g=>{!g||o===g||(o=g,[t,i,r]=yp(g,t),u())}}function vp(n,e,t,i){let r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{if(s.button||r)return;n.setPointerCapture(s.pointerId);let[o,a,l]=yp(e());r={id:s.pointerId,h:o,s:a,v:l,x:s.clientX,y:s.clientY,original:e(),start:performance.now()}},n.onpointermove=s=>{if(s.pointerId!==r?.id)return;let{h:o,s:a,v:l,x:c,y:u,start:h}=r;performance.now()-h<300||Math.hypot(s.clientX-c,s.clientY-u)<3&&!r.color||(r.color=vh(o,fl(a+(s.clientX-c)/150),fl(l+(u-s.clientY)/150)),t(r.color,!1))},n.onpointerup=s=>{if(s.pointerId!==r?.id)return;let o=r.color;r=null,o?t(o,!0):i()},n.onlostpointercapture=n.onpointercancel=s=>{if(r?.id===s.pointerId){let o=r.original;r=null,t(o,!1)}},n.onclick=s=>{s.detail||i()}}function pl(n,e,t,i,r,s,o=""){let a=Es("sampleLens"),l=Es("lensZoom"),c=l.getContext("2d");a.hidden=!1,a.style.left=Math.max(4,Math.min(innerWidth-a.offsetWidth-4,n-a.offsetWidth/2))+"px",a.style.top=(e>a.offsetHeight+35?e-a.offsetHeight-28:e+32)+"px",c.clearRect(0,0,180,180),c.imageSmoothingEnabled=!1,c.drawImage(t,Math.floor(i)-11,Math.floor(r)-11,23,23,0,0,180,180),c.lineWidth=5,c.strokeStyle="#142332",c.strokeRect(85,85,10,10),c.lineWidth=2,c.strokeStyle="white",c.strokeRect(85,85,10,10),Es("sampleChip").style.background=s||"transparent",Es("sampleHex").textContent=s?.toUpperCase()||"No ink",Es("sampleDetails").textContent=o}function Yr(){Es("sampleLens").hidden=!0}var Qp=0,lf=1,em=2;var cf=1,tm=2,Bi=3,Hn=0,yn=1,zt=2,rr=0,ts=1,uf=2,hf=3,ff=4,pc=5,Ar=100,nm=101,im=102,rm=103,sm=104,mc=200,om=201,am=202,lm=203,Xl=204,qs=205,cm=206,um=207,hm=208,fm=209,dm=210,pm=211,mm=212,gm=213,xm=214,gc=0,xc=1,yc=2,ns=3,vc=4,_c=5,Mc=6,bc=7,Sc=0,ym=1,vm=2,sr=0,_m=1,Mm=2,bm=3,Sm=4,wm=5,Tm=6,Am=7;var df=300,as=301,ls=302,wc=303,Tc=304,_a=306,ql=1e3,Tr=1001,Yl=1002,Gn=1003,Em=1004;var Ma=1005;var wi=1006,Ac=1007;var Ur=1008;var Ci=1009,pf=1010,mf=1011,so=1012,Ec=1013,or=1014,pi=1015,oo=1016,Cc=1017,Rc=1018,ao=1020,gf=35902,xf=35899,yf=1021,vf=1022,Wn=1023,Ys=1026,lo=1027,_f=1028,ba=1029,Mf=1030,Ic=1031;var Pc=1033,Sa=33776,wa=33777,Ta=33778,Aa=33779,Lc=35840,Dc=35841,Uc=35842,Nc=35843,Fc=36196,Bc=37492,Oc=37496,kc=37808,zc=37809,Vc=37810,Hc=37811,Gc=37812,Wc=37813,Xc=37814,qc=37815,Yc=37816,Zc=37817,Jc=37818,$c=37819,Kc=37820,jc=37821,Qc=36492,eu=36494,tu=36495,nu=36283,iu=36284,ru=36285,su=36286;var Yo=2300,Zl=2301,Wl=2302,Zh=2400,Jh=2401,$h=2402;var Cm=3200,Rm=3201;var bf=0,Im=1,ar="",Kt="srgb",is="srgb-linear",Zo="linear",vt="srgb";var es=7680;var Kh=519,Pm=512,Lm=513,Dm=514,Sf=515,Um=516,Nm=517,Fm=518,Bm=519,jh=35044;var wf="300 es",di=2e3,Jo=2001;var nr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Tn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],_p=1234567,Gs=Math.PI/180,Zs=180/Math.PI;function co(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Tn[n&255]+Tn[n>>8&255]+Tn[n>>16&255]+Tn[n>>24&255]+"-"+Tn[e&255]+Tn[e>>8&255]+"-"+Tn[e>>16&15|64]+Tn[e>>24&255]+"-"+Tn[t&63|128]+Tn[t>>8&255]+"-"+Tn[t>>16&255]+Tn[t>>24&255]+Tn[i&255]+Tn[i>>8&255]+Tn[i>>16&255]+Tn[i>>24&255]).toLowerCase()}function et(n,e,t){return Math.max(e,Math.min(t,n))}function Tf(n,e){return(n%e+e)%e}function Ay(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Ey(n,e,t){return n!==e?(t-n)/(e-n):0}function qo(n,e,t){return(1-t)*n+t*e}function Cy(n,e,t,i){return qo(n,e,1-Math.exp(-t*i))}function Ry(n,e=1){return e-Math.abs(Tf(n,e*2)-e)}function Iy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Py(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ly(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Dy(n,e){return n+Math.random()*(e-n)}function Uy(n){return n*(.5-Math.random())}function Ny(n){n!==void 0&&(_p=n);let e=_p+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Fy(n){return n*Gs}function By(n){return n*Zs}function Oy(n){return(n&n-1)===0&&n!==0}function ky(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function zy(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Vy(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),h=s((e-i)/2),f=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*h,l*f,a*c);break;case"YZY":n.set(l*f,a*u,l*h,a*c);break;case"ZXZ":n.set(l*h,l*f,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Hs(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ln(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var It={DEG2RAD:Gs,RAD2DEG:Zs,generateUUID:co,clamp:et,euclideanModulo:Tf,mapLinear:Ay,inverseLerp:Ey,lerp:qo,damp:Cy,pingpong:Ry,smoothstep:Iy,smootherstep:Py,randInt:Ly,randFloat:Dy,randFloatSpread:Uy,seededRandom:Ny,degToRad:Fy,radToDeg:By,isPowerOfTwo:Oy,ceilPowerOfTwo:ky,floorPowerOfTwo:zy,setQuaternionFromProperEuler:Vy,normalize:Ln,denormalize:Hs},Je=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Cn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],h=i[r+3],f=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=f,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==f||c!==p||u!==g){let m=1-a,d=l*f+c*p+u*g+h*x,_=d>=0?1:-1,b=1-d*d;if(b>Number.EPSILON){let y=Math.sqrt(b),v=Math.atan2(y,d*_);m=Math.sin(m*v)/y,a=Math.sin(a*v)/y}let M=a*_;if(l=l*m+f*M,c=c*m+p*M,u=u*m+g*M,h=h*m+x*M,m===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=y,c*=y,u*=y,h*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],h=s[o],f=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*h+l*p-c*f,e[t+1]=l*g+u*f+c*h-a*p,e[t+2]=c*g+u*p+a*f-l*h,e[t+3]=u*g-a*h-l*f-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),h=a(s/2),f=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"YXZ":this._x=f*u*h+c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"ZXY":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h-f*p*g;break;case"ZYX":this._x=f*u*h-c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h+f*p*g;break;case"YZX":this._x=f*u*h+c*p*g,this._y=c*p*h+f*u*g,this._z=c*u*g-f*p*h,this._w=c*u*h-f*p*g;break;case"XZY":this._x=f*u*h-c*p*g,this._y=c*p*h-f*u*g,this._z=c*u*g+f*p*h,this._w=c*u*h+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],f=i+a+h;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>h){let p=2*Math.sqrt(1+i-a-h);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>h){let p=2*Math.sqrt(1+a-i-h);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+h-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(et(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,f=Math.sin(t*u)/c;return this._w=o*h+this._w*f,this._x=i*h+this._x*f,this._y=r*h+this._y*f,this._z=s*h+this._z*f,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Mp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Mp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),h=2*(s*i-o*t);return this.x=t+l*c+o*h-a*u,this.y=i+l*u+a*c-s*h,this.z=r+l*h+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return _h.copy(this).projectOnVector(e),this.sub(_h)}reflect(e){return this.sub(_h.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(et(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},_h=new D,Mp=new Cn,tt=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],h=i[7],f=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],_=r[1],b=r[4],M=r[7],y=r[2],v=r[5],w=r[8];return s[0]=o*x+a*_+l*y,s[3]=o*m+a*b+l*v,s[6]=o*d+a*M+l*w,s[1]=c*x+u*_+h*y,s[4]=c*m+u*b+h*v,s[7]=c*d+u*M+h*w,s[2]=f*x+p*_+g*y,s[5]=f*m+p*b+g*v,s[8]=f*d+p*M+g*w,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,f=a*l-u*s,p=c*s-o*l,g=t*h+i*f+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=f*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Mh.makeScale(e,t)),this}rotate(e){return this.premultiply(Mh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mh=new tt;function Af(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function $o(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Om(){let n=$o("canvas");return n.style.display="block",n}var bp={};function Js(n){n in bp||(bp[n]=!0,console.warn(n))}function km(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Sp=new tt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wp=new tt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Hy(){let n={enabled:!0,workingColorSpace:is,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===vt&&(r.r=tr(r.r),r.g=tr(r.g),r.b=tr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===vt&&(r.r=Ws(r.r),r.g=Ws(r.g),r.b=Ws(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ar?Zo:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Js("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Js("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[is]:{primaries:e,whitePoint:i,transfer:Zo,toXYZ:Sp,fromXYZ:wp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Kt},outputColorSpaceConfig:{drawingBufferColorSpace:Kt}},[Kt]:{primaries:e,whitePoint:i,transfer:vt,toXYZ:Sp,fromXYZ:wp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Kt}}}),n}var at=Hy();function tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ws(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Cs,Jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Cs===void 0&&(Cs=$o("canvas")),Cs.width=e.width,Cs.height=e.height;let r=Cs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Cs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=$o("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=tr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(tr(t[i]/255)*255):t[i]=tr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gy=0,$s=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gy++}),this.uuid=co(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(bh(r[o].image)):s.push(bh(r[o]))}else s=bh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function bh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Jl.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wy=0,Sh=new D,jt=class n extends nr{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Tr,r=Tr,s=wi,o=Ur,a=Wn,l=Ci,c=n.DEFAULT_ANISOTROPY,u=ar){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wy++}),this.uuid=co(),this.name="",this.source=new $s(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Je(0,0),this.repeat=new Je(1,1),this.center=new Je(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new tt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Sh).x}get height(){return this.source.getSize(Sh).y}get depth(){return this.source.getSize(Sh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==df)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ql:e.x=e.x-Math.floor(e.x);break;case Tr:e.x=e.x<0?0:1;break;case Yl:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ql:e.y=e.y-Math.floor(e.y);break;case Tr:e.y=e.y<0?0:1;break;case Yl:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};jt.DEFAULT_IMAGE=null;jt.DEFAULT_MAPPING=df;jt.DEFAULT_ANISOTROPY=1;var Rt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],h=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-f)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+f)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,M=(p+1)/2,y=(d+1)/2,v=(u+f)/4,w=(h+x)/4,T=(g+m)/4;return b>M&&b>y?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=v/i,s=w/i):M>y?M<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(M),i=v/r,s=T/r):y<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),i=w/s,r=T/s),this.set(i,r,s,t),this}let _=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(f-u)*(f-u));return Math.abs(_)<.001&&(_=1),this.x=(m-g)/_,this.y=(h-x)/_,this.z=(f-u)/_,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=et(this.x,e.x,t.x),this.y=et(this.y,e.y,t.y),this.z=et(this.z,e.z,t.z),this.w=et(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=et(this.x,e,t),this.y=et(this.y,e,t),this.z=et(this.z,e,t),this.w=et(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(et(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends nr{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:wi,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new jt(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:wi,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new $s(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},mi=class extends $l{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},Ko=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kl=class extends jt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Gn,this.minFilter=Gn,this.wrapR=Tr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var lt=class{constructor(e=new D(1/0,1/0,1/0),t=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(s,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ml.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ml.copy(i.boundingBox)),ml.applyMatrix4(e.matrixWorld),this.union(ml)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ko),gl.subVectors(this.max,ko),Rs.subVectors(e.a,ko),Is.subVectors(e.b,ko),Ps.subVectors(e.c,ko),vr.subVectors(Is,Rs),_r.subVectors(Ps,Is),Zr.subVectors(Rs,Ps);let t=[0,-vr.z,vr.y,0,-_r.z,_r.y,0,-Zr.z,Zr.y,vr.z,0,-vr.x,_r.z,0,-_r.x,Zr.z,0,-Zr.x,-vr.y,vr.x,0,-_r.y,_r.x,0,-Zr.y,Zr.x,0];return!wh(t,Rs,Is,Ps,gl)||(t=[1,0,0,0,1,0,0,0,1],!wh(t,Rs,Is,Ps,gl))?!1:(xl.crossVectors(vr,_r),t=[xl.x,xl.y,xl.z],wh(t,Rs,Is,Ps,gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Ji[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Ji[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Ji[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Ji[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Ji[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Ji[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Ji[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Ji[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Ji),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},Ji=[new D,new D,new D,new D,new D,new D,new D,new D],Mi=new D,ml=new lt,Rs=new D,Is=new D,Ps=new D,vr=new D,_r=new D,Zr=new D,ko=new D,gl=new D,xl=new D,Jr=new D;function wh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Jr.fromArray(n,s);let a=r.x*Math.abs(Jr.x)+r.y*Math.abs(Jr.y)+r.z*Math.abs(Jr.z),l=e.dot(Jr),c=t.dot(Jr),u=i.dot(Jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Xy=new lt,zo=new D,Th=new D,Dn=class{constructor(e=new D,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):Xy.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zo.subVectors(e,this.center);let t=zo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(zo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Th.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zo.copy(e.center).add(Th)),this.expandByPoint(zo.copy(e.center).sub(Th))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},$i=new D,Ah=new D,yl=new D,Mr=new D,Eh=new D,vl=new D,Ch=new D,Er=class{constructor(e=new D,t=new D(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,$i)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=$i.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):($i.copy(this.origin).addScaledVector(this.direction,t),$i.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Ah.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),Mr.copy(this.origin).sub(Ah);let s=e.distanceTo(t)*.5,o=-this.direction.dot(yl),a=Mr.dot(this.direction),l=-Mr.dot(yl),c=Mr.lengthSq(),u=Math.abs(1-o*o),h,f,p,g;if(u>0)if(h=o*l-a,f=o*a-l,g=s*u,h>=0)if(f>=-g)if(f<=g){let x=1/u;h*=x,f*=x,p=h*(h+o*f+2*a)+f*(o*h+f+2*l)+c}else f=s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f=-s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;else f<=-g?(h=Math.max(0,-(-o*s+a)),f=h>0?-s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c):f<=g?(h=0,f=Math.min(Math.max(-s,-l),s),p=f*(f+2*l)+c):(h=Math.max(0,-(o*s+a)),f=h>0?s:Math.min(Math.max(-s,-l),s),p=-h*h+f*(f+2*l)+c);else f=o>0?-s:s,h=Math.max(0,-(o*f+a)),p=-h*h+f*(f+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,h),r&&r.copy(Ah).addScaledVector(yl,f),p}intersectSphere(e,t){$i.subVectors(e.center,this.origin);let i=$i.dot(this.direction),r=$i.dot($i)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,f=this.origin;return c>=0?(i=(e.min.x-f.x)*c,r=(e.max.x-f.x)*c):(i=(e.max.x-f.x)*c,r=(e.min.x-f.x)*c),u>=0?(s=(e.min.y-f.y)*u,o=(e.max.y-f.y)*u):(s=(e.max.y-f.y)*u,o=(e.min.y-f.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),h>=0?(a=(e.min.z-f.z)*h,l=(e.max.z-f.z)*h):(a=(e.max.z-f.z)*h,l=(e.min.z-f.z)*h),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,$i)!==null}intersectTriangle(e,t,i,r,s){Eh.subVectors(t,e),vl.subVectors(i,e),Ch.crossVectors(Eh,vl);let o=this.direction.dot(Ch),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Mr.subVectors(this.origin,e);let l=a*this.direction.dot(vl.crossVectors(Mr,vl));if(l<0)return null;let c=a*this.direction.dot(Eh.cross(Mr));if(c<0||l+c>o)return null;let u=-a*Mr.dot(Ch);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(e,t,i,r,s,o,a,l,c,u,h,f,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,h,f,p,g,x,m)}set(e,t,i,r,s,o,a,l,c,u,h,f,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=h,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Ls.setFromMatrixColumn(e,0).length(),s=1/Ls.setFromMatrixColumn(e,1).length(),o=1/Ls.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),h=Math.sin(s);if(e.order==="XYZ"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=p+g*c,t[5]=f-x*c,t[9]=-a*l,t[2]=x-f*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+f*a,t[10]=o*l}else if(e.order==="ZXY"){let f=l*u,p=l*h,g=c*u,x=c*h;t[0]=f-x*a,t[4]=-o*h,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-f*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let f=o*u,p=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-p,t[8]=f*c+x,t[1]=l*h,t[5]=x*c+f,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-f*h,t[8]=g*h+p,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*h+g,t[10]=f-x*h}else if(e.order==="XZY"){let f=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=f*h+x,t[5]=o*u,t[9]=p*h-g,t[2]=g*h-p,t[6]=a*u,t[10]=x*h+f}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qy,e,Yy)}lookAt(e,t,i){let r=this.elements;return ei.subVectors(e,t),ei.lengthSq()===0&&(ei.z=1),ei.normalize(),br.crossVectors(i,ei),br.lengthSq()===0&&(Math.abs(i.z)===1?ei.x+=1e-4:ei.z+=1e-4,ei.normalize(),br.crossVectors(i,ei)),br.normalize(),_l.crossVectors(ei,br),r[0]=br.x,r[4]=_l.x,r[8]=ei.x,r[1]=br.y,r[5]=_l.y,r[9]=ei.y,r[2]=br.z,r[6]=_l.z,r[10]=ei.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],h=i[5],f=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],_=i[3],b=i[7],M=i[11],y=i[15],v=r[0],w=r[4],T=r[8],A=r[12],S=r[1],E=r[5],R=r[9],C=r[13],P=r[2],U=r[6],B=r[10],z=r[14],O=r[3],J=r[7],ee=r[11],V=r[15];return s[0]=o*v+a*S+l*P+c*O,s[4]=o*w+a*E+l*U+c*J,s[8]=o*T+a*R+l*B+c*ee,s[12]=o*A+a*C+l*z+c*V,s[1]=u*v+h*S+f*P+p*O,s[5]=u*w+h*E+f*U+p*J,s[9]=u*T+h*R+f*B+p*ee,s[13]=u*A+h*C+f*z+p*V,s[2]=g*v+x*S+m*P+d*O,s[6]=g*w+x*E+m*U+d*J,s[10]=g*T+x*R+m*B+d*ee,s[14]=g*A+x*C+m*z+d*V,s[3]=_*v+b*S+M*P+y*O,s[7]=_*w+b*E+M*U+y*J,s[11]=_*T+b*R+M*B+y*ee,s[15]=_*A+b*C+M*z+y*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],f=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*h-r*c*h-s*a*f+i*c*f+r*a*p-i*l*p)+x*(+t*l*p-t*c*f+s*o*f-r*o*p+r*c*u-s*l*u)+m*(+t*c*h-t*a*p-s*o*h+i*o*p+s*a*u-i*c*u)+d*(-r*a*u-t*l*h+t*a*f+r*o*h-i*o*f+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],f=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],_=h*m*c-x*f*c+x*l*p-a*m*p-h*l*d+a*f*d,b=g*f*c-u*m*c-g*l*p+o*m*p+u*l*d-o*f*d,M=u*x*c-g*h*c+g*a*p-o*x*p-u*a*d+o*h*d,y=g*h*l-u*x*l-g*a*f+o*x*f+u*a*m-o*h*m,v=t*_+i*b+r*M+s*y;if(v===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/v;return e[0]=_*w,e[1]=(x*f*s-h*m*s-x*r*p+i*m*p+h*r*d-i*f*d)*w,e[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*d+i*l*d)*w,e[3]=(h*l*s-a*f*s-h*r*c+i*f*c+a*r*p-i*l*p)*w,e[4]=b*w,e[5]=(u*m*s-g*f*s+g*r*p-t*m*p-u*r*d+t*f*d)*w,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*d-t*l*d)*w,e[7]=(o*f*s-u*l*s+u*r*c-t*f*c-o*r*p+t*l*p)*w,e[8]=M*w,e[9]=(g*h*s-u*x*s-g*i*p+t*x*p+u*i*d-t*h*d)*w,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*d+t*a*d)*w,e[11]=(u*a*s-o*h*s-u*i*c+t*h*c+o*i*p-t*a*p)*w,e[12]=y*w,e[13]=(u*x*r-g*h*r+g*i*f-t*x*f-u*i*m+t*h*m)*w,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*m-t*a*m)*w,e[15]=(o*h*r-u*a*r+u*i*l-t*h*l-o*i*f+t*a*f)*w,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,h=a+a,f=s*c,p=s*u,g=s*h,x=o*u,m=o*h,d=a*h,_=l*c,b=l*u,M=l*h,y=i.x,v=i.y,w=i.z;return r[0]=(1-(x+d))*y,r[1]=(p+M)*y,r[2]=(g-b)*y,r[3]=0,r[4]=(p-M)*v,r[5]=(1-(f+d))*v,r[6]=(m+_)*v,r[7]=0,r[8]=(g+b)*w,r[9]=(m-_)*w,r[10]=(1-(f+x))*w,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Ls.set(r[0],r[1],r[2]).length(),o=Ls.set(r[4],r[5],r[6]).length(),a=Ls.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],bi.copy(this);let c=1/s,u=1/o,h=1/a;return bi.elements[0]*=c,bi.elements[1]*=c,bi.elements[2]*=c,bi.elements[4]*=u,bi.elements[5]*=u,bi.elements[6]*=u,bi.elements[8]*=h,bi.elements[9]*=h,bi.elements[10]*=h,t.setFromRotationMatrix(bi),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=di,l=!1){let c=this.elements,u=2*s/(t-e),h=2*s/(i-r),f=(t+e)/(t-e),p=(i+r)/(i-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===di)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===Jo)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=h,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=di,l=!1){let c=this.elements,u=2/(t-e),h=2/(i-r),f=-(t+e)/(t-e),p=-(i+r)/(i-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===di)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===Jo)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=f,c[1]=0,c[5]=h,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Ls=new D,bi=new Ue,qy=new D(0,0,0),Yy=new D(1,1,1),br=new D,_l=new D,ei=new D,Tp=new Ue,Ap=new Cn,ni=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],h=r[2],f=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(et(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-et(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,s),this._z=0);break;case"ZXY":this._x=Math.asin(et(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-h,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-et(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(et(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-et(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Tp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Tp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ap.setFromEuler(this),this.setFromQuaternion(Ap,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var Ks=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zy=0,Ep=new D,Ds=new Cn,Ki=new Ue,Ml=new D,Vo=new D,Jy=new D,$y=new Cn,Cp=new D(1,0,0),Rp=new D(0,1,0),Ip=new D(0,0,1),Pp={type:"added"},Ky={type:"removed"},Us={type:"childadded",child:null},Rh={type:"childremoved",child:null},ln=class n extends nr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zy++}),this.uuid=co(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new D,t=new ni,i=new Cn,r=new D(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Ue},normalMatrix:{value:new tt}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ks,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.multiply(Ds),this}rotateOnWorldAxis(e,t){return Ds.setFromAxisAngle(e,t),this.quaternion.premultiply(Ds),this}rotateX(e){return this.rotateOnAxis(Cp,e)}rotateY(e){return this.rotateOnAxis(Rp,e)}rotateZ(e){return this.rotateOnAxis(Ip,e)}translateOnAxis(e,t){return Ep.copy(e).applyQuaternion(this.quaternion),this.position.add(Ep.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cp,e)}translateY(e){return this.translateOnAxis(Rp,e)}translateZ(e){return this.translateOnAxis(Ip,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Ki.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Ml.copy(e):Ml.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Vo.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ki.lookAt(Vo,Ml,this.up):Ki.lookAt(Ml,Vo,this.up),this.quaternion.setFromRotationMatrix(Ki),r&&(Ki.extractRotation(r.matrixWorld),Ds.setFromRotationMatrix(Ki),this.quaternion.premultiply(Ds.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pp),Us.child=e,this.dispatchEvent(Us),Us.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Ky),Rh.child=e,this.dispatchEvent(Rh),Rh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Ki.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Ki.multiply(e.parent.matrixWorld)),e.applyMatrix4(Ki),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pp),Us.child=e,this.dispatchEvent(Us),Us.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,e,Jy),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Vo,$y,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];s(e.shapes,h)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),f=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),h.length>0&&(i.shapes=h),f.length>0&&(i.skeletons=f),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};ln.DEFAULT_UP=new D(0,1,0);ln.DEFAULT_MATRIX_AUTO_UPDATE=!0;ln.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new D,ji=new D,Ih=new D,Qi=new D,Ns=new D,Fs=new D,Lp=new D,Ph=new D,Lh=new D,Dh=new D,Uh=new Rt,Nh=new Rt,Fh=new Rt,gn=class n{constructor(e=new D,t=new D,i=new D){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Si.subVectors(e,t),r.cross(Si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Si.subVectors(r,t),ji.subVectors(i,t),Ih.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(ji),l=Si.dot(Ih),c=ji.dot(ji),u=ji.dot(Ih),h=o*c-a*a;if(h===0)return s.set(0,0,0),null;let f=1/h,p=(c*l-a*u)*f,g=(o*u-a*l)*f;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,Qi)===null?!1:Qi.x>=0&&Qi.y>=0&&Qi.x+Qi.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,Qi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Qi.x),l.addScaledVector(o,Qi.y),l.addScaledVector(a,Qi.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Uh.setScalar(0),Nh.setScalar(0),Fh.setScalar(0),Uh.fromBufferAttribute(e,t),Nh.fromBufferAttribute(e,i),Fh.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Uh,s.x),o.addScaledVector(Nh,s.y),o.addScaledVector(Fh,s.z),o}static isFrontFacing(e,t,i,r){return Si.subVectors(i,t),ji.subVectors(e,t),Si.cross(ji).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),ji.subVectors(this.a,this.b),Si.cross(ji).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Ns.subVectors(r,i),Fs.subVectors(s,i),Ph.subVectors(e,i);let l=Ns.dot(Ph),c=Fs.dot(Ph);if(l<=0&&c<=0)return t.copy(i);Lh.subVectors(e,r);let u=Ns.dot(Lh),h=Fs.dot(Lh);if(u>=0&&h<=u)return t.copy(r);let f=l*h-u*c;if(f<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Ns,o);Dh.subVectors(e,s);let p=Ns.dot(Dh),g=Fs.dot(Dh);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Fs,a);let m=u*g-p*h;if(m<=0&&h-u>=0&&p-g>=0)return Lp.subVectors(s,r),a=(h-u)/(h-u+(p-g)),t.copy(r).addScaledVector(Lp,a);let d=1/(m+x+f);return o=x*d,a=f*d,t.copy(i).addScaledVector(Ns,o).addScaledVector(Fs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zm={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Sr={h:0,s:0,l:0},bl={h:0,s:0,l:0};function Bh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var Ne=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Kt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,at.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=at.workingColorSpace){return this.r=e,this.g=t,this.b=i,at.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=at.workingColorSpace){if(e=Tf(e,1),t=et(t,0,1),i=et(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Bh(o,s,e+1/3),this.g=Bh(o,s,e),this.b=Bh(o,s,e-1/3)}return at.colorSpaceToWorking(this,r),this}setStyle(e,t=Kt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Kt){let i=zm[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=tr(e.r),this.g=tr(e.g),this.b=tr(e.b),this}copyLinearToSRGB(e){return this.r=Ws(e.r),this.g=Ws(e.g),this.b=Ws(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Kt){return at.workingToColorSpace(An.copy(this),e),Math.round(et(An.r*255,0,255))*65536+Math.round(et(An.g*255,0,255))*256+Math.round(et(An.b*255,0,255))}getHexString(e=Kt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=at.workingColorSpace){at.workingToColorSpace(An.copy(this),t);let i=An.r,r=An.g,s=An.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case i:l=(r-s)/h+(r<s?6:0);break;case r:l=(s-i)/h+2;break;case s:l=(i-r)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=at.workingColorSpace){return at.workingToColorSpace(An.copy(this),t),e.r=An.r,e.g=An.g,e.b=An.b,e}getStyle(e=Kt){at.workingToColorSpace(An.copy(this),e);let t=An.r,i=An.g,r=An.b;return e!==Kt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Sr),this.setHSL(Sr.h+e,Sr.s+t,Sr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Sr),e.getHSL(bl);let i=qo(Sr.h,bl.h,t),r=qo(Sr.s,bl.s,t),s=qo(Sr.l,bl.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},An=new Ne;Ne.NAMES=zm;var jy=0,ir=class extends nr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:jy++}),this.uuid=co(),this.name="",this.type="Material",this.blending=ts,this.side=Hn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=qs,this.blendEquation=Ar,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ne(0,0,0),this.blendAlpha=0,this.depthFunc=ns,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=es,this.stencilZFail=es,this.stencilZPass=es,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ts&&(i.blending=this.blending),this.side!==Hn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xl&&(i.blendSrc=this.blendSrc),this.blendDst!==qs&&(i.blendDst=this.blendDst),this.blendEquation!==Ar&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ns&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==es&&(i.stencilFail=this.stencilFail),this.stencilZFail!==es&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==es&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Cr=class extends ir{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new D,Sl=new Je,Qy=0,ut=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Qy++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=jh,this.updateRanges=[],this.gpuType=pi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXY(t,Sl.x,Sl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Hs(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Ln(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hs(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hs(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hs(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hs(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ln(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array),r=Ln(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Ln(t,this.array),i=Ln(i,this.array),r=Ln(r,this.array),s=Ln(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==jh&&(e.usage=this.usage),e}};var jo=class extends ut{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Qo=class extends ut{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var xt=class extends ut{constructor(e,t,i){super(new Float32Array(e),t,i)}},ev=0,fi=new Ue,Oh=new ln,Bs=new D,ti=new lt,Ho=new lt,an=new D,Mt=class n extends nr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:ev++}),this.uuid=co(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Af(e)?Qo:jo)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new tt().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,i){return fi.makeTranslation(e,t,i),this.applyMatrix4(fi),this}scale(e,t,i){return fi.makeScale(e,t,i),this.applyMatrix4(fi),this}lookAt(e){return Oh.lookAt(e),Oh.updateMatrix(),this.applyMatrix4(Oh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Bs).negate(),this.translate(Bs.x,Bs.y,Bs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new xt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lt);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];ti.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,ti.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,ti.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(ti.min),this.boundingBox.expandByPoint(ti.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(e){let i=this.boundingSphere.center;if(ti.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];Ho.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors(ti.min,Ho.min),ti.expandByPoint(an),an.addVectors(ti.max,Ho.max),ti.expandByPoint(an)):(ti.expandByPoint(Ho.min),ti.expandByPoint(Ho.max))}ti.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(Bs.fromBufferAttribute(e,c),an.add(Bs)),r=Math.max(r,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ut(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<i.count;T++)a[T]=new D,l[T]=new D;let c=new D,u=new D,h=new D,f=new Je,p=new Je,g=new Je,x=new D,m=new D;function d(T,A,S){c.fromBufferAttribute(i,T),u.fromBufferAttribute(i,A),h.fromBufferAttribute(i,S),f.fromBufferAttribute(s,T),p.fromBufferAttribute(s,A),g.fromBufferAttribute(s,S),u.sub(c),h.sub(c),p.sub(f),g.sub(f);let E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(h,-p.y).multiplyScalar(E),m.copy(h).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(E),a[T].add(x),a[A].add(x),a[S].add(x),l[T].add(m),l[A].add(m),l[S].add(m))}let _=this.groups;_.length===0&&(_=[{start:0,count:e.count}]);for(let T=0,A=_.length;T<A;++T){let S=_[T],E=S.start,R=S.count;for(let C=E,P=E+R;C<P;C+=3)d(e.getX(C+0),e.getX(C+1),e.getX(C+2))}let b=new D,M=new D,y=new D,v=new D;function w(T){y.fromBufferAttribute(r,T),v.copy(y);let A=a[T];b.copy(A),b.sub(y.multiplyScalar(y.dot(A))).normalize(),M.crossVectors(v,A);let E=M.dot(l[T])<0?-1:1;o.setXYZW(T,b.x,b.y,b.z,E)}for(let T=0,A=_.length;T<A;++T){let S=_[T],E=S.start,R=S.count;for(let C=E,P=E+R;C<P;C+=3)w(e.getX(C+0)),w(e.getX(C+1)),w(e.getX(C+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ut(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let f=0,p=i.count;f<p;f++)i.setXYZ(f,0,0,0);let r=new D,s=new D,o=new D,a=new D,l=new D,c=new D,u=new D,h=new D;if(e)for(let f=0,p=e.count;f<p;f+=3){let g=e.getX(f+0),x=e.getX(f+1),m=e.getX(f+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=t.count;f<p;f+=3)r.fromBufferAttribute(t,f+0),s.fromBufferAttribute(t,f+1),o.fromBufferAttribute(t,f+2),u.subVectors(o,s),h.subVectors(r,s),u.cross(h),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,f=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)f[g++]=c[p++]}return new ut(f,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,h=c.length;u<h;u++){let f=c[u],p=e(f,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,f=c.length;h<f;h++){let p=c[h];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],h=s[c];for(let f=0,p=h.length;f<p;f++)u.push(h[f].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dp=new Ue,$r=new Er,wl=new Dn,Up=new D,Tl=new D,Al=new D,El=new D,kh=new D,Cl=new D,Np=new D,Rl=new D,pt=class extends ln{constructor(e=new Mt,t=new Cr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Cl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],h=s[l];u!==0&&(kh.fromBufferAttribute(h,e),o?Cl.addScaledVector(kh,u):Cl.addScaledVector(kh.sub(t),u))}t.add(Cl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),wl.copy(i.boundingSphere),wl.applyMatrix4(s),$r.copy(e.ray).recast(e.near),!(wl.containsPoint($r.origin)===!1&&($r.intersectSphere(wl,Up)===null||$r.origin.distanceToSquared(Up)>(e.far-e.near)**2))&&(Dp.copy(s).invert(),$r.copy(e.ray).applyMatrix4(Dp),!(i.boundingBox!==null&&$r.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,$r)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,h=s.attributes.normal,f=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,y=b;M<y;M+=3){let v=a.getX(M),w=a.getX(M+1),T=a.getX(M+2);r=Il(this,d,e,i,c,u,h,v,w,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=a.getX(m),b=a.getX(m+1),M=a.getX(m+2);r=Il(this,o,e,i,c,u,h,_,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=o[m.materialIndex],_=Math.max(m.start,p.start),b=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let M=_,y=b;M<y;M+=3){let v=M,w=M+1,T=M+2;r=Il(this,d,e,i,c,u,h,v,w,T),r&&(r.faceIndex=Math.floor(M/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let _=m,b=m+1,M=m+2;r=Il(this,o,e,i,c,u,h,_,b,M),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function tv(n,e,t,i,r,s,o,a){let l;if(e.side===yn?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Hn,a),l===null)return null;Rl.copy(a),Rl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Rl);return c<t.near||c>t.far?null:{distance:c,point:Rl.clone(),object:n}}function Il(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Tl),n.getVertexPosition(l,Al),n.getVertexPosition(c,El);let u=tv(n,e,t,i,Tl,Al,El,Np);if(u){let h=new D;gn.getBarycoord(Np,Tl,Al,El,h),r&&(u.uv=gn.getInterpolatedAttribute(r,a,l,c,h,new Je)),s&&(u.uv1=gn.getInterpolatedAttribute(s,a,l,c,h,new Je)),o&&(u.normal=gn.getInterpolatedAttribute(o,a,l,c,h,new D),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a,b:l,c,normal:new D,materialIndex:0};gn.getNormal(Tl,Al,El,f.normal),u.face=f,u.barycoord=h}return u}var Rr=class n extends Mt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],h=[],f=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new xt(c,3)),this.setAttribute("normal",new xt(u,3)),this.setAttribute("uv",new xt(h,2));function g(x,m,d,_,b,M,y,v,w,T,A){let S=M/w,E=y/T,R=M/2,C=y/2,P=v/2,U=w+1,B=T+1,z=0,O=0,J=new D;for(let ee=0;ee<B;ee++){let V=ee*E-C;for(let te=0;te<U;te++){let de=te*S-R;J[x]=de*_,J[m]=V*b,J[d]=P,c.push(J.x,J.y,J.z),J[x]=0,J[m]=0,J[d]=v>0?1:-1,u.push(J.x,J.y,J.z),h.push(te/w),h.push(1-ee/T),z+=1}}for(let ee=0;ee<T;ee++)for(let V=0;V<w;V++){let te=f+V+U*ee,de=f+V+U*(ee+1),me=f+(V+1)+U*(ee+1),re=f+(V+1)+U*ee;l.push(te,de,re),l.push(de,me,re),O+=6}a.addGroup(p,O,A),p+=O,f+=z}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cs(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Rn(n){let e={};for(let t=0;t<n.length;t++){let i=cs(n[t]);for(let r in i)e[r]=i[r]}return e}function nv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Ef(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:at.workingColorSpace}var Vm={clone:cs,merge:Rn},iv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rv=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xn=class extends ir{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=iv,this.fragmentShader=rv,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cs(e.uniforms),this.uniformsGroups=nv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ea=class extends ln{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=di,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},wr=new D,Fp=new Je,Bp=new Je,pn=class extends ea{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Gs*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zs*2*Math.atan(Math.tan(Gs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){wr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(wr.x,wr.y).multiplyScalar(-e/wr.z),wr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(wr.x,wr.y).multiplyScalar(-e/wr.z)}getViewSize(e,t){return this.getViewBounds(e,Fp,Bp),t.subVectors(Bp,Fp)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Gs*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Os=-90,ks=1,jl=class extends ln{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pn(Os,ks,e,t);r.layers=this.layers,this.add(r);let s=new pn(Os,ks,e,t);s.layers=this.layers,this.add(s);let o=new pn(Os,ks,e,t);o.layers=this.layers,this.add(o);let a=new pn(Os,ks,e,t);a.layers=this.layers,this.add(a);let l=new pn(Os,ks,e,t);l.layers=this.layers,this.add(l);let c=new pn(Os,ks,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===di)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Jo)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,h=e.getRenderTarget(),f=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(h,f,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ta=class extends jt{constructor(e=[],t=as,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ql=class extends mi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ta(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new Rr(5,5,5),s=new xn({name:"CubemapFromEquirect",uniforms:cs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:rr});s.uniforms.tEquirect.value=t;let o=new pt(r,s),a=t.minFilter;return t.minFilter===Ur&&(t.minFilter=wi),new jl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},er=class extends ln{constructor(){super(),this.isGroup=!0,this.type="Group"}},sv={type:"move"},js=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new er,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new er,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new er,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],f=u.position.distanceTo(h.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sv)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new er;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},na=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ne(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ti=class extends ln{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentIntensity=1,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Xs=class extends jt{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Gn,u=Gn,h,f){super(null,o,a,l,c,u,r,s,h,f),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zh=new D,ov=new D,av=new tt,mn=class{constructor(e=new D(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=zh.subVectors(i,t).cross(ov.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(zh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||av.getNormalMatrix(e),r=this.coplanarPoint(zh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kr=new Dn,lv=new Je(.5,.5),Pl=new D,Ir=class{constructor(e=new mn,t=new mn,i=new mn,r=new mn,s=new mn,o=new mn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=di,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],h=s[5],f=s[6],p=s[7],g=s[8],x=s[9],m=s[10],d=s[11],_=s[12],b=s[13],M=s[14],y=s[15];if(r[0].setComponents(c-o,p-u,d-g,y-_).normalize(),r[1].setComponents(c+o,p+u,d+g,y+_).normalize(),r[2].setComponents(c+a,p+h,d+x,y+b).normalize(),r[3].setComponents(c-a,p-h,d-x,y-b).normalize(),i)r[4].setComponents(l,f,m,M).normalize(),r[5].setComponents(c-l,p-f,d-m,y-M).normalize();else if(r[4].setComponents(c-l,p-f,d-m,y-M).normalize(),t===di)r[5].setComponents(c+l,p+f,d+m,y+M).normalize();else if(t===Jo)r[5].setComponents(l,f,m,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Kr.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Kr.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Kr)}intersectsSprite(e){Kr.center.set(0,0,0);let t=lv.distanceTo(e.center);return Kr.radius=.7071067811865476+t,Kr.applyMatrix4(e.matrixWorld),this.intersectsSphere(Kr)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Pl.x=r.normal.x>0?e.max.x:e.min.x,Pl.y=r.normal.y>0?e.max.y:e.min.y,Pl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Pl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Ui=new Ue,Ni=new Ir,ec=class n{constructor(){this.coordinateSystem=di}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ni.setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth),Ni.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ni.setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth),Ni.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ni.setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth),Ni.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ni.setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth),Ni.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Ui.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Ni.setFromProjectionMatrix(Ui,r.coordinateSystem,r.reversedDepth),Ni.containsPoint(e))return!0}return!1}clone(){return new n}};function Vh(n,e){return n-e}function cv(n,e){return n.z-e.z}function uv(n,e){return e.z-n.z}var Qh=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},Vn=new Ue,hv=new Ne(1,1,1),Op=new Ir,fv=new ec,Ll=new lt,jr=new Dn,Go=new D,kp=new D,dv=new D,Hh=new Qh,En=new pt,Dl=[];function pv(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function Qr(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var ia=class extends pt{constructor(e,t,i=t*2,r){super(new Mt,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Xs(t,e,e,Wn,pi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Xs(t,e,e,ba,or);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Xs(t,e,e,Wn,pi);i.colorSpace=at.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(i*l),h=new ut(u,l,c);t.setAttribute(s,h)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new ut(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new lt);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Vn),this.getBoundingBoxAt(s,Ll).applyMatrix4(Vn),e.union(Ll)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Vn),this.getBoundingSphereAt(s,jr).applyMatrix4(Vn),e.union(jr)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(Vh),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;Vn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(hv.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(Vh),l=this._availableGeometryIds.shift(),s[l]=r):(l=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(l,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in i.attributes){let h=t.getAttribute(u),f=i.getAttribute(u);pv(h,f,l);let p=h.itemSize;for(let g=h.count,x=c;g<x;g++){let m=l+g;for(let d=0;d<p;d++)f.setComponent(m,d,0)}f.needsUpdate=!0,f.addUpdateRange(l*p,c*p)}if(r){let u=a.indexStart,h=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let f=0;f<o.count;f++)s.setX(u+f,l+o.getX(f));for(let f=o.count,p=h;f<p;f++)s.setX(u+f,l);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let l=r[o],c=i[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:h,reservedIndexCount:f}=c,p=s.index,g=p.array,x=e-h;for(let m=u;m<u+f;m++)g[m]=g[m]+x;p.array.copyWithin(t,u,u+f),p.addUpdateRange(t,f),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:h}=c,f=s.attributes;for(let p in f){let g=f[p],{array:x,itemSize:m}=g;x.copyWithin(e*m,u*m,(u+h)*m),g.addUpdateRange(e*m,h*m)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new lt,o=i.index,a=i.attributes.position;for(let l=r.start,c=r.start+r.count;l<c;l++){let u=l;o&&(u=o.getX(u)),s.expandByPoint(Go.fromBufferAttribute(a,u))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new Dn;this.getBoundingBoxAt(e,Ll),Ll.getCenter(s.center);let o=i.index,a=i.attributes.position,l=0;for(let c=r.start,u=r.start+r.count;c<u;c++){let h=c;o&&(h=o.getX(h)),Go.fromBufferAttribute(a,h),l=Math.max(l,s.center.distanceToSquared(Go))}s.radius=Math.sqrt(l),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(Vh);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);Qr(this._multiDrawCounts,r),Qr(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),Qr(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),Qr(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),Qr(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new Mt,this._initializeGeometry(s));let o=this.geometry;s.index&&Qr(s.index.array,o.index.array);for(let a in s.attributes)Qr(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;En.material=this.material,En.geometry.index=o.index,En.geometry.attributes=o.attributes,En.geometry.boundingBox===null&&(En.geometry.boundingBox=new lt),En.geometry.boundingSphere===null&&(En.geometry.boundingSphere=new Dn);for(let a=0,l=i.length;a<l;a++){if(!i[a].visible||!i[a].active)continue;let c=i[a].geometryIndex,u=r[c];En.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,En.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,En.geometry.boundingBox),this.getBoundingSphereAt(c,En.geometry.boundingSphere),En.raycast(e,Dl);for(let h=0,f=Dl.length;h<f;h++){let p=Dl[h];p.object=this,p.batchId=a,t.push(p)}Dl.length=0}En.material=null,En.geometry.index=null,En.geometry.attributes={},En.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,h=this._geometryInfo,f=this.perObjectFrustumCulled,p=this._indirectTexture,g=p.image.data,x=i.isArrayCamera?fv:Op;f&&!i.isArrayCamera&&(Vn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),Op.setFromProjectionMatrix(Vn,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){Vn.copy(this.matrixWorld).invert(),Go.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Vn),kp.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Vn);for(let b=0,M=l.length;b<M;b++)if(l[b].visible&&l[b].active){let y=l[b].geometryIndex;this.getMatrixAt(b,Vn),this.getBoundingSphereAt(y,jr).applyMatrix4(Vn);let v=!1;if(f&&(v=!x.intersectsSphere(jr,i)),!v){let w=h[y],T=dv.subVectors(jr.center,Go).dot(kp);Hh.push(w.start,w.count,T,b)}}let d=Hh.list,_=this.customSort;_===null?d.sort(s.transparent?uv:cv):_.call(this,d,i);for(let b=0,M=d.length;b<M;b++){let y=d[b];c[m]=y.start*a,u[m]=y.count,g[m]=y.index,m++}Hh.reset()}else for(let d=0,_=l.length;d<_;d++)if(l[d].visible&&l[d].active){let b=l[d].geometryIndex,M=!1;if(f&&(this.getMatrixAt(d,Vn),this.getBoundingSphereAt(b,jr).applyMatrix4(Vn),M=!x.intersectsSphere(jr,i)),!M){let y=h[b];c[m]=y.start*a,u[m]=y.count,g[m]=d,m++}}p.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}},Fi=class extends ir{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ne(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tc=new D,nc=new D,zp=new Ue,Wo=new Er,Ul=new Dn,Gh=new D,Vp=new D,ra=class extends ln{constructor(e=new Mt,t=new Fi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)tc.fromBufferAttribute(t,r-1),nc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=tc.distanceTo(nc);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ul.copy(i.boundingSphere),Ul.applyMatrix4(r),Ul.radius+=s,e.ray.intersectsSphere(Ul)===!1)return;zp.copy(r).invert(),Wo.copy(e.ray).applyMatrix4(zp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,f=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=u.getX(x),_=u.getX(x+1),b=Nl(this,e,Wo,l,d,_,x);b&&t.push(b)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),d=Nl(this,e,Wo,l,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(f.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=Nl(this,e,Wo,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Nl(this,e,Wo,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Nl(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(tc.fromBufferAttribute(a,r),nc.fromBufferAttribute(a,s),t.distanceSqToSegment(tc,nc,Gh,Vp)>i)return;Gh.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Gh);if(!(c<e.near||c>e.far))return{distance:c,point:Vp.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var Hp=new D,Gp=new D,Pr=class extends ra{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)Hp.fromBufferAttribute(t,r),Gp.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+Hp.distanceTo(Gp);e.setAttribute("lineDistance",new xt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var rs=class extends jt{constructor(e,t,i=or,r,s,o,a=Gn,l=Gn,c,u=Ys,h=1){if(u!==Ys&&u!==lo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let f={width:e,height:t,depth:h};super(f,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new $s(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},sa=class extends jt{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qs=class n extends Mt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],h=[],f=[],p=[],g=0,x=[],m=i/2,d=0;_(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new xt(h,3)),this.setAttribute("normal",new xt(f,3)),this.setAttribute("uv",new xt(p,2));function _(){let M=new D,y=new D,v=0,w=(t-e)/i;for(let T=0;T<=s;T++){let A=[],S=T/s,E=S*(t-e)+e;for(let R=0;R<=r;R++){let C=R/r,P=C*l+a,U=Math.sin(P),B=Math.cos(P);y.x=E*U,y.y=-S*i+m,y.z=E*B,h.push(y.x,y.y,y.z),M.set(U,w,B).normalize(),f.push(M.x,M.y,M.z),p.push(C,1-S),A.push(g++)}x.push(A)}for(let T=0;T<r;T++)for(let A=0;A<s;A++){let S=x[A][T],E=x[A+1][T],R=x[A+1][T+1],C=x[A][T+1];(e>0||A!==0)&&(u.push(S,E,C),v+=3),(t>0||A!==s-1)&&(u.push(E,R,C),v+=3)}c.addGroup(d,v,0),d+=v}function b(M){let y=g,v=new Je,w=new D,T=0,A=M===!0?e:t,S=M===!0?1:-1;for(let R=1;R<=r;R++)h.push(0,m*S,0),f.push(0,S,0),p.push(.5,.5),g++;let E=g;for(let R=0;R<=r;R++){let P=R/r*l+a,U=Math.cos(P),B=Math.sin(P);w.x=A*B,w.y=m*S,w.z=A*U,h.push(w.x,w.y,w.z),f.push(0,S,0),v.x=U*.5+.5,v.y=B*.5*S+.5,p.push(v.x,v.y),g++}for(let R=0;R<r;R++){let C=y+R,P=E+R;M===!0?u.push(P,P+1,C):u.push(P+1,P,C),T+=3}c.addGroup(d,T,M===!0?1:2),d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},eo=class n extends Qs{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Fl=new D,Bl=new D,Wh=new D,Ol=new gn,oa=class extends Mt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Gs*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],h=new Array(3),f={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:d}=Ol;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Ol.getNormal(Wh),h[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,h[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,h[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(h[0]===h[1]||h[1]===h[2]||h[2]===h[0]))for(let _=0;_<3;_++){let b=(_+1)%3,M=h[_],y=h[b],v=Ol[u[_]],w=Ol[u[b]],T=`${M}_${y}`,A=`${y}_${M}`;A in f&&f[A]?(Wh.dot(f[A].normal)<=s&&(p.push(v.x,v.y,v.z),p.push(w.x,w.y,w.z)),f[A]=null):T in f||(f[T]={index0:c[_],index1:c[b],normal:Wh.clone()})}}for(let g in f)if(f[g]){let{index0:x,index1:m}=f[g];Fl.fromBufferAttribute(a,x),Bl.fromBufferAttribute(a,m),p.push(Fl.x,Fl.y,Fl.z),p.push(Bl.x,Bl.y,Bl.z)}this.setAttribute("position",new xt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function mv(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=Hm(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=_v(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,h=-1/0;for(let f=t;f<r;f+=t){let p=n[f],g=n[f+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>h&&(h=g)}c=Math.max(u-a,h-l),c=c!==0?32767/c:0}return aa(s,o,t,a,l,c,0),o}function Hm(n,e,t,i,r){let s;if(r===Pv(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=Wp(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=Wp(o/i|0,n[o],n[o+1],s);return s&&to(s,s.next)&&(ca(s),s=s.next),s}function ss(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(to(t,t.next)||Ft(t.prev,t,t.next)===0)){if(ca(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function aa(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Tv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?xv(n,i,r,s):gv(n)){e.push(l.i,n.i,c.i),ca(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=yv(ss(n),e),aa(n,e,t,i,r,s,2)):o===2&&vv(n,e,t,i,r,s):aa(ss(n),e,t,i,r,s,1);break}}}function gv(n){let e=n.prev,t=n,i=n.next;if(Ft(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),h=Math.min(a,l,c),f=Math.max(r,s,o),p=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=f&&g.y>=h&&g.y<=p&&Xo(r,a,s,l,o,c,g.x,g.y)&&Ft(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function xv(n,e,t,i){let r=n.prev,s=n,o=n.next;if(Ft(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,h=s.y,f=o.y,p=Math.min(a,l,c),g=Math.min(u,h,f),x=Math.max(a,l,c),m=Math.max(u,h,f),d=ef(p,g,e,t,i),_=ef(x,m,e,t,i),b=n.prevZ,M=n.nextZ;for(;b&&b.z>=d&&M&&M.z<=_;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&Xo(a,u,l,h,c,f,b.x,b.y)&&Ft(b.prev,b,b.next)>=0||(b=b.prevZ,M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Xo(a,u,l,h,c,f,M.x,M.y)&&Ft(M.prev,M,M.next)>=0))return!1;M=M.nextZ}for(;b&&b.z>=d;){if(b.x>=p&&b.x<=x&&b.y>=g&&b.y<=m&&b!==r&&b!==o&&Xo(a,u,l,h,c,f,b.x,b.y)&&Ft(b.prev,b,b.next)>=0)return!1;b=b.prevZ}for(;M&&M.z<=_;){if(M.x>=p&&M.x<=x&&M.y>=g&&M.y<=m&&M!==r&&M!==o&&Xo(a,u,l,h,c,f,M.x,M.y)&&Ft(M.prev,M,M.next)>=0)return!1;M=M.nextZ}return!0}function yv(n,e){let t=n;do{let i=t.prev,r=t.next.next;!to(i,r)&&Wm(i,t,t.next,r)&&la(i,r)&&la(r,i)&&(e.push(i.i,t.i,r.i),ca(t),ca(t.next),t=n=r),t=t.next}while(t!==n);return ss(t)}function vv(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Cv(o,a)){let l=Xm(o,a);o=ss(o,o.next),l=ss(l,l.next),aa(o,e,t,i,r,s,0),aa(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function _v(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=Hm(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push(Ev(c))}r.sort(Mv);for(let s=0;s<r.length;s++)t=bv(r[s],t);return t}function Mv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function bv(n,e){let t=Sv(n,e);if(!t)return e;let i=Xm(t,n);return ss(i,i.next),ss(t,t.next)}function Sv(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(to(n,t))return t;do{if(to(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let h=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(h<=i&&h>s&&(s=h,o=t.x<t.next.x?t:t.next,h===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&Gm(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let h=Math.abs(r-t.y)/(i-t.x);la(t,n)&&(h<u||h===u&&(t.x>o.x||t.x===o.x&&wv(o,t)))&&(o=t,u=h)}t=t.next}while(t!==a);return o}function wv(n,e){return Ft(n.prev,n,e.prev)<0&&Ft(e.next,n,n.next)<0}function Tv(n,e,t,i){let r=n;do r.z===0&&(r.z=ef(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Av(r)}function Av(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function ef(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function Ev(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function Gm(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function Xo(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&Gm(n,e,t,i,r,s,o,a)}function Cv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Rv(n,e)&&(la(n,e)&&la(e,n)&&Iv(n,e)&&(Ft(n.prev,n,e.prev)||Ft(n,e.prev,e))||to(n,e)&&Ft(n.prev,n,n.next)>0&&Ft(e.prev,e,e.next)>0)}function Ft(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function to(n,e){return n.x===e.x&&n.y===e.y}function Wm(n,e,t,i){let r=zl(Ft(n,e,t)),s=zl(Ft(n,e,i)),o=zl(Ft(t,i,n)),a=zl(Ft(t,i,e));return!!(r!==s&&o!==a||r===0&&kl(n,t,e)||s===0&&kl(n,i,e)||o===0&&kl(t,n,i)||a===0&&kl(t,e,i))}function kl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function zl(n){return n>0?1:n<0?-1:0}function Rv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&Wm(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function la(n,e){return Ft(n.prev,n,n.next)<0?Ft(n,e,n.next)>=0&&Ft(n,n.prev,e)>=0:Ft(n,e,n.prev)<0||Ft(n,n.next,e)<0}function Iv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function Xm(n,e){let t=tf(n.i,n.x,n.y),i=tf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function Wp(n,e,t,i){let r=tf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function ca(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function tf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Pv(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var nf=class{static triangulate(e,t,i=2){return mv(e,t,i)}},no=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];Xp(e),qp(i,e);let o=e.length;t.forEach(Xp);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,qp(i,t[l]);let a=nf.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function Xp(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function qp(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Ai=class n extends Mt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,h=e/a,f=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let _=d*f-o;for(let b=0;b<c;b++){let M=b*h-s;g.push(M,-_,0),x.push(0,0,1),m.push(b/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let _=0;_<a;_++){let b=_+c*d,M=_+c*(d+1),y=_+1+c*(d+1),v=_+1+c*d;p.push(b,M,v),p.push(M,y,v)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var io=class n extends Mt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new D,f=new D,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let _=[],b=d/i,M=0;d===0&&o===0?M=.5/t:d===i&&l===Math.PI&&(M=-.5/t);for(let y=0;y<=t;y++){let v=y/t;h.x=-e*Math.cos(r+v*s)*Math.sin(o+b*a),h.y=e*Math.cos(o+b*a),h.z=e*Math.sin(r+v*s)*Math.sin(o+b*a),g.push(h.x,h.y,h.z),f.copy(h).normalize(),x.push(f.x,f.y,f.z),m.push(v+M,1-b),_.push(c++)}u.push(_)}for(let d=0;d<i;d++)for(let _=0;_<t;_++){let b=u[d][_+1],M=u[d][_],y=u[d+1][_],v=u[d+1][_+1];(d!==0||o>0)&&p.push(b,M,v),(d!==i-1||l<Math.PI)&&p.push(M,y,v)}this.setIndex(p),this.setAttribute("position",new xt(g,3)),this.setAttribute("normal",new xt(x,3)),this.setAttribute("uv",new xt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var ua=class extends ir{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ne(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ne(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=bf,this.normalScale=new Je(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=Sc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ro=class extends ir{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ic=class extends ir{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vl(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function Lv(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var os=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},rc=class extends os{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zh,endingEnd:Zh}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Jh:s=e,a=2*t-i;break;case $h:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jh:o=e,l=2*i-t;break;case $h:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,_=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,b=(-1-p)*m+(1.5+p)*x+.5*g,M=p*m-p*x;for(let y=0;y!==a;++y)s[y]=d*o[u+y]+_*o[c+y]+b*o[l+y]+M*o[h+y];return s}},sc=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),h=1-u;for(let f=0;f!==a;++f)s[f]=o[c+f]*h+o[l+f]*u;return s}},oc=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ii=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vl(t,this.TimeBufferType),this.values=Vl(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Vl(e.times,Array),values:Vl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new oc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new sc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new rc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Yo:t=this.InterpolantFactoryMethodDiscrete;break;case Zl:t=this.InterpolantFactoryMethodLinear;break;case Wl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Yo;case this.InterpolantFactoryMethodLinear:return Zl;case this.InterpolantFactoryMethodSmooth:return Wl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Lv(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Wl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let h=a*i,f=h-i,p=h+i;for(let g=0;g!==i;++g){let x=t[h+g];if(x!==t[f+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*i,f=o*i;for(let p=0;p!==i;++p)t[f+p]=t[h+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ii.prototype.ValueTypeName="";ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Zl;var Lr=class extends ii{constructor(e,t,i){super(e,t,i)}};Lr.prototype.ValueTypeName="bool";Lr.prototype.ValueBufferType=Array;Lr.prototype.DefaultInterpolation=Yo;Lr.prototype.InterpolantFactoryMethodLinear=void 0;Lr.prototype.InterpolantFactoryMethodSmooth=void 0;var ac=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};ac.prototype.ValueTypeName="color";var lc=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};lc.prototype.ValueTypeName="number";var cc=class extends os{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Cn.slerpFlat(s,0,o,c-a,o,c,l);return s}},ha=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new cc(this.times,this.values,this.getValueSize(),e)}};ha.prototype.ValueTypeName="quaternion";ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Dr=class extends ii{constructor(e,t,i){super(e,t,i)}};Dr.prototype.ValueTypeName="string";Dr.prototype.ValueBufferType=Array;Dr.prototype.DefaultInterpolation=Yo;Dr.prototype.InterpolantFactoryMethodLinear=void 0;Dr.prototype.InterpolantFactoryMethodSmooth=void 0;var uc=class extends ii{constructor(e,t,i,r){super(e,t,i,r)}};uc.prototype.ValueTypeName="vector";var hc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,f=c.length;h<f;h+=2){let p=c[h],g=c[h+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},qm=new hc,fc=class{constructor(e){this.manager=e!==void 0?e:qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};fc.DEFAULT_MATERIAL_NAME="__DEFAULT";var fa=class extends ln{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ne(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},da=class extends fa{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ne(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Xh=new Ue,Yp=new D,Zp=new D,rf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Je(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ir,this._frameExtents=new Je(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;Yp.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yp),Zp.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zp),t.updateMatrixWorld(),Xh.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xh,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Xh)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Ei=class extends ea{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},sf=class extends rf{constructor(){super(new Ei(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pa=class extends fa{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ln.DEFAULT_UP),this.updateMatrix(),this.target=new ln,this.shadow=new sf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var dc=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Cf="\\[\\]\\.:\\/",Dv=new RegExp("["+Cf+"]","g"),Rf="[^"+Cf+"]",Uv="[^"+Cf.replace("\\.","")+"]",Nv=/((?:WC+[\/:])*)/.source.replace("WC",Rf),Fv=/(WCOD+)?/.source.replace("WCOD",Uv),Bv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Rf),Ov=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Rf),kv=new RegExp("^"+Nv+Fv+Bv+Ov+"$"),zv=["material","materials","bones","map"],of=class{constructor(e,t,i){let r=i||Ct.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Ct=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Dv,"")}static parseTrackName(e){let t=kv.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);zv.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ct.Composite=of;Ct.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ct.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ct.prototype.GetterByBindingType=[Ct.prototype._getValue_direct,Ct.prototype._getValue_array,Ct.prototype._getValue_arrayElement,Ct.prototype._getValue_toArray];Ct.prototype.SetterByBindingTypeAndVersioning=[[Ct.prototype._setValue_direct,Ct.prototype._setValue_direct_setNeedsUpdate,Ct.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_array,Ct.prototype._setValue_array_setNeedsUpdate,Ct.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_arrayElement,Ct.prototype._setValue_arrayElement_setNeedsUpdate,Ct.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ct.prototype._setValue_fromArray,Ct.prototype._setValue_fromArray_setNeedsUpdate,Ct.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Zw=new Float32Array(1);var Jp=new Ue,ma=class{constructor(e,t,i=0,r=1/0){this.ray=new Er(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Ks,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return Jp.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jp),this}intersectObject(e,t=!0,i=[]){return af(e,this,i,t),i.sort($p),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)af(e[r],this,i,t);return i.sort($p),i}};function $p(n,e){return n.distance-e.distance}function af(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)af(s[o],e,t,!0)}}var Kp=new D,Hl=new D,zs=new D,Vs=new D,qh=new D,Vv=new D,Hv=new D,Un=class{constructor(e=new D,t=new D){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){Kp.subVectors(e,this.start),Hl.subVectors(this.end,this.start);let i=Hl.dot(Hl),s=Hl.dot(Kp)/i;return t&&(s=et(s,0,1)),s}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Vv,i=Hv){let r=10000000000000001e-32,s,o,a=this.start,l=e.start,c=this.end,u=e.end;zs.subVectors(c,a),Vs.subVectors(u,l),qh.subVectors(a,l);let h=zs.dot(zs),f=Vs.dot(Vs),p=Vs.dot(qh);if(h<=r&&f<=r)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(h<=r)s=0,o=p/f,o=et(o,0,1);else{let g=zs.dot(qh);if(f<=r)o=0,s=et(-g/h,0,1);else{let x=zs.dot(Vs),m=h*f-x*x;m!==0?s=et((x*p-g*f)/m,0,1):s=0,o=(x*s+p)/f,o<0?(o=0,s=et(-g/h,0,1)):o>1&&(o=1,s=et((x-g)/h,0,1))}}return t.copy(a).add(zs.multiplyScalar(s)),i.copy(l).add(Vs.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var ga=class extends Pr{constructor(e=10,t=10,i=4473924,r=8947848){i=new Ne(i),r=new Ne(r);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let f=0,p=0,g=-a;f<=t;f++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let x=f===s?i:r;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let u=new Mt;u.setAttribute("position",new xt(l,3)),u.setAttribute("color",new xt(c,3));let h=new Fi({vertexColors:!0,toneMapped:!1});super(u,h),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var xa=class extends Pr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Mt;s.setIndex(new ut(i,1)),s.setAttribute("position",new xt(r,3)),super(s,new Fi({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}};var jp=new D,Gl,Yh,ya=class extends ln{constructor(e=new D(0,0,1),t=new D(0,0,0),i=1,r=16776960,s=i*.2,o=s*.2){super(),this.type="ArrowHelper",Gl===void 0&&(Gl=new Mt,Gl.setAttribute("position",new xt([0,0,0,0,1,0],3)),Yh=new eo(.5,1,5,1),Yh.translate(0,-.5,0)),this.position.copy(t),this.line=new ra(Gl,new Fi({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new pt(Yh,new Cr({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{jp.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(jp,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},va=class extends Pr{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new Mt;r.setAttribute("position",new xt(t,3)),r.setAttribute("color",new xt(i,3));let s=new Fi({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,t,i){let r=new Ne,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(i),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function If(n,e,t,i){let r=Gv(i);switch(t){case yf:return n*e;case _f:return n*e/r.components*r.byteLength;case ba:return n*e/r.components*r.byteLength;case Mf:return n*e*2/r.components*r.byteLength;case Ic:return n*e*2/r.components*r.byteLength;case vf:return n*e*3/r.components*r.byteLength;case Wn:return n*e*4/r.components*r.byteLength;case Pc:return n*e*4/r.components*r.byteLength;case Sa:case wa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ta:case Aa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Dc:case Nc:return Math.max(n,16)*Math.max(e,8)/4;case Lc:case Uc:return Math.max(n,8)*Math.max(e,8)/2;case Fc:case Bc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Oc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case zc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Vc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Hc:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Gc:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Wc:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Xc:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case qc:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case Yc:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Zc:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Jc:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case $c:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Kc:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case jc:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case Qc:case eu:case tu:return Math.ceil(n/4)*Math.ceil(e/4)*16;case nu:case iu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case ru:case su:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Gv(n){switch(n){case Ci:case pf:return{byteLength:1,components:1};case so:case mf:case oo:return{byteLength:2,components:1};case Cc:case Rc:return{byteLength:2,components:4};case or:case Ec:case pi:return{byteLength:4,components:1};case gf:case xf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function gg(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function Wv(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,h=c.byteLength,f=n.createBuffer();n.bindBuffer(l,f),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:h}}function i(a,l,c){let u=l.array,h=l.updateRanges;if(n.bindBuffer(c,a),h.length===0)n.bufferSubData(c,0,u);else{h.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<h.length;p++){let g=h[f],x=h[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,h[f]=x)}h.length=f+1;for(let p=0,g=h.length;p<g;p++){let x=h[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Xv=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,qv=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Yv=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Zv=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Jv=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,$v=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Kv=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,jv=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Qv=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,e_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,t_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,n_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,i_=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,r_=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,s_=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,o_=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,a_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,l_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,c_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,u_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,h_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,f_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,d_=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,p_=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,m_=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,g_=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,x_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,y_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,v_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,__=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,M_="gl_FragColor = linearToOutputTexel( gl_FragColor );",b_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,S_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,w_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,T_=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,A_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,E_=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,C_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,R_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,I_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,P_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,L_=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,D_=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,U_=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,N_=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,F_=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,B_=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,O_=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,k_=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,z_=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,V_=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,H_=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,G_=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,W_=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,X_=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,q_=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Y_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Z_=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,J_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$_=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,K_=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,j_=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Q_=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,eM=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,tM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,nM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,iM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,rM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,sM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,oM=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,aM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,lM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,cM=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,uM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,fM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,dM=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,pM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,mM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,gM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,xM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,yM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vM=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,_M=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,MM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,bM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,SM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,wM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,TM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,AM=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		float depth = unpackRGBAToDepth( texture2D( depths, uv ) );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			return step( depth, compare );
		#else
			return step( compare, depth );
		#endif
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow( sampler2D shadow, vec2 uv, float compare ) {
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		#ifdef USE_REVERSED_DEPTH_BUFFER
			float hard_shadow = step( distribution.x, compare );
		#else
			float hard_shadow = step( compare, distribution.x );
		#endif
		if ( hard_shadow != 1.0 ) {
			float distance = compare - distribution.x;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,EM=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,CM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,RM=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,IM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,PM=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,LM=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,DM=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,UM=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,NM=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,FM=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,BM=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,OM=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,kM=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,zM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,VM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,HM=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,GM=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,WM=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,XM=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,qM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,YM=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ZM=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,JM=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$M=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,KM=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,jM=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,QM=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,eb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,tb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,nb=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ib=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,rb=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,sb=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ob=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,ab=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,lb=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,cb=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,ub=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,hb=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,fb=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,db=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,pb=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,mb=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,gb=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,xb=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,yb=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,vb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,_b=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Mb=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,bb=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Sb=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,rt={alphahash_fragment:Xv,alphahash_pars_fragment:qv,alphamap_fragment:Yv,alphamap_pars_fragment:Zv,alphatest_fragment:Jv,alphatest_pars_fragment:$v,aomap_fragment:Kv,aomap_pars_fragment:jv,batching_pars_vertex:Qv,batching_vertex:e_,begin_vertex:t_,beginnormal_vertex:n_,bsdfs:i_,iridescence_fragment:r_,bumpmap_pars_fragment:s_,clipping_planes_fragment:o_,clipping_planes_pars_fragment:a_,clipping_planes_pars_vertex:l_,clipping_planes_vertex:c_,color_fragment:u_,color_pars_fragment:h_,color_pars_vertex:f_,color_vertex:d_,common:p_,cube_uv_reflection_fragment:m_,defaultnormal_vertex:g_,displacementmap_pars_vertex:x_,displacementmap_vertex:y_,emissivemap_fragment:v_,emissivemap_pars_fragment:__,colorspace_fragment:M_,colorspace_pars_fragment:b_,envmap_fragment:S_,envmap_common_pars_fragment:w_,envmap_pars_fragment:T_,envmap_pars_vertex:A_,envmap_physical_pars_fragment:B_,envmap_vertex:E_,fog_vertex:C_,fog_pars_vertex:R_,fog_fragment:I_,fog_pars_fragment:P_,gradientmap_pars_fragment:L_,lightmap_pars_fragment:D_,lights_lambert_fragment:U_,lights_lambert_pars_fragment:N_,lights_pars_begin:F_,lights_toon_fragment:O_,lights_toon_pars_fragment:k_,lights_phong_fragment:z_,lights_phong_pars_fragment:V_,lights_physical_fragment:H_,lights_physical_pars_fragment:G_,lights_fragment_begin:W_,lights_fragment_maps:X_,lights_fragment_end:q_,logdepthbuf_fragment:Y_,logdepthbuf_pars_fragment:Z_,logdepthbuf_pars_vertex:J_,logdepthbuf_vertex:$_,map_fragment:K_,map_pars_fragment:j_,map_particle_fragment:Q_,map_particle_pars_fragment:eM,metalnessmap_fragment:tM,metalnessmap_pars_fragment:nM,morphinstance_vertex:iM,morphcolor_vertex:rM,morphnormal_vertex:sM,morphtarget_pars_vertex:oM,morphtarget_vertex:aM,normal_fragment_begin:lM,normal_fragment_maps:cM,normal_pars_fragment:uM,normal_pars_vertex:hM,normal_vertex:fM,normalmap_pars_fragment:dM,clearcoat_normal_fragment_begin:pM,clearcoat_normal_fragment_maps:mM,clearcoat_pars_fragment:gM,iridescence_pars_fragment:xM,opaque_fragment:yM,packing:vM,premultiplied_alpha_fragment:_M,project_vertex:MM,dithering_fragment:bM,dithering_pars_fragment:SM,roughnessmap_fragment:wM,roughnessmap_pars_fragment:TM,shadowmap_pars_fragment:AM,shadowmap_pars_vertex:EM,shadowmap_vertex:CM,shadowmask_pars_fragment:RM,skinbase_vertex:IM,skinning_pars_vertex:PM,skinning_vertex:LM,skinnormal_vertex:DM,specularmap_fragment:UM,specularmap_pars_fragment:NM,tonemapping_fragment:FM,tonemapping_pars_fragment:BM,transmission_fragment:OM,transmission_pars_fragment:kM,uv_pars_fragment:zM,uv_pars_vertex:VM,uv_vertex:HM,worldpos_vertex:GM,background_vert:WM,background_frag:XM,backgroundCube_vert:qM,backgroundCube_frag:YM,cube_vert:ZM,cube_frag:JM,depth_vert:$M,depth_frag:KM,distanceRGBA_vert:jM,distanceRGBA_frag:QM,equirect_vert:eb,equirect_frag:tb,linedashed_vert:nb,linedashed_frag:ib,meshbasic_vert:rb,meshbasic_frag:sb,meshlambert_vert:ob,meshlambert_frag:ab,meshmatcap_vert:lb,meshmatcap_frag:cb,meshnormal_vert:ub,meshnormal_frag:hb,meshphong_vert:fb,meshphong_frag:db,meshphysical_vert:pb,meshphysical_frag:mb,meshtoon_vert:gb,meshtoon_frag:xb,points_vert:yb,points_frag:vb,shadow_vert:_b,shadow_frag:Mb,sprite_vert:bb,sprite_frag:Sb},ye={common:{diffuse:{value:new Ne(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new tt}},envmap:{envMap:{value:null},envMapRotation:{value:new tt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new tt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new tt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new tt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new tt},normalScale:{value:new Je(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new tt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new tt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new tt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new tt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ne(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ne(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0},uvTransform:{value:new tt}},sprite:{diffuse:{value:new Ne(16777215)},opacity:{value:1},center:{value:new Je(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new tt},alphaMap:{value:null},alphaMapTransform:{value:new tt},alphaTest:{value:0}}},Oi={basic:{uniforms:Rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Rn([ye.common,ye.specularmap,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},specular:{value:new Ne(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Rn([ye.common,ye.envmap,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.roughnessmap,ye.metalnessmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Rn([ye.common,ye.aomap,ye.lightmap,ye.emissivemap,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.gradientmap,ye.fog,ye.lights,{emissive:{value:new Ne(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Rn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,ye.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Rn([ye.points,ye.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Rn([ye.common,ye.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Rn([ye.common,ye.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Rn([ye.common,ye.bumpmap,ye.normalmap,ye.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Rn([ye.sprite,ye.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new tt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new tt}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Rn([ye.common,ye.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Rn([ye.lights,ye.fog,{color:{value:new Ne(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Oi.physical={uniforms:Rn([Oi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new tt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new tt},clearcoatNormalScale:{value:new Je(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new tt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new tt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new tt},sheen:{value:0},sheenColor:{value:new Ne(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new tt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new tt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new tt},transmissionSamplerSize:{value:new Je},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new tt},attenuationDistance:{value:0},attenuationColor:{value:new Ne(0)},specularColor:{value:new Ne(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new tt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new tt},anisotropyVector:{value:new Je},anisotropyMap:{value:null},anisotropyMapTransform:{value:new tt}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var ou={r:0,b:0,g:0},us=new ni,wb=new Ue;function Tb(n,e,t,i,r,s,o){let a=new Ne(0),l=s===!0?0:1,c,u,h=null,f=0,p=null;function g(b){let M=b.isScene===!0?b.background:null;return M&&M.isTexture&&(M=(b.backgroundBlurriness>0?t:e).get(M)),M}function x(b){let M=!1,y=g(b);y===null?d(a,l):y&&y.isColor&&(d(y,1),M=!0);let v=n.xr.getEnvironmentBlendMode();v==="additive"?i.buffers.color.setClear(0,0,0,1,o):v==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||M)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(b,M){let y=g(M);y&&(y.isCubeTexture||y.mapping===_a)?(u===void 0&&(u=new pt(new Rr(1,1,1),new xn({name:"BackgroundCubeMaterial",uniforms:cs(Oi.backgroundCube.uniforms),vertexShader:Oi.backgroundCube.vertexShader,fragmentShader:Oi.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(v,w,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),us.copy(M.backgroundRotation),us.x*=-1,us.y*=-1,us.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(us.y*=-1,us.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(wb.makeRotationFromEuler(us)),u.material.toneMapped=at.getTransfer(y.colorSpace)!==vt,(h!==y||f!==y.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,h=y,f=y.version,p=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new pt(new Ai(2,2),new xn({name:"BackgroundMaterial",uniforms:cs(Oi.background.uniforms),vertexShader:Oi.background.vertexShader,fragmentShader:Oi.background.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,c.material.toneMapped=at.getTransfer(y.colorSpace)!==vt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(h!==y||f!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,h=y,f=y.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function d(b,M){b.getRGB(ou,Ef(n)),i.buffers.color.setClear(ou.r,ou.g,ou.b,M,o)}function _(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,M=1){a.set(b),l=M,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,d(a,l)},render:x,addToRenderList:m,dispose:_}}function Ab(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=f(null),s=r,o=!1;function a(S,E,R,C,P){let U=!1,B=h(C,R,E);s!==B&&(s=B,c(s.object)),U=p(S,C,R,P),U&&g(S,C,R,P),P!==null&&e.update(P,n.ELEMENT_ARRAY_BUFFER),(U||o)&&(o=!1,M(S,E,R,C),P!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return n.createVertexArray()}function c(S){return n.bindVertexArray(S)}function u(S){return n.deleteVertexArray(S)}function h(S,E,R){let C=R.wireframe===!0,P=i[S.id];P===void 0&&(P={},i[S.id]=P);let U=P[E.id];U===void 0&&(U={},P[E.id]=U);let B=U[C];return B===void 0&&(B=f(l()),U[C]=B),B}function f(S){let E=[],R=[],C=[];for(let P=0;P<t;P++)E[P]=0,R[P]=0,C[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:C,object:S,attributes:{},index:null}}function p(S,E,R,C){let P=s.attributes,U=E.attributes,B=0,z=R.getAttributes();for(let O in z)if(z[O].location>=0){let ee=P[O],V=U[O];if(V===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(V=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(V=S.instanceColor)),ee===void 0||ee.attribute!==V||V&&ee.data!==V.data)return!0;B++}return s.attributesNum!==B||s.index!==C}function g(S,E,R,C){let P={},U=E.attributes,B=0,z=R.getAttributes();for(let O in z)if(z[O].location>=0){let ee=U[O];ee===void 0&&(O==="instanceMatrix"&&S.instanceMatrix&&(ee=S.instanceMatrix),O==="instanceColor"&&S.instanceColor&&(ee=S.instanceColor));let V={};V.attribute=ee,ee&&ee.data&&(V.data=ee.data),P[O]=V,B++}s.attributes=P,s.attributesNum=B,s.index=C}function x(){let S=s.newAttributes;for(let E=0,R=S.length;E<R;E++)S[E]=0}function m(S){d(S,0)}function d(S,E){let R=s.newAttributes,C=s.enabledAttributes,P=s.attributeDivisors;R[S]=1,C[S]===0&&(n.enableVertexAttribArray(S),C[S]=1),P[S]!==E&&(n.vertexAttribDivisor(S,E),P[S]=E)}function _(){let S=s.newAttributes,E=s.enabledAttributes;for(let R=0,C=E.length;R<C;R++)E[R]!==S[R]&&(n.disableVertexAttribArray(R),E[R]=0)}function b(S,E,R,C,P,U,B){B===!0?n.vertexAttribIPointer(S,E,R,P,U):n.vertexAttribPointer(S,E,R,C,P,U)}function M(S,E,R,C){x();let P=C.attributes,U=R.getAttributes(),B=E.defaultAttributeValues;for(let z in U){let O=U[z];if(O.location>=0){let J=P[z];if(J===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),J!==void 0){let ee=J.normalized,V=J.itemSize,te=e.get(J);if(te===void 0)continue;let de=te.buffer,me=te.type,re=te.bytesPerElement,W=me===n.INT||me===n.UNSIGNED_INT||J.gpuType===Ec;if(J.isInterleavedBufferAttribute){let G=J.data,$=G.stride,K=J.offset;if(G.isInstancedInterleavedBuffer){for(let oe=0;oe<O.locationSize;oe++)d(O.location+oe,G.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let oe=0;oe<O.locationSize;oe++)m(O.location+oe);n.bindBuffer(n.ARRAY_BUFFER,de);for(let oe=0;oe<O.locationSize;oe++)b(O.location+oe,V/O.locationSize,me,ee,$*re,(K+V/O.locationSize*oe)*re,W)}else{if(J.isInstancedBufferAttribute){for(let G=0;G<O.locationSize;G++)d(O.location+G,J.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=J.meshPerAttribute*J.count)}else for(let G=0;G<O.locationSize;G++)m(O.location+G);n.bindBuffer(n.ARRAY_BUFFER,de);for(let G=0;G<O.locationSize;G++)b(O.location+G,V/O.locationSize,me,ee,V*re,V/O.locationSize*G*re,W)}}else if(B!==void 0){let ee=B[z];if(ee!==void 0)switch(ee.length){case 2:n.vertexAttrib2fv(O.location,ee);break;case 3:n.vertexAttrib3fv(O.location,ee);break;case 4:n.vertexAttrib4fv(O.location,ee);break;default:n.vertexAttrib1fv(O.location,ee)}}}}_()}function y(){T();for(let S in i){let E=i[S];for(let R in E){let C=E[R];for(let P in C)u(C[P].object),delete C[P];delete E[R]}delete i[S]}}function v(S){if(i[S.id]===void 0)return;let E=i[S.id];for(let R in E){let C=E[R];for(let P in C)u(C[P].object),delete C[P];delete E[R]}delete i[S.id]}function w(S){for(let E in i){let R=i[E];if(R[S.id]===void 0)continue;let C=R[S.id];for(let P in C)u(C[P].object),delete C[P];delete R[S.id]}}function T(){A(),o=!0,s!==r&&(s=r,c(s.object))}function A(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:A,dispose:y,releaseStatesOfGeometry:v,releaseStatesOfProgram:w,initAttributes:x,enableAttribute:m,disableUnusedAttributes:_}}function Eb(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,h){h!==0&&(n.drawArraysInstanced(i,c,u,h),t.update(u,i,h))}function a(c,u,h){if(h===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,h);let p=0;for(let g=0;g<h;g++)p+=u[g];t.update(p,i,1)}function l(c,u,h,f){if(h===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,f,0,h);let g=0;for(let x=0;x<h;x++)g+=u[x]*f[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Cb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let w=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(w){return!(w!==Wn&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(w){let T=w===oo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(w!==Ci&&i.convert(w)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==pi&&!T)}function l(w){if(w==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let h=t.logarithmicDepthBuffer===!0,f=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),_=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),M=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=g>0,v=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:h,reversedDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:_,maxVaryings:b,maxFragmentUniforms:M,vertexTextures:y,maxSamples:v}}function Rb(n){let e=this,t=null,i=0,r=!1,s=!1,o=new mn,a=new tt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,f){let p=h.length!==0||f||i!==0||r;return r=f,i=h.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(h,f){t=u(h,f,0)},this.setState=function(h,f,p){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,d=n.get(h);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let _=s?0:i,b=_*4,M=d.clippingState||null;l.value=M,M=u(g,f,b,p);for(let y=0;y!==b;++y)M[y]=t[y];d.clippingState=M,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=_}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(h,f,p,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,_=f.matrixWorldInverse;a.getNormalMatrix(_),(m===null||m.length<d)&&(m=new Float32Array(d));for(let b=0,M=p;b!==x;++b,M+=4)o.copy(h[b]).applyMatrix4(_,a),o.normal.toArray(m,M),m[M+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function Ib(n){let e=new WeakMap;function t(o,a){return a===wc?o.mapping=as:a===Tc&&(o.mapping=ls),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===wc||a===Tc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ql(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var ho=4,Ym=[.125,.215,.35,.446,.526,.582],ds=20,Pf=new Ei,Zm=new Ne,Lf=null,Df=0,Uf=0,Nf=!1,fs=(1+Math.sqrt(5))/2,uo=1/fs,Jm=[new D(-fs,uo,0),new D(fs,uo,0),new D(-uo,0,fs),new D(uo,0,fs),new D(0,fs,-uo),new D(0,fs,uo),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Pb=new D,cu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Pb}=s;Lf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=jm(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Km(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Lf,Df,Uf),this._renderer.xr.enabled=Nf,e.scissorTest=!1,au(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===as||e.mapping===ls?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Lf=this._renderer.getRenderTarget(),Df=this._renderer.getActiveCubeFace(),Uf=this._renderer.getActiveMipmapLevel(),Nf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:wi,minFilter:wi,generateMipmaps:!1,type:oo,format:Wn,colorSpace:is,depthBuffer:!1},r=$m(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=$m(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Lb(s)),this._blurMaterial=Db(s,e,t)}return r}_compileMaterial(e){let t=new pt(this._lodPlanes[0],e);this._renderer.compile(t,Pf)}_sceneToCubeUV(e,t,i,r,s){let l=new pn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,p=h.toneMapping;h.getClearColor(Zm),h.toneMapping=sr,h.autoClear=!1,h.state.buffers.depth.getReversed()&&(h.setRenderTarget(r),h.clearDepth(),h.setRenderTarget(null));let x=new Cr({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),m=new pt(new Rr,x),d=!1,_=e.background;_?_.isColor&&(x.color.copy(_),e.background=null,d=!0):(x.color.copy(Zm),d=!0);for(let b=0;b<6;b++){let M=b%3;M===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):M===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));let y=this._cubeSize;au(r,M*y,b>2?y:0,y,y),h.setRenderTarget(r),d&&h.render(m,l),h.render(e,l)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=p,h.autoClear=f,e.background=_}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===as||e.mapping===ls;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=jm()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Km());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new pt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;au(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Pf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Jm[(r-s-1)%Jm.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new pt(this._lodPlanes[r],c),f=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ds-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):ds;m>ds&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ds}`);let d=[],_=0;for(let w=0;w<ds;++w){let T=w/x,A=Math.exp(-T*T/2);d.push(A),w===0?_+=A:w<m&&(_+=2*A)}for(let w=0;w<d.length;w++)d[w]=d[w]/_;f.envMap.value=e.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=o==="latitudinal",a&&(f.poleAxis.value=a);let{_lodMax:b}=this;f.dTheta.value=g,f.mipInt.value=b-i;let M=this._sizeLods[r],y=3*M*(r>b-ho?r-b+ho:0),v=4*(this._cubeSize-M);au(t,y,v,3*M,2*M),l.setRenderTarget(t),l.render(h,Pf)}};function Lb(n){let e=[],t=[],i=[],r=n,s=n-ho+1+Ym.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-ho?l=Ym[o-n+ho-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,h=1+c,f=[u,u,h,u,h,h,u,u,h,h,u,h],p=6,g=6,x=3,m=2,d=1,_=new Float32Array(x*g*p),b=new Float32Array(m*g*p),M=new Float32Array(d*g*p);for(let v=0;v<p;v++){let w=v%3*2/3-1,T=v>2?0:-1,A=[w,T,0,w+2/3,T,0,w+2/3,T+1,0,w,T,0,w+2/3,T+1,0,w,T+1,0];_.set(A,x*g*v),b.set(f,m*g*v);let S=[v,v,v,v,v,v];M.set(S,d*g*v)}let y=new Mt;y.setAttribute("position",new ut(_,x)),y.setAttribute("uv",new ut(b,m)),y.setAttribute("faceIndex",new ut(M,d)),e.push(y),r>ho&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function $m(n,e,t){let i=new mi(n,e,t);return i.texture.mapping=_a,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function au(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Db(n,e,t){let i=new Float32Array(ds),r=new D(0,1,0);return new xn({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Km(){return new xn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function jm(){return new xn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xf(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:rr,depthTest:!1,depthWrite:!1})}function Xf(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Ub(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===wc||l===Tc,u=l===as||l===ls;if(c||u){let h=e.get(a),f=h!==void 0?h.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==f)return t===null&&(t=new cu(n)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),h.texture;if(h!==void 0)return h.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new cu(n)),h=c?t.fromEquirectangular(a):t.fromCubemap(a),h.texture.pmremVersion=a.pmremVersion,e.set(a,h),a.addEventListener("dispose",s),h.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function Nb(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Js("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Fb(n,e,t,i){let r={},s=new WeakMap;function o(h){let f=h.target;f.index!==null&&e.remove(f.index);for(let g in f.attributes)e.remove(f.attributes[g]);f.removeEventListener("dispose",o),delete r[f.id];let p=s.get(f);p&&(e.remove(p),s.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,t.memory.geometries--}function a(h,f){return r[f.id]===!0||(f.addEventListener("dispose",o),r[f.id]=!0,t.memory.geometries++),f}function l(h){let f=h.attributes;for(let p in f)e.update(f[p],n.ARRAY_BUFFER)}function c(h){let f=[],p=h.index,g=h.attributes.position,x=0;if(p!==null){let _=p.array;x=p.version;for(let b=0,M=_.length;b<M;b+=3){let y=_[b+0],v=_[b+1],w=_[b+2];f.push(y,v,v,w,w,y)}}else if(g!==void 0){let _=g.array;x=g.version;for(let b=0,M=_.length/3-1;b<M;b+=3){let y=b+0,v=b+1,w=b+2;f.push(y,v,v,w,w,y)}}else return;let m=new(Af(f)?Qo:jo)(f,1);m.version=x;let d=s.get(h);d&&e.remove(d),s.set(h,m)}function u(h){let f=s.get(h);if(f){let p=h.index;p!==null&&f.version<p.version&&c(h)}else c(h);return s.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Bb(n,e,t){let i;function r(f){i=f}let s,o;function a(f){s=f.type,o=f.bytesPerElement}function l(f,p){n.drawElements(i,p,s,f*o),t.update(p,i,1)}function c(f,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,f*o,g),t.update(p,i,g))}function u(f,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function h(f,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,f,0,x,0,g);let d=0;for(let _=0;_<g;_++)d+=p[_]*x[_];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=h}function Ob(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function kb(n,e,t){let i=new WeakMap,r=new Rt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,h=u!==void 0?u.length:0,f=i.get(a);if(f===void 0||f.count!==h){let A=function(){w.dispose(),i.delete(a),a.removeEventListener("dispose",A)};f!==void 0&&f.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],b=0;p===!0&&(b=1),g===!0&&(b=2),x===!0&&(b=3);let M=a.attributes.position.count*b,y=1;M>e.maxTextureSize&&(y=Math.ceil(M/e.maxTextureSize),M=e.maxTextureSize);let v=new Float32Array(M*y*4*h),w=new Ko(v,M,y,h);w.type=pi,w.needsUpdate=!0;let T=b*4;for(let S=0;S<h;S++){let E=m[S],R=d[S],C=_[S],P=M*y*4*S;for(let U=0;U<E.count;U++){let B=U*T;p===!0&&(r.fromBufferAttribute(E,U),v[P+B+0]=r.x,v[P+B+1]=r.y,v[P+B+2]=r.z,v[P+B+3]=0),g===!0&&(r.fromBufferAttribute(R,U),v[P+B+4]=r.x,v[P+B+5]=r.y,v[P+B+6]=r.z,v[P+B+7]=0),x===!0&&(r.fromBufferAttribute(C,U),v[P+B+8]=r.x,v[P+B+9]=r.y,v[P+B+10]=r.z,v[P+B+11]=C.itemSize===4?r.w:1)}}f={count:h,texture:w,size:new Je(M,y)},i.set(a,f),a.addEventListener("dispose",A)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",f.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",f.size)}return{update:s}}function zb(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,h=e.get(l,u);if(r.get(h)!==c&&(e.update(h),r.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;r.get(f)!==c&&(f.update(),r.set(f,c))}return h}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var xg=new jt,Qm=new rs(1,1),yg=new Ko,vg=new Kl,_g=new ta,eg=[],tg=[],ng=new Float32Array(16),ig=new Float32Array(9),rg=new Float32Array(4);function mo(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=eg[r];if(s===void 0&&(s=new Float32Array(r),eg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function tn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function nn(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function hu(n,e){let t=tg[e];t===void 0&&(t=new Int32Array(e),tg[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function Vb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function Hb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2fv(this.addr,e),nn(t,e)}}function Gb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;n.uniform3fv(this.addr,e),nn(t,e)}}function Wb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4fv(this.addr,e),nn(t,e)}}function Xb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;rg.set(i),n.uniformMatrix2fv(this.addr,!1,rg),nn(t,i)}}function qb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;ig.set(i),n.uniformMatrix3fv(this.addr,!1,ig),nn(t,i)}}function Yb(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(tn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,i))return;ng.set(i),n.uniformMatrix4fv(this.addr,!1,ng),nn(t,i)}}function Zb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function Jb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2iv(this.addr,e),nn(t,e)}}function $b(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3iv(this.addr,e),nn(t,e)}}function Kb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4iv(this.addr,e),nn(t,e)}}function jb(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function Qb(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;n.uniform2uiv(this.addr,e),nn(t,e)}}function eS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;n.uniform3uiv(this.addr,e),nn(t,e)}}function tS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;n.uniform4uiv(this.addr,e),nn(t,e)}}function nS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(Qm.compareFunction=Sf,s=Qm):s=xg,t.setTexture2D(e||s,r)}function iS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||vg,r)}function rS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||_g,r)}function sS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||yg,r)}function oS(n){switch(n){case 5126:return Vb;case 35664:return Hb;case 35665:return Gb;case 35666:return Wb;case 35674:return Xb;case 35675:return qb;case 35676:return Yb;case 5124:case 35670:return Zb;case 35667:case 35671:return Jb;case 35668:case 35672:return $b;case 35669:case 35673:return Kb;case 5125:return jb;case 36294:return Qb;case 36295:return eS;case 36296:return tS;case 35678:case 36198:case 36298:case 36306:case 35682:return nS;case 35679:case 36299:case 36307:return iS;case 35680:case 36300:case 36308:case 36293:return rS;case 36289:case 36303:case 36311:case 36292:return sS}}function aS(n,e){n.uniform1fv(this.addr,e)}function lS(n,e){let t=mo(e,this.size,2);n.uniform2fv(this.addr,t)}function cS(n,e){let t=mo(e,this.size,3);n.uniform3fv(this.addr,t)}function uS(n,e){let t=mo(e,this.size,4);n.uniform4fv(this.addr,t)}function hS(n,e){let t=mo(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function fS(n,e){let t=mo(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function dS(n,e){let t=mo(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function pS(n,e){n.uniform1iv(this.addr,e)}function mS(n,e){n.uniform2iv(this.addr,e)}function gS(n,e){n.uniform3iv(this.addr,e)}function xS(n,e){n.uniform4iv(this.addr,e)}function yS(n,e){n.uniform1uiv(this.addr,e)}function vS(n,e){n.uniform2uiv(this.addr,e)}function _S(n,e){n.uniform3uiv(this.addr,e)}function MS(n,e){n.uniform4uiv(this.addr,e)}function bS(n,e,t){let i=this.cache,r=e.length,s=hu(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||xg,s[o])}function SS(n,e,t){let i=this.cache,r=e.length,s=hu(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||vg,s[o])}function wS(n,e,t){let i=this.cache,r=e.length,s=hu(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||_g,s[o])}function TS(n,e,t){let i=this.cache,r=e.length,s=hu(t,r);tn(i,s)||(n.uniform1iv(this.addr,s),nn(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||yg,s[o])}function AS(n){switch(n){case 5126:return aS;case 35664:return lS;case 35665:return cS;case 35666:return uS;case 35674:return hS;case 35675:return fS;case 35676:return dS;case 5124:case 35670:return pS;case 35667:case 35671:return mS;case 35668:case 35672:return gS;case 35669:case 35673:return xS;case 5125:return yS;case 36294:return vS;case 36295:return _S;case 36296:return MS;case 35678:case 36198:case 36298:case 36306:case 35682:return bS;case 35679:case 36299:case 36307:return SS;case 35680:case 36300:case 36308:case 36293:return wS;case 36289:case 36303:case 36311:case 36292:return TS}}var Bf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=oS(t.type)}},Of=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=AS(t.type)}},kf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Ff=/(\w+)(\])?(\[|\.)?/g;function sg(n,e){n.seq.push(e),n.map[e.id]=e}function ES(n,e,t){let i=n.name,r=i.length;for(Ff.lastIndex=0;;){let s=Ff.exec(i),o=Ff.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){sg(t,c===void 0?new Bf(a,n,e):new Of(a,n,e));break}else{let h=t.map[a];h===void 0&&(h=new kf(a),sg(t,h)),t=h}}}var fo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);ES(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function og(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var CS=37297,RS=0;function IS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var ag=new tt;function PS(n){at._getMatrix(ag,at.workingColorSpace,n);let e=`mat3( ${ag.elements.map(t=>t.toFixed(4))} )`;switch(at.getTransfer(n)){case Zo:return[e,"LinearTransferOETF"];case vt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function lg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+IS(n.getShaderSource(e),a)}else return s}function LS(n,e){let t=PS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function DS(n,e){let t;switch(e){case _m:t="Linear";break;case Mm:t="Reinhard";break;case bm:t="Cineon";break;case Sm:t="ACESFilmic";break;case Tm:t="AgX";break;case Am:t="Neutral";break;case wm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var lu=new D;function US(){at.getLuminanceCoefficients(lu);let n=lu.x.toFixed(4),e=lu.y.toFixed(4),t=lu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function NS(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ea).join(`
`)}function FS(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function BS(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ea(n){return n!==""}function cg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function ug(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var OS=/^[ \t]*#include +<([\w\d./]+)>/gm;function zf(n){return n.replace(OS,zS)}var kS=new Map;function zS(n,e){let t=rt[e];if(t===void 0){let i=kS.get(e);if(i!==void 0)t=rt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return zf(t)}var VS=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function hg(n){return n.replace(VS,HS)}function HS(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function fg(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function GS(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===cf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===tm?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Bi&&(e="SHADOWMAP_TYPE_VSM"),e}function WS(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case as:case ls:e="ENVMAP_TYPE_CUBE";break;case _a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function XS(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ls:e="ENVMAP_MODE_REFRACTION";break}return e}function qS(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Sc:e="ENVMAP_BLENDING_MULTIPLY";break;case ym:e="ENVMAP_BLENDING_MIX";break;case vm:e="ENVMAP_BLENDING_ADD";break}return e}function YS(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function ZS(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=GS(t),c=WS(t),u=XS(t),h=qS(t),f=YS(t),p=NS(t),g=FS(s),x=r.createProgram(),m,d,_=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ea).join(`
`),d.length>0&&(d+=`
`)):(m=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ea).join(`
`),d=[fg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==sr?"#define TONE_MAPPING":"",t.toneMapping!==sr?rt.tonemapping_pars_fragment:"",t.toneMapping!==sr?DS("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,LS("linearToOutputTexel",t.outputColorSpace),US(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ea).join(`
`)),o=zf(o),o=cg(o,t),o=ug(o,t),a=zf(a),a=cg(a,t),a=ug(a,t),o=hg(o),a=hg(a),t.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===wf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===wf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let b=_+m+o,M=_+d+a,y=og(r,r.VERTEX_SHADER,b),v=og(r,r.FRAGMENT_SHADER,M);r.attachShader(x,y),r.attachShader(x,v),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function w(E){if(n.debug.checkShaderErrors){let R=r.getProgramInfoLog(x)||"",C=r.getShaderInfoLog(y)||"",P=r.getShaderInfoLog(v)||"",U=R.trim(),B=C.trim(),z=P.trim(),O=!0,J=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,y,v);else{let ee=lg(r,y,"vertex"),V=lg(r,v,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+U+`
`+ee+`
`+V)}else U!==""?console.warn("THREE.WebGLProgram: Program Info Log:",U):(B===""||z==="")&&(J=!1);J&&(E.diagnostics={runnable:O,programLog:U,vertexShader:{log:B,prefix:m},fragmentShader:{log:z,prefix:d}})}r.deleteShader(y),r.deleteShader(v),T=new fo(r,x),A=BS(r,x)}let T;this.getUniforms=function(){return T===void 0&&w(this),T};let A;this.getAttributes=function(){return A===void 0&&w(this),A};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(x,CS)),S},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=RS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=y,this.fragmentShader=v,this}var JS=0,Vf=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Hf(e),t.set(e,i)),i}},Hf=class{constructor(e){this.id=JS++,this.code=e,this.usedTimes=0}};function $S(n,e,t,i,r,s,o){let a=new Ks,l=new Vf,c=new Set,u=[],h=r.logarithmicDepthBuffer,f=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(A){return c.add(A),A===0?"uv":`uv${A}`}function m(A,S,E,R,C){let P=R.fog,U=C.geometry,B=A.isMeshStandardMaterial?R.environment:null,z=(A.isMeshStandardMaterial?t:e).get(A.envMap||B),O=z&&z.mapping===_a?z.image.height:null,J=g[A.type];A.precision!==null&&(p=r.getMaxPrecision(A.precision),p!==A.precision&&console.warn("THREE.WebGLProgram.getParameters:",A.precision,"not supported, using",p,"instead."));let ee=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,V=ee!==void 0?ee.length:0,te=0;U.morphAttributes.position!==void 0&&(te=1),U.morphAttributes.normal!==void 0&&(te=2),U.morphAttributes.color!==void 0&&(te=3);let de,me,re,W;if(J){let gt=Oi[J];de=gt.vertexShader,me=gt.fragmentShader}else de=A.vertexShader,me=A.fragmentShader,l.update(A),re=l.getVertexShaderID(A),W=l.getFragmentShaderID(A);let G=n.getRenderTarget(),$=n.state.buffers.depth.getReversed(),K=C.isInstancedMesh===!0,oe=C.isBatchedMesh===!0,Fe=!!A.map,it=!!A.matcap,F=!!z,qe=!!A.aoMap,Ie=!!A.lightMap,be=!!A.bumpMap,xe=!!A.normalMap,Qe=!!A.displacementMap,Te=!!A.emissiveMap,Xe=!!A.metalnessMap,ct=!!A.roughnessMap,Tt=A.anisotropy>0,N=A.clearcoat>0,I=A.dispersion>0,q=A.iridescence>0,Q=A.sheen>0,ie=A.transmission>0,j=Tt&&!!A.anisotropyMap,ze=N&&!!A.clearcoatMap,pe=N&&!!A.clearcoatNormalMap,Be=N&&!!A.clearcoatRoughnessMap,Oe=q&&!!A.iridescenceMap,he=q&&!!A.iridescenceThicknessMap,Me=Q&&!!A.sheenColorMap,Ze=Q&&!!A.sheenRoughnessMap,ke=!!A.specularMap,ve=!!A.specularColorMap,nt=!!A.specularIntensityMap,k=ie&&!!A.transmissionMap,fe=ie&&!!A.thicknessMap,ge=!!A.gradientMap,Ce=!!A.alphaMap,le=A.alphaTest>0,ne=!!A.alphaHash,De=!!A.extensions,je=sr;A.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(je=n.toneMapping);let At={shaderID:J,shaderType:A.type,shaderName:A.name,vertexShader:de,fragmentShader:me,defines:A.defines,customVertexShaderID:re,customFragmentShaderID:W,isRawShaderMaterial:A.isRawShaderMaterial===!0,glslVersion:A.glslVersion,precision:p,batching:oe,batchingColor:oe&&C._colorsTexture!==null,instancing:K,instancingColor:K&&C.instanceColor!==null,instancingMorph:K&&C.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:G===null?n.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:is,alphaToCoverage:!!A.alphaToCoverage,map:Fe,matcap:it,envMap:F,envMapMode:F&&z.mapping,envMapCubeUVHeight:O,aoMap:qe,lightMap:Ie,bumpMap:be,normalMap:xe,displacementMap:f&&Qe,emissiveMap:Te,normalMapObjectSpace:xe&&A.normalMapType===Im,normalMapTangentSpace:xe&&A.normalMapType===bf,metalnessMap:Xe,roughnessMap:ct,anisotropy:Tt,anisotropyMap:j,clearcoat:N,clearcoatMap:ze,clearcoatNormalMap:pe,clearcoatRoughnessMap:Be,dispersion:I,iridescence:q,iridescenceMap:Oe,iridescenceThicknessMap:he,sheen:Q,sheenColorMap:Me,sheenRoughnessMap:Ze,specularMap:ke,specularColorMap:ve,specularIntensityMap:nt,transmission:ie,transmissionMap:k,thicknessMap:fe,gradientMap:ge,opaque:A.transparent===!1&&A.blending===ts&&A.alphaToCoverage===!1,alphaMap:Ce,alphaTest:le,alphaHash:ne,combine:A.combine,mapUv:Fe&&x(A.map.channel),aoMapUv:qe&&x(A.aoMap.channel),lightMapUv:Ie&&x(A.lightMap.channel),bumpMapUv:be&&x(A.bumpMap.channel),normalMapUv:xe&&x(A.normalMap.channel),displacementMapUv:Qe&&x(A.displacementMap.channel),emissiveMapUv:Te&&x(A.emissiveMap.channel),metalnessMapUv:Xe&&x(A.metalnessMap.channel),roughnessMapUv:ct&&x(A.roughnessMap.channel),anisotropyMapUv:j&&x(A.anisotropyMap.channel),clearcoatMapUv:ze&&x(A.clearcoatMap.channel),clearcoatNormalMapUv:pe&&x(A.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&x(A.clearcoatRoughnessMap.channel),iridescenceMapUv:Oe&&x(A.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(A.iridescenceThicknessMap.channel),sheenColorMapUv:Me&&x(A.sheenColorMap.channel),sheenRoughnessMapUv:Ze&&x(A.sheenRoughnessMap.channel),specularMapUv:ke&&x(A.specularMap.channel),specularColorMapUv:ve&&x(A.specularColorMap.channel),specularIntensityMapUv:nt&&x(A.specularIntensityMap.channel),transmissionMapUv:k&&x(A.transmissionMap.channel),thicknessMapUv:fe&&x(A.thicknessMap.channel),alphaMapUv:Ce&&x(A.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(xe||Tt),vertexColors:A.vertexColors,vertexAlphas:A.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!U.attributes.uv&&(Fe||Ce),fog:!!P,useFog:A.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:A.flatShading===!0&&A.wireframe===!1,sizeAttenuation:A.sizeAttenuation===!0,logarithmicDepthBuffer:h,reversedDepthBuffer:$,skinning:C.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:te,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:A.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:je,decodeVideoTexture:Fe&&A.map.isVideoTexture===!0&&at.getTransfer(A.map.colorSpace)===vt,decodeVideoTextureEmissive:Te&&A.emissiveMap.isVideoTexture===!0&&at.getTransfer(A.emissiveMap.colorSpace)===vt,premultipliedAlpha:A.premultipliedAlpha,doubleSided:A.side===zt,flipSided:A.side===yn,useDepthPacking:A.depthPacking>=0,depthPacking:A.depthPacking||0,index0AttributeName:A.index0AttributeName,extensionClipCullDistance:De&&A.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(De&&A.extensions.multiDraw===!0||oe)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:A.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function d(A){let S=[];if(A.shaderID?S.push(A.shaderID):(S.push(A.customVertexShaderID),S.push(A.customFragmentShaderID)),A.defines!==void 0)for(let E in A.defines)S.push(E),S.push(A.defines[E]);return A.isRawShaderMaterial===!1&&(_(S,A),b(S,A),S.push(n.outputColorSpace)),S.push(A.customProgramCacheKey),S.join()}function _(A,S){A.push(S.precision),A.push(S.outputColorSpace),A.push(S.envMapMode),A.push(S.envMapCubeUVHeight),A.push(S.mapUv),A.push(S.alphaMapUv),A.push(S.lightMapUv),A.push(S.aoMapUv),A.push(S.bumpMapUv),A.push(S.normalMapUv),A.push(S.displacementMapUv),A.push(S.emissiveMapUv),A.push(S.metalnessMapUv),A.push(S.roughnessMapUv),A.push(S.anisotropyMapUv),A.push(S.clearcoatMapUv),A.push(S.clearcoatNormalMapUv),A.push(S.clearcoatRoughnessMapUv),A.push(S.iridescenceMapUv),A.push(S.iridescenceThicknessMapUv),A.push(S.sheenColorMapUv),A.push(S.sheenRoughnessMapUv),A.push(S.specularMapUv),A.push(S.specularColorMapUv),A.push(S.specularIntensityMapUv),A.push(S.transmissionMapUv),A.push(S.thicknessMapUv),A.push(S.combine),A.push(S.fogExp2),A.push(S.sizeAttenuation),A.push(S.morphTargetsCount),A.push(S.morphAttributeCount),A.push(S.numDirLights),A.push(S.numPointLights),A.push(S.numSpotLights),A.push(S.numSpotLightMaps),A.push(S.numHemiLights),A.push(S.numRectAreaLights),A.push(S.numDirLightShadows),A.push(S.numPointLightShadows),A.push(S.numSpotLightShadows),A.push(S.numSpotLightShadowsWithMaps),A.push(S.numLightProbes),A.push(S.shadowMapType),A.push(S.toneMapping),A.push(S.numClippingPlanes),A.push(S.numClipIntersection),A.push(S.depthPacking)}function b(A,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),A.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),A.push(a.mask)}function M(A){let S=g[A.type],E;if(S){let R=Oi[S];E=Vm.clone(R.uniforms)}else E=A.uniforms;return E}function y(A,S){let E;for(let R=0,C=u.length;R<C;R++){let P=u[R];if(P.cacheKey===S){E=P,++E.usedTimes;break}}return E===void 0&&(E=new ZS(n,S,A,s),u.push(E)),E}function v(A){if(--A.usedTimes===0){let S=u.indexOf(A);u[S]=u[u.length-1],u.pop(),A.destroy()}}function w(A){l.remove(A)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:M,acquireProgram:y,releaseProgram:v,releaseShaderCache:w,programs:u,dispose:T}}function KS(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function jS(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function dg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function pg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(h,f,p,g,x,m){let d=n[e];return d===void 0?(d={id:h.id,object:h,geometry:f,material:p,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},n[e]=d):(d.id=h.id,d.object=h,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=h.renderOrder,d.z=x,d.group=m),e++,d}function a(h,f,p,g,x,m){let d=o(h,f,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(h,f,p,g,x,m){let d=o(h,f,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(h,f){t.length>1&&t.sort(h||jS),i.length>1&&i.sort(f||dg),r.length>1&&r.sort(f||dg)}function u(){for(let h=e,f=n.length;h<f;h++){let p=n[h];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function QS(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new pg,n.set(i,[o])):r>=s.length?(o=new pg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function e1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new D,color:new Ne};break;case"SpotLight":t={position:new D,direction:new D,color:new Ne,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new D,color:new Ne,distance:0,decay:0};break;case"HemisphereLight":t={direction:new D,skyColor:new Ne,groundColor:new Ne};break;case"RectAreaLight":t={color:new Ne,position:new D,halfWidth:new D,halfHeight:new D};break}return n[e.id]=t,t}}}function t1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Je,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var n1=0;function i1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function r1(n){let e=new e1,t=t1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new D);let r=new D,s=new Ue,o=new Ue;function a(c){let u=0,h=0,f=0;for(let A=0;A<9;A++)i.probe[A].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,_=0,b=0,M=0,y=0,v=0,w=0;c.sort(i1);for(let A=0,S=c.length;A<S;A++){let E=c[A],R=E.color,C=E.intensity,P=E.distance,U=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=R.r*C,h+=R.g*C,f+=R.b*C;else if(E.isLightProbe){for(let B=0;B<9;B++)i.probe[B].addScaledVector(E.sh.coefficients[B],C);w++}else if(E.isDirectionalLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let z=E.shadow,O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=U,i.directionalShadowMatrix[p]=E.shadow.matrix,_++}i.directional[p]=B,p++}else if(E.isSpotLight){let B=e.get(E);B.position.setFromMatrixPosition(E.matrixWorld),B.color.copy(R).multiplyScalar(C),B.distance=P,B.coneCos=Math.cos(E.angle),B.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),B.decay=E.decay,i.spot[x]=B;let z=E.shadow;if(E.map&&(i.spotLightMap[y]=E.map,y++,z.updateMatrices(E),E.castShadow&&v++),i.spotLightMatrix[x]=z.matrix,E.castShadow){let O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=U,M++}x++}else if(E.isRectAreaLight){let B=e.get(E);B.color.copy(R).multiplyScalar(C),B.halfWidth.set(E.width*.5,0,0),B.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=B,m++}else if(E.isPointLight){let B=e.get(E);if(B.color.copy(E.color).multiplyScalar(E.intensity),B.distance=E.distance,B.decay=E.decay,E.castShadow){let z=E.shadow,O=t.get(E);O.shadowIntensity=z.intensity,O.shadowBias=z.bias,O.shadowNormalBias=z.normalBias,O.shadowRadius=z.radius,O.shadowMapSize=z.mapSize,O.shadowCameraNear=z.camera.near,O.shadowCameraFar=z.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=U,i.pointShadowMatrix[g]=E.shadow.matrix,b++}i.point[g]=B,g++}else if(E.isHemisphereLight){let B=e.get(E);B.skyColor.copy(E.color).multiplyScalar(C),B.groundColor.copy(E.groundColor).multiplyScalar(C),i.hemi[d]=B,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ye.LTC_FLOAT_1,i.rectAreaLTC2=ye.LTC_FLOAT_2):(i.rectAreaLTC1=ye.LTC_HALF_1,i.rectAreaLTC2=ye.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=h,i.ambient[2]=f;let T=i.hash;(T.directionalLength!==p||T.pointLength!==g||T.spotLength!==x||T.rectAreaLength!==m||T.hemiLength!==d||T.numDirectionalShadows!==_||T.numPointShadows!==b||T.numSpotShadows!==M||T.numSpotMaps!==y||T.numLightProbes!==w)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=M,i.spotShadowMap.length=M,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=M+y-v,i.spotLightMap.length=y,i.numSpotLightShadowsWithMaps=v,i.numLightProbes=w,T.directionalLength=p,T.pointLength=g,T.spotLength=x,T.rectAreaLength=m,T.hemiLength=d,T.numDirectionalShadows=_,T.numPointShadows=b,T.numSpotShadows=M,T.numSpotMaps=y,T.numLightProbes=w,i.version=n1++)}function l(c,u){let h=0,f=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,_=c.length;d<_;d++){let b=c[d];if(b.isDirectionalLight){let M=i.directional[h];M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),h++}else if(b.isSpotLight){let M=i.spot[p];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),M.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),M.direction.sub(r),M.direction.transformDirection(m),p++}else if(b.isRectAreaLight){let M=i.rectArea[g];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),o.identity(),s.copy(b.matrixWorld),s.premultiply(m),o.extractRotation(s),M.halfWidth.set(b.width*.5,0,0),M.halfHeight.set(0,b.height*.5,0),M.halfWidth.applyMatrix4(o),M.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let M=i.point[f];M.position.setFromMatrixPosition(b.matrixWorld),M.position.applyMatrix4(m),f++}else if(b.isHemisphereLight){let M=i.hemi[x];M.direction.setFromMatrixPosition(b.matrixWorld),M.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function mg(n){let e=new r1(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function s1(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new mg(n),e.set(r,[a])):s>=o.length?(a=new mg(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var o1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,a1=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function l1(n,e,t){let i=new Ir,r=new Je,s=new Je,o=new Rt,a=new ro({depthPacking:Rm}),l=new ic,c={},u=t.maxTextureSize,h={[Hn]:yn,[yn]:Hn,[zt]:zt},f=new xn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Je},radius:{value:4}},vertexShader:o1,fragmentShader:a1}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Mt;g.setAttribute("position",new ut(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new pt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=cf;let d=this.type;this.render=function(v,w,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||v.length===0)return;let A=n.getRenderTarget(),S=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),R=n.state;R.setBlending(rr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=d!==Bi&&this.type===Bi,P=d===Bi&&this.type!==Bi;for(let U=0,B=v.length;U<B;U++){let z=v[U],O=z.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",z,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let J=O.getFrameExtents();if(r.multiply(J),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/J.x),r.x=s.x*J.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/J.y),r.y=s.y*J.y,O.mapSize.y=s.y)),O.map===null||C===!0||P===!0){let V=this.type!==Bi?{minFilter:Gn,magFilter:Gn}:{};O.map!==null&&O.map.dispose(),O.map=new mi(r.x,r.y,V),O.map.texture.name=z.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let ee=O.getViewportCount();for(let V=0;V<ee;V++){let te=O.getViewport(V);o.set(s.x*te.x,s.y*te.y,s.x*te.z,s.y*te.w),R.viewport(o),O.updateMatrices(z,V),i=O.getFrustum(),M(w,T,O.camera,z,this.type)}O.isPointLightShadow!==!0&&this.type===Bi&&_(O,T),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(A,S,E)};function _(v,w){let T=e.update(x);f.defines.VSM_SAMPLES!==v.blurSamples&&(f.defines.VSM_SAMPLES=v.blurSamples,p.defines.VSM_SAMPLES=v.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),v.mapPass===null&&(v.mapPass=new mi(r.x,r.y)),f.uniforms.shadow_pass.value=v.map.texture,f.uniforms.resolution.value=v.mapSize,f.uniforms.radius.value=v.radius,n.setRenderTarget(v.mapPass),n.clear(),n.renderBufferDirect(w,null,T,f,x,null),p.uniforms.shadow_pass.value=v.mapPass.texture,p.uniforms.resolution.value=v.mapSize,p.uniforms.radius.value=v.radius,n.setRenderTarget(v.map),n.clear(),n.renderBufferDirect(w,null,T,p,x,null)}function b(v,w,T,A){let S=null,E=T.isPointLight===!0?v.customDistanceMaterial:v.customDepthMaterial;if(E!==void 0)S=E;else if(S=T.isPointLight===!0?l:a,n.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0||w.alphaToCoverage===!0){let R=S.uuid,C=w.uuid,P=c[R];P===void 0&&(P={},c[R]=P);let U=P[C];U===void 0&&(U=S.clone(),P[C]=U,w.addEventListener("dispose",y)),S=U}if(S.visible=w.visible,S.wireframe=w.wireframe,A===Bi?S.side=w.shadowSide!==null?w.shadowSide:w.side:S.side=w.shadowSide!==null?w.shadowSide:h[w.side],S.alphaMap=w.alphaMap,S.alphaTest=w.alphaToCoverage===!0?.5:w.alphaTest,S.map=w.map,S.clipShadows=w.clipShadows,S.clippingPlanes=w.clippingPlanes,S.clipIntersection=w.clipIntersection,S.displacementMap=w.displacementMap,S.displacementScale=w.displacementScale,S.displacementBias=w.displacementBias,S.wireframeLinewidth=w.wireframeLinewidth,S.linewidth=w.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=n.properties.get(S);R.light=T}return S}function M(v,w,T,A,S){if(v.visible===!1)return;if(v.layers.test(w.layers)&&(v.isMesh||v.isLine||v.isPoints)&&(v.castShadow||v.receiveShadow&&S===Bi)&&(!v.frustumCulled||i.intersectsObject(v))){v.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,v.matrixWorld);let C=e.update(v),P=v.material;if(Array.isArray(P)){let U=C.groups;for(let B=0,z=U.length;B<z;B++){let O=U[B],J=P[O.materialIndex];if(J&&J.visible){let ee=b(v,J,A,S);v.onBeforeShadow(n,v,w,T,C,ee,O),n.renderBufferDirect(T,null,C,ee,v,O),v.onAfterShadow(n,v,w,T,C,ee,O)}}}else if(P.visible){let U=b(v,P,A,S);v.onBeforeShadow(n,v,w,T,C,U,null),n.renderBufferDirect(T,null,C,U,v,null),v.onAfterShadow(n,v,w,T,C,U,null)}}let R=v.children;for(let C=0,P=R.length;C<P;C++)M(R[C],w,T,A,S)}function y(v){v.target.removeEventListener("dispose",y);for(let T in c){let A=c[T],S=v.target.uuid;S in A&&(A[S].dispose(),delete A[S])}}}var c1={[gc]:xc,[yc]:Mc,[vc]:bc,[ns]:_c,[xc]:gc,[Mc]:yc,[bc]:vc,[_c]:ns};function u1(n,e){function t(){let k=!1,fe=new Rt,ge=null,Ce=new Rt(0,0,0,0);return{setMask:function(le){ge!==le&&!k&&(n.colorMask(le,le,le,le),ge=le)},setLocked:function(le){k=le},setClear:function(le,ne,De,je,At){At===!0&&(le*=je,ne*=je,De*=je),fe.set(le,ne,De,je),Ce.equals(fe)===!1&&(n.clearColor(le,ne,De,je),Ce.copy(fe))},reset:function(){k=!1,ge=null,Ce.set(-1,0,0,0)}}}function i(){let k=!1,fe=!1,ge=null,Ce=null,le=null;return{setReversed:function(ne){if(fe!==ne){let De=e.get("EXT_clip_control");ne?De.clipControlEXT(De.LOWER_LEFT_EXT,De.ZERO_TO_ONE_EXT):De.clipControlEXT(De.LOWER_LEFT_EXT,De.NEGATIVE_ONE_TO_ONE_EXT),fe=ne;let je=le;le=null,this.setClear(je)}},getReversed:function(){return fe},setTest:function(ne){ne?G(n.DEPTH_TEST):$(n.DEPTH_TEST)},setMask:function(ne){ge!==ne&&!k&&(n.depthMask(ne),ge=ne)},setFunc:function(ne){if(fe&&(ne=c1[ne]),Ce!==ne){switch(ne){case gc:n.depthFunc(n.NEVER);break;case xc:n.depthFunc(n.ALWAYS);break;case yc:n.depthFunc(n.LESS);break;case ns:n.depthFunc(n.LEQUAL);break;case vc:n.depthFunc(n.EQUAL);break;case _c:n.depthFunc(n.GEQUAL);break;case Mc:n.depthFunc(n.GREATER);break;case bc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ce=ne}},setLocked:function(ne){k=ne},setClear:function(ne){le!==ne&&(fe&&(ne=1-ne),n.clearDepth(ne),le=ne)},reset:function(){k=!1,ge=null,Ce=null,le=null,fe=!1}}}function r(){let k=!1,fe=null,ge=null,Ce=null,le=null,ne=null,De=null,je=null,At=null;return{setTest:function(gt){k||(gt?G(n.STENCIL_TEST):$(n.STENCIL_TEST))},setMask:function(gt){fe!==gt&&!k&&(n.stencilMask(gt),fe=gt)},setFunc:function(gt,Zi,Di){(ge!==gt||Ce!==Zi||le!==Di)&&(n.stencilFunc(gt,Zi,Di),ge=gt,Ce=Zi,le=Di)},setOp:function(gt,Zi,Di){(ne!==gt||De!==Zi||je!==Di)&&(n.stencilOp(gt,Zi,Di),ne=gt,De=Zi,je=Di)},setLocked:function(gt){k=gt},setClear:function(gt){At!==gt&&(n.clearStencil(gt),At=gt)},reset:function(){k=!1,fe=null,ge=null,Ce=null,le=null,ne=null,De=null,je=null,At=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,b=null,M=null,y=null,v=null,w=new Ne(0,0,0),T=0,A=!1,S=null,E=null,R=null,C=null,P=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),B=!1,z=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(O)[1]),B=z>=1):O.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),B=z>=2);let J=null,ee={},V=n.getParameter(n.SCISSOR_BOX),te=n.getParameter(n.VIEWPORT),de=new Rt().fromArray(V),me=new Rt().fromArray(te);function re(k,fe,ge,Ce){let le=new Uint8Array(4),ne=n.createTexture();n.bindTexture(k,ne),n.texParameteri(k,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(k,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let De=0;De<ge;De++)k===n.TEXTURE_3D||k===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ce,0,n.RGBA,n.UNSIGNED_BYTE,le):n.texImage2D(fe+De,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,le);return ne}let W={};W[n.TEXTURE_2D]=re(n.TEXTURE_2D,n.TEXTURE_2D,1),W[n.TEXTURE_CUBE_MAP]=re(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[n.TEXTURE_2D_ARRAY]=re(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),W[n.TEXTURE_3D]=re(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(n.DEPTH_TEST),o.setFunc(ns),be(!1),xe(lf),G(n.CULL_FACE),qe(rr);function G(k){u[k]!==!0&&(n.enable(k),u[k]=!0)}function $(k){u[k]!==!1&&(n.disable(k),u[k]=!1)}function K(k,fe){return h[k]!==fe?(n.bindFramebuffer(k,fe),h[k]=fe,k===n.DRAW_FRAMEBUFFER&&(h[n.FRAMEBUFFER]=fe),k===n.FRAMEBUFFER&&(h[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function oe(k,fe){let ge=p,Ce=!1;if(k){ge=f.get(fe),ge===void 0&&(ge=[],f.set(fe,ge));let le=k.textures;if(ge.length!==le.length||ge[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,De=le.length;ne<De;ne++)ge[ne]=n.COLOR_ATTACHMENT0+ne;ge.length=le.length,Ce=!0}}else ge[0]!==n.BACK&&(ge[0]=n.BACK,Ce=!0);Ce&&n.drawBuffers(ge)}function Fe(k){return g!==k?(n.useProgram(k),g=k,!0):!1}let it={[Ar]:n.FUNC_ADD,[nm]:n.FUNC_SUBTRACT,[im]:n.FUNC_REVERSE_SUBTRACT};it[rm]=n.MIN,it[sm]=n.MAX;let F={[mc]:n.ZERO,[om]:n.ONE,[am]:n.SRC_COLOR,[Xl]:n.SRC_ALPHA,[dm]:n.SRC_ALPHA_SATURATE,[hm]:n.DST_COLOR,[cm]:n.DST_ALPHA,[lm]:n.ONE_MINUS_SRC_COLOR,[qs]:n.ONE_MINUS_SRC_ALPHA,[fm]:n.ONE_MINUS_DST_COLOR,[um]:n.ONE_MINUS_DST_ALPHA,[pm]:n.CONSTANT_COLOR,[mm]:n.ONE_MINUS_CONSTANT_COLOR,[gm]:n.CONSTANT_ALPHA,[xm]:n.ONE_MINUS_CONSTANT_ALPHA};function qe(k,fe,ge,Ce,le,ne,De,je,At,gt){if(k===rr){x===!0&&($(n.BLEND),x=!1);return}if(x===!1&&(G(n.BLEND),x=!0),k!==pc){if(k!==m||gt!==A){if((d!==Ar||M!==Ar)&&(n.blendEquation(n.FUNC_ADD),d=Ar,M=Ar),gt)switch(k){case ts:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uf:n.blendFunc(n.ONE,n.ONE);break;case hf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case ff:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}else switch(k){case ts:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case hf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case ff:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",k);break}_=null,b=null,y=null,v=null,w.set(0,0,0),T=0,m=k,A=gt}return}le=le||fe,ne=ne||ge,De=De||Ce,(fe!==d||le!==M)&&(n.blendEquationSeparate(it[fe],it[le]),d=fe,M=le),(ge!==_||Ce!==b||ne!==y||De!==v)&&(n.blendFuncSeparate(F[ge],F[Ce],F[ne],F[De]),_=ge,b=Ce,y=ne,v=De),(je.equals(w)===!1||At!==T)&&(n.blendColor(je.r,je.g,je.b,At),w.copy(je),T=At),m=k,A=!1}function Ie(k,fe){k.side===zt?$(n.CULL_FACE):G(n.CULL_FACE);let ge=k.side===yn;fe&&(ge=!ge),be(ge),k.blending===ts&&k.transparent===!1?qe(rr):qe(k.blending,k.blendEquation,k.blendSrc,k.blendDst,k.blendEquationAlpha,k.blendSrcAlpha,k.blendDstAlpha,k.blendColor,k.blendAlpha,k.premultipliedAlpha),o.setFunc(k.depthFunc),o.setTest(k.depthTest),o.setMask(k.depthWrite),s.setMask(k.colorWrite);let Ce=k.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(k.stencilWriteMask),a.setFunc(k.stencilFunc,k.stencilRef,k.stencilFuncMask),a.setOp(k.stencilFail,k.stencilZFail,k.stencilZPass)),Te(k.polygonOffset,k.polygonOffsetFactor,k.polygonOffsetUnits),k.alphaToCoverage===!0?G(n.SAMPLE_ALPHA_TO_COVERAGE):$(n.SAMPLE_ALPHA_TO_COVERAGE)}function be(k){S!==k&&(k?n.frontFace(n.CW):n.frontFace(n.CCW),S=k)}function xe(k){k!==Qp?(G(n.CULL_FACE),k!==E&&(k===lf?n.cullFace(n.BACK):k===em?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):$(n.CULL_FACE),E=k}function Qe(k){k!==R&&(B&&n.lineWidth(k),R=k)}function Te(k,fe,ge){k?(G(n.POLYGON_OFFSET_FILL),(C!==fe||P!==ge)&&(n.polygonOffset(fe,ge),C=fe,P=ge)):$(n.POLYGON_OFFSET_FILL)}function Xe(k){k?G(n.SCISSOR_TEST):$(n.SCISSOR_TEST)}function ct(k){k===void 0&&(k=n.TEXTURE0+U-1),J!==k&&(n.activeTexture(k),J=k)}function Tt(k,fe,ge){ge===void 0&&(J===null?ge=n.TEXTURE0+U-1:ge=J);let Ce=ee[ge];Ce===void 0&&(Ce={type:void 0,texture:void 0},ee[ge]=Ce),(Ce.type!==k||Ce.texture!==fe)&&(J!==ge&&(n.activeTexture(ge),J=ge),n.bindTexture(k,fe||W[k]),Ce.type=k,Ce.texture=fe)}function N(){let k=ee[J];k!==void 0&&k.type!==void 0&&(n.bindTexture(k.type,null),k.type=void 0,k.texture=void 0)}function I(){try{n.compressedTexImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function q(){try{n.compressedTexImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Q(){try{n.texSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ie(){try{n.texSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function j(){try{n.compressedTexSubImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function ze(){try{n.compressedTexSubImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function pe(){try{n.texStorage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Be(){try{n.texStorage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Oe(){try{n.texImage2D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function he(){try{n.texImage3D(...arguments)}catch(k){console.error("THREE.WebGLState:",k)}}function Me(k){de.equals(k)===!1&&(n.scissor(k.x,k.y,k.z,k.w),de.copy(k))}function Ze(k){me.equals(k)===!1&&(n.viewport(k.x,k.y,k.z,k.w),me.copy(k))}function ke(k,fe){let ge=c.get(fe);ge===void 0&&(ge=new WeakMap,c.set(fe,ge));let Ce=ge.get(k);Ce===void 0&&(Ce=n.getUniformBlockIndex(fe,k.name),ge.set(k,Ce))}function ve(k,fe){let Ce=c.get(fe).get(k);l.get(fe)!==Ce&&(n.uniformBlockBinding(fe,Ce,k.__bindingPointIndex),l.set(fe,Ce))}function nt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},J=null,ee={},h={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,_=null,b=null,M=null,y=null,v=null,w=new Ne(0,0,0),T=0,A=!1,S=null,E=null,R=null,C=null,P=null,de.set(0,0,n.canvas.width,n.canvas.height),me.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:$,bindFramebuffer:K,drawBuffers:oe,useProgram:Fe,setBlending:qe,setMaterial:Ie,setFlipSided:be,setCullFace:xe,setLineWidth:Qe,setPolygonOffset:Te,setScissorTest:Xe,activeTexture:ct,bindTexture:Tt,unbindTexture:N,compressedTexImage2D:I,compressedTexImage3D:q,texImage2D:Oe,texImage3D:he,updateUBOMapping:ke,uniformBlockBinding:ve,texStorage2D:pe,texStorage3D:Be,texSubImage2D:Q,texSubImage3D:ie,compressedTexSubImage2D:j,compressedTexSubImage3D:ze,scissor:Me,viewport:Ze,reset:nt}}function h1(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Je,u=new WeakMap,h,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,I){return p?new OffscreenCanvas(N,I):$o("canvas")}function x(N,I,q){let Q=1,ie=Tt(N);if((ie.width>q||ie.height>q)&&(Q=q/Math.max(ie.width,ie.height)),Q<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let j=Math.floor(Q*ie.width),ze=Math.floor(Q*ie.height);h===void 0&&(h=g(j,ze));let pe=I?g(j,ze):h;return pe.width=j,pe.height=ze,pe.getContext("2d").drawImage(N,0,0,j,ze),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ie.width+"x"+ie.height+") to ("+j+"x"+ze+")."),pe}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ie.width+"x"+ie.height+")."),N;return N}function m(N){return N.generateMipmaps}function d(N){n.generateMipmap(N)}function _(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(N,I,q,Q,ie=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let j=I;if(I===n.RED&&(q===n.FLOAT&&(j=n.R32F),q===n.HALF_FLOAT&&(j=n.R16F),q===n.UNSIGNED_BYTE&&(j=n.R8)),I===n.RED_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.R8UI),q===n.UNSIGNED_SHORT&&(j=n.R16UI),q===n.UNSIGNED_INT&&(j=n.R32UI),q===n.BYTE&&(j=n.R8I),q===n.SHORT&&(j=n.R16I),q===n.INT&&(j=n.R32I)),I===n.RG&&(q===n.FLOAT&&(j=n.RG32F),q===n.HALF_FLOAT&&(j=n.RG16F),q===n.UNSIGNED_BYTE&&(j=n.RG8)),I===n.RG_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RG8UI),q===n.UNSIGNED_SHORT&&(j=n.RG16UI),q===n.UNSIGNED_INT&&(j=n.RG32UI),q===n.BYTE&&(j=n.RG8I),q===n.SHORT&&(j=n.RG16I),q===n.INT&&(j=n.RG32I)),I===n.RGB_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGB8UI),q===n.UNSIGNED_SHORT&&(j=n.RGB16UI),q===n.UNSIGNED_INT&&(j=n.RGB32UI),q===n.BYTE&&(j=n.RGB8I),q===n.SHORT&&(j=n.RGB16I),q===n.INT&&(j=n.RGB32I)),I===n.RGBA_INTEGER&&(q===n.UNSIGNED_BYTE&&(j=n.RGBA8UI),q===n.UNSIGNED_SHORT&&(j=n.RGBA16UI),q===n.UNSIGNED_INT&&(j=n.RGBA32UI),q===n.BYTE&&(j=n.RGBA8I),q===n.SHORT&&(j=n.RGBA16I),q===n.INT&&(j=n.RGBA32I)),I===n.RGB&&(q===n.UNSIGNED_INT_5_9_9_9_REV&&(j=n.RGB9_E5),q===n.UNSIGNED_INT_10F_11F_11F_REV&&(j=n.R11F_G11F_B10F)),I===n.RGBA){let ze=ie?Zo:at.getTransfer(Q);q===n.FLOAT&&(j=n.RGBA32F),q===n.HALF_FLOAT&&(j=n.RGBA16F),q===n.UNSIGNED_BYTE&&(j=ze===vt?n.SRGB8_ALPHA8:n.RGBA8),q===n.UNSIGNED_SHORT_4_4_4_4&&(j=n.RGBA4),q===n.UNSIGNED_SHORT_5_5_5_1&&(j=n.RGB5_A1)}return(j===n.R16F||j===n.R32F||j===n.RG16F||j===n.RG32F||j===n.RGBA16F||j===n.RGBA32F)&&e.get("EXT_color_buffer_float"),j}function M(N,I){let q;return N?I===null||I===or||I===ao?q=n.DEPTH24_STENCIL8:I===pi?q=n.DEPTH32F_STENCIL8:I===so&&(q=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):I===null||I===or||I===ao?q=n.DEPTH_COMPONENT24:I===pi?q=n.DEPTH_COMPONENT32F:I===so&&(q=n.DEPTH_COMPONENT16),q}function y(N,I){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Gn&&N.minFilter!==wi?Math.log2(Math.max(I.width,I.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?I.mipmaps.length:1}function v(N){let I=N.target;I.removeEventListener("dispose",v),T(I),I.isVideoTexture&&u.delete(I)}function w(N){let I=N.target;I.removeEventListener("dispose",w),S(I)}function T(N){let I=i.get(N);if(I.__webglInit===void 0)return;let q=N.source,Q=f.get(q);if(Q){let ie=Q[I.__cacheKey];ie.usedTimes--,ie.usedTimes===0&&A(N),Object.keys(Q).length===0&&f.delete(q)}i.remove(N)}function A(N){let I=i.get(N);n.deleteTexture(I.__webglTexture);let q=N.source,Q=f.get(q);delete Q[I.__cacheKey],o.memory.textures--}function S(N){let I=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(I.__webglFramebuffer[Q]))for(let ie=0;ie<I.__webglFramebuffer[Q].length;ie++)n.deleteFramebuffer(I.__webglFramebuffer[Q][ie]);else n.deleteFramebuffer(I.__webglFramebuffer[Q]);I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer[Q])}else{if(Array.isArray(I.__webglFramebuffer))for(let Q=0;Q<I.__webglFramebuffer.length;Q++)n.deleteFramebuffer(I.__webglFramebuffer[Q]);else n.deleteFramebuffer(I.__webglFramebuffer);if(I.__webglDepthbuffer&&n.deleteRenderbuffer(I.__webglDepthbuffer),I.__webglMultisampledFramebuffer&&n.deleteFramebuffer(I.__webglMultisampledFramebuffer),I.__webglColorRenderbuffer)for(let Q=0;Q<I.__webglColorRenderbuffer.length;Q++)I.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(I.__webglColorRenderbuffer[Q]);I.__webglDepthRenderbuffer&&n.deleteRenderbuffer(I.__webglDepthRenderbuffer)}let q=N.textures;for(let Q=0,ie=q.length;Q<ie;Q++){let j=i.get(q[Q]);j.__webglTexture&&(n.deleteTexture(j.__webglTexture),o.memory.textures--),i.remove(q[Q])}i.remove(N)}let E=0;function R(){E=0}function C(){let N=E;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),E+=1,N}function P(N){let I=[];return I.push(N.wrapS),I.push(N.wrapT),I.push(N.wrapR||0),I.push(N.magFilter),I.push(N.minFilter),I.push(N.anisotropy),I.push(N.internalFormat),I.push(N.format),I.push(N.type),I.push(N.generateMipmaps),I.push(N.premultiplyAlpha),I.push(N.flipY),I.push(N.unpackAlignment),I.push(N.colorSpace),I.join()}function U(N,I){let q=i.get(N);if(N.isVideoTexture&&Xe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&q.__version!==N.version){let Q=N.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(q,N,I);return}}else N.isExternalTexture&&(q.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,q.__webglTexture,n.TEXTURE0+I)}function B(N,I){let q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){W(q,N,I);return}t.bindTexture(n.TEXTURE_2D_ARRAY,q.__webglTexture,n.TEXTURE0+I)}function z(N,I){let q=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&q.__version!==N.version){W(q,N,I);return}t.bindTexture(n.TEXTURE_3D,q.__webglTexture,n.TEXTURE0+I)}function O(N,I){let q=i.get(N);if(N.version>0&&q.__version!==N.version){G(q,N,I);return}t.bindTexture(n.TEXTURE_CUBE_MAP,q.__webglTexture,n.TEXTURE0+I)}let J={[ql]:n.REPEAT,[Tr]:n.CLAMP_TO_EDGE,[Yl]:n.MIRRORED_REPEAT},ee={[Gn]:n.NEAREST,[Em]:n.NEAREST_MIPMAP_NEAREST,[Ma]:n.NEAREST_MIPMAP_LINEAR,[wi]:n.LINEAR,[Ac]:n.LINEAR_MIPMAP_NEAREST,[Ur]:n.LINEAR_MIPMAP_LINEAR},V={[Pm]:n.NEVER,[Bm]:n.ALWAYS,[Lm]:n.LESS,[Sf]:n.LEQUAL,[Dm]:n.EQUAL,[Fm]:n.GEQUAL,[Um]:n.GREATER,[Nm]:n.NOTEQUAL};function te(N,I){if(I.type===pi&&e.has("OES_texture_float_linear")===!1&&(I.magFilter===wi||I.magFilter===Ac||I.magFilter===Ma||I.magFilter===Ur||I.minFilter===wi||I.minFilter===Ac||I.minFilter===Ma||I.minFilter===Ur)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,J[I.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,J[I.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,J[I.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,ee[I.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,ee[I.minFilter]),I.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,V[I.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(I.magFilter===Gn||I.minFilter!==Ma&&I.minFilter!==Ur||I.type===pi&&e.has("OES_texture_float_linear")===!1)return;if(I.anisotropy>1||i.get(I).__currentAnisotropy){let q=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(I.anisotropy,r.getMaxAnisotropy())),i.get(I).__currentAnisotropy=I.anisotropy}}}function de(N,I){let q=!1;N.__webglInit===void 0&&(N.__webglInit=!0,I.addEventListener("dispose",v));let Q=I.source,ie=f.get(Q);ie===void 0&&(ie={},f.set(Q,ie));let j=P(I);if(j!==N.__cacheKey){ie[j]===void 0&&(ie[j]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,q=!0),ie[j].usedTimes++;let ze=ie[N.__cacheKey];ze!==void 0&&(ie[N.__cacheKey].usedTimes--,ze.usedTimes===0&&A(I)),N.__cacheKey=j,N.__webglTexture=ie[j].texture}return q}function me(N,I,q){return Math.floor(Math.floor(N/q)/I)}function re(N,I,q,Q){let j=N.updateRanges;if(j.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,I.width,I.height,q,Q,I.data);else{j.sort((he,Me)=>he.start-Me.start);let ze=0;for(let he=1;he<j.length;he++){let Me=j[ze],Ze=j[he],ke=Me.start+Me.count,ve=me(Ze.start,I.width,4),nt=me(Me.start,I.width,4);Ze.start<=ke+1&&ve===nt&&me(Ze.start+Ze.count-1,I.width,4)===ve?Me.count=Math.max(Me.count,Ze.start+Ze.count-Me.start):(++ze,j[ze]=Ze)}j.length=ze+1;let pe=n.getParameter(n.UNPACK_ROW_LENGTH),Be=n.getParameter(n.UNPACK_SKIP_PIXELS),Oe=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,I.width);for(let he=0,Me=j.length;he<Me;he++){let Ze=j[he],ke=Math.floor(Ze.start/4),ve=Math.ceil(Ze.count/4),nt=ke%I.width,k=Math.floor(ke/I.width),fe=ve,ge=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,nt),n.pixelStorei(n.UNPACK_SKIP_ROWS,k),t.texSubImage2D(n.TEXTURE_2D,0,nt,k,fe,ge,q,Q,I.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,pe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Be),n.pixelStorei(n.UNPACK_SKIP_ROWS,Oe)}}function W(N,I,q){let Q=n.TEXTURE_2D;(I.isDataArrayTexture||I.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),I.isData3DTexture&&(Q=n.TEXTURE_3D);let ie=de(N,I),j=I.source;t.bindTexture(Q,N.__webglTexture,n.TEXTURE0+q);let ze=i.get(j);if(j.version!==ze.__version||ie===!0){t.activeTexture(n.TEXTURE0+q);let pe=at.getPrimaries(at.workingColorSpace),Be=I.colorSpace===ar?null:at.getPrimaries(I.colorSpace),Oe=I.colorSpace===ar||pe===Be?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Oe);let he=x(I.image,!1,r.maxTextureSize);he=ct(I,he);let Me=s.convert(I.format,I.colorSpace),Ze=s.convert(I.type),ke=b(I.internalFormat,Me,Ze,I.colorSpace,I.isVideoTexture);te(Q,I);let ve,nt=I.mipmaps,k=I.isVideoTexture!==!0,fe=ze.__version===void 0||ie===!0,ge=j.dataReady,Ce=y(I,he);if(I.isDepthTexture)ke=M(I.format===lo,I.type),fe&&(k?t.texStorage2D(n.TEXTURE_2D,1,ke,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,ke,he.width,he.height,0,Me,Ze,null));else if(I.isDataTexture)if(nt.length>0){k&&fe&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,nt[0].width,nt[0].height);for(let le=0,ne=nt.length;le<ne;le++)ve=nt[le],k?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,Me,Ze,ve.data):t.texImage2D(n.TEXTURE_2D,le,ke,ve.width,ve.height,0,Me,Ze,ve.data);I.generateMipmaps=!1}else k?(fe&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,he.width,he.height),ge&&re(I,he,Me,Ze)):t.texImage2D(n.TEXTURE_2D,0,ke,he.width,he.height,0,Me,Ze,he.data);else if(I.isCompressedTexture)if(I.isCompressedArrayTexture){k&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ke,nt[0].width,nt[0].height,he.depth);for(let le=0,ne=nt.length;le<ne;le++)if(ve=nt[le],I.format!==Wn)if(Me!==null)if(k){if(ge)if(I.layerUpdates.size>0){let De=If(ve.width,ve.height,I.format,I.type);for(let je of I.layerUpdates){let At=ve.data.subarray(je*De/ve.data.BYTES_PER_ELEMENT,(je+1)*De/ve.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,je,ve.width,ve.height,1,Me,At)}I.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,he.depth,Me,ve.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,le,ke,ve.width,ve.height,he.depth,0,ve.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else k?ge&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,le,0,0,0,ve.width,ve.height,he.depth,Me,Ze,ve.data):t.texImage3D(n.TEXTURE_2D_ARRAY,le,ke,ve.width,ve.height,he.depth,0,Me,Ze,ve.data)}else{k&&fe&&t.texStorage2D(n.TEXTURE_2D,Ce,ke,nt[0].width,nt[0].height);for(let le=0,ne=nt.length;le<ne;le++)ve=nt[le],I.format!==Wn?Me!==null?k?ge&&t.compressedTexSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,Me,ve.data):t.compressedTexImage2D(n.TEXTURE_2D,le,ke,ve.width,ve.height,0,ve.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):k?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,ve.width,ve.height,Me,Ze,ve.data):t.texImage2D(n.TEXTURE_2D,le,ke,ve.width,ve.height,0,Me,Ze,ve.data)}else if(I.isDataArrayTexture)if(k){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ce,ke,he.width,he.height,he.depth),ge)if(I.layerUpdates.size>0){let le=If(he.width,he.height,I.format,I.type);for(let ne of I.layerUpdates){let De=he.data.subarray(ne*le/he.data.BYTES_PER_ELEMENT,(ne+1)*le/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,he.width,he.height,1,Me,Ze,De)}I.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Me,Ze,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,ke,he.width,he.height,he.depth,0,Me,Ze,he.data);else if(I.isData3DTexture)k?(fe&&t.texStorage3D(n.TEXTURE_3D,Ce,ke,he.width,he.height,he.depth),ge&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Me,Ze,he.data)):t.texImage3D(n.TEXTURE_3D,0,ke,he.width,he.height,he.depth,0,Me,Ze,he.data);else if(I.isFramebufferTexture){if(fe)if(k)t.texStorage2D(n.TEXTURE_2D,Ce,ke,he.width,he.height);else{let le=he.width,ne=he.height;for(let De=0;De<Ce;De++)t.texImage2D(n.TEXTURE_2D,De,ke,le,ne,0,Me,Ze,null),le>>=1,ne>>=1}}else if(nt.length>0){if(k&&fe){let le=Tt(nt[0]);t.texStorage2D(n.TEXTURE_2D,Ce,ke,le.width,le.height)}for(let le=0,ne=nt.length;le<ne;le++)ve=nt[le],k?ge&&t.texSubImage2D(n.TEXTURE_2D,le,0,0,Me,Ze,ve):t.texImage2D(n.TEXTURE_2D,le,ke,Me,Ze,ve);I.generateMipmaps=!1}else if(k){if(fe){let le=Tt(he);t.texStorage2D(n.TEXTURE_2D,Ce,ke,le.width,le.height)}ge&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Me,Ze,he)}else t.texImage2D(n.TEXTURE_2D,0,ke,Me,Ze,he);m(I)&&d(Q),ze.__version=j.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function G(N,I,q){if(I.image.length!==6)return;let Q=de(N,I),ie=I.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+q);let j=i.get(ie);if(ie.version!==j.__version||Q===!0){t.activeTexture(n.TEXTURE0+q);let ze=at.getPrimaries(at.workingColorSpace),pe=I.colorSpace===ar?null:at.getPrimaries(I.colorSpace),Be=I.colorSpace===ar||ze===pe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,I.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,I.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,I.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Be);let Oe=I.isCompressedTexture||I.image[0].isCompressedTexture,he=I.image[0]&&I.image[0].isDataTexture,Me=[];for(let ne=0;ne<6;ne++)!Oe&&!he?Me[ne]=x(I.image[ne],!0,r.maxCubemapSize):Me[ne]=he?I.image[ne].image:I.image[ne],Me[ne]=ct(I,Me[ne]);let Ze=Me[0],ke=s.convert(I.format,I.colorSpace),ve=s.convert(I.type),nt=b(I.internalFormat,ke,ve,I.colorSpace),k=I.isVideoTexture!==!0,fe=j.__version===void 0||Q===!0,ge=ie.dataReady,Ce=y(I,Ze);te(n.TEXTURE_CUBE_MAP,I);let le;if(Oe){k&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,nt,Ze.width,Ze.height);for(let ne=0;ne<6;ne++){le=Me[ne].mipmaps;for(let De=0;De<le.length;De++){let je=le[De];I.format!==Wn?ke!==null?k?ge&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,0,0,je.width,je.height,ke,je.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,nt,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):k?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,0,0,je.width,je.height,ke,ve,je.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De,nt,je.width,je.height,0,ke,ve,je.data)}}}else{if(le=I.mipmaps,k&&fe){le.length>0&&Ce++;let ne=Tt(Me[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ce,nt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(he){k?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Me[ne].width,Me[ne].height,ke,ve,Me[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,nt,Me[ne].width,Me[ne].height,0,ke,ve,Me[ne].data);for(let De=0;De<le.length;De++){let At=le[De].image[ne].image;k?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,0,0,At.width,At.height,ke,ve,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,nt,At.width,At.height,0,ke,ve,At.data)}}else{k?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,ke,ve,Me[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,nt,ke,ve,Me[ne]);for(let De=0;De<le.length;De++){let je=le[De];k?ge&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,0,0,ke,ve,je.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,De+1,nt,ke,ve,je.image[ne])}}}m(I)&&d(n.TEXTURE_CUBE_MAP),j.__version=ie.version,I.onUpdate&&I.onUpdate(I)}N.__version=I.version}function $(N,I,q,Q,ie,j){let ze=s.convert(q.format,q.colorSpace),pe=s.convert(q.type),Be=b(q.internalFormat,ze,pe,q.colorSpace),Oe=i.get(I),he=i.get(q);if(he.__renderTarget=I,!Oe.__hasExternalTextures){let Me=Math.max(1,I.width>>j),Ze=Math.max(1,I.height>>j);ie===n.TEXTURE_3D||ie===n.TEXTURE_2D_ARRAY?t.texImage3D(ie,j,Be,Me,Ze,I.depth,0,ze,pe,null):t.texImage2D(ie,j,Be,Me,Ze,0,ze,pe,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),Te(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,ie,he.__webglTexture,0,Qe(I)):(ie===n.TEXTURE_2D||ie>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ie<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,ie,he.__webglTexture,j),t.bindFramebuffer(n.FRAMEBUFFER,null)}function K(N,I,q){if(n.bindRenderbuffer(n.RENDERBUFFER,N),I.depthBuffer){let Q=I.depthTexture,ie=Q&&Q.isDepthTexture?Q.type:null,j=M(I.stencilBuffer,ie),ze=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,pe=Qe(I);Te(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pe,j,I.width,I.height):q?n.renderbufferStorageMultisample(n.RENDERBUFFER,pe,j,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,j,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,ze,n.RENDERBUFFER,N)}else{let Q=I.textures;for(let ie=0;ie<Q.length;ie++){let j=Q[ie],ze=s.convert(j.format,j.colorSpace),pe=s.convert(j.type),Be=b(j.internalFormat,ze,pe,j.colorSpace),Oe=Qe(I);q&&Te(I)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Oe,Be,I.width,I.height):Te(I)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Oe,Be,I.width,I.height):n.renderbufferStorage(n.RENDERBUFFER,Be,I.width,I.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function oe(N,I){if(I&&I.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(I.depthTexture&&I.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Q=i.get(I.depthTexture);Q.__renderTarget=I,(!Q.__webglTexture||I.depthTexture.image.width!==I.width||I.depthTexture.image.height!==I.height)&&(I.depthTexture.image.width=I.width,I.depthTexture.image.height=I.height,I.depthTexture.needsUpdate=!0),U(I.depthTexture,0);let ie=Q.__webglTexture,j=Qe(I);if(I.depthTexture.format===Ys)Te(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,ie,0);else if(I.depthTexture.format===lo)Te(I)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0,j):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,ie,0);else throw new Error("Unknown depthTexture format")}function Fe(N){let I=i.get(N),q=N.isWebGLCubeRenderTarget===!0;if(I.__boundDepthTexture!==N.depthTexture){let Q=N.depthTexture;if(I.__depthDisposeCallback&&I.__depthDisposeCallback(),Q){let ie=()=>{delete I.__boundDepthTexture,delete I.__depthDisposeCallback,Q.removeEventListener("dispose",ie)};Q.addEventListener("dispose",ie),I.__depthDisposeCallback=ie}I.__boundDepthTexture=Q}if(N.depthTexture&&!I.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");let Q=N.texture.mipmaps;Q&&Q.length>0?oe(I.__webglFramebuffer[0],N):oe(I.__webglFramebuffer,N)}else if(q){I.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[Q]),I.__webglDepthbuffer[Q]===void 0)I.__webglDepthbuffer[Q]=n.createRenderbuffer(),K(I.__webglDepthbuffer[Q],N,!1);else{let ie=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=I.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}else{let Q=N.texture.mipmaps;if(Q&&Q.length>0?t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,I.__webglFramebuffer),I.__webglDepthbuffer===void 0)I.__webglDepthbuffer=n.createRenderbuffer(),K(I.__webglDepthbuffer,N,!1);else{let ie=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,j=I.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,j),n.framebufferRenderbuffer(n.FRAMEBUFFER,ie,n.RENDERBUFFER,j)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function it(N,I,q){let Q=i.get(N);I!==void 0&&$(Q.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),q!==void 0&&Fe(N)}function F(N){let I=N.texture,q=i.get(N),Q=i.get(I);N.addEventListener("dispose",w);let ie=N.textures,j=N.isWebGLCubeRenderTarget===!0,ze=ie.length>1;if(ze||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=I.version,o.memory.textures++),j){q.__webglFramebuffer=[];for(let pe=0;pe<6;pe++)if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer[pe]=[];for(let Be=0;Be<I.mipmaps.length;Be++)q.__webglFramebuffer[pe][Be]=n.createFramebuffer()}else q.__webglFramebuffer[pe]=n.createFramebuffer()}else{if(I.mipmaps&&I.mipmaps.length>0){q.__webglFramebuffer=[];for(let pe=0;pe<I.mipmaps.length;pe++)q.__webglFramebuffer[pe]=n.createFramebuffer()}else q.__webglFramebuffer=n.createFramebuffer();if(ze)for(let pe=0,Be=ie.length;pe<Be;pe++){let Oe=i.get(ie[pe]);Oe.__webglTexture===void 0&&(Oe.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&Te(N)===!1){q.__webglMultisampledFramebuffer=n.createFramebuffer(),q.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let pe=0;pe<ie.length;pe++){let Be=ie[pe];q.__webglColorRenderbuffer[pe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,q.__webglColorRenderbuffer[pe]);let Oe=s.convert(Be.format,Be.colorSpace),he=s.convert(Be.type),Me=b(Be.internalFormat,Oe,he,Be.colorSpace,N.isXRRenderTarget===!0),Ze=Qe(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ze,Me,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pe,n.RENDERBUFFER,q.__webglColorRenderbuffer[pe])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(q.__webglDepthRenderbuffer=n.createRenderbuffer(),K(q.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(j){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),te(n.TEXTURE_CUBE_MAP,I);for(let pe=0;pe<6;pe++)if(I.mipmaps&&I.mipmaps.length>0)for(let Be=0;Be<I.mipmaps.length;Be++)$(q.__webglFramebuffer[pe][Be],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,Be);else $(q.__webglFramebuffer[pe],N,I,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pe,0);m(I)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(ze){for(let pe=0,Be=ie.length;pe<Be;pe++){let Oe=ie[pe],he=i.get(Oe),Me=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Me=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Me,he.__webglTexture),te(Me,Oe),$(q.__webglFramebuffer,N,Oe,n.COLOR_ATTACHMENT0+pe,Me,0),m(Oe)&&d(Me)}t.unbindTexture()}else{let pe=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(pe=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,Q.__webglTexture),te(pe,I),I.mipmaps&&I.mipmaps.length>0)for(let Be=0;Be<I.mipmaps.length;Be++)$(q.__webglFramebuffer[Be],N,I,n.COLOR_ATTACHMENT0,pe,Be);else $(q.__webglFramebuffer,N,I,n.COLOR_ATTACHMENT0,pe,0);m(I)&&d(pe),t.unbindTexture()}N.depthBuffer&&Fe(N)}function qe(N){let I=N.textures;for(let q=0,Q=I.length;q<Q;q++){let ie=I[q];if(m(ie)){let j=_(N),ze=i.get(ie).__webglTexture;t.bindTexture(j,ze),d(j),t.unbindTexture()}}}let Ie=[],be=[];function xe(N){if(N.samples>0){if(Te(N)===!1){let I=N.textures,q=N.width,Q=N.height,ie=n.COLOR_BUFFER_BIT,j=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ze=i.get(N),pe=I.length>1;if(pe)for(let Oe=0;Oe<I.length;Oe++)t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,ze.__webglMultisampledFramebuffer);let Be=N.texture.mipmaps;Be&&Be.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglFramebuffer);for(let Oe=0;Oe<I.length;Oe++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(ie|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(ie|=n.STENCIL_BUFFER_BIT)),pe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Oe]);let he=i.get(I[Oe]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,q,Q,0,0,q,Q,ie,n.NEAREST),l===!0&&(Ie.length=0,be.length=0,Ie.push(n.COLOR_ATTACHMENT0+Oe),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Ie.push(j),be.push(j),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,be)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ie))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pe)for(let Oe=0;Oe<I.length;Oe++){t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.RENDERBUFFER,ze.__webglColorRenderbuffer[Oe]);let he=i.get(I[Oe]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,ze.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Oe,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,ze.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let I=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[I])}}}function Qe(N){return Math.min(r.maxSamples,N.samples)}function Te(N){let I=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&I.__useRenderToTexture!==!1}function Xe(N){let I=o.render.frame;u.get(N)!==I&&(u.set(N,I),N.update())}function ct(N,I){let q=N.colorSpace,Q=N.format,ie=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||q!==is&&q!==ar&&(at.getTransfer(q)===vt?(Q!==Wn||ie!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),I}function Tt(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=U,this.setTexture2DArray=B,this.setTexture3D=z,this.setTextureCube=O,this.rebindTextures=it,this.setupRenderTarget=F,this.updateRenderTargetMipmap=qe,this.updateMultisampleRenderTarget=xe,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=$,this.useMultisampledRTT=Te}function f1(n,e){function t(i,r=ar){let s,o=at.getTransfer(r);if(i===Ci)return n.UNSIGNED_BYTE;if(i===Cc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Rc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===gf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===xf)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===pf)return n.BYTE;if(i===mf)return n.SHORT;if(i===so)return n.UNSIGNED_SHORT;if(i===Ec)return n.INT;if(i===or)return n.UNSIGNED_INT;if(i===pi)return n.FLOAT;if(i===oo)return n.HALF_FLOAT;if(i===yf)return n.ALPHA;if(i===vf)return n.RGB;if(i===Wn)return n.RGBA;if(i===Ys)return n.DEPTH_COMPONENT;if(i===lo)return n.DEPTH_STENCIL;if(i===_f)return n.RED;if(i===ba)return n.RED_INTEGER;if(i===Mf)return n.RG;if(i===Ic)return n.RG_INTEGER;if(i===Pc)return n.RGBA_INTEGER;if(i===Sa||i===wa||i===Ta||i===Aa)if(o===vt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Sa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===wa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Aa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Sa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===wa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ta)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Aa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Lc||i===Dc||i===Uc||i===Nc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Lc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Dc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Uc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Nc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Fc||i===Bc||i===Oc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Fc||i===Bc)return o===vt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Oc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===kc||i===zc||i===Vc||i===Hc||i===Gc||i===Wc||i===Xc||i===qc||i===Yc||i===Zc||i===Jc||i===$c||i===Kc||i===jc)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===kc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===zc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Vc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Hc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Gc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===qc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Yc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Zc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Jc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===$c)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Kc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===jc)return o===vt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Qc||i===eu||i===tu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===Qc)return o===vt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===eu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===nu||i===iu||i===ru||i===su)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===nu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===iu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===ru)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===su)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===ao?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var d1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,p1=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Gf=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new sa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new xn({vertexShader:d1,fragmentShader:p1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new pt(new Ai(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Wf=class extends nr{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,f=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new Gf,d={},_=t.getContextAttributes(),b=null,M=null,y=[],v=[],w=new Je,T=null,A=new pn;A.viewport=new Rt;let S=new pn;S.viewport=new Rt;let E=[A,S],R=new dc,C=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let G=y[W];return G===void 0&&(G=new js,y[W]=G),G.getTargetRaySpace()},this.getControllerGrip=function(W){let G=y[W];return G===void 0&&(G=new js,y[W]=G),G.getGripSpace()},this.getHand=function(W){let G=y[W];return G===void 0&&(G=new js,y[W]=G),G.getHandSpace()};function U(W){let G=v.indexOf(W.inputSource);if(G===-1)return;let $=y[G];$!==void 0&&($.update(W.inputSource,W.frame,c||o),$.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",B),r.removeEventListener("inputsourceschange",z);for(let W=0;W<y.length;W++){let G=v[W];G!==null&&(v[W]=null,y[W].disconnect(G))}C=null,P=null,m.reset();for(let W in d)delete d[W];e.setRenderTarget(b),p=null,f=null,h=null,r=null,M=null,re.stop(),i.isPresenting=!1,e.setPixelRatio(T),e.setSize(w.width,w.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return h===null&&x&&(h=new XRWebGLBinding(r,t)),h},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",B),r.addEventListener("inputsourceschange",z),_.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(w),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let $=null,K=null,oe=null;_.depth&&(oe=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,$=_.stencil?lo:Ys,K=_.stencil?ao:or);let Fe={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};h=this.getBinding(),f=h.createProjectionLayer(Fe),r.updateRenderState({layers:[f]}),e.setPixelRatio(1),e.setSize(f.textureWidth,f.textureHeight,!1),M=new mi(f.textureWidth,f.textureHeight,{format:Wn,type:Ci,depthTexture:new rs(f.textureWidth,f.textureHeight,K,void 0,void 0,void 0,void 0,void 0,void 0,$),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}else{let $={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,$),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),M=new mi(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),re.setContext(r),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function z(W){for(let G=0;G<W.removed.length;G++){let $=W.removed[G],K=v.indexOf($);K>=0&&(v[K]=null,y[K].disconnect($))}for(let G=0;G<W.added.length;G++){let $=W.added[G],K=v.indexOf($);if(K===-1){for(let Fe=0;Fe<y.length;Fe++)if(Fe>=v.length){v.push($),K=Fe;break}else if(v[Fe]===null){v[Fe]=$,K=Fe;break}if(K===-1)break}let oe=y[K];oe&&oe.connect($)}}let O=new D,J=new D;function ee(W,G,$){O.setFromMatrixPosition(G.matrixWorld),J.setFromMatrixPosition($.matrixWorld);let K=O.distanceTo(J),oe=G.projectionMatrix.elements,Fe=$.projectionMatrix.elements,it=oe[14]/(oe[10]-1),F=oe[14]/(oe[10]+1),qe=(oe[9]+1)/oe[5],Ie=(oe[9]-1)/oe[5],be=(oe[8]-1)/oe[0],xe=(Fe[8]+1)/Fe[0],Qe=it*be,Te=it*xe,Xe=K/(-be+xe),ct=Xe*-be;if(G.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ct),W.translateZ(Xe),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),oe[10]===-1)W.projectionMatrix.copy(G.projectionMatrix),W.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let Tt=it+Xe,N=F+Xe,I=Qe-ct,q=Te+(K-ct),Q=qe*F/N*Tt,ie=Ie*F/N*Tt;W.projectionMatrix.makePerspective(I,q,Q,ie,Tt,N),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function V(W,G){G===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(G.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let G=W.near,$=W.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&($=m.depthFar)),R.near=S.near=A.near=G,R.far=S.far=A.far=$,(C!==R.near||P!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,P=R.far),R.layers.mask=W.layers.mask|6,A.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let K=W.parent,oe=R.cameras;V(R,K);for(let Fe=0;Fe<oe.length;Fe++)V(oe[Fe],K);oe.length===2?ee(R,A,S):R.projectionMatrix.copy(A.projectionMatrix),te(W,R,K)};function te(W,G,$){$===null?W.matrix.copy(G.matrixWorld):(W.matrix.copy($.matrixWorld),W.matrix.invert(),W.matrix.multiply(G.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(G.projectionMatrix),W.projectionMatrixInverse.copy(G.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Zs*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(R)},this.getCameraTexture=function(W){return d[W]};let de=null;function me(W,G){if(u=G.getViewerPose(c||o),g=G,u!==null){let $=u.views;p!==null&&(e.setRenderTargetFramebuffer(M,p.framebuffer),e.setRenderTarget(M));let K=!1;$.length!==R.cameras.length&&(R.cameras.length=0,K=!0);for(let F=0;F<$.length;F++){let qe=$[F],Ie=null;if(p!==null)Ie=p.getViewport(qe);else{let xe=h.getViewSubImage(f,qe);Ie=xe.viewport,F===0&&(e.setRenderTargetTextures(M,xe.colorTexture,xe.depthStencilTexture),e.setRenderTarget(M))}let be=E[F];be===void 0&&(be=new pn,be.layers.enable(F),be.viewport=new Rt,E[F]=be),be.matrix.fromArray(qe.transform.matrix),be.matrix.decompose(be.position,be.quaternion,be.scale),be.projectionMatrix.fromArray(qe.projectionMatrix),be.projectionMatrixInverse.copy(be.projectionMatrix).invert(),be.viewport.set(Ie.x,Ie.y,Ie.width,Ie.height),F===0&&(R.matrix.copy(be.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),K===!0&&R.cameras.push(be)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){h=i.getBinding();let F=h.getDepthInformation($[0]);F&&F.isValid&&F.texture&&m.init(F,r.renderState)}if(oe&&oe.includes("camera-access")&&x){e.state.unbindTexture(),h=i.getBinding();for(let F=0;F<$.length;F++){let qe=$[F].camera;if(qe){let Ie=d[qe];Ie||(Ie=new sa,d[qe]=Ie);let be=h.getCameraImage(qe);Ie.sourceTexture=be}}}}for(let $=0;$<y.length;$++){let K=v[$],oe=y[$];K!==null&&oe!==void 0&&oe.update(K,G,c||o)}de&&de(W,G),G.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:G}),g=null}let re=new gg;re.setAnimationLoop(me),this.setAnimationLoop=function(W){de=W},this.dispose=function(){}}},hs=new ni,m1=new Ue;function g1(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,Ef(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,_,b,M){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),h(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,M)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,_,b):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===yn&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===yn&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let _=e.get(d),b=_.envMap,M=_.envMapRotation;b&&(m.envMap.value=b,hs.copy(M),hs.x*=-1,hs.y*=-1,hs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),m.envMapRotation.value.setFromMatrix4(m1.makeRotationFromEuler(hs)),m.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,_,b){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*_,m.scale.value=b*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function h(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,_){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===yn&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=_.texture,m.transmissionSamplerSize.value.set(_.width,_.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let _=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(_.matrixWorld),m.nearDistance.value=_.shadow.camera.near,m.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function x1(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(_,b){let M=b.program;i.uniformBlockBinding(_,M)}function c(_,b){let M=r[_.id];M===void 0&&(g(_),M=u(_),r[_.id]=M,_.addEventListener("dispose",m));let y=b.program;i.updateUBOMapping(_,y);let v=e.render.frame;s[_.id]!==v&&(f(_),s[_.id]=v)}function u(_){let b=h();_.__bindingPointIndex=b;let M=n.createBuffer(),y=_.__size,v=_.usage;return n.bindBuffer(n.UNIFORM_BUFFER,M),n.bufferData(n.UNIFORM_BUFFER,y,v),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,M),M}function h(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(_){let b=r[_.id],M=_.uniforms,y=_.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let v=0,w=M.length;v<w;v++){let T=Array.isArray(M[v])?M[v]:[M[v]];for(let A=0,S=T.length;A<S;A++){let E=T[A];if(p(E,v,A,y)===!0){let R=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],P=0;for(let U=0;U<C.length;U++){let B=C[U],z=x(B);typeof B=="number"||typeof B=="boolean"?(E.__data[0]=B,n.bufferSubData(n.UNIFORM_BUFFER,R+P,E.__data)):B.isMatrix3?(E.__data[0]=B.elements[0],E.__data[1]=B.elements[1],E.__data[2]=B.elements[2],E.__data[3]=0,E.__data[4]=B.elements[3],E.__data[5]=B.elements[4],E.__data[6]=B.elements[5],E.__data[7]=0,E.__data[8]=B.elements[6],E.__data[9]=B.elements[7],E.__data[10]=B.elements[8],E.__data[11]=0):(B.toArray(E.__data,P),P+=z.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,R,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(_,b,M,y){let v=_.value,w=b+"_"+M;if(y[w]===void 0)return typeof v=="number"||typeof v=="boolean"?y[w]=v:y[w]=v.clone(),!0;{let T=y[w];if(typeof v=="number"||typeof v=="boolean"){if(T!==v)return y[w]=v,!0}else if(T.equals(v)===!1)return T.copy(v),!0}return!1}function g(_){let b=_.uniforms,M=0,y=16;for(let w=0,T=b.length;w<T;w++){let A=Array.isArray(b[w])?b[w]:[b[w]];for(let S=0,E=A.length;S<E;S++){let R=A[S],C=Array.isArray(R.value)?R.value:[R.value];for(let P=0,U=C.length;P<U;P++){let B=C[P],z=x(B),O=M%y,J=O%z.boundary,ee=O+J;M+=J,ee!==0&&y-ee<z.storage&&(M+=y-ee),R.__data=new Float32Array(z.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=M,M+=z.storage}}}let v=M%y;return v>0&&(M+=y-v),_.__size=M,_.__cache={},this}function x(_){let b={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(b.boundary=4,b.storage=4):_.isVector2?(b.boundary=8,b.storage=8):_.isVector3||_.isColor?(b.boundary=16,b.storage=12):_.isVector4?(b.boundary=16,b.storage=16):_.isMatrix3?(b.boundary=48,b.storage=48):_.isMatrix4?(b.boundary=64,b.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),b}function m(_){let b=_.target;b.removeEventListener("dispose",m);let M=o.indexOf(b.__bindingPointIndex);o.splice(M,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function d(){for(let _ in r)n.deleteBuffer(r[_]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var uu=class{constructor(e={}){let{canvas:t=Om(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1,reversedDepthBuffer:f=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,_=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=sr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let M=this,y=!1;this._outputColorSpace=Kt;let v=0,w=0,T=null,A=-1,S=null,E=new Rt,R=new Rt,C=null,P=new Ne(0),U=0,B=t.width,z=t.height,O=1,J=null,ee=null,V=new Rt(0,0,B,z),te=new Rt(0,0,B,z),de=!1,me=new Ir,re=!1,W=!1,G=new Ue,$=new D,K=new Rt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function it(){return T===null?O:1}let F=i;function qe(L,H){return t.getContext(L,H)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ge,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",le,!1),F===null){let H="webgl2";if(F=qe(H,L),F===null)throw qe(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Ie,be,xe,Qe,Te,Xe,ct,Tt,N,I,q,Q,ie,j,ze,pe,Be,Oe,he,Me,Ze,ke,ve,nt;function k(){Ie=new Nb(F),Ie.init(),ke=new f1(F,Ie),be=new Cb(F,Ie,e,ke),xe=new u1(F,Ie),be.reversedDepthBuffer&&f&&xe.buffers.depth.setReversed(!0),Qe=new Ob(F),Te=new KS,Xe=new h1(F,Ie,xe,Te,be,ke,Qe),ct=new Ib(M),Tt=new Ub(M),N=new Wv(F),ve=new Ab(F,N),I=new Fb(F,N,Qe,ve),q=new zb(F,I,N,Qe),he=new kb(F,be,Xe),pe=new Rb(Te),Q=new $S(M,ct,Tt,Ie,be,ve,pe),ie=new g1(M,Te),j=new QS,ze=new s1(Ie),Oe=new Tb(M,ct,Tt,xe,q,p,l),Be=new l1(M,q,be),nt=new x1(F,Qe,be,xe),Me=new Eb(F,Ie,Qe),Ze=new Bb(F,Ie,Qe),Qe.programs=Q.programs,M.capabilities=be,M.extensions=Ie,M.properties=Te,M.renderLists=j,M.shadowMap=Be,M.state=xe,M.info=Qe}k();let fe=new Wf(M,F);this.xr=fe,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let L=Ie.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Ie.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(L){L!==void 0&&(O=L,this.setSize(B,z,!1))},this.getSize=function(L){return L.set(B,z)},this.setSize=function(L,H,Y=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}B=L,z=H,t.width=Math.floor(L*O),t.height=Math.floor(H*O),Y===!0&&(t.style.width=L+"px",t.style.height=H+"px"),this.setViewport(0,0,L,H)},this.getDrawingBufferSize=function(L){return L.set(B*O,z*O).floor()},this.setDrawingBufferSize=function(L,H,Y){B=L,z=H,O=Y,t.width=Math.floor(L*Y),t.height=Math.floor(H*Y),this.setViewport(0,0,L,H)},this.getCurrentViewport=function(L){return L.copy(E)},this.getViewport=function(L){return L.copy(V)},this.setViewport=function(L,H,Y,Z){L.isVector4?V.set(L.x,L.y,L.z,L.w):V.set(L,H,Y,Z),xe.viewport(E.copy(V).multiplyScalar(O).round())},this.getScissor=function(L){return L.copy(te)},this.setScissor=function(L,H,Y,Z){L.isVector4?te.set(L.x,L.y,L.z,L.w):te.set(L,H,Y,Z),xe.scissor(R.copy(te).multiplyScalar(O).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(L){xe.setScissorTest(de=L)},this.setOpaqueSort=function(L){J=L},this.setTransparentSort=function(L){ee=L},this.getClearColor=function(L){return L.copy(Oe.getClearColor())},this.setClearColor=function(){Oe.setClearColor(...arguments)},this.getClearAlpha=function(){return Oe.getClearAlpha()},this.setClearAlpha=function(){Oe.setClearAlpha(...arguments)},this.clear=function(L=!0,H=!0,Y=!0){let Z=0;if(L){let X=!1;if(T!==null){let ce=T.texture.format;X=ce===Pc||ce===Ic||ce===ba}if(X){let ce=T.texture.type,_e=ce===Ci||ce===or||ce===so||ce===ao||ce===Cc||ce===Rc,Pe=Oe.getClearColor(),Ae=Oe.getClearAlpha(),Ye=Pe.r,$e=Pe.g,He=Pe.b;_e?(g[0]=Ye,g[1]=$e,g[2]=He,g[3]=Ae,F.clearBufferuiv(F.COLOR,0,g)):(x[0]=Ye,x[1]=$e,x[2]=He,x[3]=Ae,F.clearBufferiv(F.COLOR,0,x))}else Z|=F.COLOR_BUFFER_BIT}H&&(Z|=F.DEPTH_BUFFER_BIT),Y&&(Z|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ge,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",le,!1),Oe.dispose(),j.dispose(),ze.dispose(),Te.dispose(),ct.dispose(),Tt.dispose(),q.dispose(),ve.dispose(),nt.dispose(),Q.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Di),fe.removeEventListener("sessionend",fp),Xr.stop()};function ge(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let L=Qe.autoReset,H=Be.enabled,Y=Be.autoUpdate,Z=Be.needsUpdate,X=Be.type;k(),Qe.autoReset=L,Be.enabled=H,Be.autoUpdate=Y,Be.needsUpdate=Z,Be.type=X}function le(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ne(L){let H=L.target;H.removeEventListener("dispose",ne),De(H)}function De(L){je(L),Te.remove(L)}function je(L){let H=Te.get(L).programs;H!==void 0&&(H.forEach(function(Y){Q.releaseProgram(Y)}),L.isShaderMaterial&&Q.releaseShaderCache(L))}this.renderBufferDirect=function(L,H,Y,Z,X,ce){H===null&&(H=oe);let _e=X.isMesh&&X.matrixWorld.determinant()<0,Pe=_y(L,H,Y,Z,X);xe.setMaterial(Z,_e);let Ae=Y.index,Ye=1;if(Z.wireframe===!0){if(Ae=I.getWireframeAttribute(Y),Ae===void 0)return;Ye=2}let $e=Y.drawRange,He=Y.attributes.position,st=$e.start*Ye,_t=($e.start+$e.count)*Ye;ce!==null&&(st=Math.max(st,ce.start*Ye),_t=Math.min(_t,(ce.start+ce.count)*Ye)),Ae!==null?(st=Math.max(st,0),_t=Math.min(_t,Ae.count)):He!=null&&(st=Math.max(st,0),_t=Math.min(_t,He.count));let kt=_t-st;if(kt<0||kt===1/0)return;ve.setup(X,Z,Pe,Y,Ae);let Et,bt=Me;if(Ae!==null&&(Et=N.get(Ae),bt=Ze,bt.setIndex(Et)),X.isMesh)Z.wireframe===!0?(xe.setLineWidth(Z.wireframeLinewidth*it()),bt.setMode(F.LINES)):bt.setMode(F.TRIANGLES);else if(X.isLine){let We=Z.linewidth;We===void 0&&(We=1),xe.setLineWidth(We*it()),X.isLineSegments?bt.setMode(F.LINES):X.isLineLoop?bt.setMode(F.LINE_LOOP):bt.setMode(F.LINE_STRIP)}else X.isPoints?bt.setMode(F.POINTS):X.isSprite&&bt.setMode(F.TRIANGLES);if(X.isBatchedMesh)if(X._multiDrawInstances!==null)Js("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),bt.renderMultiDrawInstances(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount,X._multiDrawInstances);else if(Ie.get("WEBGL_multi_draw"))bt.renderMultiDraw(X._multiDrawStarts,X._multiDrawCounts,X._multiDrawCount);else{let We=X._multiDrawStarts,Ut=X._multiDrawCounts,ft=X._multiDrawCount,jn=Ae?N.get(Ae).bytesPerElement:1,As=Te.get(Z).currentProgram.getUniforms();for(let Qn=0;Qn<ft;Qn++)As.setValue(F,"_gl_DrawID",Qn),bt.render(We[Qn]/jn,Ut[Qn])}else if(X.isInstancedMesh)bt.renderInstances(st,kt,X.count);else if(Y.isInstancedBufferGeometry){let We=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ut=Math.min(Y.instanceCount,We);bt.renderInstances(st,kt,Ut)}else bt.render(st,kt)};function At(L,H,Y){L.transparent===!0&&L.side===zt&&L.forceSinglePass===!1?(L.side=yn,L.needsUpdate=!0,hl(L,H,Y),L.side=Hn,L.needsUpdate=!0,hl(L,H,Y),L.side=zt):hl(L,H,Y)}this.compile=function(L,H,Y=null){Y===null&&(Y=L),d=ze.get(Y),d.init(H),b.push(d),Y.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),L!==Y&&L.traverseVisible(function(X){X.isLight&&X.layers.test(H.layers)&&(d.pushLight(X),X.castShadow&&d.pushShadow(X))}),d.setupLights();let Z=new Set;return L.traverse(function(X){if(!(X.isMesh||X.isPoints||X.isLine||X.isSprite))return;let ce=X.material;if(ce)if(Array.isArray(ce))for(let _e=0;_e<ce.length;_e++){let Pe=ce[_e];At(Pe,Y,X),Z.add(Pe)}else At(ce,Y,X),Z.add(ce)}),d=b.pop(),Z},this.compileAsync=function(L,H,Y=null){let Z=this.compile(L,H,Y);return new Promise(X=>{function ce(){if(Z.forEach(function(_e){Te.get(_e).currentProgram.isReady()&&Z.delete(_e)}),Z.size===0){X(L);return}setTimeout(ce,10)}Ie.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let gt=null;function Zi(L){gt&&gt(L)}function Di(){Xr.stop()}function fp(){Xr.start()}let Xr=new gg;Xr.setAnimationLoop(Zi),typeof self<"u"&&Xr.setContext(self),this.setAnimationLoop=function(L){gt=L,fe.setAnimationLoop(L),L===null?Xr.stop():Xr.start()},fe.addEventListener("sessionstart",Di),fe.addEventListener("sessionend",fp),this.render=function(L,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(H),H=fe.getCamera()),L.isScene===!0&&L.onBeforeRender(M,L,H,T),d=ze.get(L,b.length),d.init(H),b.push(d),G.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),me.setFromProjectionMatrix(G,di,H.reversedDepth),W=this.localClippingEnabled,re=pe.init(this.clippingPlanes,W),m=j.get(L,_.length),m.init(),_.push(m),fe.enabled===!0&&fe.isPresenting===!0){let ce=M.xr.getDepthSensingMesh();ce!==null&&xh(ce,H,-1/0,M.sortObjects)}xh(L,H,0,M.sortObjects),m.finish(),M.sortObjects===!0&&m.sort(J,ee),Fe=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Fe&&Oe.addToRenderList(m,L),this.info.render.frame++,re===!0&&pe.beginShadows();let Y=d.state.shadowsArray;Be.render(Y,L,H),re===!0&&pe.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,X=m.transmissive;if(d.setupLights(),H.isArrayCamera){let ce=H.cameras;if(X.length>0)for(let _e=0,Pe=ce.length;_e<Pe;_e++){let Ae=ce[_e];pp(Z,X,L,Ae)}Fe&&Oe.render(L);for(let _e=0,Pe=ce.length;_e<Pe;_e++){let Ae=ce[_e];dp(m,L,Ae,Ae.viewport)}}else X.length>0&&pp(Z,X,L,H),Fe&&Oe.render(L),dp(m,L,H);T!==null&&w===0&&(Xe.updateMultisampleRenderTarget(T),Xe.updateRenderTargetMipmap(T)),L.isScene===!0&&L.onAfterRender(M,L,H),ve.resetDefaultState(),A=-1,S=null,b.pop(),b.length>0?(d=b[b.length-1],re===!0&&pe.setGlobalState(M.clippingPlanes,d.state.camera)):d=null,_.pop(),_.length>0?m=_[_.length-1]:m=null};function xh(L,H,Y,Z){if(L.visible===!1)return;if(L.layers.test(H.layers)){if(L.isGroup)Y=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(H);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||me.intersectsSprite(L)){Z&&K.setFromMatrixPosition(L.matrixWorld).applyMatrix4(G);let _e=q.update(L),Pe=L.material;Pe.visible&&m.push(L,_e,Pe,Y,K.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||me.intersectsObject(L))){let _e=q.update(L),Pe=L.material;if(Z&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),K.copy(L.boundingSphere.center)):(_e.boundingSphere===null&&_e.computeBoundingSphere(),K.copy(_e.boundingSphere.center)),K.applyMatrix4(L.matrixWorld).applyMatrix4(G)),Array.isArray(Pe)){let Ae=_e.groups;for(let Ye=0,$e=Ae.length;Ye<$e;Ye++){let He=Ae[Ye],st=Pe[He.materialIndex];st&&st.visible&&m.push(L,_e,st,Y,K.z,He)}}else Pe.visible&&m.push(L,_e,Pe,Y,K.z,null)}}let ce=L.children;for(let _e=0,Pe=ce.length;_e<Pe;_e++)xh(ce[_e],H,Y,Z)}function dp(L,H,Y,Z){let X=L.opaque,ce=L.transmissive,_e=L.transparent;d.setupLightsView(Y),re===!0&&pe.setGlobalState(M.clippingPlanes,Y),Z&&xe.viewport(E.copy(Z)),X.length>0&&ul(X,H,Y),ce.length>0&&ul(ce,H,Y),_e.length>0&&ul(_e,H,Y),xe.buffers.depth.setTest(!0),xe.buffers.depth.setMask(!0),xe.buffers.color.setMask(!0),xe.setPolygonOffset(!1)}function pp(L,H,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new mi(1,1,{generateMipmaps:!0,type:Ie.has("EXT_color_buffer_half_float")||Ie.has("EXT_color_buffer_float")?oo:Ci,minFilter:Ur,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:at.workingColorSpace}));let ce=d.state.transmissionRenderTarget[Z.id],_e=Z.viewport||E;ce.setSize(_e.z*M.transmissionResolutionScale,_e.w*M.transmissionResolutionScale);let Pe=M.getRenderTarget(),Ae=M.getActiveCubeFace(),Ye=M.getActiveMipmapLevel();M.setRenderTarget(ce),M.getClearColor(P),U=M.getClearAlpha(),U<1&&M.setClearColor(16777215,.5),M.clear(),Fe&&Oe.render(Y);let $e=M.toneMapping;M.toneMapping=sr;let He=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),re===!0&&pe.setGlobalState(M.clippingPlanes,Z),ul(L,Y,Z),Xe.updateMultisampleRenderTarget(ce),Xe.updateRenderTargetMipmap(ce),Ie.has("WEBGL_multisampled_render_to_texture")===!1){let st=!1;for(let _t=0,kt=H.length;_t<kt;_t++){let Et=H[_t],bt=Et.object,We=Et.geometry,Ut=Et.material,ft=Et.group;if(Ut.side===zt&&bt.layers.test(Z.layers)){let jn=Ut.side;Ut.side=yn,Ut.needsUpdate=!0,mp(bt,Y,Z,We,Ut,ft),Ut.side=jn,Ut.needsUpdate=!0,st=!0}}st===!0&&(Xe.updateMultisampleRenderTarget(ce),Xe.updateRenderTargetMipmap(ce))}M.setRenderTarget(Pe,Ae,Ye),M.setClearColor(P,U),He!==void 0&&(Z.viewport=He),M.toneMapping=$e}function ul(L,H,Y){let Z=H.isScene===!0?H.overrideMaterial:null;for(let X=0,ce=L.length;X<ce;X++){let _e=L[X],Pe=_e.object,Ae=_e.geometry,Ye=_e.group,$e=_e.material;$e.allowOverride===!0&&Z!==null&&($e=Z),Pe.layers.test(Y.layers)&&mp(Pe,H,Y,Ae,$e,Ye)}}function mp(L,H,Y,Z,X,ce){L.onBeforeRender(M,H,Y,Z,X,ce),L.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),X.onBeforeRender(M,H,Y,Z,L,ce),X.transparent===!0&&X.side===zt&&X.forceSinglePass===!1?(X.side=yn,X.needsUpdate=!0,M.renderBufferDirect(Y,H,Z,X,L,ce),X.side=Hn,X.needsUpdate=!0,M.renderBufferDirect(Y,H,Z,X,L,ce),X.side=zt):M.renderBufferDirect(Y,H,Z,X,L,ce),L.onAfterRender(M,H,Y,Z,X,ce)}function hl(L,H,Y){H.isScene!==!0&&(H=oe);let Z=Te.get(L),X=d.state.lights,ce=d.state.shadowsArray,_e=X.state.version,Pe=Q.getParameters(L,X.state,ce,H,Y),Ae=Q.getProgramCacheKey(Pe),Ye=Z.programs;Z.environment=L.isMeshStandardMaterial?H.environment:null,Z.fog=H.fog,Z.envMap=(L.isMeshStandardMaterial?Tt:ct).get(L.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&L.envMap===null?H.environmentRotation:L.envMapRotation,Ye===void 0&&(L.addEventListener("dispose",ne),Ye=new Map,Z.programs=Ye);let $e=Ye.get(Ae);if($e!==void 0){if(Z.currentProgram===$e&&Z.lightsStateVersion===_e)return xp(L,Pe),$e}else Pe.uniforms=Q.getUniforms(L),L.onBeforeCompile(Pe,M),$e=Q.acquireProgram(Pe,Ae),Ye.set(Ae,$e),Z.uniforms=Pe.uniforms;let He=Z.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(He.clippingPlanes=pe.uniform),xp(L,Pe),Z.needsLights=by(L),Z.lightsStateVersion=_e,Z.needsLights&&(He.ambientLightColor.value=X.state.ambient,He.lightProbe.value=X.state.probe,He.directionalLights.value=X.state.directional,He.directionalLightShadows.value=X.state.directionalShadow,He.spotLights.value=X.state.spot,He.spotLightShadows.value=X.state.spotShadow,He.rectAreaLights.value=X.state.rectArea,He.ltc_1.value=X.state.rectAreaLTC1,He.ltc_2.value=X.state.rectAreaLTC2,He.pointLights.value=X.state.point,He.pointLightShadows.value=X.state.pointShadow,He.hemisphereLights.value=X.state.hemi,He.directionalShadowMap.value=X.state.directionalShadowMap,He.directionalShadowMatrix.value=X.state.directionalShadowMatrix,He.spotShadowMap.value=X.state.spotShadowMap,He.spotLightMatrix.value=X.state.spotLightMatrix,He.spotLightMap.value=X.state.spotLightMap,He.pointShadowMap.value=X.state.pointShadowMap,He.pointShadowMatrix.value=X.state.pointShadowMatrix),Z.currentProgram=$e,Z.uniformsList=null,$e}function gp(L){if(L.uniformsList===null){let H=L.currentProgram.getUniforms();L.uniformsList=fo.seqWithValue(H.seq,L.uniforms)}return L.uniformsList}function xp(L,H){let Y=Te.get(L);Y.outputColorSpace=H.outputColorSpace,Y.batching=H.batching,Y.batchingColor=H.batchingColor,Y.instancing=H.instancing,Y.instancingColor=H.instancingColor,Y.instancingMorph=H.instancingMorph,Y.skinning=H.skinning,Y.morphTargets=H.morphTargets,Y.morphNormals=H.morphNormals,Y.morphColors=H.morphColors,Y.morphTargetsCount=H.morphTargetsCount,Y.numClippingPlanes=H.numClippingPlanes,Y.numIntersection=H.numClipIntersection,Y.vertexAlphas=H.vertexAlphas,Y.vertexTangents=H.vertexTangents,Y.toneMapping=H.toneMapping}function _y(L,H,Y,Z,X){H.isScene!==!0&&(H=oe),Xe.resetTextureUnits();let ce=H.fog,_e=Z.isMeshStandardMaterial?H.environment:null,Pe=T===null?M.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:is,Ae=(Z.isMeshStandardMaterial?Tt:ct).get(Z.envMap||_e),Ye=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,$e=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),He=!!Y.morphAttributes.position,st=!!Y.morphAttributes.normal,_t=!!Y.morphAttributes.color,kt=sr;Z.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(kt=M.toneMapping);let Et=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,bt=Et!==void 0?Et.length:0,We=Te.get(Z),Ut=d.state.lights;if(re===!0&&(W===!0||L!==S)){let Pn=L===S&&Z.id===A;pe.setState(Z,L,Pn)}let ft=!1;Z.version===We.__version?(We.needsLights&&We.lightsStateVersion!==Ut.state.version||We.outputColorSpace!==Pe||X.isBatchedMesh&&We.batching===!1||!X.isBatchedMesh&&We.batching===!0||X.isBatchedMesh&&We.batchingColor===!0&&X.colorTexture===null||X.isBatchedMesh&&We.batchingColor===!1&&X.colorTexture!==null||X.isInstancedMesh&&We.instancing===!1||!X.isInstancedMesh&&We.instancing===!0||X.isSkinnedMesh&&We.skinning===!1||!X.isSkinnedMesh&&We.skinning===!0||X.isInstancedMesh&&We.instancingColor===!0&&X.instanceColor===null||X.isInstancedMesh&&We.instancingColor===!1&&X.instanceColor!==null||X.isInstancedMesh&&We.instancingMorph===!0&&X.morphTexture===null||X.isInstancedMesh&&We.instancingMorph===!1&&X.morphTexture!==null||We.envMap!==Ae||Z.fog===!0&&We.fog!==ce||We.numClippingPlanes!==void 0&&(We.numClippingPlanes!==pe.numPlanes||We.numIntersection!==pe.numIntersection)||We.vertexAlphas!==Ye||We.vertexTangents!==$e||We.morphTargets!==He||We.morphNormals!==st||We.morphColors!==_t||We.toneMapping!==kt||We.morphTargetsCount!==bt)&&(ft=!0):(ft=!0,We.__version=Z.version);let jn=We.currentProgram;ft===!0&&(jn=hl(Z,H,X));let As=!1,Qn=!1,Oo=!1,Nt=jn.getUniforms(),ui=We.uniforms;if(xe.useProgram(jn.program)&&(As=!0,Qn=!0,Oo=!0),Z.id!==A&&(A=Z.id,Qn=!0),As||S!==L){xe.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),Nt.setValue(F,"projectionMatrix",L.projectionMatrix),Nt.setValue(F,"viewMatrix",L.matrixWorldInverse);let zn=Nt.map.cameraPosition;zn!==void 0&&zn.setValue(F,$.setFromMatrixPosition(L.matrixWorld)),be.logarithmicDepthBuffer&&Nt.setValue(F,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Nt.setValue(F,"isOrthographic",L.isOrthographicCamera===!0),S!==L&&(S=L,Qn=!0,Oo=!0)}if(X.isSkinnedMesh){Nt.setOptional(F,X,"bindMatrix"),Nt.setOptional(F,X,"bindMatrixInverse");let Pn=X.skeleton;Pn&&(Pn.boneTexture===null&&Pn.computeBoneTexture(),Nt.setValue(F,"boneTexture",Pn.boneTexture,Xe))}X.isBatchedMesh&&(Nt.setOptional(F,X,"batchingTexture"),Nt.setValue(F,"batchingTexture",X._matricesTexture,Xe),Nt.setOptional(F,X,"batchingIdTexture"),Nt.setValue(F,"batchingIdTexture",X._indirectTexture,Xe),Nt.setOptional(F,X,"batchingColorTexture"),X._colorsTexture!==null&&Nt.setValue(F,"batchingColorTexture",X._colorsTexture,Xe));let hi=Y.morphAttributes;if((hi.position!==void 0||hi.normal!==void 0||hi.color!==void 0)&&he.update(X,Y,jn),(Qn||We.receiveShadow!==X.receiveShadow)&&(We.receiveShadow=X.receiveShadow,Nt.setValue(F,"receiveShadow",X.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(ui.envMap.value=Ae,ui.flipEnvMap.value=Ae.isCubeTexture&&Ae.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&H.environment!==null&&(ui.envMapIntensity.value=H.environmentIntensity),Qn&&(Nt.setValue(F,"toneMappingExposure",M.toneMappingExposure),We.needsLights&&My(ui,Oo),ce&&Z.fog===!0&&ie.refreshFogUniforms(ui,ce),ie.refreshMaterialUniforms(ui,Z,O,z,d.state.transmissionRenderTarget[L.id]),fo.upload(F,gp(We),ui,Xe)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(fo.upload(F,gp(We),ui,Xe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Nt.setValue(F,"center",X.center),Nt.setValue(F,"modelViewMatrix",X.modelViewMatrix),Nt.setValue(F,"normalMatrix",X.normalMatrix),Nt.setValue(F,"modelMatrix",X.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let Pn=Z.uniformsGroups;for(let zn=0,yh=Pn.length;zn<yh;zn++){let qr=Pn[zn];nt.update(qr,jn),nt.bind(qr,jn)}}return jn}function My(L,H){L.ambientLightColor.needsUpdate=H,L.lightProbe.needsUpdate=H,L.directionalLights.needsUpdate=H,L.directionalLightShadows.needsUpdate=H,L.pointLights.needsUpdate=H,L.pointLightShadows.needsUpdate=H,L.spotLights.needsUpdate=H,L.spotLightShadows.needsUpdate=H,L.rectAreaLights.needsUpdate=H,L.hemisphereLights.needsUpdate=H}function by(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return v},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(L,H,Y){let Z=Te.get(L);Z.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),Te.get(L.texture).__webglTexture=H,Te.get(L.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,H){let Y=Te.get(L);Y.__webglFramebuffer=H,Y.__useDefaultFramebuffer=H===void 0};let Sy=F.createFramebuffer();this.setRenderTarget=function(L,H=0,Y=0){T=L,v=H,w=Y;let Z=!0,X=null,ce=!1,_e=!1;if(L){let Ae=Te.get(L);if(Ae.__useDefaultFramebuffer!==void 0)xe.bindFramebuffer(F.FRAMEBUFFER,null),Z=!1;else if(Ae.__webglFramebuffer===void 0)Xe.setupRenderTarget(L);else if(Ae.__hasExternalTextures)Xe.rebindTextures(L,Te.get(L.texture).__webglTexture,Te.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let He=L.depthTexture;if(Ae.__boundDepthTexture!==He){if(He!==null&&Te.has(He)&&(L.width!==He.image.width||L.height!==He.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Xe.setupDepthRenderbuffer(L)}}let Ye=L.texture;(Ye.isData3DTexture||Ye.isDataArrayTexture||Ye.isCompressedArrayTexture)&&(_e=!0);let $e=Te.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray($e[H])?X=$e[H][Y]:X=$e[H],ce=!0):L.samples>0&&Xe.useMultisampledRTT(L)===!1?X=Te.get(L).__webglMultisampledFramebuffer:Array.isArray($e)?X=$e[Y]:X=$e,E.copy(L.viewport),R.copy(L.scissor),C=L.scissorTest}else E.copy(V).multiplyScalar(O).floor(),R.copy(te).multiplyScalar(O).floor(),C=de;if(Y!==0&&(X=Sy),xe.bindFramebuffer(F.FRAMEBUFFER,X)&&Z&&xe.drawBuffers(L,X),xe.viewport(E),xe.scissor(R),xe.setScissorTest(C),ce){let Ae=Te.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ae.__webglTexture,Y)}else if(_e){let Ae=H;for(let Ye=0;Ye<L.textures.length;Ye++){let $e=Te.get(L.textures[Ye]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+Ye,$e.__webglTexture,Y,Ae)}}else if(L!==null&&Y!==0){let Ae=Te.get(L.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Ae.__webglTexture,Y)}A=-1},this.readRenderTargetPixels=function(L,H,Y,Z,X,ce,_e,Pe=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Ae=Te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae){xe.bindFramebuffer(F.FRAMEBUFFER,Ae);try{let Ye=L.textures[Pe],$e=Ye.format,He=Ye.type;if(!be.textureFormatReadable($e)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!be.textureTypeReadable(He)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=L.width-Z&&Y>=0&&Y<=L.height-X&&(L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe),F.readPixels(H,Y,Z,X,ke.convert($e),ke.convert(He),ce))}finally{let Ye=T!==null?Te.get(T).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,Ye)}}},this.readRenderTargetPixelsAsync=async function(L,H,Y,Z,X,ce,_e,Pe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Ae=Te.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&_e!==void 0&&(Ae=Ae[_e]),Ae)if(H>=0&&H<=L.width-Z&&Y>=0&&Y<=L.height-X){xe.bindFramebuffer(F.FRAMEBUFFER,Ae);let Ye=L.textures[Pe],$e=Ye.format,He=Ye.type;if(!be.textureFormatReadable($e))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!be.textureTypeReadable(He))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let st=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.bufferData(F.PIXEL_PACK_BUFFER,ce.byteLength,F.STREAM_READ),L.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Pe),F.readPixels(H,Y,Z,X,ke.convert($e),ke.convert(He),0);let _t=T!==null?Te.get(T).__webglFramebuffer:null;xe.bindFramebuffer(F.FRAMEBUFFER,_t);let kt=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await km(F,kt,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,st),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,ce),F.deleteBuffer(st),F.deleteSync(kt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,H=null,Y=0){let Z=Math.pow(2,-Y),X=Math.floor(L.image.width*Z),ce=Math.floor(L.image.height*Z),_e=H!==null?H.x:0,Pe=H!==null?H.y:0;Xe.setTexture2D(L,0),F.copyTexSubImage2D(F.TEXTURE_2D,Y,0,0,_e,Pe,X,ce),xe.unbindTexture()};let wy=F.createFramebuffer(),Ty=F.createFramebuffer();this.copyTextureToTexture=function(L,H,Y=null,Z=null,X=0,ce=null){ce===null&&(X!==0?(Js("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=X,X=0):ce=0);let _e,Pe,Ae,Ye,$e,He,st,_t,kt,Et=L.isCompressedTexture?L.mipmaps[ce]:L.image;if(Y!==null)_e=Y.max.x-Y.min.x,Pe=Y.max.y-Y.min.y,Ae=Y.isBox3?Y.max.z-Y.min.z:1,Ye=Y.min.x,$e=Y.min.y,He=Y.isBox3?Y.min.z:0;else{let hi=Math.pow(2,-X);_e=Math.floor(Et.width*hi),Pe=Math.floor(Et.height*hi),L.isDataArrayTexture?Ae=Et.depth:L.isData3DTexture?Ae=Math.floor(Et.depth*hi):Ae=1,Ye=0,$e=0,He=0}Z!==null?(st=Z.x,_t=Z.y,kt=Z.z):(st=0,_t=0,kt=0);let bt=ke.convert(H.format),We=ke.convert(H.type),Ut;H.isData3DTexture?(Xe.setTexture3D(H,0),Ut=F.TEXTURE_3D):H.isDataArrayTexture||H.isCompressedArrayTexture?(Xe.setTexture2DArray(H,0),Ut=F.TEXTURE_2D_ARRAY):(Xe.setTexture2D(H,0),Ut=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,H.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,H.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,H.unpackAlignment);let ft=F.getParameter(F.UNPACK_ROW_LENGTH),jn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),As=F.getParameter(F.UNPACK_SKIP_PIXELS),Qn=F.getParameter(F.UNPACK_SKIP_ROWS),Oo=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Et.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Et.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ye),F.pixelStorei(F.UNPACK_SKIP_ROWS,$e),F.pixelStorei(F.UNPACK_SKIP_IMAGES,He);let Nt=L.isDataArrayTexture||L.isData3DTexture,ui=H.isDataArrayTexture||H.isData3DTexture;if(L.isDepthTexture){let hi=Te.get(L),Pn=Te.get(H),zn=Te.get(hi.__renderTarget),yh=Te.get(Pn.__renderTarget);xe.bindFramebuffer(F.READ_FRAMEBUFFER,zn.__webglFramebuffer),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,yh.__webglFramebuffer);for(let qr=0;qr<Ae;qr++)Nt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(L).__webglTexture,X,He+qr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Te.get(H).__webglTexture,ce,kt+qr)),F.blitFramebuffer(Ye,$e,_e,Pe,st,_t,_e,Pe,F.DEPTH_BUFFER_BIT,F.NEAREST);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(X!==0||L.isRenderTargetTexture||Te.has(L)){let hi=Te.get(L),Pn=Te.get(H);xe.bindFramebuffer(F.READ_FRAMEBUFFER,wy),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ty);for(let zn=0;zn<Ae;zn++)Nt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,hi.__webglTexture,X,He+zn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,hi.__webglTexture,X),ui?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Pn.__webglTexture,ce,kt+zn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Pn.__webglTexture,ce),X!==0?F.blitFramebuffer(Ye,$e,_e,Pe,st,_t,_e,Pe,F.COLOR_BUFFER_BIT,F.NEAREST):ui?F.copyTexSubImage3D(Ut,ce,st,_t,kt+zn,Ye,$e,_e,Pe):F.copyTexSubImage2D(Ut,ce,st,_t,Ye,$e,_e,Pe);xe.bindFramebuffer(F.READ_FRAMEBUFFER,null),xe.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ui?L.isDataTexture||L.isData3DTexture?F.texSubImage3D(Ut,ce,st,_t,kt,_e,Pe,Ae,bt,We,Et.data):H.isCompressedArrayTexture?F.compressedTexSubImage3D(Ut,ce,st,_t,kt,_e,Pe,Ae,bt,Et.data):F.texSubImage3D(Ut,ce,st,_t,kt,_e,Pe,Ae,bt,We,Et):L.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,ce,st,_t,_e,Pe,bt,We,Et.data):L.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,ce,st,_t,Et.width,Et.height,bt,Et.data):F.texSubImage2D(F.TEXTURE_2D,ce,st,_t,_e,Pe,bt,We,Et);F.pixelStorei(F.UNPACK_ROW_LENGTH,ft),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,jn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,As),F.pixelStorei(F.UNPACK_SKIP_ROWS,Qn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Oo),ce===0&&H.generateMipmaps&&F.generateMipmap(Ut),xe.unbindTexture()},this.initRenderTarget=function(L){Te.get(L).__webglFramebuffer===void 0&&Xe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Xe.setTextureCube(L,0):L.isData3DTexture?Xe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Xe.setTexture2DArray(L,0):Xe.setTexture2D(L,0),xe.unbindTexture()},this.resetState=function(){v=0,w=0,T=null,xe.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return di}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=at._getDrawingBufferColorSpace(e),t.unpackColorSpace=at._getUnpackColorSpace()}};var lr=["Round","Marker","Chisel","Ribbon","Taper","Pencil"],ps=["Shadeless","Shaded","Glow","Cutout"],ms=["None","Dots","Lines","Cross","Terrazzo","Stipple"],y1=["Off","Size","Opacity","Both","Color","All"],Xn={profile:"Round",color:"#202e42",width:5,opacity:100,pressure:"Size",response:100,material:"Shadeless",glow:65,pattern:"None",intensity:70,angle:0,contrast:60},Ca={width:[1,100],opacity:[0,100],response:[10,200],glow:[0,100],intensity:[0,100],angle:[0,180],contrast:[0,100]};function fu(n){return n?.lightColor!==void 0&&(typeof n.lightColor!="string"||!/^#[0-9a-f]{6}$/i.test(n.lightColor))||!n||!lr.includes(n.profile)||!ps.includes(n.material)||!ms.includes(n.pattern)||!y1.includes(n.pressure)||typeof n.color!="string"||!/^#[0-9a-f]{6}$/i.test(n.color)?!1:Object.entries(Ca).every(([e,[t,i]])=>Number.isInteger(n[e])&&n[e]>=t&&n[e]<=i)}function du(n){let e=Object.fromEntries(Object.keys(Xn).map(t=>[t,n[t]]));return n.lightColor&&(e.lightColor=n.lightColor),e}function Ra(n){return n.pressure==="Color"||n.pressure==="All"}function gs(n){let e=new Ne(n.color);if(!n.tone)return()=>e;let t=new Ne(n.brush.lightColor||"#ffffff"),i=new Ne;return(r,s=0)=>i.lerpColors(t,e,n.tone[r]*(1-s)+(n.tone[r+1]??n.tone[r])*s)}function pu(n,e){let t={color:n.color,p:[],brush:{...n},normal:e};return["Opacity","Both","All"].includes(n.pressure)&&(t.flow=[]),Ra(n)&&(t.tone=[]),t}function mu(n,e,t,i){let r=n.brush,s=i>0?Math.pow(Math.min(1,i),100/r.response):null,o=s!==null&&["Size","Both","All"].includes(r.pressure)?.25+s*1.35:1;n.p.push(...e,t*r.width*.5*o),n.tone&&n.tone.push(s??1),n.flow&&n.flow.push(s===null?1:.08+.92*s)}var Mg=Math.pow(2,-24),gu=Symbol("SKIP_GENERATION");function v1(n){return n.index?n.index.count:n.attributes.position.count}function qn(n){return v1(n)/3}function _1(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function bg(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=_1(t,i);n.setIndex(new ut(r,1));for(let s=0;s<t;s++)r[s]=s}}function qf(n,e){let t=qn(n),i=e||n.drawRange,r=i.start/3,s=(i.start+i.count)/3,o=Math.max(0,r),a=Math.min(t,s)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function Yf(n,e){if(!n.groups||!n.groups.length)return qf(n,e);let t=[],i=new Set,r=e||n.drawRange,s=r.start/3,o=(r.start+r.count)/3;for(let l of n.groups){let c=l.start/3,u=(l.start+l.count)/3;i.add(Math.max(s,c)),i.add(Math.min(o,u))}let a=Array.from(i.values()).sort((l,c)=>l-c);for(let l=0;l<a.length-1;l++){let c=a[l],u=a[l+1];t.push({offset:Math.floor(c),count:Math.floor(u-c)})}return t}function Sg(n,e){let t=qn(n),i=Yf(n,e).sort((o,a)=>o.offset-a.offset),r=i[i.length-1];r.count=Math.min(t-r.offset,r.count);let s=0;return i.forEach(({count:o})=>s+=o),t!==s}function xu(n,e,t,i,r){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,h=1/0,f=1/0,p=1/0,g=-1/0,x=-1/0,m=-1/0;for(let d=e*6,_=(e+t)*6;d<_;d+=6){let b=n[d+0],M=n[d+1],y=b-M,v=b+M;y<s&&(s=y),v>l&&(l=v),b<h&&(h=b),b>g&&(g=b);let w=n[d+2],T=n[d+3],A=w-T,S=w+T;A<o&&(o=A),S>c&&(c=S),w<f&&(f=w),w>x&&(x=w);let E=n[d+4],R=n[d+5],C=E-R,P=E+R;C<a&&(a=C),P>u&&(u=P),E<p&&(p=E),E>m&&(m=E)}i[0]=s,i[1]=o,i[2]=a,i[3]=l,i[4]=c,i[5]=u,r[0]=h,r[1]=f,r[2]=p,r[3]=g,r[4]=x,r[5]=m}function wg(n,e=null,t=null,i=null){let r=n.attributes.position,s=n.index?n.index.array:null,o=qn(n),a=r.normalized,l;e===null?l=new Float32Array(o*6):l=e,t=t||0,i=i||o;let c=r.array,u=r.offset||0,h=3;r.isInterleavedBufferAttribute&&(h=r.data.stride);let f=["getX","getY","getZ"];for(let p=t;p<t+i;p++){let g=p*3,x=p*6,m=g+0,d=g+1,_=g+2;s&&(m=s[m],d=s[d],_=s[_]),a||(m=m*h+u,d=d*h+u,_=_*h+u);for(let b=0;b<3;b++){let M,y,v;a?(M=r[f[b]](m),y=r[f[b]](d),v=r[f[b]](_)):(M=c[m+b],y=c[d+b],v=c[_+b]);let w=M;y<w&&(w=y),v<w&&(w=v);let T=M;y>T&&(T=y),v>T&&(T=v);let A=(T-w)/2,S=b*2;l[x+S+0]=w+A,l[x+S+1]=A+(Math.abs(w)+A)*Mg}}return l}function St(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function Zf(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let r=n[i+3]-n[i];r>t&&(t=r,e=i)}return e}function Jf(n,e){e.set(n)}function $f(n,e,t){let i,r;for(let s=0;s<3;s++){let o=s+3;i=n[s],r=e[s],t[s]=i<r?i:r,i=n[o],r=e[o],t[o]=i>r?i:r}}function Ia(n,e,t){for(let i=0;i<3;i++){let r=e[n+2*i],s=e[n+2*i+1],o=r-s,a=r+s;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function xo(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}var cr=32,b1=(n,e)=>n.candidate-e.candidate,Nr=new Array(cr).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),yu=new Float32Array(6);function Eg(n,e,t,i,r,s){let o=-1,a=0;if(s===0)o=Zf(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(s===1)o=Zf(n),o!==-1&&(a=S1(t,i,r,o));else if(s===2){let l=xo(n),c=1.25*r,u=i*6,h=(i+r)*6;for(let f=0;f<3;f++){let p=e[f],m=(e[f+3]-p)/cr;if(r<cr/4){let d=[...Nr];d.length=r;let _=0;for(let M=u;M<h;M+=6,_++){let y=d[_];y.candidate=t[M+2*f],y.count=0;let{bounds:v,leftCacheBounds:w,rightCacheBounds:T}=y;for(let A=0;A<3;A++)T[A]=1/0,T[A+3]=-1/0,w[A]=1/0,w[A+3]=-1/0,v[A]=1/0,v[A+3]=-1/0;Ia(M,t,v)}d.sort(b1);let b=r;for(let M=0;M<b;M++){let y=d[M];for(;M+1<b&&d[M+1].candidate===y.candidate;)d.splice(M+1,1),b--}for(let M=u;M<h;M+=6){let y=t[M+2*f];for(let v=0;v<b;v++){let w=d[v];y>=w.candidate?Ia(M,t,w.rightCacheBounds):(Ia(M,t,w.leftCacheBounds),w.count++)}}for(let M=0;M<b;M++){let y=d[M],v=y.count,w=r-y.count,T=y.leftCacheBounds,A=y.rightCacheBounds,S=0;v!==0&&(S=xo(T)/l);let E=0;w!==0&&(E=xo(A)/l);let R=1+1.25*(S*v+E*w);R<c&&(o=f,c=R,a=y.candidate)}}else{for(let b=0;b<cr;b++){let M=Nr[b];M.count=0,M.candidate=p+m+b*m;let y=M.bounds;for(let v=0;v<3;v++)y[v]=1/0,y[v+3]=-1/0}for(let b=u;b<h;b+=6){let v=~~((t[b+2*f]-p)/m);v>=cr&&(v=cr-1);let w=Nr[v];w.count++,Ia(b,t,w.bounds)}let d=Nr[cr-1];Jf(d.bounds,d.rightCacheBounds);for(let b=cr-2;b>=0;b--){let M=Nr[b],y=Nr[b+1];$f(M.bounds,y.rightCacheBounds,M.rightCacheBounds)}let _=0;for(let b=0;b<cr-1;b++){let M=Nr[b],y=M.count,v=M.bounds,T=Nr[b+1].rightCacheBounds;y!==0&&(_===0?Jf(v,yu):$f(v,yu,yu)),_+=y;let A=0,S=0;_!==0&&(A=xo(yu)/l);let E=r-_;E!==0&&(S=xo(T)/l);let R=1+1.25*(A*_+S*E);R<c&&(o=f,c=R,a=M.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function S1(n,e,t,i){let r=0;for(let s=e,o=e+t;s<o;s++)r+=n[s*6+i*2];return r/t}var yo=class{constructor(){this.boundingData=new Float32Array(6)}};function Cg(n,e,t,i,r,s){let o=i,a=i+r-1,l=s.pos,c=s.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){for(let u=0;u<3;u++){let h=e[o*3+u];e[o*3+u]=e[a*3+u],e[a*3+u]=h}for(let u=0;u<6;u++){let h=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=h}o++,a--}else return o}}function Rg(n,e,t,i,r,s){let o=i,a=i+r-1,l=s.pos,c=s.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){let u=n[o];n[o]=n[a],n[a]=u;for(let h=0;h<6;h++){let f=t[o*6+h];t[o*6+h]=t[a*6+h],t[a*6+h]=f}o++,a--}else return o}}function Bt(n,e){return e[n+15]===65535}function Xt(n,e){return e[n+6]}function Qt(n,e){return e[n+14]}function cn(n){return n+8}function un(n,e){return e[n+6]}function vu(n,e){return e[n+7]}var Ig,Pa,_u,Pg,w1=Math.pow(2,32);function Mu(n){return"count"in n?1:1+Mu(n.left)+Mu(n.right)}function Lg(n,e,t){return Ig=new Float32Array(t),Pa=new Uint32Array(t),_u=new Uint16Array(t),Pg=new Uint8Array(t),Kf(n,e)}function Kf(n,e){let t=n/4,i=n/2,r="count"in e,s=e.boundingData;for(let o=0;o<6;o++)Ig[t+o]=s[o];if(r)if(e.buffer){let o=e.buffer;Pg.set(new Uint8Array(o),n);for(let a=n,l=n+o.byteLength;a<l;a+=32){let c=a/2;Bt(c,_u)||(Pa[a/4+6]+=t)}return n+o.byteLength}else{let o=e.offset,a=e.count;return Pa[t+6]=o,_u[i+14]=a,_u[i+15]=65535,n+32}else{let o=e.left,a=e.right,l=e.splitAxis,c;if(c=Kf(n+32,o),c/4>w1)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return Pa[t+6]=c/4,c=Kf(c,a),Pa[t+7]=l,c}}function T1(n,e){let t=(n.index?n.index.count:n.attributes.position.count)/3,i=t>2**16,r=i?4:2,s=e?new SharedArrayBuffer(t*r):new ArrayBuffer(t*r),o=i?new Uint32Array(s):new Uint16Array(s);for(let a=0,l=o.length;a<l;a++)o[a]=a;return o}function A1(n,e,t,i,r){let{maxDepth:s,verbose:o,maxLeafTris:a,strategy:l,onProgress:c,indirect:u}=r,h=n._indirectBuffer,f=n.geometry,p=f.index?f.index.array:null,g=u?Rg:Cg,x=qn(f),m=new Float32Array(6),d=!1,_=new yo;return xu(e,t,i,_.boundingData,m),M(_,t,i,m),_;function b(y){c&&c(y/x)}function M(y,v,w,T=null,A=0){if(!d&&A>=s&&(d=!0,o&&(console.warn(`MeshBVH: Max depth of ${s} reached when generating BVH. Consider increasing maxDepth.`),console.warn(f))),w<=a||A>=s)return b(v+w),y.offset=v,y.count=w,y;let S=Eg(y.boundingData,T,e,v,w,l);if(S.axis===-1)return b(v+w),y.offset=v,y.count=w,y;let E=g(h,p,e,v,w,S);if(E===v||E===v+w)b(v+w),y.offset=v,y.count=w;else{y.splitAxis=S.axis;let R=new yo,C=v,P=E-v;y.left=R,xu(e,C,P,R.boundingData,m),M(R,C,P,m,A+1);let U=new yo,B=E,z=w-P;y.right=U,xu(e,B,z,U.boundingData,m),M(U,B,z,m,A+1)}return y}}function Dg(n,e){let t=n.geometry;e.indirect&&(n._indirectBuffer=T1(t,e.useSharedArrayBuffer),Sg(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),n._indirectBuffer||bg(t,e);let i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=qf(t,e.range),s=wg(t,null,r[0].offset,r[0].count),o=e.indirect?r:Yf(t,e.range);n._roots=o.map(a=>{let l=A1(n,s,a.offset,a.count,e),c=Mu(l),u=new i(32*c);return Lg(0,l,u),u})}var Yn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let l=e[s][t];i=l<i?l:i,r=l>r?l:r}this.min=i,this.max=r}setFromPoints(e,t){let i=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let a=t[s],l=e.dot(a);i=l<i?l:i,r=l>r?l:r}this.min=i,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};Yn.prototype.setFromBox=(function(){let n=new D;return function(t,i){let r=i.min,s=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){n.x=r.x*l+s.x*(1-l),n.y=r.y*c+s.y*(1-c),n.z=r.z*u+s.z*(1-u);let h=t.dot(n);o=Math.min(h,o),a=Math.max(h,a)}this.min=o,this.max=a}})();var NC=(function(){let n=new Yn;return function(t,i){let r=t.points,s=t.satAxes,o=t.satBounds,a=i.points,l=i.satAxes,c=i.satBounds;for(let u=0;u<3;u++){let h=o[u],f=s[u];if(n.setFromPoints(f,a),h.isSeparated(n))return!1}for(let u=0;u<3;u++){let h=c[u],f=l[u];if(n.setFromPoints(f,r),h.isSeparated(n))return!1}}})();var E1=(function(){let n=new D,e=new D,t=new D;return function(r,s,o){let a=r.start,l=n,c=s.start,u=e;t.subVectors(a,c),n.subVectors(r.end,r.start),e.subVectors(s.end,s.start);let h=t.dot(u),f=u.dot(l),p=u.dot(u),g=t.dot(l),m=l.dot(l)*p-f*f,d,_;m!==0?d=(h*f-g*p)/m:d=0,_=(h+d*f)/p,o.x=d,o.y=_}})(),Da=(function(){let n=new Je,e=new D,t=new D;return function(r,s,o,a){E1(r,s,n);let l=n.x,c=n.y;if(l>=0&&l<=1&&c>=0&&c<=1){r.at(l,o),s.at(c,a);return}else if(l>=0&&l<=1){c<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=r.start:u=r.end;let h;c<0?h=s.start:h=s.end;let f=e,p=t;if(r.closestPointToPoint(h,!0,e),s.closestPointToPoint(u,!0,t),f.distanceToSquared(h)<=p.distanceToSquared(u)){o.copy(f),a.copy(h);return}else{o.copy(u),a.copy(p);return}}}})(),Ug=(function(){let n=new D,e=new D,t=new mn,i=new Un;return function(s,o){let{radius:a,center:l}=s,{a:c,b:u,c:h}=o;if(i.start=c,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a||(i.start=c,i.end=h,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a)||(i.start=u,i.end=h,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let d=x.projectPoint(l,e);if(o.containsPoint(d))return!0}return!1}})();var C1=["x","y","z"],ur=1e-15,Ng=ur*ur;function gi(n){return Math.abs(n)<ur}var vn=class extends gn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new D),this.satBounds=new Array(4).fill().map(()=>new Yn),this.points=[this.a,this.b,this.c],this.plane=new mn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Un,this.needsUpdate=!0}intersectsSphere(e){return Ug(e,this)}update(){let e=this.a,t=this.b,i=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],l=o[0];this.getNormal(a),l.setFromPoints(a,r);let c=s[1],u=o[1];c.subVectors(e,t),u.setFromPoints(c,r);let h=s[2],f=o[2];h.subVectors(t,i),f.setFromPoints(h,r);let p=s[3],g=o[3];p.subVectors(i,e),g.setFromPoints(p,r);let x=c.length(),m=h.length(),d=p.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<ur?m<ur||d<ur?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):m<ur?d<ur?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):d<ur&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};vn.prototype.closestPointToSegment=(function(){let n=new D,e=new D,t=new Un;return function(r,s=null,o=null){let{start:a,end:l}=r,c=this.points,u,h=1/0;for(let f=0;f<3;f++){let p=(f+1)%3;t.start.copy(c[f]),t.end.copy(c[p]),Da(t,r,n,e),u=n.distanceToSquared(e),u<h&&(h=u,s&&s.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),u=a.distanceToSquared(n),u<h&&(h=u,s&&s.copy(n),o&&o.copy(a)),this.closestPointToPoint(l,n),u=l.distanceToSquared(n),u<h&&(h=u,s&&s.copy(n),o&&o.copy(l)),Math.sqrt(h)}})();vn.prototype.intersectsTriangle=(function(){let n=new vn,e=new Yn,t=new Yn,i=new D,r=new D,s=new D,o=new D,a=new Un,l=new Un,c=new D,u=new Je,h=new Je;function f(b,M,y,v){let w=i;!b.isDegenerateIntoPoint&&!b.isDegenerateIntoSegment?w.copy(b.plane.normal):w.copy(M.plane.normal);let T=b.satBounds,A=b.satAxes;for(let R=1;R<4;R++){let C=T[R],P=A[R];if(e.setFromPoints(P,M.points),C.isSeparated(e)||(o.copy(w).cross(P),e.setFromPoints(o,b.points),t.setFromPoints(o,M.points),e.isSeparated(t)))return!1}let S=M.satBounds,E=M.satAxes;for(let R=1;R<4;R++){let C=S[R],P=E[R];if(e.setFromPoints(P,b.points),C.isSeparated(e)||(o.crossVectors(w,P),e.setFromPoints(o,b.points),t.setFromPoints(o,M.points),e.isSeparated(t)))return!1}return y&&(v||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),y.start.set(0,0,0),y.end.set(0,0,0)),!0}function p(b,M,y,v,w,T,A,S,E,R,C){let P=A/(A-S);R.x=v+(w-v)*P,C.start.subVectors(M,b).multiplyScalar(P).add(b),P=A/(A-E),R.y=v+(T-v)*P,C.end.subVectors(y,b).multiplyScalar(P).add(b)}function g(b,M,y,v,w,T,A,S,E,R,C){if(w>0)p(b.c,b.a,b.b,v,M,y,E,A,S,R,C);else if(T>0)p(b.b,b.a,b.c,y,M,v,S,A,E,R,C);else if(S*E>0||A!=0)p(b.a,b.b,b.c,M,y,v,A,S,E,R,C);else if(S!=0)p(b.b,b.a,b.c,y,M,v,S,A,E,R,C);else if(E!=0)p(b.c,b.a,b.b,v,M,y,E,A,S,R,C);else return!0;return!1}function x(b,M,y,v){let w=M.degenerateSegment,T=b.plane.distanceToPoint(w.start),A=b.plane.distanceToPoint(w.end);return gi(T)?gi(A)?f(b,M,y,v):(y&&(y.start.copy(w.start),y.end.copy(w.start)),b.containsPoint(w.start)):gi(A)?(y&&(y.start.copy(w.end),y.end.copy(w.end)),b.containsPoint(w.end)):b.plane.intersectLine(w,i)!=null?(y&&(y.start.copy(i),y.end.copy(i)),b.containsPoint(i)):!1}function m(b,M,y){let v=M.a;return gi(b.plane.distanceToPoint(v))&&b.containsPoint(v)?(y&&(y.start.copy(v),y.end.copy(v)),!0):!1}function d(b,M,y){let v=b.degenerateSegment,w=M.a;return v.closestPointToPoint(w,!0,i),w.distanceToSquared(i)<Ng?(y&&(y.start.copy(w),y.end.copy(w)),!0):!1}function _(b,M,y,v){if(b.isDegenerateIntoSegment)if(M.isDegenerateIntoSegment){let w=b.degenerateSegment,T=M.degenerateSegment,A=r,S=s;w.delta(A),T.delta(S);let E=i.subVectors(T.start,w.start),R=A.x*S.y-A.y*S.x;if(gi(R))return!1;let C=(E.x*S.y-E.y*S.x)/R,P=-(A.x*E.y-A.y*E.x)/R;if(C<0||C>1||P<0||P>1)return!1;let U=w.start.z+A.z*C,B=T.start.z+S.z*P;return gi(U-B)?(y&&(y.start.copy(w.start).addScaledVector(A,C),y.end.copy(w.start).addScaledVector(A,C)),!0):!1}else return M.isDegenerateIntoPoint?d(b,M,y):x(M,b,y,v);else{if(b.isDegenerateIntoPoint)return M.isDegenerateIntoPoint?M.a.distanceToSquared(b.a)<Ng?(y&&(y.start.copy(b.a),y.end.copy(b.a)),!0):!1:M.isDegenerateIntoSegment?d(M,b,y):m(M,b,y);if(M.isDegenerateIntoPoint)return m(b,M,y);if(M.isDegenerateIntoSegment)return x(b,M,y,v)}}return function(M,y=null,v=!1){this.needsUpdate&&this.update(),M.isExtendedTriangle?M.needsUpdate&&M.update():(n.copy(M),n.update(),M=n);let w=_(this,M,y,v);if(w!==void 0)return w;let T=this.plane,A=M.plane,S=A.distanceToPoint(this.a),E=A.distanceToPoint(this.b),R=A.distanceToPoint(this.c);gi(S)&&(S=0),gi(E)&&(E=0),gi(R)&&(R=0);let C=S*E,P=S*R;if(C>0&&P>0)return!1;let U=T.distanceToPoint(M.a),B=T.distanceToPoint(M.b),z=T.distanceToPoint(M.c);gi(U)&&(U=0),gi(B)&&(B=0),gi(z)&&(z=0);let O=U*B,J=U*z;if(O>0&&J>0)return!1;r.copy(T.normal),s.copy(A.normal);let ee=r.cross(s),V=0,te=Math.abs(ee.x),de=Math.abs(ee.y);de>te&&(te=de,V=1),Math.abs(ee.z)>te&&(V=2);let re=C1[V],W=this.a[re],G=this.b[re],$=this.c[re],K=M.a[re],oe=M.b[re],Fe=M.c[re];if(g(this,W,G,$,C,P,S,E,R,u,a))return f(this,M,y,v);if(g(M,K,oe,Fe,O,J,U,B,z,h,l))return f(this,M,y,v);if(u.y<u.x){let it=u.y;u.y=u.x,u.x=it,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(h.y<h.x){let it=h.y;h.y=h.x,h.x=it,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<h.x||h.y<u.x?!1:(y&&(h.x>u.x?y.start.copy(l.start):y.start.copy(a.start),h.y<u.y?y.end.copy(l.end):y.end.copy(a.end)),!0)}})();vn.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();vn.prototype.distanceToTriangle=(function(){let n=new D,e=new D,t=["a","b","c"],i=new Un,r=new Un;return function(o,a=null,l=null){let c=a||l?i:null;if(this.intersectsTriangle(o,c))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let h=0;h<3;h++){let f,p=t[h],g=o[p];this.closestPointToPoint(g,n),f=g.distanceToSquared(n),f<u&&(u=f,a&&a.copy(n),l&&l.copy(g));let x=this[p];o.closestPointToPoint(x,n),f=x.distanceToSquared(n),f<u&&(u=f,a&&a.copy(x),l&&l.copy(n))}for(let h=0;h<3;h++){let f=t[h],p=t[(h+1)%3];i.set(this[f],this[p]);for(let g=0;g<3;g++){let x=t[g],m=t[(g+1)%3];r.set(o[x],o[m]),Da(i,r,n,e);let d=n.distanceToSquared(e);d<u&&(u=d,a&&a.copy(n),l&&l.copy(e))}}return Math.sqrt(u)}})();var Vt=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new D,this.max=new D,this.matrix=new Ue,this.invMatrix=new Ue,this.points=new Array(8).fill().map(()=>new D),this.satAxes=new Array(3).fill().map(()=>new D),this.satBounds=new Array(3).fill().map(()=>new Yn),this.alignedSatBounds=new Array(3).fill().map(()=>new Yn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Vt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,r=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let h=0;h<=1;h++){let f=1*c|2*u|4*h,p=r[f];p.x=c?i.x:t.x,p.y=u?i.y:t.y,p.z=h?i.z:t.z,p.applyMatrix4(e)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let c=0;c<3;c++){let u=o[c],h=s[c],f=1<<c,p=r[f];u.subVectors(a,p),h.setFromPoints(u,r)}let l=this.alignedSatBounds;l[0].setFromPointsField(r,"x"),l[1].setFromPointsField(r,"y"),l[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Vt.prototype.intersectsBox=(function(){let n=new Yn;return function(t){this.needsUpdate&&this.update();let i=t.min,r=t.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=r.x,a[0].isSeparated(n)||(n.min=i.y,n.max=r.y,a[1].isSeparated(n))||(n.min=i.z,n.max=r.z,a[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let c=o[l],u=s[l];if(n.setFromBox(c,t),u.isSeparated(n))return!1}return!0}})();Vt.prototype.intersectsTriangle=(function(){let n=new vn,e=new Array(3),t=new Yn,i=new Yn,r=new D;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let f=0;f<3;f++){let p=a[f],g=l[f];if(t.setFromPoints(g,e),p.isSeparated(t))return!1}let c=o.satBounds,u=o.satAxes,h=this.points;for(let f=0;f<3;f++){let p=c[f],g=u[f];if(t.setFromPoints(g,h),p.isSeparated(t))return!1}for(let f=0;f<3;f++){let p=l[f];for(let g=0;g<4;g++){let x=u[g];if(r.crossVectors(p,x),t.setFromPoints(r,e),i.setFromPoints(r,h),t.isSeparated(i))return!1}}return!0}})();Vt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Vt.prototype.distanceToPoint=(function(){let n=new D;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Vt.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new Un),t=new Array(12).fill().map(()=>new Un),i=new D,r=new D;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(r),this.closestPointToPoint(r,i),o.closestPointToPoint(i,r),l&&l.copy(i),c&&c.copy(r)),0;let u=a*a,h=o.min,f=o.max,p=this.points,g=1/0;for(let m=0;m<8;m++){let d=p[m];r.copy(d).clamp(h,f);let _=d.distanceToSquared(r);if(_<g&&(g=_,l&&l.copy(d),c&&c.copy(r),_<u))return Math.sqrt(_)}let x=0;for(let m=0;m<3;m++)for(let d=0;d<=1;d++)for(let _=0;_<=1;_++){let b=(m+1)%3,M=(m+2)%3,y=d<<b|_<<M,v=1<<m|d<<b|_<<M,w=p[y],T=p[v];e[x].set(w,T);let S=n[m],E=n[b],R=n[M],C=t[x],P=C.start,U=C.end;P[S]=h[S],P[E]=d?h[E]:f[E],P[R]=_?h[R]:f[E],U[S]=f[S],U[E]=d?h[E]:f[E],U[R]=_?h[R]:f[E],x++}for(let m=0;m<=1;m++)for(let d=0;d<=1;d++)for(let _=0;_<=1;_++){r.x=m?f.x:h.x,r.y=d?f.y:h.y,r.z=_?f.z:h.z,this.closestPointToPoint(r,i);let b=r.distanceToSquared(i);if(b<g&&(g=b,l&&l.copy(i),c&&c.copy(r),b<u))return Math.sqrt(b)}for(let m=0;m<12;m++){let d=e[m];for(let _=0;_<12;_++){let b=t[_];Da(d,b,i,r);let M=i.distanceToSquared(r);if(M<g&&(g=M,l&&l.copy(i),c&&c.copy(r),M<u))return Math.sqrt(M)}}return Math.sqrt(g)}})();var Fr=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var jf=class extends Fr{constructor(){super(()=>new vn)}},Nn=new jf;var Qf=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},ht=new Qf;var Br,_o,vo=[],Su=new Fr(()=>new lt);function Fg(n,e,t,i,r,s){Br=Su.getPrimitive(),_o=Su.getPrimitive(),vo.push(Br,_o),ht.setBuffer(n._roots[e]);let o=ed(0,n.geometry,t,i,r,s);ht.clearBuffer(),Su.releasePrimitive(Br),Su.releasePrimitive(_o),vo.pop(),vo.pop();let a=vo.length;return a>0&&(_o=vo[a-1],Br=vo[a-2]),o}function ed(n,e,t,i,r=null,s=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=ht,u=n*2;if(Bt(u,l)){let f=Xt(n,c),p=Qt(u,l);return St(n,a,Br),i(f,p,!1,o,s+n,Br)}else{let S=function(R){let{uint16Array:C,uint32Array:P}=ht,U=R*2;for(;!Bt(U,C);)R=cn(R),U=R*2;return Xt(R,P)},E=function(R){let{uint16Array:C,uint32Array:P}=ht,U=R*2;for(;!Bt(U,C);)R=un(R,P),U=R*2;return Xt(R,P)+Qt(U,C)},f=cn(n),p=un(n,c),g=f,x=p,m,d,_,b;if(r&&(_=Br,b=_o,St(g,a,_),St(x,a,b),m=r(_),d=r(b),d<m)){g=p,x=f;let R=m;m=d,d=R,_=b}_||(_=Br,St(g,a,_));let M=Bt(g*2,l),y=t(_,M,m,o+1,s+g),v;if(y===2){let R=S(g),P=E(g)-R;v=i(R,P,!0,o+1,s+g,_)}else v=y&&ed(g,e,t,i,r,s,o+1);if(v)return!0;b=_o,St(x,a,b);let w=Bt(x*2,l),T=t(b,w,d,o+1,s+x),A;if(T===2){let R=S(x),P=E(x)-R;A=i(R,P,!0,o+1,s+x,b)}else A=T&&ed(x,e,t,i,r,s,o+1);return!!A}}var Ua=new D,nd=new D;function Bg(n,e,t={},i=0,r=1/0){let s=i*i,o=r*r,a=1/0,l=null;if(n.shapecast({boundsTraverseOrder:u=>(Ua.copy(e).clamp(u.min,u.max),Ua.distanceToSquared(e)),intersectsBounds:(u,h,f)=>f<a&&f<o,intersectsTriangle:(u,h)=>{u.closestPointToPoint(e,Ua);let f=e.distanceToSquared(Ua);return f<a&&(nd.copy(Ua),a=f,l=h),f<s}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(nd):t.point=nd.clone(),t.distance=c,t.faceIndex=l,t}var wu=parseInt("180")>=169,I1=parseInt("180")<=161,xs=new D,ys=new D,vs=new D,Tu=new Je,Au=new Je,Eu=new Je,Og=new D,kg=new D,zg=new D,Na=new D;function P1(n,e,t,i,r,s,o,a){let l;if(s===yn?l=n.intersectTriangle(i,t,e,!0,r):l=n.intersectTriangle(e,t,i,s!==zt,r),l===null)return null;let c=n.origin.distanceTo(r);return c<o||c>a?null:{distance:c,point:r.clone()}}function L1(n,e,t,i,r,s,o,a,l,c,u){xs.fromBufferAttribute(e,s),ys.fromBufferAttribute(e,o),vs.fromBufferAttribute(e,a);let h=P1(n,xs,ys,vs,Na,l,c,u);if(h){if(i){Tu.fromBufferAttribute(i,s),Au.fromBufferAttribute(i,o),Eu.fromBufferAttribute(i,a),h.uv=new Je;let p=gn.getInterpolation(Na,xs,ys,vs,Tu,Au,Eu,h.uv);wu||(h.uv=p)}if(r){Tu.fromBufferAttribute(r,s),Au.fromBufferAttribute(r,o),Eu.fromBufferAttribute(r,a),h.uv1=new Je;let p=gn.getInterpolation(Na,xs,ys,vs,Tu,Au,Eu,h.uv1);wu||(h.uv1=p),I1&&(h.uv2=h.uv1)}if(t){Og.fromBufferAttribute(t,s),kg.fromBufferAttribute(t,o),zg.fromBufferAttribute(t,a),h.normal=new D;let p=gn.getInterpolation(Na,xs,ys,vs,Og,kg,zg,h.normal);h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1),wu||(h.normal=p)}let f={a:s,b:o,c:a,normal:new D,materialIndex:0};if(gn.getNormal(xs,ys,vs,f.normal),h.face=f,h.faceIndex=s,wu){let p=new D;gn.getBarycoord(Na,xs,ys,vs,p),h.barycoord=p}}return h}function Mo(n,e,t,i,r,s,o){let a=i*3,l=a+0,c=a+1,u=a+2,h=n.index;n.index&&(l=h.getX(l),c=h.getX(c),u=h.getX(u));let{position:f,normal:p,uv:g,uv1:x}=n.attributes,m=L1(t,f,p,g,x,l,c,u,e,s,o);return m?(m.faceIndex=i,r&&r.push(m),m):null}function wt(n,e,t,i){let r=n.a,s=n.b,o=n.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),r.x=i.getX(a),r.y=i.getY(a),r.z=i.getZ(a),s.x=i.getX(l),s.y=i.getY(l),s.z=i.getZ(l),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c)}function Vg(n,e,t,i,r,s,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,h=i+r;u<h;u++)Mo(l,e,t,u,s,o,a)}function Hg(n,e,t,i,r,s,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let h=i,f=i+r;h<f;h++){let p;p=Mo(a,e,t,h,null,s,o),p&&p.distance<c&&(u=p,c=p.distance)}return u}function Gg(n,e,t,i,r,s,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,h=e+n;u<h;u++){let f;if(f=u,wt(o,f*3,l,c),o.needsUpdate=!0,i(o,f,r,s))return!0}return!1}function Wg(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,r=t.attributes.position,s,o,a,l,c=0,u=n._roots;for(let f=0,p=u.length;f<p;f++)s=u[f],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),h(0,c),c+=s.byteLength;function h(f,p,g=!1){let x=f*2;if(a[x+15]===65535){let d=o[f+6],_=a[x+14],b=1/0,M=1/0,y=1/0,v=-1/0,w=-1/0,T=-1/0;for(let A=3*d,S=3*(d+_);A<S;A++){let E=i[A],R=r.getX(E),C=r.getY(E),P=r.getZ(E);R<b&&(b=R),R>v&&(v=R),C<M&&(M=C),C>w&&(w=C),P<y&&(y=P),P>T&&(T=P)}return l[f+0]!==b||l[f+1]!==M||l[f+2]!==y||l[f+3]!==v||l[f+4]!==w||l[f+5]!==T?(l[f+0]=b,l[f+1]=M,l[f+2]=y,l[f+3]=v,l[f+4]=w,l[f+5]=T,!0):!1}else{let d=f+8,_=o[f+6],b=d+p,M=_+p,y=g,v=!1,w=!1;e?y||(v=e.has(b),w=e.has(M),y=!v&&!w):(v=!0,w=!0);let T=y||v,A=y||w,S=!1;T&&(S=h(d,p,y));let E=!1;A&&(E=h(_,p,y));let R=S||E;if(R)for(let C=0;C<3;C++){let P=d+C,U=_+C,B=l[P],z=l[P+3],O=l[U],J=l[U+3];l[f+C]=B<O?B:O,l[f+C+3]=z>J?z:J}return R}}}function xi(n,e,t,i,r){let s,o,a,l,c,u,h=1/t.direction.x,f=1/t.direction.y,p=1/t.direction.z,g=t.origin.x,x=t.origin.y,m=t.origin.z,d=e[n],_=e[n+3],b=e[n+1],M=e[n+3+1],y=e[n+2],v=e[n+3+2];return h>=0?(s=(d-g)*h,o=(_-g)*h):(s=(_-g)*h,o=(d-g)*h),f>=0?(a=(b-x)*f,l=(M-x)*f):(a=(M-x)*f,l=(b-x)*f),s>l||a>o||((a>s||isNaN(s))&&(s=a),(l<o||isNaN(o))&&(o=l),p>=0?(c=(y-m)*p,u=(v-m)*p):(c=(v-m)*p,u=(y-m)*p),s>u||c>o)?!1:((c>s||s!==s)&&(s=c),(u<o||o!==o)&&(o=u),s<=r&&o>=i)}function Xg(n,e,t,i,r,s,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,h=i+r;u<h;u++){let f=c?c[u]:u;Mo(l,e,t,f,s,o,a)}}function qg(n,e,t,i,r,s,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let h=i,f=i+r;h<f;h++){let p;p=Mo(a,e,t,l?l[h]:h,null,s,o),p&&p.distance<c&&(u=p,c=p.distance)}return u}function Yg(n,e,t,i,r,s,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,h=e+n;u<h;u++){let f;if(f=t.resolveTriangleIndex(u),wt(o,f*3,l,c),o.needsUpdate=!0,i(o,f,r,s))return!0}return!1}function Zg(n,e,t,i,r,s,o){ht.setBuffer(n._roots[e]),id(0,n,t,i,r,s,o),ht.clearBuffer()}function id(n,e,t,i,r,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ht,u=n*2;if(Bt(u,l)){let f=Xt(n,c),p=Qt(u,l);Vg(e,t,i,f,p,r,s,o)}else{let f=cn(n);xi(f,a,i,s,o)&&id(f,e,t,i,r,s,o);let p=un(n,c);xi(p,a,i,s,o)&&id(p,e,t,i,r,s,o)}}var D1=["x","y","z"];function Jg(n,e,t,i,r,s){ht.setBuffer(n._roots[e]);let o=rd(0,n,t,i,r,s);return ht.clearBuffer(),o}function rd(n,e,t,i,r,s){let{float32Array:o,uint16Array:a,uint32Array:l}=ht,c=n*2;if(Bt(c,a)){let h=Xt(n,l),f=Qt(c,a);return Hg(e,t,i,h,f,r,s)}else{let h=vu(n,l),f=D1[h],g=i.direction[f]>=0,x,m;g?(x=cn(n),m=un(n,l)):(x=un(n,l),m=cn(n));let _=xi(x,o,i,r,s)?rd(x,e,t,i,r,s):null;if(_){let y=_.point[f];if(g?y<=o[m+h]:y>=o[m+h+3])return _}let M=xi(m,o,i,r,s)?rd(m,e,t,i,r,s):null;return _&&M?_.distance<=M.distance?_:M:_||M||null}}var Cu=new lt,bo=new vn,So=new vn,Fa=new Ue,$g=new Vt,Ru=new Vt;function Kg(n,e,t,i){ht.setBuffer(n._roots[e]);let r=sd(0,n,t,i);return ht.clearBuffer(),r}function sd(n,e,t,i,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=ht,l=n*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),$g.set(t.boundingBox.min,t.boundingBox.max,i),r=$g),Bt(l,o)){let u=e.geometry,h=u.index,f=u.attributes.position,p=t.index,g=t.attributes.position,x=Xt(n,a),m=Qt(l,o);if(Fa.copy(i).invert(),t.boundsTree)return St(n,s,Ru),Ru.matrix.copy(Fa),Ru.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>Ru.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let b=x*3,M=(m+x)*3;b<M;b+=3)if(wt(So,b,h,f),So.needsUpdate=!0,_.intersectsTriangle(So))return!0;return!1}});{let d=qn(t);for(let _=x*3,b=(m+x)*3;_<b;_+=3){wt(bo,_,h,f),bo.a.applyMatrix4(Fa),bo.b.applyMatrix4(Fa),bo.c.applyMatrix4(Fa),bo.needsUpdate=!0;for(let M=0,y=d*3;M<y;M+=3)if(wt(So,M,p,g),So.needsUpdate=!0,bo.intersectsTriangle(So))return!0}}}else{let u=n+8,h=a[n+6];return St(u,s,Cu),!!(r.intersectsBox(Cu)&&sd(u,e,t,i,r)||(St(h,s,Cu),r.intersectsBox(Cu)&&sd(h,e,t,i,r)))}}var Iu=new Ue,od=new Vt,Ba=new Vt,U1=new D,N1=new D,F1=new D,B1=new D;function jg(n,e,t,i={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),od.set(e.boundingBox.min,e.boundingBox.max,t),od.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,f=Nn.getPrimitive(),p=Nn.getPrimitive(),g=U1,x=N1,m=null,d=null;r&&(m=F1,d=B1);let _=1/0,b=null,M=null;return Iu.copy(t).invert(),Ba.matrix.copy(Iu),n.shapecast({boundsTraverseOrder:y=>od.distanceToBox(y),intersectsBounds:(y,v,w)=>w<_&&w<o?(v&&(Ba.min.copy(y.min),Ba.max.copy(y.max),Ba.needsUpdate=!0),!0):!1,intersectsRange:(y,v)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:T=>Ba.distanceToBox(T),intersectsBounds:(T,A,S)=>S<_&&S<o,intersectsRange:(T,A)=>{for(let S=T,E=T+A;S<E;S++){wt(p,3*S,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let R=y,C=y+v;R<C;R++){wt(f,3*R,c,l),f.needsUpdate=!0;let P=f.distanceToTriangle(p,g,m);if(P<_&&(x.copy(g),d&&d.copy(m),_=P,b=R,M=S),P<s)return!0}}}});{let w=qn(e);for(let T=0,A=w;T<A;T++){wt(p,3*T,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let S=y,E=y+v;S<E;S++){wt(f,3*S,c,l),f.needsUpdate=!0;let R=f.distanceToTriangle(p,g,m);if(R<_&&(x.copy(g),d&&d.copy(m),_=R,b=S,M=T),R<s)return!0}}}}}),Nn.releasePrimitive(f),Nn.releasePrimitive(p),_===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=_,i.faceIndex=b,r&&(r.point?r.point.copy(d):r.point=d.clone(),r.point.applyMatrix4(Iu),x.applyMatrix4(Iu),r.distance=x.sub(r.point).length(),r.faceIndex=M),i)}function Qg(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,r=t.attributes.position,s,o,a,l,c=0,u=n._roots;for(let f=0,p=u.length;f<p;f++)s=u[f],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),h(0,c),c+=s.byteLength;function h(f,p,g=!1){let x=f*2;if(a[x+15]===65535){let d=o[f+6],_=a[x+14],b=1/0,M=1/0,y=1/0,v=-1/0,w=-1/0,T=-1/0;for(let A=d,S=d+_;A<S;A++){let E=3*n.resolveTriangleIndex(A);for(let R=0;R<3;R++){let C=E+R;C=i?i[C]:C;let P=r.getX(C),U=r.getY(C),B=r.getZ(C);P<b&&(b=P),P>v&&(v=P),U<M&&(M=U),U>w&&(w=U),B<y&&(y=B),B>T&&(T=B)}}return l[f+0]!==b||l[f+1]!==M||l[f+2]!==y||l[f+3]!==v||l[f+4]!==w||l[f+5]!==T?(l[f+0]=b,l[f+1]=M,l[f+2]=y,l[f+3]=v,l[f+4]=w,l[f+5]=T,!0):!1}else{let d=f+8,_=o[f+6],b=d+p,M=_+p,y=g,v=!1,w=!1;e?y||(v=e.has(b),w=e.has(M),y=!v&&!w):(v=!0,w=!0);let T=y||v,A=y||w,S=!1;T&&(S=h(d,p,y));let E=!1;A&&(E=h(_,p,y));let R=S||E;if(R)for(let C=0;C<3;C++){let P=d+C,U=_+C,B=l[P],z=l[P+3],O=l[U],J=l[U+3];l[f+C]=B<O?B:O,l[f+C+3]=z>J?z:J}return R}}}function e0(n,e,t,i,r,s,o){ht.setBuffer(n._roots[e]),ad(0,n,t,i,r,s,o),ht.clearBuffer()}function ad(n,e,t,i,r,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ht,u=n*2;if(Bt(u,l)){let f=Xt(n,c),p=Qt(u,l);Xg(e,t,i,f,p,r,s,o)}else{let f=cn(n);xi(f,a,i,s,o)&&ad(f,e,t,i,r,s,o);let p=un(n,c);xi(p,a,i,s,o)&&ad(p,e,t,i,r,s,o)}}var O1=["x","y","z"];function t0(n,e,t,i,r,s){ht.setBuffer(n._roots[e]);let o=ld(0,n,t,i,r,s);return ht.clearBuffer(),o}function ld(n,e,t,i,r,s){let{float32Array:o,uint16Array:a,uint32Array:l}=ht,c=n*2;if(Bt(c,a)){let h=Xt(n,l),f=Qt(c,a);return qg(e,t,i,h,f,r,s)}else{let h=vu(n,l),f=O1[h],g=i.direction[f]>=0,x,m;g?(x=cn(n),m=un(n,l)):(x=un(n,l),m=cn(n));let _=xi(x,o,i,r,s)?ld(x,e,t,i,r,s):null;if(_){let y=_.point[f];if(g?y<=o[m+h]:y>=o[m+h+3])return _}let M=xi(m,o,i,r,s)?ld(m,e,t,i,r,s):null;return _&&M?_.distance<=M.distance?_:M:_||M||null}}var Pu=new lt,wo=new vn,To=new vn,Oa=new Ue,n0=new Vt,Lu=new Vt;function i0(n,e,t,i){ht.setBuffer(n._roots[e]);let r=cd(0,n,t,i);return ht.clearBuffer(),r}function cd(n,e,t,i,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=ht,l=n*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),n0.set(t.boundingBox.min,t.boundingBox.max,i),r=n0),Bt(l,o)){let u=e.geometry,h=u.index,f=u.attributes.position,p=t.index,g=t.attributes.position,x=Xt(n,a),m=Qt(l,o);if(Oa.copy(i).invert(),t.boundsTree)return St(n,s,Lu),Lu.matrix.copy(Oa),Lu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:_=>Lu.intersectsBox(_),intersectsTriangle:_=>{_.a.applyMatrix4(i),_.b.applyMatrix4(i),_.c.applyMatrix4(i),_.needsUpdate=!0;for(let b=x,M=m+x;b<M;b++)if(wt(To,3*e.resolveTriangleIndex(b),h,f),To.needsUpdate=!0,_.intersectsTriangle(To))return!0;return!1}});{let d=qn(t);for(let _=x,b=m+x;_<b;_++){let M=e.resolveTriangleIndex(_);wt(wo,3*M,h,f),wo.a.applyMatrix4(Oa),wo.b.applyMatrix4(Oa),wo.c.applyMatrix4(Oa),wo.needsUpdate=!0;for(let y=0,v=d*3;y<v;y+=3)if(wt(To,y,p,g),To.needsUpdate=!0,wo.intersectsTriangle(To))return!0}}}else{let u=n+8,h=a[n+6];return St(u,s,Pu),!!(r.intersectsBox(Pu)&&cd(u,e,t,i,r)||(St(h,s,Pu),r.intersectsBox(Pu)&&cd(h,e,t,i,r)))}}var Du=new Ue,ud=new Vt,ka=new Vt,k1=new D,z1=new D,V1=new D,H1=new D;function r0(n,e,t,i={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),ud.set(e.boundingBox.min,e.boundingBox.max,t),ud.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,h=e.index,f=Nn.getPrimitive(),p=Nn.getPrimitive(),g=k1,x=z1,m=null,d=null;r&&(m=V1,d=H1);let _=1/0,b=null,M=null;return Du.copy(t).invert(),ka.matrix.copy(Du),n.shapecast({boundsTraverseOrder:y=>ud.distanceToBox(y),intersectsBounds:(y,v,w)=>w<_&&w<o?(v&&(ka.min.copy(y.min),ka.max.copy(y.max),ka.needsUpdate=!0),!0):!1,intersectsRange:(y,v)=>{if(e.boundsTree){let w=e.boundsTree;return w.shapecast({boundsTraverseOrder:T=>ka.distanceToBox(T),intersectsBounds:(T,A,S)=>S<_&&S<o,intersectsRange:(T,A)=>{for(let S=T,E=T+A;S<E;S++){let R=w.resolveTriangleIndex(S);wt(p,3*R,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let C=y,P=y+v;C<P;C++){let U=n.resolveTriangleIndex(C);wt(f,3*U,c,l),f.needsUpdate=!0;let B=f.distanceToTriangle(p,g,m);if(B<_&&(x.copy(g),d&&d.copy(m),_=B,b=C,M=S),B<s)return!0}}}})}else{let w=qn(e);for(let T=0,A=w;T<A;T++){wt(p,3*T,h,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let S=y,E=y+v;S<E;S++){let R=n.resolveTriangleIndex(S);wt(f,3*R,c,l),f.needsUpdate=!0;let C=f.distanceToTriangle(p,g,m);if(C<_&&(x.copy(g),d&&d.copy(m),_=C,b=S,M=T),C<s)return!0}}}}}),Nn.releasePrimitive(f),Nn.releasePrimitive(p),_===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=_,i.faceIndex=b,r&&(r.point?r.point.copy(d):r.point=d.clone(),r.point.applyMatrix4(Du),x.applyMatrix4(Du),r.distance=x.sub(r.point).length(),r.faceIndex=M),i)}function s0(){return typeof SharedArrayBuffer<"u"}var za=new ht.constructor,Uu=new ht.constructor,Or=new Fr(()=>new lt),Ao=new lt,Eo=new lt,hd=new lt,fd=new lt,dd=!1;function o0(n,e,t,i){if(dd)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");dd=!0;let r=n._roots,s=e._roots,o,a=0,l=0,c=new Ue().copy(t).invert();for(let u=0,h=r.length;u<h;u++){za.setBuffer(r[u]),l=0;let f=Or.getPrimitive();St(0,za.float32Array,f),f.applyMatrix4(c);for(let p=0,g=s.length;p<g&&(Uu.setBuffer(s[p]),o=Ri(0,0,t,c,i,a,l,0,0,f),Uu.clearBuffer(),l+=s[p].length,!o);p++);if(Or.releasePrimitive(f),za.clearBuffer(),a+=r[u].length,o)break}return dd=!1,o}function Ri(n,e,t,i,r,s=0,o=0,a=0,l=0,c=null,u=!1){let h,f;u?(h=Uu,f=za):(h=za,f=Uu);let p=h.float32Array,g=h.uint32Array,x=h.uint16Array,m=f.float32Array,d=f.uint32Array,_=f.uint16Array,b=n*2,M=e*2,y=Bt(b,x),v=Bt(M,_),w=!1;if(v&&y)u?w=r(Xt(e,d),Qt(e*2,_),Xt(n,g),Qt(n*2,x),l,o+e,a,s+n):w=r(Xt(n,g),Qt(n*2,x),Xt(e,d),Qt(e*2,_),a,s+n,l,o+e);else if(v){let T=Or.getPrimitive();St(e,m,T),T.applyMatrix4(t);let A=cn(n),S=un(n,g);St(A,p,Ao),St(S,p,Eo);let E=T.intersectsBox(Ao),R=T.intersectsBox(Eo);w=E&&Ri(e,A,i,t,r,o,s,l,a+1,T,!u)||R&&Ri(e,S,i,t,r,o,s,l,a+1,T,!u),Or.releasePrimitive(T)}else{let T=cn(e),A=un(e,d);St(T,m,hd),St(A,m,fd);let S=c.intersectsBox(hd),E=c.intersectsBox(fd);if(S&&E)w=Ri(n,T,t,i,r,s,o,a,l+1,c,u)||Ri(n,A,t,i,r,s,o,a,l+1,c,u);else if(S)if(y)w=Ri(n,T,t,i,r,s,o,a,l+1,c,u);else{let R=Or.getPrimitive();R.copy(hd).applyMatrix4(t);let C=cn(n),P=un(n,g);St(C,p,Ao),St(P,p,Eo);let U=R.intersectsBox(Ao),B=R.intersectsBox(Eo);w=U&&Ri(T,C,i,t,r,o,s,l,a+1,R,!u)||B&&Ri(T,P,i,t,r,o,s,l,a+1,R,!u),Or.releasePrimitive(R)}else if(E)if(y)w=Ri(n,A,t,i,r,s,o,a,l+1,c,u);else{let R=Or.getPrimitive();R.copy(fd).applyMatrix4(t);let C=cn(n),P=un(n,g);St(C,p,Ao),St(P,p,Eo);let U=R.intersectsBox(Ao),B=R.intersectsBox(Eo);w=U&&Ri(A,C,i,t,r,o,s,l,a+1,R,!u)||B&&Ri(A,P,i,t,r,o,s,l,a+1,R,!u),Or.releasePrimitive(R)}}return w}var Nu=new Vt,a0=new lt,G1={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},Va=class n{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,r=e._roots,s=e._indirectBuffer,o=i.getIndex(),a;return t.cloneBuffers?a={roots:r.map(l=>l.slice()),index:o?o.array.slice():null,indirectBuffer:s?s.slice():null}:a={roots:r,index:o?o.array:null,indirectBuffer:s},a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:r,roots:s,indirectBuffer:o}=e,a=new n(t,{...i,[gu]:!0});if(a._roots=s,a._indirectBuffer=o||null,i.setIndex){let l=t.getIndex();if(l===null){let c=new ut(e.index,1,!1);t.setIndex(c)}else l.array!==r&&(l.array.set(r),l.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...G1,[gu]:!1},t),t.useSharedArrayBuffer&&!s0())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[gu]||(Dg(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new lt))),this.resolveTriangleIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i}refit(e=null){return(this.indirect?Qg:Wg)(this,e)}traverse(e,t=0){let i=this._roots[t],r=new Uint32Array(i),s=new Uint16Array(i);o(0);function o(a,l=0){let c=a*2,u=s[c+15]===65535;if(u){let h=r[a+6],f=s[c+14];e(l,u,new Float32Array(i,a*4,6),h,f)}else{let h=a+32/4,f=r[a+6],p=r[a+7];e(l,u,new Float32Array(i,a*4,6),p)||(o(h,l+1),o(f,l+1))}}}raycast(e,t=Hn,i=0,r=1/0){let s=this._roots,o=this.geometry,a=[],l=t.isMaterial,c=Array.isArray(t),u=o.groups,h=l?t.side:t,f=this.indirect?e0:Zg;for(let p=0,g=s.length;p<g;p++){let x=c?t[u[p].materialIndex].side:h,m=a.length;if(f(this,p,x,e,a,i,r),c){let d=u[p].materialIndex;for(let _=m,b=a.length;_<b;_++)a[_].face.materialIndex=d}}return a}raycastFirst(e,t=Hn,i=0,r=1/0){let s=this._roots,o=this.geometry,a=t.isMaterial,l=Array.isArray(t),c=null,u=o.groups,h=a?t.side:t,f=this.indirect?t0:Jg;for(let p=0,g=s.length;p<g;p++){let x=l?t[u[p].materialIndex].side:h,m=f(this,p,x,e,i,r);m!=null&&(c==null||m.distance<c.distance)&&(c=m,l&&(m.face.materialIndex=u[p].materialIndex))}return c}intersectsGeometry(e,t){let i=!1,r=this._roots,s=this.indirect?i0:Kg;for(let o=0,a=r.length;o<a&&(i=s(this,o,e,t),!i);o++);return i}shapecast(e){let t=Nn.getPrimitive(),i=this.indirect?Yg:Gg,{boundsTraverseOrder:r,intersectsBounds:s,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let h=o;o=(f,p,g,x,m)=>h(f,p,g,x,m)?!0:i(f,p,this,a,g,x,t)}else o||(a?o=(h,f,p,g)=>i(h,f,this,a,p,g,t):o=(h,f,p)=>p);let l=!1,c=0,u=this._roots;for(let h=0,f=u.length;h<f;h++){let p=u[h];if(l=Fg(this,h,s,o,r,c),l)break;c+=p.byteLength}return Nn.releasePrimitive(t),l}bvhcast(e,t,i){let{intersectsRanges:r,intersectsTriangles:s}=i,o=Nn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let x=this.resolveTriangleIndex(g);wt(o,x*3,a,l)}:g=>{wt(o,g*3,a,l)},u=Nn.getPrimitive(),h=e.geometry.index,f=e.geometry.attributes.position,p=e.indirect?g=>{let x=e.resolveTriangleIndex(g);wt(u,x*3,h,f)}:g=>{wt(u,g*3,h,f)};if(s){let g=(x,m,d,_,b,M,y,v)=>{for(let w=d,T=d+_;w<T;w++){p(w),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let A=x,S=x+m;A<S;A++)if(c(A),o.needsUpdate=!0,s(o,u,A,w,b,M,y,v))return!0}return!1};if(r){let x=r;r=function(m,d,_,b,M,y,v,w){return x(m,d,_,b,M,y,v,w)?!0:g(m,d,_,b,M,y,v,w)}}else r=g}return o0(this,e,t,r)}intersectsBox(e,t){return Nu.set(e.min,e.max,t),Nu.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Nu.intersectsBox(i),intersectsTriangle:i=>Nu.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},r={},s=0,o=1/0){return(this.indirect?r0:jg)(this,e,t,i,r,s,o)}closestPointToPoint(e,t={},i=0,r=1/0){return Bg(this,e,t,i,r)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{St(0,new Float32Array(i),a0),e.union(a0)}),e}};function pd(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var JR=parseInt("180")>=166,Fu=new Er,l0=new D,c0=new Ue,W1=pt.prototype.raycast,X1=ia.prototype.raycast,u0=new D,_n=new pt,Bu=[];function h0(n,e){this.isBatchedMesh?q1.call(this,n,e):Y1.call(this,n,e)}function q1(n,e){if(this.boundsTrees){let t=this.boundsTrees,i=this._drawInfo||this._instanceInfo,r=this._drawRanges||this._geometryInfo,s=this.matrixWorld;_n.material=this.material,_n.geometry=this.geometry;let o=_n.geometry.boundsTree,a=_n.geometry.drawRange;_n.geometry.boundingSphere===null&&(_n.geometry.boundingSphere=new Dn);for(let l=0,c=i.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=i[l].geometryIndex;if(_n.geometry.boundsTree=t[u],this.getMatrixAt(l,_n.matrixWorld).premultiply(s),!_n.geometry.boundsTree){this.getBoundingBoxAt(u,_n.geometry.boundingBox),this.getBoundingSphereAt(u,_n.geometry.boundingSphere);let h=r[u];_n.geometry.setDrawRange(h.start,h.count)}_n.raycast(n,Bu);for(let h=0,f=Bu.length;h<f;h++){let p=Bu[h];p.object=this,p.batchId=l,e.push(p)}Bu.length=0}_n.geometry.boundsTree=o,_n.geometry.drawRange=a,_n.material=null,_n.geometry=null}else X1.call(this,n,e)}function Y1(n,e){if(this.geometry.boundsTree){if(this.material===void 0)return;c0.copy(this.matrixWorld).invert(),Fu.copy(n.ray).applyMatrix4(c0),u0.setFromMatrixScale(this.matrixWorld),l0.copy(Fu.direction).multiply(u0);let t=l0.length(),i=n.near/t,r=n.far/t,s=this.geometry.boundsTree;if(n.firstHitOnly===!0){let o=pd(s.raycastFirst(Fu,this.material,i,r),this,n);o&&e.push(o)}else{let o=s.raycast(Fu,this.material,i,r);for(let a=0,l=o.length;a<l;a++){let c=pd(o[a],this,n);c&&e.push(c)}}}else W1.call(this,n,e)}var f0=`

// A stack of uint32 indices can can store the indices for
// a perfectly balanced tree with a depth up to 31. Lower stack
// depth gets higher performance.
//
// However not all trees are balanced. Best value to set this to
// is the trees max depth.
#ifndef BVH_STACK_DEPTH
#define BVH_STACK_DEPTH 60
#endif

#ifndef INFINITY
#define INFINITY 1e20
#endif

// Utilities
uvec4 uTexelFetch1D( usampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

ivec4 iTexelFetch1D( isampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 texelFetch1D( sampler2D tex, uint index ) {

	uint width = uint( textureSize( tex, 0 ).x );
	uvec2 uv;
	uv.x = index % width;
	uv.y = index / width;

	return texelFetch( tex, ivec2( uv ), 0 );

}

vec4 textureSampleBarycoord( sampler2D tex, vec3 barycoord, uvec3 faceIndices ) {

	return
		barycoord.x * texelFetch1D( tex, faceIndices.x ) +
		barycoord.y * texelFetch1D( tex, faceIndices.y ) +
		barycoord.z * texelFetch1D( tex, faceIndices.z );

}

void ndcToCameraRay(
	vec2 coord, mat4 cameraWorld, mat4 invProjectionMatrix,
	out vec3 rayOrigin, out vec3 rayDirection
) {

	// get camera look direction and near plane for camera clipping
	vec4 lookDirection = cameraWorld * vec4( 0.0, 0.0, - 1.0, 0.0 );
	vec4 nearVector = invProjectionMatrix * vec4( 0.0, 0.0, - 1.0, 1.0 );
	float near = abs( nearVector.z / nearVector.w );

	// get the camera direction and position from camera matrices
	vec4 origin = cameraWorld * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec4 direction = invProjectionMatrix * vec4( coord, 0.5, 1.0 );
	direction /= direction.w;
	direction = cameraWorld * direction - origin;

	// slide the origin along the ray until it sits at the near clip plane position
	origin.xyz += direction.xyz * near / dot( direction, lookDirection );

	rayOrigin = origin.xyz;
	rayDirection = direction.xyz;

}
`;var d0=`

#ifndef TRI_INTERSECT_EPSILON
#define TRI_INTERSECT_EPSILON 1e-5
#endif

// Raycasting
bool intersectsBounds( vec3 rayOrigin, vec3 rayDirection, vec3 boundsMin, vec3 boundsMax, out float dist ) {

	// https://www.reddit.com/r/opengl/comments/8ntzz5/fast_glsl_ray_box_intersection/
	// https://tavianator.com/2011/ray_box.html
	vec3 invDir = 1.0 / rayDirection;

	// find intersection distances for each plane
	vec3 tMinPlane = invDir * ( boundsMin - rayOrigin );
	vec3 tMaxPlane = invDir * ( boundsMax - rayOrigin );

	// get the min and max distances from each intersection
	vec3 tMinHit = min( tMaxPlane, tMinPlane );
	vec3 tMaxHit = max( tMaxPlane, tMinPlane );

	// get the furthest hit distance
	vec2 t = max( tMinHit.xx, tMinHit.yz );
	float t0 = max( t.x, t.y );

	// get the minimum hit distance
	t = min( tMaxHit.xx, tMaxHit.yz );
	float t1 = min( t.x, t.y );

	// set distance to 0.0 if the ray starts inside the box
	dist = max( t0, 0.0 );

	return t1 >= dist;

}

bool intersectsTriangle(
	vec3 rayOrigin, vec3 rayDirection, vec3 a, vec3 b, vec3 c,
	out vec3 barycoord, out vec3 norm, out float dist, out float side
) {

	// https://stackoverflow.com/questions/42740765/intersection-between-line-and-triangle-in-3d
	vec3 edge1 = b - a;
	vec3 edge2 = c - a;
	norm = cross( edge1, edge2 );

	float det = - dot( rayDirection, norm );
	float invdet = 1.0 / det;

	vec3 AO = rayOrigin - a;
	vec3 DAO = cross( AO, rayDirection );

	vec4 uvt;
	uvt.x = dot( edge2, DAO ) * invdet;
	uvt.y = - dot( edge1, DAO ) * invdet;
	uvt.z = dot( AO, norm ) * invdet;
	uvt.w = 1.0 - uvt.x - uvt.y;

	// set the hit information
	barycoord = uvt.wxy; // arranged in A, B, C order
	dist = uvt.z;
	side = sign( det );
	norm = side * normalize( norm );

	// add an epsilon to avoid misses between triangles
	uvt += vec4( TRI_INTERSECT_EPSILON );

	return all( greaterThanEqual( uvt, vec4( 0.0 ) ) );

}

bool intersectTriangles(
	// geometry info and triangle range
	sampler2D positionAttr, usampler2D indexAttr, uint offset, uint count,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// outputs
	inout float minDistance, inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	bool found = false;
	vec3 localBarycoord, localNormal;
	float localDist, localSide;
	for ( uint i = offset, l = offset + count; i < l; i ++ ) {

		uvec3 indices = uTexelFetch1D( indexAttr, i ).xyz;
		vec3 a = texelFetch1D( positionAttr, indices.x ).rgb;
		vec3 b = texelFetch1D( positionAttr, indices.y ).rgb;
		vec3 c = texelFetch1D( positionAttr, indices.z ).rgb;

		if (
			intersectsTriangle( rayOrigin, rayDirection, a, b, c, localBarycoord, localNormal, localDist, localSide )
			&& localDist < minDistance
		) {

			found = true;
			minDistance = localDist;

			faceIndices = uvec4( indices.xyz, i );
			faceNormal = localNormal;

			side = localSide;
			barycoord = localBarycoord;
			dist = localDist;

		}

	}

	return found;

}

bool intersectsBVHNodeBounds( vec3 rayOrigin, vec3 rayDirection, sampler2D bvhBounds, uint currNodeIndex, out float dist ) {

	uint cni2 = currNodeIndex * 2u;
	vec3 boundsMin = texelFetch1D( bvhBounds, cni2 ).xyz;
	vec3 boundsMax = texelFetch1D( bvhBounds, cni2 + 1u ).xyz;
	return intersectsBounds( rayOrigin, rayDirection, boundsMin, boundsMax, dist );

}

// use a macro to hide the fact that we need to expand the struct into separate fields
#define	bvhIntersectFirstHit(		bvh,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)	_bvhIntersectFirstHit(		bvh.position, bvh.index, bvh.bvhBounds, bvh.bvhContents,		rayOrigin, rayDirection, faceIndices, faceNormal, barycoord, side, dist	)

bool _bvhIntersectFirstHit(
	// bvh info
	sampler2D bvh_position, usampler2D bvh_index, sampler2D bvh_bvhBounds, usampler2D bvh_bvhContents,

	// ray
	vec3 rayOrigin, vec3 rayDirection,

	// output variables split into separate variables due to output precision
	inout uvec4 faceIndices, inout vec3 faceNormal, inout vec3 barycoord,
	inout float side, inout float dist
) {

	// stack needs to be twice as long as the deepest tree we expect because
	// we push both the left and right child onto the stack every traversal
	int ptr = 0;
	uint stack[ BVH_STACK_DEPTH ];
	stack[ 0 ] = 0u;

	float triangleDistance = INFINITY;
	bool found = false;
	while ( ptr > - 1 && ptr < BVH_STACK_DEPTH ) {

		uint currNodeIndex = stack[ ptr ];
		ptr --;

		// check if we intersect the current bounds
		float boundsHitDistance;
		if (
			! intersectsBVHNodeBounds( rayOrigin, rayDirection, bvh_bvhBounds, currNodeIndex, boundsHitDistance )
			|| boundsHitDistance > triangleDistance
		) {

			continue;

		}

		uvec2 boundsInfo = uTexelFetch1D( bvh_bvhContents, currNodeIndex ).xy;
		bool isLeaf = bool( boundsInfo.x & 0xffff0000u );

		if ( isLeaf ) {

			uint count = boundsInfo.x & 0x0000ffffu;
			uint offset = boundsInfo.y;

			found = intersectTriangles(
				bvh_position, bvh_index, offset, count,
				rayOrigin, rayDirection, triangleDistance,
				faceIndices, faceNormal, barycoord, side, dist
			) || found;

		} else {

			uint leftIndex = currNodeIndex + 1u;
			uint splitAxis = boundsInfo.x & 0x0000ffffu;
			uint rightIndex = boundsInfo.y;

			bool leftToRight = rayDirection[ splitAxis ] >= 0.0;
			uint c1 = leftToRight ? leftIndex : rightIndex;
			uint c2 = leftToRight ? rightIndex : leftIndex;

			// set c2 in the stack so we traverse it later. We need to keep track of a pointer in
			// the stack while we traverse. The second pointer added is the one that will be
			// traversed first
			ptr ++;
			stack[ ptr ] = c2;

			ptr ++;
			stack[ ptr ] = c1;

		}

	}

	return found;

}
`;var tI=`
	${f0}
	${d0}
`;var md=12e4,Ou=4;function qt(n,e="Invalid or unsupported mesh data."){if(!n)throw Error(e)}function p0(n){let e="";for(let t=0;t<n.length;t+=24576)e+=btoa(String.fromCharCode(...n.subarray(t,t+24576)));return e}function Ha(n){let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}function m0(n,e){e(Array.isArray(n)&&n.length<=Ou);let t=0;return n.map(i=>{e(i&&typeof i.name=="string"&&i.name.trim()&&i.name.length<=80);let{name:r,mesh:s,mode:o,matrix:a,opacity:l}=i;e(["trace","view","hidden"].includes(o)&&Number.isInteger(l)&&l>=0&&l<=100),e(Array.isArray(a)&&a.length===16&&a.every(p=>Number.isFinite(p)&&Math.abs(p)<1e7)&&a[3]===0&&a[7]===0&&a[11]===0&&a[15]===1&&new Ue().fromArray(a).determinant()>0),e(s&&Number.isInteger(s.faces)&&s.faces>0&&(t+=s.faces)<=md);let{faces:c,size:u,positions:h,colors:f}=s;e(Number.isFinite(u)&&u>0&&u<1e10),e(typeof h=="string"&&h.length===48*c&&typeof f=="string"&&f.length===12*c);try{let p=new Float32Array(Ha(h).buffer);e(p.length===c*9&&p.every(g=>Number.isFinite(g)&&Math.abs(g)<=.501)&&Ha(f).length===c*9)}catch{e(!1)}return{name:r,mode:o,matrix:a,opacity:l,mesh:{faces:c,size:u,positions:h,colors:f}}})}var J1=[.58,.65,.73];function $1(n,e){let t=[];for(let i of n.split(`
`)){let r=i.split("#",1)[0].trim();if(!/^(v|f)\s/.test(r))continue;qt(r.length<65536);let[s,...o]=r.split(/\s+/);if(s==="v"){qt(t.length<5e5&&o.length>=3);let a=new D().fromArray(o.slice(0,3).map(Number)),l=o.length>=6?new Ne().fromArray(o.slice(3,6).map(Number)).convertSRGBToLinear().toArray():J1;t.push({pos:a,rgb:l})}else{qt(o.length>=3&&o.length<=512,"Use OBJ polygons with 3\u2013512 corners.");let a=o.map(g=>{let x=Number(g.split("/",1)[0]);return qt(Number.isInteger(x)&&x!==0&&x<=t.length&&x>=-t.length,"Invalid OBJ face index."),t[x<0?t.length+x:x-1]});if(a.length===3){e(...a);continue}let l=new D,c=new D;a.forEach(({pos:g},x)=>l.add(c.crossVectors(g,a[(x+1)%a.length].pos)));let u=[Math.abs(l.x),Math.abs(l.y),Math.abs(l.z)],h=u.indexOf(Math.max(...u)),f=a.map(({pos:g})=>new Je(g.getComponent((h+1)%3),g.getComponent((h+2)%3))),p=no.isClockWise(f);for(let[g,x,m]of no.triangulateShape(f,[]))e(a[g],a[p?m:x],a[p?x:m])}}}function K1(n,e){let t=new DataView(n),i=h=>t.getUint32(h,!0);qt(t.byteLength>=28&&i(0)===1179937895&&i(4)===2&&i(8)===t.byteLength&&i(16)===1313821514,"Choose a GLB 2.0 file.");let r=20+i(12),s=r+8;qt(s<=t.byteLength&&i(r+4)===5130562&&s+i(r)<=t.byteLength);let o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,20,r-20)));qt(o.asset?.version==="2.0"&&o.buffers?.length===1&&!o.buffers[0].uri,"Use a self-contained GLB 2.0 model.");let a=h=>{let f=o.accessors?.[h],p=o.bufferViews?.[f?.bufferView];qt(f&&p&&p.buffer===0&&!f.sparse&&!p.extensions?.EXT_meshopt_compression,"Use uncompressed mesh data without sparse accessors.");let g={5120:[1,"getInt8"],5121:[1,"getUint8"],5122:[2,"getInt16"],5123:[2,"getUint16"],5125:[4,"getUint32"],5126:[4,"getFloat32"]}[f.componentType],x={VEC3:3,VEC4:4,SCALAR:1}[f.type];qt(g&&x&&Number.isInteger(f.count)&&f.count>0);let[m,d]=g,_=p.byteStride??m*x,b=f.byteOffset??0,M=p.byteOffset??0;qt([_,b,M,p.byteLength].every(w=>Number.isSafeInteger(w)&&w>=0)&&_>=m*x&&b+_*(f.count-1)+m*x<=p.byteLength&&M+p.byteLength<=i(r));let y=[5120,5122].includes(f.componentType),v=f.normalized?2**(m*8-(y?1:0))-1:1;return{count:f.count,lanes:x,type:f.componentType,get(w,T=0){qt(Number.isInteger(w)&&w>=0&&w<f.count);let A=t[d](s+M+b+w*_+T*m,!0)/v;return f.normalized?Math.max(-1,A):A}}};function l(h,f){let p=h.mode??4;if(p<4)return;qt([4,5,6].includes(p)&&!h.extensions?.KHR_draco_mesh_compression,"Export uncompressed GLB triangles without Draco.");let g=a(h.attributes.POSITION),x=h.indices!=null?a(h.indices):null,m=h.attributes.COLOR_0!=null?a(h.attributes.COLOR_0):null;qt(g.lanes===3&&(!m||m.lanes>=3)&&(!x||x.lanes===1&&[5121,5123,5125].includes(x.type)));let d=o.materials?.[h.material]?.pbrMetallicRoughness?.baseColorFactor||[1,1,1];function _(M){let y=x?x.get(M):M;return{pos:new D(g.get(y),g.get(y,1),g.get(y,2)).applyMatrix4(f),rgb:[0,1,2].map(w=>d[w]*(m?m.get(y,w):1))}}let b=x?.count??g.count;qt(b>=3&&(p!==4||b%3===0));for(let M=2;M<b;M+=p===4?3:1){let y=p===5&&M%2;e(_(p===6?0:y?M-1:M-2),_(y?M-2:M-1),_(M))}}let c=new Set;function u(h,f,p){let g=o.nodes?.[h];qt(g&&p<128&&!c.has(h)&&c.size<2e4),c.add(h),qt(g.skin==null&&!g.extensions?.EXT_mesh_gpu_instancing,"Bake skinned or instanced meshes before importing.");let x=new Ue;g.matrix?x.fromArray(g.matrix):x.compose(new D(...g.translation||[0,0,0]),new Cn(...g.rotation||[0,0,0,1]),new D(...g.scale||[1,1,1]));let m=f.clone().multiply(x);if(g.mesh!=null)for(let d of o.meshes[g.mesh].primitives)l(d,m);for(let d of g.children||[])u(d,m,p+1)}for(let h of o.scenes?.[o.scene??0]?.nodes||[])u(h,new Ue,0)}async function g0(n,e){qt(n.size>0&&n.size<=32*1024*1024,"Choose a nonempty OBJ or GLB file up to 32 MB.");let t=new Float64Array(e*9),i=new Uint8Array(e*9),r=new lt,s=0;function o(u,h,f){qt(s<t.length,"This sketch supports 120,000 triangles in total. Simplify the model first.");for(let{pos:p,rgb:g}of[u,h,f]){qt([p.x,p.y,p.z,...g].every(Number.isFinite)),p.toArray(t,s),r.expandByPoint(p);for(let x of g)i[s++]=Math.round(255*It.clamp(x,0,1))}}try{if(/\.obj$/i.test(n.name))$1(await n.text(),o);else if(/\.glb$/i.test(n.name))K1(await n.arrayBuffer(),o);else throw Error("Choose an OBJ or GLB file.")}catch(u){throw u instanceof TypeError||u instanceof SyntaxError||u instanceof RangeError?Error("Invalid model. Check the original file."):u}let a=Math.max(...r.getSize(new D).toArray());qt(s&&Number.isFinite(a)&&a>0&&a<1e10,"No usable triangle surfaces found.");let l=r.getCenter(new D).toArray(),c=new Float32Array(s);for(let u=0;u<s;u++)c[u]=(t[u]-l[u%3])/a,qt(Math.abs(c[u])<=.501,"Center the model closer to its origin before importing.");return{name:n.name.trim().slice(0,80)||"Model",mode:"trace",opacity:85,mesh:{size:a,faces:s/9,positions:p0(new Uint8Array(c.buffer)),colors:p0(i.subarray(0,s))}}}function ku(n,e){let t=new Map,i=null,r=new pa(16777215,2.1);r.position.set(-3,6,5);let s=new da(16777215,12635889,1.65);function o(l){let c=new Mt;c.setAttribute("position",new ut(new Float32Array(Ha(l.positions).buffer),3)),c.setAttribute("color",new ut(Ha(l.colors),3,!0)),c.computeVertexNormals();let u=new ua({vertexColors:!0,side:zt,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),h=new pt(c,u);return h.matrixAutoUpdate=!1,h.renderOrder=-1,h.raycast=h0,n.add(h),t.set(l,h),h}function a(l=[],c=-1){i=null;let u=new Set;for(let[h,f]of l.entries()){if(f.mode==="hidden")continue;let p=t.get(f.mesh)||o(f.mesh);u.add(f.mesh),p.matrix.fromArray(f.matrix),p.updateMatrixWorld(!0),p.material.opacity=f.opacity/100,p.visible=f.opacity>0,f.mode==="trace"&&c===-1&&(p.geometry.boundsTree||(p.geometry.boundsTree=new Va(p.geometry)),i=p)}for(let[h,f]of t)u.has(h)||(n.remove(f),f.geometry.dispose(),f.material.dispose(),t.delete(h));t.size&&!r.parent&&n.add(r,s),!t.size&&r.parent&&n.remove(r,s),e()}return{sync:a,get target(){return i}}}function x0(n,e,t,i="fit"){let r=i==="fit"?t*Math.min(innerWidth,innerHeight)*.62:n.mesh.size*Number(i),s=It.clamp(r,1e-5,1e6);return new Ue().makeScale(s,s,s).setPosition(i==="fit"?e:new D).toArray()}async function zu(n){if(!n||n.size>32*1024*1024)throw Error("Choose an image under 32 MB.");if(!["image/png","image/jpeg","image/webp"].includes(n.type))throw Error("Choose a PNG, JPEG or WebP image.");let e=await createImageBitmap(n).catch(()=>null);if(!e)throw Error("Unable to decode that image.");let t=document.createElement("canvas"),i=Math.min(1,2048/Math.max(e.width,e.height));t.width=Math.max(1,Math.round(e.width*i)),t.height=Math.max(1,Math.round(e.height*i));try{t.getContext("2d").drawImage(e,0,0,t.width,t.height)}finally{e.close()}let r=t.toDataURL("image/webp",.94);if(!r.startsWith("data:image/")||r.length>12*1024*1024)throw Error("Choose a smaller image.");return{name:n.name.trim().slice(0,80)||"Reference",data:r,opacity:70,mode:"trace",aspect:t.width/t.height}}function y0(n,e,t,i){let r=i*Math.min(innerHeight*.61,innerWidth*.58/n.aspect);return new Ue().compose(t,e.quaternion,new D(r*n.aspect,r,1)).toArray()}function kr(n){let e=new Image;return e.src=n.data,e.decode().then(()=>{if(!e.naturalHeight||Math.max(e.naturalWidth,e.naturalHeight)>2048||Math.abs(e.naturalWidth/e.naturalHeight-n.aspect)>1e-6)throw Error("Invalid image dimensions.");return e})}function Vu(n,e){let t=new Map,i=null;function r(o=[],a=-1){i=null;let l=new Set;o.forEach((c,u)=>{if(c.mode==="hidden"||c.mode==="board")return;l.add(u);let h=t.get(u);if(h&&h.data!==c.data&&s(u),!t.has(u)){let g=new jt;g.colorSpace=Kt;let x=new Cr({map:g,transparent:!0,side:zt,depthWrite:!1,toneMapped:!1});x.forceSinglePass=!0;let m=new pt(new Ai,x);m.matrixAutoUpdate=!1,m.renderOrder=-2;let d=new Pr(new oa(m.geometry),new Fi({color:1414591,transparent:!0,depthWrite:!1}));d.renderOrder=-1,m.add(d);let _=kr(c).then(b=>{t.get(u)?.mesh===m&&(g.image=b,g.needsUpdate=!0,e())}).catch(()=>{t.get(u)?.mesh===m&&(m.visible=!1)});t.set(u,{data:c.data,mesh:m,border:d,ready:_}),n.add(m)}let{mesh:f,border:p}=t.get(u);f.material.opacity=c.opacity/100,f.matrix.fromArray(c.matrix),f.updateMatrixWorld(!0),p.visible=a===u||c.mode==="trace"&&a===-1,p.material.color.setHex(a===u?1091436:1414591),c.mode==="trace"&&(i=f)});for(let c of t.keys())l.has(c)||s(c);e()}function s(o){let{mesh:a,border:l}=t.get(o);n.remove(a),a.geometry.dispose(),a.material.map.dispose(),a.material.dispose(),l.geometry.dispose(),l.material.dispose(),t.delete(o)}return{sync:r,get target(){return i},ready:()=>Promise.all([...t.values()].map(o=>o.ready))}}function gd(n,e,t,i,r,s,o,a){let l=x=>document.getElementById(x),c=new Ue().fromArray(n.matrix),u=l("imageAlpha"),h=!!n.mesh,f=l("meshScale");l("placementTitle").textContent=h?"Place model":"Place image",l("meshUnits").hidden=l("meshSize").hidden=!h,l("pinImage").hidden=h,l("fitImage").textContent=h?"Reset and fit view":"Face current view",f.value="fit",f.onchange=()=>{c.fromArray(s(n,f.value)),p()};function p(x=c){l("imagePercent").textContent=u.value+"%",h&&(l("meshSize").textContent=n.mesh.faces.toLocaleString()+" triangles \xB7 "+n.mesh.size.toPrecision(4)+" source units. Choosing units resets placement at the origin.");let m=t.slice();m[e]={...n,mode:"view",matrix:x.toArray(),opacity:+u.value},r(m,e),i.refresh()}l("fitImage").onclick=()=>{f.value="fit",c.fromArray(s(n)),p()},l("pinImage").onclick=()=>g(!0,"board");function g(x,m="trace"){i.cancel(),f.onchange=null,l("editor").classList.remove("building"),l("imagePlacement").hidden=l("guideActions").hidden=!0,l("pinImage").onclick=l("fitImage").onclick=l("doneGuide").onclick=l("cancelGuide").onclick=u.oninput=null,o(x?{...n,mode:m,matrix:c.toArray().map(d=>d===0?0:d),opacity:+u.value}:null)}return l("editor").classList.add("building"),l("imagePlacement").hidden=l("guideActions").hidden=!1,l("imageTitle").textContent=n.name,u.value=n.opacity,u.oninput=()=>p(),l("doneGuide").onclick=()=>g(!0),l("cancelGuide").onclick=()=>g(!1),i.reset(),i.show(h?"Model":"Image"),p(),{solid:!0,cancel:()=>g(!1),placement:()=>({center:new D().setFromMatrixPosition(c),preview:x=>p(c.clone().premultiply(x)),commit:x=>{let m=c.clone().premultiply(x);if(h&&(!m.elements.every(d=>Number.isFinite(d)&&Math.abs(d)<1e7)||m.determinant()<1e-18)){a("Scale outside supported range \xB7 Try Reset and fit view");return}c=m,p()}})}}var v0={sunDir:{value:new D},sunLight:{value:new Ne},hazeColor:{value:new Ne},haze:{value:0},shadowAlpha:{value:.16},haloSize:{value:1},bands:{value:!1},lit:{value:!0}};function _0(n,e=!1){let t=v0,i=t.sunDir.value;i.setFromSphericalCoords(1,It.degToRad(90-n.altitude),It.degToRad(n.heading)),t.sunLight.value.set(n.tint).multiplyScalar(n.sun/100),t.hazeColor.value.set(n.world),t.haze.value=n.render&&n.fog&&!e?n.density/100:0,t.lit.value=n.render,t.bands.value=n.toon,t.shadowAlpha.value=n.opacity/100,t.haloSize.value=n.spread/100,zr[2].visible=n.render&&n.shadows&&i.y>.001&&n.opacity>0&&n.sun>0&&!e,zr[3].visible=n.render&&n.glow&&!e}var j1=`
 uniform vec3 sunDir;
 uniform float haloSize;
 varying float eyeDepth;
 attribute vec3 radial;
 attribute vec4 surface;
 attribute vec4 detail;
 varying vec3 pigment;
 varying vec3 direction;
 varying vec4 style;
 varying vec4 params;
 varying vec3 local;
 void main(){
  pigment=color;
  style=surface;
  params=detail;
  params.x*=3.14159265;
  direction=normalize(mat3(modelMatrix)*radial);
  vec3 p=position;
  local=position;
  #ifdef HALO
   p+=radial*3.*haloSize;
   direction=normalMatrix*radial;
  #endif
  vec4 world=modelMatrix*vec4(p,1.);
  #ifdef SHADOW
   float drop=max(0.,world.y+1.38);
   world.xz-=sunDir.xz*drop/max(.035,sunDir.y);
   world.y=-1.38;
  #endif
  vec4 eye=viewMatrix*world;
  eyeDepth=-eye.z;
  gl_Position=projectionMatrix*eye;
  #ifdef CUTOUT
   // Keep the silhouette fixed but let a flat nib cut through a tube on the same guide.
   eye.z=min(-.011,eye.z+length(radial)*1.5);
   vec4 nearFace=projectionMatrix*eye;
   gl_Position.z=nearFace.z/nearFace.w*gl_Position.w;
  #endif
 }`,Q1=`
 uniform vec3 sunDir,sunLight,hazeColor;
 uniform bool bands,lit;
 uniform float shadowAlpha,haze;
 varying float eyeDepth;
 varying vec3 pigment;
 varying vec3 direction;
 varying vec4 style;
 varying vec4 params;
 varying vec3 local;
 float noise2(vec2 uv){return fract(sin(dot(uv,vec2(12.9898,78.233)))*43758.5453);}
 float pattern(vec2 uv,float kind){
  vec2 p=fract(uv)-.5;
  float n=noise2(floor(uv));
  float d=length(p)-.26;
  if(kind>1.5)d=abs(p.y)-.14;
  if(kind>2.5)d=min(abs(p.x),abs(p.y))-.10;
  if(kind>3.5)d=max(abs(p.x+p.y*(n-.5)),abs(p.y))-(.12+.26*n);
  if(kind>4.5)d=length(p+vec2(n-.5,noise2(floor(uv)+1.)-.5)*.42)-.18*n;
  float edge=max(.01,length(fwidth(uv))*.42);
  return 1.-smoothstep(-edge,edge,d);
 }
 void main(){
  float a=style.x;
  vec3 c=pigment;
  #ifdef SHADOW
   c=vec3(.035,.07,.12);a*=shadowAlpha;
  #elif defined(HALO)
   // Fade the expanded silhouette continuously instead of stacking hard shells.
   float facing=abs(normalize(direction).z);
   a*=params.w*pow(facing,10.)*.92;
   c=mix(c,vec3(1.),smoothstep(.96,1.,facing)*.6);
  #else
   float mode=style.y;
   if(lit&&mode>.5&&mode<1.5){
    vec3 n=normalize(direction);
    float diffuse=max(0.,dot(n,sunDir));
    if(bands)diffuse=floor(diffuse*3.+.5)/3.;
    c=c*.31+sunLight*(c*.75*diffuse+vec3(.12)*pow(diffuse,18.));
   }
   if(lit&&mode>1.5&&mode<2.5)c=mix(c,vec3(1.),.5*params.w);
   if(mode<1.5&&style.z>.5){
    vec3 q=local*6.;
    vec2 uv=vec2(q.x+.52*q.z,q.y-.64*q.z);
    float co=cos(params.x),si=sin(params.x);
    float mark=pattern(mat2(co,si,-si,co)*uv,style.z);
    vec3 ink=dot(c,vec3(.3,.6,.1))>.35?c*.12:mix(c,vec3(1.),.68);
    c=mix(c,ink,mark*style.w*(.2+.8*params.y));
   }
   if(params.z>.5){
    float grain=noise2(floor((local.xy+local.z*vec2(.7,-.4))*145.));
    a*=.22+.78*grain;
   }
  #endif
  if(a<.001)discard;
  float fog=haze*max(eyeDepth,0.);
  c=mix(hazeColor,c,exp(-fog*fog));
  gl_FragColor=vec4(c,a);
  #include <colorspace_fragment>
 }`;function Ga(n={},e={}){return new xn({uniforms:v0,vertexShader:j1,fragmentShader:Q1,vertexColors:!0,defines:n,transparent:!0,depthWrite:!1,side:Hn,...e})}var zr=[Ga({},{transparent:!1,depthWrite:!0,side:zt}),Ga(),Ga({SHADOW:1}),Ga({HALO:1}),Ga({CUTOUT:1},{blending:pc,blendSrc:mc,blendDst:qs})];function xd(n,e){let t=new Ti,i=new ro({colorWrite:!1,side:zt}),r=new pt(new Mt,[void 0,i,void 0,void 0,void 0]);r.matrixAutoUpdate=!1,t.add(r);let s=new Ti,o=new Ei(-1,1,1,-1,0,1),a,l,c,u;function h(m){return c===m||(c=m,l?.dispose(),l=null,u=m?kr(m).then(d=>{c===m&&(l=new jt(d),l.colorSpace=Kt,l.needsUpdate=!0,e())}):null),u}let f={};for(let m of["layer","depthMap","imageMap","size","offset","full","scale","paper","imageRatio","kind","focus","clip","ortho","radius","block","noise"])f[m]={value:null};let p=new xn({uniforms:f,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
  uniform sampler2D layer,depthMap,imageMap;
  uniform vec2 size,offset,full,clip;
  uniform float focus,scale,radius,block,noise,imageRatio;
  uniform bool ortho;
  uniform int kind;
  uniform vec3 paper;
  float blurAt(vec2 uv){
   float z=texture2D(depthMap,uv).r;
   float d=ortho?mix(clip.x,clip.y,z):clip.x*clip.y/(clip.y-z*(clip.y-clip.x));
   return radius*clamp(abs(d-focus)/max(.001,d),0.,1.);
  }
  vec4 sampleLayer(vec2 uv){
   vec4 c=texture2D(layer,uv);
   if(radius<.01)return c;
   float r=blurAt(uv);
   if(r<.45)return c;
   float total=1.;
   for(int i=1;i<=16;i++){
    float angle=float(i)*2.399963;
    vec2 p=uv+r*sqrt(float(i)/16.)*vec2(cos(angle),sin(angle))/size;
    float w=smoothstep(0.,max(.5,r*.5),blurAt(p));
    c+=texture2D(layer,p)*w;total+=w;
   }
   return c/total;
  }
  float grainAt(vec2 point){
   uvec2 p=uvec2(max(point,vec2(0.)));
   uint v=p.x*1597334677u+p.y*3812015801u;
   v=(v^(v>>16u))*2246822519u;
   v=(v^(v>>13u))*3266489917u;
   return float(v^(v>>16u))/4294967295.;
  }
  void main(){
   vec2 px=gl_FragCoord.xy+offset;
   if(block>1.)px=clamp((floor(px/block)+.5)*block,vec2(.5),full-.5);
   vec2 uv=px/full;
   vec4 c=sampleLayer((px-offset)/size);
   if(kind!=0){
    vec3 bg=paper;
    if(kind==1){
     float d=length((uv-vec2(.48,.62))/vec2(.7354,.8768));
     bg=mix(vec3(.965,.973,.982),vec3(.847,.888,.913),min(1.,d/.68));
     bg=mix(bg,vec3(.745,.807,.863),clamp((d-.68)/.32,0.,1.));
    }
    if(kind==3){
     float aspect=full.x/full.y/imageRatio;
     vec2 rect=min(vec2(1.),vec2(aspect,1./aspect));
     vec4 img=texture2D(imageMap,(uv-.5)*rect+.5);
     bg=mix(bg,img.rgb,img.a);
    }
    c=vec4(c.rgb+bg*(1.-c.a),1.);
   }
   if(c.a>.0001)c.rgb/=c.a;
   gl_FragColor=c;
   #include <colorspace_fragment>
   vec2 seed=floor(px/max(1.,scale));
   float n=grainAt(seed);
   gl_FragColor.rgb=clamp(gl_FragColor.rgb+(n-.5)*noise,0.,1.)*c.a;
  }`}),g=new pt(new Ai(2,2),p);g.frustumCulled=!1,s.add(g);function x(m,d,_,b,M,y,{x:v=0,y:w=0,fw:T=M,fh:A=y,background:S="studio",color:E,texture:R=l}={}){let C=S==="transparent",P=_.render&&!C;if(_0(_,C),C||!(P&&(_.grain||_.pixels||_.blur))&&(S!=="studio"||_.background==="Studio")){n.render(m,d);return}a||(a=new mi(M,y,{depthTexture:new rs(M,y),colorSpace:Kt})),a.setSize(M,y);let U=n.autoClear;try{if(n.setRenderTarget(a),n.render(m,d),_.render&&_.blur){n.autoClear=!1;for(let ee of m.children)!ee.visible||!ee.isMesh||!Array.isArray(ee.material)||!ee.geometry.groups.some(V=>V.materialIndex===1)||(r.geometry=ee.geometry,r.matrix.copy(ee.matrixWorld),r.matrixWorldNeedsUpdate=!0,n.render(t,d))}}finally{n.autoClear=U,n.setRenderTarget(null)}let B=S==="solid"?"Color":_.background,z=T/innerWidth,O=b.pin?-new D().fromArray(b.pin).applyMatrix4(d.matrixWorldInverse).z:b.d,J={layer:a.texture,depthMap:a.depthTexture,imageMap:R||null,size:[M,y],offset:[v,A-w-y],full:[T,A],scale:z,clip:[d.near,d.far],ortho:!!d.isOrthographicCamera,kind:B==="Studio"?1:B==="Photo"&&R?3:2,paper:new Ne(S==="solid"?E:_.world),imageRatio:_.backdrop?.aspect||1,focus:Math.max(.01,O),radius:P&&_.blur?Math.min(24,160/_.aperture*z):0,block:P&&_.pixels?Math.max(1,Math.round(_.block*z)):1,noise:P&&_.grain?_.noise/100:0};for(let ee in J)f[ee].value=J[ee];n.render(s,o)}return{load:h,draw:x,release(){a?.dispose(),a=null}}}var ki={render:!0,axes:!1,grid:!0,world:"#eaf0f5",background:"Studio",backdrop:null,fog:!1,density:5,heading:-55,altitude:61,tint:"#ffffff",sun:100,shadows:!0,opacity:16,toon:!1,glow:!0,spread:100,blur:!1,aperture:28,grain:!1,noise:10,pixels:!1,block:6},Wa={density:[1,40],heading:[-180,180],altitude:[-90,90],sun:[0,300],opacity:[0,100],spread:[1,250],aperture:[10,220],noise:[1,100],block:[2,32]};function M0(n,e){e(n&&typeof n=="object"&&!Array.isArray(n));let t={...ki};for(let[i,r]of Object.entries(n))if(Object.hasOwn(ki,i)){if(i==="backdrop"){if(r===null)continue;e(r&&typeof r.data=="string"&&r.data.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(r.data)&&Number.isFinite(r.aspect)&&r.aspect>0),t[i]={data:r.data,aspect:r.aspect};continue}i==="background"?e(["Studio","Color","Photo"].includes(r)):i==="world"||i==="tint"?e(typeof r=="string"&&/^#[a-f0-9]{6}$/i.test(r)):Wa[i]?e(Number.isInteger(r)&&r>=Wa[i][0]&&r<=Wa[i][1]):e(typeof r=="boolean"),t[i]=r}return e(t.background!=="Photo"||t.backdrop),t}function ew(n,e,t,i,r,s){let o=t*t+i*i,a=1,l=0;function c(u,h){let f=u-n,p=h-e;if(!o){f*f+p*p<=s*s&&(a=0,l=1);return}let g=f*i-p*t,x=s*s*o-g*g;if(x<0)return;let m=f*t+p*i,d=Math.sqrt(x);a=Math.min(a,(m-d)/o),l=Math.max(l,(m+d)/o)}if(c(r.x,r.y),r.length){let f=function(x,m,d,_){if(Math.abs(m)<1e-10)return x>=d&&x<=_;let b=(d-x)/m,M=(_-x)/m;return u=Math.max(u,Math.min(b,M)),h=Math.min(h,Math.max(b,M)),u<=h};c(r.endX,r.endY);let u=0,h=1,p=n-r.x,g=e-r.y;f(p*r.cos+g*r.sin,t*r.cos+i*r.sin,0,r.length)&&f(g*r.cos-p*r.sin,i*r.cos-t*r.sin,-s,s)&&(a=Math.min(a,u),l=Math.max(l,h))}if(a=Math.max(0,a),l=Math.min(1,l),l>a)return[a,l]}function tw(n,e,t){if(t-e<1e-8)return!1;let i=0;for(;i<n.length&&n[i][1]<e;)i++;if(i<n.length&&n[i][0]<=e&&n[i][1]>=t)return!1;let r=i;for(;r<n.length&&n[r][0]<=t;)e=Math.min(e,n[r][0]),t=Math.max(t,n[r][1]),r++;return n.splice(i,r-i,[e,t]),!0}function nw(n,e){let t=[],{p:i,flow:r}=n;function s(a,l){if(l-a<1e-6)return;let c={...n,p:[]};n.tone&&(c.tone=[]),r&&(c.flow=[]);function u(h){let f=Math.floor(h),p=Math.min(f+1,i.length/4-1),g=h-f;for(let x=0;x<4;x++)c.p.push(i[f*4+x]*(1-g)+i[p*4+x]*g);n.tone&&c.tone.push(n.tone[f]*(1-g)+n.tone[p]*g),r&&c.flow.push(r[f]*(1-g)+r[p]*g)}u(a);for(let h=Math.floor(a)+1;h<l;h++)u(h);u(l),t.push(c)}let o=0;for(let[a,l]of e)s(o,a),o=l;return s(o,i.length/4-1),t}function b0(n,{radius:e,vacuum:t,flat:i,near:r,far:s,shield:o}){let a=new Map,l;function c(h,f){let{x:p,y:g}=l||{x:h,y:f};l={x:h,y:f};let x=Math.hypot(h-p,f-g),m={x:p,y:g,endX:h,endY:f,length:x,cos:(h-p)/(x||1),sin:(f-g)/(x||1)},d=Math.min(p,h)-e,_=Math.max(p,h)+e,b=Math.min(g,f)-e,M=Math.max(g,f)+e,y=!1;for(let v of n){if(v.removed||v.left>_||v.right<d||v.top>M||v.bottom<b)continue;let w=v.screen;for(let T=4;T<w.length;T+=4){let A=w[T-4],S=w[T-3],E=w[T],R=w[T+1],C=w[T-2],P=w[T+2];if(C<r||P<r||Math.min(C,P)>s)continue;let U=t?Math.max(w[T-1],w[T+3]):0;if(Math.max(A,E)+U<d||Math.min(A,E)-U>_||Math.max(S,R)+U<b||Math.min(S,R)-U>M)continue;let B=E-A,z=R-S,O=ew(A,S,B,z,m,e+U);if(!O)continue;let[J,ee]=O,V=de=>i?de:de*C/((1-de)*P+de*C),te=o?Math.min(512,Math.max(1,Math.ceil((ee-J)*Math.hypot(B,z)/3))):1;for(let de=0;de<te;de++){let me=J+(ee-J)*de/te,re=J+(ee-J)*(de+1)/te,W=(me+re)*.5,G=C+(P-C)*V(W);if(G>s||o?.(A+W*B,S+W*z,G))continue;if(t){v.removed=!0;break}let $=T/4-1;tw(v.cuts??=[],$+V(me),$+V(re))&&(v.pieces=null,y=!0,a.set(v.stroke,v))}if(v.removed){y=!0,a.set(v.stroke,v);break}}}return y}function u(h){let f=[];for(let p of h){let g=a.get(p);if(!g)f.push(p);else if(!g.removed){g.pieces??=nw(p,g.cuts);for(let x of g.pieces)f.push(x)}}return f}return{sweep:c,result:u,get changed(){return a.size>0}}}function S0(n){return n.groups?n:{...n,groups:[{id:1,name:"Group 1",hidden:!1}],activeGroup:1,strokes:n.strokes.map(e=>({...e,group:1}))}}function Co(n,e){return n.solo!=null?n.solo===e.id:!e.hidden}function _s(n){if(!n.groups)return n.strokes;let e=new Set(n.groups.filter(t=>Co(n,t)).map(t=>t.id));return e.size===n.groups.length?n.strokes:n.strokes.filter(t=>e.has(t.group))}var zi=D,Hu=["Cube","Pyramid","Sphere","Tube"];function T0(n,e){return{kind:n,size:e,segments:{Cube:4,Pyramid:4,Sphere:32,Tube:24}[n],matrix:new Ue().toArray()}}function yd(n,e){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+n[s].distanceTo(n[s-1]));let i=t.at(-1);if(!(i>1e-6))throw Error("Use a longer stroke.");let r=1;return Array.from({length:e},(s,o)=>{let a=i*o/(e-1);for(;r<n.length-1&&t[r]<a;)r++;return n[r-1].clone().lerp(n[r],(a-t[r-1])/(t[r]-t[r-1]||1))})}function w0(n,e,t){let i=new Mt;return i.setAttribute("position",new xt(n,3)),i.setAttribute("uv",new xt(e,2)),i.setIndex(t),i}function A0(n){let e=[],t=[],i=[],r=n[0].length;return n.forEach((s,o)=>s.forEach((a,l)=>{let c=o*r+l;e.push(a.x,a.y,a.z),t.push(l/(r-1),o/(n.length-1)),l&&o&&i.push(c-r-1,c-r,c,c-r-1,c,c-1)})),{pos:e,uv:t,ids:i}}function vd(n){if(n.pos)return w0(n.pos,n.uv,n.ids);if(n.matrix){let i=n.segments,r=n.size,s=r/2,o;switch(n.kind){case"Cube":o=new Rr(r,r,r,i,i,i);break;case"Sphere":o=new io(s,i,Math.max(3,Math.ceil(i/2)));break;case"Tube":o=new Qs(s,s,r,i,12,!0);break;case"Pyramid":o=new eo(s,r,i,12,!1,Math.PI/4);break}return o.applyMatrix4(new Ue().fromArray(n.matrix))}let e=new Cn().fromArray(n.q);if(n.kind==="Curve"){let i=new zi(0,0,n.h*.4).applyQuaternion(e),r=[],s=[],o=[];return n.points.forEach((a,l)=>{let c=new zi(...a),u=l*2,h=l/(n.points.length-1);r.push(...c.clone().sub(i).toArray(),...c.add(i).toArray()),s.push(h,0,h,1),l&&o.push(u-2,u-1,u,u,u-1,u+1)}),w0(r,s,o)}return(n.kind==="Sphere"?new io(Math.min(n.w,n.h)*.42,64,40):new Ai(n.w,n.h)).applyQuaternion(e).translate(...n.center)}function E0(n,e){let t=[];for(let s of n){let o=[];for(let c=0;c<s.p.length;c+=4)o.push(new zi().fromArray(s.p,c));let a=yd(o,65),l=t.at(-1);if(l){let c=h=>l.reduce((f,p,g)=>f+p.distanceToSquared(h[g]),0),u=a.slice().reverse();if(c(u)<c(a)&&a.reverse(),c(a)<1e-10)throw Error("Choose a different stroke. These rails overlap.")}t.push(a)}let i=[],r=Math.max(4,Math.min(24,Math.floor(160/(t.length-1))));for(let s=0;s<t.length-1;s++){let o=t[s],a=t[s+1],l=t[s-1]||o,c=t[s+2]||a;for(let u=0;u<r;u++){let h=u/r,f=1-h;i.push(o.map((p,g)=>{let x=a[g].clone().sub(l[g]).multiplyScalar(.5),m=c[g].clone().sub(o[g]).multiplyScalar(.5),d=p.clone().multiplyScalar(f*f*(1+2*h)).addScaledVector(a[g],h*h*(3-2*h)).addScaledVector(x,f*f*h).addScaledVector(m,-f*h*h);if(t.length===2&&g>0&&g<o.length-1){let _=Math.min(8,g,o.length-1-g),b=o[g-_].clone().lerp(a[g-_],h).add(o[g+_].clone().lerp(a[g+_],h)).multiplyScalar(.5);d.lerp(b,3*f*h)}return p.clone().lerp(a[g],h).lerp(d,e)}))}}return i.push(t.at(-1)),{kind:"Loft",...A0(i)}}function C0(n,e,t){let i,r,s;if(n.kind==="Curve"){let f=yd(n.points.map(g=>new zi(...g)),129),p=new zi(0,0,n.h*.4).applyQuaternion(new Cn().fromArray(n.q));({pos:i,uv:r,ids:s}=A0(Array.from({length:33},(g,x)=>f.map(m=>m.clone().addScaledVector(p,x/16-1)))))}else{let f=vd(n);for(i=Array.from(f.attributes.position.array),r=Array.from(f.attributes.uv.array),s=Array.from(f.index.array),f.dispose();s.length<3600;){let x=function(m,d){let _=Math.min(m,d)*1e5+Math.max(m,d);if(p.has(_))return p.get(_);let b=i.length/3;for(let M=0;M<3;M++)i.push((i[m*3+M]+i[d*3+M])/2);for(let M=0;M<2;M++)r.push((r[m*2+M]+r[d*2+M])/2);return p.set(_,b),b},p=new Map,g=[];for(let m=0;m<s.length;m+=3){let d=s[m],_=s[m+1],b=s[m+2],M=x(d,_),y=x(_,b),v=x(b,d);g.push(d,M,v,M,_,y,v,y,b,M,y,v)}s=g}}let o=(t?new zi(0,-1,0):new zi(1,0,0)).applyQuaternion(e.quaternion),a=new zi(0,0,1).applyQuaternion(e.quaternion),l=[],c=new zi,u=1/0,h=-1/0;for(let f=0;f<i.length;f+=3){let p=c.fromArray(i,f).dot(o);u=Math.min(u,p),h=Math.max(h,p),l.push(p)}if(h-u<1e-5)throw Error("Orbit to see the surface, then try Bend again.");return{sheet:{kind:"Bend",pos:i,uv:r,ids:s},normal:a,weights:l.map(f=>(f-u)/(h-u))}}function R0(n,e,t){let i=yd(e.map(u=>new zi(...u)),129),r=i.at(-1).clone().sub(i[0]);if(r.length()<1e-5)throw Error("Draw an open arc with distinct endpoints.");let s=n.normal.clone().cross(r).normalize(),o=i[0].clone(),a=i.map(u=>u.sub(o).dot(s)),l=n.sheet.pos.slice(),c=n.normal;return n.weights.forEach((u,h)=>{let f=u*128,p=Math.min(127,Math.floor(f)),g=(a[p]+(a[p+1]-a[p])*(f-p))*t;l[h*3]+=c.x*g,l[h*3+1]+=c.y*g,l[h*3+2]+=c.z*g}),{...n.sheet,pos:l}}var rn=D,Jn=new Ti,Ro=new ma,D0=new rn(0,1,0),Ot=document.querySelector("#stage"),iw=document.querySelector("#axis"),qu=Vu(Jn,ri),Za=qu.sync,Yu=ku(Jn,ri),Ja=Yu.sync;Ro.firstHitOnly=!0;var Mn;try{Mn=new uu({canvas:Ot,alpha:!0,antialias:!0})}catch(n){throw document.querySelector("#toast").textContent="WebGL 2 is unavailable. Try Chrome with hardware acceleration enabled.",n}var{instance:{exports:Wu}}=await WebAssembly.instantiate(await(await fetch("./tubes.wasm")).arrayBuffer(),{env:{abort(){throw Error("Geometry error")}}}),Io=65536,Ms=8;function Sd(n,e,t,i,r,s){let o=t.length/4,a=Io+t.length*4,l=Wu.memory,c=a+o*s*12-l.buffer.byteLength;c>0&&l.grow(Math.ceil(c/65536)),new Float32Array(l.buffer,Io,t.length).set(t),Wu.tube(Io,a,o,s,i,...r),n.set(new Float32Array(l.buffer,a,o*s*3),e)}function wd(n,e,t,i,r){for(let s=0;s<i;s++)for(let o=0;o<r;o++,t++){if(s<i-1){let a=o===r-1?t-o:t+1;n[e++]=t,n[e++]=a,n[e++]=t+r,n[e++]=a,n[e++]=a+r,n[e++]=t+r}(s===0||s===i-1)&&o>0&&o<r-1&&(n[e++]=t-o,n[e++]=s?t:t+1,n[e++]=s?t+1:t)}return e}function Zu(n){let e=0;for(let g of n)e+=g.p.length/4;let t=new Float32Array(e*Ms*3),i=new Float32Array(t.length),r=new Uint32Array(e*Ms*6),s=new Float32Array(t.length),o=new Float32Array(e*Ms*4),a=new Uint8Array(o.length),l=zr.map(()=>[]),c=0,u=0;for(let g of n){let{p:x,brush:m=Xn,normal:d=[0,0,1],flow:_}=g,b=u,M=lr.indexOf(m.profile),y=ps.indexOf(m.material),v=ms.indexOf(m.pattern),w=x.length/4;Sd(t,c*3,x,M,d,Ms),u=wd(r,u,c,w,Ms);let T=gs(g),A;for(let E=0;E<w;E++)for(let R=0;R<Ms;R++){if(R||(A=T(E)),A.toArray(i,c*3),y===3)s[3*c]=x[4*E+3];else for(let C=0;C<3;C++)s[3*c+C]=t[3*c+C]-x[4*E+C];o[4*c]=m.opacity*.01*(_?.[E]??1),o[4*c+1]=y,o[4*c+2]=v,o[4*c+3]=m.intensity*.01,a[4*c]=Math.round(m.angle*255/180),a[4*c+1]=Math.round(m.contrast*2.55),a[4*c+2]=M===5?255:0,a[4*c+3]=Math.round(m.glow*2.55),c++}let S=r.subarray(b,u);l[y===3?4:m.opacity<100||_||M===5?1:0].push(S),y===1&&l[2].push(S),y===2&&m.glow&&l[3].push(S)}let h=new Mt;h.setAttribute("position",new ut(t,3)),h.setAttribute("color",new ut(i,3)),h.setAttribute("radial",new ut(s,3)),h.setAttribute("surface",new ut(o,4)),h.setAttribute("detail",new ut(a,4,!0));let f=new Uint32Array(l.reduce((g,x)=>x.reduce((m,d)=>m+d.length,g),0)),p=0;for(let g of[0,2,1,3,4]){let x=p;for(let m of l[g])f.set(m,p),p+=m.length;p>x&&h.addGroup(x,p-x,g)}return h.setIndex(new ut(f,1)),h}var bs,I0,Fn,Zn,Xu;function U0(n){let e=new Ne(n.color),t=.19+.81*(.25*e.r+.65*e.g+.1*e.b);return new Ne(.012*t,.91*t,.47*t)}var Po=new xa(new lt,1085802);Po.material.transparent=!0;Po.material.opacity=.6;Po.material.fog=!1;function Md(n,e){if(n&&(Jn.remove(n),n.geometry.dispose()),!e.length)return;let t=new pt(Zu(e),zr);return Jn.add(t),t}function bn(n,e){Xu=null,Zn&&Zn.remove(Po);let t=e?.size>0;bs=Md(bs,t?n.filter(i=>!e.has(i)):n),Zn=Md(Zn,t?[...e].map(i=>({...i,color:U0(i),brush:{...Xn,profile:i.brush?.profile||"Round"},flow:null,tone:null})):[]),Zn&&(Zn.geometry.computeBoundingBox(),Po.box.copy(Zn.geometry.boundingBox),Zn.add(Po),Zn.matrixAutoUpdate=!1,Zn.renderOrder=1),ri()}function N0(n,e){if(Xu!==n&&(bn(n),Xu=n),!bs)return;let t=bs.geometry.attributes.color,i=0;for(let r of n){let s=gs(r),o=e.has(r)?U0(r):null;for(let a=0;a<r.p.length/4;a++){let l=o||s(a);for(let c=0;c<Ms;c++)t.setXYZ(i++,l.r,l.g,l.b)}}t.needsUpdate=!0,ri()}function Td(n){Zn&&(Zn.matrix.copy(n),Zn.matrixWorldNeedsUpdate=!0,ri())}function si(){return Pt}function Vi(n){I0=Md(I0,n),ri()}var hr=new ga(80,80,8559533,10071226);hr.renderOrder=-3;hr.position.y=-1.38;hr.material.transparent=!0;hr.material.opacity=.29;hr.material.depthWrite=!1;Jn.add(hr);Jn.fog=new na(15397109,.05);var Ju=new va(40);Ju.setColors(15293259,2402170,3704796);Ju.visible=!1;Jn.add(Ju);var bd=xd(Mn,ri),Xa=xd(Mn,()=>{}),F0=ki;function Lo(){bd.draw(Jn,Pt,F0,ue,Ot.width,Ot.height)}function $a(n=ki){F0=n,Ju.visible=n.axes,hr.visible=n.grid,document.getElementById("editor").classList.toggle("customWorld",n.background!=="Studio"),document.getElementById("grid").classList.toggle("on",n.grid),Jn.fog.color.set(n.world),Jn.fog.density=n.render&&n.fog?n.density/100:.05,hr.material.fog=!0,bd.load(n.background==="Photo"?n.backdrop:null)?.catch(()=>{}),n.background==="Studio"&&!(n.render&&(n.blur||n.grain||n.pixels))&&bd.release(),ri()}function B0(){Lo();let n=document.createElement("canvas"),e=n.width=innerWidth,t=n.height=innerHeight,i=n.getContext("2d",{willReadFrequently:!0});i.save(),i.translate(e*.48,t*.38),i.scale(e*.7354,t*.8768);let r=i.createRadialGradient(0,0,0,0,0,1);return r.addColorStop(0,"#fbfcfd"),r.addColorStop(.68,"#edf2f5"),r.addColorStop(1,"#e0e8ef"),i.fillStyle=r,i.fillRect(-2,-2,4,4),i.restore(),i.drawImage(Ot,0,0,e,t),n}function O0(n,e){Lo();let t=document.createElement("canvas"),i=t.getContext("2d"),r=n/innerWidth,s=e/innerHeight,o=i.createRadialGradient(0,0,0,0,0,1);return o.addColorStop(0,"#fbfcfd"),o.addColorStop(.68,"#edf2f5"),o.addColorStop(1,"#e0e8ef"),i.save(),i.translate(.5-(r-.48)/.7354,.5-(s-.38)/.8768),i.fillStyle=o,i.fillRect(-2,-2,4,4),i.restore(),i.drawImage(Ot,Math.floor(r*Ot.width),Math.floor(s*Ot.height),1,1,0,0,1,1),"#"+Array.from(i.getImageData(0,0,1,1).data.slice(0,3),a=>a.toString(16).padStart(2,"0")).join("")}function k0(){return{heading:Math.round(It.radToDeg(Math.atan2(Math.sin(ue.yaw),Math.cos(ue.yaw)))),altitude:Math.round(It.radToDeg(ue.pitch))}}var P0=new Ei(-1,1,1,-1,.01,500),Gu=new pn(36,1,.01,500),Pt=Gu,_d=!1,z0=new Set;function $u(n){z0.add(n)}var ue={yaw:0,pitch:0,d:10,target:new rn,flat:!1};function Ku(n,e){return n.focal?18/(n.focal*e):Math.tan(Math.PI/10)}function Do(n=ue){return n.focal??18/(innerWidth/innerHeight*Math.tan(Math.PI/10))}function V0(){delete ue.focal,delete ue.pin}function Ka(n=!1){V0(),Object.assign(ue,{yaw:n?.79:0,pitch:n?.35:0,d:Math.max(9.4,8.9*innerHeight/innerWidth),target:new rn,flat:!1}),Bn()}function Ss(n){n&&(V0(),Object.assign(ue,n,{target:new rn().fromArray(n.target)}),Bn())}function Hi(){return{...ue,target:ue.target.toArray()}}function H0(n,e){let t=new Ti,i=new pt(Zu(e),zr),r=new Ei(-3,3,.78,-.78,.01,20);r.position.z=5,t.add(i);let s=n.getContext("2d"),o=Math.min(Ot.width/n.width,Ot.height/n.height,1),a=Math.floor(n.width*o),l=Math.floor(n.height*o),c=Mn.getPixelRatio();try{Mn.setViewport(0,0,a/c,l/c),Mn.render(t,r),s.clearRect(0,0,n.width,n.height),s.drawImage(Ot,0,Ot.height-l,a,l,0,0,n.width,n.height)}finally{i.geometry.dispose(),Mn.setViewport(0,0,innerWidth,innerHeight),Lo()}}async function ju(n,e=480,t=320){let i=new Ti,r=Vu(i,()=>{});r.sync(n.images,-2),await r.ready();let s=n.environment||ki,o=s.background==="Photo"?new jt(await kr(s.backdrop)):null;o&&(o.colorSpace=Kt,o.needsUpdate=!0);let a=ku(i,()=>{});a.sync(n.models,-2);let{yaw:l,pitch:c,d:u,target:h,flat:f}=n.camera,p=e/t,g=Ku(n.camera,p),x=u*g,m=f?new Ei(-x*p,x*p,x,-x,.01,500):new pn(It.radToDeg(2*Math.atan(g)),p,.01,500),d=new rn().fromArray(h);m.position.setFromSphericalCoords(u,Math.PI/2-c,l).add(d),m.lookAt(d);let _=new pt(Zu(_s(n)),zr);i.add(_);let b=document.createElement("canvas");b.width=e,b.height=t;let M=b.getContext("2d"),y=Math.min(Ot.width/e,Ot.height/t,1),v=Math.floor(e*y),w=Math.floor(t*y),T=Mn.getPixelRatio();try{return Mn.setViewport(0,0,v/T,w/T),Xa.draw(i,m,s,n.camera,v,w,{texture:o}),M.drawImage(Ot,0,Ot.height-w,v,w,0,0,e,t),b.toDataURL("image/webp",.9)}finally{Mn.setViewport(0,0,innerWidth,innerHeight),_.geometry.dispose(),r.sync(),a.sync(),o?.dispose(),Lo()}}function Ad(){ue.pin&&ue.target.fromArray(ue.pin);let n=Math.max(Math.abs(Math.cos(ue.yaw)),Math.abs(Math.sin(ue.yaw)));Math.abs(Math.tan(ue.pitch))>n?(ue.pitch=Math.sign(ue.pitch)*(Math.PI/2-1e-4),ue.yaw=0):(ue.pitch=0,ue.yaw=Math.round(ue.yaw/(Math.PI/2))*Math.PI/2),ue.flat=!0,Bn()}function Ed(n,e){let t=ue.yaw-n*.006,i=It.clamp(ue.pitch+e*.006,-1.5707,1.5707);if(ue.pin){let r=new rn().fromArray(ue.pin),s=new Cn().setFromEuler(new ni(-i,t,0,"YXZ"));ue.target.sub(r).applyQuaternion(Pt.quaternion.clone().invert()).applyQuaternion(s).add(r)}ue.yaw=t,ue.pitch=i,Bn()}function rw(){let n=iw.getContext("2d");n.clearRect(0,0,180,180);let e=Pt.quaternion.clone().invert(),i=[new rn(1,0,0),D0.clone(),new rn(0,0,1)].flatMap((r,s)=>[1,-1].map(o=>({v:r.clone().multiplyScalar(o).applyQuaternion(e),s:o,i:s})));for(let{v:r,s,i:o}of i.sort((a,l)=>a.v.z-l.v.z)){let a=90+r.x*64,l=90-r.y*64;n.globalAlpha=s>0?1:.45,n.strokeStyle=n.fillStyle=["#e95b4b","#24a77a","#3887dc"][o],n.lineWidth=4,n.beginPath(),n.moveTo(90,90),n.lineTo(a,l),n.stroke(),n.beginPath(),n.arc(a,l,s>0?18:8,0,7),n.fill(),s>0&&(n.fillStyle="white",n.font="bold 21px Arial",n.textAlign="center",n.fillText("XYZ"[o],a,l+7))}}function Bn(){let n=innerWidth/innerHeight,e=Ku(ue,n),t=ue.d*e;Gu.fov=It.radToDeg(2*Math.atan(e)),Pt=ue.flat?P0:Gu,Object.assign(P0,{left:-t*n,right:t*n,top:t,bottom:-t}),Gu.aspect=n,Pt.position.setFromSphericalCoords(ue.d,Math.PI/2-ue.pitch,ue.yaw).add(ue.target),Pt.lookAt(ue.target),Pt.updateProjectionMatrix(),Pt.updateMatrixWorld(),document.querySelector("#lens").textContent=ue.flat?"Orthographic":"Perspective \xB7 "+Math.round(Do())+" mm";let i=document.getElementById("pivotMarker");if(i.hidden=!ue.pin||!document.getElementById("showPivot").checked,!i.hidden){let r=new rn().fromArray(ue.pin).project(Pt);i.hidden=Math.abs(r.z)>1,i.style.left=(r.x+1)*50+"%",i.style.top=(1-r.y)*50+"%"}for(let r of z0)r();document.querySelector("#projection").classList.toggle("on",ue.flat),rw(),ri()}function ri(){_d||(_d=!0,requestAnimationFrame(()=>{_d=!1,Lo()}))}function G0(){Mn.setPixelRatio(Math.min(2,devicePixelRatio)),Mn.setSize(innerWidth,innerHeight,!1),Bn()}window.addEventListener("resize",G0);G0();function Cd(n,e){Ro.setFromCamera({x:n/innerWidth*2-1,y:1-e/innerHeight*2},Pt);let t=Ro.ray.direction,i=Pt.matrixWorldInverse.elements,r=-(i[2]*t.x+i[6]*t.y+i[10]*t.z);return Ro.near=Pt.near/r,Ro.far=Pt.far/r,Ro}function Ya(n,e){return Cd(n,e).ray.intersectPlane(new mn().setFromNormalAndCoplanarPoint(Pt.getWorldDirection(new rn),ue.target),new rn)}function ja(n,e,t,i,r){let s=Ya(n,e);ue.d=It.clamp(ue.d*r,.45,400),Bn(),ue.target.add(s.sub(Ya(t,i))),Bn()}function Qu(n,e){let t=Yu.target||qu.target||Fn;return t?Cd(n,e).intersectObject(t,!1)[0]?.point:Ya(n,e)}function Ht(){return 2*ue.d*Ku(ue,innerWidth/innerHeight)/innerHeight}function W0(n,e){let t=new rn,i=Ht();return n.map(r=>{let{p:s}=r,o=new Float64Array(s.length),a=1/0,l=1/0,c=-1/0,u=-1/0;for(let h=0;h<s.length;h+=4){t.fromArray(s,h).applyMatrix4(Pt.matrixWorldInverse);let f=-t.z,p=e+s[h+3]/i*(ue.flat?1:ue.d/Math.max(.01,f));t.applyMatrix4(Pt.projectionMatrix);let g=(t.x+1)*innerWidth/2,x=(1-t.y)*innerHeight/2;o[h]=g,o[h+1]=x,o[h+2]=f,o[h+3]=p,a=Math.min(a,g-p),c=Math.max(c,g+p),l=Math.min(l,x-p),u=Math.max(u,x+p)}return{stroke:r,screen:o,left:a,right:c,top:l,bottom:u}})}function Qa(n,e=!1,t=!1){let i=W0(n,8),r=Ht();return(s,o)=>{let a,l=1/0,c=1/0;for(let{stroke:u,screen:h,left:f,right:p,top:g,bottom:x}of i)if(!(s<f||s>p||o<g||o>x))for(let m=4;m<h.length;m+=4){let d=h[m-4],_=h[m-3],b=h[m]-d,M=h[m+1]-_,y=It.clamp(((s-d)*b+(o-_)*M)/(b*b+M*M||1),0,1),v=d+b*y,w=_+M*y,T=It.lerp(h[m-2],h[m+2],y),A=Math.hypot(v-s,w-o)-It.lerp(h[m-1],h[m+3],y);if(!(T<Pt.near||T>Pt.far||A>0||A>l+.1||Math.abs(A-l)<.1&&T>c)){if((Fn||qu.target||Yu.target)&&!e){let S=Qu(v,w);if(S&&-S.applyMatrix4(Pt.matrixWorldInverse).z+r*2<T)continue}if(a=u,t){let S=ue.flat?y:y*h[m-2]/((1-y)*h[m+2]+y*h[m-2]);a=t==="sample"?{stroke:u,color:"#"+gs(u)(m/4-1,S).getHexString()}:new rn().fromArray(u.p,m-4).lerp(new rn().fromArray(u.p,m),S)}l=A,c=T}}return a}}function X0(n,e,t){let i=Qa(n,!0,!0)(e,t);if(i)return i;if(!hr.visible)return null;let r=Cd(e,t).ray.intersectPlane(new mn(D0,1.38),new rn);return r&&Math.max(Math.abs(r.x),Math.abs(r.z))<=40?r:null}function q0(n){if(!n.length)return!1;let e=new lt,t=new rn,i=0;for(let{p:o}of n)for(let a=0;a<o.length;a+=4)e.expandByPoint(t.fromArray(o,a)),i=Math.max(i,o[a+3]);let r=e.expandByScalar(i).getBoundingSphere(new Dn),s=Ku(ue,innerWidth/innerHeight)*Math.min(1,innerWidth/innerHeight);return ue.target.copy(r.center),delete ue.pin,ue.d=It.clamp(r.radius*1.12/(ue.flat?s:Math.sin(Math.atan(s))),.45,400),Bn(),!0}function Y0(n,e,t){let i=Ht()*2,r=Fn||qu.target||Yu.target?(s,o,a)=>{let l=Qu(s,o);return l&&-l.applyMatrix4(Pt.matrixWorldInverse).z+i<a}:null;return b0(W0(n,0),{radius:e,vacuum:t,shield:r,flat:ue.flat,near:Pt.near,far:Pt.far})}function eh(n,e){return{kind:n,center:ue.target.toArray(),q:Pt.quaternion.toArray(),w:Ht()*innerWidth*.76,h:Ht()*innerHeight*.72,points:e}}function Z0(){return Fn.geometry.computeBoundingBox(),Fn.geometry.boundingBox.getCenter(new rn)}function J0(n){Fn.matrixAutoUpdate=!1,Fn.matrix.copy(n),Fn.matrixWorldNeedsUpdate=!0,ri()}function Gi(n,e=null){if(Fn&&(Jn.remove(Fn),Fn.traverse(a=>{a.geometry.dispose(),a.material.dispose()}),Fn=null),ri(),!n)return;let t=vd(n),i=e||Array.from({length:t.attributes.position.count},()=>1);t.setAttribute("progress",new xt(i,1));let r=n.matrix?n.segments:n.kind==="Sphere"?24:n.kind==="Plane"?Math.max(4,Math.round(12*n.w/n.h)):12,s=n.kind==="Cube"?n.segments:12,o=new xn({transparent:!0,side:zt,depthWrite:!1,uniforms:{scale:{value:new Je(r,s)}},vertexShader:"attribute float progress;varying float start;varying vec2 v;void main(){start=progress;v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float start;varying vec2 v;uniform vec2 scale;
 void main(){vec2 t=v*scale; vec2 grid=abs(fract(t-.5)-.5)/max(fwidth(t),vec2(.0001));
 float l=1.-smoothstep(.0,1.,min(grid.x,grid.y));
 vec2 e=min(v,1.-v)/max(fwidth(v),vec2(.00001));
 float edge=1.-smoothstep(.4,1.8,min(e.x,e.y));
 gl_FragColor=start<max(.012,2.*fwidth(start))?vec4(1.,.38,.05,.97):vec4(.15,.61,.8,.085+.19*l+.45*edge);}`});Fn=new pt(t,o),Fn.updateMatrixWorld(),Jn.add(Fn)}var L0,qa=new er;for(let n=0;n<3;n++){let e=new rn().setComponent(n,1);qa.add(new ya(e,new rn,1,[15293259,2402170,3704796][n]))}function $0(n){clearTimeout(L0),qa.children.forEach((e,t)=>{e.visible=!!(n&1<<t)}),qa.scale.setScalar(Ht()*135),Jn.add(qa),ri(),L0=setTimeout(()=>{Jn.remove(qa),ri()},1200)}function K0(n){let e=Pt.clone(),t=innerWidth/innerHeight,i=new Ti,r=Vu(i,()=>{}),o=bs&&!Zn&&!Xu?bs.geometry:Zu(_s(n)),a=new pt(o,zr),l=n.environment||ki,c=Hi(),u=Xa.load(l.background==="Photo"?l.backdrop:null);i.add(a);let h=ku(i,()=>{}),f=(n.models||[]).filter(d=>d.mode!=="hidden"),p=(n.images||[]).filter(d=>d.mode==="trace"||d.mode==="view"),g=!1,x=!1;async function m(d,{background:_,color:b,include:M},y){let v=M&&p.length+f.length>0;if(v!==g&&(h.sync(v?f:[],-2),r.sync(v?p:[],-2),g=v),v&&await r.ready(),await u,x)return;let{width:w,height:T}=d,A=d.getContext("2d");if(!A)throw Error("Canvas unavailable. Choose a lower resolution.");let S=Math.max(w,T*t),E=S/t,R=(S-w)/2,C=(E-T)/2;if(A.clearRect(0,0,w,T),_==="studio"){A.save(),A.translate(S*.48-R,E*.38-C),A.scale(S*.52*Math.SQRT2,E*.62*Math.SQRT2);let J=A.createRadialGradient(0,0,0,0,0,1);J.addColorStop(0,"#fbfcfd"),J.addColorStop(.68,"#edf2f5"),J.addColorStop(1,"#e0e8ef"),A.fillStyle=J,A.fillRect(-2,-2,4,4),A.restore()}else _==="solid"&&(A.fillStyle=b,A.fillRect(0,0,w,T));let P=l.render&&_!=="transparent"?Math.min(Math.floor(Math.min(Ot.width,Ot.height)/4),(l.blur?25:0)+(l.pixels?Math.ceil(l.block*S/innerWidth/2)+1:0)):0,U=Math.min(Ot.width-2*P,1536),B=Math.min(Ot.height-2*P,1536);if(!U||!B)throw Error("Reopen the drawing and try again.");let z=Math.ceil(w/U)*Math.ceil(T/B),O=0;for(let J=0;J<T;J+=B)for(let ee=0;ee<w;ee+=U){let V=Math.min(U,w-ee),te=Math.min(B,T-J),de=Mn.getPixelRatio();if(Ot.width<V||Ot.height<te||Mn.getContext().isContextLost())throw Error("Display changed. Reopen Export image and try again.");let me=R+ee-P,re=C+J-P,W=V+2*P,G=te+2*P;e.setViewOffset(S,E,me,re,W,G);let $=Mn.getViewport(new Rt);try{Mn.setViewport(0,0,W/de,G/de),Xa.draw(i,e,l,c,W,G,{background:_,color:b,x:me,y:re,fw:S,fh:E}),A.drawImage(Ot,P,Ot.height-te-P,V,te,ee,J,V,te)}finally{Mn.setViewport($),Lo()}y&&++O<z&&await y(O/z)}}return{draw:m,aspect:t,hasInk:o.index.count>0,planes:p.length+f.length,flat:e.isOrthographicCamera,dispose(){x=!0,r.sync(),h.sync(),bs?.geometry!==o&&o.dispose(),Xa.load(null),Xa.release()}}}function j0(n,e,{mode:t,radius:i,inner:r,strength:s}){let o=Wu.memory,a=Io+n.byteLength-o.buffer.byteLength;a>0&&o.grow(Math.ceil(a/65536));let l=new Float64Array(o.buffer,Io,n.length);l.set(n);let c=!1;for(let[u,h,f,p]of e)Wu.deform(Io,n.length/3,t,u,h,f,p,i,r,s)&&(c=!0);return c&&n.set(l),c}var Ge=n=>document.getElementById(n),Q0=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.onclick=e,t};function sw(n,e){if(n.brush)return n.brush;let t=Math.max(1,Math.min(100,Math.round(2*n.p[3]/e)));return{...Xn,color:n.color,width:t,pressure:"Off"}}function ow(n,e,t){if(!Object.keys(t).some(s=>e[s]!==t[s]))return n;if(!n.brush&&Object.keys(t).every(s=>s==="color"))return{...n,color:t.color};let i={...e,...t},r={...n,brush:i,color:i.color,normal:n.normal||[0,0,1]};if(i.width!==e.width){let s=i.width/e.width;r.p=n.p.slice();for(let o=3;o<r.p.length;o+=4)r.p[o]*=s}return r}function ex({selected:n,ink:e,presets:t=[],exit:i}){let r=Ge("stylePanel"),s=Ht(),o=new Map(e.map(C=>[C,sw(C,s)])),a={},l=[],c=[];Ge("restyleWheel").open=!1;let u=dl(Ge("selectedWheel"),(C,P)=>{P?T({color:C}):(Ge("inkHex").value=C,Ge("inkColor").value=C,y({color:C}))}),h=n,f={},p=null,g=0,x=!1,m=!1,d=(C,P)=>P==="group"?C.group:o.get(C)[P];function _(C){if(C in f)return f[C];let P=d(h.values().next().value,C);for(let U of h)if(d(U,C)!==P)return null;return P}function b(C){let P=new Map;for(let U of h){let B=ow(U,o.get(U),C);B!==U&&P.set(U,B)}return P}function M(){if(g=0,m)return bn(e,h);if(x)return bn(e);let C=b(p||f);bn(e.map(P=>C.get(P)||P))}function y(C){p={...f,...C},g||(g=requestAnimationFrame(M))}function v(){p=null,Ge("styleCount").textContent=h.size+(h.size===1?" stroke":" strokes"),Ge("styleUndo").disabled=!l.length,Ge("styleRedo").disabled=!c.length;let C=Object.keys(f).length>0;Ge("styleApply").disabled=!C&&h===n;for(let z of Ge("styleMatch").children)z.disabled=C||h.size===e.length;Ge("matchHint").textContent=C?"Undo style changes to expand the selection.":h.size===e.length?"All visible ink selected.":"Matches visible strokes across groups.";let P=_("color"),U=_("material"),B=_("profile");Ge("inkHex").value=P?.toUpperCase()||"",Ge("inkHex").placeholder="Mixed",Ge("inkColor").value=P||o.get(h.values().next().value).color,u(Ge("inkColor").value),Ge("styleProfile").textContent=B||"Mixed",Ge("styleMaterial").textContent=U||"Mixed";for(let[z,O]of[["inkProfiles",B],["inkMaterials",U],["inkSwatches",P]])for(let J of Ge(z).children){let ee=J.value===O;J.classList.toggle("on",ee),J.setAttribute("aria-pressed",String(ee))}for(let[z,{slider:O,number:J}]of Object.entries(a)){let ee=_(z);O.value=ee??o.get(h.values().next().value)[z],J.value=ee??"",J.placeholder="Mix",O.setAttribute("aria-valuetext",ee===null?"Mixed":String(ee))}Ge("inkGlow").hidden=U!=="Glow",Ge("inkPatternRow").hidden=!["Shaded","Shadeless"].includes(U),Ge("inkPattern").value=_("pattern")||"",Ge("inkPreset").value="",g||(g=requestAnimationFrame(M))}function w(C,P=h){l.push({targets:h,patch:f}),l.length>60&&l.shift(),c.length=0,f=C,h=P,v()}function T(C){let P={...f,...C};for(let U of Object.keys(C)){let B=!0;for(let z of h)if(d(z,U)!==C[U]){B=!1;break}B&&delete P[U]}if(Object.keys(C).every(U=>f[U]===P[U]))return v();w(P)}function A(C){let P=C?c:l;if(!P.length)return;let U=P.pop();(C?l:c).push({targets:h,patch:f}),h=U.targets,f=U.patch,v()}for(let C of Ge("styleMatch").children)C.onclick=()=>{let P=C.dataset.match,U=new Set([...h].map(z=>d(z,P))),B=new Set(e.filter(z=>U.has(d(z,P))));B.size>h.size?w({},B):Ge("matchHint").textContent="No additional matches."};function S(C,P,U){let B=document.createElement("div"),z=document.createElement("input"),O=document.createElement("input");B.className="brushRange",B.textContent=U,z.type="range",O.type="number",O.inputMode="numeric";for(let J of[z,O]){let[ee,V]=Ca[P];J.min=ee,J.max=V,J.setAttribute("aria-label","Selected "+P+(J===O?" value":""))}z.oninput=()=>{O.value=z.value,z.setAttribute("aria-valuetext",z.value),y({[P]:+z.value})},z.onchange=()=>T({[P]:+z.value}),z.onpointercancel=v,O.onchange=()=>O.value&&O.validity.valid?T({[P]:+O.value}):v(),O.onkeydown=J=>{J.key==="Enter"&&O.blur()},a[P]={slider:z,number:O},B.append(z,O),Ge(C).append(B)}Ge("styleRanges").replaceChildren(),Ge("inkGlow").replaceChildren(),S("styleRanges","width","Width \xB7 px"),S("styleRanges","opacity","Opacity %"),S("inkGlow","glow","Glow %");for(let[C,P,U]of[["inkProfiles","profile",lr],["inkMaterials","material",ps]])Ge(C).replaceChildren(...U.map((B,z)=>{let O=Q0(B,()=>T({[P]:B}));return O.value=B,P==="profile"&&O.prepend(Ge("profiles").children[z].querySelector("svg").cloneNode(!0)),O}));Ge("inkSwatches").replaceChildren(...[...Ge("colors").children].map(C=>{let P=C.title,U=Q0("",()=>T({color:P})),B=document.createElement("i");return U.title=U.value=P,B.style.background=P,U.append(B),U})),Ge("inkColor").oninput=C=>{y({color:C.target.value}),Ge("inkHex").value=C.target.value},Ge("inkColor").onchange=C=>T({color:C.target.value}),Ge("inkHex").onchange=C=>{let P=C.target.value.trim().replace(/^#/,"").toLowerCase();/^[a-f0-9]{6}$/.test(P)?T({color:"#"+P}):v()},Ge("inkHex").onkeydown=C=>{C.key==="Enter"&&C.target.blur()},Ge("inkPattern").replaceChildren(new Option("Mixed",""),...ms.map(C=>new Option(C,C))),Ge("inkPattern").options[0].disabled=!0,Ge("inkPattern").onchange=C=>T({pattern:C.target.value}),Ge("inkPresetRow").hidden=!t.length,Ge("inkPreset").replaceChildren(new Option("Apply preset\u2026",""),...t.map((C,P)=>new Option(C.name,P))),Ge("inkPreset").onchange=C=>{let P=t[C.target.value];if(!P)return;let{pressure:U,response:B,...z}=P.brush;T(z)};function E(C){cancelAnimationFrame(g);for(let U of r.querySelectorAll("button,input,select"))U.onclick=U.oninput=U.onchange=U.onkeydown=U.oncontextmenu=null,U.onpointercancel=U.onpointerdown=U.onlostpointercapture=null;Ge("selectedWheel").replaceWith(Ge("selectedWheel").cloneNode(!1)),r.hidden=!0,Ge("editor").classList.remove("restyling");let P=C?b(f):new Map;i(P,C?new Set([...h].map(U=>P.get(U)||U)):n)}Ge("styleUndo").onclick=()=>A(!1),Ge("styleRedo").onclick=()=>A(!0),Ge("styleApply").onclick=()=>E(!0),Ge("styleCancel").onclick=()=>E(!1);function R(C,P){let U=Ge(C);function B(z){U.classList.toggle("on",z),P(z),g||(g=requestAnimationFrame(M))}U.classList.remove("on"),U.oncontextmenu=z=>z.preventDefault(),U.onpointerdown=z=>{U.setPointerCapture(z.pointerId),B(!0)},U.onlostpointercapture=()=>B(!1)}return R("styleCompare",C=>x=C),R("styleLocate",C=>m=C),r.hidden=!1,Ge("editor").classList.add("restyling"),Ge("styleBody").scrollTop=0,v(),{styling:!0,step:A,cancel:()=>E(!1)}}var dt=n=>document.getElementById(n),aw=["Push","Pinch","Comb"],Rd=["Size","Range","Strength"];function tx(){let n=+dt("liqSize").value/2;return{mode:aw.indexOf(dt("liqMode").value),radius:n,inner:n*dt("liqRange").value/100,strength:dt("liqStrength").value/100}}function lw(n,e,t,i){let r=tx(),s=si(),o=new D,a=new D(1,0,0).applyQuaternion(s.quaternion),l=new D(0,1,0).applyQuaternion(s.quaternion),c=Ht();function u(_){let b=[],M=1/0,y=1/0,v=-1/0,w=-1/0,T=_.p;for(let A=0;A<T.length;A+=4){o.fromArray(T,A).applyMatrix4(s.matrixWorldInverse);let S=-o.z;o.applyMatrix4(s.projectionMatrix);let E=(o.x+1)*innerWidth/2,R=(1-o.y)*innerHeight/2,C=S>=s.near&&S<=s.far?c*(ue.flat?1:S/ue.d):0;b.push(E,R,C),C&&(M=Math.min(M,E),v=Math.max(v,E),y=Math.min(y,R),w=Math.max(w,R))}return{line:_,coords:new Float64Array(b),left:M,top:y,right:v,bottom:w}}function h(_){if(r.mode===2||e<=0)return _;let{coords:b,line:M}=_,{p:y,flow:v}=M,w=Math.max(8,r.radius*.4),T,A=0;for(let S=3,E=4;S<b.length;S+=3,E+=4){let R=Math.hypot(b[S]-b[S-3],b[S+1]-b[S-2]),C=b[S+2]&&b[S-1]?Math.min(64,Math.ceil(R/w),e-A+1):1;C>1&&!T&&(T={...M,p:y.slice(0,E)},M.tone&&(T.tone=M.tone.slice(0,E/4)),v&&(T.flow=v.slice(0,E/4)));for(let P=1;P<C;P++){let U=P/C,B=U*b[S-1]/((1-U)*b[S+2]+U*b[S-1]);for(let z=0;z<4;z++)T.p.push(y[E+z-4]*(1-B)+y[E+z]*B);M.tone&&T.tone.push(M.tone[E/4-1]*(1-B)+M.tone[E/4]*B),v&&T.flow.push(v[E/4-1]*(1-B)+v[E/4]*B),A++}T&&(T.p.push(y[E],y[E+1],y[E+2],y[E+3]),M.tone&&T.tone.push(M.tone[E/4]),v&&T.flow.push(v[E/4]))}return T?{...u(T),added:A}:_}let f=n.map(u),p=n.slice(),g=[],x=!1;function m(_,b){let M=Math.hypot(_-t,b-i);if(M<.35)return;let y=Math.ceil(M/Math.min(6,r.radius*.18)),v=(_-t)/y,w=(b-i)/y;for(let T=0;T<y;T++)g.push([t+(T+.5)*v,i+(T+.5)*w,v,w]);t=_,i=b}function d(){if(!g.length||!r.strength)return!1;let _=!1,b=1/0,M=1/0,y=-1/0,v=-1/0;for(let[w,T]of g)b=Math.min(b,w-r.radius),y=Math.max(y,w+r.radius),M=Math.min(M,T-r.radius),v=Math.max(v,T+r.radius);for(let w=0;w<f.length;w++){let T=f[w];if(T.left>y||T.right<b||T.top>v||T.bottom<M)continue;T.base||(T=h(T),T.base=T.coords.slice());let{coords:A,base:S,line:E}=T;if(j0(A,g,r)){T.edited||(e-=T.added||0,T.edited={...E,p:E.p.slice()},f[w]=T,p[w]=T.edited);for(let R=0,C=0;R<A.length;R+=3,C+=4){let P=A[R+2];if(!P)continue;let U=(A[R]-S[R])*P,B=(S[R+1]-A[R+1])*P;o.fromArray(E.p,C).addScaledVector(a,U).addScaledVector(l,B).toArray(T.edited.p,C)}T.left=Math.min(T.left,b),T.right=Math.max(T.right,y),T.top=Math.min(T.top,M),T.bottom=Math.max(T.bottom,v),_=x=!0}}return g.length=0,_}return{move:m,flush:d,next:p,get changed(){return x}}}function nx({selected:n,ink:e,total:t,controls:i,exit:r}){let s=[...n],o=e.filter(R=>!n.has(R)),a=dt("liqPanel"),l=dt("liqCursor"),c=dt("liqMode"),u=s,h=null,f=!1,p=!1,g=[],x=[],m=3e5-t+s.reduce((R,C)=>R+C.p.length/4,0),d=["Drag to move nearby points.","Pull points toward the brush center.","Rub over uneven lines to smooth them."];dt("editor").classList.add("liquifying"),dt("liqActions").hidden=!1,dt("liqCount").textContent=s.length+" selected";function _(R,C){l.style.left=R+"px",l.style.top=C+"px",l.hidden=p||f}function b(){l.hidden=!0}function M(){let{radius:R,inner:C,mode:P}=tx();l.style.width=l.style.height=2*R+"px",dt("liqCore").style.width=dt("liqCore").style.height=2*C+"px",l.dataset.mode=c.value,dt("liqHint").textContent=d[P];for(let U of Rd)dt("liq"+U+"Out").textContent=dt("liq"+U).value+(U==="Size"?" px":"%")}function y(){b(),dt("undo").disabled=!g.length||f,dt("redo").disabled=!x.length||f,dt("liqReset").disabled=dt("liqCompare").disabled=u===s,dt("liqApply").disabled=f,dt("liqCompare").classList.toggle("on",f),dt("liqSwitch").textContent=p?"Liquify":"Transform",a.hidden=p,i.show(p?u.length:0,p&&!f?u:null),p?(Vi([]),bn(o,new Set(f?s:u))):Vi(f?s:u)}function v(R){g.push(u),g.length>60&&g.shift(),x.length=0,u=R,y()}function w(R){if(f||h)return;let C=R?x:g;C.length&&((R?g:x).push(u),u=C.pop(),y())}function T(){b(),(h||f)&&(h=null,f=!1,y())}function A(R){i.cancel(),T(),dt("editor").classList.remove("liquifying"),a.hidden=dt("liqActions").hidden=!0,Vi([]);for(let C of["liqGrip","liqCompare","liqSwitch","liqReset","liqCancel","liqApply",...Rd.map(P=>"liq"+P),"liqMode"]){let P=dt(C);P.onclick=P.oninput=P.onpointerdown=P.onpointermove=P.onpointerup=P.onpointercancel=P.onlostpointercapture=P.onkeydown=P.onkeyup=P.onblur=null}r(R&&u!==s?new Map(s.map((C,P)=>[C,u[P]])):null,R)}c.oninput=M;let S=dt("liqGrip");S.onpointerdown=R=>{S.setPointerCapture(R.pointerId);let C=c.selectedIndex;S.onpointermove=P=>{S.hasPointerCapture(P.pointerId)&&(c.selectedIndex=Math.min(2,Math.max(0,C+Math.round((P.clientY-R.clientY)/30))),M())}};for(let R of Rd){let C=dt("liq"+R);C.oninput=()=>{M(),_(innerWidth/2,innerHeight/2)},C.onpointerup=C.onpointercancel=C.onblur=b}dt("liqReset").onclick=()=>{u!==s&&v(s)},dt("liqSwitch").onclick=()=>{p=!p,p||bn(o),y()};let E=dt("liqCompare");return E.onpointerdown=R=>{E.setPointerCapture(R.pointerId),f=!0,y()},E.onpointerup=E.onpointercancel=E.onlostpointercapture=E.onblur=()=>{f&&(f=!1,y())},E.onkeydown=R=>{(R.key===" "||R.key==="Enter")&&(R.preventDefault(),f=!0,y())},E.onkeyup=E.onblur,dt("liqApply").onclick=()=>A(!0),dt("liqCancel").onclick=()=>A(!1),bn(o),M(),y(),{liquid:!0,step:w,hide:b,abort:T,cancel:()=>A(!1),apply:()=>A(!0),get solid(){return p||f},selection:()=>p&&!f?new Set(u):null,transformed:R=>v(u.map(C=>R.get(C)||C)),cursorAt:_,begin(R,C){let P=m-u.reduce((U,B)=>U+B.p.length/4,0);h=lw(u,P,R,C),_(R,C)},move(R,C){_(R,C),h.move(R,C)},preview(){h?.flush()&&Vi(h.next)},finish(){h.flush();let R=h.changed?h.next:null;h=null,b(),R&&v(R)}}}var sn=Uint8Array,oi=Uint16Array,Ud=Int32Array,Nd=new sn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),Fd=new sn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),ix=new sn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),hx=function(n,e){for(var t=new oi(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Ud(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},fx=hx(Nd,2),cw=fx.b,Pd=fx.r;cw[28]=258,Pd[258]=28;var dx=hx(Fd,0),OI=dx.b,rx=dx.r,Ld=new oi(32768);for(mt=0;mt<32768;++mt)fr=(mt&43690)>>1|(mt&21845)<<1,fr=(fr&52428)>>2|(fr&13107)<<2,fr=(fr&61680)>>4|(fr&3855)<<4,Ld[mt]=((fr&65280)>>8|(fr&255)<<8)>>1;var fr,mt,nl=(function(n,e,t){for(var i=n.length,r=0,s=new oi(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new oi(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new oi(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],h=o[n[r]-1]++<<u,f=h|(1<<u)-1;h<=f;++h)a[Ld[h]>>l]=c}else for(a=new oi(i),r=0;r<i;++r)n[r]&&(a[r]=Ld[o[n[r]-1]++]>>15-n[r]);return a}),ws=new sn(288);for(mt=0;mt<144;++mt)ws[mt]=8;var mt;for(mt=144;mt<256;++mt)ws[mt]=9;var mt;for(mt=256;mt<280;++mt)ws[mt]=7;var mt;for(mt=280;mt<288;++mt)ws[mt]=8;var mt,nh=new sn(32);for(mt=0;mt<32;++mt)nh[mt]=5;var mt,uw=nl(ws,9,0);var hw=nl(nh,5,0);var px=function(n){return(n+7)/8|0},mx=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new sn(n.subarray(e,t))};var fw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],yi=function(n,e,t){var i=new Error(e||fw[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,yi),!t)throw i;return i};var dr=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},el=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Id=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(!r)return{t:xx,l:0};if(r==1){var o=new sn(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(y,v){return y.f-v.f}),t.push({s:-1,f:25001});var a=t[0],l=t[1],c=0,u=1,h=2;for(t[0]={s:-1,f:a.f+l.f,l:a,r:l};u!=r-1;)a=t[t[c].f<t[h].f?c++:h++],l=t[c!=u&&t[c].f<t[h].f?c++:h++],t[u++]={s:-1,f:a.f+l.f,l:a,r:l};for(var f=s[0].s,i=1;i<r;++i)s[i].s>f&&(f=s[i].s);var p=new oi(f+1),g=Dd(t[u-1],p,0);if(g>e){var i=0,x=0,m=g-e,d=1<<m;for(s.sort(function(v,w){return p[w.s]-p[v.s]||v.f-w.f});i<r;++i){var _=s[i].s;if(p[_]>e)x+=d-(1<<g-p[_]),p[_]=e;else break}for(x>>=m;x>0;){var b=s[i].s;p[b]<e?x-=1<<e-p[b]++-1:++i}for(;i>=0&&x;--i){var M=s[i].s;p[M]==e&&(--p[M],++x)}g=e}return{t:new sn(p),l:g}},Dd=function(n,e,t){return n.s==-1?Math.max(Dd(n.l,e,t+1),Dd(n.r,e,t+1)):e[n.s]=t},sx=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new oi(++e),i=0,r=n[0],s=1,o=function(l){t[i++]=l},a=1;a<=e;++a)if(n[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:t.subarray(0,i),n:e}},tl=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},gx=function(n,e,t){var i=t.length,r=px(e+2);n[r]=i&255,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},ox=function(n,e,t,i,r,s,o,a,l,c,u){dr(e,u++,t),++r[256];for(var h=Id(r,15),f=h.t,p=h.l,g=Id(s,15),x=g.t,m=g.l,d=sx(f),_=d.c,b=d.n,M=sx(x),y=M.c,v=M.n,w=new oi(19),T=0;T<_.length;++T)++w[_[T]&31];for(var T=0;T<y.length;++T)++w[y[T]&31];for(var A=Id(w,7),S=A.t,E=A.l,R=19;R>4&&!S[ix[R-1]];--R);var C=c+5<<3,P=tl(r,ws)+tl(s,nh)+o,U=tl(r,f)+tl(s,x)+o+14+3*R+tl(w,S)+2*w[16]+3*w[17]+7*w[18];if(l>=0&&C<=P&&C<=U)return gx(e,u,n.subarray(l,l+c));var B,z,O,J;if(dr(e,u,1+(U<P)),u+=2,U<P){B=nl(f,p,0),z=f,O=nl(x,m,0),J=x;var ee=nl(S,E,0);dr(e,u,b-257),dr(e,u+5,v-1),dr(e,u+10,R-4),u+=14;for(var T=0;T<R;++T)dr(e,u+3*T,S[ix[T]]);u+=3*R;for(var V=[_,y],te=0;te<2;++te)for(var de=V[te],T=0;T<de.length;++T){var me=de[T]&31;dr(e,u,ee[me]),u+=S[me],me>15&&(dr(e,u,de[T]>>5&127),u+=de[T]>>12)}}else B=uw,z=ws,O=hw,J=nh;for(var T=0;T<a;++T){var re=i[T];if(re>255){var me=re>>18&31;el(e,u,B[me+257]),u+=z[me+257],me>7&&(dr(e,u,re>>23&31),u+=Nd[me]);var W=re&31;el(e,u,O[W]),u+=J[W],W>3&&(el(e,u,re>>5&8191),u+=Fd[W])}else el(e,u,B[re]),u+=z[re]}return el(e,u,B[256]),u+z[256]},dw=new Ud([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),xx=new sn(0),pw=function(n,e,t,i,r,s){var o=s.z||n.length,a=new sn(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,u=(s.r||0)&7;if(e){u&&(l[0]=s.r>>3);for(var h=dw[e-1],f=h>>13,p=h&8191,g=(1<<t)-1,x=s.p||new oi(32768),m=s.h||new oi(g+1),d=Math.ceil(t/3),_=2*d,b=function(qe){return(n[qe]^n[qe+1]<<d^n[qe+2]<<_)&g},M=new Ud(25e3),y=new oi(288),v=new oi(32),w=0,T=0,A=s.i||0,S=0,E=s.w||0,R=0;A+2<o;++A){var C=b(A),P=A&32767,U=m[C];if(x[P]=U,m[C]=P,E<=A){var B=o-A;if((w>7e3||S>24576)&&(B>423||!c)){u=ox(n,l,0,M,y,v,T,S,R,A-R,u),S=w=T=0,R=A;for(var z=0;z<286;++z)y[z]=0;for(var z=0;z<30;++z)v[z]=0}var O=2,J=0,ee=p,V=P-U&32767;if(B>2&&C==b(A-V))for(var te=Math.min(f,B)-1,de=Math.min(32767,A),me=Math.min(258,B);V<=de&&--ee&&P!=U;){if(n[A+O]==n[A+O-V]){for(var re=0;re<me&&n[A+re]==n[A+re-V];++re);if(re>O){if(O=re,J=V,re>te)break;for(var W=Math.min(V,re-2),G=0,z=0;z<W;++z){var $=A-V+z&32767,K=x[$],oe=$-K&32767;oe>G&&(G=oe,U=$)}}}P=U,U=x[P],V+=P-U&32767}if(J){M[S++]=268435456|Pd[O]<<18|rx[J];var Fe=Pd[O]&31,it=rx[J]&31;T+=Nd[Fe]+Fd[it],++y[257+Fe],++v[it],E=A+O,++w}else M[S++]=n[A],++y[n[A]]}}for(A=Math.max(A,E);A<o;++A)M[S++]=n[A],++y[n[A]];u=ox(n,l,c,M,y,v,T,S,R,A-R,u),c||(s.r=u&7|l[u/8|0]<<3,u-=7,s.h=m,s.p=x,s.i=A,s.w=E)}else{for(var A=s.w||0;A<o+c;A+=65535){var F=A+65535;F>=o&&(l[u/8|0]=c,F=o),u=gx(l,u+1,n.subarray(A,F))}s.i=o}return mx(a,0,i+px(u)+r)},mw=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),gw=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=mw[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var xw=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new sn(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return pw(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},yw=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Yt=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};var vw=(function(){function n(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new sn(98304),this.o.dictionary){var i=this.o.dictionary.subarray(-32768);this.b.set(i,32768-i.length),this.s.i=32768-i.length}}return n.prototype.p=function(e,t){this.ondata(xw(e,this.o,0,0,this.s),t)},n.prototype.push=function(e,t){this.ondata||yi(5),this.s.l&&yi(4);var i=e.length+this.s.z;if(i>this.b.length){if(i>2*this.b.length-32768){var r=new sn(i&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2)},n.prototype.flush=function(){this.ondata||yi(5),this.s.l&&yi(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},n})();var ax=typeof TextEncoder<"u"&&new TextEncoder,_w=typeof TextDecoder<"u"&&new TextDecoder,Mw=0;try{_w.decode(xx,{stream:!0}),Mw=1}catch{}function lx(n,e){if(e){for(var t=new sn(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(ax)return ax.encode(n);for(var r=n.length,s=new sn(n.length+(n.length>>1)),o=0,a=function(u){s[o++]=u},i=0;i<r;++i){if(o+5>s.length){var l=new sn(o+8+(r-i<<1));l.set(s),s=l}var c=n.charCodeAt(i);c<128||e?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|n.charCodeAt(++i)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return mx(s,0,o)}var bw=function(n){return n==1?3:n<6?2:n==9?1:0};var th=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&yi(9),e+=i+4}return e},cx=function(n,e,t,i,r,s,o,a){var l=i.length,c=t.extra,u=a&&a.length,h=th(c);Yt(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(s<0&&8),n[e++]=r&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var f=new Date(t.mtime==null?Date.now():t.mtime),p=f.getFullYear()-1980;if((p<0||p>119)&&yi(10),Yt(n,e,p<<25|f.getMonth()+1<<21|f.getDate()<<16|f.getHours()<<11|f.getMinutes()<<5|f.getSeconds()>>1),e+=4,s!=-1&&(Yt(n,e,t.crc),Yt(n,e+4,s<0?-s-2:s),Yt(n,e+8,t.size)),Yt(n,e+12,l),Yt(n,e+14,h),e+=16,o!=null&&(Yt(n,e,u),Yt(n,e+6,t.attrs),Yt(n,e+10,o),e+=14),n.set(i,e),e+=l,h)for(var g in c){var x=c[g],m=x.length;Yt(n,e,+g),Yt(n,e+2,m),n.set(x,e+4),e+=4+m}return u&&(n.set(a,e),e+=u),e},Sw=function(n,e,t,i,r){Yt(n,e,101010256),Yt(n,e+8,t),Yt(n,e+10,t),Yt(n,e+12,i),Yt(n,e+16,r)},ux=(function(){function n(e){this.filename=e,this.c=gw(),this.size=0,this.compression=0}return n.prototype.process=function(e,t){this.ondata(null,e,t)},n.prototype.push=function(e,t){this.ondata||yi(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},n})();var Bd=(function(){function n(e,t){var i=this;t||(t={}),ux.call(this,e),this.d=new vw(t,function(r,s){i.ondata(null,r,s)}),this.compression=8,this.flag=bw(t.level)}return n.prototype.process=function(e,t){try{this.d.push(e,t)}catch(i){this.ondata(i,null,t)}},n.prototype.push=function(e,t){ux.prototype.push.call(this,e,t)},n})();var yx=(function(){function n(e){this.ondata=e,this.u=[],this.d=1}return n.prototype.add=function(e){var t=this;if(this.ondata||yi(5),this.d&2)this.ondata(yi(4+(this.d&1)*8,0,1),null,!1);else{var i=lx(e.filename),r=i.length,s=e.comment,o=s&&lx(s),a=r!=e.filename.length||o&&s.length!=o.length,l=r+th(e.extra)+30;r>65535&&this.ondata(yi(11,0,1),null,!1);var c=new sn(l);cx(c,0,e,i,a,-1);var u=[c],h=function(){for(var m=0,d=u;m<d.length;m++){var _=d[m];t.ondata(null,_,!1)}u=[]},f=this.d;this.d=0;var p=this.u.length,g=yw(e,{f:i,u:a,o,t:function(){e.terminate&&e.terminate()},r:function(){if(h(),f){var m=t.u[p+1];m?m.r():t.d=1}f=1}}),x=0;e.ondata=function(m,d,_){if(m)t.ondata(m,d,_),t.terminate();else if(x+=d.length,u.push(d),_){var b=new sn(16);Yt(b,0,134695760),Yt(b,4,e.crc),Yt(b,8,x),Yt(b,12,e.size),u.push(b),g.c=x,g.b=l+x+16,g.crc=e.crc,g.size=e.size,f&&g.r(),f=1}else f&&h()},this.u.push(g)}},n.prototype.end=function(){var e=this;if(this.d&2){this.ondata(yi(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},n.prototype.e=function(){for(var e=0,t=0,i=0,r=0,s=this.u;r<s.length;r++){var o=s[r];i+=46+o.f.length+th(o.extra)+(o.o?o.o.length:0)}for(var a=new sn(i+22),l=0,c=this.u;l<c.length;l++){var o=c[l];cx(a,e,o,o.f,o.u,-o.c-2,t,o.o),e+=46+o.f.length+th(o.extra)+(o.o?o.o.length:0),t+=o.b}Sw(a,e,this.u.length,i,t),this.ondata(null,a,!0),this.d=2},n.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var i=t[e];i.t()}this.d=2},n})();function vx(n,e,t){let i=new Map(n.groups.map(a=>[a.id,{name:a.name,parts:new Map}])),r=0,s=0,o=0;for(let a of _s(n)){let l=a.brush||Xn;if(!l.opacity||a.flow?.every(g=>!g))continue;if(l.material==="Cutout"&&!t){o++;continue}let c=i.get(a.group),u=[l.material,a.color,l.opacity,l.material==="Glow"?l.glow:0,!!a.flow].join("_");c.parts.has(u)||c.parts.set(u,[]);let h=c.parts.get(u),f=h.at(-1),p=a.p.length/4*e;(!f||f.vertices+p>64e3)&&(f={lines:[],vertices:0,brush:l,color:a.color},h.push(f)),f.lines.push(a),f.vertices+=p,r++,s+=p}return{groups:[...i.values()].filter(a=>a.parts.size),sides:e,strokes:r,skipped:o,vertices:s,triangles:2*s-4*r}}function ww(n,e,t){let{lines:i,vertices:r}=n,s=new Float32Array(r*3),o=t?new Float32Array(r*4):null,a=new(r>65535?Uint32Array:Uint16Array)((2*r-4*i.length)*3),l=0,c=0;for(let f of i){let p=f.brush||Xn,g=f.p.length/4;if(Sd(s,3*l,f.p,lr.indexOf(p.profile),f.normal||[0,0,1],e),c=wd(a,c,l,g,e),o){let x=gs(f),m;for(let d=0;d<g;d++)for(let _=0;_<e;_++,l++)_||(m=x(d)),m.toArray(o,4*l),o[4*l+3]=f.flow?.[d]??1}else l+=g*e}let u=new Mt;u.setAttribute("position",new ut(s,3)),u.setIndex(new ut(a,1)),u.computeVertexNormals();let h=u.attributes.normal.array;for(let f=0;f<h.length;f+=3)!h[f]&&!h[f+1]&&!h[f+2]&&(h[f+1]=1);return u.computeBoundingBox(),{pos:s,colors:o,normals:h,indices:a,bounds:u.boundingBox}}var Od=n=>new TextEncoder().encode(n),ih=n=>new Ne(n).convertLinearToSRGB().toArray().map(e=>+e.toFixed(7)).join(" ");function _x(n){let{brush:e,color:t}=n;return{name:e.material+"_"+t.slice(1),lit:e.material==="Shaded",glow:e.material==="Glow"?e.glow/100:0,alpha:e.opacity/100}}function Tw(){let n={asset:{version:"2.0",generator:"Arcline"},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[]},e=[],t=new Map,i=0,r;function s(a,l,c,u){let h=l==="SCALAR"?34963:34962,f=n.bufferViews.push({buffer:0,byteOffset:i,byteLength:a.byteLength,target:h})-1,p=a instanceof Float32Array?5126:a instanceof Uint16Array?5123:5125;e.push(new Blob([a])),i+=a.byteLength;let g=(4-i%4)%4;g&&(e.push(new Uint8Array(g)),i+=g);let x={bufferView:f,componentType:p,count:a.length/c,type:l};return u&&(x.min=u.min.toArray(),x.max=u.max.toArray()),n.accessors.push(x)-1}function o(a){let{name:l,lit:c,alpha:u,glow:h}=_x(a),f=u<1||!!a.lines[0].flow,p=[l,u,h,f].join("_");if(t.has(p))return t.get(p);let g={name:l,pbrMetallicRoughness:{baseColorFactor:[1,1,1,u],metallicFactor:0,roughnessFactor:.78}};f&&(g.alphaMode="BLEND"),a.brush.material==="Glow"?g.emissiveFactor=new Ne(a.color).multiplyScalar(h).toArray():c||(g.extensions={KHR_materials_unlit:{}},n.extensionsUsed=["KHR_materials_unlit"]);let x=n.materials.push(g)-1;return t.set(p,x),x}return{group(a){r=[];let l=n.meshes.push({name:a,primitives:r})-1;n.scenes[0].nodes.push(n.nodes.push({name:a,mesh:l})-1)},add(a,{pos:l,normals:c,colors:u,indices:h,bounds:f}){let p={POSITION:s(l,"VEC3",3,f),NORMAL:s(c,"VEC3",3),COLOR_0:s(u,"VEC4",4)};r.push({attributes:p,indices:s(h,"SCALAR",1),material:o(a)})},end(){n.buffers=[{byteLength:i}];let a=Od(JSON.stringify(n)),l=new Uint8Array((4-a.length%4)%4).fill(32),c=a.length+l.length,u=new Uint32Array([1179937895,2,28+c+i,c,1313821514]);return new Blob([u,a,l,new Uint32Array([i,5130562]),...e],{type:"model/gltf-binary"})}}}function Aw(n){let e=[],t=new Map,i=1,r=`# Arcline, Y up
`,s="",o,a=0,l=n?new yx((f,p)=>{f?o=f:e.push(p)}):null,c=n?new Bd("model.obj",{level:1}):null;n&&(l.add(c),r+=`mtllib model.mtl
`);function u(f=!1){if(n?c.push(Od(r),f):e.push(new Blob([r])),r="",o)throw o}function h(f,p){let{name:g,lit:x,alpha:m,glow:d}=_x(f),_=m*(p.flow?p.flow.reduce((M,y)=>M+y,0)/p.flow.length:1),b=[g,_,d].join("_");if(!t.has(b)){let M=g+"_"+(t.size+1);t.set(b,M),s+="newmtl "+M+`
Kd `+ih(p.color)+`
d `+_+`
illum `+(x?2:0)+`
`,x&&(s+=`Ks 0.12 0.12 0.12
Ns 18
`),d&&(s+="Ke "+new Ne(p.color).multiplyScalar(d).convertLinearToSRGB().toArray().join(" ")+`
`),s+=`
`}return t.get(b)}return{group(f){r+="o "+ ++a+"_"+f.replace(/[^\p{L}\p{N}_.-]/gu,"_")+`
`},add(f,{pos:p,normals:g,indices:x},m){let d=n?"":" "+ih(f.color),_=0,b=0,M=0,y;for(let T=0;T<p.length;T+=3){if(!n&&T===b){let A=f.lines[M++];_=T,b+=A.p.length/4*m*3,y=A.tone?gs(A):null,y||(d=" "+ih(A.color))}y&&(T-_)%(3*m)===0&&(d=" "+ih(y((T-_)/(3*m)))),r+="v "+p[T]+" "+p[T+1]+" "+p[T+2]+d+`
`,r+="vn "+g[T]+" "+g[T+1]+" "+g[T+2]+`
`,r.length>262144&&u()}let v=0,w;for(let T of f.lines){let A=v+(T.p.length/4*m*2-4)*3;if(n){let S=h(f,T);S!==w&&(r+="usemtl "+S+`
`),w=S}for(let S=v;S<A;S+=3){let E=i+x[S],R=i+x[S+1],C=i+x[S+2];r+="f "+E+"//"+E+" "+R+"//"+R+" "+C+"//"+C+`
`,r.length>262144&&u()}v=A}i+=p.length/3},end(){if(u(!0),n){let f=new Bd("model.mtl",{level:1});if(l.add(f),f.push(Od(s),!0),l.end(),o)throw o}return new Blob(e,{type:n?"application/zip":"model/obj"})}}}async function Mx(n,e,t){let i=e==="glb",r=i?Tw():Aw(e==="zip"),s=0,o=performance.now();for(let a of n.groups){r.group(a.name);for(let l of a.parts.values())for(let c of l)r.add(c,ww(c,n.sides,i),n.sides),s+=c.vertices,performance.now()-o>40&&(await t(s/n.vertices),o=performance.now())}return r.end()}var Gt=n=>document.getElementById(n),bx=()=>new Promise(n=>requestAnimationFrame(n));function Sx(n,e){return n>=1?[e,Math.max(1,Math.round(e/n))]:[Math.max(1,Math.round(e*n)),e]}function kd(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=(e.replace(/[^\p{L}\p{N} _()-]/gu,"-").trim()||"Arcline")+"."+t,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}function wx(n,e,t){let i=Gt("imageExport"),r=Gt("exportSettings"),s=Gt("saveImage"),o=Gt("exportPreview"),a=Gt("exportStatus"),l=Gt("exportSize"),c=Gt("exportFormat"),u=Gt("exportBackground"),h=Gt("exportPlanes"),f=Gt("exportRatio"),p=Gt("exportCustom");if(i.open)return;n.environment&&(u.value="studio");let g;try{g=K0(n)}catch{t("Unable to prepare image. Try hiding some groups.");return}let x=0,m=!1,d=!1,_,b=Math.min(4096,Math.max(Gt("stage").width,Gt("stage").height));Gt("exportCamera").textContent=g.flat?"Orthographic":"Perspective",Gt("planeRow").hidden=!g.planes,h.checked=!1,f.value="view",r.disabled=!1;function M(v,w=!1){a.textContent=v,a.classList.toggle("error",w)}async function y(){if(m||d)return;let v=++x;s.disabled=!0;let w=c.value==="png";u.querySelector("[value=transparent]").disabled=!w,!w&&u.value==="transparent"&&(u.value="solid"),s.textContent=w?"Download PNG":"Download JPEG",Gt("solidRow").hidden=u.value!=="solid",Gt("customRow").hidden=l.value!=="custom";let T=l.value==="custom"?+p.value:l.value==="screen"?b:+l.value;if(!Number.isInteger(T)||T<64||T>4096){Gt("exportPixels").textContent="\u2014",M("Choose a whole number from 64 to 4096.",!0);return}let[A,S]=f.value.split(":").map(Number),E=f.value==="view"?g.aspect:A/S,[R,C]=Sx(E,T);if(Gt("exportPixels").textContent=R+" \xD7 "+C+" px",Gt("exportHint").textContent=(f.value==="view"?"Full camera view. ":"Centered crop. ")+(u.value==="transparent"?"Checkerboard indicates transparency. Glow halos and floor shadows are off.":"Guides, grid and editor controls are omitted."),_={width:R,height:C,background:u.value,color:Gt("exportColor").value,include:h.checked,format:c.value},M("Preparing preview\u2026"),await bx(),d||x!==v)return;let[P,U]=Sx(E,640);o.width=P,o.height=U;try{if(await g.draw(o,_),d||x!==v)return;M(h.checked?"Includes visible reference images and models.":g.hasInk?"":"No visible strokes to export."),s.disabled=!1}catch(B){!d&&x===v&&M(B.message,!0)}}r.oninput=y,Gt("closeExport").onclick=()=>i.close(),i.onclose=()=>{d=!0,x++,g.dispose(),r.oninput=s.onclick=i.onclose=null},s.onclick=async()=>{if(m||s.disabled)return;m=!0,r.disabled=s.disabled=!0;let v=document.createElement("canvas");v.width=_.width,v.height=_.height;let w=async T=>{if(M("Rendering "+Math.round(100*T)+"%"),await bx(),d||!i.open)throw Error("Cancelled")};try{await w(0),await g.draw(v,_,w),M("Encoding image\u2026");let T="image/"+_.format,A=await new Promise(S=>v.toBlob(S,T,.95));if(d||!i.open)return;if(!A||A.type!==T)throw Error("Image too large for this device. Choose a lower resolution.");kd(A,e,_.format==="jpeg"?"jpg":"png"),i.close(),t("Download requested \xB7 "+v.width+" \xD7 "+v.height+" px")}catch(T){d||M(T.message,!0)}finally{v.width=v.height=1,d||(m=!1,r.disabled=s.disabled=!1)}},i.showModal(),y()}var vi=n=>document.getElementById(n),Ew={glb:"One file with vertex colors, pressure opacity and unlit, shaded or emissive materials.",zip:"Extract both files together and open model.obj beside model.mtl. Each stroke uses its firm color and average pressure opacity.",obj:"One OBJ with RGB vertices. Requires a viewer with vertex color support. Choose ZIP for materials and opacity."};function Tx(n,e,t){let i=vi("modelExport"),r=vi("modelSettings"),s=vi("saveModel"),o=vi("modelFormat"),a=vi("modelDetail"),l=vi("modelCutters"),c=vi("modelStatus"),u,h=!1;l.checked=!1,r.disabled=!1;function f(x,m=!1){c.textContent=x,c.classList.toggle("error",m)}function p(){u=vx(n,+a.value,l.checked);let{strokes:x,groups:m,triangles:d,vertices:_,skipped:b}=u;vi("modelGroups").textContent=m.length+" visible "+(m.length===1?"group":"groups")+" \xB7 "+x+" "+(x===1?"stroke":"strokes"),vi("modelCount").textContent=_.toLocaleString()+" vertices \xB7 "+d.toLocaleString()+" triangles",vi("modelHint").textContent=Ew[o.value],vi("cutterRow").hidden=!l.checked&&!b,s.textContent="Download "+o.value.toUpperCase(),s.disabled=!x,x?_>5e5?f("Large model. Try Light detail or Solo on tablets."):f(b?b+" Cutout skipped":"Y up \xB7 World scale"):f("No exportable strokes visible.",!0)}r.oninput=p,vi("closeModel").onclick=()=>i.close(),i.onclose=()=>{h=!0,r.oninput=s.onclick=i.onclose=null};async function g(x){if(f("Building "+Math.round(100*x)+"%"),await new Promise(m=>requestAnimationFrame(m)),h||!i.open)throw Error("Cancelled")}s.onclick=async()=>{if(s.disabled)return;let x=o.value;r.disabled=s.disabled=!0;try{await g(0);let m=await Mx(u,x,g);await g(1),kd(m,e,x),i.close(),t(x==="zip"?"Extract model.obj and model.mtl together":"Download requested \xB7 "+x.toUpperCase())}catch(m){if(h)return;console.error(m),f("Export failed. Try Light detail or fewer groups.",!0),r.disabled=s.disabled=!1}},p(),i.showModal()}var Ii=n=>document.getElementById(n);function Ax(n,e,t,i){let r,s=Ii("board"),o=Ii("boardFrame"),a=Ii("boardPhoto"),l=Ii("boardAlpha"),c=Ii("boardPick"),u=new Map,h,f,p=!1,g=!1,x=1,m=0,d=0,_;function b(S,E,R){return Math.max(E,Math.min(S,R))}function M(){s.hidden||(s.style.left=b(s.offsetLeft,4,innerWidth-s.offsetWidth-4)+"px",s.style.top=b(s.offsetTop,4,innerHeight-s.offsetHeight-4)+"px")}function y(){let S=o.clientWidth*x*.5,E=o.clientHeight*x*.5;m=b(m,-S,S),d=b(d,-E,E),a.style.transform="translate("+m+"px,"+d+"px) scale("+x+")"}function v(S){g=S,c.classList.toggle("on",S)}function w(S){p=S,Ii("lockBoard").textContent=S?"Unlock":"Lock";for(let E of["gripBoard","boardResize","boardPick","boardAlpha","boardPlace","hideBoard"])Ii(E).disabled=S;v(!1),u.clear()}Ii("lockBoard").onclick=()=>w(!p),Ii("hideBoard").onclick=()=>n("hidden",h),Ii("boardPlace").onclick=()=>n("place",h),l.oninput=()=>{a.style.opacity=l.value/100},l.onchange=()=>n("opacity",h,+l.value),c.onclick=()=>v(!g);for(let S of["gripBoard","boardResize"]){let E=Ii(S);E.onpointerdown=R=>{if(p)return;E.setPointerCapture(R.pointerId);let C=s.offsetLeft,P=s.offsetTop,U=s.offsetWidth,B=s.offsetHeight;E.onpointermove=z=>{if(!E.hasPointerCapture(z.pointerId))return;let O=z.clientX-R.clientX,J=z.clientY-R.clientY;S==="gripBoard"?(s.style.left=C+O+"px",s.style.top=P+J+"px"):(s.style.width=b(U+O,236,innerWidth-C-4)+"px",s.style.height=b(B+J,230,innerHeight-P-4)+"px",y()),M()}}}function T(){let[S,E]=u.values();return S?E?{x:(S.x+E.x)/2,y:(S.y+E.y)/2,len:Math.max(1,Math.hypot(S.x-E.x,S.y-E.y))}:S:null}function A(S){let E=a.getBoundingClientRect(),R=Math.min(E.width/a.naturalWidth,E.height/a.naturalHeight),C=Math.floor((S.clientX-E.left-E.width/2)/R+a.naturalWidth/2),P=Math.floor((S.clientY-E.top-E.height/2)/R+a.naturalHeight/2);if(r.hex=null,!(C>=0&&C<a.naturalWidth&&P>=0&&P<a.naturalHeight)){Yr();return}let U=document.createElement("canvas").getContext("2d");U.drawImage(a,C,P,1,1,0,0,1,1);let B=U.getImageData(0,0,1,1).data.slice(0,3),z="#"+Array.from(B,O=>O.toString(16).padStart(2,"0")).join("");r.hex=z,pl(S.clientX,S.clientY,a,C,P,z,"Reference image")}return o.onpointerdown=S=>{if(!(p||r)){if(g||i()){o.setPointerCapture(S.pointerId),r={id:S.pointerId},A(S);return}o.setPointerCapture(S.pointerId),u.set(S.pointerId,{x:S.clientX,y:S.clientY}),_=T()}},o.onpointermove=S=>{if(r?.id===S.pointerId)return A(S);if(!u.has(S.pointerId))return;u.set(S.pointerId,{x:S.clientX,y:S.clientY});let E=T();m+=E.x-_.x,d+=E.y-_.y,E.len&&_.len&&(x=b(x*E.len/_.len,1,12)),_=E,y()},o.onpointercancel=o.onlostpointercapture=o.onpointerup=S=>{if(r?.id===S.pointerId){let E=r.hex;r=null,Yr(),E&&S.type==="pointerup"&&(e(E),v(!1),t("Sampled "+E))}u.delete(S.pointerId),_=T()},o.onwheel=S=>{p||(S.preventDefault(),x=b(x*Math.exp(-S.deltaY*.002),1,12),y())},o.ondblclick=()=>{p||(m=d=0,x=1,y())},window.addEventListener("resize",M),(S=[])=>{h=S.findIndex(R=>R.mode==="board");let E=S[h];if(s.hidden=!E,!E){f=null,a.removeAttribute("src"),u.clear();return}f!==E.data&&(f=E.data,a.src=f,m=d=0,x=1,w(!1),y()),l.value=E.opacity,a.style.opacity=E.opacity/100,M()}}var Wi=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),Cw=2*Math.PI;function rh(n,e,t,i){if(!i||!n)return t;let r=1-Math.exp(-Wi(e,t)/(i*.24));return{...t,x:n.x+(t.x-n.x)*r,y:n.y+(t.y-n.y)*r}}function Ex(n){let e=n[0],t=n.at(-1),i=Wi(e,t),r=e.x,s=e.x,o=e.y,a=e.y,l=0,c=e;for(let v of n)r=Math.min(r,v.x),s=Math.max(s,v.x),o=Math.min(o,v.y),a=Math.max(a,v.y),l+=Wi(c,v),c=v;let u={x:(r+s)/2,y:(o+a)/2},h=(s-r+a-o)/4;if(h>4&&i<h*.65&&l>h*4.6&&l<h*9&&n.every(v=>Math.abs(Wi(u,v)-h)<h*.32)){let v=0;for(let w of n)v+=(c.x-u.x)*(w.y-u.y)-(c.y-u.y)*(w.x-u.x),c=w;return{kind:"Circle",center:u,r:h,start:e,sign:Math.sign(v)||1}}if(i<7||l>i*2.15)return null;let f=(t.x-e.x)/i,p=(t.y-e.y)/i,g=v=>(v.y-e.y)*f-(v.x-e.x)*p,x=0,m=0;for(let v of n){let w=g(v);m=Math.min(m,w),x=Math.max(x,w)}let d=Math.max(4,i*.045);if(Math.max(x,-m)<d)return{kind:"Line",a:e,b:t};if(Math.min(x,-m)>d)return null;let _=x>-m?x:m,b={x:(e.x+t.x)/2,y:(e.y+t.y)/2},M={kind:"Arc",a:e,b:t,mid:b,dx:f,dy:p,h:_,length:i},y=Cx(M);return n.some(v=>Math.abs(Wi(v,y.center)-y.r)>Math.max(6,i*.09))?null:M}function Cx({length:n,h:e,dx:t,dy:i,mid:r}){let s=e/2-n*n/(8*e);return{center:{x:r.x-i*s,y:r.y+t*s},r:Math.abs(e-s),sweep:-4*Math.atan(2*e/n)}}function Rx(n,e,t){let i=e?.shape||Ex(n);if(!i)return;let{kind:r,a:s,b:o}=i,a,l;if(r==="Line"||r==="Arc"&&Math.abs(i.h)<.1){let u=r==="Line"&&e?t:o;a=Wi(s,u)/3,l=h=>({x:s.x+(u.x-s.x)*h,y:s.y+(u.y-s.y)*h})}else{let u=r==="Circle",{center:h,r:f,sweep:p}=u?{...i,sweep:Cw*(i.sign||1)}:Cx(i),g=u?i.start:s,x=Math.atan2(g.y-h.y,g.x-h.x);a=Math.max(u?32:8,Math.abs(p)*f/3),l=m=>({x:h.x+f*Math.cos(x+p*m),y:h.y+f*Math.sin(x+p*m)})}let c=Math.min(2048,Math.max(2,Math.ceil(a)));return Array.from({length:c+1},(u,h)=>{let f=h/c,p=f*(n.length-1),g=Math.floor(p),x=n[g],m=n[g+1]||x;return{...l(f),pressure:x.pressure+(m.pressure-x.pressure)*(p-g)}})}function Ix(n,e,t){if(n.path||(n.path=[]),n.tip=e,n.lock){let{shape:i,anchor:r,h:s}=n.lock;i.kind==="Circle"&&(i.r=Wi(e,i.center),i.start=e),i.kind==="Arc"&&(i.h=s+(e.y-r.y)*i.dx-(e.x-r.x)*i.dy);return}n.path.length&&Wi(n.path.at(-1),e)<1||(n.path.push(e),!(n.anchor&&Wi(n.anchor,e)<5)&&(n.anchor=e,clearTimeout(n.timer),n.timer=setTimeout(()=>{let i=n.path[0],r=n.path.every(s=>Wi(i,s)<6)?{kind:"Circle",center:i,start:i,r:0}:Ex(n.path);r&&(n.lock={shape:r,anchor:n.tip,h:r.h},t(r.kind))},450)))}function zd(n,e){let t=[];if(!e)return t;for(let i of n){let r=0;for(let s=0;s<i.p.length;s+=4){for(let o=0;o<3;o++)Math.abs(i.p[s+o])>1e-7&&(r|=1<<o);if((r&e)===e)break}for(let s=1;s<=7;s++){if((r&e&s)!==s)continue;let o=(l,c)=>s&1<<c%4?-l:l,a={...i,p:i.p.map(o)};i.normal&&(a.normal=i.normal.map(o)),t.push(a)}}return t}var on=n=>document.getElementById(n);function Px(n,e,t){let i=on("assistPanel"),r=on("smoothQuick"),s=on("scratch"),o=s.getContext("2d"),a=[...on("planes").children],l=0,c=40,u=!1,h=!1,f=1,p,g,x;try{let y=JSON.parse(localStorage.getItem("arcline-stabilization"));y?.memory>0&&y.memory<=100&&(c=Number(y.memory),l=y.on?c:0)}catch{}function m(){i.hidden=!0}function d(){on("smooth").value=l,on("strength").textContent=r.textContent=l+"%",r.classList.toggle("on",!!l),on("pen").classList.toggle("ruler",u),on("aids").classList.toggle("on",u||h),on("aids").lastChild.textContent=h?"XYZ".split("").filter((v,w)=>f&1<<w).join(""):"Assist",on("reflect").hidden=!h;function y(v,w){v.classList.toggle("on",w),v.setAttribute("aria-pressed",String(w))}y(on("correct"),u),y(on("mirror"),h),a.forEach((v,w)=>y(v,h&&!!(f&1<<w)))}function _(y){l=Math.min(100,Math.max(0,Math.round(y))),l&&(c=l);try{localStorage.setItem("arcline-stabilization",JSON.stringify({on:!!l,memory:c}))}catch{}d()}on("smooth").oninput=y=>_(+y.target.value),r.onpointerdown=y=>{r.setPointerCapture(y.pointerId),p={y:y.clientY,start:l}},r.onpointermove=y=>{if(!p)return;let v=p.y-y.clientY;Math.abs(v)>4&&(p.moved=!0),p.moved&&_(p.start+v)},r.onpointerup=()=>{p&&!p.moved&&_(l?0:c),p=null},r.onpointercancel=()=>{p=null},r.onclick=y=>{y.detail||_(l?0:c)};function b(){u=!u,d(),n(u?"Correction on \xB7 Line, arc or circle":"Freehand")}function M(){h=!h,d(),h&&t(f),n(h?"Mirror \xB7 "+on("aids").lastChild.textContent:"Mirror off")}return on("correct").onclick=b,on("mirror").onclick=M,a.forEach((y,v)=>y.onclick=()=>{let w=h?f^1<<v:1<<v;w&&(f=w),h=!!w,d(),h&&t(f),n(h?"Mirror \xB7 "+on("aids").lastChild.textContent:"Mirror off")}),on("aids").onclick=()=>{if(!i.hidden)return m();e(),i.hidden=!1,o.clearRect(0,0,540,144),o.fillStyle="#567084",o.font="25px system-ui",o.fillText("Try a stroke here",166,82)},on("closeAids").onclick=m,s.onpointerdown=y=>{s.setPointerCapture(y.pointerId),o.clearRect(0,0,540,144),o.beginPath(),o.strokeStyle="#203044",o.lineWidth=5,o.lineCap="round",g=x=null,s.onpointermove(y)},s.onpointermove=y=>{if(!s.hasPointerCapture(y.pointerId))return;let v=s.getBoundingClientRect(),w={x:y.clientX-v.left,y:y.clientY-v.top},T=rh(g,x,w,l);o.lineTo(T.x*540/v.width,T.y*144/v.height),o.stroke(),g=T,x=w},d(),{hide:m,toggleCorrection:b,toggleMirror:M,get smooth(){return l},get correct(){return u},get mask(){return h?f:0},reset(){m(),h=u=!1,d()}}}var On=n=>document.getElementById(n);function Lx({state:n,store:e,toast:t}){let i="World",r=null,s,o=()=>n().doc?.environment||ki;function a(p,g=!0){let x={...o(),...p};$a(x),e(x,g),l(x)}function l(p){if(!s?.isConnected)return;for(let x of s.querySelectorAll("[data-field]")){let m=x.dataset.field,d=p[m];if(x.type==="checkbox")x.checked=d;else if(x.tagName==="BUTTON")x.classList.toggle("on",x.dataset.choice===d);else if(x.tagName==="OUTPUT"){let _=x.dataset.unit;x.textContent=m==="aperture"?"\u0192/"+(d/10).toFixed(1):d+_}else(x!==document.activeElement||x.type!=="text")&&(x.value=d)}for(let x of s.querySelectorAll("[data-when]"))x.hidden=!p[x.dataset.when];!p.render&&r==="tint"&&(r=null,s.querySelector("[data-pick]").textContent="Pick");let g=s.querySelector("fieldset");if(g.disabled=!p.render,s.querySelector(".envOff").hidden=p.render,i==="World")On("envPhoto").disabled=!p.backdrop,On("removeBackdrop").hidden=!p.backdrop,On("photoImport").textContent=p.backdrop?"Replace photo":"Import photo";else if(i==="Lighting"){let x=On("lightPad"),m=p.heading*Math.PI/180,d=p.altitude*Math.PI/180;x.style.setProperty("--x",50+43*Math.sin(m)*Math.cos(d)+"%"),x.style.setProperty("--y",50-43*Math.sin(d)+"%"),x.style.setProperty("--tint",p.tint),On("sunInfo").textContent=p.altitude<=0?"Light is below the horizon. Floor shadows are off.":"Drag the sphere to aim the sun. Use Shaded ink for shadows."}}function c(p,g,x=g){return'<label title="'+x+'"><input type="checkbox" id="env-'+p+'" data-field="'+p+'">'+g+"</label>"}function u(p,g,x="%",m=""){let[d,_]=Wa[p];return'<label class="envRange" '+(m?'data-when="'+m+'"':"")+">"+g+'<output data-field="'+p+'" data-unit="'+x+'"></output><input type="range" id="env-'+p+'" data-field="'+p+'" min="'+d+'" max="'+_+'"></label>'}function h(p,g){return'<div class="envLine"><b>'+g+'</b><input type="color" aria-label="'+g+'" data-field="'+p+'"><input type="text" aria-label="'+g+' hex" maxlength="7" data-field="'+p+'"><button data-pick="'+p+'" title="Sample '+g+'">Pick</button></div>'}function f(p){r=null,s=document.createElement("article"),s.className="environment",p.append(s);let g=["World","Lighting","Effects"].map(d=>'<button data-tab="'+d+'" class="'+(d===i?"on":"")+'">'+d+"</button>").join(""),x="",m="";i==="World"?(x='<div class="envLine">'+c("grid","Grid","Floor grid")+c("axes","XYZ axes")+'<button id="envReset">Reset all</button></div><div class="envLine envTypes">'+["Studio","Color","Photo"].map(d=>'<button id="env'+d+'" data-field="background" data-choice="'+d+'">'+d+"</button>").join("")+"</div>"+h("world","World color")+'<div class="envLine"><button id="photoImport"></button><button id="removeBackdrop">Remove photo</button></div><small>Photos stay fixed as you orbit. Fog uses the world color.</small>',m=c("fog","Fog")+u("density","Density","%","fog")):i==="Lighting"?m='<div class="envLine"><div id="lightPad"></div><div><button id="envAlign">Align to camera</button><small id="sunInfo"></small></div></div>'+u("heading","Heading","\xB0")+u("altitude","Altitude","\xB0")+h("tint","Light tint")+u("sun","Sun intensity")+'<div class="envLine">'+c("shadows","Ground shadows")+c("toon","Toon")+"</div>"+u("opacity","Shadow opacity","%","shadows"):m=c("glow","Glow halos")+u("spread","Spread","%","glow")+c("blur","Depth of field")+u("aperture","Aperture","","blur")+'<small data-when="blur">Focus follows the camera pivot. Lower \u0192 values increase blur.</small>'+c("grain","Film grain")+u("noise","Amount","%","grain")+c("pixels","Pixelation")+u("block","Block size"," px","pixels"),s.innerHTML='<div class="envLine">'+c("render","Rendering")+'<button id="envProjection">Projection</button><button id="envHome">Reset view</button></div><nav>'+g+"</nav>"+x+'<small class="envOff">Enable Rendering to adjust lighting and effects.</small><fieldset>'+m+"</fieldset>";for(let d of s.querySelectorAll("[data-tab]"))d.onclick=()=>{i=d.dataset.tab,s.remove(),f(p),p.scrollTop=0};On("envProjection").onclick=()=>On("projection").click(),On("envHome").onclick=()=>On("home").click();for(let d of s.querySelectorAll("[data-choice]"))d.onclick=()=>a({background:d.dataset.choice});for(let d of s.querySelectorAll("[data-pick]"))d.onclick=()=>{!o().render&&i==="Lighting"||(r=r?null:d.dataset.pick,d.textContent=r?"Cancel":"Pick",t(r?"Tap a color on the canvas":""))};for(let d of s.querySelectorAll("input")){let _=d.dataset.field,b=M=>{let y=d.value;if(d.type==="text"||d.type==="color"){if(!/^#?[a-f0-9]{6}$/i.test(y)){d.value=o()[_];return}y.startsWith("#")||(y="#"+y),d.value=y}else y=d.type==="checkbox"?d.checked:+y;a({[_]:y,..._==="world"&&o().background==="Studio"?{background:"Color"}:{}},M)};(d.type==="range"||d.type==="color")&&(d.oninput=()=>b(!1)),d.type==="text"&&(d.onkeydown=M=>{M.key==="Enter"&&d.blur()}),d.onchange=()=>b(!0),d.onpointercancel=()=>a({})}if(i==="World")On("envReset").onclick=()=>{confirm("Reset this environment and remove its backdrop?")&&a(ki)},On("removeBackdrop").onclick=()=>a({backdrop:null,background:o().background==="Photo"?"Color":o().background}),On("photoImport").onclick=()=>{let d=document.createElement("input"),_=n().item;d.type="file",d.accept="image/png,image/jpeg,image/webp",d.onchange=async()=>{if(d.files[0])try{let{data:b,aspect:M}=await zu(d.files[0]);_===n().item&&a({backdrop:{data:b,aspect:M},background:"Photo"})}catch(b){t(b.message)}},d.click()};else if(i==="Lighting"){On("envAlign").onclick=()=>a(k0());let d=On("lightPad"),_;d.onpointerdown=b=>{!o().render||_||(d.setPointerCapture(b.pointerId),_={id:b.pointerId,x:b.clientX,y:b.clientY,...o()})},d.onpointermove=b=>{if(_?.id!==b.pointerId)return;let M=Math.round(_.heading+2*(b.clientX-_.x));a({heading:((M+180)%360+360)%360-180,altitude:Math.max(-90,Math.min(90,Math.round(_.altitude+_.y-b.clientY)))},!1)},d.onlostpointercapture=()=>{_&&(_=null,a({}))}}l(o())}return{mount:f,reset(){r=null,i="World"},grid(){a({grid:!o().grid})},sample(p,g){if(!r||!s?.isConnected||On("stagePanel").hidden)return!1;let x=O0(p,g);return a({[r]:x,...r==="world"?{background:"Color"}:{}}),s.querySelector("[data-pick]").textContent="Pick",r=null,t(x),!0}}}var Rw={camera:"M3 6h4l2-3h6l2 3h4v14H3zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",liquify:"M3 7c6 0 5-4 11-4a7 7 0 0 1 0 14c-6 0-5-4-11-4M3 10h11a2 2 0 1 0-2-2M3 17c5 0 6 4 11 4",check:"M4 12l5 5L20 6",vacuum:"M4 20h16l-2-5H6zM9 15V9a3 3 0 0 1 3-3h4a2 2 0 0 0 2-2V2M13 15v-4a1 1 0 0 1 1-1h2a6 6 0 0 0 6-6V2M8 18h8",assist:"M3 19 18 4l3 3L6 22zM15 7l2 2M11 11l2 2M7 15l2 2M4 3v6M1 6h6",mirror:"M12 2v20M9 5 2 17h7zM15 5l7 12h-7z",layers:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",grip:"M6 9h12M6 15h12",send:"M3 12h16M13 6l6 6-6 6M22 5v14",brush:"M9 14 18 3q2-2 3 1L11 16M10 15C3 11 7 20 2 20q10 3 9-4z",sample:"M14 5l5 5m-6-4 5 5-9 9H4v-5zM15 7l4-4a2 2 0 0 1 3 3l-4 4",select:"M4 3l16 8-7 2 5 7-3 2-5-7-4 5z",copy:"M9 9h12v12H9zM15 6V3H3v12h3",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",move:"M3 12h18M12 3v18M6 9l-3 3 3 3M18 9l3 3-3 3M9 6l3-3 3 3M9 18l3 3 3-3",rotate:"M4 10a8 8 0 1 1 1 7M4 4v6h6",scale:"M4 14v6h6m-6 0L20 4m-6 0h6v6",frame:"M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",folder:"M2 7V5h7l3 3h10v12H2zM2 10h20",library:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",recent:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",import:"M12 16V3m-5 5 5-5 5 5M3 14v6h18v-6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",pen:"M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15zM14 6l4 4M5 15l4 4",down:"M7 10l5 5 5-5",guide:"M3 18c7 0 3-12 10-12h8c-7 0-3 12-10 12zM3 18V6h10M21 6v12H11",erase:"M9 20l-6-6L15 2l7 7-11 11H9zm-1-11 7 7M10 20h11",undo:"M9 5l-6 6 6 6M3 11h11q6 0 6 7",redo:"M15 5l6 6-6 6m6-6H10q-6 0-6 7",plus:"M12 5v14M5 12h14",force:"M12 2 4 14l4 7h8l4-7zM12 2v10m0 0a2 2 0 1 1-.01 0",home:"M3 10l9-8 9 8v10h-6v-6H9v6H3z",grid:"M6 4h12l4 16H2zM10 4 9 20m5-16 1 16M5 9h14M4 14h16",cube:"M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10",finger:"M8 13V5a1.7 1.7 0 0 1 3.4 0v7-3a1.7 1.7 0 0 1 3.4 0v3-2a1.7 1.7 0 0 1 3.4 0v3-1a1.6 1.6 0 0 1 3.2 0v4l-3 6H10L3 14q-1-3 2-2l3 3z",plane:"M2 12l10-6 10 6-10 6zM12 6v12M7 9l10 6M7 15l10-6",x:"M6 6l12 12M6 18 18 6"};for(let n of document.querySelectorAll("[data-i]"))Vd(n);function Vd(n){n.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Rw[n.dataset.i]+'"/></svg>'),n.title&&n.setAttribute("aria-label",n.title)}var Sn=n=>document.getElementById(n);function _i(n,e,t=n,i){let r=document.createElement("button");return r.textContent=n,r.onclick=e,r.title=t,r.setAttribute("aria-label",t),i&&(r.dataset.i=i,Vd(r)),r}function Dx(n,e){let t,i,r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{s.button||(i=s.clientX,r=s.clientY,t=setTimeout(e,480))},n.onpointermove=s=>{Math.hypot(i-s.clientX,r-s.clientY)>9&&clearTimeout(t)},n.onpointerup=n.onpointercancel=n.onpointerleave=()=>clearTimeout(t)}function Iw(n,e,t){n.onpointerdown=i=>{if(i.button)return;n.setPointerCapture(i.pointerId);let r=Sn("rows"),s=n.parentElement,o=e;n.onpointermove=a=>{let l=r.getBoundingClientRect();a.clientY<l.top+22&&(r.scrollTop-=15),a.clientY>l.bottom-22&&(r.scrollTop+=15),o=Math.max(0,Math.min(r.children.length-1,Math.floor((a.clientY-l.top+r.scrollTop)/s.offsetHeight))),r.querySelector(".drop")?.classList.remove("drop"),o!==e&&r.children[o].classList.add("drop")},n.onpointercancel=n.onpointerup=a=>{n.onpointermove=null,r.querySelector(".drop")?.classList.remove("drop"),a.type==="pointerup"&&o!==e&&t(e,o)}}}function Ux({environment:n,modelAction:e,state:t,edit:i,activate:r,toast:s,pick:o,saveGuide:a,useGuide:l,hideBrush:c,imageAction:u}){let h=Sn("stagePanel"),f=Sn("rows"),p=Sn("groupActions"),g=[...Sn("stageTabs").children],x=new Set,m=0,d=null;function _(){h.hidden=!0,Sn("openStage").classList.remove("on"),x.clear(),d=null,m=0,n.reset()}function b(){x.clear(),d=null,y()}Sn("closeStage").onclick=_,Sn("openStage").onclick=()=>{if(!h.hidden)return _();c(),h.hidden=!1,Sn("openStage").classList.add("on"),y()};for(let v of["brushes","size","alpha","color"])Sn(v).addEventListener("click",_);g.forEach((v,w)=>v.onclick=()=>{m=w,b()});function M(v){d=null,x.delete(v)||x.add(v),y()}function y(){if(h.hidden)return;let{doc:v,selected:w}=t(),{groups:T,activeGroup:A,solo:S,strokes:E}=v,R=T.findIndex(G=>G.id===A),C=T.filter(G=>x.size?x.has(G.id):G.id===A),P=new Set(C.map(G=>G.id)),U=f.scrollTop;if(f.replaceChildren(),p.replaceChildren(),g.forEach((G,$)=>G.classList.toggle("on",$===m)),Sn("newGroup").hidden=m!==0,Sn("importMesh").hidden=Sn("importImage").hidden=m!==1,Sn("importMesh").onclick=()=>e("import"),Sn("importImage").onclick=()=>u("import"),m===1){for(let G of[!0,!1]){let $=G?v.models:v.images;for(let[K,oe]of($||[]).entries()){let Fe=document.createElement("article");Fe.className="resource";let it=document.createElement("header"),F=new Image;G?Fe.classList.add("modelResource"):(F.src=oe.data,F.alt="");let qe=(Xe,ct)=>(G?e:u)(Xe,K,ct),Ie=_i(oe.name,()=>qe("rename"),"Rename "+oe.name);G||it.append(F),it.append(Ie,_i("",()=>qe("delete"),"Remove "+oe.name,"trash"));let be=document.createElement("div");for(let[Xe,ct]of[["trace","Trace"],["view","View"],["hidden","Hide"],["board","Board"],["place","Place"]]){if(G&&Xe==="board")continue;let Tt=_i(ct,()=>qe(Xe));Tt.classList.toggle("on",oe.mode===Xe),be.append(Tt)}let xe=document.createElement("label"),Qe=document.createElement("input"),Te=document.createElement("output");Qe.type="range",Qe.min=0,Qe.max=100,Qe.value=oe.opacity,Qe.setAttribute("aria-label","Opacity of "+oe.name),Te.textContent=oe.opacity+"%",Qe.oninput=()=>{Te.textContent=Qe.value+"%",qe("preview",+Qe.value)},Qe.onchange=()=>qe("opacity",+Qe.value),Qe.onpointercancel=()=>qe("preview",oe.opacity),xe.append("Opacity",Qe,Te),Fe.append(it,be,xe),f.append(Fe)}}v.guide&&f.append(_i("Save "+v.guide.kind+" guide",a));for(let[G,$]of(v.surfaces||[]).entries()){let K=document.createElement("div");K.append(_i("Use "+(G+1)+" \xB7 "+$.kind,()=>l($)),_i("",()=>i({surfaces:v.surfaces.filter(oe=>oe!==$)}),"Remove saved guide","trash")),f.append(K)}!v.images?.length&&!v.models?.length&&f.append("Add a photo or a static OBJ or GLB to trace in 3D. Models use geometry and colors only."),f.scrollTop=U;return}if(m===2){n.mount(f),f.scrollTop=U;return}function B(G,$=w){x.clear(),d=null,i(G,$)}function z(G){let $=G==="copy",K=G==="merge";if(!K&&T.length+($?C.length:1)>512)return s("This sketch holds up to 512 groups.");let oe=1,Fe=new Set(T.map(be=>be.id));function it(be){for(;Fe.has(oe);)oe++;return{id:oe++,name:be,hidden:!1}}let F=$?C.map(be=>it(be.name.slice(0,59)+" copy")):[it(K?"Merged group":"Group "+(T.length+1))],qe=F[0].id,Ie={activeGroup:qe,solo:S?qe:null};if($){let be=new Map(C.map((xe,Qe)=>[xe.id,F[Qe].id]));Ie.groups=F.concat(T),Ie.strokes=E.concat(E.filter(xe=>P.has(xe.group)).map(xe=>({...xe,group:be.get(xe.group),p:xe.p.slice()})))}else K?(Ie.groups=F.concat(T.filter(be=>!P.has(be.id))),Ie.strokes=E.map(be=>P.has(be.group)?{...be,group:qe}:be)):(Ie.groups=T.slice(),Ie.groups.splice(R,0,...F));B(Ie,K?new Set:w),f.querySelector(".activeGroup")?.scrollIntoView({block:"nearest"}),$&&s("Copied in place \xB7 Select ink to move the copy")}Sn("newGroup").onclick=()=>z("new");function O(G){let $=prompt("Group name",G.name)?.trim();if(!(!$||$===G.name)){if($.length>64)return s("Use up to 64 characters");B({groups:T.map(K=>K===G?{...K,name:$}:K)})}}function J(G,$){if($<0||$>=T.length)return;let K=T.slice();K.splice($,0,...K.splice(G,1)),i({groups:K},w),f.children[$].scrollIntoView({block:"nearest"})}function ee(){if(!confirm("Delete "+C.length+" group(s) and their strokes?"))return;let G=T.filter($=>!P.has($.id));G.length||G.push({id:1,name:"Group 1",hidden:!1}),B({groups:G,strokes:E.filter($=>!P.has($.group)),activeGroup:P.has(A)?G[0].id:A,solo:P.has(S)?null:S})}let V=new Map,te=new Map;for(let G of E)V.set(G.group,(V.get(G.group)||0)+1);for(let G of w)te.set(G.group,(te.get(G.group)||0)+1);for(let[G,$]of T.entries()){let{id:K,name:oe}=$,Fe=Co(v,$),it=V.get(K)||0,F=te.get(K)||0,qe=document.createElement("div");qe.classList.toggle("activeGroup",G===R),qe.classList.toggle("marked",x.has(K));let Ie=_i("",null,"Reorder "+oe,"grip");Ie.className="grip",Iw(Ie,G,J);let be=_i(x.has(K)?"\u2713":"",()=>M(K),"Mark "+oe);be.className="markGroup",be.setAttribute("aria-pressed",x.has(K));let xe=_i("",()=>{if(x.size)return M(K);let ct=performance.now();if(d?.id===K&&ct-d.time<410){d=null,O($);return}d={id:K,time:ct},A!==K&&r({activeGroup:K,solo:S?K:null})},oe);Dx(xe,()=>M(K)),xe.className="groupName";let Qe=document.createElement("span"),Te=document.createElement("small");if(Qe.textContent=oe,Te.textContent=(Fe?"":"Hidden \xB7 ")+(F?F+" of ":"")+it+(it===1?" stroke":" strokes"),F&&(Te.className=F===it?"full":"partial"),xe.append(Qe,Te),qe.append(Ie,be,xe),w.size){let ct=_i("",()=>{let Tt=E.map(N=>w.has(N)?{...N,group:K}:N);B({strokes:Tt},new Set),s("Moved to "+oe+(Fe?"":" \xB7 Destination hidden"))},"Move strokes to "+oe,"send");ct.className="transfer",qe.append(ct)}let Xe=_i("",()=>{S?B({solo:S===K?null:K,activeGroup:K}):i({groups:T.map(ct=>ct===$?{...ct,hidden:!ct.hidden}:ct)},w)},(Fe?"Hide ":"Show ")+oe,"eye");Xe.classList.toggle("offEye",!Fe),Dx(Xe,()=>B({solo:S===K?null:K,activeGroup:K})),qe.append(Xe),f.append(qe)}f.scrollTop=U;let de=C.length===1,me=T.indexOf(C[0]);function re(G,$,K=!1,oe=G,Fe){let it=_i(G,$,oe,Fe);it.disabled=K,p.append(it)}x.size&&re("Clear "+x.size,b),S?re("End solo",()=>B({solo:null})):re("Solo",()=>B({solo:C[0].id,activeGroup:C[0].id}),!de),re("Rename",()=>O(C[0]),!de),re("Select ink",()=>{let G=new Set(C.filter(K=>Co(v,K)).map(K=>K.id)),$=E.filter(K=>G.has(K.group));if(!$.length)return s("No visible strokes in these groups");o($)}),re("\u2191",()=>J(me,me-1),!de||me===0,"Move group up"),re("\u2193",()=>J(me,me+1),!de||me===T.length-1,"Move group down"),re("Merge",()=>z("merge"),de),re("",()=>z("copy"),!1,"Duplicate groups","copy"),re("",ee,!1,"Delete groups","trash");let W=document.createElement("small");W.textContent=w.size?"Tap \u2192 to move "+w.size+" selected. Close Stage to transform.":x.size?"Checked groups are ready to copy, merge or delete.":"Hold an eye to isolate \xB7 Check rows for batch edits",p.append(W)}return{close:_,clear:b,refresh:y,resources(){h.hidden&&Sn("openStage").click(),m=1,b()}}}var Ee=n=>document.getElementById(n),Pw={Shadeless:"Flat ink that keeps its color as you orbit.",Shaded:"Sunlight shapes the stroke. Adjust the lighting and shadows in Stage.",Glow:"A luminous core surrounded by a soft halo.",Cutout:"Reveals the background through ink behind this stroke. Previewed on a dark stripe."},Lw=["M4 13 Q20 3 48 10","M4 14 Q25 4 48 10","M4 16 L44 5","M4 13 Q14 -2 26 10 T48 6","M2 14 Q22 1 50 10 Q22 8 2 14","M3 13 Q25 2 48 10"],il=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.type="button",t.onclick=e,t};function Nx({persist:n,pen:e,toast:t,sampleColor:i}){let r={...Xn},s=[],o=!1,a="Size",l=Ee("studio"),c={},u=!1,h=()=>u&&Ra(r)?"lightColor":"color",f=(y,v=!0)=>m({[h()]:y},v),p=dl(Ee("hueWheel"),f);Ee("softEnd").onclick=()=>{u=!0,x()},Ee("firmEnd").onclick=()=>{u=!1,x()},Ee("editRamp").onclick=()=>{d("color"),u=!0,x()},Ee("inkDrop").onclick=()=>i("drop",h()),Ee("screenDrop").onclick=()=>i("pixel",h()),vp(Ee("color"),()=>r[h()]||"#ffffff",f,()=>{!l.hidden&&!Ee("hueWheel").parentElement.hidden?_():d("color")});function g(){o||l.hidden||(o=!0,requestAnimationFrame(()=>{if(o=!1,l.hidden)return;let y=pu(r,[0,0,1]),v=[];r.material==="Cutout"&&v.push({color:"#273750",p:[-2.6,0,-.8,.59,2.6,0,-.8,.59]});for(let w=0;w<100;w++){let T=w/99;mu(y,[5*T-2.5,Math.sin(T*6.28-.6)*.25,0],.008,.12+.88*Math.sin(T*Math.PI))}v.push(y),H0(Ee("brushPreview"),v)}))}function x(){let y=r;Ee("value").textContent=y.width+" px",Ee("dot").style.width=Ee("dot").style.height=Math.min(24,y.width+2)+"px",Ee("alpha").textContent=y.opacity+"%",Ee("pressure").classList.toggle("on",y.pressure!=="Off"),y.pressure!=="Off"&&(a=y.pressure),Ra(y)||(u=!1);let v=y.lightColor||"#ffffff",w=u?v:y.color;Ee("studioColor").value=w,Ee("colorCaption").textContent=u?"Light":"Color",Ee("colorEnds").hidden=Ee("editRamp").hidden=!Ra(y),Ee("softEnd").classList.toggle("on",u),Ee("firmEnd").classList.toggle("on",!u),Ee("softEnd").style.setProperty("--end",v),Ee("firmEnd").style.setProperty("--end",y.color),Ee("editRamp").firstElementChild.style.background="linear-gradient(90deg,"+v+","+y.color+")",p(w),Ee("color").style.setProperty("--color",w),Ee("hex").value=w.toUpperCase(),Ee("dynamics").value=y.pressure,Ee("texture").value=y.pattern;for(let T of Ee("colors").children)T.classList.toggle("selected",T.title===w);for(let T of Ee("profiles").children)T.classList.toggle("on",T.dataset.profile===y.profile);for(let T of Ee("materials").children)T.classList.toggle("on",T.textContent===y.material);for(let[T,{slider:A,number:S}]of Object.entries(c))A.value=S.value=y[T];Ee("responseRange").hidden=y.pressure==="Off",Ee("glowRange").hidden=y.material!=="Glow",Ee("textureRow").hidden=y.material==="Cutout"||y.material==="Glow",Ee("textureRanges").hidden=Ee("textureRow").hidden||y.pattern==="None",Ee("materialHint").textContent=Pw[y.material],Ee("brushPreview").classList.toggle("dark",y.material==="Glow"||parseInt(y.color.slice(1,3),16)>210&&parseInt(y.color.slice(3,5),16)>210),g()}function m(y,v=!0){r={...r,...y},x(),v&&n({...r},s)}function d(y){e(),u=!1,l.hidden=!1,Ee("brushes").classList.add("on");for(let v of Ee("brushTabs").children)v.classList.toggle("on",v.dataset.tab===y);for(let v of l.querySelectorAll("[data-pane]"))v.hidden=v.dataset.pane!==y;l.scrollTop=0,x()}function _(){l.hidden=!0,Ee("brushes").classList.remove("on"),u&&(u=!1,x())}function b(y,v,w){let[T,A]=Ca[v],S=document.createElement("label");S.className="brushRange",S.textContent=w;let E=document.createElement("input"),R=document.createElement("input");E.type="range",R.type="number",R.inputMode="numeric";for(let C of[E,R])C.min=T,C.max=A,C.setAttribute("aria-label",w+(C===R?" value":""));E.oninput=()=>m({[v]:Number(E.value)},!1),E.onchange=()=>m({[v]:Number(E.value)}),R.onchange=()=>{if(!R.value||!R.validity.valid){R.value=r[v];return}m({[v]:Number(R.value)})},R.onkeydown=C=>{C.key==="Enter"&&R.blur()},c[v]={slider:E,number:R},S.append(E,R),Ee(y).append(S)}b("sizeRanges","width","Width \xB7 px"),b("sizeRanges","opacity","Opacity %"),b("responseRange","response","Response %"),b("glowRange","glow","Glow %"),b("textureRanges","intensity","Intensity %"),b("textureRanges","angle","Angle \xB0"),b("textureRanges","contrast","Contrast %");for(let[y,v]of lr.entries()){let w=il(v,()=>m({profile:v}));w.dataset.profile=v,w.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 52 20" aria-hidden="true"><path d="'+Lw[y]+'" style="stroke-width:'+[5,8,7,3,1,3][y]+";stroke-linecap:"+(y===2?"square":"round")+";fill:"+(y===4?"currentColor":"none")+";stroke-dasharray:"+(y===5?"1 3":"none")+'"/></svg>'),Ee("profiles").append(w)}for(let y of ps)Ee("materials").append(il(y,()=>m({material:y})));for(let y of ms)Ee("texture").add(new Option(y,y));Ee("texture").onchange=y=>m({pattern:y.target.value}),Ee("dynamics").onchange=y=>m({pressure:y.target.value});for(let y of Ee("brushTabs").children)y.onclick=()=>d(y.dataset.tab);Ee("brushes").onclick=()=>l.hidden?d("brush"):_(),Ee("size").onclick=Ee("alpha").onclick=()=>d("brush"),Ee("pressure").onclick=()=>{m({pressure:r.pressure==="Off"?a:"Off"}),t("Pressure \xB7 "+r.pressure)},Ee("closeBrush").onclick=_,Ee("resetBrush").onclick=()=>{r={},m(Xn)};for(let y of["#202e42","#f24930","#ffb42c","#1ca689","#317ce2","#9354d8","#ffffff"]){let v=il("",()=>{e(),f(y)});v.append(document.createElement("span")),v.title=y,v.style.setProperty("--sw",y),Ee("colors").append(v)}Ee("studioColor").oninput=y=>f(y.target.value,!1),Ee("studioColor").onchange=y=>f(y.target.value),Ee("hex").onchange=y=>{let v=y.target.value.replace(/^#/,"");/^[0-9a-f]{6}$/i.test(v)?f("#"+v.toLowerCase()):x()},Ee("hex").onkeydown=y=>{y.key==="Enter"&&y.target.blur()};function M(){let y=Ee("presets");y.replaceChildren(),s.length||(y.textContent="Save this brush to use again in this sketch."),s.forEach(({name:v,brush:w},T)=>{let A=document.createElement("div"),S=il("",()=>{r={},m(w),d("brush")});S.title="Load "+v;let E=document.createElement("i");E.style.background=w.color;let R=document.createElement("span"),C=document.createElement("small");R.textContent=v,C.textContent=w.profile+" \xB7 "+w.width+" px \xB7 "+w.opacity+"% \xB7 "+w.material,R.append(C),S.append(E,R);let P=il("\xD7",()=>{confirm("Remove \u201C"+v+"\u201D from this sketch? Existing strokes will stay.")&&(s=s.filter((U,B)=>B!==T),M(),m({}))});P.title="Remove "+v,A.append(S,P),y.append(A)})}return Ee("presetForm").onsubmit=y=>{y.preventDefault();let v=Ee("presetName").value.trim()||r.profile+" "+(s.length+1);if(s.length>=64){t("Remove a preset first. Each sketch holds 64.");return}if(s.some(w=>w.name===v)){t("Choose a different preset name.");return}s=[{name:v,brush:{...r}},...s],Ee("presetName").value="",M(),m({})},{get:()=>r,hide:_,init(y){_(),r={...y.activeBrush||Xn},s=y.presets||[],a="Size",Ee("presetName").value="",M(),x()},color(y,v="color"){e(),m({[v]:y})},sampled(y,v){d("color"),u=v==="lightColor",f(y)},sample(y){if(!y)return;let v=Math.max(1,Math.min(100,Math.round(2*y.p[3]/Ht())));e(),r={},m(y.brush||{...Xn,color:y.color,width:v,pressure:"Off"}),t("Sampled "+r.profile+" \xB7 "+r.material)}}}function Hd(n,e,t=""){return{name:n,folder:t,id:Gd(),modified:Date.now(),count:e.strokes.length+(e.images?.length||0)+(e.models?.length||0)}}function Gd(){return crypto.getRandomValues(new Uint32Array(4)).join("-")}function Fx(n,e){return new Promise((t,i)=>{let r=indexedDB.open("arcline",2);r.onblocked=e,r.onerror=()=>i(r.error),r.onupgradeneeded=s=>{let o=r.result,a=s.oldVersion?r.transaction.objectStore("docs"):o.createObjectStore("docs"),l=o.createObjectStore("library",{keyPath:"name"});if(o.createObjectStore("folders",{keyPath:"name"}),!s.oldVersion)a.add(n,"Cloud Racer"),l.add(Hd("Cloud Racer",n));else{let c=a.openCursor();c.onsuccess=()=>{let u=c.result;u&&(l.add({...Hd(u.key,u.value),modified:0}),u.continue())}}},r.onsuccess=()=>t(r.result)})}function Vr(n,e,t){return new Promise((i,r)=>{let s=n.transaction(e).objectStore(e),o=t===void 0?s.getAll():s.get(t);o.onsuccess=()=>i(o.result),o.onerror=()=>r(o.error)})}function sh(n,e){return new Promise((t,i)=>{let r=n.transaction(["docs","library","folders"],"readwrite"),s,o;r.oncomplete=()=>t(s),r.onabort=()=>i(o||new Error("Could not update the library. Check available storage."));function a(h,f){h.onsuccess=()=>{try{f(h.result)}catch(p){o=p,r.abort()}}}let[l,c,u]=["docs","library","folders"].map(h=>r.objectStore(h));e({docs:l,meta:c,folders:u,next:a,done:h=>{s=h}})})}function Wd(n,e,t,i=""){return sh(n,({docs:r,meta:s,folders:o,next:a,done:l})=>{a(o.getAllKeys(),c=>a(s.getAllKeys(),u=>{let h=new Set(u),f=e;for(let g=1;h.has(f);g++)f=e+" ("+g+")";let p=Hd(f,t,c.includes(i)?i:"");r.add(t,f),s.add(p),l(p)}))})}function Bx(n,e){if(!e||n.id!==e.id)throw Error("This item changed in another window. Reopen the library.")}function Ox(n,e,t){return sh(n,({docs:i,meta:r,next:s})=>s(r.get(e.name),o=>{Bx(e,o),i.put(t,e.name),r.put({...o,modified:Date.now(),count:t.strokes.length+(t.images?.length||0)+(t.models?.length||0),preview:null})}))}function kx(n,e,t){return sh(n,({meta:i,next:r})=>r(i.get(e.name),s=>{s?.id===e.id&&s.modified===e.modified&&i.put({...s,preview:t})}))}function Xd(n,e,t,i){return sh(n,({docs:r,meta:s,folders:o,next:a,done:l})=>{let c=e.folder===void 0,u=c?o:s;a(u.get(e.name),h=>{if(e.name&&Bx(e,h),t==="move"){a(o.getAllKeys(),f=>{if(i&&!f.includes(i))throw Error("Folder no longer exists.");s.put({...h,folder:i})});return}a(u.getAllKeys(),f=>{if(t==="duplicate"){a(r.get(e.name),g=>{let x=e.name+" copy";for(let m=2;f.includes(x);m++)x=e.name+" copy "+m;r.add(g,x),s.add({...h,name:x,id:Gd(),modified:Date.now()}),l(x)});return}let p=t==="delete";if(!p&&f.includes(i)&&i!==e.name)throw Error("That name is already in use.");if(!(i===e.name&&!p)){if(t==="new"){o.add({name:i,id:Gd()});return}u.delete(e.name),p||u.add({...h,name:i}),c?a(s.getAll(),g=>{for(let x of g)x.folder===e.name&&s.put({...x,folder:p?"":i})}):(p||a(r.get(e.name),g=>r.add(g,i)),r.delete(e.name))}})})})}var Hx=32*1024*1024,Gx="Arcline",Wx=1,Ts=n=>Number.isFinite(n)&&Math.abs(n)<=1e7,No=n=>Ts(n)&&n>0,Pi=(n,e=3)=>Array.isArray(n)&&n.length===e&&n.every(Ts);function Ke(n){if(!n)throw new Error("Invalid Arcline project. Choose an intact backup.")}function Xx({strokes:n,guide:e,camera:t,surfaces:i,presets:r,activeBrush:s,groups:o,activeGroup:a,solo:l,images:c,shots:u,environment:h,models:f}){Ke(Array.isArray(n));let p=new Set;o!==void 0&&(Ke(Array.isArray(o)&&o.length>0&&o.length<=512),o=o.map(_=>(Ke(Number.isSafeInteger(_?.id)&&_.id>0&&!p.has(_.id)&&typeof _.name=="string"&&_.name.trim()&&_.name.length<=64&&typeof _.hidden=="boolean"),p.add(_.id),{id:_.id,name:_.name,hidden:_.hidden})),Ke(p.has(a)&&(l==null||p.has(l))));let g=0,x=n.map(_=>{Ke(_&&typeof _.color=="string"&&/^#[0-9a-f]{6}$/i.test(_.color));let{color:b,p:M}=_;if(Ke(Array.isArray(M)&&M.length>=8&&M.length%4===0),g+=M.length/4,g>3e5)throw new Error("Project exceeds the 300,000 point limit.");Ke(M.every((v,w)=>w%4===3?No(v):Ts(v)));let y={color:b,p:M};return o&&(Ke(p.has(_.group)),y.group=_.group),_.brush!==void 0&&(Ke(fu(_.brush)&&b===_.brush.color&&Pi(_.normal)&&Math.abs(Math.hypot(..._.normal)-1)<.001),y.brush=du(_.brush),y.normal=_.normal,_.tone!==void 0&&(Ke(Pi(_.tone,M.length/4)&&_.tone.every(v=>v>=0&&v<=1)),y.tone=_.tone),_.flow!==void 0&&(Ke(Pi(_.flow,M.length/4)&&_.flow.every(v=>v>=0&&v<=1)),y.flow=_.flow)),y}),m=Vx(e),d={strokes:x,guide:m,camera:zx(t)};if(h!==void 0&&(d.environment=M0(h,Ke)),u!==void 0&&(Ke(Array.isArray(u)&&u.length<=64),d.shots=u.map(_=>(Ke(typeof _?.name=="string"&&_.name.trim()&&_.name.length<=64),{name:_.name,camera:zx(_.camera)}))),o&&Object.assign(d,{groups:o,activeGroup:a,...l!==void 0?{solo:l}:{}}),c!==void 0){Ke(Array.isArray(c)&&c.length<=2),d.images=c.map(_=>{Ke(_&&typeof _.name=="string"&&_.name.trim()&&_.name.length<=80);let{name:b,data:M,aspect:y,mode:v,matrix:w,opacity:T}=_;return Ke(typeof M=="string"&&M.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(M)),Ke(No(y)&&["trace","view","hidden","board"].includes(v)),Ke(Number.isInteger(T)&&T>=0&&T<=100),Ke(Pi(w,16)&&w[3]===0&&w[7]===0&&w[11]===0&&w[15]===1),{name:b,data:M,aspect:y,mode:v,matrix:w,opacity:T}});for(let _ of["trace","board"])Ke(c.filter(b=>b.mode===_).length<=1)}return f!==void 0&&(d.models=m0(f,Ke),Ke([...d.models,...d.images||[]].filter(_=>_.mode==="trace").length<=1)),s!==void 0&&(Ke(fu(s)),d.activeBrush=du(s)),r!==void 0&&(Ke(Array.isArray(r)&&r.length<=64),d.presets=r.map(_=>(Ke(typeof _?.name=="string"&&_.name.trim().length>0&&_.name.length<=48&&fu(_.brush)),{name:_.name,brush:du(_.brush)}))),i!==void 0&&(Ke(Array.isArray(i)&&i.length<=12&&i.every(Boolean)),d.surfaces=i.map(Vx)),d}function zx(n){Ke(n);let{yaw:e,pitch:t,d:i,target:r,flat:s,focal:o,pin:a}=n;Ke(Ts(e)&&Ts(t)&&Math.abs(t)<=Math.PI/2&&No(i)&&Pi(r)&&typeof s=="boolean");let l={yaw:e,pitch:t,d:i,target:r,flat:s};return o!==void 0&&(Ke(Ts(o)&&o>=10&&o<=500),l.focal=o),a!==void 0&&(Ke(Pi(a)),l.pin=a),l}function Vx(n){let e=null;if(n?.kind==="Bend"||n?.kind==="Loft"){let{kind:t,pos:i,uv:r,ids:s}=n;Ke(Array.isArray(i)&&i.length>=9&&i.length<=18e4&&i.length%3===0&&i.every(Ts)),Ke(Pi(r,i.length/3*2)),Ke(Array.isArray(s)&&s.length>=3&&s.length<=36e4&&s.length%3===0),Ke(s.every(o=>Number.isInteger(o)&&o>=0&&o<i.length/3)),e={kind:t,pos:i,uv:r,ids:s}}else if(n?.matrix!==void 0){let{kind:t,size:i,segments:r,matrix:s}=n;Ke(["Cube","Pyramid","Tube","Sphere"].includes(t)&&No(i)),Ke(Number.isInteger(r)&&r>=1&&r<=64),Ke(Pi(s,16)&&s[3]===0&&s[7]===0&&s[11]===0&&s[15]===1),e={kind:t,size:i,segments:r,matrix:s}}else if(n!==null){Ke(n&&["Curve","Plane","Sphere"].includes(n.kind));let{kind:t,center:i,q:r,w:s,h:o,points:a}=n;Ke(Pi(i)&&Pi(r,4)&&Math.abs(Math.hypot(...r)-1)<.001&&No(s)&&No(o)),t==="Curve"&&Ke(Array.isArray(a)&&a.length>=2&&a.length<=1e5&&a.every(l=>Pi(l))),e={kind:t,center:i,q:r,w:s,h:o,points:t==="Curve"?a:void 0}}return e}function oh(n,e){let t=new Blob([JSON.stringify({format:Gx,version:Wx,name:n,...Xx(e)})],{type:"application/json"});if(t.size>Hx)throw new Error("Project exceeds the 32 MB backup limit.");let i=document.createElement("a");i.download=n.replace(/[^\p{L}\p{N} _()-]/gu,"-")+".arcline.json",i.href=URL.createObjectURL(t),document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}async function qx(n){if(n.size>Hx)throw new Error("Choose a project under 32 MB.");let e=await n.text(),t;try{t=JSON.parse(e)}catch{Ke(!1)}if(Ke(t?.format===Gx),t.version!==Wx)throw new Error("Unsupported backup version. Check for an Arcline update.");Ke(typeof t.name=="string"&&t.name.trim().length>0);let i=t.name.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,80);Ke(i);let r=Xx(t);if(r.environment?.backdrop)try{await kr(r.environment.backdrop)}catch{Ke(!1)}if(r.images)try{await Promise.all(r.images.map(kr))}catch{Ke(!1)}return{name:i,data:r}}var Ve=n=>document.getElementById(n);function wn(n,e="",t=""){let i=document.createElement(n);return i.className=e,i.textContent=t,i}function rl(n,e,t=""){let i=wn("button",t,n);return i.onclick=e,i}function Yx(n,{open:e,start:t,toast:i,popup:r}){let s=[],o=[],a="",l=!1,c=0,u=Ve("manage"),h=Ve("entry"),f=Ve("destination"),p=y=>i(y.message,5e3);function g(y="",v=!1){a=y,l=v,Ve("query").value="",Ve("workspace").scrollTop=0,M()}async function x(){let y=++c;[s,o]=await Promise.all([Vr(n,"library"),Vr(n,"folders")]),o.some(v=>v.name===a)||(a=""),M();for(let v of s)if(!(v.preview||!v.count)){if(await new Promise(requestAnimationFrame),y!==c||Ve("library").hidden)return;try{let w=await Vr(n,"docs",v.name);if(y!==c||Ve("library").hidden)return;if(!w)continue;v.preview=await ju(w);for(let T of document.querySelectorAll("#library img[data-key]"))T.dataset.key===v.id&&(T.src=v.preview);await kx(n,v,v.preview)}catch(w){console.warn("Preview unavailable",w)}}}function m(){Ve("editor").hidden=!0,Ve("library").hidden=!1,Ve("menu").hidden=!0,Ve("query").value="",i(""),x().catch(p)}function d(y,v){let w=y.folder===void 0,T=v==="delete",A=v==="move";Ve("question").textContent=v==="new"?"New folder":A?"Move project":(T?"Delete ":"Rename ")+(w?"folder":"project"),Ve("explain").textContent=T?"\u201C"+y.name+"\u201D"+(w?" will be removed. Its projects will stay in All projects.":" will be permanently deleted from this device. This cannot be undone."):A?y.name:"",h.hidden=T||A,h.value=h.hidden?"":y.name,f.hidden=!A,A&&(f.replaceChildren(new Option("All projects (no folder)",""),...o.map(S=>new Option(S.name,S.name))),f.value=y.folder),Ve("warning").textContent="",Ve("confirm").classList.toggle("danger",T),Ve("confirm").textContent=T?"Delete":A?"Move":v==="new"?"Create":"Save",Ve("change").onsubmit=async S=>{S.preventDefault();let E=A?f.value:h.value.trim();if(!h.hidden&&!E){Ve("warning").textContent="Enter a name.";return}Ve("confirm").disabled=!0;try{await Xd(n,y,v,E),w&&a===y.name&&v!=="new"&&(a=T?"":E),v==="new"&&(l=!1,a=""),Ve("query").value="",u.close(),x().catch(p),A&&i(E?"Moved to "+E:"Removed from folder")}catch(R){Ve("warning").textContent=R.message}finally{Ve("confirm").disabled=!1}},u.showModal(),h.hidden||(h.focus(),h.select())}function _(y){let v=rl("\u2022\u2022\u2022",()=>{let w=[["Rename",()=>d(y,"rename")]];y.folder!==void 0&&w.push(["Duplicate",async()=>{try{let T=await Xd(n,y,"duplicate");Ve("query").value="",x().catch(p),i("Created "+T)}catch(T){p(T)}}],["Move to folder",()=>d(y,"move")],["Export project",async()=>{try{oh(y.name,await Vr(n,"docs",y.name))}catch(T){p(T)}}]),w.push(["Delete",()=>d(y,"delete")]),r(v,w)},"more");return v.setAttribute("aria-label","Options for "+y.name),v}function b(y){let v=wn("img");return v.alt="",v.dataset.key=y.id,y.preview&&(v.src=y.preview),v}function M(){let y=Ve("query").value.trim().toLowerCase();Ve("all").classList.toggle("on",!l&&!a),Ve("recent").classList.toggle("on",l),Ve("heading").textContent=a||(l?"Recent":"All projects"),Ve("sort").hidden=l,Ve("directories").replaceChildren(),Ve("folderGrid").replaceChildren(),Ve("folderGrid").hidden=!!(l||a||y||!o.length);let v=s.slice().sort((T,A)=>A.modified-T.modified||T.name.localeCompare(A.name));for(let T of o){let A=rl("",()=>g(T.name),a===T.name?"on":"");A.append(Ve("makeFolder").querySelector("svg").cloneNode(!0),wn("span","",T.name));let S=wn("div","dir");S.append(A,_(T)),Ve("directories").append(S);let E=v.filter(B=>B.folder===T.name),R=wn("article","folderTile"),C=rl("",()=>g(T.name)),P=wn("div","mosaic");for(let B=0;B<4;B++)P.append(E[B]?.count?b(E[B]):wn("span"));let U=wn("div","caption");U.append(wn("b","",T.name),wn("small","",E.length+" project"+(E.length===1?"":"s"))),C.append(P,U),R.append(C,_(T)),Ve("folderGrid").append(R)}let w=v.filter(T=>(!a||T.folder===a)&&T.name.toLowerCase().includes(y));l?w=w.slice(0,12):Ve("sort").value==="name"&&w.sort((T,A)=>T.name.localeCompare(A.name)),Ve("total").textContent=(y?"Results":"Sketches")+" \xB7 "+w.length,Ve("cards").replaceChildren(),w.length||Ve("cards").append(wn("p","empty",y?"No matching sketches.":"No sketches here yet."));for(let T of w){let A=wn("article","sketch"),S=rl("",()=>e(T.name).catch(p),"openSketch");S.setAttribute("aria-label","Open "+T.name);let E=wn("div","art");T.count?E.append(b(T)):E.append(wn("span","","Blank sketch"));let R=wn("div","caption"),C=T.modified?new Date(T.modified).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):"On this device";R.append(wn("b","",T.name),wn("small","",[T.folder,C].filter(Boolean).join(" \xB7 "))),S.append(E,R),A.append(S,_(T)),Ve("cards").append(A)}y||Ve("cards").append(rl("\uFF0B  New sketch",()=>t(),"newTile"))}return Ve("abort").onclick=()=>u.close(),Ve("all").onclick=()=>g(),Ve("recent").onclick=()=>g("",!0),Ve("newFolder").onclick=Ve("makeFolder").onclick=()=>d({name:""},"new"),Ve("sort").onchange=Ve("query").oninput=M,Ve("start").onclick=()=>t(),Ve("bring").onclick=()=>Ve("backup").click(),Ve("learn").onclick=()=>Ve("intro").showModal(),Ve("workspace").onscroll=Ve("directories").onscroll=()=>Ve("menu").hidden=!0,{show:m,folder:()=>a}}function Zx(){let n=[],e="#202e42",t="#f24930",i="#ffefcf",r="#ffb42c",{sin:s,cos:o,sqrt:a,PI:l}=Math,c=l*2;function u(d,_,b){n.push({color:d,p:b.flatMap(M=>[...M,_])})}function h(d,_,b,M){u(d,_,Array.from({length:b+1},(y,v)=>M(v/b)))}function f(d,_,b){h(d,_,44,M=>b(M*c))}let p=(d,_,b=0)=>{let M=.12+.4*Math.pow(Math.max(0,1-((d-.48)/2.86)**2),1.2)+b;return[d,.03-.06*d+M*o(_),M*s(_)]};for(let d=0;d<80;d++)h(d>=16&&d<=19||d>=61&&d<=64?t:i,.026,32,_=>p(-2.36+3.99*_,d*c/80));for(let d of[0,1.15,1.6,2.1,l,-1.15,-1.6,-2.1])h(e,.012,35,_=>p(-2.36+4*_,d,.028));for(let d=0;d<22;d++)f(t,.03,_=>p(1.13+d*.025,_,.024));for(let d of[-2.32,-1.78,1.13,1.67])f(e,.02,_=>p(d,_,.053));for(let d=0;d<17;d++)f(e,.032,_=>[1.66,-.07+d*.026*s(_),d*.026*o(_)]);function g(d,_,b,M){let y=(v,w)=>[b+w*M*(1-.12*v*v)*a(Math.max(0,1-Math.pow(v,18))),d+.1*v*v+.06*(1-w*w),_*v];for(let v=0;v<=52;v++)h(v<4?r:t,M/46,64,w=>y(w*2-1,v/26-1));for(let v of[-1,1])h(e,.022,90,w=>{let T=y(w*2-1,v);return T[1]+=.014,T});for(let v of[-.93,-.9,-.87,-.68,-.46,-.24,0,.24,.46,.68,.87,.9,.93])h(Math.abs(v)>=.87?i:"#b43128",Math.abs(v)>=.87?.052:.009,16,w=>{let T=y(v,w*2-1);return T[1]+=.018,T})}g(-.24,3.16,.33,.68),g(1.12,3.3,.52,.71),g(.15,1.18,-1.97,.41);for(let d of[-1,1]){for(let b of[-.1,.83])u(e,.034,[[b,-.18,d*2.15],[b+.19,1.14,d*2.31]]),u(e,.032,[[b,.28,d*.29],[b+.12,1.14,d*.72]]),u(e,.009,[[b,-.18,d*2.15],[b+.12,1.14,d*.72]]),u(e,.009,[[b,-.18,d*.54],[b+.19,1.14,d*2.31]]);let _=d*.57;u(e,.042,[[-.18,-.34,d*.31],[.82,-.96,_],[1.23,-.27,d*.31]]);for(let b=1;b<=9;b++)f(b<4?r:e,.04,M=>[.82+b*.03*o(M),-.96+b*.03*s(M),_]);f(i,.018,b=>[.82+.14*o(b),-.96+.14*s(b),_+d*.04]);for(let b=0;b<3;b++)u(e,.026,[[.75+b*.095,.14,d*.526],[.71+b*.095,-.025,d*.56]])}let x=d=>[-2.08+.39*o(d)+.1*s(d),.23+.82*s(d),0];for(let d=0;d<28;d++)h(t,.024,30,_=>{let[b,M,y]=x(_*l);return[-2.08+(b+2.08)*d/27,M,y]});h(e,.024,40,d=>x(d*l));for(let d=0;d<18;d++)f(d<13?e:r,.024,_=>[-.65+.42*d/17*o(_),.449+.075*o(_),.25*d/17*s(_)]);for(let d=0;d<16;d++)h("#68c9e8",.018,24,_=>[-.31+.14*s(_*l)*d/15,.53+.26*s(_*l),.27*o(_*l)]);h(e,.02,24,d=>[-.31,.53+.26*s(d*l),.27*o(d*l)]);let m=(d,_)=>[1.86,-.07+_*o(d),_*s(d)];for(let d of[-.53,l-.53]){h(e,.078,16,_=>m(d,.1+_*1.03)),u(r,.079,[m(d,1),m(d,1.11)]);for(let _=0;_<2;_++)h("#677b8e",.009,20,b=>m(d+.2+_*.25+b*.86,1.18+_*.09))}for(let d=0;d<11;d++)f(r,.028,_=>[1.84+d*.019,-.07+.19*o(_)*a(1-d*d/101),.19*s(_)*a(1-d*d/101)]);for(let d=0;d<3;d++)h("#8fabb9",.013,22,_=>[-2.6-_*(.65+d*.28),.19+d*.14+.1*_*_,.1*d]);return n}var Zd=["X","Y","Z"],Dw=["#e24739","#099565","#2773e0"],Uw=Zd.map((n,e)=>new D().setComponent(e,1)),ah=n=>n.x.toFixed(2)+","+n.y.toFixed(2),Nw=2*Math.PI;function Jx(n){let e=si(),t=-n.clone().applyMatrix4(e.matrixWorldInverse).z;if(t<e.near||t>e.far)return null;let i=n.clone().project(e),r=(1+i.x)*innerWidth/2,s=(1-i.y)*innerHeight/2,o=ue.flat?0:Ht()/ue.d,a=e.quaternion.clone().invert(),l=Uw.map(c=>{let u=c.clone().applyQuaternion(a);return{x:u.x+(r-innerWidth/2)*o*u.z,y:-u.y+(s-innerHeight/2)*o*u.z,z:u.z}});return{x:r,y:s,axes:l,factor:o}}function Fw(n,e,t){let r=Math.hypot(n.z,e.z)<.001?0:Math.atan2(e.z,n.z)-Math.PI/2,s=[];for(let o=0;o<=80;o++){let a=r+Nw*o/80,l=t*Math.cos(a),c=t*Math.sin(a);s.push(ah({x:n.x*l+e.x*c,y:n.y*l+e.y*c}))}return["M"+s.slice(0,41).join("L"),"M"+s.slice(40).join("L")]}function qd(n,e,t){return'<path d="'+n+'" stroke="white" stroke-width="'+(e+3)+'"/><path d="'+n+'" stroke="'+t+'" stroke-width="'+e+'"/>'}function Yd(n){return'<path class="grabAxis" d="'+n+'" stroke="transparent" stroke-width="26"/>'}function Bw(n,e,t,i){return'<text x="'+e+'" y="'+t+'" fill="'+i+'">'+n+"</text>"}function $x(n,e,t,i){let r=e&&Jx(e);if(n.toggleAttribute("hidden",!r),!r)return;let{x:s,y:o,axes:a}=r,l=It.clamp(Math.min(innerWidth,innerHeight)*.15,76,108),c=[],u=[],h=[];for(let g=0;g<3;g++){let x=Zd[g],m=Dw[g],d=a[g],_='<g data-handle="'+x+'" aria-label="'+t+" "+x+'" opacity="'+(!i||i===x?1:.35)+'"><title>'+t+" "+x+"</title>",b=i===x?6:4;if(t==="Rotate"){let[C,P]=Fw(a[(g+1)%3],a[(g+2)%3],l*.85);c.push(_+'<g opacity=".54" stroke-dasharray="6 6">'+qd(P,b,m)+"</g>"+Yd(P)+"</g>"),u.push(_+qd(C,b,m)+Yd(C)+"</g>");continue}let M=Math.hypot(d.x,d.y);if(M<.18)continue;let y=d.x/M,v=d.y/M,w=h.some(C=>y*C.x+v*C.y>.95);w&&(y=-y,v=-v),h.push({x:y,y:v});let T=l*Math.max(.6,Math.min(1,M)),A=T-(t==="Move"?14:0),S="M0,0L"+ah({x:y*A,y:v*A}),E="translate("+ah({x:T*y,y:T*v})+")",R=t==="Move"?'<g transform="rotate('+Math.atan2(v,y)*180/Math.PI+')"><path d="M7 0L-18 -10Q-14 0 -18 10Z" fill="'+m+'" stroke="white" stroke-width="2"/><path d="M4 0L-15 0 -17 8Z" fill="#162844" opacity=".22" stroke="none"/></g>':'<rect x="-10" y="-10" width="20" height="20" rx="3" fill="'+m+'" stroke="white" stroke-width="2"/><path d="M-8 -8H8L4 -4H-4V4L-8 8Z" fill="white" opacity=".32" stroke="none"/>';c.push(_+qd(S,b,m)+Yd(S)+"</g>"),u.push(_+'<g transform="'+E+'">'+R+Bw((w?"\u2212":"")+x,y*22,v*22,m)+'<circle class="grabTip" r="20" fill="transparent"/></g></g>')}let f=t==="Move"?"View":t==="Rotate"?"Free":"All",p=t==="Scale"?'<rect x="-12" y="-12" width="24" height="24" rx="5"/>':'<circle r="14"/>';n.innerHTML='<defs><radialGradient id="pivotBall" cx=".35" cy=".28" r=".75"><stop stop-color="#fff"/><stop offset=".42" stop-color="#c5d5e5"/><stop offset="1" stop-color="#435873"/></radialGradient></defs><g transform="translate('+ah(r)+')" stroke-linecap="round" stroke-linejoin="round">'+c.join("")+u.join("")+'<g data-handle="'+f+'" aria-label="'+t+" "+f+'" fill="url(#pivotBall)" stroke="white" stroke-width="2"><title>'+t+" "+f+"</title>"+p+'<circle class="grabTip" r="20" fill="transparent" stroke="none"/></g></g>'}function Kx(n,e,t,i){let{x:r,y:s,axes:o,factor:a}=Jx(n),l=Zd.indexOf(t),c=i.clientX-r,u=i.clientY-s;if(l<0)return(g,x)=>e==="Scale"?[g-x,0]:[g,x];let h=o[l];if(e==="Rotate"){let g=o[(l+1)%3],x=o[(l+2)%3],m=g.x*x.y-g.y*x.x;if(Math.abs(m)<.12){let M=x.x*g.z-g.x*x.z,y=x.y*g.z-g.y*x.z;return(v,w)=>[v*M+w*y,0]}let d=(M,y)=>Math.atan2(g.x*y-g.y*M,x.y*M-x.x*y),_=d(c,u),b=0;return(M,y)=>{let v=c+M,w=u+y;if(Math.hypot(v,w)>8){let T=d(v,w);b+=Math.atan2(Math.sin(T-_),Math.cos(T-_)),_=T}return[It.radToDeg(b)/.6,0]}}let f=Math.hypot(h.x,h.y),p=c*h.x+u*h.y<0?-1:1;return(g,x)=>{let m=(g*h.x+x*h.y)/f;if(e==="Scale")return[p*m,0];let d=m/f;return[d/Math.max(.1,1+d*h.z*a),0]}}var ai=n=>document.getElementById(n),lh={X:new D(1,0,0),Y:new D(0,1,0),Z:new D(0,0,1)},Jd={Move:["View","X","Y","Z"],Rotate:["View","X","Y","Z","Free"],Scale:["All","X","Y","Z"]},$d=new Ue;function jx(n,e){let t=new lt,i=new D;for(let{p:l}of n)for(let c=0;c<l.length;c+=4)t.expandByPoint(i.fromArray(l,c));let r=e||t.getCenter(new D),s=si(),o=-i.copy(r).applyMatrix4(s.matrixWorldInverse).z,a=Ht()*(ue.flat?1:Math.max(.01,o)/ue.d);return{pivot:r,unit:a,right:lh.X.clone().applyQuaternion(s.quaternion),up:lh.Y.clone().applyQuaternion(s.quaternion),normal:lh.Z.clone().applyQuaternion(s.quaternion)}}function Ow({pivot:n,unit:e,right:t,up:i,normal:r},s,o,a,l,c){let u=lh[o],h=Math.abs(a)>=Math.abs(l)?a:-l,f=new Ue,p,g=1;if(s==="Move"){c&&!u&&(Math.abs(a)>=Math.abs(l)?l=0:a=0);let x=u?u.clone().multiplyScalar(h*e):t.multiplyScalar(a*e).addScaledVector(i,-l*e);f.makeTranslation(x),p=(u?o+" "+h.toFixed(0):a.toFixed(0)+" / "+(-l).toFixed(0))+" px"}else{if(s==="Rotate"){let x=o==="Free",m=x?i.multiplyScalar(a).addScaledVector(t,l).normalize():u||r,d=(x?Math.hypot(a,l):h)*.6;c&&(d=Math.round(d/15)*15),d&&f.makeRotationAxis(m,It.degToRad(d)),p=d.toFixed(1)+"\xB0"}else{let x=It.clamp(2**(h/120),.05,20);u||(g=x),f.makeScale(...["X","Y","Z"].map(m=>!u||o===m?x:1)),p=Math.round(x*100)+"%"}f.premultiply(new Ue().makeTranslation(n)),f.multiply(new Ue().makeTranslation(-n.x,-n.y,-n.z))}return{matrix:f,radius:g,label:p}}function kw(n,e,t){let i=new D;return new Map([...n].map(r=>{let s=r.p.slice();for(let a=0;a<s.length;a+=4)i.fromArray(s,a).applyMatrix4(e).toArray(s,a),s[a+3]*=t;let o={...r,p:s};return r.normal&&(o.normal=i.fromArray(r.normal).transformDirection(e).toArray()),[r,o]}))}function Qx({begin:n,finish:e,placement:t}){let i="Move",r="View",s=!1,o=null,a=ai("transform"),l=ai("pad"),c=ai("readout"),u=ai("stick"),h=ai("gizmo"),f=ai("toggleGizmo"),p=!0,g=null,x=!1;function m(){x||(x=!0,requestAnimationFrame(()=>{if(x=!1,!p||a.hidden){h.setAttribute("hidden","");return}let v=o?o.frame.pivot.clone():g||t()?.center;o?.result&&v?.applyMatrix4(o.result.matrix),$x(h,v,i,o?r:null)}))}$u(m),f.onclick=()=>{p=!p,f.setAttribute("aria-pressed",String(p)),f.classList.toggle("on",p),m()};function d(){c.textContent=r==="View"&&i==="Move"||r==="Free"?"Drag in any direction":"Drag right or up to increase",u.style.transform="",m()}function _(){for(let w of ai("modes").children)w.classList.toggle("on",w.dataset.mode===i);let v=Jd[i].map(w=>{let T=document.createElement("button");return T.textContent=w,T.dataset.dir=w,T.classList.toggle("on",w===r),T.onclick=()=>{r=w,_()},T});ai("directions").replaceChildren(...v),u.replaceChildren(document.querySelector('[data-mode="'+i+'"] svg').cloneNode(!0)),ai("snapEdit").disabled=i==="Scale",ai("snapEdit").classList.toggle("on",s&&i!=="Scale"),d()}for(let v of ai("modes").children)v.onclick=()=>{i=v.dataset.mode,Jd[i].includes(r)||(r=Jd[i][0]),_()};ai("snapEdit").onclick=()=>{s=!s,_()};function b(v,w){if(o||v.button!==0)return;let T=t(),A=T?[]:n();if(!T&&!A?.size)return;let S=jx(A,T?.center);w?(r=w,_(),h.setPointerCapture(v.pointerId)):l.setPointerCapture(v.pointerId),o={id:v.pointerId,x:v.clientX,y:v.clientY,lines:A,target:T,frame:S,map:w?Kx(S.pivot,i,w,v):null},m(),l.classList.add("held")}l.onpointerdown=v=>b(v),h.onpointerdown=v=>{let w=v.target.closest("[data-handle]")?.dataset.handle;w&&p&&!a.hidden&&b(v,w)};function M(v){if(v.pointerId!==o?.id)return;let w=v.clientX-o.x,T=v.clientY-o.y;!o.track&&Math.hypot(w,T)>3&&(o.track=Math.abs(w)>=Math.abs(T)?"x":"y");let A=r!=="Free"&&!(i==="Move"&&r==="View"),S=A&&o.track==="y"?0:w,E=A&&o.track==="x"?0:T,[R,C]=o.map?o.map(w,T):[S,E],P=Ow({...o.frame,right:o.frame.right.clone(),up:o.frame.up.clone()},i,r,R,C,s);c.textContent=P.label;let U=Math.min(1,24/(Math.hypot(w,T)||1));u.style.transform="translate("+w*U+"px,"+T*U+"px)",o.target?o.target.preview(P.matrix):Td(P.matrix),o.result=P,m()}function y(){o&&(o.target?o.target.preview($d):Td($d),o=null,l.classList.remove("held"),d())}return h.onpointermove=l.onpointermove=M,h.onpointerup=l.onpointerup=v=>{if(v.pointerId!==o?.id)return;M(v);let{lines:w,result:T,track:A,target:S}=o;y(),A&&!T.matrix.equals($d)&&(S?S.commit(T.matrix):e(kw(w,T.matrix,T.radius)))},l.onpointercancel=l.onlostpointercapture=v=>{v.pointerId===o?.id&&y()},h.onpointercancel=h.onlostpointercapture=l.onpointercancel,h.oncontextmenu=l.oncontextmenu=v=>v.preventDefault(),_(),{busy:()=>!!o,cancel:y,refresh:m,reset(){i="Move",r="View",s=!1,_()},show(v,w){g=v&&w?jx(w).pivot:null,a.hidden=!v,m(),ai("count").textContent=typeof v=="string"?v:v+" selected"}}}var Lt=n=>document.getElementById(n);function ey(n,e,t,i,r){let s=Lt("amount"),o=Lt("guideTip"),a=Lt("guideType"),l=n==="Bend",c=n==="Loft",u=Hu.includes(n),h=[],f=null,p,g,x=!1,m=Ht()*Math.min(innerWidth,innerHeight)*.49;function d(v,w,T,A){Lt("param").textContent=v,s.min=w,s.max=T,s.value=A}function _(){let v=Number(s.value);Lt("measure").textContent=v+(u?"":"%");try{u?(f.segments=v,t.show(f.kind),Gi(f)):c?(o.textContent=h.length+" rails \xB7 Tap strokes in order",Lt("undoRail").disabled=!h.length,bn(e.strokes,new Set(h)),f=h.length<2?null:E0(h,v/100),Gi(f)):(f=g?R0(p,g,v/100):null,Gi(f||p.sheet,p.weights))}catch(w){f=null,Gi(l?p.sheet:null,p?.weights),r(w.message)}Lt("doneGuide").disabled=!f}function b(){let v=T0(a.value,m);f&&(v.matrix=f.matrix),f=v,d("Segments",f.kind==="Cube"?1:f.kind==="Sphere"?6:3,f.kind==="Cube"?24:64,f.segments),_()}function M(v){p=C0(e.guide,si(),v),x=v,Lt("bendAxis").textContent=v?"Direction \xB7 Down":"Direction \xB7 Across",_()}function y(v){v&&!f||(t.cancel(),Lt("editor").classList.remove("building"),Lt("builder").hidden=Lt("guideActions").hidden=!0,s.oninput=a.onchange=Lt("bendAxis").onclick=Lt("undoRail").onclick=null,Lt("cancelGuide").onclick=Lt("doneGuide").onclick=null,i(v?f:null))}return Lt("guideTitle").textContent=u?"Primitive shape":n,Lt("undoRail").hidden=!c,Lt("bendAxis").hidden=!l,a.hidden=!u,l?(o.textContent="Trace an arc from the orange edge. Drag the slider to adjust depth.",d("Bend depth",-200,200,100),M(!1)):c?(d("Tension",0,100,65),_()):(o.textContent="Use the pad to position the guide.",a.value=n,t.reset(),b()),s.oninput=_,a.onchange=b,Lt("bendAxis").onclick=()=>{try{M(!x)}catch(v){r(v.message)}},Lt("undoRail").onclick=()=>{h.pop(),_()},Lt("cancelGuide").onclick=()=>y(!1),Lt("doneGuide").onclick=()=>y(!0),Lt("editor").classList.add("building"),Lt("builder").hidden=Lt("guideActions").hidden=!1,{solid:u,isLoft:c,isBend:l,cancel:()=>y(!1),placement(){return!u||!f?null:{center:Z0(),preview:J0,commit:v=>{f.matrix=new Ue().fromArray(f.matrix).premultiply(v).toArray(),_()}}},trace(v){if(v.length<3){r("Trace a longer arc.");return}g=v,_()},add(v){for(let w of v)if(!h.includes(w)){if(h.length>=32){r("A loft can use up to 32 rails.");break}h.push(w)}_()}}}var we=n=>document.getElementById(n),Kd=(n,e,t)=>Math.max(e,Math.min(t,n)),zw={Front:[0,0],Back:[Math.PI,0],Left:[-Math.PI/2,0],Right:[Math.PI/2,0],Top:[0,Math.PI/2-1e-4],Bottom:[0,-Math.PI/2+1e-4]},ch=n=>Kd(Do(n),10,500);function ty({state:n,store:e,save:t,toast:i,prepare:r}){let s=we("cameraPanel"),o=we("shotList"),a=we("timeline"),l=-1,c=0,u="Orbit",h=!1,f=!1,p=0,g=1,x=0,m=new Set,d=new WeakMap,_=()=>n().doc?.shots||[],b=()=>!s.hidden;function M(){if(!b())return;let{yaw:V,pitch:te,d:de,flat:me,pin:re}=ue,W=Math.round(ch(ue));we("perspective").classList.toggle("on",!me),we("ortho").classList.toggle("on",me),we("focalSlider").value=W,document.activeElement!==we("focalNumber")&&(we("focalNumber").value=W);for(let K of we("lenses").children)K.classList.toggle("on",!me&&+K.textContent===W);for(let K of we("cameraTools").children)K.classList.toggle("on",!h&&u===K.textContent);we("pinCam").textContent=h?"Cancel":re?"Unpin":"Pick pivot",we("pinCam").classList.toggle("on",h||!!re),we("pinHint").textContent=h?"Tap a stroke or floor point on the canvas.":re?"Orbit is pinned. Hide the marker with Pivot below.":"Hold one finger on a stroke or the floor to pin the orbit center.";let G=we("camStats");G.hidden=!we("showStats").checked;let $=K=>Math.round(K*180/Math.PI);G.textContent="XYZ  "+si().position.toArray().map(K=>K.toFixed(2)).join("  ")+`
Yaw `+$(V)+"\xB0   Pitch "+$(te)+`\xB0
Distance `+de.toFixed(2)+"   "+(me?"Ortho":W+" mm")}$u(M);function y(V=!1){f&&(f=!1,cancelAnimationFrame(p),we("playShots").textContent="Play",V&&t())}function v(){b()&&(y(!0),h=!1,x++,s.hidden=we("thirds").hidden=we("camStats").hidden=!0,we("editor").classList.remove("cameraMode"),o.replaceChildren(),m.clear())}function w(V){y(!0),h=!1,we("navTab").classList.toggle("on",!V),we("shotTab").classList.toggle("on",V),we("navigation").hidden=V,we("shots").hidden=!V,V?z():x++,M()}we("openCamera").onclick=()=>{d=new WeakMap,r(),s.hidden=!1,we("editor").classList.add("cameraMode"),we("thirds").hidden=!we("showThirds").checked,w(!1)},we("closeCamera").onclick=v,we("navTab").onclick=()=>w(!1),we("shotTab").onclick=()=>w(!0),we("showPivot").onchange=Bn,we("showThirds").onchange=()=>{we("thirds").hidden=!we("showThirds").checked},we("showStats").onchange=M;function T(){y(),Ka(n().name==="Cloud Racer"),t()}function A(V){y(),ue.focal=Kd(Math.round(V),10,500),ue.flat=!1,Bn()}function S(V=!ue.flat){y(),ue.flat=V,Bn(),t()}we("perspective").onclick=()=>S(!1),we("ortho").onclick=()=>S(!0),we("focalSlider").oninput=V=>A(+V.target.value),we("focalSlider").onchange=t,we("focalNumber").onchange=V=>{A(+V.target.value),V.target.value=ue.focal,t()},we("focalNumber").onkeydown=V=>{V.key==="Enter"&&V.target.blur()};for(let V of we("lenses").children)V.onclick=()=>{A(+V.textContent),t()};for(let V of we("cameraTools").children)V.onclick=()=>{u=V.textContent,h=!1,M()};for(let V of we("cardinal").children)V.onclick=()=>{let[te,de]=zw[V.textContent];Object.assign(ue,{yaw:te,pitch:de,flat:!0}),ue.pin&&ue.target.fromArray(ue.pin),Bn(),t()};we("resetCam").onclick=T,we("frameInk").onclick=()=>{let{ink:V,selected:te}=n();q0(te.size?[...te]:V)?t():i("No visible strokes to frame")};function E(){delete ue.pin,Bn(),t(),i("Pivot released")}we("pinCam").onclick=()=>{if(ue.pin)return E();h=!h,M()};function R(V,te){let de=X0(n().ink,V,te),me=h;h=!1,de?(ue.pin=de.toArray(),ue.target.copy(de),Bn(),t(),i("Pivot pinned")):me?(M(),i("No ink or floor here")):ue.pin?E():(T(),i("View reset"))}function C(){return m.size?[...m].sort((V,te)=>V-te):l<0?[]:[l]}function P(){let V=_().length,te=C();for(let[de,me]of[...o.children].entries())me.classList.toggle("activeShot",de===l),me.firstChild.checked=m.has(de);we("shotUp").disabled=!te.length||te[0]===0,we("shotDown").disabled=!te.length||te.at(-1)===V-1,we("renameShot").disabled=te.length!==1,we("deleteShot").disabled=!te.length,we("updateShot").disabled=l<0||m.size>0,we("addShot").disabled=V>=64,we("playShots").disabled=a.disabled=V<2,we("prevShot").disabled=c<=0,we("nextShot").disabled=c>=V-1,a.max=Math.max(1,V-1),a.value=c}function U(V){y(),_()[V]&&(m.clear(),l=V,c=V,Ss(_()[V].camera),P(),t(),o.children[V]?.scrollIntoView({block:"nearest"}))}function B(V){y(!0),m.delete(V)||m.add(V),P()}async function z(){let V=++x,te=_(),de=n().doc;o.replaceChildren(),te.length||(o.textContent="Frame the drawing, then save your first view.");for(let[re,W]of te.entries()){let G=document.createElement("div"),$=document.createElement("input"),K=document.createElement("button"),oe=new Image,Fe=document.createElement("span"),it=document.createElement("small");$.type="checkbox",$.setAttribute("aria-label","Mark "+W.name),$.onchange=()=>B(re);let F=d.get(W.camera);F&&(oe.src=F),oe.alt="",Fe.textContent=W.name,it.textContent=W.camera.flat?"Ortho":Math.round(ch(W.camera))+" mm",K.append(oe,Fe,it),K.title=W.name,K.setAttribute("aria-label","Recall "+W.name);let qe,Ie;K.onpointerdown=()=>{Ie=!1,qe=setTimeout(()=>{Ie=!0,B(re)},480)},K.oncontextmenu=be=>be.preventDefault(),K.onpointercancel=K.onpointerup=K.onpointerleave=()=>clearTimeout(qe),K.onclick=()=>{Ie||(m.size?B(re):U(re)),Ie=!1},G.append($,K),o.append(G)}P(),o.children[l]?.scrollIntoView({block:"nearest"});let me=innerWidth/innerHeight;for(let[re,W]of te.entries())if(!d.has(W.camera)){if(await new Promise(requestAnimationFrame),V!==x)return;try{let G=await ju({...de,camera:W.camera},Math.round(160*Math.min(1,me)),Math.round(160/Math.max(1,me)));if(V!==x)return;d.set(W.camera,G),o.children[re].querySelector("img").src=G}catch{V===x&&(o.children[re].querySelector("img").alt="View")}}}function O(V,te){y(),m.clear(),l=te,c=Math.max(0,te),e(V),z()}we("addShot").onclick=()=>{let V=_().slice(),te=l<0?V.length:l+1,de=1;for(;V.some(me=>me.name==="View "+de);)de++;V.splice(te,0,{name:"View "+de,camera:Hi()}),O(V,te)},we("updateShot").onclick=()=>{let V=_().slice();confirm("Replace the camera in "+V[l].name+"?")&&(V[l]={...V[l],camera:Hi()},O(V,l))},we("renameShot").onclick=()=>{let V=C()[0],te=_().slice(),de=prompt("View name",te[V].name)?.trim().slice(0,64);de&&(te[V]={...te[V],name:de},O(te,l))},we("deleteShot").onclick=()=>{let V=C();if(!confirm("Delete "+V.length+" saved view(s)?"))return;let te=_(),de=te.filter((me,re)=>!V.includes(re));O(de,de.indexOf(te[l]))};function J(V){let te=_().slice(),de=te[l],me=C(),re=m.size;for(let W of V>0?me.reverse():me)te.splice(W+V,0,te.splice(W,1)[0]);if(O(te,te.indexOf(de)),re){for(let W of me)m.add(W+V);P()}}we("shotUp").onclick=()=>J(-1),we("shotDown").onclick=()=>J(1),we("prevShot").onclick=()=>U(Math.ceil(c)-1),we("nextShot").onclick=()=>U(Math.floor(c)+1);function ee(V){let te=_(),de=Math.floor(V),me=te[de].camera,re=te[de+1]?.camera,W=V-de,G=W*W*(3-2*W),$=(K,oe)=>K+(oe-K)*G;if(c=V,!re||W===0)Ss(me);else{let K=re.yaw-me.yaw;Ss({yaw:me.yaw+Math.atan2(Math.sin(K),Math.cos(K))*G,pitch:$(me.pitch,re.pitch),d:Math.exp($(Math.log(me.d),Math.log(re.d))),target:me.target.map((oe,Fe)=>$(oe,re.target[Fe])),focal:$(ch(me),ch(re)),flat:G<.5?me.flat:re.flat})}l=Math.round(c),P()}return a.oninput=()=>{y(),ee(+a.value)},a.onchange=t,we("playShots").onclick=()=>{if(f)return y(!0);m.clear();let V=_().length-1;c>=V&&ee(0),f=!0,g=1,we("playShots").textContent="Pause";let te=performance.now();function de(me){if(!f)return;let re=Kd(me-te,0,100);te=me;let W=c+g*re*Number(we("shotSpeed").value)/1800;if(W>=V||W<0){let G=we("repeatShots").value;if(G==="Once"){ee(W<0?0:V),y(!0);return}G==="Swing"?(g*=-1,W=W>=V?2*V-W:-W):(g=1,W=W>=V?W-V:0)}ee(W),p=requestAnimationFrame(de)}p=requestAnimationFrame(de)},{open:b,close:v,reset:T,lens:A,projection:S,pin:R,pause:y,resetProject(){v(),c=0,l=-1,u="Orbit"},get mode(){return h?"Pivot":u},get picking(){return h}}}var ol,xr,Re=null,se=n=>document.getElementById(n),Li=se("stage"),li=se("menu"),Wt="pen",uh=!1,gr,ae,Gr=[],Bo=[],ny,In,ep=0,Se=null,Zt=new Map,ot=null,pr=null,oy=0,yt=new Set,np="color",dh=()=>Wt==="drop"||Wt==="pixel"||Wt==="inject",Kn=Nx({sampleColor(n,e){np=e,dn.close(),en.hide(),Dt(n),Le(n==="pixel"?"Drag to sample a visible pixel \xB7 Lift to use":"Sample active group ink or a reference board \xB7 Lift to use",0)},pen:()=>Dt("pen"),toast:Le,persist(n,e){ae={...ae,activeBrush:n,presets:e},$n()}}),mr=()=>Wt==="select"||Wt==="subtract",hn=[],kn=()=>ae?.models?.find(n=>n.mode==="trace")||ae?.images?.find(n=>n.mode==="trace"),tp=n=>n.map(e=>e.mode==="trace"?{...e,mode:"view"}:e),ay=Ax(gh,n=>{Wt==="drop"||Wt==="pixel"?Kn.sampled(n,np):Kn.color(n)},Le,()=>Wt==="drop"||Wt==="pixel"),ip=Lx({state:()=>({doc:ae,item:xr}),toast:Le,store(n,e){ae={...ae,environment:n},e&&$n()}}),dn=Ux({environment:ip,modelAction:ap,imageAction:gh,state:()=>({doc:ae,selected:yt}),toast:Le,edit:Jt,activate(n){ae={...ae,...n},yr(),$n()},pick(n){Dt("select"),Wr(new Set(n))},saveGuide:py,useGuide:n=>{if(kn())return op();Jt({guide:n}),Dt("pen")},hideBrush:()=>Kn.hide()}),en=Px(Le,()=>{dn.close(),Kn.hide()},$0),fn=ty({state:()=>({doc:ae,name:gr,ink:hn,selected:yt}),save:$n,toast:Le,store(n){ae={...ae,shots:n},$n()},prepare(){dn.close(),en.hide(),Kn.hide(),ci.hidden=!0,Le("")}});for(let n of["openStage","brushes","color","size","alpha"])se(n).addEventListener("click",en.hide);se("reflect").onclick=()=>{let n=zd(yt,en.mask);if(!n.length)return Le("Selection lies on the mirror plane");Jt({strokes:ae.strokes.concat(n)},new Set(n))};var Yi=Qx({placement:()=>Re?.placement?.(),begin:()=>!Se&&!ot&&mr()?Re?.liquid?Re.selection():yt:null,finish:n=>Re?.liquid?Re.transformed(n):Jt({strokes:ae.strokes.map(e=>n.get(e)||e)},new Set(n.values()))});function ll(n=yt){let e=mr();se("selection").hidden=!e,se("guideTools").hidden=Wt!=="guide",se("bend").disabled=!ae?.guide,se("surface").hidden=e,se("close").hidden=e||!ae?.guide&&!kn(),se("polarity").textContent=Wt==="subtract"?"Deselect":"Select",se("select").classList.toggle("on",e),se("editor").classList.toggle("selecting",e);for(let t of["clearPick","duplicate","removePick","reflect","liquify","restyle"])se(t).disabled=!n.size;Yi.show(e?n.size:0,e&&!Se?n:null)}function Wr(n){yt=n,dn.refresh(),bn(hn,yt),ll()}se("restyle").onclick=()=>{!yt.size||Re||Se||ot||(dn.close(),en.hide(),Kn.hide(),Le(""),Re=ex({selected:yt,ink:hn,presets:ae.presets,exit(n,e){Re=null,n.size?(Jt({strokes:ae.strokes.map(t=>n.get(t)||t)},e),Le("Style applied \xB7 Tap Clear to see true colors")):Wr(e)}}))};se("liquify").onclick=()=>{if(!yt.size||Re||Se||ot)return;dn.close(),en.hide(),Le("");let n=ae.strokes.reduce((e,t)=>e+t.p.length/4,0);Re=nx({selected:yt,ink:hn,total:n,controls:Yi,exit(e,t){Re=null,t&&(yt=new Set,Dt("pen")),e?Jt({strokes:ae.strokes.map(i=>e.get(i)||i)}):yr()}})};se("pickAll").onclick=()=>Wr(new Set(hn));se("clearPick").onclick=()=>Wr(new Set);se("duplicate").onclick=()=>{if(!yt.size)return;let n=ae.strokes.filter(e=>yt.has(e)).map(e=>({...e,p:e.p.slice()}));Jt({strokes:ae.strokes.concat(n)},new Set(n)),Le(n.length+" copied in place \xB7 Drag Move to separate",2e3)};se("removePick").onclick=()=>{yt.size&&Jt({strokes:ae.strokes.filter(n=>!yt.has(n))})};function Le(n,e=2400){clearTimeout(ny),se("toast").hidden=!n,se("toast").textContent=n,e&&(ny=setTimeout(()=>Le("",0),e))}async function $n(){let n=++ep;if(se("saved").textContent="Saving\u2026",!In)return se("saved").textContent="Session only",!1;try{return await Ox(In,xr,{...ae,camera:Hi()}),n===ep&&(se("saved").textContent="Saved locally"),!0}catch(e){return se("saved").textContent="Save failed",Le(e.message+" Export a backup.",5e3),!1}}function yr(){if(hn=_s(ae),yt.size){let n=new Set(hn);yt=new Set([...yt].filter(e=>n.has(e)))}dn.refresh(),bn(hn,yt),Gi(kn()?null:ae.guide),Ja(ae.models),Za(ae.images),ay(ae.images),se("surface").lastChild.textContent=kn()?.mesh?"Tracing model":kn()?"Tracing image":ae.guide?ae.guide.kind+" guide":"Add guide",se("close").hidden=!ae.guide,se("undo").disabled=!Gr.length,se("redo").disabled=!Bo.length,ll()}function Jt(n,e=new Set){Gr.push({doc:ae,selected:yt}),Gr.length>60&&Gr.shift(),yt=e,Bo=[],ae={...ae,...n},yr(),$n()}function ly(n,e){if(!n.length||Se||Re)return;e.push({doc:ae,selected:yt}),dn.clear();let t=n.pop(),i=ae.shots,r=ae.environment;ae=ae.activeBrush?{...t.doc,activeBrush:ae.activeBrush,...ae.presets?{presets:ae.presets}:{}}:t.doc,i&&(ae={...ae,shots:i}),r&&(ae={...ae,environment:r}),yt=mr()?t.selected:new Set,yr(),$n()}async function Vw(n){let[e,t]=await Promise.all([Vr(In,"library",n),Vr(In,"docs",n)]);if(!e||!t)throw Error("Project unavailable. Refresh the library.");ph(e,t)}function ph(n,e){fn.resetProject(),Hr=pr=null,cl(),ep++,yt=new Set,xr=n,gr=n.name,Gr=[],Bo=[],dn.close(),en.reset(),ae=S0(e),Kn.init(e),se("library").hidden=!0,se("editor").hidden=!1,$a(e.environment),Ss(e.camera),se("name").textContent=gr,Dt("pen"),yr(),se("saved").textContent=In?"Saved locally":"Session only",In&&localStorage.setItem("arcline-active",gr),Le(gr==="Cloud Racer"?"Drag to orbit \xB7 Pinch to zoom":"Draw with your pen \xB7 One finger orbits",3e3)}async function cy(){!In||Se||await $n()&&(dn.close(),hn=[],ae=null,gr=null,Gr=[],Bo=[],yt=new Set,$a(),bn([]),Gi(null),Za(),Ja(),ay(),ol.show())}se("backHome").onclick=cy;function Fo(n,e){let t=(typeof n=="string"?se(n):n).getBoundingClientRect();li.replaceChildren();for(let[i,r]of e){let s=document.createElement("button");s.textContent=i,s.classList.toggle("danger",i==="Delete"),s.onclick=()=>{li.hidden=!0,r()},li.append(s)}li.hidden=!1,li.style.left=Math.max(6,Math.min(innerWidth-li.offsetWidth-6,t.left))+"px",li.style.top=Math.max(4,Math.min(innerHeight-li.offsetHeight-4,t.top<innerHeight/2?t.bottom+10:t.top-li.offsetHeight-10))+"px",li.scrollTop=0}document.addEventListener("pointerdown",n=>{if(Yi.busy()||Se&&n.target!==Li||ot&&n.target.closest?.("#gizmo")){n.preventDefault(),n.stopPropagation();return}li.contains(n.target)||(li.hidden=!0)},!0);se("files").onclick=()=>Fo("files",[["Project library",cy],["\uFF0B New sketch",rp],["Export image",()=>wx(ae,gr,Le)],["Export 3D model",()=>Tx(ae,gr,Le)],["Export project",Hw],["Import project",()=>se("backup").click()]]);function Hw(){try{oh(gr,{...ae,camera:Hi()}),Le("Download requested \xB7 Check Downloads for your .arcline.json file")}catch(n){Le(n.message,5e3)}}se("backup").onchange=async n=>{let e=n.target.files[0];if(n.target.value="",!!e){if(!In){Le("Device storage unavailable. Enable storage to import.",5e3);return}try{let{name:t,data:i}=await qx(e),r=await Wd(In,t,i,ol.folder());ph(r,i),Le("Imported as "+r.name,3500)}catch(t){Le(t.message,5e3)}}};async function rp(){try{let n="Sketch "+new Date().toLocaleTimeString("en-GB"),e=Hi();Ka();let t={strokes:[],guide:eh("Plane"),camera:Hi()};Ss(e);let i=In?await Wd(In,n,t,ol.folder()):{name:n};ph(i,t)}catch(n){Le(n.message,5e3)}}se("add").onclick=rp;se("undo").onclick=()=>Re?.liquid?Re.step(!1):ly(Gr,Bo);se("redo").onclick=()=>Re?.liquid?Re.step(!0):ly(Bo,Gr);var ci=se("eraseCursor"),qi=se("eraseSize"),Xi=!1;try{let n=Number(localStorage.getItem("arcline-eraser"));n>=2&&n<=160&&(qi.value=n)}catch{}function sp(n,e){ci.style.left=n+"px",ci.style.top=e+"px",ci.hidden=!1}function mh(){let n=Wt==="erase";ci.hidden=!0,ci.style.width=ci.style.height=qi.value+"px",ci.classList.toggle("whole",Xi),se("editor").classList.toggle("erasing",n),se("eraseTools").hidden=!n,se("eraseValue").textContent=qi.value+" px",se("erase").lastChild.textContent=n&&Xi?"Vacuum":"Erase",se("eraseTip").textContent=Xi?"Remove entire strokes on contact.":"Cut through the center of a stroke.";for(let e of["partial","vacuum"]){let t=e==="vacuum"===Xi;se(e).classList.toggle("on",t),se(e).setAttribute("aria-pressed",String(t))}}qi.oninput=()=>{mh(),sp(innerWidth/2,innerHeight/2);try{localStorage.setItem("arcline-eraser",qi.value)}catch{}};qi.onchange=qi.onpointerup=qi.onblur=()=>{ci.hidden=!0};se("partial").onclick=()=>{Xi=!1,mh()};se("vacuum").onclick=()=>{Xi=!0,mh()};Li.onpointerleave=()=>{ci.hidden=!0,Re?.hide?.()};function Dt(n){if(n==="guide"&&kn())return op();if(dn.clear(),!Re){n!=="pen"&&Kn.hide(),se("inject").classList.toggle("on",n==="inject"),se("color").classList.toggle("on",n==="drop"||n==="pixel"),!["select","subtract"].includes(n)&&yt.size&&Wr(new Set),Wt=n;for(let e of["pen","guide","erase"])se(e).classList.toggle("on",e===n);ll(),n==="erase"?en.hide():Xi=!1,mh(),Li.style.cursor=n==="erase"?"none":dh()?"copy":"crosshair",n==="guide"?Le("Trace a profile to make a curved sheet",0):Le("")}}for(let n of["pen","erase","guide"])se(n).onclick=()=>{n==="pen"&&Wt==="pen"?en.toggleCorrection():(n==="erase"&&(Xi=Wt==="erase"&&!Xi),Dt(n))};se("select").onclick=()=>{Dt(Wt==="select"?"subtract":"select"),Le(Wt==="select"?"Sweep across strokes to add \xB7 Tap Select again to subtract":"Sweep across strokes to remove",1900)};function op(){Le("Tap \xD7 to stop tracing before making a guide.")}function uy(n,e){return x0(n,ue.target,Ht(),e)}function hh(n,e){let t=e.mode==="trace"?tp(ae.models||[]):(ae.models||[]).slice();t[n]=e,Jt({models:t,...e.mode==="trace"&&ae.images?{images:tp(ae.images)}:{}})}function hy(n,e){dn.close(),en.hide(),Kn.hide(),Dt("pen"),Gi(null),Re=gd(e,n,ae.models||[],Yi,Ja,uy,t=>{Re=null,t?(hh(n,t),Le("Trace the model with your pen \xB7 Orbit to reach other faces")):yr()},Le)}function ap(n,e,t){if(Re||Se||!ae)return;let i=ae.models||[],r=i[e];if(n==="import"){if(i.length>=Ou)return Le("Up to four models per sketch.");se("meshFile").click();return}if(r){if(n==="place")return hy(e,r);if(n==="preview")return Ja(i.map((s,o)=>e===o?{...s,opacity:t}:s));if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Jt({models:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Model name",r.name)?.trim().slice(0,80);s&&hh(e,{...r,name:s});return}if(n==="opacity")return hh(e,{...r,opacity:t});Dt("pen"),hh(e,{...r,mode:n}),n==="trace"&&dn.close()}}se("meshFile").onchange=async n=>{let e=n.target.files[0],t=xr,i=ae?.models,r=i||[];if(n.target.value="",!(!e||!ae))try{Le("Preparing mesh\u2026",0);let s=await g0(e,md-r.reduce((o,a)=>o+a.mesh.faces,0));if(t!==xr||!ae)return;if(Re||Se||r.length>=Ou||ae.models!==i)return Le("Finish the current action and try importing again.");hy(r.length,{...s,matrix:uy(s)})}catch(s){Le(s.message,4500)}};function lp(n){return y0(n,si(),ue.target,Ht())}function fh(n,e){let t=(ae.images||[]).map(i=>i.mode===e.mode&&["trace","board"].includes(e.mode)?{...i,mode:"view"}:i);t[n]=e,Jt({images:t,...e.mode==="trace"&&ae.models?{models:tp(ae.models)}:{}})}function fy(n,e){dn.close(),en.hide(),Kn.hide(),Dt("pen"),Gi(null),Re=gd(e,n,ae.images||[],Yi,Za,lp,t=>{Re=null,t?(fh(n,t),Le(t.mode==="board"?"Drag the board handle to move \xB7 Pinch to zoom":"Trace inside the blue border \xB7 \xD7 stops tracing")):yr()})}function gh(n,e,t){if(Re||Se||!ae)return;let i=ae.images||[],r=i[e];if(n==="import"){if(i.length>=2)return Le("Two images per sketch \xB7 Remove a reference to add another");se("photoFile").click();return}if(r){if(n==="place"){fy(e,{...r,mode:"trace",matrix:r.mode==="board"?lp(r):r.matrix});return}if(n==="preview"){r.mode==="board"?se("boardPhoto").style.opacity=t/100:Za(i.map((s,o)=>e===o?{...s,opacity:t}:s));return}if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Jt({images:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Image name",r.name)?.trim().slice(0,80);s&&fh(e,{...r,name:s});return}if(n==="opacity"){fh(e,{...r,opacity:t});return}Dt("pen"),fh(e,{...r,mode:n}),(n==="trace"||n==="board")&&dn.close()}}se("photoFile").onchange=async n=>{let e=n.target.files[0],t=xr;if(n.target.value="",!!e)try{Le("Preparing reference\u2026",0);let i=await zu(e);if(!ae||t!==xr)return;let r=ae.images?.length||0;if(Re||Se||r>=2)return Le("Finish the current action and try importing again.");fy(r,{...i,matrix:lp(i)})}catch(i){Le(i.message,4500)}};function al(n){if(!(Re||Se)){if(kn())return op();if(n==="Bend"&&!ae.guide){Le("Add a guide before bending.");return}if(n==="Loft"&&hn.length<2){Le("Draw at least two strokes before lofting.");return}en.hide(),dn.close(),Dt("guide"),Le("");try{Re=ey(n,{...ae,strokes:hn},Yi,e=>{Re=null,Dt("pen"),e?Jt({guide:e}):yr()},Le)}catch(e){Dt("pen"),yr(),Le(e.message)}}}var dy=Hu.map(n=>[n,()=>al(n)]);function py(){let n=ae.surfaces||[];if(n.length>=12){Le("Remove a saved guide first. Each sketch holds 12.");return}Jt({surfaces:[...n,ae.guide],guide:null}),Dt("pen"),Le("Guide saved \xB7 Find it under Add guide")}function Gw(){Fo("surface",ae.surfaces.map((n,e)=>[String(e+1)+" \xB7 "+n.kind,()=>{Fo("surface",[["Use "+n.kind+" guide",()=>{Jt({guide:n}),Dt("pen")}],["Remove saved guide",()=>{Jt({surfaces:ae.surfaces.filter((t,i)=>i!==e)}),Le("Removed \xB7 Undo to restore")}]])}]))}se("bend").onclick=()=>al("Bend");se("loft").onclick=()=>al("Loft");se("shapes").onclick=()=>Fo("shapes",dy);se("surface").onclick=()=>kn()?dn.resources():Fo("surface",[["Import image",()=>gh("import")],["Import model",()=>ap("import")],...ae.guide?[["Save guide",py]]:[],...ae.surfaces?.length?[["Saved guides ("+ae.surfaces.length+")",Gw]]:[],["View-facing plane",()=>Ww("Plane")],["Draw a curved guide",()=>Dt("guide")],["Bend",()=>al("Bend")],["Loft",()=>al("Loft")],...dy,["Free ink at view depth",my]]);function Ww(n){Jt({guide:eh(n)}),Dt("pen")}function my(){ae.guide&&Jt({guide:null}),Dt("pen"),Le("Free ink \xB7 strokes land at orbit depth")}se("close").onclick=()=>kn()?.mesh?ap("view",ae.models.indexOf(kn())):kn()?gh("view",ae.images.indexOf(kn())):my();se("home").onclick=fn.reset;se("axis").onclick=()=>{Ad(),$n()};se("grid").onclick=ip.grid;se("grid").classList.add("on");se("projection").onclick=()=>fn.projection();se("finger").onclick=()=>{se("finger").classList.toggle("on",uh=!uh),Le(uh?"Finger ink on \xB7 Two fingers pan and zoom":"One finger orbits")};se("inject").onclick=()=>{let n=Wt!=="inject";Dt(n?"inject":"pen"),n&&Le("Drag over active group ink to sample its brush",0)};se("info").onclick=()=>se("intro").showModal();se("dismiss").onclick=()=>se("intro").close();function cl(){Yr(),Yi.cancel(),Re?.abort?.(),ci.hidden=!0,Se=null,ot=null,Zt.clear(),Re?.liquid||Vi([]),ae&&!Re&&(bn(hn,yt),ll())}function cp(n){let e=n.clientX,t=n.clientY,i=Se;if(i.liquid){Re.move(e,t);return}if(i.frame){if(i.tool==="pixel"){let o=i.frame.getContext("2d").getImageData(e,t,1,1).data;i.source={color:"#"+Array.from(o.slice(0,3),a=>a.toString(16).padStart(2,"0")).join("")}}else i.source=i.inject(e,t);let s=i.source?.stroke?.brush;pl(e,t,i.frame,e,t,i.source?.color,i.source?i.tool==="inject"&&s?s.profile+" \xB7 "+s.width+" px \xB7 "+s.opacity+"% \xB7 "+s.pressure+" pressure \xB7 "+s.material:i.tool==="pixel"?"Canvas pixel":i.tool==="inject"?"Round \xB7 Legacy ink":"Ink color":"Active group only");return}if(i.rails){let s=i.prev||{x:e,y:t},o=Math.max(1,Math.ceil(Math.hypot(e-s.x,t-s.y)/6));for(let a=1;a<=o;a++){let l=i.rails(s.x+(e-s.x)*a/o,s.y+(t-s.y)*a/o);l&&i.hits.add(l)}i.prev={x:e,y:t};return}if(i.pick){let s=i.prev?Math.max(1,Math.ceil(Math.hypot(e-i.prev.x,t-i.prev.y)/6)):1;for(let o=1;o<=s;o++){let a=i.pick(e+((i.prev?.x??e)-e)*(1-o/s),t+((i.prev?.y??t)-t)*(1-o/s));a&&i.working.has(a)!==(i.tool==="select")&&(i.tool==="select"?i.working.add(a):i.working.delete(a),i.dirty=!0)}i.prev={x:e,y:t};return}if(i.erase){sp(e,t),i.erase.sweep(e,t)&&(i.dirty=!0);return}let r={x:e,y:t,pressure:n.pointerType==="pen"?n.pressure:0};en.correct&&(Ix(i,r,s=>{Se===i&&(Le(s==="Circle"?"Drag for radius":s==="Line"?"Move the endpoint":"Drag to bend the arc"),hp())}),i.lock)||(i.filtered=rh(i.filtered,i.raw,r,en.smooth),i.raw=r,up(i,i.filtered))}function up(n,e){if(n.tool==="pen"&&kn()?.mesh){let t=n.screen;if(n.screen=e,t){let i=Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/2);for(let r=1;r<i;r++){let s=r/i;jd(n,{x:t.x+(e.x-t.x)*s,y:t.y+(e.y-t.y)*s,pressure:t.pressure+(e.pressure-t.pressure)*s},!0)}}jd(n,e,!0)}else jd(n,e,!1)}function jd(n,{x:e,y:t,pressure:i},r){let s=n.tool==="guide"?Ya(e,t):Qu(e,t);if(!s){n.last=null;return}let o=Ht();n.last&&n.last.distanceTo(s)<o*(n.tool==="guide"?4:1.15)||((!n.last||n.tool!=="guide"&&n.last.distanceTo(s)>o*(r?10:100))&&(n.part=n.tool==="guide"?{color:"#1595bf",p:[]}:pu(Kn.get(),si().getWorldDirection(s.clone()).negate().toArray()),n.lines.push(n.part)),n.last=s,n.tool==="guide"?n.part.p.push(...s.toArray(),o*1.5):mu(n.part,s.toArray(),o,i))}function gy(n){let e=Rx(n.path,n.lock,n.tip);if(!e)return;let t={tool:n.tool,lines:[]};for(let i of e)up(t,i);return t.lines}function xy(n){return en.mask?n.concat(zd(n,en.mask)):n}var Qd=!1;function hp(){Qd||(Qd=!0,requestAnimationFrame(()=>{Qd=!1,Xw()}))}function Xw(){if(Se){if(Se.liquid){Re.preview();return}if(Se.pick){Se.dirty&&(N0(hn,Se.working),ll(Se.working),Se.dirty=!1);return}if(Se.erase)Se.dirty&&(bn(Se.erase.result(hn)),Se.dirty=!1);else{let n=(Se.lock?gy(Se):Se.lines).filter(e=>e.p.length>=8);Vi(Se.tool==="pen"?xy(n):n)}}}function qw(){let n=Se;if(Se=null,n.liquid){Re.finish();return}if(Vi([]),clearTimeout(n.timer),n.raw&&en.smooth&&!n.lock&&up(n,n.raw),n.path&&(n.lines=gy(n)??n.lines),n.frame){Yr(),n.source?n.tool==="inject"?Kn.sample(n.source.stroke):Kn.sampled(n.source.color,np):Le("No ink here \xB7 Try another stroke in the active group");return}if(n.rails){Re.add(n.hits);return}if(n.pick){Wr(n.working);return}if(n.erase){ci.hidden=!0,n.erase.changed&&Jt({strokes:n.erase.result(ae.strokes)});return}if(n.tool==="guide"){let e=n.lines[0]?.p||[],t=[];for(let s=0;s<e.length;s+=4)t.push(e.slice(s,s+3));if(Re?.isBend){Re.trace(t);return}if(t.length<2){Le("Trace a longer profile");return}Jt({guide:eh("Curve",t)}),Dt("pen");let i=t[0],r=t.at(-1);Ed(-105,Math.abs(i[1]-r[1])<.45?85:35),$n(),Le("Guide ready \xB7 Draw on the blue sheet");return}if(!n.lines.length){Le(kn()?.mesh?"Draw on a model face":kn()?"Trace inside the image border":"Outside the guide \xB7 Draw on the blue area");return}for(let{p:e,flow:t,tone:i}of n.lines)e.length===4&&(e.push(e[0]+e[3]*.1,e[1],e[2],e[3]),t&&t.push(t[0]),i&&i.push(i[0]));for(let e of n.lines)e.group=ae.activeGroup;Jt({strokes:ae.strokes.concat(xy(n.lines))})}function yy(){let[n,e]=Zt.values();return{x:(n.x+e.x)/2,y:(n.y+e.y)/2,len:Math.max(1,Math.hypot(n.x-e.x,n.y-e.y))}}var Hr=null,iy;function vy(){let n=0,e=0;for(let t of Zt.values())n+=t.x,e+=t.y;return{x:n/Zt.size,y:e/Zt.size}}function ry(n,e,t,i){let r=ot={x:n,y:e,id:t,tx:n,ty:e,lens:Do(),mode:fn.open()?fn.mode:"Orbit",start:i?performance.now():void 0};i&&!Re&&r.mode==="Orbit"&&setTimeout(()=>{ot!==r||r.moved||Zt.size!==1||(r.held=!0,pr=null,fn.pin(n,e))},520)}Li.oncontextmenu=n=>n.preventDefault();Li.onpointerdown=n=>{let e=n.clientX,t=n.clientY,i=n.pointerId;if(!(!Se&&!ot&&ip.sample(e,t))){if(fn.pause(!0),Li.setPointerCapture(i),n.pointerType==="touch"){if(Se?.type==="pen"||performance.now()<oy)return;if(ci.hidden=!0,Re?.hide?.(),Zt.set(i,{x:e,y:t}),Zt.size>=2){Se?.type==="touch"&&(Yr(),Se.liquid?Re.abort():(Vi([]),Re||Wr(yt)),Se=null),ot?.blocked||ot?.triple?ot={blocked:!0}:Zt.size===3&&!Re?ot={triple:!0,start:performance.now(),...vy(),lens:Do()}:ot=Zt.size===2?{pair:yy()}:{blocked:!0},pr=null;return}if(!uh&&!dh()||Re?.solid||Re?.styling||fn.open())return ry(e,t,i,!0)}else if(n.pointerType==="pen")(Se||ot)&&cl(),Zt.clear();else if(n.button!==0||n.shiftKey){ot={x:e,y:t,id:i,pan:n.button===1};return}if(!Se){if(fn.open()||Re?.styling)return ry(e,t,i,!1);if(Re?.solid){ot={x:e,y:t,id:i};return}if(Re?.liquid){Se={type:n.pointerType,id:i,liquid:!0},Re.begin(e,t);return}if(Se={type:n.pointerType,id:i,tool:!Re&&n.button===5?"erase":Wt,lines:[]},Se.tool==="erase"&&(Se.erase=Y0(hn,+qi.value/2,Xi)),Se.tool==="pen"&&!Co(ae,ae.groups.find(r=>r.id===ae.activeGroup))){Se=null,Le("Active group hidden \xB7 Show it in Stage before drawing");return}dh()&&Se.tool===Wt&&(Se.frame=B0(),Wt!=="pixel"&&(Se.inject=Qa(hn.filter(r=>r.group===ae.activeGroup),!0,"sample"))),Re?.isLoft&&(Se.rails=Qa(hn,!0),Se.hits=new Set),mr()&&Se.tool!=="erase"&&(Se.pick=Qa(hn),Se.working=new Set(yt)),cp(n),hp()}}};Li.onpointermove=n=>{let e=n.pointerId,t=n.clientX,i=n.clientY;if(!Se&&!ot&&Re?.liquid&&n.pointerType!=="touch"&&Re.cursorAt(t,i),!fn.open()&&!Se&&!ot&&Wt==="erase"&&n.pointerType!=="touch"&&sp(t,i),Se?.id===e){Zt.has(e)&&Zt.set(e,{x:t,y:i});let r=n.getCoalescedEvents?.();for(let s of r?.length?r:[n])cp(s);hp();return}if(Zt.has(e)){if(Zt.set(e,{x:t,y:i}),ot?.triple&&Zt.size===3){let r=ot,s=vy();Math.hypot(s.x-r.x,s.y-r.y)>8&&(r.moved=!0),r.moved&&(fn.lens(r.lens*Math.exp((s.y-r.y)*.01)),fn.open()||Le(ue.focal+" mm",700));return}if(Zt.size===2&&ot?.pair){let r=ot.pair,s=yy();ja(r.x,r.y,s.x,s.y,r.len/s.len),ot.pair=s;return}}if(ot?.id===e){let r=ot;if(r.held||r.mode==="Pivot"||!r.moved&&r.start!==void 0&&Math.hypot(t-r.tx,i-r.ty)<5)return;r.moved=!0,r.pan||r.mode==="Pan"?ja(r.x,r.y,t,i,1):r.mode==="Zoom"?ja(r.tx,r.ty,r.tx,r.ty,Math.exp((i-r.y)*.01)):r.mode==="Lens"?fn.lens(r.lens*Math.exp((i-r.ty)*.01)):Ed(t-r.x,i-r.y),r.x=t,r.y=i}};Li.onpointerup=n=>{let e=n.pointerId;if(Zt.delete(e)&&(ot?.triple||ot?.blocked)){if(!Zt.size){let t=ot,i=performance.now();ot=null,t.triple&&!t.moved&&i-t.start<350?Hr&&i-Hr.time<450&&Math.hypot(t.x-Hr.x,t.y-Hr.y)<80?(fn.projection(),Hr=null):Hr={...t,time:i}:(Hr=null,$n())}return}if(Se?.id===e&&(Se.type==="pen"&&(oy=performance.now()+120),(Se.frame||Se.pick||Se.rails||Se.erase||Se.liquid)&&cp(n),Se.lock&&(Se.tip={x:n.clientX,y:n.clientY,pressure:Se.tip.pressure}),qw()),ot?.id===e){let t=ot,i=performance.now();t.mode==="Pivot"?fn.pin(t.tx,t.ty):t.mode==="Orbit"&&!t.moved&&!t.held&&i-t.start<300&&(pr&&i-pr.time<320&&Math.hypot(t.x-pr.x,t.y-pr.y)<30?(Ad(),pr=null):pr={x:t.x,y:t.y,time:i}),!t.held&&t.mode!=="Pivot"&&$n(),ot=null}ot?.pair&&Zt.size<2&&(ot=null,$n())};Li.onlostpointercapture=Li.onpointercancel=n=>{(Se?.id===n.pointerId||ot?.id===n.pointerId||Zt.has(n.pointerId))&&cl()};Li.onwheel=n=>{if(n.preventDefault(),!Se&&!Yi.busy()){fn.pause(),ja(n.clientX,n.clientY,n.clientX,n.clientY,Math.exp(n.deltaY*.001));let e=xr;clearTimeout(iy),iy=setTimeout(()=>{ae&&xr===e&&$n()},180)}};window.addEventListener("blur",cl);window.addEventListener("resize",()=>{li.hidden=!0,cl()});window.onkeydown=n=>{if(Re?.styling){n.key==="Escape"?Re.cancel():(n.metaKey||n.ctrlKey)&&n.key.toLowerCase()==="z"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),Re.step(n.shiftKey));return}if(!ae||se("intro").open||se("imageExport").open||se("modelExport").open||Se||n.target.tagName==="INPUT"&&n.target!==qi&&!Re?.liquid)return;let e=n.key.toLowerCase();if(fn.open()){e==="escape"?fn.close():!se("shots").hidden&&n.target.tagName!=="SELECT"&&["arrowleft","arrowright"].includes(e)&&(n.preventDefault(),se(e==="arrowleft"?"prevShot":"nextShot").click());return}if(Yi.busy()){e==="escape"&&Yi.cancel();return}if(e==="escape"&&!se("stagePanel").hidden){dn.close();return}if(e==="escape"&&(!se("studio").hidden||dh())){Kn.hide(),Dt("pen");return}if(Re?.liquid){e==="escape"?Re.cancel():(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),Re.step(n.shiftKey)):e==="enter"&&!["BUTTON","SELECT"].includes(n.target.tagName)&&Re.apply();return}if(Re){e==="escape"?Re.cancel():e==="Enter"&&n.target.tagName!=="BUTTON"&&se("doneGuide").click();return}if(e==="escape"&&!se("assistPanel").hidden){en.hide();return}if(e==="x"&&n.shiftKey&&!n.ctrlKey&&!n.metaKey){n.preventDefault(),en.toggleMirror();return}if(mr()&&n.altKey&&n.shiftKey&&e==="d"){n.preventDefault(),en.mask&&se("reflect").click();return}if(mr()&&e==="escape"){Wr(new Set);return}if(mr()&&e==="a"&&(n.ctrlKey||n.metaKey)){n.preventDefault(),se("pickAll").click();return}if(mr()&&e==="d"&&n.shiftKey){n.preventDefault(),se("duplicate").click();return}if(mr()&&(e==="delete"||e==="backspace")){n.preventDefault(),se("removePick").click();return}if(!n.ctrlKey&&!n.metaKey&&(e==="w"||e==="v")){se("select").click();return}(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),se(n.shiftKey?"redo":"undo").click()):!n.ctrlKey&&!n.metaKey&&["p","e","g"].includes(e)&&(e==="e"?se("erase").click():Dt(e==="p"?"pen":"guide"))};Ka(!0);var sy={strokes:Zx(),guide:null,camera:Hi()};try{In=await Fx(sy,()=>Le("Close other Arcline tabs to finish the library upgrade.",0)),In.onversionchange=()=>{In.close(),Le("Reload Arcline to update the library.",0)},ol=Yx(In,{open:Vw,start:rp,toast:Le,popup:Fo}),ol.show()}catch(n){console.error(n),In=null,ph({name:"Cloud Racer"},sy),Le("Storage unavailable \xB7 Session only",0)}var sl=se("offline");sl.textContent="Offline mode unavailable. Use HTTPS in a supported browser.";"serviceWorker"in navigator&&isSecureContext&&(sl.textContent="Preparing offline files\u2026",navigator.serviceWorker.register("./sw.js").then(async n=>{let e=n.installing;e&&e.addEventListener("statechange",()=>{e.state==="redundant"&&!n.active&&(sl.textContent="Offline setup failed. Reopen online and try again.")}),await navigator.serviceWorker.ready,sl.textContent="Ready offline \xB7 Sketches stay on this device. Clearing site data removes them."}).catch(()=>{sl.textContent="Offline setup failed. Reopen online and try again."}));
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
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)

three/examples/jsm/libs/fflate.module.js:
  (*!
  fflate - fast JavaScript compression/decompression
  <https://101arrowz.github.io/fflate>
  Licensed under MIT. https://github.com/101arrowz/fflate/blob/master/LICENSE
  version 0.8.2
  *)
*/
