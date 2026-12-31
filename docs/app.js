var du=0,hc=1,pu=2;var uc=1,mu=2,qn=3,Bn=0,jt=1,Wt=2,pi=0,tr=1,fc=2,dc=3,pc=4,aa=5,Ni=100,gu=101,vu=102,xu=103,_u=104,la=200,yu=201,Mu=202,Su=203,Bo=204,zr=205,bu=206,wu=207,Tu=208,Eu=209,Au=210,Cu=211,Ru=212,Iu=213,Pu=214,ca=0,ha=1,ua=2,nr=3,fa=4,da=5,pa=6,ma=7,mc=0,Lu=1,Du=2,mi=0,Uu=1,Nu=2,Fu=3,Ou=4,Bu=5,ku=6,zu=7;var gc=300,ar=301,lr=302,ga=303,va=304,zs=306,ko=1e3,Ui=1001,zo=1002,bn=1003,Vu=1004;var Vs=1005;var kn=1006,xa=1007;var Gi=1008;var Yn=1009,vc=1010,xc=1011,Kr=1012,_a=1013,Wi=1014,Zn=1015,jr=1016,ya=1017,Ma=1018,Qr=1020,_c=35902,yc=35899,Mc=1021,Sc=1022,En=1023,Vr=1026,es=1027,bc=1028,Sa=1029,wc=1030,ba=1031;var wa=1033,Hs=33776,Gs=33777,Ws=33778,Xs=33779,Ta=35840,Ea=35841,Aa=35842,Ca=35843,Ra=36196,Ia=37492,Pa=37496,La=37808,Da=37809,Ua=37810,Na=37811,Fa=37812,Oa=37813,Ba=37814,ka=37815,za=37816,Va=37817,Ha=37818,Ga=37819,Wa=37820,Xa=37821,qa=36492,Ya=36494,Za=36495,Ja=36283,$a=36284,Ka=36285,ja=36286;var ys=2300,Vo=2301,Oo=2302,ic=2400,rc=2401,sc=2402;var Hu=3200,Gu=3201;var Wu=0,Xu=1,gi="",Jt="srgb",ir="srgb-linear",Ms="linear",at="srgb";var er=7680;var oc=519,qu=512,Yu=513,Zu=514,Tc=515,Ju=516,$u=517,Ku=518,ju=519,ac=35044;var Ec="300 es",On=2e3,Ss=2001;var ui=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Ht=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],Hh=1234567,Br=Math.PI/180,Hr=180/Math.PI;function ts(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Ht[n&255]+Ht[n>>8&255]+Ht[n>>16&255]+Ht[n>>24&255]+"-"+Ht[e&255]+Ht[e>>8&255]+"-"+Ht[e>>16&15|64]+Ht[e>>24&255]+"-"+Ht[t&63|128]+Ht[t>>8&255]+"-"+Ht[t>>16&255]+Ht[t>>24&255]+Ht[i&255]+Ht[i>>8&255]+Ht[i>>16&255]+Ht[i>>24&255]).toLowerCase()}function je(n,e,t){return Math.max(e,Math.min(t,n))}function Ac(n,e){return(n%e+e)%e}function Mp(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function Sp(n,e,t){return n!==e?(t-n)/(e-n):0}function _s(n,e,t){return(1-t)*n+t*e}function bp(n,e,t,i){return _s(n,e,1-Math.exp(-t*i))}function wp(n,e=1){return e-Math.abs(Ac(n,e*2)-e)}function Tp(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Ep(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function Ap(n,e){return n+Math.floor(Math.random()*(e-n+1))}function Cp(n,e){return n+Math.random()*(e-n)}function Rp(n){return n*(.5-Math.random())}function Ip(n){n!==void 0&&(Hh=n);let e=Hh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Pp(n){return n*Br}function Lp(n){return n*Hr}function Dp(n){return(n&n-1)===0&&n!==0}function Up(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Np(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Fp(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),d=o((e-i)/2),m=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*f,l*d,a*c);break;case"YZY":n.set(l*d,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*d,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*m,a*c);break;case"YXY":n.set(l*m,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*m,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Or(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Zt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jn={DEG2RAD:Br,RAD2DEG:Hr,generateUUID:ts,clamp:je,euclideanModulo:Ac,mapLinear:Mp,inverseLerp:Sp,lerp:_s,damp:bp,pingpong:wp,smoothstep:Tp,smootherstep:Ep,randInt:Ap,randFloat:Cp,randFloatSpread:Rp,seededRandom:Ip,degToRad:Pp,radToDeg:Lp,isPowerOfTwo:Dp,ceilPowerOfTwo:Up,floorPowerOfTwo:Np,setQuaternionFromProperEuler:Fp,normalize:Zt,denormalize:Or},it=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},wn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],d=s[o+0],m=s[o+1],g=s[o+2],v=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=g,e[t+3]=v;return}if(f!==v||l!==d||c!==m||u!==g){let p=1-a,h=l*d+c*m+u*g+f*v,M=h>=0?1:-1,b=1-h*h;if(b>Number.EPSILON){let w=Math.sqrt(b),_=Math.atan2(w,h*M);p=Math.sin(p*_)/w,a=Math.sin(a*_)/w}let x=a*M;if(l=l*p+d*x,c=c*p+m*x,u=u*p+g*x,f=f*p+v*x,p===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=w,c*=w,u*=w,f*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],d=s[o+1],m=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*m-c*d,e[t+1]=l*g+u*d+c*f-a*m,e[t+2]=c*g+u*m+a*d-l*f,e[t+3]=u*g-a*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),d=l(i/2),m=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f-d*m*g;break;case"YXZ":this._x=d*u*f+c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f+d*m*g;break;case"ZXY":this._x=d*u*f-c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f-d*m*g;break;case"ZYX":this._x=d*u*f-c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f+d*m*g;break;case"YZX":this._x=d*u*f+c*m*g,this._y=c*m*f+d*u*g,this._z=c*u*g-d*m*f,this._w=c*u*f-d*m*g;break;case"XZY":this._x=d*u*f-c*m*g,this._y=c*m*f-d*u*g,this._z=c*u*g+d*m*f,this._w=c*u*f+d*m*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=i+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(i>a&&i>f){let m=2*Math.sqrt(1+i-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-i-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-i-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(je(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*i+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=i*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dl.copy(this).projectOnVector(e),this.sub(Dl)}reflect(e){return this.sub(Dl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(je(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dl=new O,Gh=new wn,Xe=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],d=i[2],m=i[5],g=i[8],v=r[0],p=r[3],h=r[6],M=r[1],b=r[4],x=r[7],w=r[2],_=r[5],S=r[8];return s[0]=o*v+a*M+l*w,s[3]=o*p+a*b+l*_,s[6]=o*h+a*x+l*S,s[1]=c*v+u*M+f*w,s[4]=c*p+u*b+f*_,s[7]=c*h+u*x+f*S,s[2]=d*v+m*M+g*w,s[5]=d*p+m*b+g*_,s[8]=d*h+m*x+g*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,m=c*s-o*l,g=t*f+i*d+r*m;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=f*v,e[1]=(r*c-u*i)*v,e[2]=(a*i-r*o)*v,e[3]=d*v,e[4]=(u*t-r*l)*v,e[5]=(r*s-a*t)*v,e[6]=m*v,e[7]=(i*l-c*t)*v,e[8]=(o*t-i*s)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Ul.makeScale(e,t)),this}rotate(e){return this.premultiply(Ul.makeRotation(-e)),this}translate(e,t){return this.premultiply(Ul.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Ul=new Xe;function Cc(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function bs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Qu(){let n=bs("canvas");return n.style.display="block",n}var Wh={};function Gr(n){n in Wh||(Wh[n]=!0,console.warn(n))}function ef(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Xh=new Xe().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),qh=new Xe().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function Op(){let n={enabled:!0,workingColorSpace:ir,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===at&&(r.r=hi(r.r),r.g=hi(r.g),r.b=hi(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===at&&(r.r=kr(r.r),r.g=kr(r.g),r.b=kr(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===gi?Ms:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Gr("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Gr("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ir]:{primaries:e,whitePoint:i,transfer:Ms,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Jt},outputColorSpaceConfig:{drawingBufferColorSpace:Jt}},[Jt]:{primaries:e,whitePoint:i,transfer:at,toXYZ:Xh,fromXYZ:qh,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Jt}}}),n}var tt=Op();function hi(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function kr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Tr,Ho=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Tr===void 0&&(Tr=bs("canvas")),Tr.width=e.width,Tr.height=e.height;let r=Tr.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Tr}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=bs("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hi(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(hi(t[i]/255)*255):t[i]=hi(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Bp=0,Wr=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Bp++}),this.uuid=ts(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Nl(r[o].image)):s.push(Nl(r[o]))}else s=Nl(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Nl(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?Ho.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var kp=0,Fl=new O,$t=class n extends ui{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Ui,r=Ui,s=kn,o=Gi,a=En,l=Yn,c=n.DEFAULT_ANISOTROPY,u=gi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:kp++}),this.uuid=ts(),this.name="",this.source=new Wr(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new it(0,0),this.repeat=new it(1,1),this.center=new it(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xe,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fl).x}get height(){return this.source.getSize(Fl).y}get depth(){return this.source.getSize(Fl).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==gc)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case ko:e.x=e.x-Math.floor(e.x);break;case Ui:e.x=e.x<0?0:1;break;case zo:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case ko:e.y=e.y-Math.floor(e.y);break;case Ui:e.y=e.y<0?0:1;break;case zo:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};$t.DEFAULT_IMAGE=null;$t.DEFAULT_MAPPING=gc;$t.DEFAULT_ANISOTROPY=1;var gt=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],g=l[9],v=l[2],p=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(g-p)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(g+p)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let b=(c+1)/2,x=(m+1)/2,w=(h+1)/2,_=(u+d)/4,S=(f+v)/4,A=(g+p)/4;return b>x&&b>w?b<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(b),r=_/i,s=S/i):x>w?x<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),i=_/r,s=A/r):w<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(w),i=S/s,r=A/s),this.set(i,r,s,t),this}let M=Math.sqrt((p-g)*(p-g)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(p-g)/M,this.y=(f-v)/M,this.z=(d-u)/M,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=je(this.x,e.x,t.x),this.y=je(this.y,e.y,t.y),this.z=je(this.z,e.z,t.z),this.w=je(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=je(this.x,e,t),this.y=je(this.y,e,t),this.z=je(this.z,e,t),this.w=je(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(je(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Go=class extends ui{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:kn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new gt(0,0,e,t),this.scissorTest=!1,this.viewport=new gt(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new $t(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:kn,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new Wr(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Wn=class extends Go{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},ws=class extends $t{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wo=class extends $t{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=bn,this.minFilter=bn,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(e=new O(1/0,1/0,1/0),t=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Un.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Un.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Un.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Un):Un.fromBufferAttribute(s,o),Un.applyMatrix4(e.matrixWorld),this.expandByPoint(Un);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),fo.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),fo.copy(i.boundingBox)),fo.applyMatrix4(e.matrixWorld),this.union(fo)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Un),Un.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ps),po.subVectors(this.max,ps),Er.subVectors(e.a,ps),Ar.subVectors(e.b,ps),Cr.subVectors(e.c,ps),Ci.subVectors(Ar,Er),Ri.subVectors(Cr,Ar),$i.subVectors(Er,Cr);let t=[0,-Ci.z,Ci.y,0,-Ri.z,Ri.y,0,-$i.z,$i.y,Ci.z,0,-Ci.x,Ri.z,0,-Ri.x,$i.z,0,-$i.x,-Ci.y,Ci.x,0,-Ri.y,Ri.x,0,-$i.y,$i.x,0];return!Ol(t,Er,Ar,Cr,po)||(t=[1,0,0,0,1,0,0,0,1],!Ol(t,Er,Ar,Cr,po))?!1:(mo.crossVectors(Ci,Ri),t=[mo.x,mo.y,mo.z],Ol(t,Er,Ar,Cr,po))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Un).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Un).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ii[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ii[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ii[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ii[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ii[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ii[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ii[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ii[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ii),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ii=[new O,new O,new O,new O,new O,new O,new O,new O],Un=new O,fo=new Tn,Er=new O,Ar=new O,Cr=new O,Ci=new O,Ri=new O,$i=new O,ps=new O,po=new O,mo=new O,Ki=new O;function Ol(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){Ki.fromArray(n,s);let a=r.x*Math.abs(Ki.x)+r.y*Math.abs(Ki.y)+r.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),u=i.dot(Ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var zp=new Tn,ms=new O,Bl=new O,rr=class{constructor(e=new O,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):zp.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ms.subVectors(e,this.center);let t=ms.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(ms,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Bl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ms.copy(e.center).add(Bl)),this.expandByPoint(ms.copy(e.center).sub(Bl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ri=new O,kl=new O,go=new O,Ii=new O,zl=new O,vo=new O,Vl=new O,Xr=class{constructor(e=new O,t=new O(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ri)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ri.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ri.copy(this.origin).addScaledVector(this.direction,t),ri.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){kl.copy(e).add(t).multiplyScalar(.5),go.copy(t).sub(e).normalize(),Ii.copy(this.origin).sub(kl);let s=e.distanceTo(t)*.5,o=-this.direction.dot(go),a=Ii.dot(this.direction),l=-Ii.dot(go),c=Ii.lengthSq(),u=Math.abs(1-o*o),f,d,m,g;if(u>0)if(f=o*l-a,d=o*a-l,g=s*u,f>=0)if(d>=-g)if(d<=g){let v=1/u;f*=v,d*=v,m=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d<=-g?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c):d<=g?(f=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(kl).addScaledVector(go,d),m}intersectSphere(e,t){ri.subVectors(e.center,this.origin);let i=ri.dot(this.direction),r=ri.dot(ri)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(i=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(i=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,ri)!==null}intersectTriangle(e,t,i,r,s){zl.subVectors(t,e),vo.subVectors(i,e),Vl.crossVectors(zl,vo);let o=this.direction.dot(Vl),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ii.subVectors(this.origin,e);let l=a*this.direction.dot(vo.crossVectors(Ii,vo));if(l<0)return null;let c=a*this.direction.dot(zl.cross(Ii));if(c<0||l+c>o)return null;let u=-a*Ii.dot(Vl);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Qe=class n{constructor(e,t,i,r,s,o,a,l,c,u,f,d,m,g,v,p){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,d,m,g,v,p)}set(e,t,i,r,s,o,a,l,c,u,f,d,m,g,v,p){let h=this.elements;return h[0]=e,h[4]=t,h[8]=i,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=m,h[7]=g,h[11]=v,h[15]=p,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/Rr.setFromMatrixColumn(e,0).length(),s=1/Rr.setFromMatrixColumn(e,1).length(),o=1/Rr.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,m=o*f,g=a*u,v=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,m=l*f,g=c*u,v=c*f;t[0]=d+v*a,t[4]=g*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,m=l*f,g=c*u,v=c*f;t[0]=d-v*a,t[4]=-o*f,t[8]=g+m*a,t[1]=m+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,m=o*f,g=a*u,v=a*f;t[0]=l*u,t[4]=g*c-m,t[8]=d*c+v,t[1]=l*f,t[5]=v*c+d,t[9]=m*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-d*f,t[8]=g*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+g,t[10]=d-v*f}else if(e.order==="XZY"){let d=o*l,m=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+v,t[5]=o*u,t[9]=m*f-g,t[2]=g*f-m,t[6]=a*u,t[10]=v*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vp,e,Hp)}lookAt(e,t,i){let r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),Pi.crossVectors(i,un),Pi.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),Pi.crossVectors(i,un)),Pi.normalize(),xo.crossVectors(un,Pi),r[0]=Pi.x,r[4]=xo.x,r[8]=un.x,r[1]=Pi.y,r[5]=xo.y,r[9]=un.y,r[2]=Pi.z,r[6]=xo.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],d=i[9],m=i[13],g=i[2],v=i[6],p=i[10],h=i[14],M=i[3],b=i[7],x=i[11],w=i[15],_=r[0],S=r[4],A=r[8],y=r[12],T=r[1],I=r[5],L=r[9],k=r[13],F=r[2],G=r[6],z=r[10],J=r[14],W=r[3],Q=r[7],le=r[11],ce=r[15];return s[0]=o*_+a*T+l*F+c*W,s[4]=o*S+a*I+l*G+c*Q,s[8]=o*A+a*L+l*z+c*le,s[12]=o*y+a*k+l*J+c*ce,s[1]=u*_+f*T+d*F+m*W,s[5]=u*S+f*I+d*G+m*Q,s[9]=u*A+f*L+d*z+m*le,s[13]=u*y+f*k+d*J+m*ce,s[2]=g*_+v*T+p*F+h*W,s[6]=g*S+v*I+p*G+h*Q,s[10]=g*A+v*L+p*z+h*le,s[14]=g*y+v*k+p*J+h*ce,s[3]=M*_+b*T+x*F+w*W,s[7]=M*S+b*I+x*G+w*Q,s[11]=M*A+b*L+x*z+w*le,s[15]=M*y+b*k+x*J+w*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],m=e[14],g=e[3],v=e[7],p=e[11],h=e[15];return g*(+s*l*f-r*c*f-s*a*d+i*c*d+r*a*m-i*l*m)+v*(+t*l*m-t*c*d+s*o*d-r*o*m+r*c*u-s*l*u)+p*(+t*c*f-t*a*m-s*o*f+i*o*m+s*a*u-i*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-i*o*d+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],m=e[11],g=e[12],v=e[13],p=e[14],h=e[15],M=f*p*c-v*d*c+v*l*m-a*p*m-f*l*h+a*d*h,b=g*d*c-u*p*c-g*l*m+o*p*m+u*l*h-o*d*h,x=u*v*c-g*f*c+g*a*m-o*v*m-u*a*h+o*f*h,w=g*f*l-u*v*l-g*a*d+o*v*d+u*a*p-o*f*p,_=t*M+i*b+r*x+s*w;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let S=1/_;return e[0]=M*S,e[1]=(v*d*s-f*p*s-v*r*m+i*p*m+f*r*h-i*d*h)*S,e[2]=(a*p*s-v*l*s+v*r*c-i*p*c-a*r*h+i*l*h)*S,e[3]=(f*l*s-a*d*s-f*r*c+i*d*c+a*r*m-i*l*m)*S,e[4]=b*S,e[5]=(u*p*s-g*d*s+g*r*m-t*p*m-u*r*h+t*d*h)*S,e[6]=(g*l*s-o*p*s-g*r*c+t*p*c+o*r*h-t*l*h)*S,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*m+t*l*m)*S,e[8]=x*S,e[9]=(g*f*s-u*v*s-g*i*m+t*v*m+u*i*h-t*f*h)*S,e[10]=(o*v*s-g*a*s+g*i*c-t*v*c-o*i*h+t*a*h)*S,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*m-t*a*m)*S,e[12]=w*S,e[13]=(u*v*r-g*f*r+g*i*d-t*v*d-u*i*p+t*f*p)*S,e[14]=(g*a*r-o*v*r-g*i*l+t*v*l+o*i*p-t*a*p)*S,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*d+t*a*d)*S,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,m=s*u,g=s*f,v=o*u,p=o*f,h=a*f,M=l*c,b=l*u,x=l*f,w=i.x,_=i.y,S=i.z;return r[0]=(1-(v+h))*w,r[1]=(m+x)*w,r[2]=(g-b)*w,r[3]=0,r[4]=(m-x)*_,r[5]=(1-(d+h))*_,r[6]=(p+M)*_,r[7]=0,r[8]=(g+b)*S,r[9]=(p-M)*S,r[10]=(1-(d+v))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=Rr.set(r[0],r[1],r[2]).length(),o=Rr.set(r[4],r[5],r[6]).length(),a=Rr.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Nn.copy(this);let c=1/s,u=1/o,f=1/a;return Nn.elements[0]*=c,Nn.elements[1]*=c,Nn.elements[2]*=c,Nn.elements[4]*=u,Nn.elements[5]*=u,Nn.elements[6]*=u,Nn.elements[8]*=f,Nn.elements[9]*=f,Nn.elements[10]*=f,t.setFromRotationMatrix(Nn),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=On,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),d=(t+e)/(t-e),m=(i+r)/(i-r),g,v;if(l)g=s/(o-s),v=o*s/(o-s);else if(a===On)g=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===Ss)g=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=On,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),d=-(t+e)/(t-e),m=-(i+r)/(i-r),g,v;if(l)g=1/(o-s),v=o/(o-s);else if(a===On)g=-2/(o-s),v=-(o+s)/(o-s);else if(a===Ss)g=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=g,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},Rr=new O,Nn=new Qe,Vp=new O(0,0,0),Hp=new O(1,1,1),Pi=new O,xo=new O,un=new O,Yh=new Qe,Zh=new wn,Xn=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(je(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-je(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(je(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-je(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(je(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-je(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Yh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Yh,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Zh.setFromEuler(this),this.setFromQuaternion(Zh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Xn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Gp=0,Jh=new O,Ir=new wn,si=new Qe,_o=new O,gs=new O,Wp=new O,Xp=new wn,$h=new O(1,0,0),Kh=new O(0,1,0),jh=new O(0,0,1),Qh={type:"added"},qp={type:"removed"},Pr={type:"childadded",child:null},Hl={type:"childremoved",child:null},on=class n extends ui{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gp++}),this.uuid=ts(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new O,t=new Xn,i=new wn,r=new O(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Qe},normalMatrix:{value:new Xe}}),this.matrix=new Qe,this.matrixWorld=new Qe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.multiply(Ir),this}rotateOnWorldAxis(e,t){return Ir.setFromAxisAngle(e,t),this.quaternion.premultiply(Ir),this}rotateX(e){return this.rotateOnAxis($h,e)}rotateY(e){return this.rotateOnAxis(Kh,e)}rotateZ(e){return this.rotateOnAxis(jh,e)}translateOnAxis(e,t){return Jh.copy(e).applyQuaternion(this.quaternion),this.position.add(Jh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis($h,e)}translateY(e){return this.translateOnAxis(Kh,e)}translateZ(e){return this.translateOnAxis(jh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(si.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?_o.copy(e):_o.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),gs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?si.lookAt(gs,_o,this.up):si.lookAt(_o,gs,this.up),this.quaternion.setFromRotationMatrix(si),r&&(si.extractRotation(r.matrixWorld),Ir.setFromRotationMatrix(si),this.quaternion.premultiply(Ir.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Qh),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(qp),Hl.child=e,this.dispatchEvent(Hl),Hl.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),si.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),si.multiply(e.parent.matrixWorld)),e.applyMatrix4(si),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Qh),Pr.child=e,this.dispatchEvent(Pr),Pr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,e,Wp),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gs,Xp,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),m.length>0&&(i.animations=m),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};on.DEFAULT_UP=new O(0,1,0);on.DEFAULT_MATRIX_AUTO_UPDATE=!0;on.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Fn=new O,oi=new O,Gl=new O,ai=new O,Lr=new O,Dr=new O,eu=new O,Wl=new O,Xl=new O,ql=new O,Yl=new gt,Zl=new gt,Jl=new gt,li=class n{constructor(e=new O,t=new O,i=new O){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Fn.subVectors(e,t),r.cross(Fn);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Fn.subVectors(r,t),oi.subVectors(i,t),Gl.subVectors(e,t);let o=Fn.dot(Fn),a=Fn.dot(oi),l=Fn.dot(Gl),c=oi.dot(oi),u=oi.dot(Gl),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,m=(c*l-a*u)*d,g=(o*u-a*l)*d;return s.set(1-m-g,g,m)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ai)===null?!1:ai.x>=0&&ai.y>=0&&ai.x+ai.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ai)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ai.x),l.addScaledVector(o,ai.y),l.addScaledVector(a,ai.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Yl.setScalar(0),Zl.setScalar(0),Jl.setScalar(0),Yl.fromBufferAttribute(e,t),Zl.fromBufferAttribute(e,i),Jl.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Yl,s.x),o.addScaledVector(Zl,s.y),o.addScaledVector(Jl,s.z),o}static isFrontFacing(e,t,i,r){return Fn.subVectors(i,t),oi.subVectors(e,t),Fn.cross(oi).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Fn.subVectors(this.c,this.b),oi.subVectors(this.a,this.b),Fn.cross(oi).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Lr.subVectors(r,i),Dr.subVectors(s,i),Wl.subVectors(e,i);let l=Lr.dot(Wl),c=Dr.dot(Wl);if(l<=0&&c<=0)return t.copy(i);Xl.subVectors(e,r);let u=Lr.dot(Xl),f=Dr.dot(Xl);if(u>=0&&f<=u)return t.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Lr,o);ql.subVectors(e,s);let m=Lr.dot(ql),g=Dr.dot(ql);if(g>=0&&m<=g)return t.copy(s);let v=m*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Dr,a);let p=u*g-m*f;if(p<=0&&f-u>=0&&m-g>=0)return eu.subVectors(s,r),a=(f-u)/(f-u+(m-g)),t.copy(r).addScaledVector(eu,a);let h=1/(p+v+d);return o=v*h,a=d*h,t.copy(i).addScaledVector(Lr,o).addScaledVector(Dr,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},tf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Li={h:0,s:0,l:0},yo={h:0,s:0,l:0};function $l(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var He=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Jt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,tt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=tt.workingColorSpace){return this.r=e,this.g=t,this.b=i,tt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=tt.workingColorSpace){if(e=Ac(e,1),t=je(t,0,1),i=je(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=$l(o,s,e+1/3),this.g=$l(o,s,e),this.b=$l(o,s,e-1/3)}return tt.colorSpaceToWorking(this,r),this}setStyle(e,t=Jt){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Jt){let i=tf[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hi(e.r),this.g=hi(e.g),this.b=hi(e.b),this}copyLinearToSRGB(e){return this.r=kr(e.r),this.g=kr(e.g),this.b=kr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Jt){return tt.workingToColorSpace(Gt.copy(this),e),Math.round(je(Gt.r*255,0,255))*65536+Math.round(je(Gt.g*255,0,255))*256+Math.round(je(Gt.b*255,0,255))}getHexString(e=Jt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=tt.workingColorSpace){tt.workingToColorSpace(Gt.copy(this),t);let i=Gt.r,r=Gt.g,s=Gt.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=tt.workingColorSpace){return tt.workingToColorSpace(Gt.copy(this),t),e.r=Gt.r,e.g=Gt.g,e.b=Gt.b,e}getStyle(e=Jt){tt.workingToColorSpace(Gt.copy(this),e);let t=Gt.r,i=Gt.g,r=Gt.b;return e!==Jt?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Li),this.setHSL(Li.h+e,Li.s+t,Li.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Li),e.getHSL(yo);let i=_s(Li.h,yo.h,t),r=_s(Li.s,yo.s,t),s=_s(Li.l,yo.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Gt=new He;He.NAMES=tf;var Yp=0,Fi=class extends ui{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yp++}),this.uuid=ts(),this.name="",this.type="Material",this.blending=tr,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bo,this.blendDst=zr,this.blendEquation=Ni,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=nr,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=oc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=er,this.stencilZFail=er,this.stencilZPass=er,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==Bn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Bo&&(i.blendSrc=this.blendSrc),this.blendDst!==zr&&(i.blendDst=this.blendDst),this.blendEquation!==Ni&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==nr&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==oc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==er&&(i.stencilFail=this.stencilFail),this.stencilZFail!==er&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==er&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Oi=class extends Fi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Xn,this.combine=mc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var It=new O,Mo=new it,Zp=0,mt=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Zp++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ac,this.updateRanges=[],this.gpuType=Zn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Mo.fromBufferAttribute(this,t),Mo.applyMatrix3(e),this.setXY(t,Mo.x,Mo.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix3(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyMatrix4(e),this.setXYZ(t,It.x,It.y,It.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.applyNormalMatrix(e),this.setXYZ(t,It.x,It.y,It.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)It.fromBufferAttribute(this,t),It.transformDirection(e),this.setXYZ(t,It.x,It.y,It.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Or(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Zt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Or(t,this.array)),t}setX(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Or(t,this.array)),t}setY(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Or(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Or(t,this.array)),t}setW(e,t){return this.normalized&&(t=Zt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),r=Zt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Zt(t,this.array),i=Zt(i,this.array),r=Zt(r,this.array),s=Zt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ac&&(e.usage=this.usage),e}};var Ts=class extends mt{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var Es=class extends mt{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var ct=class extends mt{constructor(e,t,i){super(new Float32Array(e),t,i)}},Jp=0,Mn=new Qe,Kl=new on,Ur=new O,fn=new Tn,vs=new Tn,Bt=new O,Et=class n extends ui{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Jp++}),this.uuid=ts(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Cc(e)?Es:Ts)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new Xe().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Mn.makeRotationFromQuaternion(e),this.applyMatrix4(Mn),this}rotateX(e){return Mn.makeRotationX(e),this.applyMatrix4(Mn),this}rotateY(e){return Mn.makeRotationY(e),this.applyMatrix4(Mn),this}rotateZ(e){return Mn.makeRotationZ(e),this.applyMatrix4(Mn),this}translate(e,t,i){return Mn.makeTranslation(e,t,i),this.applyMatrix4(Mn),this}scale(e,t,i){return Mn.makeScale(e,t,i),this.applyMatrix4(Mn),this}lookAt(e){return Kl.lookAt(e),Kl.updateMatrix(),this.applyMatrix4(Kl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ur).negate(),this.translate(Ur.x,Ur.y,Ur.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ct(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];fn.setFromBufferAttribute(s),this.morphTargetsRelative?(Bt.addVectors(this.boundingBox.min,fn.min),this.boundingBox.expandByPoint(Bt),Bt.addVectors(this.boundingBox.max,fn.max),this.boundingBox.expandByPoint(Bt)):(this.boundingBox.expandByPoint(fn.min),this.boundingBox.expandByPoint(fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new rr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(e){let i=this.boundingSphere.center;if(fn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];vs.setFromBufferAttribute(a),this.morphTargetsRelative?(Bt.addVectors(fn.min,vs.min),fn.expandByPoint(Bt),Bt.addVectors(fn.max,vs.max),fn.expandByPoint(Bt)):(fn.expandByPoint(vs.min),fn.expandByPoint(vs.max))}fn.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)Bt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Bt));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Bt.fromBufferAttribute(a,c),l&&(Ur.fromBufferAttribute(e,c),Bt.add(Ur)),r=Math.max(r,i.distanceToSquared(Bt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new mt(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<i.count;A++)a[A]=new O,l[A]=new O;let c=new O,u=new O,f=new O,d=new it,m=new it,g=new it,v=new O,p=new O;function h(A,y,T){c.fromBufferAttribute(i,A),u.fromBufferAttribute(i,y),f.fromBufferAttribute(i,T),d.fromBufferAttribute(s,A),m.fromBufferAttribute(s,y),g.fromBufferAttribute(s,T),u.sub(c),f.sub(c),m.sub(d),g.sub(d);let I=1/(m.x*g.y-g.x*m.y);isFinite(I)&&(v.copy(u).multiplyScalar(g.y).addScaledVector(f,-m.y).multiplyScalar(I),p.copy(f).multiplyScalar(m.x).addScaledVector(u,-g.x).multiplyScalar(I),a[A].add(v),a[y].add(v),a[T].add(v),l[A].add(p),l[y].add(p),l[T].add(p))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let A=0,y=M.length;A<y;++A){let T=M[A],I=T.start,L=T.count;for(let k=I,F=I+L;k<F;k+=3)h(e.getX(k+0),e.getX(k+1),e.getX(k+2))}let b=new O,x=new O,w=new O,_=new O;function S(A){w.fromBufferAttribute(r,A),_.copy(w);let y=a[A];b.copy(y),b.sub(w.multiplyScalar(w.dot(y))).normalize(),x.crossVectors(_,y);let I=x.dot(l[A])<0?-1:1;o.setXYZW(A,b.x,b.y,b.z,I)}for(let A=0,y=M.length;A<y;++A){let T=M[A],I=T.start,L=T.count;for(let k=I,F=I+L;k<F;k+=3)S(e.getX(k+0)),S(e.getX(k+1)),S(e.getX(k+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new mt(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let d=0,m=i.count;d<m;d++)i.setXYZ(d,0,0,0);let r=new O,s=new O,o=new O,a=new O,l=new O,c=new O,u=new O,f=new O;if(e)for(let d=0,m=e.count;d<m;d+=3){let g=e.getX(d+0),v=e.getX(d+1),p=e.getX(d+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,v),o.fromBufferAttribute(t,p),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,p),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(p,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Bt.fromBufferAttribute(e,t),Bt.normalize(),e.setXYZ(t,Bt.x,Bt.y,Bt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),m=0,g=0;for(let v=0,p=l.length;v<p;v++){a.isInterleavedBufferAttribute?m=l[v]*a.data.stride+a.offset:m=l[v]*u;for(let h=0;h<u;h++)d[g++]=c[m++]}return new mt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=e(d,i);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},tu=new Qe,ji=new Xr,So=new rr,nu=new O,bo=new O,wo=new O,To=new O,jl=new O,Eo=new O,iu=new O,Ao=new O,At=class extends on{constructor(e=new Et,t=new Oi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Eo.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(jl.fromBufferAttribute(f,e),o?Eo.addScaledVector(jl,u):Eo.addScaledVector(jl.sub(t),u))}t.add(Eo)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),So.copy(i.boundingSphere),So.applyMatrix4(s),ji.copy(e.ray).recast(e.near),!(So.containsPoint(ji.origin)===!1&&(ji.intersectSphere(So,nu)===null||ji.origin.distanceToSquared(nu)>(e.far-e.near)**2))&&(tu.copy(s).invert(),ji.copy(e.ray).applyMatrix4(tu),!(i.boundingBox!==null&&ji.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],h=o[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(a.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,w=b;x<w;x+=3){let _=a.getX(x),S=a.getX(x+1),A=a.getX(x+2);r=Co(this,h,e,i,c,u,f,_,S,A),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(a.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){let M=a.getX(p),b=a.getX(p+1),x=a.getX(p+2);r=Co(this,o,e,i,c,u,f,M,b,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let p=d[g],h=o[p.materialIndex],M=Math.max(p.start,m.start),b=Math.min(l.count,Math.min(p.start+p.count,m.start+m.count));for(let x=M,w=b;x<w;x+=3){let _=x,S=x+1,A=x+2;r=Co(this,h,e,i,c,u,f,_,S,A),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=p.materialIndex,t.push(r))}}else{let g=Math.max(0,m.start),v=Math.min(l.count,m.start+m.count);for(let p=g,h=v;p<h;p+=3){let M=p,b=p+1,x=p+2;r=Co(this,o,e,i,c,u,f,M,b,x),r&&(r.faceIndex=Math.floor(p/3),t.push(r))}}}};function $p(n,e,t,i,r,s,o,a){let l;if(e.side===jt?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===Bn,a),l===null)return null;Ao.copy(a),Ao.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Ao);return c<t.near||c>t.far?null:{distance:c,point:Ao.clone(),object:n}}function Co(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,bo),n.getVertexPosition(l,wo),n.getVertexPosition(c,To);let u=$p(n,e,t,i,bo,wo,To,iu);if(u){let f=new O;li.getBarycoord(iu,bo,wo,To,f),r&&(u.uv=li.getInterpolatedAttribute(r,a,l,c,f,new it)),s&&(u.uv1=li.getInterpolatedAttribute(s,a,l,c,f,new it)),o&&(u.normal=li.getInterpolatedAttribute(o,a,l,c,f,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new O,materialIndex:0};li.getNormal(bo,wo,To,d.normal),u.face=d,u.barycoord=f}return u}var Bi=class n extends Et{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,m=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new ct(c,3)),this.setAttribute("normal",new ct(u,3)),this.setAttribute("uv",new ct(f,2));function g(v,p,h,M,b,x,w,_,S,A,y){let T=x/S,I=w/A,L=x/2,k=w/2,F=_/2,G=S+1,z=A+1,J=0,W=0,Q=new O;for(let le=0;le<z;le++){let ce=le*I-k;for(let Le=0;Le<G;Le++){let De=Le*T-L;Q[v]=De*M,Q[p]=ce*b,Q[h]=F,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[p]=0,Q[h]=_>0?1:-1,u.push(Q.x,Q.y,Q.z),f.push(Le/S),f.push(1-le/A),J+=1}}for(let le=0;le<A;le++)for(let ce=0;ce<S;ce++){let Le=d+ce+G*le,De=d+ce+G*(le+1),qe=d+(ce+1)+G*(le+1),K=d+(ce+1)+G*le;l.push(Le,De,K),l.push(De,qe,K),W+=6}a.addGroup(m,W,y),m+=W,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function cr(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Xt(n){let e={};for(let t=0;t<n.length;t++){let i=cr(n[t]);for(let r in i)e[r]=i[r]}return e}function Kp(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Rc(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:tt.workingColorSpace}var nf={clone:cr,merge:Xt},jp=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qp=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Kt=class extends Fi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jp,this.fragmentShader=Qp,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=cr(e.uniforms),this.uniformsGroups=Kp(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},As=class extends on{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Qe,this.projectionMatrix=new Qe,this.projectionMatrixInverse=new Qe,this.coordinateSystem=On,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Di=new O,ru=new it,su=new it,kt=class extends As{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Hr*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Hr*2*Math.atan(Math.tan(Br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Di.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Di.x,Di.y).multiplyScalar(-e/Di.z),Di.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Di.x,Di.y).multiplyScalar(-e/Di.z)}getViewSize(e,t){return this.getViewBounds(e,ru,su),t.subVectors(su,ru)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Br*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Nr=-90,Fr=1,Xo=class extends on{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new kt(Nr,Fr,e,t);r.layers=this.layers,this.add(r);let s=new kt(Nr,Fr,e,t);s.layers=this.layers,this.add(s);let o=new kt(Nr,Fr,e,t);o.layers=this.layers,this.add(o);let a=new kt(Nr,Fr,e,t);a.layers=this.layers,this.add(a);let l=new kt(Nr,Fr,e,t);l.layers=this.layers,this.add(l);let c=new kt(Nr,Fr,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===On)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ss)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=v,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},Cs=class extends $t{constructor(e=[],t=ar,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},qo=class extends Wn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Cs(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Bi(5,5,5),s=new Kt({name:"CubemapFromEquirect",uniforms:cr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:jt,blending:pi});s.uniforms.tEquirect.value=t;let o=new At(r,s),a=t.minFilter;return t.minFilter===Gi&&(t.minFilter=kn),new Xo(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},ci=class extends on{constructor(){super(),this.isGroup=!0,this.type="Group"}},em={type:"move"},Yr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let p=t.getJointPose(v,i),h=this._getHandJoint(c,v);p!==null&&(h.matrix.fromArray(p.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=p.radius),h.visible=p!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,g=.005;c.inputState.pinching&&d>m+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(em)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new ci;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},Rs=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new He(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ki=class extends on{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Xn,this.environmentIntensity=1,this.environmentRotation=new Xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Ql=new O,tm=new O,nm=new Xe,Sn=class{constructor(e=new O(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Ql.subVectors(i,t).cross(tm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Ql),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||nm.getNormalMatrix(e),r=this.coplanarPoint(Ql).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Qi=new rr,im=new it(.5,.5),Ro=new O,Is=class{constructor(e=new Sn,t=new Sn,i=new Sn,r=new Sn,s=new Sn,o=new Sn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=On,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],m=s[7],g=s[8],v=s[9],p=s[10],h=s[11],M=s[12],b=s[13],x=s[14],w=s[15];if(r[0].setComponents(c-o,m-u,h-g,w-M).normalize(),r[1].setComponents(c+o,m+u,h+g,w+M).normalize(),r[2].setComponents(c+a,m+f,h+v,w+b).normalize(),r[3].setComponents(c-a,m-f,h-v,w-b).normalize(),i)r[4].setComponents(l,d,p,x).normalize(),r[5].setComponents(c-l,m-d,h-p,w-x).normalize();else if(r[4].setComponents(c-l,m-d,h-p,w-x).normalize(),t===On)r[5].setComponents(c+l,m+d,h+p,w+x).normalize();else if(t===Ss)r[5].setComponents(l,d,p,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Qi.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Qi.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Qi)}intersectsSprite(e){Qi.center.set(0,0,0);let t=im.distanceTo(e.center);return Qi.radius=.7071067811865476+t,Qi.applyMatrix4(e.matrixWorld),this.intersectsSphere(Qi)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Ro.x=r.normal.x>0?e.max.x:e.min.x,Ro.y=r.normal.y>0?e.max.y:e.min.y,Ro.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ro)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fi=class extends Fi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Yo=new O,Zo=new O,ou=new Qe,xs=new Xr,Io=new rr,ec=new O,au=new O,Ps=class extends on{constructor(e=new Et,t=new fi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)Yo.fromBufferAttribute(t,r-1),Zo.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=Yo.distanceTo(Zo);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Io.copy(i.boundingSphere),Io.applyMatrix4(r),Io.radius+=s,e.ray.intersectsSphere(Io)===!1)return;ou.copy(r).invert(),xs.copy(e.ray).applyMatrix4(ou);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,d=i.attributes.position;if(u!==null){let m=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=c){let h=u.getX(v),M=u.getX(v+1),b=Po(this,e,xs,l,h,M,v);b&&t.push(b)}if(this.isLineLoop){let v=u.getX(g-1),p=u.getX(m),h=Po(this,e,xs,l,v,p,g-1);h&&t.push(h)}}else{let m=Math.max(0,o.start),g=Math.min(d.count,o.start+o.count);for(let v=m,p=g-1;v<p;v+=c){let h=Po(this,e,xs,l,v,v+1,v);h&&t.push(h)}if(this.isLineLoop){let v=Po(this,e,xs,l,g-1,m,g-1);v&&t.push(v)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Po(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(Yo.fromBufferAttribute(a,r),Zo.fromBufferAttribute(a,s),t.distanceSqToSegment(Yo,Zo,ec,au)>i)return;ec.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(ec);if(!(c<e.near||c>e.far))return{distance:c,point:au.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var lu=new O,cu=new O,sr=class extends Ps{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)lu.fromBufferAttribute(t,r),cu.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+lu.distanceTo(cu);e.setAttribute("lineDistance",new ct(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ls=class extends $t{constructor(e,t,i=Wi,r,s,o,a=bn,l=bn,c,u=Vr,f=1){if(u!==Vr&&u!==es)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new Wr(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ds=class extends $t{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Zr=class n extends Et{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],m=[],g=0,v=[],p=i/2,h=0;M(),o===!1&&(e>0&&b(!0),t>0&&b(!1)),this.setIndex(u),this.setAttribute("position",new ct(f,3)),this.setAttribute("normal",new ct(d,3)),this.setAttribute("uv",new ct(m,2));function M(){let x=new O,w=new O,_=0,S=(t-e)/i;for(let A=0;A<=s;A++){let y=[],T=A/s,I=T*(t-e)+e;for(let L=0;L<=r;L++){let k=L/r,F=k*l+a,G=Math.sin(F),z=Math.cos(F);w.x=I*G,w.y=-T*i+p,w.z=I*z,f.push(w.x,w.y,w.z),x.set(G,S,z).normalize(),d.push(x.x,x.y,x.z),m.push(k,1-T),y.push(g++)}v.push(y)}for(let A=0;A<r;A++)for(let y=0;y<s;y++){let T=v[y][A],I=v[y+1][A],L=v[y+1][A+1],k=v[y][A+1];(e>0||y!==0)&&(u.push(T,I,k),_+=3),(t>0||y!==s-1)&&(u.push(I,L,k),_+=3)}c.addGroup(h,_,0),h+=_}function b(x){let w=g,_=new it,S=new O,A=0,y=x===!0?e:t,T=x===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,p*T,0),d.push(0,T,0),m.push(.5,.5),g++;let I=g;for(let L=0;L<=r;L++){let F=L/r*l+a,G=Math.cos(F),z=Math.sin(F);S.x=y*z,S.y=p*T,S.z=y*G,f.push(S.x,S.y,S.z),d.push(0,T,0),_.x=G*.5+.5,_.y=z*.5*T+.5,m.push(_.x,_.y),g++}for(let L=0;L<r;L++){let k=w+L,F=I+L;x===!0?u.push(F,F+1,k):u.push(F+1,F,k),A+=3}c.addGroup(h,A,x===!0?1:2),h+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},Jr=class n extends Zr{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Lo=new O,Do=new O,tc=new O,Uo=new li,Us=class extends Et{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Br*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),d={},m=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:v,b:p,c:h}=Uo;if(v.fromBufferAttribute(a,c[0]),p.fromBufferAttribute(a,c[1]),h.fromBufferAttribute(a,c[2]),Uo.getNormal(tc),f[0]=`${Math.round(v.x*r)},${Math.round(v.y*r)},${Math.round(v.z*r)}`,f[1]=`${Math.round(p.x*r)},${Math.round(p.y*r)},${Math.round(p.z*r)}`,f[2]=`${Math.round(h.x*r)},${Math.round(h.y*r)},${Math.round(h.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let M=0;M<3;M++){let b=(M+1)%3,x=f[M],w=f[b],_=Uo[u[M]],S=Uo[u[b]],A=`${x}_${w}`,y=`${w}_${x}`;y in d&&d[y]?(tc.dot(d[y].normal)<=s&&(m.push(_.x,_.y,_.z),m.push(S.x,S.y,S.z)),d[y]=null):A in d||(d[A]={index0:c[M],index1:c[b],normal:tc.clone()})}}for(let g in d)if(d[g]){let{index0:v,index1:p}=d[g];Lo.fromBufferAttribute(a,v),Do.fromBufferAttribute(a,p),m.push(Lo.x,Lo.y,Lo.z),m.push(Do.x,Do.y,Do.z)}this.setAttribute("position",new ct(m,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};var di=class n extends Et{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,m=[],g=[],v=[],p=[];for(let h=0;h<u;h++){let M=h*d-o;for(let b=0;b<c;b++){let x=b*f-s;g.push(x,-M,0),v.push(0,0,1),p.push(b/a),p.push(1-h/l)}}for(let h=0;h<l;h++)for(let M=0;M<a;M++){let b=M+c*h,x=M+c*(h+1),w=M+1+c*(h+1),_=M+1+c*h;m.push(b,x,_),m.push(x,w,_)}this.setIndex(m),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var $r=class n extends Et{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new O,d=new O,m=[],g=[],v=[],p=[];for(let h=0;h<=i;h++){let M=[],b=h/i,x=0;h===0&&o===0?x=.5/t:h===i&&l===Math.PI&&(x=-.5/t);for(let w=0;w<=t;w++){let _=w/t;f.x=-e*Math.cos(r+_*s)*Math.sin(o+b*a),f.y=e*Math.cos(o+b*a),f.z=e*Math.sin(r+_*s)*Math.sin(o+b*a),g.push(f.x,f.y,f.z),d.copy(f).normalize(),v.push(d.x,d.y,d.z),p.push(_+x,1-b),M.push(c++)}u.push(M)}for(let h=0;h<i;h++)for(let M=0;M<t;M++){let b=u[h][M+1],x=u[h][M],w=u[h+1][M],_=u[h+1][M+1];(h!==0||o>0)&&m.push(b,x,_),(h!==i-1||l<Math.PI)&&m.push(x,w,_)}this.setIndex(m),this.setAttribute("position",new ct(g,3)),this.setAttribute("normal",new ct(v,3)),this.setAttribute("uv",new ct(p,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Jo=class extends Fi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Hu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},$o=class extends Fi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function No(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function rm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var or=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ko=class extends or{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ic,endingEnd:ic}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case rc:s=e,a=2*t-i;break;case sc:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case rc:o=e,l=2*i-t;break;case sc:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,g=(i-t)/(r-t),v=g*g,p=v*g,h=-d*p+2*d*v-d*g,M=(1+d)*p+(-1.5-2*d)*v+(-.5+d)*g+1,b=(-1-m)*p+(1.5+m)*v+.5*g,x=m*p-m*v;for(let w=0;w!==a;++w)s[w]=h*o[u+w]+M*o[c+w]+b*o[l+w]+x*o[f+w];return s}},jo=class extends or{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},Qo=class extends or{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},dn=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=No(t,this.TimeBufferType),this.values=No(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:No(e.times,Array),values:No(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new Qo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new jo(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ko(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ys:t=this.InterpolantFactoryMethodDiscrete;break;case Vo:t=this.InterpolantFactoryMethodLinear;break;case Oo:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ys;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Oo}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&rm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===Oo,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,d=f-i,m=f+i;for(let g=0;g!==i;++g){let v=t[f+g];if(v!==t[d+g]||v!==t[m+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,d=o*i;for(let m=0;m!==i;++m)t[d+m]=t[f+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};dn.prototype.ValueTypeName="";dn.prototype.TimeBufferType=Float32Array;dn.prototype.ValueBufferType=Float32Array;dn.prototype.DefaultInterpolation=Vo;var zi=class extends dn{constructor(e,t,i){super(e,t,i)}};zi.prototype.ValueTypeName="bool";zi.prototype.ValueBufferType=Array;zi.prototype.DefaultInterpolation=ys;zi.prototype.InterpolantFactoryMethodLinear=void 0;zi.prototype.InterpolantFactoryMethodSmooth=void 0;var ea=class extends dn{constructor(e,t,i,r){super(e,t,i,r)}};ea.prototype.ValueTypeName="color";var ta=class extends dn{constructor(e,t,i,r){super(e,t,i,r)}};ta.prototype.ValueTypeName="number";var na=class extends or{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)wn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ns=class extends dn{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new na(this.times,this.values,this.getValueSize(),e)}};Ns.prototype.ValueTypeName="quaternion";Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Vi=class extends dn{constructor(e,t,i){super(e,t,i)}};Vi.prototype.ValueTypeName="string";Vi.prototype.ValueBufferType=Array;Vi.prototype.DefaultInterpolation=ys;Vi.prototype.InterpolantFactoryMethodLinear=void 0;Vi.prototype.InterpolantFactoryMethodSmooth=void 0;var ia=class extends dn{constructor(e,t,i,r){super(e,t,i,r)}};ia.prototype.ValueTypeName="vector";var ra=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],g=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},rf=new ra,sa=class{constructor(e){this.manager=e!==void 0?e:rf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};sa.DEFAULT_MATERIAL_NAME="__DEFAULT";var Hi=class extends As{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}};var oa=class extends kt{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Ic="\\[\\]\\.:\\/",sm=new RegExp("["+Ic+"]","g"),Pc="[^"+Ic+"]",om="[^"+Ic.replace("\\.","")+"]",am=/((?:WC+[\/:])*)/.source.replace("WC",Pc),lm=/(WCOD+)?/.source.replace("WCOD",om),cm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Pc),hm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Pc),um=new RegExp("^"+am+lm+cm+hm+"$"),fm=["material","materials","bones","map"],lc=class{constructor(e,t,i){let r=i||dt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},dt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(sm,"")}static parseTrackName(e){let t=um.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);fm.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};dt.Composite=lc;dt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};dt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};dt.prototype.GetterByBindingType=[dt.prototype._getValue_direct,dt.prototype._getValue_array,dt.prototype._getValue_arrayElement,dt.prototype._getValue_toArray];dt.prototype.SetterByBindingTypeAndVersioning=[[dt.prototype._setValue_direct,dt.prototype._setValue_direct_setNeedsUpdate,dt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_array,dt.prototype._setValue_array_setNeedsUpdate,dt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_arrayElement,dt.prototype._setValue_arrayElement_setNeedsUpdate,dt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[dt.prototype._setValue_fromArray,dt.prototype._setValue_fromArray_setNeedsUpdate,dt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P_=new Float32Array(1);var hu=new Qe,Fs=class{constructor(e,t,i=0,r=1/0){this.ray=new Xr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new qr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return hu.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(hu),this}intersectObject(e,t=!0,i=[]){return cc(e,this,i,t),i.sort(uu),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)cc(e[r],this,i,t);return i.sort(uu),i}};function uu(n,e){return n.distance-e.distance}function cc(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)cc(s[o],e,t,!0)}}var Os=class extends sr{constructor(e=10,t=10,i=4473924,r=8947848){i=new He(i),r=new He(r);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let d=0,m=0,g=-a;d<=t;d++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let v=d===s?i:r;v.toArray(c,m),m+=3,v.toArray(c,m),m+=3,v.toArray(c,m),m+=3,v.toArray(c,m),m+=3}let u=new Et;u.setAttribute("position",new ct(l,3)),u.setAttribute("color",new ct(c,3));let f=new fi({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Bs=class extends sr{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new Et;s.setIndex(new mt(i,1)),s.setAttribute("position",new ct(r,3)),super(s,new fi({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}};var fu=new O,Fo,nc,ks=class extends on{constructor(e=new O(0,0,1),t=new O(0,0,0),i=1,r=16776960,s=i*.2,o=s*.2){super(),this.type="ArrowHelper",Fo===void 0&&(Fo=new Et,Fo.setAttribute("position",new ct([0,0,0,0,1,0],3)),nc=new Jr(.5,1,5,1),nc.translate(0,-.5,0)),this.position.copy(t),this.line=new Ps(Fo,new fi({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new At(nc,new Oi({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{fu.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(fu,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}};function Lc(n,e,t,i){let r=dm(i);switch(t){case Mc:return n*e;case bc:return n*e/r.components*r.byteLength;case Sa:return n*e/r.components*r.byteLength;case wc:return n*e*2/r.components*r.byteLength;case ba:return n*e*2/r.components*r.byteLength;case Sc:return n*e*3/r.components*r.byteLength;case En:return n*e*4/r.components*r.byteLength;case wa:return n*e*4/r.components*r.byteLength;case Hs:case Gs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Ws:case Xs:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Ea:case Ca:return Math.max(n,16)*Math.max(e,8)/4;case Ta:case Aa:return Math.max(n,8)*Math.max(e,8)/2;case Ra:case Ia:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Pa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case La:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Da:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Ua:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case Na:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case Fa:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case Oa:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case Ba:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ka:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case za:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case Va:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case Ha:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case Ga:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case Wa:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case Xa:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case qa:case Ya:case Za:return Math.ceil(n/4)*Math.ceil(e/4)*16;case Ja:case $a:return Math.ceil(n/4)*Math.ceil(e/4)*8;case Ka:case ja:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function dm(n){switch(n){case Yn:case vc:return{byteLength:1,components:1};case Kr:case xc:case jr:return{byteLength:2,components:1};case ya:case Ma:return{byteLength:2,components:4};case Wi:case _a:case Zn:return{byteLength:4,components:1};case _c:case yc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Cf(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function mm(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=n.HALF_FLOAT:m=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=n.SHORT;else if(c instanceof Uint32Array)m=n.UNSIGNED_INT;else if(c instanceof Int32Array)m=n.INT;else if(c instanceof Int8Array)m=n.BYTE;else if(c instanceof Uint8Array)m=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((m,g)=>m.start-g.start);let d=0;for(let m=1;m<f.length;m++){let g=f[d],v=f[m];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,f[d]=v)}f.length=d+1;for(let m=0,g=f.length;m<g;m++){let v=f[m];n.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var gm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,vm=`#ifdef USE_ALPHAHASH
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
#endif`,xm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,_m=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ym=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Mm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sm=`#ifdef USE_AOMAP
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
#endif`,bm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,wm=`#ifdef USE_BATCHING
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
#endif`,Tm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Em=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Am=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Rm=`#ifdef USE_IRIDESCENCE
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
#endif`,Im=`#ifdef USE_BUMPMAP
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
#endif`,Pm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Lm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Dm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Um=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Nm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Fm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Om=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bm=`#if defined( USE_COLOR_ALPHA )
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
#endif`,km=`#define PI 3.141592653589793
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
} // validated`,zm=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vm=`vec3 transformedNormal = objectNormal;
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
#endif`,Hm=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Gm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Wm=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Xm=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,qm="gl_FragColor = linearToOutputTexel( gl_FragColor );",Ym=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zm=`#ifdef USE_ENVMAP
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
#endif`,Jm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,$m=`#ifdef USE_ENVMAP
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
#endif`,Km=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,jm=`#ifdef USE_ENVMAP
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
#endif`,Qm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,eg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,tg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ng=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ig=`#ifdef USE_GRADIENTMAP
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
}`,rg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,og=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ag=`uniform bool receiveShadow;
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
#endif`,lg=`#ifdef USE_ENVMAP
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
#endif`,cg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ug=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,fg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,dg=`PhysicalMaterial material;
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
#endif`,pg=`struct PhysicalMaterial {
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
}`,mg=`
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
#endif`,gg=`#if defined( RE_IndirectDiffuse )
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
#endif`,vg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,xg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,_g=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Mg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,bg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,wg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Tg=`#if defined( USE_POINTS_UV )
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
#endif`,Eg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ag=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Rg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ig=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pg=`#ifdef USE_MORPHTARGETS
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
#endif`,Lg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Dg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ug=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ng=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Fg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Og=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bg=`#ifdef USE_NORMALMAP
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
#endif`,kg=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zg=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vg=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Hg=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Gg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Wg=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Xg=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,qg=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Yg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zg=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,$g=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,jg=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,e0=`float getShadowMask() {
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
}`,t0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,n0=`#ifdef USE_SKINNING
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
#endif`,i0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,r0=`#ifdef USE_SKINNING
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
#endif`,s0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,o0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,a0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,l0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,c0=`#ifdef USE_TRANSMISSION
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
#endif`,h0=`#ifdef USE_TRANSMISSION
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
#endif`,u0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,f0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,d0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,p0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,m0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,g0=`uniform sampler2D t2D;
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
}`,v0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,x0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,_0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,y0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,M0=`#include <common>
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
}`,S0=`#if DEPTH_PACKING == 3200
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
}`,b0=`#define DISTANCE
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
}`,w0=`#define DISTANCE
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
}`,T0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,E0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,A0=`uniform float scale;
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
}`,C0=`uniform vec3 diffuse;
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
}`,R0=`#include <common>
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
}`,I0=`uniform vec3 diffuse;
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
}`,P0=`#define LAMBERT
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
}`,L0=`#define LAMBERT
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
}`,D0=`#define MATCAP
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
}`,U0=`#define MATCAP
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
}`,N0=`#define NORMAL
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
}`,F0=`#define NORMAL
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
}`,O0=`#define PHONG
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
}`,B0=`#define PHONG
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
}`,k0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
}`,V0=`#define TOON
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
}`,H0=`#define TOON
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
}`,G0=`uniform float size;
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
}`,W0=`uniform vec3 diffuse;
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
}`,X0=`#include <common>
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
}`,q0=`uniform vec3 color;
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
}`,Y0=`uniform float rotation;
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
}`,Z0=`uniform vec3 diffuse;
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
}`,Ze={alphahash_fragment:gm,alphahash_pars_fragment:vm,alphamap_fragment:xm,alphamap_pars_fragment:_m,alphatest_fragment:ym,alphatest_pars_fragment:Mm,aomap_fragment:Sm,aomap_pars_fragment:bm,batching_pars_vertex:wm,batching_vertex:Tm,begin_vertex:Em,beginnormal_vertex:Am,bsdfs:Cm,iridescence_fragment:Rm,bumpmap_pars_fragment:Im,clipping_planes_fragment:Pm,clipping_planes_pars_fragment:Lm,clipping_planes_pars_vertex:Dm,clipping_planes_vertex:Um,color_fragment:Nm,color_pars_fragment:Fm,color_pars_vertex:Om,color_vertex:Bm,common:km,cube_uv_reflection_fragment:zm,defaultnormal_vertex:Vm,displacementmap_pars_vertex:Hm,displacementmap_vertex:Gm,emissivemap_fragment:Wm,emissivemap_pars_fragment:Xm,colorspace_fragment:qm,colorspace_pars_fragment:Ym,envmap_fragment:Zm,envmap_common_pars_fragment:Jm,envmap_pars_fragment:$m,envmap_pars_vertex:Km,envmap_physical_pars_fragment:lg,envmap_vertex:jm,fog_vertex:Qm,fog_pars_vertex:eg,fog_fragment:tg,fog_pars_fragment:ng,gradientmap_pars_fragment:ig,lightmap_pars_fragment:rg,lights_lambert_fragment:sg,lights_lambert_pars_fragment:og,lights_pars_begin:ag,lights_toon_fragment:cg,lights_toon_pars_fragment:hg,lights_phong_fragment:ug,lights_phong_pars_fragment:fg,lights_physical_fragment:dg,lights_physical_pars_fragment:pg,lights_fragment_begin:mg,lights_fragment_maps:gg,lights_fragment_end:vg,logdepthbuf_fragment:xg,logdepthbuf_pars_fragment:_g,logdepthbuf_pars_vertex:yg,logdepthbuf_vertex:Mg,map_fragment:Sg,map_pars_fragment:bg,map_particle_fragment:wg,map_particle_pars_fragment:Tg,metalnessmap_fragment:Eg,metalnessmap_pars_fragment:Ag,morphinstance_vertex:Cg,morphcolor_vertex:Rg,morphnormal_vertex:Ig,morphtarget_pars_vertex:Pg,morphtarget_vertex:Lg,normal_fragment_begin:Dg,normal_fragment_maps:Ug,normal_pars_fragment:Ng,normal_pars_vertex:Fg,normal_vertex:Og,normalmap_pars_fragment:Bg,clearcoat_normal_fragment_begin:kg,clearcoat_normal_fragment_maps:zg,clearcoat_pars_fragment:Vg,iridescence_pars_fragment:Hg,opaque_fragment:Gg,packing:Wg,premultiplied_alpha_fragment:Xg,project_vertex:qg,dithering_fragment:Yg,dithering_pars_fragment:Zg,roughnessmap_fragment:Jg,roughnessmap_pars_fragment:$g,shadowmap_pars_fragment:Kg,shadowmap_pars_vertex:jg,shadowmap_vertex:Qg,shadowmask_pars_fragment:e0,skinbase_vertex:t0,skinning_pars_vertex:n0,skinning_vertex:i0,skinnormal_vertex:r0,specularmap_fragment:s0,specularmap_pars_fragment:o0,tonemapping_fragment:a0,tonemapping_pars_fragment:l0,transmission_fragment:c0,transmission_pars_fragment:h0,uv_pars_fragment:u0,uv_pars_vertex:f0,uv_vertex:d0,worldpos_vertex:p0,background_vert:m0,background_frag:g0,backgroundCube_vert:v0,backgroundCube_frag:x0,cube_vert:_0,cube_frag:y0,depth_vert:M0,depth_frag:S0,distanceRGBA_vert:b0,distanceRGBA_frag:w0,equirect_vert:T0,equirect_frag:E0,linedashed_vert:A0,linedashed_frag:C0,meshbasic_vert:R0,meshbasic_frag:I0,meshlambert_vert:P0,meshlambert_frag:L0,meshmatcap_vert:D0,meshmatcap_frag:U0,meshnormal_vert:N0,meshnormal_frag:F0,meshphong_vert:O0,meshphong_frag:B0,meshphysical_vert:k0,meshphysical_frag:z0,meshtoon_vert:V0,meshtoon_frag:H0,points_vert:G0,points_frag:W0,shadow_vert:X0,shadow_frag:q0,sprite_vert:Y0,sprite_frag:Z0},ue={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xe}},envmap:{envMap:{value:null},envMapRotation:{value:new Xe},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xe}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xe}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xe},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xe},normalScale:{value:new it(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xe},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xe}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xe}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xe}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0},uvTransform:{value:new Xe}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new it(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xe},alphaMap:{value:null},alphaMapTransform:{value:new Xe},alphaTest:{value:0}}},$n={basic:{uniforms:Xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:Ze.meshbasic_vert,fragmentShader:Ze.meshbasic_frag},lambert:{uniforms:Xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new He(0)}}]),vertexShader:Ze.meshlambert_vert,fragmentShader:Ze.meshlambert_frag},phong:{uniforms:Xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:Ze.meshphong_vert,fragmentShader:Ze.meshphong_frag},standard:{uniforms:Xt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag},toon:{uniforms:Xt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new He(0)}}]),vertexShader:Ze.meshtoon_vert,fragmentShader:Ze.meshtoon_frag},matcap:{uniforms:Xt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:Ze.meshmatcap_vert,fragmentShader:Ze.meshmatcap_frag},points:{uniforms:Xt([ue.points,ue.fog]),vertexShader:Ze.points_vert,fragmentShader:Ze.points_frag},dashed:{uniforms:Xt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ze.linedashed_vert,fragmentShader:Ze.linedashed_frag},depth:{uniforms:Xt([ue.common,ue.displacementmap]),vertexShader:Ze.depth_vert,fragmentShader:Ze.depth_frag},normal:{uniforms:Xt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:Ze.meshnormal_vert,fragmentShader:Ze.meshnormal_frag},sprite:{uniforms:Xt([ue.sprite,ue.fog]),vertexShader:Ze.sprite_vert,fragmentShader:Ze.sprite_frag},background:{uniforms:{uvTransform:{value:new Xe},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ze.background_vert,fragmentShader:Ze.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xe}},vertexShader:Ze.backgroundCube_vert,fragmentShader:Ze.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ze.cube_vert,fragmentShader:Ze.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ze.equirect_vert,fragmentShader:Ze.equirect_frag},distanceRGBA:{uniforms:Xt([ue.common,ue.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ze.distanceRGBA_vert,fragmentShader:Ze.distanceRGBA_frag},shadow:{uniforms:Xt([ue.lights,ue.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:Ze.shadow_vert,fragmentShader:Ze.shadow_frag}};$n.physical={uniforms:Xt([$n.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xe},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xe},clearcoatNormalScale:{value:new it(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xe},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xe},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xe},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xe},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xe},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xe},transmissionSamplerSize:{value:new it},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xe},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xe},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xe},anisotropyVector:{value:new it},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xe}}]),vertexShader:Ze.meshphysical_vert,fragmentShader:Ze.meshphysical_frag};var Qa={r:0,b:0,g:0},hr=new Xn,J0=new Qe;function $0(n,e,t,i,r,s,o){let a=new He(0),l=s===!0?0:1,c,u,f=null,d=0,m=null;function g(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?t:e).get(x)),x}function v(b){let x=!1,w=g(b);w===null?h(a,l):w&&w.isColor&&(h(w,1),x=!0);let _=n.xr.getEnvironmentBlendMode();_==="additive"?i.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function p(b,x){let w=g(x);w&&(w.isCubeTexture||w.mapping===zs)?(u===void 0&&(u=new At(new Bi(1,1,1),new Kt({name:"BackgroundCubeMaterial",uniforms:cr($n.backgroundCube.uniforms),vertexShader:$n.backgroundCube.vertexShader,fragmentShader:$n.backgroundCube.fragmentShader,side:jt,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,S,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),hr.copy(x.backgroundRotation),hr.x*=-1,hr.y*=-1,hr.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(hr.y*=-1,hr.z*=-1),u.material.uniforms.envMap.value=w,u.material.uniforms.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(J0.makeRotationFromEuler(hr)),u.material.toneMapped=tt.getTransfer(w.colorSpace)!==at,(f!==w||d!==w.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,f=w,d=w.version,m=n.toneMapping),u.layers.enableAll(),b.unshift(u,u.geometry,u.material,0,0,null)):w&&w.isTexture&&(c===void 0&&(c=new At(new di(2,2),new Kt({name:"BackgroundMaterial",uniforms:cr($n.background.uniforms),vertexShader:$n.background.vertexShader,fragmentShader:$n.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=w,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=tt.getTransfer(w.colorSpace)!==at,w.matrixAutoUpdate===!0&&w.updateMatrix(),c.material.uniforms.uvTransform.value.copy(w.matrix),(f!==w||d!==w.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,f=w,d=w.version,m=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function h(b,x){b.getRGB(Qa,Rc(n)),i.buffers.color.setClear(Qa.r,Qa.g,Qa.b,x,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(b,x=1){a.set(b),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,h(a,l)},render:v,addToRenderList:p,dispose:M}}function K0(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=d(null),s=r,o=!1;function a(T,I,L,k,F){let G=!1,z=f(k,L,I);s!==z&&(s=z,c(s.object)),G=m(T,k,L,F),G&&g(T,k,L,F),F!==null&&e.update(F,n.ELEMENT_ARRAY_BUFFER),(G||o)&&(o=!1,x(T,I,L,k),F!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(F).buffer))}function l(){return n.createVertexArray()}function c(T){return n.bindVertexArray(T)}function u(T){return n.deleteVertexArray(T)}function f(T,I,L){let k=L.wireframe===!0,F=i[T.id];F===void 0&&(F={},i[T.id]=F);let G=F[I.id];G===void 0&&(G={},F[I.id]=G);let z=G[k];return z===void 0&&(z=d(l()),G[k]=z),z}function d(T){let I=[],L=[],k=[];for(let F=0;F<t;F++)I[F]=0,L[F]=0,k[F]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:k,object:T,attributes:{},index:null}}function m(T,I,L,k){let F=s.attributes,G=I.attributes,z=0,J=L.getAttributes();for(let W in J)if(J[W].location>=0){let le=F[W],ce=G[W];if(ce===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(ce=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(ce=T.instanceColor)),le===void 0||le.attribute!==ce||ce&&le.data!==ce.data)return!0;z++}return s.attributesNum!==z||s.index!==k}function g(T,I,L,k){let F={},G=I.attributes,z=0,J=L.getAttributes();for(let W in J)if(J[W].location>=0){let le=G[W];le===void 0&&(W==="instanceMatrix"&&T.instanceMatrix&&(le=T.instanceMatrix),W==="instanceColor"&&T.instanceColor&&(le=T.instanceColor));let ce={};ce.attribute=le,le&&le.data&&(ce.data=le.data),F[W]=ce,z++}s.attributes=F,s.attributesNum=z,s.index=k}function v(){let T=s.newAttributes;for(let I=0,L=T.length;I<L;I++)T[I]=0}function p(T){h(T,0)}function h(T,I){let L=s.newAttributes,k=s.enabledAttributes,F=s.attributeDivisors;L[T]=1,k[T]===0&&(n.enableVertexAttribArray(T),k[T]=1),F[T]!==I&&(n.vertexAttribDivisor(T,I),F[T]=I)}function M(){let T=s.newAttributes,I=s.enabledAttributes;for(let L=0,k=I.length;L<k;L++)I[L]!==T[L]&&(n.disableVertexAttribArray(L),I[L]=0)}function b(T,I,L,k,F,G,z){z===!0?n.vertexAttribIPointer(T,I,L,F,G):n.vertexAttribPointer(T,I,L,k,F,G)}function x(T,I,L,k){v();let F=k.attributes,G=L.getAttributes(),z=I.defaultAttributeValues;for(let J in G){let W=G[J];if(W.location>=0){let Q=F[J];if(Q===void 0&&(J==="instanceMatrix"&&T.instanceMatrix&&(Q=T.instanceMatrix),J==="instanceColor"&&T.instanceColor&&(Q=T.instanceColor)),Q!==void 0){let le=Q.normalized,ce=Q.itemSize,Le=e.get(Q);if(Le===void 0)continue;let De=Le.buffer,qe=Le.type,K=Le.bytesPerElement,N=qe===n.INT||qe===n.UNSIGNED_INT||Q.gpuType===_a;if(Q.isInterleavedBufferAttribute){let H=Q.data,se=H.stride,ye=Q.offset;if(H.isInstancedInterleavedBuffer){for(let he=0;he<W.locationSize;he++)h(W.location+he,H.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let he=0;he<W.locationSize;he++)p(W.location+he);n.bindBuffer(n.ARRAY_BUFFER,De);for(let he=0;he<W.locationSize;he++)b(W.location+he,ce/W.locationSize,qe,le,se*K,(ye+ce/W.locationSize*he)*K,N)}else{if(Q.isInstancedBufferAttribute){for(let H=0;H<W.locationSize;H++)h(W.location+H,Q.meshPerAttribute);T.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let H=0;H<W.locationSize;H++)p(W.location+H);n.bindBuffer(n.ARRAY_BUFFER,De);for(let H=0;H<W.locationSize;H++)b(W.location+H,ce/W.locationSize,qe,le,ce*K,ce/W.locationSize*H*K,N)}}else if(z!==void 0){let le=z[J];if(le!==void 0)switch(le.length){case 2:n.vertexAttrib2fv(W.location,le);break;case 3:n.vertexAttrib3fv(W.location,le);break;case 4:n.vertexAttrib4fv(W.location,le);break;default:n.vertexAttrib1fv(W.location,le)}}}}M()}function w(){A();for(let T in i){let I=i[T];for(let L in I){let k=I[L];for(let F in k)u(k[F].object),delete k[F];delete I[L]}delete i[T]}}function _(T){if(i[T.id]===void 0)return;let I=i[T.id];for(let L in I){let k=I[L];for(let F in k)u(k[F].object),delete k[F];delete I[L]}delete i[T.id]}function S(T){for(let I in i){let L=i[I];if(L[T.id]===void 0)continue;let k=L[T.id];for(let F in k)u(k[F].object),delete k[F];delete L[T.id]}}function A(){y(),o=!0,s!==r&&(s=r,c(s.object))}function y(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:y,dispose:w,releaseStatesOfGeometry:_,releaseStatesOfProgram:S,initAttributes:v,enableAttribute:p,disableUnusedAttributes:M}}function j0(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let m=0;for(let g=0;g<f;g++)m+=u[g];t.update(m,i,1)}function l(c,u,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let g=0;g<c.length;g++)o(c[g],u[g],d[g]);else{m.multiDrawArraysInstancedWEBGL(i,c,0,u,0,d,0,f);let g=0;for(let v=0;v<f;v++)g+=u[v]*d[v];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Q0(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let S=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(S.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(S){return!(S!==En&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(S){let A=S===jr&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(S!==Yn&&i.convert(S)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&S!==Zn&&!A)}function l(S){if(S==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";S="mediump"}return S==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=n.getParameter(n.MAX_TEXTURE_SIZE),p=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),h=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),b=n.getParameter(n.MAX_VARYING_VECTORS),x=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),w=g>0,_=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:p,maxAttributes:h,maxVertexUniforms:M,maxVaryings:b,maxFragmentUniforms:x,vertexTextures:w,maxSamples:_}}function ev(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Sn,a=new Xe,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||i!==0||r;return r=d,i=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){let g=f.clippingPlanes,v=f.clipIntersection,p=f.clipShadows,h=n.get(f);if(!r||g===null||g.length===0||s&&!p)s?u(null):c();else{let M=s?0:i,b=M*4,x=h.clippingState||null;l.value=x,x=u(g,d,b,m);for(let w=0;w!==b;++w)x[w]=t[w];h.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,d,m,g){let v=f!==null?f.length:0,p=null;if(v!==0){if(p=l.value,g!==!0||p===null){let h=m+v*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(p===null||p.length<h)&&(p=new Float32Array(h));for(let b=0,x=m;b!==v;++b,x+=4)o.copy(f[b]).applyMatrix4(M,a),o.normal.toArray(p,x),p[x+3]=o.constant}l.value=p,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,p}}function tv(n){let e=new WeakMap;function t(o,a){return a===ga?o.mapping=ar:a===va&&(o.mapping=lr),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===ga||a===va)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new qo(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var is=4,sf=[.125,.215,.35,.446,.526,.582],dr=20,Dc=new Hi,of=new He,Uc=null,Nc=0,Fc=0,Oc=!1,fr=(1+Math.sqrt(5))/2,ns=1/fr,af=[new O(-fr,ns,0),new O(fr,ns,0),new O(-ns,0,fr),new O(ns,0,fr),new O(0,fr,-ns),new O(0,fr,ns),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],nv=new O,nl=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=nv}=s;Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=hf(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=cf(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Uc,Nc,Fc),this._renderer.xr.enabled=Oc,e.scissorTest=!1,el(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ar||e.mapping===lr?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Uc=this._renderer.getRenderTarget(),Nc=this._renderer.getActiveCubeFace(),Fc=this._renderer.getActiveMipmapLevel(),Oc=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:kn,minFilter:kn,generateMipmaps:!1,type:jr,format:En,colorSpace:ir,depthBuffer:!1},r=lf(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=lf(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=iv(s)),this._blurMaterial=rv(s,e,t)}return r}_compileMaterial(e){let t=new At(this._lodPlanes[0],e);this._renderer.compile(t,Dc)}_sceneToCubeUV(e,t,i,r,s){let l=new kt(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(of),f.toneMapping=mi,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let v=new Oi({name:"PMREM.Background",side:jt,depthWrite:!1,depthTest:!1}),p=new At(new Bi,v),h=!1,M=e.background;M?M.isColor&&(v.color.copy(M),e.background=null,h=!0):(v.color.copy(of),h=!0);for(let b=0;b<6;b++){let x=b%3;x===0?(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[b],s.y,s.z)):x===1?(l.up.set(0,0,c[b]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[b],s.z)):(l.up.set(0,c[b],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[b]));let w=this._cubeSize;el(r,x*w,b>2?w:0,w,w),f.setRenderTarget(r),h&&f.render(p,l),f.render(e,l)}p.geometry.dispose(),p.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=M}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===ar||e.mapping===lr;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=hf()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=cf());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new At(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;el(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Dc)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=af[(r-s-1)%af.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new At(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*dr-1),v=s/g,p=isFinite(s)?1+Math.floor(u*v):dr;p>dr&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${p} samples when the maximum is set to ${dr}`);let h=[],M=0;for(let S=0;S<dr;++S){let A=S/v,y=Math.exp(-A*A/2);h.push(y),S===0?M+=y:S<p&&(M+=2*y)}for(let S=0;S<h.length;S++)h[S]=h[S]/M;d.envMap.value=e.texture,d.samples.value=p,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:b}=this;d.dTheta.value=g,d.mipInt.value=b-i;let x=this._sizeLods[r],w=3*x*(r>b-is?r-b+is:0),_=4*(this._cubeSize-x);el(t,w,_,3*x,2*x),l.setRenderTarget(t),l.render(f,Dc)}};function iv(n){let e=[],t=[],i=[],r=n,s=n-is+1+sf.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-is?l=sf[o-n+is-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,g=6,v=3,p=2,h=1,M=new Float32Array(v*g*m),b=new Float32Array(p*g*m),x=new Float32Array(h*g*m);for(let _=0;_<m;_++){let S=_%3*2/3-1,A=_>2?0:-1,y=[S,A,0,S+2/3,A,0,S+2/3,A+1,0,S,A,0,S+2/3,A+1,0,S,A+1,0];M.set(y,v*g*_),b.set(d,p*g*_);let T=[_,_,_,_,_,_];x.set(T,h*g*_)}let w=new Et;w.setAttribute("position",new mt(M,v)),w.setAttribute("uv",new mt(b,p)),w.setAttribute("faceIndex",new mt(x,h)),e.push(w),r>is&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function lf(n,e,t){let i=new Wn(n,e,t);return i.texture.mapping=zs,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function el(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function rv(n,e,t){let i=new Float32Array(dr),r=new O(0,1,0);return new Kt({name:"SphericalGaussianBlur",defines:{n:dr,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function cf(){return new Kt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Yc(),fragmentShader:`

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
		`,blending:pi,depthTest:!1,depthWrite:!1})}function hf(){return new Kt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Yc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:pi,depthTest:!1,depthWrite:!1})}function Yc(){return`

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
	`}function sv(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===ga||l===va,u=l===ar||l===lr;if(c||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new nl(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new nl(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function ov(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&Gr("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function av(n,e,t,i){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let m in d)e.update(d[m],n.ARRAY_BUFFER)}function c(f){let d=[],m=f.index,g=f.attributes.position,v=0;if(m!==null){let M=m.array;v=m.version;for(let b=0,x=M.length;b<x;b+=3){let w=M[b+0],_=M[b+1],S=M[b+2];d.push(w,_,_,S,S,w)}}else if(g!==void 0){let M=g.array;v=g.version;for(let b=0,x=M.length/3-1;b<x;b+=3){let w=b+0,_=b+1,S=b+2;d.push(w,_,_,S,S,w)}}else return;let p=new(Cc(d)?Es:Ts)(d,1);p.version=v;let h=s.get(f);h&&e.remove(h),s.set(f,p)}function u(f){let d=s.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function lv(n,e,t){let i;function r(d){i=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,m){n.drawElements(i,m,s,d*o),t.update(m,i,1)}function c(d,m,g){g!==0&&(n.drawElementsInstanced(i,m,s,d*o,g),t.update(m,i,g))}function u(d,m,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,m,0,s,d,0,g);let p=0;for(let h=0;h<g;h++)p+=m[h];t.update(p,i,1)}function f(d,m,g,v){if(g===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let h=0;h<d.length;h++)c(d[h]/o,m[h],v[h]);else{p.multiDrawElementsInstancedWEBGL(i,m,0,s,d,0,v,0,g);let h=0;for(let M=0;M<g;M++)h+=m[M]*v[M];t.update(h,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function cv(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function hv(n,e,t){let i=new WeakMap,r=new gt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=i.get(a);if(d===void 0||d.count!==f){let y=function(){S.dispose(),i.delete(a),a.removeEventListener("dispose",y)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,p=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],b=0;m===!0&&(b=1),g===!0&&(b=2),v===!0&&(b=3);let x=a.attributes.position.count*b,w=1;x>e.maxTextureSize&&(w=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let _=new Float32Array(x*w*4*f),S=new ws(_,x,w,f);S.type=Zn,S.needsUpdate=!0;let A=b*4;for(let T=0;T<f;T++){let I=p[T],L=h[T],k=M[T],F=x*w*4*T;for(let G=0;G<I.count;G++){let z=G*A;m===!0&&(r.fromBufferAttribute(I,G),_[F+z+0]=r.x,_[F+z+1]=r.y,_[F+z+2]=r.z,_[F+z+3]=0),g===!0&&(r.fromBufferAttribute(L,G),_[F+z+4]=r.x,_[F+z+5]=r.y,_[F+z+6]=r.z,_[F+z+7]=0),v===!0&&(r.fromBufferAttribute(k,G),_[F+z+8]=r.x,_[F+z+9]=r.y,_[F+z+10]=r.z,_[F+z+11]=k.itemSize===4?r.w:1)}}d={count:f,texture:S,size:new it(x,w)},i.set(a,d),a.addEventListener("dispose",y)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let m=0;for(let v=0;v<c.length;v++)m+=c[v];let g=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:s}}function uv(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Rf=new $t,uf=new Ls(1,1),If=new ws,Pf=new Wo,Lf=new Cs,ff=[],df=[],pf=new Float32Array(16),mf=new Float32Array(9),gf=new Float32Array(4);function ss(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=ff[r];if(s===void 0&&(s=new Float32Array(r),ff[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function Ut(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Nt(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function rl(n,e){let t=df[e];t===void 0&&(t=new Int32Array(e),df[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function fv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function dv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2fv(this.addr,e),Nt(t,e)}}function pv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Ut(t,e))return;n.uniform3fv(this.addr,e),Nt(t,e)}}function mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4fv(this.addr,e),Nt(t,e)}}function gv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;gf.set(i),n.uniformMatrix2fv(this.addr,!1,gf),Nt(t,i)}}function vv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;mf.set(i),n.uniformMatrix3fv(this.addr,!1,mf),Nt(t,i)}}function xv(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(Ut(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Nt(t,e)}else{if(Ut(t,i))return;pf.set(i),n.uniformMatrix4fv(this.addr,!1,pf),Nt(t,i)}}function _v(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function yv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2iv(this.addr,e),Nt(t,e)}}function Mv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3iv(this.addr,e),Nt(t,e)}}function Sv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4iv(this.addr,e),Nt(t,e)}}function bv(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function wv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Ut(t,e))return;n.uniform2uiv(this.addr,e),Nt(t,e)}}function Tv(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Ut(t,e))return;n.uniform3uiv(this.addr,e),Nt(t,e)}}function Ev(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Ut(t,e))return;n.uniform4uiv(this.addr,e),Nt(t,e)}}function Av(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(uf.compareFunction=Tc,s=uf):s=Rf,t.setTexture2D(e||s,r)}function Cv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Pf,r)}function Rv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Lf,r)}function Iv(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||If,r)}function Pv(n){switch(n){case 5126:return fv;case 35664:return dv;case 35665:return pv;case 35666:return mv;case 35674:return gv;case 35675:return vv;case 35676:return xv;case 5124:case 35670:return _v;case 35667:case 35671:return yv;case 35668:case 35672:return Mv;case 35669:case 35673:return Sv;case 5125:return bv;case 36294:return wv;case 36295:return Tv;case 36296:return Ev;case 35678:case 36198:case 36298:case 36306:case 35682:return Av;case 35679:case 36299:case 36307:return Cv;case 35680:case 36300:case 36308:case 36293:return Rv;case 36289:case 36303:case 36311:case 36292:return Iv}}function Lv(n,e){n.uniform1fv(this.addr,e)}function Dv(n,e){let t=ss(e,this.size,2);n.uniform2fv(this.addr,t)}function Uv(n,e){let t=ss(e,this.size,3);n.uniform3fv(this.addr,t)}function Nv(n,e){let t=ss(e,this.size,4);n.uniform4fv(this.addr,t)}function Fv(n,e){let t=ss(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Ov(n,e){let t=ss(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Bv(n,e){let t=ss(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function kv(n,e){n.uniform1iv(this.addr,e)}function zv(n,e){n.uniform2iv(this.addr,e)}function Vv(n,e){n.uniform3iv(this.addr,e)}function Hv(n,e){n.uniform4iv(this.addr,e)}function Gv(n,e){n.uniform1uiv(this.addr,e)}function Wv(n,e){n.uniform2uiv(this.addr,e)}function Xv(n,e){n.uniform3uiv(this.addr,e)}function qv(n,e){n.uniform4uiv(this.addr,e)}function Yv(n,e,t){let i=this.cache,r=e.length,s=rl(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Rf,s[o])}function Zv(n,e,t){let i=this.cache,r=e.length,s=rl(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Pf,s[o])}function Jv(n,e,t){let i=this.cache,r=e.length,s=rl(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||Lf,s[o])}function $v(n,e,t){let i=this.cache,r=e.length,s=rl(t,r);Ut(i,s)||(n.uniform1iv(this.addr,s),Nt(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||If,s[o])}function Kv(n){switch(n){case 5126:return Lv;case 35664:return Dv;case 35665:return Uv;case 35666:return Nv;case 35674:return Fv;case 35675:return Ov;case 35676:return Bv;case 5124:case 35670:return kv;case 35667:case 35671:return zv;case 35668:case 35672:return Vv;case 35669:case 35673:return Hv;case 5125:return Gv;case 36294:return Wv;case 36295:return Xv;case 36296:return qv;case 35678:case 36198:case 36298:case 36306:case 35682:return Yv;case 35679:case 36299:case 36307:return Zv;case 35680:case 36300:case 36308:case 36293:return Jv;case 36289:case 36303:case 36311:case 36292:return $v}}var kc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Pv(t.type)}},zc=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Kv(t.type)}},Vc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},Bc=/(\w+)(\])?(\[|\.)?/g;function vf(n,e){n.seq.push(e),n.map[e.id]=e}function jv(n,e,t){let i=n.name,r=i.length;for(Bc.lastIndex=0;;){let s=Bc.exec(i),o=Bc.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){vf(t,c===void 0?new kc(a,n,e):new zc(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new Vc(a),vf(t,f)),t=f}}}var rs=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);jv(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function xf(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var Qv=37297,ex=0;function tx(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var _f=new Xe;function nx(n){tt._getMatrix(_f,tt.workingColorSpace,n);let e=`mat3( ${_f.elements.map(t=>t.toFixed(4))} )`;switch(tt.getTransfer(n)){case Ms:return[e,"LinearTransferOETF"];case at:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function yf(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+tx(n.getShaderSource(e),a)}else return s}function ix(n,e){let t=nx(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function rx(n,e){let t;switch(e){case Uu:t="Linear";break;case Nu:t="Reinhard";break;case Fu:t="Cineon";break;case Ou:t="ACESFilmic";break;case ku:t="AgX";break;case zu:t="Neutral";break;case Bu:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var tl=new O;function sx(){tt.getLuminanceCoefficients(tl);let n=tl.x.toFixed(4),e=tl.y.toFixed(4),t=tl.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ox(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(qs).join(`
`)}function ax(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function lx(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function qs(n){return n!==""}function Mf(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Sf(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var cx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Hc(n){return n.replace(cx,ux)}var hx=new Map;function ux(n,e){let t=Ze[e];if(t===void 0){let i=hx.get(e);if(i!==void 0)t=Ze[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Hc(t)}var fx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function bf(n){return n.replace(fx,dx)}function dx(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function wf(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function px(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===uc?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===mu?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qn&&(e="SHADOWMAP_TYPE_VSM"),e}function mx(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ar:case lr:e="ENVMAP_TYPE_CUBE";break;case zs:e="ENVMAP_TYPE_CUBE_UV";break}return e}function gx(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case lr:e="ENVMAP_MODE_REFRACTION";break}return e}function vx(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case mc:e="ENVMAP_BLENDING_MULTIPLY";break;case Lu:e="ENVMAP_BLENDING_MIX";break;case Du:e="ENVMAP_BLENDING_ADD";break}return e}function xx(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function _x(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=px(t),c=mx(t),u=gx(t),f=vx(t),d=xx(t),m=ox(t),g=ax(s),v=r.createProgram(),p,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qs).join(`
`),p.length>0&&(p+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(qs).join(`
`),h.length>0&&(h+=`
`)):(p=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(qs).join(`
`),h=[wf(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==mi?"#define TONE_MAPPING":"",t.toneMapping!==mi?Ze.tonemapping_pars_fragment:"",t.toneMapping!==mi?rx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",Ze.colorspace_pars_fragment,ix("linearToOutputTexel",t.outputColorSpace),sx(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(qs).join(`
`)),o=Hc(o),o=Mf(o,t),o=Sf(o,t),a=Hc(a),a=Mf(a,t),a=Sf(a,t),o=bf(o),a=bf(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,h=["#define varying in",t.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let b=M+p+o,x=M+h+a,w=xf(r,r.VERTEX_SHADER,b),_=xf(r,r.FRAGMENT_SHADER,x);r.attachShader(v,w),r.attachShader(v,_),t.index0AttributeName!==void 0?r.bindAttribLocation(v,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function S(I){if(n.debug.checkShaderErrors){let L=r.getProgramInfoLog(v)||"",k=r.getShaderInfoLog(w)||"",F=r.getShaderInfoLog(_)||"",G=L.trim(),z=k.trim(),J=F.trim(),W=!0,Q=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(W=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,v,w,_);else{let le=yf(r,w,"vertex"),ce=yf(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+G+`
`+le+`
`+ce)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(z===""||J==="")&&(Q=!1);Q&&(I.diagnostics={runnable:W,programLog:G,vertexShader:{log:z,prefix:p},fragmentShader:{log:J,prefix:h}})}r.deleteShader(w),r.deleteShader(_),A=new rs(r,v),y=lx(r,v)}let A;this.getUniforms=function(){return A===void 0&&S(this),A};let y;this.getAttributes=function(){return y===void 0&&S(this),y};let T=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=r.getProgramParameter(v,Qv)),T},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=ex++,this.cacheKey=e,this.usedTimes=1,this.program=v,this.vertexShader=w,this.fragmentShader=_,this}var yx=0,Gc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new Wc(e),t.set(e,i)),i}},Wc=class{constructor(e){this.id=yx++,this.code=e,this.usedTimes=0}};function Mx(n,e,t,i,r,s,o){let a=new qr,l=new Gc,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,T,I,L,k){let F=L.fog,G=k.geometry,z=y.isMeshStandardMaterial?L.environment:null,J=(y.isMeshStandardMaterial?t:e).get(y.envMap||z),W=J&&J.mapping===zs?J.image.height:null,Q=g[y.type];y.precision!==null&&(m=r.getMaxPrecision(y.precision),m!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",m,"instead."));let le=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ce=le!==void 0?le.length:0,Le=0;G.morphAttributes.position!==void 0&&(Le=1),G.morphAttributes.normal!==void 0&&(Le=2),G.morphAttributes.color!==void 0&&(Le=3);let De,qe,K,N;if(Q){let ot=$n[Q];De=ot.vertexShader,qe=ot.fragmentShader}else De=y.vertexShader,qe=y.fragmentShader,l.update(y),K=l.getVertexShaderID(y),N=l.getFragmentShaderID(y);let H=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ye=k.isInstancedMesh===!0,he=k.isBatchedMesh===!0,Fe=!!y.map,et=!!y.matcap,P=!!J,Se=!!y.aoMap,be=!!y.lightMap,Ee=!!y.bumpMap,ge=!!y.normalMap,rt=!!y.displacementMap,me=!!y.emissiveMap,We=!!y.metalnessMap,yt=!!y.roughnessMap,Tt=y.anisotropy>0,R=y.clearcoat>0,E=y.dispersion>0,V=y.iridescence>0,Z=y.sheen>0,j=y.transmission>0,Y=Tt&&!!y.anisotropyMap,Re=R&&!!y.clearcoatMap,oe=R&&!!y.clearcoatNormalMap,Te=R&&!!y.clearcoatRoughnessMap,Ae=V&&!!y.iridescenceMap,ie=V&&!!y.iridescenceThicknessMap,pe=Z&&!!y.sheenColorMap,ke=Z&&!!y.sheenRoughnessMap,Ce=!!y.specularMap,fe=!!y.specularColorMap,Ye=!!y.specularIntensityMap,D=j&&!!y.transmissionMap,re=j&&!!y.thicknessMap,ae=!!y.gradientMap,xe=!!y.alphaMap,ee=y.alphaTest>0,$=!!y.alphaHash,Me=!!y.extensions,Ge=mi;y.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(Ge=n.toneMapping);let ut={shaderID:Q,shaderType:y.type,shaderName:y.name,vertexShader:De,fragmentShader:qe,defines:y.defines,customVertexShaderID:K,customFragmentShaderID:N,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:m,batching:he,batchingColor:he&&k._colorsTexture!==null,instancing:ye,instancingColor:ye&&k.instanceColor!==null,instancingMorph:ye&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:H===null?n.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ir,alphaToCoverage:!!y.alphaToCoverage,map:Fe,matcap:et,envMap:P,envMapMode:P&&J.mapping,envMapCubeUVHeight:W,aoMap:Se,lightMap:be,bumpMap:Ee,normalMap:ge,displacementMap:d&&rt,emissiveMap:me,normalMapObjectSpace:ge&&y.normalMapType===Xu,normalMapTangentSpace:ge&&y.normalMapType===Wu,metalnessMap:We,roughnessMap:yt,anisotropy:Tt,anisotropyMap:Y,clearcoat:R,clearcoatMap:Re,clearcoatNormalMap:oe,clearcoatRoughnessMap:Te,dispersion:E,iridescence:V,iridescenceMap:Ae,iridescenceThicknessMap:ie,sheen:Z,sheenColorMap:pe,sheenRoughnessMap:ke,specularMap:Ce,specularColorMap:fe,specularIntensityMap:Ye,transmission:j,transmissionMap:D,thicknessMap:re,gradientMap:ae,opaque:y.transparent===!1&&y.blending===tr&&y.alphaToCoverage===!1,alphaMap:xe,alphaTest:ee,alphaHash:$,combine:y.combine,mapUv:Fe&&v(y.map.channel),aoMapUv:Se&&v(y.aoMap.channel),lightMapUv:be&&v(y.lightMap.channel),bumpMapUv:Ee&&v(y.bumpMap.channel),normalMapUv:ge&&v(y.normalMap.channel),displacementMapUv:rt&&v(y.displacementMap.channel),emissiveMapUv:me&&v(y.emissiveMap.channel),metalnessMapUv:We&&v(y.metalnessMap.channel),roughnessMapUv:yt&&v(y.roughnessMap.channel),anisotropyMapUv:Y&&v(y.anisotropyMap.channel),clearcoatMapUv:Re&&v(y.clearcoatMap.channel),clearcoatNormalMapUv:oe&&v(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Te&&v(y.clearcoatRoughnessMap.channel),iridescenceMapUv:Ae&&v(y.iridescenceMap.channel),iridescenceThicknessMapUv:ie&&v(y.iridescenceThicknessMap.channel),sheenColorMapUv:pe&&v(y.sheenColorMap.channel),sheenRoughnessMapUv:ke&&v(y.sheenRoughnessMap.channel),specularMapUv:Ce&&v(y.specularMap.channel),specularColorMapUv:fe&&v(y.specularColorMap.channel),specularIntensityMapUv:Ye&&v(y.specularIntensityMap.channel),transmissionMapUv:D&&v(y.transmissionMap.channel),thicknessMapUv:re&&v(y.thicknessMap.channel),alphaMapUv:xe&&v(y.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(ge||Tt),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!G.attributes.uv&&(Fe||xe),fog:!!F,useFog:y.fog===!0,fogExp2:!!F&&F.isFogExp2,flatShading:y.flatShading===!0&&y.wireframe===!1,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:k.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:Le,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&I.length>0,shadowMapType:n.shadowMap.type,toneMapping:Ge,decodeVideoTexture:Fe&&y.map.isVideoTexture===!0&&tt.getTransfer(y.map.colorSpace)===at,decodeVideoTextureEmissive:me&&y.emissiveMap.isVideoTexture===!0&&tt.getTransfer(y.emissiveMap.colorSpace)===at,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===Wt,flipSided:y.side===jt,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionClipCullDistance:Me&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Me&&y.extensions.multiDraw===!0||he)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return ut.vertexUv1s=c.has(1),ut.vertexUv2s=c.has(2),ut.vertexUv3s=c.has(3),c.clear(),ut}function h(y){let T=[];if(y.shaderID?T.push(y.shaderID):(T.push(y.customVertexShaderID),T.push(y.customFragmentShaderID)),y.defines!==void 0)for(let I in y.defines)T.push(I),T.push(y.defines[I]);return y.isRawShaderMaterial===!1&&(M(T,y),b(T,y),T.push(n.outputColorSpace)),T.push(y.customProgramCacheKey),T.join()}function M(y,T){y.push(T.precision),y.push(T.outputColorSpace),y.push(T.envMapMode),y.push(T.envMapCubeUVHeight),y.push(T.mapUv),y.push(T.alphaMapUv),y.push(T.lightMapUv),y.push(T.aoMapUv),y.push(T.bumpMapUv),y.push(T.normalMapUv),y.push(T.displacementMapUv),y.push(T.emissiveMapUv),y.push(T.metalnessMapUv),y.push(T.roughnessMapUv),y.push(T.anisotropyMapUv),y.push(T.clearcoatMapUv),y.push(T.clearcoatNormalMapUv),y.push(T.clearcoatRoughnessMapUv),y.push(T.iridescenceMapUv),y.push(T.iridescenceThicknessMapUv),y.push(T.sheenColorMapUv),y.push(T.sheenRoughnessMapUv),y.push(T.specularMapUv),y.push(T.specularColorMapUv),y.push(T.specularIntensityMapUv),y.push(T.transmissionMapUv),y.push(T.thicknessMapUv),y.push(T.combine),y.push(T.fogExp2),y.push(T.sizeAttenuation),y.push(T.morphTargetsCount),y.push(T.morphAttributeCount),y.push(T.numDirLights),y.push(T.numPointLights),y.push(T.numSpotLights),y.push(T.numSpotLightMaps),y.push(T.numHemiLights),y.push(T.numRectAreaLights),y.push(T.numDirLightShadows),y.push(T.numPointLightShadows),y.push(T.numSpotLightShadows),y.push(T.numSpotLightShadowsWithMaps),y.push(T.numLightProbes),y.push(T.shadowMapType),y.push(T.toneMapping),y.push(T.numClippingPlanes),y.push(T.numClipIntersection),y.push(T.depthPacking)}function b(y,T){a.disableAll(),T.supportsVertexTextures&&a.enable(0),T.instancing&&a.enable(1),T.instancingColor&&a.enable(2),T.instancingMorph&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),T.dispersion&&a.enable(20),T.batchingColor&&a.enable(21),T.gradientMap&&a.enable(22),y.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.reversedDepthBuffer&&a.enable(4),T.skinning&&a.enable(5),T.morphTargets&&a.enable(6),T.morphNormals&&a.enable(7),T.morphColors&&a.enable(8),T.premultipliedAlpha&&a.enable(9),T.shadowMapEnabled&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),T.decodeVideoTextureEmissive&&a.enable(20),T.alphaToCoverage&&a.enable(21),y.push(a.mask)}function x(y){let T=g[y.type],I;if(T){let L=$n[T];I=nf.clone(L.uniforms)}else I=y.uniforms;return I}function w(y,T){let I;for(let L=0,k=u.length;L<k;L++){let F=u[L];if(F.cacheKey===T){I=F,++I.usedTimes;break}}return I===void 0&&(I=new _x(n,T,y,s),u.push(I)),I}function _(y){if(--y.usedTimes===0){let T=u.indexOf(y);u[T]=u[u.length-1],u.pop(),y.destroy()}}function S(y){l.remove(y)}function A(){l.dispose()}return{getParameters:p,getProgramCacheKey:h,getUniforms:x,acquireProgram:w,releaseProgram:_,releaseShaderCache:S,programs:u,dispose:A}}function Sx(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function bx(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Tf(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ef(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,d,m,g,v,p){let h=n[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:m,groupOrder:g,renderOrder:f.renderOrder,z:v,group:p},n[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=m,h.groupOrder=g,h.renderOrder=f.renderOrder,h.z=v,h.group=p),e++,h}function a(f,d,m,g,v,p){let h=o(f,d,m,g,v,p);m.transmission>0?i.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(f,d,m,g,v,p){let h=o(f,d,m,g,v,p);m.transmission>0?i.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||bx),i.length>1&&i.sort(d||Tf),r.length>1&&r.sort(d||Tf)}function u(){for(let f=e,d=n.length;f<d;f++){let m=n[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function wx(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Ef,n.set(i,[o])):r>=s.length?(o=new Ef,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function Tx(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new O,color:new He};break;case"SpotLight":t={position:new O,direction:new O,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new O,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new O,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new O,halfWidth:new O,halfHeight:new O};break}return n[e.id]=t,t}}}function Ex(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new it,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var Ax=0;function Cx(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function Rx(n){let e=new Tx,t=Ex(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new O);let r=new O,s=new Qe,o=new Qe;function a(c){let u=0,f=0,d=0;for(let y=0;y<9;y++)i.probe[y].set(0,0,0);let m=0,g=0,v=0,p=0,h=0,M=0,b=0,x=0,w=0,_=0,S=0;c.sort(Cx);for(let y=0,T=c.length;y<T;y++){let I=c[y],L=I.color,k=I.intensity,F=I.distance,G=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=L.r*k,f+=L.g*k,d+=L.b*k;else if(I.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(I.sh.coefficients[z],k);S++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,W=t.get(I);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.directionalShadow[m]=W,i.directionalShadowMap[m]=G,i.directionalShadowMatrix[m]=I.shadow.matrix,M++}i.directional[m]=z,m++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(L).multiplyScalar(k),z.distance=F,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[v]=z;let J=I.shadow;if(I.map&&(i.spotLightMap[w]=I.map,w++,J.updateMatrices(I),I.castShadow&&_++),i.spotLightMatrix[v]=J.matrix,I.castShadow){let W=t.get(I);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=G,x++}v++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(L).multiplyScalar(k),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[p]=z,p++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let J=I.shadow,W=t.get(I);W.shadowIntensity=J.intensity,W.shadowBias=J.bias,W.shadowNormalBias=J.normalBias,W.shadowRadius=J.radius,W.shadowMapSize=J.mapSize,W.shadowCameraNear=J.camera.near,W.shadowCameraFar=J.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=G,i.pointShadowMatrix[g]=I.shadow.matrix,b++}i.point[g]=z,g++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(k),z.groundColor.copy(I.groundColor).multiplyScalar(k),i.hemi[h]=z,h++}}p>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=d;let A=i.hash;(A.directionalLength!==m||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==p||A.hemiLength!==h||A.numDirectionalShadows!==M||A.numPointShadows!==b||A.numSpotShadows!==x||A.numSpotMaps!==w||A.numLightProbes!==S)&&(i.directional.length=m,i.spot.length=v,i.rectArea.length=p,i.point.length=g,i.hemi.length=h,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=b,i.pointShadowMap.length=b,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=b,i.spotLightMatrix.length=x+w-_,i.spotLightMap.length=w,i.numSpotLightShadowsWithMaps=_,i.numLightProbes=S,A.directionalLength=m,A.pointLength=g,A.spotLength=v,A.rectAreaLength=p,A.hemiLength=h,A.numDirectionalShadows=M,A.numPointShadows=b,A.numSpotShadows=x,A.numSpotMaps=w,A.numLightProbes=S,i.version=Ax++)}function l(c,u){let f=0,d=0,m=0,g=0,v=0,p=u.matrixWorldInverse;for(let h=0,M=c.length;h<M;h++){let b=c[h];if(b.isDirectionalLight){let x=i.directional[f];x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),f++}else if(b.isSpotLight){let x=i.spot[m];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),x.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(p),m++}else if(b.isRectAreaLight){let x=i.rectArea[g];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),o.identity(),s.copy(b.matrixWorld),s.premultiply(p),o.extractRotation(s),x.halfWidth.set(b.width*.5,0,0),x.halfHeight.set(0,b.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),g++}else if(b.isPointLight){let x=i.point[d];x.position.setFromMatrixPosition(b.matrixWorld),x.position.applyMatrix4(p),d++}else if(b.isHemisphereLight){let x=i.hemi[v];x.direction.setFromMatrixPosition(b.matrixWorld),x.direction.transformDirection(p),v++}}}return{setup:a,setupView:l,state:i}}function Af(n){let e=new Rx(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Ix(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Af(n),e.set(r,[a])):s>=o.length?(a=new Af(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var Px=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Lx=`uniform sampler2D shadow_pass;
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
}`;function Dx(n,e,t){let i=new Is,r=new it,s=new it,o=new gt,a=new Jo({depthPacking:Gu}),l=new $o,c={},u=t.maxTextureSize,f={[Bn]:jt,[jt]:Bn,[Wt]:Wt},d=new Kt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new it},radius:{value:4}},vertexShader:Px,fragmentShader:Lx}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let g=new Et;g.setAttribute("position",new mt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new At(g,d),p=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=uc;let h=this.type;this.render=function(_,S,A){if(p.enabled===!1||p.autoUpdate===!1&&p.needsUpdate===!1||_.length===0)return;let y=n.getRenderTarget(),T=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),L=n.state;L.setBlending(pi),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let k=h!==qn&&this.type===qn,F=h===qn&&this.type!==qn;for(let G=0,z=_.length;G<z;G++){let J=_[G],W=J.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;r.copy(W.mapSize);let Q=W.getFrameExtents();if(r.multiply(Q),s.copy(W.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Q.x),r.x=s.x*Q.x,W.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Q.y),r.y=s.y*Q.y,W.mapSize.y=s.y)),W.map===null||k===!0||F===!0){let ce=this.type!==qn?{minFilter:bn,magFilter:bn}:{};W.map!==null&&W.map.dispose(),W.map=new Wn(r.x,r.y,ce),W.map.texture.name=J.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let le=W.getViewportCount();for(let ce=0;ce<le;ce++){let Le=W.getViewport(ce);o.set(s.x*Le.x,s.y*Le.y,s.x*Le.z,s.y*Le.w),L.viewport(o),W.updateMatrices(J,ce),i=W.getFrustum(),x(S,A,W.camera,J,this.type)}W.isPointLightShadow!==!0&&this.type===qn&&M(W,A),W.needsUpdate=!1}h=this.type,p.needsUpdate=!1,n.setRenderTarget(y,T,I)};function M(_,S){let A=e.update(v);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,m.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new Wn(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,n.setRenderTarget(_.mapPass),n.clear(),n.renderBufferDirect(S,null,A,d,v,null),m.uniforms.shadow_pass.value=_.mapPass.texture,m.uniforms.resolution.value=_.mapSize,m.uniforms.radius.value=_.radius,n.setRenderTarget(_.map),n.clear(),n.renderBufferDirect(S,null,A,m,v,null)}function b(_,S,A,y){let T=null,I=A.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)T=I;else if(T=A.isPointLight===!0?l:a,n.localClippingEnabled&&S.clipShadows===!0&&Array.isArray(S.clippingPlanes)&&S.clippingPlanes.length!==0||S.displacementMap&&S.displacementScale!==0||S.alphaMap&&S.alphaTest>0||S.map&&S.alphaTest>0||S.alphaToCoverage===!0){let L=T.uuid,k=S.uuid,F=c[L];F===void 0&&(F={},c[L]=F);let G=F[k];G===void 0&&(G=T.clone(),F[k]=G,S.addEventListener("dispose",w)),T=G}if(T.visible=S.visible,T.wireframe=S.wireframe,y===qn?T.side=S.shadowSide!==null?S.shadowSide:S.side:T.side=S.shadowSide!==null?S.shadowSide:f[S.side],T.alphaMap=S.alphaMap,T.alphaTest=S.alphaToCoverage===!0?.5:S.alphaTest,T.map=S.map,T.clipShadows=S.clipShadows,T.clippingPlanes=S.clippingPlanes,T.clipIntersection=S.clipIntersection,T.displacementMap=S.displacementMap,T.displacementScale=S.displacementScale,T.displacementBias=S.displacementBias,T.wireframeLinewidth=S.wireframeLinewidth,T.linewidth=S.linewidth,A.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let L=n.properties.get(T);L.light=A}return T}function x(_,S,A,y,T){if(_.visible===!1)return;if(_.layers.test(S.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&T===qn)&&(!_.frustumCulled||i.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,_.matrixWorld);let k=e.update(_),F=_.material;if(Array.isArray(F)){let G=k.groups;for(let z=0,J=G.length;z<J;z++){let W=G[z],Q=F[W.materialIndex];if(Q&&Q.visible){let le=b(_,Q,y,T);_.onBeforeShadow(n,_,S,A,k,le,W),n.renderBufferDirect(A,null,k,le,_,W),_.onAfterShadow(n,_,S,A,k,le,W)}}}else if(F.visible){let G=b(_,F,y,T);_.onBeforeShadow(n,_,S,A,k,G,null),n.renderBufferDirect(A,null,k,G,_,null),_.onAfterShadow(n,_,S,A,k,G,null)}}let L=_.children;for(let k=0,F=L.length;k<F;k++)x(L[k],S,A,y,T)}function w(_){_.target.removeEventListener("dispose",w);for(let A in c){let y=c[A],T=_.target.uuid;T in y&&(y[T].dispose(),delete y[T])}}}var Ux={[ca]:ha,[ua]:pa,[fa]:ma,[nr]:da,[ha]:ca,[pa]:ua,[ma]:fa,[da]:nr};function Nx(n,e){function t(){let D=!1,re=new gt,ae=null,xe=new gt(0,0,0,0);return{setMask:function(ee){ae!==ee&&!D&&(n.colorMask(ee,ee,ee,ee),ae=ee)},setLocked:function(ee){D=ee},setClear:function(ee,$,Me,Ge,ut){ut===!0&&(ee*=Ge,$*=Ge,Me*=Ge),re.set(ee,$,Me,Ge),xe.equals(re)===!1&&(n.clearColor(ee,$,Me,Ge),xe.copy(re))},reset:function(){D=!1,ae=null,xe.set(-1,0,0,0)}}}function i(){let D=!1,re=!1,ae=null,xe=null,ee=null;return{setReversed:function($){if(re!==$){let Me=e.get("EXT_clip_control");$?Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.ZERO_TO_ONE_EXT):Me.clipControlEXT(Me.LOWER_LEFT_EXT,Me.NEGATIVE_ONE_TO_ONE_EXT),re=$;let Ge=ee;ee=null,this.setClear(Ge)}},getReversed:function(){return re},setTest:function($){$?H(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function($){ae!==$&&!D&&(n.depthMask($),ae=$)},setFunc:function($){if(re&&($=Ux[$]),xe!==$){switch($){case ca:n.depthFunc(n.NEVER);break;case ha:n.depthFunc(n.ALWAYS);break;case ua:n.depthFunc(n.LESS);break;case nr:n.depthFunc(n.LEQUAL);break;case fa:n.depthFunc(n.EQUAL);break;case da:n.depthFunc(n.GEQUAL);break;case pa:n.depthFunc(n.GREATER);break;case ma:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}xe=$}},setLocked:function($){D=$},setClear:function($){ee!==$&&(re&&($=1-$),n.clearDepth($),ee=$)},reset:function(){D=!1,ae=null,xe=null,ee=null,re=!1}}}function r(){let D=!1,re=null,ae=null,xe=null,ee=null,$=null,Me=null,Ge=null,ut=null;return{setTest:function(ot){D||(ot?H(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(ot){re!==ot&&!D&&(n.stencilMask(ot),re=ot)},setFunc:function(ot,ni,Gn){(ae!==ot||xe!==ni||ee!==Gn)&&(n.stencilFunc(ot,ni,Gn),ae=ot,xe=ni,ee=Gn)},setOp:function(ot,ni,Gn){($!==ot||Me!==ni||Ge!==Gn)&&(n.stencilOp(ot,ni,Gn),$=ot,Me=ni,Ge=Gn)},setLocked:function(ot){D=ot},setClear:function(ot){ut!==ot&&(n.clearStencil(ot),ut=ot)},reset:function(){D=!1,re=null,ae=null,xe=null,ee=null,$=null,Me=null,Ge=null,ut=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,m=[],g=null,v=!1,p=null,h=null,M=null,b=null,x=null,w=null,_=null,S=new He(0,0,0),A=0,y=!1,T=null,I=null,L=null,k=null,F=null,G=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,W=n.getParameter(n.VERSION);W.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(W)[1]),z=J>=1):W.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),z=J>=2);let Q=null,le={},ce=n.getParameter(n.SCISSOR_BOX),Le=n.getParameter(n.VIEWPORT),De=new gt().fromArray(ce),qe=new gt().fromArray(Le);function K(D,re,ae,xe){let ee=new Uint8Array(4),$=n.createTexture();n.bindTexture(D,$),n.texParameteri(D,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(D,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Me=0;Me<ae;Me++)D===n.TEXTURE_3D||D===n.TEXTURE_2D_ARRAY?n.texImage3D(re,0,n.RGBA,1,1,xe,0,n.RGBA,n.UNSIGNED_BYTE,ee):n.texImage2D(re+Me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ee);return $}let N={};N[n.TEXTURE_2D]=K(n.TEXTURE_2D,n.TEXTURE_2D,1),N[n.TEXTURE_CUBE_MAP]=K(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),N[n.TEXTURE_2D_ARRAY]=K(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),N[n.TEXTURE_3D]=K(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(n.DEPTH_TEST),o.setFunc(nr),Ee(!1),ge(hc),H(n.CULL_FACE),Se(pi);function H(D){u[D]!==!0&&(n.enable(D),u[D]=!0)}function se(D){u[D]!==!1&&(n.disable(D),u[D]=!1)}function ye(D,re){return f[D]!==re?(n.bindFramebuffer(D,re),f[D]=re,D===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=re),D===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=re),!0):!1}function he(D,re){let ae=m,xe=!1;if(D){ae=d.get(re),ae===void 0&&(ae=[],d.set(re,ae));let ee=D.textures;if(ae.length!==ee.length||ae[0]!==n.COLOR_ATTACHMENT0){for(let $=0,Me=ee.length;$<Me;$++)ae[$]=n.COLOR_ATTACHMENT0+$;ae.length=ee.length,xe=!0}}else ae[0]!==n.BACK&&(ae[0]=n.BACK,xe=!0);xe&&n.drawBuffers(ae)}function Fe(D){return g!==D?(n.useProgram(D),g=D,!0):!1}let et={[Ni]:n.FUNC_ADD,[gu]:n.FUNC_SUBTRACT,[vu]:n.FUNC_REVERSE_SUBTRACT};et[xu]=n.MIN,et[_u]=n.MAX;let P={[la]:n.ZERO,[yu]:n.ONE,[Mu]:n.SRC_COLOR,[Bo]:n.SRC_ALPHA,[Au]:n.SRC_ALPHA_SATURATE,[Tu]:n.DST_COLOR,[bu]:n.DST_ALPHA,[Su]:n.ONE_MINUS_SRC_COLOR,[zr]:n.ONE_MINUS_SRC_ALPHA,[Eu]:n.ONE_MINUS_DST_COLOR,[wu]:n.ONE_MINUS_DST_ALPHA,[Cu]:n.CONSTANT_COLOR,[Ru]:n.ONE_MINUS_CONSTANT_COLOR,[Iu]:n.CONSTANT_ALPHA,[Pu]:n.ONE_MINUS_CONSTANT_ALPHA};function Se(D,re,ae,xe,ee,$,Me,Ge,ut,ot){if(D===pi){v===!0&&(se(n.BLEND),v=!1);return}if(v===!1&&(H(n.BLEND),v=!0),D!==aa){if(D!==p||ot!==y){if((h!==Ni||x!==Ni)&&(n.blendEquation(n.FUNC_ADD),h=Ni,x=Ni),ot)switch(D){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFunc(n.ONE,n.ONE);break;case dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case pc:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case fc:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case dc:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case pc:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}M=null,b=null,w=null,_=null,S.set(0,0,0),A=0,p=D,y=ot}return}ee=ee||re,$=$||ae,Me=Me||xe,(re!==h||ee!==x)&&(n.blendEquationSeparate(et[re],et[ee]),h=re,x=ee),(ae!==M||xe!==b||$!==w||Me!==_)&&(n.blendFuncSeparate(P[ae],P[xe],P[$],P[Me]),M=ae,b=xe,w=$,_=Me),(Ge.equals(S)===!1||ut!==A)&&(n.blendColor(Ge.r,Ge.g,Ge.b,ut),S.copy(Ge),A=ut),p=D,y=!1}function be(D,re){D.side===Wt?se(n.CULL_FACE):H(n.CULL_FACE);let ae=D.side===jt;re&&(ae=!ae),Ee(ae),D.blending===tr&&D.transparent===!1?Se(pi):Se(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),o.setFunc(D.depthFunc),o.setTest(D.depthTest),o.setMask(D.depthWrite),s.setMask(D.colorWrite);let xe=D.stencilWrite;a.setTest(xe),xe&&(a.setMask(D.stencilWriteMask),a.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),a.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),me(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?H(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(D){T!==D&&(D?n.frontFace(n.CW):n.frontFace(n.CCW),T=D)}function ge(D){D!==du?(H(n.CULL_FACE),D!==I&&(D===hc?n.cullFace(n.BACK):D===pu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),I=D}function rt(D){D!==L&&(z&&n.lineWidth(D),L=D)}function me(D,re,ae){D?(H(n.POLYGON_OFFSET_FILL),(k!==re||F!==ae)&&(n.polygonOffset(re,ae),k=re,F=ae)):se(n.POLYGON_OFFSET_FILL)}function We(D){D?H(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function yt(D){D===void 0&&(D=n.TEXTURE0+G-1),Q!==D&&(n.activeTexture(D),Q=D)}function Tt(D,re,ae){ae===void 0&&(Q===null?ae=n.TEXTURE0+G-1:ae=Q);let xe=le[ae];xe===void 0&&(xe={type:void 0,texture:void 0},le[ae]=xe),(xe.type!==D||xe.texture!==re)&&(Q!==ae&&(n.activeTexture(ae),Q=ae),n.bindTexture(D,re||N[D]),xe.type=D,xe.texture=re)}function R(){let D=le[Q];D!==void 0&&D.type!==void 0&&(n.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function E(){try{n.compressedTexImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function V(){try{n.compressedTexImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Z(){try{n.texSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function j(){try{n.texSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Y(){try{n.compressedTexSubImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Re(){try{n.compressedTexSubImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function oe(){try{n.texStorage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Te(){try{n.texStorage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{n.texImage2D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ie(){try{n.texImage3D(...arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function pe(D){De.equals(D)===!1&&(n.scissor(D.x,D.y,D.z,D.w),De.copy(D))}function ke(D){qe.equals(D)===!1&&(n.viewport(D.x,D.y,D.z,D.w),qe.copy(D))}function Ce(D,re){let ae=c.get(re);ae===void 0&&(ae=new WeakMap,c.set(re,ae));let xe=ae.get(D);xe===void 0&&(xe=n.getUniformBlockIndex(re,D.name),ae.set(D,xe))}function fe(D,re){let xe=c.get(re).get(D);l.get(re)!==xe&&(n.uniformBlockBinding(re,xe,D.__bindingPointIndex),l.set(re,xe))}function Ye(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},Q=null,le={},f={},d=new WeakMap,m=[],g=null,v=!1,p=null,h=null,M=null,b=null,x=null,w=null,_=null,S=new He(0,0,0),A=0,y=!1,T=null,I=null,L=null,k=null,F=null,De.set(0,0,n.canvas.width,n.canvas.height),qe.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:H,disable:se,bindFramebuffer:ye,drawBuffers:he,useProgram:Fe,setBlending:Se,setMaterial:be,setFlipSided:Ee,setCullFace:ge,setLineWidth:rt,setPolygonOffset:me,setScissorTest:We,activeTexture:yt,bindTexture:Tt,unbindTexture:R,compressedTexImage2D:E,compressedTexImage3D:V,texImage2D:Ae,texImage3D:ie,updateUBOMapping:Ce,uniformBlockBinding:fe,texStorage2D:oe,texStorage3D:Te,texSubImage2D:Z,texSubImage3D:j,compressedTexSubImage2D:Y,compressedTexSubImage3D:Re,scissor:pe,viewport:ke,reset:Ye}}function Fx(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new it,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,E){return m?new OffscreenCanvas(R,E):bs("canvas")}function v(R,E,V){let Z=1,j=Tt(R);if((j.width>V||j.height>V)&&(Z=V/Math.max(j.width,j.height)),Z<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Y=Math.floor(Z*j.width),Re=Math.floor(Z*j.height);f===void 0&&(f=g(Y,Re));let oe=E?g(Y,Re):f;return oe.width=Y,oe.height=Re,oe.getContext("2d").drawImage(R,0,0,Y,Re),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Y+"x"+Re+")."),oe}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function p(R){return R.generateMipmaps}function h(R){n.generateMipmap(R)}function M(R){return R.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?n.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function b(R,E,V,Z,j=!1){if(R!==null){if(n[R]!==void 0)return n[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Y=E;if(E===n.RED&&(V===n.FLOAT&&(Y=n.R32F),V===n.HALF_FLOAT&&(Y=n.R16F),V===n.UNSIGNED_BYTE&&(Y=n.R8)),E===n.RED_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.R8UI),V===n.UNSIGNED_SHORT&&(Y=n.R16UI),V===n.UNSIGNED_INT&&(Y=n.R32UI),V===n.BYTE&&(Y=n.R8I),V===n.SHORT&&(Y=n.R16I),V===n.INT&&(Y=n.R32I)),E===n.RG&&(V===n.FLOAT&&(Y=n.RG32F),V===n.HALF_FLOAT&&(Y=n.RG16F),V===n.UNSIGNED_BYTE&&(Y=n.RG8)),E===n.RG_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RG8UI),V===n.UNSIGNED_SHORT&&(Y=n.RG16UI),V===n.UNSIGNED_INT&&(Y=n.RG32UI),V===n.BYTE&&(Y=n.RG8I),V===n.SHORT&&(Y=n.RG16I),V===n.INT&&(Y=n.RG32I)),E===n.RGB_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),V===n.UNSIGNED_INT&&(Y=n.RGB32UI),V===n.BYTE&&(Y=n.RGB8I),V===n.SHORT&&(Y=n.RGB16I),V===n.INT&&(Y=n.RGB32I)),E===n.RGBA_INTEGER&&(V===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),V===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),V===n.UNSIGNED_INT&&(Y=n.RGBA32UI),V===n.BYTE&&(Y=n.RGBA8I),V===n.SHORT&&(Y=n.RGBA16I),V===n.INT&&(Y=n.RGBA32I)),E===n.RGB&&(V===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),V===n.UNSIGNED_INT_10F_11F_11F_REV&&(Y=n.R11F_G11F_B10F)),E===n.RGBA){let Re=j?Ms:tt.getTransfer(Z);V===n.FLOAT&&(Y=n.RGBA32F),V===n.HALF_FLOAT&&(Y=n.RGBA16F),V===n.UNSIGNED_BYTE&&(Y=Re===at?n.SRGB8_ALPHA8:n.RGBA8),V===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),V===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&e.get("EXT_color_buffer_float"),Y}function x(R,E){let V;return R?E===null||E===Wi||E===Qr?V=n.DEPTH24_STENCIL8:E===Zn?V=n.DEPTH32F_STENCIL8:E===Kr&&(V=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):E===null||E===Wi||E===Qr?V=n.DEPTH_COMPONENT24:E===Zn?V=n.DEPTH_COMPONENT32F:E===Kr&&(V=n.DEPTH_COMPONENT16),V}function w(R,E){return p(R)===!0||R.isFramebufferTexture&&R.minFilter!==bn&&R.minFilter!==kn?Math.log2(Math.max(E.width,E.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?E.mipmaps.length:1}function _(R){let E=R.target;E.removeEventListener("dispose",_),A(E),E.isVideoTexture&&u.delete(E)}function S(R){let E=R.target;E.removeEventListener("dispose",S),T(E)}function A(R){let E=i.get(R);if(E.__webglInit===void 0)return;let V=R.source,Z=d.get(V);if(Z){let j=Z[E.__cacheKey];j.usedTimes--,j.usedTimes===0&&y(R),Object.keys(Z).length===0&&d.delete(V)}i.remove(R)}function y(R){let E=i.get(R);n.deleteTexture(E.__webglTexture);let V=R.source,Z=d.get(V);delete Z[E.__cacheKey],o.memory.textures--}function T(R){let E=i.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),i.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(E.__webglFramebuffer[Z]))for(let j=0;j<E.__webglFramebuffer[Z].length;j++)n.deleteFramebuffer(E.__webglFramebuffer[Z][j]);else n.deleteFramebuffer(E.__webglFramebuffer[Z]);E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer[Z])}else{if(Array.isArray(E.__webglFramebuffer))for(let Z=0;Z<E.__webglFramebuffer.length;Z++)n.deleteFramebuffer(E.__webglFramebuffer[Z]);else n.deleteFramebuffer(E.__webglFramebuffer);if(E.__webglDepthbuffer&&n.deleteRenderbuffer(E.__webglDepthbuffer),E.__webglMultisampledFramebuffer&&n.deleteFramebuffer(E.__webglMultisampledFramebuffer),E.__webglColorRenderbuffer)for(let Z=0;Z<E.__webglColorRenderbuffer.length;Z++)E.__webglColorRenderbuffer[Z]&&n.deleteRenderbuffer(E.__webglColorRenderbuffer[Z]);E.__webglDepthRenderbuffer&&n.deleteRenderbuffer(E.__webglDepthRenderbuffer)}let V=R.textures;for(let Z=0,j=V.length;Z<j;Z++){let Y=i.get(V[Z]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),o.memory.textures--),i.remove(V[Z])}i.remove(R)}let I=0;function L(){I=0}function k(){let R=I;return R>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+r.maxTextures),I+=1,R}function F(R){let E=[];return E.push(R.wrapS),E.push(R.wrapT),E.push(R.wrapR||0),E.push(R.magFilter),E.push(R.minFilter),E.push(R.anisotropy),E.push(R.internalFormat),E.push(R.format),E.push(R.type),E.push(R.generateMipmaps),E.push(R.premultiplyAlpha),E.push(R.flipY),E.push(R.unpackAlignment),E.push(R.colorSpace),E.join()}function G(R,E){let V=i.get(R);if(R.isVideoTexture&&We(R),R.isRenderTargetTexture===!1&&R.isExternalTexture!==!0&&R.version>0&&V.__version!==R.version){let Z=R.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{N(V,R,E);return}}else R.isExternalTexture&&(V.__webglTexture=R.sourceTexture?R.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,V.__webglTexture,n.TEXTURE0+E)}function z(R,E){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){N(V,R,E);return}t.bindTexture(n.TEXTURE_2D_ARRAY,V.__webglTexture,n.TEXTURE0+E)}function J(R,E){let V=i.get(R);if(R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){N(V,R,E);return}t.bindTexture(n.TEXTURE_3D,V.__webglTexture,n.TEXTURE0+E)}function W(R,E){let V=i.get(R);if(R.version>0&&V.__version!==R.version){H(V,R,E);return}t.bindTexture(n.TEXTURE_CUBE_MAP,V.__webglTexture,n.TEXTURE0+E)}let Q={[ko]:n.REPEAT,[Ui]:n.CLAMP_TO_EDGE,[zo]:n.MIRRORED_REPEAT},le={[bn]:n.NEAREST,[Vu]:n.NEAREST_MIPMAP_NEAREST,[Vs]:n.NEAREST_MIPMAP_LINEAR,[kn]:n.LINEAR,[xa]:n.LINEAR_MIPMAP_NEAREST,[Gi]:n.LINEAR_MIPMAP_LINEAR},ce={[qu]:n.NEVER,[ju]:n.ALWAYS,[Yu]:n.LESS,[Tc]:n.LEQUAL,[Zu]:n.EQUAL,[Ku]:n.GEQUAL,[Ju]:n.GREATER,[$u]:n.NOTEQUAL};function Le(R,E){if(E.type===Zn&&e.has("OES_texture_float_linear")===!1&&(E.magFilter===kn||E.magFilter===xa||E.magFilter===Vs||E.magFilter===Gi||E.minFilter===kn||E.minFilter===xa||E.minFilter===Vs||E.minFilter===Gi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(R,n.TEXTURE_WRAP_S,Q[E.wrapS]),n.texParameteri(R,n.TEXTURE_WRAP_T,Q[E.wrapT]),(R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY)&&n.texParameteri(R,n.TEXTURE_WRAP_R,Q[E.wrapR]),n.texParameteri(R,n.TEXTURE_MAG_FILTER,le[E.magFilter]),n.texParameteri(R,n.TEXTURE_MIN_FILTER,le[E.minFilter]),E.compareFunction&&(n.texParameteri(R,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(R,n.TEXTURE_COMPARE_FUNC,ce[E.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(E.magFilter===bn||E.minFilter!==Vs&&E.minFilter!==Gi||E.type===Zn&&e.has("OES_texture_float_linear")===!1)return;if(E.anisotropy>1||i.get(E).__currentAnisotropy){let V=e.get("EXT_texture_filter_anisotropic");n.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(E.anisotropy,r.getMaxAnisotropy())),i.get(E).__currentAnisotropy=E.anisotropy}}}function De(R,E){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,E.addEventListener("dispose",_));let Z=E.source,j=d.get(Z);j===void 0&&(j={},d.set(Z,j));let Y=F(E);if(Y!==R.__cacheKey){j[Y]===void 0&&(j[Y]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,V=!0),j[Y].usedTimes++;let Re=j[R.__cacheKey];Re!==void 0&&(j[R.__cacheKey].usedTimes--,Re.usedTimes===0&&y(E)),R.__cacheKey=Y,R.__webglTexture=j[Y].texture}return V}function qe(R,E,V){return Math.floor(Math.floor(R/V)/E)}function K(R,E,V,Z){let Y=R.updateRanges;if(Y.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,E.width,E.height,V,Z,E.data);else{Y.sort((ie,pe)=>ie.start-pe.start);let Re=0;for(let ie=1;ie<Y.length;ie++){let pe=Y[Re],ke=Y[ie],Ce=pe.start+pe.count,fe=qe(ke.start,E.width,4),Ye=qe(pe.start,E.width,4);ke.start<=Ce+1&&fe===Ye&&qe(ke.start+ke.count-1,E.width,4)===fe?pe.count=Math.max(pe.count,ke.start+ke.count-pe.start):(++Re,Y[Re]=ke)}Y.length=Re+1;let oe=n.getParameter(n.UNPACK_ROW_LENGTH),Te=n.getParameter(n.UNPACK_SKIP_PIXELS),Ae=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,E.width);for(let ie=0,pe=Y.length;ie<pe;ie++){let ke=Y[ie],Ce=Math.floor(ke.start/4),fe=Math.ceil(ke.count/4),Ye=Ce%E.width,D=Math.floor(Ce/E.width),re=fe,ae=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,Ye),n.pixelStorei(n.UNPACK_SKIP_ROWS,D),t.texSubImage2D(n.TEXTURE_2D,0,Ye,D,re,ae,V,Z,E.data)}R.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,oe),n.pixelStorei(n.UNPACK_SKIP_PIXELS,Te),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ae)}}function N(R,E,V){let Z=n.TEXTURE_2D;(E.isDataArrayTexture||E.isCompressedArrayTexture)&&(Z=n.TEXTURE_2D_ARRAY),E.isData3DTexture&&(Z=n.TEXTURE_3D);let j=De(R,E),Y=E.source;t.bindTexture(Z,R.__webglTexture,n.TEXTURE0+V);let Re=i.get(Y);if(Y.version!==Re.__version||j===!0){t.activeTexture(n.TEXTURE0+V);let oe=tt.getPrimaries(tt.workingColorSpace),Te=E.colorSpace===gi?null:tt.getPrimaries(E.colorSpace),Ae=E.colorSpace===gi||oe===Te?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let ie=v(E.image,!1,r.maxTextureSize);ie=yt(E,ie);let pe=s.convert(E.format,E.colorSpace),ke=s.convert(E.type),Ce=b(E.internalFormat,pe,ke,E.colorSpace,E.isVideoTexture);Le(Z,E);let fe,Ye=E.mipmaps,D=E.isVideoTexture!==!0,re=Re.__version===void 0||j===!0,ae=Y.dataReady,xe=w(E,ie);if(E.isDepthTexture)Ce=x(E.format===es,E.type),re&&(D?t.texStorage2D(n.TEXTURE_2D,1,Ce,ie.width,ie.height):t.texImage2D(n.TEXTURE_2D,0,Ce,ie.width,ie.height,0,pe,ke,null));else if(E.isDataTexture)if(Ye.length>0){D&&re&&t.texStorage2D(n.TEXTURE_2D,xe,Ce,Ye[0].width,Ye[0].height);for(let ee=0,$=Ye.length;ee<$;ee++)fe=Ye[ee],D?ae&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,fe.width,fe.height,pe,ke,fe.data):t.texImage2D(n.TEXTURE_2D,ee,Ce,fe.width,fe.height,0,pe,ke,fe.data);E.generateMipmaps=!1}else D?(re&&t.texStorage2D(n.TEXTURE_2D,xe,Ce,ie.width,ie.height),ae&&K(E,ie,pe,ke)):t.texImage2D(n.TEXTURE_2D,0,Ce,ie.width,ie.height,0,pe,ke,ie.data);else if(E.isCompressedTexture)if(E.isCompressedArrayTexture){D&&re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Ce,Ye[0].width,Ye[0].height,ie.depth);for(let ee=0,$=Ye.length;ee<$;ee++)if(fe=Ye[ee],E.format!==En)if(pe!==null)if(D){if(ae)if(E.layerUpdates.size>0){let Me=Lc(fe.width,fe.height,E.format,E.type);for(let Ge of E.layerUpdates){let ut=fe.data.subarray(Ge*Me/fe.data.BYTES_PER_ELEMENT,(Ge+1)*Me/fe.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,Ge,fe.width,fe.height,1,pe,ut)}E.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,fe.width,fe.height,ie.depth,pe,fe.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ee,Ce,fe.width,fe.height,ie.depth,0,fe.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else D?ae&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ee,0,0,0,fe.width,fe.height,ie.depth,pe,ke,fe.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ee,Ce,fe.width,fe.height,ie.depth,0,pe,ke,fe.data)}else{D&&re&&t.texStorage2D(n.TEXTURE_2D,xe,Ce,Ye[0].width,Ye[0].height);for(let ee=0,$=Ye.length;ee<$;ee++)fe=Ye[ee],E.format!==En?pe!==null?D?ae&&t.compressedTexSubImage2D(n.TEXTURE_2D,ee,0,0,fe.width,fe.height,pe,fe.data):t.compressedTexImage2D(n.TEXTURE_2D,ee,Ce,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):D?ae&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,fe.width,fe.height,pe,ke,fe.data):t.texImage2D(n.TEXTURE_2D,ee,Ce,fe.width,fe.height,0,pe,ke,fe.data)}else if(E.isDataArrayTexture)if(D){if(re&&t.texStorage3D(n.TEXTURE_2D_ARRAY,xe,Ce,ie.width,ie.height,ie.depth),ae)if(E.layerUpdates.size>0){let ee=Lc(ie.width,ie.height,E.format,E.type);for(let $ of E.layerUpdates){let Me=ie.data.subarray($*ee/ie.data.BYTES_PER_ELEMENT,($+1)*ee/ie.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,$,ie.width,ie.height,1,pe,ke,Me)}E.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ie.width,ie.height,ie.depth,pe,ke,ie.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Ce,ie.width,ie.height,ie.depth,0,pe,ke,ie.data);else if(E.isData3DTexture)D?(re&&t.texStorage3D(n.TEXTURE_3D,xe,Ce,ie.width,ie.height,ie.depth),ae&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ie.width,ie.height,ie.depth,pe,ke,ie.data)):t.texImage3D(n.TEXTURE_3D,0,Ce,ie.width,ie.height,ie.depth,0,pe,ke,ie.data);else if(E.isFramebufferTexture){if(re)if(D)t.texStorage2D(n.TEXTURE_2D,xe,Ce,ie.width,ie.height);else{let ee=ie.width,$=ie.height;for(let Me=0;Me<xe;Me++)t.texImage2D(n.TEXTURE_2D,Me,Ce,ee,$,0,pe,ke,null),ee>>=1,$>>=1}}else if(Ye.length>0){if(D&&re){let ee=Tt(Ye[0]);t.texStorage2D(n.TEXTURE_2D,xe,Ce,ee.width,ee.height)}for(let ee=0,$=Ye.length;ee<$;ee++)fe=Ye[ee],D?ae&&t.texSubImage2D(n.TEXTURE_2D,ee,0,0,pe,ke,fe):t.texImage2D(n.TEXTURE_2D,ee,Ce,pe,ke,fe);E.generateMipmaps=!1}else if(D){if(re){let ee=Tt(ie);t.texStorage2D(n.TEXTURE_2D,xe,Ce,ee.width,ee.height)}ae&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,pe,ke,ie)}else t.texImage2D(n.TEXTURE_2D,0,Ce,pe,ke,ie);p(E)&&h(Z),Re.__version=Y.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function H(R,E,V){if(E.image.length!==6)return;let Z=De(R,E),j=E.source;t.bindTexture(n.TEXTURE_CUBE_MAP,R.__webglTexture,n.TEXTURE0+V);let Y=i.get(j);if(j.version!==Y.__version||Z===!0){t.activeTexture(n.TEXTURE0+V);let Re=tt.getPrimaries(tt.workingColorSpace),oe=E.colorSpace===gi?null:tt.getPrimaries(E.colorSpace),Te=E.colorSpace===gi||Re===oe?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,E.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,E.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,E.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Te);let Ae=E.isCompressedTexture||E.image[0].isCompressedTexture,ie=E.image[0]&&E.image[0].isDataTexture,pe=[];for(let $=0;$<6;$++)!Ae&&!ie?pe[$]=v(E.image[$],!0,r.maxCubemapSize):pe[$]=ie?E.image[$].image:E.image[$],pe[$]=yt(E,pe[$]);let ke=pe[0],Ce=s.convert(E.format,E.colorSpace),fe=s.convert(E.type),Ye=b(E.internalFormat,Ce,fe,E.colorSpace),D=E.isVideoTexture!==!0,re=Y.__version===void 0||Z===!0,ae=j.dataReady,xe=w(E,ke);Le(n.TEXTURE_CUBE_MAP,E);let ee;if(Ae){D&&re&&t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Ye,ke.width,ke.height);for(let $=0;$<6;$++){ee=pe[$].mipmaps;for(let Me=0;Me<ee.length;Me++){let Ge=ee[Me];E.format!==En?Ce!==null?D?ae&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,0,0,Ge.width,Ge.height,Ce,Ge.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,Ye,Ge.width,Ge.height,0,Ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,0,0,Ge.width,Ge.height,Ce,fe,Ge.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me,Ye,Ge.width,Ge.height,0,Ce,fe,Ge.data)}}}else{if(ee=E.mipmaps,D&&re){ee.length>0&&xe++;let $=Tt(pe[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,xe,Ye,$.width,$.height)}for(let $=0;$<6;$++)if(ie){D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,pe[$].width,pe[$].height,Ce,fe,pe[$].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,pe[$].width,pe[$].height,0,Ce,fe,pe[$].data);for(let Me=0;Me<ee.length;Me++){let ut=ee[Me].image[$].image;D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,0,0,ut.width,ut.height,Ce,fe,ut.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,Ye,ut.width,ut.height,0,Ce,fe,ut.data)}}else{D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,Ce,fe,pe[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,Ye,Ce,fe,pe[$]);for(let Me=0;Me<ee.length;Me++){let Ge=ee[Me];D?ae&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,0,0,Ce,fe,Ge.image[$]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,Me+1,Ye,Ce,fe,Ge.image[$])}}}p(E)&&h(n.TEXTURE_CUBE_MAP),Y.__version=j.version,E.onUpdate&&E.onUpdate(E)}R.__version=E.version}function se(R,E,V,Z,j,Y){let Re=s.convert(V.format,V.colorSpace),oe=s.convert(V.type),Te=b(V.internalFormat,Re,oe,V.colorSpace),Ae=i.get(E),ie=i.get(V);if(ie.__renderTarget=E,!Ae.__hasExternalTextures){let pe=Math.max(1,E.width>>Y),ke=Math.max(1,E.height>>Y);j===n.TEXTURE_3D||j===n.TEXTURE_2D_ARRAY?t.texImage3D(j,Y,Te,pe,ke,E.depth,0,Re,oe,null):t.texImage2D(j,Y,Te,pe,ke,0,Re,oe,null)}t.bindFramebuffer(n.FRAMEBUFFER,R),me(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Z,j,ie.__webglTexture,0,rt(E)):(j===n.TEXTURE_2D||j>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Z,j,ie.__webglTexture,Y),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ye(R,E,V){if(n.bindRenderbuffer(n.RENDERBUFFER,R),E.depthBuffer){let Z=E.depthTexture,j=Z&&Z.isDepthTexture?Z.type:null,Y=x(E.stencilBuffer,j),Re=E.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,oe=rt(E);me(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,oe,Y,E.width,E.height):V?n.renderbufferStorageMultisample(n.RENDERBUFFER,oe,Y,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Y,E.width,E.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Re,n.RENDERBUFFER,R)}else{let Z=E.textures;for(let j=0;j<Z.length;j++){let Y=Z[j],Re=s.convert(Y.format,Y.colorSpace),oe=s.convert(Y.type),Te=b(Y.internalFormat,Re,oe,Y.colorSpace),Ae=rt(E);V&&me(E)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ae,Te,E.width,E.height):me(E)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ae,Te,E.width,E.height):n.renderbufferStorage(n.RENDERBUFFER,Te,E.width,E.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function he(R,E){if(E&&E.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,R),!(E.depthTexture&&E.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=i.get(E.depthTexture);Z.__renderTarget=E,(!Z.__webglTexture||E.depthTexture.image.width!==E.width||E.depthTexture.image.height!==E.height)&&(E.depthTexture.image.width=E.width,E.depthTexture.image.height=E.height,E.depthTexture.needsUpdate=!0),G(E.depthTexture,0);let j=Z.__webglTexture,Y=rt(E);if(E.depthTexture.format===Vr)me(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,j,0);else if(E.depthTexture.format===es)me(E)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Fe(R){let E=i.get(R),V=R.isWebGLCubeRenderTarget===!0;if(E.__boundDepthTexture!==R.depthTexture){let Z=R.depthTexture;if(E.__depthDisposeCallback&&E.__depthDisposeCallback(),Z){let j=()=>{delete E.__boundDepthTexture,delete E.__depthDisposeCallback,Z.removeEventListener("dispose",j)};Z.addEventListener("dispose",j),E.__depthDisposeCallback=j}E.__boundDepthTexture=Z}if(R.depthTexture&&!E.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");let Z=R.texture.mipmaps;Z&&Z.length>0?he(E.__webglFramebuffer[0],R):he(E.__webglFramebuffer,R)}else if(V){E.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[Z]),E.__webglDepthbuffer[Z]===void 0)E.__webglDepthbuffer[Z]=n.createRenderbuffer(),ye(E.__webglDepthbuffer[Z],R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer[Z];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}else{let Z=R.texture.mipmaps;if(Z&&Z.length>0?t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,E.__webglFramebuffer),E.__webglDepthbuffer===void 0)E.__webglDepthbuffer=n.createRenderbuffer(),ye(E.__webglDepthbuffer,R,!1);else{let j=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=E.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,j,n.RENDERBUFFER,Y)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function et(R,E,V){let Z=i.get(R);E!==void 0&&se(Z.__webglFramebuffer,R,R.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),V!==void 0&&Fe(R)}function P(R){let E=R.texture,V=i.get(R),Z=i.get(E);R.addEventListener("dispose",S);let j=R.textures,Y=R.isWebGLCubeRenderTarget===!0,Re=j.length>1;if(Re||(Z.__webglTexture===void 0&&(Z.__webglTexture=n.createTexture()),Z.__version=E.version,o.memory.textures++),Y){V.__webglFramebuffer=[];for(let oe=0;oe<6;oe++)if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer[oe]=[];for(let Te=0;Te<E.mipmaps.length;Te++)V.__webglFramebuffer[oe][Te]=n.createFramebuffer()}else V.__webglFramebuffer[oe]=n.createFramebuffer()}else{if(E.mipmaps&&E.mipmaps.length>0){V.__webglFramebuffer=[];for(let oe=0;oe<E.mipmaps.length;oe++)V.__webglFramebuffer[oe]=n.createFramebuffer()}else V.__webglFramebuffer=n.createFramebuffer();if(Re)for(let oe=0,Te=j.length;oe<Te;oe++){let Ae=i.get(j[oe]);Ae.__webglTexture===void 0&&(Ae.__webglTexture=n.createTexture(),o.memory.textures++)}if(R.samples>0&&me(R)===!1){V.__webglMultisampledFramebuffer=n.createFramebuffer(),V.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let oe=0;oe<j.length;oe++){let Te=j[oe];V.__webglColorRenderbuffer[oe]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,V.__webglColorRenderbuffer[oe]);let Ae=s.convert(Te.format,Te.colorSpace),ie=s.convert(Te.type),pe=b(Te.internalFormat,Ae,ie,Te.colorSpace,R.isXRRenderTarget===!0),ke=rt(R);n.renderbufferStorageMultisample(n.RENDERBUFFER,ke,pe,R.width,R.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+oe,n.RENDERBUFFER,V.__webglColorRenderbuffer[oe])}n.bindRenderbuffer(n.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=n.createRenderbuffer(),ye(V.__webglDepthRenderbuffer,R,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){t.bindTexture(n.TEXTURE_CUBE_MAP,Z.__webglTexture),Le(n.TEXTURE_CUBE_MAP,E);for(let oe=0;oe<6;oe++)if(E.mipmaps&&E.mipmaps.length>0)for(let Te=0;Te<E.mipmaps.length;Te++)se(V.__webglFramebuffer[oe][Te],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,Te);else se(V.__webglFramebuffer[oe],R,E,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+oe,0);p(E)&&h(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Re){for(let oe=0,Te=j.length;oe<Te;oe++){let Ae=j[oe],ie=i.get(Ae),pe=n.TEXTURE_2D;(R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(pe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(pe,ie.__webglTexture),Le(pe,Ae),se(V.__webglFramebuffer,R,Ae,n.COLOR_ATTACHMENT0+oe,pe,0),p(Ae)&&h(pe)}t.unbindTexture()}else{let oe=n.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(oe=R.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(oe,Z.__webglTexture),Le(oe,E),E.mipmaps&&E.mipmaps.length>0)for(let Te=0;Te<E.mipmaps.length;Te++)se(V.__webglFramebuffer[Te],R,E,n.COLOR_ATTACHMENT0,oe,Te);else se(V.__webglFramebuffer,R,E,n.COLOR_ATTACHMENT0,oe,0);p(E)&&h(oe),t.unbindTexture()}R.depthBuffer&&Fe(R)}function Se(R){let E=R.textures;for(let V=0,Z=E.length;V<Z;V++){let j=E[V];if(p(j)){let Y=M(R),Re=i.get(j).__webglTexture;t.bindTexture(Y,Re),h(Y),t.unbindTexture()}}}let be=[],Ee=[];function ge(R){if(R.samples>0){if(me(R)===!1){let E=R.textures,V=R.width,Z=R.height,j=n.COLOR_BUFFER_BIT,Y=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Re=i.get(R),oe=E.length>1;if(oe)for(let Ae=0;Ae<E.length;Ae++)t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Re.__webglMultisampledFramebuffer);let Te=R.texture.mipmaps;Te&&Te.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglFramebuffer);for(let Ae=0;Ae<E.length;Ae++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=n.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=n.STENCIL_BUFFER_BIT)),oe){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);let ie=i.get(E[Ae]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ie,0)}n.blitFramebuffer(0,0,V,Z,0,0,V,Z,j,n.NEAREST),l===!0&&(be.length=0,Ee.length=0,be.push(n.COLOR_ATTACHMENT0+Ae),R.depthBuffer&&R.resolveDepthBuffer===!1&&(be.push(Y),Ee.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ee)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,be))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),oe)for(let Ae=0;Ae<E.length;Ae++){t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.RENDERBUFFER,Re.__webglColorRenderbuffer[Ae]);let ie=i.get(E[Ae]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Re.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ae,n.TEXTURE_2D,ie,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Re.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let E=R.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[E])}}}function rt(R){return Math.min(r.maxSamples,R.samples)}function me(R){let E=i.get(R);return R.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&E.__useRenderToTexture!==!1}function We(R){let E=o.render.frame;u.get(R)!==E&&(u.set(R,E),R.update())}function yt(R,E){let V=R.colorSpace,Z=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==ir&&V!==gi&&(tt.getTransfer(V)===at?(Z!==En||j!==Yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),E}function Tt(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=L,this.setTexture2D=G,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=W,this.rebindTextures=et,this.setupRenderTarget=P,this.updateRenderTargetMipmap=Se,this.updateMultisampleRenderTarget=ge,this.setupDepthRenderbuffer=Fe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=me}function Ox(n,e){function t(i,r=gi){let s,o=tt.getTransfer(r);if(i===Yn)return n.UNSIGNED_BYTE;if(i===ya)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Ma)return n.UNSIGNED_SHORT_5_5_5_1;if(i===_c)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===yc)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===vc)return n.BYTE;if(i===xc)return n.SHORT;if(i===Kr)return n.UNSIGNED_SHORT;if(i===_a)return n.INT;if(i===Wi)return n.UNSIGNED_INT;if(i===Zn)return n.FLOAT;if(i===jr)return n.HALF_FLOAT;if(i===Mc)return n.ALPHA;if(i===Sc)return n.RGB;if(i===En)return n.RGBA;if(i===Vr)return n.DEPTH_COMPONENT;if(i===es)return n.DEPTH_STENCIL;if(i===bc)return n.RED;if(i===Sa)return n.RED_INTEGER;if(i===wc)return n.RG;if(i===ba)return n.RG_INTEGER;if(i===wa)return n.RGBA_INTEGER;if(i===Hs||i===Gs||i===Ws||i===Xs)if(o===at)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Hs)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ws)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Xs)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Hs)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gs)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ws)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Xs)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ta||i===Ea||i===Aa||i===Ca)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Ta)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ea)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Aa)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Ca)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ra||i===Ia||i===Pa)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Ra||i===Ia)return o===at?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Pa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===La||i===Da||i===Ua||i===Na||i===Fa||i===Oa||i===Ba||i===ka||i===za||i===Va||i===Ha||i===Ga||i===Wa||i===Xa)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===La)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Da)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ua)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Na)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Fa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Oa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ba)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ka)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===za)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Va)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Ha)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ga)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Wa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Xa)return o===at?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===qa||i===Ya||i===Za)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===qa)return o===at?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ya)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Za)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Ja||i===$a||i===Ka||i===ja)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===Ja)return s.COMPRESSED_RED_RGTC1_EXT;if(i===$a)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Ka)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===ja)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Qr?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var Bx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,kx=`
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

}`,Xc=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new Ds(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Kt({vertexShader:Bx,fragmentShader:kx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new At(new di(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},qc=class extends ui{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,g=null,v=typeof XRWebGLBinding<"u",p=new Xc,h={},M=t.getContextAttributes(),b=null,x=null,w=[],_=[],S=new it,A=null,y=new kt;y.viewport=new gt;let T=new kt;T.viewport=new gt;let I=[y,T],L=new oa,k=null,F=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(N){let H=w[N];return H===void 0&&(H=new Yr,w[N]=H),H.getTargetRaySpace()},this.getControllerGrip=function(N){let H=w[N];return H===void 0&&(H=new Yr,w[N]=H),H.getGripSpace()},this.getHand=function(N){let H=w[N];return H===void 0&&(H=new Yr,w[N]=H),H.getHandSpace()};function G(N){let H=_.indexOf(N.inputSource);if(H===-1)return;let se=w[H];se!==void 0&&(se.update(N.inputSource,N.frame,c||o),se.dispatchEvent({type:N.type,data:N.inputSource}))}function z(){r.removeEventListener("select",G),r.removeEventListener("selectstart",G),r.removeEventListener("selectend",G),r.removeEventListener("squeeze",G),r.removeEventListener("squeezestart",G),r.removeEventListener("squeezeend",G),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",J);for(let N=0;N<w.length;N++){let H=_[N];H!==null&&(_[N]=null,w[N].disconnect(H))}k=null,F=null,p.reset();for(let N in h)delete h[N];e.setRenderTarget(b),m=null,d=null,f=null,r=null,x=null,K.stop(),i.isPresenting=!1,e.setPixelRatio(A),e.setSize(S.width,S.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(N){s=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(N){a=N,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(N){c=N},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(N){if(r=N,r!==null){if(b=e.getRenderTarget(),r.addEventListener("select",G),r.addEventListener("selectstart",G),r.addEventListener("selectend",G),r.addEventListener("squeeze",G),r.addEventListener("squeezestart",G),r.addEventListener("squeezeend",G),r.addEventListener("end",z),r.addEventListener("inputsourceschange",J),M.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(S),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ye=null,he=null;M.depth&&(he=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=M.stencil?es:Vr,ye=M.stencil?Qr:Wi);let Fe={colorFormat:t.RGBA8,depthFormat:he,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Fe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new Wn(d.textureWidth,d.textureHeight,{format:En,type:Yn,depthTexture:new Ls(d.textureWidth,d.textureHeight,ye,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new Wn(m.framebufferWidth,m.framebufferHeight,{format:En,type:Yn,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),K.setContext(r),K.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return p.getDepthTexture()};function J(N){for(let H=0;H<N.removed.length;H++){let se=N.removed[H],ye=_.indexOf(se);ye>=0&&(_[ye]=null,w[ye].disconnect(se))}for(let H=0;H<N.added.length;H++){let se=N.added[H],ye=_.indexOf(se);if(ye===-1){for(let Fe=0;Fe<w.length;Fe++)if(Fe>=_.length){_.push(se),ye=Fe;break}else if(_[Fe]===null){_[Fe]=se,ye=Fe;break}if(ye===-1)break}let he=w[ye];he&&he.connect(se)}}let W=new O,Q=new O;function le(N,H,se){W.setFromMatrixPosition(H.matrixWorld),Q.setFromMatrixPosition(se.matrixWorld);let ye=W.distanceTo(Q),he=H.projectionMatrix.elements,Fe=se.projectionMatrix.elements,et=he[14]/(he[10]-1),P=he[14]/(he[10]+1),Se=(he[9]+1)/he[5],be=(he[9]-1)/he[5],Ee=(he[8]-1)/he[0],ge=(Fe[8]+1)/Fe[0],rt=et*Ee,me=et*ge,We=ye/(-Ee+ge),yt=We*-Ee;if(H.matrixWorld.decompose(N.position,N.quaternion,N.scale),N.translateX(yt),N.translateZ(We),N.matrixWorld.compose(N.position,N.quaternion,N.scale),N.matrixWorldInverse.copy(N.matrixWorld).invert(),he[10]===-1)N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Tt=et+We,R=P+We,E=rt-yt,V=me+(ye-yt),Z=Se*P/R*Tt,j=be*P/R*Tt;N.projectionMatrix.makePerspective(E,V,Z,j,Tt,R),N.projectionMatrixInverse.copy(N.projectionMatrix).invert()}}function ce(N,H){H===null?N.matrixWorld.copy(N.matrix):N.matrixWorld.multiplyMatrices(H.matrixWorld,N.matrix),N.matrixWorldInverse.copy(N.matrixWorld).invert()}this.updateCamera=function(N){if(r===null)return;let H=N.near,se=N.far;p.texture!==null&&(p.depthNear>0&&(H=p.depthNear),p.depthFar>0&&(se=p.depthFar)),L.near=T.near=y.near=H,L.far=T.far=y.far=se,(k!==L.near||F!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),k=L.near,F=L.far),L.layers.mask=N.layers.mask|6,y.layers.mask=L.layers.mask&3,T.layers.mask=L.layers.mask&5;let ye=N.parent,he=L.cameras;ce(L,ye);for(let Fe=0;Fe<he.length;Fe++)ce(he[Fe],ye);he.length===2?le(L,y,T):L.projectionMatrix.copy(y.projectionMatrix),Le(N,L,ye)};function Le(N,H,se){se===null?N.matrix.copy(H.matrixWorld):(N.matrix.copy(se.matrixWorld),N.matrix.invert(),N.matrix.multiply(H.matrixWorld)),N.matrix.decompose(N.position,N.quaternion,N.scale),N.updateMatrixWorld(!0),N.projectionMatrix.copy(H.projectionMatrix),N.projectionMatrixInverse.copy(H.projectionMatrixInverse),N.isPerspectiveCamera&&(N.fov=Hr*2*Math.atan(1/N.projectionMatrix.elements[5]),N.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(N){l=N,d!==null&&(d.fixedFoveation=N),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=N)},this.hasDepthSensing=function(){return p.texture!==null},this.getDepthSensingMesh=function(){return p.getMesh(L)},this.getCameraTexture=function(N){return h[N]};let De=null;function qe(N,H){if(u=H.getViewerPose(c||o),g=H,u!==null){let se=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let ye=!1;se.length!==L.cameras.length&&(L.cameras.length=0,ye=!0);for(let P=0;P<se.length;P++){let Se=se[P],be=null;if(m!==null)be=m.getViewport(Se);else{let ge=f.getViewSubImage(d,Se);be=ge.viewport,P===0&&(e.setRenderTargetTextures(x,ge.colorTexture,ge.depthStencilTexture),e.setRenderTarget(x))}let Ee=I[P];Ee===void 0&&(Ee=new kt,Ee.layers.enable(P),Ee.viewport=new gt,I[P]=Ee),Ee.matrix.fromArray(Se.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(Se.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(be.x,be.y,be.width,be.height),P===0&&(L.matrix.copy(Ee.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ye===!0&&L.cameras.push(Ee)}let he=r.enabledFeatures;if(he&&he.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=i.getBinding();let P=f.getDepthInformation(se[0]);P&&P.isValid&&P.texture&&p.init(P,r.renderState)}if(he&&he.includes("camera-access")&&v){e.state.unbindTexture(),f=i.getBinding();for(let P=0;P<se.length;P++){let Se=se[P].camera;if(Se){let be=h[Se];be||(be=new Ds,h[Se]=be);let Ee=f.getCameraImage(Se);be.sourceTexture=Ee}}}}for(let se=0;se<w.length;se++){let ye=_[se],he=w[se];ye!==null&&he!==void 0&&he.update(ye,H,c||o)}De&&De(N,H),H.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:H}),g=null}let K=new Cf;K.setAnimationLoop(qe),this.setAnimationLoop=function(N){De=N},this.dispose=function(){}}},ur=new Xn,zx=new Qe;function Vx(n,e){function t(p,h){p.matrixAutoUpdate===!0&&p.updateMatrix(),h.value.copy(p.matrix)}function i(p,h){h.color.getRGB(p.fogColor.value,Rc(n)),h.isFog?(p.fogNear.value=h.near,p.fogFar.value=h.far):h.isFogExp2&&(p.fogDensity.value=h.density)}function r(p,h,M,b,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(p,h):h.isMeshToonMaterial?(s(p,h),f(p,h)):h.isMeshPhongMaterial?(s(p,h),u(p,h)):h.isMeshStandardMaterial?(s(p,h),d(p,h),h.isMeshPhysicalMaterial&&m(p,h,x)):h.isMeshMatcapMaterial?(s(p,h),g(p,h)):h.isMeshDepthMaterial?s(p,h):h.isMeshDistanceMaterial?(s(p,h),v(p,h)):h.isMeshNormalMaterial?s(p,h):h.isLineBasicMaterial?(o(p,h),h.isLineDashedMaterial&&a(p,h)):h.isPointsMaterial?l(p,h,M,b):h.isSpriteMaterial?c(p,h):h.isShadowMaterial?(p.color.value.copy(h.color),p.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(p,h){p.opacity.value=h.opacity,h.color&&p.diffuse.value.copy(h.color),h.emissive&&p.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.bumpMap&&(p.bumpMap.value=h.bumpMap,t(h.bumpMap,p.bumpMapTransform),p.bumpScale.value=h.bumpScale,h.side===jt&&(p.bumpScale.value*=-1)),h.normalMap&&(p.normalMap.value=h.normalMap,t(h.normalMap,p.normalMapTransform),p.normalScale.value.copy(h.normalScale),h.side===jt&&p.normalScale.value.negate()),h.displacementMap&&(p.displacementMap.value=h.displacementMap,t(h.displacementMap,p.displacementMapTransform),p.displacementScale.value=h.displacementScale,p.displacementBias.value=h.displacementBias),h.emissiveMap&&(p.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,p.emissiveMapTransform)),h.specularMap&&(p.specularMap.value=h.specularMap,t(h.specularMap,p.specularMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest);let M=e.get(h),b=M.envMap,x=M.envMapRotation;b&&(p.envMap.value=b,ur.copy(x),ur.x*=-1,ur.y*=-1,ur.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ur.y*=-1,ur.z*=-1),p.envMapRotation.value.setFromMatrix4(zx.makeRotationFromEuler(ur)),p.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,p.reflectivity.value=h.reflectivity,p.ior.value=h.ior,p.refractionRatio.value=h.refractionRatio),h.lightMap&&(p.lightMap.value=h.lightMap,p.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,p.lightMapTransform)),h.aoMap&&(p.aoMap.value=h.aoMap,p.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,p.aoMapTransform))}function o(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform))}function a(p,h){p.dashSize.value=h.dashSize,p.totalSize.value=h.dashSize+h.gapSize,p.scale.value=h.scale}function l(p,h,M,b){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.size.value=h.size*M,p.scale.value=b*.5,h.map&&(p.map.value=h.map,t(h.map,p.uvTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function c(p,h){p.diffuse.value.copy(h.color),p.opacity.value=h.opacity,p.rotation.value=h.rotation,h.map&&(p.map.value=h.map,t(h.map,p.mapTransform)),h.alphaMap&&(p.alphaMap.value=h.alphaMap,t(h.alphaMap,p.alphaMapTransform)),h.alphaTest>0&&(p.alphaTest.value=h.alphaTest)}function u(p,h){p.specular.value.copy(h.specular),p.shininess.value=Math.max(h.shininess,1e-4)}function f(p,h){h.gradientMap&&(p.gradientMap.value=h.gradientMap)}function d(p,h){p.metalness.value=h.metalness,h.metalnessMap&&(p.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,p.metalnessMapTransform)),p.roughness.value=h.roughness,h.roughnessMap&&(p.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,p.roughnessMapTransform)),h.envMap&&(p.envMapIntensity.value=h.envMapIntensity)}function m(p,h,M){p.ior.value=h.ior,h.sheen>0&&(p.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),p.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(p.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,p.sheenColorMapTransform)),h.sheenRoughnessMap&&(p.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,p.sheenRoughnessMapTransform))),h.clearcoat>0&&(p.clearcoat.value=h.clearcoat,p.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(p.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,p.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(p.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,p.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(p.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,p.clearcoatNormalMapTransform),p.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===jt&&p.clearcoatNormalScale.value.negate())),h.dispersion>0&&(p.dispersion.value=h.dispersion),h.iridescence>0&&(p.iridescence.value=h.iridescence,p.iridescenceIOR.value=h.iridescenceIOR,p.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],p.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(p.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,p.iridescenceMapTransform)),h.iridescenceThicknessMap&&(p.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,p.iridescenceThicknessMapTransform))),h.transmission>0&&(p.transmission.value=h.transmission,p.transmissionSamplerMap.value=M.texture,p.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(p.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,p.transmissionMapTransform)),p.thickness.value=h.thickness,h.thicknessMap&&(p.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,p.thicknessMapTransform)),p.attenuationDistance.value=h.attenuationDistance,p.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(p.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(p.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,p.anisotropyMapTransform))),p.specularIntensity.value=h.specularIntensity,p.specularColor.value.copy(h.specularColor),h.specularColorMap&&(p.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,p.specularColorMapTransform)),h.specularIntensityMap&&(p.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,p.specularIntensityMapTransform))}function g(p,h){h.matcap&&(p.matcap.value=h.matcap)}function v(p,h){let M=e.get(h).light;p.referencePosition.value.setFromMatrixPosition(M.matrixWorld),p.nearDistance.value=M.shadow.camera.near,p.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function Hx(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,b){let x=b.program;i.uniformBlockBinding(M,x)}function c(M,b){let x=r[M.id];x===void 0&&(g(M),x=u(M),r[M.id]=x,M.addEventListener("dispose",p));let w=b.program;i.updateUBOMapping(M,w);let _=e.render.frame;s[M.id]!==_&&(d(M),s[M.id]=_)}function u(M){let b=f();M.__bindingPointIndex=b;let x=n.createBuffer(),w=M.__size,_=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,x),n.bufferData(n.UNIFORM_BUFFER,w,_),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let b=r[M.id],x=M.uniforms,w=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let _=0,S=x.length;_<S;_++){let A=Array.isArray(x[_])?x[_]:[x[_]];for(let y=0,T=A.length;y<T;y++){let I=A[y];if(m(I,_,y,w)===!0){let L=I.__offset,k=Array.isArray(I.value)?I.value:[I.value],F=0;for(let G=0;G<k.length;G++){let z=k[G],J=v(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,L+F,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,F),F+=J.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,L,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(M,b,x,w){let _=M.value,S=b+"_"+x;if(w[S]===void 0)return typeof _=="number"||typeof _=="boolean"?w[S]=_:w[S]=_.clone(),!0;{let A=w[S];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return w[S]=_,!0}else if(A.equals(_)===!1)return A.copy(_),!0}return!1}function g(M){let b=M.uniforms,x=0,w=16;for(let S=0,A=b.length;S<A;S++){let y=Array.isArray(b[S])?b[S]:[b[S]];for(let T=0,I=y.length;T<I;T++){let L=y[T],k=Array.isArray(L.value)?L.value:[L.value];for(let F=0,G=k.length;F<G;F++){let z=k[F],J=v(z),W=x%w,Q=W%J.boundary,le=W+Q;x+=Q,le!==0&&w-le<J.storage&&(x+=w-le),L.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=J.storage}}}let _=x%w;return _>0&&(x+=w-_),M.__size=x,M.__cache={},this}function v(M){let b={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(b.boundary=4,b.storage=4):M.isVector2?(b.boundary=8,b.storage=8):M.isVector3||M.isColor?(b.boundary=16,b.storage=12):M.isVector4?(b.boundary=16,b.storage=16):M.isMatrix3?(b.boundary=48,b.storage=48):M.isMatrix4?(b.boundary=64,b.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),b}function p(M){let b=M.target;b.removeEventListener("dispose",p);let x=o.indexOf(b.__bindingPointIndex);o.splice(x,1),n.deleteBuffer(r[b.id]),delete r[b.id],delete s[b.id]}function h(){for(let M in r)n.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var il=class{constructor(e={}){let{canvas:t=Qu(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=i.getContextAttributes().alpha}else m=o;let g=new Uint32Array(4),v=new Int32Array(4),p=null,h=null,M=[],b=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=mi,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,w=!1;this._outputColorSpace=Jt;let _=0,S=0,A=null,y=-1,T=null,I=new gt,L=new gt,k=null,F=new He(0),G=0,z=t.width,J=t.height,W=1,Q=null,le=null,ce=new gt(0,0,z,J),Le=new gt(0,0,z,J),De=!1,qe=new Is,K=!1,N=!1,H=new Qe,se=new O,ye=new gt,he={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Fe=!1;function et(){return A===null?W:1}let P=i;function Se(C,U){return t.getContext(C,U)}try{let C={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ae,!1),t.addEventListener("webglcontextrestored",xe,!1),t.addEventListener("webglcontextcreationerror",ee,!1),P===null){let U="webgl2";if(P=Se(U,C),P===null)throw Se(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let be,Ee,ge,rt,me,We,yt,Tt,R,E,V,Z,j,Y,Re,oe,Te,Ae,ie,pe,ke,Ce,fe,Ye;function D(){be=new ov(P),be.init(),Ce=new Ox(P,be),Ee=new Q0(P,be,e,Ce),ge=new Nx(P,be),Ee.reversedDepthBuffer&&d&&ge.buffers.depth.setReversed(!0),rt=new cv(P),me=new Sx,We=new Fx(P,be,ge,me,Ee,Ce,rt),yt=new tv(x),Tt=new sv(x),R=new mm(P),fe=new K0(P,R),E=new av(P,R,rt,fe),V=new uv(P,E,R,rt),ie=new hv(P,Ee,We),oe=new ev(me),Z=new Mx(x,yt,Tt,be,Ee,fe,oe),j=new Vx(x,me),Y=new wx,Re=new Ix(be),Ae=new $0(x,yt,Tt,ge,V,m,l),Te=new Dx(x,V,Ee),Ye=new Hx(P,rt,Ee,ge),pe=new j0(P,be,rt),ke=new lv(P,be,rt),rt.programs=Z.programs,x.capabilities=Ee,x.extensions=be,x.properties=me,x.renderLists=Y,x.shadowMap=Te,x.state=ge,x.info=rt}D();let re=new qc(x,P);this.xr=re,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=be.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=be.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(C){C!==void 0&&(W=C,this.setSize(z,J,!1))},this.getSize=function(C){return C.set(z,J)},this.setSize=function(C,U,X=!0){if(re.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=C,J=U,t.width=Math.floor(C*W),t.height=Math.floor(U*W),X===!0&&(t.style.width=C+"px",t.style.height=U+"px"),this.setViewport(0,0,C,U)},this.getDrawingBufferSize=function(C){return C.set(z*W,J*W).floor()},this.setDrawingBufferSize=function(C,U,X){z=C,J=U,W=X,t.width=Math.floor(C*X),t.height=Math.floor(U*X),this.setViewport(0,0,C,U)},this.getCurrentViewport=function(C){return C.copy(I)},this.getViewport=function(C){return C.copy(ce)},this.setViewport=function(C,U,X,q){C.isVector4?ce.set(C.x,C.y,C.z,C.w):ce.set(C,U,X,q),ge.viewport(I.copy(ce).multiplyScalar(W).round())},this.getScissor=function(C){return C.copy(Le)},this.setScissor=function(C,U,X,q){C.isVector4?Le.set(C.x,C.y,C.z,C.w):Le.set(C,U,X,q),ge.scissor(L.copy(Le).multiplyScalar(W).round())},this.getScissorTest=function(){return De},this.setScissorTest=function(C){ge.setScissorTest(De=C)},this.setOpaqueSort=function(C){Q=C},this.setTransparentSort=function(C){le=C},this.getClearColor=function(C){return C.copy(Ae.getClearColor())},this.setClearColor=function(){Ae.setClearColor(...arguments)},this.getClearAlpha=function(){return Ae.getClearAlpha()},this.setClearAlpha=function(){Ae.setClearAlpha(...arguments)},this.clear=function(C=!0,U=!0,X=!0){let q=0;if(C){let B=!1;if(A!==null){let te=A.texture.format;B=te===wa||te===ba||te===Sa}if(B){let te=A.texture.type,de=te===Yn||te===Wi||te===Kr||te===Qr||te===ya||te===Ma,_e=Ae.getClearColor(),ve=Ae.getClearAlpha(),Oe=_e.r,ze=_e.g,Ue=_e.b;de?(g[0]=Oe,g[1]=ze,g[2]=Ue,g[3]=ve,P.clearBufferuiv(P.COLOR,0,g)):(v[0]=Oe,v[1]=ze,v[2]=Ue,v[3]=ve,P.clearBufferiv(P.COLOR,0,v))}else q|=P.COLOR_BUFFER_BIT}U&&(q|=P.DEPTH_BUFFER_BIT),X&&(q|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ae,!1),t.removeEventListener("webglcontextrestored",xe,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),Ae.dispose(),Y.dispose(),Re.dispose(),me.dispose(),yt.dispose(),Tt.dispose(),V.dispose(),fe.dispose(),Ye.dispose(),Z.dispose(),re.dispose(),re.removeEventListener("sessionstart",Gn),re.removeEventListener("sessionend",Fh),Zi.stop()};function ae(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function xe(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let C=rt.autoReset,U=Te.enabled,X=Te.autoUpdate,q=Te.needsUpdate,B=Te.type;D(),rt.autoReset=C,Te.enabled=U,Te.autoUpdate=X,Te.needsUpdate=q,Te.type=B}function ee(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function $(C){let U=C.target;U.removeEventListener("dispose",$),Me(U)}function Me(C){Ge(C),me.remove(C)}function Ge(C){let U=me.get(C).programs;U!==void 0&&(U.forEach(function(X){Z.releaseProgram(X)}),C.isShaderMaterial&&Z.releaseShaderCache(C))}this.renderBufferDirect=function(C,U,X,q,B,te){U===null&&(U=he);let de=B.isMesh&&B.matrixWorld.determinant()<0,_e=mp(C,U,X,q,B);ge.setMaterial(q,de);let ve=X.index,Oe=1;if(q.wireframe===!0){if(ve=E.getWireframeAttribute(X),ve===void 0)return;Oe=2}let ze=X.drawRange,Ue=X.attributes.position,Ke=ze.start*Oe,lt=(ze.start+ze.count)*Oe;te!==null&&(Ke=Math.max(Ke,te.start*Oe),lt=Math.min(lt,(te.start+te.count)*Oe)),ve!==null?(Ke=Math.max(Ke,0),lt=Math.min(lt,ve.count)):Ue!=null&&(Ke=Math.max(Ke,0),lt=Math.min(lt,Ue.count));let Mt=lt-Ke;if(Mt<0||Mt===1/0)return;fe.setup(B,q,_e,X,ve);let ft,ht=pe;if(ve!==null&&(ft=R.get(ve),ht=ke,ht.setIndex(ft)),B.isMesh)q.wireframe===!0?(ge.setLineWidth(q.wireframeLinewidth*et()),ht.setMode(P.LINES)):ht.setMode(P.TRIANGLES);else if(B.isLine){let Ne=q.linewidth;Ne===void 0&&(Ne=1),ge.setLineWidth(Ne*et()),B.isLineSegments?ht.setMode(P.LINES):B.isLineLoop?ht.setMode(P.LINE_LOOP):ht.setMode(P.LINE_STRIP)}else B.isPoints?ht.setMode(P.POINTS):B.isSprite&&ht.setMode(P.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)Gr("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),ht.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(be.get("WEBGL_multi_draw"))ht.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ne=B._multiDrawStarts,xt=B._multiDrawCounts,nt=B._multiDrawCount,cn=ve?R.get(ve).bytesPerElement:1,wr=me.get(q).currentProgram.getUniforms();for(let hn=0;hn<nt;hn++)wr.setValue(P,"_gl_DrawID",hn),ht.render(Ne[hn]/cn,xt[hn])}else if(B.isInstancedMesh)ht.renderInstances(Ke,Mt,B.count);else if(X.isInstancedBufferGeometry){let Ne=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,xt=Math.min(X.instanceCount,Ne);ht.renderInstances(Ke,Mt,xt)}else ht.render(Ke,Mt)};function ut(C,U,X){C.transparent===!0&&C.side===Wt&&C.forceSinglePass===!1?(C.side=jt,C.needsUpdate=!0,uo(C,U,X),C.side=Bn,C.needsUpdate=!0,uo(C,U,X),C.side=Wt):uo(C,U,X)}this.compile=function(C,U,X=null){X===null&&(X=C),h=Re.get(X),h.init(U),b.push(h),X.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),C!==X&&C.traverseVisible(function(B){B.isLight&&B.layers.test(U.layers)&&(h.pushLight(B),B.castShadow&&h.pushShadow(B))}),h.setupLights();let q=new Set;return C.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let te=B.material;if(te)if(Array.isArray(te))for(let de=0;de<te.length;de++){let _e=te[de];ut(_e,X,B),q.add(_e)}else ut(te,X,B),q.add(te)}),h=b.pop(),q},this.compileAsync=function(C,U,X=null){let q=this.compile(C,U,X);return new Promise(B=>{function te(){if(q.forEach(function(de){me.get(de).currentProgram.isReady()&&q.delete(de)}),q.size===0){B(C);return}setTimeout(te,10)}be.get("KHR_parallel_shader_compile")!==null?te():setTimeout(te,10)})};let ot=null;function ni(C){ot&&ot(C)}function Gn(){Zi.stop()}function Fh(){Zi.start()}let Zi=new Cf;Zi.setAnimationLoop(ni),typeof self<"u"&&Zi.setContext(self),this.setAnimationLoop=function(C){ot=C,re.setAnimationLoop(C),C===null?Zi.stop():Zi.start()},re.addEventListener("sessionstart",Gn),re.addEventListener("sessionend",Fh),this.render=function(C,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),re.enabled===!0&&re.isPresenting===!0&&(re.cameraAutoUpdate===!0&&re.updateCamera(U),U=re.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,U,A),h=Re.get(C,b.length),h.init(U),b.push(h),H.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),qe.setFromProjectionMatrix(H,On,U.reversedDepth),N=this.localClippingEnabled,K=oe.init(this.clippingPlanes,N),p=Y.get(C,M.length),p.init(),M.push(p),re.enabled===!0&&re.isPresenting===!0){let te=x.xr.getDepthSensingMesh();te!==null&&Pl(te,U,-1/0,x.sortObjects)}Pl(C,U,0,x.sortObjects),p.finish(),x.sortObjects===!0&&p.sort(Q,le),Fe=re.enabled===!1||re.isPresenting===!1||re.hasDepthSensing()===!1,Fe&&Ae.addToRenderList(p,C),this.info.render.frame++,K===!0&&oe.beginShadows();let X=h.state.shadowsArray;Te.render(X,C,U),K===!0&&oe.endShadows(),this.info.autoReset===!0&&this.info.reset();let q=p.opaque,B=p.transmissive;if(h.setupLights(),U.isArrayCamera){let te=U.cameras;if(B.length>0)for(let de=0,_e=te.length;de<_e;de++){let ve=te[de];Bh(q,B,C,ve)}Fe&&Ae.render(C);for(let de=0,_e=te.length;de<_e;de++){let ve=te[de];Oh(p,C,ve,ve.viewport)}}else B.length>0&&Bh(q,B,C,U),Fe&&Ae.render(C),Oh(p,C,U);A!==null&&S===0&&(We.updateMultisampleRenderTarget(A),We.updateRenderTargetMipmap(A)),C.isScene===!0&&C.onAfterRender(x,C,U),fe.resetDefaultState(),y=-1,T=null,b.pop(),b.length>0?(h=b[b.length-1],K===!0&&oe.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,M.pop(),M.length>0?p=M[M.length-1]:p=null};function Pl(C,U,X,q){if(C.visible===!1)return;if(C.layers.test(U.layers)){if(C.isGroup)X=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(U);else if(C.isLight)h.pushLight(C),C.castShadow&&h.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||qe.intersectsSprite(C)){q&&ye.setFromMatrixPosition(C.matrixWorld).applyMatrix4(H);let de=V.update(C),_e=C.material;_e.visible&&p.push(C,de,_e,X,ye.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||qe.intersectsObject(C))){let de=V.update(C),_e=C.material;if(q&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),ye.copy(C.boundingSphere.center)):(de.boundingSphere===null&&de.computeBoundingSphere(),ye.copy(de.boundingSphere.center)),ye.applyMatrix4(C.matrixWorld).applyMatrix4(H)),Array.isArray(_e)){let ve=de.groups;for(let Oe=0,ze=ve.length;Oe<ze;Oe++){let Ue=ve[Oe],Ke=_e[Ue.materialIndex];Ke&&Ke.visible&&p.push(C,de,Ke,X,ye.z,Ue)}}else _e.visible&&p.push(C,de,_e,X,ye.z,null)}}let te=C.children;for(let de=0,_e=te.length;de<_e;de++)Pl(te[de],U,X,q)}function Oh(C,U,X,q){let B=C.opaque,te=C.transmissive,de=C.transparent;h.setupLightsView(X),K===!0&&oe.setGlobalState(x.clippingPlanes,X),q&&ge.viewport(I.copy(q)),B.length>0&&ho(B,U,X),te.length>0&&ho(te,U,X),de.length>0&&ho(de,U,X),ge.buffers.depth.setTest(!0),ge.buffers.depth.setMask(!0),ge.buffers.color.setMask(!0),ge.setPolygonOffset(!1)}function Bh(C,U,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[q.id]===void 0&&(h.state.transmissionRenderTarget[q.id]=new Wn(1,1,{generateMipmaps:!0,type:be.has("EXT_color_buffer_half_float")||be.has("EXT_color_buffer_float")?jr:Yn,minFilter:Gi,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:tt.workingColorSpace}));let te=h.state.transmissionRenderTarget[q.id],de=q.viewport||I;te.setSize(de.z*x.transmissionResolutionScale,de.w*x.transmissionResolutionScale);let _e=x.getRenderTarget(),ve=x.getActiveCubeFace(),Oe=x.getActiveMipmapLevel();x.setRenderTarget(te),x.getClearColor(F),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),Fe&&Ae.render(X);let ze=x.toneMapping;x.toneMapping=mi;let Ue=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),h.setupLightsView(q),K===!0&&oe.setGlobalState(x.clippingPlanes,q),ho(C,X,q),We.updateMultisampleRenderTarget(te),We.updateRenderTargetMipmap(te),be.has("WEBGL_multisampled_render_to_texture")===!1){let Ke=!1;for(let lt=0,Mt=U.length;lt<Mt;lt++){let ft=U[lt],ht=ft.object,Ne=ft.geometry,xt=ft.material,nt=ft.group;if(xt.side===Wt&&ht.layers.test(q.layers)){let cn=xt.side;xt.side=jt,xt.needsUpdate=!0,kh(ht,X,q,Ne,xt,nt),xt.side=cn,xt.needsUpdate=!0,Ke=!0}}Ke===!0&&(We.updateMultisampleRenderTarget(te),We.updateRenderTargetMipmap(te))}x.setRenderTarget(_e,ve,Oe),x.setClearColor(F,G),Ue!==void 0&&(q.viewport=Ue),x.toneMapping=ze}function ho(C,U,X){let q=U.isScene===!0?U.overrideMaterial:null;for(let B=0,te=C.length;B<te;B++){let de=C[B],_e=de.object,ve=de.geometry,Oe=de.group,ze=de.material;ze.allowOverride===!0&&q!==null&&(ze=q),_e.layers.test(X.layers)&&kh(_e,U,X,ve,ze,Oe)}}function kh(C,U,X,q,B,te){C.onBeforeRender(x,U,X,q,B,te),C.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),B.onBeforeRender(x,U,X,q,C,te),B.transparent===!0&&B.side===Wt&&B.forceSinglePass===!1?(B.side=jt,B.needsUpdate=!0,x.renderBufferDirect(X,U,q,B,C,te),B.side=Bn,B.needsUpdate=!0,x.renderBufferDirect(X,U,q,B,C,te),B.side=Wt):x.renderBufferDirect(X,U,q,B,C,te),C.onAfterRender(x,U,X,q,B,te)}function uo(C,U,X){U.isScene!==!0&&(U=he);let q=me.get(C),B=h.state.lights,te=h.state.shadowsArray,de=B.state.version,_e=Z.getParameters(C,B.state,te,U,X),ve=Z.getProgramCacheKey(_e),Oe=q.programs;q.environment=C.isMeshStandardMaterial?U.environment:null,q.fog=U.fog,q.envMap=(C.isMeshStandardMaterial?Tt:yt).get(C.envMap||q.environment),q.envMapRotation=q.environment!==null&&C.envMap===null?U.environmentRotation:C.envMapRotation,Oe===void 0&&(C.addEventListener("dispose",$),Oe=new Map,q.programs=Oe);let ze=Oe.get(ve);if(ze!==void 0){if(q.currentProgram===ze&&q.lightsStateVersion===de)return Vh(C,_e),ze}else _e.uniforms=Z.getUniforms(C),C.onBeforeCompile(_e,x),ze=Z.acquireProgram(_e,ve),Oe.set(ve,ze),q.uniforms=_e.uniforms;let Ue=q.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(Ue.clippingPlanes=oe.uniform),Vh(C,_e),q.needsLights=vp(C),q.lightsStateVersion=de,q.needsLights&&(Ue.ambientLightColor.value=B.state.ambient,Ue.lightProbe.value=B.state.probe,Ue.directionalLights.value=B.state.directional,Ue.directionalLightShadows.value=B.state.directionalShadow,Ue.spotLights.value=B.state.spot,Ue.spotLightShadows.value=B.state.spotShadow,Ue.rectAreaLights.value=B.state.rectArea,Ue.ltc_1.value=B.state.rectAreaLTC1,Ue.ltc_2.value=B.state.rectAreaLTC2,Ue.pointLights.value=B.state.point,Ue.pointLightShadows.value=B.state.pointShadow,Ue.hemisphereLights.value=B.state.hemi,Ue.directionalShadowMap.value=B.state.directionalShadowMap,Ue.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Ue.spotShadowMap.value=B.state.spotShadowMap,Ue.spotLightMatrix.value=B.state.spotLightMatrix,Ue.spotLightMap.value=B.state.spotLightMap,Ue.pointShadowMap.value=B.state.pointShadowMap,Ue.pointShadowMatrix.value=B.state.pointShadowMatrix),q.currentProgram=ze,q.uniformsList=null,ze}function zh(C){if(C.uniformsList===null){let U=C.currentProgram.getUniforms();C.uniformsList=rs.seqWithValue(U.seq,C.uniforms)}return C.uniformsList}function Vh(C,U){let X=me.get(C);X.outputColorSpace=U.outputColorSpace,X.batching=U.batching,X.batchingColor=U.batchingColor,X.instancing=U.instancing,X.instancingColor=U.instancingColor,X.instancingMorph=U.instancingMorph,X.skinning=U.skinning,X.morphTargets=U.morphTargets,X.morphNormals=U.morphNormals,X.morphColors=U.morphColors,X.morphTargetsCount=U.morphTargetsCount,X.numClippingPlanes=U.numClippingPlanes,X.numIntersection=U.numClipIntersection,X.vertexAlphas=U.vertexAlphas,X.vertexTangents=U.vertexTangents,X.toneMapping=U.toneMapping}function mp(C,U,X,q,B){U.isScene!==!0&&(U=he),We.resetTextureUnits();let te=U.fog,de=q.isMeshStandardMaterial?U.environment:null,_e=A===null?x.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:ir,ve=(q.isMeshStandardMaterial?Tt:yt).get(q.envMap||de),Oe=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ze=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ue=!!X.morphAttributes.position,Ke=!!X.morphAttributes.normal,lt=!!X.morphAttributes.color,Mt=mi;q.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Mt=x.toneMapping);let ft=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,ht=ft!==void 0?ft.length:0,Ne=me.get(q),xt=h.state.lights;if(K===!0&&(N===!0||C!==T)){let Yt=C===T&&q.id===y;oe.setState(q,C,Yt)}let nt=!1;q.version===Ne.__version?(Ne.needsLights&&Ne.lightsStateVersion!==xt.state.version||Ne.outputColorSpace!==_e||B.isBatchedMesh&&Ne.batching===!1||!B.isBatchedMesh&&Ne.batching===!0||B.isBatchedMesh&&Ne.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ne.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ne.instancing===!1||!B.isInstancedMesh&&Ne.instancing===!0||B.isSkinnedMesh&&Ne.skinning===!1||!B.isSkinnedMesh&&Ne.skinning===!0||B.isInstancedMesh&&Ne.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ne.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ne.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ne.instancingMorph===!1&&B.morphTexture!==null||Ne.envMap!==ve||q.fog===!0&&Ne.fog!==te||Ne.numClippingPlanes!==void 0&&(Ne.numClippingPlanes!==oe.numPlanes||Ne.numIntersection!==oe.numIntersection)||Ne.vertexAlphas!==Oe||Ne.vertexTangents!==ze||Ne.morphTargets!==Ue||Ne.morphNormals!==Ke||Ne.morphColors!==lt||Ne.toneMapping!==Mt||Ne.morphTargetsCount!==ht)&&(nt=!0):(nt=!0,Ne.__version=q.version);let cn=Ne.currentProgram;nt===!0&&(cn=uo(q,U,B));let wr=!1,hn=!1,ds=!1,_t=cn.getUniforms(),_n=Ne.uniforms;if(ge.useProgram(cn.program)&&(wr=!0,hn=!0,ds=!0),q.id!==y&&(y=q.id,hn=!0),wr||T!==C){ge.buffers.depth.getReversed()&&C.reversedDepth!==!0&&(C._reversedDepth=!0,C.updateProjectionMatrix()),_t.setValue(P,"projectionMatrix",C.projectionMatrix),_t.setValue(P,"viewMatrix",C.matrixWorldInverse);let sn=_t.map.cameraPosition;sn!==void 0&&sn.setValue(P,se.setFromMatrixPosition(C.matrixWorld)),Ee.logarithmicDepthBuffer&&_t.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&_t.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),T!==C&&(T=C,hn=!0,ds=!0)}if(B.isSkinnedMesh){_t.setOptional(P,B,"bindMatrix"),_t.setOptional(P,B,"bindMatrixInverse");let Yt=B.skeleton;Yt&&(Yt.boneTexture===null&&Yt.computeBoneTexture(),_t.setValue(P,"boneTexture",Yt.boneTexture,We))}B.isBatchedMesh&&(_t.setOptional(P,B,"batchingTexture"),_t.setValue(P,"batchingTexture",B._matricesTexture,We),_t.setOptional(P,B,"batchingIdTexture"),_t.setValue(P,"batchingIdTexture",B._indirectTexture,We),_t.setOptional(P,B,"batchingColorTexture"),B._colorsTexture!==null&&_t.setValue(P,"batchingColorTexture",B._colorsTexture,We));let yn=X.morphAttributes;if((yn.position!==void 0||yn.normal!==void 0||yn.color!==void 0)&&ie.update(B,X,cn),(hn||Ne.receiveShadow!==B.receiveShadow)&&(Ne.receiveShadow=B.receiveShadow,_t.setValue(P,"receiveShadow",B.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(_n.envMap.value=ve,_n.flipEnvMap.value=ve.isCubeTexture&&ve.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&U.environment!==null&&(_n.envMapIntensity.value=U.environmentIntensity),hn&&(_t.setValue(P,"toneMappingExposure",x.toneMappingExposure),Ne.needsLights&&gp(_n,ds),te&&q.fog===!0&&j.refreshFogUniforms(_n,te),j.refreshMaterialUniforms(_n,q,W,J,h.state.transmissionRenderTarget[C.id]),rs.upload(P,zh(Ne),_n,We)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(rs.upload(P,zh(Ne),_n,We),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&_t.setValue(P,"center",B.center),_t.setValue(P,"modelViewMatrix",B.modelViewMatrix),_t.setValue(P,"normalMatrix",B.normalMatrix),_t.setValue(P,"modelMatrix",B.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){let Yt=q.uniformsGroups;for(let sn=0,Ll=Yt.length;sn<Ll;sn++){let Ji=Yt[sn];Ye.update(Ji,cn),Ye.bind(Ji,cn)}}return cn}function gp(C,U){C.ambientLightColor.needsUpdate=U,C.lightProbe.needsUpdate=U,C.directionalLights.needsUpdate=U,C.directionalLightShadows.needsUpdate=U,C.pointLights.needsUpdate=U,C.pointLightShadows.needsUpdate=U,C.spotLights.needsUpdate=U,C.spotLightShadows.needsUpdate=U,C.rectAreaLights.needsUpdate=U,C.hemisphereLights.needsUpdate=U}function vp(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return S},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(C,U,X){let q=me.get(C);q.__autoAllocateDepthBuffer=C.resolveDepthBuffer===!1,q.__autoAllocateDepthBuffer===!1&&(q.__useRenderToTexture=!1),me.get(C.texture).__webglTexture=U,me.get(C.depthTexture).__webglTexture=q.__autoAllocateDepthBuffer?void 0:X,q.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(C,U){let X=me.get(C);X.__webglFramebuffer=U,X.__useDefaultFramebuffer=U===void 0};let xp=P.createFramebuffer();this.setRenderTarget=function(C,U=0,X=0){A=C,_=U,S=X;let q=!0,B=null,te=!1,de=!1;if(C){let ve=me.get(C);if(ve.__useDefaultFramebuffer!==void 0)ge.bindFramebuffer(P.FRAMEBUFFER,null),q=!1;else if(ve.__webglFramebuffer===void 0)We.setupRenderTarget(C);else if(ve.__hasExternalTextures)We.rebindTextures(C,me.get(C.texture).__webglTexture,me.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let Ue=C.depthTexture;if(ve.__boundDepthTexture!==Ue){if(Ue!==null&&me.has(Ue)&&(C.width!==Ue.image.width||C.height!==Ue.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");We.setupDepthRenderbuffer(C)}}let Oe=C.texture;(Oe.isData3DTexture||Oe.isDataArrayTexture||Oe.isCompressedArrayTexture)&&(de=!0);let ze=me.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(ze[U])?B=ze[U][X]:B=ze[U],te=!0):C.samples>0&&We.useMultisampledRTT(C)===!1?B=me.get(C).__webglMultisampledFramebuffer:Array.isArray(ze)?B=ze[X]:B=ze,I.copy(C.viewport),L.copy(C.scissor),k=C.scissorTest}else I.copy(ce).multiplyScalar(W).floor(),L.copy(Le).multiplyScalar(W).floor(),k=De;if(X!==0&&(B=xp),ge.bindFramebuffer(P.FRAMEBUFFER,B)&&q&&ge.drawBuffers(C,B),ge.viewport(I),ge.scissor(L),ge.setScissorTest(k),te){let ve=me.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+U,ve.__webglTexture,X)}else if(de){let ve=U;for(let Oe=0;Oe<C.textures.length;Oe++){let ze=me.get(C.textures[Oe]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+Oe,ze.__webglTexture,X,ve)}}else if(C!==null&&X!==0){let ve=me.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ve.__webglTexture,X)}y=-1},this.readRenderTargetPixels=function(C,U,X,q,B,te,de,_e=0){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ve=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve){ge.bindFramebuffer(P.FRAMEBUFFER,ve);try{let Oe=C.textures[_e],ze=Oe.format,Ue=Oe.type;if(!Ee.textureFormatReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(Ue)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=C.width-q&&X>=0&&X<=C.height-B&&(C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e),P.readPixels(U,X,q,B,Ce.convert(ze),Ce.convert(Ue),te))}finally{let Oe=A!==null?me.get(A).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,Oe)}}},this.readRenderTargetPixelsAsync=async function(C,U,X,q,B,te,de,_e=0){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ve=me.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&de!==void 0&&(ve=ve[de]),ve)if(U>=0&&U<=C.width-q&&X>=0&&X<=C.height-B){ge.bindFramebuffer(P.FRAMEBUFFER,ve);let Oe=C.textures[_e],ze=Oe.format,Ue=Oe.type;if(!Ee.textureFormatReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(Ue))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Ke=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.bufferData(P.PIXEL_PACK_BUFFER,te.byteLength,P.STREAM_READ),C.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+_e),P.readPixels(U,X,q,B,Ce.convert(ze),Ce.convert(Ue),0);let lt=A!==null?me.get(A).__webglFramebuffer:null;ge.bindFramebuffer(P.FRAMEBUFFER,lt);let Mt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await ef(P,Mt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,Ke),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,te),P.deleteBuffer(Ke),P.deleteSync(Mt),te}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(C,U=null,X=0){let q=Math.pow(2,-X),B=Math.floor(C.image.width*q),te=Math.floor(C.image.height*q),de=U!==null?U.x:0,_e=U!==null?U.y:0;We.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,X,0,0,de,_e,B,te),ge.unbindTexture()};let _p=P.createFramebuffer(),yp=P.createFramebuffer();this.copyTextureToTexture=function(C,U,X=null,q=null,B=0,te=null){te===null&&(B!==0?(Gr("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),te=B,B=0):te=0);let de,_e,ve,Oe,ze,Ue,Ke,lt,Mt,ft=C.isCompressedTexture?C.mipmaps[te]:C.image;if(X!==null)de=X.max.x-X.min.x,_e=X.max.y-X.min.y,ve=X.isBox3?X.max.z-X.min.z:1,Oe=X.min.x,ze=X.min.y,Ue=X.isBox3?X.min.z:0;else{let yn=Math.pow(2,-B);de=Math.floor(ft.width*yn),_e=Math.floor(ft.height*yn),C.isDataArrayTexture?ve=ft.depth:C.isData3DTexture?ve=Math.floor(ft.depth*yn):ve=1,Oe=0,ze=0,Ue=0}q!==null?(Ke=q.x,lt=q.y,Mt=q.z):(Ke=0,lt=0,Mt=0);let ht=Ce.convert(U.format),Ne=Ce.convert(U.type),xt;U.isData3DTexture?(We.setTexture3D(U,0),xt=P.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(We.setTexture2DArray(U,0),xt=P.TEXTURE_2D_ARRAY):(We.setTexture2D(U,0),xt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,U.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,U.unpackAlignment);let nt=P.getParameter(P.UNPACK_ROW_LENGTH),cn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),wr=P.getParameter(P.UNPACK_SKIP_PIXELS),hn=P.getParameter(P.UNPACK_SKIP_ROWS),ds=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,ft.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ft.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,ze),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ue);let _t=C.isDataArrayTexture||C.isData3DTexture,_n=U.isDataArrayTexture||U.isData3DTexture;if(C.isDepthTexture){let yn=me.get(C),Yt=me.get(U),sn=me.get(yn.__renderTarget),Ll=me.get(Yt.__renderTarget);ge.bindFramebuffer(P.READ_FRAMEBUFFER,sn.__webglFramebuffer),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,Ll.__webglFramebuffer);for(let Ji=0;Ji<ve;Ji++)_t&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(C).__webglTexture,B,Ue+Ji),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,me.get(U).__webglTexture,te,Mt+Ji)),P.blitFramebuffer(Oe,ze,de,_e,Ke,lt,de,_e,P.DEPTH_BUFFER_BIT,P.NEAREST);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(B!==0||C.isRenderTargetTexture||me.has(C)){let yn=me.get(C),Yt=me.get(U);ge.bindFramebuffer(P.READ_FRAMEBUFFER,_p),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,yp);for(let sn=0;sn<ve;sn++)_t?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,yn.__webglTexture,B,Ue+sn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,yn.__webglTexture,B),_n?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Yt.__webglTexture,te,Mt+sn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Yt.__webglTexture,te),B!==0?P.blitFramebuffer(Oe,ze,de,_e,Ke,lt,de,_e,P.COLOR_BUFFER_BIT,P.NEAREST):_n?P.copyTexSubImage3D(xt,te,Ke,lt,Mt+sn,Oe,ze,de,_e):P.copyTexSubImage2D(xt,te,Ke,lt,Oe,ze,de,_e);ge.bindFramebuffer(P.READ_FRAMEBUFFER,null),ge.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else _n?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(xt,te,Ke,lt,Mt,de,_e,ve,ht,Ne,ft.data):U.isCompressedArrayTexture?P.compressedTexSubImage3D(xt,te,Ke,lt,Mt,de,_e,ve,ht,ft.data):P.texSubImage3D(xt,te,Ke,lt,Mt,de,_e,ve,ht,Ne,ft):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,te,Ke,lt,de,_e,ht,Ne,ft.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,te,Ke,lt,ft.width,ft.height,ht,ft.data):P.texSubImage2D(P.TEXTURE_2D,te,Ke,lt,de,_e,ht,Ne,ft);P.pixelStorei(P.UNPACK_ROW_LENGTH,nt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,cn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,wr),P.pixelStorei(P.UNPACK_SKIP_ROWS,hn),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ds),te===0&&U.generateMipmaps&&P.generateMipmap(xt),ge.unbindTexture()},this.initRenderTarget=function(C){me.get(C).__webglFramebuffer===void 0&&We.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?We.setTextureCube(C,0):C.isData3DTexture?We.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?We.setTexture2DArray(C,0):We.setTexture2D(C,0),ge.unbindTexture()},this.resetState=function(){_=0,S=0,A=null,ge.reset(),fe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return On}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=tt._getDrawingBufferColorSpace(e),t.unpackColorSpace=tt._getUnpackColorSpace()}};var Ft=Uint8Array,pn=Uint16Array,Qc=Int32Array,eh=new Ft([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),th=new Ft([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),Df=new Ft([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Vf=function(n,e){for(var t=new pn(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Qc(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Hf=Vf(eh,2),Gx=Hf.b,$c=Hf.r;Gx[28]=258,$c[258]=28;var Gf=Vf(th,0),eb=Gf.b,Uf=Gf.r,Kc=new pn(32768);for(st=0;st<32768;++st)vi=(st&43690)>>1|(st&21845)<<1,vi=(vi&52428)>>2|(vi&13107)<<2,vi=(vi&61680)>>4|(vi&3855)<<4,Kc[st]=((vi&65280)>>8|(vi&255)<<8)>>1;var vi,st,Js=(function(n,e,t){for(var i=n.length,r=0,s=new pn(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new pn(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new pn(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],f=o[n[r]-1]++<<u,d=f|(1<<u)-1;f<=d;++f)a[Kc[f]>>l]=c}else for(a=new pn(i),r=0;r<i;++r)n[r]&&(a[r]=Kc[o[n[r]-1]++]>>15-n[r]);return a}),pr=new Ft(288);for(st=0;st<144;++st)pr[st]=8;var st;for(st=144;st<256;++st)pr[st]=9;var st;for(st=256;st<280;++st)pr[st]=7;var st;for(st=280;st<288;++st)pr[st]=8;var st,ol=new Ft(32);for(st=0;st<32;++st)ol[st]=5;var st,Wx=Js(pr,9,0);var Xx=Js(ol,5,0);var Wf=function(n){return(n+7)/8|0},Xf=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new Ft(n.subarray(e,t))};var qx=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],An=function(n,e,t){var i=new Error(e||qx[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,An),!t)throw i;return i};var xi=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},Ys=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Jc=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(!r)return{t:Yf,l:0};if(r==1){var o=new Ft(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(w,_){return w.f-_.f}),t.push({s:-1,f:25001});var a=t[0],l=t[1],c=0,u=1,f=2;for(t[0]={s:-1,f:a.f+l.f,l:a,r:l};u!=r-1;)a=t[t[c].f<t[f].f?c++:f++],l=t[c!=u&&t[c].f<t[f].f?c++:f++],t[u++]={s:-1,f:a.f+l.f,l:a,r:l};for(var d=s[0].s,i=1;i<r;++i)s[i].s>d&&(d=s[i].s);var m=new pn(d+1),g=jc(t[u-1],m,0);if(g>e){var i=0,v=0,p=g-e,h=1<<p;for(s.sort(function(_,S){return m[S.s]-m[_.s]||_.f-S.f});i<r;++i){var M=s[i].s;if(m[M]>e)v+=h-(1<<g-m[M]),m[M]=e;else break}for(v>>=p;v>0;){var b=s[i].s;m[b]<e?v-=1<<e-m[b]++-1:++i}for(;i>=0&&v;--i){var x=s[i].s;m[x]==e&&(--m[x],++v)}g=e}return{t:new Ft(m),l:g}},jc=function(n,e,t){return n.s==-1?Math.max(jc(n.l,e,t+1),jc(n.r,e,t+1)):e[n.s]=t},Nf=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new pn(++e),i=0,r=n[0],s=1,o=function(l){t[i++]=l},a=1;a<=e;++a)if(n[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:t.subarray(0,i),n:e}},Zs=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},qf=function(n,e,t){var i=t.length,r=Wf(e+2);n[r]=i&255,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},Ff=function(n,e,t,i,r,s,o,a,l,c,u){xi(e,u++,t),++r[256];for(var f=Jc(r,15),d=f.t,m=f.l,g=Jc(s,15),v=g.t,p=g.l,h=Nf(d),M=h.c,b=h.n,x=Nf(v),w=x.c,_=x.n,S=new pn(19),A=0;A<M.length;++A)++S[M[A]&31];for(var A=0;A<w.length;++A)++S[w[A]&31];for(var y=Jc(S,7),T=y.t,I=y.l,L=19;L>4&&!T[Df[L-1]];--L);var k=c+5<<3,F=Zs(r,pr)+Zs(s,ol)+o,G=Zs(r,d)+Zs(s,v)+o+14+3*L+Zs(S,T)+2*S[16]+3*S[17]+7*S[18];if(l>=0&&k<=F&&k<=G)return qf(e,u,n.subarray(l,l+c));var z,J,W,Q;if(xi(e,u,1+(G<F)),u+=2,G<F){z=Js(d,m,0),J=d,W=Js(v,p,0),Q=v;var le=Js(T,I,0);xi(e,u,b-257),xi(e,u+5,_-1),xi(e,u+10,L-4),u+=14;for(var A=0;A<L;++A)xi(e,u+3*A,T[Df[A]]);u+=3*L;for(var ce=[M,w],Le=0;Le<2;++Le)for(var De=ce[Le],A=0;A<De.length;++A){var qe=De[A]&31;xi(e,u,le[qe]),u+=T[qe],qe>15&&(xi(e,u,De[A]>>5&127),u+=De[A]>>12)}}else z=Wx,J=pr,W=Xx,Q=ol;for(var A=0;A<a;++A){var K=i[A];if(K>255){var qe=K>>18&31;Ys(e,u,z[qe+257]),u+=J[qe+257],qe>7&&(xi(e,u,K>>23&31),u+=eh[qe]);var N=K&31;Ys(e,u,W[N]),u+=Q[N],N>3&&(Ys(e,u,K>>5&8191),u+=th[N])}else Ys(e,u,z[K]),u+=J[K]}return Ys(e,u,z[256]),u+J[256]},Yx=new Qc([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Yf=new Ft(0),Zx=function(n,e,t,i,r,s){var o=s.z||n.length,a=new Ft(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,u=(s.r||0)&7;if(e){u&&(l[0]=s.r>>3);for(var f=Yx[e-1],d=f>>13,m=f&8191,g=(1<<t)-1,v=s.p||new pn(32768),p=s.h||new pn(g+1),h=Math.ceil(t/3),M=2*h,b=function(Se){return(n[Se]^n[Se+1]<<h^n[Se+2]<<M)&g},x=new Qc(25e3),w=new pn(288),_=new pn(32),S=0,A=0,y=s.i||0,T=0,I=s.w||0,L=0;y+2<o;++y){var k=b(y),F=y&32767,G=p[k];if(v[F]=G,p[k]=F,I<=y){var z=o-y;if((S>7e3||T>24576)&&(z>423||!c)){u=Ff(n,l,0,x,w,_,A,T,L,y-L,u),T=S=A=0,L=y;for(var J=0;J<286;++J)w[J]=0;for(var J=0;J<30;++J)_[J]=0}var W=2,Q=0,le=m,ce=F-G&32767;if(z>2&&k==b(y-ce))for(var Le=Math.min(d,z)-1,De=Math.min(32767,y),qe=Math.min(258,z);ce<=De&&--le&&F!=G;){if(n[y+W]==n[y+W-ce]){for(var K=0;K<qe&&n[y+K]==n[y+K-ce];++K);if(K>W){if(W=K,Q=ce,K>Le)break;for(var N=Math.min(ce,K-2),H=0,J=0;J<N;++J){var se=y-ce+J&32767,ye=v[se],he=se-ye&32767;he>H&&(H=he,G=se)}}}F=G,G=v[F],ce+=F-G&32767}if(Q){x[T++]=268435456|$c[W]<<18|Uf[Q];var Fe=$c[W]&31,et=Uf[Q]&31;A+=eh[Fe]+th[et],++w[257+Fe],++_[et],I=y+W,++S}else x[T++]=n[y],++w[n[y]]}}for(y=Math.max(y,I);y<o;++y)x[T++]=n[y],++w[n[y]];u=Ff(n,l,c,x,w,_,A,T,L,y-L,u),c||(s.r=u&7|l[u/8|0]<<3,u-=7,s.h=p,s.p=v,s.i=y,s.w=I)}else{for(var y=s.w||0;y<o+c;y+=65535){var P=y+65535;P>=o&&(l[u/8|0]=c,P=o),u=qf(l,u+1,n.subarray(y,P))}s.i=o}return Xf(a,0,i+Wf(u)+r)},Jx=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),$x=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=Jx[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var Kx=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new Ft(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return Zx(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},jx=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Ct=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};var Qx=(function(){function n(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new Ft(98304),this.o.dictionary){var i=this.o.dictionary.subarray(-32768);this.b.set(i,32768-i.length),this.s.i=32768-i.length}}return n.prototype.p=function(e,t){this.ondata(Kx(e,this.o,0,0,this.s),t)},n.prototype.push=function(e,t){this.ondata||An(5),this.s.l&&An(4);var i=e.length+this.s.z;if(i>this.b.length){if(i>2*this.b.length-32768){var r=new Ft(i&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2)},n.prototype.flush=function(){this.ondata||An(5),this.s.l&&An(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},n})();var Of=typeof TextEncoder<"u"&&new TextEncoder,e_=typeof TextDecoder<"u"&&new TextDecoder,t_=0;try{e_.decode(Yf,{stream:!0}),t_=1}catch{}function Bf(n,e){if(e){for(var t=new Ft(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(Of)return Of.encode(n);for(var r=n.length,s=new Ft(n.length+(n.length>>1)),o=0,a=function(u){s[o++]=u},i=0;i<r;++i){if(o+5>s.length){var l=new Ft(o+8+(r-i<<1));l.set(s),s=l}var c=n.charCodeAt(i);c<128||e?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|n.charCodeAt(++i)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return Xf(s,0,o)}var n_=function(n){return n==1?3:n<6?2:n==9?1:0};var sl=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&An(9),e+=i+4}return e},kf=function(n,e,t,i,r,s,o,a){var l=i.length,c=t.extra,u=a&&a.length,f=sl(c);Ct(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(s<0&&8),n[e++]=r&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var d=new Date(t.mtime==null?Date.now():t.mtime),m=d.getFullYear()-1980;if((m<0||m>119)&&An(10),Ct(n,e,m<<25|d.getMonth()+1<<21|d.getDate()<<16|d.getHours()<<11|d.getMinutes()<<5|d.getSeconds()>>1),e+=4,s!=-1&&(Ct(n,e,t.crc),Ct(n,e+4,s<0?-s-2:s),Ct(n,e+8,t.size)),Ct(n,e+12,l),Ct(n,e+14,f),e+=16,o!=null&&(Ct(n,e,u),Ct(n,e+6,t.attrs),Ct(n,e+10,o),e+=14),n.set(i,e),e+=l,f)for(var g in c){var v=c[g],p=v.length;Ct(n,e,+g),Ct(n,e+2,p),n.set(v,e+4),e+=4+p}return u&&(n.set(a,e),e+=u),e},i_=function(n,e,t,i,r){Ct(n,e,101010256),Ct(n,e+8,t),Ct(n,e+10,t),Ct(n,e+12,i),Ct(n,e+16,r)},zf=(function(){function n(e){this.filename=e,this.c=$x(),this.size=0,this.compression=0}return n.prototype.process=function(e,t){this.ondata(null,e,t)},n.prototype.push=function(e,t){this.ondata||An(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},n})();var nh=(function(){function n(e,t){var i=this;t||(t={}),zf.call(this,e),this.d=new Qx(t,function(r,s){i.ondata(null,r,s)}),this.compression=8,this.flag=n_(t.level)}return n.prototype.process=function(e,t){try{this.d.push(e,t)}catch(i){this.ondata(i,null,t)}},n.prototype.push=function(e,t){zf.prototype.push.call(this,e,t)},n})();var Zf=(function(){function n(e){this.ondata=e,this.u=[],this.d=1}return n.prototype.add=function(e){var t=this;if(this.ondata||An(5),this.d&2)this.ondata(An(4+(this.d&1)*8,0,1),null,!1);else{var i=Bf(e.filename),r=i.length,s=e.comment,o=s&&Bf(s),a=r!=e.filename.length||o&&s.length!=o.length,l=r+sl(e.extra)+30;r>65535&&this.ondata(An(11,0,1),null,!1);var c=new Ft(l);kf(c,0,e,i,a,-1);var u=[c],f=function(){for(var p=0,h=u;p<h.length;p++){var M=h[p];t.ondata(null,M,!1)}u=[]},d=this.d;this.d=0;var m=this.u.length,g=jx(e,{f:i,u:a,o,t:function(){e.terminate&&e.terminate()},r:function(){if(f(),d){var p=t.u[m+1];p?p.r():t.d=1}d=1}}),v=0;e.ondata=function(p,h,M){if(p)t.ondata(p,h,M),t.terminate();else if(v+=h.length,u.push(h),M){var b=new Ft(16);Ct(b,0,134695760),Ct(b,4,e.crc),Ct(b,8,v),Ct(b,12,e.size),u.push(b),g.c=v,g.b=l+v+16,g.crc=e.crc,g.size=e.size,d&&g.r(),d=1}else d&&f()},this.u.push(g)}},n.prototype.end=function(){var e=this;if(this.d&2){this.ondata(An(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},n.prototype.e=function(){for(var e=0,t=0,i=0,r=0,s=this.u;r<s.length;r++){var o=s[r];i+=46+o.f.length+sl(o.extra)+(o.o?o.o.length:0)}for(var a=new Ft(i+22),l=0,c=this.u;l<c.length;l++){var o=c[l];kf(a,e,o,o.f,o.u,-o.c-2,t,o.o),e+=46+o.f.length+sl(o.extra)+(o.o?o.o.length:0),t+=o.b}i_(a,e,this.u.length,i,t),this.ondata(null,a,!0),this.d=2},n.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var i=t[e];i.t()}this.d=2},n})();var mr=["Round","Marker","Chisel","Ribbon","Taper","Pencil"],$s=["Shadeless","Shaded","Glow","Cutout"],Ks=["None","Dots","Lines","Cross","Terrazzo","Stipple"],r_=["Off","Size","Opacity","Both"],Cn={profile:"Round",color:"#202e42",width:5,opacity:100,pressure:"Size",response:100,material:"Shadeless",glow:65,pattern:"None",intensity:70,angle:0,contrast:60},ih={width:[1,100],opacity:[0,100],response:[10,200],glow:[0,100],intensity:[0,100],angle:[0,180],contrast:[0,100]};function al(n){return!n||!mr.includes(n.profile)||!$s.includes(n.material)||!Ks.includes(n.pattern)||!r_.includes(n.pressure)||typeof n.color!="string"||!/^#[0-9a-f]{6}$/i.test(n.color)?!1:Object.entries(ih).every(([e,[t,i]])=>Number.isInteger(n[e])&&n[e]>=t&&n[e]<=i)}function ll(n){return Object.fromEntries(Object.keys(Cn).map(e=>[e,n[e]]))}function cl(n,e){let t={color:n.color,p:[],brush:{...n},normal:e};return["Opacity","Both"].includes(n.pressure)&&(t.flow=[]),t}function hl(n,e,t,i){let r=n.brush,s=i>0?Math.pow(Math.min(1,i),100/r.response):null,o=s!==null&&["Size","Both"].includes(r.pressure)?.25+s*1.35:1;n.p.push(...e,t*r.width*.5*o),n.flow&&n.flow.push(s===null?1:.08+.92*s)}function Jf(n){return n.groups?n:{...n,groups:[{id:1,name:"Group 1",hidden:!1}],activeGroup:1,strokes:n.strokes.map(e=>({...e,group:1}))}}function os(n,e){return n.solo!=null?n.solo===e.id:!e.hidden}function gr(n){if(!n.groups)return n.strokes;let e=new Set(n.groups.filter(t=>os(n,t)).map(t=>t.id));return e.size===n.groups.length?n.strokes:n.strokes.filter(t=>e.has(t.group))}async function $f(n){if(!n||n.size>32*1024*1024)throw Error("Choose an image under 32 MB.");if(!["image/png","image/jpeg","image/webp"].includes(n.type))throw Error("Choose a PNG, JPEG or WebP image.");let e=await createImageBitmap(n).catch(()=>null);if(!e)throw Error("Unable to decode that image.");let t=document.createElement("canvas"),i=Math.min(1,2048/Math.max(e.width,e.height));t.width=Math.max(1,Math.round(e.width*i)),t.height=Math.max(1,Math.round(e.height*i));try{t.getContext("2d").drawImage(e,0,0,t.width,t.height)}finally{e.close()}let r=t.toDataURL("image/webp",.94);if(!r.startsWith("data:image/")||r.length>12*1024*1024)throw Error("Choose a smaller image.");return{name:n.name.trim().slice(0,80)||"Reference",data:r,opacity:70,mode:"trace",aspect:t.width/t.height}}function Kf(n,e,t,i){let r=i*Math.min(innerHeight*.61,innerWidth*.58/n.aspect);return new Qe().compose(t,e.quaternion,new O(r*n.aspect,r,1)).toArray()}function rh(n){let e=new Image;return e.src=n.data,e.decode().then(()=>{if(!e.naturalHeight||Math.max(e.naturalWidth,e.naturalHeight)>2048||Math.abs(e.naturalWidth/e.naturalHeight-n.aspect)>1e-6)throw Error("Invalid image dimensions.");return e})}function ul(n,e){let t=new Map,i=null;function r(o=[],a=-1){i=null;let l=new Set;o.forEach((c,u)=>{if(c.mode==="hidden"||c.mode==="board")return;l.add(u);let f=t.get(u);if(f&&f.data!==c.data&&s(u),!t.has(u)){let g=new $t;g.colorSpace=Jt;let v=new Oi({map:g,transparent:!0,side:Wt,depthWrite:!1,toneMapped:!1});v.forceSinglePass=!0;let p=new At(new di,v);p.matrixAutoUpdate=!1,p.renderOrder=-2;let h=new sr(new Us(p.geometry),new fi({color:1414591,transparent:!0,depthWrite:!1}));h.renderOrder=-1,p.add(h);let M=rh(c).then(b=>{t.get(u)?.mesh===p&&(g.image=b,g.needsUpdate=!0,e())}).catch(()=>{t.get(u)?.mesh===p&&(p.visible=!1)});t.set(u,{data:c.data,mesh:p,border:h,ready:M}),n.add(p)}let{mesh:d,border:m}=t.get(u);d.material.opacity=c.opacity/100,d.matrix.fromArray(c.matrix),d.updateMatrixWorld(!0),m.visible=a===u||c.mode==="trace"&&a===-1,m.material.color.setHex(a===u?1091436:1414591),c.mode==="trace"&&(i=d)});for(let c of t.keys())l.has(c)||s(c);e()}function s(o){let{mesh:a,border:l}=t.get(o);n.remove(a),a.geometry.dispose(),a.material.map.dispose(),a.material.dispose(),l.geometry.dispose(),l.material.dispose(),t.delete(o)}return{sync:r,get target(){return i},ready:()=>Promise.all([...t.values()].map(o=>o.ready))}}function jf(n,e,t,i,r,s,o){let a=d=>document.getElementById(d),l=new Qe().fromArray(n.matrix),c=a("imageAlpha");function u(d=l){a("imagePercent").textContent=c.value+"%";let m=t.slice();m[e]={...n,mode:"view",matrix:d.toArray(),opacity:+c.value},r(m,e)}a("fitImage").onclick=()=>{l.fromArray(s(n)),u()},a("pinImage").onclick=()=>f(!0,"board");function f(d,m="trace"){i.cancel(),a("editor").classList.remove("building"),a("imagePlacement").hidden=a("guideActions").hidden=!0,a("pinImage").onclick=a("fitImage").onclick=a("doneGuide").onclick=a("cancelGuide").onclick=c.oninput=null,o(d?{...n,mode:m,matrix:l.toArray().map(g=>g===0?0:g),opacity:+c.value}:null)}return a("editor").classList.add("building"),a("imagePlacement").hidden=a("guideActions").hidden=!1,a("imageTitle").textContent=n.name,c.value=n.opacity,c.oninput=()=>u(),a("doneGuide").onclick=()=>f(!0),a("cancelGuide").onclick=()=>f(!1),i.reset(),i.show("Image"),u(),{solid:!0,cancel:()=>f(!1),placement:()=>({center:new O().setFromMatrixPosition(l),preview:d=>u(l.clone().premultiply(d)),commit:d=>{l.premultiply(d),u()}})}}function s_(n,e,t,i,r,s){let o=t*t+i*i,a=1,l=0;function c(u,f){let d=u-n,m=f-e;if(!o){d*d+m*m<=s*s&&(a=0,l=1);return}let g=d*i-m*t,v=s*s*o-g*g;if(v<0)return;let p=d*t+m*i,h=Math.sqrt(v);a=Math.min(a,(p-h)/o),l=Math.max(l,(p+h)/o)}if(c(r.x,r.y),r.length){let d=function(v,p,h,M){if(Math.abs(p)<1e-10)return v>=h&&v<=M;let b=(h-v)/p,x=(M-v)/p;return u=Math.max(u,Math.min(b,x)),f=Math.min(f,Math.max(b,x)),u<=f};c(r.endX,r.endY);let u=0,f=1,m=n-r.x,g=e-r.y;d(m*r.cos+g*r.sin,t*r.cos+i*r.sin,0,r.length)&&d(g*r.cos-m*r.sin,i*r.cos-t*r.sin,-s,s)&&(a=Math.min(a,u),l=Math.max(l,f))}if(a=Math.max(0,a),l=Math.min(1,l),l>a)return[a,l]}function o_(n,e,t){if(t-e<1e-8)return!1;let i=0;for(;i<n.length&&n[i][1]<e;)i++;if(i<n.length&&n[i][0]<=e&&n[i][1]>=t)return!1;let r=i;for(;r<n.length&&n[r][0]<=t;)e=Math.min(e,n[r][0]),t=Math.max(t,n[r][1]),r++;return n.splice(i,r-i,[e,t]),!0}function a_(n,e){let t=[],{p:i,flow:r}=n;function s(a,l){if(l-a<1e-6)return;let c={...n,p:[]};r&&(c.flow=[]);function u(f){let d=Math.floor(f),m=Math.min(d+1,i.length/4-1),g=f-d;for(let v=0;v<4;v++)c.p.push(i[d*4+v]*(1-g)+i[m*4+v]*g);r&&c.flow.push(r[d]*(1-g)+r[m]*g)}u(a);for(let f=Math.floor(a)+1;f<l;f++)u(f);u(l),t.push(c)}let o=0;for(let[a,l]of e)s(o,a),o=l;return s(o,i.length/4-1),t}function Qf(n,{radius:e,vacuum:t,flat:i,near:r,far:s,shield:o}){let a=new Map,l;function c(f,d){let{x:m,y:g}=l||{x:f,y:d};l={x:f,y:d};let v=Math.hypot(f-m,d-g),p={x:m,y:g,endX:f,endY:d,length:v,cos:(f-m)/(v||1),sin:(d-g)/(v||1)},h=Math.min(m,f)-e,M=Math.max(m,f)+e,b=Math.min(g,d)-e,x=Math.max(g,d)+e,w=!1;for(let _ of n){if(_.removed||_.left>M||_.right<h||_.top>x||_.bottom<b)continue;let S=_.screen;for(let A=4;A<S.length;A+=4){let y=S[A-4],T=S[A-3],I=S[A],L=S[A+1],k=S[A-2],F=S[A+2];if(k<r||F<r||Math.min(k,F)>s)continue;let G=t?Math.max(S[A-1],S[A+3]):0;if(Math.max(y,I)+G<h||Math.min(y,I)-G>M||Math.max(T,L)+G<b||Math.min(T,L)-G>x)continue;let z=I-y,J=L-T,W=s_(y,T,z,J,p,e+G);if(!W)continue;let[Q,le]=W,ce=De=>i?De:De*k/((1-De)*F+De*k),Le=o?Math.min(512,Math.max(1,Math.ceil((le-Q)*Math.hypot(z,J)/3))):1;for(let De=0;De<Le;De++){let qe=Q+(le-Q)*De/Le,K=Q+(le-Q)*(De+1)/Le,N=(qe+K)*.5,H=k+(F-k)*ce(N);if(H>s||o?.(y+N*z,T+N*J,H))continue;if(t){_.removed=!0;break}let se=A/4-1;o_(_.cuts??=[],se+ce(qe),se+ce(K))&&(_.pieces=null,w=!0,a.set(_.stroke,_))}if(_.removed){w=!0,a.set(_.stroke,_);break}}}return w}function u(f){let d=[];for(let m of f){let g=a.get(m);if(!g)d.push(m);else if(!g.removed){g.pieces??=a_(m,g.cuts);for(let v of g.pieces)d.push(v)}}return d}return{sweep:c,result:u,get changed(){return a.size>0}}}var Kn=O,fl=["Cube","Pyramid","Sphere","Tube"];function td(n,e){return{kind:n,size:e,segments:{Cube:4,Pyramid:4,Sphere:32,Tube:24}[n],matrix:new Qe().toArray()}}function sh(n,e){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+n[s].distanceTo(n[s-1]));let i=t.at(-1);if(!(i>1e-6))throw Error("Use a longer stroke.");let r=1;return Array.from({length:e},(s,o)=>{let a=i*o/(e-1);for(;r<n.length-1&&t[r]<a;)r++;return n[r-1].clone().lerp(n[r],(a-t[r-1])/(t[r]-t[r-1]||1))})}function ed(n,e,t){let i=new Et;return i.setAttribute("position",new ct(n,3)),i.setAttribute("uv",new ct(e,2)),i.setIndex(t),i}function nd(n){let e=[],t=[],i=[],r=n[0].length;return n.forEach((s,o)=>s.forEach((a,l)=>{let c=o*r+l;e.push(a.x,a.y,a.z),t.push(l/(r-1),o/(n.length-1)),l&&o&&i.push(c-r-1,c-r,c,c-r-1,c,c-1)})),{pos:e,uv:t,ids:i}}function oh(n){if(n.pos)return ed(n.pos,n.uv,n.ids);if(n.matrix){let i=n.segments,r=n.size,s=r/2,o;switch(n.kind){case"Cube":o=new Bi(r,r,r,i,i,i);break;case"Sphere":o=new $r(s,i,Math.max(3,Math.ceil(i/2)));break;case"Tube":o=new Zr(s,s,r,i,12,!0);break;case"Pyramid":o=new Jr(s,r,i,12,!1,Math.PI/4);break}return o.applyMatrix4(new Qe().fromArray(n.matrix))}let e=new wn().fromArray(n.q);if(n.kind==="Curve"){let i=new Kn(0,0,n.h*.4).applyQuaternion(e),r=[],s=[],o=[];return n.points.forEach((a,l)=>{let c=new Kn(...a),u=l*2,f=l/(n.points.length-1);r.push(...c.clone().sub(i).toArray(),...c.add(i).toArray()),s.push(f,0,f,1),l&&o.push(u-2,u-1,u,u,u-1,u+1)}),ed(r,s,o)}return(n.kind==="Sphere"?new $r(Math.min(n.w,n.h)*.42,64,40):new di(n.w,n.h)).applyQuaternion(e).translate(...n.center)}function id(n,e){let t=[];for(let s of n){let o=[];for(let c=0;c<s.p.length;c+=4)o.push(new Kn().fromArray(s.p,c));let a=sh(o,65),l=t.at(-1);if(l){let c=f=>l.reduce((d,m,g)=>d+m.distanceToSquared(f[g]),0),u=a.slice().reverse();if(c(u)<c(a)&&a.reverse(),c(a)<1e-10)throw Error("Choose a different stroke. These rails overlap.")}t.push(a)}let i=[],r=Math.max(4,Math.min(24,Math.floor(160/(t.length-1))));for(let s=0;s<t.length-1;s++){let o=t[s],a=t[s+1],l=t[s-1]||o,c=t[s+2]||a;for(let u=0;u<r;u++){let f=u/r,d=1-f;i.push(o.map((m,g)=>{let v=a[g].clone().sub(l[g]).multiplyScalar(.5),p=c[g].clone().sub(o[g]).multiplyScalar(.5),h=m.clone().multiplyScalar(d*d*(1+2*f)).addScaledVector(a[g],f*f*(3-2*f)).addScaledVector(v,d*d*f).addScaledVector(p,-d*f*f);if(t.length===2&&g>0&&g<o.length-1){let M=Math.min(8,g,o.length-1-g),b=o[g-M].clone().lerp(a[g-M],f).add(o[g+M].clone().lerp(a[g+M],f)).multiplyScalar(.5);h.lerp(b,3*d*f)}return m.clone().lerp(a[g],f).lerp(h,e)}))}}return i.push(t.at(-1)),{kind:"Loft",...nd(i)}}function rd(n,e,t){let i,r,s;if(n.kind==="Curve"){let d=sh(n.points.map(g=>new Kn(...g)),129),m=new Kn(0,0,n.h*.4).applyQuaternion(new wn().fromArray(n.q));({pos:i,uv:r,ids:s}=nd(Array.from({length:33},(g,v)=>d.map(p=>p.clone().addScaledVector(m,v/16-1)))))}else{let d=oh(n);for(i=Array.from(d.attributes.position.array),r=Array.from(d.attributes.uv.array),s=Array.from(d.index.array),d.dispose();s.length<3600;){let v=function(p,h){let M=Math.min(p,h)*1e5+Math.max(p,h);if(m.has(M))return m.get(M);let b=i.length/3;for(let x=0;x<3;x++)i.push((i[p*3+x]+i[h*3+x])/2);for(let x=0;x<2;x++)r.push((r[p*2+x]+r[h*2+x])/2);return m.set(M,b),b},m=new Map,g=[];for(let p=0;p<s.length;p+=3){let h=s[p],M=s[p+1],b=s[p+2],x=v(h,M),w=v(M,b),_=v(b,h);g.push(h,x,_,x,M,w,_,w,b,x,w,_)}s=g}}let o=(t?new Kn(0,-1,0):new Kn(1,0,0)).applyQuaternion(e.quaternion),a=new Kn(0,0,1).applyQuaternion(e.quaternion),l=[],c=new Kn,u=1/0,f=-1/0;for(let d=0;d<i.length;d+=3){let m=c.fromArray(i,d).dot(o);u=Math.min(u,m),f=Math.max(f,m),l.push(m)}if(f-u<1e-5)throw Error("Orbit to see the surface, then try Bend again.");return{sheet:{kind:"Bend",pos:i,uv:r,ids:s},normal:a,weights:l.map(d=>(d-u)/(f-u))}}function sd(n,e,t){let i=sh(e.map(u=>new Kn(...u)),129),r=i.at(-1).clone().sub(i[0]);if(r.length()<1e-5)throw Error("Draw an open arc with distinct endpoints.");let s=n.normal.clone().cross(r).normalize(),o=i[0].clone(),a=i.map(u=>u.sub(o).dot(s)),l=n.sheet.pos.slice(),c=n.normal;return n.weights.forEach((u,f)=>{let d=u*128,m=Math.min(127,Math.floor(d)),g=(a[m]+(a[m+1]-a[m])*(d-m))*t;l[f*3]+=c.x*g,l[f*3+1]+=c.y*g,l[f*3+2]+=c.z*g}),{...n.sheet,pos:l}}var l_=`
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
   p+=radial*3.;
   direction=normalMatrix*radial;
  #endif
  vec4 world=modelMatrix*vec4(p,1.);
  #ifdef SHADOW
   float drop=max(0.,world.y+1.38);
   world.xz+=vec2(.45,-.32)*drop;
   world.y=-1.38;
  #endif
  vec4 eye=viewMatrix*world;
  gl_Position=projectionMatrix*eye;
  #ifdef CUTOUT
   // Keep the silhouette fixed but let a flat nib cut through a tube on the same guide.
   eye.z=min(-.011,eye.z+length(radial)*1.5);
   vec4 nearFace=projectionMatrix*eye;
   gl_Position.z=nearFace.z/nearFace.w*gl_Position.w;
  #endif
 }`,c_=`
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
   c=vec3(.035,.07,.12);a*=.16;
  #elif defined(HALO)
   // Fade the expanded silhouette continuously instead of stacking hard shells.
   float facing=abs(normalize(direction).z);
   a*=params.w*pow(facing,10.)*.92;
   c=mix(c,vec3(1.),smoothstep(.96,1.,facing)*.6);
  #else
   float mode=style.y;
   if(mode>.5&&mode<1.5){
    vec3 n=normalize(direction);
    float diffuse=max(0.,dot(n,normalize(vec3(-.45,1.,.32))));
    c=c*(.31+.75*diffuse)+vec3(.12)*pow(diffuse,18.);
   }
   if(mode>1.5&&mode<2.5)c=mix(c,vec3(1.),.5*params.w);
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
  gl_FragColor=vec4(c,a);
  #include <colorspace_fragment>
 }`;function js(n={},e={}){return new Kt({vertexShader:l_,fragmentShader:c_,vertexColors:!0,defines:n,transparent:!0,depthWrite:!1,side:Bn,...e})}var _i=[js({},{transparent:!1,depthWrite:!0,side:Wt}),js(),js({SHADOW:1}),js({HALO:1}),js({CUTOUT:1},{blending:aa,blendSrc:la,blendDst:zr})];var mn=O,Rn=new ki,od=new Fs,h_=new mn(0,1,0),en=document.querySelector("#stage"),u_=document.querySelector("#axis"),pl=ul(Rn,In),to=pl.sync,Pt;try{Pt=new il({canvas:en,alpha:!0,antialias:!0})}catch(n){throw document.querySelector("#toast").textContent="WebGL 2 is unavailable. Try Chrome with hardware acceleration enabled.",n}var{instance:{exports:ad}}=await WebAssembly.instantiate(await(await fetch("./tubes.wasm")).arrayBuffer(),{env:{abort(){throw Error("Geometry error")}}}),ah=65536,vr=8;function uh(n,e,t,i,r,s){let o=t.length/4,a=ah+t.length*4,l=ad.memory,c=a+o*s*12-l.buffer.byteLength;c>0&&l.grow(Math.ceil(c/65536)),new Float32Array(l.buffer,ah,t.length).set(t),ad.tube(ah,a,o,s,i,...r),n.set(new Float32Array(l.buffer,a,o*s*3),e)}function fh(n,e,t,i,r){for(let s=0;s<i;s++)for(let o=0;o<r;o++,t++){if(s<i-1){let a=o===r-1?t-o:t+1;n[e++]=t,n[e++]=a,n[e++]=t+r,n[e++]=a,n[e++]=a+r,n[e++]=t+r}(s===0||s===i-1)&&o>0&&o<r-1&&(n[e++]=t-o,n[e++]=s?t:t+1,n[e++]=s?t+1:t)}return e}function ml(n){let e=0;for(let g of n)e+=g.p.length/4;let t=new Float32Array(e*vr*3),i=new Float32Array(t.length),r=new Uint32Array(e*vr*6),s=new Float32Array(t.length),o=new Float32Array(e*vr*4),a=new Uint8Array(o.length),l=_i.map(()=>[]),c=0,u=0;for(let{p:g,color:v,brush:p=Cn,normal:h=[0,0,1],flow:M}of n){let b=u,x=mr.indexOf(p.profile),w=$s.indexOf(p.material),_=Ks.indexOf(p.pattern),S=g.length/4;uh(t,c*3,g,x,h,vr),u=fh(r,u,c,S,vr);let A=new He(v);for(let T=0;T<S;T++)for(let I=0;I<vr;I++){if(A.toArray(i,c*3),w===3)s[3*c]=g[4*T+3];else for(let L=0;L<3;L++)s[3*c+L]=t[3*c+L]-g[4*T+L];o[4*c]=p.opacity*.01*(M?.[T]??1),o[4*c+1]=w,o[4*c+2]=_,o[4*c+3]=p.intensity*.01,a[4*c]=Math.round(p.angle*255/180),a[4*c+1]=Math.round(p.contrast*2.55),a[4*c+2]=x===5?255:0,a[4*c+3]=Math.round(p.glow*2.55),c++}let y=r.subarray(b,u);l[w===3?4:p.opacity<100||M||x===5?1:0].push(y),w===1&&l[2].push(y),w===2&&p.glow&&l[3].push(y)}let f=new Et;f.setAttribute("position",new mt(t,3)),f.setAttribute("color",new mt(i,3)),f.setAttribute("radial",new mt(s,3)),f.setAttribute("surface",new mt(o,4)),f.setAttribute("detail",new mt(a,4,!0));let d=new Uint32Array(l.reduce((g,v)=>v.reduce((p,h)=>p+h.length,g),0)),m=0;for(let g of[0,2,1,3,4]){let v=m;for(let p of l[g])d.set(p,m),m+=p.length;m>v&&f.addGroup(v,m-v,g)}return f.setIndex(new mt(d,1)),f}var xr,ld,Qt,an,dl;function ud(n){let e=new He(n.color),t=.19+.81*(.25*e.r+.65*e.g+.1*e.b);return new He(.012*t,.91*t,.47*t)}var as=new Bs(new Tn,1085802);as.material.transparent=!0;as.material.opacity=.6;as.material.fog=!1;function ch(n,e){if(n&&(Rn.remove(n),n.geometry.dispose()),!e.length)return;let t=new At(ml(e),_i);return Rn.add(t),t}function Si(n,e){dl=null,an&&an.remove(as);let t=e?.size>0;xr=ch(xr,t?n.filter(i=>!e.has(i)):n),an=ch(an,t?[...e].map(i=>({...i,color:ud(i),brush:{...Cn,profile:i.brush?.profile||"Round"},flow:null})):[]),an&&(an.geometry.computeBoundingBox(),as.box.copy(an.geometry.boundingBox),an.add(as),an.matrixAutoUpdate=!1,an.renderOrder=1),In()}function fd(n,e){if(dl!==n&&(Si(n),dl=n),!xr)return;let t=xr.geometry.attributes.color,i=0;for(let r of n){let s=e.has(r)?ud(r):new He(r.color),o=i+r.p.length/4*vr;for(;i<o;i++)t.setXYZ(i,s.r,s.g,s.b)}t.needsUpdate=!0,In()}function dh(n){an&&(an.matrix.copy(n),an.matrixWorldNeedsUpdate=!0,In())}function _r(){return St}function no(n){ld=ch(ld,n),In()}var yi=new Os(80,100,8559533,10071226);yi.renderOrder=-3;yi.position.y=-1.38;yi.material.transparent=!0;yi.material.opacity=.29;yi.material.depthWrite=!1;Rn.add(yi);Rn.fog=new Rs(15397109,.05);function dd(){return yi.visible=!yi.visible,In(),yi.visible}var cd=new Hi(-1,1,1,-1,.01,500),hh=new kt(36,1,.01,500),St=hh,lh=!1,Je={yaw:0,pitch:0,d:10,target:new mn,flat:!1};function gl(n=!1){Object.assign(Je,{yaw:n?.79:0,pitch:n?.35:0,d:Math.max(9.4,8.9*innerHeight/innerWidth),target:new mn,flat:!1}),Mi()}function ph(n){n&&(Object.assign(Je,n,{target:new mn().fromArray(n.target)}),Mi())}function ls(){return{...Je,target:Je.target.toArray()}}function pd(n,e){let t=new ki,i=new At(ml(e),_i),r=new Hi(-3,3,.78,-.78,.01,20);r.position.z=5,t.add(i);let s=n.getContext("2d"),o=Math.min(en.width/n.width,en.height/n.height,1),a=Math.floor(n.width*o),l=Math.floor(n.height*o),c=Pt.getPixelRatio();try{Pt.setViewport(0,0,a/c,l/c),Pt.render(t,r),s.clearRect(0,0,n.width,n.height),s.drawImage(en,0,en.height-l,a,l,0,0,n.width,n.height)}finally{i.geometry.dispose(),Pt.setViewport(0,0,innerWidth,innerHeight),Pt.render(Rn,St)}}async function md(n){let e=new ki,t=ul(e,()=>{});t.sync(n.images,-2),await t.ready();let{yaw:i,pitch:r,d:s,target:o,flat:a}=n.camera,l=s*Math.tan(Math.PI/10),c=1.5,u=a?new Hi(-l*c,l*c,l,-l,.01,500):new kt(36,c,.01,500),f=new mn().fromArray(o);u.position.setFromSphericalCoords(s,Math.PI/2-r,i).add(f),u.lookAt(f);let d=new At(ml(gr(n)),_i);e.add(d);let m=document.createElement("canvas");m.width=480,m.height=320;let g=m.getContext("2d"),v=Math.min(en.width/480,en.height/320,1),p=Math.floor(480*v),h=Math.floor(320*v),M=Pt.getPixelRatio();try{return Pt.setViewport(0,0,p/M,h/M),Pt.render(e,u),g.drawImage(en,0,en.height-h,p,h,0,0,480,320),m.toDataURL("image/webp",.9)}finally{Pt.setViewport(0,0,innerWidth,innerHeight),d.geometry.dispose(),t.sync(),In()}}function mh(){Math.abs(Je.pitch)>.84?(Je.pitch=Math.sign(Je.pitch)*(Math.PI/2-1e-4),Je.yaw=0):(Je.pitch=0,Je.yaw=Math.round(Je.yaw/(Math.PI/2))*Math.PI/2),Je.flat=!0,Mi()}function gh(n,e){Je.yaw-=n*.006,Je.pitch=Jn.clamp(Je.pitch+e*.006,-1.5707,1.5707),Mi()}function f_(){let n=u_.getContext("2d");n.clearRect(0,0,180,180);let e=St.quaternion.clone().invert(),i=[new mn(1,0,0),h_.clone(),new mn(0,0,1)].flatMap((r,s)=>[1,-1].map(o=>({v:r.clone().multiplyScalar(o).applyQuaternion(e),s:o,i:s})));for(let{v:r,s,i:o}of i.sort((a,l)=>a.v.z-l.v.z)){let a=90+r.x*64,l=90-r.y*64;n.globalAlpha=s>0?1:.45,n.strokeStyle=n.fillStyle=["#e95b4b","#24a77a","#3887dc"][o],n.lineWidth=4,n.beginPath(),n.moveTo(90,90),n.lineTo(a,l),n.stroke(),n.beginPath(),n.arc(a,l,s>0?18:8,0,7),n.fill(),s>0&&(n.fillStyle="white",n.font="bold 21px Arial",n.textAlign="center",n.fillText("XYZ"[o],a,l+7))}}function Mi(){let n=innerWidth/innerHeight,e=Je.d*Math.tan(Math.PI/10);St=Je.flat?cd:hh,Object.assign(cd,{left:-e*n,right:e*n,top:e,bottom:-e}),hh.aspect=n,St.position.setFromSphericalCoords(Je.d,Math.PI/2-Je.pitch,Je.yaw).add(Je.target),St.lookAt(Je.target),St.updateProjectionMatrix(),St.updateMatrixWorld(),document.querySelector("#lens").textContent=Je.flat?"Orthographic":"Perspective",document.querySelector("#projection").classList.toggle("on",Je.flat),f_(),In()}function In(){lh||(lh=!0,requestAnimationFrame(()=>{lh=!1,Pt.render(Rn,St)}))}function gd(){Pt.setPixelRatio(Math.min(2,devicePixelRatio)),Pt.setSize(innerWidth,innerHeight,!1),Mi()}window.addEventListener("resize",gd);gd();function vd(n,e){return od.setFromCamera({x:n/innerWidth*2-1,y:1-e/innerHeight*2},St),od}function eo(n,e){return vd(n,e).ray.intersectPlane(new Sn().setFromNormalAndCoplanarPoint(St.getWorldDirection(new mn),Je.target),new mn)}function vl(n,e,t,i,r){let s=eo(n,e);Je.d=Jn.clamp(Je.d*r,.45,100),Mi(),Je.target.add(s.sub(eo(t,i))),Mi()}function xl(n,e){let t=pl.target||Qt;return t?vd(n,e).intersectObject(t,!1)[0]?.point:eo(n,e)}function tn(){return 2*Je.d*Math.tan(Math.PI/10)/innerHeight}function xd(n,e){let t=new mn,i=tn();return n.map(r=>{let{p:s}=r,o=new Float64Array(s.length),a=1/0,l=1/0,c=-1/0,u=-1/0;for(let f=0;f<s.length;f+=4){t.fromArray(s,f).applyMatrix4(St.matrixWorldInverse);let d=-t.z,m=e+s[f+3]/i*(Je.flat?1:Je.d/Math.max(.01,d));t.applyMatrix4(St.projectionMatrix);let g=(t.x+1)*innerWidth/2,v=(1-t.y)*innerHeight/2;o[f]=g,o[f+1]=v,o[f+2]=d,o[f+3]=m,a=Math.min(a,g-m),c=Math.max(c,g+m),l=Math.min(l,v-m),u=Math.max(u,v+m)}return{stroke:r,screen:o,left:a,right:c,top:l,bottom:u}})}function _l(n,e=!1){let t=xd(n,8),i=tn();return(r,s)=>{let o,a=1/0,l=1/0;for(let{stroke:c,screen:u,left:f,right:d,top:m,bottom:g}of t)if(!(r<f||r>d||s<m||s>g))for(let v=4;v<u.length;v+=4){let p=u[v-4],h=u[v-3],M=u[v]-p,b=u[v+1]-h,x=Jn.clamp(((r-p)*M+(s-h)*b)/(M*M+b*b||1),0,1),w=p+M*x,_=h+b*x,S=Jn.lerp(u[v-2],u[v+2],x),A=Math.hypot(w-r,_-s)-Jn.lerp(u[v-1],u[v+3],x);if(!(S<St.near||S>St.far||A>0||A>a+.1||Math.abs(A-a)<.1&&S>l)){if((Qt||pl.target)&&!e){let y=xl(w,_);if(y&&-y.applyMatrix4(St.matrixWorldInverse).z+i*2<S)continue}o=c,a=A,l=S}}return o}}function _d(n,e,t){let i=tn()*2,r=Qt||pl.target?(s,o,a)=>{let l=xl(s,o);return l&&-l.applyMatrix4(St.matrixWorldInverse).z+i<a}:null;return Qf(xd(n,0),{radius:e,vacuum:t,shield:r,flat:Je.flat,near:St.near,far:St.far})}function yl(n,e){return{kind:n,center:Je.target.toArray(),q:St.quaternion.toArray(),w:tn()*innerWidth*.76,h:tn()*innerHeight*.72,points:e}}function yd(){return Qt.geometry.computeBoundingBox(),Qt.geometry.boundingBox.getCenter(new mn)}function Md(n){Qt.matrixAutoUpdate=!1,Qt.matrix.copy(n),Qt.matrixWorldNeedsUpdate=!0,In()}function bi(n,e=null){if(Qt&&(Rn.remove(Qt),Qt.traverse(a=>{a.geometry.dispose(),a.material.dispose()}),Qt=null),In(),!n)return;let t=oh(n),i=e||Array.from({length:t.attributes.position.count},()=>1);t.setAttribute("progress",new ct(i,1));let r=n.matrix?n.segments:n.kind==="Sphere"?24:n.kind==="Plane"?Math.max(4,Math.round(12*n.w/n.h)):12,s=n.kind==="Cube"?n.segments:12,o=new Kt({transparent:!0,side:Wt,depthWrite:!1,uniforms:{scale:{value:new it(r,s)}},vertexShader:"attribute float progress;varying float start;varying vec2 v;void main(){start=progress;v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float start;varying vec2 v;uniform vec2 scale;
 void main(){vec2 t=v*scale; vec2 grid=abs(fract(t-.5)-.5)/max(fwidth(t),vec2(.0001));
 float l=1.-smoothstep(.0,1.,min(grid.x,grid.y));
 vec2 e=min(v,1.-v)/max(fwidth(v),vec2(.00001));
 float edge=1.-smoothstep(.4,1.8,min(e.x,e.y));
 gl_FragColor=start<max(.012,2.*fwidth(start))?vec4(1.,.38,.05,.97):vec4(.15,.61,.8,.085+.19*l+.45*edge);}`});Qt=new At(t,o),Qt.updateMatrixWorld(),Rn.add(Qt)}var hd,Qs=new ci;for(let n=0;n<3;n++){let e=new mn().setComponent(n,1);Qs.add(new ks(e,new mn,1,[15293259,2402170,3704796][n]))}function Sd(n){clearTimeout(hd),Qs.children.forEach((e,t)=>{e.visible=!!(n&1<<t)}),Qs.scale.setScalar(tn()*135),Rn.add(Qs),In(),hd=setTimeout(()=>{Rn.remove(Qs),In()},1200)}function bd(n){let e=St.clone(),t=innerWidth/innerHeight,i=new ki,r=ul(i,()=>{}),o=xr&&!an&&!dl?xr.geometry:ml(gr(n)),a=new At(o,_i),l=_i.slice();for(let m of[2,3])l[m]=_i[m].clone(),l[m].visible=!1;i.add(a);let c=(n.images||[]).filter(m=>m.mode==="trace"||m.mode==="view"),u=!1,f=!1;async function d(m,{background:g,color:v,include:p},h){let M=p&&c.length>0;if(M!==u&&(r.sync(M?c:[],-2),u=M),M&&await r.ready(),f)return;a.material=g==="transparent"?l:_i;let{width:b,height:x}=m,w=m.getContext("2d");if(!w)throw Error("Canvas unavailable. Choose a lower resolution.");let _=Math.max(b,x*t),S=_/t,A=(_-b)/2,y=(S-x)/2;if(w.clearRect(0,0,b,x),g==="studio"){w.save(),w.translate(_*.48-A,S*.38-y),w.scale(_*.52*Math.SQRT2,S*.62*Math.SQRT2);let F=w.createRadialGradient(0,0,0,0,0,1);F.addColorStop(0,"#fbfcfd"),F.addColorStop(.68,"#edf2f5"),F.addColorStop(1,"#e0e8ef"),w.fillStyle=F,w.fillRect(-2,-2,4,4),w.restore()}else g==="solid"&&(w.fillStyle=v,w.fillRect(0,0,b,x));let T=Math.min(en.width,1536),I=Math.min(en.height,1536);if(!T||!I)throw Error("Reopen the drawing and try again.");let L=Math.ceil(b/T)*Math.ceil(x/I),k=0;for(let F=0;F<x;F+=I)for(let G=0;G<b;G+=T){let z=Math.min(T,b-G),J=Math.min(I,x-F),W=Pt.getPixelRatio();if(en.width<z||en.height<J||Pt.getContext().isContextLost())throw Error("Display changed. Reopen Export image and try again.");e.setViewOffset(_,S,A+G,y+F,z,J);let Q=Pt.getViewport(new gt);try{Pt.setViewport(0,0,z/W,J/W),Pt.render(i,e),w.drawImage(en,0,en.height-J,z,J,G,F,z,J)}finally{Pt.setViewport(Q),Pt.render(Rn,St)}h&&++k<L&&await h(k/L)}}return{draw:d,aspect:t,hasInk:o.index.count>0,planes:c.length,flat:e.isOrthographicCamera,dispose(){f=!0,r.sync(),xr?.geometry!==o&&o.dispose(),l[2].dispose(),l[3].dispose()}}}function Ed(n,e,t){let i=new Map(n.groups.map(a=>[a.id,{name:a.name,parts:new Map}])),r=0,s=0,o=0;for(let a of gr(n)){let l=a.brush||Cn;if(!l.opacity||a.flow?.every(g=>!g))continue;if(l.material==="Cutout"&&!t){o++;continue}let c=i.get(a.group),u=[l.material,a.color,l.opacity,l.material==="Glow"?l.glow:0,!!a.flow].join("_");c.parts.has(u)||c.parts.set(u,[]);let f=c.parts.get(u),d=f.at(-1),m=a.p.length/4*e;(!d||d.vertices+m>64e3)&&(d={lines:[],vertices:0,brush:l,color:a.color},f.push(d)),d.lines.push(a),d.vertices+=m,r++,s+=m}return{groups:[...i.values()].filter(a=>a.parts.size),sides:e,strokes:r,skipped:o,vertices:s,triangles:2*s-4*r}}function d_(n,e,t){let{lines:i,vertices:r}=n,s=new Float32Array(r*3),o=t?new Float32Array(r*4):null,a=new(r>65535?Uint32Array:Uint16Array)((2*r-4*i.length)*3),l=0,c=0;for(let d of i){let m=d.brush||Cn,g=d.p.length/4;if(uh(s,3*l,d.p,mr.indexOf(m.profile),d.normal||[0,0,1],e),c=fh(a,c,l,g,e),o){let v=new He(d.color);for(let p=0;p<g;p++)for(let h=0;h<e;h++,l++)v.toArray(o,4*l),o[4*l+3]=d.flow?.[p]??1}else l+=g*e}let u=new Et;u.setAttribute("position",new mt(s,3)),u.setIndex(new mt(a,1)),u.computeVertexNormals();let f=u.attributes.normal.array;for(let d=0;d<f.length;d+=3)!f[d]&&!f[d+1]&&!f[d+2]&&(f[d+1]=1);return u.computeBoundingBox(),{pos:s,colors:o,normals:f,indices:a,bounds:u.boundingBox}}var vh=n=>new TextEncoder().encode(n),Td=n=>new He(n).convertLinearToSRGB().toArray().map(e=>+e.toFixed(7)).join(" ");function Ad(n){let{brush:e,color:t}=n;return{name:e.material+"_"+t.slice(1),lit:e.material==="Shaded",glow:e.material==="Glow"?e.glow/100:0,alpha:e.opacity/100}}function p_(){let n={asset:{version:"2.0",generator:"Arcline"},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[]},e=[],t=new Map,i=0,r;function s(a,l,c,u){let f=l==="SCALAR"?34963:34962,d=n.bufferViews.push({buffer:0,byteOffset:i,byteLength:a.byteLength,target:f})-1,m=a instanceof Float32Array?5126:a instanceof Uint16Array?5123:5125;e.push(new Blob([a])),i+=a.byteLength;let g=(4-i%4)%4;g&&(e.push(new Uint8Array(g)),i+=g);let v={bufferView:d,componentType:m,count:a.length/c,type:l};return u&&(v.min=u.min.toArray(),v.max=u.max.toArray()),n.accessors.push(v)-1}function o(a){let{name:l,lit:c,alpha:u,glow:f}=Ad(a),d=u<1||!!a.lines[0].flow,m=[l,u,f,d].join("_");if(t.has(m))return t.get(m);let g={name:l,pbrMetallicRoughness:{baseColorFactor:[1,1,1,u],metallicFactor:0,roughnessFactor:.78}};d&&(g.alphaMode="BLEND"),a.brush.material==="Glow"?g.emissiveFactor=new He(a.color).multiplyScalar(f).toArray():c||(g.extensions={KHR_materials_unlit:{}},n.extensionsUsed=["KHR_materials_unlit"]);let v=n.materials.push(g)-1;return t.set(m,v),v}return{group(a){r=[];let l=n.meshes.push({name:a,primitives:r})-1;n.scenes[0].nodes.push(n.nodes.push({name:a,mesh:l})-1)},add(a,{pos:l,normals:c,colors:u,indices:f,bounds:d}){let m={POSITION:s(l,"VEC3",3,d),NORMAL:s(c,"VEC3",3),COLOR_0:s(u,"VEC4",4)};r.push({attributes:m,indices:s(f,"SCALAR",1),material:o(a)})},end(){n.buffers=[{byteLength:i}];let a=vh(JSON.stringify(n)),l=new Uint8Array((4-a.length%4)%4).fill(32),c=a.length+l.length,u=new Uint32Array([1179937895,2,28+c+i,c,1313821514]);return new Blob([u,a,l,new Uint32Array([i,5130562]),...e],{type:"model/gltf-binary"})}}}function m_(n){let e=[],t=new Map,i=1,r=`# Arcline, Y up
`,s="",o,a=0,l=n?new Zf((d,m)=>{d?o=d:e.push(m)}):null,c=n?new nh("model.obj",{level:1}):null;n&&(l.add(c),r+=`mtllib model.mtl
`);function u(d=!1){if(n?c.push(vh(r),d):e.push(new Blob([r])),r="",o)throw o}function f(d,m){let{name:g,lit:v,alpha:p,glow:h}=Ad(d),M=p*(m.flow?m.flow.reduce((x,w)=>x+w,0)/m.flow.length:1),b=[g,M,h].join("_");if(!t.has(b)){let x=g+"_"+(t.size+1);t.set(b,x),s+="newmtl "+x+`
Kd `+Td(m.color)+`
d `+M+`
illum `+(v?2:0)+`
`,v&&(s+=`Ks 0.12 0.12 0.12
Ns 18
`),h&&(s+="Ke "+new He(m.color).multiplyScalar(h).convertLinearToSRGB().toArray().join(" ")+`
`),s+=`
`}return t.get(b)}return{group(d){r+="o "+ ++a+"_"+d.replace(/[^\p{L}\p{N}_.-]/gu,"_")+`
`},add(d,{pos:m,normals:g,indices:v},p){let h=n?"":" "+Td(d.color);for(let x=0;x<m.length;x+=3)r+="v "+m[x]+" "+m[x+1]+" "+m[x+2]+h+`
`,r+="vn "+g[x]+" "+g[x+1]+" "+g[x+2]+`
`,r.length>262144&&u();let M=0,b;for(let x of d.lines){let w=M+(x.p.length/4*p*2-4)*3;if(n){let _=f(d,x);_!==b&&(r+="usemtl "+_+`
`),b=_}for(let _=M;_<w;_+=3){let S=i+v[_],A=i+v[_+1],y=i+v[_+2];r+="f "+S+"//"+S+" "+A+"//"+A+" "+y+"//"+y+`
`,r.length>262144&&u()}M=w}i+=m.length/3},end(){if(u(!0),n){let d=new nh("model.mtl",{level:1});if(l.add(d),d.push(vh(s),!0),l.end(),o)throw o}return new Blob(e,{type:n?"application/zip":"model/obj"})}}}async function Cd(n,e,t){let i=e==="glb",r=i?p_():m_(e==="zip"),s=0,o=performance.now();for(let a of n.groups){r.group(a.name);for(let l of a.parts.values())for(let c of l)r.add(c,d_(c,n.sides,i),n.sides),s+=c.vertices,performance.now()-o>40&&(await t(s/n.vertices),o=performance.now())}return r.end()}var bt=n=>document.getElementById(n),Rd=()=>new Promise(n=>requestAnimationFrame(n));function Id(n,e){return n>=1?[e,Math.max(1,Math.round(e/n))]:[Math.max(1,Math.round(e*n)),e]}function xh(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=(e.replace(/[^\p{L}\p{N} _()-]/gu,"-").trim()||"Arcline")+"."+t,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}function Pd(n,e,t){let i=bt("imageExport"),r=bt("exportSettings"),s=bt("saveImage"),o=bt("exportPreview"),a=bt("exportStatus"),l=bt("exportSize"),c=bt("exportFormat"),u=bt("exportBackground"),f=bt("exportPlanes"),d=bt("exportRatio"),m=bt("exportCustom");if(i.open)return;let g;try{g=bd(n)}catch{t("Unable to prepare image. Try hiding some groups.");return}let v=0,p=!1,h=!1,M,b=Math.min(4096,Math.max(bt("stage").width,bt("stage").height));bt("exportCamera").textContent=g.flat?"Orthographic":"Perspective",bt("planeRow").hidden=!g.planes,f.checked=!1,d.value="view",r.disabled=!1;function x(_,S=!1){a.textContent=_,a.classList.toggle("error",S)}async function w(){if(p||h)return;let _=++v;s.disabled=!0;let S=c.value==="png";u.querySelector("[value=transparent]").disabled=!S,!S&&u.value==="transparent"&&(u.value="solid"),s.textContent=S?"Download PNG":"Download JPEG",bt("solidRow").hidden=u.value!=="solid",bt("customRow").hidden=l.value!=="custom";let A=l.value==="custom"?+m.value:l.value==="screen"?b:+l.value;if(!Number.isInteger(A)||A<64||A>4096){bt("exportPixels").textContent="\u2014",x("Choose a whole number from 64 to 4096.",!0);return}let[y,T]=d.value.split(":").map(Number),I=d.value==="view"?g.aspect:y/T,[L,k]=Id(I,A);if(bt("exportPixels").textContent=L+" \xD7 "+k+" px",bt("exportHint").textContent=(d.value==="view"?"Full camera view. ":"Centered crop. ")+(u.value==="transparent"?"Checkerboard indicates transparency. Glow halos and floor shadows are off.":"Guides, grid and editor controls are omitted."),M={width:L,height:k,background:u.value,color:bt("exportColor").value,include:f.checked,format:c.value},x("Preparing preview\u2026"),await Rd(),h||v!==_)return;let[F,G]=Id(I,640);o.width=F,o.height=G;try{if(await g.draw(o,M),h||v!==_)return;x(f.checked?"Includes visible reference planes.":g.hasInk?"":"No visible strokes to export."),s.disabled=!1}catch(z){!h&&v===_&&x(z.message,!0)}}r.oninput=w,bt("closeExport").onclick=()=>i.close(),i.onclose=()=>{h=!0,v++,g.dispose(),r.oninput=s.onclick=i.onclose=null},s.onclick=async()=>{if(p||s.disabled)return;p=!0,r.disabled=s.disabled=!0;let _=document.createElement("canvas");_.width=M.width,_.height=M.height;let S=async A=>{if(x("Rendering "+Math.round(100*A)+"%"),await Rd(),h||!i.open)throw Error("Cancelled")};try{await S(0),await g.draw(_,M,S),x("Encoding image\u2026");let A="image/"+M.format,y=await new Promise(T=>_.toBlob(T,A,.95));if(h||!i.open)return;if(!y||y.type!==A)throw Error("Image too large for this device. Choose a lower resolution.");xh(y,e,M.format==="jpeg"?"jpg":"png"),i.close(),t("Download requested \xB7 "+_.width+" \xD7 "+_.height+" px")}catch(A){h||x(A.message,!0)}finally{_.width=_.height=1,h||(p=!1,r.disabled=s.disabled=!1)}},i.showModal(),w()}var Pn=n=>document.getElementById(n),g_={glb:"One file with vertex colors, pressure opacity and unlit, shaded or emissive materials.",zip:"Extract both files together and open model.obj beside model.mtl. Pressure opacity is averaged per stroke.",obj:"One OBJ with RGB vertices. Requires a viewer with vertex color support. Choose ZIP for materials and opacity."};function Ld(n,e,t){let i=Pn("modelExport"),r=Pn("modelSettings"),s=Pn("saveModel"),o=Pn("modelFormat"),a=Pn("modelDetail"),l=Pn("modelCutters"),c=Pn("modelStatus"),u,f=!1;l.checked=!1,r.disabled=!1;function d(v,p=!1){c.textContent=v,c.classList.toggle("error",p)}function m(){u=Ed(n,+a.value,l.checked);let{strokes:v,groups:p,triangles:h,vertices:M,skipped:b}=u;Pn("modelGroups").textContent=p.length+" visible "+(p.length===1?"group":"groups")+" \xB7 "+v+" "+(v===1?"stroke":"strokes"),Pn("modelCount").textContent=M.toLocaleString()+" vertices \xB7 "+h.toLocaleString()+" triangles",Pn("modelHint").textContent=g_[o.value],Pn("cutterRow").hidden=!l.checked&&!b,s.textContent="Download "+o.value.toUpperCase(),s.disabled=!v,v?M>5e5?d("Large model. Try Light detail or Solo on tablets."):d(b?b+" Cutout skipped":"Y up \xB7 World scale"):d("No exportable strokes visible.",!0)}r.oninput=m,Pn("closeModel").onclick=()=>i.close(),i.onclose=()=>{f=!0,r.oninput=s.onclick=i.onclose=null};async function g(v){if(d("Building "+Math.round(100*v)+"%"),await new Promise(p=>requestAnimationFrame(p)),f||!i.open)throw Error("Cancelled")}s.onclick=async()=>{if(s.disabled)return;let v=o.value;r.disabled=s.disabled=!0;try{await g(0);let p=await Cd(u,v,g);await g(1),xh(p,e,v),i.close(),t(v==="zip"?"Extract model.obj and model.mtl together":"Download requested \xB7 "+v.toUpperCase())}catch(p){if(f)return;console.error(p),d("Export failed. Try Light detail or fewer groups.",!0),r.disabled=s.disabled=!1}},m(),i.showModal()}var zn=n=>document.getElementById(n);function Dd(n,e,t){let i=zn("board"),r=zn("boardFrame"),s=zn("boardPhoto"),o=zn("boardAlpha"),a=zn("boardPick"),l=new Map,c,u,f=!1,d=!1,m=1,g=0,v=0,p;function h(S,A,y){return Math.max(A,Math.min(S,y))}function M(){i.hidden||(i.style.left=h(i.offsetLeft,4,innerWidth-i.offsetWidth-4)+"px",i.style.top=h(i.offsetTop,4,innerHeight-i.offsetHeight-4)+"px")}function b(){let S=r.clientWidth*m*.5,A=r.clientHeight*m*.5;g=h(g,-S,S),v=h(v,-A,A),s.style.transform="translate("+g+"px,"+v+"px) scale("+m+")"}function x(S){d=S,a.classList.toggle("on",S)}function w(S){f=S,zn("lockBoard").textContent=S?"Unlock":"Lock";for(let A of["gripBoard","boardResize","boardPick","boardAlpha","boardPlace","hideBoard"])zn(A).disabled=S;x(!1),l.clear()}zn("lockBoard").onclick=()=>w(!f),zn("hideBoard").onclick=()=>n("hidden",c),zn("boardPlace").onclick=()=>n("place",c),o.oninput=()=>{s.style.opacity=o.value/100},o.onchange=()=>n("opacity",c,+o.value),a.onclick=()=>x(!d);for(let S of["gripBoard","boardResize"]){let A=zn(S);A.onpointerdown=y=>{if(f)return;A.setPointerCapture(y.pointerId);let T=i.offsetLeft,I=i.offsetTop,L=i.offsetWidth,k=i.offsetHeight;A.onpointermove=F=>{if(!A.hasPointerCapture(F.pointerId))return;let G=F.clientX-y.clientX,z=F.clientY-y.clientY;S==="gripBoard"?(i.style.left=T+G+"px",i.style.top=I+z+"px"):(i.style.width=h(L+G,236,innerWidth-T-4)+"px",i.style.height=h(k+z,230,innerHeight-I-4)+"px",b()),M()}}}function _(){let[S,A]=l.values();return S?A?{x:(S.x+A.x)/2,y:(S.y+A.y)/2,len:Math.max(1,Math.hypot(S.x-A.x,S.y-A.y))}:S:null}return r.onpointerdown=S=>{if(!f){if(d){let A=s.getBoundingClientRect(),y=Math.min(A.width/s.naturalWidth,A.height/s.naturalHeight),T=Math.floor((S.clientX-A.left-A.width/2)/y+s.naturalWidth/2),I=Math.floor((S.clientY-A.top-A.height/2)/y+s.naturalHeight/2);if(!(T>=0&&T<s.naturalWidth&&I>=0&&I<s.naturalHeight))return;let L=document.createElement("canvas").getContext("2d");L.drawImage(s,T,I,1,1,0,0,1,1);let k=L.getImageData(0,0,1,1).data.slice(0,3),F="#"+Array.from(k,G=>G.toString(16).padStart(2,"0")).join("");e(F),x(!1),t("Sampled "+F);return}r.setPointerCapture(S.pointerId),l.set(S.pointerId,{x:S.clientX,y:S.clientY}),p=_()}},r.onpointermove=S=>{if(!l.has(S.pointerId))return;l.set(S.pointerId,{x:S.clientX,y:S.clientY});let A=_();g+=A.x-p.x,v+=A.y-p.y,A.len&&p.len&&(m=h(m*A.len/p.len,1,12)),p=A,b()},r.onpointercancel=r.onlostpointercapture=r.onpointerup=S=>{l.delete(S.pointerId),p=_()},r.onwheel=S=>{f||(S.preventDefault(),m=h(m*Math.exp(-S.deltaY*.002),1,12),b())},r.ondblclick=()=>{f||(g=v=0,m=1,b())},window.addEventListener("resize",M),(S=[])=>{c=S.findIndex(y=>y.mode==="board");let A=S[c];if(i.hidden=!A,!A){u=null,s.removeAttribute("src"),l.clear();return}u!==A.data&&(u=A.data,s.src=u,g=v=0,m=1,w(!1),b()),o.value=A.opacity,s.style.opacity=A.opacity/100,M()}}var jn=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),v_=2*Math.PI;function Ml(n,e,t,i){if(!i||!n)return t;let r=1-Math.exp(-jn(e,t)/(i*.24));return{...t,x:n.x+(t.x-n.x)*r,y:n.y+(t.y-n.y)*r}}function Ud(n){let e=n[0],t=n.at(-1),i=jn(e,t),r=e.x,s=e.x,o=e.y,a=e.y,l=0,c=e;for(let _ of n)r=Math.min(r,_.x),s=Math.max(s,_.x),o=Math.min(o,_.y),a=Math.max(a,_.y),l+=jn(c,_),c=_;let u={x:(r+s)/2,y:(o+a)/2},f=(s-r+a-o)/4;if(f>4&&i<f*.65&&l>f*4.6&&l<f*9&&n.every(_=>Math.abs(jn(u,_)-f)<f*.32)){let _=0;for(let S of n)_+=(c.x-u.x)*(S.y-u.y)-(c.y-u.y)*(S.x-u.x),c=S;return{kind:"Circle",center:u,r:f,start:e,sign:Math.sign(_)||1}}if(i<7||l>i*2.15)return null;let d=(t.x-e.x)/i,m=(t.y-e.y)/i,g=_=>(_.y-e.y)*d-(_.x-e.x)*m,v=0,p=0;for(let _ of n){let S=g(_);p=Math.min(p,S),v=Math.max(v,S)}let h=Math.max(4,i*.045);if(Math.max(v,-p)<h)return{kind:"Line",a:e,b:t};if(Math.min(v,-p)>h)return null;let M=v>-p?v:p,b={x:(e.x+t.x)/2,y:(e.y+t.y)/2},x={kind:"Arc",a:e,b:t,mid:b,dx:d,dy:m,h:M,length:i},w=Nd(x);return n.some(_=>Math.abs(jn(_,w.center)-w.r)>Math.max(6,i*.09))?null:x}function Nd({length:n,h:e,dx:t,dy:i,mid:r}){let s=e/2-n*n/(8*e);return{center:{x:r.x-i*s,y:r.y+t*s},r:Math.abs(e-s),sweep:-4*Math.atan(2*e/n)}}function Fd(n,e,t){let i=e?.shape||Ud(n);if(!i)return;let{kind:r,a:s,b:o}=i,a,l;if(r==="Line"||r==="Arc"&&Math.abs(i.h)<.1){let u=r==="Line"&&e?t:o;a=jn(s,u)/3,l=f=>({x:s.x+(u.x-s.x)*f,y:s.y+(u.y-s.y)*f})}else{let u=r==="Circle",{center:f,r:d,sweep:m}=u?{...i,sweep:v_*(i.sign||1)}:Nd(i),g=u?i.start:s,v=Math.atan2(g.y-f.y,g.x-f.x);a=Math.max(u?32:8,Math.abs(m)*d/3),l=p=>({x:f.x+d*Math.cos(v+m*p),y:f.y+d*Math.sin(v+m*p)})}let c=Math.min(2048,Math.max(2,Math.ceil(a)));return Array.from({length:c+1},(u,f)=>{let d=f/c,m=d*(n.length-1),g=Math.floor(m),v=n[g],p=n[g+1]||v;return{...l(d),pressure:v.pressure+(p.pressure-v.pressure)*(m-g)}})}function Od(n,e,t){if(n.path||(n.path=[]),n.tip=e,n.lock){let{shape:i,anchor:r,h:s}=n.lock;i.kind==="Circle"&&(i.r=jn(e,i.center),i.start=e),i.kind==="Arc"&&(i.h=s+(e.y-r.y)*i.dx-(e.x-r.x)*i.dy);return}n.path.length&&jn(n.path.at(-1),e)<1||(n.path.push(e),!(n.anchor&&jn(n.anchor,e)<5)&&(n.anchor=e,clearTimeout(n.timer),n.timer=setTimeout(()=>{let i=n.path[0],r=n.path.every(s=>jn(i,s)<6)?{kind:"Circle",center:i,start:i,r:0}:Ud(n.path);r&&(n.lock={shape:r,anchor:n.tip,h:r.h},t(r.kind))},450)))}function _h(n,e){let t=[];if(!e)return t;for(let i of n){let r=0;for(let s=0;s<i.p.length;s+=4){for(let o=0;o<3;o++)Math.abs(i.p[s+o])>1e-7&&(r|=1<<o);if((r&e)===e)break}for(let s=1;s<=7;s++){if((r&e&s)!==s)continue;let o=(l,c)=>s&1<<c%4?-l:l,a={...i,p:i.p.map(o)};i.normal&&(a.normal=i.normal.map(o)),t.push(a)}}return t}var Ot=n=>document.getElementById(n);function Bd(n,e,t){let i=Ot("assistPanel"),r=Ot("smoothQuick"),s=Ot("scratch"),o=s.getContext("2d"),a=[...Ot("planes").children],l=0,c=40,u=!1,f=!1,d=1,m,g,v;try{let w=JSON.parse(localStorage.getItem("arcline-stabilization"));w?.memory>0&&w.memory<=100&&(c=Number(w.memory),l=w.on?c:0)}catch{}function p(){i.hidden=!0}function h(){Ot("smooth").value=l,Ot("strength").textContent=r.textContent=l+"%",r.classList.toggle("on",!!l),Ot("pen").classList.toggle("ruler",u),Ot("aids").classList.toggle("on",u||f),Ot("aids").lastChild.textContent=f?"XYZ".split("").filter((_,S)=>d&1<<S).join(""):"Assist",Ot("reflect").hidden=!f;function w(_,S){_.classList.toggle("on",S),_.setAttribute("aria-pressed",String(S))}w(Ot("correct"),u),w(Ot("mirror"),f),a.forEach((_,S)=>w(_,f&&!!(d&1<<S)))}function M(w){l=Math.min(100,Math.max(0,Math.round(w))),l&&(c=l);try{localStorage.setItem("arcline-stabilization",JSON.stringify({on:!!l,memory:c}))}catch{}h()}Ot("smooth").oninput=w=>M(+w.target.value),r.onpointerdown=w=>{r.setPointerCapture(w.pointerId),m={y:w.clientY,start:l}},r.onpointermove=w=>{if(!m)return;let _=m.y-w.clientY;Math.abs(_)>4&&(m.moved=!0),m.moved&&M(m.start+_)},r.onpointerup=()=>{m&&!m.moved&&M(l?0:c),m=null},r.onpointercancel=()=>{m=null},r.onclick=w=>{w.detail||M(l?0:c)};function b(){u=!u,h(),n(u?"Correction on \xB7 Line, arc or circle":"Freehand")}function x(){f=!f,h(),f&&t(d),n(f?"Mirror \xB7 "+Ot("aids").lastChild.textContent:"Mirror off")}return Ot("correct").onclick=b,Ot("mirror").onclick=x,a.forEach((w,_)=>w.onclick=()=>{let S=f?d^1<<_:1<<_;S&&(d=S),f=!!S,h(),f&&t(d),n(f?"Mirror \xB7 "+Ot("aids").lastChild.textContent:"Mirror off")}),Ot("aids").onclick=()=>{if(!i.hidden)return p();e(),i.hidden=!1,o.clearRect(0,0,540,144),o.fillStyle="#567084",o.font="25px system-ui",o.fillText("Try a stroke here",166,82)},Ot("closeAids").onclick=p,s.onpointerdown=w=>{s.setPointerCapture(w.pointerId),o.clearRect(0,0,540,144),o.beginPath(),o.strokeStyle="#203044",o.lineWidth=5,o.lineCap="round",g=v=null,s.onpointermove(w)},s.onpointermove=w=>{if(!s.hasPointerCapture(w.pointerId))return;let _=s.getBoundingClientRect(),S={x:w.clientX-_.left,y:w.clientY-_.top},A=Ml(g,v,S,l);o.lineTo(A.x*540/_.width,A.y*144/_.height),o.stroke(),g=A,v=S},h(),{hide:p,toggleCorrection:b,toggleMirror:x,get smooth(){return l},get correct(){return u},get mask(){return f?d:0},reset(){p(),f=u=!1,h()}}}var x_={vacuum:"M4 20h16l-2-5H6zM9 15V9a3 3 0 0 1 3-3h4a2 2 0 0 0 2-2V2M13 15v-4a1 1 0 0 1 1-1h2a6 6 0 0 0 6-6V2M8 18h8",assist:"M3 19 18 4l3 3L6 22zM15 7l2 2M11 11l2 2M7 15l2 2M4 3v6M1 6h6",mirror:"M12 2v20M9 5 2 17h7zM15 5l7 12h-7z",layers:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",grip:"M6 9h12M6 15h12",send:"M3 12h16M13 6l6 6-6 6M22 5v14",brush:"M9 14 18 3q2-2 3 1L11 16M10 15C3 11 7 20 2 20q10 3 9-4z",sample:"M14 5l5 5m-6-4 5 5-9 9H4v-5zM15 7l4-4a2 2 0 0 1 3 3l-4 4",select:"M4 3l16 8-7 2 5 7-3 2-5-7-4 5z",copy:"M9 9h12v12H9zM15 6V3H3v12h3",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",move:"M3 12h18M12 3v18M6 9l-3 3 3 3M18 9l3 3-3 3M9 6l3-3 3 3M9 18l3 3 3-3",rotate:"M4 10a8 8 0 1 1 1 7M4 4v6h6",scale:"M4 14v6h6m-6 0L20 4m-6 0h6v6",frame:"M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",folder:"M2 7V5h7l3 3h10v12H2zM2 10h20",library:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",recent:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",import:"M12 16V3m-5 5 5-5 5 5M3 14v6h18v-6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",pen:"M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15zM14 6l4 4M5 15l4 4",down:"M7 10l5 5 5-5",guide:"M3 18c7 0 3-12 10-12h8c-7 0-3 12-10 12zM3 18V6h10M21 6v12H11",erase:"M9 20l-6-6L15 2l7 7-11 11H9zm-1-11 7 7M10 20h11",undo:"M9 5l-6 6 6 6M3 11h11q6 0 6 7",redo:"M15 5l6 6-6 6m6-6H10q-6 0-6 7",plus:"M12 5v14M5 12h14",force:"M12 2 4 14l4 7h8l4-7zM12 2v10m0 0a2 2 0 1 1-.01 0",home:"M3 10l9-8 9 8v10h-6v-6H9v6H3z",grid:"M6 4h12l4 16H2zM10 4 9 20m5-16 1 16M5 9h14M4 14h16",cube:"M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10",finger:"M8 13V5a1.7 1.7 0 0 1 3.4 0v7-3a1.7 1.7 0 0 1 3.4 0v3-2a1.7 1.7 0 0 1 3.4 0v3-1a1.6 1.6 0 0 1 3.2 0v4l-3 6H10L3 14q-1-3 2-2l3 3z",plane:"M2 12l10-6 10 6-10 6zM12 6v12M7 9l10 6M7 15l10-6",x:"M6 6l12 12M6 18 18 6"};for(let n of document.querySelectorAll("[data-i]"))yh(n);function yh(n){n.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+x_[n.dataset.i]+'"/></svg>'),n.title&&n.setAttribute("aria-label",n.title)}var Lt=n=>document.getElementById(n);function gn(n,e,t=n,i){let r=document.createElement("button");return r.textContent=n,r.onclick=e,r.title=t,r.setAttribute("aria-label",t),i&&(r.dataset.i=i,yh(r)),r}function kd(n,e){let t,i,r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{s.button||(i=s.clientX,r=s.clientY,t=setTimeout(e,480))},n.onpointermove=s=>{Math.hypot(i-s.clientX,r-s.clientY)>9&&clearTimeout(t)},n.onpointerup=n.onpointercancel=n.onpointerleave=()=>clearTimeout(t)}function __(n,e,t){n.onpointerdown=i=>{if(i.button)return;n.setPointerCapture(i.pointerId);let r=Lt("rows"),s=n.parentElement,o=e;n.onpointermove=a=>{let l=r.getBoundingClientRect();a.clientY<l.top+22&&(r.scrollTop-=15),a.clientY>l.bottom-22&&(r.scrollTop+=15),o=Math.max(0,Math.min(r.children.length-1,Math.floor((a.clientY-l.top+r.scrollTop)/s.offsetHeight))),r.querySelector(".drop")?.classList.remove("drop"),o!==e&&r.children[o].classList.add("drop")},n.onpointercancel=n.onpointerup=a=>{n.onpointermove=null,r.querySelector(".drop")?.classList.remove("drop"),a.type==="pointerup"&&o!==e&&t(e,o)}}}function zd({state:n,edit:e,activate:t,toast:i,pick:r,saveGuide:s,useGuide:o,hideBrush:a,imageAction:l}){let c=Lt("stagePanel"),u=Lt("rows"),f=Lt("groupActions"),d=[...Lt("stageTabs").children],m=new Set,g=0,v=null;function p(){c.hidden=!0,Lt("openStage").classList.remove("on"),m.clear(),v=null,g=0}function h(){m.clear(),v=null,b()}Lt("closeStage").onclick=p,Lt("openStage").onclick=()=>{if(!c.hidden)return p();a(),c.hidden=!1,Lt("openStage").classList.add("on"),b()};for(let x of["brushes","size","alpha"])Lt(x).addEventListener("click",p);d.forEach((x,w)=>x.onclick=()=>{g=w,h()});function M(x){v=null,m.delete(x)||m.add(x),b()}function b(){if(c.hidden)return;let{doc:x,selected:w}=n(),{groups:_,activeGroup:S,solo:A,strokes:y}=x,T=_.findIndex(K=>K.id===S),I=_.filter(K=>m.size?m.has(K.id):K.id===S),L=new Set(I.map(K=>K.id)),k=u.scrollTop;if(u.replaceChildren(),f.replaceChildren(),d.forEach((K,N)=>K.classList.toggle("on",N===g)),Lt("newGroup").hidden=g!==0,Lt("importImage").hidden=g!==1,Lt("importImage").onclick=()=>l("import"),g===1){for(let[K,N]of(x.images||[]).entries()){let H=document.createElement("article");H.className="resource";let se=document.createElement("header"),ye=new Image;ye.src=N.data,ye.alt="";let he=(Ee,ge)=>l(Ee,K,ge),Fe=gn(N.name,()=>he("rename"),"Rename "+N.name);se.append(ye,Fe,gn("",()=>he("delete"),"Remove "+N.name,"trash"));let et=document.createElement("div");for(let[Ee,ge]of[["trace","Trace"],["view","View"],["hidden","Hide"],["board","Board"],["place","Place"]]){let rt=gn(ge,()=>he(Ee));rt.classList.toggle("on",N.mode===Ee),et.append(rt)}let P=document.createElement("label"),Se=document.createElement("input"),be=document.createElement("output");Se.type="range",Se.min=0,Se.max=100,Se.value=N.opacity,Se.setAttribute("aria-label","Opacity of "+N.name),be.textContent=N.opacity+"%",Se.oninput=()=>{be.textContent=Se.value+"%",he("preview",+Se.value)},Se.onchange=()=>he("opacity",+Se.value),Se.onpointercancel=()=>he("preview",N.opacity),P.append("Opacity",Se,be),H.append(se,et,P),u.append(H)}x.guide&&u.append(gn("Save "+x.guide.kind+" guide",s));for(let[K,N]of(x.surfaces||[]).entries()){let H=document.createElement("div");H.append(gn("Use "+(K+1)+" \xB7 "+N.kind,()=>o(N)),gn("",()=>e({surfaces:x.surfaces.filter(se=>se!==N)}),"Remove saved guide","trash")),u.append(H)}x.images?.length||u.append("Add a photo with + Image to trace in 3D or pin to a board."),u.scrollTop=k;return}if(g===2){for(let K of["grid","projection","home"]){let N=gn(Lt(K).title,()=>{Lt(K).click(),b()},Lt(K).title,Lt(K).dataset.i);N.classList.toggle("on",Lt(K).classList.contains("on")),u.append(N)}return}function F(K,N=w){m.clear(),v=null,e(K,N)}function G(K){let N=K==="copy",H=K==="merge";if(!H&&_.length+(N?I.length:1)>512)return i("This sketch holds up to 512 groups.");let se=1,ye=new Set(_.map(Se=>Se.id));function he(Se){for(;ye.has(se);)se++;return{id:se++,name:Se,hidden:!1}}let Fe=N?I.map(Se=>he(Se.name.slice(0,59)+" copy")):[he(H?"Merged group":"Group "+(_.length+1))],et=Fe[0].id,P={activeGroup:et,solo:A?et:null};if(N){let Se=new Map(I.map((be,Ee)=>[be.id,Fe[Ee].id]));P.groups=Fe.concat(_),P.strokes=y.concat(y.filter(be=>L.has(be.group)).map(be=>({...be,group:Se.get(be.group),p:be.p.slice()})))}else H?(P.groups=Fe.concat(_.filter(Se=>!L.has(Se.id))),P.strokes=y.map(Se=>L.has(Se.group)?{...Se,group:et}:Se)):(P.groups=_.slice(),P.groups.splice(T,0,...Fe));F(P,H?new Set:w),u.querySelector(".activeGroup")?.scrollIntoView({block:"nearest"}),N&&i("Copied in place \xB7 Select ink to move the copy")}Lt("newGroup").onclick=()=>G("new");function z(K){let N=prompt("Group name",K.name)?.trim();if(!(!N||N===K.name)){if(N.length>64)return i("Use up to 64 characters");F({groups:_.map(H=>H===K?{...H,name:N}:H)})}}function J(K,N){if(N<0||N>=_.length)return;let H=_.slice();H.splice(N,0,...H.splice(K,1)),e({groups:H},w),u.children[N].scrollIntoView({block:"nearest"})}function W(){if(!confirm("Delete "+I.length+" group(s) and their strokes?"))return;let K=_.filter(N=>!L.has(N.id));K.length||K.push({id:1,name:"Group 1",hidden:!1}),F({groups:K,strokes:y.filter(N=>!L.has(N.group)),activeGroup:L.has(S)?K[0].id:S,solo:L.has(A)?null:A})}let Q=new Map,le=new Map;for(let K of y)Q.set(K.group,(Q.get(K.group)||0)+1);for(let K of w)le.set(K.group,(le.get(K.group)||0)+1);for(let[K,N]of _.entries()){let{id:H,name:se}=N,ye=os(x,N),he=Q.get(H)||0,Fe=le.get(H)||0,et=document.createElement("div");et.classList.toggle("activeGroup",K===T),et.classList.toggle("marked",m.has(H));let P=gn("",null,"Reorder "+se,"grip");P.className="grip",__(P,K,J);let Se=gn(m.has(H)?"\u2713":"",()=>M(H),"Mark "+se);Se.className="markGroup",Se.setAttribute("aria-pressed",m.has(H));let be=gn("",()=>{if(m.size)return M(H);let me=performance.now();if(v?.id===H&&me-v.time<410){v=null,z(N);return}v={id:H,time:me},S!==H&&t({activeGroup:H,solo:A?H:null})},se);kd(be,()=>M(H)),be.className="groupName";let Ee=document.createElement("span"),ge=document.createElement("small");if(Ee.textContent=se,ge.textContent=(ye?"":"Hidden \xB7 ")+(Fe?Fe+" of ":"")+he+(he===1?" stroke":" strokes"),Fe&&(ge.className=Fe===he?"full":"partial"),be.append(Ee,ge),et.append(P,Se,be),w.size){let me=gn("",()=>{let We=y.map(yt=>w.has(yt)?{...yt,group:H}:yt);F({strokes:We},new Set),i("Moved to "+se+(ye?"":" \xB7 Destination hidden"))},"Move strokes to "+se,"send");me.className="transfer",et.append(me)}let rt=gn("",()=>{A?F({solo:A===H?null:H,activeGroup:H}):e({groups:_.map(me=>me===N?{...me,hidden:!me.hidden}:me)},w)},(ye?"Hide ":"Show ")+se,"eye");rt.classList.toggle("offEye",!ye),kd(rt,()=>F({solo:A===H?null:H,activeGroup:H})),et.append(rt),u.append(et)}u.scrollTop=k;let ce=I.length===1,Le=_.indexOf(I[0]);function De(K,N,H=!1,se=K,ye){let he=gn(K,N,se,ye);he.disabled=H,f.append(he)}m.size&&De("Clear "+m.size,h),A?De("End solo",()=>F({solo:null})):De("Solo",()=>F({solo:I[0].id,activeGroup:I[0].id}),!ce),De("Rename",()=>z(I[0]),!ce),De("Select ink",()=>{let K=new Set(I.filter(H=>os(x,H)).map(H=>H.id)),N=y.filter(H=>K.has(H.group));if(!N.length)return i("No visible strokes in these groups");r(N)}),De("\u2191",()=>J(Le,Le-1),!ce||Le===0,"Move group up"),De("\u2193",()=>J(Le,Le+1),!ce||Le===_.length-1,"Move group down"),De("Merge",()=>G("merge"),ce),De("",()=>G("copy"),!1,"Duplicate groups","copy"),De("",W,!1,"Delete groups","trash");let qe=document.createElement("small");qe.textContent=w.size?"Tap \u2192 to move "+w.size+" selected. Close Stage to transform.":m.size?"Checked groups are ready to copy, merge or delete.":"Hold an eye to isolate \xB7 Check rows for batch edits",f.append(qe)}return{close:p,clear:h,refresh:b,resources(){c.hidden&&Lt("openStage").click(),g=1,h()}}}var Be=n=>document.getElementById(n),y_={Shadeless:"Flat ink that keeps its color as you orbit.",Shaded:"A fixed light shapes the stroke and casts a shadow on the floor.",Glow:"A luminous core surrounded by a soft halo.",Cutout:"Reveals the background through ink behind this stroke. Previewed on a dark stripe."},M_=["M4 13 Q20 3 48 10","M4 14 Q25 4 48 10","M4 16 L44 5","M4 13 Q14 -2 26 10 T48 6","M2 14 Q22 1 50 10 Q22 8 2 14","M3 13 Q25 2 48 10"],io=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.type="button",t.onclick=e,t};function Vd({persist:n,pen:e,toast:t}){let i={...Cn},r=[],s=!1,o="Size",a=Be("studio"),l={};function c(){s||a.hidden||(s=!0,requestAnimationFrame(()=>{if(s=!1,a.hidden)return;let p=cl(i,[0,0,1]),h=[];i.material==="Cutout"&&h.push({color:"#273750",p:[-2.6,0,-.8,.59,2.6,0,-.8,.59]});for(let M=0;M<100;M++){let b=M/99;hl(p,[5*b-2.5,Math.sin(b*6.28-.6)*.25,0],.008,.12+.88*Math.sin(b*Math.PI))}h.push(p),pd(Be("brushPreview"),h)}))}function u(){let p=i;Be("value").textContent=p.width+" px",Be("dot").style.width=Be("dot").style.height=Math.min(24,p.width+2)+"px",Be("alpha").textContent=p.opacity+"%",Be("pressure").classList.toggle("on",p.pressure!=="Off"),p.pressure!=="Off"&&(o=p.pressure),Be("picker").value=Be("studioColor").value=p.color,Be("color").style.setProperty("--color",p.color),Be("hex").value=p.color.toUpperCase(),Be("dynamics").value=p.pressure,Be("texture").value=p.pattern;for(let h of Be("colors").children)h.classList.toggle("selected",h.title===p.color);for(let h of Be("profiles").children)h.classList.toggle("on",h.dataset.profile===p.profile);for(let h of Be("materials").children)h.classList.toggle("on",h.textContent===p.material);for(let[h,{slider:M,number:b}]of Object.entries(l))M.value=b.value=p[h];Be("responseRange").hidden=p.pressure==="Off",Be("glowRange").hidden=p.material!=="Glow",Be("textureRow").hidden=p.material==="Cutout"||p.material==="Glow",Be("textureRanges").hidden=Be("textureRow").hidden||p.pattern==="None",Be("materialHint").textContent=y_[p.material],Be("brushPreview").classList.toggle("dark",p.material==="Glow"||parseInt(p.color.slice(1,3),16)>210&&parseInt(p.color.slice(3,5),16)>210),c()}function f(p,h=!0){i={...i,...p},u(),h&&n({...i},r)}function d(p){e(),a.hidden=!1,Be("brushes").classList.add("on");for(let h of Be("brushTabs").children)h.classList.toggle("on",h.dataset.tab===p);for(let h of a.querySelectorAll("[data-pane]"))h.hidden=h.dataset.pane!==p;a.scrollTop=0,u()}function m(){a.hidden=!0,Be("brushes").classList.remove("on")}function g(p,h,M){let[b,x]=ih[h],w=document.createElement("label");w.className="brushRange",w.textContent=M;let _=document.createElement("input"),S=document.createElement("input");_.type="range",S.type="number",S.inputMode="numeric";for(let A of[_,S])A.min=b,A.max=x,A.setAttribute("aria-label",M+(A===S?" value":""));_.oninput=()=>f({[h]:Number(_.value)},!1),_.onchange=()=>f({[h]:Number(_.value)}),S.onchange=()=>{if(!S.value||!S.validity.valid){S.value=i[h];return}f({[h]:Number(S.value)})},S.onkeydown=A=>{A.key==="Enter"&&S.blur()},l[h]={slider:_,number:S},w.append(_,S),Be(p).append(w)}g("sizeRanges","width","Width \xB7 px"),g("sizeRanges","opacity","Opacity %"),g("responseRange","response","Response %"),g("glowRange","glow","Glow %"),g("textureRanges","intensity","Intensity %"),g("textureRanges","angle","Angle \xB0"),g("textureRanges","contrast","Contrast %");for(let[p,h]of mr.entries()){let M=io(h,()=>f({profile:h}));M.dataset.profile=h,M.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 52 20" aria-hidden="true"><path d="'+M_[p]+'" style="stroke-width:'+[5,8,7,3,1,3][p]+";stroke-linecap:"+(p===2?"square":"round")+";fill:"+(p===4?"currentColor":"none")+";stroke-dasharray:"+(p===5?"1 3":"none")+'"/></svg>'),Be("profiles").append(M)}for(let p of $s)Be("materials").append(io(p,()=>f({material:p})));for(let p of Ks)Be("texture").add(new Option(p,p));Be("texture").onchange=p=>f({pattern:p.target.value}),Be("dynamics").onchange=p=>f({pressure:p.target.value});for(let p of Be("brushTabs").children)p.onclick=()=>d(p.dataset.tab);Be("brushes").onclick=()=>a.hidden?d("brush"):m(),Be("size").onclick=Be("alpha").onclick=()=>d("brush"),Be("pressure").onclick=()=>{f({pressure:i.pressure==="Off"?o:"Off"}),t("Pressure \xB7 "+i.pressure)},Be("closeBrush").onclick=m,Be("resetBrush").onclick=()=>f(Cn);for(let p of["#202e42","#f24930","#ffb42c","#1ca689","#317ce2","#9354d8","#ffffff"]){let h=io("",()=>{e(),f({color:p})});h.append(document.createElement("span")),h.title=p,h.style.setProperty("--sw",p),Be("colors").append(h)}for(let p of[Be("picker"),Be("studioColor")])p.oninput=h=>{e(),f({color:h.target.value},!1)},p.onchange=h=>f({color:h.target.value});Be("hex").onchange=p=>{let h=p.target.value.replace(/^#/,"");/^[0-9a-f]{6}$/i.test(h)?f({color:"#"+h.toLowerCase()}):u()},Be("hex").onkeydown=p=>{p.key==="Enter"&&p.target.blur()};function v(){let p=Be("presets");p.replaceChildren(),r.length||(p.textContent="Save this brush to use again in this sketch."),r.forEach(({name:h,brush:M},b)=>{let x=document.createElement("div"),w=io("",()=>{f(M),d("brush")});w.title="Load "+h;let _=document.createElement("i");_.style.background=M.color;let S=document.createElement("span"),A=document.createElement("small");S.textContent=h,A.textContent=M.profile+" \xB7 "+M.width+" px \xB7 "+M.opacity+"% \xB7 "+M.material,S.append(A),w.append(_,S);let y=io("\xD7",()=>{confirm("Remove \u201C"+h+"\u201D from this sketch? Existing strokes will stay.")&&(r=r.filter((T,I)=>I!==b),v(),f({}))});y.title="Remove "+h,x.append(w,y),p.append(x)})}return Be("presetForm").onsubmit=p=>{p.preventDefault();let h=Be("presetName").value.trim()||i.profile+" "+(r.length+1);if(r.length>=64){t("Remove a preset first. Each sketch holds 64.");return}if(r.some(M=>M.name===h)){t("Choose a different preset name.");return}r=[{name:h,brush:{...i}},...r],Be("presetName").value="",v(),f({})},{get:()=>i,hide:m,init(p){m(),i={...p.activeBrush||Cn},r=p.presets||[],o="Size",Be("presetName").value="",v(),u()},color(p){e(),f({color:p})},sample(p){if(!p)return;let h=Math.max(1,Math.min(100,Math.round(2*p.p[3]/tn())));e(),f(p.brush||{...Cn,color:p.color,width:h,pressure:"Off"}),t("Sampled "+i.profile+" \xB7 "+i.material)}}}function Mh(n,e,t=""){return{name:n,folder:t,id:Sh(),modified:Date.now(),count:e.strokes.length+(e.images?.length||0)}}function Sh(){return crypto.getRandomValues(new Uint32Array(4)).join("-")}function Hd(n,e){return new Promise((t,i)=>{let r=indexedDB.open("arcline",2);r.onblocked=e,r.onerror=()=>i(r.error),r.onupgradeneeded=s=>{let o=r.result,a=s.oldVersion?r.transaction.objectStore("docs"):o.createObjectStore("docs"),l=o.createObjectStore("library",{keyPath:"name"});if(o.createObjectStore("folders",{keyPath:"name"}),!s.oldVersion)a.add(n,"Cloud Racer"),l.add(Mh("Cloud Racer",n));else{let c=a.openCursor();c.onsuccess=()=>{let u=c.result;u&&(l.add({...Mh(u.key,u.value),modified:0}),u.continue())}}},r.onsuccess=()=>t(r.result)})}function Xi(n,e,t){return new Promise((i,r)=>{let s=n.transaction(e).objectStore(e),o=t===void 0?s.getAll():s.get(t);o.onsuccess=()=>i(o.result),o.onerror=()=>r(o.error)})}function Sl(n,e){return new Promise((t,i)=>{let r=n.transaction(["docs","library","folders"],"readwrite"),s,o;r.oncomplete=()=>t(s),r.onabort=()=>i(o||new Error("Could not update the library. Check available storage."));function a(f,d){f.onsuccess=()=>{try{d(f.result)}catch(m){o=m,r.abort()}}}let[l,c,u]=["docs","library","folders"].map(f=>r.objectStore(f));e({docs:l,meta:c,folders:u,next:a,done:f=>{s=f}})})}function bh(n,e,t,i=""){return Sl(n,({docs:r,meta:s,folders:o,next:a,done:l})=>{a(o.getAllKeys(),c=>a(s.getAllKeys(),u=>{let f=new Set(u),d=e;for(let g=1;f.has(d);g++)d=e+" ("+g+")";let m=Mh(d,t,c.includes(i)?i:"");r.add(t,d),s.add(m),l(m)}))})}function Gd(n,e){if(!e||n.id!==e.id)throw Error("This item changed in another window. Reopen the library.")}function Wd(n,e,t){return Sl(n,({docs:i,meta:r,next:s})=>s(r.get(e.name),o=>{Gd(e,o),i.put(t,e.name),r.put({...o,modified:Date.now(),count:t.strokes.length+(t.images?.length||0),preview:null})}))}function Xd(n,e,t){return Sl(n,({meta:i,next:r})=>r(i.get(e.name),s=>{s?.id===e.id&&s.modified===e.modified&&i.put({...s,preview:t})}))}function wh(n,e,t,i){return Sl(n,({docs:r,meta:s,folders:o,next:a,done:l})=>{let c=e.folder===void 0,u=c?o:s;a(u.get(e.name),f=>{if(e.name&&Gd(e,f),t==="move"){a(o.getAllKeys(),d=>{if(i&&!d.includes(i))throw Error("Folder no longer exists.");s.put({...f,folder:i})});return}a(u.getAllKeys(),d=>{if(t==="duplicate"){a(r.get(e.name),g=>{let v=e.name+" copy";for(let p=2;d.includes(v);p++)v=e.name+" copy "+p;r.add(g,v),s.add({...f,name:v,id:Sh(),modified:Date.now()}),l(v)});return}let m=t==="delete";if(!m&&d.includes(i)&&i!==e.name)throw Error("That name is already in use.");if(!(i===e.name&&!m)){if(t==="new"){o.add({name:i,id:Sh()});return}u.delete(e.name),m||u.add({...f,name:i}),c?a(s.getAll(),g=>{for(let v of g)v.folder===e.name&&s.put({...v,folder:m?"":i})}):(m||a(r.get(e.name),g=>r.add(g,i)),r.delete(e.name))}})})})}var Yd=32*1024*1024,Zd="Arcline",Jd=1,cs=n=>Number.isFinite(n)&&Math.abs(n)<=1e7,hs=n=>cs(n)&&n>0,wi=(n,e=3)=>Array.isArray(n)&&n.length===e&&n.every(cs);function $e(n){if(!n)throw new Error("Invalid Arcline project. Choose an intact backup.")}function $d({strokes:n,guide:e,camera:t,surfaces:i,presets:r,activeBrush:s,groups:o,activeGroup:a,solo:l,images:c}){$e(Array.isArray(n));let u=new Set;o!==void 0&&($e(Array.isArray(o)&&o.length>0&&o.length<=512),o=o.map(x=>($e(Number.isSafeInteger(x?.id)&&x.id>0&&!u.has(x.id)&&typeof x.name=="string"&&x.name.trim()&&x.name.length<=64&&typeof x.hidden=="boolean"),u.add(x.id),{id:x.id,name:x.name,hidden:x.hidden})),$e(u.has(a)&&(l==null||u.has(l))));let f=0,d=n.map(x=>{$e(x&&typeof x.color=="string"&&/^#[0-9a-f]{6}$/i.test(x.color));let{color:w,p:_}=x;if($e(Array.isArray(_)&&_.length>=8&&_.length%4===0),f+=_.length/4,f>3e5)throw new Error("Project exceeds the 300,000 point limit.");$e(_.every((A,y)=>y%4===3?hs(A):cs(A)));let S={color:w,p:_};return o&&($e(u.has(x.group)),S.group=x.group),x.brush!==void 0&&($e(al(x.brush)&&w===x.brush.color&&wi(x.normal)&&Math.abs(Math.hypot(...x.normal)-1)<.001),S.brush=ll(x.brush),S.normal=x.normal,x.flow!==void 0&&($e(wi(x.flow,_.length/4)&&x.flow.every(A=>A>=0&&A<=1)),S.flow=x.flow)),S}),m=qd(e);$e(t);let{yaw:g,pitch:v,d:p,target:h,flat:M}=t;$e(cs(g)&&cs(v)&&Math.abs(v)<=Math.PI/2&&hs(p)&&wi(h)&&typeof M=="boolean");let b={strokes:d,guide:m,camera:{yaw:g,pitch:v,d:p,target:h,flat:M}};if(o&&Object.assign(b,{groups:o,activeGroup:a,...l!==void 0?{solo:l}:{}}),c!==void 0){$e(Array.isArray(c)&&c.length<=2),b.images=c.map(x=>{$e(x&&typeof x.name=="string"&&x.name.trim()&&x.name.length<=80);let{name:w,data:_,aspect:S,mode:A,matrix:y,opacity:T}=x;return $e(typeof _=="string"&&_.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(_)),$e(hs(S)&&["trace","view","hidden","board"].includes(A)),$e(Number.isInteger(T)&&T>=0&&T<=100),$e(wi(y,16)&&y[3]===0&&y[7]===0&&y[11]===0&&y[15]===1),{name:w,data:_,aspect:S,mode:A,matrix:y,opacity:T}});for(let x of["trace","board"])$e(c.filter(w=>w.mode===x).length<=1)}return s!==void 0&&($e(al(s)),b.activeBrush=ll(s)),r!==void 0&&($e(Array.isArray(r)&&r.length<=64),b.presets=r.map(x=>($e(typeof x?.name=="string"&&x.name.trim().length>0&&x.name.length<=48&&al(x.brush)),{name:x.name,brush:ll(x.brush)}))),i!==void 0&&($e(Array.isArray(i)&&i.length<=12&&i.every(Boolean)),b.surfaces=i.map(qd)),b}function qd(n){let e=null;if(n?.kind==="Bend"||n?.kind==="Loft"){let{kind:t,pos:i,uv:r,ids:s}=n;$e(Array.isArray(i)&&i.length>=9&&i.length<=18e4&&i.length%3===0&&i.every(cs)),$e(wi(r,i.length/3*2)),$e(Array.isArray(s)&&s.length>=3&&s.length<=36e4&&s.length%3===0),$e(s.every(o=>Number.isInteger(o)&&o>=0&&o<i.length/3)),e={kind:t,pos:i,uv:r,ids:s}}else if(n?.matrix!==void 0){let{kind:t,size:i,segments:r,matrix:s}=n;$e(["Cube","Pyramid","Tube","Sphere"].includes(t)&&hs(i)),$e(Number.isInteger(r)&&r>=1&&r<=64),$e(wi(s,16)&&s[3]===0&&s[7]===0&&s[11]===0&&s[15]===1),e={kind:t,size:i,segments:r,matrix:s}}else if(n!==null){$e(n&&["Curve","Plane","Sphere"].includes(n.kind));let{kind:t,center:i,q:r,w:s,h:o,points:a}=n;$e(wi(i)&&wi(r,4)&&Math.abs(Math.hypot(...r)-1)<.001&&hs(s)&&hs(o)),t==="Curve"&&$e(Array.isArray(a)&&a.length>=2&&a.length<=1e5&&a.every(l=>wi(l))),e={kind:t,center:i,q:r,w:s,h:o,points:t==="Curve"?a:void 0}}return e}function bl(n,e){let t=new Blob([JSON.stringify({format:Zd,version:Jd,name:n,...$d(e)})],{type:"application/json"});if(t.size>Yd)throw new Error("Project exceeds the 32 MB backup limit.");let i=document.createElement("a");i.download=n.replace(/[^\p{L}\p{N} _()-]/gu,"-")+".arcline.json",i.href=URL.createObjectURL(t),document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}async function Kd(n){if(n.size>Yd)throw new Error("Choose a project under 32 MB.");let e=await n.text(),t;try{t=JSON.parse(e)}catch{$e(!1)}if($e(t?.format===Zd),t.version!==Jd)throw new Error("Unsupported backup version. Check for an Arcline update.");$e(typeof t.name=="string"&&t.name.trim().length>0);let i=t.name.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,80);$e(i);let r=$d(t);if(r.images)try{await Promise.all(r.images.map(rh))}catch{$e(!1)}return{name:i,data:r}}var Pe=n=>document.getElementById(n);function zt(n,e="",t=""){let i=document.createElement(n);return i.className=e,i.textContent=t,i}function ro(n,e,t=""){let i=zt("button",t,n);return i.onclick=e,i}function jd(n,{open:e,start:t,toast:i,popup:r}){let s=[],o=[],a="",l=!1,c=0,u=Pe("manage"),f=Pe("entry"),d=Pe("destination"),m=w=>i(w.message,5e3);function g(w="",_=!1){a=w,l=_,Pe("query").value="",Pe("workspace").scrollTop=0,x()}async function v(){let w=++c;[s,o]=await Promise.all([Xi(n,"library"),Xi(n,"folders")]),o.some(_=>_.name===a)||(a=""),x();for(let _ of s)if(!(_.preview||!_.count)){if(await new Promise(requestAnimationFrame),w!==c||Pe("library").hidden)return;try{let S=await Xi(n,"docs",_.name);if(w!==c||Pe("library").hidden)return;if(!S)continue;_.preview=await md(S);for(let A of document.querySelectorAll("#library img[data-key]"))A.dataset.key===_.id&&(A.src=_.preview);await Xd(n,_,_.preview)}catch(S){console.warn("Preview unavailable",S)}}}function p(){Pe("editor").hidden=!0,Pe("library").hidden=!1,Pe("menu").hidden=!0,Pe("query").value="",i(""),v().catch(m)}function h(w,_){let S=w.folder===void 0,A=_==="delete",y=_==="move";Pe("question").textContent=_==="new"?"New folder":y?"Move project":(A?"Delete ":"Rename ")+(S?"folder":"project"),Pe("explain").textContent=A?"\u201C"+w.name+"\u201D"+(S?" will be removed. Its projects will stay in All projects.":" will be permanently deleted from this device. This cannot be undone."):y?w.name:"",f.hidden=A||y,f.value=f.hidden?"":w.name,d.hidden=!y,y&&(d.replaceChildren(new Option("All projects (no folder)",""),...o.map(T=>new Option(T.name,T.name))),d.value=w.folder),Pe("warning").textContent="",Pe("confirm").classList.toggle("danger",A),Pe("confirm").textContent=A?"Delete":y?"Move":_==="new"?"Create":"Save",Pe("change").onsubmit=async T=>{T.preventDefault();let I=y?d.value:f.value.trim();if(!f.hidden&&!I){Pe("warning").textContent="Enter a name.";return}Pe("confirm").disabled=!0;try{await wh(n,w,_,I),S&&a===w.name&&_!=="new"&&(a=A?"":I),_==="new"&&(l=!1,a=""),Pe("query").value="",u.close(),v().catch(m),y&&i(I?"Moved to "+I:"Removed from folder")}catch(L){Pe("warning").textContent=L.message}finally{Pe("confirm").disabled=!1}},u.showModal(),f.hidden||(f.focus(),f.select())}function M(w){let _=ro("\u2022\u2022\u2022",()=>{let S=[["Rename",()=>h(w,"rename")]];w.folder!==void 0&&S.push(["Duplicate",async()=>{try{let A=await wh(n,w,"duplicate");Pe("query").value="",v().catch(m),i("Created "+A)}catch(A){m(A)}}],["Move to folder",()=>h(w,"move")],["Export project",async()=>{try{bl(w.name,await Xi(n,"docs",w.name))}catch(A){m(A)}}]),S.push(["Delete",()=>h(w,"delete")]),r(_,S)},"more");return _.setAttribute("aria-label","Options for "+w.name),_}function b(w){let _=zt("img");return _.alt="",_.dataset.key=w.id,w.preview&&(_.src=w.preview),_}function x(){let w=Pe("query").value.trim().toLowerCase();Pe("all").classList.toggle("on",!l&&!a),Pe("recent").classList.toggle("on",l),Pe("heading").textContent=a||(l?"Recent":"All projects"),Pe("sort").hidden=l,Pe("directories").replaceChildren(),Pe("folderGrid").replaceChildren(),Pe("folderGrid").hidden=!!(l||a||w||!o.length);let _=s.slice().sort((A,y)=>y.modified-A.modified||A.name.localeCompare(y.name));for(let A of o){let y=ro("",()=>g(A.name),a===A.name?"on":"");y.append(Pe("makeFolder").querySelector("svg").cloneNode(!0),zt("span","",A.name));let T=zt("div","dir");T.append(y,M(A)),Pe("directories").append(T);let I=_.filter(z=>z.folder===A.name),L=zt("article","folderTile"),k=ro("",()=>g(A.name)),F=zt("div","mosaic");for(let z=0;z<4;z++)F.append(I[z]?.count?b(I[z]):zt("span"));let G=zt("div","caption");G.append(zt("b","",A.name),zt("small","",I.length+" project"+(I.length===1?"":"s"))),k.append(F,G),L.append(k,M(A)),Pe("folderGrid").append(L)}let S=_.filter(A=>(!a||A.folder===a)&&A.name.toLowerCase().includes(w));l?S=S.slice(0,12):Pe("sort").value==="name"&&S.sort((A,y)=>A.name.localeCompare(y.name)),Pe("total").textContent=(w?"Results":"Sketches")+" \xB7 "+S.length,Pe("cards").replaceChildren(),S.length||Pe("cards").append(zt("p","empty",w?"No matching sketches.":"No sketches here yet."));for(let A of S){let y=zt("article","sketch"),T=ro("",()=>e(A.name).catch(m),"openSketch");T.setAttribute("aria-label","Open "+A.name);let I=zt("div","art");A.count?I.append(b(A)):I.append(zt("span","","Blank sketch"));let L=zt("div","caption"),k=A.modified?new Date(A.modified).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):"On this device";L.append(zt("b","",A.name),zt("small","",[A.folder,k].filter(Boolean).join(" \xB7 "))),T.append(I,L),y.append(T,M(A)),Pe("cards").append(y)}w||Pe("cards").append(ro("\uFF0B  New sketch",()=>t(),"newTile"))}return Pe("abort").onclick=()=>u.close(),Pe("all").onclick=()=>g(),Pe("recent").onclick=()=>g("",!0),Pe("newFolder").onclick=Pe("makeFolder").onclick=()=>h({name:""},"new"),Pe("sort").onchange=Pe("query").oninput=x,Pe("start").onclick=()=>t(),Pe("bring").onclick=()=>Pe("backup").click(),Pe("learn").onclick=()=>Pe("intro").showModal(),Pe("workspace").onscroll=Pe("directories").onscroll=()=>Pe("menu").hidden=!0,{show:p,folder:()=>a}}function Qd(){let n=[],e="#202e42",t="#f24930",i="#ffefcf",r="#ffb42c",{sin:s,cos:o,sqrt:a,PI:l}=Math,c=l*2;function u(h,M,b){n.push({color:h,p:b.flatMap(x=>[...x,M])})}function f(h,M,b,x){u(h,M,Array.from({length:b+1},(w,_)=>x(_/b)))}function d(h,M,b){f(h,M,44,x=>b(x*c))}let m=(h,M,b=0)=>{let x=.12+.4*Math.pow(Math.max(0,1-((h-.48)/2.86)**2),1.2)+b;return[h,.03-.06*h+x*o(M),x*s(M)]};for(let h=0;h<80;h++)f(h>=16&&h<=19||h>=61&&h<=64?t:i,.026,32,M=>m(-2.36+3.99*M,h*c/80));for(let h of[0,1.15,1.6,2.1,l,-1.15,-1.6,-2.1])f(e,.012,35,M=>m(-2.36+4*M,h,.028));for(let h=0;h<22;h++)d(t,.03,M=>m(1.13+h*.025,M,.024));for(let h of[-2.32,-1.78,1.13,1.67])d(e,.02,M=>m(h,M,.053));for(let h=0;h<17;h++)d(e,.032,M=>[1.66,-.07+h*.026*s(M),h*.026*o(M)]);function g(h,M,b,x){let w=(_,S)=>[b+S*x*(1-.12*_*_)*a(Math.max(0,1-Math.pow(_,18))),h+.1*_*_+.06*(1-S*S),M*_];for(let _=0;_<=52;_++)f(_<4?r:t,x/46,64,S=>w(S*2-1,_/26-1));for(let _ of[-1,1])f(e,.022,90,S=>{let A=w(S*2-1,_);return A[1]+=.014,A});for(let _ of[-.93,-.9,-.87,-.68,-.46,-.24,0,.24,.46,.68,.87,.9,.93])f(Math.abs(_)>=.87?i:"#b43128",Math.abs(_)>=.87?.052:.009,16,S=>{let A=w(_,S*2-1);return A[1]+=.018,A})}g(-.24,3.16,.33,.68),g(1.12,3.3,.52,.71),g(.15,1.18,-1.97,.41);for(let h of[-1,1]){for(let b of[-.1,.83])u(e,.034,[[b,-.18,h*2.15],[b+.19,1.14,h*2.31]]),u(e,.032,[[b,.28,h*.29],[b+.12,1.14,h*.72]]),u(e,.009,[[b,-.18,h*2.15],[b+.12,1.14,h*.72]]),u(e,.009,[[b,-.18,h*.54],[b+.19,1.14,h*2.31]]);let M=h*.57;u(e,.042,[[-.18,-.34,h*.31],[.82,-.96,M],[1.23,-.27,h*.31]]);for(let b=1;b<=9;b++)d(b<4?r:e,.04,x=>[.82+b*.03*o(x),-.96+b*.03*s(x),M]);d(i,.018,b=>[.82+.14*o(b),-.96+.14*s(b),M+h*.04]);for(let b=0;b<3;b++)u(e,.026,[[.75+b*.095,.14,h*.526],[.71+b*.095,-.025,h*.56]])}let v=h=>[-2.08+.39*o(h)+.1*s(h),.23+.82*s(h),0];for(let h=0;h<28;h++)f(t,.024,30,M=>{let[b,x,w]=v(M*l);return[-2.08+(b+2.08)*h/27,x,w]});f(e,.024,40,h=>v(h*l));for(let h=0;h<18;h++)d(h<13?e:r,.024,M=>[-.65+.42*h/17*o(M),.449+.075*o(M),.25*h/17*s(M)]);for(let h=0;h<16;h++)f("#68c9e8",.018,24,M=>[-.31+.14*s(M*l)*h/15,.53+.26*s(M*l),.27*o(M*l)]);f(e,.02,24,h=>[-.31,.53+.26*s(h*l),.27*o(h*l)]);let p=(h,M)=>[1.86,-.07+M*o(h),M*s(h)];for(let h of[-.53,l-.53]){f(e,.078,16,M=>p(h,.1+M*1.03)),u(r,.079,[p(h,1),p(h,1.11)]);for(let M=0;M<2;M++)f("#677b8e",.009,20,b=>p(h+.2+M*.25+b*.86,1.18+M*.09))}for(let h=0;h<11;h++)d(r,.028,M=>[1.84+h*.019,-.07+.19*o(M)*a(1-h*h/101),.19*s(M)*a(1-h*h/101)]);for(let h=0;h<3;h++)f("#8fabb9",.013,22,M=>[-2.6-M*(.65+h*.28),.19+h*.14+.1*M*M,.1*h]);return n}var Vn=n=>document.getElementById(n),wl={X:new O(1,0,0),Y:new O(0,1,0),Z:new O(0,0,1)},Th={Move:["View","X","Y","Z"],Rotate:["View","X","Y","Z","Free"],Scale:["All","X","Y","Z"]},Eh=new Qe;function S_(n,e){let t=new Tn,i=new O;for(let{p:l}of n)for(let c=0;c<l.length;c+=4)t.expandByPoint(i.fromArray(l,c));let r=e||t.getCenter(new O),s=_r(),o=-i.copy(r).applyMatrix4(s.matrixWorldInverse).z,a=tn()*(Je.flat?1:Math.max(.01,o)/Je.d);return{pivot:r,unit:a,right:wl.X.clone().applyQuaternion(s.quaternion),up:wl.Y.clone().applyQuaternion(s.quaternion),normal:wl.Z.clone().applyQuaternion(s.quaternion)}}function b_({pivot:n,unit:e,right:t,up:i,normal:r},s,o,a,l,c){let u=wl[o],f=Math.abs(a)>=Math.abs(l)?a:-l,d=new Qe,m,g=1;if(s==="Move"){c&&!u&&(Math.abs(a)>=Math.abs(l)?l=0:a=0);let v=u?u.clone().multiplyScalar(f*e):t.multiplyScalar(a*e).addScaledVector(i,-l*e);d.makeTranslation(v),m=(u?o+" "+f.toFixed(0):a.toFixed(0)+" / "+(-l).toFixed(0))+" px"}else{if(s==="Rotate"){let v=o==="Free",p=v?i.multiplyScalar(a).addScaledVector(t,l).normalize():u||r,h=(v?Math.hypot(a,l):f)*.6;c&&(h=Math.round(h/15)*15),h&&d.makeRotationAxis(p,Jn.degToRad(h)),m=h.toFixed(1)+"\xB0"}else{let v=Jn.clamp(2**(f/120),.05,20);u||(g=v),d.makeScale(...["X","Y","Z"].map(p=>!u||o===p?v:1)),m=Math.round(v*100)+"%"}d.premultiply(new Qe().makeTranslation(n)),d.multiply(new Qe().makeTranslation(-n.x,-n.y,-n.z))}return{matrix:d,radius:g,label:m}}function w_(n,e,t){let i=new O;return new Map([...n].map(r=>{let s=r.p.slice();for(let a=0;a<s.length;a+=4)i.fromArray(s,a).applyMatrix4(e).toArray(s,a),s[a+3]*=t;let o={...r,p:s};return r.normal&&(o.normal=i.fromArray(r.normal).transformDirection(e).toArray()),[r,o]}))}function ep({begin:n,finish:e,placement:t}){let i="Move",r="View",s=!1,o=null,a=Vn("transform"),l=Vn("pad"),c=Vn("readout"),u=Vn("stick");function f(){c.textContent=r==="View"&&i==="Move"||r==="Free"?"Drag in any direction":"Drag right or up to increase",u.style.transform=""}function d(){for(let p of Vn("modes").children)p.classList.toggle("on",p.dataset.mode===i);let v=Th[i].map(p=>{let h=document.createElement("button");return h.textContent=p,h.dataset.dir=p,h.classList.toggle("on",p===r),h.onclick=()=>{r=p,d()},h});Vn("directions").replaceChildren(...v),u.replaceChildren(document.querySelector('[data-mode="'+i+'"] svg').cloneNode(!0)),Vn("snapEdit").disabled=i==="Scale",Vn("snapEdit").classList.toggle("on",s&&i!=="Scale"),f()}for(let v of Vn("modes").children)v.onclick=()=>{i=v.dataset.mode,Th[i].includes(r)||(r=Th[i][0]),d()};Vn("snapEdit").onclick=()=>{s=!s,d()},l.onpointerdown=v=>{if(o||v.button!==0)return;let p=t(),h=p?[]:n();!p&&!h?.size||(l.setPointerCapture(v.pointerId),o={id:v.pointerId,x:v.clientX,y:v.clientY,lines:h,target:p,frame:S_(h,p?.center)},l.classList.add("held"))};function m(v){if(v.pointerId!==o?.id)return;let p=v.clientX-o.x,h=v.clientY-o.y;!o.track&&Math.hypot(p,h)>3&&(o.track=Math.abs(p)>=Math.abs(h)?"x":"y");let M=r!=="Free"&&!(i==="Move"&&r==="View"),b=M&&o.track==="y"?0:p,x=M&&o.track==="x"?0:h,w=b_({...o.frame,right:o.frame.right.clone(),up:o.frame.up.clone()},i,r,b,x,s);c.textContent=w.label;let _=Math.min(1,24/(Math.hypot(p,h)||1));u.style.transform="translate("+p*_+"px,"+h*_+"px)",o.target?o.target.preview(w.matrix):dh(w.matrix),o.result=w}function g(){o&&(o.target?o.target.preview(Eh):dh(Eh),o=null,l.classList.remove("held"),f())}return l.onpointermove=m,l.onpointerup=v=>{if(v.pointerId!==o?.id)return;m(v);let{lines:p,result:h,track:M,target:b}=o;g(),M&&!h.matrix.equals(Eh)&&(b?b.commit(h.matrix):e(w_(p,h.matrix,h.radius)))},l.onpointercancel=l.onlostpointercapture=v=>{v.pointerId===o?.id&&g()},l.oncontextmenu=v=>v.preventDefault(),d(),{busy:()=>!!o,cancel:g,reset(){i="Move",r="View",s=!1,d()},show(v){a.hidden=!v,Vn("count").textContent=typeof v=="string"?v:v+" selected"}}}var pt=n=>document.getElementById(n);function tp(n,e,t,i,r){let s=pt("amount"),o=pt("guideTip"),a=pt("guideType"),l=n==="Bend",c=n==="Loft",u=fl.includes(n),f=[],d=null,m,g,v=!1,p=tn()*Math.min(innerWidth,innerHeight)*.49;function h(_,S,A,y){pt("param").textContent=_,s.min=S,s.max=A,s.value=y}function M(){let _=Number(s.value);pt("measure").textContent=_+(u?"":"%");try{u?(d.segments=_,t.show(d.kind),bi(d)):c?(o.textContent=f.length+" rails \xB7 Tap strokes in order",pt("undoRail").disabled=!f.length,Si(e.strokes,new Set(f)),d=f.length<2?null:id(f,_/100),bi(d)):(d=g?sd(m,g,_/100):null,bi(d||m.sheet,m.weights))}catch(S){d=null,bi(l?m.sheet:null,m?.weights),r(S.message)}pt("doneGuide").disabled=!d}function b(){let _=td(a.value,p);d&&(_.matrix=d.matrix),d=_,h("Segments",d.kind==="Cube"?1:d.kind==="Sphere"?6:3,d.kind==="Cube"?24:64,d.segments),M()}function x(_){m=rd(e.guide,_r(),_),v=_,pt("bendAxis").textContent=_?"Direction \xB7 Down":"Direction \xB7 Across",M()}function w(_){_&&!d||(t.cancel(),pt("editor").classList.remove("building"),pt("builder").hidden=pt("guideActions").hidden=!0,s.oninput=a.onchange=pt("bendAxis").onclick=pt("undoRail").onclick=null,pt("cancelGuide").onclick=pt("doneGuide").onclick=null,i(_?d:null))}return pt("guideTitle").textContent=u?"Primitive shape":n,pt("undoRail").hidden=!c,pt("bendAxis").hidden=!l,a.hidden=!u,l?(o.textContent="Trace an arc from the orange edge. Drag the slider to adjust depth.",h("Bend depth",-200,200,100),x(!1)):c?(h("Tension",0,100,65),M()):(o.textContent="Use the pad to position the guide.",a.value=n,t.reset(),b()),s.oninput=M,a.onchange=b,pt("bendAxis").onclick=()=>{try{x(!v)}catch(_){r(_.message)}},pt("undoRail").onclick=()=>{f.pop(),M()},pt("cancelGuide").onclick=()=>w(!1),pt("doneGuide").onclick=()=>w(!0),pt("editor").classList.add("building"),pt("builder").hidden=pt("guideActions").hidden=!1,{solid:u,isLoft:c,isBend:l,cancel:()=>w(!1),placement(){return!u||!d?null:{center:yd(),preview:Md,commit:_=>{d.matrix=new Qe().fromArray(d.matrix).premultiply(_).toArray(),M()}}},trace(_){if(_.length<3){r("Trace a longer arc.");return}g=_,M()},add(_){for(let S of _)if(!f.includes(S)){if(f.length>=32){r("A loft can use up to 32 rails.");break}f.push(S)}M()}}}var oo,Al,Rt=null,ne=n=>document.getElementById(n),Hn=ne("stage"),vn=ne("menu"),ln="pen",Tl=!1,Ei,we,qi=[],fs=[],np,qt,Ch=0,Ie=null,xn=new Map,wt=null,yr=null,rp=0,vt=new Set,Ai=Vd({pen:()=>Dt("pen"),toast:Ve,persist(n,e){we={...we,activeBrush:n,presets:e},br()}}),Ti=()=>ln==="select"||ln==="subtract",nn=[],ti=()=>we?.images?.find(n=>n.mode==="trace"),sp=Dd(Il,n=>Ai.color(n),Ve),Dn=zd({imageAction:Il,state:()=>({doc:we,selected:vt}),toast:Ve,edit:Vt,activate(n){we={...we,...n},Mr(),br()},pick(n){Dt("select"),Sr(new Set(n))},saveGuide:hp,useGuide:n=>{if(ti())return Ph();Vt({guide:n}),Dt("pen")},hideBrush:()=>Ai.hide()}),rn=Bd(Ve,()=>{Dn.close(),Ai.hide()},Sd);for(let n of["openStage","brushes","size","alpha"])ne(n).addEventListener("click",rn.hide);ne("reflect").onclick=()=>{let n=_h(vt,rn.mask);if(!n.length)return Ve("Selection lies on the mirror plane");Vt({strokes:we.strokes.concat(n)},new Set(n))};var Yi=ep({placement:()=>Rt?.placement(),begin:()=>!Ie&&!wt&&Ti()?vt:null,finish:n=>Vt({strokes:we.strokes.map(e=>n.get(e)||e)},new Set(n.values()))});function lo(n=vt){let e=Ti();ne("selection").hidden=!e,ne("guideTools").hidden=ln!=="guide",ne("bend").disabled=!we?.guide,ne("surface").hidden=e,ne("close").hidden=e||!we?.guide&&!ti(),ne("polarity").textContent=ln==="subtract"?"Deselect":"Select",ne("select").classList.toggle("on",e),ne("editor").classList.toggle("selecting",e);for(let t of["clearPick","duplicate","removePick","reflect"])ne(t).disabled=!n.size;Yi.show(e?n.size:0)}function Sr(n){vt=n,Dn.refresh(),Si(nn,vt),lo()}ne("pickAll").onclick=()=>Sr(new Set(nn));ne("clearPick").onclick=()=>Sr(new Set);ne("duplicate").onclick=()=>{if(!vt.size)return;let n=we.strokes.filter(e=>vt.has(e)).map(e=>({...e,p:e.p.slice()}));Vt({strokes:we.strokes.concat(n)},new Set(n)),Ve(n.length+" copied in place \xB7 Drag Move to separate",2e3)};ne("removePick").onclick=()=>{vt.size&&Vt({strokes:we.strokes.filter(n=>!vt.has(n))})};function Ve(n,e=2400){clearTimeout(np),ne("toast").hidden=!n,ne("toast").textContent=n,e&&(np=setTimeout(()=>Ve("",0),e))}async function br(){let n=++Ch;if(ne("saved").textContent="Saving\u2026",!qt)return ne("saved").textContent="Session only",!1;try{return await Wd(qt,Al,{...we,camera:ls()}),n===Ch&&(ne("saved").textContent="Saved locally"),!0}catch(e){return ne("saved").textContent="Save failed",Ve(e.message+" Export a backup.",5e3),!1}}function Mr(){if(nn=gr(we),vt.size){let n=new Set(nn);vt=new Set([...vt].filter(e=>n.has(e)))}Dn.refresh(),Si(nn,vt),bi(ti()?null:we.guide),to(we.images),sp(we.images),ne("surface").lastChild.textContent=ti()?"Tracing image":we.guide?we.guide.kind+" guide":"Add guide",ne("close").hidden=!we.guide,ne("undo").disabled=!qi.length,ne("redo").disabled=!fs.length,lo()}function Vt(n,e=new Set){qi.push({doc:we,selected:vt}),qi.length>60&&qi.shift(),vt=e,fs=[],we={...we,...n},Mr(),br()}function op(n,e){if(!n.length||Ie||Rt)return;e.push({doc:we,selected:vt}),Dn.clear();let t=n.pop();we=we.activeBrush?{...t.doc,activeBrush:we.activeBrush,presets:we.presets}:t.doc,vt=Ti()?t.selected:new Set,Mr(),br()}async function T_(n){let[e,t]=await Promise.all([Xi(qt,"library",n),Xi(qt,"docs",n)]);if(!e||!t)throw Error("Project unavailable. Refresh the library.");Cl(e,t)}function Cl(n,e){co(),Ch++,vt=new Set,Al=n,Ei=n.name,qi=[],fs=[],Dn.close(),rn.reset(),we=Jf(e),Ai.init(e),ne("library").hidden=!0,ne("editor").hidden=!1,ph(e.camera),ne("name").textContent=Ei,Dt("pen"),Mr(),ne("saved").textContent=qt?"Saved locally":"Session only",qt&&localStorage.setItem("arcline-active",Ei),Ve(Ei==="Cloud Racer"?"Drag to orbit \xB7 Pinch to zoom":"Draw with your pen \xB7 One finger orbits",3e3)}async function ap(){!qt||Ie||await br()&&(Dn.close(),nn=[],we=null,Ei=null,qi=[],fs=[],vt=new Set,Si([]),bi(null),to(),sp(),oo.show())}ne("backHome").onclick=ap;function us(n,e){let t=(typeof n=="string"?ne(n):n).getBoundingClientRect();vn.replaceChildren();for(let[i,r]of e){let s=document.createElement("button");s.textContent=i,s.classList.toggle("danger",i==="Delete"),s.onclick=()=>{vn.hidden=!0,r()},vn.append(s)}vn.hidden=!1,vn.style.left=Math.max(6,Math.min(innerWidth-vn.offsetWidth-6,t.left))+"px",vn.style.top=Math.max(4,Math.min(innerHeight-vn.offsetHeight-4,t.top<innerHeight/2?t.bottom+10:t.top-vn.offsetHeight-10))+"px",vn.scrollTop=0}document.addEventListener("pointerdown",n=>{if(Yi.busy()||Ie&&n.target!==Hn){n.preventDefault(),n.stopPropagation();return}vn.contains(n.target)||(vn.hidden=!0)},!0);ne("files").onclick=()=>us("files",[["Project library",ap],["\uFF0B New sketch",Rh],["Export image",()=>Pd(we,Ei,Ve)],["Export 3D model",()=>Ld(we,Ei,Ve)],["Export project",E_],["Import project",()=>ne("backup").click()]]);function E_(){try{bl(Ei,{...we,camera:ls()}),Ve("Download requested \xB7 Check Downloads for your .arcline.json file")}catch(n){Ve(n.message,5e3)}}ne("backup").onchange=async n=>{let e=n.target.files[0];if(n.target.value="",!!e){if(!qt){Ve("Device storage unavailable. Enable storage to import.",5e3);return}try{let{name:t,data:i}=await Kd(e),r=await bh(qt,t,i,oo.folder());Cl(r,i),Ve("Imported as "+r.name,3500)}catch(t){Ve(t.message,5e3)}}};async function Rh(){try{let n="Sketch "+new Date().toLocaleTimeString("en-GB"),e=ls();gl();let t={strokes:[],guide:yl("Plane"),camera:ls()};ph(e);let i=qt?await bh(qt,n,t,oo.folder()):{name:n};Cl(i,t)}catch(n){Ve(n.message,5e3)}}ne("add").onclick=Rh;ne("undo").onclick=()=>op(qi,fs);ne("redo").onclick=()=>op(fs,qi);var Ln=ne("eraseCursor"),ei=ne("eraseSize"),Qn=!1;try{let n=Number(localStorage.getItem("arcline-eraser"));n>=2&&n<=160&&(ei.value=n)}catch{}function Ih(n,e){Ln.style.left=n+"px",Ln.style.top=e+"px",Ln.hidden=!1}function Rl(){let n=ln==="erase";Ln.hidden=!0,Ln.style.width=Ln.style.height=ei.value+"px",Ln.classList.toggle("whole",Qn),ne("editor").classList.toggle("erasing",n),ne("eraseTools").hidden=!n,ne("eraseValue").textContent=ei.value+" px",ne("erase").lastChild.textContent=n&&Qn?"Vacuum":"Erase",ne("eraseTip").textContent=Qn?"Remove entire strokes on contact.":"Cut through the center of a stroke.";for(let e of["partial","vacuum"]){let t=e==="vacuum"===Qn;ne(e).classList.toggle("on",t),ne(e).setAttribute("aria-pressed",String(t))}}ei.oninput=()=>{Rl(),Ih(innerWidth/2,innerHeight/2);try{localStorage.setItem("arcline-eraser",ei.value)}catch{}};ei.onchange=ei.onpointerup=ei.onblur=()=>{Ln.hidden=!0};ne("partial").onclick=()=>{Qn=!1,Rl()};ne("vacuum").onclick=()=>{Qn=!0,Rl()};Hn.onpointerleave=()=>{Ln.hidden=!0};function Dt(n){if(n==="guide"&&ti())return Ph();if(Dn.clear(),!Rt){n!=="pen"&&Ai.hide(),ne("inject").classList.toggle("on",n==="inject"),!["select","subtract"].includes(n)&&vt.size&&Sr(new Set),ln=n;for(let e of["pen","guide","erase"])ne(e).classList.toggle("on",e===n);lo(),n==="erase"?rn.hide():Qn=!1,Rl(),Hn.style.cursor=n==="erase"?"none":"crosshair",n==="guide"?Ve("Trace a profile to make a curved sheet",0):Ve("")}}for(let n of["pen","erase","guide"])ne(n).onclick=()=>{n==="pen"&&ln==="pen"?rn.toggleCorrection():(n==="erase"&&(Qn=ln==="erase"&&!Qn),Dt(n))};ne("select").onclick=()=>{Dt(ln==="select"?"subtract":"select"),Ve(ln==="select"?"Sweep across strokes to add \xB7 Tap Select again to subtract":"Sweep across strokes to remove",1900)};function Ph(){Ve("Tap \xD7 beside Tracing image before making a guide.")}function Lh(n){return Kf(n,_r(),Je.target,tn())}function El(n,e){let t=(we.images||[]).map(i=>i.mode===e.mode&&["trace","board"].includes(e.mode)?{...i,mode:"view"}:i);t[n]=e,Vt({images:t})}function lp(n,e){Dn.close(),rn.hide(),Ai.hide(),Dt("pen"),bi(null),Rt=jf(e,n,we.images||[],Yi,to,Lh,t=>{Rt=null,t?(El(n,t),Ve(t.mode==="board"?"Drag the board handle to move \xB7 Pinch to zoom":"Trace inside the blue border \xB7 \xD7 stops tracing")):Mr()})}function Il(n,e,t){if(Rt||Ie||!we)return;let i=we.images||[],r=i[e];if(n==="import"){if(i.length>=2)return Ve("Two images per sketch \xB7 Remove a reference to add another");ne("photoFile").click();return}if(r){if(n==="place"){lp(e,{...r,mode:"trace",matrix:r.mode==="board"?Lh(r):r.matrix});return}if(n==="preview"){r.mode==="board"?ne("boardPhoto").style.opacity=t/100:to(i.map((s,o)=>e===o?{...s,opacity:t}:s));return}if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Vt({images:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Image name",r.name)?.trim().slice(0,80);s&&El(e,{...r,name:s});return}if(n==="opacity"){El(e,{...r,opacity:t});return}Dt("pen"),El(e,{...r,mode:n}),(n==="trace"||n==="board")&&Dn.close()}}ne("photoFile").onchange=async n=>{let e=n.target.files[0],t=Al;if(n.target.value="",!!e)try{Ve("Preparing reference\u2026",0);let i=await $f(e);if(!we||t!==Al)return;let r=we.images?.length||0;if(Rt||Ie||r>=2)return Ve("Finish the current action and try importing again.");lp(r,{...i,matrix:Lh(i)})}catch(i){Ve(i.message,4500)}};function ao(n){if(!(Rt||Ie)){if(ti())return Ph();if(n==="Bend"&&!we.guide){Ve("Add a guide before bending.");return}if(n==="Loft"&&nn.length<2){Ve("Draw at least two strokes before lofting.");return}rn.hide(),Dn.close(),Dt("guide"),Ve("");try{Rt=tp(n,{...we,strokes:nn},Yi,e=>{Rt=null,Dt("pen"),e?Vt({guide:e}):Mr()},Ve)}catch(e){Dt("pen"),Mr(),Ve(e.message)}}}var cp=fl.map(n=>[n,()=>ao(n)]);function hp(){let n=we.surfaces||[];if(n.length>=12){Ve("Remove a saved guide first. Each sketch holds 12.");return}Vt({surfaces:[...n,we.guide],guide:null}),Dt("pen"),Ve("Guide saved \xB7 Find it under Add guide")}function A_(){us("surface",we.surfaces.map((n,e)=>[String(e+1)+" \xB7 "+n.kind,()=>{us("surface",[["Use "+n.kind+" guide",()=>{Vt({guide:n}),Dt("pen")}],["Remove saved guide",()=>{Vt({surfaces:we.surfaces.filter((t,i)=>i!==e)}),Ve("Removed \xB7 Undo to restore")}]])}]))}ne("bend").onclick=()=>ao("Bend");ne("loft").onclick=()=>ao("Loft");ne("shapes").onclick=()=>us("shapes",cp);ne("surface").onclick=()=>ti()?Dn.resources():us("surface",[["Import image",()=>Il("import")],...we.guide?[["Save guide",hp]]:[],...we.surfaces?.length?[["Saved guides ("+we.surfaces.length+")",A_]]:[],["View-facing plane",()=>C_("Plane")],["Draw a curved guide",()=>Dt("guide")],["Bend",()=>ao("Bend")],["Loft",()=>ao("Loft")],...cp,["Free ink at view depth",up]]);function C_(n){Vt({guide:yl(n)}),Dt("pen")}function up(){we.guide&&Vt({guide:null}),Dt("pen"),Ve("Free ink \xB7 strokes land at orbit depth")}ne("close").onclick=()=>ti()?Il("view",we.images.indexOf(ti())):up();ne("home").onclick=()=>gl(Ei==="Cloud Racer");ne("axis").onclick=mh;ne("grid").onclick=()=>ne("grid").classList.toggle("on",dd());ne("grid").classList.add("on");ne("projection").onclick=()=>{Je.flat=!Je.flat,Mi()};ne("finger").onclick=()=>{ne("finger").classList.toggle("on",Tl=!Tl),Ve(Tl?"Finger ink on \xB7 Two fingers pan and zoom":"One finger orbits")};ne("inject").onclick=()=>{let n=ln!=="inject";Dt(n?"inject":"pen"),n&&Ve("Touch a stroke to sample its brush",0)};ne("info").onclick=()=>ne("intro").showModal();ne("dismiss").onclick=()=>ne("intro").close();function co(){Yi.cancel(),Ln.hidden=!0,Ie=null,wt=null,xn.clear(),no([]),we&&!Rt&&(Si(nn,vt),lo())}function Dh(n){let e=n.clientX,t=n.clientY,i=Ie;if(i.inject){i.source=i.inject(e,t)||i.source;return}if(i.rails){let s=i.prev||{x:e,y:t},o=Math.max(1,Math.ceil(Math.hypot(e-s.x,t-s.y)/6));for(let a=1;a<=o;a++){let l=i.rails(s.x+(e-s.x)*a/o,s.y+(t-s.y)*a/o);l&&i.hits.add(l)}i.prev={x:e,y:t};return}if(i.pick){let s=i.prev?Math.max(1,Math.ceil(Math.hypot(e-i.prev.x,t-i.prev.y)/6)):1;for(let o=1;o<=s;o++){let a=i.pick(e+((i.prev?.x??e)-e)*(1-o/s),t+((i.prev?.y??t)-t)*(1-o/s));a&&i.working.has(a)!==(i.tool==="select")&&(i.tool==="select"?i.working.add(a):i.working.delete(a),i.dirty=!0)}i.prev={x:e,y:t};return}if(i.erase){Ih(e,t),i.erase.sweep(e,t)&&(i.dirty=!0);return}let r={x:e,y:t,pressure:n.pointerType==="pen"?n.pressure:0};rn.correct&&(Od(i,r,s=>{Ie===i&&(Ve(s==="Circle"?"Drag for radius":s==="Line"?"Move the endpoint":"Drag to bend the arc"),Nh())}),i.lock)||(i.filtered=Ml(i.filtered,i.raw,r,rn.smooth),i.raw=r,Uh(i,i.filtered))}function Uh(n,{x:e,y:t,pressure:i}){let r=n.tool==="guide"?eo(e,t):xl(e,t);if(!r){n.last=null;return}let s=tn();n.last&&n.last.distanceTo(r)<s*(n.tool==="guide"?4:1.15)||((!n.last||n.tool!=="guide"&&n.last.distanceTo(r)>s*100)&&(n.part=n.tool==="guide"?{color:"#1595bf",p:[]}:cl(Ai.get(),_r().getWorldDirection(r.clone()).negate().toArray()),n.lines.push(n.part)),n.last=r,n.tool==="guide"?n.part.p.push(...r.toArray(),s*1.5):hl(n.part,r.toArray(),s,i))}function fp(n){let e=Fd(n.path,n.lock,n.tip);if(!e)return;let t={tool:n.tool,lines:[]};for(let i of e)Uh(t,i);return t.lines}function dp(n){return rn.mask?n.concat(_h(n,rn.mask)):n}var Ah=!1;function Nh(){Ah||(Ah=!0,requestAnimationFrame(()=>{Ah=!1,R_()}))}function R_(){if(Ie){if(Ie.pick){Ie.dirty&&(fd(nn,Ie.working),lo(Ie.working),Ie.dirty=!1);return}if(Ie.erase)Ie.dirty&&(Si(Ie.erase.result(nn)),Ie.dirty=!1);else{let n=(Ie.lock?fp(Ie):Ie.lines).filter(e=>e.p.length>=8);no(Ie.tool==="pen"?dp(n):n)}}}function I_(){let n=Ie;if(Ie=null,no([]),clearTimeout(n.timer),n.raw&&rn.smooth&&!n.lock&&Uh(n,n.raw),n.path&&(n.lines=fp(n)??n.lines),n.inject){n.source?Ai.sample(n.source):Ve("No stroke found \xB7 Tap ink or cancel with the pipette");return}if(n.rails){Rt.add(n.hits);return}if(n.pick){Sr(n.working);return}if(n.erase){Ln.hidden=!0,n.erase.changed&&Vt({strokes:n.erase.result(we.strokes)});return}if(n.tool==="guide"){let e=n.lines[0]?.p||[],t=[];for(let s=0;s<e.length;s+=4)t.push(e.slice(s,s+3));if(Rt?.isBend){Rt.trace(t);return}if(t.length<2){Ve("Trace a longer profile");return}Vt({guide:yl("Curve",t)}),Dt("pen");let i=t[0],r=t.at(-1);gh(-105,Math.abs(i[1]-r[1])<.45?85:35),br(),Ve("Guide ready \xB7 Draw on the blue sheet");return}if(!n.lines.length){Ve(ti()?"Trace inside the image border":"Outside the guide \xB7 Draw on the blue area");return}for(let{p:e,flow:t}of n.lines)e.length===4&&(e.push(e[0]+e[3]*.1,e[1],e[2],e[3]),t&&t.push(t[0]));for(let e of n.lines)e.group=we.activeGroup;Vt({strokes:we.strokes.concat(dp(n.lines))})}function pp(){let[n,e]=xn.values();return{x:(n.x+e.x)/2,y:(n.y+e.y)/2,len:Math.max(1,Math.hypot(n.x-e.x,n.y-e.y))}}Hn.oncontextmenu=n=>n.preventDefault();Hn.onpointerdown=n=>{let e=n.clientX,t=n.clientY,i=n.pointerId;if(Hn.setPointerCapture(i),n.pointerType==="touch"){if(Ie?.type==="pen"||performance.now()<rp)return;if(Ln.hidden=!0,xn.set(i,{x:e,y:t}),xn.size>=2){Ie?.type==="touch"&&(Ie=null,no([]),Rt||Sr(vt)),wt={pair:pp()},yr=null;return}if(!Tl||Rt?.solid){wt={x:e,y:t,id:i,start:performance.now(),tx:e,ty:t};return}}else if(n.pointerType==="pen")(Ie||wt)&&co(),xn.clear();else if(n.button!==0||n.shiftKey){wt={x:e,y:t,id:i,pan:n.button===1};return}if(!Ie){if(Rt?.solid){wt={x:e,y:t,id:i};return}if(Ie={type:n.pointerType,id:i,tool:!Rt&&n.button===5?"erase":ln,lines:[]},Ie.tool==="erase"&&(Ie.erase=_d(nn,+ei.value/2,Qn)),Ie.tool==="pen"&&!os(we,we.groups.find(r=>r.id===we.activeGroup))){Ie=null,Ve("Active group hidden \xB7 Show it in Stage before drawing");return}Ie.tool==="inject"&&(Ie.inject=_l(nn,!0)),Rt?.isLoft&&(Ie.rails=_l(nn,!0),Ie.hits=new Set),Ti()&&Ie.tool!=="erase"&&(Ie.pick=_l(nn),Ie.working=new Set(vt)),Dh(n),Nh()}};Hn.onpointermove=n=>{let e=n.pointerId,t=n.clientX,i=n.clientY;if(!Ie&&!wt&&ln==="erase"&&n.pointerType!=="touch"&&Ih(t,i),Ie?.id===e){xn.has(e)&&xn.set(e,{x:t,y:i});let r=n.getCoalescedEvents?.();for(let s of r?.length?r:[n])Dh(s);Nh();return}if(xn.has(e)&&(xn.set(e,{x:t,y:i}),xn.size===2&&wt?.pair)){let r=wt.pair,s=pp();vl(r.x,r.y,s.x,s.y,r.len/s.len),wt.pair=s;return}if(wt?.id===e){let r=wt;r.pan?vl(r.x,r.y,t,i,1):gh(t-r.x,i-r.y),r.x=t,r.y=i}};Hn.onpointerup=n=>{let e=n.pointerId;if(wt&&(wt.id===e||wt.pair)&&br(),xn.delete(e),Ie?.id===e&&(Ie.type==="pen"&&(rp=performance.now()+120),(Ie.pick||Ie.rails||Ie.erase)&&Dh(n),Ie.lock&&(Ie.tip={x:n.clientX,y:n.clientY,pressure:Ie.tip.pressure}),I_()),wt?.id===e){let t=wt,i=performance.now();i-t.start<300&&Math.hypot(t.tx-t.x,t.ty-t.y)<9&&(yr&&i-yr.time<320&&Math.hypot(t.x-yr.x,t.y-yr.y)<30?(mh(),yr=null):yr={x:t.x,y:t.y,time:i}),wt=null}wt?.pair&&xn.size<2&&(wt=null)};Hn.onlostpointercapture=Hn.onpointercancel=n=>{(Ie?.id===n.pointerId||wt?.id===n.pointerId||xn.has(n.pointerId))&&co()};Hn.onwheel=n=>{n.preventDefault(),!Ie&&!Yi.busy()&&vl(n.clientX,n.clientY,n.clientX,n.clientY,Math.exp(n.deltaY*.001))};window.addEventListener("blur",co);window.addEventListener("resize",()=>{vn.hidden=!0,co()});window.onkeydown=n=>{if(!we||ne("intro").open||ne("imageExport").open||ne("modelExport").open||Ie||n.target.tagName==="INPUT"&&n.target!==ei)return;let e=n.key.toLowerCase();if(Yi.busy()){e==="escape"&&Yi.cancel();return}if(e==="escape"&&!ne("stagePanel").hidden){Dn.close();return}if(e==="escape"&&(!ne("studio").hidden||ln==="inject")){Ai.hide(),Dt("pen");return}if(Rt){e==="escape"?Rt.cancel():e==="Enter"&&n.target.tagName!=="BUTTON"&&ne("doneGuide").click();return}if(e==="escape"&&!ne("assistPanel").hidden){rn.hide();return}if(e==="x"&&n.shiftKey&&!n.ctrlKey&&!n.metaKey){n.preventDefault(),rn.toggleMirror();return}if(Ti()&&n.altKey&&n.shiftKey&&e==="d"){n.preventDefault(),rn.mask&&ne("reflect").click();return}if(Ti()&&e==="escape"){Sr(new Set);return}if(Ti()&&e==="a"&&(n.ctrlKey||n.metaKey)){n.preventDefault(),ne("pickAll").click();return}if(Ti()&&e==="d"&&n.shiftKey){n.preventDefault(),ne("duplicate").click();return}if(Ti()&&(e==="delete"||e==="backspace")){n.preventDefault(),ne("removePick").click();return}if(!n.ctrlKey&&!n.metaKey&&(e==="w"||e==="v")){ne("select").click();return}(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),ne(n.shiftKey?"redo":"undo").click()):!n.ctrlKey&&!n.metaKey&&["p","e","g"].includes(e)&&(e==="e"?ne("erase").click():Dt(e==="p"?"pen":"guide"))};gl(!0);var ip={strokes:Qd(),guide:null,camera:ls()};try{qt=await Hd(ip,()=>Ve("Close other Arcline tabs to finish the library upgrade.",0)),qt.onversionchange=()=>{qt.close(),Ve("Reload Arcline to update the library.",0)},oo=jd(qt,{open:T_,start:Rh,toast:Ve,popup:us}),oo.show()}catch(n){console.error(n),qt=null,Cl({name:"Cloud Racer"},ip),Ve("Storage unavailable \xB7 Session only",0)}var so=ne("offline");so.textContent="Offline mode unavailable. Use HTTPS in a supported browser.";"serviceWorker"in navigator&&isSecureContext&&(so.textContent="Preparing offline files\u2026",navigator.serviceWorker.register("./sw.js").then(async n=>{let e=n.installing;e&&e.addEventListener("statechange",()=>{e.state==="redundant"&&!n.active&&(so.textContent="Offline setup failed. Reopen online and try again.")}),await navigator.serviceWorker.ready,so.textContent="Ready offline \xB7 Sketches stay on this device. Clearing site data removes them."}).catch(()=>{so.textContent="Offline setup failed. Reopen online and try again."}));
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
