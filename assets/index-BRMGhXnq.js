import{n as e,r as t,t as n}from"./motion-B-DRy4fd.js";import{C as r,S as i,_ as a,a as o,b as s,c,d as l,f as u,g as d,h as f,i as p,l as m,m as h,n as g,o as _,p as v,r as y,s as b,t as x,u as S,v as C,w,x as T,y as E}from"./three-DFhYQcC0.js";import{A as D,B as O,C as ee,D as k,E as A,F as j,G as M,H as N,I as P,J as F,K as te,L as I,M as L,N as R,O as z,P as B,R as ne,S as re,T as ie,U as ae,V as oe,W as V,_ as H,a as se,b as ce,c as U,d as le,f as ue,g as de,h as fe,i as W,j as pe,k as me,l as he,m as ge,n as G,o as _e,p as ve,q as K,r as ye,s as be,t as xe,u as Se,v as Ce,w as we,x as Te,y as Ee,z as q}from"./aithra-BadRhXqR.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var De=625,Oe=665,ke=300,Ae={x:625,y:380},je=950,Me=295,Ne={x:385,y:665},Pe=285,Fe=-295/(je-Ae.y),Ie=85,Le=(e,t)=>[(e-De)/ke,-(t-Oe)/ke],Re=(e,t,n)=>e+(t-e)*n,ze=e=>Ae.x-Ie+Fe*(e-Ae.y);function Be(e,t,n,r){let i=1-r;return[i*i*e[0]+2*i*r*t[0]+r*r*n[0],i*i*e[1]+2*i*r*t[1]+r*r*n[1]]}function Ve(e,t){let n=[];for(let r=0;r<e;r++){let i=r/(e-1)*2-1,a=.22+Math.abs(i)*.78,o=[];for(let e=0;e<t;e++){let n=e/(t-1)*.995,r=Re(je,Ae.y,n),s=Me*(1-n),c=i*Me*(1-n)**a,l=Math.exp(-(((n-.72)/.1)**2))*.18*Math.sign(i)*(1-Math.abs(i));c+=l*s,c=Math.sign(c)*Math.min(Math.abs(c),s*.985),o.push(Le(Ae.x+c,r))}n.push(o)}return n}function He(e){let t=ze(Ae.y)-Ne.x,n=Math.PI*Pe*.93,r=e*(t+n);if(r<t)return[ze(Ae.y)-r,Ae.y];let i=Math.PI/2+(r-t)/n*Math.PI*.93;return[Ne.x+Math.cos(i)*Pe,Ne.y-Math.sin(i)*Pe]}function Ue(e,t,n,r){let i=[],a=[338,628],o=[322,752];for(let s=0;s<e;s++){let c=(s+.5)/e,l=He(c);if(l[0]>ze(l[1]))continue;if(r){let e=Oe+(c-.5)*178,r=ze(e);i.push(Array.from({length:t},(i,a)=>{let o=a/(t-1),s=Re(l[0],r,o);return Le(n?2*De-s:s,Re(l[1],e,o))}));continue}let u=l[1]<690?a:o,d=(l[1]-u[1])*.16,f=u[1]+d,p=[ze(f)-2,f],m=[Re(u[0],l[0],.42)-25,Re(u[1],l[1],.42)],h=[];for(let e=0;e<t;e++){let[r,i]=Be(l,m,p,e/(t-1));r=Math.min(r,ze(i)-1),n&&(r=2*De-r),h.push(Le(r,i))}i.push(h)}return i}function We({tri:e=46,side:t=62,samples:n=28,radial:r=!1}={}){return{triangle:Ve(e,n),left:Ue(t,n,!1,r),right:Ue(t,n,!0,r)}}function Ge(e){let t=We(e);return[...t.left,...t.triangle,...t.right]}function Ke({stroke:e=`#cfe0ff`,width:t=.9,className:n=``,opts:r}={}){return`<svg class="${n}" viewBox="-185 -100 370 200" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" aria-hidden="true">${Ge(r).map((e,t)=>`<path d="${e.map((e,t)=>`${t?`L`:`M`}${(e[0]*100).toFixed(2)} ${(-e[1]*100).toFixed(2)}`).join(``)}" style="--i:${t}" />`).join(``)}</svg>`}var qe={galaxy:0,logo:1,helix:2,cell:3,orbit:4},Je=`
  attribute vec3 aGalaxy; attribute vec3 aHelix; attribute vec3 aCell; attribute vec3 aOrbit;
  attribute vec3 aInfo; // x: rand por línea, y: t a lo largo de la línea, z: grupo
  uniform float uFrom, uTo, uMix, uTime, uIntro, uVel, uFibers;
  uniform vec3 uMouse;
  varying float vAlpha; varying float vGlow; varying float vT;

  vec3 shape(float s) {
    if (s < 0.5) return aGalaxy;
    if (s < 1.5) return position;
    if (s < 2.5) return aHelix;
    if (s < 3.5) return aCell;
    return aOrbit;
  }

  void main() {
    float r = aInfo.x;
    float d = r * 0.4;
    float m = smoothstep(d, d + 0.6, uMix);
    vec3 a = shape(uFrom);
    vec3 b = shape(uTo);
    vec3 p = mix(a, b, m);
    // turbulencia del tránsito
    float bump = sin(m * 3.14159);
    p += vec3(sin(r * 40.0 + uTime), cos(r * 31.0 + uTime * 0.8), sin(r * 23.0)) * bump * 0.45 * (0.4 + r);
    // respiración sutil
    p += 0.012 * vec3(sin(uTime * 0.7 + r * 20.0 + p.y * 3.0), cos(uTime * 0.6 + r * 17.0 + p.x * 3.0), sin(uTime * 0.5 + r * 9.0));
    // Ondas a lo largo de las fibras con extremos anclados al isotipo.
    float phase = position.x * 3.8 + aInfo.y * 5.0 - uTime * 2.5;
    float bend = uFibers * sin(3.14159 * aInfo.y);
    p.z += .24 * bend * sin(phase);
    p.xy += .024 * bend * vec2(cos(phase), sin(phase));
    // estela de scroll
    p.y += uVel * (aInfo.y - 0.5) * 0.12;

    vec4 world = modelMatrix * vec4(p, 1.0);
    vec2 dm = world.xy - uMouse.xy;
    float dist = length(dm);
    float f = smoothstep(0.95, 0.0, dist) * uMouse.z;
    world.xy += normalize(dm + 0.0001) * f * 0.22;
    vGlow = max(f, uFibers * .9 * pow(.5 + .5 * cos(phase), 5.0));
    vT = aInfo.y;

    float reveal = clamp(uIntro * 1.6 - r * 0.6, 0.0, 1.0);
    vAlpha = smoothstep(aInfo.y - 0.05, aInfo.y + 0.05, reveal);
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`,Ye=`
  uniform float uOpacity; uniform vec3 uColA; uniform vec3 uColB;
  varying float vAlpha; varying float vGlow; varying float vT;
  void main() {
    vec3 c = mix(uColA, uColB, clamp(vGlow * 1.2 + vT * 0.35, 0.0, 1.0));
    float a = vAlpha * uOpacity * (0.5 + 0.5 * vGlow);
    gl_FragColor = vec4(c, a);
  }
`;function Xe(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}function Ze(e){let{triangle:t,left:n,right:r}=We({radial:!0,tri:e===`low`?30:46,side:e===`low`?40:64,samples:e===`low`?18:28}),i=[...n.map(e=>[e,0]),...t.map(e=>[e,1]),...r.map(e=>[e,2])],a=i.length,o=Xe(7),s=[],c=[],l=[],u=[],d=[],f=[];i.forEach(([e,t],n)=>{let r=e.length,i=o(),p=o(),m=n/a,h=(t===1?.12:-.08)+(i-.5)*.06,g=t=>{let o=t/(r-1),s=[e[t][0],e[t][1],h+Math.sin(o*Math.PI)*.05],c=n%3,l=.35+(m*.6+o*.4)*3.4+(p-.5)*.25,u=c*Math.PI*2/3+l*1.15+(i-.5)*.45,d=[Math.cos(u)*l,(p-.5)*.14+Math.sin(u)*l*.28,Math.sin(u)*l*.9],f=n%3,g=Math.floor(n/3)/Math.ceil(a/3),_,v=.7;if(f===0){let e=(g-.5)*4.6,t=e*1.7,n=[Math.cos(t)*v,e,Math.sin(t)*v];_=[n[0]*(1-2*o),e,n[2]*(1-2*o)]}else{let e=(g-.5)*4.6+o*(4.6/Math.ceil(a/3))*1.05,t=e*1.7+(f===2?Math.PI:0),n=v+(i-.5)*.06;_=[Math.cos(t)*n,e,Math.sin(t)*n]}let y=m*Math.PI*2+i*.05,b=.08+o*(Math.PI-.16),x=1.45*(1+.07*Math.sin(3*y)*Math.sin(4*b)),S=[Math.sin(b)*Math.cos(y)*x,Math.cos(b)*x,Math.sin(b)*Math.sin(y)*x],C=n%4,w=[1,2,2.9,3.8][C]+(i-.5)*.08,T=m*Math.PI*2*4+i*.2+o*.35,E=[0,.18,-.12,.08][C],D=[Math.cos(T)*w,Math.sin(T)*w*E,Math.sin(T)*w];return{L:s,G:d,H:_,C:S,O:D,t:o}};for(let e=0;e<r-1;e++)for(let n of[e,e+1]){let e=g(n);s.push(...e.L),c.push(...e.G),l.push(...e.H),u.push(...e.C),d.push(...e.O),f.push(i,e.t,t)}});let p=new y;return p.setAttribute(`position`,new b(s,3)),p.setAttribute(`aGalaxy`,new b(c,3)),p.setAttribute(`aHelix`,new b(l,3)),p.setAttribute(`aCell`,new b(u,3)),p.setAttribute(`aOrbit`,new b(d,3)),p.setAttribute(`aInfo`,new b(f,3)),p.computeBoundingSphere(),p.boundingSphere.radius=10,p}function Qe(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.18,`rgba(201,220,255,.9)`),n.addColorStop(.45,`rgba(61,123,255,.25)`),n.addColorStop(1,`rgba(61,123,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new p(e);return r.colorSpace=a,r}function $e(e,{quality:t=`high`,reduced:n=!1}={}){let a=new x({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`}),o=t===`low`?1.25:1.75;a.setPixelRatio(Math.min(window.devicePixelRatio||1,o)),a.setClearColor(0,0);let l=new C,p=new u(35,1,.1,100);p.position.set(0,0,7.2);let b=new S(new h(40,24),new E({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uTint:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vUv; uniform float uTime; uniform float uTint;
        void main(){
          vec2 p = vUv - .5; p.x *= 1.6;
          float a = exp(-dot(p - vec2(.12*sin(uTime*.05), .05), p - vec2(.12*sin(uTime*.05), .05)) * 7.);
          float b = exp(-dot(p + vec2(.3, .15), p + vec2(.3, .15)) * 10.) * .6;
          vec3 c = vec3(.05,.1,.25) * a + vec3(.02,.05,.16) * b;
          gl_FragColor = vec4(c * (1. + uTint*.5), (a + b) * .9);
        }`}));b.position.z=-12,l.add(b);let D=t===`low`?700:1800,O=new Float32Array(D*3),ee=new Float32Array(D),k=Xe(3);for(let e=0;e<D;e++){let t=8+k()*22,n=k()*Math.PI*2,r=Math.acos(2*k()-1);O[e*3]=Math.sin(r)*Math.cos(n)*t,O[e*3+1]=Math.sin(r)*Math.sin(n)*t*.6,O[e*3+2]=-Math.abs(Math.cos(r)*t)-2,ee[e]=k()}let A=new y;A.setAttribute(`position`,new g(O,3)),A.setAttribute(`aS`,new g(ee,1));let j=new f(A,new E({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:{value:0},uPR:{value:a.getPixelRatio()}},vertexShader:`attribute float aS; uniform float uTime; uniform float uPR; varying float vA;
        void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv;
          gl_PointSize = (1. + aS*2.2) * uPR * (12. / -mv.z);
          vA = .35 + .65 * (.5 + .5*sin(uTime*(.6+aS*1.5) + aS*40.)); }`,fragmentShader:`varying float vA; void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard;
          gl_FragColor = vec4(vec3(.78,.86,1.), smoothstep(.5,0.,d) * vA * .8); }`}));l.add(j);let M=new E({vertexShader:Je,fragmentShader:Ye,transparent:!0,depthWrite:!1,blending:2,uniforms:{uFrom:{value:qe.galaxy},uTo:{value:qe.galaxy},uMix:{value:1},uTime:{value:0},uIntro:{value:0},uVel:{value:0},uFibers:{value:0},uOpacity:{value:.85},uMouse:{value:new w(99,99,0)},uColA:{value:new _(`#6f9dff`)},uColB:{value:new _(`#ffffff`)}}}),N=new m(Ze(t),M),P=new c;P.add(N),l.add(P);let F=new c;l.add(F);let te=Qe(),I=[];function L(e){e.forEach((e,t)=>{let n=new T({map:te,color:new _(e.color||`#c9dcff`),transparent:!0,depthWrite:!1,blending:2,opacity:0}),r=new s(n),i=e.ring,a=[0,.18,-.12,.08][e.ringIndex]||0;r.position.set(Math.cos(e.angle)*i,Math.sin(e.angle)*i*a,Math.sin(e.angle)*i);let o=e.size||.42;r.scale.setScalar(o),r.userData={...e,base:o,index:t},F.add(r),I.push(r)});let t=new s(new T({map:te,color:`#9cc2ff`,transparent:!0,depthWrite:!1,blending:2,opacity:0}));t.scale.setScalar(1.6),t.userData.core=!0,F.add(t)}let R={fibers:0,x:0,y:0,z:0,rx:0,ry:0,s:1,o:.85,uni:0},z={...R},B=qe.galaxy,ne=0,re=1.8,ie=!1;function ae(e,t={}){let r=qe[e]??qe.logo;if(Object.assign(R,t),r===B&&!ie)return;let i=M.uniforms;i.uFrom.value=ie&&i.uMix.value<.5?i.uFrom.value:B,i.uTo.value=r,i.uMix.value=0,B=r,ne=ge.getElapsed(),re=n?.01:t.dur||1.9,ie=!0}let oe=new r(99,99),V=new w(99,99,0),H=0,se=new d,ce=new v(new w(0,0,1),0);window.addEventListener(`pointermove`,e=>{oe.x=e.clientX/window.innerWidth*2-1,oe.y=-(e.clientY/window.innerHeight)*2+1,H=1},{passive:!0}),document.addEventListener(`pointerleave`,()=>H=0);let U=null,le=.0015,ue=0,de=null,fe=()=>{};function W(e){e.addEventListener(`pointerdown`,t=>{U={x:t.clientX,y:t.clientY,moved:0,ry:ue},e.setPointerCapture?.(t.pointerId)}),e.addEventListener(`pointermove`,e=>{if(U){let t=e.clientX-U.x;U.moved=Math.max(U.moved,Math.abs(t)),le=(t-(U.last||0))*.0045,U.last=t,ue=U.ry+t*.006}}),e.addEventListener(`pointerup`,e=>{if(U&&U.moved<6){let t=pe(e);t&&fe(t.userData)}U=null}),e.addEventListener(`pointercancel`,()=>U=null)}function pe(e){let t=new r(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1);return se.setFromCamera(t,p),se.params.Points={threshold:.2},se.intersectObjects(I,!1)[0]?.object||null}function me(e,t,n){let r=e.getWorldPosition(new w).project(p);return{x:(r.x*.5+.5)*t,y:(-r.y*.5+.5)*n,z:r.z,behind:r.z>1}}function he(){let e=window.innerWidth,t=window.innerHeight;a.setSize(e,t,!1),p.aspect=e/t,p.updateProjectionMatrix()}window.addEventListener(`resize`,he),he();let ge=new i,G=!0,_e=0,ve=0;document.addEventListener(`visibilitychange`,()=>G=!document.hidden);let K=(e,t,n)=>e+(t-e)*n;function ye(){if(!G)return;ge.update();let e=Math.min(ge.getDelta(),.05),t=ge.getElapsed(),r=M.uniforms;if(r.uTime.value=n?0:t,j.material.uniforms.uTime.value=t,b.material.uniforms.uTime.value=t,ie){let e=Math.min(1,(t-ne)/re);r.uMix.value=1-(1-e)**3,e>=1&&(ie=!1)}r.uIntro.value=K(r.uIntro.value,ve,n?1:e*.9),r.uVel.value=K(r.uVel.value,_e,.08);let i=1-.002**e;for(let e of Object.keys(R))z[e]=K(z[e],R[e],i*.9);r.uFibers.value=z.fibers;let o=innerWidth<860&&B===qe.logo&&document.body.dataset.route===`home`?Math.min(scrollY/innerHeight,1)*4.54:0;P.position.set(z.x,z.y+o,z.z),P.scale.setScalar(z.s);let s=n?0:oe.y*.06*H,c=n?0:oe.x*.1*H;N.rotation.x=K(N.rotation.x,z.rx+s+z.fibers*.16*Math.cos(t*1.12),.05),N.rotation.y=K(N.rotation.y,z.ry+c+z.fibers*.65*Math.sin(t*1.12)+(B===qe.helix||B===qe.cell?t*.15:0)+(B===qe.galaxy?t*.04:0),.05),r.uOpacity.value=z.o,se.setFromCamera(oe,p),se.ray.intersectPlane(ce,V),V&&r.uMouse.value.set(V.x,V.y,K(r.uMouse.value.z,H&&!n?1:0,.08)),U||(ue+=le,le=K(le,n?0:.0015,.02)),F.rotation.y=ue,N.parent.rotation.y=B===qe.orbit?ue:K(N.parent.rotation.y,0,.05),F.rotation.x=.32,P.rotation.x=B===qe.orbit?.32:K(P.rotation.x,0,.05),F.position.copy(P.position);for(let e of F.children){let n=z.uni*(e.userData.core?.55:1);if(e.material.opacity=K(e.material.opacity,n,.1),!e.userData.core){let n=de===e?1.6:1;e.scale.setScalar(K(e.scale.x,e.userData.base*n*(1+Math.sin(t*2+e.userData.index)*.06),.15))}}a.render(l,p)}return{tick:ye,setState:ae,setNodes:L,bindUniverse:W,intro(){ve=1},setVelocity(e){_e=Math.max(-2,Math.min(2,e))},setHovered(e){de=I.find(t=>t.userData.id===e)||null},onSelect(e){fe=e},projectNodes(){let e=window.innerWidth,t=window.innerHeight;return I.map(n=>({id:n.userData.id,...me(n,e,t),opacity:n.material.opacity}))},nodes:I,renderer:a}}var et={idle:{scale:1,tilt:0,eyeH:1,eyeY:0,glow:.6,curve:0,speed:.1,ropa:.45,rad:1,breath:4.2,amp:.025},listening:{scale:1.04,tilt:-.07,eyeH:1.08,eyeY:.02,glow:.9,curve:0,speed:.18,ropa:.6,rad:.93,breath:3.6,amp:.02},thinking:{scale:1,tilt:0,eyeH:.55,eyeY:.02,glow:.75,curve:0,speed:.65,ropa:.65,rad:.97,breath:2.4,amp:.015},speaking:{scale:1.01,tilt:0,eyeH:1,eyeY:0,glow:.85,curve:0,speed:.25,ropa:.55,rad:1,breath:3,amp:.02},happy:{scale:1.03,tilt:0,eyeH:1,eyeY:.01,glow:1,curve:1,speed:.5,ropa:.85,rad:1.1,breath:3,amp:.02},error:{scale:.98,tilt:.1,eyeH:.85,eyeY:-.01,glow:.4,curve:0,speed:.06,ropa:.3,rad:1,breath:5,amp:.02},sleep:{scale:.98,tilt:0,eyeH:.08,eyeY:-.02,glow:.3,curve:0,speed:.04,ropa:.25,rad:1,breath:6,amp:.02}},tt=`
  varying vec2 vUv;
  uniform float uTime, uEyeH, uEyeCurve, uGlow, uBlink, uPulse, uErr;
  uniform vec2 uGaze;

  float sdTri(vec2 p, float r) {
    const float k = 1.7320508;
    p.x = abs(p.x) - r; p.y = p.y + r / k;
    if (p.x + k * p.y > 0.0) p = vec2(p.x - k * p.y, -k * p.x - p.y) / 2.0;
    p.x -= clamp(p.x, -2.0 * r, 0.0);
    return -length(p) * sign(p.y);
  }
  float sdCapsule(vec2 p, float h, float r) { p.y -= clamp(p.y, -h, h); return length(p) - r; }
  float sdArc(vec2 p, float ra, float rb) {
    // arco superior (sonrisa de ojos ^)
    p.x = abs(p.x);
    vec2 sc = vec2(0.8, 0.6);
    return ((sc.y * p.x > sc.x * p.y) ? length(p - sc * ra) : abs(length(p) - ra)) - rb;
  }

  void main() {
    vec2 p = (vUv - 0.5) * 3.2;
    p.y += 0.1;
    // ondulación orgánica
    p += 0.018 * vec2(sin(p.y * 4.0 + uTime * 1.3), cos(p.x * 3.5 + uTime * 1.1));
    float d = sdTri(p * vec2(0.98, 1.05), 0.55) - 0.33;

    vec3 deep = vec3(0.02, 0.035, 0.08);
    vec3 mid = vec3(0.06, 0.1, 0.22);
    vec3 col = mix(mid, deep, smoothstep(-0.6, 0.0, d + p.y * 0.25));
    float inside = smoothstep(0.012, -0.012, d);
    float rim = exp(-abs(d) * 26.0) * (0.55 + 0.45 * uGlow);
    vec3 rimCol = mix(vec3(0.3, 0.52, 1.0), vec3(0.8, 0.9, 1.0), 0.35);
    rimCol = mix(rimCol, vec3(0.5, 0.55, 0.62), uErr);
    float halo = exp(-max(d, 0.0) * 5.5) * 0.32 * (0.6 + uGlow * 0.6 + uPulse);

    // ojos
    vec2 q = p - vec2(0.0, 0.06) - uGaze * 0.06;
    float h = 0.085 * uEyeH * uBlink;
    float eL = sdCapsule(q - vec2(-0.19, 0.0), h, 0.052);
    float eR = sdCapsule(q - vec2(0.19, 0.0), h, 0.052);
    float aL = sdArc(q - vec2(-0.19, -0.05), 0.085, 0.03);
    float aR = sdArc(q - vec2(0.19, -0.05), 0.085, 0.03);
    float eye = mix(min(eL, eR), min(aL, aR), uEyeCurve);
    float eyeFill = smoothstep(0.008, -0.008, eye);
    float eyeGlow = exp(-max(eye, 0.0) * 32.0) * (0.5 + uGlow * 0.6 + uPulse);

    vec3 c = col * inside;
    c += rimCol * rim;
    c += vec3(0.24, 0.45, 1.0) * halo * (1.0 - inside);
    c += vec3(0.95, 0.97, 1.0) * (eyeFill + eyeGlow * 0.6) * inside;
    float a = max(inside, max(rim, halo));
    gl_FragColor = vec4(c, clamp(a, 0.0, 1.0));
  }
`,nt=`
  attribute vec2 aR; // x: s (0..1 a lo largo), y: lado
  uniform float uTime, uWave;
  varying float vS; varying float vDepth;
  void main() {
    vS = aR.x;
    vec4 mv = modelViewMatrix * vec4(position, 1.0);
    vec4 w = modelMatrix * vec4(position, 1.0);
    vDepth = w.z;
    gl_Position = projectionMatrix * mv;
  }
`,rt=`
  uniform float uTime, uOpacity, uWave, uErr, uPhase;
  varying float vS; varying float vDepth;
  void main() {
    float wave = 0.55 + 0.45 * sin(vS * 6.2831 * 2.0 - uTime * uWave + uPhase);
    vec3 a = mix(vec3(0.3, 0.55, 1.0), vec3(0.56, 0.76, 1.0), wave);
    a = mix(a, vec3(0.49, 0.53, 0.6), uErr);
    float depth = smoothstep(-1.4, 0.6, vDepth);
    gl_FragColor = vec4(a, uOpacity * (0.25 + 0.75 * wave) * (0.35 + 0.65 * depth));
  }
`;function it(e,t=150){let n=[],r=[];for(let i=0;i<t;i++){let a=i/t,o=a*Math.PI*2,s=1.08*(1+.1*Math.sin(2*o+e)+.04*Math.sin(5*o+e*2)),c=new w(Math.cos(o)*s,.16*Math.sin(2*o+e*1.7),Math.sin(o)*s),l=new w(Math.cos(o),0,Math.sin(o)),u=+o+e,d=new w(0,1,0).multiplyScalar(Math.cos(u)).add(l.clone().multiplyScalar(Math.sin(u)*.6)),f=.1+.08*(.5+.5*Math.sin(3*o+e)),p=c.clone().addScaledVector(d,-f),m=c.clone().addScaledVector(d,f);n.push(p.x,p.y,p.z,m.x,m.y,m.z),r.push(a,0,a,1)}let i=new y;return i.setAttribute(`position`,new b(n,3)),i.setAttribute(`aR`,new b(r,2)),i}var at=(e,t,n)=>e+(t-e)*n,ot=class{constructor(e,{size:t=`md`,reduced:n=!1}={}){this.canvas=e,this.reduced=n,this.state=`idle`,this.p={...et.idle},this.target={...et.idle},this.pulse=0,this.hop=0,this.hopV=0,this.blink=1,this.nextBlink=2+Math.random()*3,this.gaze=new r,this.gazeT=new r,this.visible=!0,this.intro=0,this.lastPointer=0;let a=new x({canvas:e,antialias:!0,alpha:!0,premultipliedAlpha:!1});a.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),a.setClearColor(0,0),this.renderer=a,this.scene=new C,this.camera=new u(30,1,.1,50),this.camera.position.set(0,0,6.2),this.root=new c,this.scene.add(this.root),this.bodyMat=new E({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uEyeH:{value:1},uEyeCurve:{value:0},uGlow:{value:.6},uBlink:{value:1},uPulse:{value:0},uErr:{value:0},uGaze:{value:new r}},vertexShader:`varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:tt}),this.body=new S(new h(3.2,3.2),this.bodyMat),this.root.add(this.body);let s=new S(new o(.78,48),new l({colorWrite:!1}));s.position.set(0,-.06,0),s.scale.set(1,.95,1),this.root.add(s),this.body.renderOrder=-2,s.renderOrder=-1,this.ribbons=[],[[.55,0,.35],[-.45,.6,-.55],[1.15,.2,.12]].forEach((e,n)=>{let r=new E({transparent:!0,depthWrite:!1,depthTest:!0,blending:2,uniforms:{uTime:{value:0},uOpacity:{value:.45},uWave:{value:1},uErr:{value:0},uPhase:{value:n*2.1}},vertexShader:nt,fragmentShader:rt}),i=new c;i.rotation.set(e[0],e[1],e[2]);let a=new m(it(n*1.9+.4,t===`sm`?90:170),r);i.add(a),this.root.add(i),this.ribbons.push({pivot:i,lines:a,mat:r,dir:n%2?-1:1})}),this.resize(),this._onResize=()=>this.resize(),window.addEventListener(`resize`,this._onResize),this._onPointer=t=>{let n=e.getBoundingClientRect(),r=n.left+n.width/2,i=n.top+n.height/2;this.gazeT.set(Math.max(-1,Math.min(1,(t.clientX-r)/(window.innerWidth*.4))),Math.max(-1,Math.min(1,-(t.clientY-i)/(window.innerHeight*.4)))),this.lastPointer=performance.now()},window.addEventListener(`pointermove`,this._onPointer,{passive:!0}),this._io=null,`IntersectionObserver`in window&&(this._io=new IntersectionObserver(([e])=>this.visible=e.isIntersecting),this._io.observe(e)),this.clock=new i}destroy(){if(!this.destroyed){this.destroyed=!0,this.visible=!1,clearTimeout(this._back),window.removeEventListener(`resize`,this._onResize),window.removeEventListener(`pointermove`,this._onPointer),this._io?.disconnect(),this._io=null,this.scene?.traverse(e=>{e.geometry?.dispose?.();let t=e.material;Array.isArray(t)?t.forEach(e=>e?.dispose?.()):t?.dispose?.()}),this.scene?.clear?.();try{this.renderer?.dispose(),this.renderer?.forceContextLoss?.()}catch{}this.renderer=null}}resize(){if(this.destroyed||!this.renderer)return;let e=this.canvas.getBoundingClientRect(),t=Math.max(1,e.width),n=Math.max(1,e.height);this.renderer.setSize(t,n,!1),this.camera.aspect=t/n,this.camera.updateProjectionMatrix()}set(e){et[e]&&(e===`happy`&&(this.hopV=this.reduced?0:3.2),this.state=e,this.target={...et[e]},clearTimeout(this._back),e===`happy`&&(this._back=setTimeout(()=>this.set(`idle`),1500)),e===`error`&&(this._back=setTimeout(()=>this.set(`idle`),1600)))}token(){this.pulse=Math.min(.5,this.pulse+.15)}playIntro(){this.intro=.001}tick(){if(this.destroyed)return;this.clock.update();let e=Math.min(this.clock.getDelta(),.05);if(!this.visible)return;let t=this.clock.getElapsed(),n=this.p,r=this.target,i=1-5e-4**e;for(let e in r)n[e]=at(n[e],r[e],i);if(this.nextBlink-=e,this.nextBlink<=0&&this.state!==`thinking`&&(this.blinkT=.14,this.nextBlink=(this.state===`listening`?5:2.8)+Math.random()*3.7,Math.random()<.15&&(this.nextBlink=.32)),this.blinkT>0){this.blinkT-=e;let t=1-Math.abs(this.blinkT/.14-.5)*2;this.blink=1-t*.92}else this.blink=1;this.state===`thinking`?this.gazeT.set(Math.sin(t*3.9)*.6,.5):performance.now()-this.lastPointer>2e3&&this.gazeT.multiplyScalar(.96),this.reduced&&this.gazeT.set(0,0),this.gaze.lerp(this.gazeT,.08);let a=-260*this.hop-14*this.hopV;this.hopV+=a*e*.06,this.hop+=this.hopV*e,this.pulse=Math.max(0,this.pulse-e*1.6);let o=1;if(this.intro>0&&this.intro<1){this.intro=Math.min(1,this.intro+e/.9);let t=this.intro;o=1-(1-t)**3*Math.cos(t*6)*.4}let s=1+Math.sin(t/n.breath*Math.PI*2)*n.amp*+!this.reduced,c=n.scale*s*o*(1+this.pulse*.05);this.root.scale.setScalar(c),this.root.position.y=this.hop*.35+Math.sin(t/6.8*Math.PI*2)*.03,this.root.rotation.z=n.tilt+(this.state===`happy`?Math.sin(t*14)*.03*Math.max(0,this.hopV):0);let l=this.bodyMat.uniforms;l.uTime.value=t,l.uEyeH.value=n.eyeH,l.uEyeCurve.value=n.curve,l.uGlow.value=n.glow,l.uBlink.value=this.blink,l.uPulse.value=this.pulse,l.uErr.value=this.state===`error`?at(l.uErr.value,1,.1):at(l.uErr.value,0,.1),l.uGaze.value.copy(this.gaze),this.ribbons.forEach((r,i)=>{this.reduced||(r.lines.rotation.y+=r.dir*n.speed*Math.PI*2*e*(1+i*.15)),r.lines.scale.setScalar(n.rad*(1+this.pulse*.08)),r.mat.uniforms.uTime.value=t,r.mat.uniforms.uOpacity.value=n.ropa,r.mat.uniforms.uWave.value=this.state===`thinking`?5.7:1.4,r.mat.uniforms.uErr.value=l.uErr.value}),this.renderer.render(this.scene,this.camera)}},J=e=>(e||``).toLowerCase().normalize(`NFD`).replace(/\p{Diacritic}/gu,``).replace(/[^\p{L}\p{N}\s]/gu,` `).replace(/\s+/g,` `).trim(),st=(e,t)=>t.some(t=>e.includes(t));function ct(e){let t=J(e);return V.find(e=>t.includes(J(e.title))||t.includes(J(e.title).split(` `).slice(0,2).join(` `)))||(st(t,[`360`,`regenerativa 360`,`celulas madre`,`muse`,`sueroterapia`,`epigenet`,`peptido`,`longevidad`])?V[0]:st(t,[`belleza`,`proposito`,`hialuronico`,`armonizacion`])?V[1]:st(t,[`toxina`,`botox`,`botulinica`])?V[2]:st(t,[`futuro`,`bioestimulador`,`radiesse`,`sculptra`,`ellanse`,`exosoma`,`juvelook`,`sunekos`])?V[3]:null)}var lt=()=>{let e=new Date,t=Math.floor((e-new Date(e.getFullYear(),0,0))/864e5);return P[t%P.length]},ut=e=>`https://wa.me/${j.whatsapp}?text=${encodeURIComponent(e+` (vía AITHRA)`)}`,dt=e=>{let t=`**${e.title}** · ${e.dates}: ${q(e.earlyPrice)} en preventa (lista ${q(e.price)})`;return e.online&&(t+=`; online ${q(e.online.earlyPrice)} (lista ${q(e.online.price)})`),t+`.`},ft=[{id:`safety`,w:[`mi paciente`,`dosis para`,`que le aplico`,`que le pongo`,`oclusion`,`necrosis`,`perdida de vision`,`no ve`,`urgencia`,`emergencia`,`me duele`,`me inyecte`,`reaccion alergica`,`tengo una complicacion`]},{id:`quiz`,w:[`me conviene`,`recomiend`,`cual curso`,`cual masterclass`,`no se cual`,`para mi`,`elegir`,`cual tomo`,`por donde empiezo`,`test`]},{id:`enroll`,w:[`inscrib`,`registr`,`reserv`,`apartar`,`aparto`,`lugar`,`quiero entrar`,`como entro`]},{id:`price`,w:[`precio`,`costo`,`cuanto`,`inversion`,`preventa`,`descuento`,`early`,`vale`]},{id:`pay`,w:[`pago`,`pagar`,`msi`,`meses`,`tarjeta`,`parcialidad`,`transferencia`,`banbajio`,`factura`,`amex`,`liga`]},{id:`dates`,w:[`cuando`,`fecha`,`calendario`,`proxim`,`dias`,`horario del curso`,`2027`]},{id:`remind`,w:[`recordatorio`,`recuerdame`,`agenda`,`agendar`,`calendario google`,`guardar fecha`,`ics`]},{id:`venue`,w:[`donde`,`sede`,`ubicacion`,`direccion`,`mapa`,`insiders`,`llegar`]},{id:`online`,w:[`online`,`en linea`,`virtual`,`remoto`,`streaming`,`distancia`]},{id:`who`,w:[`no soy medico`,`requisito`,`dentista`,`odontolog`,`dermatolog`,`enfermer`,`cedula`,`puedo tomar`,`quien puede`,`estudiante`,`nutriolog`]},{id:`sep`,w:[`sep`,`validez`,`certificado`,`constancia`,`diploma`,`oficial`]},{id:`practice`,w:[`paciente`,`practica`,`one to one`,`uno a uno`,`modelo`,`cupo`,`cuantos medicos`,`grupo`]},{id:`faculty`,w:[`ponente`,`speaker`,`quien imparte`,`quien da`,`profesor`,`dra alex`,`alex castro`,`jorge torres`,`itzel`,`maritgen`,`eduardo`,`fundadora`,`claustro`]},{id:`blog_pn`,w:[`pdrn`,`polinucleotido`,`salmon`,` pn `]},{id:`blog_bio`,w:[`bioestimulador`,`colageno`,`radiesse`,`sculptra`,`plla`,`caha`]},{id:`blog`,w:[`blog`,`articulo`,`leer`,`lectura`,`ciencia`]},{id:`fact`,w:[`dato del dia`,`dato`,`curiosidad`,`tip`]},{id:`contact`,w:[`whatsapp`,`telefono`,`contacto`,`correo`,`email`,`humano`,`persona`,`asesor`,`hablar con`,`llamar`]},{id:`about`,w:[`que es dr to dr`,`quienes son`,`academia`,`comunidad`,`nosotros`,`mision`]},{id:`aithra`,w:[`quien eres`,`que eres`,`que puedes`,`aithra`,`que haces`]},{id:`thanks`,w:[`gracias`,`excelente`,`perfecto`,`genial`,`muy bien`,`adios`,`hasta luego`]},{id:`hello`,w:[`hola`,`buenos dias`,`buenas tardes`,`buenas noches`,`que tal`,`hey`]}];function pt(e){let t=` `+J(e)+` `,n=null,r=0;for(let e of ft){let i=0;for(let n of e.w)t.includes(n)&&(i+=n.length>5?2:1.2);i>r&&(r=i,n=e.id)}return r>0?n:null}function mt(e){let t=J(e),n=ct(e)||V[0],r=`#DrToDrAcademy #MedicinaEstetica #MedicinaRegenerativa #Guadalajara #FormacionMedica`;if(st(t,[`whatsapp`,`prospecto`,`seguimiento`,`mensaje`]))return{channel:`WhatsApp`,title:`Seguimiento · ${n.title}`,body:`Hola, Dr(a). [Nombre]. Le saluda [Tu nombre] de Dr. to Dr. Academy.

Le comparto que ${n.title} será el ${n.dates} en Guadalajara. ${n.seats?`El cupo es de ${n.seats} médicos para garantizar práctica uno a uno.`:``} La inscripción anticipada tiene 15% de descuento (${q(n.earlyPrice)}).

¿Le gustaría que le aparte su lugar o le envío el temario completo?`,hashtags:[]};if(st(t,[`correo`,`email`,`mail`,`recordatorio`]))return{channel:`Correo`,title:`Asunto: ${n.title} · ${n.dates}`,body:`Estimado(a) Dr(a). [Nombre]:

Le recordamos que ${n.title} — ${n.tagline.toLowerCase()} — se llevará a cabo el ${n.dates} en ${j.venue}.

Lo que aprenderá:
${n.learn.slice(0,3).map(e=>`• `+e).join(`
`)}

Modalidad: ${n.mode}. Certificado con validez SEP.
Inversión: ${q(n.earlyPrice)} en inscripción anticipada (lista ${q(n.price)}). ${M.options[1]}.

Para apartar su lugar responda este correo o escríbanos por WhatsApp al ${j.phone}.

Cordialmente,
Equipo Dr. to Dr. Academy`,hashtags:[]};if(st(t,[`newsletter`,`boletin`,`resumen`])){let e=st(t,[`colageno`,`bioestimul`])?R[1]:R[0];return{channel:`Newsletter`,title:e.title,body:`${e.title}: ${e.subtitle.toLowerCase()}.

${e.summary}

Léalo completo en nuestro blog: ${e.url}

Y si quiere llevarlo a la práctica: ${V[3].title} (${V[3].dates}).`,hashtags:[]}}return st(t,[`reel`,`video`,`guion`,`tiktok`])?{channel:`Guion de reel · 30 s`,title:n.title,body:`GANCHO (0–3 s): "Aplicar no es lo mismo que dominar."

DESARROLLO (3–22 s): Toma de la Dra. Alex explicando anatomía + práctica uno a uno. Texto en pantalla: "${n.seats?n.seats+` médicos`:`Grupo reducido`} · paciente propio · validez SEP".

CIERRE (22–30 s): "${n.title} · ${n.shortDate} 2027 · Guadalajara. Aparta tu lugar."

CTA: Link en bio / WhatsApp.`,hashtags:r.split(` `)}:st(t,[`comentario`,`responder`,`dm`,`respuesta`])?{channel:`Respuesta a comentario`,title:`Respuesta cordial`,body:`¡Gracias por su interés, Dr(a).! Con gusto le compartimos fechas, temario y formas de pago. Le escribimos por DM o puede contactarnos por WhatsApp al ${j.phone}.`,hashtags:[]}:{channel:`Instagram`,title:n.title,body:`${n.title}. ${n.tagline}.

${n.summary}

${n.dates} · ${j.venue.split(`—`)[0].trim()}, Guadalajara.
${n.seats?`Cupo limitado a ${n.seats} médicos. `:``}Práctica uno a uno · Validez SEP.

Inscripción anticipada −15%. Información por WhatsApp ${j.phone}.`,hashtags:r.split(` `)}}var ht=[{key:`perfil`,q:`¿Cuál es su perfil?`,options:[`Médico general`,`Dermatología`,`Cirugía`,`Medicina estética`,`Odontología`]},{key:`exp`,q:`¿Cuánta experiencia tiene en estética?`,options:[`Voy iniciando`,`1 a 3 años`,`Más de 3 años`]},{key:`goal`,q:`¿Qué quiere dominar?`,options:[`Regenerativa y longevidad`,`Toxina botulínica`,`Armonización facial (AH + toxina)`,`Programa intensivo completo`]},{key:`format`,q:`¿Qué formato prefiere?`,options:[`2 días presencial`,`3–4 días intensivos`,`Online en vivo`]}];function gt(e){let t=Object.fromEntries(V.map(e=>[e.id,0])),n=(e,n)=>t[e]+=n;return e.goal?.startsWith(`Regenerativa`)&&(n(`regenerativa-360`,5),n(`futuro-es-ahora`,2)),e.goal?.startsWith(`Toxina`)&&(n(`toxina-master`,5),n(`belleza-con-proposito`,2)),e.goal?.startsWith(`Armonización`)&&(n(`belleza-con-proposito`,5),n(`futuro-es-ahora`,2)),e.goal?.startsWith(`Programa`)&&(n(`futuro-es-ahora`,5),n(`belleza-con-proposito`,1)),e.exp===`Voy iniciando`&&(n(`belleza-con-proposito`,2),n(`futuro-es-ahora`,-1)),e.exp===`Más de 3 años`&&(n(`futuro-es-ahora`,2),n(`toxina-master`,1)),e.format===`Online en vivo`&&n(`regenerativa-360`,6),e.format===`2 días presencial`&&(n(`belleza-con-proposito`,1),n(`toxina-master`,1)),e.format===`3–4 días intensivos`&&(n(`futuro-es-ahora`,2),n(`regenerativa-360`,1)),(e.perfil===`Medicina estética`||e.perfil===`Dermatología`)&&n(`futuro-es-ahora`,1),Object.entries(t).sort((e,t)=>t[1]-e[1]).map(([e])=>e).slice(0,2)}function _t(e){let t=e=>e.replace(/-/g,``),n=new Date(e.end+`T12:00:00`);n.setDate(n.getDate()+1);let r=n.toISOString().slice(0,10).replace(/-/g,``),i=[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Dr to Dr Academy//AITHRA//ES`,`CALSCALE:GREGORIAN`,`BEGIN:VEVENT`,`UID:${e.id}-2027@drtodracademy.com`,`DTSTAMP:${new Date().toISOString().replace(/[-:]/g,``).slice(0,15)}Z`,`DTSTART;VALUE=DATE:${t(e.start)}`,`DTEND;VALUE=DATE:${r}`,`SUMMARY:${e.title} · Dr. to Dr. Academy`,`LOCATION:${j.address.replace(/,/g,`\\,`)}`,`DESCRIPTION:${e.tagline}. Más información: ${e.url}`,`URL:${e.url}`,`BEGIN:VALARM`,`TRIGGER:-P7D`,`ACTION:DISPLAY`,`DESCRIPTION:Faltan 7 días`,`END:VALARM`,`BEGIN:VALARM`,`TRIGGER:-P1D`,`ACTION:DISPLAY`,`DESCRIPTION:Mañana comienza tu masterclass`,`END:VALARM`,`END:VEVENT`,`END:VCALENDAR`].join(`\r
`);return{icsUrl:URL.createObjectURL(new Blob([i],{type:`text/calendar`})),google:`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.title+` · Dr. to Dr. Academy`)}&dates=${t(e.start)}/${r}&location=${encodeURIComponent(j.address)}&details=${encodeURIComponent(e.url)}`,filename:`${e.id}.ics`}}function vt(e=V){let t=(Array.isArray(e)&&e.length?e:V).slice().sort((e,t)=>e.start<t.start?-1:1),n=D(t.map(e=>({uid:`${e.id}-2027`,start:e.start,end:e.end,title:`${e.title} · Dr. to Dr. Academy`,description:`${e.tagline}. Más información: ${e.url}`,location:j.address,url:e.url,alarms:[7,1]})),{name:`Dr. to Dr. Academy · 2027`}),r=typeof URL<`u`&&typeof URL.createObjectURL==`function`&&typeof Blob<`u`?URL.createObjectURL(new Blob([n],{type:`text/calendar`})):`data:text/calendar;charset=utf-8,`+encodeURIComponent(n);return{icsUrl:r,url:r,filename:t.length===V.length?`dr-to-dr-academy-2027.ics`:`masterclasses-dr-to-dr-2027.ics`,ics:n}}function yt(e){let t=e.match(/["“«']([^"”»']{6,})["”»']/);if(t)return t[1].trim();let n=e.indexOf(`:`);return n>=0?e.slice(n+1).trim():``}var bt=`Esta habilidad es del modo Equipo. Ábrala en AITHRA Studio para activarlo.`;function xt(e,{mode:t=`comunidad`}={}){let n=` `+J(e)+` `,r=yt(e),i=me(e),a=(e,t,n,r=``)=>({skill:e,inputs:t,ready:n,reason:r}),o=/(me conviene|recomiend|cual curso|cual masterclass|cual tomo|para mi\b)/.test(n);if(/\b(quiz|examen|evaluame|ponme a prueba|flashcards|tarjetas de repaso|preguntas de repaso)\b/.test(n)&&!o){let t=z(e),n={toxina:`Toxina botulínica`,hialuronico:`Ácido hialurónico`,bioestimuladores:`Bioestimuladores de colágeno`,pdrn:`PDRN y polinucleótidos`,regenerativa:`Medicina regenerativa`,funcional:`Medicina funcional`}[t];return t?a(`entrenador`,{tema:n},!0):a(`entrenador`,{},!1,`¿Sobre qué tema? Toxina, ácido hialurónico, bioestimuladores, PDRN, regenerativa o funcional.`)}if(/\b(compara|comparar|comparativa|diferencia entre|diferencias entre|versus)\b|\bvs\b/.test(n)){let e=i.map(e=>e.id);return/\b(todas|todos)\b/.test(n)?a(`comparador`,{masterclasses:V.map(e=>e.id)},!0):e.length>=2?a(`comparador`,{masterclasses:e},!0):a(`comparador`,e.length?{masterclasses:e}:{},!1,`Elija de 2 a 4 masterclasses para compararlas lado a lado.`)}if(/(arma(me)? (mi|una) ruta|mi ruta|ruta de aprendizaje|plan de estudios|plan de formacion)/.test(n)){let e=[[`medico general`,`Médico general`],[`dermatolog`,`Dermatología`],[`cirug`,`Cirugía plástica`],[`odontolog`,`Odontología`],[`dentista`,`Odontología`],[`medicina estetica`,`Medicina estética`]].find(([e])=>n.includes(e)),t=e?{perfil:e[1]}:{};/regenerativ|longevidad/.test(n)?t.meta=`Regenerativa y longevidad`:/toxina|botox/.test(n)?t.meta=`Toxina botulínica`:/bioestimul|avanzad/.test(n)?t.meta=`Bioestimuladores y técnicas avanzadas`:/armoniz|empezar|iniciar|hialuron/.test(n)&&(t.meta=`Armonización facial`),/empez|inici|principiante/.test(n)&&(t.experiencia=`Voy iniciando`);let r=n.match(/(\d[\d ]{3,})\s*(mil|pesos|mxn)?/);return r&&(t.presupuesto=Number(r[1].replace(/\s/g,``))*(r[2]===`mil`?1e3:1)),e?a(`ruta-aprendizaje`,t,!0):a(`ruta-aprendizaje`,t,!1,`Para armar su ruta necesito su perfil (médico general, dermatología, odontología…) y, si quiere, su presupuesto.`)}if(/(punto de equilibrio|simula|simulador|retorno de (la )?inversion|cuantos procedimientos|mensualidades)/.test(n))return i.length?a(`simulador-inversion`,{masterclasses:i.map(e=>e.id)},!0):a(`simulador-inversion`,{},!1,`Elija la masterclass y, si quiere, cuánto cobra por procedimiento para calcular el punto de equilibrio.`);if(/(mi agenda|arma(me)? (mi )?agenda|agenda 2027|todas las fechas en mi calendario)/.test(n))return a(`agenda-2027`,i.length?{masterclasses:i.map(e=>e.id)}:{},!0);if(/(hoja|folleto|material|handout|indicaciones generales|instructivo).{0,40}paciente/.test(n)){let e=[[`toxina`,`Toxina botulínica`],[`botox`,`Toxina botulínica`],[`hialuron`,`Ácido hialurónico`],[`relleno`,`Ácido hialurónico`],[`bioestimul`,`Bioestimuladores de colágeno`],[`pdrn`,`PDRN y polinucleótidos`],[`polinucleot`,`PDRN y polinucleótidos`],[`suero`,`Sueroterapia intravenosa`],[`regenerativ`,`Medicina regenerativa`]].find(([e])=>n.includes(e));return e?a(`handout-paciente`,{tratamiento:e[1]},!0):a(`handout-paciente`,{},!1,`¿Para qué tratamiento? Toxina, ácido hialurónico, bioestimuladores, PDRN, sueroterapia o regenerativa.`)}if(/(anonimiza|quita(r)? (los )?datos|datos personales de)/.test(n))return r.length>20?a(`anonimizador`,{texto:r},!0):a(`anonimizador`,{},!1,`Pegue las notas del caso y reemplazo nombres, teléfonos, CURP, fechas y direcciones.`);if(/(presentar|presento|compartir) (un|mi|este) caso/.test(n))return a(`caso-estructurado`,{},!1,`Le ayudo a estructurar el caso (motivo, antecedentes, hallazgos, plan y su pregunta) y a anonimizarlo.`);if(/(explicame|explica el concepto|que significa|definicion de|define)\b/.test(n)){let t=r||e.replace(/^.*?(explícame|explicame|explica el concepto( de)?|qué significa|que significa|definición de|definicion de|define)\s*/i,``).replace(/[¿?¡!.]/g,``).trim();return L(t).entry?a(`glosario`,{termino:t},!0):null}if(/(resume|resumen de|resumir|journal club).{0,30}(abstract|articulo|estudio|paper|texto)/.test(n)||/journal club/.test(n))return r.length>120?a(`resumen-cientifico`,{texto:r},!0):a(`resumen-cientifico`,{},!1,`Pegue el abstract completo y le entrego objetivo, método, hallazgos, limitaciones y preguntas para discutir.`);let s=(e,n,r,i)=>t===`equipo`?a(e,n,r,i):a(e,n,!1,bt);if(/(verifica|revisa|checa|valida|cumple).{0,30}(copy|anuncio|publicacion|post|texto|cofepris|caption)|cofepris/.test(n)){let e=/(pacientes|publico general)/.test(n)?`Público general (pacientes)`:`Médicos (formación)`;return r.length>5?s(`verificador-cofepris`,{copy:r,publico:e},!0):s(`verificador-cofepris`,{},!1,`Pegue el copy y lo reviso contra lineamientos de publicidad sanitaria.`)}if(/(calendario de contenido|parrilla|plan de contenido|calendario editorial)/.test(n)){let t=pe(e),n=t?{mes:`${t.year}-${String(t.month).padStart(2,`0`)}`}:{};return i[0]&&(n.masterclass=i[0].id),s(`calendario-contenido`,n,!!t,`¿De qué mes? Lo alineo a las fechas reales de preventa y eventos 2027.`)}if(/(campana|lanzamiento)/.test(n)&&/(campana de|lanzamiento de|lanza)/.test(n))return i[0]?s(`campana-lanzamiento`,{masterclass:i[0].id},!0):s(`campana-lanzamiento`,{},!1,`¿Para qué masterclass es la campaña?`);if(/(secuencia de correos|serie de correos|drip|correos de (preventa|bienvenida|seguimiento))/.test(n)){let e=/bienvenida/.test(n)?`Bienvenida a inscritos`:/ultimos/.test(n)?`Últimos lugares`:/post/.test(n)?`Post-evento`:/nutri/.test(n)?`Nutrir prospectos`:`Preventa`;return i[0]?s(`secuencia-correos`,{masterclass:i[0].id,objetivo:e},!0):s(`secuencia-correos`,{objetivo:e},!1,`¿Para qué masterclass es la secuencia?`)}if(/(carrusel|reutiliza|blog a reel|blog en reel|blog a carrusel)/.test(n)){let e=/(bioestimul|colageno)/.test(n)?`bioestimuladores`:/(pdrn|polinucleot|salmon)/.test(n)?`pn-pdrn`:null;return e?s(`reutilizar-blog`,{articulo:e},!0):s(`reutilizar-blog`,{},!1,`¿Qué artículo del blog quiere convertir en carrusel y reel?`)}return/(responde|responder|contesta|contestar).{0,25}(dm|mensaje|comentario|inbox)/.test(n)&&r.length>8?s(`respuestas-dm`,{mensaje:r},!0):/(seguimiento).{0,25}(prospecto|lead|interesad)/.test(n)&&r.length>20?s(`seguimiento-prospectos`,{notas:r},!0):/(checklist|logistica)/.test(n)&&/(evento|masterclass|curso)|\b(toxina|belleza|futuro|regenerativa)\b/.test(n)?i[0]?s(`checklist-evento`,{masterclass:i[0].id},!0):s(`checklist-evento`,{},!1,`¿De qué masterclass es la logística?`):/(resume|resumen de|resumir).{0,25}(conversacion|chat|hilo|correo)|minuta|acuerdos y pendientes/.test(n)?r.length>40?s(`resumen-conversacion`,{conversacion:r},!0):s(`resumen-conversacion`,{},!1,`Pegue la conversación y le entrego acuerdos, pendientes y un borrador de respuesta.`):null}var St={entrenador:`Listo: su sesión de estudio. Responda cada pregunta para ver la explicación.`,comparador:`Aquí tiene la comparativa lado a lado con datos oficiales 2027.`,"ruta-aprendizaje":`Esta es la ruta que le propongo para 2027, con inversión y calendario de pagos.`,"simulador-inversion":`Aquí está su simulación de inversión.`,"agenda-2027":`Su agenda 2027, con recordatorios y archivo de calendario.`,"handout-paciente":`Esta es la hoja educativa para su paciente, lista para imprimir.`,anonimizador:`Esta es la versión anonimizada. Revise la lista final antes de compartir.`,glosario:`Se lo explico en dos versiones: para colegas y para su paciente.`,"resumen-cientifico":`Este es el resumen estructurado para su journal club.`,"verificador-cofepris":`Revisé el copy contra lineamientos de publicidad sanitaria.`,"calendario-contenido":`Este es el calendario de contenido, alineado a las fechas reales.`,"campana-lanzamiento":`Esta es la campaña por fases, con piezas por canal.`,"secuencia-correos":`Aquí está la secuencia de correos con fechas de envío.`,"reutilizar-blog":`Convertí el artículo en carrusel, guion de reel y caption.`,"respuestas-dm":`Detecté la intención y le propongo tres respuestas.`,"seguimiento-prospectos":`Este es el plan de seguimiento con mensajes escalonados.`,"checklist-evento":`Este es el checklist logístico con fechas reales.`,"resumen-conversacion":`Este es el resumen con acuerdos y pendientes.`};function Ct(e,t){let n=xt(e,{mode:t});if(!n)return null;let r=A(n.skill);if(!r)return null;if(n.ready&&(!r.team||t===`equipo`)){let e=null;try{e=r.run(n.inputs)}catch{e=null}if(e)return{text:St[r.id]||`Listo: ${r.name}.`,actions:[{type:`artifact`,artifact:e,skill:r.id,inputs:n.inputs}],mood:`happy`}}let i=n.reason===bt?``:` Puedo hacerlo aquí mismo o en AITHRA Studio.`;return{text:`${n.reason||r.tagline}${i}`,actions:[{type:`suggest_skill`,skill:r.id,inputs:n.inputs,reason:n.reason||r.tagline}],mood:`neutral`}}function wt(e,{mode:t=`comunidad`}={}){let n=pt(e)===`safety`&&!/(hoja|folleto|material|handout|anonimiza|caso)/.test(J(e))?null:Ct(e,t);if(n)return n;if(t===`equipo`&&st(J(e),[`post`,`instagram`,`facebook`,`linkedin`,`whatsapp`,`correo`,`email`,`newsletter`,`reel`,`guion`,`comentario`,`mensaje`,`publicacion`,`redacta`,`escribe`,`boletin`,`resumen`])){let t=mt(e);return{text:`Listo. Aquí tiene un borrador para **${t.channel}**; puede copiarlo tal cual o pedirme otra versión.`,actions:[{type:`draft_card`,...t}],mood:`happy`}}let r=pt(e),i=ct(e);switch(r){case`safety`:return{text:`Soy una herramienta **educativa** y no puedo orientar sobre un paciente o caso concreto. Si se trata de una complicación aguda (por ejemplo, sospecha de oclusión vascular, alteraciones visuales o reacción alérgica grave), requiere **atención médica presencial inmediata** o llamar al **911**.

Para aprender el manejo de complicaciones con práctica supervisada, le sugiero las masterclasses de estética; con gusto le cuento más.`,actions:[],mood:`neutral`};case`quiz`:return{text:`Con gusto. Le haré 4 preguntas de un toque para recomendarle la masterclass ideal.`,actions:[{type:`quiz_start`}]};case`enroll`:{let e=i?i.title:`una masterclass`;return{text:`Para inscribirse puede apartar su lugar con el **30%** o pagar de contado; la **inscripción anticipada tiene 15% de descuento**. El equipo le genera su liga de pago por WhatsApp.${i?``:` ¿Cuál le interesa?`}`,actions:[...i?[{type:`masterclass_cards`,ids:[i.id]}]:[],{type:`whatsapp_card`,text:`Hola, quiero inscribirme a ${e}.`}]}}case`price`:return i?{text:dt(i)+` ${i.seats?`Cupo de ${i.seats} médicos.`:``} También puede pagar a 3 y 6 MSI (excepto AMEX) o apartar con el 30%.`,actions:[{type:`masterclass_cards`,ids:[i.id]}]}:{text:`Precios 2027 (MXN, inscripción anticipada con 15% de descuento):
`+V.map(e=>`- `+dt(e)).join(`
`),actions:[]};case`pay`:return{text:`**Formas de pago**
- ${M.options.join(`
- `)}

**Métodos:** ${M.methods}
${M.invoice}`,actions:[{type:`whatsapp_card`,text:`Hola, quiero información sobre formas de pago.`}]};case`dates`:return i?{text:`**${i.title}** será el **${i.dates}** · ${i.mode}, en ${j.venue.split(`—`)[0].trim()} (Guadalajara).`,actions:[{type:`calendar_card`,id:i.id}]}:{text:`Calendario 2027:
`+V.map(e=>`- **${e.title}** · ${e.dates}`).join(`
`)+`

¿Quiere que le guarde alguna en su calendario?`,actions:[]};case`remind`:{let e=i||V[0];return{text:`Aquí tiene el recordatorio de **${e.title}** con avisos 7 días y 1 día antes.`,actions:[{type:`calendar_card`,id:e.id}],mood:`happy`}}case`venue`:return{text:`La sede es **INSIDERS**, en ${j.address}. Horario de atención: ${j.hours}.`,actions:[{type:`link`,label:`Abrir en Google Maps`,href:j.maps}]};case`online`:return{text:`Sí. Hoy la modalidad **online en vivo** aplica a **Medicina Regenerativa 360°** (${q(V[0].online.earlyPrice)} en preventa). El resto de las masterclasses son presenciales en Guadalajara, por su enfoque práctico uno a uno.`,actions:[{type:`masterclass_cards`,ids:[`regenerativa-360`]}]};case`who`:return{text:`Las masterclasses son **exclusivas para médicos, dentistas, odontólogos y dermatólogos** con cédula profesional. Si tiene otro perfil de salud, el equipo puede orientarle.`,actions:[{type:`whatsapp_card`,text:`Hola, quiero confirmar si mi perfil puede tomar una masterclass.`}]};case`sep`:return{text:`Sí, todas las masterclasses cuentan con **validez oficial ante la SEP**, además del certificado de Dr. to Dr. Academy.`,actions:[]};case`practice`:return{text:`Las masterclasses de medicina estética tienen **práctica uno a uno con paciente propio**, en grupos reducidos: Belleza con Propósito (14), Toxina Botulínica Máster (16) y El Futuro es Ahora (12, con 3 pacientes propios).`,actions:[]};case`faculty`:{let t=J(e),n=I.find(e=>t.includes(J(e.name).replace(/^dra? /,``).split(` `)[0]))||I[0];return{text:`**${n.name}** — ${n.role}.

${n.bio}`,actions:[]}}case`blog_pn`:return{text:`Le comparto el artículo y su resumen:`,actions:[{type:`blog_card`,id:`pn-pdrn`}]};case`blog_bio`:return{text:`Este artículo lo explica muy bien:`,actions:[{type:`blog_card`,id:`bioestimuladores`}]};case`blog`:return{text:`Los artículos más recientes del blog:`,actions:R.map(e=>({type:`blog_card`,id:e.id}))};case`fact`:return{text:`✦ **Dato del día:** ${lt()}`,actions:[]};case`contact`:return{text:`Con gusto le conecto con el equipo: WhatsApp **${j.phone}**, correo **${j.email}**. ${j.hours}.`,actions:[{type:`whatsapp_card`,text:`Hola, me gustaría hablar con alguien del equipo.`}]};case`about`:return{text:`Dr. to Dr. Academy es una academia **por y para doctores** en medicina estética, regenerativa y funcional, fundada por la **Dra. Alex Castro**. Más que una academia, es una comunidad de élite que comparte experiencias, resuelve dudas y accede a workshops exclusivos.`,actions:[]};case`aithra`:return{text:`Soy **AITHRA**, la inteligencia artificial de Dr. to Dr. Academy. Puedo resolver dudas de fechas, precios, sede y pagos; recomendarle una masterclass; resumir la ciencia del blog; guardarle recordatorios y conectarle con el equipo. En **modo Equipo** redacto posts, correos y mensajes para el staff.`,actions:[]};case`thanks`:return{text:`Un gusto ayudarle. Aquí estaré cuando me necesite.`,actions:[],mood:`happy`};case`hello`:return{text:`Hola, soy **AITHRA**. ¿En qué le ayudo hoy? Puedo recomendarle una masterclass, darle fechas y precios o resumirle un artículo.`,actions:[],mood:`happy`};default:{let t=J(e),n=ne.find(e=>J(e.q).split(` `).filter(e=>e.length>4).some(e=>t.includes(e)));return n?{text:n.a,actions:[]}:i?{text:`**${i.title}** — ${i.tagline}. ${i.summary}`,actions:[{type:`masterclass_cards`,ids:[i.id]}]}:{text:`Por ahora puedo ayudarle con fechas, precios, sede, inscripción, pagos y el blog. Para cualquier otra duda, el equipo le atiende por WhatsApp.`,actions:[{type:`whatsapp_card`,text:`Hola, tengo una duda sobre Dr. to Dr. Academy.`}],mood:`neutral`}}}}var Tt={comunidad:[{label:`Arma mi ruta 2027`,skill:`ruta-aprendizaje`},{label:`Compara masterclasses`,skill:`comparador`},{label:`Quiz de toxina`,skill:`entrenador`,hint:`toxina`},{label:`Material para mi paciente`,skill:`handout-paciente`},`¿Qué masterclass me conviene?`,`Fechas 2027`,`Precios y formas de pago`,`¿Qué es el PDRN de salmón?`,`¿Cómo me inscribo?`,`Dato del día`,`Hablar con el equipo`],equipo:[{label:`Calendario de contenido`,skill:`calendario-contenido`},{label:`Verificar copy COFEPRIS`,skill:`verificador-cofepris`},{label:`Responder un DM`,skill:`respuestas-dm`},{label:`Checklist de evento`,skill:`checklist-evento`},`Post de Instagram para Toxina Botulínica Máster`,`WhatsApp de seguimiento a un prospecto`,`Guion de reel de 30 s`]},Et={connecting:`Conectando…`,thinking:`Pensando…`,composing:`Componiendo el resultado…`,writing:`Redactando…`},Dt=[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],Y=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]);function Ot(e){let t=Y(e).split(`
`),n=``,r=!1;for(let e of t){let t=e.replace(/\*\*(.+?)\*\*/g,`<strong>$1</strong>`).replace(/\[([^\]]+)\]\((\/[^)\s]*)\)/g,`<a href="$2">$1</a>`).replace(/\[([^\]]+)\]\((https?:[^)\s]+)\)/g,`<a href="$2" target="_blank" rel="noopener">$1</a>`).replace(/(^|[\s(])(https?:\/\/[^\s<)]+)/g,`$1<a href="$2" target="_blank" rel="noopener">enlace</a>`);/^\s*[-•]\s+/.test(t)?(r||=(n+=`<ul>`,!0),n+=`<li>`+t.replace(/^\s*[-•]\s+/,``)+`</li>`):(r&&=(n+=`</ul>`,!1),t.trim()&&(n+=`<p>`+t+`</p>`))}return r&&(n+=`</ul>`),n}var kt=e=>String(e||``).replace(/\[([^\]]+)\]\([^)]+\)/g,`$1`).replace(/https?:\/\/\S+/g,``).replace(/[*_#>✦•]/g,``).replace(/^\s*-\s+/gm,``).replace(/\s+/g,` `).trim();function At(e){let t=window.__navigate||window.__app?.navigate;typeof t==`function`?t(e):location.href=e}var jt=e=>String(e&&typeof e==`object`?e.value??e.id??e.label??``:e),Mt=e=>String(e&&typeof e==`object`?e.label??e.value??``:e),Nt=e=>String(e||``).toLowerCase().normalize(`NFD`).replace(/\p{Diacritic}/gu,``);function Pt({reduced:e=!1}={}){let t=e=>document.getElementById(e),n=t(`aithraPanel`),r=t(`aithraFab`),i=t(`chatLog`),a=t(`chatInput`),o=t(`chatForm`),s=t(`chatSend`),c=t(`chatChips`),l=t(`chatStatus`),u=t(`chatMic`),d=t(`aithraTip`),f=t(`chatStudio`),p=t(`chatVoice`),m=a.getAttribute(`placeholder`)||`Escribe tu pregunta…`,h=new ot(t(`aithraFabCanvas`),{size:`sm`,reduced:e}),g=null,_=()=>[h,g].filter(Boolean),v=e=>_().forEach(t=>t.set(e)),y=`comunidad`,b=Ee();b&&l.classList.add(`is-basic`);let x=!1,S=null,C=null,w=[];try{w=JSON.parse(sessionStorage.getItem(`aithra:h`)||`[]`)}catch{w=[]}let T=()=>{try{sessionStorage.setItem(`aithra:h`,JSON.stringify(w.slice(-24)))}catch{}},E=``;try{E=sessionStorage.getItem(`aithra:team`)||``}catch{}let D=e=>{l.textContent=e},O=()=>window.matchMedia?.(`(max-width: 860px)`).matches;function k(){i.scrollTo({top:i.scrollHeight,behavior:e?`auto`:`smooth`})}function j(e,t){let n=document.createElement(`div`);return n.className=`msg msg--${e===`user`?`user`:`bot`}`,e===`user`?n.textContent=t:n.innerHTML=Ot(t),i.appendChild(n),k(),n}function M(e){let t=document.createElement(`div`);t.className=`feedback`,t.innerHTML=`<button type="button" aria-label="Respuesta útil">▲ útil</button><button type="button" aria-label="Respuesta no útil">▼</button>`,t.querySelectorAll(`button`).forEach((e,n)=>e.addEventListener(`click`,()=>{t.querySelectorAll(`button`).forEach(e=>e.classList.remove(`is-on`)),e.classList.add(`is-on`),n===0&&v(`happy`);try{let e=JSON.parse(localStorage.getItem(`aithra:fb`)||`[]`);e.push({ok:n===0,at:Date.now()}),localStorage.setItem(`aithra:fb`,JSON.stringify(e.slice(-200)))}catch{}})),e.appendChild(t)}let N=`speechSynthesis`in window?window.speechSynthesis:null,P=!1;try{P=localStorage.getItem(`aithra:voice`)===`1`}catch{}p&&(N||(p.hidden=!0,P=!1),p.setAttribute(`aria-pressed`,String(P)),p.addEventListener(`click`,()=>{P=!P,p.setAttribute(`aria-pressed`,String(P));try{localStorage.setItem(`aithra:voice`,P?`1`:`0`)}catch{}P||I(),D(P?`Lectura en voz alta activada`:`Lectura en voz alta desactivada`),setTimeout(()=>{x||D(`En línea`)},1800)}));function F(){let e=N?.getVoices?.()||[];return e.find(e=>e.lang===`es-MX`)||e.find(e=>/^es[-_]419/i.test(e.lang))||e.find(e=>/^es[-_]US/i.test(e.lang))||e.find(e=>/^es/i.test(e.lang))||null}function te(e){if(!P||!N)return;let t=kt(e).slice(0,1400);if(!t)return;N.cancel();let n=new SpeechSynthesisUtterance(t);n.lang=`es-MX`;let r=F();r&&(n.voice=r),n.rate=1.02,n.onstart=()=>v(`speaking`),n.onend=()=>{x||v(`idle`)},N.speak(n)}function I(){try{N?.cancel()}catch{}}function L(e,t=``){let n=document.createElement(`div`);return n.className=`rich `+t,n.innerHTML=e,i.appendChild(n),k(),n}function z(e,t){if(e){if(window.dispatchEvent(new CustomEvent(`aithra:open-skill`,{detail:{id:e,inputs:t||{}}})),!window.__app){let n=new URLSearchParams({skill:e});t&&Object.keys(t).length&&n.set(`inputs`,JSON.stringify(t)),At(`/studio?`+n.toString())}}else At(`/studio`);O()&&Ce()}function B(e){if(e&&typeof e==`object`){if(e.type===`masterclass_cards`)(e.ids||[]).map(e=>V.find(t=>t.id===e)).filter(Boolean).forEach(t=>{let n=L(`
          <div class="rich__img"><img src="${Y(t.cover)}" alt="" loading="lazy"></div>
          <div class="rich__body"><span class="mono" style="color:var(--ice)">${Y(t.shortDate)} 2027 · ${Y(t.mode)}</span><b>${Y(t.title)}</b>
          <p>${e.reason?Y(e.reason):Y(t.tagline)}</p>
          <p><s>${q(t.price)}</s> · <strong style="color:var(--champagne)">${q(t.earlyPrice)}</strong> preventa${t.seats?` · ${t.seats} lugares`:``}</p></div>
          <div class="rich__actions">
            <a class="is-primary" href="/masterclasses/${encodeURIComponent(t.id)}" data-act="detail">Ver detalle</a>
            <a href="${Y(ut(`Hola, quiero apartar mi lugar en ${t.title} (${t.dates}).`))}" target="_blank" rel="noopener">Apartar por WhatsApp</a>
            <button type="button" data-act="cal">Guardar fecha</button>
          </div>`);n.querySelector(`[data-act="detail"]`).addEventListener(`click`,()=>{O()&&Ce()}),n.querySelector(`[data-act="cal"]`).onclick=()=>B({type:`calendar_card`,id:t.id})});else if(e.type===`blog_card`){let t=R.find(t=>t.id===e.id);if(!t)return;let n=L(`
        <div class="rich__img"><img src="${Y(t.image)}" alt="" loading="lazy"></div>
        <div class="rich__body"><span class="mono" style="color:var(--ice)">${Y(t.category)} · ${Y(t.date)}</span><b>${Y(t.title)}</b><p>${Y(t.summary)}</p></div>
        <div class="rich__actions"><a class="is-primary" href="/ciencia/${encodeURIComponent(t.id)}">Leer aquí</a><a href="${Y(t.url)}" target="_blank" rel="noopener">Artículo original</a><button type="button" data-q>3 preguntas de repaso</button></div>`);n.querySelector(`[data-q]`).onclick=()=>de(`Hazme 3 preguntas de repaso sobre el artículo "${t.title}".`)}else if(e.type===`calendar_card`){let t=V.find(t=>t.id===e.id);if(!t)return;let n=_t(t);L(`<div class="rich__body"><span class="mono" style="color:var(--ice)">Recordatorio</span><b>${Y(t.title)}</b><p>${Y(t.dates)} · avisos 7 días y 1 día antes</p></div>
        <div class="rich__actions"><a class="is-primary" href="${Y(n.google)}" target="_blank" rel="noopener">Google Calendar</a><a href="${Y(n.icsUrl)}" download="${Y(n.filename)}">Apple / Outlook (.ics)</a></div>`)}else if(e.type===`whatsapp_card`)L(`<div class="rich__body"><span class="mono" style="color:var(--ice)">Equipo Dr. to Dr.</span><b>Continuar por WhatsApp</b><p>“${Y(e.text)}”</p></div>
        <div class="rich__actions"><a class="is-primary" href="${Y(ut(e.text))}" target="_blank" rel="noopener">Abrir WhatsApp</a></div>`);else if(e.type===`link`){let t=typeof e.href==`string`&&e.href.startsWith(`/`)&&!e.href.startsWith(`//`);L(`<div class="rich__actions" style="padding-top:14px"><a class="is-primary" href="${Y(e.href)}"${t?``:` target="_blank" rel="noopener"`}>${Y(e.label)}</a></div>`)}else if(e.type===`draft_card`){let t=e.body+(e.hashtags?.length?`

`+e.hashtags.join(` `):``),n=L(`<p class="rich__badge mono">${Y(e.channel)}${e.title?` · `+Y(e.title):``}</p><pre>${Y(t)}</pre>
        <div class="rich__actions"><button type="button" class="is-primary" data-copy>Copiar</button><button type="button" data-v="corto">Más corto</button><button type="button" data-v="formal">Más formal</button></div>`,`rich--draft`);n.querySelector(`[data-copy]`).onclick=async e=>{try{await navigator.clipboard.writeText(t),e.target.textContent=`Copiado ✓`,v(`happy`)}catch{e.target.textContent=`Selecciona y copia`}},n.querySelectorAll(`[data-v]`).forEach(t=>t.onclick=()=>de(`Hazlo ${t.dataset.v===`corto`?`más corto`:`más formal`}: ${e.title}`))}else e.type===`quiz_start`?oe():e.type===`artifact`?Promise.resolve(e.artifact).then(t=>{t&&ne(t,{skillId:e.skill||t.meta?.skill,inputs:e.inputs})}).catch(()=>{}):e.type===`suggest_skill`&&ae(e)}}function ne(e,{skillId:t=``,inputs:n=null}={}){let r=document.createElement(`div`);r.className=`rich rich--artifact`;let a=null;try{a=se(e,{compact:!0})}catch(e){console.warn(`[aithra] renderArtifact`,e)}a instanceof Node?r.appendChild(a):r.innerHTML=`<div class="rich__body"><span class="mono" style="color:var(--ice)">Resultado</span><b>${Y(e.title)}</b>${e.summary?`<p>${Y(e.summary)}</p>`:``}</div>`;let o=t||e.meta?.skill||``,s=document.createElement(`div`);return s.className=`rich__actions`,s.innerHTML=`<button type="button" class="is-primary">${o?`Abrir en Studio`:`Ir a Studio`}</button>`,s.querySelector(`button`).onclick=()=>z(o,n||void 0),r.appendChild(s),i.appendChild(r),k(),w.push({role:`assistant`,content:`Entregué el resultado «${e.title}»${e.summary?`: ${e.summary}`:`.`}`}),T(),te(`${e.title}. ${e.summary||``}`),v(`happy`),r}function ae(e){let t=A(e.skill);if(!t)return;let n=(ie||[]).find(e=>e.id===t.group)?.label||`AITHRA Studio`,r=!t.team||y===`equipo`,i=L(`<div class="rich__body"><span class="mono" style="color:var(--ice)">AITHRA Studio · ${Y(n)}</span>
      <b>${t.icon?`<span aria-hidden="true">${Y(t.icon)}</span> `:``}${Y(t.name)}</b><p>${Y(e.reason||t.tagline)}</p></div>
      <div class="rich__actions"><button type="button" class="is-primary" data-studio>Abrir en Studio</button>${r?`<button type="button" data-here>Hacerlo aquí</button>`:``}</div>`,`rich--skill`);i.querySelector(`[data-studio]`).onclick=()=>z(t.id,e.inputs),i.querySelector(`[data-here]`)?.addEventListener(`click`,()=>K(t.id,e.inputs||{},{label:t.name}))}function oe(){let e={},t=0,n=()=>{let r=ht[t],i=L(`<div class="rich__body"><span class="mono" style="color:var(--ice)">Paso ${t+1} de ${ht.length}</span><b>${Y(r.q)}</b></div><div class="rich__actions quiz" role="group" aria-label="${Y(r.q)}"></div>`).querySelector(`.quiz`);r.options.forEach(a=>{let o=document.createElement(`button`);o.type=`button`,o.textContent=a,o.onclick=()=>{if(e[r.key]=a,i.querySelectorAll(`button`).forEach(e=>e.disabled=!0),o.classList.add(`is-primary`),t++,t<ht.length)setTimeout(n,200);else{let t=gt(e),n=V.find(e=>e.id===t[0]);w.push({role:`user`,content:`Resultado de mi test: ${Object.values(e).join(`, `)}.`});let r=`Con base en su perfil, le recomiendo **${n.title}**${t[1]?` y, como alternativa, **${V.find(e=>e.id===t[1]).title}**`:``}.`;w.push({role:`assistant`,content:r+` (tarjetas mostradas)`}),T(),j(`bot`,r),B({type:`masterclass_cards`,ids:t}),te(r),v(`happy`)}},i.appendChild(o)}),i.querySelector(`button`)?.focus({preventScroll:!0})};n()}function ce(){x=!0,s.classList.add(`is-stop`),s.textContent=`■`,s.setAttribute(`aria-label`,`Detener`),I()}function U(e=`idle`){v(e===`happy`?`happy`:`idle`),D(`En línea`),x=!1,S=null,s.classList.remove(`is-stop`),s.textContent=`↑`,s.setAttribute(`aria-label`,`Enviar`)}function le(){let e=document.createElement(`div`);return e.className=`msg msg--bot`,e.innerHTML=`<span class="typing" role="status" aria-label="AITHRA está escribiendo"><i></i><i></i><i></i></span>`,i.appendChild(e),k(),e}async function ue(e){S=new AbortController;let t=``,n=!1,r=`neutral`,i=!1,a=0;return await H({messages:w.slice(-12),mode:y,page:W(),signal:S.signal,onEvent(o,s){if(o===`token`)n||(n=!0,v(`speaking`),D(`Respondiendo…`)),t+=s.t||``,e.innerHTML=Ot(t),_().forEach(e=>e.token()),k();else if(o===`state`)v(`thinking`),D(s.label||Et[s.state]||`Pensando…`);else if(o===`ui`)B(s),v(`happy`);else if(o===`artifact`&&s.artifact)ne(s.artifact),a++;else if(o===`done`)r=s.mood||r;else if(o===`error`&&(i=!0,!t&&!a))throw Object.assign(Error(s.code||`error`),{fallback:!0})}}),t||e.remove(),{text:t,mood:a?`happy`:r,failed:i}}async function de(t){if(t=(t||``).trim(),!t)return;if(C){G(t);return}if(x)return;n.hidden&&Se(),ce(),j(`user`,t),w.push({role:`user`,content:t}),T(),a.value=``,we(),v(`thinking`),D(`Pensando…`);let r=le(),i;try{if(b||!navigator.onLine)throw Object.assign(Error(`offline`),{offline:!0});i=await ue(r)}catch(n){if(n.name===`AbortError`)i={text:``},r.remove();else{n.offline&&(b=!0,l.classList.add(`is-basic`)),await new Promise(t=>setTimeout(t,e?0:450+Math.random()*350));let a=wt(t,{mode:y});v(`speaking`),await fe(r,a.text||``),(a.actions||[]).forEach(B),i={text:a.text,mood:a.mood||(a.actions?.length?`happy`:`neutral`)},a.text||r.remove()}}i.text&&(w.push({role:`assistant`,content:i.text}),T(),r.isConnected&&M(r),te(i.text)),U(i.mood)}async function fe(t,n){if(e){t.innerHTML=Ot(n);return}let r=n.split(/(\s+)/),i=``;for(let e=0;e<r.length;e++)i+=r[e],e%3==0&&(t.innerHTML=Ot(i),_().forEach(e=>e.token()),k(),await new Promise(e=>setTimeout(e,22)));t.innerHTML=Ot(n),k()}function W(){let e=window.__route;if(e&&typeof e==`object`){let t=e.chapter?`${e.chapter} (${e.path||``})`:e.path;if(t)return String(t).slice(0,80)}else if(typeof e==`string`&&e)return e.slice(0,80);return(location.pathname||`/`).slice(0,80)}function pe(e){if(e.type===`masterclass`||e.type===`masterclasses`)return V.map(e=>({value:e.id,label:e.title}));if(e.type===`blog`)return R.map(e=>({value:e.id,label:e.title}));if(e.type===`month`){let e=new Date;return Array.from({length:6},(t,n)=>{let r=new Date(e.getFullYear(),e.getMonth()+n,1);return{value:`${r.getFullYear()}-${String(r.getMonth()+1).padStart(2,`0`)}`,label:`${Dt[r.getMonth()]} ${r.getFullYear()}`}})}return Array.isArray(e.options)?e.options:[]}function me(e,t){return new Promise((n,r)=>{let i=pe(e),a=L(`<div class="rich__body"><span class="mono" style="color:var(--ice)">${t?`Elija una o varias`:`Elija una opción`}</span><b>${Y(e.label||e.name)}</b></div>
        <div class="rich__actions quiz" role="group" aria-label="${Y(e.label||e.name)}"></div>`,`rich--ask`).querySelector(`.quiz`),o=new Set,s=!1,c=e=>{s=!0,a.querySelectorAll(`button`).forEach(e=>e.disabled=!0),he=null,n(e)};i.forEach(e=>{let n=document.createElement(`button`);n.type=`button`,n.textContent=Mt(e),t&&n.setAttribute(`aria-pressed`,`false`),n.onclick=()=>{if(s)return;if(!t){n.classList.add(`is-primary`),c(jt(e));return}let r=jt(e);o.has(r)?o.delete(r):o.add(r),n.classList.toggle(`is-primary`,o.has(r)),n.setAttribute(`aria-pressed`,String(o.has(r))),l.disabled=!o.size},a.appendChild(n)});let l=null;t&&(l=document.createElement(`button`),l.type=`button`,l.textContent=`Continuar →`,l.disabled=!0,l.onclick=()=>c([...o]),a.appendChild(l)),he=()=>{s||(s=!0,a.querySelectorAll(`button`).forEach(e=>e.disabled=!0),r(Object.assign(Error(`cancel`),{name:`AbortError`})))},a.querySelector(`button`)?.focus({preventScroll:!0})})}let he=null;function ge(e){return new Promise((t,n)=>{let r=e.type===`textarea`;j(`bot`,`${r?`Pegue aquí`:`Escriba`} **${e.label||e.name}**${e.placeholder?` (por ejemplo: ${e.placeholder})`:``} y presione enviar.`),a.setAttribute(`placeholder`,r?`Pegue el texto aquí…`:e.label||`Escriba aquí…`),a.setAttribute(`maxlength`,r?`6000`:`300`),C={resolve:t,reject:n,field:e},a.focus({preventScroll:!0})})}function G(e){let t=C;C=null,a.setAttribute(`placeholder`,m),a.setAttribute(`maxlength`,`1000`),a.value=``,we(),j(`user`,e.length>280?e.slice(0,280)+`…`:e),t.resolve(t.field.type===`number`&&Number(e.replace(/[^\d.]/g,``))||e)}function _e(){if(he?.(),he=null,!C)return;let e=C;C=null,a.setAttribute(`placeholder`,m),a.setAttribute(`maxlength`,`1000`),e.reject(Object.assign(Error(`cancel`),{name:`AbortError`}))}let ve=!1;async function K(e,t={},{label:r=``,hint:i=``}={}){let a=A(e);if(!a){r&&de(r);return}if(x||ve)return;if(n.hidden&&Se(),a.team&&y!==`equipo`){z(a.id,t);return}let o={...t&&typeof t==`object`?t:{}};j(`user`,r||a.name),w.push({role:`user`,content:`Quiero usar la habilidad «${a.name}».`}),T(),ve=!0;try{for(let e of a.inputs||[]){if(o[e.name]!=null&&o[e.name]!==``&&(!Array.isArray(o[e.name])||o[e.name].length)||!e.required)continue;let t=pe(e);if(i&&t.length){let n=t.find(e=>Nt(jt(e)).includes(Nt(i))||Nt(Mt(e)).includes(Nt(i)));if(n){o[e.name]=e.type===`multiselect`?[jt(n)]:jt(n);continue}}e.type===`masterclasses`?o[e.name]=V.map(e=>e.id):t.length?o[e.name]=await me(e,e.type===`multiselect`):o[e.name]=await ge(e)}}catch(e){ve=!1,e?.name!==`AbortError`&&console.warn(`[aithra] skill inputs`,e);return}ve=!1,ce(),S=new AbortController,v(`thinking`),D(`Pensando…`);let s=le();try{let e=await re(a.id,o,{mode:y,teamCode:E,signal:S.signal,onState:e=>{v(`thinking`),D(Et[e]||`Pensando…`)}});s.remove(),Ee()&&!b&&(b=!0,l.classList.add(`is-basic`)),e?.meta?.fallbackNotice&&j(`bot`,e.meta.fallbackNotice),ne(e,{skillId:a.id,inputs:o}),U(`happy`)}catch(e){s.remove(),e?.name!==`AbortError`&&(console.warn(`[aithra] runSkill`,e),j(`bot`,`No pude completar esta habilidad aquí. Puede intentarlo de nuevo o abrirla en **AITHRA Studio**.`),ae({skill:a.id,inputs:o,reason:a.tagline})),U(`idle`)}}function ye(){c.innerHTML=``,Tt[y].forEach(e=>{let t=document.createElement(`button`);if(t.type=`button`,t.className=`chip`,typeof e==`string`)t.textContent=e,t.onclick=()=>de(e);else{let n=A(e.skill);t.textContent=e.label,n&&(t.title=n.tagline),t.dataset.skillChip=e.skill,t.onclick=()=>K(e.skill,e.inputs||{},{label:e.label,hint:e.hint})}c.appendChild(t)})}function be(){if(i.innerHTML=``,w.length)w.forEach(e=>j(e.role,e.content.replace(` (tarjetas mostradas)`,``)));else if(y===`equipo`)j(`bot`,`Modo **Equipo**. Puedo armarle un calendario de contenido, verificar un copy contra COFEPRIS, responder mensajes, escribir secuencias de correo o preparar el checklist de una masterclass. Elija una opción de abajo o dígame qué necesita.`);else{j(`bot`,`Hola, soy **AITHRA**, la inteligencia artificial de Dr. to Dr. Academy. Además de resolver dudas, puedo **armarle su ruta 2027**, **comparar masterclasses**, **entrenarle con quizzes**, resumir un artículo científico o preparar **material educativo para sus pacientes**. ¿Por dónde empezamos?`);let e=document.createElement(`div`);e.className=`daily`,e.innerHTML=`<span class="mono">✦ Dato del día</span><p>${Y(lt())}</p>`,i.appendChild(e)}}let xe=null;function Se(o){if(n.hidden){xe=document.activeElement,n.hidden=!1,n.classList.remove(`is-in`),n.offsetWidth,n.classList.add(`is-in`),r.classList.add(`is-open`),r.setAttribute(`aria-expanded`,`true`),d.classList.remove(`is-on`);try{localStorage.setItem(`aithra:tip`,`1`)}catch{}g||=new ot(t(`aithraChatCanvas`),{size:`sm`,reduced:e}),g.resize(),g.playIntro(),setTimeout(()=>g.set(`happy`),650),i.children.length||be(),ye(),setTimeout(()=>a.focus({preventScroll:!0}),120)}o&&de(o)}function Ce(){n.hidden||(n.hidden=!0,r.classList.remove(`is-open`),r.setAttribute(`aria-expanded`,`false`),S?.abort(),_e(),I(),(xe&&xe.isConnected?xe:r).focus?.({preventScroll:!0}))}r.addEventListener(`click`,()=>n.hidden?Se():Ce()),t(`chatClose`).addEventListener(`click`,Ce),t(`chatClear`).addEventListener(`click`,()=>{S?.abort(),_e(),I(),w=[],T(),be(),v(`idle`)}),f?.addEventListener(`click`,()=>z()),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&!n.hidden&&Ce()}),document.addEventListener(`click`,e=>{let t=e.target.closest(`[data-aithra-open]`);t&&(e.preventDefault(),Se(t.dataset.aithraOpen||``))}),o.addEventListener(`submit`,e=>{e.preventDefault(),x?S?.abort():de(a.value)});function we(){a.style.height=`auto`,a.style.height=Math.min(120,a.scrollHeight)+`px`}a.addEventListener(`input`,()=>{we(),x||v(a.value?`listening`:`idle`)}),a.addEventListener(`keydown`,e=>{e.key===`Enter`&&!e.shiftKey&&(e.preventDefault(),o.requestSubmit())}),n.querySelectorAll(`[data-mode]`).forEach(e=>e.addEventListener(`click`,()=>{let t=e.dataset.mode;t!==y&&(S?.abort(),_e(),y=t,n.querySelectorAll(`[data-mode]`).forEach(t=>t.setAttribute(`aria-selected`,String(t===e))),w=[],T(),be(),ye(),v(`happy`),t===`equipo`&&!E&&!b&&Te())}));function Te(){let e=L(`<form class="team-code"><label for="teamCodeInput">Código de acceso del equipo <small>(opcional)</small></label>
      <div class="team-code__row"><input id="teamCodeInput" type="password" autocomplete="off" placeholder="••••••">
      <button type="submit" class="chip">Guardar</button></div></form>`,`rich--team`),t=e.querySelector(`form`);t.querySelector(`input`).focus(),t.addEventListener(`submit`,n=>{n.preventDefault(),E=t.querySelector(`input`).value.trim(),ee(E),e.innerHTML=`<p class="team-code__ok">${E?`Código guardado. Modo equipo completo activo.`:`Sin código: uso el modo equipo básico.`}</p>`,a.focus()})}let De=window.SpeechRecognition||window.webkitSpeechRecognition;if(De&&u){u.hidden=!1;let e=null,t;u.addEventListener(`click`,()=>{e?e.stop():(I(),e=new De,e.lang=`es-MX`,e.interimResults=!0,e.onstart=()=>{u.classList.add(`is-rec`),v(`listening`),D(`Escuchando…`)},e.onresult=n=>{a.value=[...n.results].map(e=>e[0].transcript).join(` `),we(),clearTimeout(t),t=setTimeout(()=>e?.stop(),1200)},e.onend=()=>{u.classList.remove(`is-rec`),e=null,D(`En línea`),a.value.trim()?de(a.value):v(`idle`)},e.onerror=()=>{u.classList.remove(`is-rec`),e=null,v(`idle`)},e.start())})}let Oe=!1;try{Oe=!!localStorage.getItem(`aithra:tip`)}catch{}Oe||(setTimeout(()=>{n.hidden&&(d.classList.add(`is-on`),h.set(`happy`))},9e3),setTimeout(()=>d.classList.remove(`is-on`),17e3));let ke,Ae=()=>{clearTimeout(ke),h.state===`sleep`&&h.set(`idle`),ke=setTimeout(()=>{n.hidden&&h.set(`sleep`)},9e4)};return[`pointermove`,`scroll`,`keydown`].forEach(e=>window.addEventListener(e,Ae,{passive:!0})),Ae(),{open:Se,close:Ce,ask:de,runSkill:(e,t={})=>K(e,t),tick(){h.tick(),g&&!n.hidden&&g.tick()}}}var X=(e,t=document)=>t.querySelector(e),Ft=(e,t=document)=>[...t.querySelectorAll(e)],It={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},Z=e=>String(e??``).replace(/[&<>"']/g,e=>It[e]),Lt=e=>String(e??``).toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``).replace(/[^a-z0-9ñ\s]/g,` `).replace(/\s+/g,` `).trim();function Rt(e,t=`w`){if(!e||e.dataset.split===`1`)return;e.dataset.split=`1`;let n=e=>{[...e.childNodes].forEach(e=>{if(e.nodeType===3){let n=document.createDocumentFragment();e.textContent.split(/(\s+)/).forEach(e=>{if(!e)return;if(/^\s+$/.test(e))return n.appendChild(document.createTextNode(e));let r=document.createElement(`span`);r.className=t;let i=document.createElement(`span`);i.textContent=e,r.appendChild(i),n.appendChild(r)}),e.replaceWith(n)}else e.nodeType===1&&n(e)})};n(e)}function zt(e){let t=Lt(e).replace(/^(dra?|lic|mtro?a?)\s+/,``);return t&&I.find(e=>{let n=Lt(e.name).replace(/^(dra?|lic|mtro?a?)\s+/,``);return n===t||t.includes(n)||n.includes(t)})||null}var Bt=[{label:`Inicio`,href:`/`,hint:`Portada de Dr. to Dr. Academy`,kw:`home portada principal`},{label:`Masterclasses 2027`,href:`/masterclasses`,hint:`Catálogo, filtros y comparador`,kw:`cursos catalogo precios`},{label:`Calendario 2027`,href:`/calendario`,hint:`Fechas del año y cuenta regresiva`,kw:`fechas agenda ics`},{label:`Inscripción`,href:`/inscripcion`,hint:`Asistente guiado para inscribirte`,kw:`inscribirme apartar pago reservar lugar`},{label:`Universo 3D`,href:`/universo`,hint:`Explora la academia en 3D`,kw:`mundo interactivo`},{label:`Academia`,href:`/academia`,hint:`Fundadora, método, sede y acreditaciones`,kw:`nosotros sede insiders metodo`},{label:`Claustro`,href:`/claustro`,hint:`Speakers y docentes`,kw:`speakers profesores doctores`},{label:`Comunidad`,href:`/comunidad`,hint:`Testimonios, alumnos y eventos`,kw:`testimonios alumnos galeria`},{label:`Ciencia`,href:`/ciencia`,hint:`Blog y Dato del día`,kw:`blog articulos evidencia`},{label:`AITHRA`,href:`/aithra`,hint:`Qué puede hacer la IA de la comunidad`,kw:`inteligencia artificial ia asistente`},{label:`AITHRA Studio`,href:`/studio`,hint:`Espacio de trabajo con habilidades de IA`,kw:`studio ia herramientas habilidades artefactos`},{label:`Preguntas frecuentes`,href:`/faq`,hint:`Pagos, sede, requisitos`,kw:`faq dudas ayuda`},{label:`Contacto`,href:`/contacto`,hint:`WhatsApp, correo, teléfono y mapa`,kw:`whatsapp correo telefono mapa ubicacion`}],Vt={ai:`AITHRA`,page:`Páginas`,mc:`Masterclasses`,skill:`Habilidades de AITHRA`,speaker:`Claustro`,post:`Ciencia`,faq:`Preguntas`};function Ht(){let e=Object.fromEntries((ie||[]).map(e=>[e.id,e.label])),t=[{id:`ai:open`,type:`ai`,icon:`✦`,label:`Hablar con AITHRA`,hint:`Abre el chat de la IA de la comunidad`,kw:`chat ia pregunta ayuda`,run:e=>e.aithra?.open?.()},...Bt.map(e=>({id:`page:`+e.href,type:`page`,icon:`↗`,label:e.label,hint:e.hint,kw:e.kw,href:e.href})),...V.map(e=>({id:`mc:`+e.id,type:`mc`,icon:`◇`,label:e.title,hint:`${e.shortDate} · ${e.area} · ${e.mode}`,kw:(e.keywords||[]).join(` `)+` `+e.speakers.join(` `),href:`/masterclasses/`+e.id})),...(we||[]).map(t=>({id:`skill:`+t.id,type:`skill`,icon:t.icon||`◎`,label:t.name,hint:(t.team?`Equipo · `:``)+(e[t.group]||``)+(t.tagline?` — `+t.tagline:``),kw:(t.examples||[]).join(` `)+` `+t.id,href:`/studio?skill=`+encodeURIComponent(t.id)})),...I.map(e=>({id:`sp:`+e.id,type:`speaker`,icon:`○`,label:e.name,hint:e.role,kw:e.bio,href:`/claustro/`+e.id})),...R.map(e=>({id:`post:`+e.id,type:`post`,icon:`¶`,label:e.title,hint:`${e.category} · ${e.date}`,kw:(e.keywords||[]).join(` `)+` `+e.subtitle,href:`/ciencia/`+e.id})),...ne.map((e,t)=>({id:`faq:`+t,type:`faq`,icon:`?`,label:e.q,hint:e.a,kw:``,href:`/faq`}))];for(let e of t)e._l=Lt(e.label),e._h=Lt(e.hint),e._k=Lt(e.kw);return t}function Ut(e,t){let n=Lt(e).split(` `).filter(Boolean);if(!n.length)return 1;let r=0;for(let e of n){let n=0,i=t._l.indexOf(e);if(i===0)n=12;else if(i>0)n=t._l[i-1]===` `?9:6;else if(t._k.includes(e))n=4;else if(t._h.includes(e))n=3;else if(e.length>2){let r=0,i=0,a=-1;for(let n=0;n<t._l.length&&r<e.length;n++)t._l[n]===e[r]&&(a>=0&&(i+=n-a-1),a=n,r++);r===e.length&&i<=e.length*2&&(n=Math.max(1,3-i/e.length))}if(!n)return 0;r+=n}let i={ai:.5,page:1.2,mc:1,skill:.8,speaker:.6,post:.5,faq:.2}[t.type]||0;return r+i-t._l.length/400}function Wt({navigate:e,aithra:t}={}){let n=Ht(),r=/Mac|iPhone|iPad/.test(navigator.platform||navigator.userAgent),i=()=>document.querySelectorAll(`[data-kbd]`).forEach(e=>e.textContent=r?`⌘K`:`Ctrl K`);i(),window.addEventListener(`route:change`,i);let a=document.createElement(`dialog`);a.className=`palette`,a.setAttribute(`aria-label`,`Buscar en el sitio y comandos`),a.setAttribute(`data-lenis-prevent`,``),a.innerHTML=`
    <div class="palette__box">
      <div class="palette__bar">
        <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" stroke-width="1.5"/><path d="M12.6 12.6 17 17" stroke="currentColor" stroke-width="1.5" stroke-linecap="round"/></svg>
        <input class="palette__input" type="text" role="combobox" aria-expanded="true" aria-autocomplete="list" aria-controls="paletteList"
          aria-label="Buscar páginas, masterclasses, habilidades y artículos" placeholder="Busca una página, masterclass, habilidad o pregunta…" autocomplete="off" spellcheck="false" />
        <kbd class="kbd palette__esc">Esc</kbd>
      </div>
      <ul class="palette__list" id="paletteList" role="listbox" aria-label="Resultados"></ul>
      <footer class="palette__foot mono" aria-hidden="true"><span><kbd class="kbd">↑</kbd><kbd class="kbd">↓</kbd> recorrer</span><span><kbd class="kbd">↵</kbd> abrir</span><span><kbd class="kbd">Esc</kbd> cerrar</span></footer>
      <p class="palette__sr" aria-live="polite"></p>
    </div>`,document.body.appendChild(a);let o=a.querySelector(`.palette__input`),s=a.querySelector(`.palette__list`),c=a.querySelector(`.palette__sr`),l=[],u=0,d=null;function f(e){let t=e.trim();if(!t){let e=(e,t)=>n.filter(t=>t.type===e).slice(0,t);return[...e(`ai`,1),...e(`page`,13),...e(`mc`,4),...e(`skill`,6)]}let r=n.map(e=>({it:e,s:Ut(t,e)})).filter(e=>e.s>0);r.sort((e,t)=>t.s-e.s);let i=r.slice(0,24).map(e=>e.it);return i.push({id:`ai:ask`,type:`ai`,icon:`✦`,label:`Preguntar a AITHRA: «${t}»`,hint:`Respuesta al instante en el chat`,run:e=>e.aithra?.open?.(t)}),i}function p(){l=f(o.value),u>=l.length&&(u=l.length-1),u<0&&(u=0);let e=null,t=``;l.forEach((n,r)=>{n.type!==e&&n.id!==`ai:ask`&&(t+=`<li class="palette__group mono" role="presentation">${Vt[n.type]||``}</li>`,e=n.type),t+=`<li class="palette__item${r===u?` is-active`:``}" role="option" id="pal-${r}" data-i="${r}" aria-selected="${r===u}">
        <span class="palette__icon" aria-hidden="true">${Z(n.icon)}</span>
        <span class="palette__txt"><b>${Z(n.label)}</b>${n.hint?`<small>${Z(n.hint)}</small>`:``}</span>
        <span class="palette__go mono" aria-hidden="true">${n.type===`ai`?`Abrir`:n.type===`skill`?`Studio`:`Ir`}</span>
      </li>`}),s.innerHTML=t||`<li class="palette__empty" role="presentation">Sin resultados.</li>`,l.length?o.setAttribute(`aria-activedescendant`,`pal-${u}`):o.removeAttribute(`aria-activedescendant`);let n=l.length;c.textContent=o.value.trim()?`${n} resultado${n===1?``:`s`}`:``}function m(e,t=!0){l.length&&(u=(e+l.length)%l.length,s.querySelectorAll(`.palette__item`).forEach(e=>{let n=+e.dataset.i===u;e.classList.toggle(`is-active`,n),e.setAttribute(`aria-selected`,String(n)),n&&t&&e.scrollIntoView({block:`nearest`})}),o.setAttribute(`aria-activedescendant`,`pal-${u}`))}function h(n){let r=l[n];r&&(_(!1),r.run?r.run({navigate:e,aithra:t}):r.href&&e?.(r.href))}function g(){a.open||(d=document.activeElement,o.value=``,u=0,p(),a.showModal(),document.documentElement.classList.add(`has-palette`),requestAnimationFrame(()=>o.focus()))}function _(e=!0){a.open&&(a.close(),document.documentElement.classList.remove(`has-palette`),e&&d?.focus?.({preventScroll:!0}))}let v=()=>a.open?_():g();return o.addEventListener(`input`,()=>{u=0,p(),s.scrollTop=0}),o.addEventListener(`keydown`,e=>{e.key===`ArrowDown`?(e.preventDefault(),m(u+1)):e.key===`ArrowUp`?(e.preventDefault(),m(u-1)):e.key===`Home`&&e.ctrlKey?(e.preventDefault(),m(0)):e.key===`End`&&e.ctrlKey?(e.preventDefault(),m(l.length-1)):e.key===`Enter`&&(e.preventDefault(),h(u))}),s.addEventListener(`pointermove`,e=>{let t=e.target.closest(`.palette__item`);t&&+t.dataset.i!==u&&m(+t.dataset.i,!1)}),s.addEventListener(`click`,e=>{let t=e.target.closest(`.palette__item`);t&&h(+t.dataset.i)}),a.addEventListener(`click`,e=>{e.target===a&&_()}),a.addEventListener(`cancel`,e=>{e.preventDefault(),_()}),window.addEventListener(`keydown`,e=>{(e.metaKey||e.ctrlKey)&&!e.altKey&&!e.shiftKey&&e.key.toLowerCase()===`k`&&(e.preventDefault(),e.stopPropagation(),v())},!0),document.addEventListener(`click`,e=>{e.target.closest?.(`[data-palette-open]`)&&(e.preventDefault(),g())}),{open:g,close:_,toggle:v}}var Gt=`01·—/<>+×∆◇ABCDEFGHIJKLMNOPQRSTUVWXYZ`;function Kt(e,{duration:t=900,delay:n=0}={}){if(e.dataset.fxScrambled||(e.dataset.fxScrambled=`1`,e.children.length))return;let r=e.textContent;if(!r.trim())return;let i=r.length,a=0,o=0,s=c=>{a||=c;let l=Math.min(1,(c-a-n)/t);if(l<0){o=requestAnimationFrame(s);return}let u=Math.floor(l*i*1.15),d=``;for(let e=0;e<i;e++){let t=r[e];d+=e<u||t===` `||t===`\xA0`?t:Gt[Math.random()*37|0]}e.textContent=d,l<1?o=requestAnimationFrame(s):e.textContent=r};return e.setAttribute(`aria-label`,r),o=requestAnimationFrame(s),()=>{cancelAnimationFrame(o),e.textContent=r}}function qt(e){for(let t=e.parentElement,n=0;t&&n<3;t=t.parentElement,n++){let e=getComputedStyle(t);if(e.overflow===`hidden`||e.overflowY===`hidden`||e.overflow===`clip`||e.clipPath!==`none`)return!0}return!1}var Jt=`.mcs__rail, .home-explore__grid, .fac-grid, .proof__grid, .aca-stats`;function Yt(e,{gsap:t}){t&&(e.__riseGrids=[...e.querySelectorAll(Jt)].map(e=>{let n=[...e.children];return n.forEach(e=>e.classList.remove(`reveal`)),t.set(n,{opacity:0,y:70,rotateX:-14,transformPerspective:900,transformOrigin:`50% 100%`}),{grid:e,cards:n}}).filter(e=>e.cards.length))}function Xt(e,{gsap:t,ScrollTrigger:n}){t&&n&&(e.querySelectorAll(`img`).forEach(e=>{if(e.closest(`[data-fx="none"], .catalog-tray, .enr-opt, .chat, button`))return;let n=e.getBoundingClientRect();n.width<220||n.height<160||qt(e)&&t.fromTo(e,{scale:1.14,yPercent:-4},{scale:1.04,yPercent:4,ease:`none`,scrollTrigger:{trigger:e.parentElement,start:`top bottom`,end:`bottom top`,scrub:.6}})}),e.querySelectorAll(`.eyebrow, .stat b, .aca-stats dt`).forEach(e=>{n.create({trigger:e,start:`top 92%`,once:!0,onEnter:()=>Kt(e,{duration:e.matches(`.eyebrow`)?700:1e3})})}),(e.__riseGrids||[]).forEach(({grid:e,cards:r})=>{n.create({trigger:e,start:`top 90%`,once:!0,onEnter:()=>t.to(r,{opacity:1,y:0,rotateX:0,duration:1.15,ease:`expo.out`,stagger:.08,clearProps:`transform,opacity`})})}))}var Zt=`Dr. to Dr. Academy`;function Qt(e){if(e===`*`)return{pattern:e,match:()=>({}),wildcard:!0};let t=e.split(`/`).filter(Boolean);return{pattern:e,match(e){let n=e.split(`/`).filter(Boolean);if(n.length!==t.length)return null;let r={};for(let e=0;e<t.length;e++){let i=t[e];if(i.startsWith(`:`))try{r[i.slice(1)]=decodeURIComponent(n[e])}catch{return null}else if(i!==n[e])return null}return r}}}var $t=e=>{let t=(`/`+String(e||``).replace(/^\/+/,``)).replace(/\/{2,}/g,`/`);return t.length>1?t.replace(/\/+$/,``):t};function en(e,t){if(!e||t.defaultPrevented||t.button!==0||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||e.hasAttribute(`download`)||e.hasAttribute(`data-no-route`))return!1;let n=e.getAttribute(`target`);if(n&&n!==`_self`)return!1;let r=e.getAttribute(`href`);if(!r||!r.startsWith(`/`)||r.startsWith(`//`)||/^\/api(\/|$|\?)/.test(r))return!1;let i=r.split(/[?#]/)[0].split(`/`).pop();return!/\.[a-z0-9]{1,6}$/i.test(i)}function tn({view:e,routes:t,ctxBase:n={},onRoute:r=()=>{},scrollTo:i}={}){let{gsap:a,ScrollTrigger:o}=n,s=!!n.reduced,c=t.filter(e=>e&&e.path&&e.path!==`*`).map(e=>({page:e,...Qt(e.path)})),l=t.find(e=>e&&e.path===`*`)||{path:`*`,title:`Página no encontrada`,scene:`galaxy`,chapter:`404`,render:()=>`<section class="page-head"><h1 class="h1">Página no encontrada</h1><p class="lead"><a class="link" href="/">Volver al inicio</a></p></section>`},u=i||(e=>{typeof e==`number`?window.scrollTo(0,e):e?.scrollIntoView?.({block:`start`})}),d=null,f=0,p=null,m=!0;`scrollRestoration`in history&&(history.scrollRestoration=`manual`);function h(e){let t=$t(e);for(let e of c){let n=e.match(t);if(n)return{page:e.page,params:n,path:t}}return{page:l,params:{path:t},path:t,missing:!0}}let g=(e,t,n)=>typeof e==`function`?e(t,n):e;function _(e,t,n){let r=``;try{r=g(e.title,t,n)||``}catch{r=``}document.title=r?r.includes(`Dr. to Dr.`)?r:`${r} · ${Zt}`:`${Zt} · Medicina estética, regenerativa y funcional`;let i=``;try{i=g(e.description,t,n)||``}catch{i=``}let a=(e,t)=>document.querySelector(e)?.setAttribute(`content`,t);i&&(a(`meta[name="description"]`,i),a(`meta[property="og:description"]`,i),a(`meta[name="twitter:description"]`,i)),a(`meta[property="og:title"]`,document.title),a(`meta[name="twitter:title"]`,document.title);let o=document.querySelector(`link[rel="canonical"]`);if(o){let e=location.origin;try{e=new URL(o.getAttribute(`href`),location.href).origin}catch{}let t=$t(location.pathname);o.setAttribute(`href`,e+(t===`/`?`/`:t)),a(`meta[property="og:url"]`,o.getAttribute(`href`))}}function v(e){document.querySelectorAll(`[data-nav]`).forEach(t=>{let n=t.getAttribute(`href`)||``,r=n===`/`?e===`/`:e===n||e.startsWith(n+`/`);t.classList.toggle(`is-active`,r),r?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)})}function y(e){return!e||s||!a?Promise.resolve():new Promise(t=>{let n=!1,r=()=>{n||(n=!0,clearTimeout(o),p=null,t())},i=a.to(e,{opacity:0,y:-14,filter:`blur(6px)`,duration:.32,ease:`power2.in`,onComplete:r}),o=setTimeout(()=>{i.kill(),r()},600);p={tween:i,resolve:r}})}function b(e){a&&!s&&a.fromTo(e,{opacity:0,y:18,filter:`blur(8px)`},{opacity:1,y:0,filter:`blur(0px)`,duration:.7,ease:`expo.out`,clearProps:`opacity,transform,filter`})}function x(){if(d){try{d.cleanup?.()}catch(e){console.error(`[router] cleanup`,e)}d.ticks.clear(),d.root.remove(),o?.getAll().forEach(e=>e.kill()),d=null}}function S(e){let t=[...e.querySelectorAll(`.split`)];t.forEach(e=>Rt(e)),!s&&a&&o&&Yt(e,{gsap:a});let n=[...e.querySelectorAll(`.reveal`)];s||!a||!o?n.forEach(e=>{e.style.opacity=1,e.style.transform=`none`}):window.__appReady?C(e,t,n):window.addEventListener(`app:ready`,()=>{e.isConnected&&C(e,t,n)},{once:!0})}function C(e,t,n){try{Xt(e,{gsap:a,ScrollTrigger:o})}catch(e){console.error(`[fx]`,e)}t.forEach(e=>{a.from(e.querySelectorAll(`.w > span`),{yPercent:110,duration:1.2,stagger:.05,ease:`expo.out`,delay:.08,scrollTrigger:{trigger:e,start:`top 90%`}})}),n.length&&o.batch(n,{start:`top 92%`,onEnter:e=>a.to(e,{opacity:1,y:0,duration:1.05,stagger:.07,ease:`expo.out`,overwrite:!0})})}function w(t,n=e){if(!t||t.length<2)return!1;let r=null;try{r=n.querySelector(decodeURIComponent(t))||document.getElementById(decodeURIComponent(t.slice(1)))}catch{r=document.getElementById(t.slice(1))}return r?(u(r,{offset:-90}),!0):!1}async function T(t,{push:i=!0,replace:a=!1,scrollY:s=null}={}){let c=new URL(t,location.origin),g=++f,{page:C,params:T,path:D,missing:O}=h(c.pathname),ee=c.searchParams;if(d&&d.path===D&&d.search===c.search){i&&history[a?`replaceState`:`pushState`]({y:0},``,D+c.search+c.hash),w(c.hash)||u(0,{duration:1.1});return}let k=null,A=C;try{k=C.render(T,ee)}catch(e){console.error(`[router] render`,e),k=null}if(k??=(A=l,l.render({path:D},ee)),i){try{history.replaceState({...history.state||{},y:window.scrollY},``)}catch{}history[a?`replaceState`:`pushState`]({y:0},``,D+c.search+c.hash)}if(p?(p.tween.kill(),p.resolve(),p=null):d&&!m&&await y(d.root),g!==f)return;x();let j=document.createElement(`div`);j.className=`page`,j.dataset.page=(A.path||``).replace(/[/:*]+/g,`-`).replace(/^-|-$/g,``)||`home`,j.innerHTML=k,e.appendChild(j);let M=new Set;d={page:A,root:j,cleanup:null,ticks:M,path:D,search:c.search,params:T,query:ee};let N=A.chapter||``;window.__route={path:D,params:T,chapter:N,query:Object.fromEntries(ee)},_(A,T,ee),v(D),u(0,{immediate:!0});try{r({page:A,path:D,params:T,query:ee,chapter:N,missing:O||A===l,first:m})}catch(e){console.error(`[router] onRoute`,e)}let P={...n,root:j,params:T,query:ee,navigate:E,onTick:e=>(typeof e==`function`&&M.add(e),()=>M.delete(e))};try{let e=A.mount?.(P);d.cleanup=typeof e==`function`?e:null}catch(e){console.error(`[router] mount`,e)}if(S(j),m||b(j),requestAnimationFrame(()=>{g===f&&(o?.refresh(),c.hash?w(c.hash,j):typeof s==`number`&&s>0&&u(s,{immediate:!0}))}),!m){let t=j.querySelector(`h1`)||e;t.hasAttribute(`tabindex`)||t.setAttribute(`tabindex`,`-1`),t.focus({preventScroll:!0})}m=!1,window.dispatchEvent(new CustomEvent(`route:change`,{detail:window.__route}))}function E(e,{replace:t=!1}={}){return T(e,{push:!0,replace:t})}function D(e){let t=e.target.closest?.(`[data-skill]`);if(t&&!e.defaultPrevented&&!t.closest(`[data-skill-ignore]`)&&t.dataset.skill){e.preventDefault();let r={};if(t.dataset.skillInputs)try{r=JSON.parse(t.dataset.skillInputs)||{}}catch{r={}}n.aithra?.runSkill?.(t.dataset.skill,r);return}let r=e.target.closest?.(`a[href]`);if(!r)return;let i=r.getAttribute(`href`);if(i.startsWith(`#`)&&i.length>1&&!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey){let t=document.getElementById(decodeURIComponent(i.slice(1)));if(!t)return;e.preventDefault(),u(t,{offset:-90}),(t.id===`view`||t.hasAttribute(`tabindex`))&&t.focus({preventScroll:!0})}else en(r,e)&&(e.preventDefault(),E(i))}function O(e){let t=new URL(location.href),n=$t(t.pathname);d&&d.path===n&&d.search===t.search?w(t.hash):T(location.href,{push:!1,scrollY:e.state?.y??0})}return document.addEventListener(`click`,D),window.addEventListener(`popstate`,O),{start(){return T(location.href,{push:!1})},navigate:E,tick(e){if(d)for(let t of d.ticks)try{t(e)}catch(e){console.error(`[router] tick`,e),d.ticks.delete(t)}},get current(){return d?{path:d.path,params:d.params,page:d.page,root:d.root}:null},destroy(){document.removeEventListener(`click`,D),window.removeEventListener(`popstate`,O),x()}}}var nn=[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],rn=[`ENE`,`FEB`,`MAR`,`ABR`,`MAY`,`JUN`,`JUL`,`AGO`,`SEP`,`OCT`,`NOV`,`DIC`],an=e=>new Date(e+`T00:00:00`),on=e=>an(e.start).getMonth(),sn=e=>Math.round((an(e.end)-an(e.start))/864e5)+1,cn=e=>V.indexOf(e)+1,ln=e=>`MC-0`+cn(e),un=e=>/est[eé]tica/i.test(e.area),dn=e=>e.seats?`${e.seats} médicos`+(e.online?` · ${e.online.seats} online`:``):`Cupo limitado`,fn=e=>e.speakers[0]+(e.speakers.length>1?` +`+(e.speakers.length-1):``),pn=(e=Date.now())=>[...V].sort((e,t)=>e.start.localeCompare(t.start)).find(t=>an(t.start).getTime()+864e5>e)||null,mn=(e,t)=>`data-skill="${e}" data-skill-inputs='${Z(JSON.stringify(t))}'`;function hn(e,t=Date.now()){let n=Math.max(0,an(e).getTime()-t);return{done:n===0,d:Math.floor(n/864e5),h:Math.floor(n%864e5/36e5),m:Math.floor(n%36e5/6e4),s:Math.floor(n%6e4/1e3)}}var gn=e=>String(e).padStart(2,`0`);function _n(e,t=``){let n=hn(e.start);return`<div class="mc-cd ${t}" data-countdown="${e.start}" role="timer" aria-label="Faltan ${n.d} días para ${Z(e.title)}">
    <div class="mc-cd__u"><b data-cd="d">${n.d}</b><span>días</span></div>
    <div class="mc-cd__u"><b data-cd="h">${gn(n.h)}</b><span>horas</span></div>
    <div class="mc-cd__u"><b data-cd="m">${gn(n.m)}</b><span>min</span></div>
    <div class="mc-cd__u mc-cd__u--s" aria-hidden="true"><b data-cd="s">${gn(n.s)}</b><span>seg</span></div>
  </div>`}function vn(e){let t=[...e.querySelectorAll(`[data-countdown]`)];if(!t.length)return()=>{};let n=()=>t.forEach(e=>{let t=hn(e.dataset.countdown);[`d`,`h`,`m`,`s`].forEach(n=>{let r=e.querySelector(`[data-cd="${n}"]`),i=n===`d`?String(t[n]):gn(t[n]);r&&r.textContent!==i&&(r.textContent=i)})});n();let r=setInterval(n,1e3);return()=>clearInterval(r)}function yn(e,{compare:t=!1,compact:n=!1}={}){let r=e.seats?Math.round((1-Math.min(e.seats,30)/34)*100):40,i=`/masterclasses/${e.id}`;return`<article class="card mc catalog-card${n?` catalog-card--compact`:``} reveal" data-id="${e.id}" data-area="${Z(e.area)}">
    <a class="mc__media" href="${i}" data-route tabindex="-1" aria-hidden="true">
      <img src="${Z(e.cover)}" alt="" loading="lazy" decoding="async" />
      <span class="mc__code mono">${ln(e)}</span>
      <span class="mc__area mono">${Z(e.area)}</span>
      <span class="mc__date">${Z(e.shortDate)}</span>
    </a>
    <div class="mc__body">
      <h3 class="mc__title"><a href="${i}" data-route>${Z(e.title)}</a></h3>
      <p class="mc__tag">${Z(e.tagline)}</p>
      ${n?``:`<div class="mc__meta mono"><span>${Z(e.mode)}</span><span>${Z(dn(e))}</span><span>${Z(fn(e))}</span></div>
      <div class="seats" aria-hidden="true"><i style="width:${r}%"></i></div>`}
      <div class="mc__price"><s>${q(e.price)}</s><b>${q(e.earlyPrice)}</b><small>PREVENTA −15%</small></div>
      <div class="mc__actions">
        <a class="btn btn--primary btn--sm magnetic" href="${i}" data-route>Ver masterclass</a>
        <button type="button" class="btn btn--ghost btn--sm" data-aithra-open="Cuéntame de ${Z(e.title)}">Preguntar a AITHRA</button>
        ${t?`<label class="catalog-compare"><input type="checkbox" value="${e.id}" data-compare /><span>Comparar</span></label>`:``}
      </div>
    </div>
  </article>`}var bn=e=>e.toLowerCase().normalize(`NFD`).replace(/\p{Diacritic}/gu,``),xn=[{v:`all`,label:`Todas`},{v:`estetica`,label:`Estética`},{v:`regenerativa`,label:`Regenerativa`}],Sn=[{v:`all`,label:`Todas`},{v:`presencial`,label:`Presencial`},{v:`online`,label:`Online`}],Cn=()=>[...new Set(V.map(on))].sort((e,t)=>e-t),wn=(e,t,n)=>`
  <div class="catalog-filter">
    <span class="catalog-filter__label mono" id="f-${e}">${t}</span>
    <div class="filters" role="group" aria-labelledby="f-${e}" data-fgroup="${e}">
      ${n.map((e,t)=>`<button type="button" aria-pressed="${t===0}" data-v="${e.v}">${Z(e.label)}</button>`).join(``)}
    </div>
  </div>`;function Tn(e,t){return!(t.area!==`all`&&!bn(e.area).includes(t.area)||t.mode===`online`&&!e.online||t.mode===`presencial`&&!/presencial/i.test(e.mode)||t.month!==`all`&&on(e)!==+t.month)}function En(e){let t=(t,n)=>`<tr><th scope="row" class="mono">${t}</th>${e.map(e=>`<td>${n(e)}</td>`).join(``)}</tr>`,n=Math.min(...e.map(e=>e.earlyPrice));return`
  <div class="catalog-table-wrap" tabindex="0" role="region" aria-label="Tabla comparativa">
    <table class="catalog-table">
      <caption class="mc-sr-only">Comparativa de ${e.length} masterclasses</caption>
      <thead><tr><td></td>${e.map(e=>`<th scope="col"><span class="mono">${ln(e)} · ${Z(e.area)}</span><a href="/masterclasses/${e.id}" data-route>${Z(e.title)}</a></th>`).join(``)}</tr></thead>
      <tbody>
        ${t(`Fechas`,e=>Z(e.dates))}
        ${t(`Duración`,e=>`${sn(e)} días`)}
        ${t(`Modalidad`,e=>Z(e.mode))}
        ${t(`Cupo`,e=>Z(dn(e)))}
        ${t(`Precio de lista`,e=>q(e.price))}
        ${t(`Preventa −15%`,e=>`<b class="${e.earlyPrice===n?`is-best`:``}">${q(e.earlyPrice)}</b>`)}
        ${t(`Online`,e=>e.online?`${q(e.online.earlyPrice)} preventa<br><span class="muted tiny">lista ${q(e.online.price)}</span>`:`<span class="muted">Solo presencial</span>`)}
        ${t(`Práctica con paciente`,e=>un(e)?`Uno a uno`:`<span class="muted">—</span>`)}
        ${t(`Imparte`,e=>e.speakers.map(Z).join(`<br>`))}
        ${t(`Temas clave`,e=>`<ul>${e.learn.slice(0,3).map(e=>`<li>${Z(e)}</li>`).join(``)}</ul>`)}
        ${t(``,e=>`<a class="btn btn--ghost btn--sm" href="/masterclasses/${e.id}" data-route>Ver detalle</a>`)}
      </tbody>
    </table>
  </div>`}var Dn={path:`/masterclasses`,title:`Masterclasses 2027 · Dr. to Dr. Academy`,description:`Catálogo de masterclasses 2027 en medicina estética y regenerativa: fechas, precios, modalidades y comparador. Sede INSIDERS, Guadalajara.`,scene:`prism`,chapter:`Masterclasses`,render(){let e=Cn();return`
    <header class="page-head">
      <p class="eyebrow mono">— Calendario 2027 · Sede INSIDERS, Guadalajara</p>
      <h1 class="h1 split" tabindex="-1">Masterclasses <em>2027.</em></h1>
      <p class="lead">${V.length} experiencias intensivas con validez SEP, grupos reducidos y práctica uno a uno. Filtra, compara y elige la tuya.</p>
      <div class="early-offer"><strong>15%</strong><span>de descuento<small>por inscripción anticipada</small></span></div>
    </header>

    <section class="catalog" aria-labelledby="catTitle">
      <h2 class="mc-sr-only" id="catTitle">Catálogo de masterclasses</h2>
      <div class="catalog-toolbar reveal">
        ${wn(`area`,`Área`,xn)}
        ${wn(`mode`,`Modalidad`,Sn)}
        ${wn(`month`,`Mes`,[{v:`all`,label:`Todos`},...e.map(e=>({v:String(e),label:nn[e][0].toUpperCase()+nn[e].slice(1)}))])}
      </div>
      <p class="catalog-count mono" aria-live="polite" data-count>${V.length} masterclasses</p>
      <div class="mcs__rail catalog-grid" data-grid>
        ${V.map(e=>yn(e,{compare:!0})).join(``)}
      </div>
      <div class="catalog-empty card" data-empty hidden>
        <p>Ninguna masterclass coincide con esos filtros.</p>
        <div class="catalog-empty__actions">
          <button type="button" class="btn btn--ghost btn--sm" data-reset>Quitar filtros</button>
          <button type="button" class="btn btn--ghost btn--sm" data-aithra-open="¿Qué masterclass me conviene?">Pedirle una sugerencia a AITHRA</button>
        </div>
      </div>
      <p class="mcs__note mono">Inscripción anticipada −15% · 3 y 6 MSI (excepto AMEX) · Apartado 30% · Certificado con validez SEP</p>
    </section>

    <section class="catalog-compare-sec" id="comparar" data-compare-sec hidden aria-labelledby="cmpTitle">
      <header class="sec-head sec-head--row">
        <div>
          <p class="eyebrow mono">— Comparador</p>
          <h2 class="h2" id="cmpTitle" tabindex="-1">Lado a <em>lado.</em></h2>
        </div>
        <div class="catalog-compare-sec__actions" data-compare-actions></div>
      </header>
      <div data-compare-out></div>
    </section>

    <section class="catalog-pay" aria-labelledby="payTitle">
      <div class="catalog-pay__card card reveal">
        <div class="catalog-pay__head">
          <p class="eyebrow mono">— Formas de pago</p>
          <h2 class="h2" id="payTitle">Invierte a <em>tu ritmo.</em></h2>
          <p class="muted">${Z(M.early)}</p>
        </div>
        <ol class="catalog-pay__list">
          ${M.options.map((e,t)=>`<li><span class="mono">0${t+1}</span><p>${Z(e)}</p></li>`).join(``)}
        </ol>
        <dl class="catalog-pay__facts">
          <div><dt class="mono">Métodos</dt><dd>${Z(M.methods)}</dd></div>
          <div><dt class="mono">Factura</dt><dd>${Z(M.invoice)}</dd></div>
          <div><dt class="mono">Dudas</dt><dd>${Z(j.hours)}</dd></div>
        </dl>
        <div class="catalog-pay__ctas">
          <a class="btn btn--primary magnetic" href="/inscripcion" data-route>Iniciar inscripción</a>
          <button type="button" class="btn btn--ghost" ${mn(`simulador-inversion`,{masterclasses:[V[0].id]})}>Simular mi inversión con AITHRA</button>
        </div>
      </div>
    </section>`},mount(e){let{root:t}=e,n=[],r=(e,t,r,i)=>{e.addEventListener(t,r,i),n.push(()=>e.removeEventListener(t,r,i))},i={area:`all`,mode:`all`,month:`all`},a=[...t.querySelectorAll(`.catalog-card`)],o=t.querySelector(`[data-count]`),s=t.querySelector(`[data-empty]`),c=()=>{let t=0;a.forEach(e=>{let n=Tn(V.find(t=>t.id===e.dataset.id),i);e.classList.toggle(`is-hidden`,!n),n&&(t++,e.style.opacity=1,e.style.transform=``)}),o.textContent=t===1?`1 masterclass`:`${t} masterclasses`,s.hidden=t>0,e.ScrollTrigger?.refresh()},l=(e,t)=>{e.querySelectorAll(`button`).forEach(e=>{let n=e.dataset.v===t;e.setAttribute(`aria-pressed`,String(n))})};t.querySelectorAll(`[data-fgroup]`).forEach(e=>r(e,`click`,t=>{let n=t.target.closest(`button`);n&&(i[e.dataset.fgroup]=n.dataset.v,l(e,n.dataset.v),c())})),r(t.querySelector(`[data-reset]`),`click`,()=>{Object.keys(i).forEach(e=>i[e]=`all`),t.querySelectorAll(`[data-fgroup]`).forEach(e=>l(e,`all`)),c()});let u=[],d=document.createElement(`div`);d.className=`catalog-tray`,d.setAttribute(`role`,`region`),d.setAttribute(`aria-label`,`Masterclasses seleccionadas para comparar`),d.hidden=!0,document.body.appendChild(d),n.push(()=>d.remove());let f=t.querySelector(`[data-compare-sec]`),p=t.querySelector(`[data-compare-out]`),m=t.querySelector(`[data-compare-actions]`),h=[...t.querySelectorAll(`[data-compare]`)],g=()=>{d.hidden=u.length===0;let e=u.map(e=>V.find(t=>t.id===e));d.innerHTML=`
        <div class="catalog-tray__items">
          <span class="mono catalog-tray__n">${u.length}/4</span>
          ${e.map(e=>`<span class="catalog-tray__chip"><img src="${Z(e.card||e.cover)}" alt="" />${Z(e.title)}<button type="button" aria-label="Quitar ${Z(e.title)}" data-untray="${e.id}">✕</button></span>`).join(``)}
          ${u.length<2?`<span class="tiny muted">Elige al menos 2</span>`:``}
        </div>
        <button type="button" class="btn btn--primary btn--sm" data-do-compare ${u.length<2?`disabled aria-disabled="true"`:``}>Comparar</button>`,h.forEach(e=>{e.checked=u.includes(e.value),e.disabled=!e.checked&&u.length>=4}),document.body.classList.toggle(`has-catalog-tray`,!d.hidden)};n.push(()=>document.body.classList.remove(`has-catalog-tray`));let _=()=>{if(u.length<2)return;let n=u.map(e=>V.find(t=>t.id===e));p.innerHTML=En(n),m.innerHTML=`
        <button type="button" class="btn btn--primary btn--sm magnetic" ${mn(`comparador`,{masterclasses:[...u]})}><span class="mini-aithra" aria-hidden="true"><i></i><i></i></span>Análisis con AITHRA</button>
        <button type="button" class="btn btn--ghost btn--sm" data-clear-compare>Limpiar</button>`,f.hidden=!1,e.ScrollTrigger?.refresh(),f.scrollIntoView({behavior:e.reduced?`auto`:`smooth`,block:`start`}),t.querySelector(`#cmpTitle`).focus({preventScroll:!0})};return r(t,`change`,e=>{let t=e.target.closest(`[data-compare]`);if(!t)return;let n=u.indexOf(t.value);t.checked&&n<0&&u.length<4&&u.push(t.value),!t.checked&&n>=0&&u.splice(n,1),g()}),r(d,`click`,e=>{let t=e.target.closest(`[data-untray]`);t?(u.splice(u.indexOf(t.dataset.untray),1),g()):e.target.closest(`[data-do-compare]`)&&_()}),r(t,`click`,t=>{t.target.closest(`[data-clear-compare]`)&&(u.length=0,g(),f.hidden=!0,p.innerHTML=``,e.ScrollTrigger?.refresh())}),()=>n.forEach(e=>e())}},On=`No enseñamos técnicas. Formamos criterio. La ciencia y la anatomía se convierten en valor real para tu práctica, tu crecimiento y el bienestar de tus pacientes. Una comunidad de élite que comparte experiencias, resuelve dudas y crece unida.`,kn=new Set([`criterio.`,`comunidad`,`élite`,`valor`,`real`]),An,jn=()=>An||=[Ke({width:1.4,stroke:`#9cc2ff`,opts:{tri:0,side:16,samples:10}}),Ke({width:1.4,stroke:`#9cc2ff`,opts:{tri:16,side:0,samples:10}}),Ke({width:1.4,stroke:`#9cc2ff`,opts:{tri:8,side:8,samples:10}})],Mn=[{href:`/masterclasses`,k:`Catálogo 2027`,t:`Masterclasses`,d:`Filtra, compara y calcula tu inversión.`,img:`/images/masterclass-cover.webp`},{href:`/universo`,k:`Mundo 3D`,t:`Universo`,d:`Recorre la academia como una constelación interactiva.`,img:`/images/galaxy-bg.webp`},{href:`/studio`,k:`Inteligencia artificial`,t:`AITHRA Studio`,d:`Más de 15 habilidades que producen planes, quizzes, tablas y borradores.`,img:null},{href:`/comunidad`,k:`México y Latinoamérica`,t:`Comunidad`,d:`Alumnos, eventos y testimonios de colegas.`,img:`/images/nosotros-comunidad.webp`},{href:`/ciencia`,k:`Blog`,t:`Ciencia`,d:`Evidencia aplicada, explicada y lista para repasar.`,img:`/images/blog-polinucleotidos.webp`},{href:`/academia`,k:`Fundadora y método`,t:`Academia`,d:`Dra. Alex Castro, la sede INSIDERS y nuestro estándar.`,img:`/images/bio-dra-alex-2.webp`}],Nn=[{id:`ruta-aprendizaje`,ic:`◎`,t:`Ruta de aprendizaje 2027`,d:`Tu camino de masterclasses según perfil, meta y presupuesto, con fechas e inversión total.`,inputs:{}},{id:`comparador`,ic:`⇄`,t:`Comparador`,d:`Dos a cuatro masterclasses lado a lado, con un veredicto claro.`,inputs:{masterclasses:[`belleza-con-proposito`,`toxina-master`]}},{id:`entrenador`,ic:`✓`,t:`Entrenador de estudio`,d:`Quizzes con explicación y tarjetas de repaso por tema.`,inputs:{tema:`toxina`}},{id:`handout-paciente`,ic:`❡`,t:`Material para tu paciente`,d:`Hojas educativas claras e imprimibles, sin promesas ni dosis.`,inputs:{}}],Pn={path:`/`,title:`Dr. to Dr. Academy · Medicina estética, regenerativa y funcional`,description:`Academia de élite por y para doctores. Masterclasses 2027 con validez SEP, práctica uno a uno y AITHRA Studio, la inteligencia artificial de la comunidad.`,scene:`homeLogo`,chapter:`Inicio`,render(){let e=pn()||V[0],t=jn(),n=new Date(e.start+`T00:00:00`);return`
    <section class="hero home-hero" aria-labelledby="homeTitle">
      <div class="home-hero__symbol" aria-hidden="true">${Ke({width:1.2,opts:{radial:!0,side:38,tri:32,samples:12}})}</div>
      <div class="hero__badge reveal">
        <span class="dot"></span>
        <span class="mono">Próxima · ${Z(e.title)} · ${Z(e.shortDate)} ${n.getFullYear()}</span>
      </div>
      <h1 class="hero__title" id="homeTitle" tabindex="-1">
        <span class="line"><span>La medicina del futuro</span></span>
        <span class="line"><span>se aprende <em>entre colegas.</em></span></span>
      </h1>
      <p class="hero__lead reveal">Domina las técnicas más avanzadas en medicina estética, regenerativa y funcional. Una academia por y para doctores, con validez SEP y práctica uno a uno.</p>
      <div class="early-offer"><strong>15%</strong><span>de descuento<small>por inscripción anticipada</small></span></div>
      <div class="hero__ctas reveal">
        <a class="btn btn--primary magnetic" href="/masterclasses" data-route>Explorar masterclasses 2027</a>
        <a class="btn btn--ghost magnetic" href="/studio" data-route><span class="mini-aithra" aria-hidden="true"><i></i><i></i></span>Abrir AITHRA Studio</a>
      </div>
      <div class="hero__scroll mono" aria-hidden="true">SCROLL <span>↓</span></div>
    </section>

    <section class="proof home-proof" aria-label="Datos clave">
      <div class="proof__grid">${N.map(e=>`<div class="stat reveal"><b>${Z(e.value)}</b><span>${Z(e.label)}</span></div>`).join(``)}</div>
    </section>

    <section class="manifesto home-manifesto" aria-label="Manifiesto">
      <div class="manifesto__sticky">
        <p class="eyebrow mono">— Más que una academia</p>
        <p class="manifesto__text">${On.split(/\s+/).map(e=>`<span class="mw${kn.has(e)?` is-em`:``}">${Z(e)}</span>`).join(` `)}</p>
      </div>
    </section>

    <section class="pillars home-pillars" aria-labelledby="homePillars">
      <header class="sec-head">
        <p class="eyebrow mono">— Tres disciplinas, un estándar</p>
        <h2 class="h2 split" id="homePillars">Medicina con <em>propósito.</em></h2>
      </header>
      <div class="pillars__grid">
        ${oe.map((e,n)=>`<article class="card pillar reveal">
          <img class="pillar__photo" src="${Z(e.image)}" alt="" loading="lazy" decoding="async" />
          ${t[n]}<span class="pillar__n">${Z(e.n)}</span><h3>${Z(e.title)}</h3><p>${Z(e.text)}</p></article>`).join(``)}
      </div>
    </section>

    <section class="home-next" aria-labelledby="homeNext">
      <header class="sec-head sec-head--row">
        <div>
          <p class="eyebrow mono">— Próxima masterclass</p>
          <h2 class="h2 split" id="homeNext">Empieza <em>en ${nn[n.getMonth()]}.</em></h2>
        </div>
        <a class="link mono" href="/calendario" data-route>Calendario 2027 →</a>
      </header>
      <article class="home-next__card card reveal">
        <a class="home-next__media" href="/masterclasses/${e.id}" data-route tabindex="-1" aria-hidden="true">
          <img src="${Z(e.cover)}" alt="" loading="lazy" decoding="async" />
          <span class="mc__date">${Z(e.shortDate)}</span>
        </a>
        <div class="home-next__body">
          <span class="mono home-next__k">${ln(e)} · ${Z(e.area)} · ${Z(e.mode)}</span>
          <h3><a href="/masterclasses/${e.id}" data-route>${Z(e.title)}</a></h3>
          <p class="muted">${Z(e.tagline)}. ${Z(e.dates)} · ${Z(dn(e))}.</p>
          ${_n(e,`home-cd`)}
          <div class="mc__price"><s>${q(e.price)}</s><b>${q(e.earlyPrice)}</b><small>PREVENTA −15%</small></div>
          <div class="mc__actions">
            <a class="btn btn--primary btn--sm magnetic" href="/masterclasses/${e.id}" data-route>Ver masterclass</a>
            <a class="btn btn--ghost btn--sm" href="/inscripcion?mc=${e.id}" data-route>Inscribirme</a>
          </div>
        </div>
      </article>
    </section>

    <section class="home-explore" aria-labelledby="homeExplore">
      <header class="sec-head">
        <p class="eyebrow mono">— Explora la academia</p>
        <h2 class="h2 split" id="homeExplore">Un sitio, <em>muchos mundos.</em></h2>
      </header>
      <ul class="home-explore__grid">
        ${Mn.map((e,n)=>`<li class="reveal">
          <a class="home-tile card${n===0?` home-tile--xl`:``}${e.img?``:` home-tile--ai`}" href="${e.href}" data-route>
            ${e.img?`<img src="${e.img}" alt="" loading="lazy" decoding="async" />`:`<span class="home-tile__ai" aria-hidden="true">${t[2]}<span class="mini-aithra"><i></i><i></i></span></span>`}
            <span class="home-tile__txt">
              <span class="mono">${e.k}</span>
              <b>${e.t}</b>
              <span class="home-tile__d">${e.d}</span>
            </span>
            <span class="home-tile__go" aria-hidden="true">→</span>
          </a>
        </li>`).join(``)}
      </ul>
    </section>

    <section class="home-voices" aria-labelledby="homeVoices">
      <header class="sec-head">
        <p class="eyebrow mono">— Comunidad</p>
        <h2 class="h2 split" id="homeVoices">Lo dicen <em>tus colegas.</em></h2>
      </header>
      <div class="home-voices__grid">
        ${F.slice(0,2).map(e=>`<figure class="card voice reveal">
          <img src="${Z(e.photo)}" alt="" loading="lazy" decoding="async" />
          <div class="voice__body"><span class="stars" role="img" aria-label="5 de 5">★★★★★</span><blockquote><p>“${Z(e.quote)}”</p></blockquote><figcaption><b>${Z(e.name)}</b><span>${Z(e.place)}</span></figcaption></div>
        </figure>`).join(``)}
      </div>
      <p class="home-voices__more"><a class="link mono" href="/comunidad" data-route>Más historias de la comunidad →</a></p>
    </section>

    <section class="home-studio" aria-labelledby="homeStudio">
      <div class="home-studio__card">
        <div class="home-studio__head">
          <p class="eyebrow mono">— AITHRA Studio</p>
          <h2 class="h2 split" id="homeStudio">Tu estudio de <em>inteligencia artificial.</em></h2>
          <p class="lead">AITHRA ya no solo responde: produce. Planes, comparativas, quizzes, materiales para pacientes y borradores que puedes copiar, descargar, refinar y guardar en tu biblioteca.</p>
          <div class="home-studio__ctas">
            <a class="btn btn--primary magnetic" href="/studio" data-route>Entrar a Studio</a>
            <a class="btn btn--ghost" href="/aithra" data-route>Conoce lo que puede hacer</a>
          </div>
        </div>
        <ul class="home-studio__skills">
          ${Nn.map(e=>`<li class="reveal"><button type="button" class="home-skill" ${mn(e.id,e.inputs)}>
            <span class="home-skill__ic" aria-hidden="true">${e.ic}</span>
            <span class="home-skill__txt"><b>${e.t}</b><span>${e.d}</span></span>
            <span class="home-skill__go mono" aria-hidden="true">Probar →</span>
          </button></li>`).join(``)}
        </ul>
        <p class="tiny muted home-studio__legal">Asistente educativo con IA: puede equivocarse y no sustituye el juicio clínico.</p>
      </div>
    </section>

    <section class="home-cta" aria-labelledby="homeCta">
      <div class="contact__card home-cta__card">
        <div class="home-cta__photos" aria-hidden="true">
          ${[1,2,3,4].map(e=>`<img src="/images/alumnos-${e}.webp" alt="" loading="lazy" decoding="async" />`).join(``)}
        </div>
        <p class="eyebrow mono">— Cupo limitado por grupo</p>
        <h2 class="h2 split" id="homeCta">Agrega vanguardia <em>a tu técnica.</em></h2>
        <p class="muted">Elige tu masterclass, tu modalidad y tu forma de pago en menos de dos minutos.</p>
        <div class="contact__actions">
          <a class="btn btn--primary magnetic" href="/inscripcion" data-route>Reservar mi lugar</a>
          <a class="btn btn--ghost magnetic" href="/calendario" data-route>Ver fechas 2027</a>
        </div>
      </div>
    </section>`},mount(e){let{root:t,gsap:n,ScrollTrigger:r,reduced:i}=e,a=[];if(!i&&n){let e=t.querySelectorAll(`.hero__title .line > span`),r=null,i=()=>{r=n.fromTo(e,{yPercent:110},{yPercent:0,duration:1.3,stagger:.12,ease:`expo.out`,delay:.15})};window.__appReady?i():(n.set(e,{yPercent:110}),window.addEventListener(`app:ready`,i,{once:!0}),a.push(()=>window.removeEventListener(`app:ready`,i))),a.push(()=>r?.kill())}let o=[...t.querySelectorAll(`.home-manifesto .mw`)];if(i||!r)o.forEach(e=>e.classList.add(`is-lit`));else{let e=r.create({trigger:t.querySelector(`.home-manifesto`),start:`top top`,end:`bottom bottom`,scrub:!0,onUpdate:e=>{let t=Math.round(e.progress*1.15*o.length);o.forEach((e,n)=>e.classList.toggle(`is-lit`,n<t))}});a.push(()=>e.kill())}return a.push(vn(t)),()=>a.forEach(e=>e&&e())}},Fn=[{v:`1`,label:`Contado`},{v:`3`,label:`3 MSI`},{v:`6`,label:`6 MSI`},{v:`ap`,label:`Apartado 30%`}];function In(e,t){let n=t.mod===`online`&&!!e.online,r=n?e.online:e,i=t.tier===`early`?r.earlyPrice:r.price,a=r.price-r.earlyPrice;if(t.plan===`ap`){if(n)return{available:!1,total:i,headline:`No disponible en online`,detail:`La modalidad online se paga de contado o a MSI.`,schedule:[]};let e=Math.round(i*.3),t=Math.round(i*.35);return{available:!0,total:i,headline:`${q(e)} para apartar`,detail:`+ 2 pagos de ${q(t)} · liquidar 30 días antes`,schedule:[{label:`Apartado (30%)`,amount:e},{label:`Segundo pago (35%)`,amount:t},{label:`Tercer pago (35%), a más tardar 30 días antes`,amount:t}]}}if(t.plan===`1`)return{available:!0,total:i,headline:q(i),detail:`Un solo pago · ${t.tier===`early`?`ahorras `+q(a):`precio de lista`}`,schedule:[{label:`Pago único`,amount:i}]};let o=+t.plan,s=Math.round(i/o);return{available:!0,total:i,headline:`${q(s)} / mes`,detail:`${o} meses sin intereses · total ${q(i)} · excepto AMEX`,schedule:Array.from({length:o},(e,t)=>({label:`Mensualidad ${t+1}`,amount:s}))}}var Ln=(e,t,n,r)=>`
  <div class="calc__opts" role="group" aria-label="${t}" data-group="${e}">
    ${n.map(e=>`<button type="button" aria-pressed="${e.v===r}" data-v="${e.v}">${e.label}</button>`).join(``)}
  </div>`;function Rn(e){return`
  <div class="calc mcd-calc" data-calc="${e.id}">
    <p class="mono" style="color:var(--ice);margin:0">Calcula tu inversión</p>
    ${e.online?Ln(`mod`,`Modalidad`,[{v:`presencial`,label:`Presencial`},{v:`online`,label:`Online`}],`presencial`):``}
    ${Ln(`tier`,`Precio`,[{v:`early`,label:`Preventa −15%`},{v:`list`,label:`Precio de lista`}],`early`)}
    ${Ln(`plan`,`Forma de pago`,Fn,`1`)}
    <div class="calc__out" data-calc-out aria-live="polite"></div>
    <p class="tiny muted mcd-calc__note">Cálculo de referencia con los precios publicados. ${M.methods}</p>
  </div>`}function zn(e,t){let n=e.querySelector(`[data-calc="${t.id}"]`)||e.querySelector(`[data-calc]`);if(!n)return()=>{};let r=n.querySelector(`[data-calc-out]`),i={mod:`presencial`,tier:`early`,plan:`1`},a=()=>{let e=In(t,i);r.innerHTML=`${e.headline}<small>${e.detail}</small>`},o=e=>{let t=e.target.closest(`.calc__opts button`);if(!t)return;let n=t.closest(`.calc__opts`);n.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===t))),i[n.dataset.group]=t.dataset.v,a()};return n.addEventListener(`click`,o),a(),()=>n.removeEventListener(`click`,o)}var Bn=e=>V.find(t=>t.id===e),Vn={"regenerativa-360":`regenerativa`,"belleza-con-proposito":`hialuronico`,"toxina-master":`toxina`,"futuro-es-ahora":`bioestimuladores`};function Hn(e){let t=[{k:`Certificación`,t:`Validez oficial ante la SEP`,d:`Todas las masterclasses cuentan con validez oficial.`}];return un(e)&&t.push({k:`Práctica`,t:`Uno a uno con paciente`,d:`Enfoque práctico con paciente y supervisión directa, en grupo reducido.`}),e.seats&&t.push({k:`Grupo`,t:`Grupo reducido · ${e.seats} médicos`,d:e.online?`Presencial: ${e.seats} lugares. Online en vivo: ${e.online.seats} lugares.`:`Cupo limitado para una atención personalizada.`}),t.push({k:`Sede`,t:`INSIDERS · Guadalajara`,d:j.address}),e.online&&t.push({k:`Online`,t:`También en vivo online`,d:`Precio online: ${q(e.online.earlyPrice)} en preventa (lista ${q(e.online.price)}).`}),t.push({k:`Pagos`,t:`3 y 6 meses sin intereses`,d:`Con todas las tarjetas de crédito, excepto American Express.`}),t}function Un(e){return ne.filter(t=>!t.q.toLowerCase().includes(`practicar`)||un(e))}function Wn(e){let t=zt(e);return t?`<li class="mcd-speaker card reveal">
    <a href="/claustro/${Z(t.id)}" data-route class="mcd-speaker__link">
      <img src="${Z(t.photo)}" alt="" loading="lazy" decoding="async" />
      <div><b>${Z(t.name)}</b><span class="muted tiny">${Z(t.role)}</span><span class="link tiny">Ver perfil →</span></div>
    </a>
  </li>`:`<li class="mcd-speaker card reveal"><div class="mcd-speaker__ph" aria-hidden="true">✦</div><div><b>${Z(e)}</b><span class="muted tiny">Claustro invitado</span></div></li>`}var Gn={path:`/masterclasses/:id`,title:e=>{let t=Bn(e.id);return t?`${t.title} · Masterclass 2027 · Dr. to Dr. Academy`:`Masterclass no encontrada · Dr. to Dr. Academy`},description:e=>{let t=Bn(e.id);return t?`${t.tagline}. ${t.dates}, ${t.mode}. ${t.summary}`.slice(0,300):`Masterclass no encontrada.`},scene:`prism`,chapter:`Masterclasses`,render(e){let t=Bn(e.id);if(!t)return null;let n=V.filter(e=>e.id!==t.id),r=n.find(e=>e.area===t.area)||n[0],i=`/inscripcion?mc=${encodeURIComponent(t.id)}`,a=ut(`Hola, quiero información de ${t.title} (${t.dates}).`),o=sn(t);return`
    <article class="mcd">
      <nav class="mcd-crumbs mono" aria-label="Ruta de navegación">
        <ol><li><a href="/" data-route>Inicio</a></li><li><a href="/masterclasses" data-route>Masterclasses</a></li><li aria-current="page">${Z(t.title)}</li></ol>
      </nav>

      <header class="mcd-hero">
        <div class="mcd-hero__media" aria-hidden="true"><img src="${Z(t.cover)}" alt="" fetchpriority="high" /></div>
        <div class="mcd-hero__inner">
          <p class="eyebrow mono">${ln(t)} · ${Z(t.area)} · ${Z(t.mode)}</p>
          <h1 class="h1 mcd-hero__title" tabindex="-1">${Z(t.title)}</h1>
          <p class="mcd-hero__tag">${Z(t.tagline)}.</p>
          <div class="mcd-hero__row">
            <p class="mcd-hero__date"><span>${Z(t.shortDate)}</span><small class="mono">2027 · ${o} días · Guadalajara</small></p>
            <div class="mcd-hero__ctas">
              <a class="btn btn--primary magnetic" href="${i}" data-route>Inscríbete</a>
              ${t.trailer?`<a class="btn btn--ghost" href="${Z(t.trailer)}" target="_blank" rel="noopener">▶ Ver trailer</a>`:``}
              <button type="button" class="btn btn--ghost" data-aithra-open="Tengo dudas sobre ${Z(t.title)}"><span class="mini-aithra" aria-hidden="true"><i></i><i></i></span>Preguntar a AITHRA</button>
            </div>
          </div>
        </div>
      </header>

      <div class="mcd-layout">
        <div class="mcd-main">
          <section class="mcd-sec" aria-labelledby="mcdSum">
            <p class="eyebrow mono" id="mcdSum">— Resumen</p>
            <p class="mcd-summary reveal">${Z(t.summary)}</p>
            <dl class="facts mcd-facts reveal">
              <div><dt class="mono">Fechas</dt><dd>${Z(t.dates)}</dd></div>
              <div><dt class="mono">Modalidad</dt><dd>${Z(t.mode)}</dd></div>
              <div><dt class="mono">Sede</dt><dd>${Z(j.venue)}</dd></div>
              <div><dt class="mono">Cupo</dt><dd>${Z(dn(t))}</dd></div>
            </dl>
          </section>

          <section class="mcd-sec" aria-labelledby="mcdLearn">
            <p class="eyebrow mono">— Programa</p>
            <h2 class="h2 mcd-h2" id="mcdLearn">Lo que <em>aprenderás.</em></h2>
            <ol class="mcd-learn">
              ${t.learn.map((e,t)=>`<li class="reveal"><span class="mono">${String(t+1).padStart(2,`0`)}</span><p>${Z(e)}</p></li>`).join(``)}
            </ol>
          </section>

          <section class="mcd-sec" aria-labelledby="mcdInc">
            <p class="eyebrow mono">— Qué incluye</p>
            <h2 class="h2 mcd-h2" id="mcdInc">Todo lo que <em>necesitas.</em></h2>
            <ul class="mcd-inc">
              ${Hn(t).map(e=>`<li class="card reveal"><span class="mono">${Z(e.k)}</span><b>${Z(e.t)}</b><p>${Z(e.d)}</p></li>`).join(``)}
            </ul>
          </section>

          <section class="mcd-sec" aria-labelledby="mcdSp">
            <p class="eyebrow mono">— Imparten</p>
            <h2 class="h2 mcd-h2" id="mcdSp">Aprende <em>de quien lo hace.</em></h2>
            <ul class="mcd-speakers">${t.speakers.map(Wn).join(``)}</ul>
          </section>

          <section class="mcd-sec" aria-labelledby="mcdInv">
            <p class="eyebrow mono">— Inversión</p>
            <h2 class="h2 mcd-h2" id="mcdInv">Calcula <em>tu plan.</em></h2>
            <div class="mcd-inv">
              <div class="mcd-inv__prices reveal">
                <div><span class="mono">Preventa −15%</span><b>${q(t.earlyPrice)}</b></div>
                <div><span class="mono">Precio de lista</span><s>${q(t.price)}</s></div>
                ${t.online?`<div><span class="mono">Online · preventa</span><b>${q(t.online.earlyPrice)}</b></div>`:``}
                <p class="tiny muted">${Z(M.methods)} ${Z(M.invoice)}</p>
              </div>
              <div class="reveal">${Rn(t)}</div>
            </div>
          </section>

          <section class="mcd-sec" aria-labelledby="mcdDates">
            <p class="eyebrow mono">— Fechas</p>
            <h2 class="h2 mcd-h2" id="mcdDates">Aparta <em>tu agenda.</em></h2>
            <div class="mcd-dates card reveal">
              <div class="mcd-dates__main">
                <b class="mcd-dates__big">${Z(t.dates)}</b>
                <span class="muted">${o} días intensivos · ${Z(j.venue)}</span>
                ${_n(t,`mcd-cd`)}
              </div>
              <div class="mcd-dates__actions">
                <a class="btn btn--ghost btn--sm" data-cal="google" href="#" target="_blank" rel="noopener">Google Calendar</a>
                <a class="btn btn--ghost btn--sm" data-cal="ics" href="#" download="${Z(t.id)}.ics">Descargar .ics</a>
                <a class="link mono" href="/calendario" data-route>Ver calendario 2027 →</a>
              </div>
            </div>
            ${t.trailer?`<a class="mcd-trailer card reveal" href="${Z(t.trailer)}" target="_blank" rel="noopener">
              <img src="${Z(t.card||t.cover)}" alt="" loading="lazy" decoding="async" />
              <span class="mcd-trailer__play" aria-hidden="true">▶</span>
              <span class="mcd-trailer__txt"><span class="mono">Trailer · Vimeo</span><b>Mira cómo se vive ${Z(t.title)}</b></span>
            </a>`:``}
          </section>

          <section class="mcd-sec mcd-ai" aria-labelledby="mcdAi">
            <p class="eyebrow mono">— AITHRA Studio</p>
            <h2 class="h2 mcd-h2" id="mcdAi">Decide con <em>inteligencia.</em></h2>
            <p class="muted">AITHRA cruza fechas, precios y temarios reales para entregarte un análisis listo para guardar, imprimir o compartir.</p>
            <div class="mcd-ai__grid">
              <button type="button" class="mcd-ai__card card reveal" ${mn(`comparador`,{masterclasses:[t.id,r.id]})}>
                <span class="mcd-ai__ic" aria-hidden="true">⇄</span><b>Compárala</b><span>Frente a ${Z(r.title)}: fechas, cupo, inversión y temas en una tabla con veredicto.</span>
              </button>
              <button type="button" class="mcd-ai__card card reveal" ${mn(`simulador-inversion`,{masterclasses:[t.id]})}>
                <span class="mcd-ai__ic" aria-hidden="true">∑</span><b>Arma mi plan de pagos</b><span>Mensualidades, ahorro de preventa y punto de equilibrio con tus propios números.</span>
              </button>
              <button type="button" class="mcd-ai__card card reveal" ${mn(`ruta-aprendizaje`,{notas:`Me interesa ${t.title}. ¿Es para mí?`})}>
                <span class="mcd-ai__ic" aria-hidden="true">◎</span><b>¿Es para mí?</b><span>Una ruta 2027 según tu perfil, meta y presupuesto, con el porqué de cada paso.</span>
              </button>
              <button type="button" class="mcd-ai__card card reveal" ${mn(`entrenador`,{tema:Vn[t.id]||`toxina`})}>
                <span class="mcd-ai__ic" aria-hidden="true">✓</span><b>Llega preparado</b><span>Quiz y tarjetas de repaso sobre los fundamentos del tema, con explicación en cada respuesta.</span>
              </button>
            </div>
          </section>

          <section class="mcd-sec" aria-labelledby="mcdFaq">
            <p class="eyebrow mono">— Preguntas frecuentes</p>
            <h2 class="h2 mcd-h2" id="mcdFaq">Antes de <em>inscribirte.</em></h2>
            <div class="faq__list mcd-faq">
              ${Un(t).map(e=>`<details class="faq__item"><summary>${Z(e.q)}<i aria-hidden="true"></i></summary><p>${Z(e.a)}</p></details>`).join(``)}
            </div>
            <p class="faq__more mcd-faq__more">¿Otra duda? <button type="button" class="link" data-aithra-open="Tengo una duda sobre ${Z(t.title)}">Pregúntale a AITHRA →</button> · <a class="link" href="/faq" data-route>Ver todas las preguntas</a></p>
          </section>
        </div>

        <aside class="mcd-aside" aria-label="Inscripción">
          <div class="mcd-aside__card card">
            <span class="mono mcd-aside__k">Preventa −15%</span>
            <b class="mcd-aside__price">${q(t.earlyPrice)}</b>
            <span class="muted tiny">Lista <s>${q(t.price)}</s>${t.online?` · Online desde ${q(t.online.earlyPrice)}`:``}</span>
            <ul class="mcd-aside__facts tiny">
              <li>${Z(t.dates)}</li>
              <li>${Z(dn(t))}</li>
              <li>Validez oficial SEP</li>
            </ul>
            <a class="btn btn--primary magnetic" href="${i}" data-route>Inscríbete</a>
            <a class="btn btn--ghost btn--sm" href="${Z(t.url)}" target="_blank" rel="noopener">Inscripción oficial ↗</a>
            <a class="btn btn--ghost btn--sm" href="${Z(a)}" target="_blank" rel="noopener">WhatsApp</a>
            <p class="tiny muted">${Z(B.audience)}</p>
          </div>
        </aside>
      </div>

      <section class="mcd-related" aria-labelledby="mcdRel">
        <header class="sec-head sec-head--row">
          <div>
            <p class="eyebrow mono">— También en 2027</p>
            <h2 class="h2" id="mcdRel">Sigue <em>creciendo.</em></h2>
          </div>
          <a class="link mono" href="/masterclasses" data-route>Ver catálogo →</a>
        </header>
        <div class="mcd-related__grid">${n.map(e=>yn(e,{compact:!0})).join(``)}</div>
      </section>

      <div class="mcd-sticky" data-sticky role="region" aria-label="Inscripción rápida">
        <div class="mcd-sticky__price"><span class="mono">Preventa</span><b>${q(t.earlyPrice)}</b></div>
        <a class="btn btn--ghost btn--sm" href="${Z(a)}" target="_blank" rel="noopener" aria-label="WhatsApp">WhatsApp</a>
        <a class="btn btn--primary btn--sm" href="${i}" data-route>Inscríbete</a>
      </div>
    </article>`},mount(e){let{root:t,params:n}=e,r=Bn(n.id);if(!r)return;let i=[],a=_t(r);t.querySelector(`[data-cal="google"]`)?.setAttribute(`href`,a.google);let o=t.querySelector(`[data-cal="ics"]`);o&&(o.href=a.icsUrl,o.download=a.filename),i.push(()=>URL.revokeObjectURL(a.icsUrl)),i.push(zn(t,r)),i.push(vn(t));let s=t.querySelector(`[data-sticky]`);if(s){document.body.appendChild(s),document.body.classList.add(`has-mcd-sticky`);let e=t.querySelector(`.mcd-hero`),n;`IntersectionObserver`in window&&e?(n=new IntersectionObserver(([e])=>s.classList.toggle(`is-on`,!e.isIntersecting),{threshold:0}),n.observe(e)):s.classList.add(`is-on`),i.push(()=>{n?.disconnect(),s.remove(),document.body.classList.remove(`has-mcd-sticky`)})}if(!e.reduced&&e.gsap&&e.ScrollTrigger){let n=t.querySelector(`.mcd-hero__media img`);if(n){let r=e.gsap.fromTo(n,{yPercent:0,scale:1.08},{yPercent:12,scale:1.02,ease:`none`,scrollTrigger:{trigger:t.querySelector(`.mcd-hero`),start:`top top`,end:`bottom top`,scrub:!0}});i.push(()=>{r.scrollTrigger?.kill(),r.kill()})}}return()=>i.forEach(e=>e&&e())}},Kn=2027,qn=()=>[...V].sort((e,t)=>e.start.localeCompare(t.start)),Jn=e=>{let t=new Date(e+`T00:00:00`);return Math.round((t-new Date(Kn,0,1))/864e5)},Yn=()=>Math.round((new Date(2028,0,1)-new Date(Kn,0,1))/864e5);function Xn(e){let t=e=>e.replace(/-/g,``),n=new Date().toISOString().replace(/[-:]/g,``).slice(0,15)+`Z`,r=[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Dr to Dr Academy//AITHRA//ES`,`CALSCALE:GREGORIAN`,`X-WR-CALNAME:Dr. to Dr. Academy 2027`];return e.forEach(e=>{let i=new Date(e.end+`T12:00:00`);i.setDate(i.getDate()+1);let a=i.toISOString().slice(0,10).replace(/-/g,``);r.push(`BEGIN:VEVENT`,`UID:${e.id}-2027@drtodracademy.com`,`DTSTAMP:${n}`,`DTSTART;VALUE=DATE:${t(e.start)}`,`DTEND;VALUE=DATE:${a}`,`SUMMARY:${e.title} · Dr. to Dr. Academy`,`LOCATION:${j.address.replace(/,/g,`\\,`)}`,`DESCRIPTION:${e.tagline}. Más información: ${e.url}`,`URL:${e.url}`,`BEGIN:VALARM`,`TRIGGER:-P7D`,`ACTION:DISPLAY`,`DESCRIPTION:Faltan 7 días`,`END:VALARM`,`BEGIN:VALARM`,`TRIGGER:-P1D`,`ACTION:DISPLAY`,`DESCRIPTION:Mañana comienza tu masterclass`,`END:VALARM`,`END:VEVENT`)}),r.push(`END:VCALENDAR`),{icsUrl:URL.createObjectURL(new Blob([r.join(`\r
`)],{type:`text/calendar`})),filename:`dr-to-dr-academy-2027.ics`}}var Zn={path:`/calendario`,title:`Calendario 2027 · Dr. to Dr. Academy`,description:`Todas las fechas 2027 de las masterclasses de Dr. to Dr. Academy en una línea de tiempo. Guarda cada fecha o descarga el calendario completo.`,scene:`orbit`,chapter:`Calendario`,render(){let e=qn(),t=pn(),n=Yn(),r=nn.map((t,n)=>e.filter(e=>on(e)===n));return`
    <header class="page-head">
      <p class="eyebrow mono">— Agenda ${Kn} · Guadalajara</p>
      <h1 class="h1 split" tabindex="-1">Tu año, <em>planeado.</em></h1>
      <p class="lead">${e.length} masterclasses entre ${nn[on(e[0])]} y ${nn[on(e[e.length-1])]}. Guarda cada fecha con recordatorios a 7 días y a 1 día, o descárgalas todas de una vez.</p>
      <div class="cal-head__ctas">
        <a class="btn btn--primary magnetic" data-ics-all href="#" download="dr-to-dr-academy-${Kn}.ics">Descargar todas las fechas (.ics)</a>
        <button type="button" class="btn btn--ghost" ${mn(`agenda-2027`,{masterclasses:e.map(e=>e.id)})}><span class="mini-aithra" aria-hidden="true"><i></i><i></i></span>Armar mi agenda con AITHRA</button>
      </div>
    </header>

    ${t?`<section class="cal-next" aria-labelledby="calNext">
      <div class="cal-next__card card reveal">
        <img class="cal-next__bg" src="${Z(t.cover)}" alt="" loading="lazy" decoding="async" />
        <div class="cal-next__body">
          <p class="mono cal-next__k"><span class="dot"></span> Próxima masterclass</p>
          <h2 class="cal-next__title" id="calNext"><a href="/masterclasses/${t.id}" data-route>${Z(t.title)}</a></h2>
          <p class="muted">${Z(t.dates)} · ${Z(t.mode)}</p>
          ${_n(t,`cal-cd`)}
        </div>
      </div>
    </section>`:``}

    <section class="cal-line-sec" aria-labelledby="calLine">
      <header class="sec-head">
        <p class="eyebrow mono">— Línea de tiempo</p>
        <h2 class="h2" id="calLine">Doce meses, <em>${e.length} encuentros.</em></h2>
      </header>
      <div class="cal-scroll reveal" tabindex="0" role="region" aria-label="Línea de tiempo ${Kn}, desplázate horizontalmente">
        <div class="cal-line">
          <ol class="cal-months" aria-hidden="true">
            ${rn.map((e,t)=>`<li class="${r[t].length?`has-ev`:``}"><span class="mono">${e}</span></li>`).join(``)}
          </ol>
          <div class="cal-track" aria-hidden="true"><i class="cal-track__now" data-now hidden></i></div>
          <ol class="cal-events">
            ${e.map((e,t)=>{let r=Jn(e.start)/n*100,i=Math.max(sn(e)/n*100,.8);return`<li class="cal-ev cal-ev--${t%2?`b`:`a`}" style="--l:${r.toFixed(3)}%;--w:${i.toFixed(3)}%">
                <a href="/masterclasses/${e.id}" data-route aria-label="${Z(e.title)}, ${Z(e.dates)}">
                  <span class="cal-ev__bar" aria-hidden="true"></span>
                  <span class="cal-ev__label"><span class="mono">${Z(e.shortDate)}</span><b>${Z(e.title)}</b></span>
                </a>
              </li>`}).join(``)}
          </ol>
        </div>
      </div>
      <p class="tiny muted cal-hint">Desliza para recorrer el año. Toca un evento para ver su detalle.</p>
    </section>

    <section class="cal-list-sec" aria-labelledby="calList">
      <header class="sec-head">
        <p class="eyebrow mono">— Mes a mes</p>
        <h2 class="h2" id="calList">Guarda <em>cada fecha.</em></h2>
      </header>
      <ol class="cal-list">
        ${e.map(e=>`<li class="cal-item card reveal" data-id="${e.id}">
          <div class="cal-item__date">
            <span class="mono">${nn[on(e)]} ${Kn}</span>
            <b>${Z(e.shortDate.split(` `)[0])}</b>
            <span class="mono">${sn(e)} días</span>
          </div>
          <div class="cal-item__img" aria-hidden="true"><img src="${Z(e.card||e.cover)}" alt="" loading="lazy" decoding="async" /></div>
          <div class="cal-item__body">
            <span class="mono cal-item__k">${ln(e)} · ${Z(e.area)}</span>
            <h3><a href="/masterclasses/${e.id}" data-route>${Z(e.title)}</a></h3>
            <p class="muted">${Z(e.dates)} · ${Z(e.mode)} · ${Z(dn(e))}</p>
            <p class="cal-item__price"><b>${q(e.earlyPrice)}</b> <span class="muted tiny">preventa · lista ${q(e.price)}</span></p>
            <div class="cal-item__actions">
              <a class="btn btn--ghost btn--sm" data-g="${e.id}" href="#" target="_blank" rel="noopener">Google Calendar</a>
              <a class="btn btn--ghost btn--sm" data-ics="${e.id}" href="#" download="${e.id}.ics">Guardar fecha (.ics)</a>
              <a class="btn btn--primary btn--sm" href="/inscripcion?mc=${e.id}" data-route>Inscribirme</a>
            </div>
          </div>
        </li>`).join(``)}
      </ol>
      <p class="tiny muted cal-note">Sede: ${Z(j.venue)}. Los archivos .ics funcionan con Apple Calendar, Google Calendar y Outlook.</p>
    </section>`},mount(e){let{root:t}=e,n=[],r=[],i=qn(),a=typeof vt==`function`?vt(i):Xn(i),o=t.querySelector(`[data-ics-all]`);o&&a&&(o.href=a.icsUrl||a.url,o.download=a.filename||`dr-to-dr-academy-${Kn}.ics`,(a.icsUrl||a.url||``).startsWith(`blob:`)&&r.push(a.icsUrl||a.url)),i.forEach(e=>{let n=_t(e);r.push(n.icsUrl);let i=t.querySelector(`[data-g="${e.id}"]`),a=t.querySelector(`[data-ics="${e.id}"]`);i&&(i.href=n.google),a&&(a.href=n.icsUrl,a.download=n.filename)}),n.push(()=>r.forEach(e=>URL.revokeObjectURL(e)));let s=new Date;if(s.getFullYear()===Kn){let e=t.querySelector(`[data-now]`);e&&(e.hidden=!1,e.style.left=(Jn(s.toISOString().slice(0,10))/Yn()*100).toFixed(2)+`%`)}if(n.push(vn(t)),!e.reduced&&e.gsap){let r=t.querySelectorAll(`.cal-ev__bar`),i=e.gsap.fromTo(r,{scaleX:0},{scaleX:1,duration:1.2,stagger:.12,ease:`expo.out`,scrollTrigger:{trigger:t.querySelector(`.cal-line`),start:`top 85%`}});n.push(()=>{i.scrollTrigger?.kill(),i.kill()})}return()=>n.forEach(e=>e&&e())}},Q=[{id:`mc`,label:`Masterclass`,title:`¿Qué masterclass te interesa?`},{id:`mod`,label:`Modalidad`,title:`¿Cómo quieres vivirla?`},{id:`tier`,label:`Precio`,title:`¿Qué precio quieres consultar?`},{id:`plan`,label:`Pago`,title:`¿Cómo prefieres pagar?`},{id:`data`,label:`Tus datos`,title:`Cuéntanos de ti`},{id:`sum`,label:`Resumen`,title:`Revisa y envía`}],Qn=[`Medicina general`,`Medicina estética`,`Dermatología`,`Cirugía plástica`,`Odontología`,`Otra especialidad médica`],$n={1:`Pago de contado`,3:`3 meses sin intereses`,6:`6 meses sin intereses`,ap:`Apartado 30% + 2 pagos de 35%`},er=e=>V.find(t=>t.id===e);function tr(e,t,n,r,i,a=``){return`<label class="enr-opt card${n?` is-on`:``}">
    <input type="radio" name="${e}" value="${Z(t)}" ${n?`checked`:``} />
    ${a}
    <span class="enr-opt__txt"><b>${r}</b>${i?`<span>${i}</span>`:``}</span>
    <span class="enr-opt__tick" aria-hidden="true"></span>
  </label>`}var nr={path:`/inscripcion`,title:`Inscripción · Dr. to Dr. Academy`,description:`Asistente de inscripción a las masterclasses 2027: elige masterclass, modalidad y forma de pago, y envía tu solicitud por WhatsApp.`,scene:`logo`,chapter:`Inscripción`,render(e,t){let n=t?.get?.(`mc`),r=!!er(n);return`
    <header class="page-head enr-head">
      <p class="eyebrow mono">— Inscripción 2027</p>
      <h1 class="h1 split" tabindex="-1">Reserva <em>tu lugar.</em></h1>
      <p class="lead">Seis pasos, menos de dos minutos. Al final tendrás tu resumen listo para enviarlo por WhatsApp o completar la inscripción oficial.</p>
      <p class="enr-audience tiny"><span class="dot" aria-hidden="true"></span>${Z(B.audience)}</p>
    </header>

    <section class="enr" aria-label="Asistente de inscripción">
      <div class="enr-shell card">
        <div class="enr-progress">
          <div class="enr-progress__bar" role="progressbar" aria-label="Progreso de la inscripción" aria-valuemin="1" aria-valuemax="${Q.length}" aria-valuenow="1" data-progress><i></i></div>
          <ol class="enr-steps">
            ${Q.map((e,t)=>`<li data-step-dot="${t}"><button type="button" data-goto="${t}" disabled><span class="mono">${String(t+1).padStart(2,`0`)}</span>${e.label}</button></li>`).join(``)}
          </ol>
        </div>

        <form class="enr-form" novalidate data-form>
          <!-- Paso 1 -->
          <fieldset class="enr-step" data-step="0">
            <legend class="enr-title" tabindex="-1">${Q[0].title}</legend>
            <div class="enr-grid enr-grid--mc">
              ${V.map((e,t)=>tr(`mc`,e.id,r?e.id===n:t===0,Z(e.title),`${Z(e.dates)} · ${Z(e.mode)}<br><span class="enr-opt__price">${q(e.earlyPrice)} preventa</span>`,`<img class="enr-opt__img" src="${Z(e.card||e.cover)}" alt="" loading="lazy" decoding="async" /><span class="mono enr-opt__code">${ln(e)}</span>`)).join(``)}
            </div>
          </fieldset>

          <!-- Paso 2 -->
          <fieldset class="enr-step" data-step="1" hidden>
            <legend class="enr-title" tabindex="-1">${Q[1].title}</legend>
            <div class="enr-grid" data-mod-opts></div>
          </fieldset>

          <!-- Paso 3 -->
          <fieldset class="enr-step" data-step="2" hidden>
            <legend class="enr-title" tabindex="-1">${Q[2].title}</legend>
            <div class="enr-grid" data-tier-opts></div>
            <p class="tiny muted enr-note">${Z(M.early)} La vigencia de la preventa la confirma el equipo al responder tu solicitud.</p>
          </fieldset>

          <!-- Paso 4 -->
          <fieldset class="enr-step" data-step="3" hidden>
            <legend class="enr-title" tabindex="-1">${Q[3].title}</legend>
            <div class="enr-grid" data-plan-opts></div>
            <p class="tiny muted enr-note">${Z(M.methods)}</p>
          </fieldset>

          <!-- Paso 5 -->
          <fieldset class="enr-step" data-step="4" hidden>
            <legend class="enr-title" tabindex="-1">${Q[4].title}</legend>
            <div class="enr-fields">
              <div class="enr-field">
                <label for="enrName">Nombre completo</label>
                <input id="enrName" name="name" type="text" autocomplete="name" maxlength="80" required aria-describedby="enrNameErr" />
                <p class="enr-err" id="enrNameErr" aria-live="polite"></p>
              </div>
              <div class="enr-field">
                <label for="enrSpec">Especialidad</label>
                <select id="enrSpec" name="spec" required aria-describedby="enrSpecErr">
                  <option value="">Selecciona…</option>
                  ${Qn.map(e=>`<option>${Z(e)}</option>`).join(``)}
                </select>
                <p class="enr-err" id="enrSpecErr" aria-live="polite"></p>
              </div>
              <div class="enr-field">
                <label for="enrCity">Ciudad</label>
                <input id="enrCity" name="city" type="text" autocomplete="address-level2" maxlength="60" required aria-describedby="enrCityErr" />
                <p class="enr-err" id="enrCityErr" aria-live="polite"></p>
              </div>
              <div class="enr-field enr-field--check">
                <label class="enr-check"><input type="checkbox" name="cedula" required aria-describedby="enrCedErr" /><span>Confirmo que soy médico, dentista, odontólogo o dermatólogo con cédula profesional.</span></label>
                <p class="enr-err" id="enrCedErr" aria-live="polite"></p>
              </div>
            </div>
            <p class="enr-privacy tiny"><span aria-hidden="true">◌</span> Tus datos se quedan en este navegador. No los guardamos ni los enviamos a ningún servidor: solo aparecen en el mensaje de WhatsApp si tú decides enviarlo.</p>
          </fieldset>

          <!-- Paso 6 -->
          <fieldset class="enr-step" data-step="5" hidden>
            <legend class="enr-title" tabindex="-1">${Q[5].title}</legend>
            <div class="enr-summary" data-summary></div>
          </fieldset>

          <div class="enr-nav">
            <button type="button" class="btn btn--ghost" data-back hidden>← Atrás</button>
            <span class="enr-nav__count mono" data-count aria-hidden="true">Paso 1 de ${Q.length}</span>
            <button type="submit" class="btn btn--primary magnetic" data-next>Continuar →</button>
          </div>
        </form>
      </div>
      <aside class="enr-help">
        <p class="mono">¿Dudas antes de decidir?</p>
        <button type="button" class="btn btn--ghost btn--sm" data-aithra-open="¿Qué masterclass me conviene?"><span class="mini-aithra" aria-hidden="true"><i></i><i></i></span>Preguntar a AITHRA</button>
        <button type="button" class="btn btn--ghost btn--sm" data-skill="ruta-aprendizaje" data-skill-inputs='{}'>Armar mi ruta 2027</button>
        <a class="link tiny" href="/masterclasses" data-route>Comparar masterclasses →</a>
      </aside>
    </section>`},mount(e){let{root:t}=e,n=t.querySelector(`[data-form]`),r=[...t.querySelectorAll(`[data-step]`)],i=t.querySelector(`[data-back]`),a=t.querySelector(`[data-next]`),o=t.querySelector(`[data-progress]`),s=t.querySelector(`[data-count]`),c=[...t.querySelectorAll(`[data-step-dot]`)],l=[],u=(e,t,n)=>{e.addEventListener(t,n),l.push(()=>e.removeEventListener(t,n))},d=e.query?.get?.(`mc`),f={mc:er(d)?d:V[0].id,mod:`presencial`,tier:`early`,plan:`1`,name:``,spec:``,city:``,cedula:!1},p=0,m=0,h=()=>er(f.mc),g=()=>{let e=h(),n=t.querySelector(`[data-mod-opts]`);e.online||(f.mod=`presencial`),n.innerHTML=tr(`mod`,`presencial`,f.mod===`presencial`,`Presencial`,`Sede INSIDERS, Guadalajara · ${Z(String(e.seats))} lugares${/est[eé]tica/i.test(e.area)?` · práctica uno a uno con paciente`:``}`)+(e.online?tr(`mod`,`online`,f.mod===`online`,`Online en vivo`,`${Z(String(e.online.seats))} lugares · desde ${q(e.online.earlyPrice)}`):`<p class="enr-note tiny muted">${Z(e.title)} se imparte solo de forma presencial.</p>`)},_=()=>{let e=h(),n=f.mod===`online`&&e.online?e.online:e;t.querySelector(`[data-tier-opts]`).innerHTML=tr(`tier`,`early`,f.tier===`early`,`Preventa −15% · ${q(n.earlyPrice)}`,`Ahorras ${q(n.price-n.earlyPrice)} con inscripción anticipada.`)+tr(`tier`,`list`,f.tier===`list`,`Precio de lista · ${q(n.price)}`,`Precio regular publicado.`)},v=()=>{let e=h();f.mod===`online`&&f.plan===`ap`&&(f.plan=`1`),t.querySelector(`[data-plan-opts]`).innerHTML=Fn.map(t=>{let n=In(e,{mod:f.mod,tier:f.tier,plan:t.v});return n.available?tr(`plan`,t.v,f.plan===t.v,`${Z($n[t.v])} · ${Z(n.headline)}`,Z(n.detail)):`<div class="enr-opt card is-off" aria-disabled="true"><span class="enr-opt__txt"><b>${Z($n[t.v])}</b><span>${Z(n.detail)}</span></span></div>`}).join(``)},y=()=>{let e=h(),t=In(e,f);return[`Hola, quiero inscribirme a una masterclass de Dr. to Dr. Academy.`,`Masterclass: ${e.title} (${e.dates})`,`Modalidad: ${f.mod===`online`?`Online en vivo`:`Presencial`}`,`Precio: ${f.tier===`early`?`Preventa −15%`:`Precio de lista`} · total ${q(t.total)}`,`Forma de pago: ${$n[f.plan]} (${t.headline})`,`Nombre: ${f.name}`,`Especialidad: ${f.spec}`,`Ciudad: ${f.city}`,`Confirmo contar con cédula profesional.`].join(`
`)},b=()=>{let e=h(),n=In(e,f),r=(e,t,n)=>`<div><dt class="mono">${e}</dt><dd>${t}</dd><dd class="enr-sum__edit"><button type="button" class="link tiny" data-goto="${n}">Editar<span class="mc-sr-only"> ${e}</span></button></dd></div>`;t.querySelector(`[data-summary]`).innerHTML=`
        <div class="enr-sum__hero"><img src="${Z(e.cover)}" alt="" /><div><span class="mono">${ln(e)} · ${Z(e.dates)}</span><b>${Z(e.title)}</b></div></div>
        <dl class="enr-sum">
          ${r(`Masterclass`,Z(e.title),0)}
          ${r(`Modalidad`,f.mod===`online`?`Online en vivo`:`Presencial · INSIDERS, Guadalajara`,1)}
          ${r(`Precio`,`${f.tier===`early`?`Preventa −15%`:`Precio de lista`} · <b>${q(n.total)}</b>`,2)}
          ${r(`Pago`,`${Z($n[f.plan])} · ${Z(n.headline)}`,3)}
          ${r(`Doctor(a)`,`${Z(f.name)} · ${Z(f.spec)} · ${Z(f.city)}`,4)}
        </dl>
        ${n.schedule.length>1?`<details class="enr-sched"><summary>Ver calendario de pagos</summary><ol>${n.schedule.map(e=>`<li><span>${Z(e.label)}</span><b>${q(e.amount)}</b></li>`).join(``)}</ol></details>`:``}
        <div class="enr-final">
          <a class="btn btn--primary magnetic" href="${Z(ut(y()))}" target="_blank" rel="noopener">Enviar por WhatsApp</a>
          <a class="btn btn--ghost" href="${Z(e.url)}" target="_blank" rel="noopener">Inscripción oficial ↗</a>
        </div>
        <p class="tiny muted">El equipo confirmará disponibilidad, vigencia de la preventa y la liga de pago. ${Z(M.invoice)}</p>`},x=e=>{e===1&&g(),e===2&&_(),e===3&&v(),e===5&&b()},S=(e,n,r)=>{let i=t.querySelector(`#`+e);i&&(i.textContent=n),r&&r.setAttribute(`aria-invalid`,n?`true`:`false`)},C=e=>{if(e!==4)return!0;let t=n.elements;f.name=t.name.value.trim(),f.spec=t.spec.value,f.city=t.city.value.trim(),f.cedula=t.cedula.checked;let r=[[`enrNameErr`,f.name.length>=3?``:`Escribe tu nombre completo.`,t.name],[`enrSpecErr`,f.spec?``:`Elige tu especialidad.`,t.spec],[`enrCityErr`,f.city.length>=2?``:`Escribe tu ciudad.`,t.city],[`enrCedErr`,f.cedula?``:`Las masterclasses son exclusivas para profesionales con cédula.`,t.cedula]];r.forEach(([e,t,n])=>S(e,t,n));let i=r.find(e=>e[1]);return!i||(i[2].focus(),!1)},w=(t,{focus:n=!0}={})=>{p=t,m=Math.max(m,t),x(t),r.forEach((e,n)=>e.hidden=n!==t),i.hidden=t===0,a.hidden=t===Q.length-1,s.textContent=`Paso ${t+1} de ${Q.length}`,o.setAttribute(`aria-valuenow`,String(t+1)),o.setAttribute(`aria-valuetext`,`Paso ${t+1} de ${Q.length}: ${Q[t].label}`),o.querySelector(`i`).style.transform=`scaleX(${(t+1)/Q.length})`,c.forEach((e,n)=>{e.classList.toggle(`is-done`,n<t),e.classList.toggle(`is-cur`,n===t);let r=e.querySelector(`button`);r.disabled=n>m||n===t,n===t?r.setAttribute(`aria-current`,`step`):r.removeAttribute(`aria-current`)}),a.textContent=t===Q.length-2?`Ver resumen →`:`Continuar →`;let l=r[t];!e.reduced&&e.gsap&&e.gsap.fromTo(l,{opacity:0,y:14},{opacity:1,y:0,duration:.6,ease:`expo.out`}),n&&l.querySelector(`.enr-title`)?.focus({preventScroll:!0})};return u(n,`submit`,e=>{e.preventDefault(),C(p)&&p<Q.length-1&&w(p+1)}),u(i,`click`,()=>p>0&&w(p-1)),u(t,`click`,e=>{let t=e.target.closest(`[data-goto]`);if(!t||t.disabled)return;let n=+t.dataset.goto;n>p&&!C(p)||n<=m&&w(n)}),u(n,`change`,e=>{let t=e.target;t.type===`radio`&&(f[t.name]=t.value,n.querySelectorAll(`input[name="${t.name}"]`).forEach(e=>e.closest(`.enr-opt`)?.classList.toggle(`is-on`,e.checked)),t.name===`mc`&&(m=p),(t.name===`mod`||t.name===`tier`)&&(m=Math.min(m,p)))}),u(n,`input`,e=>{if(e.target.getAttribute(`aria-invalid`)===`true`){e.target.setAttribute(`aria-invalid`,`false`);let n=e.target.getAttribute(`aria-describedby`);n&&(t.querySelector(`#`+n).textContent=``)}}),w(+!!er(d),{focus:!1}),er(d)&&(m=1,c[0].querySelector(`button`).disabled=!1),()=>l.forEach(e=>e())}},rr=[{id:`Masterclass`,color:`#c9dcff`},{id:`Speaker`,color:`#9cc2ff`},{id:`Ciencia`,color:`#d9c29a`},{id:`Academia`,color:`#eef2f8`},{id:`IA`,color:`#6f9dff`}],ir=[...V.map((e,t)=>({id:`mc:`+e.id,kind:`Masterclass`,label:e.title,ring:2,ringIndex:1,angle:t/V.length*Math.PI*2+.3,size:.55,color:`#c9dcff`,text:`${e.dates} · ${e.mode}. ${e.tagline}.`,href:`/masterclasses/${e.id}`,cta:`Ver masterclass`})),...I.map((e,t)=>({id:`sp:`+e.id,kind:`Speaker`,label:e.name,ring:2.9,ringIndex:2,angle:t/I.length*Math.PI*2+1.1,size:.4,color:`#9cc2ff`,text:`${e.role}. ${e.bio}`,href:`/claustro/${e.id}`,cta:`Ver perfil`})),...R.map((e,t)=>({id:`bl:`+e.id,kind:`Ciencia`,label:e.title,ring:3.8,ringIndex:3,angle:t*1.6+.2,size:.38,color:`#d9c29a`,text:e.summary,href:`/ciencia/${e.id}`,cta:`Leer resumen`})),{id:`comunidad`,kind:`Academia`,label:`Comunidad`,ring:3.8,ringIndex:3,angle:2.7,size:.36,color:`#eef2f8`,text:`Testimonios, galería de alumnos y eventos de una comunidad médica que crece unida.`,href:`/comunidad`,cta:`Ver comunidad`},{id:`sede`,kind:`Academia`,label:`INSIDERS · Guadalajara`,ring:3.8,ringIndex:3,angle:3.6,size:.38,color:`#eef2f8`,text:`${j.address}. ${j.hours}.`,href:`/academia`,cta:`Conocer la sede`,ext:{href:j.maps,label:`Abrir mapa`}},{id:`aithra`,kind:`IA`,label:`AITHRA`,ring:3.8,ringIndex:3,angle:5,size:.46,color:`#6f9dff`,text:`El estudio de IA de la comunidad: rutas de aprendizaje, comparativas, quizzes, materiales para pacientes y más.`,href:`/aithra`,cta:`Conocer a AITHRA`},{id:`core`,kind:`Academia`,label:`Dr. to Dr. Academy`,ring:1,ringIndex:0,angle:1.2,size:.36,color:`#ffffff`,text:`Una academia por y para doctores. Más que una academia: una comunidad de élite.`,href:`/academia`,cta:`Conocer la academia`}],ar=ir.map(({id:e,kind:t,label:n,ring:r,ringIndex:i,angle:a,size:o,color:s})=>({id:e,kind:t,label:n,ring:r,ringIndex:i,angle:a,size:o,color:s})),or=e=>`<li><a class="card uni-item" href="${e.href}" data-route>
    <span class="uni-item__kind mono"><i style="background:${e.color}" aria-hidden="true"></i>${Z(e.kind)}</span>
    <b>${Z(e.label)}</b>
    <span class="muted tiny">${Z(e.text)}</span>
    <span class="uni-item__go mono" aria-hidden="true">${Z(e.cta)} →</span>
  </a></li>`,sr={path:`/universo`,title:`Universo 3D · Dr. to Dr. Academy`,description:`Explora en 3D las masterclasses 2027, el claustro, la ciencia y la comunidad de Dr. to Dr. Academy.`,scene:`universe`,chapter:`Universo`,render(){return`<section class="uni" aria-labelledby="uniTitle">
      <div class="uni__head">
        <p class="eyebrow mono">— Mundo 3D interactivo</p>
        <h1 class="h1 uni__title" id="uniTitle" tabindex="-1">Explora el universo <em>Dr. to Dr.</em></h1>
        <p class="lead uni__lead">Arrastra para girar. Toca un astro para descubrir masterclasses, speakers y ciencia; cada uno te lleva a su página.</p>
        <div class="uni__tools">
          <button class="btn btn--ghost btn--sm" type="button" data-uni-toggle aria-expanded="false" aria-controls="uniList">Ver como lista</button>
          <ul class="uni__legend mono" aria-label="Leyenda">
            ${rr.map(e=>({...e,n:ir.filter(t=>t.kind===e.id).length})).filter(e=>e.n).map(e=>`<li><i style="background:${e.color}" aria-hidden="true"></i>${Z(e.id)} · ${e.n}</li>`).join(``)}
          </ul>
        </div>
      </div>
      <div class="uni__stage" id="universeStage" tabindex="0" aria-describedby="uniHint" aria-label="Universo 3D">
        <div class="uni__labels" aria-hidden="true">
          ${ir.map((e,t)=>`<button class="uni-label" type="button" tabindex="-1" data-uni-i="${t}"><small>${Z(e.kind)}</small>${Z(e.label)}</button>`).join(``)}
        </div>
        <p class="uni__hint mono" id="uniHint">← → para recorrer · Enter para abrir · Esc para cerrar</p>
      </div>
      <aside class="uni__panel card" aria-live="polite" hidden></aside>
      <div class="uni__list-wrap" id="uniList" hidden>
        <ul class="uni__list">${ir.map(or).join(``)}</ul>
      </div>
    </section>`},mount(e){let{root:t,world:n,gsap:r,reduced:i}=e,a=t.querySelector(`.uni__stage`),o=t.querySelector(`.uni__panel`),s=t.querySelector(`.uni__list-wrap`),c=t.querySelector(`[data-uni-toggle]`),l=[...t.querySelectorAll(`.uni-label`)],u=[],d=(e,t,n,r)=>{e.addEventListener(t,n,r),u.push(()=>e.removeEventListener(t,n,r))},f=t=>{s.hidden=!t,c.setAttribute(`aria-expanded`,String(t)),c.textContent=t?`Ocultar lista`:`Ver como lista`,e.ScrollTrigger?.refresh()};if(d(c,`click`,()=>f(s.hidden)),!n)return t.querySelector(`.uni`).classList.add(`uni--flat`),a.hidden=!0,c.hidden=!0,f(!0),()=>u.forEach(e=>e());n.__uNodes||=(n.setNodes(ar),!0),n.__uBound=n.__uBound||new WeakSet,n.__uBound.has(a)||(n.bindUniverse(a),n.__uBound.add(a));let p=-1,m=()=>{o.hidden=!0,p=-1,l.forEach(e=>e.classList.remove(`is-active`)),n.setHovered(null)},h=e=>{if(e<0||e>=ir.length)return;p=e;let t=ir[e];l.forEach((t,n)=>t.classList.toggle(`is-active`,n===e)),n.setHovered(t.id),o.innerHTML=`<button class="uni__close" type="button" aria-label="Cerrar" data-uni-close>✕</button>
        <span class="mono uni__kind"><i style="background:${t.color}" aria-hidden="true"></i>${Z(t.kind)}</span>
        <h2 class="uni__ptitle">${Z(t.label)}</h2>
        <p>${Z(t.text)}</p>
        <div class="uni__pact">
          <a class="btn btn--primary btn--sm" href="${t.href}" data-route>${Z(t.cta)}</a>
          ${t.ext?`<a class="btn btn--ghost btn--sm" href="${Z(t.ext.href)}" target="_blank" rel="noopener">${Z(t.ext.label)}</a>`:``}
          <button class="btn btn--ghost btn--sm" type="button" data-aithra-open="Cuéntame sobre ${Z(t.label)}">Preguntar a AITHRA</button>
        </div>`,o.hidden=!1,!i&&r&&r.fromTo(o,{opacity:0,y:16},{opacity:1,y:0,duration:.6,ease:`expo.out`})};n.onSelect(e=>h(ir.findIndex(t=>t.id===e.id))),l.forEach(e=>{let t=+e.dataset.uniI;d(e,`pointerdown`,e=>e.stopPropagation()),d(e,`click`,()=>h(t)),d(e,`mouseenter`,()=>n.setHovered(ir[t].id)),d(e,`mouseleave`,()=>n.setHovered(p>=0?ir[p].id:null))}),d(o,`click`,e=>{e.target.closest(`[data-uni-close]`)&&(m(),a.focus({preventScroll:!0}))}),d(a,`keydown`,t=>{let n=ir.length;t.key===`ArrowRight`||t.key===`ArrowDown`?(t.preventDefault(),h((p+1)%n)):t.key===`ArrowLeft`||t.key===`ArrowUp`?(t.preventDefault(),h((p-1+n)%n)):t.key===`Enter`&&p>=0?(t.preventDefault(),e.navigate(ir[p].href)):t.key===`Escape`&&!o.hidden&&(t.preventDefault(),m())}),d(document,`keydown`,e=>{e.key===`Escape`&&!o.hidden&&!a.contains(document.activeElement)&&m()});let g=new Map(ir.map((e,t)=>[e.id,l[t]]));return e.onTick(()=>{if(a.hidden)return;let e=a.getBoundingClientRect();if(!(e.bottom<0||e.top>innerHeight))for(let t of n.projectNodes()){let n=g.get(t.id);if(!n)continue;let r=t.opacity>.3&&!t.behind&&t.y>e.top&&t.y<e.bottom&&t.x>e.left&&t.x<e.right;n.style.opacity=r?t.z>.985?.35:1:0,n.style.pointerEvents=r?`auto`:`none`,n.style.transform=`translate(${t.x-e.left}px, ${t.y-e.top}px) translate(-50%, -160%)`}}),()=>{u.forEach(e=>e()),n.onSelect(()=>{}),n.setHovered(null),l.forEach(e=>{e.style.opacity=0,e.style.pointerEvents=`none`})}}},cr=`No enseñamos técnicas. Formamos criterio. La ciencia y la anatomía se convierten en valor real para tu práctica, tu crecimiento y el bienestar de tus pacientes. Una comunidad de élite que comparte experiencias, resuelve dudas y crece unida.`,lr=new Set([`criterio.`,`valor`,`real`,`comunidad`,`élite`]),ur=[{n:`01`,title:`Ciencia con evidencia`,text:`Fundamentos científicos y anatómicos globales, protocolos basados en evidencia y videos de disección.`},{n:`02`,title:`Práctica uno a uno`,text:`Grupos reducidos de 12 a 16 médicos, con paciente propio y supervisión directa.`},{n:`03`,title:`Comunidad y seguimiento`,text:`Una red activa para compartir casos, resolver complicaciones y acceder a workshops exclusivos.`}],dr=[{href:`/claustro`,k:`Claustro`,t:`Quién enseña`,d:`Conoce a la fundadora y a los speakers de cada masterclass.`},{href:`/comunidad`,k:`Comunidad`,t:`Quién aprende`,d:`Testimonios y galería de médicos de México y Latinoamérica.`},{href:`/ciencia`,k:`Ciencia`,t:`Qué leemos`,d:`Artículos del blog con resumen y herramientas de estudio.`},{href:`/universo`,k:`Universo 3D`,t:`Todo, en un mapa`,d:`Recorre la academia como un sistema interactivo.`}],fr={path:`/academia`,title:`La academia · Dr. to Dr. Academy`,description:`Dr. to Dr. Academy: academia por y para doctores en medicina estética, regenerativa y funcional, fundada por la Dra. Alex Castro en Guadalajara.`,scene:`logo-side`,chapter:`Academia`,render(){let e=I[0];return`
    <header class="page-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li aria-current="page">Academia</li></ol></nav>
      <p class="eyebrow mono">— Más que una academia</p>
      <h1 class="h1 split" tabindex="-1">Por y para <em>doctores.</em></h1>
      <p class="lead">Medicina estética, regenerativa y funcional con rigor anatómico, práctica uno a uno y una comunidad que acompaña tu crecimiento. Desde Guadalajara, para México y Latinoamérica.</p>
    </header>

    <section class="aca-founder" aria-labelledby="acaFounder">
      <div class="aca-founder__media reveal">
        <figure class="aca-founder__img"><img src="/images/bio-dra-alex-4.webp" alt="Dra. Alex Castro estudiando la anatomía de un cráneo" loading="lazy" decoding="async" /></figure>
        <figure class="aca-founder__img aca-founder__img--sm"><img src="/images/dra-alex-2.jpg" alt="Retrato de la Dra. Alex Castro" loading="lazy" decoding="async" /></figure>
      </div>
      <div class="aca-founder__body">
        <p class="eyebrow mono">— Nuestra fundadora</p>
        <h2 class="h2 split" id="acaFounder">${Z(e.name.replace(/ Castro$/,``))} <em>Castro.</em></h2>
        <blockquote class="aca-quote reveal">“${Z(O)}”</blockquote>
        <p class="muted reveal">${Z(e.bio)}</p>
        <div class="aca-tags mono reveal"><span>Anatomía avanzada</span><span>Células madre</span><span>Sueroterapia IV</span><span>Longevidad</span></div>
        <a class="link mono reveal" href="/claustro/${e.id}" data-route>Ver perfil completo →</a>
      </div>
    </section>

    <section class="aca-manifesto" aria-labelledby="acaMan">
      <div class="pi-wrap">
        <p class="eyebrow mono" id="acaMan">— Manifiesto</p>
        <p class="aca-manifesto__text">${cr.split(/\s+/).map(e=>`<span class="aca-mw${lr.has(e)?` is-em`:``}">${Z(e)}</span>`).join(` `)}</p>
      </div>
    </section>

    <section aria-labelledby="acaMethod">
      <div class="pi-wrap">
        <header class="sec-head">
          <p class="eyebrow mono">— El estándar Dr. to Dr.</p>
          <h2 class="h2 split" id="acaMethod">Cómo <em>aprendes.</em></h2>
        </header>
        <ol class="aca-steps">
          ${ur.map(e=>`<li class="reveal"><span class="aca-steps__n" aria-hidden="true">${e.n}</span><h3>${Z(e.title)}</h3><p>${Z(e.text)}</p></li>`).join(``)}
        </ol>
      </div>
    </section>

    <section aria-labelledby="acaPillars">
      <div class="pi-wrap">
        <header class="sec-head sec-head--row">
          <div>
            <p class="eyebrow mono">— Tres disciplinas, un estándar</p>
            <h2 class="h2 split" id="acaPillars">Medicina con <em>propósito.</em></h2>
          </div>
          <a class="link mono" href="/masterclasses" data-route>Ver masterclasses 2027 →</a>
        </header>
        <div class="aca-pillars">
          ${te.map(e=>`<article class="card aca-pillar reveal"><span class="mono">${Z(e.n)}</span><h3>${Z(e.title)}</h3><p>${Z(e.text)}</p></article>`).join(``)}
        </div>
        <dl class="aca-stats">
          ${K.map(e=>`<div class="reveal"><dt>${Z(e.value)}</dt><dd>${Z(e.label)}</dd></div>`).join(``)}
        </dl>
      </div>
    </section>

    <section aria-labelledby="acaSede">
      <div class="pi-wrap aca-sede">
        <div class="aca-sede__body">
          <p class="eyebrow mono">— Sede</p>
          <h2 class="h2 split" id="acaSede">INSIDERS, <em>Guadalajara.</em></h2>
          <p class="muted reveal">Las masterclasses presenciales se imparten en INSIDERS, clínica de longevidad fundada por la Dra. Alex Castro: un espacio clínico pensado para la práctica supervisada con paciente.</p>
          <dl class="aca-facts reveal">
            <div><dt class="mono">Dirección</dt><dd>${Z(j.address)}</dd></div>
            <div><dt class="mono">Horario de atención</dt><dd>${Z(j.hours)}</dd></div>
            <div><dt class="mono">Teléfono</dt><dd><a class="link" href="tel:${Z(j.phone.replace(/[^\d+]/g,``))}">${Z(j.phone)}</a></dd></div>
          </dl>
          <div class="pi-actions reveal">
            <a class="btn btn--primary btn--sm magnetic" href="${Z(j.maps)}" target="_blank" rel="noopener">Cómo llegar</a>
            <a class="btn btn--ghost btn--sm" href="/contacto" data-route>Contacto</a>
          </div>
        </div>
        <a class="aca-map card reveal" href="${Z(j.maps)}" target="_blank" rel="noopener" aria-label="Abrir la ubicación de INSIDERS en Google Maps">
          <span class="aca-map__grid" aria-hidden="true"></span>
          <span class="aca-map__pin" aria-hidden="true"><i></i></span>
          <span class="aca-map__label"><span class="mono">Prados Providencia · GDL</span><b>INSIDERS</b><span class="muted tiny">Abrir en Google Maps ↗</span></span>
        </a>
      </div>
    </section>

    <section aria-labelledby="acaAcc">
      <div class="pi-wrap aca-acc">
        <div>
          <p class="eyebrow mono">— Acreditaciones</p>
          <h2 class="h2 split" id="acaAcc">Validez <em>oficial.</em></h2>
          <p class="muted reveal">Todas las masterclasses cuentan con validez oficial ante la SEP, además del certificado de Dr. to Dr. Academy.</p>
        </div>
        <figure class="aca-acc__img card reveal"><img src="/images/acreditaciones.webp" alt="Acreditaciones y avales de Dr. to Dr. Academy" loading="lazy" decoding="async" /></figure>
      </div>
    </section>

    <section aria-labelledby="acaExplore">
      <div class="pi-wrap">
        <header class="sec-head">
          <p class="eyebrow mono">— Sigue explorando</p>
          <h2 class="h2 split" id="acaExplore">La academia, <em>por dentro.</em></h2>
        </header>
        <div class="pi-explore">
          ${dr.map(e=>`<a class="card pi-explore__item reveal" href="${e.href}" data-route><span class="mono">${Z(e.k)}</span><b>${Z(e.t)}</b><span class="muted tiny">${Z(e.d)}</span><i aria-hidden="true">→</i></a>`).join(``)}
        </div>
      </div>
    </section>

    <section class="aca-legal" aria-label="Datos legales">
      <div class="pi-wrap">
        <dl class="aca-legal__grid">
          <div><dt class="mono">Razón social</dt><dd>${Z(B.legal)}</dd></div>
          <div><dt class="mono">Dirigido a</dt><dd>${Z(B.audience)}</dd></div>
          <div><dt class="mono">Más información</dt><dd><a class="link" href="${Z(ae.nosotros)}" target="_blank" rel="noopener">Nosotros (sitio anterior) ↗</a><br /><a class="link" href="${Z(ae.terminos)}" target="_blank" rel="noopener">Términos y condiciones ↗</a></dd></div>
        </dl>
      </div>
    </section>`},mount(e){let{root:t,ScrollTrigger:n,reduced:r}=e,i=[...t.querySelectorAll(`.aca-mw`)],a=t.querySelector(`.aca-manifesto__text`);r||!n||!a?i.forEach(e=>e.classList.add(`is-lit`)):n.create({trigger:a,start:`top 80%`,end:`bottom 35%`,scrub:!0,onUpdate:e=>{let t=Math.round(e.progress*1.1*i.length);i.forEach((e,n)=>e.classList.toggle(`is-lit`,n<t))}})}},pr=e=>V.filter(t=>t.speakers.includes(e.name)),mr={path:`/claustro`,title:`Claustro · Dr. to Dr. Academy`,description:`Conoce a la Dra. Alex Castro y a los speakers que imparten las masterclasses 2027 de Dr. to Dr. Academy.`,scene:`network`,chapter:`Claustro`,render(){let e=[...new Set(V.flatMap(e=>e.speakers).filter(e=>!I.some(t=>t.name===e)))];return`
    <header class="page-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li><a href="/academia" data-route>Academia</a></li><li aria-current="page">Claustro</li></ol></nav>
      <p class="eyebrow mono">— Claustro 2027</p>
      <h1 class="h1 split" tabindex="-1">Aprende con <em>los mejores.</em></h1>
      <p class="lead">Médicos en ejercicio que enseñan lo que aplican cada día: anatomía, criterio clínico y técnica de precisión, con la mirada puesta en la seguridad del paciente.</p>
    </header>

    <section aria-label="Integrantes del claustro">
      <div class="pi-wrap">
        <ul class="fac-grid">
          ${I.map((e,t)=>{let n=pr(e).length;return`<li class="reveal"><a class="card fac-card${t===0?` fac-card--lead`:``}" href="/claustro/${e.id}" data-route>
              <span class="fac-card__img"><img src="${Z(e.photo)}" alt="" loading="lazy" decoding="async" /></span>
              <span class="fac-card__txt">
                <span class="mono fac-card__role">${Z(e.role)}</span>
                <b>${Z(e.name)}</b>
                <span class="muted tiny">${n?`${n} masterclass${n>1?`es`:``} en 2027`:`Visión empresarial y operación clínica`}</span>
              </span>
              <span class="fac-card__go" aria-hidden="true">→</span>
            </a></li>`}).join(``)}
        </ul>
      </div>
    </section>

    <section aria-labelledby="facMatrix">
      <div class="pi-wrap">
        <header class="sec-head">
          <p class="eyebrow mono">— Programa 2027</p>
          <h2 class="h2 split" id="facMatrix">Quién imparte <em>qué.</em></h2>
        </header>
        <div class="fac-matrix reveal" role="region" aria-label="Tabla de speakers por masterclass" tabindex="0">
          <table>
            <thead><tr><th scope="col">Speaker</th>${V.map(e=>`<th scope="col"><a class="link" href="/masterclasses/${e.id}" data-route>${Z(e.title)}</a><small class="mono">${Z(e.shortDate)}</small></th>`).join(``)}</tr></thead>
            <tbody>
              ${I.map(e=>`<tr><th scope="row"><a href="/claustro/${e.id}" data-route>${Z(e.name)}</a></th>${V.map(t=>t.speakers.includes(e.name)?`<td><span class="fac-dot" aria-hidden="true">●</span><span class="pi-sr">Imparte</span></td>`:`<td><span class="pi-sr">No</span></td>`).join(``)}</tr>`).join(``)}
            </tbody>
          </table>
        </div>
        ${e.length?`<p class="muted tiny fac-guests">También participan: ${e.map(Z).join(` · `)}.</p>`:``}
      </div>
    </section>

    <section aria-label="Siguiente paso">
      <div class="pi-wrap pi-cta card reveal">
        <div>
          <p class="eyebrow mono">— ¿Con quién empezar?</p>
          <h2 class="pi-cta__title">Arma tu ruta 2027 según tu perfil.</h2>
          <p class="muted">AITHRA cruza tu especialidad, tu meta y tu presupuesto con el programa y los speakers de cada masterclass.</p>
        </div>
        <div class="pi-actions">
          <button class="btn btn--primary magnetic" type="button" data-skill="ruta-aprendizaje">Armar mi ruta con AITHRA</button>
          <a class="btn btn--ghost" href="/masterclasses" data-route>Ver masterclasses</a>
        </div>
      </div>
    </section>`}},hr={"alex-castro":[`/images/dra-alex.webp`,`/images/dra-alex-2.jpg`,`/images/bio-dra-alex-4.webp`],"jorge-torres":[`/images/dr-jorge-torres-3.webp`,`/images/dr-jorge-torres-2.webp`,`/images/dr-jorge-torres.webp`],"itzel-durand":[`/images/dra-itzel-durand.webp`,`/images/dra-itzel-durand-bg.webp`],"maritgen-chacon":[`/images/dra-maritgen-chacon.webp`,`/images/dra-maritgen-chacon-bg.webp`]},gr=e=>I.find(t=>t.id===e),_r=e=>V.filter(t=>t.speakers.includes(e.name)),vr={path:`/claustro/:id`,title:e=>`${gr(e.id)?.name||`Speaker`} · Claustro · Dr. to Dr. Academy`,description:e=>{let t=gr(e.id);return t?`${t.name}, ${t.role}. ${t.bio}`.slice(0,160):`Claustro de Dr. to Dr. Academy.`},scene:`network`,chapter:`Claustro`,render(e){let t=gr(e.id);if(!t)return null;let n=I.indexOf(t),r=I[(n-1+I.length)%I.length],i=I[(n+1)%I.length],a=_r(t),o=(hr[t.id]||[t.photo]).filter((e,t,n)=>n.indexOf(e)===t),[s,...c]=t.name.split(` `),l=c.pop(),u=`${Z([s,...c].join(` `))} <em>${Z(l)}.</em>`;return`
    <header class="page-head fac-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li><a href="/claustro" data-route>Claustro</a></li><li aria-current="page">${Z(t.name)}</li></ol></nav>
    </header>

    <section class="fac-profile" aria-labelledby="facName">
      <figure class="fac-profile__img reveal"><img src="${Z(o[0])}" alt="Retrato de ${Z(t.name)}" fetchpriority="high" /></figure>
      <div class="fac-profile__body">
        <p class="eyebrow mono">— ${Z(t.role)}</p>
        <h1 class="h1 split" id="facName" tabindex="-1">${u}</h1>
        <p class="lead reveal">${Z(t.bio)}</p>
        <dl class="fac-facts reveal">
          <div><dt class="mono">Rol</dt><dd>${Z(t.role)}</dd></div>
          <div><dt class="mono">Masterclasses 2027</dt><dd>${a.length?a.length:`—`}</dd></div>
          <div><dt class="mono">Sede</dt><dd>Guadalajara</dd></div>
        </dl>
        <div class="pi-actions reveal">
          ${a[0]?`<a class="btn btn--primary magnetic" href="/masterclasses/${a[0].id}" data-route>Ver ${Z(a[0].title)}</a>`:`<a class="btn btn--primary magnetic" href="/masterclasses" data-route>Ver masterclasses 2027</a>`}
          <button class="btn btn--ghost" type="button" data-aithra-open="Cuéntame sobre ${Z(t.name)} y qué imparte en Dr. to Dr. Academy">Preguntar a AITHRA</button>
        </div>
      </div>
    </section>

    <section aria-labelledby="facTeaches">
      <div class="pi-wrap">
        <header class="sec-head">
          <p class="eyebrow mono">— Programa 2027</p>
          <h2 class="h2 split" id="facTeaches">${a.length?`Masterclasses que <em>imparte.</em>`:`En el <em>programa.</em>`}</h2>
        </header>
        ${a.length?`<ul class="fac-mcs">
          ${a.map(e=>`<li class="reveal"><a class="card fac-mc" href="/masterclasses/${e.id}" data-route>
            <span class="fac-mc__img"><img src="${Z(e.card||e.cover)}" alt="" loading="lazy" decoding="async" /></span>
            <span class="fac-mc__body">
              <span class="mono">${Z(e.area)} · ${Z(e.shortDate)}</span>
              <b>${Z(e.title)}</b>
              <span class="muted tiny">${Z(e.tagline)}. ${Z(e.mode)}.</span>
              <span class="fac-mc__with tiny">${e.speakers.length>1?`Con `+Z(e.speakers.filter(e=>e!==t.name).join(` · `)):`Imparte en solitario`}</span>
            </span>
            <span class="fac-card__go" aria-hidden="true">→</span>
          </a></li>`).join(``)}
        </ul>`:`<p class="muted reveal">Por ahora no aparece en el programa publicado de las masterclasses 2027. Consulta el <a class="link" href="/calendario" data-route>calendario</a> para conocer las novedades.</p>`}
      </div>
    </section>

    ${o.length>1?`<section aria-label="Galería de ${Z(t.name)}">
      <div class="pi-wrap">
        <ul class="fac-gallery">
          ${o.slice(1).map(e=>`<li class="reveal"><img src="${Z(e)}" alt="${Z(t.name)}" loading="lazy" decoding="async" /></li>`).join(``)}
        </ul>
      </div>
    </section>`:``}

    <section aria-label="Más del claustro">
      <div class="pi-wrap">
        <nav class="fac-pager" aria-label="Otros speakers">
          <a class="card fac-pager__item" href="/claustro/${r.id}" data-route><span class="mono">← Anterior</span><b>${Z(r.name)}</b></a>
          <a class="card fac-pager__item fac-pager__item--next" href="/claustro/${i.id}" data-route><span class="mono">Siguiente →</span><b>${Z(i.name)}</b></a>
        </nav>
        <p class="fac-back"><a class="link mono" href="/claustro" data-route>Ver todo el claustro</a></p>
      </div>
    </section>`}},yr=e=>V.find(t=>t.card===e),br=[{src:`/images/nosotros-comunidad.webp`,alt:`Comunidad de médicos de Dr. to Dr. Academy`,tall:!0},{src:`/images/alumnos-1.webp`,alt:`Alumna de Dr. to Dr. Academy`},{src:`/images/event-85-cover.webp`},{src:`/images/img-8400.webp`,alt:`Sesión de Dr. to Dr. Academy`,tall:!0},{src:`/images/alumnos-2.webp`,alt:`Alumnos de Dr. to Dr. Academy`},{src:`/images/event-86-cover.webp`},{src:`/images/alumnos-3.webp`,alt:`Alumna de Dr. to Dr. Academy`},{src:`/images/event-87-cover.webp`},{src:`/images/captura-2025-04-21.webp`,alt:`Momento de una masterclass de Dr. to Dr. Academy`},{src:`/images/alumnos-4.webp`,alt:`Alumno de Dr. to Dr. Academy`,tall:!0},{src:`/images/event-88-cover.webp`}].map(e=>{let t=yr(e.src);return{...e,alt:e.alt||(t?`Portada de ${t.title}`:`Dr. to Dr. Academy`),caption:t?`${t.title} · ${t.dates}`:e.alt}}),xr={path:`/comunidad`,title:`Comunidad · Dr. to Dr. Academy`,description:`Testimonios, galería de alumnos y eventos de la comunidad médica de Dr. to Dr. Academy en México y Latinoamérica.`,scene:`galaxy`,chapter:`Comunidad`,render(){return`
    <header class="page-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li aria-current="page">Comunidad</li></ol></nav>
      <p class="eyebrow mono">— Comunidad · México y Latinoamérica</p>
      <h1 class="h1 split" tabindex="-1">Una academia <em>por y para doctores.</em></h1>
      <p class="lead">Más que una academia: una comunidad de élite que comparte experiencias, resuelve dudas y crece unida.</p>
    </header>

    <section aria-label="Datos de la comunidad">
      <div class="pi-wrap">
        <dl class="com-stats">
          ${K.map(e=>`<div class="reveal"><dt>${Z(e.value)}</dt><dd>${Z(e.label)}</dd></div>`).join(``)}
        </dl>
      </div>
    </section>

    <section aria-labelledby="comVoices">
      <div class="pi-wrap">
        <header class="sec-head">
          <p class="eyebrow mono">— Testimonios</p>
          <h2 class="h2 split" id="comVoices">Lo que dicen <em>los colegas.</em></h2>
        </header>
        <div class="com-voices">
          ${F.map((e,t)=>`<figure class="card com-voice reveal${t===0?` com-voice--lead`:``}">
            <blockquote><p>“${Z(e.quote)}”</p></blockquote>
            <figcaption>
              <img src="${Z(e.photo)}" alt="" loading="lazy" decoding="async" />
              <span><b>${Z(e.name)}</b><span class="muted tiny">${Z(e.place)}</span></span>
            </figcaption>
          </figure>`).join(``)}
        </div>
      </div>
    </section>

    <section aria-labelledby="comGallery">
      <div class="pi-wrap">
        <header class="sec-head sec-head--row">
          <div>
            <p class="eyebrow mono">— Galería</p>
            <h2 class="h2 split" id="comGallery">Alumnos y <em>eventos.</em></h2>
          </div>
          <p class="muted tiny">Toca una imagen para verla en grande.</p>
        </header>
        <ul class="com-masonry">
          ${br.map((e,t)=>`<li class="reveal${e.tall?` is-tall`:``}"><button class="com-shot" type="button" data-shot="${t}" aria-label="Ampliar: ${Z(e.alt)}">
            <img src="${Z(e.src)}" alt="" loading="lazy" decoding="async" />
          </button></li>`).join(``)}
        </ul>
      </div>
    </section>

    <section aria-labelledby="comSocial">
      <div class="pi-wrap com-social">
        <div>
          <p class="eyebrow mono">— Síguenos</p>
          <h2 class="h2 split" id="comSocial">La comunidad, <em>todos los días.</em></h2>
          <p class="muted reveal">Casos, ciencia, detrás de cámaras y fechas de preventa en nuestras redes.</p>
        </div>
        <div class="com-social__cards">
          <a class="card com-net reveal" href="${Z(j.instagram)}" target="_blank" rel="noopener"><span class="mono">Instagram</span><b>@drtodr.academy</b><i aria-hidden="true">↗</i></a>
          <a class="card com-net reveal" href="${Z(j.facebook)}" target="_blank" rel="noopener"><span class="mono">Facebook</span><b>Dr. to Dr. Academy</b><i aria-hidden="true">↗</i></a>
        </div>
      </div>
    </section>

    <section aria-labelledby="comShare">
      <div class="pi-wrap pi-cta card reveal">
        <div>
          <p class="eyebrow mono">— Comparte con colegas</p>
          <h2 class="pi-cta__title" id="comShare">Presenta un caso sin exponer a tu paciente.</h2>
          <p class="muted">AITHRA estructura tu caso (motivo, antecedentes, hallazgos, plan y pregunta para colegas) y elimina datos personales antes de compartirlo.</p>
        </div>
        <div class="pi-actions">
          <button class="btn btn--primary magnetic" type="button" data-skill="caso-estructurado">Estructurar un caso</button>
          <button class="btn btn--ghost" type="button" data-skill="anonimizador">Anonimizar notas</button>
          <a class="btn btn--ghost" href="/inscripcion" data-route>Únete a una masterclass</a>
        </div>
      </div>
    </section>

    <dialog class="com-lightbox" aria-label="Galería ampliada">
      <figure>
        <img alt="" />
        <figcaption class="mono"></figcaption>
      </figure>
      <button class="com-lightbox__btn com-lightbox__close" type="button" data-lb="close" aria-label="Cerrar">✕</button>
      <button class="com-lightbox__btn com-lightbox__prev" type="button" data-lb="prev" aria-label="Imagen anterior">←</button>
      <button class="com-lightbox__btn com-lightbox__next" type="button" data-lb="next" aria-label="Imagen siguiente">→</button>
    </dialog>`},mount(e){let{root:t,gsap:n,reduced:r}=e,i=t.querySelector(`.com-lightbox`),a=i.querySelector(`img`),o=i.querySelector(`figcaption`),s=0,c=null,l=e=>{s=(e+br.length)%br.length;let t=br[s];a.src=t.src,a.alt=t.alt,o.textContent=`${String(s+1).padStart(2,`0`)} / ${String(br.length).padStart(2,`0`)} · ${t.caption}`,!r&&n&&n.fromTo(a,{opacity:0,scale:.98},{opacity:1,scale:1,duration:.5,ease:`expo.out`})},u=e=>{let t=e.target.closest(`[data-shot]`);t&&(c=t,l(+t.dataset.shot),typeof i.showModal==`function`?i.showModal():i.setAttribute(`open`,``),i.querySelector(`[data-lb="close"]`).focus())},d=e=>{let t=e.target.closest(`[data-lb]`)?.dataset.lb;t===`close`||e.target===i?i.close():t===`prev`?l(s-1):t===`next`&&l(s+1)},f=e=>{e.key===`ArrowLeft`&&(e.preventDefault(),l(s-1)),e.key===`ArrowRight`&&(e.preventDefault(),l(s+1))},p=()=>c?.focus({preventScroll:!0});return t.addEventListener(`click`,u),i.addEventListener(`click`,d),i.addEventListener(`keydown`,f),i.addEventListener(`close`,p),()=>{t.removeEventListener(`click`,u),i.removeEventListener(`click`,d),i.removeEventListener(`keydown`,f),i.removeEventListener(`close`,p),i.open&&i.close()}}},Sr=[{tema:`toxina`,label:`Toxina botulínica`},{tema:`hialuronico`,label:`Ácido hialurónico`},{tema:`bioestimuladores`,label:`Bioestimuladores`},{tema:`pdrn`,label:`PDRN y polinucleótidos`},{tema:`regenerativa`,label:`Medicina regenerativa`},{tema:`funcional`,label:`Medicina funcional`}],Cr=e=>Z(JSON.stringify(e)),wr=()=>[...new Set(R.map(e=>e.category))],Tr=e=>`<article class="card sci-post reveal" data-cat="${Z(e.category)}">
  <a class="sci-post__img" href="/ciencia/${e.id}" data-route tabindex="-1" aria-hidden="true"><img src="${Z(e.image)}" alt="" loading="lazy" decoding="async" /></a>
  <div class="sci-post__body">
    <span class="mono sci-post__meta">${Z(e.category)} · ${Z(e.date)}</span>
    <h2 class="sci-post__title"><a href="/ciencia/${e.id}" data-route>${Z(e.title)}</a></h2>
    <p class="muted">${Z(e.subtitle)}.</p>
    <div class="sci-post__actions">
      <a class="btn btn--ghost btn--sm" href="/ciencia/${e.id}" data-route>Leer resumen</a>
      <button class="link mono" type="button" data-skill="resumen-cientifico" data-skill-inputs="${Cr({texto:`${e.title}. ${e.subtitle}. ${e.summary}`})}">Journal club con AITHRA →</button>
    </div>
  </div>
</article>`,Er={path:`/ciencia`,title:`Ciencia · Dr. to Dr. Academy`,description:`Artículos de medicina estética y regenerativa con resumen, Dato del día y herramientas de estudio con AITHRA.`,scene:`helix`,chapter:`Ciencia`,render(){let e=wr();return`
    <header class="page-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li aria-current="page">Ciencia</li></ol></nav>
      <p class="eyebrow mono">— Blog · Ciencia aplicada</p>
      <h1 class="h1 split" tabindex="-1">Conocimiento <em>que se aplica.</em></h1>
      <p class="lead">Mecanismos, evidencia y criterio clínico en lenguaje de colega. Lee el resumen, repasa con AITHRA y llévalo a la práctica.</p>
    </header>

    <section aria-label="Dato del día">
      <div class="pi-wrap">
        <figure class="sci-fact reveal">
          <span class="mono">✦ Dato del día</span>
          <blockquote><p>${Z(lt())}</p></blockquote>
          <button class="link mono" type="button" data-aithra-open="Explícame más sobre este dato: ${Z(lt())}">Profundizar con AITHRA →</button>
        </figure>
      </div>
    </section>

    <section aria-labelledby="sciList">
      <div class="pi-wrap">
        <header class="sec-head sec-head--row">
          <div>
            <p class="eyebrow mono">— Artículos</p>
            <h2 class="h2 split" id="sciList">Lo más <em>reciente.</em></h2>
          </div>
          <div class="filters" role="group" aria-label="Filtrar por categoría">
            <button type="button" aria-pressed="true" data-cat="all">Todas</button>
            ${e.map(e=>`<button type="button" aria-pressed="false" data-cat="${Z(e)}">${Z(e)}</button>`).join(``)}
          </div>
        </header>
        <div class="sci-grid">${R.map(Tr).join(``)}</div>
        <p class="sci-empty muted" hidden>No hay artículos en esta categoría todavía.</p>
        <p class="sci-more"><a class="link mono" href="${Z(ae.blog)}" target="_blank" rel="noopener">Ver el blog original completo ↗</a></p>
      </div>
    </section>

    <section aria-labelledby="sciStudy">
      <div class="pi-wrap sci-study">
        <header class="sci-study__head">
          <p class="eyebrow mono">— Estudia con AITHRA</p>
          <h2 class="h2 split" id="sciStudy">Repasa, entiende, <em>discute.</em></h2>
          <p class="muted reveal">Tres herramientas del estudio de AITHRA pensadas para tu formación continua. Funcionan aun sin conexión a la IA completa.</p>
        </header>
        <div class="sci-tools">
          <article class="card sci-tool reveal">
            <span class="sci-tool__icon" aria-hidden="true">◎</span>
            <h3>Entrenador de estudio</h3>
            <p class="muted">Quiz de opción múltiple con explicación y flashcards por tema.</p>
            <div class="sci-topics" role="group" aria-label="Elige un tema">
              ${Sr.map(e=>`<button class="chip" type="button" data-skill="entrenador" data-skill-inputs="${Cr({tema:e.tema})}">${Z(e.label)}</button>`).join(``)}
            </div>
          </article>
          <article class="card sci-tool reveal">
            <span class="sci-tool__icon" aria-hidden="true">≡</span>
            <h3>Explícame un concepto</h3>
            <p class="muted">PDRN, reología, neocolagénesis, plano supraperióstico… explicado para colega y para paciente.</p>
            <form class="sci-term" data-term>
              <label class="pi-sr" for="sciTerm">Concepto</label>
              <input id="sciTerm" name="termino" type="text" placeholder="Escribe un concepto" autocomplete="off" />
              <button class="btn btn--primary btn--sm" type="submit">Explicar</button>
            </form>
          </article>
          <article class="card sci-tool reveal">
            <span class="sci-tool__icon" aria-hidden="true">¶</span>
            <h3>Journal club</h3>
            <p class="muted">Pega un abstract y obtén objetivo, método, hallazgos, limitaciones y preguntas para discutir.</p>
            <button class="btn btn--ghost btn--sm" type="button" data-skill="resumen-cientifico">Resumir un abstract</button>
          </article>
        </div>
      </div>
    </section>`},mount(e){let{root:t,ScrollTrigger:n}=e,r=[...t.querySelectorAll(`.filters [data-cat]`)],i=[...t.querySelectorAll(`.sci-post`)],a=t.querySelector(`.sci-empty`),o=t.querySelector(`[data-term]`),s=e=>{let t=e.target.closest(`[data-cat]`);if(!t)return;let o=t.dataset.cat;r.forEach(e=>{let n=e===t;e.setAttribute(`aria-pressed`,String(n))});let s=0;i.forEach(e=>{let t=o===`all`||e.dataset.cat===o;e.hidden=!t,t&&(s++,e.style.opacity=1,e.style.transform=`none`)}),a.hidden=s>0,n?.refresh()},c=t=>{t.preventDefault();let n=o.termino.value.trim();n?e.aithra?.runSkill?e.aithra.runSkill(`glosario`,{termino:n}):e.navigate(`/studio?skill=glosario&inputs=${encodeURIComponent(JSON.stringify({termino:n}))}`):o.termino.focus()},l=t.querySelector(`.filters`);return l.addEventListener(`click`,s),o.addEventListener(`submit`,c),()=>{l.removeEventListener(`click`,s),o.removeEventListener(`submit`,c)}}},Dr=e=>R.find(t=>t.id===e),Or=e=>Z(JSON.stringify(e)),kr=[{k:[`pdrn`,`polinucleotidos`,`pn`],tema:`pdrn`,label:`PDRN y polinucleótidos`,terms:[`PDRN`,`PN`,`Polinucleótidos`]},{k:[`bioestimuladores`,`caha`,`plla`,`colageno`],tema:`bioestimuladores`,label:`Bioestimuladores`,terms:[`CaHA`,`PLLA`,`Neocolagénesis`]},{k:[`toxina`,`botulinica`],tema:`toxina`,label:`Toxina botulínica`,terms:[`Toxina botulínica`,`Difusión`]},{k:[`hialuronico`,`relleno`],tema:`hialuronico`,label:`Ácido hialurónico`,terms:[`Reología`,`Cánula vs aguja`]},{k:[`regenerativa`,`celulas madre`,`exosomas`],tema:`regenerativa`,label:`Medicina regenerativa`,terms:[`Exosomas`,`Mesenquimales`]}],Ar=e=>kr.find(t=>t.k.some(t=>e.keywords.map(J).includes(J(t))))||kr[4];function jr(e){return e.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡])/u).map(e=>e.trim()).filter(Boolean).map(e=>{let t=e.indexOf(`: `);if(t>12&&t<e.length-12){let n=e.slice(t+2);return{lead:e.slice(0,t),text:n.charAt(0).toUpperCase()+n.slice(1)}}return{lead:``,text:e}})}function Mr(e){let t=new Set(e.keywords.map(J));return V.map(e=>({m:e,score:e.keywords.map(J).filter(e=>t.has(e)||[...t].some(t=>t.length>4&&e.includes(t))).length})).filter(e=>e.score>0).sort((e,t)=>t.score-e.score).map(e=>e.m).slice(0,2)}var Nr={path:`/ciencia/:id`,title:e=>`${Dr(e.id)?.title||`Artículo`} · Ciencia · Dr. to Dr. Academy`,description:e=>Dr(e.id)?.summary.slice(0,160)||`Ciencia aplicada de Dr. to Dr. Academy.`,scene:`helix`,chapter:`Ciencia`,render(e){let t=Dr(e.id);if(!t)return null;let n=R.indexOf(t),r=R.filter(e=>e!==t),i=jr(t.summary),a=Ar(t),o=Mr(t);return`
    <header class="page-head arti-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li><a href="/ciencia" data-route>Ciencia</a></li><li aria-current="page">${Z(t.title)}</li></ol></nav>
      <p class="eyebrow mono">— ${Z(t.category)} · ${Z(t.date)}</p>
      <h1 class="h1 split" tabindex="-1">${Z(t.title)}</h1>
      <p class="lead">${Z(t.subtitle)}.</p>
    </header>

    <div class="pi-wrap">
      <figure class="arti-hero reveal"><img src="${Z(t.image)}" alt="${Z(t.title)}" fetchpriority="high" /></figure>
    </div>

    <section aria-labelledby="artSum">
      <div class="pi-wrap arti-layout">
        <article class="arti-body">
          <h2 class="arti-h" id="artSum">Resumen</h2>
          <p class="arti-summary reveal">${Z(t.summary)}</p>

          <h2 class="arti-h">Puntos clave</h2>
          <ol class="arti-points">
            ${i.map((e,t)=>`<li class="reveal"><span class="arti-points__n mono" aria-hidden="true">${String(t+1).padStart(2,`0`)}</span><p>${e.lead?`<b>${Z(e.lead)}.</b> `:``}${Z(e.text)}</p></li>`).join(``)}
          </ol>

          <div class="arti-source card reveal">
            <div>
              <span class="mono">Artículo original</span>
              <p>Este es un resumen. La versión completa, con referencias, está en el blog de Dr. to Dr. Academy.</p>
            </div>
            <a class="btn btn--primary btn--sm magnetic" href="${Z(t.url)}" target="_blank" rel="noopener">Leer artículo completo ↗</a>
          </div>
          <p class="arti-note muted tiny">Contenido educativo para profesionales de la salud. No sustituye el juicio clínico ni constituye indicación para pacientes concretos.</p>
        </article>

        <aside class="arti-side" aria-label="Herramientas de AITHRA">
          <div class="card arti-tools reveal">
            <p class="mono arti-tools__k">Estudia con AITHRA</p>
            <button class="arti-tool" type="button" data-skill="entrenador" data-skill-inputs="${Or({tema:a.tema})}">
              <span aria-hidden="true">◎</span><span><b>Quiz de repaso</b><small>${Z(a.label)} · preguntas con explicación</small></span>
            </button>
            <button class="arti-tool" type="button" data-skill="resumen-cientifico" data-skill-inputs="${Or({texto:`${t.title}. ${t.subtitle}. ${t.summary}`})}">
              <span aria-hidden="true">¶</span><span><b>Journal club</b><small>Resumen estructurado y preguntas para discutir</small></span>
            </button>
            <button class="arti-tool" type="button" data-skill="handout-paciente" data-skill-inputs="${Or({tratamiento:a.tema})}">
              <span aria-hidden="true">✚</span><span><b>Explicarlo a tu paciente</b><small>Hoja educativa en lenguaje claro, sin dosis</small></span>
            </button>
            <div class="arti-terms">
              <span class="mono">Explícame</span>
              ${a.terms.map(e=>`<button class="chip" type="button" data-skill="glosario" data-skill-inputs="${Or({termino:e})}">${Z(e)}</button>`).join(``)}
            </div>
          </div>
          <div class="card arti-tools arti-tools--team reveal">
            <p class="mono arti-tools__k">Para el equipo</p>
            <button class="arti-tool" type="button" data-skill="reutilizar-blog" data-skill-inputs="${Or({articulo:t.id})}">
              <span aria-hidden="true">▦</span><span><b>Blog → carrusel y reel</b><small>7 slides, guion de 30 s y caption</small></span>
            </button>
          </div>
        </aside>
      </div>
    </section>

    ${o.length?`<section aria-labelledby="artRel">
      <div class="pi-wrap">
        <header class="sec-head">
          <p class="eyebrow mono">— Llévalo a la práctica</p>
          <h2 class="h2 split" id="artRel">Masterclass <em>relacionada.</em></h2>
        </header>
        <div class="arti-rel">
          ${o.map(e=>`<a class="card arti-mc reveal" href="/masterclasses/${e.id}" data-route>
            <span class="arti-mc__img"><img src="${Z(e.cover)}" alt="" loading="lazy" decoding="async" /></span>
            <span class="arti-mc__body"><span class="mono">${Z(e.area)} · ${Z(e.shortDate)}</span><b>${Z(e.title)}</b><span class="muted tiny">${Z(e.tagline)}.</span><span class="link mono">Ver masterclass →</span></span>
          </a>`).join(``)}
        </div>
      </div>
    </section>`:``}

    ${r.length?`<section aria-label="Más artículos">
      <div class="pi-wrap">
        <nav class="fac-pager" aria-label="Otros artículos">
          ${r.slice(0,2).map(e=>`<a class="card fac-pager__item${R.indexOf(e)>n?` fac-pager__item--next`:``}" href="/ciencia/${e.id}" data-route><span class="mono">${R.indexOf(e)>n?`Siguiente →`:`← Anterior`}</span><b>${Z(e.title)}</b></a>`).join(``)}
        </nav>
        <p class="fac-back"><a class="link mono" href="/ciencia" data-route>Ver todos los artículos</a></p>
      </div>
    </section>`:``}`}},Pr=`¡Resultados garantizados! Rejuvenece 10 años en una sola sesión, sin dolor y sin riesgos, con el mejor tratamiento de bótox de Guadalajara. Mira el antes y después de nuestra paciente. Precio especial solo hoy: ¡últimos lugares!`,Fr=[{id:`verificador-cofepris`,tab:`Verificador COFEPRIS`,blurb:`Pega un copy publicitario y AITHRA marca cada riesgo con su severidad, explica por qué y propone la versión corregida.`},{id:`comparador`,tab:`Comparador`,blurb:`Elige dos o más masterclasses y obtén una tabla lado a lado con fechas, modalidad, cupo, precios y un veredicto.`},{id:`entrenador`,tab:`Entrenador`,blurb:`Elige un tema y AITHRA arma un quiz interactivo con explicación en cada respuesta, más tarjetas de repaso.`}],Ir=[{k:`plan`,t:`Planes con fechas reales`,d:`Rutas de aprendizaje, campañas y agendas en línea de tiempo, alineadas al calendario 2027.`},{k:`table`,t:`Tablas que se exportan`,d:`Comparativas, simuladores de inversión y calendarios de contenido. Descárgalas en .csv.`},{k:`quiz`,t:`Quizzes y tarjetas`,d:`Practica con puntaje, explicación en cada respuesta y tarjetas que se voltean.`},{k:`flags`,t:`Revisiones con severidad`,d:`Hallazgos alta · media · baja, con el porqué y cómo corregirlo.`},{k:`drafts`,t:`Borradores listos`,d:`Respuestas, correos, mensajes y guiones, cada uno con su botón de copiar.`},{k:`checklist`,t:`Checklists que recuerdan`,d:`Casillas que conservan tu avance y fechas calculadas hacia atrás desde el evento.`},{k:`document`,t:`Documentos imprimibles`,d:`Hojas para pacientes, resúmenes de artículos y presentaciones de caso, listos para PDF.`}],Lr=[[`copy`,`Copiar`,`Texto limpio, listo para pegar.`],[`down`,`Descargar`,`.md, .csv o .ics según el entregable.`],[`print`,`Imprimir / PDF`,`Hoja limpia, solo con el resultado.`],[`save`,`Guardar`,`En tu biblioteca, en este navegador.`],[`spark`,`Refinar`,`Más corto, más formal, en inglés, para paciente u otra versión.`]],Rr={aprende:`Estudia, repasa y entiende la ciencia detrás de cada técnica.`,decide:`Elige con datos: fechas, cupos, precios y formas de pago reales.`,practica:`Materiales y herramientas para tu consulta, con la privacidad primero.`,equipo:`Contenido, campañas y cumplimiento publicitario para el equipo.`,operacion:`Prospectos, logística de eventos y seguimiento sin fricción.`},zr=()=>{try{return Array.isArray(ie)?ie:[]}catch{return[]}},Br=()=>{try{return Array.isArray(we)?we:[]}catch{return[]}};function Vr(e){return`<li><button type="button" class="aithra-p-skill" data-skill="${G(e.id)}">
    <span class="aithra-p-skill-ico" aria-hidden="true">${G(e.icon||`◇`)}</span>
    <span class="aithra-p-skill-txt"><b>${G(e.name)}</b><span>${G(e.tagline||``)}</span></span>
    ${e.team?`<span class="aithra-p-badge mono">Equipo</span>`:``}
    <span class="aithra-p-skill-go mono" aria-hidden="true">Abrir en Studio →</span>
  </button></li>`}function Hr(e,t={}){let n={};for(let r of e?.inputs||[]){if(r.name in t){n[r.name]=t[r.name];continue}if(r.default!=null){n[r.name]=r.default;continue}let e=Array.isArray(r.options)&&r.options.length?r.options[0]:null,i=e=>String(e&&typeof e==`object`?e.value??e.label:e);r.required&&(r.type===`select`&&e!=null?n[r.name]=i(e):r.type===`multiselect`&&e!=null?n[r.name]=[i(e)]:r.type===`masterclass`?n[r.name]=V[0]?.id||``:r.type===`masterclasses`?n[r.name]=V.slice(0,2).map(e=>e.id):r.type===`blog`&&(n[r.name]=R[0]?.id||``))}return n}var Ur=(e,t)=>(e?.inputs||[]).find(t)||null,Wr=e=>String(e&&typeof e==`object`?e.value??e.label:e),Gr=e=>String(e&&typeof e==`object`?e.label??e.value:e),Kr={path:`/aithra`,title:`AITHRA · La IA de Dr. to Dr. Academy`,description:`AITHRA no solo responde: entrega trabajo terminado. Rutas de aprendizaje, comparativas, quizzes, materiales para pacientes, calendarios de contenido y revisión COFEPRIS, listos para copiar, descargar y refinar.`,scene:`network`,chapter:`AITHRA`,render(){let e=zr(),t=Br(),n=t.filter(e=>!e.team),r=t.filter(e=>e.team),i=t.length;return`
<header class="page-head aithra-p-hero">
  <div class="aithra-p-hero-txt">
    <nav class="crumbs" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li aria-current="page">AITHRA</li></ol></nav>
    <p class="eyebrow mono">— AITHRA · Inteligencia de Dr. to Dr.</p>
    <h1 class="h1 split" tabindex="-1">No responde dudas. <em>Entrega trabajo terminado.</em></h1>
    <p class="lead">AITHRA es un estudio de IA hecho para médicos: convierte una petición en un entregable real —una ruta de aprendizaje con fechas, una comparativa, un quiz, una hoja para tu paciente, una revisión COFEPRIS— que puedes copiar, descargar, imprimir, refinar y guardar.</p>
    <div class="aithra-p-ctas">
      <a class="btn btn--primary magnetic" href="/studio" data-route>${W(`spark`)} Abrir AITHRA Studio</a>
      <button type="button" class="btn btn--ghost magnetic" data-aithra-open=""><span class="mini-aithra" aria-hidden="true"><i></i><i></i></span> Hablar en el chat</button>
    </div>
    <ul class="aithra-p-kpis" aria-label="AITHRA en números">
      <li><b>${i||`—`}</b><span>habilidades especializadas</span></li>
      <li><b>${Object.keys(xe).length}</b><span>tipos de entregable</span></li>
      <li><b>5</b><span>formas de refinar cada resultado</span></li>
      <li><b>0</b><span>cuentas o registros para usarla</span></li>
    </ul>
  </div>
  <div class="aithra-p-stage" aria-hidden="true">
    <div class="aithra-p-halo"></div>
    <canvas class="aithra-p-canvas"></canvas>
    <span class="mini-aithra aithra-p-fallback"><i></i><i></i></span>
    <span class="aithra-p-status mono" data-status>En espera</span>
    <ul class="aithra-p-orbit">
      <li style="--a:0">Plan</li><li style="--a:1">Quiz</li><li style="--a:2">Tabla</li><li style="--a:3">Revisión</li><li style="--a:4">Borradores</li><li style="--a:5">Checklist</li>
    </ul>
  </div>
</header>

<section class="section section--tight aithra-p-shift" aria-labelledby="aithra-shift-t">
  <div class="container">
    <h2 class="art-sr" id="aithra-shift-t">De un chat a un estudio</h2>
    <div class="aithra-p-vs reveal">
      <div class="aithra-p-vs-col">
        <p class="mono muted">Un asistente común</p>
        <p class="aithra-p-vs-q">“¿Qué masterclass me conviene?”</p>
        <p class="aithra-p-vs-a muted">Te responde un párrafo genérico. Tú haces el resto: comparar fechas, sumar precios, apuntar en tu agenda.</p>
      </div>
      <div class="aithra-p-vs-arrow" aria-hidden="true">→</div>
      <div class="aithra-p-vs-col is-hi">
        <p class="mono">AITHRA</p>
        <p class="aithra-p-vs-q">“Soy médico general y quiero empezar en estética.”</p>
        <ul class="aithra-p-vs-list">
          <li>${W(`check`,14)} Ruta ordenada de masterclasses con fechas 2027 y por qué cada una</li>
          <li>${W(`check`,14)} Inversión total en preventa y calendario de pagos sugerido</li>
          <li>${W(`check`,14)} Archivo .ics con todas las fechas para tu calendario</li>
          <li>${W(`check`,14)} Siguiente paso: simulador de retorno o comparador, con tus datos ya cargados</li>
        </ul>
        <button type="button" class="btn btn--ghost btn--sm" data-skill="ruta-aprendizaje" data-skill-inputs='{"perfil":"Médico general"}'>Probar en Studio →</button>
      </div>
    </div>
  </div>
</section>

<section class="section aithra-p-skills" id="habilidades" aria-labelledby="aithra-skills-t">
  <div class="container">
    <div class="sec-head sec-head--row">
      <div>
        <p class="eyebrow mono">— Qué puede hacer por ti</p>
        <h2 class="h2 split" id="aithra-skills-t">${i||`Todas sus`} habilidades, <em>un solo estudio.</em></h2>
      </div>
      <div class="filters aithra-p-filters" role="tablist" aria-label="Filtrar habilidades por grupo">
        <button type="button" role="tab" aria-selected="true" data-g="all">Todas</button>
        ${e.map(e=>`<button type="button" role="tab" aria-selected="false" data-g="${G(e.id)}">${G(e.label)}</button>`).join(``)}
      </div>
    </div>
    <div class="aithra-p-groups" data-groups>
      ${e.map(e=>{let n=t.filter(t=>t.group===e.id);return n.length?`<div class="aithra-p-group reveal" data-group="${G(e.id)}">
          <div class="aithra-p-group-head">
            <h3 class="h3">${G(e.label)}</h3>
            <p class="muted">${G(Rr[e.id]||``)}</p>
          </div>
          <ul class="aithra-p-skill-grid">${n.map(Vr).join(``)}</ul>
        </div>`:``}).join(``)}
      ${t.length?``:`<p class="muted">Las habilidades se están cargando. Abre <a class="link" href="/studio" data-route>AITHRA Studio</a> para verlas.</p>`}
    </div>
  </div>
</section>

<section class="section aithra-p-demo-sec" id="demo" aria-labelledby="aithra-demo-t">
  <div class="container">
    <div class="sec-head">
      <p class="eyebrow mono">— Demo en vivo</p>
      <h2 class="h2 split" id="aithra-demo-t">Pruébala <em>aquí mismo.</em></h2>
      <p class="lead">Esta demo corre completa en tu navegador, con los generadores locales de AITHRA y los datos reales de la academia. Edita la entrada y vuelve a ejecutar.</p>
    </div>
    <div class="aithra-p-demo reveal">
      <div class="aithra-p-demo-tabs" role="tablist" aria-label="Habilidades de la demo">
        ${Fr.map((e,t)=>`<button type="button" role="tab" id="aithra-demo-tab-${t}" aria-controls="aithra-demo-panel" aria-selected="${t===0}" tabindex="${t===0?0:-1}" data-demo="${G(e.id)}">${G(e.tab)}</button>`).join(``)}
      </div>
      <div class="aithra-p-demo-grid" id="aithra-demo-panel" role="tabpanel" aria-labelledby="aithra-demo-tab-0">
        <form class="aithra-p-demo-in" data-demo-form novalidate>
          <p class="aithra-p-demo-blurb" data-demo-blurb></p>
          <div data-demo-fields></div>
          <div class="aithra-p-demo-foot">
            <button type="submit" class="btn btn--primary btn--sm">${W(`spark`,14)} <span data-demo-cta>Ejecutar</span></button>
            <a class="link tiny" href="/studio" data-route data-demo-studio>Abrir en Studio con todas las opciones →</a>
          </div>
        </form>
        <div class="aithra-p-demo-out" aria-live="polite" data-lenis-prevent>
          <div class="aithra-p-demo-empty" data-demo-out>
            <span class="mini-aithra" aria-hidden="true"><i></i><i></i></span>
            <p class="muted">El resultado aparecerá aquí.</p>
          </div>
        </div>
      </div>
    </div>
  </div>
</section>

<section class="section aithra-p-how" aria-labelledby="aithra-how-t">
  <div class="container">
    <div class="sec-head">
      <p class="eyebrow mono">— Cómo funciona</p>
      <h2 class="h2 split" id="aithra-how-t">Tres pasos, <em>cero fricción.</em></h2>
    </div>
    <ol class="aithra-p-steps">
      <li class="reveal"><span class="mono">01</span><h3 class="h3">Pide o elige</h3><p class="muted">Describe lo que necesitas con tus palabras o elige una habilidad. Un formulario breve te pide solo lo indispensable, con ejemplos de un clic.</p></li>
      <li class="reveal"><span class="mono">02</span><h3 class="h3">AITHRA trabaja</h3><p class="muted">Cruza tu petición con el calendario 2027, los precios, el claustro y los artículos de la academia. Ves cada paso mientras lo hace.</p></li>
      <li class="reveal"><span class="mono">03</span><h3 class="h3">Recibes un entregable</h3><p class="muted">No un párrafo: un plan, una tabla, un quiz o un borrador. Cópialo, descárgalo, imprímelo, guárdalo o pídele un ajuste.</p></li>
    </ol>
  </div>
</section>

<section class="section aithra-p-kinds-sec" aria-labelledby="aithra-kinds-t">
  <div class="container">
    <div class="sec-head sec-head--row">
      <div>
        <p class="eyebrow mono">— Entregables</p>
        <h2 class="h2 split" id="aithra-kinds-t">Resultados que <em>se usan.</em></h2>
      </div>
      <p class="lead">Cada entregable trae su barra de acciones, igual en Studio que en el chat.</p>
    </div>
    <ul class="aithra-p-kinds">
      ${Ir.map(e=>`<li class="card aithra-p-kind reveal"><span class="mono">${G(xe[e.k]||e.k)}</span><h3>${G(e.t)}</h3><p class="muted">${G(e.d)}</p></li>`).join(``)}
    </ul>
    <ul class="aithra-p-acts reveal" aria-label="Acciones disponibles en cada entregable">
      ${Lr.map(([e,t,n])=>`<li>${W(e,18)}<b>${G(t)}</b><span class="tiny muted">${G(n)}</span></li>`).join(``)}
    </ul>
  </div>
</section>

<section class="section aithra-p-team" aria-labelledby="aithra-team-t">
  <div class="container aithra-p-team-grid">
    <div class="reveal">
      <p class="eyebrow mono">— Para el equipo</p>
      <h2 class="h2 split" id="aithra-team-t">Marketing y operación, <em>en piloto automático.</em></h2>
      <p class="lead">En modo Equipo, AITHRA suma ${r.length||`varias`} habilidades para quien comunica, vende y organiza: calendarios de contenido alineados a la preventa, campañas por fases, respuestas a mensajes con datos reales, secuencias de correo y checklists de logística con fechas calculadas.</p>
      <p class="muted">Activa el modo Equipo en Studio. Si tienes un código de acceso, AITHRA usa la IA completa; sin código, funciona en Modo básico.</p>
      <a class="btn btn--ghost" href="/studio?skill=verificador-cofepris" data-route>Abrir Studio en modo Equipo →</a>
    </div>
    <ul class="aithra-p-team-list reveal">
      ${r.map(e=>`<li><button type="button" class="aithra-p-team-item" data-skill="${G(e.id)}"><span aria-hidden="true">${G(e.icon||`◇`)}</span><span><b>${G(e.name)}</b><small>${G(e.tagline||``)}</small></span><i aria-hidden="true">→</i></button></li>`).join(``)}
    </ul>
  </div>
</section>

<section class="section aithra-p-engines" aria-labelledby="aithra-eng-t">
  <div class="container">
    <div class="sec-head">
      <p class="eyebrow mono">— Dos motores, siempre disponible</p>
      <h2 class="h2 split" id="aithra-eng-t">Honesta sobre <em>cómo trabaja.</em></h2>
    </div>
    <div class="aithra-p-eng-grid">
      <article class="card aithra-p-eng reveal" data-eng="claude">
        <span class="aithra-p-eng-dot" aria-hidden="true"></span>
        <h3 class="h3">IA completa (Claude)</h3>
        <p class="muted">Redacta, razona y refina cada entregable a la medida de tu petición, siempre anclada a los datos reales de la academia. Entiende ajustes libres como “enfócalo en dermatólogos” o “agrega una fila de totales”.</p>
      </article>
      <article class="card aithra-p-eng reveal" data-eng="local">
        <span class="aithra-p-eng-dot" aria-hidden="true"></span>
        <h3 class="h3">Modo básico</h3>
        <p class="muted">Si no hay conexión con la IA, cada habilidad sigue funcionando con generadores locales: bancos de preguntas curados, glosario, reglas de publicidad y cálculos exactos. Cada resultado indica con qué motor se hizo.</p>
      </article>
    </div>
    <p class="aithra-p-eng-now tiny mono" data-eng-now aria-live="polite">Comprobando el motor disponible…</p>
  </div>
</section>

<section class="section aithra-p-privacy" aria-labelledby="aithra-priv-t">
  <div class="container">
    <div class="sec-head">
      <p class="eyebrow mono">— Privacidad y límites</p>
      <h2 class="h2 split" id="aithra-priv-t">Clara en lo que <em>no hace.</em></h2>
    </div>
    <ul class="aithra-p-limits">
      <li class="reveal"><h3>No sustituye tu juicio clínico</h3><p class="muted">AITHRA es una herramienta educativa para profesionales de la salud. No da dosis ni indicaciones para pacientes concretos.</p></li>
      <li class="reveal"><h3>Tus datos no se guardan</h3><p class="muted">Lo que escribes en los formularios solo se usa para generar la respuesta. Tu biblioteca vive en tu navegador, sin cuentas ni servidores.</p></li>
      <li class="reveal"><h3>Nada de pacientes identificables</h3><p class="muted">No escribas nombres, teléfonos ni expedientes. Antes de compartir un caso, pásalo por el <a class="link" href="/studio?skill=anonimizador" data-route>anonimizador</a>.</p></li>
      <li class="reveal"><h3>Datos verificables</h3><p class="muted">Fechas, precios y cupos salen solo de la información oficial de la academia. Si algo no está ahí, AITHRA te lo dice.</p></li>
    </ul>
  </div>
</section>

<section class="section aithra-p-cta" aria-labelledby="aithra-cta-t">
  <div class="container aithra-p-cta-box card reveal">
    <p class="eyebrow mono">— Empieza ahora</p>
    <h2 class="h2" id="aithra-cta-t">¿Qué construimos <em>hoy?</em></h2>
    <p class="lead">${n.length?`${n.length} habilidades abiertas para la comunidad médica`:`Habilidades abiertas para la comunidad médica`}, sin registro.</p>
    <div class="aithra-p-ctas">
      <a class="btn btn--primary magnetic" href="/studio" data-route>${W(`spark`)} Abrir AITHRA Studio</a>
      <button type="button" class="btn btn--ghost magnetic" data-aithra-open="¿Qué puedes hacer por mí?">Hablar en el chat</button>
    </div>
  </div>
</section>`},mount(e){let t=e.root,n=e=>t.querySelector(e),r=e=>[...t.querySelectorAll(e)],i=!!e.reduced,a=[],o=(e,t,n,r)=>{e&&(e.addEventListener(t,n,r),a.push(()=>e.removeEventListener(t,n,r)))},s=n(`.aithra-p-canvas`),c=n(`[data-status]`),l=null;try{l=new ot(s,{reduced:i}),l.playIntro?.(),e.onTick?.(()=>l?.tick())}catch{n(`.aithra-p-stage`).classList.add(`is-fallback`)}let u=null;l&&`ResizeObserver`in window&&(u=new ResizeObserver(()=>l?.resize()),u.observe(s));let d={idle:`En espera`,listening:`Escuchando`,thinking:`Pensando`,happy:`Listo`,speaking:`Respondiendo`},f=e=>{try{l?.set(e)}catch{}c.textContent=d[e]||d.idle},p;r(`.aithra-p-skill, .aithra-p-team-item`).forEach(e=>{o(e,`pointerenter`,()=>{clearTimeout(p),l?.state===`idle`&&f(`listening`)}),o(e,`pointerleave`,()=>{clearTimeout(p),p=setTimeout(()=>l?.state===`listening`&&f(`idle`),500)})});let m=r(`.aithra-p-filters [data-g]`),h=t=>{m.forEach(e=>e.setAttribute(`aria-selected`,String(e.dataset.g===t))),r(`[data-group]`).forEach(e=>{let n=t===`all`||e.dataset.group===t;e.hidden=!n,n&&(e.style.opacity=`1`,e.style.transform=`none`)}),e.ScrollTrigger?.refresh?.()};m.forEach(e=>o(e,`click`,()=>h(e.dataset.g)));let g=n(`[data-eng-now]`),_=e=>{r(`[data-eng]`).forEach(t=>t.classList.toggle(`is-on`,t.dataset.eng===e)),g.textContent=e===`claude`?`Ahora mismo: IA completa (Claude) disponible.`:`Ahora mismo: Modo básico (sin conexión a la IA). Todas las habilidades funcionan.`},v=new AbortController;Ee()?_(`local`):ce({signal:v.signal}).then(e=>_(e===`claude`?`claude`:`local`)).catch(()=>{});let y=n(`[data-demo-form]`),b=n(`[data-demo-fields]`),x=n(`[data-demo-out]`),S=r(`[data-demo]`),C=Fr[0],w=null,T=0;function E(){let e=A(C.id);if(n(`[data-demo-blurb]`).textContent=C.blurb,n(`[data-demo-studio]`).setAttribute(`href`,`/studio?skill=${encodeURIComponent(C.id)}`),!e)b.innerHTML=`<p class="muted tiny">Esta habilidad aún no está disponible en tu navegador.</p>`;else if(C.id===`verificador-cofepris`){let t=Ur(e,e=>e.type===`textarea`)||Ur(e,e=>e.type===`text`||!e.type);n(`[data-demo-cta]`).textContent=`Verificar copy`,b.innerHTML=`
          <label class="aithra-p-label" for="aithra-demo-copy">${G(t?.label||`Copy publicitario`)}</label>
          <div class="aithra-p-ta"><textarea id="aithra-demo-copy" name="${G(t?.name||`copy`)}" rows="7" maxlength="2000" data-lenis-prevent>${G(Pr)}</textarea>
          <span class="mono aithra-p-count" aria-hidden="true"></span></div>
          <p class="tiny muted">Ejemplo ficticio con errores a propósito. Pega aquí tu propio texto.</p>`;let r=b.querySelector(`textarea`),i=b.querySelector(`.aithra-p-count`),a=()=>{i.textContent=`${r.value.length} / 2000`};r.addEventListener(`input`,a),a()}else if(C.id===`comparador`){let t=Ur(e,e=>e.type===`masterclasses`);n(`[data-demo-cta]`).textContent=`Comparar`,b.innerHTML=`<fieldset class="aithra-p-fs"><legend class="aithra-p-label">${G(t?.label||`Masterclasses a comparar`)} <span class="tiny muted">(2 a 4)</span></legend>
          <div class="aithra-p-chips">${V.map((e,n)=>`<label class="aithra-p-chip"><input class="art-sr" type="checkbox" name="${G(t?.name||`masterclasses`)}" value="${G(e.id)}" ${n<2?`checked`:``}><span>${W(`check`,12)}${G(e.title)}</span></label>`).join(``)}</div>
          <p class="aithra-p-err tiny" role="alert" hidden></p></fieldset>`}else{let t=Ur(e,e=>e.type===`select`&&/tema|topic/i.test(e.name))||Ur(e,e=>e.type===`select`);n(`[data-demo-cta]`).textContent=`Crear quiz`;let r=Array.isArray(t?.options)?t.options:[];b.innerHTML=t?`<fieldset class="aithra-p-fs"><legend class="aithra-p-label">${G(t.label||`Tema`)}</legend>
            <div class="aithra-p-chips">${r.map((e,n)=>`<label class="aithra-p-chip"><input class="art-sr" type="radio" name="${G(t.name)}" value="${G(Wr(e))}" ${n===0?`checked`:``}><span>${G(Gr(e))}</span></label>`).join(``)}</div></fieldset>`:`<p class="muted tiny">Se usará el tema predeterminado.</p>`}}function D(){let e=A(C.id),t={};b.querySelectorAll(`textarea`).forEach(e=>t[e.name]=e.value.trim());let n=[...b.querySelectorAll(`input[type="checkbox"]`)];n.length&&(t[n[0].name]=n.filter(e=>e.checked).map(e=>e.value));let r=b.querySelector(`input[type="radio"]:checked`);return r&&(t[r.name]=r.value),{skill:e,inputs:Hr(e,t)}}async function O(){let{skill:e,inputs:t}=D();if(!e)return;let n=b.querySelector(`textarea`);if(n&&n.value.trim().length<10){n.focus(),n.setAttribute(`aria-invalid`,`true`);return}n?.removeAttribute(`aria-invalid`);let r=b.querySelector(`.aithra-p-err`),a=b.querySelectorAll(`input[type="checkbox"]:checked`).length;if(r){let e=a<2||a>4;if(r.hidden=!e,r.textContent=e?`Elige de 2 a 4 masterclasses.`:``,e){b.querySelector(`input[type="checkbox"]`)?.focus();return}}w?.abort(),w=new AbortController;let o=++T;f(`thinking`),x.className=`aithra-p-demo-run`,x.innerHTML=`<div class="aithra-p-loading" role="status"><span class="aithra-p-dots" aria-hidden="true"><i></i><i></i><i></i></span><span>AITHRA está trabajando…</span></div>`;let s=performance.now();try{let n=await re(e.id,t,{forceLocal:!0,signal:w.signal}),r=(i?120:700)-(performance.now()-s);if(r>0&&await new Promise(e=>setTimeout(e,r)),o!==T)return;x.className=`aithra-p-demo-res`,x.innerHTML=``,n.meta={...n.meta||{},inputs:t},x.appendChild(se(n,{headingLevel:3})),f(`happy`)}catch(e){if(e?.name===`AbortError`||o!==T)return;f(`error`),x.className=`aithra-p-demo-empty`,x.innerHTML=`<p class="muted">No se pudo ejecutar la demo. Inténtalo de nuevo o ábrela en Studio.</p>`}}function ee(e,{focus:t=!1,run:r=!0}={}){C=Fr[e],S.forEach((t,n)=>{t.setAttribute(`aria-selected`,String(n===e)),t.tabIndex=n===e?0:-1}),n(`#aithra-demo-panel`).setAttribute(`aria-labelledby`,`aithra-demo-tab-${e}`),t&&S[e].focus(),E(),r&&O()}S.forEach((e,t)=>o(e,`click`,()=>ee(t))),o(n(`.aithra-p-demo-tabs`),`keydown`,e=>{if(![`ArrowLeft`,`ArrowRight`,`Home`,`End`].includes(e.key))return;e.preventDefault();let t=Fr.indexOf(C);ee(e.key===`Home`?0:e.key===`End`?Fr.length-1:(t+(e.key===`ArrowRight`?1:-1)+Fr.length)%Fr.length,{focus:!0})}),o(y,`submit`,e=>{e.preventDefault(),O()}),o(y,`keydown`,e=>{e.key===`Enter`&&(e.metaKey||e.ctrlKey)&&(e.preventDefault(),O())}),ee(0,{run:!1});let k=null,j=n(`#demo`);return`IntersectionObserver`in window?(k=new IntersectionObserver(e=>{e.some(e=>e.isIntersecting)&&(k.disconnect(),k=null,O())},{rootMargin:`0px 0px -20% 0px`}),k.observe(j)):O(),()=>{if(w?.abort(),v.abort(),k?.disconnect(),u?.disconnect(),clearTimeout(p),a.forEach(e=>e()),l){try{l.destroy()}catch{}l=null}}}},qr=`aithra:studio-mode`,$=e=>String(e??``).toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``),Jr=new Set(`para.que.con.una.uno.los.las.del.por.como.mas.quiero.necesito.hazme.haz.dame.mis.sus.este.esta.esto.sobre.unos.unas.ayudame.ayuda.puedes.me.mi`.split(`.`)),Yr={comunidad:[`ruta-aprendizaje`,`comparador`,`entrenador`,`handout-paciente`,`anonimizador`,`simulador-inversion`],equipo:[`verificador-cofepris`,`calendario-contenido`,`respuestas-dm`,`campana-lanzamiento`,`secuencia-correos`,`seguimiento-prospectos`]},Xr={entrenador:[`quiz`,`examen`,`preguntas`,`repaso`,`estudiar`,`flashcards`,`tarjetas`,`practicar`],"resumen-cientifico":[`abstract`,`articulo`,`paper`,`journal`,`resumen`,`estudio`,`resume`],glosario:[`que es`,`explica`,`concepto`,`significa`,`definicion`,`termino`],"ruta-aprendizaje":[`ruta`,`empezar`,`camino`,`plan`,`cual me conviene`,`por donde`,`perfil`],comparador:[`compara`,`comparar`,`diferencia`,`versus`,`vs`,`cual es mejor`],"simulador-inversion":[`inversion`,`precio`,`retorno`,`mensualidades`,`pagos`,`equilibrio`,`costo`,`msi`],"agenda-2027":[`agenda`,`calendario`,`fechas`,`recordatorio`,`viaje`],"handout-paciente":[`paciente`,`hoja`,`cuidados`,`material`,`indicaciones`,`folleto`],anonimizador:[`anonimizar`,`anonimo`,`datos personales`,`privacidad`,`quitar nombres`],"caso-estructurado":[`caso`,`presentar`,`colegas`,`comunidad`],"calendario-contenido":[`contenido`,`posts`,`publicaciones`,`redes`,`instagram`,`parrilla`],"campana-lanzamiento":[`campana`,`lanzamiento`,`preventa`,`teaser`],"verificador-cofepris":[`cofepris`,`publicidad`,`copy`,`verifica`,`anuncio`,`cumplimiento`],"respuestas-dm":[`dm`,`mensaje`,`comentario`,`responder`,`inbox`],"secuencia-correos":[`correo`,`correos`,`email`,`newsletter`,`secuencia`],"reutilizar-blog":[`carrusel`,`reel`,`blog`,`reutilizar`,`guion`],"seguimiento-prospectos":[`prospecto`,`seguimiento`,`lead`,`interesado`],"checklist-evento":[`logistica`,`checklist`,`evento`,`insumos`,`constancias`],"resumen-conversacion":[`conversacion`,`chat`,`hilo`,`acuerdos`,`pendientes`,`minuta`]},Zr={entrenador:[`Eligiendo preguntas del banco del tema…`,`Ordenando de lo fundamental a lo clínico…`,`Redactando explicaciones…`,`Preparando tarjetas de repaso…`],"resumen-cientifico":[`Leyendo el texto…`,`Detectando objetivo, método y hallazgos…`,`Ponderando las oraciones clave…`,`Formulando preguntas para discutir…`],glosario:[`Buscando el concepto en el glosario…`,`Redactando la explicación para colegas…`,`Traduciéndolo a lenguaje de paciente…`],"ruta-aprendizaje":[`Leyendo su perfil…`,`Cruzando fechas 2027…`,`Ordenando masterclasses por objetivo…`,`Calculando inversión en preventa…`,`Proponiendo calendario de pagos…`],comparador:[`Reuniendo las masterclasses…`,`Alineando fechas, cupos y modalidades…`,`Comparando precios de lista y preventa…`,`Redactando el veredicto…`],"simulador-inversion":[`Sumando la inversión…`,`Aplicando el plan de pago…`,`Calculando ahorro por preventa…`,`Estimando el punto de equilibrio…`],"agenda-2027":[`Ordenando sus fechas 2027…`,`Programando recordatorios…`,`Generando el archivo de calendario…`,`Armando su checklist de preparación…`],"handout-paciente":[`Eligiendo el tratamiento…`,`Escribiendo en lenguaje claro…`,`Agregando cuidados generales…`,`Incluyendo aviso legal…`],anonimizador:[`Buscando nombres, teléfonos y correos…`,`Detectando CURP, RFC y expedientes…`,`Reemplazando fechas y direcciones…`,`Verificando la versión segura…`],"caso-estructurado":[`Ordenando el caso…`,`Anonimizando datos sensibles…`,`Estructurando la presentación…`,`Formulando la pregunta a colegas…`],"calendario-contenido":[`Revisando fechas de preventa y eventos…`,`Distribuyendo canales y formatos…`,`Escribiendo ganchos y copys…`,`Sugiriendo hashtags…`],"campana-lanzamiento":[`Definiendo fases de la campaña…`,`Alineando con la fecha de la masterclass…`,`Redactando piezas por canal…`],"verificador-cofepris":[`Leyendo el copy…`,`Contrastando con lineamientos de publicidad…`,`Clasificando hallazgos por severidad…`,`Redactando la versión corregida…`],"respuestas-dm":[`Leyendo el mensaje…`,`Detectando la intención…`,`Consultando datos reales…`,`Redactando tres tonos de respuesta…`],"secuencia-correos":[`Definiendo el objetivo de la secuencia…`,`Calendarizando envíos…`,`Escribiendo asuntos y preheaders…`,`Redactando los correos…`],"reutilizar-blog":[`Leyendo el artículo…`,`Extrayendo ideas clave…`,`Diseñando las 7 slides…`,`Escribiendo el guion de 30 s…`],"seguimiento-prospectos":[`Leyendo las notas…`,`Estimando nivel de interés…`,`Definiendo la siguiente mejor acción…`,`Escribiendo mensajes del día 0, 2 y 5…`],"checklist-evento":[`Calculando fechas D-30 a D+7…`,`Listando insumos y materiales…`,`Agregando constancias y encuesta…`],"resumen-conversacion":[`Leyendo la conversación…`,`Identificando acuerdos…`,`Asignando pendientes…`,`Redactando borrador de respuesta…`]},Qr=[`Leyendo sus entradas…`,`Consultando datos de la academia…`,`Construyendo el entregable…`],$r={"ruta-aprendizaje":[`simulador-inversion`,`agenda-2027`,`comparador`],comparador:[`simulador-inversion`,`ruta-aprendizaje`,`agenda-2027`],"simulador-inversion":[`agenda-2027`,`comparador`],"agenda-2027":[`entrenador`,`simulador-inversion`],entrenador:[`glosario`,`resumen-cientifico`],glosario:[`handout-paciente`,`entrenador`],"resumen-cientifico":[`entrenador`,`glosario`],"handout-paciente":[`anonimizador`,`glosario`],anonimizador:[`caso-estructurado`],"caso-estructurado":[`anonimizador`,`resumen-cientifico`],"calendario-contenido":[`verificador-cofepris`,`campana-lanzamiento`],"campana-lanzamiento":[`verificador-cofepris`,`secuencia-correos`,`calendario-contenido`],"verificador-cofepris":[`calendario-contenido`,`respuestas-dm`],"respuestas-dm":[`seguimiento-prospectos`,`verificador-cofepris`],"secuencia-correos":[`verificador-cofepris`,`campana-lanzamiento`],"reutilizar-blog":[`verificador-cofepris`,`calendario-contenido`],"seguimiento-prospectos":[`respuestas-dm`,`resumen-conversacion`],"checklist-evento":[`resumen-conversacion`,`campana-lanzamiento`],"resumen-conversacion":[`seguimiento-prospectos`,`checklist-evento`]},ei=e=>String(e&&typeof e==`object`?e.value??e.label:e),ti=e=>String(e&&typeof e==`object`?e.label??e.value:e),ni=e=>e===`text`||e===`textarea`||!e;function ri(){let e=new Date().getHours();return e<12?`Buenos días`:e<19?`Buenas tardes`:`Buenas noches`}function ii(e,t){let n=$(t).split(/[^a-z0-9ñ]+/).filter(e=>e.length>2&&!Jr.has(e));if(!n.length)return 0;let r=$([e.name,e.tagline,...(e.examples||[]).map(e=>typeof e==`string`?e:e?.label||``),...Xr[e.id]||[]].join(` `)),i=(Xr[e.id]||[]).map($),a=0;for(let e of n)i.some(t=>t.includes(e)||e.startsWith(t.slice(0,Math.max(4,t.length-2))))?a+=3:r.includes(e)?a+=1:e.length>5&&r.includes(e.slice(0,5))&&(a+=.5);let o=$(t);for(let e of i)e.includes(` `)&&o.includes(e)&&(a+=3);return a}function ai(e,t,n){return`<label class="studio-mc">
    <input class="studio-vh" type="${t}" name="${G(n)}" value="${G(e.id)}">
    <span class="studio-mc-img"><img src="${G(e.card||e.cover)}" alt="" loading="lazy" decoding="async"></span>
    <span class="studio-mc-body"><span class="mono">${G(e.shortDate)} · ${G(e.area)}</span><b>${G(e.title)}</b><span class="tiny">${G(e.mode)}</span></span>
    <span class="studio-mc-check" aria-hidden="true">${W(`check`,12)}</span>
  </label>`}function oi(e,t){let n=`${t}-${e.name}`,r=`${n}-err`,i=`${n}-help`,a=!!e.required,o=`${G(e.label||e.name)}${a?`<span class="studio-req" aria-hidden="true"> *</span>`:`<span class="studio-optional">opcional</span>`}`,s=e.help||e.hint,c=`${s?i+` `:``}${r}`,l=`id="${n}" name="${G(e.name)}" aria-describedby="${c}" ${a?`aria-required="true"`:``}`,u=s?`<p class="studio-help tiny" id="${i}">${G(s)}</p>`:``,d=`<p class="studio-err tiny" id="${r}" role="alert" hidden></p>`,f=(t,r=!1)=>r?`<fieldset class="studio-field" data-field="${G(e.name)}" data-type="${G(e.type)}" aria-describedby="${c}"><legend class="studio-label">${o}</legend>${u}${t}${d}</fieldset>`:`<div class="studio-field" data-field="${G(e.name)}" data-type="${G(e.type||`text`)}"><label class="studio-label" for="${n}">${o}</label>${u}${t}${d}</div>`,p=e.placeholder?`placeholder="${G(e.placeholder)}"`:``,m=Array.isArray(e.options)?e.options:[];switch(e.type){case`textarea`:{let t=e.max||e.maxLength||6e3;return f(`<div class="studio-textarea"><textarea ${l} rows="${e.rows||6}" maxlength="${t}" ${p} data-lenis-prevent></textarea><span class="studio-counter mono" aria-hidden="true">0 / ${t.toLocaleString(`es-MX`)}</span></div>`)}case`number`:return f(`<input class="studio-input" type="number" inputmode="decimal" step="any" ${e.min==null?`min="0"`:`min="${+e.min}"`} ${e.max==null?``:`max="${+e.max}"`} ${l} ${p}>`);case`date`:return f(`<input class="studio-input" type="date" ${l}>`);case`month`:return f(`<input class="studio-input" type="month" min="2027-01" max="2027-12" ${l} placeholder="AAAA-MM">`);case`select`:return m.length>7?f(`<div class="studio-select"><select class="studio-input" ${l}><option value="">Elija una opción</option>${m.map(e=>`<option value="${G(ei(e))}">${G(ti(e))}</option>`).join(``)}</select>${W(`chev`,14)}</div>`):f(`<div class="studio-chips">${m.map(t=>`<label class="studio-chip"><input class="studio-vh" type="radio" name="${G(e.name)}" value="${G(ei(t))}"><span>${G(ti(t))}</span></label>`).join(``)}</div>`,!0);case`multiselect`:return f(`<div class="studio-chips">${m.map(t=>`<label class="studio-chip"><input class="studio-vh" type="checkbox" name="${G(e.name)}" value="${G(ei(t))}"><span>${W(`check`,12)}${G(ti(t))}</span></label>`).join(``)}</div>`,!0);case`masterclass`:return f(`<div class="studio-mcs">${V.map(t=>ai(t,`radio`,e.name)).join(``)}</div>`,!0);case`masterclasses`:return f(`<div class="studio-mcs">${V.map(t=>ai(t,`checkbox`,e.name)).join(``)}</div>`,!0);case`blog`:return f(`<div class="studio-blogs">${R.map(t=>`<label class="studio-mc studio-mc--blog">
          <input class="studio-vh" type="radio" name="${G(e.name)}" value="${G(t.id)}">
          <span class="studio-mc-img"><img src="${G(t.image)}" alt="" loading="lazy" decoding="async"></span>
          <span class="studio-mc-body"><span class="mono">${G(t.category)} · ${G(t.date)}</span><b>${G(t.title)}</b><span class="tiny">${G(t.subtitle||``)}</span></span>
          <span class="studio-mc-check" aria-hidden="true">${W(`check`,12)}</span></label>`).join(``)}</div>`,!0);default:return f(`<input class="studio-input" type="text" autocomplete="off" ${e.max?`maxlength="${+e.max}"`:``} ${l} ${p}>`)}}function si(e,t){let n={};for(let r of t.inputs||[]){let t=e.querySelector(`[data-field="${CSS.escape(r.name)}"]`);if(t)switch(r.type){case`select`:{let e=t.querySelector(`select`);n[r.name]=e?e.value:t.querySelector(`input:checked`)?.value||``;break}case`masterclass`:case`blog`:n[r.name]=t.querySelector(`input:checked`)?.value||``;break;case`multiselect`:case`masterclasses`:n[r.name]=[...t.querySelectorAll(`input:checked`)].map(e=>e.value);break;case`number`:{let e=t.querySelector(`input`).value;n[r.name]=e===``?``:Number(e);break}default:{let e=t.querySelector(`textarea, input`);n[r.name]=e?e.value.trim():``}}}return n}function ci(e,t){let n=$(t).trim();return n?e.find(e=>$(e)===n)??e.find(e=>$(e).startsWith(n)||n.length>2&&n.startsWith($(e)))??(n.length>2?e.find(e=>$(e).includes(n)):void 0)??null:null}function li(e,t,n={}){for(let r of t.inputs||[]){if(!(r.name in n))continue;let t=n[r.name],i=e.querySelector(`[data-field="${CSS.escape(r.name)}"]`);if(!i)continue;let a=i.querySelector(`select`),o=i.querySelectorAll(`input[type="radio"], input[type="checkbox"]`);if(a)a.value=ci([...a.options].map(e=>e.value).filter(Boolean),t)??``;else if(o.length){let e=[...o].map(e=>e.value),n=(Array.isArray(t)?t:[t]).map(t=>ci(e,t)).filter(e=>e!=null);o.forEach(e=>e.checked=n.includes(e.value))}else{let e=i.querySelector(`textarea, input`);e&&(e.value=t??``,e.dispatchEvent(new Event(`input`,{bubbles:!0})))}}}function ui(e){let t={};for(let n of e.inputs||[])n.default!=null&&(t[n.name]=n.default);return t}function di(e,t,n){let r=null;for(let i of t.inputs||[]){let t=e.querySelector(`[data-field="${CSS.escape(i.name)}"]`);if(!t)continue;let a=t.querySelector(`.studio-err`),o=n[i.name],s=``,c=o==null||o===``||Array.isArray(o)&&!o.length;i.required&&c?s=Array.isArray(o)||[`select`,`masterclass`,`blog`].includes(i.type)?`Elija al menos una opción.`:`Este campo es necesario.`:Array.isArray(o)&&!c?i.min&&o.length<i.min?s=`Elija al menos ${i.min}.`:i.max&&o.length>i.max&&(s=`Elija como máximo ${i.max}.`):i.type===`number`&&!c?Number.isNaN(o)?s=`Escriba un número válido.`:o<(i.min??0)?s=`Debe ser mayor o igual a ${i.min??0}.`:i.max!=null&&o>i.max&&(s=`Debe ser menor o igual a ${i.max}.`):!c&&typeof o==`string`&&i.minLength&&o.length<i.minLength&&(s=`Escriba al menos ${i.minLength} caracteres.`),a.hidden=!s,a.textContent=s,t.classList.toggle(`is-invalid`,!!s),t.querySelectorAll(`input:not([type="radio"]):not([type="checkbox"]), textarea, select`).forEach(e=>e.setAttribute(`aria-invalid`,String(!!s))),s&&!r&&(r=t)}return r}var fi={path:`/studio`,title:`AITHRA Studio · Dr. to Dr. Academy`,description:`AITHRA Studio: habilidades de IA que producen entregables reales para médicos — rutas de aprendizaje, comparativas, quizzes, materiales para pacientes, verificación COFEPRIS y más.`,scene:`galaxy`,sceneOpacity:.35,chapter:`Studio`,render(){return`
<section class="studio" data-view="home" data-tab="canvas" aria-label="AITHRA Studio">
  <div class="studio-top">
    <div class="studio-brand">
      <span class="mono studio-brand-k">AITHRA</span>
      <h1 class="studio-h1" tabindex="-1">Studio</h1>
    </div>
    <button type="button" class="studio-status" data-status aria-describedby="studio-status-tip">
      <i aria-hidden="true"></i><span>Comprobando conexión…</span>
    </button>
    <div class="studio-top-r">
      <div class="studio-mode" role="group" aria-label="Modo de AITHRA">
        <button type="button" data-mode="comunidad" aria-pressed="true">Comunidad</button>
        <button type="button" data-mode="equipo" aria-pressed="false">Equipo</button>
      </div>
      <button type="button" class="studio-ghostbtn" data-aithra-open="" aria-label="Abrir el chat de AITHRA"><span class="mini-aithra" aria-hidden="true"><i></i><i></i></span><span class="studio-hide-sm">Chat</span></button>
    </div>
  </div>
  <form class="studio-team" data-team hidden>
    <label for="studio-team-code">Código de acceso del equipo <small>(opcional)</small></label>
    <div class="studio-team-row">
      <input id="studio-team-code" class="studio-input" type="password" autocomplete="off" placeholder="••••••">
      <button type="submit" class="btn btn--primary btn--sm">Guardar</button>
      <button type="button" class="btn btn--ghost btn--sm" data-team-skip>Continuar sin código</button>
    </div>
    <p class="tiny muted">El código habilita la IA completa para el equipo. Solo se guarda en esta pestaña.</p>
  </form>

  <div class="studio-tabs" role="tablist" aria-label="Secciones de Studio">
    <button type="button" role="tab" id="studio-tab-skills" aria-controls="studio-p-skills" aria-selected="false" data-tab-btn="skills">Habilidades</button>
    <button type="button" role="tab" id="studio-tab-canvas" aria-controls="studio-p-canvas" aria-selected="true" data-tab-btn="canvas">Lienzo</button>
    <button type="button" role="tab" id="studio-tab-lib" aria-controls="studio-p-lib" aria-selected="false" data-tab-btn="lib">Biblioteca</button>
  </div>

  <div class="studio-grid">
    <aside class="studio-panel studio-skills" id="studio-p-skills" role="tabpanel" aria-labelledby="studio-tab-skills" data-lenis-prevent>
      <div class="studio-search">
        <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><circle cx="11" cy="11" r="6.5"/><path d="m16 16 4 4"/></svg>
        <label class="art-sr" for="studio-q">Buscar habilidades</label>
        <input id="studio-q" type="search" placeholder="Buscar habilidad" autocomplete="off">
        <kbd class="mono" aria-hidden="true">/</kbd>
      </div>
      <nav class="studio-list" aria-label="Habilidades" data-list></nav>
    </aside>

    <div class="studio-panel studio-canvas" id="studio-p-canvas" role="tabpanel" aria-labelledby="studio-tab-canvas" data-lenis-prevent>
      <div class="studio-orb" aria-hidden="true"><canvas></canvas><span class="mini-aithra studio-orb-fallback"><i></i><i></i></span></div>
      <div class="studio-stage" data-stage></div>
    </div>

    <aside class="studio-panel studio-lib" id="studio-p-lib" role="tabpanel" aria-labelledby="studio-tab-lib" data-lenis-prevent>
      <div class="studio-lib-head">
        <h2 class="studio-ph">Biblioteca</h2>
        <div class="studio-seg" role="group" aria-label="Ver">
          <button type="button" data-lib="saved" aria-pressed="true">Guardados <span data-n="saved">0</span></button>
          <button type="button" data-lib="recent" aria-pressed="false">Recientes <span data-n="recent">0</span></button>
        </div>
      </div>
      <ul class="studio-lib-list" data-lib-list></ul>
    </aside>

    <aside class="studio-panel studio-ctx" aria-label="Contexto" data-lenis-prevent>
      <div class="studio-ctx-block">
        <h2 class="studio-ph">Motor</h2>
        <div class="studio-engine" data-engine-list></div>
        <p class="tiny muted" id="studio-status-tip" data-engine-tip></p>
      </div>
      <div class="studio-ctx-block">
        <h2 class="studio-ph">Fuentes usadas</h2>
        <ul class="studio-sources" data-sources></ul>
      </div>
      <div class="studio-ctx-block" data-inputs-block hidden>
        <h2 class="studio-ph">Sus entradas</h2>
        <dl class="studio-inputs" data-inputs></dl>
      </div>
      <div class="studio-ctx-block studio-ctx-note">
        <h2 class="studio-ph">Aviso</h2>
        <p class="tiny">AITHRA es una herramienta educativa para profesionales de la salud. No sustituye el juicio clínico ni da indicaciones para pacientes concretos. No escriba datos que identifiquen a un paciente: use el <a class="link" href="/studio?skill=anonimizador" data-route>anonimizador</a>.</p>
      </div>
      <p class="studio-kbd tiny muted"><kbd>/</kbd> buscar · <kbd>Esc</kbd> volver · <kbd>⌘</kbd><kbd>↵</kbd> generar</p>
    </aside>
  </div>
  <div class="studio-toast" role="status" aria-live="polite" hidden></div>
</section>`},mount(e){let t=e.root.querySelector(`.studio`),n=e=>t.querySelector(e),r=n(`[data-stage]`),i=n(`[data-list]`),a=n(`#studio-q`),o=!!e.reduced,s=[],c=(e,t,n,r)=>{e.addEventListener(t,n,r),s.push(()=>e.removeEventListener(t,n,r))},l={mode:(()=>{try{return sessionStorage.getItem(qr)===`equipo`?`equipo`:`comunidad`}catch{return`comunidad`}})(),view:`home`,skill:null,inputs:{},versions:[],vi:0,controller:null,engine:Ee()?`local`:`checking`,libTab:`saved`,notice:null},u=null,d=n(`.studio-orb canvas`);try{u=new ot(d,{reduced:o}),u.playIntro?.()}catch{n(`.studio-orb`).classList.add(`is-fallback`)}let f=e=>{try{u?.set(e)}catch{}},p=0;if(u){if(typeof e.onTick==`function`)e.onTick(()=>u.tick());else{let e=()=>{u.tick(),p=requestAnimationFrame(e)};p=requestAnimationFrame(e)}}let m=null;u&&`ResizeObserver`in window&&(m=new ResizeObserver(()=>u.resize()),m.observe(d));let h;function g(e,{action:t,label:r=`Deshacer`,ms:i=3200}={}){let a=n(`.studio-toast`);a.innerHTML=`<span>${e}</span>${t?`<button type="button">${G(r)}</button>`:``}`,a.hidden=!1,a.classList.remove(`is-out`),t&&(a.querySelector(`button`).onclick=()=>{t(),o()}),clearTimeout(h);let o=()=>{a.classList.add(`is-out`),setTimeout(()=>a.hidden=!0,300)};h=setTimeout(o,t?6e3:i)}function _(e){let t=new URLSearchParams(e).toString();try{history.replaceState(history.state,``,`/studio`+(t?`?`+t:``))}catch{}}function v(e){t.dataset.tab=e,t.querySelectorAll(`[data-tab-btn]`).forEach(t=>t.setAttribute(`aria-selected`,String(t.dataset.tabBtn===e)))}let y=()=>typeof e.mobile==`function`?e.mobile():window.matchMedia(`(max-width: 860px)`).matches;t.querySelectorAll(`[data-tab-btn]`).forEach(e=>c(e,`click`,()=>v(e.dataset.tabBtn))),c(n(`.studio-tabs`),`keydown`,e=>{if(![`ArrowLeft`,`ArrowRight`].includes(e.key))return;let n=[...t.querySelectorAll(`[data-tab-btn]`)],r=n[(n.findIndex(e=>e.getAttribute(`aria-selected`)===`true`)+(e.key===`ArrowRight`?1:-1)+n.length)%n.length];v(r.dataset.tabBtn),r.focus()});let b=()=>{try{return k(l.mode)}catch{return we.filter(e=>l.mode===`equipo`||!e.team)}};function x(){let e=n(`[data-status]`),t=l.engine;e.dataset.engine=t,e.querySelector(`span`).textContent=t===`claude`?`IA completa (Claude)`:t===`local`?`Modo básico (sin conexión a la IA)`:`Comprobando conexión…`,n(`[data-engine-list]`).innerHTML=`
        <div class="studio-engine-row ${t===`claude`?`is-on`:``}"><i aria-hidden="true"></i><span><b>IA completa</b><small>Claude redacta, razona y refina cada entregable.</small></span></div>
        <div class="studio-engine-row ${t===`local`?`is-on`:``}"><i aria-hidden="true"></i><span><b>Modo básico</b><small>Generadores locales con los datos reales de la academia, sin conexión.</small></span></div>`,n(`[data-engine-tip]`).textContent=t===`claude`?`Conectado. Si la IA no responde, AITHRA cambia solo al Modo básico y se lo indica.`:t===`local`?`Sin conexión a la IA en este momento. Todas las habilidades siguen funcionando con generadores locales; algunos ajustes avanzados requieren la IA completa.`:`Verificando si la IA completa está disponible…`}c(n(`[data-status]`),`click`,()=>{y()&&v(`canvas`),n(`.studio-ctx`).scrollIntoView({behavior:o?`auto`:`smooth`,block:`nearest`})});let S=new AbortController;l.engine===`checking`&&ce({signal:S.signal}).then(e=>{l.engine=e===`unknown`?`local`:e,x()}).catch(()=>{}),x();function C(){t.dataset.mode=l.mode,t.querySelectorAll(`[data-mode]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.mode===l.mode)))}function w(e,{ask:t=!0}={}){l.mode=e;try{sessionStorage.setItem(qr,e)}catch{}C(),T();let r=n(`[data-team]`);r.hidden=!(e===`equipo`&&t&&!Ce()&&!Ee()),r.hidden||r.querySelector(`input`).focus(),e===`comunidad`&&l.skill?.team?N():l.view===`home`&&M()}t.querySelectorAll(`[data-mode]`).forEach(e=>c(e,`click`,()=>w(e.dataset.mode))),c(n(`[data-team]`),`submit`,e=>{e.preventDefault();let t=n(`#studio-team-code`).value.trim();ee(t),n(`[data-team]`).hidden=!0,g(t?`Código guardado. Modo equipo completo activo.`:`Sin código: modo equipo básico.`)}),c(n(`[data-team-skip]`),`click`,()=>{n(`[data-team]`).hidden=!0,g(`Modo equipo activo sin código.`)});function T(){let e=$(a.value.trim()),t=b().filter(t=>!e||$(`${t.name} ${t.tagline} ${(Xr[t.id]||[]).join(` `)}`).includes(e)),n=ie.map(e=>({...e,items:t.filter(t=>t.group===e.id)})).filter(e=>e.items.length),r=l.mode===`comunidad`?we.filter(e=>e.team).length:0;i.innerHTML=n.length?n.map(e=>`
          <div class="studio-group">
            <h2 class="studio-ph">${G(e.label)}</h2>
            <ul>${e.items.map(e=>`
              <li><button type="button" class="studio-skill" data-open="${G(e.id)}" ${l.skill?.id===e.id?`aria-current="true"`:``}>
                <span class="studio-skill-ico" aria-hidden="true">${G(e.icon||`◇`)}</span>
                <span class="studio-skill-txt"><b>${G(e.name)}</b><span>${G(e.tagline)}</span></span>
              </button></li>`).join(``)}</ul>
          </div>`).join(``)+(r&&!e?`<button type="button" class="studio-teaser" data-mode-to="equipo"><b>${r} habilidades para el equipo</b><span>Marketing, cumplimiento y operación · Cambiar a modo Equipo →</span></button>`:``):`<p class="studio-empty tiny">No encontré habilidades con “${G(a.value)}”.</p>`}c(a,`input`,T),c(a,`keydown`,e=>{e.key===`Enter`&&(e.preventDefault(),i.querySelector(`[data-open]`)?.click()),e.key===`ArrowDown`&&(e.preventDefault(),i.querySelector(`[data-open]`)?.focus())}),c(i,`click`,e=>{let t=e.target.closest(`[data-open]`);t&&F(t.dataset.open),e.target.closest(`[data-mode-to]`)&&w(`equipo`)}),c(i,`keydown`,e=>{if(![`ArrowDown`,`ArrowUp`].includes(e.key))return;let t=[...i.querySelectorAll(`[data-open]`)],n=t.indexOf(document.activeElement);n<0||(e.preventDefault(),(t[n+(e.key===`ArrowDown`?1:-1)]||(e.key===`ArrowUp`?a:null))?.focus())});let E=n(`.studio-canvas`);function D(){y()?t.getBoundingClientRect().top<0&&t.scrollIntoView({block:`start`,behavior:o?`auto`:`smooth`}):E.scrollTo?.({top:0,behavior:o?`auto`:`smooth`})}function O(e){l.view=e,t.dataset.view=e,r.classList.remove(`is-in`),r.offsetWidth,r.classList.add(`is-in`)}function j(e){return`<button type="button" class="studio-feat" data-open="${G(e.id)}">
        <span class="studio-feat-ico" aria-hidden="true">${G(e.icon||`◇`)}</span>
        <b>${G(e.name)}</b><span>${G(e.tagline)}</span>
        <span class="studio-feat-go mono" aria-hidden="true">Abrir →</span>
      </button>`}function M(){let e=b(),t=(Yr[l.mode]||[]).map(t=>e.find(e=>e.id===t)).filter(Boolean),n=e.filter(e=>!t.includes(e)).slice(0,Math.max(0,6-t.length)),i=[...t,...n].slice(0,6);r.innerHTML=`
        <div class="studio-home">
          <p class="mono studio-eyebrow">${l.mode===`equipo`?`Modo equipo`:`Su estudio de IA`}</p>
          <h2 class="studio-hello">${ri()}. <em>¿Qué construimos hoy?</em></h2>
          <p class="studio-hello-sub">Describa lo que necesita y AITHRA elige la habilidad adecuada. Cada resultado es un entregable que puede copiar, descargar, imprimir, refinar y guardar.</p>
          <form class="studio-ask" data-ask role="search">
            <label class="art-sr" for="studio-ask">Describa lo que necesita</label>
            <input id="studio-ask" type="text" autocomplete="off" placeholder="${l.mode===`equipo`?`Ej. Verifica este copy de Instagram para COFEPRIS`:`Ej. Soy médico general y quiero empezar en estética`}">
            <button type="submit" class="studio-ask-go" aria-label="Buscar habilidad">→</button>
          </form>
          <div class="studio-suggest" data-suggest aria-live="polite"></div>
          <div class="studio-feats">${i.map(j).join(``)}</div>
          <div class="studio-caps">
            <span><b>${e.length}</b> habilidades</span>
            <span><b>${Object.keys(xe).length}</b> tipos de entregable</span>
            <span><b>100%</b> funciona aun sin conexión</span>
          </div>
        </div>`;let o=r.querySelector(`#studio-ask`),s=r.querySelector(`[data-suggest]`),c=()=>{let e=o.value.trim();return e.length<3?[]:b().map(t=>({s:t,n:ii(t,e)})).filter(e=>e.n>0).sort((e,t)=>t.n-e.n).slice(0,3).map(e=>e.s)};o.addEventListener(`input`,()=>{let e=c();s.innerHTML=e.length?`<span class="tiny muted">Sugerencias:</span>${e.map((e,t)=>`<button type="button" class="studio-sug${t===0?` is-top`:``}" data-sug="${G(e.id)}"><span aria-hidden="true">${G(e.icon||`◇`)}</span>${G(e.name)}</button>`).join(``)}`:o.value.trim().length>=3?`<span class="tiny muted">Pulse Enter para ver todas las habilidades relacionadas.</span>`:``});let u=e=>F(e,{seedText:o.value.trim()});s.addEventListener(`click`,e=>{let t=e.target.closest(`[data-sug]`);t&&u(t.dataset.sug)}),r.querySelector(`[data-ask]`).addEventListener(`submit`,e=>{e.preventDefault();let t=c();t[0]?u(t[0].id):o.value.trim()&&(a.value=o.value.trim(),T(),y()&&v(`skills`),a.focus())}),r.querySelectorAll(`.studio-feats [data-open]`).forEach(e=>e.addEventListener(`click`,()=>F(e.dataset.open)))}function N({focus:e=!0}={}){l.controller?.abort(),l.skill=null,l.versions=[],O(`home`),f(`idle`),_({}),M(),T(),ne(),e&&r.querySelector(`#studio-ask`)?.focus({preventScroll:!0})}function P(e){return`aithra:draft:`+e}function F(e,{inputs:t=null,run:n=!1,seedText:i=``}={}){let a=A(e);if(!a){g(`No encontré esa habilidad.`);return}a.team&&l.mode!==`equipo`&&w(`equipo`,{ask:!n}),l.controller?.abort(),l.skill=a,l.versions=[],O(`form`),D(),f(`listening`),setTimeout(()=>l.view===`form`&&f(`idle`),1400),y()&&v(`canvas`);let o=ie.find(e=>e.id===a.group),s=`f`+Math.random().toString(36).slice(2,7),c=Array.isArray(a.examples)?a.examples:[];r.innerHTML=`
        <div class="studio-view">
          <div class="studio-view-head">
            <button type="button" class="studio-back" data-back>← <span>Habilidades</span></button>
            <p class="mono studio-eyebrow">${G(o?.label||``)}${a.team?` · Equipo`:``}</p>
            <h2 class="studio-view-title"><span class="studio-view-ico" aria-hidden="true">${G(a.icon||`◇`)}</span>${G(a.name)}</h2>
            <p class="studio-view-sub">${G(a.tagline)}</p>
          </div>
          ${c.length?`<div class="studio-examples"><span class="tiny muted">Pruebe con:</span>${c.map((e,t)=>`<button type="button" class="studio-example" data-ex="${t}">${G(typeof e==`string`?e:e?.label||`Ejemplo`)}</button>`).join(``)}</div>`:``}
          <form class="studio-form" novalidate data-form>
            ${(a.inputs||[]).map(e=>oi(e,s)).join(``)}
            <div class="studio-form-foot">
              <button type="submit" class="btn btn--primary">${W(`spark`)} Generar</button>
              <button type="button" class="studio-linkbtn" data-clear>Limpiar</button>
              <span class="tiny muted studio-hint-kbd"><kbd>⌘</kbd><kbd>↵</kbd> para generar</span>
            </div>
            <p class="tiny muted studio-privacy">No incluya nombres ni datos que identifiquen a pacientes. Lo que escribe solo se usa para generar esta respuesta.</p>
          </form>
        </div>`;let u=r.querySelector(`[data-form]`);u.querySelectorAll(`.studio-textarea`).forEach(e=>{let t=e.querySelector(`textarea`),n=e.querySelector(`.studio-counter`),r=+t.getAttribute(`maxlength`),i=()=>{n.textContent=`${t.value.length.toLocaleString(`es-MX`)} / ${r.toLocaleString(`es-MX`)}`,n.classList.toggle(`is-near`,t.value.length>r*.9)};t.addEventListener(`input`,i),i()});let d={};try{d=JSON.parse(sessionStorage.getItem(P(e))||`{}`)}catch{}li(u,a,{...ui(a),...d,...t||{}}),i&&te(u,a,i),u.addEventListener(`input`,()=>{try{sessionStorage.setItem(P(e),JSON.stringify(si(u,a)))}catch{}let t=si(u,a);u.querySelectorAll(`.studio-field.is-invalid`).forEach(e=>{let n=(a.inputs||[]).find(t=>t.name===e.dataset.field),r=t[n?.name];r!=null&&r!==``&&(!Array.isArray(r)||r.length)&&(e.classList.remove(`is-invalid`),e.querySelector(`.studio-err`).hidden=!0)})}),u.addEventListener(`change`,()=>u.dispatchEvent(new Event(`input`))),u.addEventListener(`submit`,e=>{e.preventDefault(),p()}),u.addEventListener(`keydown`,e=>{e.key===`Enter`&&(e.metaKey||e.ctrlKey)&&(e.preventDefault(),p())}),r.querySelector(`[data-back]`).addEventListener(`click`,()=>N()),r.querySelector(`[data-clear]`).addEventListener(`click`,()=>{u.reset(),u.querySelectorAll(`textarea`).forEach(e=>e.dispatchEvent(new Event(`input`)));try{sessionStorage.removeItem(P(e))}catch{}li(u,a,ui(a)),u.querySelector(`input, textarea, select`)?.focus()}),r.querySelectorAll(`[data-ex]`).forEach(e=>e.addEventListener(`click`,()=>{te(u,a,c[+e.dataset.ex]),u.dispatchEvent(new Event(`input`)),e.classList.add(`is-used`),u.querySelector(`button[type="submit"]`).focus()}));function p(){let e=si(u,a),t=di(u,a,e);t?((t.querySelector(`input:not([type="radio"]):not([type="checkbox"]), textarea, select`)||t.querySelector(`input`))?.focus(),f(`error`)):I(e)}if(_({skill:e,...t?{inputs:JSON.stringify(t)}:{}}),T(),ne(),n){let e=si(u,a);if(!di(u,a,e)){I(e);return}}requestAnimationFrame(()=>(u.querySelector(`textarea, input.studio-input`)||r.querySelector(`[data-back]`))?.focus({preventScroll:!0}))}function te(e,t,n){if(n&&typeof n==`object`){li(e,t,n.inputs||n);return}let r=String(n||``),i=$(r),a={};for(let e of t.inputs||[]){let t=Array.isArray(e.options)?e.options:[];if(e.type===`select`||e.type===`multiselect`){let n=t.filter(e=>{let t=$(ti(e)).split(/\s+/).filter(e=>e.length>3);return t.length&&t.some(e=>i.includes(e.slice(0,Math.max(4,e.length-1))))});n.length&&(a[e.name]=e.type===`select`?ei(n[0]):n.map(ei))}else if(e.type===`masterclass`||e.type===`masterclasses`){let t=V.filter(e=>i.includes($(e.title).split(` `).slice(0,2).join(` `))||(e.keywords||[]).some(e=>e.length>4&&i.includes($(e))));t.length&&(a[e.name]=e.type===`masterclass`?t[0].id:t.map(e=>e.id))}else if(e.type===`blog`){let t=R.find(e=>(e.keywords||[]).some(e=>e.length>3&&i.includes($(e))));t&&(a[e.name]=t.id)}}let o=(t.inputs||[]).find(e=>e.type===`textarea`)||(t.inputs||[]).find(e=>ni(e.type));o&&(a[o.name]=r),li(e,t,a)}async function I(e,{refine:t=null}={}){let n=l.skill;if(!n)return;l.inputs=e,l.controller?.abort();let i=new AbortController;l.controller=i,l.view;let a=l.versions[l.vi];O(`running`),D(),f(`thinking`);let s=t?[`Aplicando ajuste: ${Te(t)}…`,`Conservando los datos reales…`,`Puliendo el resultado…`]:Zr[n.id]||Qr;r.innerHTML=`
        <div class="studio-view studio-run">
          <div class="studio-view-head">
            <p class="mono studio-eyebrow">${G(n.name)}</p>
            <h2 class="studio-view-title">${t?`Refinando…`:`Trabajando en ello…`}</h2>
          </div>
          <ol class="studio-steps" aria-live="polite">${s.map(e=>`<li><span class="studio-step-dot" aria-hidden="true"></span><span>${G(e)}</span></li>`).join(``)}</ol>
          <p class="studio-stream tiny mono" data-stream hidden></p>
          <button type="button" class="btn btn--ghost btn--sm" data-cancel>Cancelar</button>
        </div>`;let c=[...r.querySelectorAll(`.studio-steps li`)],d=0,p=()=>{c.forEach((e,t)=>{e.classList.toggle(`is-done`,t<d),e.classList.toggle(`is-active`,t===d)})};p();let m=o?160:560,h=setInterval(()=>{d<c.length-1&&(d++,p())},m);r.querySelector(`[data-cancel]`).addEventListener(`click`,()=>i.abort());let _=r.querySelector(`[data-stream]`),v=0,y=performance.now();try{let r=await re(n.id,e,{mode:l.mode,signal:i.signal,refine:t,artifact:a,onState:e=>{(e===`thinking`||e===`connecting`)&&f(`thinking`)},onToken:e=>{v+=e.length,u?.token?.(),_.hidden=!1,_.textContent=`Redactando · ${v.toLocaleString(`es-MX`)} caracteres`}}),s=(o?250:Math.min(c.length*m,2200))-(performance.now()-y);if(s>0&&await new Promise(e=>setTimeout(e,s)),i.signal.aborted)throw new DOMException(`Cancelado`,`AbortError`);if(clearInterval(h),d=c.length,p(),l.engine=r.meta?.source===`claude`?`claude`:`local`,x(),r.meta?.fallbackNotice&&g(G(r.meta.fallbackNotice),{ms:5200}),r.meta?.notice&&a){l.notice=r,f(`idle`),L({keep:!0});return}l.notice=null,l.versions=t?[...l.versions.slice(0,l.vi+1),r]:[r],l.vi=l.versions.length-1;try{le(r)}catch{}f(`happy`),L()}catch(t){if(clearInterval(h),t?.name===`AbortError`){l.skill===n&&l.view===`running`&&(g(`Generación cancelada.`),a?L():F(n.id,{inputs:e}));return}console.error(t),f(`error`),g(`Algo falló al generar. Inténtelo de nuevo.`),a?L():F(n.id,{inputs:e})}finally{l.controller===i&&(l.controller=null)}}function L({keep:e=!1}={}){let t=l.versions[l.vi];if(!t)return;let n=l.skill||A(t.meta?.skill);O(`result`);let i=l.versions.length,a=($r[n?.id]||[]).filter(e=>b().some(t=>t.id===e)).slice(0,3);r.innerHTML=`
        <div class="studio-view studio-result">
          <div class="studio-result-top">
            <button type="button" class="studio-back" data-edit>← <span>${n?`Editar entradas`:`Habilidades`}</span></button>
            ${i>1?`<div class="studio-versions" role="group" aria-label="Versiones">
              <button type="button" class="art-iconbtn" data-v="-1" aria-label="Versión anterior" ${l.vi===0?`disabled`:``}>‹</button>
              <span class="mono">Versión ${l.vi+1} de ${i}${t.meta?.refine?` · ${G(t.meta.refine)}`:``}</span>
              <button type="button" class="art-iconbtn" data-v="1" aria-label="Versión siguiente" ${l.vi===i-1?`disabled`:``}>›</button>
            </div>`:``}
            <button type="button" class="studio-linkbtn" data-new>Nueva habilidad</button>
          </div>
          ${l.notice&&e?`<div class="studio-notice" role="status"><b>${G(l.notice.title)}</b><p>${G(l.notice.summary||``)}</p><button type="button" class="studio-linkbtn" data-dismiss>Entendido</button></div>`:``}
          <div data-art></div>
          ${n?`<form class="studio-refine" data-refine>
            <label class="art-sr" for="studio-refine-in">Pídale un ajuste</label>
            <span class="studio-refine-ico" aria-hidden="true">${W(`spark`)}</span>
            <input id="studio-refine-in" type="text" autocomplete="off" maxlength="600" placeholder="Pídale un ajuste: “enfócalo en médicos generales”, “agrega una fila de totales”…">
            <button type="submit" class="studio-ask-go" aria-label="Aplicar ajuste">→</button>
          </form>
          <div class="studio-quick">${de.map(e=>`<button type="button" class="studio-example" data-quick="${e.id}">${G(e.label)}</button>`).join(``)}</div>`:``}
          ${a.length?`<div class="studio-next"><p class="mono studio-eyebrow">Siguiente paso</p><div class="studio-next-row">${a.map(e=>{let t=A(e);return`<button type="button" class="studio-next-card" data-open="${G(e)}"><span aria-hidden="true">${G(t.icon||`◇`)}</span><b>${G(t.name)}</b><small>${G(t.tagline)}</small></button>`}).join(``)}</div></div>`:``}
        </div>`;let o=se(t,{onRefine:n?e=>I(l.inputs,{refine:e}):void 0,onSave:()=>g(`Guardado en su biblioteca.`)});r.querySelector(`[data-art]`).appendChild(o),r.querySelector(`[data-edit]`).addEventListener(`click`,()=>n?F(n.id,{inputs:l.inputs}):N()),r.querySelector(`[data-new]`).addEventListener(`click`,()=>N()),r.querySelector(`[data-dismiss]`)?.addEventListener(`click`,e=>{l.notice=null,e.target.closest(`.studio-notice`).remove()}),r.querySelectorAll(`[data-v]`).forEach(e=>e.addEventListener(`click`,()=>{l.vi=Math.max(0,Math.min(i-1,l.vi+ +e.dataset.v)),l.notice=null,L()})),r.querySelectorAll(`[data-quick]`).forEach(e=>e.addEventListener(`click`,()=>I(l.inputs,{refine:e.dataset.quick}))),r.querySelectorAll(`.studio-next [data-open]`).forEach(e=>e.addEventListener(`click`,()=>F(e.dataset.open,{inputs:z(e.dataset.open)}))),r.querySelector(`[data-refine]`)?.addEventListener(`submit`,e=>{e.preventDefault();let t=e.target.querySelector(`input`).value.trim();t?I(l.inputs,{refine:t}):e.target.querySelector(`input`).focus()}),ne(),r.querySelector(`.art-title`)?.setAttribute(`tabindex`,`-1`),r.querySelector(`.art-title`)?.focus({preventScroll:!0}),e||D()}function z(e){let t=A(e),n=l.skill;if(!t||!n)return null;let r={};for(let e of t.inputs||[]){let t=(n.inputs||[]).find(t=>t.type===e.type||t.type?.startsWith(`masterclass`)&&e.type?.startsWith(`masterclass`)),i=t?l.inputs[t.name]:void 0;i!=null&&i!==``&&(e.type===`masterclasses`?r[e.name]=Array.isArray(i)?i:[i]:e.type===`masterclass`?r[e.name]=Array.isArray(i)?i[0]:i:e.type===t.type&&e.type!==`textarea`&&e.type!==`text`&&(r[e.name]=i))}return Object.keys(r).length?r:null}function B(e){if(!e)return;let t=A(e.meta?.skill);t?.team&&l.mode!==`equipo`&&w(`equipo`,{ask:!1}),l.skill=t||null,l.inputs=e.meta?.inputs||{},l.versions=[e],l.vi=0,l.notice=null,y()&&v(`canvas`),f(`happy`),L(),T()}function ne(){let e=l.versions[l.vi],t=l.skill,r=new Set,i=new Set;for(let e of t?.inputs||[]){let t=l.inputs?.[e.name];e.type===`masterclass`&&t&&r.add(t),e.type===`masterclasses`&&Array.isArray(t)&&t.forEach(e=>r.add(e)),e.type===`blog`&&t&&i.add(t)}if(e){let t=``;try{t=JSON.stringify(e.blocks||[])+` `+e.title+` `+(e.summary||``)}catch{}(e.blocks||[]).forEach(e=>e.type===`masterclasses`&&(e.ids||[]).forEach(e=>r.add(e))),V.forEach(e=>t.includes(e.title)&&r.add(e.id)),R.forEach(e=>t.includes(e.title)&&i.add(e.id))}let a=[];V.filter(e=>r.has(e.id)).forEach(e=>a.push(`<li><a href="/masterclasses/${G(e.id)}" data-route><span class="mono">Masterclass</span>${G(e.title)}</a></li>`)),R.filter(e=>i.has(e.id)).forEach(e=>a.push(`<li><a href="/ciencia/${G(e.id)}" data-route><span class="mono">Artículo</span>${G(e.title)}</a></li>`)),a.push(`<li><a href="/calendario" data-route><span class="mono">Academia</span>Calendario, precios y formas de pago 2027</a></li>`),e?.meta?.source===`claude`?a.push(`<li><span><span class="mono">Modelo</span>Conocimiento médico general de Claude, verificado contra los datos de la academia</span></li>`):e&&a.push(`<li><span><span class="mono">Generador</span>Banco local curado de AITHRA (sin conexión)</span></li>`),n(`[data-sources]`).innerHTML=t||e?a.join(``):`<li class="tiny muted">Aparecerán aquí al generar un resultado.</li>`;let o=n(`[data-inputs-block]`),s=(t?.inputs||[]).map(e=>{let t=l.inputs?.[e.name];return t==null||t===``||Array.isArray(t)&&!t.length?``:(e.type?.startsWith(`masterclass`)?t=(Array.isArray(t)?t:[t]).map(e=>V.find(t=>t.id===e)?.title||e).join(`, `):e.type===`blog`?t=R.find(e=>e.id===t)?.title||t:e.type===`date`?t=ye(t):Array.isArray(t)&&(t=t.join(`, `)),t=String(t),`<div><dt class="tiny">${G(e.label||e.name)}</dt><dd>${G(t.length>140?t.slice(0,140)+`…`:t)}</dd></div>`)}).join(``);o.hidden=!s||l.view!==`result`&&l.view!==`running`,n(`[data-inputs]`).innerHTML=s}function ae(){let e=Se(),r=ue();t.querySelector(`[data-n="saved"]`).textContent=e.length,t.querySelector(`[data-n="recent"]`).textContent=r.length,t.querySelectorAll(`[data-lib]`).forEach(e=>e.setAttribute(`aria-pressed`,String(e.dataset.lib===l.libTab)));let i=l.libTab===`saved`?e:r,a=n(`[data-lib-list]`);a.innerHTML=i.length?i.map(e=>{let t=l.libTab===`saved`?e.meta?.libId:e.meta?.recentId,n=A(e.meta?.skill),r=e.meta?.savedAt||e.meta?.createdAt;return`<li class="studio-lib-item">
          <button type="button" class="studio-lib-open" data-item="${G(t)}">
            <span class="studio-lib-ico" aria-hidden="true">${G(n?.icon||`◇`)}</span>
            <span><b>${G(e.title)}</b><small class="mono">${G(xe[e.kind]||``)}${r?` · `+G(ye(r,{day:`numeric`,month:`short`})):``}</small></span>
          </button>
          ${l.libTab===`saved`?`<button type="button" class="studio-lib-del" data-del="${G(t)}" aria-label="Quitar “${G(e.title)}” de la biblioteca">×</button>`:``}
        </li>`}).join(``)+(l.libTab===`recent`?`<li><button type="button" class="studio-linkbtn tiny" data-clear-recent>Borrar recientes</button></li>`:``):`<li class="studio-lib-empty">${l.libTab===`saved`?`<b>Aún no guarda nada</b><span class="tiny">Pulse “Guardar” en cualquier resultado: queda en este navegador, sin cuentas ni servidores.</span>`:`<b>Sin actividad reciente</b><span class="tiny">Lo que genere aparecerá aquí.</span>`}</li>`}t.querySelectorAll(`[data-lib]`).forEach(e=>c(e,`click`,()=>{l.libTab=e.dataset.lib,ae()})),c(n(`[data-lib-list]`),`click`,e=>{let t=e.target.closest(`[data-item]`),n=e.target.closest(`[data-del]`);if(n){let e=be(n.dataset.del);ve(n.dataset.del),g(`Quitado de la biblioteca.`,{action:()=>ge(e)})}else if(e.target.closest(`[data-clear-recent]`))_e();else if(t){let e=t.dataset.item;B(l.libTab===`saved`?be(e):U(e))}});let oe=fe(()=>{ae(),r.querySelectorAll(`.art-save`).forEach(e=>{let t=e.closest(`.art`);if(t?.artifact){let n=he(t.artifact);e.setAttribute(`aria-pressed`,String(n)),e.innerHTML=`${W(n?`saved`:`save`)}<span>${n?`Guardado`:`Guardar`}</span>`}})});c(document,`keydown`,e=>{if(!t.isConnected)return;let n=(e.target.tagName||``).toLowerCase(),r=n===`input`||n===`textarea`||n===`select`||e.target.isContentEditable;if(e.key===`/`&&!r&&!e.metaKey&&!e.ctrlKey)e.preventDefault(),y()&&v(`skills`),a.focus();else if(e.key===`Escape`){if(document.querySelector(`.chat:not([hidden])`)?.contains(e.target)||e.target.closest?.(`.art-menu-wrap.is-open`))return;if(l.view===`running`){l.controller?.abort();return}if(e.target===a&&a.value){a.value=``,T();return}l.view!==`home`&&(e.preventDefault(),N())}}),c(window,`aithra:open-skill`,e=>{let t=e.detail||{};t.id&&F(t.id,{inputs:t.inputs||null,run:!!t.run})}),c(e.root,`click`,e=>{let t=e.target.closest?.(`[data-skill]`);if(!t||e.defaultPrevented||t.closest(`[data-skill-ignore]`)||!A(t.dataset.skill)||e.metaKey||e.ctrlKey||e.shiftKey)return;e.preventDefault();let n=null;try{n=t.dataset.skillInputs?JSON.parse(t.dataset.skillInputs):null}catch{n=null}F(t.dataset.skill,{inputs:n&&typeof n==`object`?n:null})}),C(),T(),ae(),ne();let H=e.query instanceof URLSearchParams?e.query:new URLSearchParams(location.search),pe=!1;if(H.get(`handoff`))try{let e=JSON.parse(sessionStorage.getItem(`aithra:handoff`)||`null`);e&&(B(e),pe=!0)}catch{}if(!pe&&H.get(`open`)){let e=be(H.get(`open`));e&&(B(e),pe=!0)}if(!pe&&H.get(`skill`)&&A(H.get(`skill`))){let e=null;try{e=H.get(`inputs`)?JSON.parse(H.get(`inputs`)):null}catch{e=null}e&&typeof e!=`object`&&(e=null),F(H.get(`skill`),{inputs:e,run:H.get(`run`)===`1`}),pe=!0}return pe||(O(`home`),M()),()=>{if(l.controller?.abort(),S.abort(),clearTimeout(h),s.forEach(e=>e()),oe(),m?.disconnect(),cancelAnimationFrame(p),u){try{u.destroy()}catch{}u=null}}}},pi=e=>String(e||``).toLowerCase().normalize(`NFD`).replace(/\p{Diacritic}/gu,``).replace(/[^\p{L}\p{N}\s]/gu,` `).replace(/\s+/g,` `).trim(),mi=[{id:`pagos`,label:`Inscripción y pagos`,k:[`pago`,`pagar`,`meses`,`intereses`,`facilidades`,`metodos`,`precio`,`inscrip`],go:{href:`/inscripcion`,label:`Ir a inscripción`}},{id:`modalidad`,label:`Modalidad y sede`,k:[`linea`,`online`,`ciudad`,`sede`,`presencial`],go:{href:`/academia`,label:`Conocer la sede`}},{id:`requisitos`,label:`Requisitos y certificación`,k:[`validez`,`oficial`,`medico`,`requisito`,`certific`],go:{href:`/masterclasses`,label:`Ver masterclasses`}},{id:`practica`,label:`Práctica`,k:[`practicar`,`paciente`,`practica`],go:{href:`/claustro`,label:`Conocer el claustro`}}],hi=e=>{let t=pi(e.q);return(mi.find(e=>e.k.some(e=>t.includes(e)))||mi[0]).id},gi=ne.map((e,t)=>({...e,i:t,cat:hi(e),hay:pi(e.q+` `+e.a)}));function _i(e,t){let n=Z(e);if(!t.length)return n;let r=e.normalize(`NFC`).normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase();if(r.length!==e.length)return n;let i=Array(e.length).fill(!1);for(let e of t){let t=0,n;for(;(n=r.indexOf(e,t))!==-1;){for(let t=n;t<n+e.length;t++)i[t]=!0;t=n+e.length}}let a=``,o=!1;for(let t=0;t<e.length;t++)i[t]&&!o&&(a+=`<mark>`,o=!0),!i[t]&&o&&(a+=`</mark>`,o=!1),a+=Z(e[t]);return a+(o?`</mark>`:``)}var vi=(e,t=[])=>`<li class="faqp-item" data-cat="${e.cat}" data-i="${e.i}">
  <h2 class="faqp-q"><button type="button" aria-expanded="false" aria-controls="faqA${e.i}" id="faqQ${e.i}"><span>${_i(e.q,t)}</span><i aria-hidden="true"></i></button></h2>
  <div class="faqp-a" id="faqA${e.i}" role="region" aria-labelledby="faqQ${e.i}" hidden><p>${_i(e.a,t)}</p></div>
</li>`,yi={path:`/faq`,title:`Preguntas frecuentes · Dr. to Dr. Academy`,description:`Resuelve tus dudas sobre inscripción, pagos, modalidad, sede, requisitos, certificación SEP y práctica con paciente.`,scene:`logo-side`,chapter:`Preguntas`,render(e,t){return`
    <header class="page-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li aria-current="page">Preguntas frecuentes</li></ol></nav>
      <p class="eyebrow mono">— Preguntas frecuentes</p>
      <h1 class="h1 split" tabindex="-1">Todo lo que <em>necesitas saber.</em></h1>
      <p class="lead">Inscripción, pagos, sede, requisitos y práctica. Si no encuentras tu respuesta, AITHRA la busca contigo.</p>
    </header>

    <section aria-label="Buscador de preguntas">
      <div class="pi-wrap faqp">
        <div class="faqp-tools">
          <div class="faqp-search">
            <label class="pi-sr" for="faqSearch">Buscar en preguntas frecuentes</label>
            <span aria-hidden="true" class="faqp-search__icon">⌕</span>
            <input id="faqSearch" type="search" placeholder="Busca: pagos, SEP, online, paciente…" value="${Z((t?.get?.(`q`)||``).slice(0,120))}" autocomplete="off" spellcheck="false" />
            <button class="faqp-search__clear" type="button" aria-label="Borrar búsqueda" hidden>✕</button>
          </div>
          <div class="filters faqp-cats" role="group" aria-label="Categorías">
            <button type="button" aria-pressed="true" data-cat="all">Todas</button>
            ${mi.filter(e=>gi.some(t=>t.cat===e.id)).map(e=>`<button type="button" aria-pressed="false" data-cat="${e.id}">${Z(e.label)}</button>`).join(``)}
          </div>
          <p class="faqp-count mono" aria-live="polite"></p>
        </div>

        <ul class="faqp-list">${gi.map(e=>vi(e)).join(``)}</ul>

        <div class="faqp-empty card" hidden>
          <p class="mono">Sin coincidencias</p>
          <p>No encontramos “<span data-echo></span>” en las preguntas frecuentes, pero AITHRA puede responderte al momento.</p>
        </div>

        <div class="faqp-ask card reveal">
          <div>
            <p class="eyebrow mono">— ¿No está tu pregunta?</p>
            <p class="faqp-ask__t">Pregúntale a AITHRA.</p>
            <p class="muted tiny">Responde con los datos oficiales de fechas, precios, sede y requisitos. Para un caso clínico concreto, consulta siempre presencialmente.</p>
          </div>
          <div class="pi-actions">
            <button class="btn btn--primary magnetic" type="button" data-aithra-open="" data-faq-ask>Pregúntale a AITHRA</button>
            <a class="btn btn--ghost" href="/contacto" data-route>Hablar con el equipo</a>
          </div>
        </div>
        <p class="faqp-more muted tiny">También puedes consultar la <a class="link" href="${Z(ae.faq)}" target="_blank" rel="noopener">FAQ del sitio original ↗</a> o escribir a <a class="link" href="mailto:${Z(j.email)}">${Z(j.email)}</a>.</p>
      </div>
    </section>`},mount(e){let{root:t,ScrollTrigger:n}=e,r=t.querySelector(`#faqSearch`),i=t.querySelector(`.faqp-search__clear`),a=t.querySelector(`.faqp-list`),o=t.querySelector(`.faqp-cats`),s=t.querySelector(`.faqp-count`),c=t.querySelector(`.faqp-empty`),l=t.querySelector(`[data-echo]`),u=t.querySelector(`[data-faq-ask]`),d=`all`,f=(e,n)=>{let r=n??e.getAttribute(`aria-expanded`)!==`true`;e.setAttribute(`aria-expanded`,String(r));let i=t.querySelector(`#`+e.getAttribute(`aria-controls`));i.hidden=!r,e.closest(`.faqp-item`).classList.toggle(`is-open`,r)},p=()=>{let e=r.value.trim(),t=pi(e).split(` `).filter(e=>e.length>1);i.hidden=!e;let o=0;for(let e of a.children){let n=gi[+e.dataset.i],r=(d===`all`||n.cat===d)&&t.every(e=>n.hay.includes(e));e.hidden=!r,e.style.opacity=1,e.style.transform=`none`,r&&(o++,e.querySelector(`.faqp-q span`).innerHTML=_i(n.q,t),e.querySelector(`.faqp-a p`).innerHTML=_i(n.a,t),t.length&&f(e.querySelector(`.faqp-q button`),o<=2))}s.textContent=e||d!==`all`?`${o} ${o===1?`resultado`:`resultados`}`:`${gi.length} preguntas`,c.hidden=o>0,l.textContent=e,u.dataset.aithraOpen=e,u.textContent=e?`Preguntar a AITHRA: “${e.length>40?e.slice(0,40)+`…`:e}”`:`Pregúntale a AITHRA`,n?.refresh()},m=e=>{let t=e.target.closest(`.faqp-q button`);t&&f(t)},h=e=>{let t=e.target.closest(`.faqp-q button`);if(!t||![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let n=[...a.querySelectorAll(`.faqp-item:not([hidden]) .faqp-q button`)],r=n.indexOf(t),i=e.key===`Home`?0:e.key===`End`?n.length-1:e.key===`ArrowDown`?Math.min(n.length-1,r+1):Math.max(0,r-1);e.preventDefault(),n[i]?.focus()},g=e=>{let t=e.target.closest(`[data-cat]`);t&&(d=t.dataset.cat,[...o.children].forEach(e=>e.setAttribute(`aria-pressed`,String(e===t))),p())},_=()=>{r.value=``,p(),r.focus()},v=e=>{e.key===`Escape`&&r.value&&(e.preventDefault(),_())};return a.addEventListener(`click`,m),a.addEventListener(`keydown`,h),o.addEventListener(`click`,g),r.addEventListener(`input`,p),r.addEventListener(`keydown`,v),i.addEventListener(`click`,_),p(),()=>{a.removeEventListener(`click`,m),a.removeEventListener(`keydown`,h),o.removeEventListener(`click`,g),r.removeEventListener(`input`,p),r.removeEventListener(`keydown`,v),i.removeEventListener(`click`,_)}}},bi=[`Medicina general`,`Medicina estética`,`Dermatología`,`Cirugía`,`Odontología`,`Otra especialidad`],xi=`tel:`+j.phone.replace(/[^\d+]/g,``),Si=e=>`https://wa.me/${j.whatsapp}?text=${encodeURIComponent(e)}`,Ci=[{k:`WhatsApp`,v:j.phone,d:`La vía más rápida. Respuesta en horario de atención.`,href:Si(`¡Hola! Me gustaría recibir información sobre las masterclasses de Dr. to Dr. Academy.`),ext:!0,icon:`◐`,primary:!0},{k:`Correo`,v:j.email,d:`Para facturación, convenios y solicitudes formales.`,href:`mailto:${j.email}`,icon:`✉`},{k:`Teléfono`,v:j.phone,d:j.hours,href:xi,icon:`☏`},{k:`Instagram`,v:(e=>`@`+e.replace(/\/+$/,``).split(`/`).pop())(j.instagram),d:`Casos, ciencia y fechas de preventa.`,href:j.instagram,ext:!0,icon:`◎`},{k:`Facebook`,v:`Dr. to Dr. Academy`,d:`Noticias y eventos de la comunidad.`,href:j.facebook,ext:!0,icon:`ƒ`}];function wi({nombre:e,especialidad:t,interes:n,mensaje:r}){let i=[`Hola, soy ${e.trim()}${t?` (${t})`:``}.`];return n&&n!==`Otro`?i.push(`Me interesa la masterclass ${n}.`):n===`Otro`&&i.push(`Tengo una consulta general.`),r.trim()&&i.push(``,r.trim()),i.join(`
`)}var Ti={path:`/contacto`,title:`Contacto · Dr. to Dr. Academy`,description:`Escríbenos por WhatsApp, correo o teléfono. Sede INSIDERS en Guadalajara; atención de lunes a viernes.`,scene:`logo`,chapter:`Contacto`,render(e,t){let n=V.find(e=>e.id===t?.get?.(`mc`));return`
    <header class="page-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li aria-current="page">Contacto</li></ol></nav>
      <p class="eyebrow mono">— Únete a la comunidad</p>
      <h1 class="h1 split" tabindex="-1">Hablemos de <em>tu práctica.</em></h1>
      <p class="lead">Queremos llevarte al siguiente nivel de especialización. Elige el canal que prefieras o deja que armemos tu mensaje.</p>
    </header>

    <section aria-label="Canales de contacto">
      <div class="pi-wrap">
        <ul class="ctc-channels">
          ${Ci.map(e=>`<li class="reveal"><a class="card ctc-ch${e.primary?` ctc-ch--primary`:``}" href="${Z(e.href)}"${e.ext?` target="_blank" rel="noopener"`:``}>
            <span class="ctc-ch__icon" aria-hidden="true">${e.icon}</span>
            <span class="mono">${Z(e.k)}</span>
            <b>${Z(e.v)}</b>
            <span class="muted tiny">${Z(e.d)}</span>
            <i aria-hidden="true">${e.ext?`↗`:`→`}</i>
          </a></li>`).join(``)}
          <li class="reveal"><a class="card ctc-ch ctc-map" href="${Z(j.maps)}" target="_blank" rel="noopener" aria-label="Abrir la sede INSIDERS en Google Maps">
            <span class="ctc-map__grid" aria-hidden="true"></span>
            <span class="ctc-map__pin" aria-hidden="true"><i></i></span>
            <span class="mono">Sede · Mapa</span>
            <b>INSIDERS</b>
            <span class="muted tiny">${Z(j.address)}</span>
            <i aria-hidden="true">↗</i>
          </a></li>
        </ul>
      </div>
    </section>

    <section aria-labelledby="ctcFormT">
      <div class="pi-wrap ctc-layout">
        <div class="ctc-intro">
          <p class="eyebrow mono">— Escríbenos</p>
          <h2 class="h2 split" id="ctcFormT">Tu mensaje, <em>listo en segundos.</em></h2>
          <p class="muted reveal">Llena los datos y elige cómo enviarlo. Armamos el texto en tu WhatsApp o en tu correo; nada se guarda ni se envía desde esta página.</p>
          <dl class="ctc-hours reveal">
            <div><dt class="mono">Horario</dt><dd>${Z(j.hours)}</dd></div>
            <div><dt class="mono">Sede</dt><dd>${Z(j.venue)}</dd></div>
          </dl>
          <div class="ctc-aithra card reveal">
            <p class="mono">¿Respuesta inmediata?</p>
            <p>AITHRA conoce fechas, precios, sede y requisitos, y responde a cualquier hora.</p>
            <div class="pi-actions">
              <button class="btn btn--ghost btn--sm" type="button" data-aithra-open="">Preguntar a AITHRA</button>
              <a class="link mono" href="/faq" data-route>Ver preguntas frecuentes →</a>
            </div>
          </div>
        </div>

        <form class="card ctc-form reveal" novalidate>
          <div class="ctc-field">
            <label for="ctcName">Nombre completo <span aria-hidden="true">*</span></label>
            <input id="ctcName" name="nombre" type="text" autocomplete="name" required aria-describedby="ctcNameErr" placeholder="Dra. / Dr. …" />
            <p class="ctc-err" id="ctcNameErr" hidden>Escribe tu nombre para presentarte.</p>
          </div>
          <div class="ctc-row">
            <div class="ctc-field">
              <label for="ctcSpec">Especialidad</label>
              <select id="ctcSpec" name="especialidad">
                <option value="">Selecciona…</option>
                ${bi.map(e=>`<option>${Z(e)}</option>`).join(``)}
              </select>
            </div>
            <div class="ctc-field">
              <label for="ctcInt">Interés</label>
              <select id="ctcInt" name="interes">
                ${V.map(e=>`<option value="${Z(e.title)}"${n===e?` selected`:``}>${Z(e.title)} · ${Z(e.shortDate)}</option>`).join(``)}
                <option value="Otro"${n?``:` selected`}>Otro</option>
              </select>
            </div>
          </div>
          <div class="ctc-field">
            <label for="ctcMsg">Mensaje</label>
            <textarea id="ctcMsg" name="mensaje" rows="5" maxlength="1200" placeholder="Cuéntanos qué necesitas: fechas, formas de pago, requisitos…"></textarea>
          </div>
          <div class="ctc-preview" aria-live="off">
            <span class="mono">Vista previa</span>
            <pre></pre>
          </div>
          <div class="ctc-submit">
            <button class="btn btn--primary magnetic" type="submit" value="wa">Enviar por WhatsApp</button>
            <button class="btn btn--ghost" type="submit" value="mail">Enviar por correo</button>
          </div>
          <p class="ctc-status tiny" role="status" aria-live="polite"></p>
          <p class="muted tiny ctc-legal">Al enviar, se abre tu app de WhatsApp o de correo con el texto listo; tú decides si lo mandas. Consulta los <a class="link" href="${Z(ae.terminos)}" target="_blank" rel="noopener">términos y condiciones ↗</a>.</p>
        </form>
      </div>
    </section>`},mount(e){let{root:t}=e,n=t.querySelector(`.ctc-form`),r=n.querySelector(`.ctc-preview pre`),i=n.querySelector(`.ctc-status`),a=n.querySelector(`#ctcNameErr`),o=()=>({nombre:n.nombre.value,especialidad:n.especialidad.value,interes:n.interes.value,mensaje:n.mensaje.value}),s=()=>{let e=o();r.textContent=wi({...e,nombre:e.nombre.trim()||`[tu nombre]`}),e.nombre.trim()&&(a.hidden=!0,n.nombre.removeAttribute(`aria-invalid`))},c=e=>{e.preventDefault();let t=o();if(!t.nombre.trim()){a.hidden=!1,n.nombre.setAttribute(`aria-invalid`,`true`),n.nombre.focus(),i.textContent=``;return}let r=wi(t);if(e.submitter?.value===`mail`){let e=t.interes&&t.interes!==`Otro`?`Información: ${t.interes}`:`Contacto desde el sitio`;location.href=`mailto:${j.email}?subject=${encodeURIComponent(e)}&body=${encodeURIComponent(r)}`,i.textContent=`Abrimos tu app de correo con el mensaje listo. Solo revisa y envía.`}else window.open(Si(r),`_blank`,`noopener`),i.textContent=`Abrimos WhatsApp con tu mensaje listo. Solo presiona enviar.`};return n.addEventListener(`input`,s),n.addEventListener(`change`,s),n.addEventListener(`submit`,c),s(),()=>{n.removeEventListener(`input`,s),n.removeEventListener(`change`,s),n.removeEventListener(`submit`,c)}}},Ei=[{href:`/masterclasses`,label:`Masterclasses 2027`,hint:`Catálogo, fechas y precios`},{href:`/calendario`,label:`Calendario`,hint:`Todo el año en una línea de tiempo`},{href:`/studio`,label:`AITHRA Studio`,hint:`Su estudio de inteligencia artificial`},{href:`/ciencia`,label:`Ciencia`,hint:`Artículos y Dato del día`},{href:`/faq`,label:`Preguntas frecuentes`,hint:`Pagos, sede y requisitos`},{href:`/contacto`,label:`Contacto`,hint:`WhatsApp, correo y mapa`}],Di={path:`*`,title:`Página no encontrada`,description:`La página que buscas no existe o cambió de lugar. Explora las masterclasses 2027, el calendario o AITHRA Studio.`,scene:`galaxy`,chapter:`Fuera de órbita`,render(e={}){return`
    <section class="page-head nf">
      <p class="eyebrow mono">— Error 404 · Fuera de órbita</p>
      <h1 class="h1 split" tabindex="-1">Esta página se perdió <em>en el universo.</em></h1>
      <p class="lead reveal">No encontramos <span class="mono nf__path">${Z(e.path||``)}</span>. Quizá cambió de lugar o el enlace está incompleto. Elige un destino o pídele ayuda a AITHRA.</p>
      <div class="nf__ctas reveal">
        <a class="btn btn--primary magnetic" href="/">Volver al inicio</a>
        <button class="btn btn--ghost magnetic" data-palette-open>Buscar en el sitio <kbd class="kbd" data-kbd>⌘K</kbd></button>
        <button class="btn btn--ghost magnetic" data-aithra-open="Busco una página del sitio, ¿me ayudas a encontrarla?"><span class="mini-aithra" aria-hidden="true"><i></i><i></i></span>Preguntar a AITHRA</button>
      </div>
    </section>
    <section class="section section--tight">
      <div class="container">
        <p class="eyebrow mono">— Destinos sugeridos</p>
        <ul class="nf__grid grid-3" role="list">
          ${Ei.map(e=>`<li class="reveal"><a class="card nf__card" href="${e.href}"><b>${Z(e.label)}</b><span class="muted">${Z(e.hint)}</span><i aria-hidden="true">→</i></a></li>`).join(``)}
        </ul>
      </div>
    </section>`}};t.registerPlugin(e);var Oi=matchMedia(`(prefers-reduced-motion: reduce)`).matches,ki=matchMedia(`(hover: hover) and (pointer: fine)`).matches,Ai=()=>innerWidth<860,ji=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,Mi=!ki&&ji?`low`:`high`;document.documentElement.classList.toggle(`no-motion`,Oi),document.body.classList.add(`is-loading`),X(`#loaderLogo`).innerHTML=Ke({width:1.05,opts:{radial:!0,side:42,tri:32}}),X(`#navMark`).innerHTML=Ke({width:1.6,opts:{radial:!0,tri:18,side:22,samples:12}}),X(`#footerLogo`).innerHTML=Ke({width:.55,stroke:`#9cc2ff`}),Ft(`#loaderLogo path`).forEach(e=>e.setAttribute(`pathLength`,`1`));var Ni=document.querySelector(`link[rel=icon]`);Ni&&(Ni.href=`data:image/svg+xml,`+encodeURIComponent(Ke({width:3,stroke:`#9cc2ff`,opts:{tri:10,side:12,samples:8}}).replace(`<svg `,`<svg xmlns="http://www.w3.org/2000/svg" `))),Ft(`[data-link]`).forEach(e=>e.href=ae[e.dataset.link]||j[e.dataset.link]||`#`),Ft(`[data-contact]`).forEach(e=>e.href=j[e.dataset.contact]||`#`),Ft(`[data-wa]`).forEach(e=>e.href=ut(`¡Hola! Me interesa recibir información sobre las masterclasses de Dr. to Dr. Academy.`)),X(`#year`).textContent=new Date().getFullYear(),X(`#legalName`).textContent=B.legal;var Pi=null;try{Pi=$e(X(`#world`),{quality:Mi,reduced:Oi}),document.documentElement.classList.add(`has-world`)}catch(e){console.warn(`WebGL no disponible`,e),X(`#world`).style.display=`none`}var Fi={x:0,y:0,z:0,rx:0,ry:0,s:1,o:.85,uni:0},Ii={homeLogo:{state:`logo`,d:{y:.15,o:.55},m:{y:.78,o:.32}},logo:{state:`logo`,d:{x:1.2,y:.55,s:1,o:.95},m:{x:0,y:1,s:.6,o:.9}},galaxy:{state:`galaxy`,d:{x:.4,y:0,s:1.05,o:.55,rx:.25},m:{x:0,y:0,s:.75,o:.45,rx:.25}},helix:{state:`helix`,d:{x:2.4,y:0,s:.95,o:.6,rx:.15,ry:0},m:{x:0,y:0,s:.8,o:.3}},prism:{state:`cell`,d:{x:2.7,y:.6,s:1,o:.38},m:{x:0,y:.6,s:.7,o:.25}},universe:{state:`orbit`,d:{x:0,y:-.45,s:1,o:.7,uni:1},m:{x:0,y:-.3,s:.55,o:.6,uni:1}},orbit:{state:`orbit`,d:{x:1.6,y:.2,s:.9,o:.5},m:{x:0,y:.5,s:.6,o:.35}},"logo-side":{state:`logo`,d:{x:-2.2,y:0,s:.75,o:.22},m:{x:0,y:.6,s:.55,o:.18}},network:{state:`galaxy`,d:{x:-1.4,y:0,s:1.1,o:.4,rx:.4},m:{x:0,y:0,s:.8,o:.3,rx:.4}},"galaxy-dim":{state:`galaxy`,d:{x:0,y:0,s:1.1,o:.2,rx:.3},m:{x:0,y:0,s:.8,o:.16,rx:.3}}},Li=`galaxy`,Ri=!1;function zi(e){let t=Ii[e]?e:`galaxy`;if(Li=t,!Pi||!Ri)return;let n=Ii[t],r={...Fi,...Ai()?n.m:n.d,fibers:0};if(t===`homeLogo`){let e=innerWidth/innerHeight;if(r.s=Math.min(1.55,e*.85),Ai()){let e=Math.min(innerWidth*.43,205);r.s=e*2.21/innerHeight,r.y=(.5-(99+e/2)/innerHeight)*4.54,r.o=.85}r.x=Ai()?0:e*.6,r.fibers=+!Oi}Pi.setState(n.state,r)}addEventListener(`resize`,()=>zi(Li));var Bi=null;!Oi&&ki&&(Bi=new n({lerp:.1,duration:1.1,smoothWheel:!0,prevent:e=>!!e.closest?.(`dialog[open], .menu, .chat, [data-lenis-prevent]`)}),Bi.on(`scroll`,e.update),t.ticker.lagSmoothing(0));function Vi(t,{immediate:n=!1,offset:r=0,duration:i}={}){if(Bi){Bi.scrollTo(t,{immediate:n,offset:r,duration:i||1.3,force:!0}),n&&e.update();return}let a=typeof t==`number`?t:t.getBoundingClientRect().top+scrollY+r;window.scrollTo({top:Math.max(0,a),behavior:n||Oi?`auto`:`smooth`})}var Hi=Pt({reduced:Oi}),Ui=null,Wi=(e,t)=>Ui?.navigate(e,t),Gi={open:e=>Hi.open(e||void 0),ask:e=>Hi.open(e),runSkill(e,t={}){let n=new URLSearchParams({skill:e});t&&Object.keys(t).length&&n.set(`inputs`,JSON.stringify(t)),n.set(`run`,`1`),Wi(`/studio?`+n.toString())}},Ki=X(`#burger`),qi=X(`#menu`),Ji=[`#view`,`.footer`,`.aithra-fab`,`#chapter`,`.nav__logo`,`.nav__links`];function Yi(e){Ji.forEach(t=>{let n=document.querySelector(t);n&&(n.inert=e)}),[...Ki.parentElement?.children||[]].forEach(t=>{t!==Ki&&(t.inert=e)})}function Xi(e){if(e.key!==`Tab`||qi.hidden)return;let t=[Ki,...Ft(`a[href], button:not([disabled])`,qi)].filter(e=>e.offsetParent!==null||e===Ki);if(!t.length)return;let n=t[0],r=t[t.length-1],i=t.indexOf(document.activeElement);e.shiftKey&&i<=0?(e.preventDefault(),r.focus()):e.shiftKey||i!==-1&&i!==t.length-1||(e.preventDefault(),n.focus())}document.addEventListener(`keydown`,Xi);function Zi(e=!1){qi.hidden=!1,Yi(!0),document.documentElement.classList.add(`menu-open`),Ki.setAttribute(`aria-expanded`,`true`),Ki.setAttribute(`aria-label`,`Cerrar menú`),Bi?.stop(),document.body.style.overflow=`hidden`,Oi||t.from(Ft(`.menu__nav a, .menu__foot > *`,qi),{y:26,opacity:0,stagger:.035,duration:.7,ease:`expo.out`,clearProps:`all`}),e&&X(`.menu__nav a`,qi)?.focus({preventScroll:!0})}function Qi(e=!1){qi.hidden||(qi.hidden=!0,Yi(!1),document.documentElement.classList.remove(`menu-open`),Ki.setAttribute(`aria-expanded`,`false`),Ki.setAttribute(`aria-label`,`Abrir menú`),document.body.style.overflow=``,Bi?.start(),e&&Ki.focus({preventScroll:!0}))}Ki.addEventListener(`click`,e=>qi.hidden?Zi(e.detail===0):Qi()),qi.addEventListener(`click`,e=>{e.target.closest(`a, [data-palette-open]`)&&Qi()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&!qi.hidden&&Qi(!0)}),addEventListener(`resize`,()=>{innerWidth>1100&&Qi()});var $i=[`/`,`/masterclasses`,`/calendario`,`/inscripcion`,`/universo`,`/academia`,`/claustro`,`/comunidad`,`/ciencia`,`/aithra`,`/studio`,`/faq`,`/contacto`],ea=X(`#chapter`);function ta(e,t){let n=`/`+(e.split(`/`)[1]||``),r=$i.indexOf(n);X(`#chapterNum`).textContent=r>=0?`${String(r+1).padStart(2,`0`)} / ${$i.length}`:`—`,X(`#chapterName`).textContent=(t||``).toUpperCase(),ea.classList.remove(`is-swap`),ea.offsetWidth,ea.classList.add(`is-swap`)}var na=X(`#nav`),ra=X(`#progressBar`);Ui=tn({view:X(`#view`),routes:[Pn,Dn,Gn,Zn,nr,sr,fr,mr,vr,xr,Er,Nr,Kr,fi,yi,Ti,Di],ctxBase:{world:Pi,gsap:t,ScrollTrigger:e,aithra:Gi,reduced:Oi,mobile:Ai},scrollTo:Vi,onRoute({page:e,path:t,chapter:n}){Qi(),Bi?.resize(),na.classList.remove(`is-hidden`),ra.style.transform=`scaleX(0)`,document.body.dataset.route=t===`/`?`home`:t.split(`/`)[1],zi(t===`/studio`&&(e.scene===`galaxy`||!e.scene)?`galaxy-dim`:e.scene||`galaxy`),ta(t,n||e.chapter)}}),window.__app={navigate:Wi,aithra:Gi},Wt({navigate:Wi,aithra:Gi}),addEventListener(`mc:open`,e=>{e.detail&&Wi(`/masterclasses/`+encodeURIComponent(e.detail))}),addEventListener(`aithra:open-skill`,e=>{let{id:t,inputs:n}=e.detail||{};if(!t||window.__route?.path===`/studio`)return;let r=new URLSearchParams({skill:t});n&&Object.keys(n).length&&r.set(`inputs`,JSON.stringify(n)),Wi(`/studio?`+r.toString())}),Ui.start();var ia=scrollY,aa=0,oa=scrollY;t.ticker.add(e=>{Bi&&Bi.raf(e*1e3);let t=Bi?Bi.scroll:scrollY;aa=aa*.85+(t-ia)*.15,ia=t;let n=Math.max(1,document.documentElement.scrollHeight-innerHeight);if(ra.style.transform=`scaleX(${Math.min(1,Math.max(0,t/n))})`,Math.abs(t-oa)>8){let e=t>oa;na.classList.toggle(`is-hidden`,e&&t>300&&qi.hidden&&!document.documentElement.classList.contains(`has-palette`)),oa=t}Pi&&(Pi.setVelocity(aa*.04),Pi.tick()),Hi.tick(),Ui.tick(e)});var sa=sessionStorage.getItem(`d2d:seen`),ca=Oi?300:sa?900:2900,la=performance.now(),ua=0,da=[document.fonts?.ready||Promise.resolve(),new Promise(e=>document.readyState===`complete`?e():addEventListener(`load`,e,{once:!0}))],fa=0;da.forEach(e=>e.then(()=>fa++));function pa(){let e=fa/da.length,t=Math.min(1,(performance.now()-la)/ca),n=Math.min(e,t);if(ua+=(n-ua)*.12,X(`#loaderCount`).textContent=String(Math.round(ua*100)).padStart(3,`0`),X(`#loaderBar`).style.transform=`scaleX(${ua})`,n>=1&&ua>.985)return ma();requestAnimationFrame(pa)}requestAnimationFrame(pa);function ma(){X(`#loaderCount`).textContent=`100`,sessionStorage.setItem(`d2d:seen`,`1`),X(`#loader`).classList.add(`is-done`),document.body.classList.remove(`is-loading`),Pi?.intro(),setTimeout(()=>{Ri=!0,zi(Li)},Oi?0:500),setTimeout(()=>na.classList.add(`is-in`),Oi?0:450),window.__appReady=!0,window.dispatchEvent(new Event(`app:ready`)),setTimeout(()=>e.refresh(),400)}function ha(e){e.dataset.mag=`1`,e.addEventListener(`pointermove`,n=>{let r=e.getBoundingClientRect();t.to(e,{x:(n.clientX-r.left-r.width/2)*.18,y:(n.clientY-r.top-r.height/2)*.3,duration:.4,ease:`power3.out`})}),e.addEventListener(`pointerleave`,()=>t.to(e,{x:0,y:0,duration:.7,ease:`elastic.out(1, .4)`}))}if(ki&&!Oi){let e=X(`.cursor`),n=X(`i`,e),r=X(`b`,e),i=-100,a=-100,o=-100,s=-100;addEventListener(`pointermove`,e=>{i=e.clientX,a=e.clientY},{passive:!0}),t.ticker.add(()=>{o+=(i-o)*.18,s+=(a-s)*.18,n.style.transform=`translate3d(${i}px, ${a}px, 0)`,r.style.transform=`translate3d(${o}px, ${s}px, 0)`}),document.addEventListener(`pointerover`,t=>{let n=t.target;e.classList.toggle(`is-hover`,!!n.closest?.(`a, button, summary, label, select, [role="option"], .u-label`)),e.classList.toggle(`is-drag`,!!n.closest?.(`#universeStage, [data-cursor="drag"]`)&&!n.closest(`.u-label, button, a`))}),Ft(`.magnetic`).forEach(ha),new MutationObserver(()=>Ft(`.magnetic:not([data-mag])`).forEach(ha)).observe(document.body,{childList:!0,subtree:!0}),document.addEventListener(`pointermove`,e=>{let t=e.target.closest?.(`.card`);if(!t)return;let n=t.getBoundingClientRect();if(t.style.setProperty(`--x`,e.clientX-n.left+`px`),t.style.setProperty(`--y`,e.clientY-n.top+`px`),t.matches(`.mc, [data-tilt]`)){let r=(e.clientX-n.left)/n.width-.5,i=(e.clientY-n.top)/n.height-.5;t.style.transform=`perspective(1000px) rotateY(${r*5}deg) rotateX(${-i*5}deg)`}},{passive:!0}),document.addEventListener(`pointerout`,e=>{let t=e.target.closest?.(`.mc, [data-tilt]`);t&&!t.contains(e.relatedTarget)&&(t.style.transform=``)})}var ga=X(`#footerLogo`);ga.addEventListener(`pointermove`,e=>{let t=ga.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*370-185,r=(e.clientY-t.top)/t.height*200-100;Ft(`path`,ga).forEach((e,t)=>{if(t%2)return;let i=e.getBBox(),a=Math.hypot(i.x+i.width/2-n,i.y+i.height/2-r);e.style.stroke=a<40?`#ffffff`:``})}),document.fonts?.ready.then(()=>e.refresh());