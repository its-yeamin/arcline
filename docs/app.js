var Ns=n=>document.getElementById(n),wl=n=>Math.max(0,Math.min(1,n));function Lp(n,e=0){let[t,i,r]=n.slice(1).match(/../g).map(l=>parseInt(l,16)/255),s=Math.max(t,i,r),o=s-Math.min(t,i,r);return[o?((s===t?(i-r)/o:s===i?(r-t)/o+2:(t-i)/o+4)*60+360)%360:e,s?o/s:0,s]}function Lh(n,e,t){return"#"+[5,3,1].map(i=>{let r=(i+n/60)%6;return Math.round(255*t*(1-e*Math.max(0,Math.min(r,4-r,1)))).toString(16).padStart(2,"0")}).join("")}function Tl(n,e){let t=0,i=0,r=1,s=null,o,a=n.getContext("2d"),l=(g,x,m)=>{a.beginPath(),a.arc(g,x,m,0,Math.PI*2)},c=(g,x)=>{l(g,x,7),a.lineWidth=4,a.strokeStyle="#17273f",a.stroke(),a.lineWidth=2,a.strokeStyle="#fff",a.stroke()};function u(){a.setTransform(2,0,0,2,256,256),a.clearRect(-128,-128,256,256);let g=a.createConicGradient(-Math.PI/2,0,0);for(let y=0;y<=6;y++)g.addColorStop(y/6,"hsl("+y*60+" 100% 50%)");l(0,0,110),a.lineWidth=26,a.strokeStyle=g,a.stroke();let x=a.createLinearGradient(-64,0,64,0),m=a.createLinearGradient(0,-64,0,64);x.addColorStop(0,"white"),x.addColorStop(1,Lh(t,1,1)),m.addColorStop(0,"transparent"),m.addColorStop(1,"black");for(let y of[x,m])a.fillStyle=y,a.fillRect(-64,-64,128,128);let d=t*Math.PI/180;c(110*Math.sin(d),-110*Math.cos(d)),c(i*128-64,64-r*128)}function f(g){o=Lh(t,i,r),u(),e(o,g)}function h(g){let x=n.getBoundingClientRect();return[(g.clientX-x.left)*256/x.width-128,(g.clientY-x.top)*256/x.height-128]}function p(g,x=!1){if(g.pointerId!==s?.id)return;let[m,d]=h(g);s.ring?t=(Math.atan2(m,-d)*180/Math.PI+360)%360:(i=wl(m/128+.5),r=wl(.5-d/128)),f(x)}return n.onpointerdown=g=>{if(s||g.button)return;let[x,m]=h(g),d=Math.hypot(x,m)>92;!d&&Math.max(Math.abs(x),Math.abs(m))>70||(n.setPointerCapture(g.pointerId),s={id:g.pointerId,ring:d,start:[t,i,r]},p(g))},n.onpointermove=g=>p(g),n.onpointerup=g=>{g.pointerId===s?.id&&(p(g,!0),s=null)},n.onlostpointercapture=n.onpointercancel=g=>{s?.id===g.pointerId&&([t,i,r]=s.start,s=null,f(!0))},g=>{!g||o===g||(o=g,[t,i,r]=Lp(g,t),u())}}function Dp(n,e,t,i){let r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{if(s.button||r)return;n.setPointerCapture(s.pointerId);let[o,a,l]=Lp(e());r={id:s.pointerId,h:o,s:a,v:l,x:s.clientX,y:s.clientY,original:e(),start:performance.now()}},n.onpointermove=s=>{if(s.pointerId!==r?.id)return;let{h:o,s:a,v:l,x:c,y:u,start:f}=r;performance.now()-f<300||Math.hypot(s.clientX-c,s.clientY-u)<3&&!r.color||(r.color=Lh(o,wl(a+(s.clientX-c)/150),wl(l+(u-s.clientY)/150)),t(r.color,!1))},n.onpointerup=s=>{if(s.pointerId!==r?.id)return;let o=r.color;r=null,o?t(o,!0):i()},n.onlostpointercapture=n.onpointercancel=s=>{if(r?.id===s.pointerId){let o=r.original;r=null,t(o,!1)}},n.onclick=s=>{s.detail||i()}}function Al(n,e,t,i,r,s,o=""){let a=Ns("sampleLens"),l=Ns("lensZoom"),c=l.getContext("2d");a.hidden=!1,a.style.left=Math.max(4,Math.min(innerWidth-a.offsetWidth-4,n-a.offsetWidth/2))+"px",a.style.top=(e>a.offsetHeight+35?e-a.offsetHeight-28:e+32)+"px",c.clearRect(0,0,180,180),c.imageSmoothingEnabled=!1,c.drawImage(t,Math.floor(i)-11,Math.floor(r)-11,23,23,0,0,180,180),c.lineWidth=5,c.strokeStyle="#142332",c.strokeRect(85,85,10,10),c.lineWidth=2,c.strokeStyle="white",c.strokeRect(85,85,10,10),Ns("sampleChip").style.background=s||"transparent",Ns("sampleHex").textContent=s?.toUpperCase()||"No ink",Ns("sampleDetails").textContent=o}function jr(){Ns("sampleLens").hidden=!0}var Up=n=>document.getElementById(n);function Np(n){let e=Up("finger"),t,i,r=!1;function s(){if(!i)return;let o=Math.max(1,innerWidth-52),a=Math.max(1,innerHeight-52);e.style.left=4+i.x*o+"px",e.style.top=4+i.y*a+"px",e.style.bottom="auto"}try{let o=JSON.parse(localStorage.getItem("arcline-finger"));o&&[o.x,o.y].every(a=>Number.isFinite(a)&&a>=0&&a<=1)&&(i=o)}catch{}return s(),window.addEventListener("resize",s),e.oncontextmenu=o=>o.preventDefault(),e.onpointerdown=o=>{if(t||o.button)return;r=!1;let a=e.getBoundingClientRect();t={id:o.pointerId,x:o.clientX,y:o.clientY,left:a.left,top:a.top},e.setPointerCapture(t.id)},e.onpointermove=o=>{if(t?.id!==o.pointerId||t.drawing)return;let a=o.clientX-t.x,l=o.clientY-t.y;if(!r&&Math.hypot(a,l)<8)return;r=!0;let c=u=>Math.max(0,Math.min(u,1));i={x:c((t.left+a-4)/Math.max(1,innerWidth-52)),y:c((t.top+l-4)/Math.max(1,innerHeight-52))},s()},e.onpointerup=e.onlostpointercapture=e.onpointercancel=o=>{if(t?.id===o.pointerId){if(r&&!t.drawing)try{localStorage.setItem("arcline-finger",JSON.stringify(i))}catch{}t=null,e.classList.remove("held")}},e.onclick=o=>{(!r||!o.detail)&&n()},()=>!t||r&&!t.drawing?!1:(t.drawing=r=!0,e.classList.add("held"),!0)}function Fp(n,e){let t=Up("quickMirror"),i,r;t.oncontextmenu=s=>s.preventDefault(),t.onpointerdown=s=>{s.button||(r=!1,i=setTimeout(()=>{r=!0,e()},420))},t.onpointerleave=t.onpointerup=t.onpointercancel=()=>clearTimeout(i),t.onclick=s=>{(!r||!s.detail)&&n()}}var Yy={menu:"M4 5h16M4 12h16M4 19h16",sidebar:"M2 4h20v16H2zM10 4v16M7 9l-3 3 3 3M14 9h5m-5 4h5",board:"M3 4h18v16H3zM3 8h18M6 17l4-4 3 3 2-2 3 3",drawer:"M9 5l7 7-7 7",loft:"M2 6q6-5 10 0t10 0l-2 12q-5 4-9 0t-9 0ZM8 4l-1 12m9-7-2 11",bend:"M4 19V5c8 0 4 14 16 14H4ZM13 5h6v6M12 12l7-7",tip:"M3 21 12 3l9 18H3zM7 14h10",stack:"M6 4h12a3 3 0 0 1 0 6H6a3 3 0 0 1 0-6ZM6 14h12a3 3 0 0 1 0 6H6a3 3 0 0 1 0-6Z",fullscreen:"M3 9V3h6m6 0h6v6m0 6v6h-6m-6 0H3v-6",shrink:"M9 3v6H3m12-6v6h6M3 15h6v6m6 0v-6h6",unlocked:"M6 10V7a5 5 0 0 1 10-1M4 10h16v11H4zM12 14v3",locked:"M7 10V7a5 5 0 0 1 10 0v3M4 10h16v11H4zM12 14v3",camera:"M3 6h4l2-3h6l2 3h4v14H3zM8 13a4 4 0 1 0 8 0 4 4 0 1 0-8 0",liquify:"M3 7c6 0 5-4 11-4a7 7 0 0 1 0 14c-6 0-5-4-11-4M3 10h11a2 2 0 1 0-2-2M3 17c5 0 6 4 11 4",check:"M4 12l5 5L20 6",vacuum:"M4 20h16l-2-5H6zM9 15V9a3 3 0 0 1 3-3h4a2 2 0 0 0 2-2V2M13 15v-4a1 1 0 0 1 1-1h2a6 6 0 0 0 6-6V2M8 18h8",assist:"M3 19 18 4l3 3L6 22zM15 7l2 2M11 11l2 2M7 15l2 2M4 3v6M1 6h6",mirror:"M12 2v20M9 5 2 17h7zM15 5l7 12h-7z",layers:"M2 7l10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5",eye:"M2 12Q12 -3 22 12Q12 27 2 12ZM9 12a3 3 0 1 0 6 0 3 3 0 1 0-6 0",grip:"M6 9h12M6 15h12",send:"M3 12h16M13 6l6 6-6 6M22 5v14",brush:"M9 14 18 3q2-2 3 1L11 16M10 15C3 11 7 20 2 20q10 3 9-4z",sample:"M14 5l5 5m-6-4 5 5-9 9H4v-5zM15 7l4-4a2 2 0 0 1 3 3l-4 4",select:"M4 3l16 8-7 2 5 7-3 2-5-7-4 5z",copy:"M9 9h12v12H9zM15 6V3H3v12h3",trash:"M3 6h18M9 6V3h6v3M5 6l1 15h12l1-15M10 10v7m4-7v7",move:"M3 12h18M12 3v18M6 9l-3 3 3 3M18 9l3 3-3 3M9 6l3-3 3 3M9 18l3 3 3-3",rotate:"M4 10a8 8 0 1 1 1 7M4 4v6h6",scale:"M4 14v6h6m-6 0L20 4m-6 0h6v6",frame:"M3 9V4h5M16 4h5v5M21 15v5h-5M8 20H3v-5M16 12a4 4 0 1 1-8 0 4 4 0 1 1 8 0",folder:"M2 7V5h7l3 3h10v12H2zM2 10h20",library:"M3 3h7v7H3zM14 3h7v7h-7zM3 14h7v7H3zM14 14h7v7h-7z",recent:"M21 12a9 9 0 1 1-18 0 9 9 0 1 1 18 0M12 7v5l3 2",import:"M12 16V3m-5 5 5-5 5 5M3 14v6h18v-6",search:"M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6",pen:"M4 20l5-1L21 7a2 2 0 0 0 0-3l-1-1a2 2 0 0 0-3 0L5 15zM14 6l4 4M5 15l4 4",down:"M7 10l5 5 5-5",guide:"M3 18c7 0 3-12 10-12h8c-7 0-3 12-10 12zM3 18V6h10M21 6v12H11",erase:"M9 20l-6-6L15 2l7 7-11 11H9zm-1-11 7 7M10 20h11",undo:"M9 5l-6 6 6 6M3 11h11q6 0 6 7",redo:"M15 5l6 6-6 6m6-6H10q-6 0-6 7",plus:"M12 5v14M5 12h14",force:"M12 2 4 14l4 7h8l4-7zM12 2v10m0 0a2 2 0 1 1-.01 0",home:"M3 10l9-8 9 8v10h-6v-6H9v6H3z",grid:"M6 4h12l4 16H2zM10 4 9 20m5-16 1 16M5 9h14M4 14h16",cube:"M12 2 3 7v10l9 5 9-5V7zM3 7l9 5 9-5m-9 5v10",finger:"M8 13V5a1.7 1.7 0 0 1 3.4 0v7-3a1.7 1.7 0 0 1 3.4 0v3-2a1.7 1.7 0 0 1 3.4 0v3-1a1.6 1.6 0 0 1 3.2 0v4l-3 6H10L3 14q-1-3 2-2l3 3z",plane:"M2 12l10-6 10 6-10 6zM12 6v12M7 9l10 6M7 15l10-6",x:"M6 6l12 12M6 18 18 6"};for(let n of document.querySelectorAll("[data-i]"))Zo(n);function Zo(n){n.insertAdjacentHTML("afterbegin",'<svg aria-hidden="true" viewBox="0 0 24 24"><path d="'+Yy[n.dataset.i]+'"/></svg>'),n.title&&n.setAttribute("aria-label",n.title)}var wr=n=>document.getElementById(n);function Bp(n,e,t,i){n.setAttribute("aria-pressed",String(e)),n.classList.toggle("on",e),n.title=t,n.dataset.i=i,n.replaceChildren(),Zo(n)}function Op(n,e,t){let i=[wr("fullscreen"),wr("libraryFullscreen")],r=wr("viewLock"),s=!1;function o(){let h=!!document.fullscreenElement;for(let p of i)Bp(p,h,h?"Exit fullscreen":"Enter fullscreen",h?"shrink":"fullscreen")}async function a(){try{document.fullscreenElement?await document.exitFullscreen():await document.documentElement.requestFullscreen({navigationUI:"hide"})}catch{n("Fullscreen unavailable here. Try opening Arcline in Chrome.",3500)}o()}for(let h of i)h.onclick=a;document.addEventListener("fullscreenchange",o),o();function l(h){s=h,Bp(r,h,h?"Unlock camera":"Lock camera",h?"locked":"unlocked");for(let p of["openCamera","home","projection"])wr(p).disabled=h;wr("axis").setAttribute("aria-disabled",String(h))}function c(){t(),l(!s),n(s?e()?"Guide view locked \xB7 Keep drawing":"Camera locked \xB7 Tap the padlock to navigate":"Camera unlocked")}let u=!1;r.onpointerdown=h=>{u=h.pointerType==="touch"&&e(),u&&(h.preventDefault(),c())},r.onclick=h=>{(!u||!h.detail)&&c(),u=!1};function f(){window.history.state?.arclineDrawing||window.history.pushState({arclineDrawing:!0},"")}return window.addEventListener("popstate",()=>{wr("editor").hidden||window.history.state?.arclineDrawing||(wr("menu").hidden=!0,n("Drawing still open \xB7 Back again to leave",3e3))}),wr("stage").addEventListener("pointerdown",f),{get locked(){return s},enter(){l(!1),f()},leave(){window.history.state?.arclineDrawing&&window.history.back()}}}var ym=0,Mf=1,vm=2;var bf=1,_m=2,qi=3,qn=0,An=1,Wt=2,fr=0,os=1,Sf=2,wf=3,Tf=4,Ac=5,Lr=100,Mm=101,bm=102,Sm=103,wm=104,Ec=200,Tm=201,Am=202,Em=203,ic=204,eo=205,Cm=206,Rm=207,Im=208,Pm=209,Lm=210,Dm=211,Um=212,Nm=213,Fm=214,Cc=0,Rc=1,Ic=2,as=3,Pc=4,Lc=5,Dc=6,Uc=7,Nc=0,Bm=1,Om=2,dr=0,km=1,zm=2,Vm=3,Hm=4,Gm=5,Wm=6,Xm=7;var Af=300,fs=301,ds=302,Fc=303,Bc=304,Ia=306,rc=1e3,Pr=1001,sc=1002,Yn=1003,qm=1004;var Pa=1005;var Ri=1006,Oc=1007;var zr=1008;var Di=1009,Ef=1010,Cf=1011,po=1012,kc=1013,pr=1014,vi=1015,mo=1016,zc=1017,Vc=1018,go=1020,Rf=35902,If=35899,Pf=1021,Lf=1022,Zn=1023,to=1026,xo=1027,Df=1028,La=1029,Uf=1030,Hc=1031;var Gc=1033,Da=33776,Ua=33777,Na=33778,Fa=33779,Wc=35840,Xc=35841,qc=35842,Yc=35843,Zc=36196,$c=37492,Jc=37496,Kc=37808,jc=37809,Qc=37810,eu=37811,tu=37812,nu=37813,iu=37814,ru=37815,su=37816,ou=37817,au=37818,lu=37819,cu=37820,uu=37821,hu=36492,fu=36494,du=36495,pu=36283,mu=36284,gu=36285,xu=36286;var ia=2300,oc=2301,nc=2302,lf=2400,cf=2401,uf=2402;var Ym=3200,Zm=3201;var Nf=0,$m=1,mr="",tn="srgb",ls="srgb-linear",ra="linear",_t="srgb";var ss=7680;var hf=519,Jm=512,Km=513,jm=514,Ff=515,Qm=516,eg=517,tg=518,ng=519,ff=35044;var Bf="300 es",yi=2e3,sa=2001;var ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){let i=this._listeners;return i===void 0?!1:i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){let i=this._listeners;if(i===void 0)return;let r=i[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let i=t[e.type];if(i!==void 0){e.target=this;let r=i.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],kp=1234567,Ks=Math.PI/180,no=180/Math.PI;function yo(){let n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Dn[n&255]+Dn[n>>8&255]+Dn[n>>16&255]+Dn[n>>24&255]+"-"+Dn[e&255]+Dn[e>>8&255]+"-"+Dn[e>>16&15|64]+Dn[e>>24&255]+"-"+Dn[t&63|128]+Dn[t>>8&255]+"-"+Dn[t>>16&255]+Dn[t>>24&255]+Dn[i&255]+Dn[i>>8&255]+Dn[i>>16&255]+Dn[i>>24&255]).toLowerCase()}function nt(n,e,t){return Math.max(e,Math.min(t,n))}function Of(n,e){return(n%e+e)%e}function Zy(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function $y(n,e,t){return n!==e?(t-n)/(e-n):0}function na(n,e,t){return(1-t)*n+t*e}function Jy(n,e,t,i){return na(n,e,1-Math.exp(-t*i))}function Ky(n,e=1){return e-Math.abs(Of(n,e*2)-e)}function jy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Qy(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function ev(n,e){return n+Math.floor(Math.random()*(e-n+1))}function tv(n,e){return n+Math.random()*(e-n)}function nv(n){return n*(.5-Math.random())}function iv(n){n!==void 0&&(kp=n);let e=kp+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function rv(n){return n*Ks}function sv(n){return n*no}function ov(n){return(n&n-1)===0&&n!==0}function av(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function lv(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function cv(n,e,t,i,r){let s=Math.cos,o=Math.sin,a=s(t/2),l=o(t/2),c=s((e+i)/2),u=o((e+i)/2),f=s((e-i)/2),h=o((e-i)/2),p=s((i-e)/2),g=o((i-e)/2);switch(r){case"XYX":n.set(a*u,l*f,l*h,a*c);break;case"YZY":n.set(l*h,a*u,l*f,a*c);break;case"ZXZ":n.set(l*f,l*h,a*u,a*c);break;case"XZX":n.set(a*u,l*g,l*p,a*c);break;case"YXY":n.set(l*p,a*u,l*g,a*c);break;case"ZYZ":n.set(l*g,l*p,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function Js(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function kn(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Pt={DEG2RAD:Ks,RAD2DEG:no,generateUUID:yo,clamp:nt,euclideanModulo:Of,mapLinear:Zy,inverseLerp:$y,lerp:na,damp:Jy,pingpong:Ky,smoothstep:jy,smootherstep:Qy,randInt:ev,randFloat:tv,randFloatSpread:nv,seededRandom:iv,degToRad:rv,radToDeg:sv,isPowerOfTwo:ov,ceilPowerOfTwo:av,floorPowerOfTwo:lv,setQuaternionFromProperEuler:cv,normalize:kn,denormalize:Js},Ke=class n{constructor(e=0,t=0){n.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*i-o*r+e.x,this.y=s*r+o*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Fn=class{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,o,a){let l=i[r+0],c=i[r+1],u=i[r+2],f=i[r+3],h=s[o+0],p=s[o+1],g=s[o+2],x=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=h,e[t+1]=p,e[t+2]=g,e[t+3]=x;return}if(f!==x||l!==h||c!==p||u!==g){let m=1-a,d=l*h+c*p+u*g+f*x,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let T=Math.sqrt(_),S=Math.atan2(T,d*y);m=Math.sin(m*S)/T,a=Math.sin(a*S)/T}let v=a*y;if(l=l*m+h*v,c=c*m+p*v,u=u*m+g*v,f=f*m+x*v,m===1-a){let T=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=T,c*=T,u*=T,f*=T}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,i,r,s,o){let a=i[r],l=i[r+1],c=i[r+2],u=i[r+3],f=s[o],h=s[o+1],p=s[o+2],g=s[o+3];return e[t]=a*g+u*f+l*p-c*h,e[t+1]=l*g+u*h+c*f-a*p,e[t+2]=c*g+u*p+a*h-l*f,e[t+3]=u*g-a*f-l*h-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let i=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(i/2),u=a(r/2),f=a(s/2),h=l(i/2),p=l(r/2),g=l(s/2);switch(o){case"XYZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"YXZ":this._x=h*u*f+c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"ZXY":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f-h*p*g;break;case"ZYX":this._x=h*u*f-c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f+h*p*g;break;case"YZX":this._x=h*u*f+c*p*g,this._y=c*p*f+h*u*g,this._z=c*u*g-h*p*f,this._w=c*u*f-h*p*g;break;case"XZY":this._x=h*u*f-c*p*g,this._y=c*p*f-h*u*g,this._z=c*u*g+h*p*f,this._w=c*u*f+h*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,i=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],h=i+a+f;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(i>a&&i>f){let p=2*Math.sqrt(1+i-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-i-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<1e-8?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(nt(this.dot(e),-1,1)))}rotateTowards(e,t){let i=this.angleTo(e);if(i===0)return this;let r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let i=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-i*c,this._z=s*u+o*c+i*l-r*a,this._w=o*u-i*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let i=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+i*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=i,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*i+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=o*f+this._w*h,this._x=i*f+this._x*h,this._y=r*f+this._y*h,this._z=s*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},F=class n{constructor(e=0,t=0,i=0){n.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(zp.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(zp.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,i=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*i),u=2*(a*t-s*r),f=2*(s*i-o*t);return this.x=t+l*c+o*f-a*u,this.y=i+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let i=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-i*l,this.z=i*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return Dh.copy(this).projectOnVector(e),this.sub(Dh)}reflect(e){return this.sub(Dh.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let i=this.dot(e)/t;return Math.acos(nt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){let r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Dh=new F,zp=new Fn,it=class n{constructor(e,t,i,r,s,o,a,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c)}set(e,t,i,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[3],l=i[6],c=i[1],u=i[4],f=i[7],h=i[2],p=i[5],g=i[8],x=r[0],m=r[3],d=r[6],y=r[1],_=r[4],v=r[7],T=r[2],S=r[5],A=r[8];return s[0]=o*x+a*y+l*T,s[3]=o*m+a*_+l*S,s[6]=o*d+a*v+l*A,s[1]=c*x+u*y+f*T,s[4]=c*m+u*_+f*S,s[7]=c*d+u*v+f*A,s[2]=h*x+p*y+g*T,s[5]=h*m+p*_+g*S,s[8]=h*d+p*v+g*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-i*s*u+i*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,h=a*l-u*s,p=c*s-o*l,g=t*f+i*h+r*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=f*x,e[1]=(r*c-u*i)*x,e[2]=(a*i-r*o)*x,e[3]=h*x,e[4]=(u*t-r*l)*x,e[5]=(r*s-a*t)*x,e[6]=p*x,e[7]=(i*l-c*t)*x,e[8]=(o*t-i*s)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Uh.makeScale(e,t)),this}rotate(e){return this.premultiply(Uh.makeRotation(-e)),this}translate(e,t){return this.premultiply(Uh.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Uh=new it;function kf(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function oa(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function ig(){let n=oa("canvas");return n.style.display="block",n}var Vp={};function io(n){n in Vp||(Vp[n]=!0,console.warn(n))}function rg(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}var Hp=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Gp=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function uv(){let n={enabled:!0,workingColorSpace:ls,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===_t&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===_t&&(r.r=js(r.r),r.g=js(r.g),r.b=js(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===mr?ra:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),n.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),n.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],i=[.3127,.329];return n.define({[ls]:{primaries:e,whitePoint:i,transfer:ra,toXYZ:Hp,fromXYZ:Gp,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:tn},outputColorSpaceConfig:{drawingBufferColorSpace:tn}},[tn]:{primaries:e,whitePoint:i,transfer:_t,toXYZ:Hp,fromXYZ:Gp,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:tn}}}),n}var lt=uv();function cr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function js(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fs,ac=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let i;if(e instanceof HTMLCanvasElement)i=e;else{Fs===void 0&&(Fs=oa("canvas")),Fs.width=e.width,Fs.height=e.height;let r=Fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),i=Fs}return i.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=oa("canvas");t.width=e.width,t.height=e.height;let i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);let r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=cr(s[o]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(cr(t[i]/255)*255):t[i]=cr(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},hv=0,ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hv++}),this.uuid=yo(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Nh(r[o].image)):s.push(Nh(r[o]))}else s=Nh(r);i.url=s}return t||(e.images[this.uuid]=i),i}};function Nh(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?ac.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var fv=0,Fh=new F,nn=class n extends ur{constructor(e=n.DEFAULT_IMAGE,t=n.DEFAULT_MAPPING,i=Pr,r=Pr,s=Ri,o=zr,a=Zn,l=Di,c=n.DEFAULT_ANISOTROPY,u=mr){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:fv++}),this.uuid=yo(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ke(0,0),this.repeat=new Ke(1,1),this.center=new Ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(Fh).x}get height(){return this.source.getSize(Fh).y}get depth(){return this.source.getSize(Fh).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&i&&r.isVector2&&i.isVector2||r&&i&&r.isVector3&&i.isVector3||r&&i&&r.isMatrix3&&i.isMatrix3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let i={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Af)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case rc:e.x=e.x-Math.floor(e.x);break;case Pr:e.x=e.x<0?0:1;break;case sc:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case rc:e.y=e.y-Math.floor(e.y);break;case Pr:e.y=e.y<0?0:1;break;case sc:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=Af;nn.DEFAULT_ANISOTROPY=1;var It=class n{constructor(e=0,t=0,i=0,r=1){n.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,i=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*i+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*i+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*i+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*i+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],h=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(u-h)<.01&&Math.abs(f-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+h)<.1&&Math.abs(f+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let _=(c+1)/2,v=(p+1)/2,T=(d+1)/2,S=(u+h)/4,A=(f+x)/4,M=(g+m)/4;return _>v&&_>T?_<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(_),r=S/i,s=A/i):v>T?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=S/r,s=M/r):T<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(T),i=A/s,r=M/s),this.set(i,r,s,t),this}let y=Math.sqrt((m-g)*(m-g)+(f-x)*(f-x)+(h-u)*(h-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(f-x)/y,this.z=(h-u)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=nt(this.x,e.x,t.x),this.y=nt(this.y,e.y,t.y),this.z=nt(this.z,e.z,t.z),this.w=nt(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=nt(this.x,e,t),this.y=nt(this.y,e,t),this.z=nt(this.z,e,t),this.w=nt(this.w,e,t),this}clampLength(e,t){let i=this.length();return this.divideScalar(i||1).multiplyScalar(nt(i,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},lc=class extends ur{constructor(e=1,t=1,i={}){super(),i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ri,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},i),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=i.depth,this.scissor=new It(0,0,e,t),this.scissorTest=!1,this.viewport=new It(0,0,e,t);let r={width:e,height:t,depth:i.depth},s=new nn(r);this.textures=[];let o=i.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(i),this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=i.depthTexture,this.samples=i.samples,this.multiview=i.multiview}_setTextureOptions(e={}){let t={minFilter:Ri,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let i=0;i<this.textures.length;i++)this.textures[i].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,i=e.textures.length;t<i;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends lc{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}},aa=class extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var cc=class extends nn{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=Yn,this.minFilter=Yn,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ct=class{constructor(e=new F(1/0,1/0,1/0),t=new F(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(Ai.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(Ai.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let i=Ai.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let i=e.geometry;if(i!==void 0){let s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ai):Ai.fromBufferAttribute(s,o),Ai.applyMatrix4(e.matrixWorld),this.expandByPoint(Ai);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),El.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),El.copy(i.boundingBox)),El.applyMatrix4(e.matrixWorld),this.union(El)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ai),Ai.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter($o),Cl.subVectors(this.max,$o),Bs.subVectors(e.a,$o),Os.subVectors(e.b,$o),ks.subVectors(e.c,$o),Tr.subVectors(Os,Bs),Ar.subVectors(ks,Os),Qr.subVectors(Bs,ks);let t=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-Qr.z,Qr.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,Qr.z,0,-Qr.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-Qr.y,Qr.x,0];return!Bh(t,Bs,Os,ks,Cl)||(t=[1,0,0,0,1,0,0,0,1],!Bh(t,Bs,Os,ks,Cl))?!1:(Rl.crossVectors(Tr,Ar),t=[Rl.x,Rl.y,Rl.z],Bh(t,Bs,Os,ks,Cl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ai).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ai).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ir=[new F,new F,new F,new F,new F,new F,new F,new F],Ai=new F,El=new ct,Bs=new F,Os=new F,ks=new F,Tr=new F,Ar=new F,Qr=new F,$o=new F,Cl=new F,Rl=new F,es=new F;function Bh(n,e,t,i,r){for(let s=0,o=n.length-3;s<=o;s+=3){es.fromArray(n,s);let a=r.x*Math.abs(es.x)+r.y*Math.abs(es.y)+r.z*Math.abs(es.z),l=e.dot(es),c=t.dot(es),u=i.dot(es);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var dv=new ct,Jo=new F,Oh=new F,zn=class{constructor(e=new F,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let i=this.center;t!==void 0?i.copy(t):dv.setFromPoints(e).getCenter(i);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Jo.subVectors(e,this.center);let t=Jo.lengthSq();if(t>this.radius*this.radius){let i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(Jo,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Oh.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Jo.copy(e.center).add(Oh)),this.expandByPoint(Jo.copy(e.center).sub(Oh))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rr=new F,kh=new F,Il=new F,Er=new F,zh=new F,Pl=new F,Vh=new F,Dr=class{constructor(e=new F,t=new F(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){kh.copy(e).add(t).multiplyScalar(.5),Il.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(kh);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Il),a=Er.dot(this.direction),l=-Er.dot(Il),c=Er.lengthSq(),u=Math.abs(1-o*o),f,h,p,g;if(u>0)if(f=o*l-a,h=o*a-l,g=s*u,f>=0)if(h>=-g)if(h<=g){let x=1/u;f*=x,h*=x,p=f*(f+o*h+2*a)+h*(o*f+h+2*l)+c}else h=s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h=-s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;else h<=-g?(f=Math.max(0,-(-o*s+a)),h=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c):h<=g?(f=0,h=Math.min(Math.max(-s,-l),s),p=h*(h+2*l)+c):(f=Math.max(0,-(o*s+a)),h=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+h*(h+2*l)+c);else h=o>0?-s:s,f=Math.max(0,-(o*h+a)),p=-f*f+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(kh).addScaledVector(Il,h),p}intersectSphere(e,t){rr.subVectors(e.center,this.origin);let i=rr.dot(this.direction),r=rr.dot(rr)-i*i,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=i-o,l=i+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){let i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,o=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,o=(e.min.y-h.y)*u),i>o||s>r||((s>i||isNaN(i))&&(i=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-h.z)*f,l=(e.max.z-h.z)*f):(a=(e.max.z-h.z)*f,l=(e.min.z-h.z)*f),i>l||a>r)||((a>i||i!==i)&&(i=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,i,r,s){zh.subVectors(t,e),Pl.subVectors(i,e),Vh.crossVectors(zh,Pl);let o=this.direction.dot(Vh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Er.subVectors(this.origin,e);let l=a*this.direction.dot(Pl.crossVectors(Er,Pl));if(l<0)return null;let c=a*this.direction.dot(zh.cross(Er));if(c<0||l+c>o)return null;let u=-a*Er.dot(Vh);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},De=class n{constructor(e,t,i,r,s,o,a,l,c,u,f,h,p,g,x,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,o,a,l,c,u,f,h,p,g,x,m)}set(e,t,i,r,s,o,a,l,c,u,f,h,p,g,x,m){let d=this.elements;return d[0]=e,d[4]=t,d[8]=i,d[12]=r,d[1]=s,d[5]=o,d[9]=a,d[13]=l,d[2]=c,d[6]=u,d[10]=f,d[14]=h,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(e){let t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){let t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,i=e.elements,r=1/zs.setFromMatrixColumn(e,0).length(),s=1/zs.setFromMatrixColumn(e,1).length(),o=1/zs.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*o,t[9]=i[9]*o,t[10]=i[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,i=e.x,r=e.y,s=e.z,o=Math.cos(i),a=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let h=o*u,p=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+g*c,t[5]=h-x*c,t[9]=-a*l,t[2]=x-h*c,t[6]=g+p*c,t[10]=o*l}else if(e.order==="YXZ"){let h=l*u,p=l*f,g=c*u,x=c*f;t[0]=h+x*a,t[4]=g*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-g,t[6]=x+h*a,t[10]=o*l}else if(e.order==="ZXY"){let h=l*u,p=l*f,g=c*u,x=c*f;t[0]=h-x*a,t[4]=-o*f,t[8]=g+p*a,t[1]=p+g*a,t[5]=o*u,t[9]=x-h*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let h=o*u,p=o*f,g=a*u,x=a*f;t[0]=l*u,t[4]=g*c-p,t[8]=h*c+x,t[1]=l*f,t[5]=x*c+h,t[9]=p*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let h=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-h*f,t[8]=g*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+g,t[10]=h-x*f}else if(e.order==="XZY"){let h=o*l,p=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=h*f+x,t[5]=o*u,t[9]=p*f-g,t[2]=g*f-p,t[6]=a*u,t[10]=x*f+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(pv,e,mv)}lookAt(e,t,i){let r=this.elements;return si.subVectors(e,t),si.lengthSq()===0&&(si.z=1),si.normalize(),Cr.crossVectors(i,si),Cr.lengthSq()===0&&(Math.abs(i.z)===1?si.x+=1e-4:si.z+=1e-4,si.normalize(),Cr.crossVectors(i,si)),Cr.normalize(),Ll.crossVectors(si,Cr),r[0]=Cr.x,r[4]=Ll.x,r[8]=si.x,r[1]=Cr.y,r[5]=Ll.y,r[9]=si.y,r[2]=Cr.z,r[6]=Ll.z,r[10]=si.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let i=e.elements,r=t.elements,s=this.elements,o=i[0],a=i[4],l=i[8],c=i[12],u=i[1],f=i[5],h=i[9],p=i[13],g=i[2],x=i[6],m=i[10],d=i[14],y=i[3],_=i[7],v=i[11],T=i[15],S=r[0],A=r[4],M=r[8],w=r[12],b=r[1],E=r[5],C=r[9],R=r[13],I=r[2],D=r[6],U=r[10],k=r[14],O=r[3],q=r[7],j=r[11],V=r[15];return s[0]=o*S+a*b+l*I+c*O,s[4]=o*A+a*E+l*D+c*q,s[8]=o*M+a*C+l*U+c*j,s[12]=o*w+a*R+l*k+c*V,s[1]=u*S+f*b+h*I+p*O,s[5]=u*A+f*E+h*D+p*q,s[9]=u*M+f*C+h*U+p*j,s[13]=u*w+f*R+h*k+p*V,s[2]=g*S+x*b+m*I+d*O,s[6]=g*A+x*E+m*D+d*q,s[10]=g*M+x*C+m*U+d*j,s[14]=g*w+x*R+m*k+d*V,s[3]=y*S+_*b+v*I+T*O,s[7]=y*A+_*E+v*D+T*q,s[11]=y*M+_*C+v*U+T*j,s[15]=y*w+_*R+v*k+T*V,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],h=e[10],p=e[14],g=e[3],x=e[7],m=e[11],d=e[15];return g*(+s*l*f-r*c*f-s*a*h+i*c*h+r*a*p-i*l*p)+x*(+t*l*p-t*c*h+s*o*h-r*o*p+r*c*u-s*l*u)+m*(+t*c*f-t*a*p-s*o*f+i*o*p+s*a*u-i*c*u)+d*(-r*a*u-t*l*f+t*a*h+r*o*f-i*o*h+i*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){let e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],h=e[10],p=e[11],g=e[12],x=e[13],m=e[14],d=e[15],y=f*m*c-x*h*c+x*l*p-a*m*p-f*l*d+a*h*d,_=g*h*c-u*m*c-g*l*p+o*m*p+u*l*d-o*h*d,v=u*x*c-g*f*c+g*a*p-o*x*p-u*a*d+o*f*d,T=g*f*l-u*x*l-g*a*h+o*x*h+u*a*m-o*f*m,S=t*y+i*_+r*v+s*T;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/S;return e[0]=y*A,e[1]=(x*h*s-f*m*s-x*r*p+i*m*p+f*r*d-i*h*d)*A,e[2]=(a*m*s-x*l*s+x*r*c-i*m*c-a*r*d+i*l*d)*A,e[3]=(f*l*s-a*h*s-f*r*c+i*h*c+a*r*p-i*l*p)*A,e[4]=_*A,e[5]=(u*m*s-g*h*s+g*r*p-t*m*p-u*r*d+t*h*d)*A,e[6]=(g*l*s-o*m*s-g*r*c+t*m*c+o*r*d-t*l*d)*A,e[7]=(o*h*s-u*l*s+u*r*c-t*h*c-o*r*p+t*l*p)*A,e[8]=v*A,e[9]=(g*f*s-u*x*s-g*i*p+t*x*p+u*i*d-t*f*d)*A,e[10]=(o*x*s-g*a*s+g*i*c-t*x*c-o*i*d+t*a*d)*A,e[11]=(u*a*s-o*f*s-u*i*c+t*f*c+o*i*p-t*a*p)*A,e[12]=T*A,e[13]=(u*x*r-g*f*r+g*i*h-t*x*h-u*i*m+t*f*m)*A,e[14]=(g*a*r-o*x*r-g*i*l+t*x*l+o*i*m-t*a*m)*A,e[15]=(o*f*r-u*a*r+u*i*l-t*f*l-o*i*h+t*a*h)*A,this}scale(e){let t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let i=Math.cos(t),r=Math.sin(t),s=1-i,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+i,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+i,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,o){return this.set(1,i,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,h=s*c,p=s*u,g=s*f,x=o*u,m=o*f,d=a*f,y=l*c,_=l*u,v=l*f,T=i.x,S=i.y,A=i.z;return r[0]=(1-(x+d))*T,r[1]=(p+v)*T,r[2]=(g-_)*T,r[3]=0,r[4]=(p-v)*S,r[5]=(1-(h+d))*S,r[6]=(m+y)*S,r[7]=0,r[8]=(g+_)*A,r[9]=(m-y)*A,r[10]=(1-(h+x))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){let r=this.elements,s=zs.set(r[0],r[1],r[2]).length(),o=zs.set(r[4],r[5],r[6]).length(),a=zs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ei.copy(this);let c=1/s,u=1/o,f=1/a;return Ei.elements[0]*=c,Ei.elements[1]*=c,Ei.elements[2]*=c,Ei.elements[4]*=u,Ei.elements[5]*=u,Ei.elements[6]*=u,Ei.elements[8]*=f,Ei.elements[9]*=f,Ei.elements[10]*=f,t.setFromRotationMatrix(Ei),i.x=s,i.y=o,i.z=a,this}makePerspective(e,t,i,r,s,o,a=yi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(i-r),h=(t+e)/(t-e),p=(i+r)/(i-r),g,x;if(l)g=s/(o-s),x=o*s/(o-s);else if(a===yi)g=-(o+s)/(o-s),x=-2*o*s/(o-s);else if(a===sa)g=-o/(o-s),x=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=h,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,i,r,s,o,a=yi,l=!1){let c=this.elements,u=2/(t-e),f=2/(i-r),h=-(t+e)/(t-e),p=-(i+r)/(i-r),g,x;if(l)g=1/(o-s),x=o/(o-s);else if(a===yi)g=-2/(o-s),x=-(o+s)/(o-s);else if(a===sa)g=-1/(o-s),x=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=h,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=g,c[14]=x,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){let i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}},zs=new F,Ei=new De,pv=new F(0,0,0),mv=new F(1,1,1),Cr=new F,Ll=new F,si=new F,Wp=new De,Xp=new Fn,ai=class n{constructor(e=0,t=0,i=0,r=n.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],h=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(nt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-nt(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wp.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wp,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xp.setFromEuler(this),this.setFromQuaternion(Xp,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ai.DEFAULT_ORDER="XYZ";var so=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},gv=0,qp=new F,Vs=new Fn,sr=new De,Dl=new F,Ko=new F,xv=new F,yv=new Fn,Yp=new F(1,0,0),Zp=new F(0,1,0),$p=new F(0,0,1),Jp={type:"added"},vv={type:"removed"},Hs={type:"childadded",child:null},Hh={type:"childremoved",child:null},mn=class n extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gv++}),this.uuid=yo(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let e=new F,t=new ai,i=new Fn,r=new F(1,1,1);function s(){i.setFromEuler(t,!1)}function o(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new De},normalMatrix:{value:new it}}),this.matrix=new De,this.matrixWorld=new De,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new so,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Yp,e)}rotateY(e){return this.rotateOnAxis(Zp,e)}rotateZ(e){return this.rotateOnAxis($p,e)}translateOnAxis(e,t){return qp.copy(e).applyQuaternion(this.quaternion),this.position.add(qp.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yp,e)}translateY(e){return this.translateOnAxis(Zp,e)}translateZ(e){return this.translateOnAxis($p,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Dl.copy(e):Dl.set(e,t,i);let r=this.parent;this.updateWorldMatrix(!0,!1),Ko.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(Ko,Dl,this.up):sr.lookAt(Dl,Ko,this.up),this.quaternion.setFromRotationMatrix(sr),r&&(sr.extractRotation(r.matrixWorld),Vs.setFromRotationMatrix(sr),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Jp),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(vv),Hh.child=e,this.dispatchEvent(Hh),Hh.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Jp),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){let o=this.children[i].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,e,xv),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ko,yv,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){let i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),h=o(e.skeletons),p=o(e.animations),g=o(e.nodes);a.length>0&&(i.geometries=a),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),h.length>0&&(i.skeletons=h),p.length>0&&(i.animations=p),g.length>0&&(i.nodes=g)}return i.object=r,i;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){let r=e.children[i];this.add(r.clone())}return this}};mn.DEFAULT_UP=new F(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ci=new F,or=new F,Gh=new F,ar=new F,Gs=new F,Ws=new F,Kp=new F,Wh=new F,Xh=new F,qh=new F,Yh=new It,Zh=new It,$h=new It,wn=class n{constructor(e=new F,t=new F,i=new F){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),Ci.subVectors(e,t),r.cross(Ci);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){Ci.subVectors(r,t),or.subVectors(i,t),Gh.subVectors(e,t);let o=Ci.dot(Ci),a=Ci.dot(or),l=Ci.dot(Gh),c=or.dot(or),u=or.dot(Gh),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let h=1/f,p=(c*l-a*u)*h,g=(o*u-a*l)*h;return s.set(1-p-g,g,p)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,t,i,r,s,o,a,l){return this.getBarycoord(e,t,i,r,ar)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ar.x),l.addScaledVector(o,ar.y),l.addScaledVector(a,ar.z),l)}static getInterpolatedAttribute(e,t,i,r,s,o){return Yh.setScalar(0),Zh.setScalar(0),$h.setScalar(0),Yh.fromBufferAttribute(e,t),Zh.fromBufferAttribute(e,i),$h.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Yh,s.x),o.addScaledVector(Zh,s.y),o.addScaledVector($h,s.z),o}static isFrontFacing(e,t,i,r){return Ci.subVectors(i,t),or.subVectors(e,t),Ci.cross(or).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ci.subVectors(this.c,this.b),or.subVectors(this.a,this.b),Ci.cross(or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return n.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return n.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return n.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return n.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return n.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let i=this.a,r=this.b,s=this.c,o,a;Gs.subVectors(r,i),Ws.subVectors(s,i),Wh.subVectors(e,i);let l=Gs.dot(Wh),c=Ws.dot(Wh);if(l<=0&&c<=0)return t.copy(i);Xh.subVectors(e,r);let u=Gs.dot(Xh),f=Ws.dot(Xh);if(u>=0&&f<=u)return t.copy(r);let h=l*f-u*c;if(h<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(i).addScaledVector(Gs,o);qh.subVectors(e,s);let p=Gs.dot(qh),g=Ws.dot(qh);if(g>=0&&p<=g)return t.copy(s);let x=p*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(i).addScaledVector(Ws,a);let m=u*g-p*f;if(m<=0&&f-u>=0&&p-g>=0)return Kp.subVectors(s,r),a=(f-u)/(f-u+(p-g)),t.copy(r).addScaledVector(Kp,a);let d=1/(m+x+h);return o=x*d,a=h*d,t.copy(i).addScaledVector(Gs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},sg={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},Ul={h:0,s:0,l:0};function Jh(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}var ke=class{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=tn){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,lt.colorSpaceToWorking(this,t),this}setRGB(e,t,i,r=lt.workingColorSpace){return this.r=e,this.g=t,this.b=i,lt.colorSpaceToWorking(this,r),this}setHSL(e,t,i,r=lt.workingColorSpace){if(e=Of(e,1),t=nt(t,0,1),i=nt(i,0,1),t===0)this.r=this.g=this.b=i;else{let s=i<=.5?i*(1+t):i+t-i*t,o=2*i-s;this.r=Jh(o,s,e+1/3),this.g=Jh(o,s,e),this.b=Jh(o,s,e-1/3)}return lt.colorSpaceToWorking(this,r),this}setStyle(e,t=tn){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=tn){let i=sg[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=js(e.r),this.g=js(e.g),this.b=js(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=tn){return lt.workingToColorSpace(Un.copy(this),e),Math.round(nt(Un.r*255,0,255))*65536+Math.round(nt(Un.g*255,0,255))*256+Math.round(nt(Un.b*255,0,255))}getHexString(e=tn){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=lt.workingColorSpace){lt.workingToColorSpace(Un.copy(this),t);let i=Un.r,r=Un.g,s=Un.b,o=Math.max(i,r,s),a=Math.min(i,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case i:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-i)/f+2;break;case s:l=(i-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=lt.workingColorSpace){return lt.workingToColorSpace(Un.copy(this),t),e.r=Un.r,e.g=Un.g,e.b=Un.b,e}getStyle(e=tn){lt.workingToColorSpace(Un.copy(this),e);let t=Un.r,i=Un.g,r=Un.b;return e!==tn?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(Rr),this.setHSL(Rr.h+e,Rr.s+t,Rr.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(Rr),e.getHSL(Ul);let i=na(Rr.h,Ul.h,t),r=na(Rr.s,Ul.s,t),s=na(Rr.l,Ul.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Un=new ke;ke.NAMES=sg;var _v=0,hr=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:_v++}),this.uuid=yo(),this.name="",this.type="Material",this.blending=os,this.side=qn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ic,this.blendDst=eo,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new ke(0,0,0),this.blendAlpha=0,this.depthFunc=as,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=hf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ss,this.stencilZFail=ss,this.stencilZPass=ss,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let i={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(i.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(i.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==os&&(i.blending=this.blending),this.side!==qn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ic&&(i.blendSrc=this.blendSrc),this.blendDst!==eo&&(i.blendDst=this.blendDst),this.blendEquation!==Lr&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==as&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==hf&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ss&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ss&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ss&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(i.textures=s),o.length>0&&(i.images=o)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,i=null;if(t!==null){let r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Ur=class extends hr{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new F,Nl=new Ke,Mv=0,ht=class{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mv++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=ff,this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)Nl.fromBufferAttribute(this,t),Nl.applyMatrix3(e),this.setXY(t,Nl.x,Nl.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=Js(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=kn(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Js(t,this.array)),t}setX(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Js(t,this.array)),t}setY(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Js(t,this.array)),t}setZ(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Js(t,this.array)),t}setW(e,t){return this.normalized&&(t=kn(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array),r=kn(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=kn(t,this.array),i=kn(i,this.array),r=kn(r,this.array),s=kn(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ff&&(e.usage=this.usage),e}};var la=class extends ht{constructor(e,t,i){super(new Uint16Array(e),t,i)}};var ca=class extends ht{constructor(e,t,i){super(new Uint32Array(e),t,i)}};var vt=class extends ht{constructor(e,t,i){super(new Float32Array(e),t,i)}},bv=0,xi=new De,Kh=new mn,Xs=new F,oi=new ct,jo=new ct,pn=new F,bt=class n extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:bv++}),this.uuid=yo(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(kf(e)?ca:la)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let s=new it().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return xi.makeRotationFromQuaternion(e),this.applyMatrix4(xi),this}rotateX(e){return xi.makeRotationX(e),this.applyMatrix4(xi),this}rotateY(e){return xi.makeRotationY(e),this.applyMatrix4(xi),this}rotateZ(e){return xi.makeRotationZ(e),this.applyMatrix4(xi),this}translate(e,t,i){return xi.makeTranslation(e,t,i),this.applyMatrix4(xi),this}scale(e,t,i){return xi.makeScale(e,t,i),this.applyMatrix4(xi),this}lookAt(e){return Kh.lookAt(e),Kh.updateMatrix(),this.applyMatrix4(Kh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let i=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];i.push(o.x,o.y,o.z||0)}this.setAttribute("position",new vt(i,3))}else{let i=Math.min(e.length,t.count);for(let r=0;r<i;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ct);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new F(-1/0,-1/0,-1/0),new F(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){let s=t[i];oi.setFromBufferAttribute(s),this.morphTargetsRelative?(pn.addVectors(this.boundingBox.min,oi.min),this.boundingBox.expandByPoint(pn),pn.addVectors(this.boundingBox.max,oi.max),this.boundingBox.expandByPoint(pn)):(this.boundingBox.expandByPoint(oi.min),this.boundingBox.expandByPoint(oi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new F,1/0);return}if(e){let i=this.boundingSphere.center;if(oi.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];jo.setFromBufferAttribute(a),this.morphTargetsRelative?(pn.addVectors(oi.min,jo.min),oi.expandByPoint(pn),pn.addVectors(oi.max,jo.max),oi.expandByPoint(pn)):(oi.expandByPoint(jo.min),oi.expandByPoint(jo.max))}oi.getCenter(i);let r=0;for(let s=0,o=e.count;s<o;s++)pn.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(pn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)pn.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(e,c),pn.add(Xs)),r=Math.max(r,i.distanceToSquared(pn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new ht(new Float32Array(4*i.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let M=0;M<i.count;M++)a[M]=new F,l[M]=new F;let c=new F,u=new F,f=new F,h=new Ke,p=new Ke,g=new Ke,x=new F,m=new F;function d(M,w,b){c.fromBufferAttribute(i,M),u.fromBufferAttribute(i,w),f.fromBufferAttribute(i,b),h.fromBufferAttribute(s,M),p.fromBufferAttribute(s,w),g.fromBufferAttribute(s,b),u.sub(c),f.sub(c),p.sub(h),g.sub(h);let E=1/(p.x*g.y-g.x*p.y);isFinite(E)&&(x.copy(u).multiplyScalar(g.y).addScaledVector(f,-p.y).multiplyScalar(E),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-g.x).multiplyScalar(E),a[M].add(x),a[w].add(x),a[b].add(x),l[M].add(m),l[w].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:e.count}]);for(let M=0,w=y.length;M<w;++M){let b=y[M],E=b.start,C=b.count;for(let R=E,I=E+C;R<I;R+=3)d(e.getX(R+0),e.getX(R+1),e.getX(R+2))}let _=new F,v=new F,T=new F,S=new F;function A(M){T.fromBufferAttribute(r,M),S.copy(T);let w=a[M];_.copy(w),_.sub(T.multiplyScalar(T.dot(w))).normalize(),v.crossVectors(S,w);let E=v.dot(l[M])<0?-1:1;o.setXYZW(M,_.x,_.y,_.z,E)}for(let M=0,w=y.length;M<w;++M){let b=y[M],E=b.start,C=b.count;for(let R=E,I=E+C;R<I;R+=3)A(e.getX(R+0)),A(e.getX(R+1)),A(e.getX(R+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new ht(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,p=i.count;h<p;h++)i.setXYZ(h,0,0,0);let r=new F,s=new F,o=new F,a=new F,l=new F,c=new F,u=new F,f=new F;if(e)for(let h=0,p=e.count;h<p;h+=3){let g=e.getX(h+0),x=e.getX(h+1),m=e.getX(h+2);r.fromBufferAttribute(t,g),s.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(i,g),l.fromBufferAttribute(i,x),c.fromBufferAttribute(i,m),a.add(u),l.add(u),c.add(u),i.setXYZ(g,a.x,a.y,a.z),i.setXYZ(x,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let h=0,p=t.count;h<p;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),o.fromBufferAttribute(t,h+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)pn.fromBufferAttribute(e,t),pn.normalize(),e.setXYZ(t,pn.x,pn.y,pn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,h=new c.constructor(l.length*u),p=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?p=l[x]*a.data.stride+a.offset:p=l[x]*u;for(let d=0;d<u;d++)h[g++]=c[p++]}return new ht(h,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new n,i=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,i);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let h=c[u],p=e(h,i);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let i=this.attributes;for(let l in i){let c=i[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,h=c.length;f<h;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let i=e.index;i!==null&&this.setIndex(i.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let h=0,p=f.length;h<p;h++)u.push(f[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jp=new De,ts=new Dr,Fl=new zn,Qp=new F,Bl=new F,Ol=new F,kl=new F,jh=new F,zl=new F,em=new F,Vl=new F,mt=class extends mn{constructor(e=new bt,t=new Ur){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,o=i.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){zl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(jh.fromBufferAttribute(f,e),o?zl.addScaledVector(jh,u):zl.addScaledVector(jh.sub(t),u))}t.add(zl)}return t}raycast(e,t){let i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Fl.copy(i.boundingSphere),Fl.applyMatrix4(s),ts.copy(e.ray).recast(e.near),!(Fl.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Fl,Qp)===null||ts.origin.distanceToSquared(Qp)>(e.far-e.near)**2))&&(jp.copy(s).invert(),ts.copy(e.ray).applyMatrix4(jp),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,ts)))}_computeIntersections(e,t,i){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,h=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,T=_;v<T;v+=3){let S=a.getX(v),A=a.getX(v+1),M=a.getX(v+2);r=Hl(this,d,e,i,c,u,f,S,A,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(a.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=a.getX(m),_=a.getX(m+1),v=a.getX(m+2);r=Hl(this,o,e,i,c,u,f,y,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=h.length;g<x;g++){let m=h[g],d=o[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,T=_;v<T;v+=3){let S=v,A=v+1,M=v+2;r=Hl(this,d,e,i,c,u,f,S,A,M),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=m,_=m+1,v=m+2;r=Hl(this,o,e,i,c,u,f,y,_,v),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function Sv(n,e,t,i,r,s,o,a){let l;if(e.side===An?l=i.intersectTriangle(o,s,r,!0,a):l=i.intersectTriangle(r,s,o,e.side===qn,a),l===null)return null;Vl.copy(a),Vl.applyMatrix4(n.matrixWorld);let c=t.ray.origin.distanceTo(Vl);return c<t.near||c>t.far?null:{distance:c,point:Vl.clone(),object:n}}function Hl(n,e,t,i,r,s,o,a,l,c){n.getVertexPosition(a,Bl),n.getVertexPosition(l,Ol),n.getVertexPosition(c,kl);let u=Sv(n,e,t,i,Bl,Ol,kl,em);if(u){let f=new F;wn.getBarycoord(em,Bl,Ol,kl,f),r&&(u.uv=wn.getInterpolatedAttribute(r,a,l,c,f,new Ke)),s&&(u.uv1=wn.getInterpolatedAttribute(s,a,l,c,f,new Ke)),o&&(u.normal=wn.getInterpolatedAttribute(o,a,l,c,f,new F),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new F,materialIndex:0};wn.getNormal(Bl,Ol,kl,h.normal),u.face=h,u.barycoord=f}return u}var Nr=class n extends bt{constructor(e=1,t=1,i=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],h=0,p=0;g("z","y","x",-1,-1,i,t,e,o,s,0),g("z","y","x",1,-1,i,t,-e,o,s,1),g("x","z","y",1,1,e,i,t,r,o,2),g("x","z","y",1,-1,e,i,-t,r,o,3),g("x","y","z",1,-1,e,t,i,r,s,4),g("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(f,2));function g(x,m,d,y,_,v,T,S,A,M,w){let b=v/A,E=T/M,C=v/2,R=T/2,I=S/2,D=A+1,U=M+1,k=0,O=0,q=new F;for(let j=0;j<U;j++){let V=j*E-R;for(let ee=0;ee<D;ee++){let de=ee*b-C;q[x]=de*y,q[m]=V*_,q[d]=I,c.push(q.x,q.y,q.z),q[x]=0,q[m]=0,q[d]=S>0?1:-1,u.push(q.x,q.y,q.z),f.push(ee/A),f.push(1-j/M),k+=1}}for(let j=0;j<M;j++)for(let V=0;V<A;V++){let ee=h+V+D*j,de=h+V+D*(j+1),ye=h+(V+1)+D*(j+1),le=h+(V+1)+D*j;l.push(ee,de,le),l.push(de,ye,le),O+=6}a.addGroup(p,O,w),p+=O,h+=k}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ps(n){let e={};for(let t in n){e[t]={};for(let i in n[t]){let r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Bn(n){let e={};for(let t=0;t<n.length;t++){let i=ps(n[t]);for(let r in i)e[r]=i[r]}return e}function wv(n){let e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function zf(n){let e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:lt.workingColorSpace}var og={clone:ps,merge:Bn},Tv=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Av=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Tn=class extends hr{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Tv,this.fragmentShader=Av,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ps(e.uniforms),this.uniformsGroups=wv(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let i={};for(let r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}},ua=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new De,this.projectionMatrix=new De,this.projectionMatrixInverse=new De,this.coordinateSystem=yi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ir=new F,tm=new Ke,nm=new Ke,bn=class extends ua{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=no*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Ks*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return no*2*Math.atan(Math.tan(Ks*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,tm,nm),t.subVectors(nm,tm)}setViewOffset(e,t,i,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Ks*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*i/c,r*=o.width/l,i*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,Ys=1,uc=class extends mn{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new bn(qs,Ys,e,t);r.layers=this.layers,this.add(r);let s=new bn(qs,Ys,e,t);s.layers=this.layers,this.add(s);let o=new bn(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new bn(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new bn(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new bn(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[i,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===yi)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===sa)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),h=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,o),e.setRenderTarget(i,2,r),e.render(t,a),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=x,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(f,h,p),e.xr.enabled=g,i.texture.needsPMREMUpdate=!0}},ha=class extends nn{constructor(e=[],t=fs,i,r,s,o,a,l,c,u){super(e,t,i,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},hc=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new ha(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Nr(5,5,5),s=new Tn({name:"CubemapFromEquirect",uniforms:ps(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:fr});s.uniforms.tEquirect.value=t;let o=new mt(r,s),a=t.minFilter;return t.minFilter===zr&&(t.minFilter=Ri),new uc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,i=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,i,r);e.setRenderTarget(s)}},lr=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ev={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new lr,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new lr,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new F,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new F),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new lr,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new F,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new F),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,i),d=this._getHandJoint(c,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],h=u.position.distanceTo(f.position),p=.02,g=.005;c.inputState.pinching&&h>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Ev)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let i=new lr;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}},fa=class n{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new ke(e),this.density=t}clone(){return new n(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var Ii=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ai,this.environmentIntensity=1,this.environmentRotation=new ai,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}};var Qs=class extends nn{constructor(e=null,t=1,i=1,r,s,o,a,l,c=Yn,u=Yn,f,h){super(null,o,a,l,c,u,r,s,f,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Qh=new F,Cv=new F,Rv=new it,Sn=class{constructor(e=new F(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){let r=Qh.subVectors(i,t).cross(Cv.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let i=e.delta(Qh),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let i=t||Rv.getNormalMatrix(e),r=this.coplanarPoint(Qh).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ns=new zn,Iv=new Ke(.5,.5),Gl=new F,Fr=class{constructor(e=new Sn,t=new Sn,i=new Sn,r=new Sn,s=new Sn,o=new Sn){this.planes=[e,t,i,r,s,o]}set(e,t,i,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(i),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=yi,i=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],h=s[6],p=s[7],g=s[8],x=s[9],m=s[10],d=s[11],y=s[12],_=s[13],v=s[14],T=s[15];if(r[0].setComponents(c-o,p-u,d-g,T-y).normalize(),r[1].setComponents(c+o,p+u,d+g,T+y).normalize(),r[2].setComponents(c+a,p+f,d+x,T+_).normalize(),r[3].setComponents(c-a,p-f,d-x,T-_).normalize(),i)r[4].setComponents(l,h,m,v).normalize(),r[5].setComponents(c-l,p-h,d-m,T-v).normalize();else if(r[4].setComponents(c-l,p-h,d-m,T-v).normalize(),t===yi)r[5].setComponents(c+l,p+h,d+m,T+v).normalize();else if(t===sa)r[5].setComponents(l,h,m,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ns.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ns.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ns)}intersectsSprite(e){ns.center.set(0,0,0);let t=Iv.distanceTo(e.center);return ns.radius=.7071067811865476+t,ns.applyMatrix4(e.matrixWorld),this.intersectsSphere(ns)}intersectsSphere(e){let t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let i=0;i<6;i++){let r=t[i];if(Gl.x=r.normal.x>0?e.max.x:e.min.x,Gl.y=r.normal.y>0?e.max.y:e.min.y,Gl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Gl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},Gi=new De,Wi=new Fr,fc=class n{constructor(){this.coordinateSystem=yi}intersectsObject(e,t){if(!t.isArrayCamera||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,r.coordinateSystem,r.reversedDepth),Wi.intersectsObject(e))return!0}return!1}intersectsSprite(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,r.coordinateSystem,r.reversedDepth),Wi.intersectsSprite(e))return!0}return!1}intersectsSphere(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,r.coordinateSystem,r.reversedDepth),Wi.intersectsSphere(e))return!0}return!1}intersectsBox(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,r.coordinateSystem,r.reversedDepth),Wi.intersectsBox(e))return!0}return!1}containsPoint(e,t){if(!t||!t.cameras||t.cameras.length===0)return!1;for(let i=0;i<t.cameras.length;i++){let r=t.cameras[i];if(Gi.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),Wi.setFromProjectionMatrix(Gi,r.coordinateSystem,r.reversedDepth),Wi.containsPoint(e))return!0}return!1}clone(){return new n}};function ef(n,e){return n-e}function Pv(n,e){return n.z-e.z}function Lv(n,e){return e.z-n.z}var df=class{constructor(){this.index=0,this.pool=[],this.list=[]}push(e,t,i,r){let s=this.pool,o=this.list;this.index>=s.length&&s.push({start:-1,count:-1,z:-1,index:-1});let a=s[this.index];o.push(a),this.index++,a.start=e,a.count=t,a.z=i,a.index=r}reset(){this.list.length=0,this.index=0}},Xn=new De,Dv=new ke(1,1,1),im=new Fr,Uv=new fc,Wl=new ct,is=new zn,Qo=new F,rm=new F,Nv=new F,tf=new df,Nn=new mt,Xl=[];function Fv(n,e,t=0){let i=e.itemSize;if(n.isInterleavedBufferAttribute||n.array.constructor!==e.array.constructor){let r=n.count;for(let s=0;s<r;s++)for(let o=0;o<i;o++)e.setComponent(s+t,o,n.getComponent(s,o))}else e.array.set(n.array,t*i);e.needsUpdate=!0}function rs(n,e){if(n.constructor!==e.constructor){let t=Math.min(n.length,e.length);for(let i=0;i<t;i++)e[i]=n[i]}else{let t=Math.min(n.length,e.length);e.set(new n.constructor(n.buffer,0,t))}}var da=class extends mt{constructor(e,t,i=t*2,r){super(new bt,r),this.isBatchedMesh=!0,this.perObjectFrustumCulled=!0,this.sortObjects=!0,this.boundingBox=null,this.boundingSphere=null,this.customSort=null,this._instanceInfo=[],this._geometryInfo=[],this._availableInstanceIds=[],this._availableGeometryIds=[],this._nextIndexStart=0,this._nextVertexStart=0,this._geometryCount=0,this._visibilityChanged=!0,this._geometryInitialized=!1,this._maxInstanceCount=e,this._maxVertexCount=t,this._maxIndexCount=i,this._multiDrawCounts=new Int32Array(e),this._multiDrawStarts=new Int32Array(e),this._multiDrawCount=0,this._multiDrawInstances=null,this._matricesTexture=null,this._indirectTexture=null,this._colorsTexture=null,this._initMatricesTexture(),this._initIndirectTexture()}get maxInstanceCount(){return this._maxInstanceCount}get instanceCount(){return this._instanceInfo.length-this._availableInstanceIds.length}get unusedVertexCount(){return this._maxVertexCount-this._nextVertexStart}get unusedIndexCount(){return this._maxIndexCount-this._nextIndexStart}_initMatricesTexture(){let e=Math.sqrt(this._maxInstanceCount*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4),i=new Qs(t,e,e,Zn,vi);this._matricesTexture=i}_initIndirectTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Uint32Array(e*e),i=new Qs(t,e,e,La,pr);this._indirectTexture=i}_initColorsTexture(){let e=Math.sqrt(this._maxInstanceCount);e=Math.ceil(e);let t=new Float32Array(e*e*4).fill(1),i=new Qs(t,e,e,Zn,vi);i.colorSpace=lt.workingColorSpace,this._colorsTexture=i}_initializeGeometry(e){let t=this.geometry,i=this._maxVertexCount,r=this._maxIndexCount;if(this._geometryInitialized===!1){for(let s in e.attributes){let o=e.getAttribute(s),{array:a,itemSize:l,normalized:c}=o,u=new a.constructor(i*l),f=new ht(u,l,c);t.setAttribute(s,f)}if(e.getIndex()!==null){let s=i>65535?new Uint32Array(r):new Uint16Array(r);t.setIndex(new ht(s,1))}this._geometryInitialized=!0}}_validateGeometry(e){let t=this.geometry;if(!!e.getIndex()!=!!t.getIndex())throw new Error('THREE.BatchedMesh: All geometries must consistently have "index".');for(let i in t.attributes){if(!e.hasAttribute(i))throw new Error(`THREE.BatchedMesh: Added geometry missing "${i}". All geometries must have consistent attributes.`);let r=e.getAttribute(i),s=t.getAttribute(i);if(r.itemSize!==s.itemSize||r.normalized!==s.normalized)throw new Error("THREE.BatchedMesh: All attributes must have a consistent itemSize and normalized value.")}}validateInstanceId(e){let t=this._instanceInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid instanceId ${e}. Instance is either out of range or has been deleted.`)}validateGeometryId(e){let t=this._geometryInfo;if(e<0||e>=t.length||t[e].active===!1)throw new Error(`THREE.BatchedMesh: Invalid geometryId ${e}. Geometry is either out of range or has been deleted.`)}setCustomSort(e){return this.customSort=e,this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ct);let e=this.boundingBox,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Xn),this.getBoundingBoxAt(s,Wl).applyMatrix4(Xn),e.union(Wl)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zn);let e=this.boundingSphere,t=this._instanceInfo;e.makeEmpty();for(let i=0,r=t.length;i<r;i++){if(t[i].active===!1)continue;let s=t[i].geometryIndex;this.getMatrixAt(i,Xn),this.getBoundingSphereAt(s,is).applyMatrix4(Xn),e.union(is)}}addInstance(e){if(this._instanceInfo.length>=this.maxInstanceCount&&this._availableInstanceIds.length===0)throw new Error("THREE.BatchedMesh: Maximum item count reached.");let i={visible:!0,active:!0,geometryIndex:e},r=null;this._availableInstanceIds.length>0?(this._availableInstanceIds.sort(ef),r=this._availableInstanceIds.shift(),this._instanceInfo[r]=i):(r=this._instanceInfo.length,this._instanceInfo.push(i));let s=this._matricesTexture;Xn.identity().toArray(s.image.data,r*16),s.needsUpdate=!0;let o=this._colorsTexture;return o&&(Dv.toArray(o.image.data,r*4),o.needsUpdate=!0),this._visibilityChanged=!0,r}addGeometry(e,t=-1,i=-1){this._initializeGeometry(e),this._validateGeometry(e);let r={vertexStart:-1,vertexCount:-1,reservedVertexCount:-1,indexStart:-1,indexCount:-1,reservedIndexCount:-1,start:-1,count:-1,boundingBox:null,boundingSphere:null,active:!0},s=this._geometryInfo;r.vertexStart=this._nextVertexStart,r.reservedVertexCount=t===-1?e.getAttribute("position").count:t;let o=e.getIndex();if(o!==null&&(r.indexStart=this._nextIndexStart,r.reservedIndexCount=i===-1?o.count:i),r.indexStart!==-1&&r.indexStart+r.reservedIndexCount>this._maxIndexCount||r.vertexStart+r.reservedVertexCount>this._maxVertexCount)throw new Error("THREE.BatchedMesh: Reserved space request exceeds the maximum buffer size.");let l;return this._availableGeometryIds.length>0?(this._availableGeometryIds.sort(ef),l=this._availableGeometryIds.shift(),s[l]=r):(l=this._geometryCount,this._geometryCount++,s.push(r)),this.setGeometryAt(l,e),this._nextIndexStart=r.indexStart+r.reservedIndexCount,this._nextVertexStart=r.vertexStart+r.reservedVertexCount,l}setGeometryAt(e,t){if(e>=this._geometryCount)throw new Error("THREE.BatchedMesh: Maximum geometry count reached.");this._validateGeometry(t);let i=this.geometry,r=i.getIndex()!==null,s=i.getIndex(),o=t.getIndex(),a=this._geometryInfo[e];if(r&&o.count>a.reservedIndexCount||t.attributes.position.count>a.reservedVertexCount)throw new Error("THREE.BatchedMesh: Reserved space not large enough for provided geometry.");let l=a.vertexStart,c=a.reservedVertexCount;a.vertexCount=t.getAttribute("position").count;for(let u in i.attributes){let f=t.getAttribute(u),h=i.getAttribute(u);Fv(f,h,l);let p=f.itemSize;for(let g=f.count,x=c;g<x;g++){let m=l+g;for(let d=0;d<p;d++)h.setComponent(m,d,0)}h.needsUpdate=!0,h.addUpdateRange(l*p,c*p)}if(r){let u=a.indexStart,f=a.reservedIndexCount;a.indexCount=t.getIndex().count;for(let h=0;h<o.count;h++)s.setX(u+h,l+o.getX(h));for(let h=o.count,p=f;h<p;h++)s.setX(u+h,l);s.needsUpdate=!0,s.addUpdateRange(u,a.reservedIndexCount)}return a.start=r?a.indexStart:a.vertexStart,a.count=r?a.indexCount:a.vertexCount,a.boundingBox=null,t.boundingBox!==null&&(a.boundingBox=t.boundingBox.clone()),a.boundingSphere=null,t.boundingSphere!==null&&(a.boundingSphere=t.boundingSphere.clone()),this._visibilityChanged=!0,e}deleteGeometry(e){let t=this._geometryInfo;if(e>=t.length||t[e].active===!1)return this;let i=this._instanceInfo;for(let r=0,s=i.length;r<s;r++)i[r].active&&i[r].geometryIndex===e&&this.deleteInstance(r);return t[e].active=!1,this._availableGeometryIds.push(e),this._visibilityChanged=!0,this}deleteInstance(e){return this.validateInstanceId(e),this._instanceInfo[e].active=!1,this._availableInstanceIds.push(e),this._visibilityChanged=!0,this}optimize(){let e=0,t=0,i=this._geometryInfo,r=i.map((o,a)=>a).sort((o,a)=>i[o].vertexStart-i[a].vertexStart),s=this.geometry;for(let o=0,a=i.length;o<a;o++){let l=r[o],c=i[l];if(c.active!==!1){if(s.index!==null){if(c.indexStart!==t){let{indexStart:u,vertexStart:f,reservedIndexCount:h}=c,p=s.index,g=p.array,x=e-f;for(let m=u;m<u+h;m++)g[m]=g[m]+x;p.array.copyWithin(t,u,u+h),p.addUpdateRange(t,h),c.indexStart=t}t+=c.reservedIndexCount}if(c.vertexStart!==e){let{vertexStart:u,reservedVertexCount:f}=c,h=s.attributes;for(let p in h){let g=h[p],{array:x,itemSize:m}=g;x.copyWithin(e*m,u*m,(u+f)*m),g.addUpdateRange(e*m,f*m)}c.vertexStart=e}e+=c.reservedVertexCount,c.start=s.index?c.indexStart:c.vertexStart,this._nextIndexStart=s.index?c.indexStart+c.reservedIndexCount:0,this._nextVertexStart=c.vertexStart+c.reservedVertexCount}}return this}getBoundingBoxAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingBox===null){let s=new ct,o=i.index,a=i.attributes.position;for(let l=r.start,c=r.start+r.count;l<c;l++){let u=l;o&&(u=o.getX(u)),s.expandByPoint(Qo.fromBufferAttribute(a,u))}r.boundingBox=s}return t.copy(r.boundingBox),t}getBoundingSphereAt(e,t){if(e>=this._geometryCount)return null;let i=this.geometry,r=this._geometryInfo[e];if(r.boundingSphere===null){let s=new zn;this.getBoundingBoxAt(e,Wl),Wl.getCenter(s.center);let o=i.index,a=i.attributes.position,l=0;for(let c=r.start,u=r.start+r.count;c<u;c++){let f=c;o&&(f=o.getX(f)),Qo.fromBufferAttribute(a,f),l=Math.max(l,s.center.distanceToSquared(Qo))}s.radius=Math.sqrt(l),r.boundingSphere=s}return t.copy(r.boundingSphere),t}setMatrixAt(e,t){this.validateInstanceId(e);let i=this._matricesTexture,r=this._matricesTexture.image.data;return t.toArray(r,e*16),i.needsUpdate=!0,this}getMatrixAt(e,t){return this.validateInstanceId(e),t.fromArray(this._matricesTexture.image.data,e*16)}setColorAt(e,t){return this.validateInstanceId(e),this._colorsTexture===null&&this._initColorsTexture(),t.toArray(this._colorsTexture.image.data,e*4),this._colorsTexture.needsUpdate=!0,this}getColorAt(e,t){return this.validateInstanceId(e),t.fromArray(this._colorsTexture.image.data,e*4)}setVisibleAt(e,t){return this.validateInstanceId(e),this._instanceInfo[e].visible===t?this:(this._instanceInfo[e].visible=t,this._visibilityChanged=!0,this)}getVisibleAt(e){return this.validateInstanceId(e),this._instanceInfo[e].visible}setGeometryIdAt(e,t){return this.validateInstanceId(e),this.validateGeometryId(t),this._instanceInfo[e].geometryIndex=t,this}getGeometryIdAt(e){return this.validateInstanceId(e),this._instanceInfo[e].geometryIndex}getGeometryRangeAt(e,t={}){this.validateGeometryId(e);let i=this._geometryInfo[e];return t.vertexStart=i.vertexStart,t.vertexCount=i.vertexCount,t.reservedVertexCount=i.reservedVertexCount,t.indexStart=i.indexStart,t.indexCount=i.indexCount,t.reservedIndexCount=i.reservedIndexCount,t.start=i.start,t.count=i.count,t}setInstanceCount(e){let t=this._availableInstanceIds,i=this._instanceInfo;for(t.sort(ef);t[t.length-1]===i.length-1;)i.pop(),t.pop();if(e<i.length)throw new Error(`BatchedMesh: Instance ids outside the range ${e} are being used. Cannot shrink instance count.`);let r=new Int32Array(e),s=new Int32Array(e);rs(this._multiDrawCounts,r),rs(this._multiDrawStarts,s),this._multiDrawCounts=r,this._multiDrawStarts=s,this._maxInstanceCount=e;let o=this._indirectTexture,a=this._matricesTexture,l=this._colorsTexture;o.dispose(),this._initIndirectTexture(),rs(o.image.data,this._indirectTexture.image.data),a.dispose(),this._initMatricesTexture(),rs(a.image.data,this._matricesTexture.image.data),l&&(l.dispose(),this._initColorsTexture(),rs(l.image.data,this._colorsTexture.image.data))}setGeometrySize(e,t){let i=[...this._geometryInfo].filter(a=>a.active);if(Math.max(...i.map(a=>a.vertexStart+a.reservedVertexCount))>e)throw new Error(`BatchedMesh: Geometry vertex values are being used outside the range ${t}. Cannot shrink further.`);if(this.geometry.index&&Math.max(...i.map(l=>l.indexStart+l.reservedIndexCount))>t)throw new Error(`BatchedMesh: Geometry index values are being used outside the range ${t}. Cannot shrink further.`);let s=this.geometry;s.dispose(),this._maxVertexCount=e,this._maxIndexCount=t,this._geometryInitialized&&(this._geometryInitialized=!1,this.geometry=new bt,this._initializeGeometry(s));let o=this.geometry;s.index&&rs(s.index.array,o.index.array);for(let a in s.attributes)rs(s.attributes[a].array,o.attributes[a].array)}raycast(e,t){let i=this._instanceInfo,r=this._geometryInfo,s=this.matrixWorld,o=this.geometry;Nn.material=this.material,Nn.geometry.index=o.index,Nn.geometry.attributes=o.attributes,Nn.geometry.boundingBox===null&&(Nn.geometry.boundingBox=new ct),Nn.geometry.boundingSphere===null&&(Nn.geometry.boundingSphere=new zn);for(let a=0,l=i.length;a<l;a++){if(!i[a].visible||!i[a].active)continue;let c=i[a].geometryIndex,u=r[c];Nn.geometry.setDrawRange(u.start,u.count),this.getMatrixAt(a,Nn.matrixWorld).premultiply(s),this.getBoundingBoxAt(c,Nn.geometry.boundingBox),this.getBoundingSphereAt(c,Nn.geometry.boundingSphere),Nn.raycast(e,Xl);for(let f=0,h=Xl.length;f<h;f++){let p=Xl[f];p.object=this,p.batchId=a,t.push(p)}Xl.length=0}Nn.material=null,Nn.geometry.index=null,Nn.geometry.attributes={},Nn.geometry.setDrawRange(0,1/0)}copy(e){return super.copy(e),this.geometry=e.geometry.clone(),this.perObjectFrustumCulled=e.perObjectFrustumCulled,this.sortObjects=e.sortObjects,this.boundingBox=e.boundingBox!==null?e.boundingBox.clone():null,this.boundingSphere=e.boundingSphere!==null?e.boundingSphere.clone():null,this._geometryInfo=e._geometryInfo.map(t=>({...t,boundingBox:t.boundingBox!==null?t.boundingBox.clone():null,boundingSphere:t.boundingSphere!==null?t.boundingSphere.clone():null})),this._instanceInfo=e._instanceInfo.map(t=>({...t})),this._availableInstanceIds=e._availableInstanceIds.slice(),this._availableGeometryIds=e._availableGeometryIds.slice(),this._nextIndexStart=e._nextIndexStart,this._nextVertexStart=e._nextVertexStart,this._geometryCount=e._geometryCount,this._maxInstanceCount=e._maxInstanceCount,this._maxVertexCount=e._maxVertexCount,this._maxIndexCount=e._maxIndexCount,this._geometryInitialized=e._geometryInitialized,this._multiDrawCounts=e._multiDrawCounts.slice(),this._multiDrawStarts=e._multiDrawStarts.slice(),this._indirectTexture=e._indirectTexture.clone(),this._indirectTexture.image.data=this._indirectTexture.image.data.slice(),this._matricesTexture=e._matricesTexture.clone(),this._matricesTexture.image.data=this._matricesTexture.image.data.slice(),this._colorsTexture!==null&&(this._colorsTexture=e._colorsTexture.clone(),this._colorsTexture.image.data=this._colorsTexture.image.data.slice()),this}dispose(){this.geometry.dispose(),this._matricesTexture.dispose(),this._matricesTexture=null,this._indirectTexture.dispose(),this._indirectTexture=null,this._colorsTexture!==null&&(this._colorsTexture.dispose(),this._colorsTexture=null)}onBeforeRender(e,t,i,r,s){if(!this._visibilityChanged&&!this.perObjectFrustumCulled&&!this.sortObjects)return;let o=r.getIndex(),a=o===null?1:o.array.BYTES_PER_ELEMENT,l=this._instanceInfo,c=this._multiDrawStarts,u=this._multiDrawCounts,f=this._geometryInfo,h=this.perObjectFrustumCulled,p=this._indirectTexture,g=p.image.data,x=i.isArrayCamera?Uv:im;h&&!i.isArrayCamera&&(Xn.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse).multiply(this.matrixWorld),im.setFromProjectionMatrix(Xn,i.coordinateSystem,i.reversedDepth));let m=0;if(this.sortObjects){Xn.copy(this.matrixWorld).invert(),Qo.setFromMatrixPosition(i.matrixWorld).applyMatrix4(Xn),rm.set(0,0,-1).transformDirection(i.matrixWorld).transformDirection(Xn);for(let _=0,v=l.length;_<v;_++)if(l[_].visible&&l[_].active){let T=l[_].geometryIndex;this.getMatrixAt(_,Xn),this.getBoundingSphereAt(T,is).applyMatrix4(Xn);let S=!1;if(h&&(S=!x.intersectsSphere(is,i)),!S){let A=f[T],M=Nv.subVectors(is.center,Qo).dot(rm);tf.push(A.start,A.count,M,_)}}let d=tf.list,y=this.customSort;y===null?d.sort(s.transparent?Lv:Pv):y.call(this,d,i);for(let _=0,v=d.length;_<v;_++){let T=d[_];c[m]=T.start*a,u[m]=T.count,g[m]=T.index,m++}tf.reset()}else for(let d=0,y=l.length;d<y;d++)if(l[d].visible&&l[d].active){let _=l[d].geometryIndex,v=!1;if(h&&(this.getMatrixAt(d,Xn),this.getBoundingSphereAt(_,is).applyMatrix4(Xn),v=!x.intersectsSphere(is,i)),!v){let T=f[_];c[m]=T.start*a,u[m]=T.count,g[m]=d,m++}}p.needsUpdate=!0,this._multiDrawCount=m,this._visibilityChanged=!1}onBeforeShadow(e,t,i,r,s,o){this.onBeforeRender(e,null,r,s,o)}},Xi=class extends hr{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new ke(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},dc=new F,pc=new F,sm=new De,ea=new Dr,ql=new zn,nf=new F,om=new F,pa=class extends mn{constructor(e=new bt,t=new Xi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[0];for(let r=1,s=t.count;r<s;r++)dc.fromBufferAttribute(t,r-1),pc.fromBufferAttribute(t,r),i[r]=i[r-1],i[r]+=dc.distanceTo(pc);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let i=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),ql.copy(i.boundingSphere),ql.applyMatrix4(r),ql.radius+=s,e.ray.intersectsSphere(ql)===!1)return;sm.copy(r).invert(),ea.copy(e.ray).applyMatrix4(sm);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=i.index,h=i.attributes.position;if(u!==null){let p=Math.max(0,o.start),g=Math.min(u.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=u.getX(x),y=u.getX(x+1),_=Yl(this,e,ea,l,d,y,x);_&&t.push(_)}if(this.isLineLoop){let x=u.getX(g-1),m=u.getX(p),d=Yl(this,e,ea,l,x,m,g-1);d&&t.push(d)}}else{let p=Math.max(0,o.start),g=Math.min(h.count,o.start+o.count);for(let x=p,m=g-1;x<m;x+=c){let d=Yl(this,e,ea,l,x,x+1,x);d&&t.push(d)}if(this.isLineLoop){let x=Yl(this,e,ea,l,g-1,p,g-1);x&&t.push(x)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){let r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Yl(n,e,t,i,r,s,o){let a=n.geometry.attributes.position;if(dc.fromBufferAttribute(a,r),pc.fromBufferAttribute(a,s),t.distanceSqToSegment(dc,pc,nf,om)>i)return;nf.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(nf);if(!(c<e.near||c>e.far))return{distance:c,point:om.clone().applyMatrix4(n.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:n}}var am=new F,lm=new F,Br=class extends pa{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,i=[];for(let r=0,s=t.count;r<s;r+=2)am.fromBufferAttribute(t,r),lm.fromBufferAttribute(t,r+1),i[r]=r===0?0:i[r-1],i[r+1]=i[r]+am.distanceTo(lm);e.setAttribute("lineDistance",new vt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var cs=class extends nn{constructor(e,t,i=pr,r,s,o,a=Yn,l=Yn,c,u=to,f=1){if(u!==to&&u!==xo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let h={width:e,height:t,depth:f};super(h,r,s,o,a,l,u,i,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ma=class extends nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var ao=class n extends bt{constructor(e=1,t=1,i=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],h=[],p=[],g=0,x=[],m=i/2,d=0;y(),o===!1&&(e>0&&_(!0),t>0&&_(!1)),this.setIndex(u),this.setAttribute("position",new vt(f,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(p,2));function y(){let v=new F,T=new F,S=0,A=(t-e)/i;for(let M=0;M<=s;M++){let w=[],b=M/s,E=b*(t-e)+e;for(let C=0;C<=r;C++){let R=C/r,I=R*l+a,D=Math.sin(I),U=Math.cos(I);T.x=E*D,T.y=-b*i+m,T.z=E*U,f.push(T.x,T.y,T.z),v.set(D,A,U).normalize(),h.push(v.x,v.y,v.z),p.push(R,1-b),w.push(g++)}x.push(w)}for(let M=0;M<r;M++)for(let w=0;w<s;w++){let b=x[w][M],E=x[w+1][M],C=x[w+1][M+1],R=x[w][M+1];(e>0||w!==0)&&(u.push(b,E,R),S+=3),(t>0||w!==s-1)&&(u.push(E,C,R),S+=3)}c.addGroup(d,S,0),d+=S}function _(v){let T=g,S=new Ke,A=new F,M=0,w=v===!0?e:t,b=v===!0?1:-1;for(let C=1;C<=r;C++)f.push(0,m*b,0),h.push(0,b,0),p.push(.5,.5),g++;let E=g;for(let C=0;C<=r;C++){let I=C/r*l+a,D=Math.cos(I),U=Math.sin(I);A.x=w*U,A.y=m*b,A.z=w*D,f.push(A.x,A.y,A.z),h.push(0,b,0),S.x=D*.5+.5,S.y=U*.5*b+.5,p.push(S.x,S.y),g++}for(let C=0;C<r;C++){let R=T+C,I=E+C;v===!0?u.push(I,I+1,R):u.push(I+1,I,R),M+=3}c.addGroup(d,M,v===!0?1:2),d+=M}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}},lo=class n extends ao{constructor(e=1,t=1,i=32,r=1,s=!1,o=0,a=Math.PI*2){super(0,e,t,i,r,s,o,a),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:o,thetaLength:a}}static fromJSON(e){return new n(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Zl=new F,$l=new F,rf=new F,Jl=new wn,ga=class extends bt{constructor(e=null,t=1){if(super(),this.type="EdgesGeometry",this.parameters={geometry:e,thresholdAngle:t},e!==null){let r=Math.pow(10,4),s=Math.cos(Ks*t),o=e.getIndex(),a=e.getAttribute("position"),l=o?o.count:a.count,c=[0,0,0],u=["a","b","c"],f=new Array(3),h={},p=[];for(let g=0;g<l;g+=3){o?(c[0]=o.getX(g),c[1]=o.getX(g+1),c[2]=o.getX(g+2)):(c[0]=g,c[1]=g+1,c[2]=g+2);let{a:x,b:m,c:d}=Jl;if(x.fromBufferAttribute(a,c[0]),m.fromBufferAttribute(a,c[1]),d.fromBufferAttribute(a,c[2]),Jl.getNormal(rf),f[0]=`${Math.round(x.x*r)},${Math.round(x.y*r)},${Math.round(x.z*r)}`,f[1]=`${Math.round(m.x*r)},${Math.round(m.y*r)},${Math.round(m.z*r)}`,f[2]=`${Math.round(d.x*r)},${Math.round(d.y*r)},${Math.round(d.z*r)}`,!(f[0]===f[1]||f[1]===f[2]||f[2]===f[0]))for(let y=0;y<3;y++){let _=(y+1)%3,v=f[y],T=f[_],S=Jl[u[y]],A=Jl[u[_]],M=`${v}_${T}`,w=`${T}_${v}`;w in h&&h[w]?(rf.dot(h[w].normal)<=s&&(p.push(S.x,S.y,S.z),p.push(A.x,A.y,A.z)),h[w]=null):M in h||(h[M]={index0:c[y],index1:c[_],normal:rf.clone()})}}for(let g in h)if(h[g]){let{index0:x,index1:m}=h[g];Zl.fromBufferAttribute(a,x),$l.fromBufferAttribute(a,m),p.push(Zl.x,Zl.y,Zl.z),p.push($l.x,$l.y,$l.z)}this.setAttribute("position",new vt(p,3))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}};function Bv(n,e,t=2){let i=e&&e.length,r=i?e[0]*t:n.length,s=ag(n,0,r,t,!0),o=[];if(!s||s.next===s.prev)return o;let a,l,c;if(i&&(s=Hv(n,e,s,t)),n.length>80*t){a=1/0,l=1/0;let u=-1/0,f=-1/0;for(let h=t;h<r;h+=t){let p=n[h],g=n[h+1];p<a&&(a=p),g<l&&(l=g),p>u&&(u=p),g>f&&(f=g)}c=Math.max(u-a,f-l),c=c!==0?32767/c:0}return xa(s,o,t,a,l,c,0),o}function ag(n,e,t,i,r){let s;if(r===Qv(n,e,t,i)>0)for(let o=e;o<t;o+=i)s=cm(o/i|0,n[o],n[o+1],s);else for(let o=t-i;o>=e;o-=i)s=cm(o/i|0,n[o],n[o+1],s);return s&&co(s,s.next)&&(va(s),s=s.next),s}function us(n,e){if(!n)return n;e||(e=n);let t=n,i;do if(i=!1,!t.steiner&&(co(t,t.next)||zt(t.prev,t,t.next)===0)){if(va(t),t=e=t.prev,t===t.next)break;i=!0}else t=t.next;while(i||t!==e);return e}function xa(n,e,t,i,r,s,o){if(!n)return;!o&&s&&Yv(n,i,r,s);let a=n;for(;n.prev!==n.next;){let l=n.prev,c=n.next;if(s?kv(n,i,r,s):Ov(n)){e.push(l.i,n.i,c.i),va(n),n=c.next,a=c.next;continue}if(n=c,n===a){o?o===1?(n=zv(us(n),e),xa(n,e,t,i,r,s,2)):o===2&&Vv(n,e,t,i,r,s):xa(us(n),e,t,i,r,s,1);break}}}function Ov(n){let e=n.prev,t=n,i=n.next;if(zt(e,t,i)>=0)return!1;let r=e.x,s=t.x,o=i.x,a=e.y,l=t.y,c=i.y,u=Math.min(r,s,o),f=Math.min(a,l,c),h=Math.max(r,s,o),p=Math.max(a,l,c),g=i.next;for(;g!==e;){if(g.x>=u&&g.x<=h&&g.y>=f&&g.y<=p&&ta(r,a,s,l,o,c,g.x,g.y)&&zt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function kv(n,e,t,i){let r=n.prev,s=n,o=n.next;if(zt(r,s,o)>=0)return!1;let a=r.x,l=s.x,c=o.x,u=r.y,f=s.y,h=o.y,p=Math.min(a,l,c),g=Math.min(u,f,h),x=Math.max(a,l,c),m=Math.max(u,f,h),d=pf(p,g,e,t,i),y=pf(x,m,e,t,i),_=n.prevZ,v=n.nextZ;for(;_&&_.z>=d&&v&&v.z<=y;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&ta(a,u,l,f,c,h,_.x,_.y)&&zt(_.prev,_,_.next)>=0||(_=_.prevZ,v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&ta(a,u,l,f,c,h,v.x,v.y)&&zt(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;_&&_.z>=d;){if(_.x>=p&&_.x<=x&&_.y>=g&&_.y<=m&&_!==r&&_!==o&&ta(a,u,l,f,c,h,_.x,_.y)&&zt(_.prev,_,_.next)>=0)return!1;_=_.prevZ}for(;v&&v.z<=y;){if(v.x>=p&&v.x<=x&&v.y>=g&&v.y<=m&&v!==r&&v!==o&&ta(a,u,l,f,c,h,v.x,v.y)&&zt(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function zv(n,e){let t=n;do{let i=t.prev,r=t.next.next;!co(i,r)&&cg(i,t,t.next,r)&&ya(i,r)&&ya(r,i)&&(e.push(i.i,t.i,r.i),va(t),va(t.next),t=n=r),t=t.next}while(t!==n);return us(t)}function Vv(n,e,t,i,r,s){let o=n;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Jv(o,a)){let l=ug(o,a);o=us(o,o.next),l=us(l,l.next),xa(o,e,t,i,r,s,0),xa(l,e,t,i,r,s,0);return}a=a.next}o=o.next}while(o!==n)}function Hv(n,e,t,i){let r=[];for(let s=0,o=e.length;s<o;s++){let a=e[s]*i,l=s<o-1?e[s+1]*i:n.length,c=ag(n,a,l,i,!1);c===c.next&&(c.steiner=!0),r.push($v(c))}r.sort(Gv);for(let s=0;s<r.length;s++)t=Wv(r[s],t);return t}function Gv(n,e){let t=n.x-e.x;if(t===0&&(t=n.y-e.y,t===0)){let i=(n.next.y-n.y)/(n.next.x-n.x),r=(e.next.y-e.y)/(e.next.x-e.x);t=i-r}return t}function Wv(n,e){let t=Xv(n,e);if(!t)return e;let i=ug(t,n);return us(i,i.next),us(t,t.next)}function Xv(n,e){let t=e,i=n.x,r=n.y,s=-1/0,o;if(co(n,t))return t;do{if(co(n,t.next))return t.next;if(r<=t.y&&r>=t.next.y&&t.next.y!==t.y){let f=t.x+(r-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(f<=i&&f>s&&(s=f,o=t.x<t.next.x?t:t.next,f===i))return o}t=t.next}while(t!==e);if(!o)return null;let a=o,l=o.x,c=o.y,u=1/0;t=o;do{if(i>=t.x&&t.x>=l&&i!==t.x&&lg(r<c?i:s,r,l,c,r<c?s:i,r,t.x,t.y)){let f=Math.abs(r-t.y)/(i-t.x);ya(t,n)&&(f<u||f===u&&(t.x>o.x||t.x===o.x&&qv(o,t)))&&(o=t,u=f)}t=t.next}while(t!==a);return o}function qv(n,e){return zt(n.prev,n,e.prev)<0&&zt(e.next,n,n.next)<0}function Yv(n,e,t,i){let r=n;do r.z===0&&(r.z=pf(r.x,r.y,e,t,i)),r.prevZ=r.prev,r.nextZ=r.next,r=r.next;while(r!==n);r.prevZ.nextZ=null,r.prevZ=null,Zv(r)}function Zv(n){let e,t=1;do{let i=n,r;n=null;let s=null;for(e=0;i;){e++;let o=i,a=0;for(let c=0;c<t&&(a++,o=o.nextZ,!!o);c++);let l=t;for(;a>0||l>0&&o;)a!==0&&(l===0||!o||i.z<=o.z)?(r=i,i=i.nextZ,a--):(r=o,o=o.nextZ,l--),s?s.nextZ=r:n=r,r.prevZ=s,s=r;i=o}s.nextZ=null,t*=2}while(e>1);return n}function pf(n,e,t,i,r){return n=(n-t)*r|0,e=(e-i)*r|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,n|e<<1}function $v(n){let e=n,t=n;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==n);return t}function lg(n,e,t,i,r,s,o,a){return(r-o)*(e-a)>=(n-o)*(s-a)&&(n-o)*(i-a)>=(t-o)*(e-a)&&(t-o)*(s-a)>=(r-o)*(i-a)}function ta(n,e,t,i,r,s,o,a){return!(n===o&&e===a)&&lg(n,e,t,i,r,s,o,a)}function Jv(n,e){return n.next.i!==e.i&&n.prev.i!==e.i&&!Kv(n,e)&&(ya(n,e)&&ya(e,n)&&jv(n,e)&&(zt(n.prev,n,e.prev)||zt(n,e.prev,e))||co(n,e)&&zt(n.prev,n,n.next)>0&&zt(e.prev,e,e.next)>0)}function zt(n,e,t){return(e.y-n.y)*(t.x-e.x)-(e.x-n.x)*(t.y-e.y)}function co(n,e){return n.x===e.x&&n.y===e.y}function cg(n,e,t,i){let r=jl(zt(n,e,t)),s=jl(zt(n,e,i)),o=jl(zt(t,i,n)),a=jl(zt(t,i,e));return!!(r!==s&&o!==a||r===0&&Kl(n,t,e)||s===0&&Kl(n,i,e)||o===0&&Kl(t,n,i)||a===0&&Kl(t,e,i))}function Kl(n,e,t){return e.x<=Math.max(n.x,t.x)&&e.x>=Math.min(n.x,t.x)&&e.y<=Math.max(n.y,t.y)&&e.y>=Math.min(n.y,t.y)}function jl(n){return n>0?1:n<0?-1:0}function Kv(n,e){let t=n;do{if(t.i!==n.i&&t.next.i!==n.i&&t.i!==e.i&&t.next.i!==e.i&&cg(t,t.next,n,e))return!0;t=t.next}while(t!==n);return!1}function ya(n,e){return zt(n.prev,n,n.next)<0?zt(n,e,n.next)>=0&&zt(n,n.prev,e)>=0:zt(n,e,n.prev)<0||zt(n,n.next,e)<0}function jv(n,e){let t=n,i=!1,r=(n.x+e.x)/2,s=(n.y+e.y)/2;do t.y>s!=t.next.y>s&&t.next.y!==t.y&&r<(t.next.x-t.x)*(s-t.y)/(t.next.y-t.y)+t.x&&(i=!i),t=t.next;while(t!==n);return i}function ug(n,e){let t=mf(n.i,n.x,n.y),i=mf(e.i,e.x,e.y),r=n.next,s=e.prev;return n.next=e,e.prev=n,t.next=r,r.prev=t,i.next=t,t.prev=i,s.next=i,i.prev=s,i}function cm(n,e,t,i){let r=mf(n,e,t);return i?(r.next=i.next,r.prev=i,i.next.prev=r,i.next=r):(r.prev=r,r.next=r),r}function va(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function mf(n,e,t){return{i:n,x:e,y:t,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Qv(n,e,t,i){let r=0;for(let s=e,o=t-i;s<t;s+=i)r+=(n[o]-n[s])*(n[s+1]+n[o+1]),o=s;return r}var gf=class{static triangulate(e,t,i=2){return Bv(e,t,i)}},uo=class n{static area(e){let t=e.length,i=0;for(let r=t-1,s=0;s<t;r=s++)i+=e[r].x*e[s].y-e[s].x*e[r].y;return i*.5}static isClockWise(e){return n.area(e)<0}static triangulateShape(e,t){let i=[],r=[],s=[];um(e),hm(i,e);let o=e.length;t.forEach(um);for(let l=0;l<t.length;l++)r.push(o),o+=t[l].length,hm(i,t[l]);let a=gf.triangulate(i,r);for(let l=0;l<a.length;l+=3)s.push(a.slice(l,l+3));return s}};function um(n){let e=n.length;e>2&&n[e-1].equals(n[0])&&n.pop()}function hm(n,e){for(let t=0;t<e.length;t++)n.push(e[t].x),n.push(e[t].y)}var Pi=class n extends bt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(i),l=Math.floor(r),c=a+1,u=l+1,f=e/a,h=t/l,p=[],g=[],x=[],m=[];for(let d=0;d<u;d++){let y=d*h-o;for(let _=0;_<c;_++){let v=_*f-s;g.push(v,-y,0),x.push(0,0,1),m.push(_/a),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<a;y++){let _=y+c*d,v=y+c*(d+1),T=y+1+c*(d+1),S=y+1+c*d;p.push(_,v,S),p.push(v,T,S)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.width,e.height,e.widthSegments,e.heightSegments)}};var ho=class n extends bt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new F,h=new F,p=[],g=[],x=[],m=[];for(let d=0;d<=i;d++){let y=[],_=d/i,v=0;d===0&&o===0?v=.5/t:d===i&&l===Math.PI&&(v=-.5/t);for(let T=0;T<=t;T++){let S=T/t;f.x=-e*Math.cos(r+S*s)*Math.sin(o+_*a),f.y=e*Math.cos(o+_*a),f.z=e*Math.sin(r+S*s)*Math.sin(o+_*a),g.push(f.x,f.y,f.z),h.copy(f).normalize(),x.push(h.x,h.y,h.z),m.push(S+v,1-_),y.push(c++)}u.push(y)}for(let d=0;d<i;d++)for(let y=0;y<t;y++){let _=u[d][y+1],v=u[d][y],T=u[d+1][y],S=u[d+1][y+1];(d!==0||o>0)&&p.push(_,v,S),(d!==i-1||l<Math.PI)&&p.push(v,T,S)}this.setIndex(p),this.setAttribute("position",new vt(g,3)),this.setAttribute("normal",new vt(x,3)),this.setAttribute("uv",new vt(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new n(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var _a=class extends hr{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new ke(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new ke(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Nf,this.normalScale=new Ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ai,this.combine=Nc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fo=class extends hr{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ym,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},mc=class extends hr{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Ql(n,e){return!n||n.constructor===e?n:typeof e.BYTES_PER_ELEMENT=="number"?new e(n):Array.prototype.slice.call(n)}function e_(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var hs=class{constructor(e,t,i,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(i),this.sampleValues=t,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,i=this._cachedIndex,r=t[i],s=t[i-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=i+2;;){if(r===void 0){if(e<s)break i;return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===a)break;if(s=r,r=t[++i],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(i=2,s=a);for(let l=i-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(r=s,s=t[--i-1],e>=s)break e}o=i,i=0;break t}break n}for(;i<o;){let a=i+o>>>1;e<t[a]?o=a:i=a+1}if(r=t[i],s=t[i-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return i=t.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,s,r)}return this.interpolate_(i,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,i=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=i[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},gc=class extends hs{constructor(e,t,i,r){super(e,t,i,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:lf,endingEnd:lf}}intervalChanged_(e,t,i){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case cf:s=e,a=2*t-i;break;case uf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=i}if(l===void 0)switch(this.getSettings_().endingEnd){case cf:o=e,l=2*i-t;break;case uf:o=1,l=i+r[1]-r[0];break;default:o=e-1,l=t}let c=(i-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-i),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,p=this._weightNext,g=(i-t)/(r-t),x=g*g,m=x*g,d=-h*m+2*h*x-h*g,y=(1+h)*m+(-1.5-2*h)*x+(-.5+h)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let T=0;T!==a;++T)s[T]=d*o[u+T]+y*o[c+T]+_*o[l+T]+v*o[f+T];return s}},xc=class extends hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(i-t)/(r-t),f=1-u;for(let h=0;h!==a;++h)s[h]=o[c+h]*f+o[l+h]*u;return s}},yc=class extends hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e){return this.copySampleValue_(e-1)}},li=class{constructor(e,t,i,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Ql(t,this.TimeBufferType),this.values=Ql(i,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,i;if(t.toJSON!==this.toJSON)i=t.toJSON(e);else{i={name:e.name,times:Ql(e.times,Array),values:Ql(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(i.interpolation=r)}return i.type=e.ValueTypeName,i}InterpolantFactoryMethodDiscrete(e){return new yc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new gc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ia:t=this.InterpolantFactoryMethodDiscrete;break;case oc:t=this.InterpolantFactoryMethodLinear;break;case nc:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ia;case this.InterpolantFactoryMethodLinear:return oc;case this.InterpolantFactoryMethodSmooth:return nc}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let i=0,r=t.length;i!==r;++i)t[i]*=e}return this}trim(e,t){let i=this.times,r=i.length,s=0,o=r-1;for(;s!==r&&i[s]<e;)++s;for(;o!==-1&&i[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=i.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let i=this.times,r=this.values,s=i.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=i[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&e_(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),i=this.getValueSize(),r=this.getInterpolation()===nc,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*i,h=f-i,p=f+i;for(let g=0;g!==i;++g){let x=t[f+g];if(x!==t[h+g]||x!==t[p+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*i,h=o*i;for(let p=0;p!==i;++p)t[h+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*i,l=o*i,c=0;c!==i;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*i)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),i=this.constructor,r=new i(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};li.prototype.ValueTypeName="";li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=oc;var Or=class extends li{constructor(e,t,i){super(e,t,i)}};Or.prototype.ValueTypeName="bool";Or.prototype.ValueBufferType=Array;Or.prototype.DefaultInterpolation=ia;Or.prototype.InterpolantFactoryMethodLinear=void 0;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends li{constructor(e,t,i,r){super(e,t,i,r)}};vc.prototype.ValueTypeName="color";var _c=class extends li{constructor(e,t,i,r){super(e,t,i,r)}};_c.prototype.ValueTypeName="number";var Mc=class extends hs{constructor(e,t,i,r){super(e,t,i,r)}interpolate_(e,t,i,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(i-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Fn.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ma=class extends li{constructor(e,t,i,r){super(e,t,i,r)}InterpolantFactoryMethodLinear(e){return new Mc(this.times,this.values,this.getValueSize(),e)}};Ma.prototype.ValueTypeName="quaternion";Ma.prototype.InterpolantFactoryMethodSmooth=void 0;var kr=class extends li{constructor(e,t,i){super(e,t,i)}};kr.prototype.ValueTypeName="string";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=ia;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var bc=class extends li{constructor(e,t,i,r){super(e,t,i,r)}};bc.prototype.ValueTypeName="vector";var Sc=class{constructor(e,t,i){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,h=c.length;f<h;f+=2){let p=c[f],g=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return g}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},hg=new Sc,wc=class{constructor(e){this.manager=e!==void 0?e:hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};wc.DEFAULT_MATERIAL_NAME="__DEFAULT";var ba=class extends mn{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new ke(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Sa=class extends ba{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new ke(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},sf=new De,fm=new F,dm=new F,xf=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ke(512,512),this.mapType=Di,this.map=null,this.mapPass=null,this.matrix=new De,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Fr,this._frameExtents=new Ke(1,1),this._viewportCount=1,this._viewports=[new It(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,i=this.matrix;fm.setFromMatrixPosition(e.matrixWorld),t.position.copy(fm),dm.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(dm),t.updateMatrixWorld(),sf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(sf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?i.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(sf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Li=class extends ua{constructor(e=-1,t=1,i=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=i-e,o=i+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},yf=class extends xf{constructor(){super(new Li(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wa=class extends ba{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new yf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Tc=class extends bn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var Vf="\\[\\]\\.:\\/",t_=new RegExp("["+Vf+"]","g"),Hf="[^"+Vf+"]",n_="[^"+Vf.replace("\\.","")+"]",i_=/((?:WC+[\/:])*)/.source.replace("WC",Hf),r_=/(WCOD+)?/.source.replace("WCOD",n_),s_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Hf),o_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Hf),a_=new RegExp("^"+i_+r_+s_+o_+"$"),l_=["material","materials","bones","map"],vf=class{constructor(e,t,i){let r=i||Rt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let i=this._targetGroup.nCachedObjects_,r=this._bindings[i];r!==void 0&&r.getValue(e,t)}setValue(e,t){let i=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=i.length;r!==s;++r)i[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,i=e.length;t!==i;++t)e[t].unbind()}},Rt=class n{constructor(e,t,i){this.path=t,this.parsedPath=i||n.parseTrackName(t),this.node=n.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,i){return e&&e.isAnimationObjectGroup?new n.Composite(e,t,i):new n(e,t,i)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(t_,"")}static parseTrackName(e){let t=a_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let i={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=i.nodeName&&i.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=i.nodeName.substring(r+1);l_.indexOf(s)!==-1&&(i.nodeName=i.nodeName.substring(0,r),i.objectName=s)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return i}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let i=e.skeleton.getBoneByName(t);if(i!==void 0)return i}if(e.children){let i=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=i(a.children);if(l)return l}return null},r=i(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)e[t++]=i[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let i=this.resolvedProperty;for(let r=0,s=i.length;r!==s;++r)i[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,i=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=n.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=t.objectIndex;switch(i){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[i]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Rt.Composite=vf;Rt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Rt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Rt.prototype.GetterByBindingType=[Rt.prototype._getValue_direct,Rt.prototype._getValue_array,Rt.prototype._getValue_arrayElement,Rt.prototype._getValue_toArray];Rt.prototype.SetterByBindingTypeAndVersioning=[[Rt.prototype._setValue_direct,Rt.prototype._setValue_direct_setNeedsUpdate,Rt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_array,Rt.prototype._setValue_array_setNeedsUpdate,Rt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_arrayElement,Rt.prototype._setValue_arrayElement_setNeedsUpdate,Rt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Rt.prototype._setValue_fromArray,Rt.prototype._setValue_fromArray_setNeedsUpdate,Rt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _T=new Float32Array(1);var pm=new De,Ta=class{constructor(e,t,i=0,r=1/0){this.ray=new Dr(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new so,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return pm.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(pm),this}intersectObject(e,t=!0,i=[]){return _f(e,this,i,t),i.sort(mm),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)_f(e[r],this,i,t);return i.sort(mm),i}};function mm(n,e){return n.distance-e.distance}function _f(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){let s=n.children;for(let o=0,a=s.length;o<a;o++)_f(s[o],e,t,!0)}}var gm=new F,ec=new F,Zs=new F,$s=new F,of=new F,c_=new F,u_=new F,Vn=class{constructor(e=new F,t=new F){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){gm.subVectors(e,this.start),ec.subVectors(this.end,this.start);let i=ec.dot(ec),s=ec.dot(gm)/i;return t&&(s=nt(s,0,1)),s}closestPointToPoint(e,t,i){let r=this.closestPointToPointParameter(e,t);return this.delta(i).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=c_,i=u_){let r=10000000000000001e-32,s,o,a=this.start,l=e.start,c=this.end,u=e.end;Zs.subVectors(c,a),$s.subVectors(u,l),of.subVectors(a,l);let f=Zs.dot(Zs),h=$s.dot($s),p=$s.dot(of);if(f<=r&&h<=r)return t.copy(a),i.copy(l),t.sub(i),t.dot(t);if(f<=r)s=0,o=p/h,o=nt(o,0,1);else{let g=Zs.dot(of);if(h<=r)o=0,s=nt(-g/f,0,1);else{let x=Zs.dot($s),m=f*h-x*x;m!==0?s=nt((x*p-g*h)/m,0,1):s=0,o=(x*s+p)/h,o<0?(o=0,s=nt(-g/f,0,1)):o>1&&(o=1,s=nt((x-g)/f,0,1))}}return t.copy(a).add(Zs.multiplyScalar(s)),i.copy(l).add($s.multiplyScalar(o)),t.sub(i),t.dot(t)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};var Aa=class extends Br{constructor(e=10,t=10,i=4473924,r=8947848){i=new ke(i),r=new ke(r);let s=t/2,o=e/t,a=e/2,l=[],c=[];for(let h=0,p=0,g=-a;h<=t;h++,g+=o){l.push(-a,0,g,a,0,g),l.push(g,0,-a,g,0,a);let x=h===s?i:r;x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3,x.toArray(c,p),p+=3}let u=new bt;u.setAttribute("position",new vt(l,3)),u.setAttribute("color",new vt(c,3));let f=new Xi({vertexColors:!0,toneMapped:!1});super(u,f),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}};var Ea=class extends Br{constructor(e,t=16776960){let i=new Uint16Array([0,1,1,2,2,3,3,0,4,5,5,6,6,7,7,4,0,4,1,5,2,6,3,7]),r=[1,1,1,-1,1,1,-1,-1,1,1,-1,1,1,1,-1,-1,1,-1,-1,-1,-1,1,-1,-1],s=new bt;s.setIndex(new ht(i,1)),s.setAttribute("position",new vt(r,3)),super(s,new Xi({color:t,toneMapped:!1})),this.box=e,this.type="Box3Helper",this.geometry.computeBoundingSphere()}updateMatrixWorld(e){let t=this.box;t.isEmpty()||(t.getCenter(this.position),t.getSize(this.scale),this.scale.multiplyScalar(.5),super.updateMatrixWorld(e))}dispose(){this.geometry.dispose(),this.material.dispose()}};var xm=new F,tc,af,Ca=class extends mn{constructor(e=new F(0,0,1),t=new F(0,0,0),i=1,r=16776960,s=i*.2,o=s*.2){super(),this.type="ArrowHelper",tc===void 0&&(tc=new bt,tc.setAttribute("position",new vt([0,0,0,0,1,0],3)),af=new lo(.5,1,5,1),af.translate(0,-.5,0)),this.position.copy(t),this.line=new pa(tc,new Xi({color:r,toneMapped:!1})),this.line.matrixAutoUpdate=!1,this.add(this.line),this.cone=new mt(af,new Ur({color:r,toneMapped:!1})),this.cone.matrixAutoUpdate=!1,this.add(this.cone),this.setDirection(e),this.setLength(i,s,o)}setDirection(e){if(e.y>.99999)this.quaternion.set(0,0,0,1);else if(e.y<-.99999)this.quaternion.set(1,0,0,0);else{xm.set(e.z,0,-e.x).normalize();let t=Math.acos(e.y);this.quaternion.setFromAxisAngle(xm,t)}}setLength(e,t=e*.2,i=t*.2){this.line.scale.set(1,Math.max(1e-4,e-t),1),this.line.updateMatrix(),this.cone.scale.set(i,t,i),this.cone.position.y=e,this.cone.updateMatrix()}setColor(e){this.line.material.color.set(e),this.cone.material.color.set(e)}copy(e){return super.copy(e,!1),this.line.copy(e.line),this.cone.copy(e.cone),this}dispose(){this.line.geometry.dispose(),this.line.material.dispose(),this.cone.geometry.dispose(),this.cone.material.dispose()}},Ra=class extends Br{constructor(e=1){let t=[0,0,0,e,0,0,0,0,0,0,e,0,0,0,0,0,0,e],i=[1,0,0,1,.6,0,0,1,0,.6,1,0,0,0,1,0,.6,1],r=new bt;r.setAttribute("position",new vt(t,3)),r.setAttribute("color",new vt(i,3));let s=new Xi({vertexColors:!0,toneMapped:!1});super(r,s),this.type="AxesHelper"}setColors(e,t,i){let r=new ke,s=this.geometry.attributes.color.array;return r.set(e),r.toArray(s,0),r.toArray(s,3),r.set(t),r.toArray(s,6),r.toArray(s,9),r.set(i),r.toArray(s,12),r.toArray(s,15),this.geometry.attributes.color.needsUpdate=!0,this}dispose(){this.geometry.dispose(),this.material.dispose()}};function Gf(n,e,t,i){let r=h_(i);switch(t){case Pf:return n*e;case Df:return n*e/r.components*r.byteLength;case La:return n*e/r.components*r.byteLength;case Uf:return n*e*2/r.components*r.byteLength;case Hc:return n*e*2/r.components*r.byteLength;case Lf:return n*e*3/r.components*r.byteLength;case Zn:return n*e*4/r.components*r.byteLength;case Gc:return n*e*4/r.components*r.byteLength;case Da:case Ua:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Na:case Fa:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Xc:case Yc:return Math.max(n,16)*Math.max(e,8)/4;case Wc:case qc:return Math.max(n,8)*Math.max(e,8)/2;case Zc:case $c:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case Jc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case jc:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case Qc:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case eu:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case tu:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case nu:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case iu:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case ru:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case su:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case ou:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case au:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case lu:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case cu:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case uu:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case hu:case fu:case du:return Math.ceil(n/4)*Math.ceil(e/4)*16;case pu:case mu:return Math.ceil(n/4)*Math.ceil(e/4)*8;case gu:case xu:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function h_(n){switch(n){case Di:case Ef:return{byteLength:1,components:1};case po:case Cf:case mo:return{byteLength:2,components:1};case zc:case Vc:return{byteLength:2,components:4};case pr:case kc:case vi:return{byteLength:4,components:1};case Rf:case If:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function Ng(){let n=null,e=!1,t=null,i=null;function r(s,o){t(s,o),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function f_(n){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=n.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function i(a,l,c){let u=l.array,f=l.updateRanges;if(n.bindBuffer(c,a),f.length===0)n.bufferSubData(c,0,u);else{f.sort((p,g)=>p.start-g.start);let h=0;for(let p=1;p<f.length;p++){let g=f[h],x=f[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++h,f[h]=x)}f.length=h+1;for(let p=0,g=f.length;p<g;p++){let x=f[p];n.bufferSubData(c,x.start*u.BYTES_PER_ELEMENT,u,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(n.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var d_=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,p_=`#ifdef USE_ALPHAHASH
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
#endif`,m_=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,g_=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,x_=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,y_=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,v_=`#ifdef USE_AOMAP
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
#endif`,__=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,M_=`#ifdef USE_BATCHING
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
#endif`,b_=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,S_=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,w_=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,T_=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,A_=`#ifdef USE_IRIDESCENCE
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
#endif`,E_=`#ifdef USE_BUMPMAP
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
#endif`,C_=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,R_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,I_=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,P_=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,L_=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,D_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,U_=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,N_=`#if defined( USE_COLOR_ALPHA )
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
#endif`,F_=`#define PI 3.141592653589793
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
} // validated`,B_=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,O_=`vec3 transformedNormal = objectNormal;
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
#endif`,k_=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,z_=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,V_=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,H_=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,G_="gl_FragColor = linearToOutputTexel( gl_FragColor );",W_=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,X_=`#ifdef USE_ENVMAP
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
#endif`,q_=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Y_=`#ifdef USE_ENVMAP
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
#endif`,Z_=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$_=`#ifdef USE_ENVMAP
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
#endif`,J_=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,K_=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,j_=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Q_=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,eM=`#ifdef USE_GRADIENTMAP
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
}`,tM=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,nM=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,iM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,rM=`uniform bool receiveShadow;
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
#endif`,sM=`#ifdef USE_ENVMAP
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
#endif`,oM=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,aM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lM=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cM=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,uM=`PhysicalMaterial material;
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
#endif`,hM=`struct PhysicalMaterial {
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
}`,fM=`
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
#endif`,dM=`#if defined( RE_IndirectDiffuse )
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
#endif`,pM=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gM=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,yM=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,vM=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_M=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,MM=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,bM=`#if defined( USE_POINTS_UV )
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
#endif`,SM=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,wM=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,TM=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,AM=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,EM=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,CM=`#ifdef USE_MORPHTARGETS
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
#endif`,RM=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,IM=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,PM=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,LM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,DM=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,UM=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,NM=`#ifdef USE_NORMALMAP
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
#endif`,FM=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,BM=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,OM=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kM=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zM=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,VM=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,HM=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,GM=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,WM=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,XM=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qM=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,YM=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ZM=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$M=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,JM=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,KM=`float getShadowMask() {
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
}`,jM=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,QM=`#ifdef USE_SKINNING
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
#endif`,eb=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,tb=`#ifdef USE_SKINNING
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
#endif`,nb=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,ib=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,rb=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,sb=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,ob=`#ifdef USE_TRANSMISSION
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
#endif`,ab=`#ifdef USE_TRANSMISSION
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
#endif`,lb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cb=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ub=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,hb=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,fb=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,db=`uniform sampler2D t2D;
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
}`,pb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,mb=`#ifdef ENVMAP_TYPE_CUBE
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
}`,gb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,xb=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yb=`#include <common>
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
}`,vb=`#if DEPTH_PACKING == 3200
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
}`,_b=`#define DISTANCE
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
}`,Mb=`#define DISTANCE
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
}`,bb=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Sb=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,wb=`uniform float scale;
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
}`,Tb=`uniform vec3 diffuse;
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
}`,Ab=`#include <common>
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
}`,Eb=`uniform vec3 diffuse;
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
}`,Cb=`#define LAMBERT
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
}`,Rb=`#define LAMBERT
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
}`,Ib=`#define MATCAP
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
}`,Pb=`#define MATCAP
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
}`,Lb=`#define NORMAL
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
}`,Db=`#define NORMAL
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
}`,Ub=`#define PHONG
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
}`,Nb=`#define PHONG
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
}`,Fb=`#define STANDARD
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
}`,Bb=`#define STANDARD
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
}`,Ob=`#define TOON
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
}`,kb=`#define TOON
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
}`,zb=`uniform float size;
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
}`,Vb=`uniform vec3 diffuse;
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
}`,Hb=`#include <common>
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
}`,Gb=`uniform vec3 color;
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
}`,Wb=`uniform float rotation;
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
}`,Xb=`uniform vec3 diffuse;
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
}`,st={alphahash_fragment:d_,alphahash_pars_fragment:p_,alphamap_fragment:m_,alphamap_pars_fragment:g_,alphatest_fragment:x_,alphatest_pars_fragment:y_,aomap_fragment:v_,aomap_pars_fragment:__,batching_pars_vertex:M_,batching_vertex:b_,begin_vertex:S_,beginnormal_vertex:w_,bsdfs:T_,iridescence_fragment:A_,bumpmap_pars_fragment:E_,clipping_planes_fragment:C_,clipping_planes_pars_fragment:R_,clipping_planes_pars_vertex:I_,clipping_planes_vertex:P_,color_fragment:L_,color_pars_fragment:D_,color_pars_vertex:U_,color_vertex:N_,common:F_,cube_uv_reflection_fragment:B_,defaultnormal_vertex:O_,displacementmap_pars_vertex:k_,displacementmap_vertex:z_,emissivemap_fragment:V_,emissivemap_pars_fragment:H_,colorspace_fragment:G_,colorspace_pars_fragment:W_,envmap_fragment:X_,envmap_common_pars_fragment:q_,envmap_pars_fragment:Y_,envmap_pars_vertex:Z_,envmap_physical_pars_fragment:sM,envmap_vertex:$_,fog_vertex:J_,fog_pars_vertex:K_,fog_fragment:j_,fog_pars_fragment:Q_,gradientmap_pars_fragment:eM,lightmap_pars_fragment:tM,lights_lambert_fragment:nM,lights_lambert_pars_fragment:iM,lights_pars_begin:rM,lights_toon_fragment:oM,lights_toon_pars_fragment:aM,lights_phong_fragment:lM,lights_phong_pars_fragment:cM,lights_physical_fragment:uM,lights_physical_pars_fragment:hM,lights_fragment_begin:fM,lights_fragment_maps:dM,lights_fragment_end:pM,logdepthbuf_fragment:mM,logdepthbuf_pars_fragment:gM,logdepthbuf_pars_vertex:xM,logdepthbuf_vertex:yM,map_fragment:vM,map_pars_fragment:_M,map_particle_fragment:MM,map_particle_pars_fragment:bM,metalnessmap_fragment:SM,metalnessmap_pars_fragment:wM,morphinstance_vertex:TM,morphcolor_vertex:AM,morphnormal_vertex:EM,morphtarget_pars_vertex:CM,morphtarget_vertex:RM,normal_fragment_begin:IM,normal_fragment_maps:PM,normal_pars_fragment:LM,normal_pars_vertex:DM,normal_vertex:UM,normalmap_pars_fragment:NM,clearcoat_normal_fragment_begin:FM,clearcoat_normal_fragment_maps:BM,clearcoat_pars_fragment:OM,iridescence_pars_fragment:kM,opaque_fragment:zM,packing:VM,premultiplied_alpha_fragment:HM,project_vertex:GM,dithering_fragment:WM,dithering_pars_fragment:XM,roughnessmap_fragment:qM,roughnessmap_pars_fragment:YM,shadowmap_pars_fragment:ZM,shadowmap_pars_vertex:$M,shadowmap_vertex:JM,shadowmask_pars_fragment:KM,skinbase_vertex:jM,skinning_pars_vertex:QM,skinning_vertex:eb,skinnormal_vertex:tb,specularmap_fragment:nb,specularmap_pars_fragment:ib,tonemapping_fragment:rb,tonemapping_pars_fragment:sb,transmission_fragment:ob,transmission_pars_fragment:ab,uv_pars_fragment:lb,uv_pars_vertex:cb,uv_vertex:ub,worldpos_vertex:hb,background_vert:fb,background_frag:db,backgroundCube_vert:pb,backgroundCube_frag:mb,cube_vert:gb,cube_frag:xb,depth_vert:yb,depth_frag:vb,distanceRGBA_vert:_b,distanceRGBA_frag:Mb,equirect_vert:bb,equirect_frag:Sb,linedashed_vert:wb,linedashed_frag:Tb,meshbasic_vert:Ab,meshbasic_frag:Eb,meshlambert_vert:Cb,meshlambert_frag:Rb,meshmatcap_vert:Ib,meshmatcap_frag:Pb,meshnormal_vert:Lb,meshnormal_frag:Db,meshphong_vert:Ub,meshphong_frag:Nb,meshphysical_vert:Fb,meshphysical_frag:Bb,meshtoon_vert:Ob,meshtoon_frag:kb,points_vert:zb,points_frag:Vb,shadow_vert:Hb,shadow_frag:Gb,sprite_vert:Wb,sprite_frag:Xb},be={common:{diffuse:{value:new ke(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new ke(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new ke(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new ke(16777215)},opacity:{value:1},center:{value:new Ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Yi={basic:{uniforms:Bn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:Bn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ke(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:Bn([be.common,be.specularmap,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.fog,be.lights,{emissive:{value:new ke(0)},specular:{value:new ke(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:Bn([be.common,be.envmap,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.roughnessmap,be.metalnessmap,be.fog,be.lights,{emissive:{value:new ke(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:Bn([be.common,be.aomap,be.lightmap,be.emissivemap,be.bumpmap,be.normalmap,be.displacementmap,be.gradientmap,be.fog,be.lights,{emissive:{value:new ke(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:Bn([be.common,be.bumpmap,be.normalmap,be.displacementmap,be.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:Bn([be.points,be.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:Bn([be.common,be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:Bn([be.common,be.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:Bn([be.common,be.bumpmap,be.normalmap,be.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:Bn([be.sprite,be.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:Bn([be.common,be.displacementmap,{referencePosition:{value:new F},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:Bn([be.lights,be.fog,{color:{value:new ke(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Yi.physical={uniforms:Bn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new ke(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new ke(0)},specularColor:{value:new ke(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var yu={r:0,b:0,g:0},ms=new ai,qb=new De;function Yb(n,e,t,i,r,s,o){let a=new ke(0),l=s===!0?0:1,c,u,f=null,h=0,p=null;function g(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?t:e).get(v)),v}function x(_){let v=!1,T=g(_);T===null?d(a,l):T&&T.isColor&&(d(T,1),v=!0);let S=n.xr.getEnvironmentBlendMode();S==="additive"?i.buffers.color.setClear(0,0,0,1,o):S==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,o),(n.autoClear||v)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function m(_,v){let T=g(v);T&&(T.isCubeTexture||T.mapping===Ia)?(u===void 0&&(u=new mt(new Nr(1,1,1),new Tn({name:"BackgroundCubeMaterial",uniforms:ps(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(S,A,M){this.matrixWorld.copyPosition(M.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ms.copy(v.backgroundRotation),ms.x*=-1,ms.y*=-1,ms.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),u.material.uniforms.envMap.value=T,u.material.uniforms.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(qb.makeRotationFromEuler(ms)),u.material.toneMapped=lt.getTransfer(T.colorSpace)!==_t,(f!==T||h!==T.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=T,h=T.version,p=n.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):T&&T.isTexture&&(c===void 0&&(c=new mt(new Pi(2,2),new Tn({name:"BackgroundMaterial",uniforms:ps(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:qn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=T,c.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,c.material.toneMapped=lt.getTransfer(T.colorSpace)!==_t,T.matrixAutoUpdate===!0&&T.updateMatrix(),c.material.uniforms.uvTransform.value.copy(T.matrix),(f!==T||h!==T.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,f=T,h=T.version,p=n.toneMapping),c.layers.enableAll(),_.unshift(c,c.geometry,c.material,0,0,null))}function d(_,v){_.getRGB(yu,zf(n)),i.buffers.color.setClear(yu.r,yu.g,yu.b,v,o)}function y(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(_,v=1){a.set(_),l=v,d(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(_){l=_,d(a,l)},render:x,addToRenderList:m,dispose:y}}function Zb(n,e){let t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null),s=r,o=!1;function a(b,E,C,R,I){let D=!1,U=f(R,C,E);s!==U&&(s=U,c(s.object)),D=p(b,R,C,I),D&&g(b,R,C,I),I!==null&&e.update(I,n.ELEMENT_ARRAY_BUFFER),(D||o)&&(o=!1,v(b,E,C,R),I!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return n.createVertexArray()}function c(b){return n.bindVertexArray(b)}function u(b){return n.deleteVertexArray(b)}function f(b,E,C){let R=C.wireframe===!0,I=i[b.id];I===void 0&&(I={},i[b.id]=I);let D=I[E.id];D===void 0&&(D={},I[E.id]=D);let U=D[R];return U===void 0&&(U=h(l()),D[R]=U),U}function h(b){let E=[],C=[],R=[];for(let I=0;I<t;I++)E[I]=0,C[I]=0,R[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:C,attributeDivisors:R,object:b,attributes:{},index:null}}function p(b,E,C,R){let I=s.attributes,D=E.attributes,U=0,k=C.getAttributes();for(let O in k)if(k[O].location>=0){let j=I[O],V=D[O];if(V===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(V=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(V=b.instanceColor)),j===void 0||j.attribute!==V||V&&j.data!==V.data)return!0;U++}return s.attributesNum!==U||s.index!==R}function g(b,E,C,R){let I={},D=E.attributes,U=0,k=C.getAttributes();for(let O in k)if(k[O].location>=0){let j=D[O];j===void 0&&(O==="instanceMatrix"&&b.instanceMatrix&&(j=b.instanceMatrix),O==="instanceColor"&&b.instanceColor&&(j=b.instanceColor));let V={};V.attribute=j,j&&j.data&&(V.data=j.data),I[O]=V,U++}s.attributes=I,s.attributesNum=U,s.index=R}function x(){let b=s.newAttributes;for(let E=0,C=b.length;E<C;E++)b[E]=0}function m(b){d(b,0)}function d(b,E){let C=s.newAttributes,R=s.enabledAttributes,I=s.attributeDivisors;C[b]=1,R[b]===0&&(n.enableVertexAttribArray(b),R[b]=1),I[b]!==E&&(n.vertexAttribDivisor(b,E),I[b]=E)}function y(){let b=s.newAttributes,E=s.enabledAttributes;for(let C=0,R=E.length;C<R;C++)E[C]!==b[C]&&(n.disableVertexAttribArray(C),E[C]=0)}function _(b,E,C,R,I,D,U){U===!0?n.vertexAttribIPointer(b,E,C,I,D):n.vertexAttribPointer(b,E,C,R,I,D)}function v(b,E,C,R){x();let I=R.attributes,D=C.getAttributes(),U=E.defaultAttributeValues;for(let k in D){let O=D[k];if(O.location>=0){let q=I[k];if(q===void 0&&(k==="instanceMatrix"&&b.instanceMatrix&&(q=b.instanceMatrix),k==="instanceColor"&&b.instanceColor&&(q=b.instanceColor)),q!==void 0){let j=q.normalized,V=q.itemSize,ee=e.get(q);if(ee===void 0)continue;let de=ee.buffer,ye=ee.type,le=ee.bytesPerElement,H=ye===n.INT||ye===n.UNSIGNED_INT||q.gpuType===kc;if(q.isInterleavedBufferAttribute){let $=q.data,se=$.stride,ge=q.offset;if($.isInstancedInterleavedBuffer){for(let Q=0;Q<O.locationSize;Q++)d(O.location+Q,$.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let Q=0;Q<O.locationSize;Q++)m(O.location+Q);n.bindBuffer(n.ARRAY_BUFFER,de);for(let Q=0;Q<O.locationSize;Q++)_(O.location+Q,V/O.locationSize,ye,j,se*le,(ge+V/O.locationSize*Q)*le,H)}else{if(q.isInstancedBufferAttribute){for(let $=0;$<O.locationSize;$++)d(O.location+$,q.meshPerAttribute);b.isInstancedMesh!==!0&&R._maxInstanceCount===void 0&&(R._maxInstanceCount=q.meshPerAttribute*q.count)}else for(let $=0;$<O.locationSize;$++)m(O.location+$);n.bindBuffer(n.ARRAY_BUFFER,de);for(let $=0;$<O.locationSize;$++)_(O.location+$,V/O.locationSize,ye,j,V*le,V/O.locationSize*$*le,H)}}else if(U!==void 0){let j=U[k];if(j!==void 0)switch(j.length){case 2:n.vertexAttrib2fv(O.location,j);break;case 3:n.vertexAttrib3fv(O.location,j);break;case 4:n.vertexAttrib4fv(O.location,j);break;default:n.vertexAttrib1fv(O.location,j)}}}}y()}function T(){M();for(let b in i){let E=i[b];for(let C in E){let R=E[C];for(let I in R)u(R[I].object),delete R[I];delete E[C]}delete i[b]}}function S(b){if(i[b.id]===void 0)return;let E=i[b.id];for(let C in E){let R=E[C];for(let I in R)u(R[I].object),delete R[I];delete E[C]}delete i[b.id]}function A(b){for(let E in i){let C=i[E];if(C[b.id]===void 0)continue;let R=C[b.id];for(let I in R)u(R[I].object),delete R[I];delete C[b.id]}}function M(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:M,resetDefaultState:w,dispose:T,releaseStatesOfGeometry:S,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function $b(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function o(c,u,f){f!==0&&(n.drawArraysInstanced(i,c,u,f),t.update(u,i,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,f);let p=0;for(let g=0;g<f;g++)p+=u[g];t.update(p,i,1)}function l(c,u,f,h){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)o(c[g],u[g],h[g]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,f);let g=0;for(let x=0;x<f;x++)g+=u[x]*h[x];t.update(g,i,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Jb(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Zn&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let M=A===mo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Di&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==vi&&!M)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,h=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),g=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=n.getParameter(n.MAX_TEXTURE_SIZE),m=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),d=n.getParameter(n.MAX_VERTEX_ATTRIBS),y=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),_=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),T=g>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:h,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:T,maxSamples:S}}function Kb(n){let e=this,t=null,i=0,r=!1,s=!1,o=new Sn,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let p=f.length!==0||h||i!==0||r;return r=h,i=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,h){t=u(f,h,0)},this.setState=function(f,h,p){let g=f.clippingPlanes,x=f.clipIntersection,m=f.clipShadows,d=n.get(f);if(!r||g===null||g.length===0||s&&!m)s?u(null):c();else{let y=s?0:i,_=y*4,v=d.clippingState||null;l.value=v,v=u(g,h,_,p);for(let T=0;T!==_;++T)v[T]=t[T];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(f,h,p,g){let x=f!==null?f.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,y=h.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=p;_!==x;++_,v+=4)o.copy(f[_]).applyMatrix4(y,a),o.normal.toArray(m,v),m[v+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function jb(n){let e=new WeakMap;function t(o,a){return a===Fc?o.mapping=fs:a===Bc&&(o.mapping=ds),o}function i(o){if(o&&o.isTexture){let a=o.mapping;if(a===Fc||a===Bc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new hc(l.height);return c.fromEquirectangularTexture(n,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}var _o=4,fg=[.125,.215,.35,.446,.526,.582],ys=20,Wf=new Li,dg=new ke,Xf=null,qf=0,Yf=0,Zf=!1,xs=(1+Math.sqrt(5))/2,vo=1/xs,pg=[new F(-xs,vo,0),new F(xs,vo,0),new F(-vo,0,xs),new F(vo,0,xs),new F(0,xs,-vo),new F(0,xs,vo),new F(-1,1,-1),new F(1,1,-1),new F(-1,1,1),new F(1,1,1)],Qb=new F,Mu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100,s={}){let{size:o=256,position:a=Qb}=s;Xf=this._renderer.getRenderTarget(),qf=this._renderer.getActiveCubeFace(),Yf=this._renderer.getActiveMipmapLevel(),Zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,i,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xg(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gg(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Xf,qf,Yf),this._renderer.xr.enabled=Zf,e.scissorTest=!1,vu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===ds?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Xf=this._renderer.getRenderTarget(),qf=this._renderer.getActiveCubeFace(),Yf=this._renderer.getActiveMipmapLevel(),Zf=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:Ri,minFilter:Ri,generateMipmaps:!1,type:mo,format:Zn,colorSpace:ls,depthBuffer:!1},r=mg(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mg(e,t,i);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=eS(s)),this._blurMaterial=tS(s,e,t)}return r}_compileMaterial(e){let t=new mt(this._lodPlanes[0],e);this._renderer.compile(t,Wf)}_sceneToCubeUV(e,t,i,r,s){let l=new bn(90,1,t,i),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,h=f.autoClear,p=f.toneMapping;f.getClearColor(dg),f.toneMapping=dr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let x=new Ur({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),m=new mt(new Nr,x),d=!1,y=e.background;y?y.isColor&&(x.color.copy(y),e.background=null,d=!0):(x.color.copy(dg),d=!0);for(let _=0;_<6;_++){let v=_%3;v===0?(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[_],s.y,s.z)):v===1?(l.up.set(0,0,c[_]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[_],s.z)):(l.up.set(0,c[_],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[_]));let T=this._cubeSize;vu(r,v*T,_>2?T:0,T,T),f.setRenderTarget(r),d&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=h,e.background=y}_textureToCubeUV(e,t){let i=this._renderer,r=e.mapping===fs||e.mapping===ds;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=xg()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gg());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new mt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;vu(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(o,Wf)}_applyPMREM(e){let t=this._renderer,i=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=pg[(r-s-1)%pg.length];this._blur(e,s-1,s,o,a)}t.autoClear=i}_blur(e,t,i,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,i,r,"latitudinal",s),this._halfBlur(o,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new mt(this._lodPlanes[r],c),h=c.uniforms,p=this._sizeLods[i]-1,g=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*ys-1),x=s/g,m=isFinite(s)?1+Math.floor(u*x):ys;m>ys&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ys}`);let d=[],y=0;for(let A=0;A<ys;++A){let M=A/x,w=Math.exp(-M*M/2);d.push(w),A===0?y+=w:A<m&&(y+=2*w)}for(let A=0;A<d.length;A++)d[A]=d[A]/y;h.envMap.value=e.texture,h.samples.value=m,h.weights.value=d,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:_}=this;h.dTheta.value=g,h.mipInt.value=_-i;let v=this._sizeLods[r],T=3*v*(r>_-_o?r-_+_o:0),S=4*(this._cubeSize-v);vu(t,T,S,3*v,2*v),l.setRenderTarget(t),l.render(f,Wf)}};function eS(n){let e=[],t=[],i=[],r=n,s=n-_o+1+fg.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>n-_o?l=fg[o-n+_o-1]:o===0&&(l=0),i.push(l);let c=1/(a-2),u=-c,f=1+c,h=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*p),_=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let S=0;S<p;S++){let A=S%3*2/3-1,M=S>2?0:-1,w=[A,M,0,A+2/3,M,0,A+2/3,M+1,0,A,M,0,A+2/3,M+1,0,A,M+1,0];y.set(w,x*g*S),_.set(h,m*g*S);let b=[S,S,S,S,S,S];v.set(b,d*g*S)}let T=new bt;T.setAttribute("position",new ht(y,x)),T.setAttribute("uv",new ht(_,m)),T.setAttribute("faceIndex",new ht(v,d)),e.push(T),r>_o&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function mg(n,e,t){let i=new _i(n,e,t);return i.texture.mapping=Ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function vu(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function tS(n,e,t){let i=new Float32Array(ys),r=new F(0,1,0);return new Tn({name:"SphericalGaussianBlur",defines:{n:ys,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:rd(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function gg(){return new Tn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rd(),fragmentShader:`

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
		`,blending:fr,depthTest:!1,depthWrite:!1})}function xg(){return new Tn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:fr,depthTest:!1,depthWrite:!1})}function rd(){return`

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
	`}function nS(n){let e=new WeakMap,t=null;function i(a){if(a&&a.isTexture){let l=a.mapping,c=l===Fc||l===Bc,u=l===fs||l===ds;if(c||u){let f=e.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return t===null&&(t=new Mu(n)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Mu(n)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:o}}function iS(n){let e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){let r=t(i);return r===null&&io("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function rS(n,e,t,i){let r={},s=new WeakMap;function o(f){let h=f.target;h.index!==null&&e.remove(h.index);for(let g in h.attributes)e.remove(h.attributes[g]);h.removeEventListener("dispose",o),delete r[h.id];let p=s.get(h);p&&(e.remove(p),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function a(f,h){return r[h.id]===!0||(h.addEventListener("dispose",o),r[h.id]=!0,t.memory.geometries++),h}function l(f){let h=f.attributes;for(let p in h)e.update(h[p],n.ARRAY_BUFFER)}function c(f){let h=[],p=f.index,g=f.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let _=0,v=y.length;_<v;_+=3){let T=y[_+0],S=y[_+1],A=y[_+2];h.push(T,S,S,A,A,T)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let T=_+0,S=_+1,A=_+2;h.push(T,S,S,A,A,T)}}else return;let m=new(kf(h)?ca:la)(h,1);m.version=x;let d=s.get(f);d&&e.remove(d),s.set(f,m)}function u(f){let h=s.get(f);if(h){let p=f.index;p!==null&&h.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function sS(n,e,t){let i;function r(h){i=h}let s,o;function a(h){s=h.type,o=h.bytesPerElement}function l(h,p){n.drawElements(i,p,s,h*o),t.update(p,i,1)}function c(h,p,g){g!==0&&(n.drawElementsInstanced(i,p,s,h*o,g),t.update(p,i,g))}function u(h,p,g){if(g===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,s,h,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];t.update(m,i,1)}function f(h,p,g,x){if(g===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<h.length;d++)c(h[d]/o,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(i,p,0,s,h,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*x[y];t.update(d,i,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function oS(n){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,o,a){switch(t.calls++,o){case n.TRIANGLES:t.triangles+=a*(s/3);break;case n.LINES:t.lines+=a*(s/2);break;case n.LINE_STRIP:t.lines+=a*(s-1);break;case n.LINE_LOOP:t.lines+=a*s;break;case n.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function aS(n,e,t){let i=new WeakMap,r=new It;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,h=i.get(a);if(h===void 0||h.count!==f){let w=function(){A.dispose(),i.delete(a),a.removeEventListener("dispose",w)};h!==void 0&&h.texture.dispose();let p=a.morphAttributes.position!==void 0,g=a.morphAttributes.normal!==void 0,x=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],d=a.morphAttributes.normal||[],y=a.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=a.attributes.position.count*_,T=1;v>e.maxTextureSize&&(T=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);let S=new Float32Array(v*T*4*f),A=new aa(S,v,T,f);A.type=vi,A.needsUpdate=!0;let M=_*4;for(let b=0;b<f;b++){let E=m[b],C=d[b],R=y[b],I=v*T*4*b;for(let D=0;D<E.count;D++){let U=D*M;p===!0&&(r.fromBufferAttribute(E,D),S[I+U+0]=r.x,S[I+U+1]=r.y,S[I+U+2]=r.z,S[I+U+3]=0),g===!0&&(r.fromBufferAttribute(C,D),S[I+U+4]=r.x,S[I+U+5]=r.y,S[I+U+6]=r.z,S[I+U+7]=0),x===!0&&(r.fromBufferAttribute(R,D),S[I+U+8]=r.x,S[I+U+9]=r.y,S[I+U+10]=r.z,S[I+U+11]=R.itemSize===4?r.w:1)}}h={count:f,texture:A,size:new Ke(v,T)},i.set(a,h),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",o.morphTexture,t);else{let p=0;for(let x=0;x<c.length;x++)p+=c[x];let g=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",g),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function lS(n,e,t,i){let r=new WeakMap;function s(l){let c=i.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var Fg=new nn,yg=new cs(1,1),Bg=new aa,Og=new cc,kg=new ha,vg=[],_g=[],Mg=new Float32Array(16),bg=new Float32Array(9),Sg=new Float32Array(4);function So(n,e,t){let i=n[0];if(i<=0||i>0)return n;let r=e*t,s=vg[r];if(s===void 0&&(s=new Float32Array(r),vg[r]=s),e!==0){i.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,n[o].toArray(s,a)}return s}function cn(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function un(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Su(n,e){let t=_g[e];t===void 0&&(t=new Int32Array(e),_g[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function cS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function uS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2fv(this.addr,e),un(t,e)}}function hS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(cn(t,e))return;n.uniform3fv(this.addr,e),un(t,e)}}function fS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4fv(this.addr,e),un(t,e)}}function dS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Sg.set(i),n.uniformMatrix2fv(this.addr,!1,Sg),un(t,i)}}function pS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;bg.set(i),n.uniformMatrix3fv(this.addr,!1,bg),un(t,i)}}function mS(n,e){let t=this.cache,i=e.elements;if(i===void 0){if(cn(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),un(t,e)}else{if(cn(t,i))return;Mg.set(i),n.uniformMatrix4fv(this.addr,!1,Mg),un(t,i)}}function gS(n,e){let t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function xS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2iv(this.addr,e),un(t,e)}}function yS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3iv(this.addr,e),un(t,e)}}function vS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4iv(this.addr,e),un(t,e)}}function _S(n,e){let t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function MS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(cn(t,e))return;n.uniform2uiv(this.addr,e),un(t,e)}}function bS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(cn(t,e))return;n.uniform3uiv(this.addr,e),un(t,e)}}function SS(n,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(cn(t,e))return;n.uniform4uiv(this.addr,e),un(t,e)}}function wS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(yg.compareFunction=Ff,s=yg):s=Fg,t.setTexture2D(e||s,r)}function TS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Og,r)}function AS(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||kg,r)}function ES(n,e,t){let i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||Bg,r)}function CS(n){switch(n){case 5126:return cS;case 35664:return uS;case 35665:return hS;case 35666:return fS;case 35674:return dS;case 35675:return pS;case 35676:return mS;case 5124:case 35670:return gS;case 35667:case 35671:return xS;case 35668:case 35672:return yS;case 35669:case 35673:return vS;case 5125:return _S;case 36294:return MS;case 36295:return bS;case 36296:return SS;case 35678:case 36198:case 36298:case 36306:case 35682:return wS;case 35679:case 36299:case 36307:return TS;case 35680:case 36300:case 36308:case 36293:return AS;case 36289:case 36303:case 36311:case 36292:return ES}}function RS(n,e){n.uniform1fv(this.addr,e)}function IS(n,e){let t=So(e,this.size,2);n.uniform2fv(this.addr,t)}function PS(n,e){let t=So(e,this.size,3);n.uniform3fv(this.addr,t)}function LS(n,e){let t=So(e,this.size,4);n.uniform4fv(this.addr,t)}function DS(n,e){let t=So(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function US(n,e){let t=So(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function NS(n,e){let t=So(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function FS(n,e){n.uniform1iv(this.addr,e)}function BS(n,e){n.uniform2iv(this.addr,e)}function OS(n,e){n.uniform3iv(this.addr,e)}function kS(n,e){n.uniform4iv(this.addr,e)}function zS(n,e){n.uniform1uiv(this.addr,e)}function VS(n,e){n.uniform2uiv(this.addr,e)}function HS(n,e){n.uniform3uiv(this.addr,e)}function GS(n,e){n.uniform4uiv(this.addr,e)}function WS(n,e,t){let i=this.cache,r=e.length,s=Su(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||Fg,s[o])}function XS(n,e,t){let i=this.cache,r=e.length,s=Su(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||Og,s[o])}function qS(n,e,t){let i=this.cache,r=e.length,s=Su(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||kg,s[o])}function YS(n,e,t){let i=this.cache,r=e.length,s=Su(t,r);cn(i,s)||(n.uniform1iv(this.addr,s),un(i,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||Bg,s[o])}function ZS(n){switch(n){case 5126:return RS;case 35664:return IS;case 35665:return PS;case 35666:return LS;case 35674:return DS;case 35675:return US;case 35676:return NS;case 5124:case 35670:return FS;case 35667:case 35671:return BS;case 35668:case 35672:return OS;case 35669:case 35673:return kS;case 5125:return zS;case 36294:return VS;case 36295:return HS;case 36296:return GS;case 35678:case 36198:case 36298:case 36306:case 35682:return WS;case 35679:case 36299:case 36307:return XS;case 35680:case 36300:case 36308:case 36293:return qS;case 36289:case 36303:case 36311:case 36292:return YS}}var Jf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=CS(t.type)}},Kf=class{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=ZS(t.type)}},jf=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],i)}}},$f=/(\w+)(\])?(\[|\.)?/g;function wg(n,e){n.seq.push(e),n.map[e.id]=e}function $S(n,e,t){let i=n.name,r=i.length;for($f.lastIndex=0;;){let s=$f.exec(i),o=$f.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){wg(t,c===void 0?new Jf(a,n,e):new Kf(a,n,e));break}else{let f=t.map[a];f===void 0&&(f=new jf(a),wg(t,f)),t=f}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);$S(s,o,this)}}setValue(e,t,i,r){let s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){let r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=i[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let i=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&i.push(o)}return i}};function Tg(n,e,t){let i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}var JS=37297,KS=0;function jS(n,e){let t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;i.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return i.join(`
`)}var Ag=new it;function QS(n){lt._getMatrix(Ag,lt.workingColorSpace,n);let e=`mat3( ${Ag.elements.map(t=>t.toFixed(4))} )`;switch(lt.getTransfer(n)){case ra:return[e,"LinearTransferOETF"];case _t:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function Eg(n,e,t){let i=n.getShaderParameter(e,n.COMPILE_STATUS),s=(n.getShaderInfoLog(e)||"").trim();if(i&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+jS(n.getShaderSource(e),a)}else return s}function e1(n,e){let t=QS(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function t1(n,e){let t;switch(e){case km:t="Linear";break;case zm:t="Reinhard";break;case Vm:t="Cineon";break;case Hm:t="ACESFilmic";break;case Wm:t="AgX";break;case Xm:t="Neutral";break;case Gm:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var _u=new F;function n1(){lt.getLuminanceCoefficients(_u);let n=_u.x.toFixed(4),e=_u.y.toFixed(4),t=_u.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function i1(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ba).join(`
`)}function r1(n){let e=[];for(let t in n){let i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function s1(n,e){let t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){let s=n.getActiveAttrib(e,r),o=s.name,a=1;s.type===n.FLOAT_MAT2&&(a=2),s.type===n.FLOAT_MAT3&&(a=3),s.type===n.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:n.getAttribLocation(e,o),locationSize:a}}return t}function Ba(n){return n!==""}function Cg(n,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Rg(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var o1=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qf(n){return n.replace(o1,l1)}var a1=new Map;function l1(n,e){let t=st[e];if(t===void 0){let i=a1.get(e);if(i!==void 0)t=st[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Qf(t)}var c1=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ig(n){return n.replace(c1,u1)}function u1(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function Pg(n){let e=`precision ${n.precision} float;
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
#define LOW_PRECISION`),e}function h1(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===bf?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===_m?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===qi&&(e="SHADOWMAP_TYPE_VSM"),e}function f1(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case fs:case ds:e="ENVMAP_TYPE_CUBE";break;case Ia:e="ENVMAP_TYPE_CUBE_UV";break}return e}function d1(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ds:e="ENVMAP_MODE_REFRACTION";break}return e}function p1(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Nc:e="ENVMAP_BLENDING_MULTIPLY";break;case Bm:e="ENVMAP_BLENDING_MIX";break;case Om:e="ENVMAP_BLENDING_ADD";break}return e}function m1(n){let e=n.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:i,maxMip:t}}function g1(n,e,t,i){let r=n.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=h1(t),c=f1(t),u=d1(t),f=p1(t),h=m1(t),p=i1(t),g=r1(s),x=r.createProgram(),m,d,y=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ba).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g].filter(Ba).join(`
`),d.length>0&&(d+=`
`)):(m=[Pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ba).join(`
`),d=[Pg(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,g,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?st.tonemapping_pars_fragment:"",t.toneMapping!==dr?t1("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,e1("linearToOutputTexel",t.outputColorSpace),n1(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ba).join(`
`)),o=Qf(o),o=Cg(o,t),o=Rg(o,t),a=Qf(a),a=Cg(a,t),a=Rg(a,t),o=Ig(o),a=Ig(a),t.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",t.glslVersion===Bf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=y+m+o,v=y+d+a,T=Tg(r,r.VERTEX_SHADER,_),S=Tg(r,r.FRAGMENT_SHADER,v);r.attachShader(x,T),r.attachShader(x,S),t.index0AttributeName!==void 0?r.bindAttribLocation(x,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(x,0,"position"),r.linkProgram(x);function A(E){if(n.debug.checkShaderErrors){let C=r.getProgramInfoLog(x)||"",R=r.getShaderInfoLog(T)||"",I=r.getShaderInfoLog(S)||"",D=C.trim(),U=R.trim(),k=I.trim(),O=!0,q=!0;if(r.getProgramParameter(x,r.LINK_STATUS)===!1)if(O=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,x,T,S);else{let j=Eg(r,T,"vertex"),V=Eg(r,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(x,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+D+`
`+j+`
`+V)}else D!==""?console.warn("THREE.WebGLProgram: Program Info Log:",D):(U===""||k==="")&&(q=!1);q&&(E.diagnostics={runnable:O,programLog:D,vertexShader:{log:U,prefix:m},fragmentShader:{log:k,prefix:d}})}r.deleteShader(T),r.deleteShader(S),M=new Mo(r,x),w=s1(r,x)}let M;this.getUniforms=function(){return M===void 0&&A(this),M};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let b=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=r.getProgramParameter(x,JS)),b},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(x),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=KS++,this.cacheKey=e,this.usedTimes=1,this.program=x,this.vertexShader=T,this.fragmentShader=S,this}var x1=0,ed=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){let t=this.shaderCache,i=t.get(e);return i===void 0&&(i=new td(e),t.set(e,i)),i}},td=class{constructor(e){this.id=x1++,this.code=e,this.usedTimes=0}};function y1(n,e,t,i,r,s,o){let a=new so,l=new ed,c=new Set,u=[],f=r.logarithmicDepthBuffer,h=r.vertexTextures,p=r.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,b,E,C,R){let I=C.fog,D=R.geometry,U=w.isMeshStandardMaterial?C.environment:null,k=(w.isMeshStandardMaterial?t:e).get(w.envMap||U),O=k&&k.mapping===Ia?k.image.height:null,q=g[w.type];w.precision!==null&&(p=r.getMaxPrecision(w.precision),p!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",p,"instead."));let j=D.morphAttributes.position||D.morphAttributes.normal||D.morphAttributes.color,V=j!==void 0?j.length:0,ee=0;D.morphAttributes.position!==void 0&&(ee=1),D.morphAttributes.normal!==void 0&&(ee=2),D.morphAttributes.color!==void 0&&(ee=3);let de,ye,le,H;if(q){let yt=Yi[q];de=yt.vertexShader,ye=yt.fragmentShader}else de=w.vertexShader,ye=w.fragmentShader,l.update(w),le=l.getVertexShaderID(w),H=l.getFragmentShaderID(w);let $=n.getRenderTarget(),se=n.state.buffers.depth.getReversed(),ge=R.isInstancedMesh===!0,Q=R.isBatchedMesh===!0,oe=!!w.map,Me=!!w.matcap,B=!!k,We=!!w.aoMap,Pe=!!w.lightMap,Ie=!!w.bumpMap,_e=!!w.normalMap,et=!!w.displacementMap,pe=!!w.emissiveMap,Oe=!!w.metalnessMap,ut=!!w.roughnessMap,je=w.anisotropy>0,N=w.clearcoat>0,P=w.dispersion>0,X=w.iridescence>0,J=w.sheen>0,re=w.transmission>0,K=je&&!!w.anisotropyMap,Ge=N&&!!w.clearcoatMap,me=N&&!!w.clearcoatNormalMap,ze=N&&!!w.clearcoatRoughnessMap,Ve=X&&!!w.iridescenceMap,he=X&&!!w.iridescenceThicknessMap,Ee=J&&!!w.sheenColorMap,Je=J&&!!w.sheenRoughnessMap,He=!!w.specularMap,Te=!!w.specularColorMap,rt=!!w.specularIntensityMap,z=re&&!!w.transmissionMap,fe=re&&!!w.thicknessMap,xe=!!w.gradientMap,Ue=!!w.alphaMap,ae=w.alphaTest>0,ne=!!w.alphaHash,Be=!!w.extensions,tt=dr;w.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(tt=n.toneMapping);let At={shaderID:q,shaderType:w.type,shaderName:w.name,vertexShader:de,fragmentShader:ye,defines:w.defines,customVertexShaderID:le,customFragmentShaderID:H,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:p,batching:Q,batchingColor:Q&&R._colorsTexture!==null,instancing:ge,instancingColor:ge&&R.instanceColor!==null,instancingMorph:ge&&R.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:$===null?n.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ls,alphaToCoverage:!!w.alphaToCoverage,map:oe,matcap:Me,envMap:B,envMapMode:B&&k.mapping,envMapCubeUVHeight:O,aoMap:We,lightMap:Pe,bumpMap:Ie,normalMap:_e,displacementMap:h&&et,emissiveMap:pe,normalMapObjectSpace:_e&&w.normalMapType===$m,normalMapTangentSpace:_e&&w.normalMapType===Nf,metalnessMap:Oe,roughnessMap:ut,anisotropy:je,anisotropyMap:K,clearcoat:N,clearcoatMap:Ge,clearcoatNormalMap:me,clearcoatRoughnessMap:ze,dispersion:P,iridescence:X,iridescenceMap:Ve,iridescenceThicknessMap:he,sheen:J,sheenColorMap:Ee,sheenRoughnessMap:Je,specularMap:He,specularColorMap:Te,specularIntensityMap:rt,transmission:re,transmissionMap:z,thicknessMap:fe,gradientMap:xe,opaque:w.transparent===!1&&w.blending===os&&w.alphaToCoverage===!1,alphaMap:Ue,alphaTest:ae,alphaHash:ne,combine:w.combine,mapUv:oe&&x(w.map.channel),aoMapUv:We&&x(w.aoMap.channel),lightMapUv:Pe&&x(w.lightMap.channel),bumpMapUv:Ie&&x(w.bumpMap.channel),normalMapUv:_e&&x(w.normalMap.channel),displacementMapUv:et&&x(w.displacementMap.channel),emissiveMapUv:pe&&x(w.emissiveMap.channel),metalnessMapUv:Oe&&x(w.metalnessMap.channel),roughnessMapUv:ut&&x(w.roughnessMap.channel),anisotropyMapUv:K&&x(w.anisotropyMap.channel),clearcoatMapUv:Ge&&x(w.clearcoatMap.channel),clearcoatNormalMapUv:me&&x(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ze&&x(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Ve&&x(w.iridescenceMap.channel),iridescenceThicknessMapUv:he&&x(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ee&&x(w.sheenColorMap.channel),sheenRoughnessMapUv:Je&&x(w.sheenRoughnessMap.channel),specularMapUv:He&&x(w.specularMap.channel),specularColorMapUv:Te&&x(w.specularColorMap.channel),specularIntensityMapUv:rt&&x(w.specularIntensityMap.channel),transmissionMapUv:z&&x(w.transmissionMap.channel),thicknessMapUv:fe&&x(w.thicknessMap.channel),alphaMapUv:Ue&&x(w.alphaMap.channel),vertexTangents:!!D.attributes.tangent&&(_e||je),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!D.attributes.color&&D.attributes.color.itemSize===4,pointsUvs:R.isPoints===!0&&!!D.attributes.uv&&(oe||Ue),fog:!!I,useFog:w.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:R.isSkinnedMesh===!0,morphTargets:D.morphAttributes.position!==void 0,morphNormals:D.morphAttributes.normal!==void 0,morphColors:D.morphAttributes.color!==void 0,morphTargetsCount:V,morphTextureStride:ee,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&E.length>0,shadowMapType:n.shadowMap.type,toneMapping:tt,decodeVideoTexture:oe&&w.map.isVideoTexture===!0&&lt.getTransfer(w.map.colorSpace)===_t,decodeVideoTextureEmissive:pe&&w.emissiveMap.isVideoTexture===!0&&lt.getTransfer(w.emissiveMap.colorSpace)===_t,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Wt,flipSided:w.side===An,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Be&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Be&&w.extensions.multiDraw===!0||Q)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function d(w){let b=[];if(w.shaderID?b.push(w.shaderID):(b.push(w.customVertexShaderID),b.push(w.customFragmentShaderID)),w.defines!==void 0)for(let E in w.defines)b.push(E),b.push(w.defines[E]);return w.isRawShaderMaterial===!1&&(y(b,w),_(b,w),b.push(n.outputColorSpace)),b.push(w.customProgramCacheKey),b.join()}function y(w,b){w.push(b.precision),w.push(b.outputColorSpace),w.push(b.envMapMode),w.push(b.envMapCubeUVHeight),w.push(b.mapUv),w.push(b.alphaMapUv),w.push(b.lightMapUv),w.push(b.aoMapUv),w.push(b.bumpMapUv),w.push(b.normalMapUv),w.push(b.displacementMapUv),w.push(b.emissiveMapUv),w.push(b.metalnessMapUv),w.push(b.roughnessMapUv),w.push(b.anisotropyMapUv),w.push(b.clearcoatMapUv),w.push(b.clearcoatNormalMapUv),w.push(b.clearcoatRoughnessMapUv),w.push(b.iridescenceMapUv),w.push(b.iridescenceThicknessMapUv),w.push(b.sheenColorMapUv),w.push(b.sheenRoughnessMapUv),w.push(b.specularMapUv),w.push(b.specularColorMapUv),w.push(b.specularIntensityMapUv),w.push(b.transmissionMapUv),w.push(b.thicknessMapUv),w.push(b.combine),w.push(b.fogExp2),w.push(b.sizeAttenuation),w.push(b.morphTargetsCount),w.push(b.morphAttributeCount),w.push(b.numDirLights),w.push(b.numPointLights),w.push(b.numSpotLights),w.push(b.numSpotLightMaps),w.push(b.numHemiLights),w.push(b.numRectAreaLights),w.push(b.numDirLightShadows),w.push(b.numPointLightShadows),w.push(b.numSpotLightShadows),w.push(b.numSpotLightShadowsWithMaps),w.push(b.numLightProbes),w.push(b.shadowMapType),w.push(b.toneMapping),w.push(b.numClippingPlanes),w.push(b.numClipIntersection),w.push(b.depthPacking)}function _(w,b){a.disableAll(),b.supportsVertexTextures&&a.enable(0),b.instancing&&a.enable(1),b.instancingColor&&a.enable(2),b.instancingMorph&&a.enable(3),b.matcap&&a.enable(4),b.envMap&&a.enable(5),b.normalMapObjectSpace&&a.enable(6),b.normalMapTangentSpace&&a.enable(7),b.clearcoat&&a.enable(8),b.iridescence&&a.enable(9),b.alphaTest&&a.enable(10),b.vertexColors&&a.enable(11),b.vertexAlphas&&a.enable(12),b.vertexUv1s&&a.enable(13),b.vertexUv2s&&a.enable(14),b.vertexUv3s&&a.enable(15),b.vertexTangents&&a.enable(16),b.anisotropy&&a.enable(17),b.alphaHash&&a.enable(18),b.batching&&a.enable(19),b.dispersion&&a.enable(20),b.batchingColor&&a.enable(21),b.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),b.fog&&a.enable(0),b.useFog&&a.enable(1),b.flatShading&&a.enable(2),b.logarithmicDepthBuffer&&a.enable(3),b.reversedDepthBuffer&&a.enable(4),b.skinning&&a.enable(5),b.morphTargets&&a.enable(6),b.morphNormals&&a.enable(7),b.morphColors&&a.enable(8),b.premultipliedAlpha&&a.enable(9),b.shadowMapEnabled&&a.enable(10),b.doubleSided&&a.enable(11),b.flipSided&&a.enable(12),b.useDepthPacking&&a.enable(13),b.dithering&&a.enable(14),b.transmission&&a.enable(15),b.sheen&&a.enable(16),b.opaque&&a.enable(17),b.pointsUvs&&a.enable(18),b.decodeVideoTexture&&a.enable(19),b.decodeVideoTextureEmissive&&a.enable(20),b.alphaToCoverage&&a.enable(21),w.push(a.mask)}function v(w){let b=g[w.type],E;if(b){let C=Yi[b];E=og.clone(C.uniforms)}else E=w.uniforms;return E}function T(w,b){let E;for(let C=0,R=u.length;C<R;C++){let I=u[C];if(I.cacheKey===b){E=I,++E.usedTimes;break}}return E===void 0&&(E=new g1(n,b,w,s),u.push(E)),E}function S(w){if(--w.usedTimes===0){let b=u.indexOf(w);u[b]=u[u.length-1],u.pop(),w.destroy()}}function A(w){l.remove(w)}function M(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:T,releaseProgram:S,releaseShaderCache:A,programs:u,dispose:M}}function v1(){let n=new WeakMap;function e(o){return n.has(o)}function t(o){let a=n.get(o);return a===void 0&&(a={},n.set(o,a)),a}function i(o){n.delete(o)}function r(o,a,l){n.get(o)[a]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function _1(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function Lg(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Dg(){let n=[],e=0,t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function o(f,h,p,g,x,m){let d=n[e];return d===void 0?(d={id:f.id,object:f,geometry:h,material:p,groupOrder:g,renderOrder:f.renderOrder,z:x,group:m},n[e]=d):(d.id=f.id,d.object=f,d.geometry=h,d.material=p,d.groupOrder=g,d.renderOrder=f.renderOrder,d.z=x,d.group=m),e++,d}function a(f,h,p,g,x,m){let d=o(f,h,p,g,x,m);p.transmission>0?i.push(d):p.transparent===!0?r.push(d):t.push(d)}function l(f,h,p,g,x,m){let d=o(f,h,p,g,x,m);p.transmission>0?i.unshift(d):p.transparent===!0?r.unshift(d):t.unshift(d)}function c(f,h){t.length>1&&t.sort(f||_1),i.length>1&&i.sort(h||Lg),r.length>1&&r.sort(h||Lg)}function u(){for(let f=e,h=n.length;f<h;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function M1(){let n=new WeakMap;function e(i,r){let s=n.get(i),o;return s===void 0?(o=new Dg,n.set(i,[o])):r>=s.length?(o=new Dg,s.push(o)):o=s[r],o}function t(){n=new WeakMap}return{get:e,dispose:t}}function b1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new F,color:new ke};break;case"SpotLight":t={position:new F,direction:new F,color:new ke,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new F,color:new ke,distance:0,decay:0};break;case"HemisphereLight":t={direction:new F,skyColor:new ke,groundColor:new ke};break;case"RectAreaLight":t={color:new ke,position:new F,halfWidth:new F,halfHeight:new F};break}return n[e.id]=t,t}}}function S1(){let n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}var w1=0;function T1(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function A1(n){let e=new b1,t=S1(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new F);let r=new F,s=new De,o=new De;function a(c){let u=0,f=0,h=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,y=0,_=0,v=0,T=0,S=0,A=0;c.sort(T1);for(let w=0,b=c.length;w<b;w++){let E=c[w],C=E.color,R=E.intensity,I=E.distance,D=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=C.r*R,f+=C.g*R,h+=C.b*R;else if(E.isLightProbe){for(let U=0;U<9;U++)i.probe[U].addScaledVector(E.sh.coefficients[U],R);A++}else if(E.isDirectionalLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,O=t.get(E);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.directionalShadow[p]=O,i.directionalShadowMap[p]=D,i.directionalShadowMatrix[p]=E.shadow.matrix,y++}i.directional[p]=U,p++}else if(E.isSpotLight){let U=e.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(C).multiplyScalar(R),U.distance=I,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,i.spot[x]=U;let k=E.shadow;if(E.map&&(i.spotLightMap[T]=E.map,T++,k.updateMatrices(E),E.castShadow&&S++),i.spotLightMatrix[x]=k.matrix,E.castShadow){let O=t.get(E);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,i.spotShadow[x]=O,i.spotShadowMap[x]=D,v++}x++}else if(E.isRectAreaLight){let U=e.get(E);U.color.copy(C).multiplyScalar(R),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),i.rectArea[m]=U,m++}else if(E.isPointLight){let U=e.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let k=E.shadow,O=t.get(E);O.shadowIntensity=k.intensity,O.shadowBias=k.bias,O.shadowNormalBias=k.normalBias,O.shadowRadius=k.radius,O.shadowMapSize=k.mapSize,O.shadowCameraNear=k.camera.near,O.shadowCameraFar=k.camera.far,i.pointShadow[g]=O,i.pointShadowMap[g]=D,i.pointShadowMatrix[g]=E.shadow.matrix,_++}i.point[g]=U,g++}else if(E.isHemisphereLight){let U=e.get(E);U.skyColor.copy(E.color).multiplyScalar(R),U.groundColor.copy(E.groundColor).multiplyScalar(R),i.hemi[d]=U,d++}}m>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=be.LTC_FLOAT_1,i.rectAreaLTC2=be.LTC_FLOAT_2):(i.rectAreaLTC1=be.LTC_HALF_1,i.rectAreaLTC2=be.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=f,i.ambient[2]=h;let M=i.hash;(M.directionalLength!==p||M.pointLength!==g||M.spotLength!==x||M.rectAreaLength!==m||M.hemiLength!==d||M.numDirectionalShadows!==y||M.numPointShadows!==_||M.numSpotShadows!==v||M.numSpotMaps!==T||M.numLightProbes!==A)&&(i.directional.length=p,i.spot.length=x,i.rectArea.length=m,i.point.length=g,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=v+T-S,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=A,M.directionalLength=p,M.pointLength=g,M.spotLength=x,M.rectAreaLength=m,M.hemiLength=d,M.numDirectionalShadows=y,M.numPointShadows=_,M.numSpotShadows=v,M.numSpotMaps=T,M.numLightProbes=A,i.version=w1++)}function l(c,u){let f=0,h=0,p=0,g=0,x=0,m=u.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let _=c[d];if(_.isDirectionalLight){let v=i.directional[f];v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),f++}else if(_.isSpotLight){let v=i.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=i.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),o.identity(),s.copy(_.matrixWorld),s.premultiply(m),o.extractRotation(s),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(o),v.halfHeight.applyMatrix4(o),g++}else if(_.isPointLight){let v=i.point[h];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),h++}else if(_.isHemisphereLight){let v=i.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:a,setupView:l,state:i}}function Ug(n){let e=new A1(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function o(u){i.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function E1(n){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new Ug(n),e.set(r,[a])):s>=o.length?(a=new Ug(n),o.push(a)):a=o[s],a}function i(){e=new WeakMap}return{get:t,dispose:i}}var C1=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,R1=`uniform sampler2D shadow_pass;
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
}`;function I1(n,e,t){let i=new Fr,r=new Ke,s=new Ke,o=new It,a=new fo({depthPacking:Zm}),l=new mc,c={},u=t.maxTextureSize,f={[qn]:An,[An]:qn,[Wt]:Wt},h=new Tn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ke},radius:{value:4}},vertexShader:C1,fragmentShader:R1}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let g=new bt;g.setAttribute("position",new ht(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new mt(g,h),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bf;let d=this.type;this.render=function(S,A,M){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let w=n.getRenderTarget(),b=n.getActiveCubeFace(),E=n.getActiveMipmapLevel(),C=n.state;C.setBlending(fr),C.buffers.depth.getReversed()===!0?C.buffers.color.setClear(0,0,0,0):C.buffers.color.setClear(1,1,1,1),C.buffers.depth.setTest(!0),C.setScissorTest(!1);let R=d!==qi&&this.type===qi,I=d===qi&&this.type!==qi;for(let D=0,U=S.length;D<U;D++){let k=S[D],O=k.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;r.copy(O.mapSize);let q=O.getFrameExtents();if(r.multiply(q),s.copy(O.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/q.x),r.x=s.x*q.x,O.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/q.y),r.y=s.y*q.y,O.mapSize.y=s.y)),O.map===null||R===!0||I===!0){let V=this.type!==qi?{minFilter:Yn,magFilter:Yn}:{};O.map!==null&&O.map.dispose(),O.map=new _i(r.x,r.y,V),O.map.texture.name=k.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let j=O.getViewportCount();for(let V=0;V<j;V++){let ee=O.getViewport(V);o.set(s.x*ee.x,s.y*ee.y,s.x*ee.z,s.y*ee.w),C.viewport(o),O.updateMatrices(k,V),i=O.getFrustum(),v(A,M,O.camera,k,this.type)}O.isPointLightShadow!==!0&&this.type===qi&&y(O,M),O.needsUpdate=!1}d=this.type,m.needsUpdate=!1,n.setRenderTarget(w,b,E)};function y(S,A){let M=e.update(x);h.defines.VSM_SAMPLES!==S.blurSamples&&(h.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new _i(r.x,r.y)),h.uniforms.shadow_pass.value=S.map.texture,h.uniforms.resolution.value=S.mapSize,h.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(A,null,M,h,x,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(A,null,M,p,x,null)}function _(S,A,M,w){let b=null,E=M.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(E!==void 0)b=E;else if(b=M.isPointLight===!0?l:a,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let C=b.uuid,R=A.uuid,I=c[C];I===void 0&&(I={},c[C]=I);let D=I[R];D===void 0&&(D=b.clone(),I[R]=D,A.addEventListener("dispose",T)),b=D}if(b.visible=A.visible,b.wireframe=A.wireframe,w===qi?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:f[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,M.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let C=n.properties.get(b);C.light=M}return b}function v(S,A,M,w,b){if(S.visible===!1)return;if(S.layers.test(A.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&b===qi)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(M.matrixWorldInverse,S.matrixWorld);let R=e.update(S),I=S.material;if(Array.isArray(I)){let D=R.groups;for(let U=0,k=D.length;U<k;U++){let O=D[U],q=I[O.materialIndex];if(q&&q.visible){let j=_(S,q,w,b);S.onBeforeShadow(n,S,A,M,R,j,O),n.renderBufferDirect(M,null,R,j,S,O),S.onAfterShadow(n,S,A,M,R,j,O)}}}else if(I.visible){let D=_(S,I,w,b);S.onBeforeShadow(n,S,A,M,R,D,null),n.renderBufferDirect(M,null,R,D,S,null),S.onAfterShadow(n,S,A,M,R,D,null)}}let C=S.children;for(let R=0,I=C.length;R<I;R++)v(C[R],A,M,w,b)}function T(S){S.target.removeEventListener("dispose",T);for(let M in c){let w=c[M],b=S.target.uuid;b in w&&(w[b].dispose(),delete w[b])}}}var P1={[Cc]:Rc,[Ic]:Dc,[Pc]:Uc,[as]:Lc,[Rc]:Cc,[Dc]:Ic,[Uc]:Pc,[Lc]:as};function L1(n,e){function t(){let z=!1,fe=new It,xe=null,Ue=new It(0,0,0,0);return{setMask:function(ae){xe!==ae&&!z&&(n.colorMask(ae,ae,ae,ae),xe=ae)},setLocked:function(ae){z=ae},setClear:function(ae,ne,Be,tt,At){At===!0&&(ae*=tt,ne*=tt,Be*=tt),fe.set(ae,ne,Be,tt),Ue.equals(fe)===!1&&(n.clearColor(ae,ne,Be,tt),Ue.copy(fe))},reset:function(){z=!1,xe=null,Ue.set(-1,0,0,0)}}}function i(){let z=!1,fe=!1,xe=null,Ue=null,ae=null;return{setReversed:function(ne){if(fe!==ne){let Be=e.get("EXT_clip_control");ne?Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.ZERO_TO_ONE_EXT):Be.clipControlEXT(Be.LOWER_LEFT_EXT,Be.NEGATIVE_ONE_TO_ONE_EXT),fe=ne;let tt=ae;ae=null,this.setClear(tt)}},getReversed:function(){return fe},setTest:function(ne){ne?$(n.DEPTH_TEST):se(n.DEPTH_TEST)},setMask:function(ne){xe!==ne&&!z&&(n.depthMask(ne),xe=ne)},setFunc:function(ne){if(fe&&(ne=P1[ne]),Ue!==ne){switch(ne){case Cc:n.depthFunc(n.NEVER);break;case Rc:n.depthFunc(n.ALWAYS);break;case Ic:n.depthFunc(n.LESS);break;case as:n.depthFunc(n.LEQUAL);break;case Pc:n.depthFunc(n.EQUAL);break;case Lc:n.depthFunc(n.GEQUAL);break;case Dc:n.depthFunc(n.GREATER);break;case Uc:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Ue=ne}},setLocked:function(ne){z=ne},setClear:function(ne){ae!==ne&&(fe&&(ne=1-ne),n.clearDepth(ne),ae=ne)},reset:function(){z=!1,xe=null,Ue=null,ae=null,fe=!1}}}function r(){let z=!1,fe=null,xe=null,Ue=null,ae=null,ne=null,Be=null,tt=null,At=null;return{setTest:function(yt){z||(yt?$(n.STENCIL_TEST):se(n.STENCIL_TEST))},setMask:function(yt){fe!==yt&&!z&&(n.stencilMask(yt),fe=yt)},setFunc:function(yt,nr,Hi){(xe!==yt||Ue!==nr||ae!==Hi)&&(n.stencilFunc(yt,nr,Hi),xe=yt,Ue=nr,ae=Hi)},setOp:function(yt,nr,Hi){(ne!==yt||Be!==nr||tt!==Hi)&&(n.stencilOp(yt,nr,Hi),ne=yt,Be=nr,tt=Hi)},setLocked:function(yt){z=yt},setClear:function(yt){At!==yt&&(n.clearStencil(yt),At=yt)},reset:function(){z=!1,fe=null,xe=null,Ue=null,ae=null,ne=null,Be=null,tt=null,At=null}}}let s=new t,o=new i,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},h=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,T=null,S=null,A=new ke(0,0,0),M=0,w=!1,b=null,E=null,C=null,R=null,I=null,D=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,O=n.getParameter(n.VERSION);O.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(O)[1]),U=k>=1):O.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),U=k>=2);let q=null,j={},V=n.getParameter(n.SCISSOR_BOX),ee=n.getParameter(n.VIEWPORT),de=new It().fromArray(V),ye=new It().fromArray(ee);function le(z,fe,xe,Ue){let ae=new Uint8Array(4),ne=n.createTexture();n.bindTexture(z,ne),n.texParameteri(z,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(z,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Be=0;Be<xe;Be++)z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY?n.texImage3D(fe,0,n.RGBA,1,1,Ue,0,n.RGBA,n.UNSIGNED_BYTE,ae):n.texImage2D(fe+Be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ae);return ne}let H={};H[n.TEXTURE_2D]=le(n.TEXTURE_2D,n.TEXTURE_2D,1),H[n.TEXTURE_CUBE_MAP]=le(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),H[n.TEXTURE_2D_ARRAY]=le(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),H[n.TEXTURE_3D]=le(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),$(n.DEPTH_TEST),o.setFunc(as),Ie(!1),_e(Mf),$(n.CULL_FACE),We(fr);function $(z){u[z]!==!0&&(n.enable(z),u[z]=!0)}function se(z){u[z]!==!1&&(n.disable(z),u[z]=!1)}function ge(z,fe){return f[z]!==fe?(n.bindFramebuffer(z,fe),f[z]=fe,z===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=fe),z===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=fe),!0):!1}function Q(z,fe){let xe=p,Ue=!1;if(z){xe=h.get(fe),xe===void 0&&(xe=[],h.set(fe,xe));let ae=z.textures;if(xe.length!==ae.length||xe[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,Be=ae.length;ne<Be;ne++)xe[ne]=n.COLOR_ATTACHMENT0+ne;xe.length=ae.length,Ue=!0}}else xe[0]!==n.BACK&&(xe[0]=n.BACK,Ue=!0);Ue&&n.drawBuffers(xe)}function oe(z){return g!==z?(n.useProgram(z),g=z,!0):!1}let Me={[Lr]:n.FUNC_ADD,[Mm]:n.FUNC_SUBTRACT,[bm]:n.FUNC_REVERSE_SUBTRACT};Me[Sm]=n.MIN,Me[wm]=n.MAX;let B={[Ec]:n.ZERO,[Tm]:n.ONE,[Am]:n.SRC_COLOR,[ic]:n.SRC_ALPHA,[Lm]:n.SRC_ALPHA_SATURATE,[Im]:n.DST_COLOR,[Cm]:n.DST_ALPHA,[Em]:n.ONE_MINUS_SRC_COLOR,[eo]:n.ONE_MINUS_SRC_ALPHA,[Pm]:n.ONE_MINUS_DST_COLOR,[Rm]:n.ONE_MINUS_DST_ALPHA,[Dm]:n.CONSTANT_COLOR,[Um]:n.ONE_MINUS_CONSTANT_COLOR,[Nm]:n.CONSTANT_ALPHA,[Fm]:n.ONE_MINUS_CONSTANT_ALPHA};function We(z,fe,xe,Ue,ae,ne,Be,tt,At,yt){if(z===fr){x===!0&&(se(n.BLEND),x=!1);return}if(x===!1&&($(n.BLEND),x=!0),z!==Ac){if(z!==m||yt!==w){if((d!==Lr||v!==Lr)&&(n.blendEquation(n.FUNC_ADD),d=Lr,v=Lr),yt)switch(z){case os:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sf:n.blendFunc(n.ONE,n.ONE);break;case wf:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tf:n.blendFuncSeparate(n.DST_COLOR,n.ONE_MINUS_SRC_ALPHA,n.ZERO,n.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}else switch(z){case os:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sf:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE,n.ONE,n.ONE);break;case wf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Tf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",z);break}y=null,_=null,T=null,S=null,A.set(0,0,0),M=0,m=z,w=yt}return}ae=ae||fe,ne=ne||xe,Be=Be||Ue,(fe!==d||ae!==v)&&(n.blendEquationSeparate(Me[fe],Me[ae]),d=fe,v=ae),(xe!==y||Ue!==_||ne!==T||Be!==S)&&(n.blendFuncSeparate(B[xe],B[Ue],B[ne],B[Be]),y=xe,_=Ue,T=ne,S=Be),(tt.equals(A)===!1||At!==M)&&(n.blendColor(tt.r,tt.g,tt.b,At),A.copy(tt),M=At),m=z,w=!1}function Pe(z,fe){z.side===Wt?se(n.CULL_FACE):$(n.CULL_FACE);let xe=z.side===An;fe&&(xe=!xe),Ie(xe),z.blending===os&&z.transparent===!1?We(fr):We(z.blending,z.blendEquation,z.blendSrc,z.blendDst,z.blendEquationAlpha,z.blendSrcAlpha,z.blendDstAlpha,z.blendColor,z.blendAlpha,z.premultipliedAlpha),o.setFunc(z.depthFunc),o.setTest(z.depthTest),o.setMask(z.depthWrite),s.setMask(z.colorWrite);let Ue=z.stencilWrite;a.setTest(Ue),Ue&&(a.setMask(z.stencilWriteMask),a.setFunc(z.stencilFunc,z.stencilRef,z.stencilFuncMask),a.setOp(z.stencilFail,z.stencilZFail,z.stencilZPass)),pe(z.polygonOffset,z.polygonOffsetFactor,z.polygonOffsetUnits),z.alphaToCoverage===!0?$(n.SAMPLE_ALPHA_TO_COVERAGE):se(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ie(z){b!==z&&(z?n.frontFace(n.CW):n.frontFace(n.CCW),b=z)}function _e(z){z!==ym?($(n.CULL_FACE),z!==E&&(z===Mf?n.cullFace(n.BACK):z===vm?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):se(n.CULL_FACE),E=z}function et(z){z!==C&&(U&&n.lineWidth(z),C=z)}function pe(z,fe,xe){z?($(n.POLYGON_OFFSET_FILL),(R!==fe||I!==xe)&&(n.polygonOffset(fe,xe),R=fe,I=xe)):se(n.POLYGON_OFFSET_FILL)}function Oe(z){z?$(n.SCISSOR_TEST):se(n.SCISSOR_TEST)}function ut(z){z===void 0&&(z=n.TEXTURE0+D-1),q!==z&&(n.activeTexture(z),q=z)}function je(z,fe,xe){xe===void 0&&(q===null?xe=n.TEXTURE0+D-1:xe=q);let Ue=j[xe];Ue===void 0&&(Ue={type:void 0,texture:void 0},j[xe]=Ue),(Ue.type!==z||Ue.texture!==fe)&&(q!==xe&&(n.activeTexture(xe),q=xe),n.bindTexture(z,fe||H[z]),Ue.type=z,Ue.texture=fe)}function N(){let z=j[q];z!==void 0&&z.type!==void 0&&(n.bindTexture(z.type,null),z.type=void 0,z.texture=void 0)}function P(){try{n.compressedTexImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function X(){try{n.compressedTexImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function J(){try{n.texSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function re(){try{n.texSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function K(){try{n.compressedTexSubImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ge(){try{n.compressedTexSubImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function me(){try{n.texStorage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function ze(){try{n.texStorage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ve(){try{n.texImage2D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function he(){try{n.texImage3D(...arguments)}catch(z){console.error("THREE.WebGLState:",z)}}function Ee(z){de.equals(z)===!1&&(n.scissor(z.x,z.y,z.z,z.w),de.copy(z))}function Je(z){ye.equals(z)===!1&&(n.viewport(z.x,z.y,z.z,z.w),ye.copy(z))}function He(z,fe){let xe=c.get(fe);xe===void 0&&(xe=new WeakMap,c.set(fe,xe));let Ue=xe.get(z);Ue===void 0&&(Ue=n.getUniformBlockIndex(fe,z.name),xe.set(z,Ue))}function Te(z,fe){let Ue=c.get(fe).get(z);l.get(fe)!==Ue&&(n.uniformBlockBinding(fe,Ue,z.__bindingPointIndex),l.set(fe,Ue))}function rt(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),o.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},q=null,j={},f={},h=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,T=null,S=null,A=new ke(0,0,0),M=0,w=!1,b=null,E=null,C=null,R=null,I=null,de.set(0,0,n.canvas.width,n.canvas.height),ye.set(0,0,n.canvas.width,n.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:$,disable:se,bindFramebuffer:ge,drawBuffers:Q,useProgram:oe,setBlending:We,setMaterial:Pe,setFlipSided:Ie,setCullFace:_e,setLineWidth:et,setPolygonOffset:pe,setScissorTest:Oe,activeTexture:ut,bindTexture:je,unbindTexture:N,compressedTexImage2D:P,compressedTexImage3D:X,texImage2D:Ve,texImage3D:he,updateUBOMapping:He,uniformBlockBinding:Te,texStorage2D:me,texStorage3D:ze,texSubImage2D:J,texSubImage3D:re,compressedTexSubImage2D:K,compressedTexSubImage3D:Ge,scissor:Ee,viewport:Je,reset:rt}}function D1(n,e,t,i,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ke,u=new WeakMap,f,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(N,P){return p?new OffscreenCanvas(N,P):oa("canvas")}function x(N,P,X){let J=1,re=je(N);if((re.width>X||re.height>X)&&(J=X/Math.max(re.width,re.height)),J<1)if(typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&N instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&N instanceof ImageBitmap||typeof VideoFrame<"u"&&N instanceof VideoFrame){let K=Math.floor(J*re.width),Ge=Math.floor(J*re.height);f===void 0&&(f=g(K,Ge));let me=P?g(K,Ge):f;return me.width=K,me.height=Ge,me.getContext("2d").drawImage(N,0,0,K,Ge),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+K+"x"+Ge+")."),me}else return"data"in N&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),N;return N}function m(N){return N.generateMipmaps}function d(N){n.generateMipmap(N)}function y(N){return N.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:N.isWebGL3DRenderTarget?n.TEXTURE_3D:N.isWebGLArrayRenderTarget||N.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function _(N,P,X,J,re=!1){if(N!==null){if(n[N]!==void 0)return n[N];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+N+"'")}let K=P;if(P===n.RED&&(X===n.FLOAT&&(K=n.R32F),X===n.HALF_FLOAT&&(K=n.R16F),X===n.UNSIGNED_BYTE&&(K=n.R8)),P===n.RED_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.R8UI),X===n.UNSIGNED_SHORT&&(K=n.R16UI),X===n.UNSIGNED_INT&&(K=n.R32UI),X===n.BYTE&&(K=n.R8I),X===n.SHORT&&(K=n.R16I),X===n.INT&&(K=n.R32I)),P===n.RG&&(X===n.FLOAT&&(K=n.RG32F),X===n.HALF_FLOAT&&(K=n.RG16F),X===n.UNSIGNED_BYTE&&(K=n.RG8)),P===n.RG_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RG8UI),X===n.UNSIGNED_SHORT&&(K=n.RG16UI),X===n.UNSIGNED_INT&&(K=n.RG32UI),X===n.BYTE&&(K=n.RG8I),X===n.SHORT&&(K=n.RG16I),X===n.INT&&(K=n.RG32I)),P===n.RGB_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGB8UI),X===n.UNSIGNED_SHORT&&(K=n.RGB16UI),X===n.UNSIGNED_INT&&(K=n.RGB32UI),X===n.BYTE&&(K=n.RGB8I),X===n.SHORT&&(K=n.RGB16I),X===n.INT&&(K=n.RGB32I)),P===n.RGBA_INTEGER&&(X===n.UNSIGNED_BYTE&&(K=n.RGBA8UI),X===n.UNSIGNED_SHORT&&(K=n.RGBA16UI),X===n.UNSIGNED_INT&&(K=n.RGBA32UI),X===n.BYTE&&(K=n.RGBA8I),X===n.SHORT&&(K=n.RGBA16I),X===n.INT&&(K=n.RGBA32I)),P===n.RGB&&(X===n.UNSIGNED_INT_5_9_9_9_REV&&(K=n.RGB9_E5),X===n.UNSIGNED_INT_10F_11F_11F_REV&&(K=n.R11F_G11F_B10F)),P===n.RGBA){let Ge=re?ra:lt.getTransfer(J);X===n.FLOAT&&(K=n.RGBA32F),X===n.HALF_FLOAT&&(K=n.RGBA16F),X===n.UNSIGNED_BYTE&&(K=Ge===_t?n.SRGB8_ALPHA8:n.RGBA8),X===n.UNSIGNED_SHORT_4_4_4_4&&(K=n.RGBA4),X===n.UNSIGNED_SHORT_5_5_5_1&&(K=n.RGB5_A1)}return(K===n.R16F||K===n.R32F||K===n.RG16F||K===n.RG32F||K===n.RGBA16F||K===n.RGBA32F)&&e.get("EXT_color_buffer_float"),K}function v(N,P){let X;return N?P===null||P===pr||P===go?X=n.DEPTH24_STENCIL8:P===vi?X=n.DEPTH32F_STENCIL8:P===po&&(X=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===pr||P===go?X=n.DEPTH_COMPONENT24:P===vi?X=n.DEPTH_COMPONENT32F:P===po&&(X=n.DEPTH_COMPONENT16),X}function T(N,P){return m(N)===!0||N.isFramebufferTexture&&N.minFilter!==Yn&&N.minFilter!==Ri?Math.log2(Math.max(P.width,P.height))+1:N.mipmaps!==void 0&&N.mipmaps.length>0?N.mipmaps.length:N.isCompressedTexture&&Array.isArray(N.image)?P.mipmaps.length:1}function S(N){let P=N.target;P.removeEventListener("dispose",S),M(P),P.isVideoTexture&&u.delete(P)}function A(N){let P=N.target;P.removeEventListener("dispose",A),b(P)}function M(N){let P=i.get(N);if(P.__webglInit===void 0)return;let X=N.source,J=h.get(X);if(J){let re=J[P.__cacheKey];re.usedTimes--,re.usedTimes===0&&w(N),Object.keys(J).length===0&&h.delete(X)}i.remove(N)}function w(N){let P=i.get(N);n.deleteTexture(P.__webglTexture);let X=N.source,J=h.get(X);delete J[P.__cacheKey],o.memory.textures--}function b(N){let P=i.get(N);if(N.depthTexture&&(N.depthTexture.dispose(),i.remove(N.depthTexture)),N.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(P.__webglFramebuffer[J]))for(let re=0;re<P.__webglFramebuffer[J].length;re++)n.deleteFramebuffer(P.__webglFramebuffer[J][re]);else n.deleteFramebuffer(P.__webglFramebuffer[J]);P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer[J])}else{if(Array.isArray(P.__webglFramebuffer))for(let J=0;J<P.__webglFramebuffer.length;J++)n.deleteFramebuffer(P.__webglFramebuffer[J]);else n.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&n.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&n.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let J=0;J<P.__webglColorRenderbuffer.length;J++)P.__webglColorRenderbuffer[J]&&n.deleteRenderbuffer(P.__webglColorRenderbuffer[J]);P.__webglDepthRenderbuffer&&n.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let X=N.textures;for(let J=0,re=X.length;J<re;J++){let K=i.get(X[J]);K.__webglTexture&&(n.deleteTexture(K.__webglTexture),o.memory.textures--),i.remove(X[J])}i.remove(N)}let E=0;function C(){E=0}function R(){let N=E;return N>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+N+" texture units while this GPU supports only "+r.maxTextures),E+=1,N}function I(N){let P=[];return P.push(N.wrapS),P.push(N.wrapT),P.push(N.wrapR||0),P.push(N.magFilter),P.push(N.minFilter),P.push(N.anisotropy),P.push(N.internalFormat),P.push(N.format),P.push(N.type),P.push(N.generateMipmaps),P.push(N.premultiplyAlpha),P.push(N.flipY),P.push(N.unpackAlignment),P.push(N.colorSpace),P.join()}function D(N,P){let X=i.get(N);if(N.isVideoTexture&&Oe(N),N.isRenderTargetTexture===!1&&N.isExternalTexture!==!0&&N.version>0&&X.__version!==N.version){let J=N.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{H(X,N,P);return}}else N.isExternalTexture&&(X.__webglTexture=N.sourceTexture?N.sourceTexture:null);t.bindTexture(n.TEXTURE_2D,X.__webglTexture,n.TEXTURE0+P)}function U(N,P){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){H(X,N,P);return}t.bindTexture(n.TEXTURE_2D_ARRAY,X.__webglTexture,n.TEXTURE0+P)}function k(N,P){let X=i.get(N);if(N.isRenderTargetTexture===!1&&N.version>0&&X.__version!==N.version){H(X,N,P);return}t.bindTexture(n.TEXTURE_3D,X.__webglTexture,n.TEXTURE0+P)}function O(N,P){let X=i.get(N);if(N.version>0&&X.__version!==N.version){$(X,N,P);return}t.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture,n.TEXTURE0+P)}let q={[rc]:n.REPEAT,[Pr]:n.CLAMP_TO_EDGE,[sc]:n.MIRRORED_REPEAT},j={[Yn]:n.NEAREST,[qm]:n.NEAREST_MIPMAP_NEAREST,[Pa]:n.NEAREST_MIPMAP_LINEAR,[Ri]:n.LINEAR,[Oc]:n.LINEAR_MIPMAP_NEAREST,[zr]:n.LINEAR_MIPMAP_LINEAR},V={[Jm]:n.NEVER,[ng]:n.ALWAYS,[Km]:n.LESS,[Ff]:n.LEQUAL,[jm]:n.EQUAL,[tg]:n.GEQUAL,[Qm]:n.GREATER,[eg]:n.NOTEQUAL};function ee(N,P){if(P.type===vi&&e.has("OES_texture_float_linear")===!1&&(P.magFilter===Ri||P.magFilter===Oc||P.magFilter===Pa||P.magFilter===zr||P.minFilter===Ri||P.minFilter===Oc||P.minFilter===Pa||P.minFilter===zr)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(N,n.TEXTURE_WRAP_S,q[P.wrapS]),n.texParameteri(N,n.TEXTURE_WRAP_T,q[P.wrapT]),(N===n.TEXTURE_3D||N===n.TEXTURE_2D_ARRAY)&&n.texParameteri(N,n.TEXTURE_WRAP_R,q[P.wrapR]),n.texParameteri(N,n.TEXTURE_MAG_FILTER,j[P.magFilter]),n.texParameteri(N,n.TEXTURE_MIN_FILTER,j[P.minFilter]),P.compareFunction&&(n.texParameteri(N,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(N,n.TEXTURE_COMPARE_FUNC,V[P.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===Yn||P.minFilter!==Pa&&P.minFilter!==zr||P.type===vi&&e.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||i.get(P).__currentAnisotropy){let X=e.get("EXT_texture_filter_anisotropic");n.texParameterf(N,X.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),i.get(P).__currentAnisotropy=P.anisotropy}}}function de(N,P){let X=!1;N.__webglInit===void 0&&(N.__webglInit=!0,P.addEventListener("dispose",S));let J=P.source,re=h.get(J);re===void 0&&(re={},h.set(J,re));let K=I(P);if(K!==N.__cacheKey){re[K]===void 0&&(re[K]={texture:n.createTexture(),usedTimes:0},o.memory.textures++,X=!0),re[K].usedTimes++;let Ge=re[N.__cacheKey];Ge!==void 0&&(re[N.__cacheKey].usedTimes--,Ge.usedTimes===0&&w(P)),N.__cacheKey=K,N.__webglTexture=re[K].texture}return X}function ye(N,P,X){return Math.floor(Math.floor(N/X)/P)}function le(N,P,X,J){let K=N.updateRanges;if(K.length===0)t.texSubImage2D(n.TEXTURE_2D,0,0,0,P.width,P.height,X,J,P.data);else{K.sort((he,Ee)=>he.start-Ee.start);let Ge=0;for(let he=1;he<K.length;he++){let Ee=K[Ge],Je=K[he],He=Ee.start+Ee.count,Te=ye(Je.start,P.width,4),rt=ye(Ee.start,P.width,4);Je.start<=He+1&&Te===rt&&ye(Je.start+Je.count-1,P.width,4)===Te?Ee.count=Math.max(Ee.count,Je.start+Je.count-Ee.start):(++Ge,K[Ge]=Je)}K.length=Ge+1;let me=n.getParameter(n.UNPACK_ROW_LENGTH),ze=n.getParameter(n.UNPACK_SKIP_PIXELS),Ve=n.getParameter(n.UNPACK_SKIP_ROWS);n.pixelStorei(n.UNPACK_ROW_LENGTH,P.width);for(let he=0,Ee=K.length;he<Ee;he++){let Je=K[he],He=Math.floor(Je.start/4),Te=Math.ceil(Je.count/4),rt=He%P.width,z=Math.floor(He/P.width),fe=Te,xe=1;n.pixelStorei(n.UNPACK_SKIP_PIXELS,rt),n.pixelStorei(n.UNPACK_SKIP_ROWS,z),t.texSubImage2D(n.TEXTURE_2D,0,rt,z,fe,xe,X,J,P.data)}N.clearUpdateRanges(),n.pixelStorei(n.UNPACK_ROW_LENGTH,me),n.pixelStorei(n.UNPACK_SKIP_PIXELS,ze),n.pixelStorei(n.UNPACK_SKIP_ROWS,Ve)}}function H(N,P,X){let J=n.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(J=n.TEXTURE_2D_ARRAY),P.isData3DTexture&&(J=n.TEXTURE_3D);let re=de(N,P),K=P.source;t.bindTexture(J,N.__webglTexture,n.TEXTURE0+X);let Ge=i.get(K);if(K.version!==Ge.__version||re===!0){t.activeTexture(n.TEXTURE0+X);let me=lt.getPrimaries(lt.workingColorSpace),ze=P.colorSpace===mr?null:lt.getPrimaries(P.colorSpace),Ve=P.colorSpace===mr||me===ze?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ve);let he=x(P.image,!1,r.maxTextureSize);he=ut(P,he);let Ee=s.convert(P.format,P.colorSpace),Je=s.convert(P.type),He=_(P.internalFormat,Ee,Je,P.colorSpace,P.isVideoTexture);ee(J,P);let Te,rt=P.mipmaps,z=P.isVideoTexture!==!0,fe=Ge.__version===void 0||re===!0,xe=K.dataReady,Ue=T(P,he);if(P.isDepthTexture)He=v(P.format===xo,P.type),fe&&(z?t.texStorage2D(n.TEXTURE_2D,1,He,he.width,he.height):t.texImage2D(n.TEXTURE_2D,0,He,he.width,he.height,0,Ee,Je,null));else if(P.isDataTexture)if(rt.length>0){z&&fe&&t.texStorage2D(n.TEXTURE_2D,Ue,He,rt[0].width,rt[0].height);for(let ae=0,ne=rt.length;ae<ne;ae++)Te=rt[ae],z?xe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Te.width,Te.height,Ee,Je,Te.data):t.texImage2D(n.TEXTURE_2D,ae,He,Te.width,Te.height,0,Ee,Je,Te.data);P.generateMipmaps=!1}else z?(fe&&t.texStorage2D(n.TEXTURE_2D,Ue,He,he.width,he.height),xe&&le(P,he,Ee,Je)):t.texImage2D(n.TEXTURE_2D,0,He,he.width,he.height,0,Ee,Je,he.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){z&&fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,He,rt[0].width,rt[0].height,he.depth);for(let ae=0,ne=rt.length;ae<ne;ae++)if(Te=rt[ae],P.format!==Zn)if(Ee!==null)if(z){if(xe)if(P.layerUpdates.size>0){let Be=Gf(Te.width,Te.height,P.format,P.type);for(let tt of P.layerUpdates){let At=Te.data.subarray(tt*Be/Te.data.BYTES_PER_ELEMENT,(tt+1)*Be/Te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,tt,Te.width,Te.height,1,Ee,At)}P.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Te.width,Te.height,he.depth,Ee,Te.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,ae,He,Te.width,Te.height,he.depth,0,Te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else z?xe&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,ae,0,0,0,Te.width,Te.height,he.depth,Ee,Je,Te.data):t.texImage3D(n.TEXTURE_2D_ARRAY,ae,He,Te.width,Te.height,he.depth,0,Ee,Je,Te.data)}else{z&&fe&&t.texStorage2D(n.TEXTURE_2D,Ue,He,rt[0].width,rt[0].height);for(let ae=0,ne=rt.length;ae<ne;ae++)Te=rt[ae],P.format!==Zn?Ee!==null?z?xe&&t.compressedTexSubImage2D(n.TEXTURE_2D,ae,0,0,Te.width,Te.height,Ee,Te.data):t.compressedTexImage2D(n.TEXTURE_2D,ae,He,Te.width,Te.height,0,Te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):z?xe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Te.width,Te.height,Ee,Je,Te.data):t.texImage2D(n.TEXTURE_2D,ae,He,Te.width,Te.height,0,Ee,Je,Te.data)}else if(P.isDataArrayTexture)if(z){if(fe&&t.texStorage3D(n.TEXTURE_2D_ARRAY,Ue,He,he.width,he.height,he.depth),xe)if(P.layerUpdates.size>0){let ae=Gf(he.width,he.height,P.format,P.type);for(let ne of P.layerUpdates){let Be=he.data.subarray(ne*ae/he.data.BYTES_PER_ELEMENT,(ne+1)*ae/he.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,ne,he.width,he.height,1,Ee,Je,Be)}P.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ee,Je,he.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,He,he.width,he.height,he.depth,0,Ee,Je,he.data);else if(P.isData3DTexture)z?(fe&&t.texStorage3D(n.TEXTURE_3D,Ue,He,he.width,he.height,he.depth),xe&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ee,Je,he.data)):t.texImage3D(n.TEXTURE_3D,0,He,he.width,he.height,he.depth,0,Ee,Je,he.data);else if(P.isFramebufferTexture){if(fe)if(z)t.texStorage2D(n.TEXTURE_2D,Ue,He,he.width,he.height);else{let ae=he.width,ne=he.height;for(let Be=0;Be<Ue;Be++)t.texImage2D(n.TEXTURE_2D,Be,He,ae,ne,0,Ee,Je,null),ae>>=1,ne>>=1}}else if(rt.length>0){if(z&&fe){let ae=je(rt[0]);t.texStorage2D(n.TEXTURE_2D,Ue,He,ae.width,ae.height)}for(let ae=0,ne=rt.length;ae<ne;ae++)Te=rt[ae],z?xe&&t.texSubImage2D(n.TEXTURE_2D,ae,0,0,Ee,Je,Te):t.texImage2D(n.TEXTURE_2D,ae,He,Ee,Je,Te);P.generateMipmaps=!1}else if(z){if(fe){let ae=je(he);t.texStorage2D(n.TEXTURE_2D,Ue,He,ae.width,ae.height)}xe&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,Ee,Je,he)}else t.texImage2D(n.TEXTURE_2D,0,He,Ee,Je,he);m(P)&&d(J),Ge.__version=K.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function $(N,P,X){if(P.image.length!==6)return;let J=de(N,P),re=P.source;t.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+X);let K=i.get(re);if(re.version!==K.__version||J===!0){t.activeTexture(n.TEXTURE0+X);let Ge=lt.getPrimaries(lt.workingColorSpace),me=P.colorSpace===mr?null:lt.getPrimaries(P.colorSpace),ze=P.colorSpace===mr||Ge===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,P.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,P.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ze);let Ve=P.isCompressedTexture||P.image[0].isCompressedTexture,he=P.image[0]&&P.image[0].isDataTexture,Ee=[];for(let ne=0;ne<6;ne++)!Ve&&!he?Ee[ne]=x(P.image[ne],!0,r.maxCubemapSize):Ee[ne]=he?P.image[ne].image:P.image[ne],Ee[ne]=ut(P,Ee[ne]);let Je=Ee[0],He=s.convert(P.format,P.colorSpace),Te=s.convert(P.type),rt=_(P.internalFormat,He,Te,P.colorSpace),z=P.isVideoTexture!==!0,fe=K.__version===void 0||J===!0,xe=re.dataReady,Ue=T(P,Je);ee(n.TEXTURE_CUBE_MAP,P);let ae;if(Ve){z&&fe&&t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,rt,Je.width,Je.height);for(let ne=0;ne<6;ne++){ae=Ee[ne].mipmaps;for(let Be=0;Be<ae.length;Be++){let tt=ae[Be];P.format!==Zn?He!==null?z?xe&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be,0,0,tt.width,tt.height,He,tt.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be,rt,tt.width,tt.height,0,tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be,0,0,tt.width,tt.height,He,Te,tt.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be,rt,tt.width,tt.height,0,He,Te,tt.data)}}}else{if(ae=P.mipmaps,z&&fe){ae.length>0&&Ue++;let ne=je(Ee[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,Ue,rt,ne.width,ne.height)}for(let ne=0;ne<6;ne++)if(he){z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,Ee[ne].width,Ee[ne].height,He,Te,Ee[ne].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,rt,Ee[ne].width,Ee[ne].height,0,He,Te,Ee[ne].data);for(let Be=0;Be<ae.length;Be++){let At=ae[Be].image[ne].image;z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be+1,0,0,At.width,At.height,He,Te,At.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be+1,rt,At.width,At.height,0,He,Te,At.data)}}else{z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,0,0,He,Te,Ee[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,0,rt,He,Te,Ee[ne]);for(let Be=0;Be<ae.length;Be++){let tt=ae[Be];z?xe&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be+1,0,0,He,Te,tt.image[ne]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+ne,Be+1,rt,He,Te,tt.image[ne])}}}m(P)&&d(n.TEXTURE_CUBE_MAP),K.__version=re.version,P.onUpdate&&P.onUpdate(P)}N.__version=P.version}function se(N,P,X,J,re,K){let Ge=s.convert(X.format,X.colorSpace),me=s.convert(X.type),ze=_(X.internalFormat,Ge,me,X.colorSpace),Ve=i.get(P),he=i.get(X);if(he.__renderTarget=P,!Ve.__hasExternalTextures){let Ee=Math.max(1,P.width>>K),Je=Math.max(1,P.height>>K);re===n.TEXTURE_3D||re===n.TEXTURE_2D_ARRAY?t.texImage3D(re,K,ze,Ee,Je,P.depth,0,Ge,me,null):t.texImage2D(re,K,ze,Ee,Je,0,Ge,me,null)}t.bindFramebuffer(n.FRAMEBUFFER,N),pe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,J,re,he.__webglTexture,0,et(P)):(re===n.TEXTURE_2D||re>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,J,re,he.__webglTexture,K),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ge(N,P,X){if(n.bindRenderbuffer(n.RENDERBUFFER,N),P.depthBuffer){let J=P.depthTexture,re=J&&J.isDepthTexture?J.type:null,K=v(P.stencilBuffer,re),Ge=P.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,me=et(P);pe(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,me,K,P.width,P.height):X?n.renderbufferStorageMultisample(n.RENDERBUFFER,me,K,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,K,P.width,P.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Ge,n.RENDERBUFFER,N)}else{let J=P.textures;for(let re=0;re<J.length;re++){let K=J[re],Ge=s.convert(K.format,K.colorSpace),me=s.convert(K.type),ze=_(K.internalFormat,Ge,me,K.colorSpace),Ve=et(P);X&&pe(P)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Ve,ze,P.width,P.height):pe(P)?a.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Ve,ze,P.width,P.height):n.renderbufferStorage(n.RENDERBUFFER,ze,P.width,P.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Q(N,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,N),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=i.get(P.depthTexture);J.__renderTarget=P,(!J.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),D(P.depthTexture,0);let re=J.__webglTexture,K=et(P);if(P.depthTexture.format===to)pe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,re,0);else if(P.depthTexture.format===xo)pe(P)?a.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0,K):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function oe(N){let P=i.get(N),X=N.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==N.depthTexture){let J=N.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),J){let re=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,J.removeEventListener("dispose",re)};J.addEventListener("dispose",re),P.__depthDisposeCallback=re}P.__boundDepthTexture=J}if(N.depthTexture&&!P.__autoAllocateDepthBuffer){if(X)throw new Error("target.depthTexture not supported in Cube render targets");let J=N.texture.mipmaps;J&&J.length>0?Q(P.__webglFramebuffer[0],N):Q(P.__webglFramebuffer,N)}else if(X){P.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[J]),P.__webglDepthbuffer[J]===void 0)P.__webglDepthbuffer[J]=n.createRenderbuffer(),ge(P.__webglDepthbuffer[J],N,!1);else{let re=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=P.__webglDepthbuffer[J];n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,K)}}else{let J=N.texture.mipmaps;if(J&&J.length>0?t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer[0]):t.bindFramebuffer(n.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=n.createRenderbuffer(),ge(P.__webglDepthbuffer,N,!1);else{let re=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=P.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,re,n.RENDERBUFFER,K)}}t.bindFramebuffer(n.FRAMEBUFFER,null)}function Me(N,P,X){let J=i.get(N);P!==void 0&&se(J.__webglFramebuffer,N,N.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),X!==void 0&&oe(N)}function B(N){let P=N.texture,X=i.get(N),J=i.get(P);N.addEventListener("dispose",A);let re=N.textures,K=N.isWebGLCubeRenderTarget===!0,Ge=re.length>1;if(Ge||(J.__webglTexture===void 0&&(J.__webglTexture=n.createTexture()),J.__version=P.version,o.memory.textures++),K){X.__webglFramebuffer=[];for(let me=0;me<6;me++)if(P.mipmaps&&P.mipmaps.length>0){X.__webglFramebuffer[me]=[];for(let ze=0;ze<P.mipmaps.length;ze++)X.__webglFramebuffer[me][ze]=n.createFramebuffer()}else X.__webglFramebuffer[me]=n.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){X.__webglFramebuffer=[];for(let me=0;me<P.mipmaps.length;me++)X.__webglFramebuffer[me]=n.createFramebuffer()}else X.__webglFramebuffer=n.createFramebuffer();if(Ge)for(let me=0,ze=re.length;me<ze;me++){let Ve=i.get(re[me]);Ve.__webglTexture===void 0&&(Ve.__webglTexture=n.createTexture(),o.memory.textures++)}if(N.samples>0&&pe(N)===!1){X.__webglMultisampledFramebuffer=n.createFramebuffer(),X.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,X.__webglMultisampledFramebuffer);for(let me=0;me<re.length;me++){let ze=re[me];X.__webglColorRenderbuffer[me]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,X.__webglColorRenderbuffer[me]);let Ve=s.convert(ze.format,ze.colorSpace),he=s.convert(ze.type),Ee=_(ze.internalFormat,Ve,he,ze.colorSpace,N.isXRRenderTarget===!0),Je=et(N);n.renderbufferStorageMultisample(n.RENDERBUFFER,Je,Ee,N.width,N.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,X.__webglColorRenderbuffer[me])}n.bindRenderbuffer(n.RENDERBUFFER,null),N.depthBuffer&&(X.__webglDepthRenderbuffer=n.createRenderbuffer(),ge(X.__webglDepthRenderbuffer,N,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(K){t.bindTexture(n.TEXTURE_CUBE_MAP,J.__webglTexture),ee(n.TEXTURE_CUBE_MAP,P);for(let me=0;me<6;me++)if(P.mipmaps&&P.mipmaps.length>0)for(let ze=0;ze<P.mipmaps.length;ze++)se(X.__webglFramebuffer[me][ze],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,ze);else se(X.__webglFramebuffer[me],N,P,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+me,0);m(P)&&d(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ge){for(let me=0,ze=re.length;me<ze;me++){let Ve=re[me],he=i.get(Ve),Ee=n.TEXTURE_2D;(N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(Ee=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(Ee,he.__webglTexture),ee(Ee,Ve),se(X.__webglFramebuffer,N,Ve,n.COLOR_ATTACHMENT0+me,Ee,0),m(Ve)&&d(Ee)}t.unbindTexture()}else{let me=n.TEXTURE_2D;if((N.isWebGL3DRenderTarget||N.isWebGLArrayRenderTarget)&&(me=N.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(me,J.__webglTexture),ee(me,P),P.mipmaps&&P.mipmaps.length>0)for(let ze=0;ze<P.mipmaps.length;ze++)se(X.__webglFramebuffer[ze],N,P,n.COLOR_ATTACHMENT0,me,ze);else se(X.__webglFramebuffer,N,P,n.COLOR_ATTACHMENT0,me,0);m(P)&&d(me),t.unbindTexture()}N.depthBuffer&&oe(N)}function We(N){let P=N.textures;for(let X=0,J=P.length;X<J;X++){let re=P[X];if(m(re)){let K=y(N),Ge=i.get(re).__webglTexture;t.bindTexture(K,Ge),d(K),t.unbindTexture()}}}let Pe=[],Ie=[];function _e(N){if(N.samples>0){if(pe(N)===!1){let P=N.textures,X=N.width,J=N.height,re=n.COLOR_BUFFER_BIT,K=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ge=i.get(N),me=P.length>1;if(me)for(let Ve=0;Ve<P.length;Ve++)t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer);let ze=N.texture.mipmaps;ze&&ze.length>0?t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer[0]):t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglFramebuffer);for(let Ve=0;Ve<P.length;Ve++){if(N.resolveDepthBuffer&&(N.depthBuffer&&(re|=n.DEPTH_BUFFER_BIT),N.stencilBuffer&&N.resolveStencilBuffer&&(re|=n.STENCIL_BUFFER_BIT)),me){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ve]);let he=i.get(P[Ve]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,he,0)}n.blitFramebuffer(0,0,X,J,0,0,X,J,re,n.NEAREST),l===!0&&(Pe.length=0,Ie.length=0,Pe.push(n.COLOR_ATTACHMENT0+Ve),N.depthBuffer&&N.resolveDepthBuffer===!1&&(Pe.push(K),Ie.push(K),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,Ie)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Pe))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),me)for(let Ve=0;Ve<P.length;Ve++){t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.RENDERBUFFER,Ge.__webglColorRenderbuffer[Ve]);let he=i.get(P[Ve]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Ge.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+Ve,n.TEXTURE_2D,he,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ge.__webglMultisampledFramebuffer)}else if(N.depthBuffer&&N.resolveDepthBuffer===!1&&l){let P=N.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[P])}}}function et(N){return Math.min(r.maxSamples,N.samples)}function pe(N){let P=i.get(N);return N.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Oe(N){let P=o.render.frame;u.get(N)!==P&&(u.set(N,P),N.update())}function ut(N,P){let X=N.colorSpace,J=N.format,re=N.type;return N.isCompressedTexture===!0||N.isVideoTexture===!0||X!==ls&&X!==mr&&(lt.getTransfer(X)===_t?(J!==Zn||re!==Di)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",X)),P}function je(N){return typeof HTMLImageElement<"u"&&N instanceof HTMLImageElement?(c.width=N.naturalWidth||N.width,c.height=N.naturalHeight||N.height):typeof VideoFrame<"u"&&N instanceof VideoFrame?(c.width=N.displayWidth,c.height=N.displayHeight):(c.width=N.width,c.height=N.height),c}this.allocateTextureUnit=R,this.resetTextureUnits=C,this.setTexture2D=D,this.setTexture2DArray=U,this.setTexture3D=k,this.setTextureCube=O,this.rebindTextures=Me,this.setupRenderTarget=B,this.updateRenderTargetMipmap=We,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=se,this.useMultisampledRTT=pe}function U1(n,e){function t(i,r=mr){let s,o=lt.getTransfer(r);if(i===Di)return n.UNSIGNED_BYTE;if(i===zc)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Vc)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Rf)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===If)return n.UNSIGNED_INT_10F_11F_11F_REV;if(i===Ef)return n.BYTE;if(i===Cf)return n.SHORT;if(i===po)return n.UNSIGNED_SHORT;if(i===kc)return n.INT;if(i===pr)return n.UNSIGNED_INT;if(i===vi)return n.FLOAT;if(i===mo)return n.HALF_FLOAT;if(i===Pf)return n.ALPHA;if(i===Lf)return n.RGB;if(i===Zn)return n.RGBA;if(i===to)return n.DEPTH_COMPONENT;if(i===xo)return n.DEPTH_STENCIL;if(i===Df)return n.RED;if(i===La)return n.RED_INTEGER;if(i===Uf)return n.RG;if(i===Hc)return n.RG_INTEGER;if(i===Gc)return n.RGBA_INTEGER;if(i===Da||i===Ua||i===Na||i===Fa)if(o===_t)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===Da)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ua)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Fa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===Da)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ua)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Na)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Fa)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Wc||i===Xc||i===qc||i===Yc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===Wc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Xc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Yc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Zc||i===$c||i===Jc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===Zc||i===$c)return o===_t?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===Jc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Kc||i===jc||i===Qc||i===eu||i===tu||i===nu||i===iu||i===ru||i===su||i===ou||i===au||i===lu||i===cu||i===uu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===Kc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===jc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Qc)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===eu)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===tu)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===nu)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===iu)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===ru)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===su)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===ou)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===au)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===lu)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===cu)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===uu)return o===_t?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===hu||i===fu||i===du)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===hu)return o===_t?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===fu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===du)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pu||i===mu||i===gu||i===xu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===pu)return s.COMPRESSED_RED_RGTC1_EXT;if(i===mu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===gu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===xu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===go?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}var N1=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,F1=`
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

}`,nd=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let i=new ma(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,i=new Tn({vertexShader:N1,fragmentShader:F1,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new mt(new Pi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},id=class extends ur{constructor(e,t){super();let i=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,h=null,p=null,g=null,x=typeof XRWebGLBinding<"u",m=new nd,d={},y=t.getContextAttributes(),_=null,v=null,T=[],S=[],A=new Ke,M=null,w=new bn;w.viewport=new It;let b=new bn;b.viewport=new It;let E=[w,b],C=new Tc,R=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(H){let $=T[H];return $===void 0&&($=new oo,T[H]=$),$.getTargetRaySpace()},this.getControllerGrip=function(H){let $=T[H];return $===void 0&&($=new oo,T[H]=$),$.getGripSpace()},this.getHand=function(H){let $=T[H];return $===void 0&&($=new oo,T[H]=$),$.getHandSpace()};function D(H){let $=S.indexOf(H.inputSource);if($===-1)return;let se=T[$];se!==void 0&&(se.update(H.inputSource,H.frame,c||o),se.dispatchEvent({type:H.type,data:H.inputSource}))}function U(){r.removeEventListener("select",D),r.removeEventListener("selectstart",D),r.removeEventListener("selectend",D),r.removeEventListener("squeeze",D),r.removeEventListener("squeezestart",D),r.removeEventListener("squeezeend",D),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",k);for(let H=0;H<T.length;H++){let $=S[H];$!==null&&(S[H]=null,T[H].disconnect($))}R=null,I=null,m.reset();for(let H in d)delete d[H];e.setRenderTarget(_),p=null,h=null,f=null,r=null,v=null,le.stop(),i.isPresenting=!1,e.setPixelRatio(M),e.setSize(A.width,A.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(H){s=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(H){a=H,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(H){c=H},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return f===null&&x&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return g},this.getSession=function(){return r},this.setSession=async function(H){if(r=H,r!==null){if(_=e.getRenderTarget(),r.addEventListener("select",D),r.addEventListener("selectstart",D),r.addEventListener("selectend",D),r.addEventListener("squeeze",D),r.addEventListener("squeezestart",D),r.addEventListener("squeezeend",D),r.addEventListener("end",U),r.addEventListener("inputsourceschange",k),y.xrCompatible!==!0&&await t.makeXRCompatible(),M=e.getPixelRatio(),e.getSize(A),x&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ge=null,Q=null;y.depth&&(Q=y.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=y.stencil?xo:to,ge=y.stencil?go:pr);let oe={colorFormat:t.RGBA8,depthFormat:Q,scaleFactor:s};f=this.getBinding(),h=f.createProjectionLayer(oe),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),v=new _i(h.textureWidth,h.textureHeight,{format:Zn,type:Di,depthTexture:new cs(h.textureWidth,h.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:y.stencil,colorSpace:e.outputColorSpace,samples:y.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}else{let se={antialias:y.antialias,alpha:!0,depth:y.depth,stencil:y.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new _i(p.framebufferWidth,p.framebufferHeight,{format:Zn,type:Di,colorSpace:e.outputColorSpace,stencilBuffer:y.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),le.setContext(r),le.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function k(H){for(let $=0;$<H.removed.length;$++){let se=H.removed[$],ge=S.indexOf(se);ge>=0&&(S[ge]=null,T[ge].disconnect(se))}for(let $=0;$<H.added.length;$++){let se=H.added[$],ge=S.indexOf(se);if(ge===-1){for(let oe=0;oe<T.length;oe++)if(oe>=S.length){S.push(se),ge=oe;break}else if(S[oe]===null){S[oe]=se,ge=oe;break}if(ge===-1)break}let Q=T[ge];Q&&Q.connect(se)}}let O=new F,q=new F;function j(H,$,se){O.setFromMatrixPosition($.matrixWorld),q.setFromMatrixPosition(se.matrixWorld);let ge=O.distanceTo(q),Q=$.projectionMatrix.elements,oe=se.projectionMatrix.elements,Me=Q[14]/(Q[10]-1),B=Q[14]/(Q[10]+1),We=(Q[9]+1)/Q[5],Pe=(Q[9]-1)/Q[5],Ie=(Q[8]-1)/Q[0],_e=(oe[8]+1)/oe[0],et=Me*Ie,pe=Me*_e,Oe=ge/(-Ie+_e),ut=Oe*-Ie;if($.matrixWorld.decompose(H.position,H.quaternion,H.scale),H.translateX(ut),H.translateZ(Oe),H.matrixWorld.compose(H.position,H.quaternion,H.scale),H.matrixWorldInverse.copy(H.matrixWorld).invert(),Q[10]===-1)H.projectionMatrix.copy($.projectionMatrix),H.projectionMatrixInverse.copy($.projectionMatrixInverse);else{let je=Me+Oe,N=B+Oe,P=et-ut,X=pe+(ge-ut),J=We*B/N*je,re=Pe*B/N*je;H.projectionMatrix.makePerspective(P,X,J,re,je,N),H.projectionMatrixInverse.copy(H.projectionMatrix).invert()}}function V(H,$){$===null?H.matrixWorld.copy(H.matrix):H.matrixWorld.multiplyMatrices($.matrixWorld,H.matrix),H.matrixWorldInverse.copy(H.matrixWorld).invert()}this.updateCamera=function(H){if(r===null)return;let $=H.near,se=H.far;m.texture!==null&&(m.depthNear>0&&($=m.depthNear),m.depthFar>0&&(se=m.depthFar)),C.near=b.near=w.near=$,C.far=b.far=w.far=se,(R!==C.near||I!==C.far)&&(r.updateRenderState({depthNear:C.near,depthFar:C.far}),R=C.near,I=C.far),C.layers.mask=H.layers.mask|6,w.layers.mask=C.layers.mask&3,b.layers.mask=C.layers.mask&5;let ge=H.parent,Q=C.cameras;V(C,ge);for(let oe=0;oe<Q.length;oe++)V(Q[oe],ge);Q.length===2?j(C,w,b):C.projectionMatrix.copy(w.projectionMatrix),ee(H,C,ge)};function ee(H,$,se){se===null?H.matrix.copy($.matrixWorld):(H.matrix.copy(se.matrixWorld),H.matrix.invert(),H.matrix.multiply($.matrixWorld)),H.matrix.decompose(H.position,H.quaternion,H.scale),H.updateMatrixWorld(!0),H.projectionMatrix.copy($.projectionMatrix),H.projectionMatrixInverse.copy($.projectionMatrixInverse),H.isPerspectiveCamera&&(H.fov=no*2*Math.atan(1/H.projectionMatrix.elements[5]),H.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&p===null))return l},this.setFoveation=function(H){l=H,h!==null&&(h.fixedFoveation=H),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=H)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(C)},this.getCameraTexture=function(H){return d[H]};let de=null;function ye(H,$){if(u=$.getViewerPose(c||o),g=$,u!==null){let se=u.views;p!==null&&(e.setRenderTargetFramebuffer(v,p.framebuffer),e.setRenderTarget(v));let ge=!1;se.length!==C.cameras.length&&(C.cameras.length=0,ge=!0);for(let B=0;B<se.length;B++){let We=se[B],Pe=null;if(p!==null)Pe=p.getViewport(We);else{let _e=f.getViewSubImage(h,We);Pe=_e.viewport,B===0&&(e.setRenderTargetTextures(v,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(v))}let Ie=E[B];Ie===void 0&&(Ie=new bn,Ie.layers.enable(B),Ie.viewport=new It,E[B]=Ie),Ie.matrix.fromArray(We.transform.matrix),Ie.matrix.decompose(Ie.position,Ie.quaternion,Ie.scale),Ie.projectionMatrix.fromArray(We.projectionMatrix),Ie.projectionMatrixInverse.copy(Ie.projectionMatrix).invert(),Ie.viewport.set(Pe.x,Pe.y,Pe.width,Pe.height),B===0&&(C.matrix.copy(Ie.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),ge===!0&&C.cameras.push(Ie)}let Q=r.enabledFeatures;if(Q&&Q.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&x){f=i.getBinding();let B=f.getDepthInformation(se[0]);B&&B.isValid&&B.texture&&m.init(B,r.renderState)}if(Q&&Q.includes("camera-access")&&x){e.state.unbindTexture(),f=i.getBinding();for(let B=0;B<se.length;B++){let We=se[B].camera;if(We){let Pe=d[We];Pe||(Pe=new ma,d[We]=Pe);let Ie=f.getCameraImage(We);Pe.sourceTexture=Ie}}}}for(let se=0;se<T.length;se++){let ge=S[se],Q=T[se];ge!==null&&Q!==void 0&&Q.update(ge,$,c||o)}de&&de(H,$),$.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:$}),g=null}let le=new Ng;le.setAnimationLoop(ye),this.setAnimationLoop=function(H){de=H},this.dispose=function(){}}},gs=new ai,B1=new De;function O1(n,e){function t(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function i(m,d){d.color.getRGB(m.fogColor.value,zf(n)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function r(m,d,y,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?s(m,d):d.isMeshToonMaterial?(s(m,d),f(m,d)):d.isMeshPhongMaterial?(s(m,d),u(m,d)):d.isMeshStandardMaterial?(s(m,d),h(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(s(m,d),g(m,d)):d.isMeshDepthMaterial?s(m,d):d.isMeshDistanceMaterial?(s(m,d),x(m,d)):d.isMeshNormalMaterial?s(m,d):d.isLineBasicMaterial?(o(m,d),d.isLineDashedMaterial&&a(m,d)):d.isPointsMaterial?l(m,d,y,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function s(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,t(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===An&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,t(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===An&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,t(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,t(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,t(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=e.get(d),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,gs.copy(v),gs.x*=-1,gs.y*=-1,gs.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(gs.y*=-1,gs.z*=-1),m.envMapRotation.value.setFromMatrix4(B1.makeRotationFromEuler(gs)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,t(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,t(d.aoMap,m.aoMapTransform))}function o(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform))}function a(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=_*.5,d.map&&(m.map.value=d.map,t(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,t(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,t(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function u(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function f(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function h(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,t(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,t(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,t(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,t(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,t(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,t(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,t(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===An&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,t(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,t(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,t(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,t(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,t(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,t(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,t(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=e.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function k1(n,e,t,i){let r={},s={},o=[],a=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;i.uniformBlockBinding(y,v)}function c(y,_){let v=r[y.id];v===void 0&&(g(y),v=u(y),r[y.id]=v,y.addEventListener("dispose",m));let T=_.program;i.updateUBOMapping(y,T);let S=e.render.frame;s[y.id]!==S&&(h(y),s[y.id]=S)}function u(y){let _=f();y.__bindingPointIndex=_;let v=n.createBuffer(),T=y.__size,S=y.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,T,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,_,v),v}function f(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(y){let _=r[y.id],v=y.uniforms,T=y.__cache;n.bindBuffer(n.UNIFORM_BUFFER,_);for(let S=0,A=v.length;S<A;S++){let M=Array.isArray(v[S])?v[S]:[v[S]];for(let w=0,b=M.length;w<b;w++){let E=M[w];if(p(E,S,w,T)===!0){let C=E.__offset,R=Array.isArray(E.value)?E.value:[E.value],I=0;for(let D=0;D<R.length;D++){let U=R[D],k=x(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,n.bufferSubData(n.UNIFORM_BUFFER,C+I,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,I),I+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,C,E.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(y,_,v,T){let S=y.value,A=_+"_"+v;if(T[A]===void 0)return typeof S=="number"||typeof S=="boolean"?T[A]=S:T[A]=S.clone(),!0;{let M=T[A];if(typeof S=="number"||typeof S=="boolean"){if(M!==S)return T[A]=S,!0}else if(M.equals(S)===!1)return M.copy(S),!0}return!1}function g(y){let _=y.uniforms,v=0,T=16;for(let A=0,M=_.length;A<M;A++){let w=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,E=w.length;b<E;b++){let C=w[b],R=Array.isArray(C.value)?C.value:[C.value];for(let I=0,D=R.length;I<D;I++){let U=R[I],k=x(U),O=v%T,q=O%k.boundary,j=O+q;v+=q,j!==0&&T-j<k.storage&&(v+=T-j),C.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),C.__offset=v,v+=k.storage}}}let S=v%T;return S>0&&(v+=T-S),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=o.indexOf(_.__bindingPointIndex);o.splice(v,1),n.deleteBuffer(r[_.id]),delete r[_.id],delete s[_.id]}function d(){for(let y in r)n.deleteBuffer(r[y]);o=[],r={},s={}}return{bind:l,update:c,dispose:d}}var bu=class{constructor(e={}){let{canvas:t=ig(),context:i=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=o;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],_=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let v=this,T=!1;this._outputColorSpace=tn;let S=0,A=0,M=null,w=-1,b=null,E=new It,C=new It,R=null,I=new ke(0),D=0,U=t.width,k=t.height,O=1,q=null,j=null,V=new It(0,0,U,k),ee=new It(0,0,U,k),de=!1,ye=new Fr,le=!1,H=!1,$=new De,se=new F,ge=new It,Q={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},oe=!1;function Me(){return M===null?O:1}let B=i;function We(L,G){return t.getContext(L,G)}try{let L={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",xe,!1),t.addEventListener("webglcontextrestored",Ue,!1),t.addEventListener("webglcontextcreationerror",ae,!1),B===null){let G="webgl2";if(B=We(G,L),B===null)throw We(G)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(L){throw console.error("THREE.WebGLRenderer: "+L.message),L}let Pe,Ie,_e,et,pe,Oe,ut,je,N,P,X,J,re,K,Ge,me,ze,Ve,he,Ee,Je,He,Te,rt;function z(){Pe=new iS(B),Pe.init(),He=new U1(B,Pe),Ie=new Jb(B,Pe,e,He),_e=new L1(B,Pe),Ie.reversedDepthBuffer&&h&&_e.buffers.depth.setReversed(!0),et=new oS(B),pe=new v1,Oe=new D1(B,Pe,_e,pe,Ie,He,et),ut=new jb(v),je=new nS(v),N=new f_(B),Te=new Zb(B,N),P=new rS(B,N,et,Te),X=new lS(B,P,N,et),he=new aS(B,Ie,Oe),me=new Kb(pe),J=new y1(v,ut,je,Pe,Ie,Te,me),re=new O1(v,pe),K=new M1,Ge=new E1(Pe),Ve=new Yb(v,ut,je,_e,X,p,l),ze=new I1(v,X,Ie),rt=new k1(B,et,Ie,_e),Ee=new $b(B,Pe,et),Je=new sS(B,Pe,et),et.programs=J.programs,v.capabilities=Ie,v.extensions=Pe,v.properties=pe,v.renderLists=K,v.shadowMap=ze,v.state=_e,v.info=et}z();let fe=new id(v,B);this.xr=fe,this.getContext=function(){return B},this.getContextAttributes=function(){return B.getContextAttributes()},this.forceContextLoss=function(){let L=Pe.get("WEBGL_lose_context");L&&L.loseContext()},this.forceContextRestore=function(){let L=Pe.get("WEBGL_lose_context");L&&L.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(L){L!==void 0&&(O=L,this.setSize(U,k,!1))},this.getSize=function(L){return L.set(U,k)},this.setSize=function(L,G,Y=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=L,k=G,t.width=Math.floor(L*O),t.height=Math.floor(G*O),Y===!0&&(t.style.width=L+"px",t.style.height=G+"px"),this.setViewport(0,0,L,G)},this.getDrawingBufferSize=function(L){return L.set(U*O,k*O).floor()},this.setDrawingBufferSize=function(L,G,Y){U=L,k=G,O=Y,t.width=Math.floor(L*Y),t.height=Math.floor(G*Y),this.setViewport(0,0,L,G)},this.getCurrentViewport=function(L){return L.copy(E)},this.getViewport=function(L){return L.copy(V)},this.setViewport=function(L,G,Y,Z){L.isVector4?V.set(L.x,L.y,L.z,L.w):V.set(L,G,Y,Z),_e.viewport(E.copy(V).multiplyScalar(O).round())},this.getScissor=function(L){return L.copy(ee)},this.setScissor=function(L,G,Y,Z){L.isVector4?ee.set(L.x,L.y,L.z,L.w):ee.set(L,G,Y,Z),_e.scissor(C.copy(ee).multiplyScalar(O).round())},this.getScissorTest=function(){return de},this.setScissorTest=function(L){_e.setScissorTest(de=L)},this.setOpaqueSort=function(L){q=L},this.setTransparentSort=function(L){j=L},this.getClearColor=function(L){return L.copy(Ve.getClearColor())},this.setClearColor=function(){Ve.setClearColor(...arguments)},this.getClearAlpha=function(){return Ve.getClearAlpha()},this.setClearAlpha=function(){Ve.setClearAlpha(...arguments)},this.clear=function(L=!0,G=!0,Y=!0){let Z=0;if(L){let W=!1;if(M!==null){let ce=M.texture.format;W=ce===Gc||ce===Hc||ce===La}if(W){let ce=M.texture.type,Ae=ce===Di||ce===pr||ce===po||ce===go||ce===zc||ce===Vc,Fe=Ve.getClearColor(),Le=Ve.getClearAlpha(),$e=Fe.r,Qe=Fe.g,Xe=Fe.b;Ae?(g[0]=$e,g[1]=Qe,g[2]=Xe,g[3]=Le,B.clearBufferuiv(B.COLOR,0,g)):(x[0]=$e,x[1]=Qe,x[2]=Xe,x[3]=Le,B.clearBufferiv(B.COLOR,0,x))}else Z|=B.COLOR_BUFFER_BIT}G&&(Z|=B.DEPTH_BUFFER_BIT),Y&&(Z|=B.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),B.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",xe,!1),t.removeEventListener("webglcontextrestored",Ue,!1),t.removeEventListener("webglcontextcreationerror",ae,!1),Ve.dispose(),K.dispose(),Ge.dispose(),pe.dispose(),ut.dispose(),je.dispose(),X.dispose(),Te.dispose(),rt.dispose(),J.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",Hi),fe.removeEventListener("sessionend",Ap),Jr.stop()};function xe(L){L.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),T=!0}function Ue(){console.log("THREE.WebGLRenderer: Context Restored."),T=!1;let L=et.autoReset,G=ze.enabled,Y=ze.autoUpdate,Z=ze.needsUpdate,W=ze.type;z(),et.autoReset=L,ze.enabled=G,ze.autoUpdate=Y,ze.needsUpdate=Z,ze.type=W}function ae(L){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",L.statusMessage)}function ne(L){let G=L.target;G.removeEventListener("dispose",ne),Be(G)}function Be(L){tt(L),pe.remove(L)}function tt(L){let G=pe.get(L).programs;G!==void 0&&(G.forEach(function(Y){J.releaseProgram(Y)}),L.isShaderMaterial&&J.releaseShaderCache(L))}this.renderBufferDirect=function(L,G,Y,Z,W,ce){G===null&&(G=Q);let Ae=W.isMesh&&W.matrixWorld.determinant()<0,Fe=Vy(L,G,Y,Z,W);_e.setMaterial(Z,Ae);let Le=Y.index,$e=1;if(Z.wireframe===!0){if(Le=P.getWireframeAttribute(Y),Le===void 0)return;$e=2}let Qe=Y.drawRange,Xe=Y.attributes.position,at=Qe.start*$e,Mt=(Qe.start+Qe.count)*$e;ce!==null&&(at=Math.max(at,ce.start*$e),Mt=Math.min(Mt,(ce.start+ce.count)*$e)),Le!==null?(at=Math.max(at,0),Mt=Math.min(Mt,Le.count)):Xe!=null&&(at=Math.max(at,0),Mt=Math.min(Mt,Xe.count));let Gt=Mt-at;if(Gt<0||Gt===1/0)return;Te.setup(W,Z,Fe,Y,Le);let Ct,St=Ee;if(Le!==null&&(Ct=N.get(Le),St=Je,St.setIndex(Ct)),W.isMesh)Z.wireframe===!0?(_e.setLineWidth(Z.wireframeLinewidth*Me()),St.setMode(B.LINES)):St.setMode(B.TRIANGLES);else if(W.isLine){let Ye=Z.linewidth;Ye===void 0&&(Ye=1),_e.setLineWidth(Ye*Me()),W.isLineSegments?St.setMode(B.LINES):W.isLineLoop?St.setMode(B.LINE_LOOP):St.setMode(B.LINE_STRIP)}else W.isPoints?St.setMode(B.POINTS):W.isSprite&&St.setMode(B.TRIANGLES);if(W.isBatchedMesh)if(W._multiDrawInstances!==null)io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),St.renderMultiDrawInstances(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount,W._multiDrawInstances);else if(Pe.get("WEBGL_multi_draw"))St.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else{let Ye=W._multiDrawStarts,Ot=W._multiDrawCounts,dt=W._multiDrawCount,ii=Le?N.get(Le).bytesPerElement:1,Us=pe.get(Z).currentProgram.getUniforms();for(let ri=0;ri<dt;ri++)Us.setValue(B,"_gl_DrawID",ri),St.render(Ye[ri]/ii,Ot[ri])}else if(W.isInstancedMesh)St.renderInstances(at,Gt,W.count);else if(Y.isInstancedBufferGeometry){let Ye=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,Ot=Math.min(Y.instanceCount,Ye);St.renderInstances(at,Gt,Ot)}else St.render(at,Gt)};function At(L,G,Y){L.transparent===!0&&L.side===Wt&&L.forceSinglePass===!1?(L.side=An,L.needsUpdate=!0,Sl(L,G,Y),L.side=qn,L.needsUpdate=!0,Sl(L,G,Y),L.side=Wt):Sl(L,G,Y)}this.compile=function(L,G,Y=null){Y===null&&(Y=L),d=Ge.get(Y),d.init(G),_.push(d),Y.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),L!==Y&&L.traverseVisible(function(W){W.isLight&&W.layers.test(G.layers)&&(d.pushLight(W),W.castShadow&&d.pushShadow(W))}),d.setupLights();let Z=new Set;return L.traverse(function(W){if(!(W.isMesh||W.isPoints||W.isLine||W.isSprite))return;let ce=W.material;if(ce)if(Array.isArray(ce))for(let Ae=0;Ae<ce.length;Ae++){let Fe=ce[Ae];At(Fe,Y,W),Z.add(Fe)}else At(ce,Y,W),Z.add(ce)}),d=_.pop(),Z},this.compileAsync=function(L,G,Y=null){let Z=this.compile(L,G,Y);return new Promise(W=>{function ce(){if(Z.forEach(function(Ae){pe.get(Ae).currentProgram.isReady()&&Z.delete(Ae)}),Z.size===0){W(L);return}setTimeout(ce,10)}Pe.get("KHR_parallel_shader_compile")!==null?ce():setTimeout(ce,10)})};let yt=null;function nr(L){yt&&yt(L)}function Hi(){Jr.stop()}function Ap(){Jr.start()}let Jr=new Ng;Jr.setAnimationLoop(nr),typeof self<"u"&&Jr.setContext(self),this.setAnimationLoop=function(L){yt=L,fe.setAnimationLoop(L),L===null?Jr.stop():Jr.start()},fe.addEventListener("sessionstart",Hi),fe.addEventListener("sessionend",Ap),this.render=function(L,G){if(G!==void 0&&G.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(T===!0)return;if(L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),G.parent===null&&G.matrixWorldAutoUpdate===!0&&G.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(G),G=fe.getCamera()),L.isScene===!0&&L.onBeforeRender(v,L,G,M),d=Ge.get(L,_.length),d.init(G),_.push(d),$.multiplyMatrices(G.projectionMatrix,G.matrixWorldInverse),ye.setFromProjectionMatrix($,yi,G.reversedDepth),H=this.localClippingEnabled,le=me.init(this.clippingPlanes,H),m=K.get(L,y.length),m.init(),y.push(m),fe.enabled===!0&&fe.isPresenting===!0){let ce=v.xr.getDepthSensingMesh();ce!==null&&Ih(ce,G,-1/0,v.sortObjects)}Ih(L,G,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(q,j),oe=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,oe&&Ve.addToRenderList(m,L),this.info.render.frame++,le===!0&&me.beginShadows();let Y=d.state.shadowsArray;ze.render(Y,L,G),le===!0&&me.endShadows(),this.info.autoReset===!0&&this.info.reset();let Z=m.opaque,W=m.transmissive;if(d.setupLights(),G.isArrayCamera){let ce=G.cameras;if(W.length>0)for(let Ae=0,Fe=ce.length;Ae<Fe;Ae++){let Le=ce[Ae];Cp(Z,W,L,Le)}oe&&Ve.render(L);for(let Ae=0,Fe=ce.length;Ae<Fe;Ae++){let Le=ce[Ae];Ep(m,L,Le,Le.viewport)}}else W.length>0&&Cp(Z,W,L,G),oe&&Ve.render(L),Ep(m,L,G);M!==null&&A===0&&(Oe.updateMultisampleRenderTarget(M),Oe.updateRenderTargetMipmap(M)),L.isScene===!0&&L.onAfterRender(v,L,G),Te.resetDefaultState(),w=-1,b=null,_.pop(),_.length>0?(d=_[_.length-1],le===!0&&me.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ih(L,G,Y,Z){if(L.visible===!1)return;if(L.layers.test(G.layers)){if(L.isGroup)Y=L.renderOrder;else if(L.isLOD)L.autoUpdate===!0&&L.update(G);else if(L.isLight)d.pushLight(L),L.castShadow&&d.pushShadow(L);else if(L.isSprite){if(!L.frustumCulled||ye.intersectsSprite(L)){Z&&ge.setFromMatrixPosition(L.matrixWorld).applyMatrix4($);let Ae=X.update(L),Fe=L.material;Fe.visible&&m.push(L,Ae,Fe,Y,ge.z,null)}}else if((L.isMesh||L.isLine||L.isPoints)&&(!L.frustumCulled||ye.intersectsObject(L))){let Ae=X.update(L),Fe=L.material;if(Z&&(L.boundingSphere!==void 0?(L.boundingSphere===null&&L.computeBoundingSphere(),ge.copy(L.boundingSphere.center)):(Ae.boundingSphere===null&&Ae.computeBoundingSphere(),ge.copy(Ae.boundingSphere.center)),ge.applyMatrix4(L.matrixWorld).applyMatrix4($)),Array.isArray(Fe)){let Le=Ae.groups;for(let $e=0,Qe=Le.length;$e<Qe;$e++){let Xe=Le[$e],at=Fe[Xe.materialIndex];at&&at.visible&&m.push(L,Ae,at,Y,ge.z,Xe)}}else Fe.visible&&m.push(L,Ae,Fe,Y,ge.z,null)}}let ce=L.children;for(let Ae=0,Fe=ce.length;Ae<Fe;Ae++)Ih(ce[Ae],G,Y,Z)}function Ep(L,G,Y,Z){let W=L.opaque,ce=L.transmissive,Ae=L.transparent;d.setupLightsView(Y),le===!0&&me.setGlobalState(v.clippingPlanes,Y),Z&&_e.viewport(E.copy(Z)),W.length>0&&bl(W,G,Y),ce.length>0&&bl(ce,G,Y),Ae.length>0&&bl(Ae,G,Y),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function Cp(L,G,Y,Z){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[Z.id]===void 0&&(d.state.transmissionRenderTarget[Z.id]=new _i(1,1,{generateMipmaps:!0,type:Pe.has("EXT_color_buffer_half_float")||Pe.has("EXT_color_buffer_float")?mo:Di,minFilter:zr,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:lt.workingColorSpace}));let ce=d.state.transmissionRenderTarget[Z.id],Ae=Z.viewport||E;ce.setSize(Ae.z*v.transmissionResolutionScale,Ae.w*v.transmissionResolutionScale);let Fe=v.getRenderTarget(),Le=v.getActiveCubeFace(),$e=v.getActiveMipmapLevel();v.setRenderTarget(ce),v.getClearColor(I),D=v.getClearAlpha(),D<1&&v.setClearColor(16777215,.5),v.clear(),oe&&Ve.render(Y);let Qe=v.toneMapping;v.toneMapping=dr;let Xe=Z.viewport;if(Z.viewport!==void 0&&(Z.viewport=void 0),d.setupLightsView(Z),le===!0&&me.setGlobalState(v.clippingPlanes,Z),bl(L,Y,Z),Oe.updateMultisampleRenderTarget(ce),Oe.updateRenderTargetMipmap(ce),Pe.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Mt=0,Gt=G.length;Mt<Gt;Mt++){let Ct=G[Mt],St=Ct.object,Ye=Ct.geometry,Ot=Ct.material,dt=Ct.group;if(Ot.side===Wt&&St.layers.test(Z.layers)){let ii=Ot.side;Ot.side=An,Ot.needsUpdate=!0,Rp(St,Y,Z,Ye,Ot,dt),Ot.side=ii,Ot.needsUpdate=!0,at=!0}}at===!0&&(Oe.updateMultisampleRenderTarget(ce),Oe.updateRenderTargetMipmap(ce))}v.setRenderTarget(Fe,Le,$e),v.setClearColor(I,D),Xe!==void 0&&(Z.viewport=Xe),v.toneMapping=Qe}function bl(L,G,Y){let Z=G.isScene===!0?G.overrideMaterial:null;for(let W=0,ce=L.length;W<ce;W++){let Ae=L[W],Fe=Ae.object,Le=Ae.geometry,$e=Ae.group,Qe=Ae.material;Qe.allowOverride===!0&&Z!==null&&(Qe=Z),Fe.layers.test(Y.layers)&&Rp(Fe,G,Y,Le,Qe,$e)}}function Rp(L,G,Y,Z,W,ce){L.onBeforeRender(v,G,Y,Z,W,ce),L.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,L.matrixWorld),L.normalMatrix.getNormalMatrix(L.modelViewMatrix),W.onBeforeRender(v,G,Y,Z,L,ce),W.transparent===!0&&W.side===Wt&&W.forceSinglePass===!1?(W.side=An,W.needsUpdate=!0,v.renderBufferDirect(Y,G,Z,W,L,ce),W.side=qn,W.needsUpdate=!0,v.renderBufferDirect(Y,G,Z,W,L,ce),W.side=Wt):v.renderBufferDirect(Y,G,Z,W,L,ce),L.onAfterRender(v,G,Y,Z,W,ce)}function Sl(L,G,Y){G.isScene!==!0&&(G=Q);let Z=pe.get(L),W=d.state.lights,ce=d.state.shadowsArray,Ae=W.state.version,Fe=J.getParameters(L,W.state,ce,G,Y),Le=J.getProgramCacheKey(Fe),$e=Z.programs;Z.environment=L.isMeshStandardMaterial?G.environment:null,Z.fog=G.fog,Z.envMap=(L.isMeshStandardMaterial?je:ut).get(L.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&L.envMap===null?G.environmentRotation:L.envMapRotation,$e===void 0&&(L.addEventListener("dispose",ne),$e=new Map,Z.programs=$e);let Qe=$e.get(Le);if(Qe!==void 0){if(Z.currentProgram===Qe&&Z.lightsStateVersion===Ae)return Pp(L,Fe),Qe}else Fe.uniforms=J.getUniforms(L),L.onBeforeCompile(Fe,v),Qe=J.acquireProgram(Fe,Le),$e.set(Le,Qe),Z.uniforms=Fe.uniforms;let Xe=Z.uniforms;return(!L.isShaderMaterial&&!L.isRawShaderMaterial||L.clipping===!0)&&(Xe.clippingPlanes=me.uniform),Pp(L,Fe),Z.needsLights=Gy(L),Z.lightsStateVersion=Ae,Z.needsLights&&(Xe.ambientLightColor.value=W.state.ambient,Xe.lightProbe.value=W.state.probe,Xe.directionalLights.value=W.state.directional,Xe.directionalLightShadows.value=W.state.directionalShadow,Xe.spotLights.value=W.state.spot,Xe.spotLightShadows.value=W.state.spotShadow,Xe.rectAreaLights.value=W.state.rectArea,Xe.ltc_1.value=W.state.rectAreaLTC1,Xe.ltc_2.value=W.state.rectAreaLTC2,Xe.pointLights.value=W.state.point,Xe.pointLightShadows.value=W.state.pointShadow,Xe.hemisphereLights.value=W.state.hemi,Xe.directionalShadowMap.value=W.state.directionalShadowMap,Xe.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Xe.spotShadowMap.value=W.state.spotShadowMap,Xe.spotLightMatrix.value=W.state.spotLightMatrix,Xe.spotLightMap.value=W.state.spotLightMap,Xe.pointShadowMap.value=W.state.pointShadowMap,Xe.pointShadowMatrix.value=W.state.pointShadowMatrix),Z.currentProgram=Qe,Z.uniformsList=null,Qe}function Ip(L){if(L.uniformsList===null){let G=L.currentProgram.getUniforms();L.uniformsList=Mo.seqWithValue(G.seq,L.uniforms)}return L.uniformsList}function Pp(L,G){let Y=pe.get(L);Y.outputColorSpace=G.outputColorSpace,Y.batching=G.batching,Y.batchingColor=G.batchingColor,Y.instancing=G.instancing,Y.instancingColor=G.instancingColor,Y.instancingMorph=G.instancingMorph,Y.skinning=G.skinning,Y.morphTargets=G.morphTargets,Y.morphNormals=G.morphNormals,Y.morphColors=G.morphColors,Y.morphTargetsCount=G.morphTargetsCount,Y.numClippingPlanes=G.numClippingPlanes,Y.numIntersection=G.numClipIntersection,Y.vertexAlphas=G.vertexAlphas,Y.vertexTangents=G.vertexTangents,Y.toneMapping=G.toneMapping}function Vy(L,G,Y,Z,W){G.isScene!==!0&&(G=Q),Oe.resetTextureUnits();let ce=G.fog,Ae=Z.isMeshStandardMaterial?G.environment:null,Fe=M===null?v.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:ls,Le=(Z.isMeshStandardMaterial?je:ut).get(Z.envMap||Ae),$e=Z.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Qe=!!Y.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Xe=!!Y.morphAttributes.position,at=!!Y.morphAttributes.normal,Mt=!!Y.morphAttributes.color,Gt=dr;Z.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(Gt=v.toneMapping);let Ct=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,St=Ct!==void 0?Ct.length:0,Ye=pe.get(Z),Ot=d.state.lights;if(le===!0&&(H===!0||L!==b)){let On=L===b&&Z.id===w;me.setState(Z,L,On)}let dt=!1;Z.version===Ye.__version?(Ye.needsLights&&Ye.lightsStateVersion!==Ot.state.version||Ye.outputColorSpace!==Fe||W.isBatchedMesh&&Ye.batching===!1||!W.isBatchedMesh&&Ye.batching===!0||W.isBatchedMesh&&Ye.batchingColor===!0&&W.colorTexture===null||W.isBatchedMesh&&Ye.batchingColor===!1&&W.colorTexture!==null||W.isInstancedMesh&&Ye.instancing===!1||!W.isInstancedMesh&&Ye.instancing===!0||W.isSkinnedMesh&&Ye.skinning===!1||!W.isSkinnedMesh&&Ye.skinning===!0||W.isInstancedMesh&&Ye.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Ye.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Ye.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Ye.instancingMorph===!1&&W.morphTexture!==null||Ye.envMap!==Le||Z.fog===!0&&Ye.fog!==ce||Ye.numClippingPlanes!==void 0&&(Ye.numClippingPlanes!==me.numPlanes||Ye.numIntersection!==me.numIntersection)||Ye.vertexAlphas!==$e||Ye.vertexTangents!==Qe||Ye.morphTargets!==Xe||Ye.morphNormals!==at||Ye.morphColors!==Mt||Ye.toneMapping!==Gt||Ye.morphTargetsCount!==St)&&(dt=!0):(dt=!0,Ye.__version=Z.version);let ii=Ye.currentProgram;dt===!0&&(ii=Sl(Z,G,W));let Us=!1,ri=!1,Yo=!1,kt=ii.getUniforms(),mi=Ye.uniforms;if(_e.useProgram(ii.program)&&(Us=!0,ri=!0,Yo=!0),Z.id!==w&&(w=Z.id,ri=!0),Us||b!==L){_e.buffers.depth.getReversed()&&L.reversedDepth!==!0&&(L._reversedDepth=!0,L.updateProjectionMatrix()),kt.setValue(B,"projectionMatrix",L.projectionMatrix),kt.setValue(B,"viewMatrix",L.matrixWorldInverse);let Wn=kt.map.cameraPosition;Wn!==void 0&&Wn.setValue(B,se.setFromMatrixPosition(L.matrixWorld)),Ie.logarithmicDepthBuffer&&kt.setValue(B,"logDepthBufFC",2/(Math.log(L.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&kt.setValue(B,"isOrthographic",L.isOrthographicCamera===!0),b!==L&&(b=L,ri=!0,Yo=!0)}if(W.isSkinnedMesh){kt.setOptional(B,W,"bindMatrix"),kt.setOptional(B,W,"bindMatrixInverse");let On=W.skeleton;On&&(On.boneTexture===null&&On.computeBoneTexture(),kt.setValue(B,"boneTexture",On.boneTexture,Oe))}W.isBatchedMesh&&(kt.setOptional(B,W,"batchingTexture"),kt.setValue(B,"batchingTexture",W._matricesTexture,Oe),kt.setOptional(B,W,"batchingIdTexture"),kt.setValue(B,"batchingIdTexture",W._indirectTexture,Oe),kt.setOptional(B,W,"batchingColorTexture"),W._colorsTexture!==null&&kt.setValue(B,"batchingColorTexture",W._colorsTexture,Oe));let gi=Y.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&he.update(W,Y,ii),(ri||Ye.receiveShadow!==W.receiveShadow)&&(Ye.receiveShadow=W.receiveShadow,kt.setValue(B,"receiveShadow",W.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(mi.envMap.value=Le,mi.flipEnvMap.value=Le.isCubeTexture&&Le.isRenderTargetTexture===!1?-1:1),Z.isMeshStandardMaterial&&Z.envMap===null&&G.environment!==null&&(mi.envMapIntensity.value=G.environmentIntensity),ri&&(kt.setValue(B,"toneMappingExposure",v.toneMappingExposure),Ye.needsLights&&Hy(mi,Yo),ce&&Z.fog===!0&&re.refreshFogUniforms(mi,ce),re.refreshMaterialUniforms(mi,Z,O,k,d.state.transmissionRenderTarget[L.id]),Mo.upload(B,Ip(Ye),mi,Oe)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(Mo.upload(B,Ip(Ye),mi,Oe),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&kt.setValue(B,"center",W.center),kt.setValue(B,"modelViewMatrix",W.modelViewMatrix),kt.setValue(B,"normalMatrix",W.normalMatrix),kt.setValue(B,"modelMatrix",W.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let On=Z.uniformsGroups;for(let Wn=0,Ph=On.length;Wn<Ph;Wn++){let Kr=On[Wn];rt.update(Kr,ii),rt.bind(Kr,ii)}}return ii}function Hy(L,G){L.ambientLightColor.needsUpdate=G,L.lightProbe.needsUpdate=G,L.directionalLights.needsUpdate=G,L.directionalLightShadows.needsUpdate=G,L.pointLights.needsUpdate=G,L.pointLightShadows.needsUpdate=G,L.spotLights.needsUpdate=G,L.spotLightShadows.needsUpdate=G,L.rectAreaLights.needsUpdate=G,L.hemisphereLights.needsUpdate=G}function Gy(L){return L.isMeshLambertMaterial||L.isMeshToonMaterial||L.isMeshPhongMaterial||L.isMeshStandardMaterial||L.isShadowMaterial||L.isShaderMaterial&&L.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(L,G,Y){let Z=pe.get(L);Z.__autoAllocateDepthBuffer=L.resolveDepthBuffer===!1,Z.__autoAllocateDepthBuffer===!1&&(Z.__useRenderToTexture=!1),pe.get(L.texture).__webglTexture=G,pe.get(L.depthTexture).__webglTexture=Z.__autoAllocateDepthBuffer?void 0:Y,Z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(L,G){let Y=pe.get(L);Y.__webglFramebuffer=G,Y.__useDefaultFramebuffer=G===void 0};let Wy=B.createFramebuffer();this.setRenderTarget=function(L,G=0,Y=0){M=L,S=G,A=Y;let Z=!0,W=null,ce=!1,Ae=!1;if(L){let Le=pe.get(L);if(Le.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(B.FRAMEBUFFER,null),Z=!1;else if(Le.__webglFramebuffer===void 0)Oe.setupRenderTarget(L);else if(Le.__hasExternalTextures)Oe.rebindTextures(L,pe.get(L.texture).__webglTexture,pe.get(L.depthTexture).__webglTexture);else if(L.depthBuffer){let Xe=L.depthTexture;if(Le.__boundDepthTexture!==Xe){if(Xe!==null&&pe.has(Xe)&&(L.width!==Xe.image.width||L.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Oe.setupDepthRenderbuffer(L)}}let $e=L.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Ae=!0);let Qe=pe.get(L).__webglFramebuffer;L.isWebGLCubeRenderTarget?(Array.isArray(Qe[G])?W=Qe[G][Y]:W=Qe[G],ce=!0):L.samples>0&&Oe.useMultisampledRTT(L)===!1?W=pe.get(L).__webglMultisampledFramebuffer:Array.isArray(Qe)?W=Qe[Y]:W=Qe,E.copy(L.viewport),C.copy(L.scissor),R=L.scissorTest}else E.copy(V).multiplyScalar(O).floor(),C.copy(ee).multiplyScalar(O).floor(),R=de;if(Y!==0&&(W=Wy),_e.bindFramebuffer(B.FRAMEBUFFER,W)&&Z&&_e.drawBuffers(L,W),_e.viewport(E),_e.scissor(C),_e.setScissorTest(R),ce){let Le=pe.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_CUBE_MAP_POSITIVE_X+G,Le.__webglTexture,Y)}else if(Ae){let Le=G;for(let $e=0;$e<L.textures.length;$e++){let Qe=pe.get(L.textures[$e]);B.framebufferTextureLayer(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0+$e,Qe.__webglTexture,Y,Le)}}else if(L!==null&&Y!==0){let Le=pe.get(L.texture);B.framebufferTexture2D(B.FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,Le.__webglTexture,Y)}w=-1},this.readRenderTargetPixels=function(L,G,Y,Z,W,ce,Ae,Fe=0){if(!(L&&L.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Le=pe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le){_e.bindFramebuffer(B.FRAMEBUFFER,Le);try{let $e=L.textures[Fe],Qe=$e.format,Xe=$e.type;if(!Ie.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ie.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}G>=0&&G<=L.width-Z&&Y>=0&&Y<=L.height-W&&(L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Fe),B.readPixels(G,Y,Z,W,He.convert(Qe),He.convert(Xe),ce))}finally{let $e=M!==null?pe.get(M).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(L,G,Y,Z,W,ce,Ae,Fe=0){if(!(L&&L.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Le=pe.get(L).__webglFramebuffer;if(L.isWebGLCubeRenderTarget&&Ae!==void 0&&(Le=Le[Ae]),Le)if(G>=0&&G<=L.width-Z&&Y>=0&&Y<=L.height-W){_e.bindFramebuffer(B.FRAMEBUFFER,Le);let $e=L.textures[Fe],Qe=$e.format,Xe=$e.type;if(!Ie.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ie.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=B.createBuffer();B.bindBuffer(B.PIXEL_PACK_BUFFER,at),B.bufferData(B.PIXEL_PACK_BUFFER,ce.byteLength,B.STREAM_READ),L.textures.length>1&&B.readBuffer(B.COLOR_ATTACHMENT0+Fe),B.readPixels(G,Y,Z,W,He.convert(Qe),He.convert(Xe),0);let Mt=M!==null?pe.get(M).__webglFramebuffer:null;_e.bindFramebuffer(B.FRAMEBUFFER,Mt);let Gt=B.fenceSync(B.SYNC_GPU_COMMANDS_COMPLETE,0);return B.flush(),await rg(B,Gt,4),B.bindBuffer(B.PIXEL_PACK_BUFFER,at),B.getBufferSubData(B.PIXEL_PACK_BUFFER,0,ce),B.deleteBuffer(at),B.deleteSync(Gt),ce}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(L,G=null,Y=0){let Z=Math.pow(2,-Y),W=Math.floor(L.image.width*Z),ce=Math.floor(L.image.height*Z),Ae=G!==null?G.x:0,Fe=G!==null?G.y:0;Oe.setTexture2D(L,0),B.copyTexSubImage2D(B.TEXTURE_2D,Y,0,0,Ae,Fe,W,ce),_e.unbindTexture()};let Xy=B.createFramebuffer(),qy=B.createFramebuffer();this.copyTextureToTexture=function(L,G,Y=null,Z=null,W=0,ce=null){ce===null&&(W!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),ce=W,W=0):ce=0);let Ae,Fe,Le,$e,Qe,Xe,at,Mt,Gt,Ct=L.isCompressedTexture?L.mipmaps[ce]:L.image;if(Y!==null)Ae=Y.max.x-Y.min.x,Fe=Y.max.y-Y.min.y,Le=Y.isBox3?Y.max.z-Y.min.z:1,$e=Y.min.x,Qe=Y.min.y,Xe=Y.isBox3?Y.min.z:0;else{let gi=Math.pow(2,-W);Ae=Math.floor(Ct.width*gi),Fe=Math.floor(Ct.height*gi),L.isDataArrayTexture?Le=Ct.depth:L.isData3DTexture?Le=Math.floor(Ct.depth*gi):Le=1,$e=0,Qe=0,Xe=0}Z!==null?(at=Z.x,Mt=Z.y,Gt=Z.z):(at=0,Mt=0,Gt=0);let St=He.convert(G.format),Ye=He.convert(G.type),Ot;G.isData3DTexture?(Oe.setTexture3D(G,0),Ot=B.TEXTURE_3D):G.isDataArrayTexture||G.isCompressedArrayTexture?(Oe.setTexture2DArray(G,0),Ot=B.TEXTURE_2D_ARRAY):(Oe.setTexture2D(G,0),Ot=B.TEXTURE_2D),B.pixelStorei(B.UNPACK_FLIP_Y_WEBGL,G.flipY),B.pixelStorei(B.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),B.pixelStorei(B.UNPACK_ALIGNMENT,G.unpackAlignment);let dt=B.getParameter(B.UNPACK_ROW_LENGTH),ii=B.getParameter(B.UNPACK_IMAGE_HEIGHT),Us=B.getParameter(B.UNPACK_SKIP_PIXELS),ri=B.getParameter(B.UNPACK_SKIP_ROWS),Yo=B.getParameter(B.UNPACK_SKIP_IMAGES);B.pixelStorei(B.UNPACK_ROW_LENGTH,Ct.width),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,Ct.height),B.pixelStorei(B.UNPACK_SKIP_PIXELS,$e),B.pixelStorei(B.UNPACK_SKIP_ROWS,Qe),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Xe);let kt=L.isDataArrayTexture||L.isData3DTexture,mi=G.isDataArrayTexture||G.isData3DTexture;if(L.isDepthTexture){let gi=pe.get(L),On=pe.get(G),Wn=pe.get(gi.__renderTarget),Ph=pe.get(On.__renderTarget);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Wn.__webglFramebuffer),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,Ph.__webglFramebuffer);for(let Kr=0;Kr<Le;Kr++)kt&&(B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pe.get(L).__webglTexture,W,Xe+Kr),B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,pe.get(G).__webglTexture,ce,Gt+Kr)),B.blitFramebuffer($e,Qe,Ae,Fe,at,Mt,Ae,Fe,B.DEPTH_BUFFER_BIT,B.NEAREST);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else if(W!==0||L.isRenderTargetTexture||pe.has(L)){let gi=pe.get(L),On=pe.get(G);_e.bindFramebuffer(B.READ_FRAMEBUFFER,Xy),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,qy);for(let Wn=0;Wn<Le;Wn++)kt?B.framebufferTextureLayer(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,gi.__webglTexture,W,Xe+Wn):B.framebufferTexture2D(B.READ_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,gi.__webglTexture,W),mi?B.framebufferTextureLayer(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,On.__webglTexture,ce,Gt+Wn):B.framebufferTexture2D(B.DRAW_FRAMEBUFFER,B.COLOR_ATTACHMENT0,B.TEXTURE_2D,On.__webglTexture,ce),W!==0?B.blitFramebuffer($e,Qe,Ae,Fe,at,Mt,Ae,Fe,B.COLOR_BUFFER_BIT,B.NEAREST):mi?B.copyTexSubImage3D(Ot,ce,at,Mt,Gt+Wn,$e,Qe,Ae,Fe):B.copyTexSubImage2D(Ot,ce,at,Mt,$e,Qe,Ae,Fe);_e.bindFramebuffer(B.READ_FRAMEBUFFER,null),_e.bindFramebuffer(B.DRAW_FRAMEBUFFER,null)}else mi?L.isDataTexture||L.isData3DTexture?B.texSubImage3D(Ot,ce,at,Mt,Gt,Ae,Fe,Le,St,Ye,Ct.data):G.isCompressedArrayTexture?B.compressedTexSubImage3D(Ot,ce,at,Mt,Gt,Ae,Fe,Le,St,Ct.data):B.texSubImage3D(Ot,ce,at,Mt,Gt,Ae,Fe,Le,St,Ye,Ct):L.isDataTexture?B.texSubImage2D(B.TEXTURE_2D,ce,at,Mt,Ae,Fe,St,Ye,Ct.data):L.isCompressedTexture?B.compressedTexSubImage2D(B.TEXTURE_2D,ce,at,Mt,Ct.width,Ct.height,St,Ct.data):B.texSubImage2D(B.TEXTURE_2D,ce,at,Mt,Ae,Fe,St,Ye,Ct);B.pixelStorei(B.UNPACK_ROW_LENGTH,dt),B.pixelStorei(B.UNPACK_IMAGE_HEIGHT,ii),B.pixelStorei(B.UNPACK_SKIP_PIXELS,Us),B.pixelStorei(B.UNPACK_SKIP_ROWS,ri),B.pixelStorei(B.UNPACK_SKIP_IMAGES,Yo),ce===0&&G.generateMipmaps&&B.generateMipmap(Ot),_e.unbindTexture()},this.initRenderTarget=function(L){pe.get(L).__webglFramebuffer===void 0&&Oe.setupRenderTarget(L)},this.initTexture=function(L){L.isCubeTexture?Oe.setTextureCube(L,0):L.isData3DTexture?Oe.setTexture3D(L,0):L.isDataArrayTexture||L.isCompressedArrayTexture?Oe.setTexture2DArray(L,0):Oe.setTexture2D(L,0),_e.unbindTexture()},this.resetState=function(){S=0,A=0,M=null,_e.reset(),Te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=lt._getDrawingBufferColorSpace(e),t.unpackColorSpace=lt._getUnpackColorSpace()}};var zg=Math.pow(2,-24),wu=Symbol("SKIP_GENERATION");function z1(n){return n.index?n.index.count:n.attributes.position.count}function $n(n){return z1(n)/3}function V1(n,e=ArrayBuffer){return n>65535?new Uint32Array(new e(4*n)):new Uint16Array(new e(2*n))}function Vg(n,e){if(!n.index){let t=n.attributes.position.count,i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=V1(t,i);n.setIndex(new ht(r,1));for(let s=0;s<t;s++)r[s]=s}}function sd(n,e){let t=$n(n),i=e||n.drawRange,r=i.start/3,s=(i.start+i.count)/3,o=Math.max(0,r),a=Math.min(t,s)-o;return[{offset:Math.floor(o),count:Math.floor(a)}]}function od(n,e){if(!n.groups||!n.groups.length)return sd(n,e);let t=[],i=new Set,r=e||n.drawRange,s=r.start/3,o=(r.start+r.count)/3;for(let l of n.groups){let c=l.start/3,u=(l.start+l.count)/3;i.add(Math.max(s,c)),i.add(Math.min(o,u))}let a=Array.from(i.values()).sort((l,c)=>l-c);for(let l=0;l<a.length-1;l++){let c=a[l],u=a[l+1];t.push({offset:Math.floor(c),count:Math.floor(u-c)})}return t}function Hg(n,e){let t=$n(n),i=od(n,e).sort((o,a)=>o.offset-a.offset),r=i[i.length-1];r.count=Math.min(t-r.offset,r.count);let s=0;return i.forEach(({count:o})=>s+=o),t!==s}function Tu(n,e,t,i,r){let s=1/0,o=1/0,a=1/0,l=-1/0,c=-1/0,u=-1/0,f=1/0,h=1/0,p=1/0,g=-1/0,x=-1/0,m=-1/0;for(let d=e*6,y=(e+t)*6;d<y;d+=6){let _=n[d+0],v=n[d+1],T=_-v,S=_+v;T<s&&(s=T),S>l&&(l=S),_<f&&(f=_),_>g&&(g=_);let A=n[d+2],M=n[d+3],w=A-M,b=A+M;w<o&&(o=w),b>c&&(c=b),A<h&&(h=A),A>x&&(x=A);let E=n[d+4],C=n[d+5],R=E-C,I=E+C;R<a&&(a=R),I>u&&(u=I),E<p&&(p=E),E>m&&(m=E)}i[0]=s,i[1]=o,i[2]=a,i[3]=l,i[4]=c,i[5]=u,r[0]=f,r[1]=h,r[2]=p,r[3]=g,r[4]=x,r[5]=m}function Gg(n,e=null,t=null,i=null){let r=n.attributes.position,s=n.index?n.index.array:null,o=$n(n),a=r.normalized,l;e===null?l=new Float32Array(o*6):l=e,t=t||0,i=i||o;let c=r.array,u=r.offset||0,f=3;r.isInterleavedBufferAttribute&&(f=r.data.stride);let h=["getX","getY","getZ"];for(let p=t;p<t+i;p++){let g=p*3,x=p*6,m=g+0,d=g+1,y=g+2;s&&(m=s[m],d=s[d],y=s[y]),a||(m=m*f+u,d=d*f+u,y=y*f+u);for(let _=0;_<3;_++){let v,T,S;a?(v=r[h[_]](m),T=r[h[_]](d),S=r[h[_]](y)):(v=c[m+_],T=c[d+_],S=c[y+_]);let A=v;T<A&&(A=T),S<A&&(A=S);let M=v;T>M&&(M=T),S>M&&(M=S);let w=(M-A)/2,b=_*2;l[x+b+0]=A+w,l[x+b+1]=w+(Math.abs(A)+w)*zg}}return l}function wt(n,e,t){return t.min.x=e[n],t.min.y=e[n+1],t.min.z=e[n+2],t.max.x=e[n+3],t.max.y=e[n+4],t.max.z=e[n+5],t}function ad(n){let e=-1,t=-1/0;for(let i=0;i<3;i++){let r=n[i+3]-n[i];r>t&&(t=r,e=i)}return e}function ld(n,e){e.set(n)}function cd(n,e,t){let i,r;for(let s=0;s<3;s++){let o=s+3;i=n[s],r=e[s],t[s]=i<r?i:r,i=n[o],r=e[o],t[o]=i>r?i:r}}function Oa(n,e,t){for(let i=0;i<3;i++){let r=e[n+2*i],s=e[n+2*i+1],o=r-s,a=r+s;o<t[i]&&(t[i]=o),a>t[i+3]&&(t[i+3]=a)}}function To(n){let e=n[3]-n[0],t=n[4]-n[1],i=n[5]-n[2];return 2*(e*t+t*i+i*e)}var gr=32,G1=(n,e)=>n.candidate-e.candidate,Vr=new Array(gr).fill().map(()=>({count:0,bounds:new Float32Array(6),rightCacheBounds:new Float32Array(6),leftCacheBounds:new Float32Array(6),candidate:0})),Au=new Float32Array(6);function qg(n,e,t,i,r,s){let o=-1,a=0;if(s===0)o=ad(e),o!==-1&&(a=(e[o]+e[o+3])/2);else if(s===1)o=ad(n),o!==-1&&(a=W1(t,i,r,o));else if(s===2){let l=To(n),c=1.25*r,u=i*6,f=(i+r)*6;for(let h=0;h<3;h++){let p=e[h],m=(e[h+3]-p)/gr;if(r<gr/4){let d=[...Vr];d.length=r;let y=0;for(let v=u;v<f;v+=6,y++){let T=d[y];T.candidate=t[v+2*h],T.count=0;let{bounds:S,leftCacheBounds:A,rightCacheBounds:M}=T;for(let w=0;w<3;w++)M[w]=1/0,M[w+3]=-1/0,A[w]=1/0,A[w+3]=-1/0,S[w]=1/0,S[w+3]=-1/0;Oa(v,t,S)}d.sort(G1);let _=r;for(let v=0;v<_;v++){let T=d[v];for(;v+1<_&&d[v+1].candidate===T.candidate;)d.splice(v+1,1),_--}for(let v=u;v<f;v+=6){let T=t[v+2*h];for(let S=0;S<_;S++){let A=d[S];T>=A.candidate?Oa(v,t,A.rightCacheBounds):(Oa(v,t,A.leftCacheBounds),A.count++)}}for(let v=0;v<_;v++){let T=d[v],S=T.count,A=r-T.count,M=T.leftCacheBounds,w=T.rightCacheBounds,b=0;S!==0&&(b=To(M)/l);let E=0;A!==0&&(E=To(w)/l);let C=1+1.25*(b*S+E*A);C<c&&(o=h,c=C,a=T.candidate)}}else{for(let _=0;_<gr;_++){let v=Vr[_];v.count=0,v.candidate=p+m+_*m;let T=v.bounds;for(let S=0;S<3;S++)T[S]=1/0,T[S+3]=-1/0}for(let _=u;_<f;_+=6){let S=~~((t[_+2*h]-p)/m);S>=gr&&(S=gr-1);let A=Vr[S];A.count++,Oa(_,t,A.bounds)}let d=Vr[gr-1];ld(d.bounds,d.rightCacheBounds);for(let _=gr-2;_>=0;_--){let v=Vr[_],T=Vr[_+1];cd(v.bounds,T.rightCacheBounds,v.rightCacheBounds)}let y=0;for(let _=0;_<gr-1;_++){let v=Vr[_],T=v.count,S=v.bounds,M=Vr[_+1].rightCacheBounds;T!==0&&(y===0?ld(S,Au):cd(S,Au,Au)),y+=T;let w=0,b=0;y!==0&&(w=To(Au)/l);let E=r-y;E!==0&&(b=To(M)/l);let C=1+1.25*(w*y+b*E);C<c&&(o=h,c=C,a=v.candidate)}}}}else console.warn(`MeshBVH: Invalid build strategy value ${s} used.`);return{axis:o,pos:a}}function W1(n,e,t,i){let r=0;for(let s=e,o=e+t;s<o;s++)r+=n[s*6+i*2];return r/t}var Ao=class{constructor(){this.boundingData=new Float32Array(6)}};function Yg(n,e,t,i,r,s){let o=i,a=i+r-1,l=s.pos,c=s.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){for(let u=0;u<3;u++){let f=e[o*3+u];e[o*3+u]=e[a*3+u],e[a*3+u]=f}for(let u=0;u<6;u++){let f=t[o*6+u];t[o*6+u]=t[a*6+u],t[a*6+u]=f}o++,a--}else return o}}function Zg(n,e,t,i,r,s){let o=i,a=i+r-1,l=s.pos,c=s.axis*2;for(;;){for(;o<=a&&t[o*6+c]<l;)o++;for(;o<=a&&t[a*6+c]>=l;)a--;if(o<a){let u=n[o];n[o]=n[a],n[a]=u;for(let f=0;f<6;f++){let h=t[o*6+f];t[o*6+f]=t[a*6+f],t[a*6+f]=h}o++,a--}else return o}}function Vt(n,e){return e[n+15]===65535}function Yt(n,e){return e[n+6]}function rn(n,e){return e[n+14]}function gn(n){return n+8}function xn(n,e){return e[n+6]}function Eu(n,e){return e[n+7]}var $g,ka,Cu,Jg,X1=Math.pow(2,32);function Ru(n){return"count"in n?1:1+Ru(n.left)+Ru(n.right)}function Kg(n,e,t){return $g=new Float32Array(t),ka=new Uint32Array(t),Cu=new Uint16Array(t),Jg=new Uint8Array(t),ud(n,e)}function ud(n,e){let t=n/4,i=n/2,r="count"in e,s=e.boundingData;for(let o=0;o<6;o++)$g[t+o]=s[o];if(r)if(e.buffer){let o=e.buffer;Jg.set(new Uint8Array(o),n);for(let a=n,l=n+o.byteLength;a<l;a+=32){let c=a/2;Vt(c,Cu)||(ka[a/4+6]+=t)}return n+o.byteLength}else{let o=e.offset,a=e.count;return ka[t+6]=o,Cu[i+14]=a,Cu[i+15]=65535,n+32}else{let o=e.left,a=e.right,l=e.splitAxis,c;if(c=ud(n+32,o),c/4>X1)throw new Error("MeshBVH: Cannot store child pointer greater than 32 bits.");return ka[t+6]=c/4,c=ud(c,a),ka[t+7]=l,c}}function q1(n,e){let t=(n.index?n.index.count:n.attributes.position.count)/3,i=t>2**16,r=i?4:2,s=e?new SharedArrayBuffer(t*r):new ArrayBuffer(t*r),o=i?new Uint32Array(s):new Uint16Array(s);for(let a=0,l=o.length;a<l;a++)o[a]=a;return o}function Y1(n,e,t,i,r){let{maxDepth:s,verbose:o,maxLeafTris:a,strategy:l,onProgress:c,indirect:u}=r,f=n._indirectBuffer,h=n.geometry,p=h.index?h.index.array:null,g=u?Zg:Yg,x=$n(h),m=new Float32Array(6),d=!1,y=new Ao;return Tu(e,t,i,y.boundingData,m),v(y,t,i,m),y;function _(T){c&&c(T/x)}function v(T,S,A,M=null,w=0){if(!d&&w>=s&&(d=!0,o&&(console.warn(`MeshBVH: Max depth of ${s} reached when generating BVH. Consider increasing maxDepth.`),console.warn(h))),A<=a||w>=s)return _(S+A),T.offset=S,T.count=A,T;let b=qg(T.boundingData,M,e,S,A,l);if(b.axis===-1)return _(S+A),T.offset=S,T.count=A,T;let E=g(f,p,e,S,A,b);if(E===S||E===S+A)_(S+A),T.offset=S,T.count=A;else{T.splitAxis=b.axis;let C=new Ao,R=S,I=E-S;T.left=C,Tu(e,R,I,C.boundingData,m),v(C,R,I,m,w+1);let D=new Ao,U=E,k=A-I;T.right=D,Tu(e,U,k,D.boundingData,m),v(D,U,k,m,w+1)}return T}}function jg(n,e){let t=n.geometry;e.indirect&&(n._indirectBuffer=q1(t,e.useSharedArrayBuffer),Hg(t,e.range)&&!e.verbose&&console.warn('MeshBVH: Provided geometry contains groups or a range that do not fully span the vertex contents while using the "indirect" option. BVH may incorrectly report intersections on unrendered portions of the geometry.')),n._indirectBuffer||Vg(t,e);let i=e.useSharedArrayBuffer?SharedArrayBuffer:ArrayBuffer,r=sd(t,e.range),s=Gg(t,null,r[0].offset,r[0].count),o=e.indirect?r:od(t,e.range);n._roots=o.map(a=>{let l=Y1(n,s,a.offset,a.count,e),c=Ru(l),u=new i(32*c);return Kg(0,l,u),u})}var Jn=class{constructor(){this.min=1/0,this.max=-1/0}setFromPointsField(e,t){let i=1/0,r=-1/0;for(let s=0,o=e.length;s<o;s++){let l=e[s][t];i=l<i?l:i,r=l>r?l:r}this.min=i,this.max=r}setFromPoints(e,t){let i=1/0,r=-1/0;for(let s=0,o=t.length;s<o;s++){let a=t[s],l=e.dot(a);i=l<i?l:i,r=l>r?l:r}this.min=i,this.max=r}isSeparated(e){return this.min>e.max||e.min>this.max}};Jn.prototype.setFromBox=(function(){let n=new F;return function(t,i){let r=i.min,s=i.max,o=1/0,a=-1/0;for(let l=0;l<=1;l++)for(let c=0;c<=1;c++)for(let u=0;u<=1;u++){n.x=r.x*l+s.x*(1-l),n.y=r.y*c+s.y*(1-c),n.z=r.z*u+s.z*(1-u);let f=t.dot(n);o=Math.min(f,o),a=Math.max(f,a)}this.min=o,this.max=a}})();var s2=(function(){let n=new Jn;return function(t,i){let r=t.points,s=t.satAxes,o=t.satBounds,a=i.points,l=i.satAxes,c=i.satBounds;for(let u=0;u<3;u++){let f=o[u],h=s[u];if(n.setFromPoints(h,a),f.isSeparated(n))return!1}for(let u=0;u<3;u++){let f=c[u],h=l[u];if(n.setFromPoints(h,r),f.isSeparated(n))return!1}}})();var Z1=(function(){let n=new F,e=new F,t=new F;return function(r,s,o){let a=r.start,l=n,c=s.start,u=e;t.subVectors(a,c),n.subVectors(r.end,r.start),e.subVectors(s.end,s.start);let f=t.dot(u),h=u.dot(l),p=u.dot(u),g=t.dot(l),m=l.dot(l)*p-h*h,d,y;m!==0?d=(f*h-g*p)/m:d=0,y=(f+d*h)/p,o.x=d,o.y=y}})(),Va=(function(){let n=new Ke,e=new F,t=new F;return function(r,s,o,a){Z1(r,s,n);let l=n.x,c=n.y;if(l>=0&&l<=1&&c>=0&&c<=1){r.at(l,o),s.at(c,a);return}else if(l>=0&&l<=1){c<0?s.at(0,a):s.at(1,a),r.closestPointToPoint(a,!0,o);return}else if(c>=0&&c<=1){l<0?r.at(0,o):r.at(1,o),s.closestPointToPoint(o,!0,a);return}else{let u;l<0?u=r.start:u=r.end;let f;c<0?f=s.start:f=s.end;let h=e,p=t;if(r.closestPointToPoint(f,!0,e),s.closestPointToPoint(u,!0,t),h.distanceToSquared(f)<=p.distanceToSquared(u)){o.copy(h),a.copy(f);return}else{o.copy(u),a.copy(p);return}}}})(),Qg=(function(){let n=new F,e=new F,t=new Sn,i=new Vn;return function(s,o){let{radius:a,center:l}=s,{a:c,b:u,c:f}=o;if(i.start=c,i.end=u,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a||(i.start=c,i.end=f,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a)||(i.start=u,i.end=f,i.closestPointToPoint(l,!0,n).distanceTo(l)<=a))return!0;let x=o.getPlane(t);if(Math.abs(x.distanceToPoint(l))<=a){let d=x.projectPoint(l,e);if(o.containsPoint(d))return!0}return!1}})();var $1=["x","y","z"],xr=1e-15,e0=xr*xr;function Mi(n){return Math.abs(n)<xr}var En=class extends wn{constructor(...e){super(...e),this.isExtendedTriangle=!0,this.satAxes=new Array(4).fill().map(()=>new F),this.satBounds=new Array(4).fill().map(()=>new Jn),this.points=[this.a,this.b,this.c],this.plane=new Sn,this.isDegenerateIntoSegment=!1,this.isDegenerateIntoPoint=!1,this.degenerateSegment=new Vn,this.needsUpdate=!0}intersectsSphere(e){return Qg(e,this)}update(){let e=this.a,t=this.b,i=this.c,r=this.points,s=this.satAxes,o=this.satBounds,a=s[0],l=o[0];this.getNormal(a),l.setFromPoints(a,r);let c=s[1],u=o[1];c.subVectors(e,t),u.setFromPoints(c,r);let f=s[2],h=o[2];f.subVectors(t,i),h.setFromPoints(f,r);let p=s[3],g=o[3];p.subVectors(i,e),g.setFromPoints(p,r);let x=c.length(),m=f.length(),d=p.length();this.isDegenerateIntoPoint=!1,this.isDegenerateIntoSegment=!1,x<xr?m<xr||d<xr?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(e),this.degenerateSegment.end.copy(i)):m<xr?d<xr?this.isDegenerateIntoPoint=!0:(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(t),this.degenerateSegment.end.copy(e)):d<xr&&(this.isDegenerateIntoSegment=!0,this.degenerateSegment.start.copy(i),this.degenerateSegment.end.copy(t)),this.plane.setFromNormalAndCoplanarPoint(a,e),this.needsUpdate=!1}};En.prototype.closestPointToSegment=(function(){let n=new F,e=new F,t=new Vn;return function(r,s=null,o=null){let{start:a,end:l}=r,c=this.points,u,f=1/0;for(let h=0;h<3;h++){let p=(h+1)%3;t.start.copy(c[h]),t.end.copy(c[p]),Va(t,r,n,e),u=n.distanceToSquared(e),u<f&&(f=u,s&&s.copy(n),o&&o.copy(e))}return this.closestPointToPoint(a,n),u=a.distanceToSquared(n),u<f&&(f=u,s&&s.copy(n),o&&o.copy(a)),this.closestPointToPoint(l,n),u=l.distanceToSquared(n),u<f&&(f=u,s&&s.copy(n),o&&o.copy(l)),Math.sqrt(f)}})();En.prototype.intersectsTriangle=(function(){let n=new En,e=new Jn,t=new Jn,i=new F,r=new F,s=new F,o=new F,a=new Vn,l=new Vn,c=new F,u=new Ke,f=new Ke;function h(_,v,T,S){let A=i;!_.isDegenerateIntoPoint&&!_.isDegenerateIntoSegment?A.copy(_.plane.normal):A.copy(v.plane.normal);let M=_.satBounds,w=_.satAxes;for(let C=1;C<4;C++){let R=M[C],I=w[C];if(e.setFromPoints(I,v.points),R.isSeparated(e)||(o.copy(A).cross(I),e.setFromPoints(o,_.points),t.setFromPoints(o,v.points),e.isSeparated(t)))return!1}let b=v.satBounds,E=v.satAxes;for(let C=1;C<4;C++){let R=b[C],I=E[C];if(e.setFromPoints(I,_.points),R.isSeparated(e)||(o.crossVectors(A,I),e.setFromPoints(o,_.points),t.setFromPoints(o,v.points),e.isSeparated(t)))return!1}return T&&(S||console.warn("ExtendedTriangle.intersectsTriangle: Triangles are coplanar which does not support an output edge. Setting edge to 0, 0, 0."),T.start.set(0,0,0),T.end.set(0,0,0)),!0}function p(_,v,T,S,A,M,w,b,E,C,R){let I=w/(w-b);C.x=S+(A-S)*I,R.start.subVectors(v,_).multiplyScalar(I).add(_),I=w/(w-E),C.y=S+(M-S)*I,R.end.subVectors(T,_).multiplyScalar(I).add(_)}function g(_,v,T,S,A,M,w,b,E,C,R){if(A>0)p(_.c,_.a,_.b,S,v,T,E,w,b,C,R);else if(M>0)p(_.b,_.a,_.c,T,v,S,b,w,E,C,R);else if(b*E>0||w!=0)p(_.a,_.b,_.c,v,T,S,w,b,E,C,R);else if(b!=0)p(_.b,_.a,_.c,T,v,S,b,w,E,C,R);else if(E!=0)p(_.c,_.a,_.b,S,v,T,E,w,b,C,R);else return!0;return!1}function x(_,v,T,S){let A=v.degenerateSegment,M=_.plane.distanceToPoint(A.start),w=_.plane.distanceToPoint(A.end);return Mi(M)?Mi(w)?h(_,v,T,S):(T&&(T.start.copy(A.start),T.end.copy(A.start)),_.containsPoint(A.start)):Mi(w)?(T&&(T.start.copy(A.end),T.end.copy(A.end)),_.containsPoint(A.end)):_.plane.intersectLine(A,i)!=null?(T&&(T.start.copy(i),T.end.copy(i)),_.containsPoint(i)):!1}function m(_,v,T){let S=v.a;return Mi(_.plane.distanceToPoint(S))&&_.containsPoint(S)?(T&&(T.start.copy(S),T.end.copy(S)),!0):!1}function d(_,v,T){let S=_.degenerateSegment,A=v.a;return S.closestPointToPoint(A,!0,i),A.distanceToSquared(i)<e0?(T&&(T.start.copy(A),T.end.copy(A)),!0):!1}function y(_,v,T,S){if(_.isDegenerateIntoSegment)if(v.isDegenerateIntoSegment){let A=_.degenerateSegment,M=v.degenerateSegment,w=r,b=s;A.delta(w),M.delta(b);let E=i.subVectors(M.start,A.start),C=w.x*b.y-w.y*b.x;if(Mi(C))return!1;let R=(E.x*b.y-E.y*b.x)/C,I=-(w.x*E.y-w.y*E.x)/C;if(R<0||R>1||I<0||I>1)return!1;let D=A.start.z+w.z*R,U=M.start.z+b.z*I;return Mi(D-U)?(T&&(T.start.copy(A.start).addScaledVector(w,R),T.end.copy(A.start).addScaledVector(w,R)),!0):!1}else return v.isDegenerateIntoPoint?d(_,v,T):x(v,_,T,S);else{if(_.isDegenerateIntoPoint)return v.isDegenerateIntoPoint?v.a.distanceToSquared(_.a)<e0?(T&&(T.start.copy(_.a),T.end.copy(_.a)),!0):!1:v.isDegenerateIntoSegment?d(v,_,T):m(v,_,T);if(v.isDegenerateIntoPoint)return m(_,v,T);if(v.isDegenerateIntoSegment)return x(_,v,T,S)}}return function(v,T=null,S=!1){this.needsUpdate&&this.update(),v.isExtendedTriangle?v.needsUpdate&&v.update():(n.copy(v),n.update(),v=n);let A=y(this,v,T,S);if(A!==void 0)return A;let M=this.plane,w=v.plane,b=w.distanceToPoint(this.a),E=w.distanceToPoint(this.b),C=w.distanceToPoint(this.c);Mi(b)&&(b=0),Mi(E)&&(E=0),Mi(C)&&(C=0);let R=b*E,I=b*C;if(R>0&&I>0)return!1;let D=M.distanceToPoint(v.a),U=M.distanceToPoint(v.b),k=M.distanceToPoint(v.c);Mi(D)&&(D=0),Mi(U)&&(U=0),Mi(k)&&(k=0);let O=D*U,q=D*k;if(O>0&&q>0)return!1;r.copy(M.normal),s.copy(w.normal);let j=r.cross(s),V=0,ee=Math.abs(j.x),de=Math.abs(j.y);de>ee&&(ee=de,V=1),Math.abs(j.z)>ee&&(V=2);let le=$1[V],H=this.a[le],$=this.b[le],se=this.c[le],ge=v.a[le],Q=v.b[le],oe=v.c[le];if(g(this,H,$,se,R,I,b,E,C,u,a))return h(this,v,T,S);if(g(v,ge,Q,oe,O,q,D,U,k,f,l))return h(this,v,T,S);if(u.y<u.x){let Me=u.y;u.y=u.x,u.x=Me,c.copy(a.start),a.start.copy(a.end),a.end.copy(c)}if(f.y<f.x){let Me=f.y;f.y=f.x,f.x=Me,c.copy(l.start),l.start.copy(l.end),l.end.copy(c)}return u.y<f.x||f.y<u.x?!1:(T&&(f.x>u.x?T.start.copy(l.start):T.start.copy(a.start),f.y<u.y?T.end.copy(l.end):T.end.copy(a.end)),!0)}})();En.prototype.distanceToPoint=(function(){let n=new F;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();En.prototype.distanceToTriangle=(function(){let n=new F,e=new F,t=["a","b","c"],i=new Vn,r=new Vn;return function(o,a=null,l=null){let c=a||l?i:null;if(this.intersectsTriangle(o,c))return(a||l)&&(a&&c.getCenter(a),l&&c.getCenter(l)),0;let u=1/0;for(let f=0;f<3;f++){let h,p=t[f],g=o[p];this.closestPointToPoint(g,n),h=g.distanceToSquared(n),h<u&&(u=h,a&&a.copy(n),l&&l.copy(g));let x=this[p];o.closestPointToPoint(x,n),h=x.distanceToSquared(n),h<u&&(u=h,a&&a.copy(x),l&&l.copy(n))}for(let f=0;f<3;f++){let h=t[f],p=t[(f+1)%3];i.set(this[h],this[p]);for(let g=0;g<3;g++){let x=t[g],m=t[(g+1)%3];r.set(o[x],o[m]),Va(i,r,n,e);let d=n.distanceToSquared(e);d<u&&(u=d,a&&a.copy(n),l&&l.copy(e))}}return Math.sqrt(u)}})();var Xt=class{constructor(e,t,i){this.isOrientedBox=!0,this.min=new F,this.max=new F,this.matrix=new De,this.invMatrix=new De,this.points=new Array(8).fill().map(()=>new F),this.satAxes=new Array(3).fill().map(()=>new F),this.satBounds=new Array(3).fill().map(()=>new Jn),this.alignedSatBounds=new Array(3).fill().map(()=>new Jn),this.needsUpdate=!1,e&&this.min.copy(e),t&&this.max.copy(t),i&&this.matrix.copy(i)}set(e,t,i){this.min.copy(e),this.max.copy(t),this.matrix.copy(i),this.needsUpdate=!0}copy(e){this.min.copy(e.min),this.max.copy(e.max),this.matrix.copy(e.matrix),this.needsUpdate=!0}};Xt.prototype.update=(function(){return function(){let e=this.matrix,t=this.min,i=this.max,r=this.points;for(let c=0;c<=1;c++)for(let u=0;u<=1;u++)for(let f=0;f<=1;f++){let h=1*c|2*u|4*f,p=r[h];p.x=c?i.x:t.x,p.y=u?i.y:t.y,p.z=f?i.z:t.z,p.applyMatrix4(e)}let s=this.satBounds,o=this.satAxes,a=r[0];for(let c=0;c<3;c++){let u=o[c],f=s[c],h=1<<c,p=r[h];u.subVectors(a,p),f.setFromPoints(u,r)}let l=this.alignedSatBounds;l[0].setFromPointsField(r,"x"),l[1].setFromPointsField(r,"y"),l[2].setFromPointsField(r,"z"),this.invMatrix.copy(this.matrix).invert(),this.needsUpdate=!1}})();Xt.prototype.intersectsBox=(function(){let n=new Jn;return function(t){this.needsUpdate&&this.update();let i=t.min,r=t.max,s=this.satBounds,o=this.satAxes,a=this.alignedSatBounds;if(n.min=i.x,n.max=r.x,a[0].isSeparated(n)||(n.min=i.y,n.max=r.y,a[1].isSeparated(n))||(n.min=i.z,n.max=r.z,a[2].isSeparated(n)))return!1;for(let l=0;l<3;l++){let c=o[l],u=s[l];if(n.setFromBox(c,t),u.isSeparated(n))return!1}return!0}})();Xt.prototype.intersectsTriangle=(function(){let n=new En,e=new Array(3),t=new Jn,i=new Jn,r=new F;return function(o){this.needsUpdate&&this.update(),o.isExtendedTriangle?o.needsUpdate&&o.update():(n.copy(o),n.update(),o=n);let a=this.satBounds,l=this.satAxes;e[0]=o.a,e[1]=o.b,e[2]=o.c;for(let h=0;h<3;h++){let p=a[h],g=l[h];if(t.setFromPoints(g,e),p.isSeparated(t))return!1}let c=o.satBounds,u=o.satAxes,f=this.points;for(let h=0;h<3;h++){let p=c[h],g=u[h];if(t.setFromPoints(g,f),p.isSeparated(t))return!1}for(let h=0;h<3;h++){let p=l[h];for(let g=0;g<4;g++){let x=u[g];if(r.crossVectors(p,x),t.setFromPoints(r,e),i.setFromPoints(r,f),t.isSeparated(i))return!1}}return!0}})();Xt.prototype.closestPointToPoint=(function(){return function(e,t){return this.needsUpdate&&this.update(),t.copy(e).applyMatrix4(this.invMatrix).clamp(this.min,this.max).applyMatrix4(this.matrix),t}})();Xt.prototype.distanceToPoint=(function(){let n=new F;return function(t){return this.closestPointToPoint(t,n),t.distanceTo(n)}})();Xt.prototype.distanceToBox=(function(){let n=["x","y","z"],e=new Array(12).fill().map(()=>new Vn),t=new Array(12).fill().map(()=>new Vn),i=new F,r=new F;return function(o,a=0,l=null,c=null){if(this.needsUpdate&&this.update(),this.intersectsBox(o))return(l||c)&&(o.getCenter(r),this.closestPointToPoint(r,i),o.closestPointToPoint(i,r),l&&l.copy(i),c&&c.copy(r)),0;let u=a*a,f=o.min,h=o.max,p=this.points,g=1/0;for(let m=0;m<8;m++){let d=p[m];r.copy(d).clamp(f,h);let y=d.distanceToSquared(r);if(y<g&&(g=y,l&&l.copy(d),c&&c.copy(r),y<u))return Math.sqrt(y)}let x=0;for(let m=0;m<3;m++)for(let d=0;d<=1;d++)for(let y=0;y<=1;y++){let _=(m+1)%3,v=(m+2)%3,T=d<<_|y<<v,S=1<<m|d<<_|y<<v,A=p[T],M=p[S];e[x].set(A,M);let b=n[m],E=n[_],C=n[v],R=t[x],I=R.start,D=R.end;I[b]=f[b],I[E]=d?f[E]:h[E],I[C]=y?f[C]:h[E],D[b]=h[b],D[E]=d?f[E]:h[E],D[C]=y?f[C]:h[E],x++}for(let m=0;m<=1;m++)for(let d=0;d<=1;d++)for(let y=0;y<=1;y++){r.x=m?h.x:f.x,r.y=d?h.y:f.y,r.z=y?h.z:f.z,this.closestPointToPoint(r,i);let _=r.distanceToSquared(i);if(_<g&&(g=_,l&&l.copy(i),c&&c.copy(r),_<u))return Math.sqrt(_)}for(let m=0;m<12;m++){let d=e[m];for(let y=0;y<12;y++){let _=t[y];Va(d,_,i,r);let v=i.distanceToSquared(r);if(v<g&&(g=v,l&&l.copy(i),c&&c.copy(r),v<u))return Math.sqrt(v)}}return Math.sqrt(g)}})();var Hr=class{constructor(e){this._getNewPrimitive=e,this._primitives=[]}getPrimitive(){let e=this._primitives;return e.length===0?this._getNewPrimitive():e.pop()}releasePrimitive(e){this._primitives.push(e)}};var hd=class extends Hr{constructor(){super(()=>new En)}},Hn=new hd;var fd=class{constructor(){this.float32Array=null,this.uint16Array=null,this.uint32Array=null;let e=[],t=null;this.setBuffer=i=>{t&&e.push(t),t=i,this.float32Array=new Float32Array(i),this.uint16Array=new Uint16Array(i),this.uint32Array=new Uint32Array(i)},this.clearBuffer=()=>{t=null,this.float32Array=null,this.uint16Array=null,this.uint32Array=null,e.length!==0&&this.setBuffer(e.pop())}}},ft=new fd;var Gr,Co,Eo=[],Pu=new Hr(()=>new ct);function t0(n,e,t,i,r,s){Gr=Pu.getPrimitive(),Co=Pu.getPrimitive(),Eo.push(Gr,Co),ft.setBuffer(n._roots[e]);let o=dd(0,n.geometry,t,i,r,s);ft.clearBuffer(),Pu.releasePrimitive(Gr),Pu.releasePrimitive(Co),Eo.pop(),Eo.pop();let a=Eo.length;return a>0&&(Co=Eo[a-1],Gr=Eo[a-2]),o}function dd(n,e,t,i,r=null,s=0,o=0){let{float32Array:a,uint16Array:l,uint32Array:c}=ft,u=n*2;if(Vt(u,l)){let h=Yt(n,c),p=rn(u,l);return wt(n,a,Gr),i(h,p,!1,o,s+n,Gr)}else{let b=function(C){let{uint16Array:R,uint32Array:I}=ft,D=C*2;for(;!Vt(D,R);)C=gn(C),D=C*2;return Yt(C,I)},E=function(C){let{uint16Array:R,uint32Array:I}=ft,D=C*2;for(;!Vt(D,R);)C=xn(C,I),D=C*2;return Yt(C,I)+rn(D,R)},h=gn(n),p=xn(n,c),g=h,x=p,m,d,y,_;if(r&&(y=Gr,_=Co,wt(g,a,y),wt(x,a,_),m=r(y),d=r(_),d<m)){g=p,x=h;let C=m;m=d,d=C,y=_}y||(y=Gr,wt(g,a,y));let v=Vt(g*2,l),T=t(y,v,m,o+1,s+g),S;if(T===2){let C=b(g),I=E(g)-C;S=i(C,I,!0,o+1,s+g,y)}else S=T&&dd(g,e,t,i,r,s,o+1);if(S)return!0;_=Co,wt(x,a,_);let A=Vt(x*2,l),M=t(_,A,d,o+1,s+x),w;if(M===2){let C=b(x),I=E(x)-C;w=i(C,I,!0,o+1,s+x,_)}else w=M&&dd(x,e,t,i,r,s,o+1);return!!w}}var Ha=new F,md=new F;function n0(n,e,t={},i=0,r=1/0){let s=i*i,o=r*r,a=1/0,l=null;if(n.shapecast({boundsTraverseOrder:u=>(Ha.copy(e).clamp(u.min,u.max),Ha.distanceToSquared(e)),intersectsBounds:(u,f,h)=>h<a&&h<o,intersectsTriangle:(u,f)=>{u.closestPointToPoint(e,Ha);let h=e.distanceToSquared(Ha);return h<a&&(md.copy(Ha),a=h,l=f),h<s}}),a===1/0)return null;let c=Math.sqrt(a);return t.point?t.point.copy(md):t.point=md.clone(),t.distance=c,t.faceIndex=l,t}var Lu=parseInt("180")>=169,K1=parseInt("180")<=161,vs=new F,_s=new F,Ms=new F,Du=new Ke,Uu=new Ke,Nu=new Ke,i0=new F,r0=new F,s0=new F,Ga=new F;function j1(n,e,t,i,r,s,o,a){let l;if(s===An?l=n.intersectTriangle(i,t,e,!0,r):l=n.intersectTriangle(e,t,i,s!==Wt,r),l===null)return null;let c=n.origin.distanceTo(r);return c<o||c>a?null:{distance:c,point:r.clone()}}function Q1(n,e,t,i,r,s,o,a,l,c,u){vs.fromBufferAttribute(e,s),_s.fromBufferAttribute(e,o),Ms.fromBufferAttribute(e,a);let f=j1(n,vs,_s,Ms,Ga,l,c,u);if(f){if(i){Du.fromBufferAttribute(i,s),Uu.fromBufferAttribute(i,o),Nu.fromBufferAttribute(i,a),f.uv=new Ke;let p=wn.getInterpolation(Ga,vs,_s,Ms,Du,Uu,Nu,f.uv);Lu||(f.uv=p)}if(r){Du.fromBufferAttribute(r,s),Uu.fromBufferAttribute(r,o),Nu.fromBufferAttribute(r,a),f.uv1=new Ke;let p=wn.getInterpolation(Ga,vs,_s,Ms,Du,Uu,Nu,f.uv1);Lu||(f.uv1=p),K1&&(f.uv2=f.uv1)}if(t){i0.fromBufferAttribute(t,s),r0.fromBufferAttribute(t,o),s0.fromBufferAttribute(t,a),f.normal=new F;let p=wn.getInterpolation(Ga,vs,_s,Ms,i0,r0,s0,f.normal);f.normal.dot(n.direction)>0&&f.normal.multiplyScalar(-1),Lu||(f.normal=p)}let h={a:s,b:o,c:a,normal:new F,materialIndex:0};if(wn.getNormal(vs,_s,Ms,h.normal),f.face=h,f.faceIndex=s,Lu){let p=new F;wn.getBarycoord(Ga,vs,_s,Ms,p),f.barycoord=p}}return f}function Ro(n,e,t,i,r,s,o){let a=i*3,l=a+0,c=a+1,u=a+2,f=n.index;n.index&&(l=f.getX(l),c=f.getX(c),u=f.getX(u));let{position:h,normal:p,uv:g,uv1:x}=n.attributes,m=Q1(t,h,p,g,x,l,c,u,e,s,o);return m?(m.faceIndex=i,r&&r.push(m),m):null}function Tt(n,e,t,i){let r=n.a,s=n.b,o=n.c,a=e,l=e+1,c=e+2;t&&(a=t.getX(a),l=t.getX(l),c=t.getX(c)),r.x=i.getX(a),r.y=i.getY(a),r.z=i.getZ(a),s.x=i.getX(l),s.y=i.getY(l),s.z=i.getZ(l),o.x=i.getX(c),o.y=i.getY(c),o.z=i.getZ(c)}function o0(n,e,t,i,r,s,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,f=i+r;u<f;u++)Ro(l,e,t,u,s,o,a)}function a0(n,e,t,i,r,s,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let f=i,h=i+r;f<h;f++){let p;p=Ro(a,e,t,f,null,s,o),p&&p.distance<c&&(u=p,c=p.distance)}return u}function l0(n,e,t,i,r,s,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,f=e+n;u<f;u++){let h;if(h=u,Tt(o,h*3,l,c),o.needsUpdate=!0,i(o,h,r,s))return!0}return!1}function c0(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,r=t.attributes.position,s,o,a,l,c=0,u=n._roots;for(let h=0,p=u.length;h<p;h++)s=u[h],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),f(0,c),c+=s.byteLength;function f(h,p,g=!1){let x=h*2;if(a[x+15]===65535){let d=o[h+6],y=a[x+14],_=1/0,v=1/0,T=1/0,S=-1/0,A=-1/0,M=-1/0;for(let w=3*d,b=3*(d+y);w<b;w++){let E=i[w],C=r.getX(E),R=r.getY(E),I=r.getZ(E);C<_&&(_=C),C>S&&(S=C),R<v&&(v=R),R>A&&(A=R),I<T&&(T=I),I>M&&(M=I)}return l[h+0]!==_||l[h+1]!==v||l[h+2]!==T||l[h+3]!==S||l[h+4]!==A||l[h+5]!==M?(l[h+0]=_,l[h+1]=v,l[h+2]=T,l[h+3]=S,l[h+4]=A,l[h+5]=M,!0):!1}else{let d=h+8,y=o[h+6],_=d+p,v=y+p,T=g,S=!1,A=!1;e?T||(S=e.has(_),A=e.has(v),T=!S&&!A):(S=!0,A=!0);let M=T||S,w=T||A,b=!1;M&&(b=f(d,p,T));let E=!1;w&&(E=f(y,p,T));let C=b||E;if(C)for(let R=0;R<3;R++){let I=d+R,D=y+R,U=l[I],k=l[I+3],O=l[D],q=l[D+3];l[h+R]=U<O?U:O,l[h+R+3]=k>q?k:q}return C}}}function bi(n,e,t,i,r){let s,o,a,l,c,u,f=1/t.direction.x,h=1/t.direction.y,p=1/t.direction.z,g=t.origin.x,x=t.origin.y,m=t.origin.z,d=e[n],y=e[n+3],_=e[n+1],v=e[n+3+1],T=e[n+2],S=e[n+3+2];return f>=0?(s=(d-g)*f,o=(y-g)*f):(s=(y-g)*f,o=(d-g)*f),h>=0?(a=(_-x)*h,l=(v-x)*h):(a=(v-x)*h,l=(_-x)*h),s>l||a>o||((a>s||isNaN(s))&&(s=a),(l<o||isNaN(o))&&(o=l),p>=0?(c=(T-m)*p,u=(S-m)*p):(c=(S-m)*p,u=(T-m)*p),s>u||c>o)?!1:((c>s||s!==s)&&(s=c),(u<o||o!==o)&&(o=u),s<=r&&o>=i)}function u0(n,e,t,i,r,s,o,a){let{geometry:l,_indirectBuffer:c}=n;for(let u=i,f=i+r;u<f;u++){let h=c?c[u]:u;Ro(l,e,t,h,s,o,a)}}function h0(n,e,t,i,r,s,o){let{geometry:a,_indirectBuffer:l}=n,c=1/0,u=null;for(let f=i,h=i+r;f<h;f++){let p;p=Ro(a,e,t,l?l[f]:f,null,s,o),p&&p.distance<c&&(u=p,c=p.distance)}return u}function f0(n,e,t,i,r,s,o){let{geometry:a}=t,{index:l}=a,c=a.attributes.position;for(let u=n,f=e+n;u<f;u++){let h;if(h=t.resolveTriangleIndex(u),Tt(o,h*3,l,c),o.needsUpdate=!0,i(o,h,r,s))return!0}return!1}function d0(n,e,t,i,r,s,o){ft.setBuffer(n._roots[e]),gd(0,n,t,i,r,s,o),ft.clearBuffer()}function gd(n,e,t,i,r,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ft,u=n*2;if(Vt(u,l)){let h=Yt(n,c),p=rn(u,l);o0(e,t,i,h,p,r,s,o)}else{let h=gn(n);bi(h,a,i,s,o)&&gd(h,e,t,i,r,s,o);let p=xn(n,c);bi(p,a,i,s,o)&&gd(p,e,t,i,r,s,o)}}var ew=["x","y","z"];function p0(n,e,t,i,r,s){ft.setBuffer(n._roots[e]);let o=xd(0,n,t,i,r,s);return ft.clearBuffer(),o}function xd(n,e,t,i,r,s){let{float32Array:o,uint16Array:a,uint32Array:l}=ft,c=n*2;if(Vt(c,a)){let f=Yt(n,l),h=rn(c,a);return a0(e,t,i,f,h,r,s)}else{let f=Eu(n,l),h=ew[f],g=i.direction[h]>=0,x,m;g?(x=gn(n),m=xn(n,l)):(x=xn(n,l),m=gn(n));let y=bi(x,o,i,r,s)?xd(x,e,t,i,r,s):null;if(y){let T=y.point[h];if(g?T<=o[m+f]:T>=o[m+f+3])return y}let v=bi(m,o,i,r,s)?xd(m,e,t,i,r,s):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var Fu=new ct,Io=new En,Po=new En,Wa=new De,m0=new Xt,Bu=new Xt;function g0(n,e,t,i){ft.setBuffer(n._roots[e]);let r=yd(0,n,t,i);return ft.clearBuffer(),r}function yd(n,e,t,i,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=ft,l=n*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),m0.set(t.boundingBox.min,t.boundingBox.max,i),r=m0),Vt(l,o)){let u=e.geometry,f=u.index,h=u.attributes.position,p=t.index,g=t.attributes.position,x=Yt(n,a),m=rn(l,o);if(Wa.copy(i).invert(),t.boundsTree)return wt(n,s,Bu),Bu.matrix.copy(Wa),Bu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>Bu.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(i),y.b.applyMatrix4(i),y.c.applyMatrix4(i),y.needsUpdate=!0;for(let _=x*3,v=(m+x)*3;_<v;_+=3)if(Tt(Po,_,f,h),Po.needsUpdate=!0,y.intersectsTriangle(Po))return!0;return!1}});{let d=$n(t);for(let y=x*3,_=(m+x)*3;y<_;y+=3){Tt(Io,y,f,h),Io.a.applyMatrix4(Wa),Io.b.applyMatrix4(Wa),Io.c.applyMatrix4(Wa),Io.needsUpdate=!0;for(let v=0,T=d*3;v<T;v+=3)if(Tt(Po,v,p,g),Po.needsUpdate=!0,Io.intersectsTriangle(Po))return!0}}}else{let u=n+8,f=a[n+6];return wt(u,s,Fu),!!(r.intersectsBox(Fu)&&yd(u,e,t,i,r)||(wt(f,s,Fu),r.intersectsBox(Fu)&&yd(f,e,t,i,r)))}}var Ou=new De,vd=new Xt,Xa=new Xt,tw=new F,nw=new F,iw=new F,rw=new F;function x0(n,e,t,i={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),vd.set(e.boundingBox.min,e.boundingBox.max,t),vd.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,f=e.index,h=Hn.getPrimitive(),p=Hn.getPrimitive(),g=tw,x=nw,m=null,d=null;r&&(m=iw,d=rw);let y=1/0,_=null,v=null;return Ou.copy(t).invert(),Xa.matrix.copy(Ou),n.shapecast({boundsTraverseOrder:T=>vd.distanceToBox(T),intersectsBounds:(T,S,A)=>A<y&&A<o?(S&&(Xa.min.copy(T.min),Xa.max.copy(T.max),Xa.needsUpdate=!0),!0):!1,intersectsRange:(T,S)=>{if(e.boundsTree)return e.boundsTree.shapecast({boundsTraverseOrder:M=>Xa.distanceToBox(M),intersectsBounds:(M,w,b)=>b<y&&b<o,intersectsRange:(M,w)=>{for(let b=M,E=M+w;b<E;b++){Tt(p,3*b,f,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let C=T,R=T+S;C<R;C++){Tt(h,3*C,c,l),h.needsUpdate=!0;let I=h.distanceToTriangle(p,g,m);if(I<y&&(x.copy(g),d&&d.copy(m),y=I,_=C,v=b),I<s)return!0}}}});{let A=$n(e);for(let M=0,w=A;M<w;M++){Tt(p,3*M,f,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let b=T,E=T+S;b<E;b++){Tt(h,3*b,c,l),h.needsUpdate=!0;let C=h.distanceToTriangle(p,g,m);if(C<y&&(x.copy(g),d&&d.copy(m),y=C,_=b,v=M),C<s)return!0}}}}}),Hn.releasePrimitive(h),Hn.releasePrimitive(p),y===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=y,i.faceIndex=_,r&&(r.point?r.point.copy(d):r.point=d.clone(),r.point.applyMatrix4(Ou),x.applyMatrix4(Ou),r.distance=x.sub(r.point).length(),r.faceIndex=v),i)}function y0(n,e=null){e&&Array.isArray(e)&&(e=new Set(e));let t=n.geometry,i=t.index?t.index.array:null,r=t.attributes.position,s,o,a,l,c=0,u=n._roots;for(let h=0,p=u.length;h<p;h++)s=u[h],o=new Uint32Array(s),a=new Uint16Array(s),l=new Float32Array(s),f(0,c),c+=s.byteLength;function f(h,p,g=!1){let x=h*2;if(a[x+15]===65535){let d=o[h+6],y=a[x+14],_=1/0,v=1/0,T=1/0,S=-1/0,A=-1/0,M=-1/0;for(let w=d,b=d+y;w<b;w++){let E=3*n.resolveTriangleIndex(w);for(let C=0;C<3;C++){let R=E+C;R=i?i[R]:R;let I=r.getX(R),D=r.getY(R),U=r.getZ(R);I<_&&(_=I),I>S&&(S=I),D<v&&(v=D),D>A&&(A=D),U<T&&(T=U),U>M&&(M=U)}}return l[h+0]!==_||l[h+1]!==v||l[h+2]!==T||l[h+3]!==S||l[h+4]!==A||l[h+5]!==M?(l[h+0]=_,l[h+1]=v,l[h+2]=T,l[h+3]=S,l[h+4]=A,l[h+5]=M,!0):!1}else{let d=h+8,y=o[h+6],_=d+p,v=y+p,T=g,S=!1,A=!1;e?T||(S=e.has(_),A=e.has(v),T=!S&&!A):(S=!0,A=!0);let M=T||S,w=T||A,b=!1;M&&(b=f(d,p,T));let E=!1;w&&(E=f(y,p,T));let C=b||E;if(C)for(let R=0;R<3;R++){let I=d+R,D=y+R,U=l[I],k=l[I+3],O=l[D],q=l[D+3];l[h+R]=U<O?U:O,l[h+R+3]=k>q?k:q}return C}}}function v0(n,e,t,i,r,s,o){ft.setBuffer(n._roots[e]),_d(0,n,t,i,r,s,o),ft.clearBuffer()}function _d(n,e,t,i,r,s,o){let{float32Array:a,uint16Array:l,uint32Array:c}=ft,u=n*2;if(Vt(u,l)){let h=Yt(n,c),p=rn(u,l);u0(e,t,i,h,p,r,s,o)}else{let h=gn(n);bi(h,a,i,s,o)&&_d(h,e,t,i,r,s,o);let p=xn(n,c);bi(p,a,i,s,o)&&_d(p,e,t,i,r,s,o)}}var sw=["x","y","z"];function _0(n,e,t,i,r,s){ft.setBuffer(n._roots[e]);let o=Md(0,n,t,i,r,s);return ft.clearBuffer(),o}function Md(n,e,t,i,r,s){let{float32Array:o,uint16Array:a,uint32Array:l}=ft,c=n*2;if(Vt(c,a)){let f=Yt(n,l),h=rn(c,a);return h0(e,t,i,f,h,r,s)}else{let f=Eu(n,l),h=sw[f],g=i.direction[h]>=0,x,m;g?(x=gn(n),m=xn(n,l)):(x=xn(n,l),m=gn(n));let y=bi(x,o,i,r,s)?Md(x,e,t,i,r,s):null;if(y){let T=y.point[h];if(g?T<=o[m+f]:T>=o[m+f+3])return y}let v=bi(m,o,i,r,s)?Md(m,e,t,i,r,s):null;return y&&v?y.distance<=v.distance?y:v:y||v||null}}var ku=new ct,Lo=new En,Do=new En,qa=new De,M0=new Xt,zu=new Xt;function b0(n,e,t,i){ft.setBuffer(n._roots[e]);let r=bd(0,n,t,i);return ft.clearBuffer(),r}function bd(n,e,t,i,r=null){let{float32Array:s,uint16Array:o,uint32Array:a}=ft,l=n*2;if(r===null&&(t.boundingBox||t.computeBoundingBox(),M0.set(t.boundingBox.min,t.boundingBox.max,i),r=M0),Vt(l,o)){let u=e.geometry,f=u.index,h=u.attributes.position,p=t.index,g=t.attributes.position,x=Yt(n,a),m=rn(l,o);if(qa.copy(i).invert(),t.boundsTree)return wt(n,s,zu),zu.matrix.copy(qa),zu.needsUpdate=!0,t.boundsTree.shapecast({intersectsBounds:y=>zu.intersectsBox(y),intersectsTriangle:y=>{y.a.applyMatrix4(i),y.b.applyMatrix4(i),y.c.applyMatrix4(i),y.needsUpdate=!0;for(let _=x,v=m+x;_<v;_++)if(Tt(Do,3*e.resolveTriangleIndex(_),f,h),Do.needsUpdate=!0,y.intersectsTriangle(Do))return!0;return!1}});{let d=$n(t);for(let y=x,_=m+x;y<_;y++){let v=e.resolveTriangleIndex(y);Tt(Lo,3*v,f,h),Lo.a.applyMatrix4(qa),Lo.b.applyMatrix4(qa),Lo.c.applyMatrix4(qa),Lo.needsUpdate=!0;for(let T=0,S=d*3;T<S;T+=3)if(Tt(Do,T,p,g),Do.needsUpdate=!0,Lo.intersectsTriangle(Do))return!0}}}else{let u=n+8,f=a[n+6];return wt(u,s,ku),!!(r.intersectsBox(ku)&&bd(u,e,t,i,r)||(wt(f,s,ku),r.intersectsBox(ku)&&bd(f,e,t,i,r)))}}var Vu=new De,Sd=new Xt,Ya=new Xt,ow=new F,aw=new F,lw=new F,cw=new F;function S0(n,e,t,i={},r={},s=0,o=1/0){e.boundingBox||e.computeBoundingBox(),Sd.set(e.boundingBox.min,e.boundingBox.max,t),Sd.needsUpdate=!0;let a=n.geometry,l=a.attributes.position,c=a.index,u=e.attributes.position,f=e.index,h=Hn.getPrimitive(),p=Hn.getPrimitive(),g=ow,x=aw,m=null,d=null;r&&(m=lw,d=cw);let y=1/0,_=null,v=null;return Vu.copy(t).invert(),Ya.matrix.copy(Vu),n.shapecast({boundsTraverseOrder:T=>Sd.distanceToBox(T),intersectsBounds:(T,S,A)=>A<y&&A<o?(S&&(Ya.min.copy(T.min),Ya.max.copy(T.max),Ya.needsUpdate=!0),!0):!1,intersectsRange:(T,S)=>{if(e.boundsTree){let A=e.boundsTree;return A.shapecast({boundsTraverseOrder:M=>Ya.distanceToBox(M),intersectsBounds:(M,w,b)=>b<y&&b<o,intersectsRange:(M,w)=>{for(let b=M,E=M+w;b<E;b++){let C=A.resolveTriangleIndex(b);Tt(p,3*C,f,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let R=T,I=T+S;R<I;R++){let D=n.resolveTriangleIndex(R);Tt(h,3*D,c,l),h.needsUpdate=!0;let U=h.distanceToTriangle(p,g,m);if(U<y&&(x.copy(g),d&&d.copy(m),y=U,_=R,v=b),U<s)return!0}}}})}else{let A=$n(e);for(let M=0,w=A;M<w;M++){Tt(p,3*M,f,u),p.a.applyMatrix4(t),p.b.applyMatrix4(t),p.c.applyMatrix4(t),p.needsUpdate=!0;for(let b=T,E=T+S;b<E;b++){let C=n.resolveTriangleIndex(b);Tt(h,3*C,c,l),h.needsUpdate=!0;let R=h.distanceToTriangle(p,g,m);if(R<y&&(x.copy(g),d&&d.copy(m),y=R,_=b,v=M),R<s)return!0}}}}}),Hn.releasePrimitive(h),Hn.releasePrimitive(p),y===1/0?null:(i.point?i.point.copy(x):i.point=x.clone(),i.distance=y,i.faceIndex=_,r&&(r.point?r.point.copy(d):r.point=d.clone(),r.point.applyMatrix4(Vu),x.applyMatrix4(Vu),r.distance=x.sub(r.point).length(),r.faceIndex=v),i)}function w0(){return typeof SharedArrayBuffer<"u"}var Za=new ft.constructor,Hu=new ft.constructor,Wr=new Hr(()=>new ct),Uo=new ct,No=new ct,wd=new ct,Td=new ct,Ad=!1;function T0(n,e,t,i){if(Ad)throw new Error("MeshBVH: Recursive calls to bvhcast not supported.");Ad=!0;let r=n._roots,s=e._roots,o,a=0,l=0,c=new De().copy(t).invert();for(let u=0,f=r.length;u<f;u++){Za.setBuffer(r[u]),l=0;let h=Wr.getPrimitive();wt(0,Za.float32Array,h),h.applyMatrix4(c);for(let p=0,g=s.length;p<g&&(Hu.setBuffer(s[p]),o=Ui(0,0,t,c,i,a,l,0,0,h),Hu.clearBuffer(),l+=s[p].length,!o);p++);if(Wr.releasePrimitive(h),Za.clearBuffer(),a+=r[u].length,o)break}return Ad=!1,o}function Ui(n,e,t,i,r,s=0,o=0,a=0,l=0,c=null,u=!1){let f,h;u?(f=Hu,h=Za):(f=Za,h=Hu);let p=f.float32Array,g=f.uint32Array,x=f.uint16Array,m=h.float32Array,d=h.uint32Array,y=h.uint16Array,_=n*2,v=e*2,T=Vt(_,x),S=Vt(v,y),A=!1;if(S&&T)u?A=r(Yt(e,d),rn(e*2,y),Yt(n,g),rn(n*2,x),l,o+e,a,s+n):A=r(Yt(n,g),rn(n*2,x),Yt(e,d),rn(e*2,y),a,s+n,l,o+e);else if(S){let M=Wr.getPrimitive();wt(e,m,M),M.applyMatrix4(t);let w=gn(n),b=xn(n,g);wt(w,p,Uo),wt(b,p,No);let E=M.intersectsBox(Uo),C=M.intersectsBox(No);A=E&&Ui(e,w,i,t,r,o,s,l,a+1,M,!u)||C&&Ui(e,b,i,t,r,o,s,l,a+1,M,!u),Wr.releasePrimitive(M)}else{let M=gn(e),w=xn(e,d);wt(M,m,wd),wt(w,m,Td);let b=c.intersectsBox(wd),E=c.intersectsBox(Td);if(b&&E)A=Ui(n,M,t,i,r,s,o,a,l+1,c,u)||Ui(n,w,t,i,r,s,o,a,l+1,c,u);else if(b)if(T)A=Ui(n,M,t,i,r,s,o,a,l+1,c,u);else{let C=Wr.getPrimitive();C.copy(wd).applyMatrix4(t);let R=gn(n),I=xn(n,g);wt(R,p,Uo),wt(I,p,No);let D=C.intersectsBox(Uo),U=C.intersectsBox(No);A=D&&Ui(M,R,i,t,r,o,s,l,a+1,C,!u)||U&&Ui(M,I,i,t,r,o,s,l,a+1,C,!u),Wr.releasePrimitive(C)}else if(E)if(T)A=Ui(n,w,t,i,r,s,o,a,l+1,c,u);else{let C=Wr.getPrimitive();C.copy(Td).applyMatrix4(t);let R=gn(n),I=xn(n,g);wt(R,p,Uo),wt(I,p,No);let D=C.intersectsBox(Uo),U=C.intersectsBox(No);A=D&&Ui(w,R,i,t,r,o,s,l,a+1,C,!u)||U&&Ui(w,I,i,t,r,o,s,l,a+1,C,!u),Wr.releasePrimitive(C)}}return A}var Gu=new Xt,A0=new ct,uw={strategy:0,maxDepth:40,maxLeafTris:10,useSharedArrayBuffer:!1,setBoundingBox:!0,onProgress:null,indirect:!1,verbose:!0,range:null},$a=class n{static serialize(e,t={}){t={cloneBuffers:!0,...t};let i=e.geometry,r=e._roots,s=e._indirectBuffer,o=i.getIndex(),a;return t.cloneBuffers?a={roots:r.map(l=>l.slice()),index:o?o.array.slice():null,indirectBuffer:s?s.slice():null}:a={roots:r,index:o?o.array:null,indirectBuffer:s},a}static deserialize(e,t,i={}){i={setIndex:!0,indirect:!!e.indirectBuffer,...i};let{index:r,roots:s,indirectBuffer:o}=e,a=new n(t,{...i,[wu]:!0});if(a._roots=s,a._indirectBuffer=o||null,i.setIndex){let l=t.getIndex();if(l===null){let c=new ht(e.index,1,!1);t.setIndex(c)}else l.array!==r&&(l.array.set(r),l.needsUpdate=!0)}return a}get indirect(){return!!this._indirectBuffer}constructor(e,t={}){if(e.isBufferGeometry){if(e.index&&e.index.isInterleavedBufferAttribute)throw new Error("MeshBVH: InterleavedBufferAttribute is not supported for the index attribute.")}else throw new Error("MeshBVH: Only BufferGeometries are supported.");if(t=Object.assign({...uw,[wu]:!1},t),t.useSharedArrayBuffer&&!w0())throw new Error("MeshBVH: SharedArrayBuffer is not available.");this.geometry=e,this._roots=null,this._indirectBuffer=null,t[wu]||(jg(this,t),!e.boundingBox&&t.setBoundingBox&&(e.boundingBox=this.getBoundingBox(new ct))),this.resolveTriangleIndex=t.indirect?i=>this._indirectBuffer[i]:i=>i}refit(e=null){return(this.indirect?y0:c0)(this,e)}traverse(e,t=0){let i=this._roots[t],r=new Uint32Array(i),s=new Uint16Array(i);o(0);function o(a,l=0){let c=a*2,u=s[c+15]===65535;if(u){let f=r[a+6],h=s[c+14];e(l,u,new Float32Array(i,a*4,6),f,h)}else{let f=a+32/4,h=r[a+6],p=r[a+7];e(l,u,new Float32Array(i,a*4,6),p)||(o(f,l+1),o(h,l+1))}}}raycast(e,t=qn,i=0,r=1/0){let s=this._roots,o=this.geometry,a=[],l=t.isMaterial,c=Array.isArray(t),u=o.groups,f=l?t.side:t,h=this.indirect?v0:d0;for(let p=0,g=s.length;p<g;p++){let x=c?t[u[p].materialIndex].side:f,m=a.length;if(h(this,p,x,e,a,i,r),c){let d=u[p].materialIndex;for(let y=m,_=a.length;y<_;y++)a[y].face.materialIndex=d}}return a}raycastFirst(e,t=qn,i=0,r=1/0){let s=this._roots,o=this.geometry,a=t.isMaterial,l=Array.isArray(t),c=null,u=o.groups,f=a?t.side:t,h=this.indirect?_0:p0;for(let p=0,g=s.length;p<g;p++){let x=l?t[u[p].materialIndex].side:f,m=h(this,p,x,e,i,r);m!=null&&(c==null||m.distance<c.distance)&&(c=m,l&&(m.face.materialIndex=u[p].materialIndex))}return c}intersectsGeometry(e,t){let i=!1,r=this._roots,s=this.indirect?b0:g0;for(let o=0,a=r.length;o<a&&(i=s(this,o,e,t),!i);o++);return i}shapecast(e){let t=Hn.getPrimitive(),i=this.indirect?f0:l0,{boundsTraverseOrder:r,intersectsBounds:s,intersectsRange:o,intersectsTriangle:a}=e;if(o&&a){let f=o;o=(h,p,g,x,m)=>f(h,p,g,x,m)?!0:i(h,p,this,a,g,x,t)}else o||(a?o=(f,h,p,g)=>i(f,h,this,a,p,g,t):o=(f,h,p)=>p);let l=!1,c=0,u=this._roots;for(let f=0,h=u.length;f<h;f++){let p=u[f];if(l=t0(this,f,s,o,r,c),l)break;c+=p.byteLength}return Hn.releasePrimitive(t),l}bvhcast(e,t,i){let{intersectsRanges:r,intersectsTriangles:s}=i,o=Hn.getPrimitive(),a=this.geometry.index,l=this.geometry.attributes.position,c=this.indirect?g=>{let x=this.resolveTriangleIndex(g);Tt(o,x*3,a,l)}:g=>{Tt(o,g*3,a,l)},u=Hn.getPrimitive(),f=e.geometry.index,h=e.geometry.attributes.position,p=e.indirect?g=>{let x=e.resolveTriangleIndex(g);Tt(u,x*3,f,h)}:g=>{Tt(u,g*3,f,h)};if(s){let g=(x,m,d,y,_,v,T,S)=>{for(let A=d,M=d+y;A<M;A++){p(A),u.a.applyMatrix4(t),u.b.applyMatrix4(t),u.c.applyMatrix4(t),u.needsUpdate=!0;for(let w=x,b=x+m;w<b;w++)if(c(w),o.needsUpdate=!0,s(o,u,w,A,_,v,T,S))return!0}return!1};if(r){let x=r;r=function(m,d,y,_,v,T,S,A){return x(m,d,y,_,v,T,S,A)?!0:g(m,d,y,_,v,T,S,A)}}else r=g}return T0(this,e,t,r)}intersectsBox(e,t){return Gu.set(e.min,e.max,t),Gu.needsUpdate=!0,this.shapecast({intersectsBounds:i=>Gu.intersectsBox(i),intersectsTriangle:i=>Gu.intersectsTriangle(i)})}intersectsSphere(e){return this.shapecast({intersectsBounds:t=>e.intersectsBox(t),intersectsTriangle:t=>t.intersectsSphere(e)})}closestPointToGeometry(e,t,i={},r={},s=0,o=1/0){return(this.indirect?S0:x0)(this,e,t,i,r,s,o)}closestPointToPoint(e,t={},i=0,r=1/0){return n0(this,e,t,i,r)}getBoundingBox(e){return e.makeEmpty(),this._roots.forEach(i=>{wt(0,new Float32Array(i),A0),e.union(A0)}),e}};function Ed(n,e,t){return n===null?null:(n.point.applyMatrix4(e.matrixWorld),n.distance=n.point.distanceTo(t.ray.origin),n.object=e,n)}var vI=parseInt("180")>=166,Wu=new Dr,E0=new F,C0=new De,hw=mt.prototype.raycast,fw=da.prototype.raycast,R0=new F,Cn=new mt,Xu=[];function I0(n,e){this.isBatchedMesh?dw.call(this,n,e):pw.call(this,n,e)}function dw(n,e){if(this.boundsTrees){let t=this.boundsTrees,i=this._drawInfo||this._instanceInfo,r=this._drawRanges||this._geometryInfo,s=this.matrixWorld;Cn.material=this.material,Cn.geometry=this.geometry;let o=Cn.geometry.boundsTree,a=Cn.geometry.drawRange;Cn.geometry.boundingSphere===null&&(Cn.geometry.boundingSphere=new zn);for(let l=0,c=i.length;l<c;l++){if(!this.getVisibleAt(l))continue;let u=i[l].geometryIndex;if(Cn.geometry.boundsTree=t[u],this.getMatrixAt(l,Cn.matrixWorld).premultiply(s),!Cn.geometry.boundsTree){this.getBoundingBoxAt(u,Cn.geometry.boundingBox),this.getBoundingSphereAt(u,Cn.geometry.boundingSphere);let f=r[u];Cn.geometry.setDrawRange(f.start,f.count)}Cn.raycast(n,Xu);for(let f=0,h=Xu.length;f<h;f++){let p=Xu[f];p.object=this,p.batchId=l,e.push(p)}Xu.length=0}Cn.geometry.boundsTree=o,Cn.geometry.drawRange=a,Cn.material=null,Cn.geometry=null}else fw.call(this,n,e)}function pw(n,e){if(this.geometry.boundsTree){if(this.material===void 0)return;C0.copy(this.matrixWorld).invert(),Wu.copy(n.ray).applyMatrix4(C0),R0.setFromMatrixScale(this.matrixWorld),E0.copy(Wu.direction).multiply(R0);let t=E0.length(),i=n.near/t,r=n.far/t,s=this.geometry.boundsTree;if(n.firstHitOnly===!0){let o=Ed(s.raycastFirst(Wu,this.material,i,r),this,n);o&&e.push(o)}else{let o=s.raycast(Wu,this.material,i,r);for(let a=0,l=o.length;a<l;a++){let c=Ed(o[a],this,n);c&&e.push(c)}}}else hw.call(this,n,e)}var P0=`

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
`;var L0=`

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
`;var TI=`
	${P0}
	${L0}
`;var Cd=12e4,qu=4;function Zt(n,e="Invalid or unsupported mesh data."){if(!n)throw Error(e)}function D0(n){let e="";for(let t=0;t<n.length;t+=24576)e+=btoa(String.fromCharCode(...n.subarray(t,t+24576)));return e}function Ja(n){let e=atob(n),t=new Uint8Array(e.length);for(let i=0;i<e.length;i++)t[i]=e.charCodeAt(i);return t}function U0(n,e){e(Array.isArray(n)&&n.length<=qu);let t=0;return n.map(i=>{e(i&&typeof i.name=="string"&&i.name.trim()&&i.name.length<=80);let{name:r,mesh:s,mode:o,matrix:a,opacity:l}=i;e(["trace","view","hidden"].includes(o)&&Number.isInteger(l)&&l>=0&&l<=100),e(Array.isArray(a)&&a.length===16&&a.every(p=>Number.isFinite(p)&&Math.abs(p)<1e7)&&a[3]===0&&a[7]===0&&a[11]===0&&a[15]===1&&new De().fromArray(a).determinant()>0),e(s&&Number.isInteger(s.faces)&&s.faces>0&&(t+=s.faces)<=Cd);let{faces:c,size:u,positions:f,colors:h}=s;e(Number.isFinite(u)&&u>0&&u<1e10),e(typeof f=="string"&&f.length===48*c&&typeof h=="string"&&h.length===12*c);try{let p=new Float32Array(Ja(f).buffer);e(p.length===c*9&&p.every(g=>Number.isFinite(g)&&Math.abs(g)<=.501)&&Ja(h).length===c*9)}catch{e(!1)}return{name:r,mode:o,matrix:a,opacity:l,mesh:{faces:c,size:u,positions:f,colors:h}}})}var gw=[.58,.65,.73];function xw(n,e){let t=[];for(let i of n.split(`
`)){let r=i.split("#",1)[0].trim();if(!/^(v|f)\s/.test(r))continue;Zt(r.length<65536);let[s,...o]=r.split(/\s+/);if(s==="v"){Zt(t.length<5e5&&o.length>=3);let a=new F().fromArray(o.slice(0,3).map(Number)),l=o.length>=6?new ke().fromArray(o.slice(3,6).map(Number)).convertSRGBToLinear().toArray():gw;t.push({pos:a,rgb:l})}else{Zt(o.length>=3&&o.length<=512,"Use OBJ polygons with 3\u2013512 corners.");let a=o.map(g=>{let x=Number(g.split("/",1)[0]);return Zt(Number.isInteger(x)&&x!==0&&x<=t.length&&x>=-t.length,"Invalid OBJ face index."),t[x<0?t.length+x:x-1]});if(a.length===3){e(...a);continue}let l=new F,c=new F;a.forEach(({pos:g},x)=>l.add(c.crossVectors(g,a[(x+1)%a.length].pos)));let u=[Math.abs(l.x),Math.abs(l.y),Math.abs(l.z)],f=u.indexOf(Math.max(...u)),h=a.map(({pos:g})=>new Ke(g.getComponent((f+1)%3),g.getComponent((f+2)%3))),p=uo.isClockWise(h);for(let[g,x,m]of uo.triangulateShape(h,[]))e(a[g],a[p?m:x],a[p?x:m])}}}function yw(n,e){let t=new DataView(n),i=f=>t.getUint32(f,!0);Zt(t.byteLength>=28&&i(0)===1179937895&&i(4)===2&&i(8)===t.byteLength&&i(16)===1313821514,"Choose a GLB 2.0 file.");let r=20+i(12),s=r+8;Zt(s<=t.byteLength&&i(r+4)===5130562&&s+i(r)<=t.byteLength);let o=JSON.parse(new TextDecoder().decode(new Uint8Array(n,20,r-20)));Zt(o.asset?.version==="2.0"&&o.buffers?.length===1&&!o.buffers[0].uri,"Use a self-contained GLB 2.0 model.");let a=f=>{let h=o.accessors?.[f],p=o.bufferViews?.[h?.bufferView];Zt(h&&p&&p.buffer===0&&!h.sparse&&!p.extensions?.EXT_meshopt_compression,"Use uncompressed mesh data without sparse accessors.");let g={5120:[1,"getInt8"],5121:[1,"getUint8"],5122:[2,"getInt16"],5123:[2,"getUint16"],5125:[4,"getUint32"],5126:[4,"getFloat32"]}[h.componentType],x={VEC3:3,VEC4:4,SCALAR:1}[h.type];Zt(g&&x&&Number.isInteger(h.count)&&h.count>0);let[m,d]=g,y=p.byteStride??m*x,_=h.byteOffset??0,v=p.byteOffset??0;Zt([y,_,v,p.byteLength].every(A=>Number.isSafeInteger(A)&&A>=0)&&y>=m*x&&_+y*(h.count-1)+m*x<=p.byteLength&&v+p.byteLength<=i(r));let T=[5120,5122].includes(h.componentType),S=h.normalized?2**(m*8-(T?1:0))-1:1;return{count:h.count,lanes:x,type:h.componentType,get(A,M=0){Zt(Number.isInteger(A)&&A>=0&&A<h.count);let w=t[d](s+v+_+A*y+M*m,!0)/S;return h.normalized?Math.max(-1,w):w}}};function l(f,h){let p=f.mode??4;if(p<4)return;Zt([4,5,6].includes(p)&&!f.extensions?.KHR_draco_mesh_compression,"Export uncompressed GLB triangles without Draco.");let g=a(f.attributes.POSITION),x=f.indices!=null?a(f.indices):null,m=f.attributes.COLOR_0!=null?a(f.attributes.COLOR_0):null;Zt(g.lanes===3&&(!m||m.lanes>=3)&&(!x||x.lanes===1&&[5121,5123,5125].includes(x.type)));let d=o.materials?.[f.material]?.pbrMetallicRoughness?.baseColorFactor||[1,1,1];function y(v){let T=x?x.get(v):v;return{pos:new F(g.get(T),g.get(T,1),g.get(T,2)).applyMatrix4(h),rgb:[0,1,2].map(A=>d[A]*(m?m.get(T,A):1))}}let _=x?.count??g.count;Zt(_>=3&&(p!==4||_%3===0));for(let v=2;v<_;v+=p===4?3:1){let T=p===5&&v%2;e(y(p===6?0:T?v-1:v-2),y(T?v-2:v-1),y(v))}}let c=new Set;function u(f,h,p){let g=o.nodes?.[f];Zt(g&&p<128&&!c.has(f)&&c.size<2e4),c.add(f),Zt(g.skin==null&&!g.extensions?.EXT_mesh_gpu_instancing,"Bake skinned or instanced meshes before importing.");let x=new De;g.matrix?x.fromArray(g.matrix):x.compose(new F(...g.translation||[0,0,0]),new Fn(...g.rotation||[0,0,0,1]),new F(...g.scale||[1,1,1]));let m=h.clone().multiply(x);if(g.mesh!=null)for(let d of o.meshes[g.mesh].primitives)l(d,m);for(let d of g.children||[])u(d,m,p+1)}for(let f of o.scenes?.[o.scene??0]?.nodes||[])u(f,new De,0)}async function N0(n,e){Zt(n.size>0&&n.size<=32*1024*1024,"Choose a nonempty OBJ or GLB file up to 32 MB.");let t=new Float64Array(e*9),i=new Uint8Array(e*9),r=new ct,s=0;function o(u,f,h){Zt(s<t.length,"This sketch supports 120,000 triangles in total. Simplify the model first.");for(let{pos:p,rgb:g}of[u,f,h]){Zt([p.x,p.y,p.z,...g].every(Number.isFinite)),p.toArray(t,s),r.expandByPoint(p);for(let x of g)i[s++]=Math.round(255*Pt.clamp(x,0,1))}}try{if(/\.obj$/i.test(n.name))xw(await n.text(),o);else if(/\.glb$/i.test(n.name))yw(await n.arrayBuffer(),o);else throw Error("Choose an OBJ or GLB file.")}catch(u){throw u instanceof TypeError||u instanceof SyntaxError||u instanceof RangeError?Error("Invalid model. Check the original file."):u}let a=Math.max(...r.getSize(new F).toArray());Zt(s&&Number.isFinite(a)&&a>0&&a<1e10,"No usable triangle surfaces found.");let l=r.getCenter(new F).toArray(),c=new Float32Array(s);for(let u=0;u<s;u++)c[u]=(t[u]-l[u%3])/a,Zt(Math.abs(c[u])<=.501,"Center the model closer to its origin before importing.");return{name:n.name.trim().slice(0,80)||"Model",mode:"trace",opacity:85,mesh:{size:a,faces:s/9,positions:D0(new Uint8Array(c.buffer)),colors:D0(i.subarray(0,s))}}}function Yu(n,e){let t=new Map,i=null,r=new wa(16777215,2.1);r.position.set(-3,6,5);let s=new Sa(16777215,12635889,1.65);function o(l){let c=new bt;c.setAttribute("position",new ht(new Float32Array(Ja(l.positions).buffer),3)),c.setAttribute("color",new ht(Ja(l.colors),3,!0)),c.computeVertexNormals();let u=new _a({vertexColors:!0,side:Wt,transparent:!0,polygonOffset:!0,polygonOffsetFactor:1,polygonOffsetUnits:1}),f=new mt(c,u);return f.matrixAutoUpdate=!1,f.renderOrder=-1,f.raycast=I0,n.add(f),t.set(l,f),f}function a(l=[],c=-1){i=null;let u=new Set;for(let[f,h]of l.entries()){if(h.mode==="hidden")continue;let p=t.get(h.mesh)||o(h.mesh);u.add(h.mesh),p.matrix.fromArray(h.matrix),p.updateMatrixWorld(!0),p.material.opacity=h.opacity/100,p.visible=h.opacity>0,h.mode==="trace"&&c===-1&&(p.geometry.boundsTree||(p.geometry.boundsTree=new $a(p.geometry)),i=p)}for(let[f,h]of t)u.has(f)||(n.remove(h),h.geometry.dispose(),h.material.dispose(),t.delete(f));t.size&&!r.parent&&n.add(r,s),!t.size&&r.parent&&n.remove(r,s),e()}return{sync:a,get target(){return i}}}function F0(n,e,t,i="fit"){let r=i==="fit"?t*Math.min(innerWidth,innerHeight)*.62:n.mesh.size*Number(i),s=Pt.clamp(r,1e-5,1e6);return new De().makeScale(s,s,s).setPosition(i==="fit"?e:new F).toArray()}async function Zu(n){if(!n||n.size>32*1024*1024)throw Error("Choose an image under 32 MB.");if(!["image/png","image/jpeg","image/webp"].includes(n.type))throw Error("Choose a PNG, JPEG or WebP image.");let e=await createImageBitmap(n).catch(()=>null);if(!e)throw Error("Unable to decode that image.");let t=document.createElement("canvas"),i=Math.min(1,2048/Math.max(e.width,e.height));t.width=Math.max(1,Math.round(e.width*i)),t.height=Math.max(1,Math.round(e.height*i));try{t.getContext("2d").drawImage(e,0,0,t.width,t.height)}finally{e.close()}let r=t.toDataURL("image/webp",.94);if(!r.startsWith("data:image/")||r.length>12*1024*1024)throw Error("Choose a smaller image.");return{name:n.name.trim().slice(0,80)||"Reference",data:r,opacity:70,mode:"trace",aspect:t.width/t.height}}function B0(n,e,t,i){let r=i*Math.min(innerHeight*.61,innerWidth*.58/n.aspect);return new De().compose(t,e.quaternion,new F(r*n.aspect,r,1)).toArray()}function Xr(n){let e=new Image;return e.src=n.data,e.decode().then(()=>{if(!e.naturalHeight||Math.max(e.naturalWidth,e.naturalHeight)>2048||Math.abs(e.naturalWidth/e.naturalHeight-n.aspect)>1e-6)throw Error("Invalid image dimensions.");return e})}function $u(n,e){let t=new Map,i=null;function r(o=[],a=-1){i=null;let l=new Set;o.forEach((c,u)=>{if(c.mode==="hidden"||c.mode==="board")return;l.add(u);let f=t.get(u);if(f&&f.data!==c.data&&s(u),!t.has(u)){let g=new nn;g.colorSpace=tn;let x=new Ur({map:g,transparent:!0,side:Wt,depthWrite:!1,toneMapped:!1});x.forceSinglePass=!0;let m=new mt(new Pi,x);m.matrixAutoUpdate=!1,m.renderOrder=-2;let d=new Br(new ga(m.geometry),new Xi({color:1414591,transparent:!0,depthWrite:!1}));d.renderOrder=-1,m.add(d);let y=Xr(c).then(_=>{t.get(u)?.mesh===m&&(g.image=_,g.needsUpdate=!0,e())}).catch(()=>{t.get(u)?.mesh===m&&(m.visible=!1)});t.set(u,{data:c.data,mesh:m,border:d,ready:y}),n.add(m)}let{mesh:h,border:p}=t.get(u);h.material.opacity=c.opacity/100,h.matrix.fromArray(c.matrix),h.updateMatrixWorld(!0),p.visible=a===u||c.mode==="trace"&&a===-1,p.material.color.setHex(a===u?1091436:1414591),c.mode==="trace"&&(i=h)});for(let c of t.keys())l.has(c)||s(c);e()}function s(o){let{mesh:a,border:l}=t.get(o);n.remove(a),a.geometry.dispose(),a.material.map.dispose(),a.material.dispose(),l.geometry.dispose(),l.material.dispose(),t.delete(o)}return{sync:r,get target(){return i},ready:()=>Promise.all([...t.values()].map(o=>o.ready))}}function Rd(n,e,t,i,r,s,o,a){let l=x=>document.getElementById(x),c=new De().fromArray(n.matrix),u=l("imageAlpha"),f=!!n.mesh,h=l("meshScale");l("placementTitle").textContent=f?"Place model":"Place image",l("meshUnits").hidden=l("meshSize").hidden=!f,l("pinImage").hidden=f,l("fitImage").textContent=f?"Reset and fit view":"Face current view",h.value="fit",h.onchange=()=>{c.fromArray(s(n,h.value)),p()};function p(x=c){l("imagePercent").textContent=u.value+"%",f&&(l("meshSize").textContent=n.mesh.faces.toLocaleString()+" triangles \xB7 "+n.mesh.size.toPrecision(4)+" source units. Choosing units resets placement at the origin.");let m=t.slice();m[e]={...n,mode:"view",matrix:x.toArray(),opacity:+u.value},r(m,e),i.refresh()}l("fitImage").onclick=()=>{h.value="fit",c.fromArray(s(n)),p()},l("pinImage").onclick=()=>g(!0,"board");function g(x,m="trace"){i.cancel(),h.onchange=null,l("editor").classList.remove("building"),l("imagePlacement").hidden=l("guideActions").hidden=!0,l("pinImage").onclick=l("fitImage").onclick=l("doneGuide").onclick=l("cancelGuide").onclick=u.oninput=null,o(x?{...n,mode:m,matrix:c.toArray().map(d=>d===0?0:d),opacity:+u.value}:null)}return l("editor").classList.add("building"),l("imagePlacement").hidden=l("guideActions").hidden=!1,l("imageTitle").textContent=n.name,u.value=n.opacity,u.oninput=()=>p(),l("doneGuide").onclick=()=>g(!0),l("cancelGuide").onclick=()=>g(!1),i.reset(),i.show(f?"Model":"Image"),p(),{solid:!0,cancel:()=>g(!1),placement:()=>({center:new F().setFromMatrixPosition(c),preview:x=>p(c.clone().premultiply(x)),commit:x=>{let m=c.clone().premultiply(x);if(f&&(!m.elements.every(d=>Number.isFinite(d)&&Math.abs(d)<1e7)||m.determinant()<1e-18)){a("Scale outside supported range \xB7 Try Reset and fit view");return}c=m,p()}})}}var O0={sunDir:{value:new F},sunLight:{value:new ke},hazeColor:{value:new ke},haze:{value:0},shadowAlpha:{value:.16},haloSize:{value:1},bands:{value:!1},lit:{value:!0}};function k0(n,e=!1){let t=O0,i=t.sunDir.value;i.setFromSphericalCoords(1,Pt.degToRad(90-n.altitude),Pt.degToRad(n.heading)),t.sunLight.value.set(n.tint).multiplyScalar(n.sun/100),t.hazeColor.value.set(n.world),t.haze.value=n.render&&n.fog&&!e?n.density/100:0,t.lit.value=n.render,t.bands.value=n.toon,t.shadowAlpha.value=n.opacity/100,t.haloSize.value=n.spread/100,bs[2].visible=n.render&&n.shadows&&i.y>.001&&n.opacity>0&&n.sun>0&&!e,bs[3].visible=n.render&&n.glow&&!e}var vw=`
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
 }`,_w=`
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
 }`;function Ka(n={},e={}){return new Tn({uniforms:O0,vertexShader:vw,fragmentShader:_w,vertexColors:!0,defines:n,transparent:!0,depthWrite:!1,side:qn,...e})}var bs=[Ka({},{transparent:!1,depthWrite:!0,side:Wt}),Ka(),Ka({SHADOW:1}),Ka({HALO:1}),Ka({CUTOUT:1},{blending:Ac,blendSrc:Ec,blendDst:eo})];function Id(n,e){let t=new Ii,i=new fo({colorWrite:!1,side:Wt}),r=new mt(new bt,[void 0,i,void 0,void 0,void 0]);r.matrixAutoUpdate=!1,t.add(r);let s=new Ii,o=new Li(-1,1,1,-1,0,1),a,l,c,u;function f(m){return c===m||(c=m,l?.dispose(),l=null,u=m?Xr(m).then(d=>{c===m&&(l=new nn(d),l.colorSpace=tn,l.needsUpdate=!0,e())}):null),u}let h={};for(let m of["layer","depthMap","imageMap","size","offset","full","scale","paper","imageRatio","kind","focus","clip","ortho","radius","block","noise"])h[m]={value:null};let p=new Tn({uniforms:h,depthTest:!1,depthWrite:!1,vertexShader:"void main(){gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`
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
  }`}),g=new mt(new Pi(2,2),p);g.frustumCulled=!1,s.add(g);function x(m,d,y,_,v,T,{x:S=0,y:A=0,fw:M=v,fh:w=T,background:b="studio",color:E,texture:C=l}={}){let R=b==="transparent",I=y.render&&!R;if(k0(y,R),R||!(I&&(y.grain||y.pixels||y.blur))&&(b!=="studio"||y.background==="Studio")){n.render(m,d);return}a||(a=new _i(v,T,{depthTexture:new cs(v,T),colorSpace:tn})),a.setSize(v,T);let D=n.autoClear;try{if(n.setRenderTarget(a),n.render(m,d),y.render&&y.blur){n.autoClear=!1;for(let j of m.children)!j.visible||!j.isMesh||!Array.isArray(j.material)||!j.geometry.groups.some(V=>V.materialIndex===1)||(r.geometry=j.geometry,r.matrix.copy(j.matrixWorld),r.matrixWorldNeedsUpdate=!0,n.render(t,d))}}finally{n.autoClear=D,n.setRenderTarget(null)}let U=b==="solid"?"Color":y.background,k=M/innerWidth,O=_.pin?-new F().fromArray(_.pin).applyMatrix4(d.matrixWorldInverse).z:_.d,q={layer:a.texture,depthMap:a.depthTexture,imageMap:C||null,size:[v,T],offset:[S,w-A-T],full:[M,w],scale:k,clip:[d.near,d.far],ortho:!!d.isOrthographicCamera,kind:U==="Studio"?1:U==="Photo"&&C?3:2,paper:new ke(b==="solid"?E:y.world),imageRatio:y.backdrop?.aspect||1,focus:Math.max(.01,O),radius:I&&y.blur?Math.min(24,160/y.aperture*k):0,block:I&&y.pixels?Math.max(1,Math.round(y.block*k)):1,noise:I&&y.grain?y.noise/100:0};for(let j in q)h[j].value=q[j];n.render(s,o)}return{load:f,draw:x,release(){a?.dispose(),a=null}}}var Zi={render:!0,axes:!1,grid:!0,world:"#eaf0f5",background:"Studio",backdrop:null,fog:!1,density:5,heading:-55,altitude:61,tint:"#ffffff",sun:100,shadows:!0,opacity:16,toon:!1,glow:!0,spread:100,blur:!1,aperture:28,grain:!1,noise:10,pixels:!1,block:6},ja={density:[1,40],heading:[-180,180],altitude:[-90,90],sun:[0,300],opacity:[0,100],spread:[1,250],aperture:[10,220],noise:[1,100],block:[2,32]};function z0(n,e){e(n&&typeof n=="object"&&!Array.isArray(n));let t={...Zi};for(let[i,r]of Object.entries(n))if(Object.hasOwn(Zi,i)){if(i==="backdrop"){if(r===null)continue;e(r&&typeof r.data=="string"&&r.data.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(r.data)&&Number.isFinite(r.aspect)&&r.aspect>0),t[i]={data:r.data,aspect:r.aspect};continue}i==="background"?e(["Studio","Color","Photo"].includes(r)):i==="world"||i==="tint"?e(typeof r=="string"&&/^#[a-f0-9]{6}$/i.test(r)):ja[i]?e(Number.isInteger(r)&&r>=ja[i][0]&&r<=ja[i][1]):e(typeof r=="boolean"),t[i]=r}return e(t.background!=="Photo"||t.backdrop),t}function Mw(n,e,t,i,r,s){let o=t*t+i*i,a=1,l=0;function c(u,f){let h=u-n,p=f-e;if(!o){h*h+p*p<=s*s&&(a=0,l=1);return}let g=h*i-p*t,x=s*s*o-g*g;if(x<0)return;let m=h*t+p*i,d=Math.sqrt(x);a=Math.min(a,(m-d)/o),l=Math.max(l,(m+d)/o)}if(c(r.x,r.y),r.length){let h=function(x,m,d,y){if(Math.abs(m)<1e-10)return x>=d&&x<=y;let _=(d-x)/m,v=(y-x)/m;return u=Math.max(u,Math.min(_,v)),f=Math.min(f,Math.max(_,v)),u<=f};c(r.endX,r.endY);let u=0,f=1,p=n-r.x,g=e-r.y;h(p*r.cos+g*r.sin,t*r.cos+i*r.sin,0,r.length)&&h(g*r.cos-p*r.sin,i*r.cos-t*r.sin,-s,s)&&(a=Math.min(a,u),l=Math.max(l,f))}if(a=Math.max(0,a),l=Math.min(1,l),l>a)return[a,l]}function bw(n,e,t){if(t-e<1e-8)return!1;let i=0;for(;i<n.length&&n[i][1]<e;)i++;if(i<n.length&&n[i][0]<=e&&n[i][1]>=t)return!1;let r=i;for(;r<n.length&&n[r][0]<=t;)e=Math.min(e,n[r][0]),t=Math.max(t,n[r][1]),r++;return n.splice(i,r-i,[e,t]),!0}function Sw(n,e){let t=[],{p:i,flow:r}=n;function s(a,l){if(l-a<1e-6)return;let c={...n,p:[]};n.tone&&(c.tone=[]),r&&(c.flow=[]);function u(f){let h=Math.floor(f),p=Math.min(h+1,i.length/4-1),g=f-h;for(let x=0;x<4;x++)c.p.push(i[h*4+x]*(1-g)+i[p*4+x]*g);n.tone&&c.tone.push(n.tone[h]*(1-g)+n.tone[p]*g),r&&c.flow.push(r[h]*(1-g)+r[p]*g)}u(a);for(let f=Math.floor(a)+1;f<l;f++)u(f);u(l),t.push(c)}let o=0;for(let[a,l]of e)s(o,a),o=l;return s(o,i.length/4-1),t}function V0(n,{radius:e,vacuum:t,flat:i,near:r,far:s,shield:o}){let a=new Map,l;function c(f,h){let{x:p,y:g}=l||{x:f,y:h};l={x:f,y:h};let x=Math.hypot(f-p,h-g),m={x:p,y:g,endX:f,endY:h,length:x,cos:(f-p)/(x||1),sin:(h-g)/(x||1)},d=Math.min(p,f)-e,y=Math.max(p,f)+e,_=Math.min(g,h)-e,v=Math.max(g,h)+e,T=!1;for(let S of n){if(S.removed||S.left>y||S.right<d||S.top>v||S.bottom<_)continue;let A=S.screen;for(let M=4;M<A.length;M+=4){let w=A[M-4],b=A[M-3],E=A[M],C=A[M+1],R=A[M-2],I=A[M+2];if(R<r||I<r||Math.min(R,I)>s)continue;let D=t?Math.max(A[M-1],A[M+3]):0;if(Math.max(w,E)+D<d||Math.min(w,E)-D>y||Math.max(b,C)+D<_||Math.min(b,C)-D>v)continue;let U=E-w,k=C-b,O=Mw(w,b,U,k,m,e+D);if(!O)continue;let[q,j]=O,V=de=>i?de:de*R/((1-de)*I+de*R),ee=o?Math.min(512,Math.max(1,Math.ceil((j-q)*Math.hypot(U,k)/3))):1;for(let de=0;de<ee;de++){let ye=q+(j-q)*de/ee,le=q+(j-q)*(de+1)/ee,H=(ye+le)*.5,$=R+(I-R)*V(H);if($>s||o?.(w+H*U,b+H*k,$))continue;if(t){S.removed=!0;break}let se=M/4-1;bw(S.cuts??=[],se+V(ye),se+V(le))&&(S.pieces=null,T=!0,a.set(S.stroke,S))}if(S.removed){T=!0,a.set(S.stroke,S);break}}}return T}function u(f){let h=[];for(let p of f){let g=a.get(p);if(!g)h.push(p);else if(!g.removed){g.pieces??=Sw(p,g.cuts);for(let x of g.pieces)h.push(x)}}return h}return{sweep:c,result:u,get changed(){return a.size>0}}}function H0(n){return n.groups?n:{...n,groups:[{id:1,name:"Group 1",hidden:!1}],activeGroup:1,strokes:n.strokes.map(e=>({...e,group:1}))}}function qr(n,e){return n.solo!=null?n.solo===e.id:!e.hidden}function Ss(n){if(!n.groups)return n.strokes;let e=new Set(n.groups.filter(t=>qr(n,t)).map(t=>t.id));return e.size===n.groups.length?n.strokes:n.strokes.filter(t=>e.has(t.group))}var Ni=F,Ju=["Cube","Pyramid","Sphere","Tube"];function W0(n,e){return{kind:n,size:e,segments:{Cube:4,Pyramid:4,Sphere:32,Tube:24}[n],matrix:new De().toArray()}}function Pd(n,e){let t=[0];for(let s=1;s<n.length;s++)t.push(t[s-1]+n[s].distanceTo(n[s-1]));let i=t.at(-1);if(!(i>1e-6))throw Error("Use a longer stroke.");let r=1;return Array.from({length:e},(s,o)=>{let a=i*o/(e-1);for(;r<n.length-1&&t[r]<a;)r++;return n[r-1].clone().lerp(n[r],(a-t[r-1])/(t[r]-t[r-1]||1))})}function G0(n,e,t){let i=new bt;return i.setAttribute("position",new vt(n,3)),i.setAttribute("uv",new vt(e,2)),i.setIndex(t),i}function X0(n){let e=[],t=[],i=[],r=n[0].length;return n.forEach((s,o)=>s.forEach((a,l)=>{let c=o*r+l;e.push(a.x,a.y,a.z),t.push(l/(r-1),o/(n.length-1)),l&&o&&i.push(c-r-1,c-r,c,c-r-1,c,c-1)})),{pos:e,uv:t,ids:i}}function Ld(n){let e=ww(n);return n.pose?e.applyMatrix4(new De().fromArray(n.pose)):e}function ww(n){if(n.pos)return G0(n.pos,n.uv,n.ids);if(n.matrix){let i=n.segments,r=n.size,s=r/2,o;switch(n.kind){case"Cube":o=new Nr(r,r,r,i,i,i);break;case"Sphere":o=new ho(s,i,Math.max(3,Math.ceil(i/2)));break;case"Tube":o=new ao(s,s,r,i,12,!0);break;case"Pyramid":o=new lo(s,r,i,12,!1,Math.PI/4);break}return o.applyMatrix4(new De().fromArray(n.matrix))}let e=new Fn().fromArray(n.q);if(n.kind==="Curve"){let i=new Ni(0,0,n.h*.4).applyQuaternion(e),r=[],s=[],o=[];return n.points.forEach((a,l)=>{let c=new Ni(...a),u=l*2,f=l/(n.points.length-1);r.push(...c.clone().sub(i).toArray(),...c.add(i).toArray()),s.push(f,0,f,1),l&&o.push(u-2,u-1,u,u,u-1,u+1)}),G0(r,s,o)}return(n.kind==="Sphere"?new ho(Math.min(n.w,n.h)*.42,64,40):new Pi(n.w,n.h)).applyQuaternion(e).translate(...n.center)}function q0(n,e){let t=[];for(let s of n){let o=[];for(let c=0;c<s.p.length;c+=4)o.push(new Ni().fromArray(s.p,c));let a=Pd(o,65),l=t.at(-1);if(l){let c=f=>l.reduce((h,p,g)=>h+p.distanceToSquared(f[g]),0),u=a.slice().reverse();if(c(u)<c(a)&&a.reverse(),c(a)<1e-10)throw Error("Choose a different stroke. These rails overlap.")}t.push(a)}let i=[],r=Math.max(4,Math.min(24,Math.floor(160/(t.length-1))));for(let s=0;s<t.length-1;s++){let o=t[s],a=t[s+1],l=t[s-1]||o,c=t[s+2]||a;for(let u=0;u<r;u++){let f=u/r,h=1-f;i.push(o.map((p,g)=>{let x=a[g].clone().sub(l[g]).multiplyScalar(.5),m=c[g].clone().sub(o[g]).multiplyScalar(.5),d=p.clone().multiplyScalar(h*h*(1+2*f)).addScaledVector(a[g],f*f*(3-2*f)).addScaledVector(x,h*h*f).addScaledVector(m,-h*f*f);if(t.length===2&&g>0&&g<o.length-1){let y=Math.min(8,g,o.length-1-g),_=o[g-y].clone().lerp(a[g-y],f).add(o[g+y].clone().lerp(a[g+y],f)).multiplyScalar(.5);d.lerp(_,3*h*f)}return p.clone().lerp(a[g],f).lerp(d,e)}))}}return i.push(t.at(-1)),{kind:"Loft",...X0(i)}}function Y0(n,e,t){let i,r,s;if(n.kind==="Curve"){let h=Pd(n.points.map(g=>new Ni(...g)),129),p=new Ni(0,0,n.h*.4).applyQuaternion(new Fn().fromArray(n.q));if({pos:i,uv:r,ids:s}=X0(Array.from({length:33},(g,x)=>h.map(m=>m.clone().addScaledVector(p,x/16-1)))),n.pose){let g=new De().fromArray(n.pose),x=new Ni;for(let m=0;m<i.length;m+=3)x.fromArray(i,m).applyMatrix4(g).toArray(i,m)}}else{let h=Ld(n);for(i=Array.from(h.attributes.position.array),r=Array.from(h.attributes.uv.array),s=Array.from(h.index.array),h.dispose();s.length<3600;){let x=function(m,d){let y=Math.min(m,d)*1e5+Math.max(m,d);if(p.has(y))return p.get(y);let _=i.length/3;for(let v=0;v<3;v++)i.push((i[m*3+v]+i[d*3+v])/2);for(let v=0;v<2;v++)r.push((r[m*2+v]+r[d*2+v])/2);return p.set(y,_),_},p=new Map,g=[];for(let m=0;m<s.length;m+=3){let d=s[m],y=s[m+1],_=s[m+2],v=x(d,y),T=x(y,_),S=x(_,d);g.push(d,v,S,v,y,T,S,T,_,v,T,S)}s=g}}let o=(t?new Ni(0,-1,0):new Ni(1,0,0)).applyQuaternion(e.quaternion),a=new Ni(0,0,1).applyQuaternion(e.quaternion),l=[],c=new Ni,u=1/0,f=-1/0;for(let h=0;h<i.length;h+=3){let p=c.fromArray(i,h).dot(o);u=Math.min(u,p),f=Math.max(f,p),l.push(p)}if(f-u<1e-5)throw Error("Orbit to see the surface, then try Bend again.");return{sheet:{kind:"Bend",pos:i,uv:r,ids:s},normal:a,weights:l.map(h=>(h-u)/(f-u))}}function Z0(n,e,t){let i=Pd(e.map(u=>new Ni(...u)),129),r=i.at(-1).clone().sub(i[0]);if(r.length()<1e-5)throw Error("Draw an open arc with distinct endpoints.");let s=n.normal.clone().cross(r).normalize(),o=i[0].clone(),a=i.map(u=>u.sub(o).dot(s)),l=n.sheet.pos.slice(),c=n.normal;return n.weights.forEach((u,f)=>{let h=u*128,p=Math.min(127,Math.floor(h)),g=(a[p]+(a[p+1]-a[p])*(h-p))*t;l[f*3]+=c.x*g,l[f*3+1]+=c.y*g,l[f*3+2]+=c.z*g}),{...n.sheet,pos:l}}var Kn=["Round","Marker","Chisel","Ribbon","Taper","Pencil"],ws=["Shadeless","Shaded","Glow","Cutout"],Ts=["None","Dots","Lines","Cross","Terrazzo","Stipple"],Tw=["Off","Size","Opacity","Both","Color","All"],jn={profile:"Round",color:"#202e42",width:5,opacity:100,pressure:"Size",response:100,material:"Shadeless",glow:65,pattern:"None",intensity:70,angle:0,contrast:60},Fo={width:[1,100],opacity:[0,100],response:[10,200],glow:[0,100],intensity:[0,100],angle:[0,180],contrast:[0,100]};function Ku(n){return n?.lightColor!==void 0&&(typeof n.lightColor!="string"||!/^#[0-9a-f]{6}$/i.test(n.lightColor))||!n||!Kn.includes(n.profile)||!ws.includes(n.material)||!Ts.includes(n.pattern)||!Tw.includes(n.pressure)||typeof n.color!="string"||!/^#[0-9a-f]{6}$/i.test(n.color)?!1:Object.entries(Fo).every(([e,[t,i]])=>Number.isInteger(n[e])&&n[e]>=t&&n[e]<=i)}function ju(n){let e=Object.fromEntries(Object.keys(jn).map(t=>[t,n[t]]));return n.lightColor&&(e.lightColor=n.lightColor),e}function Qa(n){return n.pressure==="Color"||n.pressure==="All"}function As(n){let e=new ke(n.color);if(!n.tone)return()=>e;let t=new ke(n.brush.lightColor||"#ffffff"),i=new ke;return(r,s=0)=>i.lerpColors(t,e,n.tone[r]*(1-s)+(n.tone[r+1]??n.tone[r])*s)}function Qu(n,e){let t={color:n.color,p:[],brush:{...n},normal:e};return["Opacity","Both","All"].includes(n.pressure)&&(t.flow=[]),Qa(n)&&(t.tone=[]),t}function eh(n,e,t,i){let r=n.brush,s=i>0?Math.pow(Math.min(1,i),100/r.response):null,o=s!==null&&["Size","Both","All"].includes(r.pressure)?.25+s*1.35:1;n.p.push(...e,t*r.width*.5*o),n.tone&&n.tone.push(s??1),n.flow&&n.flow.push(s===null?1:.08+.92*s)}var hn=F,ei=new Ii,Bo=new Ta,j0=new hn(0,1,0),Ht=document.querySelector("#stage"),Aw=document.querySelector("#axis"),ih=$u(ei,ti),il=ih.sync,rh=Yu(ei,ti),rl=rh.sync;Bo.firstHitOnly=!0;var In;try{In=new bu({canvas:Ht,alpha:!0,antialias:!0})}catch(n){throw document.querySelector("#toast").textContent="WebGL 2 is unavailable. Try Chrome with hardware acceleration enabled.",n}var{instance:{exports:ko}}=await WebAssembly.instantiate(await(await fetch("./tubes.wasm")).arrayBuffer(),{env:{abort(){throw Error("Geometry error")}}}),$i=65536,Es=8;function Fd(n,e,t,i,r,s){let o=t.length/4,a=$i+t.length*4,l=ko.memory,c=a+o*s*12-l.buffer.byteLength;c>0&&l.grow(Math.ceil(c/65536)),new Float32Array(l.buffer,$i,t.length).set(t),ko.tube($i,a,o,s,i,...r),n.set(new Float32Array(l.buffer,a,o*s*3),e)}function sh(n,e){return n*Es*2-4*e}function Q0(n,e){let{p:t,flow:i,tone:r}=n,s=t.length/4;if(s<3||!e||n.brush?.profile==="Taper")return n;let o=ko.memory,a=$i+49*s-o.buffer.byteLength;a>0&&o.grow(Math.ceil(a/65536));let l=new Float64Array(o.buffer,$i,s*6);for(let f=0;f<s;f++){for(let h=0;h<4;h++)l[f*6+h]=t[f*4+h];l[f*6+4]=i?.[f]??1,l[f*6+5]=r?.[f]??1}ko.lighten($i,s,e/100);let c=new Uint8Array(o.buffer,$i+48*s,s);if(!c.includes(0))return n;let u={...n,p:[]};i&&(u.flow=[]),r&&(u.tone=[]);for(let f=0;f<s;f++)if(c[f]){let h=f*4;u.p.push(t[h],t[h+1],t[h+2],t[h+3]),i&&u.flow.push(i[f]),r&&u.tone.push(r[f])}return u}function Bd(n,e,t,i,r){for(let s=0;s<i;s++)for(let o=0;o<r;o++,t++){if(s<i-1){let a=o===r-1?t-o:t+1;n[e++]=t,n[e++]=a,n[e++]=t+r,n[e++]=a,n[e++]=a+r,n[e++]=t+r}(s===0||s===i-1)&&o>0&&o<r-1&&(n[e++]=t-o,n[e++]=s?t:t+1,n[e++]=s?t+1:t)}return e}function oh(n){let e=g=>g.brush?.material==="Cutout"?4:g.flow||g.brush?.opacity<100||g.brush?.profile==="Pencil"?1:0,t=[0,0,0,0,0],i=[],r=0;for(let g of n){let x=g.p.length/4,m=sh(x,1)*3;r+=x,t[e(g)]+=m,g.brush?.material==="Shaded"&&(t[2]+=m),g.brush?.material==="Glow"&&g.brush.glow&&(t[3]+=m)}let s=new bt,o=0;for(let g of[0,2,1,3,4])i[g]=o,t[g]&&s.addGroup(o,t[g],g),o+=t[g];let a=new Float32Array(r*Es*3),l=new Float32Array(a.length),c=new Uint32Array(o),u=new Float32Array(a.length),f=new Float32Array(r*Es*4),h=new Uint8Array(f.length),p=0;for(let g of n){let{p:x,brush:m=jn,normal:d=[0,0,1],flow:y}=g,_=e(g),v=i[_],T=Kn.indexOf(m.profile),S=ws.indexOf(m.material),A=Ts.indexOf(m.pattern),M=x.length/4;Fd(a,p*3,x,T,d,Es);let w=i[_]=Bd(c,v,p,M,Es),b=S===1?2:S===2&&m.glow?3:0;b&&(c.copyWithin(i[b],v,w),i[b]+=w-v);let E=As(g),C;for(let R=0;R<M;R++)for(let I=0;I<Es;I++){if(I||(C=E(R)),C.toArray(l,p*3),S===3)u[3*p]=x[4*R+3];else for(let D=0;D<3;D++)u[3*p+D]=a[3*p+D]-x[4*R+D];f[4*p]=m.opacity*.01*(y?.[R]??1),f[4*p+1]=S,f[4*p+2]=A,f[4*p+3]=m.intensity*.01,h[4*p]=Math.round(m.angle*255/180),h[4*p+1]=Math.round(m.contrast*2.55),h[4*p+2]=T===5?255:0,h[4*p+3]=Math.round(m.glow*2.55),p++}}return s.setAttribute("position",new ht(a,3)),s.setAttribute("color",new ht(l,3)),s.setAttribute("radial",new ht(u,3)),s.setAttribute("surface",new ht(f,4)),s.setAttribute("detail",new ht(h,4,!0)),s.setIndex(new ht(c,1)),s}var Cs,$0,Rn,Qn,nh;function ex(n){let e=new ke(n.color),t=.19+.81*(.25*e.r+.65*e.g+.1*e.b);return new ke(.012*t,.91*t,.47*t)}var Oo=new Ea(new ct,1085802);Oo.material.transparent=!0;Oo.material.opacity=.6;Oo.material.fog=!1;function Ud(n,e){if(n&&(ei.remove(n),n.geometry.dispose()),!e.length)return;let t=new mt(oh(e),bs);return ei.add(t),t}function $t(n,e){nh=null,Qn&&Qn.remove(Oo);let t=e?.size>0;Cs=Ud(Cs,t?n.filter(i=>!e.has(i)):n),Qn=Ud(Qn,t?[...e].map(i=>({...i,color:ex(i),brush:{...jn,profile:i.brush?.profile||"Round"},flow:null,tone:null})):[]),Qn&&(Qn.geometry.computeBoundingBox(),Oo.box.copy(Qn.geometry.boundingBox),Qn.add(Oo),Qn.matrixAutoUpdate=!1,Qn.renderOrder=1),ti()}function tx(n,e){if(nh!==n&&($t(n),nh=n),!Cs)return;let t=Cs.geometry.attributes.color,i=0;for(let r of n){let s=As(r),o=e.has(r)?ex(r):null;for(let a=0;a<r.p.length/4;a++){let l=o||s(a);for(let c=0;c<Es;c++)t.setXYZ(i++,l.r,l.g,l.b)}}t.needsUpdate=!0,ti()}function Od(n){Qn&&(Qn.matrix.copy(n),Qn.matrixWorldNeedsUpdate=!0,ti())}function ci(){return Lt}function Ji(n){$0=Ud($0,n),ti()}var yr=new Aa(80,80,8559533,10071226);yr.renderOrder=-3;yr.position.y=-1.38;yr.material.transparent=!0;yr.material.opacity=.29;yr.material.depthWrite=!1;ei.add(yr);ei.fog=new fa(15397109,.05);var ah=new Ra(40);ah.setColors(15293259,2402170,3704796);ah.visible=!1;ei.add(ah);var Nd=Id(In,ti),el=Id(In,()=>{}),nx=Zi;function zo(){Nd.draw(ei,Lt,nx,ue,Ht.width,Ht.height)}function sl(n=Zi){nx=n,ah.visible=n.axes,yr.visible=n.grid,document.getElementById("editor").classList.toggle("customWorld",n.background!=="Studio"),document.getElementById("grid").classList.toggle("on",n.grid),ei.fog.color.set(n.world),ei.fog.density=n.render&&n.fog?n.density/100:.05,yr.material.fog=!0,Nd.load(n.background==="Photo"?n.backdrop:null)?.catch(()=>{}),n.background==="Studio"&&!(n.render&&(n.blur||n.grain||n.pixels))&&Nd.release(),ti()}function ix(){zo();let n=document.createElement("canvas"),e=n.width=innerWidth,t=n.height=innerHeight,i=n.getContext("2d",{willReadFrequently:!0});i.save(),i.translate(e*.48,t*.38),i.scale(e*.7354,t*.8768);let r=i.createRadialGradient(0,0,0,0,0,1);return r.addColorStop(0,"#fbfcfd"),r.addColorStop(.68,"#edf2f5"),r.addColorStop(1,"#e0e8ef"),i.fillStyle=r,i.fillRect(-2,-2,4,4),i.restore(),i.drawImage(Ht,0,0,e,t),n}function rx(n,e){zo();let t=document.createElement("canvas"),i=t.getContext("2d"),r=n/innerWidth,s=e/innerHeight,o=i.createRadialGradient(0,0,0,0,0,1);return o.addColorStop(0,"#fbfcfd"),o.addColorStop(.68,"#edf2f5"),o.addColorStop(1,"#e0e8ef"),i.save(),i.translate(.5-(r-.48)/.7354,.5-(s-.38)/.8768),i.fillStyle=o,i.fillRect(-2,-2,4,4),i.restore(),i.drawImage(Ht,Math.floor(r*Ht.width),Math.floor(s*Ht.height),1,1,0,0,1,1),"#"+Array.from(i.getImageData(0,0,1,1).data.slice(0,3),a=>a.toString(16).padStart(2,"0")).join("")}function sx(){return{heading:Math.round(Pt.radToDeg(Math.atan2(Math.sin(ue.yaw),Math.cos(ue.yaw)))),altitude:Math.round(Pt.radToDeg(ue.pitch))}}var J0=new Li(-1,1,1,-1,.01,500),th=new bn(36,1,.01,500),Lt=th,Dd=!1,ox=new Set;function lh(n){ox.add(n)}var ue={yaw:0,pitch:0,d:10,target:new hn,flat:!1};function ch(n,e){return n.focal?18/(n.focal*e):Math.tan(Math.PI/10)}function Vo(n=ue){return n.focal??18/(innerWidth/innerHeight*Math.tan(Math.PI/10))}function ax(){delete ue.focal,delete ue.pin}function ol(n=!1){ax(),Object.assign(ue,{yaw:n?.79:0,pitch:n?.35:0,d:Math.max(9.4,8.9*innerHeight/innerWidth),target:new hn,flat:!1}),Gn()}function Rs(n){n&&(ax(),Object.assign(ue,n,{target:new hn().fromArray(n.target)}),Gn())}function Fi(){return{...ue,target:ue.target.toArray()}}function lx(n,e){let t=new Ii,i=new mt(oh(e),bs),r=new Li(-3,3,.78,-.78,.01,20);r.position.z=5,t.add(i);let s=n.getContext("2d"),o=Math.min(Ht.width/n.width,Ht.height/n.height,1),a=Math.floor(n.width*o),l=Math.floor(n.height*o),c=In.getPixelRatio();try{In.setViewport(0,0,a/c,l/c),In.render(t,r),s.clearRect(0,0,n.width,n.height),s.drawImage(Ht,0,Ht.height-l,a,l,0,0,n.width,n.height)}finally{i.geometry.dispose(),In.setViewport(0,0,innerWidth,innerHeight),zo()}}async function uh(n,e=480,t=320){let i=new Ii,r=$u(i,()=>{});r.sync(n.images,-2),await r.ready();let s=n.environment||Zi,o=s.background==="Photo"?new nn(await Xr(s.backdrop)):null;o&&(o.colorSpace=tn,o.needsUpdate=!0);let a=Yu(i,()=>{});a.sync(n.models,-2);let{yaw:l,pitch:c,d:u,target:f,flat:h}=n.camera,p=e/t,g=ch(n.camera,p),x=u*g,m=h?new Li(-x*p,x*p,x,-x,.01,500):new bn(Pt.radToDeg(2*Math.atan(g)),p,.01,500),d=new hn().fromArray(f);m.position.setFromSphericalCoords(u,Math.PI/2-c,l).add(d),m.lookAt(d);let y=new mt(oh(Ss(n)),bs);i.add(y);let _=document.createElement("canvas");_.width=e,_.height=t;let v=_.getContext("2d"),T=Math.min(Ht.width/e,Ht.height/t,1),S=Math.floor(e*T),A=Math.floor(t*T),M=In.getPixelRatio();try{return In.setViewport(0,0,S/M,A/M),el.draw(i,m,s,n.camera,S,A,{texture:o}),v.drawImage(Ht,0,Ht.height-A,S,A,0,0,e,t),_.toDataURL("image/webp",.9)}finally{In.setViewport(0,0,innerWidth,innerHeight),y.geometry.dispose(),r.sync(),a.sync(),o?.dispose(),zo()}}function kd(){ue.pin&&ue.target.fromArray(ue.pin);let n=Math.max(Math.abs(Math.cos(ue.yaw)),Math.abs(Math.sin(ue.yaw)));Math.abs(Math.tan(ue.pitch))>n?(ue.pitch=Math.sign(ue.pitch)*(Math.PI/2-1e-4),ue.yaw=0):(ue.pitch=0,ue.yaw=Math.round(ue.yaw/(Math.PI/2))*Math.PI/2),ue.flat=!0,Gn()}function zd(n,e){let t=ue.yaw-n*.006,i=Pt.clamp(ue.pitch+e*.006,-1.5707,1.5707);if(ue.pin){let r=new hn().fromArray(ue.pin),s=new Fn().setFromEuler(new ai(-i,t,0,"YXZ"));ue.target.sub(r).applyQuaternion(Lt.quaternion.clone().invert()).applyQuaternion(s).add(r)}ue.yaw=t,ue.pitch=i,Gn()}function Ew(){let n=Aw.getContext("2d");n.clearRect(0,0,180,180);let e=Lt.quaternion.clone().invert(),i=[new hn(1,0,0),j0.clone(),new hn(0,0,1)].flatMap((r,s)=>[1,-1].map(o=>({v:r.clone().multiplyScalar(o).applyQuaternion(e),s:o,i:s})));for(let{v:r,s,i:o}of i.sort((a,l)=>a.v.z-l.v.z)){let a=90+r.x*64,l=90-r.y*64;n.globalAlpha=s>0?1:.45,n.strokeStyle=n.fillStyle=["#e95b4b","#24a77a","#3887dc"][o],n.lineWidth=4,n.beginPath(),n.moveTo(90,90),n.lineTo(a,l),n.stroke(),n.beginPath(),n.arc(a,l,s>0?18:8,0,7),n.fill(),s>0&&(n.fillStyle="white",n.font="bold 21px Arial",n.textAlign="center",n.fillText("XYZ"[o],a,l+7))}}function Gn(){let n=innerWidth/innerHeight,e=ch(ue,n),t=ue.d*e;th.fov=Pt.radToDeg(2*Math.atan(e)),Lt=ue.flat?J0:th,Object.assign(J0,{left:-t*n,right:t*n,top:t,bottom:-t}),th.aspect=n,Lt.position.setFromSphericalCoords(ue.d,Math.PI/2-ue.pitch,ue.yaw).add(ue.target),Lt.lookAt(ue.target),Lt.updateProjectionMatrix(),Lt.updateMatrixWorld(),document.querySelector("#lens").textContent=ue.flat?"Orthographic":"Perspective \xB7 "+Math.round(Vo())+" mm";let i=document.getElementById("pivotMarker");if(i.hidden=!ue.pin||!document.getElementById("showPivot").checked,!i.hidden){let r=new hn().fromArray(ue.pin).project(Lt);i.hidden=Math.abs(r.z)>1,i.style.left=(r.x+1)*50+"%",i.style.top=(1-r.y)*50+"%"}for(let r of ox)r();document.querySelector("#projection").classList.toggle("on",ue.flat),Ew(),ti()}function ti(){Dd||(Dd=!0,requestAnimationFrame(()=>{Dd=!1,zo()}))}function cx(){In.setPixelRatio(Math.min(2,devicePixelRatio)),In.setSize(innerWidth,innerHeight,!1),Gn()}window.addEventListener("resize",cx);cx();function Vd(n,e){Bo.setFromCamera({x:n/innerWidth*2-1,y:1-e/innerHeight*2},Lt);let t=Bo.ray.direction,i=Lt.matrixWorldInverse.elements,r=-(i[2]*t.x+i[6]*t.y+i[10]*t.z);return Bo.near=Lt.near/r,Bo.far=Lt.far/r,Bo}function nl(n,e){return Vd(n,e).ray.intersectPlane(new Sn().setFromNormalAndCoplanarPoint(Lt.getWorldDirection(new hn),ue.target),new hn)}function al(n,e,t,i,r){let s=nl(n,e);ue.d=Pt.clamp(ue.d*r,.45,400),Gn(),ue.target.add(s.sub(nl(t,i))),Gn()}function ll(n,e){let t=rh.target||ih.target||Rn;return t?Vd(n,e).intersectObject(t,!1)[0]?.point:nl(n,e)}function Jt(){return 2*ue.d*ch(ue,innerWidth/innerHeight)/innerHeight}function ux(n,e){let t=new hn,i=Jt();return n.map(r=>{let{p:s}=r,o=new Float64Array(s.length),a=1/0,l=1/0,c=-1/0,u=-1/0;for(let f=0;f<s.length;f+=4){t.fromArray(s,f).applyMatrix4(Lt.matrixWorldInverse);let h=-t.z,p=e+s[f+3]/i*(ue.flat?1:ue.d/Math.max(.01,h));t.applyMatrix4(Lt.projectionMatrix);let g=(t.x+1)*innerWidth/2,x=(1-t.y)*innerHeight/2;o[f]=g,o[f+1]=x,o[f+2]=h,o[f+3]=p,a=Math.min(a,g-p),c=Math.max(c,g+p),l=Math.min(l,x-p),u=Math.max(u,x+p)}return{stroke:r,screen:o,left:a,right:c,top:l,bottom:u}})}function cl(n,e=!1,t=!1){let i=ux(n,8),r=Jt();return(s,o)=>{let a,l=1/0,c=1/0;for(let{stroke:u,screen:f,left:h,right:p,top:g,bottom:x}of i)if(!(s<h||s>p||o<g||o>x))for(let m=4;m<f.length;m+=4){let d=f[m-4],y=f[m-3],_=f[m]-d,v=f[m+1]-y,T=Pt.clamp(((s-d)*_+(o-y)*v)/(_*_+v*v||1),0,1),S=d+_*T,A=y+v*T,M=Pt.lerp(f[m-2],f[m+2],T),w=Math.hypot(S-s,A-o)-Pt.lerp(f[m-1],f[m+3],T);if(!(M<Lt.near||M>Lt.far||w>0||w>l+.1||Math.abs(w-l)<.1&&M>c)){if((Rn||ih.target||rh.target)&&!e){let b=ll(S,A);if(b&&-b.applyMatrix4(Lt.matrixWorldInverse).z+r*2<M)continue}if(a=u,t){let b=ue.flat?T:T*f[m-2]/((1-T)*f[m+2]+T*f[m-2]);a=t==="sample"?{stroke:u,color:"#"+As(u)(m/4-1,b).getHexString()}:new hn().fromArray(u.p,m-4).lerp(new hn().fromArray(u.p,m),b)}l=w,c=M}}return a}}function hx(n,e,t){let i=cl(n,!0,!0)(e,t);if(i)return i;if(!yr.visible)return null;let r=Vd(e,t).ray.intersectPlane(new Sn(j0,1.38),new hn);return r&&Math.max(Math.abs(r.x),Math.abs(r.z))<=40?r:null}function fx(n){if(!n.length)return!1;let e=new ct,t=new hn,i=0;for(let{p:o}of n)for(let a=0;a<o.length;a+=4)e.expandByPoint(t.fromArray(o,a)),i=Math.max(i,o[a+3]);let r=e.expandByScalar(i).getBoundingSphere(new zn),s=ch(ue,innerWidth/innerHeight)*Math.min(1,innerWidth/innerHeight);return ue.target.copy(r.center),delete ue.pin,ue.d=Pt.clamp(r.radius*1.12/(ue.flat?s:Math.sin(Math.atan(s))),.45,400),Gn(),!0}function dx(n,e,t){let i=Jt()*2,r=Rn||ih.target||rh.target?(s,o,a)=>{let l=ll(s,o);return l&&-l.applyMatrix4(Lt.matrixWorldInverse).z+i<a}:null;return V0(ux(n,0),{radius:e,vacuum:t,shield:r,flat:ue.flat,near:Lt.near,far:Lt.far})}function hh(n,e){let t=Jt(),i=t*innerWidth*1.25,r=t*(n==="Curve"?2*Math.max(innerWidth,innerHeight):1.25*innerHeight);return{kind:n,center:ue.target.toArray(),q:Lt.quaternion.toArray(),w:i,h:r,points:e}}function fh(){return Rn.geometry.computeBoundingBox(),Rn.geometry.boundingBox.getCenter(new hn)}function dh(n){Rn.matrixAutoUpdate=!1,Rn.matrix.copy(n),Rn.matrixWorldNeedsUpdate=!0,ti()}function ph(n){Rn&&(Rn.material.uniforms.alpha.value=n/100,ti())}function ui(n,e=null,t=!1){if(Rn&&(ei.remove(Rn),Rn.traverse(l=>{l.geometry.dispose(),l.material.dispose()}),Rn=null),ti(),!n)return;let i=Ld(n),r=e||Array.from({length:i.attributes.position.count},()=>1);i.setAttribute("progress",new vt(r,1));let s=n.matrix?n.segments:n.kind==="Sphere"?24:n.kind==="Plane"?Math.max(4,Math.round(12*n.w/n.h)):12,o=n.kind==="Cube"?n.segments:12,a=new Tn({transparent:!0,side:Wt,depthWrite:!1,uniforms:{scale:{value:new Ke(s,o)},alpha:{value:(n.opacity??9)/100},editing:{value:t}},vertexShader:"attribute float progress;varying float start;varying vec2 v;void main(){start=progress;v=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying float start;varying vec2 v;uniform vec2 scale;uniform float alpha;uniform bool editing;
 void main(){vec2 t=v*scale; vec2 grid=abs(fract(t-.5)-.5)/max(fwidth(t),vec2(.0001));
 float l=1.-smoothstep(.0,1.,min(grid.x,grid.y));
 vec2 e=min(v,1.-v)/max(fwidth(v),vec2(.00001));
 float edge=1.-smoothstep(.4,1.8,min(e.x,e.y));
 gl_FragColor=start<max(.012,2.*fwidth(start))?vec4(1.,.38,.05,.97):vec4(editing?vec3(.05,.75,.39):vec3(.15,.61,.8),
 min(.98,alpha+(.19*l+.45*edge)*min(1.,alpha/.09)+(editing?.8*edge:0.)));}`});Rn=new mt(i,a),Rn.updateMatrixWorld(),ei.add(Rn)}var K0,tl=new lr;for(let n=0;n<3;n++){let e=new hn().setComponent(n,1);tl.add(new Ca(e,new hn,1,[15293259,2402170,3704796][n]))}function px(n){clearTimeout(K0),tl.children.forEach((e,t)=>{e.visible=!!(n&1<<t)}),tl.scale.setScalar(Jt()*135),ei.add(tl),ti(),K0=setTimeout(()=>{ei.remove(tl),ti()},1200)}function mx(n){let e=Lt.clone(),t=innerWidth/innerHeight,i=new Ii,r=$u(i,()=>{}),o=Cs&&!Qn&&!nh?Cs.geometry:oh(Ss(n)),a=new mt(o,bs),l=n.environment||Zi,c=Fi(),u=el.load(l.background==="Photo"?l.backdrop:null);i.add(a);let f=Yu(i,()=>{}),h=(n.models||[]).filter(d=>d.mode!=="hidden"),p=(n.images||[]).filter(d=>d.mode==="trace"||d.mode==="view"),g=!1,x=!1;async function m(d,{background:y,color:_,include:v},T){let S=v&&p.length+h.length>0;if(S!==g&&(f.sync(S?h:[],-2),r.sync(S?p:[],-2),g=S),S&&await r.ready(),await u,x)return;let{width:A,height:M}=d,w=d.getContext("2d");if(!w)throw Error("Canvas unavailable. Choose a lower resolution.");let b=Math.max(A,M*t),E=b/t,C=(b-A)/2,R=(E-M)/2;if(w.clearRect(0,0,A,M),y==="studio"){w.save(),w.translate(b*.48-C,E*.38-R),w.scale(b*.52*Math.SQRT2,E*.62*Math.SQRT2);let q=w.createRadialGradient(0,0,0,0,0,1);q.addColorStop(0,"#fbfcfd"),q.addColorStop(.68,"#edf2f5"),q.addColorStop(1,"#e0e8ef"),w.fillStyle=q,w.fillRect(-2,-2,4,4),w.restore()}else y==="solid"&&(w.fillStyle=_,w.fillRect(0,0,A,M));let I=l.render&&y!=="transparent"?Math.min(Math.floor(Math.min(Ht.width,Ht.height)/4),(l.blur?25:0)+(l.pixels?Math.ceil(l.block*b/innerWidth/2)+1:0)):0,D=Math.min(Ht.width-2*I,1536),U=Math.min(Ht.height-2*I,1536);if(!D||!U)throw Error("Reopen the drawing and try again.");let k=Math.ceil(A/D)*Math.ceil(M/U),O=0;for(let q=0;q<M;q+=U)for(let j=0;j<A;j+=D){let V=Math.min(D,A-j),ee=Math.min(U,M-q),de=In.getPixelRatio();if(Ht.width<V||Ht.height<ee||In.getContext().isContextLost())throw Error("Display changed. Reopen Export image and try again.");let ye=C+j-I,le=R+q-I,H=V+2*I,$=ee+2*I;e.setViewOffset(b,E,ye,le,H,$);let se=In.getViewport(new It);try{In.setViewport(0,0,H/de,$/de),el.draw(i,e,l,c,H,$,{background:y,color:_,x:ye,y:le,fw:b,fh:E}),w.drawImage(Ht,I,Ht.height-ee-I,V,ee,j,q,V,ee)}finally{In.setViewport(se),zo()}T&&++O<k&&await T(O/k)}}return{draw:m,aspect:t,hasInk:o.index.count>0,planes:p.length+h.length,flat:e.isOrthographicCamera,dispose(){x=!0,r.sync(),f.sync(),Cs?.geometry!==o&&o.dispose(),el.load(null),el.release()}}}function gx(n,e,{mode:t,radius:i,inner:r,strength:s}){let o=ko.memory,a=$i+n.byteLength-o.buffer.byteLength;a>0&&o.grow(Math.ceil(a/65536));let l=new Float64Array(o.buffer,$i,n.length);l.set(n);let c=!1;for(let[u,f,h,p]of e)ko.deform($i,n.length/3,t,u,f,h,p,i,r,s)&&(c=!0);return c&&n.set(l),c}var sn=n=>document.getElementById(n),ul=new Intl.NumberFormat;function xx({doc:n,ink:e,ids:t,saveCopy:i,exit:r,toast:s}){let o=sn("lightPanel"),a=sn("lightAmount"),l=sn("lightGroups"),c=sn("lightCompare"),u=sn("lightCopy"),f=sn("lightApply"),h=new Map,p=new Map;for(let C of e)h.set(C.group,(h.get(C.group)||0)+1);l.replaceChildren();for(let C of n.groups){let R=document.createElement("label"),I=document.createElement("input");I.type="checkbox",I.disabled=!h.has(C.id),I.checked=!I.disabled&&(!t||t.has(C.id)),R.append(I,C.name+(qr(n,C)?I.disabled?" \xB7 Empty":"":" \xB7 Hidden")),l.append(R),p.set(C.id,I)}let g=new AbortController,x=(C,R,I)=>C.addEventListener(R,I,{signal:g.signal}),m=new Map,d=e,y,_=null,v=!1;function T(C){u.disabled=C||!i,f.disabled=c.disabled=C}function S(){_!==null&&(_=null,c.textContent="Hold to compare",c.classList.remove("on"),$t(d))}function A(){clearTimeout(y),S();let C=Number(a.value);m=new Map;let R=0,I=0,D=0,U=0,k=e.map(O=>{if(!p.get(O.group).checked)return O;let q=Q0(O,C);return q!==O&&m.set(O,q),O.brush?.profile==="Taper"&&U++,D++,R+=O.p.length/4,I+=q.p.length/4,q});(m.size||d!==e)&&$t(k),d=m.size?k:e,sn("lightBefore").textContent=ul.format(R),sn("lightAfter").textContent=ul.format(I),sn("lightFrom").textContent=ul.format(sh(R,D)),sn("lightTo").textContent=ul.format(sh(I,D)),sn("lightDelta").textContent=D?m.size?ul.format(R-I)+" fewer points \xB7 "+(100*(R-I)/R).toFixed(1)+"% saved":"No points removed":"Choose a visible group",sn("lightNote").textContent=(U?U+" Taper strokes protected. ":"")+"Centerline bounds preserved. Orbit to check the silhouette and pressure detail.",T(!m.size)}function M(){clearTimeout(y),S(),T(!0),sn("lightLevel").textContent=a.value+"%",sn("lightDelta").textContent="Updating preview\u2026",y=setTimeout(A,130)}x(a,"input",M),x(a,"change",A),x(l,"change",A),x(sn("lightAll"),"click",()=>{for(let C of p.values())C.checked=!C.disabled;A()});function w(C){_!==null||c.disabled||(_=C,c.textContent="Original",c.classList.add("on"),$t(e))}x(c,"contextmenu",C=>C.preventDefault()),x(c,"pointerdown",C=>{C.button||(c.setPointerCapture(C.pointerId),w(C.pointerId))});for(let C of["pointerup","pointercancel","lostpointercapture"])x(c,C,R=>{R.pointerId===_&&S()});x(c,"keydown",C=>{(C.key===" "||C.key==="Enter")&&(C.preventDefault(),w("key"))}),x(c,"keyup",S),x(c,"blur",S),x(window,"blur",S);function b(C){v||(clearTimeout(y),g.abort(),o.hidden=!0,l.replaceChildren(),sn("editor").classList.remove("restyling","lightening"),r(C))}let E=()=>n.strokes.map(C=>m.get(C)||C);return x(sn("lightCancel"),"click",()=>b()),x(f,"click",()=>b({strokes:E()})),x(u,"click",async()=>{v=!0,o.inert=!0;try{let C=await i(E());v=!1,b({saved:C})}catch(C){s(C.message,4500)}finally{v=!1,o.inert=!1}}),a.value=35,sn("lightLevel").textContent="35%",o.hidden=!1,sn("editor").classList.add("restyling","lightening"),sn("lightBody").scrollTop=0,A(),{styling:!0,cancel:()=>b()}}var qe=n=>document.getElementById(n),yx=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.onclick=e,t};function Cw(n,e){if(n.brush)return n.brush;let t=Math.max(1,Math.min(100,Math.round(2*n.p[3]/e)));return{...jn,color:n.color,width:t,pressure:"Off"}}function Rw(n,e,t){if(!Object.keys(t).some(s=>e[s]!==t[s]))return n;if(!n.brush&&Object.keys(t).every(s=>s==="color"))return{...n,color:t.color};let i={...e,...t},r={...n,brush:i,color:i.color,normal:n.normal||[0,0,1]};if(i.width!==e.width){let s=i.width/e.width;r.p=n.p.slice();for(let o=3;o<r.p.length;o+=4)r.p[o]*=s}return r}function vx({selected:n,ink:e,presets:t=[],exit:i}){let r=qe("stylePanel"),s=Jt(),o=new Map(e.map(R=>[R,Cw(R,s)])),a={},l=[],c=[];qe("restyleWheel").open=!1;let u=Tl(qe("selectedWheel"),(R,I)=>{I?M({color:R}):(qe("inkHex").value=R,qe("inkColor").value=R,T({color:R}))}),f=n,h={},p=null,g=0,x=!1,m=!1,d=(R,I)=>I==="group"?R.group:o.get(R)[I];function y(R){if(R in h)return h[R];let I=d(f.values().next().value,R);for(let D of f)if(d(D,R)!==I)return null;return I}function _(R){let I=new Map;for(let D of f){let U=Rw(D,o.get(D),R);U!==D&&I.set(D,U)}return I}function v(){if(g=0,m)return $t(e,f);if(x)return $t(e);let R=_(p||h);$t(e.map(I=>R.get(I)||I))}function T(R){p={...h,...R},g||(g=requestAnimationFrame(v))}function S(){p=null,qe("styleCount").textContent=f.size+(f.size===1?" stroke":" strokes"),qe("styleUndo").disabled=!l.length,qe("styleRedo").disabled=!c.length;let R=Object.keys(h).length>0;qe("styleApply").disabled=!R&&f===n;for(let k of qe("styleMatch").children)k.disabled=R||f.size===e.length;qe("matchHint").textContent=R?"Undo style changes to expand the selection.":f.size===e.length?"All visible ink selected.":"Matches visible strokes across groups.";let I=y("color"),D=y("material"),U=y("profile");qe("inkHex").value=I?.toUpperCase()||"",qe("inkHex").placeholder="Mixed",qe("inkColor").value=I||o.get(f.values().next().value).color,u(qe("inkColor").value),qe("styleProfile").textContent=U||"Mixed",qe("styleMaterial").textContent=D||"Mixed";for(let[k,O]of[["inkProfiles",U],["inkMaterials",D],["inkSwatches",I]])for(let q of qe(k).children){let j=q.value===O;q.classList.toggle("on",j),q.setAttribute("aria-pressed",String(j))}for(let[k,{slider:O,number:q}]of Object.entries(a)){let j=y(k);O.value=j??o.get(f.values().next().value)[k],q.value=j??"",q.placeholder="Mix",O.setAttribute("aria-valuetext",j===null?"Mixed":String(j))}qe("inkGlow").hidden=D!=="Glow",qe("inkPatternRow").hidden=!["Shaded","Shadeless"].includes(D),qe("inkPattern").value=y("pattern")||"",qe("inkPreset").value="",g||(g=requestAnimationFrame(v))}function A(R,I=f){l.push({targets:f,patch:h}),l.length>60&&l.shift(),c.length=0,h=R,f=I,S()}function M(R){let I={...h,...R};for(let D of Object.keys(R)){let U=!0;for(let k of f)if(d(k,D)!==R[D]){U=!1;break}U&&delete I[D]}if(Object.keys(R).every(D=>h[D]===I[D]))return S();A(I)}function w(R){let I=R?c:l;if(!I.length)return;let D=I.pop();(R?l:c).push({targets:f,patch:h}),f=D.targets,h=D.patch,S()}for(let R of qe("styleMatch").children)R.onclick=()=>{let I=R.dataset.match,D=new Set([...f].map(k=>d(k,I))),U=new Set(e.filter(k=>D.has(d(k,I))));U.size>f.size?A({},U):qe("matchHint").textContent="No additional matches."};function b(R,I,D){let U=document.createElement("div"),k=document.createElement("input"),O=document.createElement("input");U.className="brushRange",U.textContent=D,k.type="range",O.type="number",O.inputMode="numeric";for(let q of[k,O]){let[j,V]=Fo[I];q.min=j,q.max=V,q.setAttribute("aria-label","Selected "+I+(q===O?" value":""))}k.oninput=()=>{O.value=k.value,k.setAttribute("aria-valuetext",k.value),T({[I]:+k.value})},k.onchange=()=>M({[I]:+k.value}),k.onpointercancel=S,O.onchange=()=>O.value&&O.validity.valid?M({[I]:+O.value}):S(),O.onkeydown=q=>{q.key==="Enter"&&O.blur()},a[I]={slider:k,number:O},U.append(k,O),qe(R).append(U)}qe("styleRanges").replaceChildren(),qe("inkGlow").replaceChildren(),b("styleRanges","width","Width \xB7 px"),b("styleRanges","opacity","Opacity %"),b("inkGlow","glow","Glow %");for(let[R,I,D]of[["inkProfiles","profile",Kn],["inkMaterials","material",ws]])qe(R).replaceChildren(...D.map((U,k)=>{let O=yx(U,()=>M({[I]:U}));return O.value=U,I==="profile"&&O.prepend(qe("profiles").children[k].querySelector("svg").cloneNode(!0)),O}));qe("inkSwatches").replaceChildren(...[...qe("colors").children].map(R=>{let I=R.title,D=yx("",()=>M({color:I})),U=document.createElement("i");return D.title=D.value=I,U.style.background=I,D.append(U),D})),qe("inkColor").oninput=R=>{T({color:R.target.value}),qe("inkHex").value=R.target.value},qe("inkColor").onchange=R=>M({color:R.target.value}),qe("inkHex").onchange=R=>{let I=R.target.value.trim().replace(/^#/,"").toLowerCase();/^[a-f0-9]{6}$/.test(I)?M({color:"#"+I}):S()},qe("inkHex").onkeydown=R=>{R.key==="Enter"&&R.target.blur()},qe("inkPattern").replaceChildren(new Option("Mixed",""),...Ts.map(R=>new Option(R,R))),qe("inkPattern").options[0].disabled=!0,qe("inkPattern").onchange=R=>M({pattern:R.target.value}),qe("inkPresetRow").hidden=!t.length,qe("inkPreset").replaceChildren(new Option("Apply preset\u2026",""),...t.map((R,I)=>new Option(R.name,I))),qe("inkPreset").onchange=R=>{let I=t[R.target.value];if(!I)return;let{pressure:D,response:U,...k}=I.brush;M(k)};function E(R){cancelAnimationFrame(g);for(let D of r.querySelectorAll("button,input,select"))D.onclick=D.oninput=D.onchange=D.onkeydown=D.oncontextmenu=null,D.onpointercancel=D.onpointerdown=D.onlostpointercapture=null;qe("selectedWheel").replaceWith(qe("selectedWheel").cloneNode(!1)),r.hidden=!0,qe("editor").classList.remove("restyling");let I=R?_(h):new Map;i(I,R?new Set([...f].map(D=>I.get(D)||D)):n)}qe("styleUndo").onclick=()=>w(!1),qe("styleRedo").onclick=()=>w(!0),qe("styleApply").onclick=()=>E(!0),qe("styleCancel").onclick=()=>E(!1);function C(R,I){let D=qe(R);function U(k){D.classList.toggle("on",k),I(k),g||(g=requestAnimationFrame(v))}D.classList.remove("on"),D.oncontextmenu=k=>k.preventDefault(),D.onpointerdown=k=>{D.setPointerCapture(k.pointerId),U(!0)},D.onlostpointercapture=()=>U(!1)}return C("styleCompare",R=>x=R),C("styleLocate",R=>m=R),r.hidden=!1,qe("editor").classList.add("restyling"),qe("styleBody").scrollTop=0,S(),{styling:!0,step:w,cancel:()=>E(!1)}}var pt=n=>document.getElementById(n),Iw=["Push","Pinch","Comb"],Hd=["Size","Range","Strength"];function _x(){let n=+pt("liqSize").value/2;return{mode:Iw.indexOf(pt("liqMode").value),radius:n,inner:n*pt("liqRange").value/100,strength:pt("liqStrength").value/100}}function Pw(n,e,t,i){let r=_x(),s=ci(),o=new F,a=new F(1,0,0).applyQuaternion(s.quaternion),l=new F(0,1,0).applyQuaternion(s.quaternion),c=Jt();function u(y){let _=[],v=1/0,T=1/0,S=-1/0,A=-1/0,M=y.p;for(let w=0;w<M.length;w+=4){o.fromArray(M,w).applyMatrix4(s.matrixWorldInverse);let b=-o.z;o.applyMatrix4(s.projectionMatrix);let E=(o.x+1)*innerWidth/2,C=(1-o.y)*innerHeight/2,R=b>=s.near&&b<=s.far?c*(ue.flat?1:b/ue.d):0;_.push(E,C,R),R&&(v=Math.min(v,E),S=Math.max(S,E),T=Math.min(T,C),A=Math.max(A,C))}return{line:y,coords:new Float64Array(_),left:v,top:T,right:S,bottom:A}}function f(y){if(r.mode===2||e<=0)return y;let{coords:_,line:v}=y,{p:T,flow:S}=v,A=Math.max(8,r.radius*.4),M,w=0;for(let b=3,E=4;b<_.length;b+=3,E+=4){let C=Math.hypot(_[b]-_[b-3],_[b+1]-_[b-2]),R=_[b+2]&&_[b-1]?Math.min(64,Math.ceil(C/A),e-w+1):1;R>1&&!M&&(M={...v,p:T.slice(0,E)},v.tone&&(M.tone=v.tone.slice(0,E/4)),S&&(M.flow=S.slice(0,E/4)));for(let I=1;I<R;I++){let D=I/R,U=D*_[b-1]/((1-D)*_[b+2]+D*_[b-1]);for(let k=0;k<4;k++)M.p.push(T[E+k-4]*(1-U)+T[E+k]*U);v.tone&&M.tone.push(v.tone[E/4-1]*(1-U)+v.tone[E/4]*U),S&&M.flow.push(S[E/4-1]*(1-U)+S[E/4]*U),w++}M&&(M.p.push(T[E],T[E+1],T[E+2],T[E+3]),v.tone&&M.tone.push(v.tone[E/4]),S&&M.flow.push(S[E/4]))}return M?{...u(M),added:w}:y}let h=n.map(u),p=n.slice(),g=[],x=!1;function m(y,_){let v=Math.hypot(y-t,_-i);if(v<.35)return;let T=Math.ceil(v/Math.min(6,r.radius*.18)),S=(y-t)/T,A=(_-i)/T;for(let M=0;M<T;M++)g.push([t+(M+.5)*S,i+(M+.5)*A,S,A]);t=y,i=_}function d(){if(!g.length||!r.strength)return!1;let y=!1,_=1/0,v=1/0,T=-1/0,S=-1/0;for(let[A,M]of g)_=Math.min(_,A-r.radius),T=Math.max(T,A+r.radius),v=Math.min(v,M-r.radius),S=Math.max(S,M+r.radius);for(let A=0;A<h.length;A++){let M=h[A];if(M.left>T||M.right<_||M.top>S||M.bottom<v)continue;M.base||(M=f(M),M.base=M.coords.slice());let{coords:w,base:b,line:E}=M;if(gx(w,g,r)){M.edited||(e-=M.added||0,M.edited={...E,p:E.p.slice()},h[A]=M,p[A]=M.edited);for(let C=0,R=0;C<w.length;C+=3,R+=4){let I=w[C+2];if(!I)continue;let D=(w[C]-b[C])*I,U=(b[C+1]-w[C+1])*I;o.fromArray(E.p,R).addScaledVector(a,D).addScaledVector(l,U).toArray(M.edited.p,R)}M.left=Math.min(M.left,_),M.right=Math.max(M.right,T),M.top=Math.min(M.top,v),M.bottom=Math.max(M.bottom,S),y=x=!0}}return g.length=0,y}return{move:m,flush:d,next:p,get changed(){return x}}}function Mx({selected:n,ink:e,total:t,controls:i,exit:r}){let s=[...n],o=e.filter(C=>!n.has(C)),a=pt("liqPanel"),l=pt("liqCursor"),c=pt("liqMode"),u=s,f=null,h=!1,p=!1,g=[],x=[],m=3e5-t+s.reduce((C,R)=>C+R.p.length/4,0),d=["Drag to move nearby points.","Pull points toward the brush center.","Rub over uneven lines to smooth them."];pt("editor").classList.add("liquifying"),pt("liqActions").hidden=!1,pt("liqCount").textContent=s.length+" selected";function y(C,R){l.style.left=C+"px",l.style.top=R+"px",l.hidden=p||h}function _(){l.hidden=!0}function v(){let{radius:C,inner:R,mode:I}=_x();l.style.width=l.style.height=2*C+"px",pt("liqCore").style.width=pt("liqCore").style.height=2*R+"px",l.dataset.mode=c.value,pt("liqHint").textContent=d[I];for(let D of Hd)pt("liq"+D+"Out").textContent=pt("liq"+D).value+(D==="Size"?" px":"%")}function T(){_(),pt("undo").disabled=!g.length||h,pt("redo").disabled=!x.length||h,pt("liqReset").disabled=pt("liqCompare").disabled=u===s,pt("liqApply").disabled=h,pt("liqCompare").classList.toggle("on",h),pt("liqSwitch").textContent=p?"Liquify":"Transform",a.hidden=p,i.show(p?u.length:0,p&&!h?u:null),p?(Ji([]),$t(o,new Set(h?s:u))):Ji(h?s:u)}function S(C){g.push(u),g.length>60&&g.shift(),x.length=0,u=C,T()}function A(C){if(h||f)return;let R=C?x:g;R.length&&((C?g:x).push(u),u=R.pop(),T())}function M(){_(),(f||h)&&(f=null,h=!1,T())}function w(C){i.cancel(),M(),pt("editor").classList.remove("liquifying"),a.hidden=pt("liqActions").hidden=!0,Ji([]);for(let R of["liqGrip","liqCompare","liqSwitch","liqReset","liqCancel","liqApply",...Hd.map(I=>"liq"+I),"liqMode"]){let I=pt(R);I.onclick=I.oninput=I.onpointerdown=I.onpointermove=I.onpointerup=I.onpointercancel=I.onlostpointercapture=I.onkeydown=I.onkeyup=I.onblur=null}r(C&&u!==s?new Map(s.map((R,I)=>[R,u[I]])):null,C)}c.oninput=v;let b=pt("liqGrip");b.onpointerdown=C=>{b.setPointerCapture(C.pointerId);let R=c.selectedIndex;b.onpointermove=I=>{b.hasPointerCapture(I.pointerId)&&(c.selectedIndex=Math.min(2,Math.max(0,R+Math.round((I.clientY-C.clientY)/30))),v())}};for(let C of Hd){let R=pt("liq"+C);R.oninput=()=>{v(),y(innerWidth/2,innerHeight/2)},R.onpointerup=R.onpointercancel=R.onblur=_}pt("liqReset").onclick=()=>{u!==s&&S(s)},pt("liqSwitch").onclick=()=>{p=!p,p||$t(o),T()};let E=pt("liqCompare");return E.onpointerdown=C=>{E.setPointerCapture(C.pointerId),h=!0,T()},E.onpointerup=E.onpointercancel=E.onlostpointercapture=E.onblur=()=>{h&&(h=!1,T())},E.onkeydown=C=>{(C.key===" "||C.key==="Enter")&&(C.preventDefault(),h=!0,T())},E.onkeyup=E.onblur,pt("liqApply").onclick=()=>w(!0),pt("liqCancel").onclick=()=>w(!1),$t(o),v(),T(),{liquid:!0,step:A,hide:_,abort:M,cancel:()=>w(!1),apply:()=>w(!0),get solid(){return p||h},selection:()=>p&&!h?new Set(u):null,transformed:C=>S(u.map(R=>C.get(R)||R)),cursorAt:y,begin(C,R){let I=m-u.reduce((D,U)=>D+U.p.length/4,0);f=Pw(u,I,C,R),y(C,R)},move(C,R){y(C,R),f.move(C,R)},preview(){f?.flush()&&Ji(f.next)},finish(){f.flush();let C=f.changed?f.next:null;f=null,_(),C&&S(C)}}}var fn=Uint8Array,hi=Uint16Array,Yd=Int32Array,Zd=new fn([0,0,0,0,0,0,0,0,1,1,1,1,2,2,2,2,3,3,3,3,4,4,4,4,5,5,5,5,0,0,0,0]),$d=new fn([0,0,0,0,1,1,2,2,3,3,4,4,5,5,6,6,7,7,8,8,9,9,10,10,11,11,12,12,13,13,0,0]),bx=new fn([16,17,18,0,8,7,9,6,10,5,11,4,12,3,13,2,14,1,15]),Ix=function(n,e){for(var t=new hi(31),i=0;i<31;++i)t[i]=e+=1<<n[i-1];for(var r=new Yd(t[30]),i=1;i<30;++i)for(var s=t[i];s<t[i+1];++s)r[s]=s-t[i]<<5|i;return{b:t,r}},Px=Ix(Zd,2),Lw=Px.b,Wd=Px.r;Lw[28]=258,Wd[258]=28;var Lx=Ix($d,0),dP=Lx.b,Sx=Lx.r,Xd=new hi(32768);for(gt=0;gt<32768;++gt)vr=(gt&43690)>>1|(gt&21845)<<1,vr=(vr&52428)>>2|(vr&13107)<<2,vr=(vr&61680)>>4|(vr&3855)<<4,Xd[gt]=((vr&65280)>>8|(vr&255)<<8)>>1;var vr,gt,dl=(function(n,e,t){for(var i=n.length,r=0,s=new hi(e);r<i;++r)n[r]&&++s[n[r]-1];var o=new hi(e);for(r=1;r<e;++r)o[r]=o[r-1]+s[r-1]<<1;var a;if(t){a=new hi(1<<e);var l=15-e;for(r=0;r<i;++r)if(n[r])for(var c=r<<4|n[r],u=e-n[r],f=o[n[r]-1]++<<u,h=f|(1<<u)-1;f<=h;++f)a[Xd[f]>>l]=c}else for(a=new hi(i),r=0;r<i;++r)n[r]&&(a[r]=Xd[o[n[r]-1]++]>>15-n[r]);return a}),Ps=new fn(288);for(gt=0;gt<144;++gt)Ps[gt]=8;var gt;for(gt=144;gt<256;++gt)Ps[gt]=9;var gt;for(gt=256;gt<280;++gt)Ps[gt]=7;var gt;for(gt=280;gt<288;++gt)Ps[gt]=8;var gt,gh=new fn(32);for(gt=0;gt<32;++gt)gh[gt]=5;var gt,Dw=dl(Ps,9,0);var Uw=dl(gh,5,0);var Dx=function(n){return(n+7)/8|0},Ux=function(n,e,t){return(e==null||e<0)&&(e=0),(t==null||t>n.length)&&(t=n.length),new fn(n.subarray(e,t))};var Nw=["unexpected EOF","invalid block type","invalid length/literal","invalid distance","stream finished","no stream handler",,"no callback","invalid UTF-8 data","extra field too long","date not in range 1980-2099","filename too long","stream finishing","invalid zip data"],Si=function(n,e,t){var i=new Error(e||Nw[n]);if(i.code=n,Error.captureStackTrace&&Error.captureStackTrace(i,Si),!t)throw i;return i};var _r=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8},hl=function(n,e,t){t<<=e&7;var i=e/8|0;n[i]|=t,n[i+1]|=t>>8,n[i+2]|=t>>16},Gd=function(n,e){for(var t=[],i=0;i<n.length;++i)n[i]&&t.push({s:i,f:n[i]});var r=t.length,s=t.slice();if(!r)return{t:Fx,l:0};if(r==1){var o=new fn(t[0].s+1);return o[t[0].s]=1,{t:o,l:1}}t.sort(function(T,S){return T.f-S.f}),t.push({s:-1,f:25001});var a=t[0],l=t[1],c=0,u=1,f=2;for(t[0]={s:-1,f:a.f+l.f,l:a,r:l};u!=r-1;)a=t[t[c].f<t[f].f?c++:f++],l=t[c!=u&&t[c].f<t[f].f?c++:f++],t[u++]={s:-1,f:a.f+l.f,l:a,r:l};for(var h=s[0].s,i=1;i<r;++i)s[i].s>h&&(h=s[i].s);var p=new hi(h+1),g=qd(t[u-1],p,0);if(g>e){var i=0,x=0,m=g-e,d=1<<m;for(s.sort(function(S,A){return p[A.s]-p[S.s]||S.f-A.f});i<r;++i){var y=s[i].s;if(p[y]>e)x+=d-(1<<g-p[y]),p[y]=e;else break}for(x>>=m;x>0;){var _=s[i].s;p[_]<e?x-=1<<e-p[_]++-1:++i}for(;i>=0&&x;--i){var v=s[i].s;p[v]==e&&(--p[v],++x)}g=e}return{t:new fn(p),l:g}},qd=function(n,e,t){return n.s==-1?Math.max(qd(n.l,e,t+1),qd(n.r,e,t+1)):e[n.s]=t},wx=function(n){for(var e=n.length;e&&!n[--e];);for(var t=new hi(++e),i=0,r=n[0],s=1,o=function(l){t[i++]=l},a=1;a<=e;++a)if(n[a]==r&&a!=e)++s;else{if(!r&&s>2){for(;s>138;s-=138)o(32754);s>2&&(o(s>10?s-11<<5|28690:s-3<<5|12305),s=0)}else if(s>3){for(o(r),--s;s>6;s-=6)o(8304);s>2&&(o(s-3<<5|8208),s=0)}for(;s--;)o(r);s=1,r=n[a]}return{c:t.subarray(0,i),n:e}},fl=function(n,e){for(var t=0,i=0;i<e.length;++i)t+=n[i]*e[i];return t},Nx=function(n,e,t){var i=t.length,r=Dx(e+2);n[r]=i&255,n[r+1]=i>>8,n[r+2]=n[r]^255,n[r+3]=n[r+1]^255;for(var s=0;s<i;++s)n[r+s+4]=t[s];return(r+4+i)*8},Tx=function(n,e,t,i,r,s,o,a,l,c,u){_r(e,u++,t),++r[256];for(var f=Gd(r,15),h=f.t,p=f.l,g=Gd(s,15),x=g.t,m=g.l,d=wx(h),y=d.c,_=d.n,v=wx(x),T=v.c,S=v.n,A=new hi(19),M=0;M<y.length;++M)++A[y[M]&31];for(var M=0;M<T.length;++M)++A[T[M]&31];for(var w=Gd(A,7),b=w.t,E=w.l,C=19;C>4&&!b[bx[C-1]];--C);var R=c+5<<3,I=fl(r,Ps)+fl(s,gh)+o,D=fl(r,h)+fl(s,x)+o+14+3*C+fl(A,b)+2*A[16]+3*A[17]+7*A[18];if(l>=0&&R<=I&&R<=D)return Nx(e,u,n.subarray(l,l+c));var U,k,O,q;if(_r(e,u,1+(D<I)),u+=2,D<I){U=dl(h,p,0),k=h,O=dl(x,m,0),q=x;var j=dl(b,E,0);_r(e,u,_-257),_r(e,u+5,S-1),_r(e,u+10,C-4),u+=14;for(var M=0;M<C;++M)_r(e,u+3*M,b[bx[M]]);u+=3*C;for(var V=[y,T],ee=0;ee<2;++ee)for(var de=V[ee],M=0;M<de.length;++M){var ye=de[M]&31;_r(e,u,j[ye]),u+=b[ye],ye>15&&(_r(e,u,de[M]>>5&127),u+=de[M]>>12)}}else U=Dw,k=Ps,O=Uw,q=gh;for(var M=0;M<a;++M){var le=i[M];if(le>255){var ye=le>>18&31;hl(e,u,U[ye+257]),u+=k[ye+257],ye>7&&(_r(e,u,le>>23&31),u+=Zd[ye]);var H=le&31;hl(e,u,O[H]),u+=q[H],H>3&&(hl(e,u,le>>5&8191),u+=$d[H])}else hl(e,u,U[le]),u+=k[le]}return hl(e,u,U[256]),u+k[256]},Fw=new Yd([65540,131080,131088,131104,262176,1048704,1048832,2114560,2117632]),Fx=new fn(0),Bw=function(n,e,t,i,r,s){var o=s.z||n.length,a=new fn(i+o+5*(1+Math.ceil(o/7e3))+r),l=a.subarray(i,a.length-r),c=s.l,u=(s.r||0)&7;if(e){u&&(l[0]=s.r>>3);for(var f=Fw[e-1],h=f>>13,p=f&8191,g=(1<<t)-1,x=s.p||new hi(32768),m=s.h||new hi(g+1),d=Math.ceil(t/3),y=2*d,_=function(We){return(n[We]^n[We+1]<<d^n[We+2]<<y)&g},v=new Yd(25e3),T=new hi(288),S=new hi(32),A=0,M=0,w=s.i||0,b=0,E=s.w||0,C=0;w+2<o;++w){var R=_(w),I=w&32767,D=m[R];if(x[I]=D,m[R]=I,E<=w){var U=o-w;if((A>7e3||b>24576)&&(U>423||!c)){u=Tx(n,l,0,v,T,S,M,b,C,w-C,u),b=A=M=0,C=w;for(var k=0;k<286;++k)T[k]=0;for(var k=0;k<30;++k)S[k]=0}var O=2,q=0,j=p,V=I-D&32767;if(U>2&&R==_(w-V))for(var ee=Math.min(h,U)-1,de=Math.min(32767,w),ye=Math.min(258,U);V<=de&&--j&&I!=D;){if(n[w+O]==n[w+O-V]){for(var le=0;le<ye&&n[w+le]==n[w+le-V];++le);if(le>O){if(O=le,q=V,le>ee)break;for(var H=Math.min(V,le-2),$=0,k=0;k<H;++k){var se=w-V+k&32767,ge=x[se],Q=se-ge&32767;Q>$&&($=Q,D=se)}}}I=D,D=x[I],V+=I-D&32767}if(q){v[b++]=268435456|Wd[O]<<18|Sx[q];var oe=Wd[O]&31,Me=Sx[q]&31;M+=Zd[oe]+$d[Me],++T[257+oe],++S[Me],E=w+O,++A}else v[b++]=n[w],++T[n[w]]}}for(w=Math.max(w,E);w<o;++w)v[b++]=n[w],++T[n[w]];u=Tx(n,l,c,v,T,S,M,b,C,w-C,u),c||(s.r=u&7|l[u/8|0]<<3,u-=7,s.h=m,s.p=x,s.i=w,s.w=E)}else{for(var w=s.w||0;w<o+c;w+=65535){var B=w+65535;B>=o&&(l[u/8|0]=c,B=o),u=Nx(l,u+1,n.subarray(w,B))}s.i=o}return Ux(a,0,i+Dx(u)+r)},Ow=(function(){for(var n=new Int32Array(256),e=0;e<256;++e){for(var t=e,i=9;--i;)t=(t&1&&-306674912)^t>>>1;n[e]=t}return n})(),kw=function(){var n=-1;return{p:function(e){for(var t=n,i=0;i<e.length;++i)t=Ow[t&255^e[i]]^t>>>8;n=t},d:function(){return~n}}};var zw=function(n,e,t,i,r){if(!r&&(r={l:1},e.dictionary)){var s=e.dictionary.subarray(-32768),o=new fn(s.length+n.length);o.set(s),o.set(n,s.length),n=o,r.w=s.length}return Bw(n,e.level==null?6:e.level,e.mem==null?r.l?Math.ceil(Math.max(8,Math.min(13,Math.log(n.length)))*1.5):20:12+e.mem,t,i,r)},Vw=function(n,e){var t={};for(var i in n)t[i]=n[i];for(var i in e)t[i]=e[i];return t};var Kt=function(n,e,t){for(;t;++e)n[e]=t,t>>>=8};var Hw=(function(){function n(e,t){if(typeof e=="function"&&(t=e,e={}),this.ondata=t,this.o=e||{},this.s={l:0,i:32768,w:32768,z:32768},this.b=new fn(98304),this.o.dictionary){var i=this.o.dictionary.subarray(-32768);this.b.set(i,32768-i.length),this.s.i=32768-i.length}}return n.prototype.p=function(e,t){this.ondata(zw(e,this.o,0,0,this.s),t)},n.prototype.push=function(e,t){this.ondata||Si(5),this.s.l&&Si(4);var i=e.length+this.s.z;if(i>this.b.length){if(i>2*this.b.length-32768){var r=new fn(i&-32768);r.set(this.b.subarray(0,this.s.z)),this.b=r}var s=this.b.length-this.s.z;this.b.set(e.subarray(0,s),this.s.z),this.s.z=this.b.length,this.p(this.b,!1),this.b.set(this.b.subarray(-32768)),this.b.set(e.subarray(s),32768),this.s.z=e.length-s+32768,this.s.i=32766,this.s.w=32768}else this.b.set(e,this.s.z),this.s.z+=e.length;this.s.l=t&1,(this.s.z>this.s.w+8191||t)&&(this.p(this.b,t||!1),this.s.w=this.s.i,this.s.i-=2)},n.prototype.flush=function(){this.ondata||Si(5),this.s.l&&Si(4),this.p(this.b,!1),this.s.w=this.s.i,this.s.i-=2},n})();var Ax=typeof TextEncoder<"u"&&new TextEncoder,Gw=typeof TextDecoder<"u"&&new TextDecoder,Ww=0;try{Gw.decode(Fx,{stream:!0}),Ww=1}catch{}function Ex(n,e){if(e){for(var t=new fn(n.length),i=0;i<n.length;++i)t[i]=n.charCodeAt(i);return t}if(Ax)return Ax.encode(n);for(var r=n.length,s=new fn(n.length+(n.length>>1)),o=0,a=function(u){s[o++]=u},i=0;i<r;++i){if(o+5>s.length){var l=new fn(o+8+(r-i<<1));l.set(s),s=l}var c=n.charCodeAt(i);c<128||e?a(c):c<2048?(a(192|c>>6),a(128|c&63)):c>55295&&c<57344?(c=65536+(c&1047552)|n.charCodeAt(++i)&1023,a(240|c>>18),a(128|c>>12&63),a(128|c>>6&63),a(128|c&63)):(a(224|c>>12),a(128|c>>6&63),a(128|c&63))}return Ux(s,0,o)}var Xw=function(n){return n==1?3:n<6?2:n==9?1:0};var mh=function(n){var e=0;if(n)for(var t in n){var i=n[t].length;i>65535&&Si(9),e+=i+4}return e},Cx=function(n,e,t,i,r,s,o,a){var l=i.length,c=t.extra,u=a&&a.length,f=mh(c);Kt(n,e,o!=null?33639248:67324752),e+=4,o!=null&&(n[e++]=20,n[e++]=t.os),n[e]=20,e+=2,n[e++]=t.flag<<1|(s<0&&8),n[e++]=r&&8,n[e++]=t.compression&255,n[e++]=t.compression>>8;var h=new Date(t.mtime==null?Date.now():t.mtime),p=h.getFullYear()-1980;if((p<0||p>119)&&Si(10),Kt(n,e,p<<25|h.getMonth()+1<<21|h.getDate()<<16|h.getHours()<<11|h.getMinutes()<<5|h.getSeconds()>>1),e+=4,s!=-1&&(Kt(n,e,t.crc),Kt(n,e+4,s<0?-s-2:s),Kt(n,e+8,t.size)),Kt(n,e+12,l),Kt(n,e+14,f),e+=16,o!=null&&(Kt(n,e,u),Kt(n,e+6,t.attrs),Kt(n,e+10,o),e+=14),n.set(i,e),e+=l,f)for(var g in c){var x=c[g],m=x.length;Kt(n,e,+g),Kt(n,e+2,m),n.set(x,e+4),e+=4+m}return u&&(n.set(a,e),e+=u),e},qw=function(n,e,t,i,r){Kt(n,e,101010256),Kt(n,e+8,t),Kt(n,e+10,t),Kt(n,e+12,i),Kt(n,e+16,r)},Rx=(function(){function n(e){this.filename=e,this.c=kw(),this.size=0,this.compression=0}return n.prototype.process=function(e,t){this.ondata(null,e,t)},n.prototype.push=function(e,t){this.ondata||Si(5),this.c.p(e),this.size+=e.length,t&&(this.crc=this.c.d()),this.process(e,t||!1)},n})();var Jd=(function(){function n(e,t){var i=this;t||(t={}),Rx.call(this,e),this.d=new Hw(t,function(r,s){i.ondata(null,r,s)}),this.compression=8,this.flag=Xw(t.level)}return n.prototype.process=function(e,t){try{this.d.push(e,t)}catch(i){this.ondata(i,null,t)}},n.prototype.push=function(e,t){Rx.prototype.push.call(this,e,t)},n})();var Bx=(function(){function n(e){this.ondata=e,this.u=[],this.d=1}return n.prototype.add=function(e){var t=this;if(this.ondata||Si(5),this.d&2)this.ondata(Si(4+(this.d&1)*8,0,1),null,!1);else{var i=Ex(e.filename),r=i.length,s=e.comment,o=s&&Ex(s),a=r!=e.filename.length||o&&s.length!=o.length,l=r+mh(e.extra)+30;r>65535&&this.ondata(Si(11,0,1),null,!1);var c=new fn(l);Cx(c,0,e,i,a,-1);var u=[c],f=function(){for(var m=0,d=u;m<d.length;m++){var y=d[m];t.ondata(null,y,!1)}u=[]},h=this.d;this.d=0;var p=this.u.length,g=Vw(e,{f:i,u:a,o,t:function(){e.terminate&&e.terminate()},r:function(){if(f(),h){var m=t.u[p+1];m?m.r():t.d=1}h=1}}),x=0;e.ondata=function(m,d,y){if(m)t.ondata(m,d,y),t.terminate();else if(x+=d.length,u.push(d),y){var _=new fn(16);Kt(_,0,134695760),Kt(_,4,e.crc),Kt(_,8,x),Kt(_,12,e.size),u.push(_),g.c=x,g.b=l+x+16,g.crc=e.crc,g.size=e.size,h&&g.r(),h=1}else h&&f()},this.u.push(g)}},n.prototype.end=function(){var e=this;if(this.d&2){this.ondata(Si(4+(this.d&1)*8,0,1),null,!0);return}this.d?this.e():this.u.push({r:function(){e.d&1&&(e.u.splice(-1,1),e.e())},t:function(){}}),this.d=3},n.prototype.e=function(){for(var e=0,t=0,i=0,r=0,s=this.u;r<s.length;r++){var o=s[r];i+=46+o.f.length+mh(o.extra)+(o.o?o.o.length:0)}for(var a=new fn(i+22),l=0,c=this.u;l<c.length;l++){var o=c[l];Cx(a,e,o,o.f,o.u,-o.c-2,t,o.o),e+=46+o.f.length+mh(o.extra)+(o.o?o.o.length:0),t+=o.b}qw(a,e,this.u.length,i,t),this.ondata(null,a,!0),this.d=2},n.prototype.terminate=function(){for(var e=0,t=this.u;e<t.length;e++){var i=t[e];i.t()}this.d=2},n})();function Ox(n,e,t){let i=new Map(n.groups.map(a=>[a.id,{name:a.name,parts:new Map}])),r=0,s=0,o=0;for(let a of Ss(n)){let l=a.brush||jn;if(!l.opacity||a.flow?.every(g=>!g))continue;if(l.material==="Cutout"&&!t){o++;continue}let c=i.get(a.group),u=[l.material,a.color,l.opacity,l.material==="Glow"?l.glow:0,!!a.flow].join("_");c.parts.has(u)||c.parts.set(u,[]);let f=c.parts.get(u),h=f.at(-1),p=a.p.length/4*e;(!h||h.vertices+p>64e3)&&(h={lines:[],vertices:0,brush:l,color:a.color},f.push(h)),h.lines.push(a),h.vertices+=p,r++,s+=p}return{groups:[...i.values()].filter(a=>a.parts.size),sides:e,strokes:r,skipped:o,vertices:s,triangles:2*s-4*r}}function Yw(n,e,t){let{lines:i,vertices:r}=n,s=new Float32Array(r*3),o=t?new Float32Array(r*4):null,a=new(r>65535?Uint32Array:Uint16Array)((2*r-4*i.length)*3),l=0,c=0;for(let h of i){let p=h.brush||jn,g=h.p.length/4;if(Fd(s,3*l,h.p,Kn.indexOf(p.profile),h.normal||[0,0,1],e),c=Bd(a,c,l,g,e),o){let x=As(h),m;for(let d=0;d<g;d++)for(let y=0;y<e;y++,l++)y||(m=x(d)),m.toArray(o,4*l),o[4*l+3]=h.flow?.[d]??1}else l+=g*e}let u=new bt;u.setAttribute("position",new ht(s,3)),u.setIndex(new ht(a,1)),u.computeVertexNormals();let f=u.attributes.normal.array;for(let h=0;h<f.length;h+=3)!f[h]&&!f[h+1]&&!f[h+2]&&(f[h+1]=1);return u.computeBoundingBox(),{pos:s,colors:o,normals:f,indices:a,bounds:u.boundingBox}}var Kd=n=>new TextEncoder().encode(n),xh=n=>new ke(n).convertLinearToSRGB().toArray().map(e=>+e.toFixed(7)).join(" ");function kx(n){let{brush:e,color:t}=n;return{name:e.material+"_"+t.slice(1),lit:e.material==="Shaded",glow:e.material==="Glow"?e.glow/100:0,alpha:e.opacity/100}}function Zw(){let n={asset:{version:"2.0",generator:"Arcline"},scene:0,scenes:[{nodes:[]}],nodes:[],meshes:[],materials:[],accessors:[],bufferViews:[]},e=[],t=new Map,i=0,r;function s(a,l,c,u){let f=l==="SCALAR"?34963:34962,h=n.bufferViews.push({buffer:0,byteOffset:i,byteLength:a.byteLength,target:f})-1,p=a instanceof Float32Array?5126:a instanceof Uint16Array?5123:5125;e.push(new Blob([a])),i+=a.byteLength;let g=(4-i%4)%4;g&&(e.push(new Uint8Array(g)),i+=g);let x={bufferView:h,componentType:p,count:a.length/c,type:l};return u&&(x.min=u.min.toArray(),x.max=u.max.toArray()),n.accessors.push(x)-1}function o(a){let{name:l,lit:c,alpha:u,glow:f}=kx(a),h=u<1||!!a.lines[0].flow,p=[l,u,f,h].join("_");if(t.has(p))return t.get(p);let g={name:l,pbrMetallicRoughness:{baseColorFactor:[1,1,1,u],metallicFactor:0,roughnessFactor:.78}};h&&(g.alphaMode="BLEND"),a.brush.material==="Glow"?g.emissiveFactor=new ke(a.color).multiplyScalar(f).toArray():c||(g.extensions={KHR_materials_unlit:{}},n.extensionsUsed=["KHR_materials_unlit"]);let x=n.materials.push(g)-1;return t.set(p,x),x}return{group(a){r=[];let l=n.meshes.push({name:a,primitives:r})-1;n.scenes[0].nodes.push(n.nodes.push({name:a,mesh:l})-1)},add(a,{pos:l,normals:c,colors:u,indices:f,bounds:h}){let p={POSITION:s(l,"VEC3",3,h),NORMAL:s(c,"VEC3",3),COLOR_0:s(u,"VEC4",4)};r.push({attributes:p,indices:s(f,"SCALAR",1),material:o(a)})},end(){n.buffers=[{byteLength:i}];let a=Kd(JSON.stringify(n)),l=new Uint8Array((4-a.length%4)%4).fill(32),c=a.length+l.length,u=new Uint32Array([1179937895,2,28+c+i,c,1313821514]);return new Blob([u,a,l,new Uint32Array([i,5130562]),...e],{type:"model/gltf-binary"})}}}function $w(n){let e=[],t=new Map,i=1,r=`# Arcline, Y up
`,s="",o,a=0,l=n?new Bx((h,p)=>{h?o=h:e.push(p)}):null,c=n?new Jd("model.obj",{level:1}):null;n&&(l.add(c),r+=`mtllib model.mtl
`);function u(h=!1){if(n?c.push(Kd(r),h):e.push(new Blob([r])),r="",o)throw o}function f(h,p){let{name:g,lit:x,alpha:m,glow:d}=kx(h),y=m*(p.flow?p.flow.reduce((v,T)=>v+T,0)/p.flow.length:1),_=[g,y,d].join("_");if(!t.has(_)){let v=g+"_"+(t.size+1);t.set(_,v),s+="newmtl "+v+`
Kd `+xh(p.color)+`
d `+y+`
illum `+(x?2:0)+`
`,x&&(s+=`Ks 0.12 0.12 0.12
Ns 18
`),d&&(s+="Ke "+new ke(p.color).multiplyScalar(d).convertLinearToSRGB().toArray().join(" ")+`
`),s+=`
`}return t.get(_)}return{group(h){r+="o "+ ++a+"_"+h.replace(/[^\p{L}\p{N}_.-]/gu,"_")+`
`},add(h,{pos:p,normals:g,indices:x},m){let d=n?"":" "+xh(h.color),y=0,_=0,v=0,T;for(let M=0;M<p.length;M+=3){if(!n&&M===_){let w=h.lines[v++];y=M,_+=w.p.length/4*m*3,T=w.tone?As(w):null,T||(d=" "+xh(w.color))}T&&(M-y)%(3*m)===0&&(d=" "+xh(T((M-y)/(3*m)))),r+="v "+p[M]+" "+p[M+1]+" "+p[M+2]+d+`
`,r+="vn "+g[M]+" "+g[M+1]+" "+g[M+2]+`
`,r.length>262144&&u()}let S=0,A;for(let M of h.lines){let w=S+(M.p.length/4*m*2-4)*3;if(n){let b=f(h,M);b!==A&&(r+="usemtl "+b+`
`),A=b}for(let b=S;b<w;b+=3){let E=i+x[b],C=i+x[b+1],R=i+x[b+2];r+="f "+E+"//"+E+" "+C+"//"+C+" "+R+"//"+R+`
`,r.length>262144&&u()}S=w}i+=p.length/3},end(){if(u(!0),n){let h=new Jd("model.mtl",{level:1});if(l.add(h),h.push(Kd(s),!0),l.end(),o)throw o}return new Blob(e,{type:n?"application/zip":"model/obj"})}}}async function zx(n,e,t){let i=e==="glb",r=i?Zw():$w(e==="zip"),s=0,o=performance.now();for(let a of n.groups){r.group(a.name);for(let l of a.parts.values())for(let c of l)r.add(c,Yw(c,n.sides,i),n.sides),s+=c.vertices,performance.now()-o>40&&(await t(s/n.vertices),o=performance.now())}return r.end()}var qt=n=>document.getElementById(n),Vx=()=>new Promise(n=>requestAnimationFrame(n));function Hx(n,e){return n>=1?[e,Math.max(1,Math.round(e/n))]:[Math.max(1,Math.round(e*n)),e]}function jd(n,e,t){let i=document.createElement("a");i.href=URL.createObjectURL(n),i.download=(e.replace(/[^\p{L}\p{N} _()-]/gu,"-").trim()||"Arcline")+"."+t,document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}function Gx(n,e,t){let i=qt("imageExport"),r=qt("exportSettings"),s=qt("saveImage"),o=qt("exportPreview"),a=qt("exportStatus"),l=qt("exportSize"),c=qt("exportFormat"),u=qt("exportBackground"),f=qt("exportPlanes"),h=qt("exportRatio"),p=qt("exportCustom");if(i.open)return;n.environment&&(u.value="studio");let g;try{g=mx(n)}catch{t("Unable to prepare image. Try hiding some groups.");return}let x=0,m=!1,d=!1,y,_=Math.min(4096,Math.max(qt("stage").width,qt("stage").height));qt("exportCamera").textContent=g.flat?"Orthographic":"Perspective",qt("planeRow").hidden=!g.planes,f.checked=!1,h.value="view",r.disabled=!1;function v(S,A=!1){a.textContent=S,a.classList.toggle("error",A)}async function T(){if(m||d)return;let S=++x;s.disabled=!0;let A=c.value==="png";u.querySelector("[value=transparent]").disabled=!A,!A&&u.value==="transparent"&&(u.value="solid"),s.textContent=A?"Download PNG":"Download JPEG",qt("solidRow").hidden=u.value!=="solid",qt("customRow").hidden=l.value!=="custom";let M=l.value==="custom"?+p.value:l.value==="screen"?_:+l.value;if(!Number.isInteger(M)||M<64||M>4096){qt("exportPixels").textContent="\u2014",v("Choose a whole number from 64 to 4096.",!0);return}let[w,b]=h.value.split(":").map(Number),E=h.value==="view"?g.aspect:w/b,[C,R]=Hx(E,M);if(qt("exportPixels").textContent=C+" \xD7 "+R+" px",qt("exportHint").textContent=(h.value==="view"?"Full camera view. ":"Centered crop. ")+(u.value==="transparent"?"Checkerboard indicates transparency. Glow halos and floor shadows are off.":"Guides, grid and editor controls are omitted."),y={width:C,height:R,background:u.value,color:qt("exportColor").value,include:f.checked,format:c.value},v("Preparing preview\u2026"),await Vx(),d||x!==S)return;let[I,D]=Hx(E,640);o.width=I,o.height=D;try{if(await g.draw(o,y),d||x!==S)return;v(f.checked?"Includes visible reference images and models.":g.hasInk?"":"No visible strokes to export."),s.disabled=!1}catch(U){!d&&x===S&&v(U.message,!0)}}r.oninput=T,qt("closeExport").onclick=()=>i.close(),i.onclose=()=>{d=!0,x++,g.dispose(),r.oninput=s.onclick=i.onclose=null},s.onclick=async()=>{if(m||s.disabled)return;m=!0,r.disabled=s.disabled=!0;let S=document.createElement("canvas");S.width=y.width,S.height=y.height;let A=async M=>{if(v("Rendering "+Math.round(100*M)+"%"),await Vx(),d||!i.open)throw Error("Cancelled")};try{await A(0),await g.draw(S,y,A),v("Encoding image\u2026");let M="image/"+y.format,w=await new Promise(b=>S.toBlob(b,M,.95));if(d||!i.open)return;if(!w||w.type!==M)throw Error("Image too large for this device. Choose a lower resolution.");jd(w,e,y.format==="jpeg"?"jpg":"png"),i.close(),t("Download requested \xB7 "+S.width+" \xD7 "+S.height+" px")}catch(M){d||v(M.message,!0)}finally{S.width=S.height=1,d||(m=!1,r.disabled=s.disabled=!1)}},i.showModal(),T()}var wi=n=>document.getElementById(n),Jw={glb:"One file with vertex colors, pressure opacity and unlit, shaded or emissive materials.",zip:"Extract both files together and open model.obj beside model.mtl. Each stroke uses its firm color and average pressure opacity.",obj:"One OBJ with RGB vertices. Requires a viewer with vertex color support. Choose ZIP for materials and opacity."};function Wx(n,e,t){let i=wi("modelExport"),r=wi("modelSettings"),s=wi("saveModel"),o=wi("modelFormat"),a=wi("modelDetail"),l=wi("modelCutters"),c=wi("modelStatus"),u,f=!1;l.checked=!1,r.disabled=!1;function h(x,m=!1){c.textContent=x,c.classList.toggle("error",m)}function p(){u=Ox(n,+a.value,l.checked);let{strokes:x,groups:m,triangles:d,vertices:y,skipped:_}=u;wi("modelGroups").textContent=m.length+" visible "+(m.length===1?"group":"groups")+" \xB7 "+x+" "+(x===1?"stroke":"strokes"),wi("modelCount").textContent=y.toLocaleString()+" vertices \xB7 "+d.toLocaleString()+" triangles",wi("modelHint").textContent=Jw[o.value],wi("cutterRow").hidden=!l.checked&&!_,s.textContent="Download "+o.value.toUpperCase(),s.disabled=!x,x?y>5e5?h("Large model. Try Light detail or Solo on tablets."):h(_?_+" Cutout skipped":"Y up \xB7 World scale"):h("No exportable strokes visible.",!0)}r.oninput=p,wi("closeModel").onclick=()=>i.close(),i.onclose=()=>{f=!0,r.oninput=s.onclick=i.onclose=null};async function g(x){if(h("Building "+Math.round(100*x)+"%"),await new Promise(m=>requestAnimationFrame(m)),f||!i.open)throw Error("Cancelled")}s.onclick=async()=>{if(s.disabled)return;let x=o.value;r.disabled=s.disabled=!0;try{await g(0);let m=await zx(u,x,g);await g(1),jd(m,e,x),i.close(),t(x==="zip"?"Extract model.obj and model.mtl together":"Download requested \xB7 "+x.toUpperCase())}catch(m){if(f)return;console.error(m),h("Export failed. Try Light detail or fewer groups.",!0),r.disabled=s.disabled=!1}},p(),i.showModal()}var Bi=n=>document.getElementById(n);function Xx(n,e,t,i){let r,s=Bi("board"),o=Bi("boardFrame"),a=Bi("boardPhoto"),l=Bi("boardAlpha"),c=Bi("boardPick"),u=new Map,f,h,p=!1,g=!1,x=1,m=0,d=0,y;function _(b,E,C){return Math.max(E,Math.min(b,C))}function v(){s.hidden||(s.style.left=_(s.offsetLeft,4,innerWidth-s.offsetWidth-4)+"px",s.style.top=_(s.offsetTop,4,innerHeight-s.offsetHeight-4)+"px")}function T(){let b=o.clientWidth*x*.5,E=o.clientHeight*x*.5;m=_(m,-b,b),d=_(d,-E,E),a.style.transform="translate("+m+"px,"+d+"px) scale("+x+")"}function S(b){g=b,c.classList.toggle("on",b)}function A(b){p=b,Bi("lockBoard").textContent=b?"Unlock":"Lock";for(let E of["gripBoard","boardResize","boardPick","boardAlpha","boardPlace","hideBoard"])Bi(E).disabled=b;S(!1),u.clear()}Bi("lockBoard").onclick=()=>A(!p),Bi("hideBoard").onclick=()=>n("hidden",f),Bi("boardPlace").onclick=()=>n("place",f),l.oninput=()=>{a.style.opacity=l.value/100},l.onchange=()=>n("opacity",f,+l.value),c.onclick=()=>S(!g);for(let b of["gripBoard","boardResize"]){let E=Bi(b);E.onpointerdown=C=>{if(p)return;E.setPointerCapture(C.pointerId);let R=s.offsetLeft,I=s.offsetTop,D=s.offsetWidth,U=s.offsetHeight;E.onpointermove=k=>{if(!E.hasPointerCapture(k.pointerId))return;let O=k.clientX-C.clientX,q=k.clientY-C.clientY;b==="gripBoard"?(s.style.left=R+O+"px",s.style.top=I+q+"px"):(s.style.width=_(D+O,236,innerWidth-R-4)+"px",s.style.height=_(U+q,230,innerHeight-I-4)+"px",T()),v()}}}function M(){let[b,E]=u.values();return b?E?{x:(b.x+E.x)/2,y:(b.y+E.y)/2,len:Math.max(1,Math.hypot(b.x-E.x,b.y-E.y))}:b:null}function w(b){let E=a.getBoundingClientRect(),C=Math.min(E.width/a.naturalWidth,E.height/a.naturalHeight),R=Math.floor((b.clientX-E.left-E.width/2)/C+a.naturalWidth/2),I=Math.floor((b.clientY-E.top-E.height/2)/C+a.naturalHeight/2);if(r.hex=null,!(R>=0&&R<a.naturalWidth&&I>=0&&I<a.naturalHeight)){jr();return}let D=document.createElement("canvas").getContext("2d");D.drawImage(a,R,I,1,1,0,0,1,1);let U=D.getImageData(0,0,1,1).data.slice(0,3),k="#"+Array.from(U,O=>O.toString(16).padStart(2,"0")).join("");r.hex=k,Al(b.clientX,b.clientY,a,R,I,k,"Reference image")}return o.onpointerdown=b=>{if(!(p||r)){if(g||i()){o.setPointerCapture(b.pointerId),r={id:b.pointerId},w(b);return}o.setPointerCapture(b.pointerId),u.set(b.pointerId,{x:b.clientX,y:b.clientY}),y=M()}},o.onpointermove=b=>{if(r?.id===b.pointerId)return w(b);if(!u.has(b.pointerId))return;u.set(b.pointerId,{x:b.clientX,y:b.clientY});let E=M();m+=E.x-y.x,d+=E.y-y.y,E.len&&y.len&&(x=_(x*E.len/y.len,1,12)),y=E,T()},o.onpointercancel=o.onlostpointercapture=o.onpointerup=b=>{if(r?.id===b.pointerId){let E=r.hex;r=null,jr(),E&&b.type==="pointerup"&&(e(E),S(!1),t("Sampled "+E))}u.delete(b.pointerId),y=M()},o.onwheel=b=>{p||(b.preventDefault(),x=_(x*Math.exp(-b.deltaY*.002),1,12),T())},o.ondblclick=()=>{p||(m=d=0,x=1,T())},window.addEventListener("resize",v),(b=[])=>{f=b.findIndex(C=>C.mode==="board");let E=b[f];if(s.hidden=!E,!E){h=null,a.removeAttribute("src"),u.clear();return}h!==E.data&&(h=E.data,a.src=h,m=d=0,x=1,A(!1),T()),l.value=E.opacity,a.style.opacity=E.opacity/100,v()}}var Ki=(n,e)=>Math.hypot(n.x-e.x,n.y-e.y),Kw=2*Math.PI;function yh(n,e,t,i){if(!i||!n)return t;let r=1-Math.exp(-Ki(e,t)/(i*.24));return{...t,x:n.x+(t.x-n.x)*r,y:n.y+(t.y-n.y)*r}}function qx(n){let e=n[0],t=n.at(-1),i=Ki(e,t),r=e.x,s=e.x,o=e.y,a=e.y,l=0,c=e;for(let S of n)r=Math.min(r,S.x),s=Math.max(s,S.x),o=Math.min(o,S.y),a=Math.max(a,S.y),l+=Ki(c,S),c=S;let u={x:(r+s)/2,y:(o+a)/2},f=(s-r+a-o)/4;if(f>4&&i<f*.65&&l>f*4.6&&l<f*9&&n.every(S=>Math.abs(Ki(u,S)-f)<f*.32)){let S=0;for(let A of n)S+=(c.x-u.x)*(A.y-u.y)-(c.y-u.y)*(A.x-u.x),c=A;return{kind:"Circle",center:u,r:f,start:e,sign:Math.sign(S)||1}}if(i<7||l>i*2.15)return null;let h=(t.x-e.x)/i,p=(t.y-e.y)/i,g=S=>(S.y-e.y)*h-(S.x-e.x)*p,x=0,m=0;for(let S of n){let A=g(S);m=Math.min(m,A),x=Math.max(x,A)}let d=Math.max(4,i*.045);if(Math.max(x,-m)<d)return{kind:"Line",a:e,b:t};if(Math.min(x,-m)>d)return null;let y=x>-m?x:m,_={x:(e.x+t.x)/2,y:(e.y+t.y)/2},v={kind:"Arc",a:e,b:t,mid:_,dx:h,dy:p,h:y,length:i},T=Yx(v);return n.some(S=>Math.abs(Ki(S,T.center)-T.r)>Math.max(6,i*.09))?null:v}function Yx({length:n,h:e,dx:t,dy:i,mid:r}){let s=e/2-n*n/(8*e);return{center:{x:r.x-i*s,y:r.y+t*s},r:Math.abs(e-s),sweep:-4*Math.atan(2*e/n)}}function Zx(n,e,t){let i=e?.shape||qx(n);if(!i)return;let{kind:r,a:s,b:o}=i,a,l;if(r==="Line"||r==="Arc"&&Math.abs(i.h)<.1){let u=r==="Line"&&e?t:o;a=Ki(s,u)/3,l=f=>({x:s.x+(u.x-s.x)*f,y:s.y+(u.y-s.y)*f})}else{let u=r==="Circle",{center:f,r:h,sweep:p}=u?{...i,sweep:Kw*(i.sign||1)}:Yx(i),g=u?i.start:s,x=Math.atan2(g.y-f.y,g.x-f.x);a=Math.max(u?32:8,Math.abs(p)*h/3),l=m=>({x:f.x+h*Math.cos(x+p*m),y:f.y+h*Math.sin(x+p*m)})}let c=Math.min(2048,Math.max(2,Math.ceil(a)));return Array.from({length:c+1},(u,f)=>{let h=f/c,p=h*(n.length-1),g=Math.floor(p),x=n[g],m=n[g+1]||x;return{...l(h),pressure:x.pressure+(m.pressure-x.pressure)*(p-g)}})}function $x(n,e,t){if(n.path||(n.path=[]),n.tip=e,n.lock){let{shape:i,anchor:r,h:s}=n.lock;i.kind==="Circle"&&(i.r=Ki(e,i.center),i.start=e),i.kind==="Arc"&&(i.h=s+(e.y-r.y)*i.dx-(e.x-r.x)*i.dy);return}n.path.length&&Ki(n.path.at(-1),e)<1||(n.path.push(e),!(n.anchor&&Ki(n.anchor,e)<5)&&(n.anchor=e,clearTimeout(n.timer),n.timer=setTimeout(()=>{let i=n.path[0],r=n.path.every(s=>Ki(i,s)<6)?{kind:"Circle",center:i,start:i,r:0}:qx(n.path);r&&(n.lock={shape:r,anchor:n.tip,h:r.h},t(r.kind))},450)))}function Qd(n,e){let t=[];if(!e)return t;for(let i of n){let r=0;for(let s=0;s<i.p.length;s+=4){for(let o=0;o<3;o++)Math.abs(i.p[s+o])>1e-7&&(r|=1<<o);if((r&e)===e)break}for(let s=1;s<=7;s++){if((r&e&s)!==s)continue;let o=(l,c)=>s&1<<c%4?-l:l,a={...i,p:i.p.map(o)};i.normal&&(a.normal=i.normal.map(o)),t.push(a)}}return t}var on=n=>document.getElementById(n);function Jx(n,e,t){let i=on("assistPanel"),r=on("smoothQuick"),s=on("scratch"),o=s.getContext("2d"),a=[...on("planes").children],l=0,c=40,u=!1,f=!1,h=1,p,g,x;try{let T=JSON.parse(localStorage.getItem("arcline-stabilization"));T?.memory>0&&T.memory<=100&&(c=Number(T.memory),l=T.on?c:0)}catch{}function m(){i.hidden=!0}function d(){on("smooth").value=l,on("strength").textContent=r.textContent=l+"%",r.classList.toggle("on",!!l),on("pen").classList.toggle("ruler",u),on("aids").classList.toggle("on",u||f),on("aids").lastChild.textContent=f?"XYZ".split("").filter((S,A)=>h&1<<A).join(""):"Assist",on("reflect").hidden=!f;function T(S,A){S.classList.toggle("on",A),S.setAttribute("aria-pressed",String(A))}T(on("correct"),u),T(on("mirror"),f),T(on("quickMirror"),f),a.forEach((S,A)=>T(S,f&&!!(h&1<<A)))}function y(T){l=Math.min(100,Math.max(0,Math.round(T))),l&&(c=l);try{localStorage.setItem("arcline-stabilization",JSON.stringify({on:!!l,memory:c}))}catch{}d()}on("smooth").oninput=T=>y(+T.target.value),r.onpointerdown=T=>{r.setPointerCapture(T.pointerId),p={y:T.clientY,start:l}},r.onpointermove=T=>{if(!p)return;let S=p.y-T.clientY;Math.abs(S)>4&&(p.moved=!0),p.moved&&y(p.start+S)},r.onpointerup=()=>{p&&!p.moved&&y(l?0:c),p=null},r.onpointercancel=()=>{p=null},r.onclick=T=>{T.detail||y(l?0:c)};function _(){u=!u,d(),n(u?"Correction on \xB7 Line, arc or circle":"Freehand")}function v(){f=!f,d(),f&&t(h),n(f?"Mirror \xB7 "+on("aids").lastChild.textContent:"Mirror off")}return on("correct").onclick=_,on("mirror").onclick=v,a.forEach((T,S)=>T.onclick=()=>{let A=f?h^1<<S:1<<S;A&&(h=A),f=!!A,d(),f&&t(h),n(f?"Mirror \xB7 "+on("aids").lastChild.textContent:"Mirror off")}),on("aids").onclick=()=>{if(!i.hidden)return m();e(),i.hidden=!1,o.clearRect(0,0,540,144),o.fillStyle="#567084",o.font="25px system-ui",o.fillText("Try a stroke here",166,82)},on("closeAids").onclick=m,s.onpointerdown=T=>{s.setPointerCapture(T.pointerId),o.clearRect(0,0,540,144),o.beginPath(),o.strokeStyle="#203044",o.lineWidth=5,o.lineCap="round",g=x=null,s.onpointermove(T)},s.onpointermove=T=>{if(!s.hasPointerCapture(T.pointerId))return;let S=s.getBoundingClientRect(),A={x:T.clientX-S.left,y:T.clientY-S.top},M=yh(g,x,A,l);o.lineTo(M.x*540/S.width,M.y*144/S.height),o.stroke(),g=M,x=A},d(),{hide:m,toggleCorrection:_,toggleMirror:v,get smooth(){return l},get correct(){return u},get mask(){return f?h:0},reset(){m(),f=u=!1,d()}}}var yn=n=>document.getElementById(n);function Kx({state:n,store:e,toast:t}){let i="World",r=null,s,o=()=>n().doc?.environment||Zi;function a(p,g=!0){let x={...o(),...p};sl(x),e(x,g),l(x)}function l(p){if(yn("stageRender").classList.toggle("on",p.render),yn("stageRender").setAttribute("aria-pressed",String(p.render)),!s?.isConnected)return;for(let x of s.querySelectorAll("[data-field]")){let m=x.dataset.field,d=p[m];if(x.type==="checkbox")x.checked=d;else if(x.tagName==="BUTTON")x.classList.toggle("on",x.dataset.choice===d);else if(x.tagName==="OUTPUT"){let y=x.dataset.unit;x.textContent=m==="aperture"?"\u0192/"+(d/10).toFixed(1):d+y}else(x!==document.activeElement||x.type!=="text")&&(x.value=d)}for(let x of s.querySelectorAll("[data-when]"))x.hidden=!p[x.dataset.when];!p.render&&r==="tint"&&(r=null,s.querySelector("[data-pick]").textContent="Pick");let g=s.querySelector("fieldset");if(g.disabled=!p.render,s.querySelector(".envOff").hidden=p.render,i==="World")yn("envPhoto").disabled=!p.backdrop,yn("removeBackdrop").hidden=!p.backdrop,yn("photoImport").textContent=p.backdrop?"Replace photo":"Import photo";else if(i==="Lighting"){let x=yn("lightPad"),m=p.heading*Math.PI/180,d=p.altitude*Math.PI/180;x.style.setProperty("--x",50+43*Math.sin(m)*Math.cos(d)+"%"),x.style.setProperty("--y",50-43*Math.sin(d)+"%"),x.style.setProperty("--tint",p.tint),yn("sunInfo").textContent=p.altitude<=0?"Light is below the horizon. Floor shadows are off.":"Drag the sphere to aim the sun. Use Shaded ink for shadows."}}function c(p,g,x=g){return'<label title="'+x+'"><input type="checkbox" id="env-'+p+'" data-field="'+p+'">'+g+"</label>"}function u(p,g,x="%",m=""){let[d,y]=ja[p];return'<label class="envRange" '+(m?'data-when="'+m+'"':"")+">"+g+'<output data-field="'+p+'" data-unit="'+x+'"></output><input type="range" id="env-'+p+'" data-field="'+p+'" min="'+d+'" max="'+y+'"></label>'}function f(p,g){return'<div class="envLine"><b>'+g+'</b><input type="color" aria-label="'+g+'" data-field="'+p+'"><input type="text" aria-label="'+g+' hex" maxlength="7" data-field="'+p+'"><button data-pick="'+p+'" title="Sample '+g+'">Pick</button></div>'}function h(p){r=null,s=document.createElement("article"),s.className="environment",p.append(s);let g=["World","Lighting","Effects"].map(d=>'<button data-tab="'+d+'" class="'+(d===i?"on":"")+'">'+d+"</button>").join(""),x="",m="";i==="World"?(x='<div class="envLine">'+c("grid","Grid","Floor grid")+c("axes","XYZ axes")+'<button id="envReset">Reset all</button></div><div class="envLine envTypes">'+["Studio","Color","Photo"].map(d=>'<button id="env'+d+'" data-field="background" data-choice="'+d+'">'+d+"</button>").join("")+"</div>"+f("world","World color")+'<div class="envLine"><button id="photoImport"></button><button id="removeBackdrop">Remove photo</button></div><small>Photos stay fixed as you orbit. Fog uses the world color.</small>',m=c("fog","Fog")+u("density","Density","%","fog")):i==="Lighting"?m='<div class="envLine"><div id="lightPad"></div><div><button id="envAlign">Align to camera</button><small id="sunInfo"></small></div></div>'+u("heading","Heading","\xB0")+u("altitude","Altitude","\xB0")+f("tint","Light tint")+u("sun","Sun intensity")+'<div class="envLine">'+c("shadows","Ground shadows")+c("toon","Toon")+"</div>"+u("opacity","Shadow opacity","%","shadows"):m=c("glow","Glow halos")+u("spread","Spread","%","glow")+c("blur","Depth of field")+u("aperture","Aperture","","blur")+'<small data-when="blur">Focus follows the camera pivot. Lower \u0192 values increase blur.</small>'+c("grain","Film grain")+u("noise","Amount","%","grain")+c("pixels","Pixelation")+u("block","Block size"," px","pixels"),s.innerHTML='<div class="envLine">'+c("render","Rendering")+'<button id="envProjection">Projection</button><button id="envHome">Reset view</button></div><nav>'+g+"</nav>"+x+'<small class="envOff">Enable Rendering to adjust lighting and effects.</small><fieldset>'+m+"</fieldset>";for(let d of s.querySelectorAll("[data-tab]"))d.onclick=()=>{i=d.dataset.tab,s.remove(),h(p),p.scrollTop=0};yn("envProjection").onclick=()=>yn("projection").click(),yn("envHome").onclick=()=>yn("home").click();for(let d of s.querySelectorAll("[data-choice]"))d.onclick=()=>a({background:d.dataset.choice});for(let d of s.querySelectorAll("[data-pick]"))d.onclick=()=>{!o().render&&i==="Lighting"||(r=r?null:d.dataset.pick,d.textContent=r?"Cancel":"Pick",t(r?"Tap a color on the canvas":""))};for(let d of s.querySelectorAll("input")){let y=d.dataset.field,_=v=>{let T=d.value;if(d.type==="text"||d.type==="color"){if(!/^#?[a-f0-9]{6}$/i.test(T)){d.value=o()[y];return}T.startsWith("#")||(T="#"+T),d.value=T}else T=d.type==="checkbox"?d.checked:+T;a({[y]:T,...y==="world"&&o().background==="Studio"?{background:"Color"}:{}},v)};(d.type==="range"||d.type==="color")&&(d.oninput=()=>_(!1)),d.type==="text"&&(d.onkeydown=v=>{v.key==="Enter"&&d.blur()}),d.onchange=()=>_(!0),d.onpointercancel=()=>a({})}if(i==="World")yn("envReset").onclick=()=>{confirm("Reset this environment and remove its backdrop?")&&a(Zi)},yn("removeBackdrop").onclick=()=>a({backdrop:null,background:o().background==="Photo"?"Color":o().background}),yn("photoImport").onclick=()=>{let d=document.createElement("input"),y=n().item;d.type="file",d.accept="image/png,image/jpeg,image/webp",d.onchange=async()=>{if(d.files[0])try{let{data:_,aspect:v}=await Zu(d.files[0]);y===n().item&&a({backdrop:{data:_,aspect:v},background:"Photo"})}catch(_){t(_.message)}},d.click()};else if(i==="Lighting"){yn("envAlign").onclick=()=>a(sx());let d=yn("lightPad"),y;d.onpointerdown=_=>{!o().render||y||(d.setPointerCapture(_.pointerId),y={id:_.pointerId,x:_.clientX,y:_.clientY,...o()})},d.onpointermove=_=>{if(y?.id!==_.pointerId)return;let v=Math.round(y.heading+2*(_.clientX-y.x));a({heading:((v+180)%360+360)%360-180,altitude:Math.max(-90,Math.min(90,Math.round(y.altitude+y.y-_.clientY)))},!1)},d.onlostpointercapture=()=>{y&&(y=null,a({}))}}l(o())}return yn("stageRender").onclick=()=>a({render:!o().render}),{mount:h,reset(){r=null,i="World"},grid(){a({grid:!o().grid})},sample(p,g){if(!r||!s?.isConnected||yn("stagePanel").hidden)return!1;let x=rx(p,g);return a({[r]:x,...r==="world"?{background:"Color"}:{}}),s.querySelector("[data-pick]").textContent="Pick",r=null,t(x),!0}}}var jt=n=>document.getElementById(n);function jx(n,e,t,i){let r=n,s=jt("amount");jt("guideTitle").textContent=(e?"Saved \xB7 ":"Active \xB7 ")+(r.name||r.kind),jt("guideTip").textContent=e?"Done updates this saved surface. Use it from Resources to draw.":"Move, rotate or scale the green surface. Existing ink stays in place.",jt("guideType").hidden=jt("bendAxis").hidden=jt("undoRail").hidden=!0,jt("param").textContent="Opacity",s.min=0,s.max=95,s.value=r.opacity??9,jt("measure").textContent=s.value+"%",s.oninput=()=>{r={...r,opacity:Number(s.value)},jt("measure").textContent=s.value+"%",ph(r.opacity)};function o(a){t.cancel(),jt("editor").classList.remove("building"),jt("builder").hidden=jt("guideActions").hidden=!0,s.oninput=jt("cancelGuide").onclick=jt("doneGuide").onclick=null,i(a?r:null)}return jt("doneGuide").disabled=!1,jt("cancelGuide").onclick=()=>o(!1),jt("doneGuide").onclick=()=>o(!0),jt("editor").classList.add("building"),jt("builder").hidden=jt("guideActions").hidden=!1,ui(r,null,!0),t.reset(),t.show("Guide"),{solid:!0,cancel:()=>o(!1),placement:()=>({center:fh(),preview:dh,commit:a=>{let l=r.matrix?"matrix":"pose",c=r[l]?new De().fromArray(r[l]):new De;r={...r,[l]:c.premultiply(a).toArray()},ui(r,null,!0),t.refresh()}})}}function Qx(n,e,t,i){let r=jt("close"),s,o=!1;r.oncontextmenu=l=>l.preventDefault(),r.addEventListener("click",l=>{o&&l.detail&&(l.preventDefault(),l.stopImmediatePropagation())},!0),r.onpointerdown=l=>{if(s||l.button)return;o=!1;let c=n();c&&(r.setPointerCapture(l.pointerId),s={id:l.pointerId,x:l.clientX,y:l.clientY,guide:c})};function a(l){if(l.pointerId!==s?.id)return;let c=l.clientX-s.x,u=l.clientY-s.y;if(!s.axis){if(Math.hypot(c,u)<7)return;s.axis=Math.abs(c)>Math.abs(u)?"fade":"save",o=!0}n()===s.guide&&(s.axis==="fade"?(s.value=Math.max(0,Math.min(95,Math.round((s.guide.opacity??9)+c/2))),ph(s.value),i("Guide opacity \xB7 "+s.value+"%",0)):(s.ready=u<-40,i(s.ready?"Release to save guide":"Slide up to save",0)))}r.onpointermove=a,r.onpointercancel=r.onlostpointercapture=r.onpointerup=l=>{if(l.pointerId!==s?.id)return;let c=l.type==="pointerup";c&&a(l);let{guide:u,axis:f,value:h,ready:p}=s;s=null,f&&(i(""),n()===u&&(c?p?t():f==="fade"&&h!==(u.opacity??9)&&e({...u,opacity:h}):ph(u.opacity??9)))}}var dn=n=>document.getElementById(n);function vn(n,e,t=n,i){let r=document.createElement("button");return r.textContent=n,r.onclick=e,r.title=t,r.setAttribute("aria-label",t),i&&(r.dataset.i=i,Zo(r)),r}function ep(n,e){let t,i,r;n.oncontextmenu=s=>s.preventDefault(),n.onpointerdown=s=>{s.button||(i=s.clientX,r=s.clientY,t=setTimeout(e,480))},n.onpointermove=s=>{Math.hypot(i-s.clientX,r-s.clientY)>9&&clearTimeout(t)},n.onpointerup=n.onpointercancel=n.onpointerleave=()=>clearTimeout(t)}function jw(n,e,t){n.onpointerdown=i=>{if(i.button)return;n.setPointerCapture(i.pointerId);let r=dn("rows"),s=n.parentElement,o=e;n.onpointermove=a=>{let l=r.getBoundingClientRect();a.clientY<l.top+22&&(r.scrollTop-=15),a.clientY>l.bottom-22&&(r.scrollTop+=15),o=Math.max(0,Math.min(r.children.length-1,Math.floor((a.clientY-l.top+r.scrollTop)/s.offsetHeight))),r.querySelector(".drop")?.classList.remove("drop"),o!==e&&r.children[o].classList.add("drop")},n.onpointercancel=n.onpointerup=a=>{n.onpointermove=null,r.querySelector(".drop")?.classList.remove("drop"),a.type==="pointerup"&&o!==e&&t(e,o)}}}function ey({environment:n,modelAction:e,startLighten:t,state:i,edit:r,activate:s,toast:o,pick:a,editGuide:l,saveGuide:c,useGuide:u,hideBrush:f,imageAction:h}){let p=dn("stagePanel"),g=dn("rows"),x=dn("groupActions"),m=[...dn("stageTabs").children],d=new Set,y=0,_=null;function v(){p.hidden=!0,dn("openStage").classList.remove("on"),d.clear(),_=null,y=0,n.reset()}function T(){d.clear(),_=null,A()}dn("closeStage").onclick=v,dn("openStage").onclick=()=>{if(!p.hidden)return v();f(),p.hidden=!1,dn("openStage").classList.add("on"),A()};for(let M of["brushes","size","alpha","color","presetTab"])dn(M).addEventListener("click",v);m.forEach((M,w)=>M.onclick=()=>{y=w,T()});function S(M){_=null,d.delete(M)||d.add(M),A()}function A(){if(p.hidden)return;let{doc:M,selected:w}=i(),{groups:b,activeGroup:E,solo:C,strokes:R}=M,I=M.environment?.render??!0;dn("stageRender").classList.toggle("on",I),dn("stageRender").setAttribute("aria-pressed",String(I));let D=b.findIndex(Q=>Q.id===E),U=b.filter(Q=>d.size?d.has(Q.id):Q.id===E),k=new Set(U.map(Q=>Q.id)),O=g.scrollTop;if(g.replaceChildren(),x.replaceChildren(),m.forEach((Q,oe)=>Q.classList.toggle("on",oe===y)),dn("newGroup").hidden=y!==0,dn("importMesh").hidden=dn("importImage").hidden=y!==1,dn("importMesh").onclick=()=>e("import"),dn("importImage").onclick=()=>h("import"),y===1){for(let oe of[!0,!1]){let Me=oe?M.models:M.images;for(let[B,We]of(Me||[]).entries()){let Pe=document.createElement("article");Pe.className="resource";let Ie=document.createElement("header"),_e=new Image;oe?Pe.classList.add("modelResource"):(_e.src=We.data,_e.alt="");let et=(P,X)=>(oe?e:h)(P,B,X),pe=vn(We.name,()=>et("rename"),"Rename "+We.name);oe||Ie.append(_e),Ie.append(pe,vn("",()=>et("delete"),"Remove "+We.name,"trash"));let Oe=document.createElement("div");for(let[P,X]of[["trace","Trace"],["view","View"],["hidden","Hide"],["board","Board"],["place","Place"]]){if(oe&&P==="board")continue;let J=vn(X,()=>et(P));J.classList.toggle("on",We.mode===P),Oe.append(J)}let ut=document.createElement("label"),je=document.createElement("input"),N=document.createElement("output");je.type="range",je.min=0,je.max=100,je.value=We.opacity,je.setAttribute("aria-label","Opacity of "+We.name),N.textContent=We.opacity+"%",je.oninput=()=>{N.textContent=je.value+"%",et("preview",+je.value)},je.onchange=()=>et("opacity",+je.value),je.onpointercancel=()=>et("preview",We.opacity),ut.append("Opacity",je,N),Pe.append(Ie,Oe,ut),g.append(Pe)}}let Q=M.surfaces||[];if(M.guide&&g.append(vn("Edit guide",()=>l()),vn("Save "+M.guide.kind+" guide",c)),Q.length){let oe=document.createElement("h4");oe.textContent="Saved surfaces \xB7 "+Q.length+"/12",g.append(oe)}for(let[oe,Me]of Q.entries()){let Ie=function(){let ut=prompt("Surface name",We)?.trim().slice(0,64);ut&&ut!==We&&r({surfaces:Q.map((je,N)=>N===oe?{...je,name:ut}:je)})},_e=function(ut){let je=Q.slice();je.splice(oe+ut,0,...je.splice(oe,1)),r({surfaces:je})},B=document.createElement("article"),We=Me.name||Me.kind;B.className="surfaceRow";let Pe=vn("Use "+(oe+1)+" \xB7 "+We,()=>u(Me));ep(Pe,()=>l(oe));let et=vn("Duplicate",()=>r({surfaces:[...Q,{...Me,name:We.slice(0,59)+" copy"}]})),pe=vn("\u2191",()=>_e(-1),"Move surface up"),Oe=vn("\u2193",()=>_e(1),"Move surface down");pe.disabled=oe===0,Oe.disabled=oe===Q.length-1,et.disabled=Q.length>=12,B.append(Pe,vn("Edit",()=>l(oe)),vn("",()=>r({surfaces:Q.filter((ut,je)=>je!==oe)}),"Remove saved guide","trash"),vn("Rename",Ie),et,pe,Oe),g.append(B)}!M.images?.length&&!M.models?.length&&g.append("Add a photo or a static OBJ or GLB to trace in 3D. Models use geometry and colors only."),g.scrollTop=O;return}if(y===2){n.mount(g),g.scrollTop=O;return}function q(Q,oe=w){d.clear(),_=null,r(Q,oe)}function j(Q){let oe=Q==="copy",Me=Q==="merge";if(!Me&&b.length+(oe?U.length:1)>512)return o("This sketch holds up to 512 groups.");let B=1,We=new Set(b.map(pe=>pe.id));function Pe(pe){for(;We.has(B);)B++;return{id:B++,name:pe,hidden:!1}}let Ie=oe?U.map(pe=>Pe(pe.name.slice(0,59)+" copy")):[Pe(Me?"Merged group":"Group "+(b.length+1))],_e=Ie[0].id,et={activeGroup:_e,solo:C?_e:null};if(oe){let pe=new Map(U.map((Oe,ut)=>[Oe.id,Ie[ut].id]));et.groups=Ie.concat(b),et.strokes=R.concat(R.filter(Oe=>k.has(Oe.group)).map(Oe=>({...Oe,group:pe.get(Oe.group),p:Oe.p.slice()})))}else Me?(et.groups=Ie.concat(b.filter(pe=>!k.has(pe.id))),et.strokes=R.map(pe=>k.has(pe.group)?{...pe,group:_e}:pe)):(et.groups=b.slice(),et.groups.splice(D,0,...Ie));q(et,Me?new Set:w),g.querySelector(".activeGroup")?.scrollIntoView({block:"nearest"}),oe&&o("Copied in place \xB7 Select ink to move the copy")}dn("newGroup").onclick=()=>j("new");function V(Q){let oe=prompt("Group name",Q.name)?.trim();if(!(!oe||oe===Q.name)){if(oe.length>64)return o("Use up to 64 characters");q({groups:b.map(Me=>Me===Q?{...Me,name:oe}:Me)})}}function ee(Q,oe){if(oe<0||oe>=b.length)return;let Me=b.slice();Me.splice(oe,0,...Me.splice(Q,1)),r({groups:Me},w),g.children[oe].scrollIntoView({block:"nearest"})}function de(){if(!confirm("Delete "+U.length+" group(s) and their strokes?"))return;let Q=b.filter(oe=>!k.has(oe.id));Q.length||Q.push({id:1,name:"Group 1",hidden:!1}),q({groups:Q,strokes:R.filter(oe=>!k.has(oe.group)),activeGroup:k.has(E)?Q[0].id:E,solo:k.has(C)?null:C})}let ye=new Map,le=new Map;for(let Q of R)ye.set(Q.group,(ye.get(Q.group)||0)+1);for(let Q of w)le.set(Q.group,(le.get(Q.group)||0)+1);for(let[Q,oe]of b.entries()){let{id:Me,name:B}=oe,We=qr(M,oe),Pe=ye.get(Me)||0,Ie=le.get(Me)||0,_e=document.createElement("div");_e.classList.toggle("activeGroup",Q===D),_e.classList.toggle("marked",d.has(Me));let et=vn("",null,"Reorder "+B,"grip");et.className="grip",jw(et,Q,ee);let pe=vn(d.has(Me)?"\u2713":"",()=>S(Me),"Mark "+B);pe.className="markGroup",pe.setAttribute("aria-pressed",d.has(Me));let Oe=vn("",()=>{if(d.size)return S(Me);let P=performance.now();if(_?.id===Me&&P-_.time<410){_=null,V(oe);return}_={id:Me,time:P},E!==Me&&s({activeGroup:Me,solo:C?Me:null})},B);ep(Oe,()=>S(Me)),Oe.className="groupName";let ut=document.createElement("span"),je=document.createElement("small");if(ut.textContent=B,je.textContent=(We?"":"Hidden \xB7 ")+(Ie?Ie+" of ":"")+Pe+(Pe===1?" stroke":" strokes"),Ie&&(je.className=Ie===Pe?"full":"partial"),Oe.append(ut,je),_e.append(et,pe,Oe),w.size){let P=vn("",()=>{let X=R.map(J=>w.has(J)?{...J,group:Me}:J);q({strokes:X},new Set),o("Moved to "+B+(We?"":" \xB7 Destination hidden"))},"Move strokes to "+B,"send");P.className="transfer",_e.append(P)}let N=vn("",()=>{C?q({solo:C===Me?null:Me,activeGroup:Me}):r({groups:b.map(P=>P===oe?{...P,hidden:!P.hidden}:P)},w)},(We?"Hide ":"Show ")+B,"eye");N.classList.toggle("offEye",!We),ep(N,()=>q({solo:C===Me?null:Me,activeGroup:Me})),_e.append(N),g.append(_e)}g.scrollTop=O;let H=U.length===1,$=b.indexOf(U[0]);function se(Q,oe,Me=!1,B=Q,We){let Pe=vn(Q,oe,B,We);Pe.disabled=Me,x.append(Pe)}d.size&&se("Clear "+d.size,T),C?se("End solo",()=>q({solo:null})):se("Solo",()=>q({solo:U[0].id,activeGroup:U[0].id}),!H),se("Rename",()=>V(U[0]),!H),se("Select ink",()=>{let Q=new Set(U.filter(Me=>qr(M,Me)).map(Me=>Me.id)),oe=R.filter(Me=>Q.has(Me.group));if(!oe.length)return o("No visible strokes in these groups");a(oe)}),se("\u2191",()=>ee($,$-1),!H||$===0,"Move group up"),se("\u2193",()=>ee($,$+1),!H||$===b.length-1,"Move group down"),se("Lighten",()=>t(k)),se("Merge",()=>j("merge"),H),se("",()=>j("copy"),!1,"Duplicate groups","copy"),se("",de,!1,"Delete groups","trash");let ge=document.createElement("small");ge.textContent=w.size?"Tap \u2192 to move "+w.size+" selected. Close Stage to transform.":d.size?"Checked groups are ready to copy, merge or delete.":"Hold an eye to isolate \xB7 Check rows for batch edits",x.append(ge)}return{close:v,clear:T,refresh:A,resources(){p.hidden&&dn("openStage").click(),y=1,T()}}}var we=n=>document.getElementById(n),Qw={Shadeless:"Flat ink that keeps its color as you orbit.",Shaded:"Sunlight shapes the stroke. Adjust the lighting and shadows in Stage.",Glow:"A luminous core surrounded by a soft halo.",Cutout:"Reveals the background through ink behind this stroke. Previewed on a dark stripe."},eT=["M4 13 Q20 3 48 10","M4 14 Q25 4 48 10","M4 16 L44 5","M4 13 Q14 -2 26 10 T48 6","M2 14 Q22 1 50 10 Q22 8 2 14","M3 13 Q25 2 48 10"],Ho=(n,e)=>{let t=document.createElement("button");return t.textContent=n,t.type="button",t.onclick=e,t};function ty({persist:n,pen:e,toast:t,sampleColor:i}){let r={...jn},s=[],o=!1,a="Size",l=we("studio"),c={},u=!1,f=()=>u&&Qa(r)?"lightColor":"color",h=(M,w=!0)=>m({[f()]:M},w),p=Tl(we("hueWheel"),h);we("softEnd").onclick=()=>{u=!0,x()},we("firmEnd").onclick=()=>{u=!1,x()},we("editRamp").onclick=()=>{d("color"),u=!0,x()},we("inkDrop").onclick=()=>i("drop",f()),we("screenDrop").onclick=()=>i("pixel",f()),Dp(we("color"),()=>r[f()]||"#ffffff",h,()=>{!l.hidden&&!we("hueWheel").parentElement.hidden?y():d("color")});function g(){o||l.hidden||(o=!0,requestAnimationFrame(()=>{if(o=!1,l.hidden)return;let M=Qu(r,[0,0,1]),w=[];r.material==="Cutout"&&w.push({color:"#273750",p:[-2.6,0,-.8,.59,2.6,0,-.8,.59]});for(let b=0;b<100;b++){let E=b/99;eh(M,[5*E-2.5,Math.sin(E*6.28-.6)*.25,0],.008,.12+.88*Math.sin(E*Math.PI))}w.push(M),lx(we("brushPreview"),w)}))}function x(){let M=r;we("value").textContent=M.width+" px",we("dot").style.setProperty("--radius",2+10*Math.sqrt(M.width/100)+"px"),we("brushes").style.color=M.color==="#ffffff"?"#9ca1b1":M.color,we("alpha").textContent=M.opacity+"%",we("alpha").style.setProperty("--ink-alpha",M.opacity/100),we("brushes").title=M.profile+" \xB7 Drag vertically to change brush",we("brushes").querySelector("svg").innerHTML=we("profiles").children[Kn.indexOf(M.profile)].querySelector("svg").innerHTML,we("brushes").querySelector("svg").setAttribute("viewBox","0 0 52 20"),we("pressure").classList.toggle("on",M.pressure!=="Off"),M.pressure!=="Off"&&(a=M.pressure),Qa(M)||(u=!1);let w=M.lightColor||"#ffffff",b=u?w:M.color;we("studioColor").value=b,we("colorCaption").textContent=u?"Light":"Color",we("colorEnds").hidden=we("editRamp").hidden=!Qa(M),we("softEnd").classList.toggle("on",u),we("firmEnd").classList.toggle("on",!u),we("softEnd").style.setProperty("--end",w),we("firmEnd").style.setProperty("--end",M.color),we("editRamp").firstElementChild.style.background="linear-gradient(90deg,"+w+","+M.color+")",p(b),we("color").style.setProperty("--color",b),we("hex").value=b.toUpperCase(),we("dynamics").value=M.pressure,we("texture").value=M.pattern;for(let E of we("colors").children)E.classList.toggle("selected",E.title===b);for(let E of we("profiles").children)E.classList.toggle("on",E.dataset.profile===M.profile);for(let E of we("materials").children)E.classList.toggle("on",E.textContent===M.material);for(let[E,{slider:C,number:R}]of Object.entries(c))C.value=R.value=M[E];we("responseRange").hidden=M.pressure==="Off",we("glowRange").hidden=M.material!=="Glow",we("textureRow").hidden=M.material==="Cutout"||M.material==="Glow",we("textureRanges").hidden=we("textureRow").hidden||M.pattern==="None",we("materialHint").textContent=Qw[M.material],we("brushPreview").classList.toggle("dark",M.material==="Glow"||parseInt(M.color.slice(1,3),16)>210&&parseInt(M.color.slice(3,5),16)>210),g()}function m(M,w=!0){r={...r,...M},x(),w&&n({...r},s)}function d(M){e(),u=!1,l.hidden=!1,we("brushes").classList.add("on");for(let w of we("brushTabs").children)w.classList.toggle("on",w.dataset.tab===M);for(let w of l.querySelectorAll("[data-pane]"))w.hidden=w.dataset.pane!==M;l.scrollTop=0,x()}function y(){l.hidden=!0,we("brushes").classList.remove("on"),u&&(u=!1,x())}function _(M,w,b){let[E,C]=Fo[w],R=document.createElement("label");R.className="brushRange",R.textContent=b;let I=document.createElement("input"),D=document.createElement("input");I.type="range",D.type="number",D.inputMode="numeric";for(let U of[I,D])U.min=E,U.max=C,U.setAttribute("aria-label",b+(U===D?" value":""));I.oninput=()=>m({[w]:Number(I.value)},!1),I.onchange=()=>m({[w]:Number(I.value)}),D.onchange=()=>{if(!D.value||!D.validity.valid){D.value=r[w];return}m({[w]:Number(D.value)})},D.onkeydown=U=>{U.key==="Enter"&&D.blur()},c[w]={slider:I,number:D},R.append(I,D),we(M).append(R)}_("sizeRanges","width","Width \xB7 px"),_("sizeRanges","opacity","Opacity %"),_("responseRange","response","Response %"),_("glowRange","glow","Glow %"),_("textureRanges","intensity","Intensity %"),_("textureRanges","angle","Angle \xB0"),_("textureRanges","contrast","Contrast %");for(let[M,w]of Kn.entries()){let b=Ho(w,()=>m({profile:w}));b.dataset.profile=w,b.insertAdjacentHTML("afterbegin",'<svg viewBox="0 0 52 20" aria-hidden="true"><path d="'+eT[M]+'" style="stroke-width:'+[5,8,7,3,1,3][M]+";stroke-linecap:"+(M===2?"square":"round")+";fill:"+(M===4?"currentColor":"none")+";stroke-dasharray:"+(M===5?"1 3":"none")+'"/></svg>'),we("profiles").append(b)}for(let M of ws)we("materials").append(Ho(M,()=>m({material:M})));for(let M of Ts)we("texture").add(new Option(M,M));we("texture").onchange=M=>m({pattern:M.target.value}),we("dynamics").onchange=M=>m({pressure:M.target.value});for(let M of we("brushTabs").children)M.onclick=()=>d(M.dataset.tab);function v(M){we("quickPresets").hidden=!M,we("presetTab").setAttribute("aria-expanded",String(M))}we("presetTab").onclick=()=>{if(innerWidth<540)return d("presets");v(we("quickPresets").hidden)},we("quickSave").onclick=()=>{let M=s.length+1;for(;s.some(b=>b.name===r.profile+" "+M);)M++;let w=r.profile+" "+M;A(w)};function T(M,w,b){let E=we(M),C,R=!1;E.oncontextmenu=I=>I.preventDefault(),E.onpointerdown=I=>{I.button||C||(E.setPointerCapture(I.pointerId),R=!1,C={id:I.pointerId,y:I.clientY,original:r[w]})},E.onpointermove=I=>{if(C?.id!==I.pointerId)return;let D=C.y-I.clientY;if(!R&&Math.abs(D)<6)return;R=!0;let U=w==="profile",[k,O]=U?[0,Kn.length-1]:Fo[w],q=U?Kn.indexOf(C.original):C.original,j=Math.max(k,Math.min(O,q+Math.round(D/(U?24:2)))),V=U?Kn[j]:j;r[w]!==V&&m({[w]:V},!1),t(U?V:w==="width"?V+" px":V+"% opacity",700)},E.onpointerup=I=>{C?.id===I.pointerId&&(C=null,R&&m({}))},E.onlostpointercapture=E.onpointercancel=I=>{C?.id===I.pointerId&&(m({[w]:C.original},!1),C=null)},E.onclick=I=>{(!R||!I.detail)&&b()}}T("brushes","profile",()=>l.hidden?d("brush"):y()),T("size","width",()=>d("brush")),T("alpha","opacity",()=>d("brush")),we("pressure").onclick=()=>{m({pressure:r.pressure==="Off"?a:"Off"}),t("Pressure \xB7 "+r.pressure)},we("closeBrush").onclick=y,we("resetBrush").onclick=()=>{r={},m(jn)};for(let M of["#202e42","#f24930","#ffb42c","#1ca689","#317ce2","#9354d8","#ffffff"]){let w=Ho("",()=>{e(),h(M)});w.append(document.createElement("span")),w.title=M,w.style.setProperty("--sw",M),we("colors").append(w)}we("studioColor").oninput=M=>h(M.target.value,!1),we("studioColor").onchange=M=>h(M.target.value),we("hex").onchange=M=>{let w=M.target.value.replace(/^#/,"");/^[0-9a-f]{6}$/i.test(w)?h("#"+w.toLowerCase()):x()},we("hex").onkeydown=M=>{M.key==="Enter"&&M.target.blur()};function S(){let M=we("presets"),w=we("quickList");M.replaceChildren(),w.replaceChildren(),s.length||(w.textContent="Tap + to save a brush."),s.length||(M.textContent="Save this brush to use again in this sketch."),s.forEach(({name:b,brush:E},C)=>{let R=Ho("",()=>{e(),r={},m(E),t(b,950)});R.title=b,R.setAttribute("aria-label","Use preset "+b);let I=we("profiles").children[Kn.indexOf(E.profile)].querySelector("svg").cloneNode(!0);I.style.color=E.color;let D=document.createElement("small");D.textContent=E.width+" px \xB7 "+E.opacity+"%",R.append(I,D),w.append(R);let U=document.createElement("div"),k=Ho("",()=>{r={},m(E),d("brush")});k.title="Load "+b;let O=document.createElement("i");O.style.background=E.color;let q=document.createElement("span"),j=document.createElement("small");q.textContent=b,j.textContent=E.profile+" \xB7 "+E.width+" px \xB7 "+E.opacity+"% \xB7 "+E.material,q.append(j),k.append(O,q);let V=Ho("\xD7",()=>{confirm("Remove \u201C"+b+"\u201D from this sketch? Existing strokes will stay.")&&(s=s.filter((ee,de)=>de!==C),S(),m({}))});V.title="Remove "+b,U.append(k,V),M.append(U)})}we("presetForm").onsubmit=M=>{M.preventDefault();let w=we("presetName").value.trim()||r.profile+" "+(s.length+1);A(w)};function A(M){if(s.length>=64){t("Remove a preset first. Each sketch holds 64.");return}if(s.some(w=>w.name===M)){t("Choose a different preset name.");return}s=[{name:M,brush:{...r}},...s],we("presetName").value="",S(),m({})}return{get:()=>r,hide:y,init(M){v(!1),y(),r={...M.activeBrush||jn},s=M.presets||[],a="Size",we("presetName").value="",S(),x()},color(M,w="color"){e(),m({[w]:M})},sampled(M,w){d("color"),u=w==="lightColor",h(M)},sample(M){if(!M)return;let w=Math.max(1,Math.min(100,Math.round(2*M.p[3]/Jt())));e(),r={},m(M.brush||{...jn,color:M.color,width:w,pressure:"Off"}),t("Sampled "+r.profile+" \xB7 "+r.material)}}}function tp(n,e,t=""){return{name:n,folder:t,id:np(),modified:Date.now(),count:e.strokes.length+(e.images?.length||0)+(e.models?.length||0)}}function np(){return crypto.getRandomValues(new Uint32Array(4)).join("-")}function ny(n,e){return new Promise((t,i)=>{let r=indexedDB.open("arcline",2);r.onblocked=e,r.onerror=()=>i(r.error),r.onupgradeneeded=s=>{let o=r.result,a=s.oldVersion?r.transaction.objectStore("docs"):o.createObjectStore("docs"),l=o.createObjectStore("library",{keyPath:"name"});if(o.createObjectStore("folders",{keyPath:"name"}),!s.oldVersion)a.add(n,"Cloud Racer"),l.add(tp("Cloud Racer",n));else{let c=a.openCursor();c.onsuccess=()=>{let u=c.result;u&&(l.add({...tp(u.key,u.value),modified:0}),u.continue())}}},r.onsuccess=()=>t(r.result)})}function Yr(n,e,t){return new Promise((i,r)=>{let s=n.transaction(e).objectStore(e),o=t===void 0?s.getAll():s.get(t);o.onsuccess=()=>i(o.result),o.onerror=()=>r(o.error)})}function vh(n,e){return new Promise((t,i)=>{let r=n.transaction(["docs","library","folders"],"readwrite"),s,o;r.oncomplete=()=>t(s),r.onabort=()=>i(o||new Error("Could not update the library. Check available storage."));function a(f,h){f.onsuccess=()=>{try{h(f.result)}catch(p){o=p,r.abort()}}}let[l,c,u]=["docs","library","folders"].map(f=>r.objectStore(f));e({docs:l,meta:c,folders:u,next:a,done:f=>{s=f}})})}function _h(n,e,t,i=""){return vh(n,({docs:r,meta:s,folders:o,next:a,done:l})=>{a(o.getAllKeys(),c=>a(s.getAllKeys(),u=>{let f=new Set(u),h=e;for(let g=1;f.has(h);g++)h=e+" ("+g+")";let p=tp(h,t,c.includes(i)?i:"");r.add(t,h),s.add(p),l(p)}))})}function iy(n,e){if(!e||n.id!==e.id)throw Error("This item changed in another window. Reopen the library.")}function ry(n,e,t){return vh(n,({docs:i,meta:r,next:s})=>s(r.get(e.name),o=>{iy(e,o),i.put(t,e.name),r.put({...o,modified:Date.now(),count:t.strokes.length+(t.images?.length||0)+(t.models?.length||0),preview:null})}))}function sy(n,e,t){return vh(n,({meta:i,next:r})=>r(i.get(e.name),s=>{s?.id===e.id&&s.modified===e.modified&&i.put({...s,preview:t})}))}function ip(n,e,t,i){return vh(n,({docs:r,meta:s,folders:o,next:a,done:l})=>{let c=e.folder===void 0,u=c?o:s;a(u.get(e.name),f=>{if(e.name&&iy(e,f),t==="move"){a(o.getAllKeys(),h=>{if(i&&!h.includes(i))throw Error("Folder no longer exists.");s.put({...f,folder:i})});return}a(u.getAllKeys(),h=>{if(t==="duplicate"){a(r.get(e.name),g=>{let x=e.name+" copy";for(let m=2;h.includes(x);m++)x=e.name+" copy "+m;r.add(g,x),s.add({...f,name:x,id:np(),modified:Date.now()}),l(x)});return}let p=t==="delete";if(!p&&h.includes(i)&&i!==e.name)throw Error("That name is already in use.");if(!(i===e.name&&!p)){if(t==="new"){o.add({name:i,id:np()});return}u.delete(e.name),p||u.add({...f,name:i}),c?a(s.getAll(),g=>{for(let x of g)x.folder===e.name&&s.put({...x,folder:p?"":i})}):(p||a(r.get(e.name),g=>r.add(g,i)),r.delete(e.name))}})})})}var ly=32*1024*1024,cy="Arcline",uy=1,Ls=n=>Number.isFinite(n)&&Math.abs(n)<=1e7,Go=n=>Ls(n)&&n>0,Ti=(n,e=3)=>Array.isArray(n)&&n.length===e&&n.every(Ls);function Ze(n){if(!n)throw new Error("Invalid Arcline project. Choose an intact backup.")}function hy({strokes:n,guide:e,camera:t,surfaces:i,presets:r,activeBrush:s,groups:o,activeGroup:a,solo:l,images:c,shots:u,environment:f,models:h}){Ze(Array.isArray(n));let p=new Set;o!==void 0&&(Ze(Array.isArray(o)&&o.length>0&&o.length<=512),o=o.map(y=>(Ze(Number.isSafeInteger(y?.id)&&y.id>0&&!p.has(y.id)&&typeof y.name=="string"&&y.name.trim()&&y.name.length<=64&&typeof y.hidden=="boolean"),p.add(y.id),{id:y.id,name:y.name,hidden:y.hidden})),Ze(p.has(a)&&(l==null||p.has(l))));let g=0,x=n.map(y=>{Ze(y&&typeof y.color=="string"&&/^#[0-9a-f]{6}$/i.test(y.color));let{color:_,p:v}=y;if(Ze(Array.isArray(v)&&v.length>=8&&v.length%4===0),g+=v.length/4,g>3e5)throw new Error("Project exceeds the 300,000 point limit.");Ze(v.every((S,A)=>A%4===3?Go(S):Ls(S)));let T={color:_,p:v};return o&&(Ze(p.has(y.group)),T.group=y.group),y.brush!==void 0&&(Ze(Ku(y.brush)&&_===y.brush.color&&Ti(y.normal)&&Math.abs(Math.hypot(...y.normal)-1)<.001),T.brush=ju(y.brush),T.normal=y.normal,y.tone!==void 0&&(Ze(Ti(y.tone,v.length/4)&&y.tone.every(S=>S>=0&&S<=1)),T.tone=y.tone),y.flow!==void 0&&(Ze(Ti(y.flow,v.length/4)&&y.flow.every(S=>S>=0&&S<=1)),T.flow=y.flow)),T}),m=ay(e),d={strokes:x,guide:m,camera:oy(t)};if(f!==void 0&&(d.environment=z0(f,Ze)),u!==void 0&&(Ze(Array.isArray(u)&&u.length<=64),d.shots=u.map(y=>(Ze(typeof y?.name=="string"&&y.name.trim()&&y.name.length<=64),{name:y.name,camera:oy(y.camera)}))),o&&Object.assign(d,{groups:o,activeGroup:a,...l!==void 0?{solo:l}:{}}),c!==void 0){Ze(Array.isArray(c)&&c.length<=2),d.images=c.map(y=>{Ze(y&&typeof y.name=="string"&&y.name.trim()&&y.name.length<=80);let{name:_,data:v,aspect:T,mode:S,matrix:A,opacity:M}=y;return Ze(typeof v=="string"&&v.length<=12*1024*1024&&/^data:image\/(webp|png);base64,[A-Za-z0-9+/]+=*$/.test(v)),Ze(Go(T)&&["trace","view","hidden","board"].includes(S)),Ze(Number.isInteger(M)&&M>=0&&M<=100),Ze(Ti(A,16)&&A[3]===0&&A[7]===0&&A[11]===0&&A[15]===1),{name:_,data:v,aspect:T,mode:S,matrix:A,opacity:M}});for(let y of["trace","board"])Ze(c.filter(_=>_.mode===y).length<=1)}return h!==void 0&&(d.models=U0(h,Ze),Ze([...d.models,...d.images||[]].filter(y=>y.mode==="trace").length<=1)),s!==void 0&&(Ze(Ku(s)),d.activeBrush=ju(s)),r!==void 0&&(Ze(Array.isArray(r)&&r.length<=64),d.presets=r.map(y=>(Ze(typeof y?.name=="string"&&y.name.trim().length>0&&y.name.length<=48&&Ku(y.brush)),{name:y.name,brush:ju(y.brush)}))),i!==void 0&&(Ze(Array.isArray(i)&&i.length<=12&&i.every(Boolean)),d.surfaces=i.map(ay)),d}function oy(n){Ze(n);let{yaw:e,pitch:t,d:i,target:r,flat:s,focal:o,pin:a}=n;Ze(Ls(e)&&Ls(t)&&Math.abs(t)<=Math.PI/2&&Go(i)&&Ti(r)&&typeof s=="boolean");let l={yaw:e,pitch:t,d:i,target:r,flat:s};return o!==void 0&&(Ze(Ls(o)&&o>=10&&o<=500),l.focal=o),a!==void 0&&(Ze(Ti(a)),l.pin=a),l}function ay(n){let e=null;if(n?.kind==="Bend"||n?.kind==="Loft"){let{kind:t,pos:i,uv:r,ids:s}=n;Ze(Array.isArray(i)&&i.length>=9&&i.length<=18e4&&i.length%3===0&&i.every(Ls)),Ze(Ti(r,i.length/3*2)),Ze(Array.isArray(s)&&s.length>=3&&s.length<=36e4&&s.length%3===0),Ze(s.every(o=>Number.isInteger(o)&&o>=0&&o<i.length/3)),e={kind:t,pos:i,uv:r,ids:s}}else if(n?.matrix!==void 0){let{kind:t,size:i,segments:r,matrix:s}=n;Ze(["Cube","Pyramid","Tube","Sphere"].includes(t)&&Go(i)),Ze(Number.isInteger(r)&&r>=1&&r<=64),Ze(Ti(s,16)&&s[3]===0&&s[7]===0&&s[11]===0&&s[15]===1),e={kind:t,size:i,segments:r,matrix:s}}else if(n!==null){Ze(n&&["Curve","Plane","Sphere"].includes(n.kind));let{kind:t,center:i,q:r,w:s,h:o,points:a}=n;Ze(Ti(i)&&Ti(r,4)&&Math.abs(Math.hypot(...r)-1)<.001&&Go(s)&&Go(o)),t==="Curve"&&Ze(Array.isArray(a)&&a.length>=2&&a.length<=1e5&&a.every(l=>Ti(l))),e={kind:t,center:i,q:r,w:s,h:o,points:t==="Curve"?a:void 0}}if(e){let{opacity:t,pose:i,name:r}=n;t!==void 0&&(Ze(Number.isInteger(t)&&t>=0&&t<=95),e.opacity=t),r!==void 0&&(Ze(typeof r=="string"&&r.trim()&&r.length<=64),e.name=r),i!==void 0&&(Ze(!e.matrix&&Ti(i,16)&&i[3]===0&&i[7]===0&&i[11]===0&&i[15]===1),e.pose=i)}return e}function Mh(n,e){let t=new Blob([JSON.stringify({format:cy,version:uy,name:n,...hy(e)})],{type:"application/json"});if(t.size>ly)throw new Error("Project exceeds the 32 MB backup limit.");let i=document.createElement("a");i.download=n.replace(/[^\p{L}\p{N} _()-]/gu,"-")+".arcline.json",i.href=URL.createObjectURL(t),document.body.append(i),i.click(),i.remove(),setTimeout(()=>URL.revokeObjectURL(i.href),6e4)}async function fy(n){if(n.size>ly)throw new Error("Choose a project under 32 MB.");let e=await n.text(),t;try{t=JSON.parse(e)}catch{Ze(!1)}if(Ze(t?.format===cy),t.version!==uy)throw new Error("Unsupported backup version. Check for an Arcline update.");Ze(typeof t.name=="string"&&t.name.trim().length>0);let i=t.name.replace(/[\u0000-\u001f\u202a-\u202e\u2066-\u2069]/g,"").trim().slice(0,80);Ze(i);let r=hy(t);if(r.environment?.backdrop)try{await Xr(r.environment.backdrop)}catch{Ze(!1)}if(r.images)try{await Promise.all(r.images.map(Xr))}catch{Ze(!1)}return{name:i,data:r}}var Ne=n=>document.getElementById(n);function Pn(n,e="",t=""){let i=document.createElement(n);return i.className=e,i.textContent=t,i}function bh(n,e,t=""){let i=Pn("button",t,n);return i.onclick=e,i}function dy(n,{open:e,start:t,toast:i,popup:r,lighten:s}){let o=[],a=[],l="",c=!1,u=0,f=Ne("manage"),h=Ne("entry"),p=Ne("destination"),g=A=>i(A.message,5e3);function x(A="",M=!1){l=A,c=M,Ne("query").value="",Ne("workspace").scrollTop=0,S()}async function m(){let A=++u;[o,a]=await Promise.all([Yr(n,"library"),Yr(n,"folders")]),a.some(M=>M.name===l)||(l=""),S();for(let M of o)if(!(M.preview||!M.count)){if(await new Promise(requestAnimationFrame),A!==u||Ne("library").hidden)return;try{let w=await Yr(n,"docs",M.name);if(A!==u||Ne("library").hidden)return;if(!w)continue;M.preview=await uh(w);for(let b of document.querySelectorAll("#library img[data-key]"))b.dataset.key===M.id&&(b.src=M.preview);await sy(n,M,M.preview)}catch(w){console.warn("Preview unavailable",w)}}}function d(){Ne("editor").hidden=!0,Ne("library").hidden=!1,Ne("menu").hidden=!0,Ne("query").value="",i(""),m().catch(g)}function y(A,M){let w=A.folder===void 0,b=M==="delete",E=M==="move";Ne("question").textContent=M==="new"?"New folder":E?"Move project":(b?"Delete ":"Rename ")+(w?"folder":"project"),Ne("explain").textContent=b?"\u201C"+A.name+"\u201D"+(w?" will be removed. Its projects will stay in All projects.":" will be permanently deleted from this device. This cannot be undone."):E?A.name:"",h.hidden=b||E,h.value=h.hidden?"":A.name,p.hidden=!E,E&&(p.replaceChildren(new Option("All projects (no folder)",""),...a.map(C=>new Option(C.name,C.name))),p.value=A.folder),Ne("warning").textContent="",Ne("confirm").classList.toggle("danger",b),Ne("confirm").textContent=b?"Delete":E?"Move":M==="new"?"Create":"Save",Ne("change").onsubmit=async C=>{C.preventDefault();let R=E?p.value:h.value.trim();if(!h.hidden&&!R){Ne("warning").textContent="Enter a name.";return}Ne("confirm").disabled=!0;try{await ip(n,A,M,R),w&&l===A.name&&M!=="new"&&(l=b?"":R),M==="new"&&(c=!1,l=""),Ne("query").value="",f.close(),m().catch(g),E&&i(R?"Moved to "+R:"Removed from folder")}catch(I){Ne("warning").textContent=I.message}finally{Ne("confirm").disabled=!1}},f.showModal(),h.hidden||(h.focus(),h.select())}function _(A){let M=bh("\u2022\u2022\u2022",()=>{let w=[["Rename",()=>y(A,"rename")]];A.folder!==void 0&&w.push(["Duplicate",async()=>{try{let b=await ip(n,A,"duplicate");Ne("query").value="",m().catch(g),i("Created "+b)}catch(b){g(b)}}],["Lighten",()=>s(A.name).catch(g)],["Move to folder",()=>y(A,"move")],["Export project",async()=>{try{Mh(A.name,await Yr(n,"docs",A.name))}catch(b){g(b)}}]),w.push(["Delete",()=>y(A,"delete")]),r(M,w)},"more");return M.setAttribute("aria-label","Options for "+A.name),M}function v(A,M,w){let b=_(w),E,C=!1,R,I,D=()=>clearTimeout(E);M.oncontextmenu=U=>U.preventDefault(),M.onpointerdown=U=>{D(),C=!1,!U.button&&(R=U.clientX,I=U.clientY,E=setTimeout(()=>{C=!0,b.click()},480))},M.onpointermove=U=>{Math.hypot(U.clientX-R,U.clientY-I)>9&&D()},M.onpointerleave=M.onpointerup=M.onpointercancel=D,M.addEventListener("click",U=>{C&&U.detail&&(U.preventDefault(),U.stopImmediatePropagation()),C=!1},!0),A.append(M,b)}function T(A){let M=Pn("img");return M.alt="",M.dataset.key=A.id,A.preview&&(M.src=A.preview),M}function S(){let A=Ne("query").value.trim().toLowerCase();Ne("all").classList.toggle("on",!c&&!l),Ne("recent").classList.toggle("on",c),Ne("heading").textContent=l||(c?"Recent":""),Ne("heading").hidden=!l&&!c,Ne("sort").hidden=c,Ne("directories").replaceChildren(),Ne("folderGrid").replaceChildren(),Ne("folderGrid").hidden=!!(c||l||A||!a.length),Ne("foldersTitle").hidden=Ne("folderGrid").hidden;let M=o.slice().sort((b,E)=>E.modified-b.modified||b.name.localeCompare(E.name));for(let b of a){let E=bh("",()=>x(b.name),l===b.name?"on":"");E.append(Ne("all").querySelector("svg").cloneNode(!0),Pn("span","",b.name));let C=Pn("div","dir");C.append(E,_(b)),Ne("directories").append(C);let R=M.filter(O=>O.folder===b.name),I=Pn("article","folderTile"),D=bh("",()=>x(b.name)),U=Pn("div","mosaic");for(let O=0;O<4;O++)U.append(R[O]?.count?T(R[O]):Pn("span"));let k=Pn("div","caption");k.append(Pn("b","",b.name),Pn("small","",R.length+" project"+(R.length===1?"":"s"))),D.append(U,k),v(I,D,b),Ne("folderGrid").append(I)}let w=M.filter(b=>(!l||b.folder===l)&&b.name.toLowerCase().includes(A));c?w=w.slice(0,12):Ne("sort").value==="name"&&w.sort((b,E)=>b.name.localeCompare(E.name)),Ne("total").textContent=(A?"Results":"Sketches")+" \xB7 "+w.length,Ne("cards").replaceChildren(),w.length||Ne("cards").append(Pn("p","empty",A?"No matching sketches.":"No sketches here yet."));for(let b of w){let E=Pn("article","sketch"),C=bh("",()=>e(b.name).catch(g),"openSketch");C.setAttribute("aria-label","Open "+b.name);let R=Pn("div","art");b.count?R.append(T(b)):R.append(Pn("span","","Blank sketch"));let I=Pn("div","caption"),D=b.modified?new Date(b.modified).toLocaleDateString(void 0,{month:"short",day:"numeric",year:"numeric"}):"On this device";I.append(Pn("b","",b.name),Pn("small","",[b.folder,D].filter(Boolean).join(" \xB7 "))),C.append(R,I),v(E,C,b),Ne("cards").append(E)}}return Ne("abort").onclick=()=>f.close(),Ne("all").onclick=()=>x(),Ne("recent").onclick=()=>x("",!0),Ne("newFolder").onclick=Ne("makeFolder").onclick=()=>y({name:""},"new"),Ne("sort").onchange=Ne("query").oninput=S,Ne("start").onclick=()=>t(),Ne("bring").onclick=()=>Ne("backup").click(),Ne("sidebarToggle").onclick=()=>{let A=Ne("library").classList.toggle("collapsed");Ne("sidebarToggle").setAttribute("aria-expanded",String(!A))},Ne("libraryHome").onclick=()=>x(),Ne("libraryHelp").onclick=Ne("learn").onclick=()=>Ne("intro").showModal(),Ne("workspace").onscroll=Ne("directories").onscroll=()=>Ne("menu").hidden=!0,{show:d,folder:()=>l}}function py(){let n=[],e="#202e42",t="#f24930",i="#ffefcf",r="#ffb42c",{sin:s,cos:o,sqrt:a,PI:l}=Math,c=l*2;function u(d,y,_){n.push({color:d,p:_.flatMap(v=>[...v,y])})}function f(d,y,_,v){u(d,y,Array.from({length:_+1},(T,S)=>v(S/_)))}function h(d,y,_){f(d,y,44,v=>_(v*c))}let p=(d,y,_=0)=>{let v=.12+.4*Math.pow(Math.max(0,1-((d-.48)/2.86)**2),1.2)+_;return[d,.03-.06*d+v*o(y),v*s(y)]};for(let d=0;d<80;d++)f(d>=16&&d<=19||d>=61&&d<=64?t:i,.026,32,y=>p(-2.36+3.99*y,d*c/80));for(let d of[0,1.15,1.6,2.1,l,-1.15,-1.6,-2.1])f(e,.012,35,y=>p(-2.36+4*y,d,.028));for(let d=0;d<22;d++)h(t,.03,y=>p(1.13+d*.025,y,.024));for(let d of[-2.32,-1.78,1.13,1.67])h(e,.02,y=>p(d,y,.053));for(let d=0;d<17;d++)h(e,.032,y=>[1.66,-.07+d*.026*s(y),d*.026*o(y)]);function g(d,y,_,v){let T=(S,A)=>[_+A*v*(1-.12*S*S)*a(Math.max(0,1-Math.pow(S,18))),d+.1*S*S+.06*(1-A*A),y*S];for(let S=0;S<=52;S++)f(S<4?r:t,v/46,64,A=>T(A*2-1,S/26-1));for(let S of[-1,1])f(e,.022,90,A=>{let M=T(A*2-1,S);return M[1]+=.014,M});for(let S of[-.93,-.9,-.87,-.68,-.46,-.24,0,.24,.46,.68,.87,.9,.93])f(Math.abs(S)>=.87?i:"#b43128",Math.abs(S)>=.87?.052:.009,16,A=>{let M=T(S,A*2-1);return M[1]+=.018,M})}g(-.24,3.16,.33,.68),g(1.12,3.3,.52,.71),g(.15,1.18,-1.97,.41);for(let d of[-1,1]){for(let _ of[-.1,.83])u(e,.034,[[_,-.18,d*2.15],[_+.19,1.14,d*2.31]]),u(e,.032,[[_,.28,d*.29],[_+.12,1.14,d*.72]]),u(e,.009,[[_,-.18,d*2.15],[_+.12,1.14,d*.72]]),u(e,.009,[[_,-.18,d*.54],[_+.19,1.14,d*2.31]]);let y=d*.57;u(e,.042,[[-.18,-.34,d*.31],[.82,-.96,y],[1.23,-.27,d*.31]]);for(let _=1;_<=9;_++)h(_<4?r:e,.04,v=>[.82+_*.03*o(v),-.96+_*.03*s(v),y]);h(i,.018,_=>[.82+.14*o(_),-.96+.14*s(_),y+d*.04]);for(let _=0;_<3;_++)u(e,.026,[[.75+_*.095,.14,d*.526],[.71+_*.095,-.025,d*.56]])}let x=d=>[-2.08+.39*o(d)+.1*s(d),.23+.82*s(d),0];for(let d=0;d<28;d++)f(t,.024,30,y=>{let[_,v,T]=x(y*l);return[-2.08+(_+2.08)*d/27,v,T]});f(e,.024,40,d=>x(d*l));for(let d=0;d<18;d++)h(d<13?e:r,.024,y=>[-.65+.42*d/17*o(y),.449+.075*o(y),.25*d/17*s(y)]);for(let d=0;d<16;d++)f("#68c9e8",.018,24,y=>[-.31+.14*s(y*l)*d/15,.53+.26*s(y*l),.27*o(y*l)]);f(e,.02,24,d=>[-.31,.53+.26*s(d*l),.27*o(d*l)]);let m=(d,y)=>[1.86,-.07+y*o(d),y*s(d)];for(let d of[-.53,l-.53]){f(e,.078,16,y=>m(d,.1+y*1.03)),u(r,.079,[m(d,1),m(d,1.11)]);for(let y=0;y<2;y++)f("#677b8e",.009,20,_=>m(d+.2+y*.25+_*.86,1.18+y*.09))}for(let d=0;d<11;d++)h(r,.028,y=>[1.84+d*.019,-.07+.19*o(y)*a(1-d*d/101),.19*s(y)*a(1-d*d/101)]);for(let d=0;d<3;d++)f("#8fabb9",.013,22,y=>[-2.6-y*(.65+d*.28),.19+d*.14+.1*y*y,.1*d]);return n}var op=["X","Y","Z"],tT=["#e24739","#099565","#2773e0"],nT=op.map((n,e)=>new F().setComponent(e,1)),Sh=n=>n.x.toFixed(2)+","+n.y.toFixed(2),iT=2*Math.PI;function my(n){let e=ci(),t=-n.clone().applyMatrix4(e.matrixWorldInverse).z;if(t<e.near||t>e.far)return null;let i=n.clone().project(e),r=(1+i.x)*innerWidth/2,s=(1-i.y)*innerHeight/2,o=ue.flat?0:Jt()/ue.d,a=e.quaternion.clone().invert(),l=nT.map(c=>{let u=c.clone().applyQuaternion(a);return{x:u.x+(r-innerWidth/2)*o*u.z,y:-u.y+(s-innerHeight/2)*o*u.z,z:u.z}});return{x:r,y:s,axes:l,factor:o}}function rT(n,e,t){let r=Math.hypot(n.z,e.z)<.001?0:Math.atan2(e.z,n.z)-Math.PI/2,s=[];for(let o=0;o<=80;o++){let a=r+iT*o/80,l=t*Math.cos(a),c=t*Math.sin(a);s.push(Sh({x:n.x*l+e.x*c,y:n.y*l+e.y*c}))}return["M"+s.slice(0,41).join("L"),"M"+s.slice(40).join("L")]}function rp(n,e,t){return'<path d="'+n+'" stroke="white" stroke-width="'+(e+3)+'"/><path d="'+n+'" stroke="'+t+'" stroke-width="'+e+'"/>'}function sp(n){return'<path class="grabAxis" d="'+n+'" stroke="transparent" stroke-width="26"/>'}function sT(n,e,t,i){return'<text x="'+e+'" y="'+t+'" fill="'+i+'">'+n+"</text>"}function gy(n,e,t,i){let r=e&&my(e);if(n.toggleAttribute("hidden",!r),!r)return;let{x:s,y:o,axes:a}=r,l=Pt.clamp(Math.min(innerWidth,innerHeight)*.15,76,108),c=[],u=[],f=[];for(let g=0;g<3;g++){let x=op[g],m=tT[g],d=a[g],y='<g data-handle="'+x+'" aria-label="'+t+" "+x+'" opacity="'+(!i||i===x?1:.35)+'"><title>'+t+" "+x+"</title>",_=i===x?6:4;if(t==="Rotate"){let[R,I]=rT(a[(g+1)%3],a[(g+2)%3],l*.85);c.push(y+'<g opacity=".54" stroke-dasharray="6 6">'+rp(I,_,m)+"</g>"+sp(I)+"</g>"),u.push(y+rp(R,_,m)+sp(R)+"</g>");continue}let v=Math.hypot(d.x,d.y);if(v<.18)continue;let T=d.x/v,S=d.y/v,A=f.some(R=>T*R.x+S*R.y>.95);A&&(T=-T,S=-S),f.push({x:T,y:S});let M=l*Math.max(.6,Math.min(1,v)),w=M-(t==="Move"?14:0),b="M0,0L"+Sh({x:T*w,y:S*w}),E="translate("+Sh({x:M*T,y:M*S})+")",C=t==="Move"?'<g transform="rotate('+Math.atan2(S,T)*180/Math.PI+')"><path d="M7 0L-18 -10Q-14 0 -18 10Z" fill="'+m+'" stroke="white" stroke-width="2"/><path d="M4 0L-15 0 -17 8Z" fill="#162844" opacity=".22" stroke="none"/></g>':'<rect x="-10" y="-10" width="20" height="20" rx="3" fill="'+m+'" stroke="white" stroke-width="2"/><path d="M-8 -8H8L4 -4H-4V4L-8 8Z" fill="white" opacity=".32" stroke="none"/>';c.push(y+rp(b,_,m)+sp(b)+"</g>"),u.push(y+'<g transform="'+E+'">'+C+sT((A?"\u2212":"")+x,T*22,S*22,m)+'<circle class="grabTip" r="20" fill="transparent"/></g></g>')}let h=t==="Move"?"View":t==="Rotate"?"Free":"All",p=t==="Scale"?'<rect x="-12" y="-12" width="24" height="24" rx="5"/>':'<circle r="14"/>';n.innerHTML='<defs><radialGradient id="pivotBall" cx=".35" cy=".28" r=".75"><stop stop-color="#fff"/><stop offset=".42" stop-color="#c5d5e5"/><stop offset="1" stop-color="#435873"/></radialGradient></defs><g transform="translate('+Sh(r)+')" stroke-linecap="round" stroke-linejoin="round">'+c.join("")+u.join("")+'<g data-handle="'+h+'" aria-label="'+t+" "+h+'" fill="url(#pivotBall)" stroke="white" stroke-width="2"><title>'+t+" "+h+"</title>"+p+'<circle class="grabTip" r="20" fill="transparent" stroke="none"/></g></g>'}function xy(n,e,t,i){let{x:r,y:s,axes:o,factor:a}=my(n),l=op.indexOf(t),c=i.clientX-r,u=i.clientY-s;if(l<0)return(g,x)=>e==="Scale"?[g-x,0]:[g,x];let f=o[l];if(e==="Rotate"){let g=o[(l+1)%3],x=o[(l+2)%3],m=g.x*x.y-g.y*x.x;if(Math.abs(m)<.12){let v=x.x*g.z-g.x*x.z,T=x.y*g.z-g.y*x.z;return(S,A)=>[S*v+A*T,0]}let d=(v,T)=>Math.atan2(g.x*T-g.y*v,x.y*v-x.x*T),y=d(c,u),_=0;return(v,T)=>{let S=c+v,A=u+T;if(Math.hypot(S,A)>8){let M=d(S,A);_+=Math.atan2(Math.sin(M-y),Math.cos(M-y)),y=M}return[Pt.radToDeg(_)/.6,0]}}let h=Math.hypot(f.x,f.y),p=c*f.x+u*f.y<0?-1:1;return(g,x)=>{let m=(g*f.x+x*f.y)/h;if(e==="Scale")return[p*m,0];let d=m/h;return[d/Math.max(.1,1+d*f.z*a),0]}}var fi=n=>document.getElementById(n),wh={X:new F(1,0,0),Y:new F(0,1,0),Z:new F(0,0,1)},ap={Move:["View","X","Y","Z"],Rotate:["View","X","Y","Z","Free"],Scale:["All","X","Y","Z"]},lp=new De;function yy(n,e){let t=new ct,i=new F;for(let{p:l}of n)for(let c=0;c<l.length;c+=4)t.expandByPoint(i.fromArray(l,c));let r=e||t.getCenter(new F),s=ci(),o=-i.copy(r).applyMatrix4(s.matrixWorldInverse).z,a=Jt()*(ue.flat?1:Math.max(.01,o)/ue.d);return{pivot:r,unit:a,right:wh.X.clone().applyQuaternion(s.quaternion),up:wh.Y.clone().applyQuaternion(s.quaternion),normal:wh.Z.clone().applyQuaternion(s.quaternion)}}function oT({pivot:n,unit:e,right:t,up:i,normal:r},s,o,a,l,c){let u=wh[o],f=Math.abs(a)>=Math.abs(l)?a:-l,h=new De,p,g=1;if(s==="Move"){c&&!u&&(Math.abs(a)>=Math.abs(l)?l=0:a=0);let x=u?u.clone().multiplyScalar(f*e):t.multiplyScalar(a*e).addScaledVector(i,-l*e);h.makeTranslation(x),p=(u?o+" "+f.toFixed(0):a.toFixed(0)+" / "+(-l).toFixed(0))+" px"}else{if(s==="Rotate"){let x=o==="Free",m=x?i.multiplyScalar(a).addScaledVector(t,l).normalize():u||r,d=(x?Math.hypot(a,l):f)*.6;c&&(d=Math.round(d/15)*15),d&&h.makeRotationAxis(m,Pt.degToRad(d)),p=d.toFixed(1)+"\xB0"}else{let x=Pt.clamp(2**(f/120),.05,20);u||(g=x),h.makeScale(...["X","Y","Z"].map(m=>!u||o===m?x:1)),p=Math.round(x*100)+"%"}h.premultiply(new De().makeTranslation(n)),h.multiply(new De().makeTranslation(-n.x,-n.y,-n.z))}return{matrix:h,radius:g,label:p}}function aT(n,e,t){let i=new F;return new Map([...n].map(r=>{let s=r.p.slice();for(let a=0;a<s.length;a+=4)i.fromArray(s,a).applyMatrix4(e).toArray(s,a),s[a+3]*=t;let o={...r,p:s};return r.normal&&(o.normal=i.fromArray(r.normal).transformDirection(e).toArray()),[r,o]}))}function vy({begin:n,finish:e,placement:t}){let i="Move",r="View",s=!1,o=null,a=fi("transform"),l=fi("pad"),c=fi("readout"),u=fi("stick"),f=fi("gizmo"),h=fi("toggleGizmo"),p=!0,g=null,x=!1;function m(){x||(x=!0,requestAnimationFrame(()=>{if(x=!1,!p||a.hidden){f.setAttribute("hidden","");return}let S=o?o.frame.pivot.clone():g||t()?.center;o?.result&&S?.applyMatrix4(o.result.matrix),gy(f,S,i,o?r:null)}))}lh(m),h.onclick=()=>{p=!p,h.setAttribute("aria-pressed",String(p)),h.classList.toggle("on",p),m()};function d(){c.textContent=r==="View"&&i==="Move"||r==="Free"?"Drag in any direction":"Drag right or up to increase",u.style.transform="",m()}function y(){for(let A of fi("modes").children)A.classList.toggle("on",A.dataset.mode===i);let S=ap[i].map(A=>{let M=document.createElement("button");return M.textContent=A,M.dataset.dir=A,M.classList.toggle("on",A===r),M.onclick=()=>{r=A,y()},M});fi("directions").replaceChildren(...S),u.replaceChildren(document.querySelector('[data-mode="'+i+'"] svg').cloneNode(!0)),fi("snapEdit").disabled=i==="Scale",fi("snapEdit").classList.toggle("on",s&&i!=="Scale"),d()}for(let S of fi("modes").children)S.onclick=()=>{i=S.dataset.mode,ap[i].includes(r)||(r=ap[i][0]),y()};fi("snapEdit").onclick=()=>{s=!s,y()};function _(S,A){if(o||S.button!==0)return;let M=t(),w=M?[]:n();if(!M&&!w?.size)return;let b=yy(w,M?.center);A?(r=A,y(),f.setPointerCapture(S.pointerId)):l.setPointerCapture(S.pointerId),o={id:S.pointerId,x:S.clientX,y:S.clientY,lines:w,target:M,frame:b,map:A?xy(b.pivot,i,A,S):null},m(),l.classList.add("held")}l.onpointerdown=S=>_(S),f.onpointerdown=S=>{let A=S.target.closest("[data-handle]")?.dataset.handle;A&&p&&!a.hidden&&_(S,A)};function v(S){if(S.pointerId!==o?.id)return;let A=S.clientX-o.x,M=S.clientY-o.y;!o.track&&Math.hypot(A,M)>3&&(o.track=Math.abs(A)>=Math.abs(M)?"x":"y");let w=r!=="Free"&&!(i==="Move"&&r==="View"),b=w&&o.track==="y"?0:A,E=w&&o.track==="x"?0:M,[C,R]=o.map?o.map(A,M):[b,E],I=oT({...o.frame,right:o.frame.right.clone(),up:o.frame.up.clone()},i,r,C,R,s);c.textContent=I.label;let D=Math.min(1,24/(Math.hypot(A,M)||1));u.style.transform="translate("+A*D+"px,"+M*D+"px)",o.target?o.target.preview(I.matrix):Od(I.matrix),o.result=I,m()}function T(){o&&(o.target?o.target.preview(lp):Od(lp),o=null,l.classList.remove("held"),d())}return f.onpointermove=l.onpointermove=v,f.onpointerup=l.onpointerup=S=>{if(S.pointerId!==o?.id)return;v(S);let{lines:A,result:M,track:w,target:b}=o;T(),w&&!M.matrix.equals(lp)&&(b?b.commit(M.matrix):e(aT(A,M.matrix,M.radius)))},l.onpointercancel=l.onlostpointercapture=S=>{S.pointerId===o?.id&&T()},f.onpointercancel=f.onlostpointercapture=l.onpointercancel,f.oncontextmenu=l.oncontextmenu=S=>S.preventDefault(),y(),{busy:()=>!!o,cancel:T,refresh:m,reset(){i="Move",r="View",s=!1,y()},show(S,A){g=S&&A?yy(A).pivot:null,a.hidden=!S,m(),fi("count").textContent=typeof S=="string"?S:S+" selected"}}}var Dt=n=>document.getElementById(n);function _y(n,e,t,i,r){let s=Dt("amount"),o=Dt("guideTip"),a=Dt("guideType"),l=n==="Bend",c=n==="Loft",u=Ju.includes(n),f=[],h=null,p,g,x=!1,m=Jt()*Math.min(innerWidth,innerHeight)*.49;function d(S,A,M,w){Dt("param").textContent=S,s.min=A,s.max=M,s.value=w}function y(){let S=Number(s.value);Dt("measure").textContent=S+(u?"":"%");try{u?(h.segments=S,t.show(h.kind),ui(h)):c?(o.textContent=f.length+" rails \xB7 Tap strokes in order",Dt("undoRail").disabled=!f.length,$t(e.strokes,new Set(f)),h=f.length<2?null:q0(f,S/100),ui(h)):(h=g?Z0(p,g,S/100):null,ui(h||p.sheet,p.weights))}catch(A){h=null,ui(l?p.sheet:null,p?.weights),r(A.message)}Dt("doneGuide").disabled=!h}function _(){let S=W0(a.value,m);h&&(S.matrix=h.matrix),h=S,d("Segments",h.kind==="Cube"?1:h.kind==="Sphere"?6:3,h.kind==="Cube"?24:64,h.segments),y()}function v(S){p=Y0(e.guide,ci(),S),x=S,Dt("bendAxis").textContent=S?"Direction \xB7 Down":"Direction \xB7 Across",y()}function T(S){S&&!h||(t.cancel(),Dt("editor").classList.remove("building"),Dt("builder").hidden=Dt("guideActions").hidden=!0,s.oninput=a.onchange=Dt("bendAxis").onclick=Dt("undoRail").onclick=null,Dt("cancelGuide").onclick=Dt("doneGuide").onclick=null,i(S?h:null))}return Dt("guideTitle").textContent=u?"Primitive shape":n,Dt("undoRail").hidden=!c,Dt("bendAxis").hidden=!l,a.hidden=!u,l?(o.textContent="Trace an arc from the orange edge. Drag the slider to adjust depth.",d("Bend depth",-200,200,100),v(!1)):c?(d("Tension",0,100,65),y()):(o.textContent="Use the pad to position the guide.",a.value=n,t.reset(),_()),s.oninput=y,a.onchange=_,Dt("bendAxis").onclick=()=>{try{v(!x)}catch(S){r(S.message)}},Dt("undoRail").onclick=()=>{f.pop(),y()},Dt("cancelGuide").onclick=()=>T(!1),Dt("doneGuide").onclick=()=>T(!0),Dt("editor").classList.add("building"),Dt("builder").hidden=Dt("guideActions").hidden=!1,{solid:u,isLoft:c,isBend:l,cancel:()=>T(!1),placement(){return!u||!h?null:{center:fh(),preview:dh,commit:S=>{h.matrix=new De().fromArray(h.matrix).premultiply(S).toArray(),y()}}},trace(S){if(S.length<3){r("Trace a longer arc.");return}g=S,y()},add(S){for(let A of S)if(!f.includes(A)){if(f.length>=32){r("A loft can use up to 32 rails.");break}f.push(A)}y()}}}var Re=n=>document.getElementById(n),cp=(n,e,t)=>Math.max(e,Math.min(t,n)),lT={Front:[0,0],Back:[Math.PI,0],Left:[-Math.PI/2,0],Right:[Math.PI/2,0],Top:[0,Math.PI/2-1e-4],Bottom:[0,-Math.PI/2+1e-4]},Th=n=>cp(Vo(n),10,500);function My({state:n,store:e,save:t,toast:i,prepare:r}){let s=Re("cameraPanel"),o=Re("shotList"),a=Re("timeline"),l=-1,c=0,u="Orbit",f=!1,h=!1,p=0,g=1,x=0,m=new Set,d=new WeakMap,y=()=>n().doc?.shots||[],_=()=>!s.hidden;function v(){if(!_())return;let{yaw:V,pitch:ee,d:de,flat:ye,pin:le}=ue,H=Math.round(Th(ue));Re("perspective").classList.toggle("on",!ye),Re("ortho").classList.toggle("on",ye),Re("focalSlider").value=H,document.activeElement!==Re("focalNumber")&&(Re("focalNumber").value=H);for(let ge of Re("lenses").children)ge.classList.toggle("on",!ye&&+ge.textContent===H);for(let ge of Re("cameraTools").children)ge.classList.toggle("on",!f&&u===ge.textContent);Re("pinCam").textContent=f?"Cancel":le?"Unpin":"Pick pivot",Re("pinCam").classList.toggle("on",f||!!le),Re("pinHint").textContent=f?"Tap a stroke or floor point on the canvas.":le?"Orbit is pinned. Hide the marker with Pivot below.":"Hold one finger on a stroke or the floor to pin the orbit center.";let $=Re("camStats");$.hidden=!Re("showStats").checked;let se=ge=>Math.round(ge*180/Math.PI);$.textContent="XYZ  "+ci().position.toArray().map(ge=>ge.toFixed(2)).join("  ")+`
Yaw `+se(V)+"\xB0   Pitch "+se(ee)+`\xB0
Distance `+de.toFixed(2)+"   "+(ye?"Ortho":H+" mm")}lh(v);function T(V=!1){h&&(h=!1,cancelAnimationFrame(p),Re("playShots").textContent="Play",V&&t())}function S(){_()&&(T(!0),f=!1,x++,s.hidden=Re("thirds").hidden=Re("camStats").hidden=!0,Re("editor").classList.remove("cameraMode"),o.replaceChildren(),m.clear())}function A(V){T(!0),f=!1,Re("navTab").classList.toggle("on",!V),Re("shotTab").classList.toggle("on",V),Re("navigation").hidden=V,Re("shots").hidden=!V,V?k():x++,v()}Re("openCamera").onclick=()=>{d=new WeakMap,r(),s.hidden=!1,Re("editor").classList.add("cameraMode"),Re("thirds").hidden=!Re("showThirds").checked,A(!1)},Re("closeCamera").onclick=S,Re("navTab").onclick=()=>A(!1),Re("shotTab").onclick=()=>A(!0),Re("showPivot").onchange=Gn,Re("showThirds").onchange=()=>{Re("thirds").hidden=!Re("showThirds").checked},Re("showStats").onchange=v;function M(){T(),ol(n().name==="Cloud Racer"),t()}function w(V){T(),ue.focal=cp(Math.round(V),10,500),ue.flat=!1,Gn()}function b(V=!ue.flat){T(),ue.flat=V,Gn(),t()}Re("perspective").onclick=()=>b(!1),Re("ortho").onclick=()=>b(!0),Re("focalSlider").oninput=V=>w(+V.target.value),Re("focalSlider").onchange=t,Re("focalNumber").onchange=V=>{w(+V.target.value),V.target.value=ue.focal,t()},Re("focalNumber").onkeydown=V=>{V.key==="Enter"&&V.target.blur()};for(let V of Re("lenses").children)V.onclick=()=>{w(+V.textContent),t()};for(let V of Re("cameraTools").children)V.onclick=()=>{u=V.textContent,f=!1,v()};for(let V of Re("cardinal").children)V.onclick=()=>{let[ee,de]=lT[V.textContent];Object.assign(ue,{yaw:ee,pitch:de,flat:!0}),ue.pin&&ue.target.fromArray(ue.pin),Gn(),t()};Re("resetCam").onclick=M,Re("frameInk").onclick=()=>{let{ink:V,selected:ee}=n();fx(ee.size?[...ee]:V)?t():i("No visible strokes to frame")};function E(){delete ue.pin,Gn(),t(),i("Pivot released")}Re("pinCam").onclick=()=>{if(ue.pin)return E();f=!f,v()};function C(V,ee){let de=hx(n().ink,V,ee),ye=f;f=!1,de?(ue.pin=de.toArray(),ue.target.copy(de),Gn(),t(),i("Pivot pinned")):ye?(v(),i("No ink or floor here")):ue.pin?E():(M(),i("View reset"))}function R(){return m.size?[...m].sort((V,ee)=>V-ee):l<0?[]:[l]}function I(){let V=y().length,ee=R();for(let[de,ye]of[...o.children].entries())ye.classList.toggle("activeShot",de===l),ye.firstChild.checked=m.has(de);Re("shotUp").disabled=!ee.length||ee[0]===0,Re("shotDown").disabled=!ee.length||ee.at(-1)===V-1,Re("renameShot").disabled=ee.length!==1,Re("deleteShot").disabled=!ee.length,Re("updateShot").disabled=l<0||m.size>0,Re("addShot").disabled=V>=64,Re("playShots").disabled=a.disabled=V<2,Re("prevShot").disabled=c<=0,Re("nextShot").disabled=c>=V-1,a.max=Math.max(1,V-1),a.value=c}function D(V){T(),y()[V]&&(m.clear(),l=V,c=V,Rs(y()[V].camera),I(),t(),o.children[V]?.scrollIntoView({block:"nearest"}))}function U(V){T(!0),m.delete(V)||m.add(V),I()}async function k(){let V=++x,ee=y(),de=n().doc;o.replaceChildren(),ee.length||(o.textContent="Frame the drawing, then save your first view.");for(let[le,H]of ee.entries()){let $=document.createElement("div"),se=document.createElement("input"),ge=document.createElement("button"),Q=new Image,oe=document.createElement("span"),Me=document.createElement("small");se.type="checkbox",se.setAttribute("aria-label","Mark "+H.name),se.onchange=()=>U(le);let B=d.get(H.camera);B&&(Q.src=B),Q.alt="",oe.textContent=H.name,Me.textContent=H.camera.flat?"Ortho":Math.round(Th(H.camera))+" mm",ge.append(Q,oe,Me),ge.title=H.name,ge.setAttribute("aria-label","Recall "+H.name);let We,Pe;ge.onpointerdown=()=>{Pe=!1,We=setTimeout(()=>{Pe=!0,U(le)},480)},ge.oncontextmenu=Ie=>Ie.preventDefault(),ge.onpointercancel=ge.onpointerup=ge.onpointerleave=()=>clearTimeout(We),ge.onclick=()=>{Pe||(m.size?U(le):D(le)),Pe=!1},$.append(se,ge),o.append($)}I(),o.children[l]?.scrollIntoView({block:"nearest"});let ye=innerWidth/innerHeight;for(let[le,H]of ee.entries())if(!d.has(H.camera)){if(await new Promise(requestAnimationFrame),V!==x)return;try{let $=await uh({...de,camera:H.camera},Math.round(160*Math.min(1,ye)),Math.round(160/Math.max(1,ye)));if(V!==x)return;d.set(H.camera,$),o.children[le].querySelector("img").src=$}catch{V===x&&(o.children[le].querySelector("img").alt="View")}}}function O(V,ee){T(),m.clear(),l=ee,c=Math.max(0,ee),e(V),k()}Re("addShot").onclick=()=>{let V=y().slice(),ee=l<0?V.length:l+1,de=1;for(;V.some(ye=>ye.name==="View "+de);)de++;V.splice(ee,0,{name:"View "+de,camera:Fi()}),O(V,ee)},Re("updateShot").onclick=()=>{let V=y().slice();confirm("Replace the camera in "+V[l].name+"?")&&(V[l]={...V[l],camera:Fi()},O(V,l))},Re("renameShot").onclick=()=>{let V=R()[0],ee=y().slice(),de=prompt("View name",ee[V].name)?.trim().slice(0,64);de&&(ee[V]={...ee[V],name:de},O(ee,l))},Re("deleteShot").onclick=()=>{let V=R();if(!confirm("Delete "+V.length+" saved view(s)?"))return;let ee=y(),de=ee.filter((ye,le)=>!V.includes(le));O(de,de.indexOf(ee[l]))};function q(V){let ee=y().slice(),de=ee[l],ye=R(),le=m.size;for(let H of V>0?ye.reverse():ye)ee.splice(H+V,0,ee.splice(H,1)[0]);if(O(ee,ee.indexOf(de)),le){for(let H of ye)m.add(H+V);I()}}Re("shotUp").onclick=()=>q(-1),Re("shotDown").onclick=()=>q(1),Re("prevShot").onclick=()=>D(Math.ceil(c)-1),Re("nextShot").onclick=()=>D(Math.floor(c)+1);function j(V){let ee=y(),de=Math.floor(V),ye=ee[de].camera,le=ee[de+1]?.camera,H=V-de,$=H*H*(3-2*H),se=(ge,Q)=>ge+(Q-ge)*$;if(c=V,!le||H===0)Rs(ye);else{let ge=le.yaw-ye.yaw;Rs({yaw:ye.yaw+Math.atan2(Math.sin(ge),Math.cos(ge))*$,pitch:se(ye.pitch,le.pitch),d:Math.exp(se(Math.log(ye.d),Math.log(le.d))),target:ye.target.map((Q,oe)=>se(Q,le.target[oe])),focal:se(Th(ye),Th(le)),flat:$<.5?ye.flat:le.flat})}l=Math.round(c),I()}return a.oninput=()=>{T(),j(+a.value)},a.onchange=t,Re("playShots").onclick=()=>{if(h)return T(!0);m.clear();let V=y().length-1;c>=V&&j(0),h=!0,g=1,Re("playShots").textContent="Pause";let ee=performance.now();function de(ye){if(!h)return;let le=cp(ye-ee,0,100);ee=ye;let H=c+g*le*Number(Re("shotSpeed").value)/1800;if(H>=V||H<0){let $=Re("repeatShots").value;if($==="Once"){j(H<0?0:V),T(!0);return}$==="Swing"?(g*=-1,H=H>=V?2*V-H:-H):(g=1,H=H>=V?H-V:0)}j(H),p=requestAnimationFrame(de)}p=requestAnimationFrame(de)},{open:_,close:S,reset:M,lens:w,projection:b,pin:C,pause:T,resetProject(){S(),c=0,l=-1,u="Orbit"},get mode(){return f?"Pivot":u},get picking(){return f}}}var gl,tr,Se=null,te=n=>document.getElementById(n),ki=te("stage"),di=te("menu"),Nt="pen",Wo=!1,Qi,ie,$r=[],Xo=[],by,_n,fp=0,ve=null,Ut=new Map,ot=null,ji=null,Ey=0,xt=new Set,pp="color",ml=()=>Nt==="drop"||Nt==="pixel"||Nt==="inject",Ln=ty({sampleColor(n,e){pp=e,Qt.close(),Bt.hide(),Et(n),Ce(n==="pixel"?"Drag to sample a visible pixel \xB7 Lift to use":"Sample active group ink or a reference board \xB7 Lift to use",0)},pen:()=>Et("pen"),toast:Ce,persist(n,e){ie={...ie,activeBrush:n,presets:e},ni()}}),br=()=>Nt==="select"||Nt==="subtract",an=[],ln=()=>ie?.models?.find(n=>n.mode==="trace")||ie?.images?.find(n=>n.mode==="trace"),dp=n=>n.map(e=>e.mode==="trace"?{...e,mode:"view"}:e),Cy=Xx(Zr,n=>{Nt==="drop"||Nt==="pixel"?Ln.sampled(n,pp):Ln.color(n)},Ce,()=>Nt==="drop"||Nt==="pixel"),mp=Kx({state:()=>({doc:ie,item:tr}),toast:Ce,store(n,e){ie={...ie,environment:n},e&&ni()}}),Qt=ey({environment:mp,modelAction:_p,startLighten:gp,imageAction:Zr,state:()=>({doc:ie,selected:xt}),toast:Ce,edit:Ft,activate(n){ie={...ie,...n},Vi(),ni()},pick(n){Et("select"),Sr(new Set(n))},editGuide:Rh,saveGuide:bp,useGuide:n=>{if(!Se){if(ln())return _l();Ft({guide:n}),Et("pen")}},hideBrush:()=>Ln.hide()}),Bt=Jx(Ce,()=>{Qt.close(),Ln.hide()},px),Mn=My({state:()=>({doc:ie,name:Qi,ink:an,selected:xt}),save:ni,toast:Ce,store(n){ie={...ie,shots:n},ni()},prepare(){Qt.close(),Bt.hide(),Ln.hide(),pi.hidden=!0,Ce("")}});for(let n of["openStage","brushes","color","size","alpha","presetTab"])te(n).addEventListener("click",Bt.hide);te("reflect").onclick=()=>{let n=Qd(xt,Bt.mask);if(!n.length)return Ce("Selection lies on the mirror plane");Ft({strokes:ie.strokes.concat(n)},new Set(n))};var Ry=()=>ve?.tool==="guide",qo=Op(Ce,Ry,()=>{ot=ji=Mr=null;for(let n of Ut.keys())n!==ve?.id&&Ut.delete(n)}),zi=vy({placement:()=>Se?.placement?.(),begin:()=>!ve&&!ot&&br()?Se?.liquid?Se.selection():xt:null,finish:n=>Se?.liquid?Se.transformed(n):Ft({strokes:ie.strokes.map(e=>n.get(e)||e)},new Set(n.values()))});function yl(n=xt){let e=br();te("selection").hidden=!e,te("guideTools").hidden=Nt!=="guide"&&(Nt!=="pen"||!!ie?.guide||!!ln()),te("select").classList.toggle("minus",Nt==="subtract"),te("bend").disabled=!ie?.guide,te("surface").hidden=e,te("close").hidden=e||!ie?.guide&&!ln(),te("polarity").textContent=Nt==="subtract"?"Deselect":"Select",te("select").classList.toggle("on",e),te("editor").classList.toggle("selecting",e);for(let t of["clearPick","duplicate","removePick","reflect","liquify","restyle"])te(t).disabled=!n.size;zi.show(e?n.size:0,e&&!ve?n:null)}function Sr(n){xt=n,Qt.refresh(),$t(an,xt),yl()}function gp(n){if(!(Se||ve||ot)){if(!an.some(e=>!n||n.has(e.group)))return Ce("Choose a visible group with ink");Qt.close(),Bt.hide(),Ln.hide(),Et("pen"),Ce(""),Se=xx({doc:ie,ink:an,ids:n,toast:Ce,saveCopy:_n?async e=>{let t={...ie,strokes:e,camera:Fi()};return{info:await _h(_n,Qi+" \xB7 Light",t,tr.folder),data:t}}:null,exit(e){if(Se=null,e?.saved){let{info:t,data:i}=e.saved;vl(t,i),Ce("Opened copy \xB7 "+t.name)}else e?.strokes?(Ft(e),Ce("Lightened \xB7 Undo to restore")):Vi()}})}}te("restyle").onclick=()=>{!xt.size||Se||ve||ot||(Qt.close(),Bt.hide(),Ln.hide(),Ce(""),Se=vx({selected:xt,ink:an,presets:ie.presets,exit(n,e){Se=null,n.size?(Ft({strokes:ie.strokes.map(t=>n.get(t)||t)},e),Ce("Style applied \xB7 Tap Clear to see true colors")):Sr(e)}}))};te("liquify").onclick=()=>{if(!xt.size||Se||ve||ot)return;Qt.close(),Bt.hide(),Ce("");let n=ie.strokes.reduce((e,t)=>e+t.p.length/4,0);Se=Mx({selected:xt,ink:an,total:n,controls:zi,exit(e,t){Se=null,t&&(xt=new Set,Et("pen")),e?Ft({strokes:ie.strokes.map(i=>e.get(i)||i)}):Vi()}})};te("pickAll").onclick=()=>Sr(new Set(an));te("clearPick").onclick=()=>Sr(new Set);te("duplicate").onclick=()=>{if(!xt.size)return;let n=ie.strokes.filter(e=>xt.has(e)).map(e=>({...e,p:e.p.slice()}));Ft({strokes:ie.strokes.concat(n)},new Set(n)),Ce(n.length+" copied in place \xB7 Drag Move to separate",2e3)};te("removePick").onclick=()=>{xt.size&&Ft({strokes:ie.strokes.filter(n=>!xt.has(n))})};function Ce(n,e=2400){clearTimeout(by),te("toast").hidden=!n,te("toast").textContent=n,e&&(by=setTimeout(()=>Ce("",0),e))}async function ni(){let n=++fp;if(te("saved").textContent="Saving\u2026",!_n)return te("saved").textContent="Session only",!1;try{return await ry(_n,tr,{...ie,camera:Fi()}),n===fp&&(te("saved").textContent="Saved locally"),!0}catch(e){return te("saved").textContent="Save failed",Ce(e.message+" Export a backup.",5e3),!1}}function Vi(){if(an=Ss(ie),xt.size){let n=new Set(an);xt=new Set([...xt].filter(e=>n.has(e)))}Qt.refresh(),$t(an,xt),ui(ln()?null:ie.guide),rl(ie.models),il(ie.images),Cy(ie.images),te("surface").lastChild.textContent=ln()?.mesh?"Tracing model":ln()?"Tracing image":ie.guide?ie.guide.kind+" guide":"Add guide",te("surface").title=te("surface").lastChild.textContent+" \xB7 Guide options",te("clipboard").classList.toggle("on",!!ie.images?.some(n=>n.mode==="board")),te("close").hidden=!ie.guide,te("undo").disabled=!$r.length,te("redo").disabled=!Xo.length,yl()}function Ft(n,e=new Set){$r.push({doc:ie,selected:xt}),$r.length>60&&$r.shift(),xt=e,Xo=[],ie={...ie,...n},Vi(),ni()}function Iy(n,e){if(!n.length||ve||Se)return;e.push({doc:ie,selected:xt}),Qt.clear();let t=n.pop(),i=ie.shots,r=ie.environment;ie=ie.activeBrush?{...t.doc,activeBrush:ie.activeBrush,...ie.presets?{presets:ie.presets}:{}}:t.doc,i&&(ie={...ie,shots:i}),r&&(ie={...ie,environment:r}),xt=br()?t.selected:new Set,Vi(),ni()}async function Sy(n){let[e,t]=await Promise.all([Yr(_n,"library",n),Yr(_n,"docs",n)]);if(!e||!t)throw Error("Project unavailable. Refresh the library.");vl(e,t)}function vl(n,e){Mn.resetProject(),Mr=ji=null,Ml(),fp++,xt=new Set,tr=n,Qi=n.name,$r=[],Xo=[],Qt.close(),Bt.reset(),ie=H0(e),Ln.init(e),te("library").hidden=!0,te("editor").hidden=!1,qo.enter(),sl(e.environment),Rs(e.camera),te("name").textContent=Qi,Et("pen"),Vi(),te("saved").textContent=_n?"Saved locally":"Session only",_n&&localStorage.setItem("arcline-active",Qi),Ce(Qi==="Cloud Racer"?"Drag to orbit \xB7 Pinch to zoom":"Draw with your pen \xB7 One finger orbits",3e3)}async function Py(){!_n||ve||await ni()&&(Qt.close(),an=[],ie=null,Qi=null,$r=[],Xo=[],xt=new Set,sl(),$t([]),ui(null),il(),rl(),Cy(),gl.show(),qo.leave())}te("backHome").onclick=Py;function Ds(n,e){let t=(typeof n=="string"?te(n):n).getBoundingClientRect();di.replaceChildren();for(let[i,r]of e){let s=document.createElement("button");s.textContent=i,s.classList.toggle("danger",i==="Delete"),s.onclick=()=>{di.hidden=!0,r()},di.append(s)}di.hidden=!1,di.style.left=Math.max(6,Math.min(innerWidth-di.offsetWidth-6,t.left))+"px",di.style.top=Math.max(4,Math.min(innerHeight-di.offsetHeight-4,t.top<innerHeight/2?t.bottom+10:t.top-di.offsetHeight-10))+"px",di.scrollTop=0}document.addEventListener("pointerdown",n=>{let e=Ry()&&n.target.closest?.("#viewLock");if(zi.busy()||ve&&n.target!==ki&&!e||ot&&n.target.closest?.("#gizmo")){n.preventDefault(),n.stopPropagation();return}di.contains(n.target)||(di.hidden=!0)},!0);function xp(n){n&&(Qt.close(),Ln.hide(),Bt.hide(),Ce("")),te("editor").classList.toggle("clean",n),te("restoreUI").hidden=!n}te("restoreUI").onclick=()=>xp(!1);te("files").onclick=()=>Ds("files",[["Hide interface",()=>xp(!0)],["Drawing assists",()=>te("aids").click()],["Project library",Py],["\uFF0B New sketch",yp],["Lighten",()=>gp()],["Export image",()=>Gx(ie,Qi,Ce)],["Export 3D model",()=>Wx(ie,Qi,Ce)],["Export project",cT],["Import project",()=>te("backup").click()]]);function cT(){try{Mh(Qi,{...ie,camera:Fi()}),Ce("Download requested \xB7 Check Downloads for your .arcline.json file")}catch(n){Ce(n.message,5e3)}}te("backup").onchange=async n=>{let e=n.target.files[0];if(n.target.value="",!!e){if(!_n){Ce("Device storage unavailable. Enable storage to import.",5e3);return}try{let{name:t,data:i}=await fy(e),r=await _h(_n,t,i,gl.folder());vl(r,i),Ce("Imported as "+r.name,3500)}catch(t){Ce(t.message,5e3)}}};async function yp(){try{let n="Sketch "+new Date().toLocaleTimeString("en-GB"),e=Fi();ol();let t={strokes:[],guide:hh("Plane"),camera:Fi()};Rs(e);let i=_n?await _h(_n,n,t,gl.folder()):{name:n};vl(i,t)}catch(n){Ce(n.message,5e3)}}te("add").onclick=yp;te("undo").onclick=()=>Se?.liquid?Se.step(!1):Iy($r,Xo);te("redo").onclick=()=>Se?.liquid?Se.step(!0):Iy(Xo,$r);var pi=te("eraseCursor"),er=te("eraseSize"),Oi=!1;try{let n=Number(localStorage.getItem("arcline-eraser"));n>=2&&n<=160&&(er.value=n)}catch{}function vp(n,e){pi.style.left=n+"px",pi.style.top=e+"px",pi.hidden=!1}function Ch(){let n=Nt==="erase";pi.hidden=!0,pi.style.width=pi.style.height=er.value+"px",pi.classList.toggle("whole",Oi),te("editor").classList.toggle("erasing",n),te("eraseTools").hidden=!n,te("eraseValue").textContent=er.value+" px",te("erase").lastChild.textContent=n&&Oi?"Vacuum":"Erase",te("erase").classList.toggle("whole",n&&Oi),te("eraseTip").textContent=Oi?"Remove entire strokes on contact.":"Cut through the center of a stroke.";for(let e of["partial","vacuum"]){let t=e==="vacuum"===Oi;te(e).classList.toggle("on",t),te(e).setAttribute("aria-pressed",String(t))}}er.oninput=()=>{Ch(),vp(innerWidth/2,innerHeight/2);try{localStorage.setItem("arcline-eraser",er.value)}catch{}};er.onchange=er.onpointerup=er.onblur=()=>{pi.hidden=!0};te("partial").onclick=()=>{Oi=!1,Ch()};te("vacuum").onclick=()=>{Oi=!0,Ch()};ki.onpointerleave=()=>{pi.hidden=!0,Se?.hide?.()};function Et(n){if(n==="guide"&&ln())return _l();if(Qt.clear(),!Se){n!=="pen"&&Ln.hide(),te("inject").classList.toggle("on",n==="inject"),te("color").classList.toggle("on",n==="drop"||n==="pixel"),!["select","subtract"].includes(n)&&xt.size&&Sr(new Set),Nt=n;for(let e of["pen","guide","erase"])te(e).classList.toggle("on",e===n);yl(),n==="erase"?Bt.hide():Oi=!1,Ch(),ki.style.cursor=n==="erase"?"none":ml()?"copy":"crosshair",n==="guide"?Ce("Trace a profile to make a curved sheet",0):Ce("")}}for(let n of["pen","erase","guide"])te(n).onclick=()=>{n==="pen"&&Nt==="pen"?Bt.toggleCorrection():(n==="erase"&&(Oi=Nt==="erase"&&!Oi),Et(n))};te("select").onclick=()=>{Et(Nt==="select"?"subtract":"select"),Ce(Nt==="select"?"Sweep across strokes to add \xB7 Tap Select again to subtract":"Sweep across strokes to remove",1900)};function _l(){Ce("Tap \xD7 to stop tracing before making a guide.")}function Ly(n,e){return F0(n,ue.target,Jt(),e)}function Ah(n,e){let t=e.mode==="trace"?dp(ie.models||[]):(ie.models||[]).slice();t[n]=e,Ft({models:t,...e.mode==="trace"&&ie.images?{images:dp(ie.images)}:{}})}function Dy(n,e){Qt.close(),Bt.hide(),Ln.hide(),Et("pen"),ui(null),Se=Rd(e,n,ie.models||[],zi,rl,Ly,t=>{Se=null,t?(Ah(n,t),Ce("Trace the model with your pen \xB7 Orbit to reach other faces")):Vi()},Ce)}function _p(n,e,t){if(Se||ve||!ie)return;let i=ie.models||[],r=i[e];if(n==="import"){if(i.length>=qu)return Ce("Up to four models per sketch.");te("meshFile").click();return}if(r){if(n==="place")return Dy(e,r);if(n==="preview")return rl(i.map((s,o)=>e===o?{...s,opacity:t}:s));if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Ft({models:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Model name",r.name)?.trim().slice(0,80);s&&Ah(e,{...r,name:s});return}if(n==="opacity")return Ah(e,{...r,opacity:t});Et("pen"),Ah(e,{...r,mode:n}),n==="trace"&&Qt.close()}}te("meshFile").onchange=async n=>{let e=n.target.files[0],t=tr,i=ie?.models,r=i||[];if(n.target.value="",!(!e||!ie))try{Ce("Preparing mesh\u2026",0);let s=await N0(e,Cd-r.reduce((o,a)=>o+a.mesh.faces,0));if(t!==tr||!ie)return;if(Se||ve||r.length>=qu||ie.models!==i)return Ce("Finish the current action and try importing again.");Dy(r.length,{...s,matrix:Ly(s)})}catch(s){Ce(s.message,4500)}};function Mp(n){return B0(n,ci(),ue.target,Jt())}function Eh(n,e){let t=(ie.images||[]).map(i=>i.mode===e.mode&&["trace","board"].includes(e.mode)?{...i,mode:"view"}:i);t[n]=e,Ft({images:t,...e.mode==="trace"&&ie.models?{models:dp(ie.models)}:{}})}function Uy(n,e){Qt.close(),Bt.hide(),Ln.hide(),Et("pen"),ui(null),Se=Rd(e,n,ie.images||[],zi,il,Mp,t=>{Se=null,t?(Eh(n,t),Ce(t.mode==="board"?"Drag the board handle to move \xB7 Pinch to zoom":"Trace inside the blue border \xB7 \xD7 stops tracing")):Vi()})}function Zr(n,e,t){if(Se||ve||!ie)return;let i=ie.images||[],r=i[e];if(n==="import"){if(i.length>=2)return Ce("Two images per sketch \xB7 Remove a reference to add another");te("photoFile").click();return}if(r){if(n==="place"){Uy(e,{...r,mode:"trace",matrix:r.mode==="board"?Mp(r):r.matrix});return}if(n==="preview"){r.mode==="board"?te("boardPhoto").style.opacity=t/100:il(i.map((s,o)=>e===o?{...s,opacity:t}:s));return}if(n==="delete"){confirm("Remove "+r.name+"? Traced strokes will stay.")&&Ft({images:i.filter((s,o)=>e!==o)});return}if(n==="rename"){let s=prompt("Image name",r.name)?.trim().slice(0,80);s&&Eh(e,{...r,name:s});return}if(n==="opacity"){Eh(e,{...r,opacity:t});return}Et("pen"),Eh(e,{...r,mode:n}),(n==="trace"||n==="board")&&Qt.close()}}te("photoFile").onchange=async n=>{let e=n.target.files[0],t=tr;if(n.target.value="",!!e)try{Ce("Preparing reference\u2026",0);let i=await Zu(e);if(!ie||t!==tr)return;let r=ie.images?.length||0;if(Se||ve||r>=2)return Ce("Finish the current action and try importing again.");Uy(r,{...i,matrix:Mp(i)})}catch(i){Ce(i.message,4500)}};function xl(n){if(!(Se||ve)){if(ln())return _l();if(n==="Bend"&&!ie.guide){Ce("Add a guide before bending.");return}if(n==="Loft"&&an.length<2){Ce("Draw at least two strokes before lofting.");return}Bt.hide(),Qt.close(),Et("guide"),Ce("");try{Se=_y(n,{...ie,strokes:an},zi,e=>{Se=null,Et("pen"),e?Ft({guide:n==="Bend"&&ie.guide.opacity!==void 0?{...e,opacity:ie.guide.opacity}:e}):Vi()},Ce)}catch(e){Et("pen"),Vi(),Ce(e.message)}}}var Ny=Ju.map(n=>[n,()=>xl(n)]);function Rh(n=-1){if(Se||ve||ot)return;if(ln())return _l();let e=n<0?ie.guide:ie.surfaces[n];e&&(Qt.close(),Bt.hide(),Ln.hide(),Et("pen"),Se=jx(e,n>=0,zi,t=>{Se=null,!t||t===e?Vi():n<0?Ft({guide:t}):Ft({surfaces:ie.surfaces.map((i,r)=>r===n?t:i)})}))}Qx(()=>!Se&&!ve&&!ot&&!ln()?ie?.guide:null,n=>Ft({guide:n}),bp,Ce);function bp(){if(!ie.guide||Se||ve)return;if(ln())return _l();let n=ie.surfaces||[];if(n.length>=12){Ce("Remove a saved guide first. Each sketch holds 12.");return}Ft({surfaces:[...n,ie.guide],guide:null}),Et("pen"),Ce("Guide saved \xB7 Find it under Add guide")}function uT(){Ds("surface",ie.surfaces.map((n,e)=>[String(e+1)+" \xB7 "+(n.name||n.kind),()=>{Ds("surface",[["Use "+n.kind+" guide",()=>{Ft({guide:n}),Et("pen")}],["Edit saved guide",()=>Rh(e)],["Remove saved guide",()=>{Ft({surfaces:ie.surfaces.filter((t,i)=>i!==e)}),Ce("Removed \xB7 Undo to restore")}]])}]))}te("bend").onclick=()=>xl("Bend");te("loft").onclick=()=>xl("Loft");te("shapes").onclick=()=>Ds("shapes",Ny);te("surface").onclick=()=>ln()?Qt.resources():Ds("surface",[["Import image",()=>Zr("import")],["Import model",()=>_p("import")],...ie.guide?[["Edit guide",()=>Rh()],["Save guide",bp]]:[],...ie.surfaces?.length?[["Saved guides ("+ie.surfaces.length+")",uT]]:[],["View-facing plane",()=>hT("Plane")],["Draw a curved guide",()=>Et("guide")],["Bend",()=>xl("Bend")],["Loft",()=>xl("Loft")],...Ny,["Free ink at view depth",Fy]]);function hT(n){Ft({guide:hh(n)}),Et("pen")}function Fy(){ie.guide&&Ft({guide:null}),Et("pen"),Ce("Free ink \xB7 strokes land at orbit depth")}te("close").onclick=()=>ln()?.mesh?_p("view",ie.models.indexOf(ln())):ln()?Zr("view",ie.images.indexOf(ln())):Fy();te("home").onclick=Mn.reset;te("axis").onclick=()=>{qo.locked||(kd(),ni())};te("grid").onclick=mp.grid;te("grid").classList.add("on");te("projection").onclick=()=>Mn.projection();var fT=Np(()=>{Wo=!Wo,te("finger").classList.toggle("on",Wo),te("finger").setAttribute("aria-pressed",String(Wo)),Ce(Wo?"Finger drawing on":"Finger drawing off")});Fp(Bt.toggleMirror,()=>{te("assistPanel").hidden&&te("aids").click()});te("clipboard").onclick=()=>{let n=ie.images||[],e=n.findIndex(t=>t.mode==="board");if(e>=0)return Zr("hidden",e);if(!n.length)return Zr("import");if(n.length===1)return Zr("board",0);Ds("clipboard",n.map((t,i)=>[t.name,()=>Zr("board",i)]))};te("inject").onclick=()=>{let n=Nt!=="inject";Et(n?"inject":"pen"),n&&Ce("Drag over active group ink to sample its brush",0)};te("info").onclick=()=>te("intro").showModal();te("dismiss").onclick=()=>te("intro").close();function Ml(){jr(),zi.cancel(),Se?.abort?.(),pi.hidden=!0,ve=null,ot=null,Ut.clear(),Se?.liquid||Ji([]),ie&&!Se&&($t(an,xt),yl())}function Sp(n){let e=n.clientX,t=n.clientY,i=ve;if(i.liquid){Se.move(e,t);return}if(i.frame){if(i.tool==="pixel"){let o=i.frame.getContext("2d").getImageData(e,t,1,1).data;i.source={color:"#"+Array.from(o.slice(0,3),a=>a.toString(16).padStart(2,"0")).join("")}}else i.source=i.inject(e,t);let s=i.source?.stroke?.brush;Al(e,t,i.frame,e,t,i.source?.color,i.source?i.tool==="inject"&&s?s.profile+" \xB7 "+s.width+" px \xB7 "+s.opacity+"% \xB7 "+s.pressure+" pressure \xB7 "+s.material:i.tool==="pixel"?"Canvas pixel":i.tool==="inject"?"Round \xB7 Legacy ink":"Ink color":"Active group only");return}if(i.rails){let s=i.prev||{x:e,y:t},o=Math.max(1,Math.ceil(Math.hypot(e-s.x,t-s.y)/6));for(let a=1;a<=o;a++){let l=i.rails(s.x+(e-s.x)*a/o,s.y+(t-s.y)*a/o);l&&i.hits.add(l)}i.prev={x:e,y:t};return}if(i.pick){i.hold&&Math.hypot(e-i.hold.x,t-i.hold.y)>8&&(i.hold=null);let s=i.prev?Math.max(1,Math.ceil(Math.hypot(e-i.prev.x,t-i.prev.y)/6)):1;for(let o=1;o<=s;o++){let a=i.pick(e+((i.prev?.x??e)-e)*(1-o/s),t+((i.prev?.y??t)-t)*(1-o/s));a&&i.working.has(a)!==(i.tool==="select")&&(i.tool==="select"?i.working.add(a):i.working.delete(a),i.dirty=!0)}i.prev={x:e,y:t};return}if(i.erase){vp(e,t),i.erase.sweep(e,t)&&(i.dirty=!0);return}let r={x:e,y:t,pressure:n.pointerType==="pen"?n.pressure:0};Bt.correct&&($x(i,r,s=>{ve===i&&(Ce(s==="Circle"?"Drag for radius":s==="Line"?"Move the endpoint":"Drag to bend the arc"),Tp())}),i.lock)||(i.filtered=yh(i.filtered,i.raw,r,Bt.smooth),i.raw=r,wp(i,i.filtered))}function wp(n,e){if(n.tool==="pen"&&ln()?.mesh){let t=n.screen;if(n.screen=e,t){let i=Math.ceil(Math.hypot(e.x-t.x,e.y-t.y)/2);for(let r=1;r<i;r++){let s=r/i;up(n,{x:t.x+(e.x-t.x)*s,y:t.y+(e.y-t.y)*s,pressure:t.pressure+(e.pressure-t.pressure)*s},!0)}}up(n,e,!0)}else up(n,e,!1)}function up(n,{x:e,y:t,pressure:i},r){let s=n.tool==="guide"?nl(e,t):ll(e,t);if(!s){n.last=null;return}let o=Jt();n.last&&n.last.distanceTo(s)<o*(n.tool==="guide"?4:1.15)||((!n.last||n.tool!=="guide"&&n.last.distanceTo(s)>o*(r?10:100))&&(n.part=n.tool==="guide"?{color:"#1595bf",p:[]}:Qu(Ln.get(),ci().getWorldDirection(s.clone()).negate().toArray()),n.lines.push(n.part)),n.last=s,n.tool==="guide"?n.part.p.push(...s.toArray(),o*1.5):eh(n.part,s.toArray(),o,i))}function By(n){let e=Zx(n.path,n.lock,n.tip);if(!e)return;let t={tool:n.tool,lines:[]};for(let i of e)wp(t,i);return t.lines}function Oy(n){return Bt.mask?n.concat(Qd(n,Bt.mask)):n}var hp=!1;function Tp(){hp||(hp=!0,requestAnimationFrame(()=>{hp=!1,dT()}))}function dT(){if(ve){if(ve.liquid){Se.preview();return}if(ve.pick){ve.dirty&&(tx(an,ve.working),yl(ve.working),ve.dirty=!1);return}if(ve.erase)ve.dirty&&($t(ve.erase.result(an)),ve.dirty=!1);else{let n=(ve.lock?By(ve):ve.lines).filter(e=>e.p.length>=8);Ji(ve.tool==="pen"?Oy(n):n)}}}function pT(){let n=ve;if(ve=null,n.liquid){Se.finish();return}if(Ji([]),clearTimeout(n.timer),n.raw&&Bt.smooth&&!n.lock&&wp(n,n.raw),n.path&&(n.lines=By(n)??n.lines),n.frame){jr(),n.source?n.tool==="inject"?Ln.sample(n.source.stroke):Ln.sampled(n.source.color,pp):Ce("No ink here \xB7 Try another stroke in the active group");return}if(n.rails){Se.add(n.hits);return}if(n.pick){Sr(n.working);return}if(n.erase){pi.hidden=!0,n.erase.changed&&Ft({strokes:n.erase.result(ie.strokes)});return}if(n.tool==="guide"){let e=n.lines[0]?.p||[],t=[];for(let s=0;s<e.length;s+=4)t.push(e.slice(s,s+3));if(Se?.isBend){Se.trace(t);return}if(t.length<2){Ce("Trace a longer profile");return}Ft({guide:hh("Curve",t)}),Et("pen");let i=t[0],r=t.at(-1);if(qo.locked){Ce("Guide ready \xB7 Unlock the camera to orbit the sheet");return}zd(-105,Math.abs(i[1]-r[1])<.45?85:35),ni(),Ce("Guide ready \xB7 Draw on the blue sheet");return}if(!n.lines.length){Ce(ln()?.mesh?"Draw on a model face":ln()?"Trace inside the image border":"Outside the guide \xB7 Draw on the blue area");return}for(let{p:e,flow:t,tone:i}of n.lines)e.length===4&&(e.push(e[0]+e[3]*.1,e[1],e[2],e[3]),t&&t.push(t[0]),i&&i.push(i[0]));for(let e of n.lines)e.group=ie.activeGroup;Ft({strokes:ie.strokes.concat(Oy(n.lines))})}function ky(){let[n,e]=Ut.values();return{x:(n.x+e.x)/2,y:(n.y+e.y)/2,len:Math.max(1,Math.hypot(n.x-e.x,n.y-e.y))}}var Mr=null,wy;function zy(){let n=0,e=0;for(let t of Ut.values())n+=t.x,e+=t.y;return{x:n/Ut.size,y:e/Ut.size}}function Ty(n,e,t,i){let r=ot={x:n,y:e,id:t,tx:n,ty:e,lens:Vo(),mode:Mn.open()?Mn.mode:"Orbit",start:i?performance.now():void 0};i&&!Se&&r.mode==="Orbit"&&setTimeout(()=>{ot!==r||r.moved||Ut.size!==1||(r.held=!0,ji=null,Mn.pin(n,e))},520)}ki.oncontextmenu=n=>n.preventDefault();ki.onpointerdown=n=>{let e=n.clientX,t=n.clientY,i=n.pointerId;if(!ve&&!ot&&mp.sample(e,t))return;let r=Wo||n.pointerType==="touch"&&fT();if(!(qo.locked&&(Se?.solid||Se?.styling||n.pointerType==="touch"&&(Ut.size||!r&&!ml())||n.pointerType==="mouse"&&(n.button!==0||n.shiftKey)))){if(Mn.pause(!0),ki.setPointerCapture(i),n.pointerType==="touch"){if(ve?.type==="pen"||performance.now()<Ey)return;if(pi.hidden=!0,Se?.hide?.(),Ut.set(i,{x:e,y:t}),Ut.size>=2){ve?.type==="touch"&&(jr(),ve.liquid?Se.abort():(Ji([]),Se||Sr(xt)),ve=null),ot?.blocked||ot?.triple?ot={blocked:!0}:Ut.size===3&&!Se?ot={triple:!0,start:performance.now(),...zy(),lens:Vo()}:ot=Ut.size===2?{pair:ky()}:{blocked:!0},ji=null;return}if(!r&&!ml()||Se?.solid||Se?.styling||Mn.open())return Ty(e,t,i,!0)}else if(n.pointerType==="pen")(ve||ot)&&Ml(),Ut.clear();else if(n.button!==0||n.shiftKey){ot={x:e,y:t,id:i,pan:n.button===1};return}if(!ve){if(Mn.open()||Se?.styling)return Ty(e,t,i,!1);if(Se?.solid){ot={x:e,y:t,id:i};return}if(Se?.liquid){ve={type:n.pointerType,id:i,liquid:!0},Se.begin(e,t);return}if(ve={type:n.pointerType,id:i,tool:!Se&&n.button===5?"erase":Nt,lines:[]},ve.tool==="erase"&&(ve.erase=dx(an,+er.value/2,Oi)),ve.tool==="pen"&&!qr(ie,ie.groups.find(s=>s.id===ie.activeGroup))){ve=null,Ce("Active group hidden \xB7 Show it in Stage before drawing");return}if(ml()&&ve.tool===Nt&&(ve.frame=ix(),Nt!=="pixel"&&(ve.inject=cl(an.filter(s=>s.group===ie.activeGroup),!0,"sample"))),Se?.isLoft&&(ve.rails=cl(an,!0),ve.hits=new Set),br()&&ve.tool!=="erase"&&(ve.pick=cl(an),ve.working=new Set(xt),Nt==="select"&&ie.guide&&!ln()&&ll(e,t))){let s=ve;s.hold={x:e,y:t},setTimeout(()=>{ve!==s||!s.hold||(ve=null,Ut.delete(i),Sr(xt),Rh())},520)}Sp(n),Tp()}}};ki.onpointermove=n=>{let e=n.pointerId,t=n.clientX,i=n.clientY;if(!ve&&!ot&&Se?.liquid&&n.pointerType!=="touch"&&Se.cursorAt(t,i),!Mn.open()&&!ve&&!ot&&Nt==="erase"&&n.pointerType!=="touch"&&vp(t,i),ve?.id===e){Ut.has(e)&&Ut.set(e,{x:t,y:i});let r=n.getCoalescedEvents?.();for(let s of r?.length?r:[n])Sp(s);Tp();return}if(Ut.has(e)){if(Ut.set(e,{x:t,y:i}),ot?.triple&&Ut.size===3){let r=ot,s=zy();Math.hypot(s.x-r.x,s.y-r.y)>8&&(r.moved=!0),r.moved&&(Mn.lens(r.lens*Math.exp((s.y-r.y)*.01)),Mn.open()||Ce(ue.focal+" mm",700));return}if(Ut.size===2&&ot?.pair){let r=ot.pair,s=ky();al(r.x,r.y,s.x,s.y,r.len/s.len),ot.pair=s;return}}if(ot?.id===e){let r=ot;if(r.held||r.mode==="Pivot"||!r.moved&&r.start!==void 0&&Math.hypot(t-r.tx,i-r.ty)<5)return;r.moved=!0,r.pan||r.mode==="Pan"?al(r.x,r.y,t,i,1):r.mode==="Zoom"?al(r.tx,r.ty,r.tx,r.ty,Math.exp((i-r.y)*.01)):r.mode==="Lens"?Mn.lens(r.lens*Math.exp((i-r.ty)*.01)):zd(t-r.x,i-r.y),r.x=t,r.y=i}};ki.onpointerup=n=>{let e=n.pointerId;if(Ut.delete(e)&&(ot?.triple||ot?.blocked)){if(!Ut.size){let t=ot,i=performance.now();ot=null,t.triple&&!t.moved&&i-t.start<350?Mr&&i-Mr.time<450&&Math.hypot(t.x-Mr.x,t.y-Mr.y)<80?(Mn.projection(),Mr=null):Mr={...t,time:i}:(Mr=null,ni())}return}if(ve?.id===e&&(ve.type==="pen"&&(Ey=performance.now()+120),(ve.frame||ve.pick||ve.rails||ve.erase||ve.liquid)&&Sp(n),ve.lock&&(ve.tip={x:n.clientX,y:n.clientY,pressure:ve.tip.pressure}),pT()),ot?.id===e){let t=ot,i=performance.now();t.mode==="Pivot"?Mn.pin(t.tx,t.ty):t.mode==="Orbit"&&!t.moved&&!t.held&&i-t.start<300&&(ji&&i-ji.time<320&&Math.hypot(t.x-ji.x,t.y-ji.y)<30?(kd(),ji=null):ji={x:t.x,y:t.y,time:i}),!t.held&&t.mode!=="Pivot"&&ni(),ot=null}ot?.pair&&Ut.size<2&&(ot=null,ni())};ki.onlostpointercapture=ki.onpointercancel=n=>{(ve?.id===n.pointerId||ot?.id===n.pointerId||Ut.has(n.pointerId))&&Ml()};ki.onwheel=n=>{if(n.preventDefault(),!qo.locked&&!ve&&!zi.busy()){Mn.pause(),al(n.clientX,n.clientY,n.clientX,n.clientY,Math.exp(n.deltaY*.001));let e=tr;clearTimeout(wy),wy=setTimeout(()=>{ie&&tr===e&&ni()},180)}};window.addEventListener("blur",Ml);window.addEventListener("resize",()=>{di.hidden=!0,Ml()});window.onkeydown=n=>{if(Se?.styling){n.key==="Escape"?Se.cancel():(n.metaKey||n.ctrlKey)&&n.key.toLowerCase()==="z"&&n.target.tagName!=="INPUT"&&(n.preventDefault(),Se.step?.(n.shiftKey));return}if(!ie||te("intro").open||te("imageExport").open||te("modelExport").open||ve||n.target.tagName==="INPUT"&&n.target!==er&&!Se?.liquid)return;let e=n.key.toLowerCase();if(Mn.open()){e==="escape"?Mn.close():!te("shots").hidden&&n.target.tagName!=="SELECT"&&["arrowleft","arrowright"].includes(e)&&(n.preventDefault(),te(e==="arrowleft"?"prevShot":"nextShot").click());return}if(zi.busy()){e==="escape"&&zi.cancel();return}if(!Se&&!n.metaKey&&!n.ctrlKey&&!n.altKey&&(e==="u"||e==="escape"&&!te("restoreUI").hidden)){n.preventDefault(),xp(te("restoreUI").hidden);return}if(e==="escape"&&!te("stagePanel").hidden){Qt.close();return}if(e==="escape"&&(!te("studio").hidden||ml())){Ln.hide(),Et("pen");return}if(Se?.liquid){e==="escape"?Se.cancel():(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),Se.step(n.shiftKey)):e==="enter"&&!["BUTTON","SELECT"].includes(n.target.tagName)&&Se.apply();return}if(Se){e==="escape"?Se.cancel():e==="Enter"&&n.target.tagName!=="BUTTON"&&te("doneGuide").click();return}if(e==="escape"&&!te("assistPanel").hidden){Bt.hide();return}if(e==="x"&&n.shiftKey&&!n.ctrlKey&&!n.metaKey){n.preventDefault(),Bt.toggleMirror();return}if(br()&&n.altKey&&n.shiftKey&&e==="d"){n.preventDefault(),Bt.mask&&te("reflect").click();return}if(br()&&e==="escape"){Sr(new Set);return}if(br()&&e==="a"&&(n.ctrlKey||n.metaKey)){n.preventDefault(),te("pickAll").click();return}if(br()&&e==="d"&&n.shiftKey){n.preventDefault(),te("duplicate").click();return}if(br()&&(e==="delete"||e==="backspace")){n.preventDefault(),te("removePick").click();return}if(!n.ctrlKey&&!n.metaKey&&(e==="w"||e==="v")){te("select").click();return}(n.metaKey||n.ctrlKey)&&e==="z"?(n.preventDefault(),te(n.shiftKey?"redo":"undo").click()):!n.ctrlKey&&!n.metaKey&&["p","e","g"].includes(e)&&(e==="e"?te("erase").click():Et(e==="p"?"pen":"guide"))};ol(!0);var Ay={strokes:py(),guide:null,camera:Fi()};try{_n=await ny(Ay,()=>Ce("Close other Arcline tabs to finish the library upgrade.",0)),_n.onversionchange=()=>{_n.close(),Ce("Reload Arcline to update the library.",0)},gl=dy(_n,{open:Sy,start:yp,toast:Ce,popup:Ds,lighten:async n=>{await Sy(n),gp()}}),gl.show()}catch(n){console.error(n),_n=null,vl({name:"Cloud Racer"},Ay),Ce("Storage unavailable \xB7 Session only",0)}var pl=te("offline");pl.textContent="Offline mode unavailable. Use HTTPS in a supported browser.";"serviceWorker"in navigator&&isSecureContext&&(pl.textContent="Preparing offline files\u2026",navigator.serviceWorker.register("./sw.js").then(async n=>{let e=n.installing;e&&e.addEventListener("statechange",()=>{e.state==="redundant"&&!n.active&&(pl.textContent="Offline setup failed. Reopen online and try again.")}),await navigator.serviceWorker.ready,pl.textContent="Ready offline \xB7 Sketches stay on this device. Clearing site data removes them."}).catch(()=>{pl.textContent="Offline setup failed. Reopen online and try again."}));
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
