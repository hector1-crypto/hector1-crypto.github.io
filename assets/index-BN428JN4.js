import{n as e,r as t,t as n}from"./motion-B-DRy4fd.js";import{S as r,_ as i,a,b as o,c as s,d as c,f as l,g as u,h as d,i as f,l as p,m,n as h,o as g,p as _,r as v,s as ee,t as te,u as ne,v as re,x as ie,y}from"./three-DBwTrRTB.js";(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var b=625,x=665,S=300,C={x:625,y:380},w=950,T=295,E={x:385,y:665},D=285,ae=-295/(w-C.y),O=85,k=(e,t)=>[(e-b)/S,-(t-x)/S],A=(e,t,n)=>e+(t-e)*n,oe=e=>C.x-O+ae*(e-C.y);function se(e,t,n,r){let i=1-r;return[i*i*e[0]+2*i*r*t[0]+r*r*n[0],i*i*e[1]+2*i*r*t[1]+r*r*n[1]]}function ce(e,t){let n=[];for(let r=0;r<e;r++){let i=r/(e-1)*2-1,a=.22+Math.abs(i)*.78,o=[];for(let e=0;e<t;e++){let n=e/(t-1)*.995,r=A(w,C.y,n),s=T*(1-n),c=i*T*(1-n)**a,l=Math.exp(-(((n-.72)/.1)**2))*.18*Math.sign(i)*(1-Math.abs(i));c+=l*s,c=Math.sign(c)*Math.min(Math.abs(c),s*.985),o.push(k(C.x+c,r))}n.push(o)}return n}function le(e){let t=oe(C.y)-E.x,n=Math.PI*D*.93,r=e*(t+n);if(r<t)return[oe(C.y)-r,C.y];let i=Math.PI/2+(r-t)/n*Math.PI*.93;return[E.x+Math.cos(i)*D,E.y-Math.sin(i)*D]}function j(e,t,n,r){let i=[],a=[338,628],o=[322,752];for(let s=0;s<e;s++){let c=(s+.5)/e,l=le(c);if(l[0]>oe(l[1]))continue;if(r){let e=x+(c-.5)*178,r=oe(e);i.push(Array.from({length:t},(i,a)=>{let o=a/(t-1),s=A(l[0],r,o);return k(n?2*b-s:s,A(l[1],e,o))}));continue}let u=l[1]<690?a:o,d=(l[1]-u[1])*.16,f=u[1]+d,p=[oe(f)-2,f],m=[A(u[0],l[0],.42)-25,A(u[1],l[1],.42)],h=[];for(let e=0;e<t;e++){let[r,i]=se(l,m,p,e/(t-1));r=Math.min(r,oe(i)-1),n&&(r=2*b-r),h.push(k(r,i))}i.push(h)}return i}function M({tri:e=46,side:t=62,samples:n=28,radial:r=!1}={}){return{triangle:ce(e,n),left:j(t,n,!1,r),right:j(t,n,!0,r)}}function ue(e){let t=M(e);return[...t.left,...t.triangle,...t.right]}function N({stroke:e=`#cfe0ff`,width:t=.9,className:n=``,opts:r}={}){return`<svg class="${n}" viewBox="-185 -100 370 200" fill="none" stroke="${e}" stroke-width="${t}" stroke-linecap="round" aria-hidden="true">${ue(r).map((e,t)=>`<path d="${e.map((e,t)=>`${t?`L`:`M`}${(e[0]*100).toFixed(2)} ${(-e[1]*100).toFixed(2)}`).join(``)}" style="--i:${t}" />`).join(``)}</svg>`}var P={galaxy:0,logo:1,helix:2,cell:3,orbit:4},de=`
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
`,fe=`
  uniform float uOpacity; uniform vec3 uColA; uniform vec3 uColB;
  varying float vAlpha; varying float vGlow; varying float vT;
  void main() {
    vec3 c = mix(uColA, uColB, clamp(vGlow * 1.2 + vT * 0.35, 0.0, 1.0));
    float a = vAlpha * uOpacity * (0.5 + 0.5 * vGlow);
    gl_FragColor = vec4(c, a);
  }
`;function pe(e){let t=e>>>0;return()=>(t=t*1664525+0x3c6ef35f>>>0)/4294967296}function me(e){let{triangle:t,left:n,right:r}=M({radial:!0,tri:e===`low`?30:46,side:e===`low`?40:64,samples:e===`low`?18:28}),i=[...n.map(e=>[e,0]),...t.map(e=>[e,1]),...r.map(e=>[e,2])],a=i.length,o=pe(7),s=[],c=[],l=[],u=[],d=[],f=[];i.forEach(([e,t],n)=>{let r=e.length,i=o(),p=o(),m=n/a,h=(t===1?.12:-.08)+(i-.5)*.06,g=t=>{let o=t/(r-1),s=[e[t][0],e[t][1],h+Math.sin(o*Math.PI)*.05],c=n%3,l=.35+(m*.6+o*.4)*3.4+(p-.5)*.25,u=c*Math.PI*2/3+l*1.15+(i-.5)*.45,d=[Math.cos(u)*l,(p-.5)*.14+Math.sin(u)*l*.28,Math.sin(u)*l*.9],f=n%3,g=Math.floor(n/3)/Math.ceil(a/3),_,v=.7;if(f===0){let e=(g-.5)*4.6,t=e*1.7,n=[Math.cos(t)*v,e,Math.sin(t)*v];_=[n[0]*(1-2*o),e,n[2]*(1-2*o)]}else{let e=(g-.5)*4.6+o*(4.6/Math.ceil(a/3))*1.05,t=e*1.7+(f===2?Math.PI:0),n=v+(i-.5)*.06;_=[Math.cos(t)*n,e,Math.sin(t)*n]}let ee=m*Math.PI*2+i*.05,te=.08+o*(Math.PI-.16),ne=1.45*(1+.07*Math.sin(3*ee)*Math.sin(4*te)),re=[Math.sin(te)*Math.cos(ee)*ne,Math.cos(te)*ne,Math.sin(te)*Math.sin(ee)*ne],ie=n%4,y=[1,2,2.9,3.8][ie]+(i-.5)*.08,b=m*Math.PI*2*4+i*.2+o*.35,x=[0,.18,-.12,.08][ie],S=[Math.cos(b)*y,Math.sin(b)*y*x,Math.sin(b)*y];return{L:s,G:d,H:_,C:re,O:S,t:o}};for(let e=0;e<r-1;e++)for(let n of[e,e+1]){let e=g(n);s.push(...e.L),c.push(...e.G),l.push(...e.H),u.push(...e.C),d.push(...e.O),f.push(i,e.t,t)}});let p=new v;return p.setAttribute(`position`,new g(s,3)),p.setAttribute(`aGalaxy`,new g(c,3)),p.setAttribute(`aHelix`,new g(l,3)),p.setAttribute(`aCell`,new g(u,3)),p.setAttribute(`aOrbit`,new g(d,3)),p.setAttribute(`aInfo`,new g(f,3)),p.computeBoundingSphere(),p.boundingSphere.radius=10,p}function he(){let e=document.createElement(`canvas`);e.width=e.height=128;let t=e.getContext(`2d`),n=t.createRadialGradient(64,64,0,64,64,64);n.addColorStop(0,`rgba(255,255,255,1)`),n.addColorStop(.18,`rgba(201,220,255,.9)`),n.addColorStop(.45,`rgba(61,123,255,.25)`),n.addColorStop(1,`rgba(61,123,255,0)`),t.fillStyle=n,t.fillRect(0,0,128,128);let r=new f(e);return r.colorSpace=d,r}function ge(e,{quality:t=`high`,reduced:n=!1}={}){let d=new te({canvas:e,antialias:!0,alpha:!0,powerPreference:`high-performance`}),f=t===`low`?1.25:1.75;d.setPixelRatio(Math.min(window.devicePixelRatio||1,f)),d.setClearColor(0,0);let g=new u,b=new ne(35,1,.1,100);b.position.set(0,0,7.2);let x=new p(new l(40,24),new i({transparent:!0,depthWrite:!1,uniforms:{uTime:{value:0},uTint:{value:0}},vertexShader:`varying vec2 vUv; void main(){ vUv=uv; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.); }`,fragmentShader:`varying vec2 vUv; uniform float uTime; uniform float uTint;
        void main(){
          vec2 p = vUv - .5; p.x *= 1.6;
          float a = exp(-dot(p - vec2(.12*sin(uTime*.05), .05), p - vec2(.12*sin(uTime*.05), .05)) * 7.);
          float b = exp(-dot(p + vec2(.3, .15), p + vec2(.3, .15)) * 10.) * .6;
          vec3 c = vec3(.05,.1,.25) * a + vec3(.02,.05,.16) * b;
          gl_FragColor = vec4(c * (1. + uTint*.5), (a + b) * .9);
        }`}));x.position.z=-12,g.add(x);let S=t===`low`?700:1800,C=new Float32Array(S*3),w=new Float32Array(S),T=pe(3);for(let e=0;e<S;e++){let t=8+T()*22,n=T()*Math.PI*2,r=Math.acos(2*T()-1);C[e*3]=Math.sin(r)*Math.cos(n)*t,C[e*3+1]=Math.sin(r)*Math.sin(n)*t*.6,C[e*3+2]=-Math.abs(Math.cos(r)*t)-2,w[e]=T()}let E=new v;E.setAttribute(`position`,new h(C,3)),E.setAttribute(`aS`,new h(w,1));let D=new _(E,new i({transparent:!0,depthWrite:!1,blending:2,uniforms:{uTime:{value:0},uPR:{value:d.getPixelRatio()}},vertexShader:`attribute float aS; uniform float uTime; uniform float uPR; varying float vA;
        void main(){ vec4 mv = modelViewMatrix*vec4(position,1.); gl_Position = projectionMatrix*mv;
          gl_PointSize = (1. + aS*2.2) * uPR * (12. / -mv.z);
          vA = .35 + .65 * (.5 + .5*sin(uTime*(.6+aS*1.5) + aS*40.)); }`,fragmentShader:`varying float vA; void main(){ float d = length(gl_PointCoord-.5); if(d>.5) discard;
          gl_FragColor = vec4(vec3(.78,.86,1.), smoothstep(.5,0.,d) * vA * .8); }`}));g.add(D);let ae=new i({vertexShader:de,fragmentShader:fe,transparent:!0,depthWrite:!1,blending:2,uniforms:{uFrom:{value:P.galaxy},uTo:{value:P.galaxy},uMix:{value:1},uTime:{value:0},uIntro:{value:0},uVel:{value:0},uFibers:{value:0},uOpacity:{value:.85},uMouse:{value:new r(99,99,0)},uColA:{value:new a(`#6f9dff`)},uColB:{value:new a(`#ffffff`)}}}),O=new s(me(t),ae),k=new ee;k.add(O),g.add(k);let A=new ee;g.add(A);let oe=he(),se=[];function ce(e){e.forEach((e,t)=>{let n=new y({map:oe,color:new a(e.color||`#c9dcff`),transparent:!0,depthWrite:!1,blending:2,opacity:0}),r=new re(n),i=e.ring,o=[0,.18,-.12,.08][e.ringIndex]||0;r.position.set(Math.cos(e.angle)*i,Math.sin(e.angle)*i*o,Math.sin(e.angle)*i);let s=e.size||.42;r.scale.setScalar(s),r.userData={...e,base:s,index:t},A.add(r),se.push(r)});let t=new re(new y({map:oe,color:`#9cc2ff`,transparent:!0,depthWrite:!1,blending:2,opacity:0}));t.scale.setScalar(1.6),t.userData.core=!0,A.add(t)}let le={fibers:0,x:0,y:0,z:0,rx:0,ry:0,s:1,o:.85,uni:0},j={...le},M=P.galaxy,ue=0,N=1.8,ge=!1;function F(e,t={}){let r=P[e]??P.logo;if(Object.assign(le,t),r===M&&!ge)return;let i=ae.uniforms;i.uFrom.value=ge&&i.uMix.value<.5?i.uFrom.value:M,i.uTo.value=r,i.uMix.value=0,M=r,ue=U.getElapsed(),N=n?.01:t.dur||1.9,ge=!0}let I=new ie(99,99),L=new r(99,99,0),R=0,z=new m,_e=new c(new r(0,0,1),0);window.addEventListener(`pointermove`,e=>{I.x=e.clientX/window.innerWidth*2-1,I.y=-(e.clientY/window.innerHeight)*2+1,R=1},{passive:!0}),document.addEventListener(`pointerleave`,()=>R=0);let B=null,V=.0015,ve=0,ye=null,be=()=>{};function xe(e){e.addEventListener(`pointerdown`,t=>{B={x:t.clientX,y:t.clientY,moved:0,ry:ve},e.setPointerCapture?.(t.pointerId)}),e.addEventListener(`pointermove`,e=>{if(B){let t=e.clientX-B.x;B.moved=Math.max(B.moved,Math.abs(t)),V=(t-(B.last||0))*.0045,B.last=t,ve=B.ry+t*.006}}),e.addEventListener(`pointerup`,e=>{if(B&&B.moved<6){let t=Se(e);t&&be(t.userData)}B=null}),e.addEventListener(`pointercancel`,()=>B=null)}function Se(e){let t=new ie(e.clientX/window.innerWidth*2-1,-(e.clientY/window.innerHeight)*2+1);return z.setFromCamera(t,b),z.params.Points={threshold:.2},z.intersectObjects(se,!1)[0]?.object||null}function Ce(e,t,n){let i=e.getWorldPosition(new r).project(b);return{x:(i.x*.5+.5)*t,y:(-i.y*.5+.5)*n,z:i.z,behind:i.z>1}}function H(){let e=window.innerWidth,t=window.innerHeight;d.setSize(e,t,!1),b.aspect=e/t,b.updateProjectionMatrix()}window.addEventListener(`resize`,H),H();let U=new o,we=!0,Te=0,Ee=0;document.addEventListener(`visibilitychange`,()=>we=!document.hidden);let W=(e,t,n)=>e+(t-e)*n;function De(){if(!we)return;U.update();let e=Math.min(U.getDelta(),.05),t=U.getElapsed(),r=ae.uniforms;if(r.uTime.value=n?0:t,D.material.uniforms.uTime.value=t,x.material.uniforms.uTime.value=t,ge){let e=Math.min(1,(t-ue)/N);r.uMix.value=1-(1-e)**3,e>=1&&(ge=!1)}r.uIntro.value=W(r.uIntro.value,Ee,n?1:e*.9),r.uVel.value=W(r.uVel.value,Te,.08);let i=1-.002**e;for(let e of Object.keys(le))j[e]=W(j[e],le[e],i*.9);r.uFibers.value=j.fibers;let a=innerWidth<860&&M===P.logo&&document.body.dataset.route===`home`?Math.min(scrollY/innerHeight,1)*4.54:0;k.position.set(j.x,j.y+a,j.z),k.scale.setScalar(j.s);let o=n?0:I.y*.06*R,s=n?0:I.x*.1*R;O.rotation.x=W(O.rotation.x,j.rx+o+j.fibers*.16*Math.cos(t*1.12),.05),O.rotation.y=W(O.rotation.y,j.ry+s+j.fibers*.65*Math.sin(t*1.12)+(M===P.helix||M===P.cell?t*.15:0)+(M===P.galaxy?t*.04:0),.05),r.uOpacity.value=j.o,z.setFromCamera(I,b),z.ray.intersectPlane(_e,L),L&&r.uMouse.value.set(L.x,L.y,W(r.uMouse.value.z,R&&!n?1:0,.08)),B||(ve+=V,V=W(V,n?0:.0015,.02)),A.rotation.y=ve,O.parent.rotation.y=M===P.orbit?ve:W(O.parent.rotation.y,0,.05),A.rotation.x=.32,k.rotation.x=M===P.orbit?.32:W(k.rotation.x,0,.05),A.position.copy(k.position);for(let e of A.children){let n=j.uni*(e.userData.core?.55:1);if(e.material.opacity=W(e.material.opacity,n,.1),!e.userData.core){let n=ye===e?1.6:1;e.scale.setScalar(W(e.scale.x,e.userData.base*n*(1+Math.sin(t*2+e.userData.index)*.06),.15))}}d.render(g,b)}return{tick:De,setState:F,setNodes:ce,bindUniverse:xe,intro(){Ee=1},setVelocity(e){Te=Math.max(-2,Math.min(2,e))},setHovered(e){ye=se.find(t=>t.userData.id===e)||null},onSelect(e){be=e},projectNodes(){let e=window.innerWidth,t=window.innerHeight;return se.map(n=>({id:n.userData.id,...Ce(n,e,t),opacity:n.material.opacity}))},nodes:se,renderer:d}}var F=`https://www.drtodracademy.com`,I={address:`C. Palermo 2976, Prados Providencia, 44670 Guadalajara, Jal., México`,venue:`INSIDERS — Palermo 2976, Prados Providencia, Guadalajara`,phone:`+52 (33) 4206 0356`,whatsapp:`523342060356`,email:`hi@drtodracademy.com`,hours:`Lunes a viernes · 9:00 am a 6:00 pm (hora CDMX)`,maps:`https://maps.app.goo.gl/pTmVJrBSveGXTxKU8`,instagram:`https://www.instagram.com/drtodr.academy/`,facebook:`https://www.facebook.com/people/Dr-to-Dr-Academy/61567193468934/`,login:`${F}/web/login`},L={nosotros:`${F}/nosotros`,eventos:`${F}/event`,contacto:`${F}/contacto-1`,blog:`${F}/blog`,empleos:`${F}/jobs`,faq:`${F}/preguntas-frecuentes-d`,terminos:`${F}/terminos-y-condiciones`},R=[{id:`regenerativa-360`,title:`Medicina Regenerativa 360°`,tagline:`El futuro de tu práctica comienza hoy`,area:`Regenerativa`,dates:`25, 26 y 27 de marzo, 2027`,start:`2027-03-25`,end:`2027-03-27`,shortDate:`25—27 MAR`,price:35e3,earlyPrice:29750,online:{price:25e3,earlyPrice:21250,seats:15},mode:`En vivo · Presencial u Online`,seats:30,trailer:`https://vimeo.com/1143505471`,speakers:[`Dra. Alex Castro`,`Speaker invitado de Cellgenic (péptidos)`],cover:`/images/portada-mc4-regenerativa.webp`,card:`/images/event-85-cover.webp`,url:`${F}/event/medicina-regenerativa-360-85`,summary:`Integra protocolos clínicos avanzados con test epigenético, células madre mesenquimales y Muse, péptidos, sueroterapia intravenosa, suplementación funcional y más. Una experiencia intensiva, práctica y respaldada por ciencia.`,learn:[`Fundamentos del envejecimiento celular y cómo intervenir antes de la enfermedad.`,`Interpretar un test epigenético funcional como eje del diagnóstico.`,`Protocolos de sueroterapia intravenosa por objetivo: detox, inmunidad, energía, longevidad.`,`Planes de suplementación personalizados por fases terapéuticas.`,`Aplicación segura de células madre mesenquimales y Muse.`],keywords:[`regenerativa`,`celulas madre`,`muse`,`epigenetic`,`sueroterapia`,`peptidos`,`longevidad`,`suplementacion`,`funcional`,`online`,`intravenosa`],program:{diff:[`Expertise internacional de la Dra. Alex Castro, speaker global en medicina regenerativa (Japón, Corea, Suiza, Mónaco y Miami).`,`Contenido clínico, funcional y científico integrado en un solo marco formativo.`,`Protocolos basados en evidencia y aplicables desde el primer día.`,`Casos clínicos reales, con manejo y seguimiento terapéutico.`,`Práctica en vivo y visión médica de alto impacto.`,`Acceso a la comunidad Dr. to Dr. Academy, descuentos y eventos especiales.`],days:[{t:`Bases celulares, terapias intravenosas y suplementación funcional`,items:[`Fisiología del envejecimiento: ¿cómo y por qué se daña una célula?`,`El test epigenético como herramienta central en medicina regenerativa`,`Laboratorios funcionales esenciales en un plan de longevidad`,`Sueroterapia intravenosa con propósito regenerativo`,`Estrategia de suplementación clínica a 6 meses`]},{t:`Células madre mesenquimales y diseño de un programa regenerativo integral`,items:[`Células madre mesenquimales (MSC): fundamentos clínicos`,`Aplicación clínica de MSC en longevidad y enfermedad`,`Diseño de un programa clínico de medicina regenerativa integral`]},{t:`Péptidos: la nueva herramienta de la medicina regenerativa`,items:[`Péptidos en medicina regenerativa: clasificación, evidencia y seguridad`,`Protocolos por objetivo: longevidad, recuperación, composición corporal y piel`,`Dosis, vías de administración y marco regulatorio en México`,`Cómo implementar los péptidos en tus pacientes`]}],practice:{t:`Taller clínico en vivo`,sub:`Protocolo completo de paciente regenerativo, en tiempo real`,items:[`Aplicación de células madre mesenquimales intravenosas (IV) e intraarticulares`,`Protocolo de péptidos: selección, dosis y vía de administración por objetivo`,`Sueroterapia intravenosa con objetivos definidos y Power Serum`,`Fibroblastos heterólogos en aplicación real`,`Interpretación y uso clínico de un test epigenético real`,`Método del caso: análisis de un caso clínico real`]},kit:{t:`Kit de aprendizaje exclusivo`,items:[`Guía de suplementos funcionales por aparatos y sistemas`,`Guía de sueroterapia regenerativa`,`Guía de suplementos de vanguardia en longevidad`,`Guía de estudios de laboratorio clave`,`Guía de péptidos en medicina regenerativa`]}}},{id:`belleza-con-proposito`,title:`Belleza con Propósito`,tagline:`Domina la medicina estética con precisión clínica`,area:`Estética`,dates:`21 y 22 de mayo, 2027`,start:`2027-05-21`,end:`2027-05-22`,shortDate:`21—22 MAY`,price:4e4,earlyPrice:34e3,mode:`Presencial`,seats:14,trailer:`https://vimeo.com/1143500183`,speakers:[`Dra. Alex Castro`,`Dra. Maritgen Chacón`],cover:`/images/belleza-con-proposito.webp`,card:`/images/event-86-cover.webp`,url:`${F}/event/belleza-con-proposito-86`,summary:`Curso intensivo para dominar las técnicas fundamentales de armonización facial con ácido hialurónico y toxina botulínica: resultados naturales, seguros y armónicos.`,learn:[`Armonización facial integral: diagnóstico, planificación y ejecución.`,`Aplicación estratégica de ácido hialurónico según zona, densidad y plano anatómico.`,`Técnicas avanzadas de toxina botulínica: lifting, simetría y rejuvenecimiento.`,`Prevención y corrección de complicaciones.`,`Anatomía aplicada y comprensión de productos (reología).`],keywords:[`estetica`,`acido hialuronico`,`hialuronico`,`relleno`,`toxina`,`botox`,`armonizacion`,`facial`,`principiante`,`empezar`,`fundamentos`,`complicaciones`],program:{diff:[`Práctica 100% individual: cada médico practica con su propio paciente, sin compartirlo.`,`One-on-one bajo la supervisión directa de la Dra. Alex Castro, paso a paso.`,`Entrenamiento enfocado en técnica, criterio y ejecución clínica real.`,`Formación basada en evidencia científica y estándares internacionales.`,`Productos premium de alta gama (Merz Aesthetics).`,`Videos de disección cadavérica, diagramas explicativos y kit de aprendizaje exclusivo.`],days:[{t:`Ácido hialurónico`,items:[`Técnicas básicas, intermedias y avanzadas en full face`,`Tercio superior, tercio medio y tercio inferior`,`Reologías y tipos de ácido hialurónico`,`Protocolo para complicaciones`,`Demostración en vivo`]},{t:`Toxina botulínica`,items:[`Temario clínico completo`,`Prevención y resolución de complicaciones`,`Protocolo de resolución de complicaciones`,`Práctica clínica supervisada`]}],practice:{t:`Práctica con paciente individual`,sub:`Pacientes reales e individuales para cada médico`,items:[`Manejo real de pacientes en práctica supervisada 1:1`,`Diagnóstico y tratamiento como lo harás en tu consulta`,`Supervisión directa de la Dra. Alex Castro durante toda la práctica`]},kit:{t:`Kit de aprendizaje clínico`,items:[`Kit de jeringas de ácido hialurónico para armonización facial`,`1 vial de toxina botulínica`,`Guía anatómica facial aplicada: marcaje seguro, planos de aplicación y zonas de riesgo`,`Guía de reologías y productos por zona`,`Protocolo actualizado de manejo de complicaciones`,`Coffee break`]}}},{id:`toxina-master`,title:`Toxina Botulínica Máster`,tagline:`Anatomía y técnicas avanzadas`,area:`Estética`,dates:`4 y 5 de junio, 2027`,start:`2027-06-04`,end:`2027-06-05`,shortDate:`04—05 JUN`,price:25e3,earlyPrice:21250,mode:`Presencial`,seats:16,speakers:[`Dra. Alex Castro`],cover:`/images/portada-toxina-master.webp`,card:`/images/event-87-cover.webp`,url:`${F}/event/toxina-botulinica-master-87`,summary:`Dos días de anatomía avanzada, razonamiento clínico, técnicas de autoría de la Dra. Alex Castro y práctica en tu propio paciente para resultados más precisos y personalizados.`,learn:[`Mecanismo de acción, indicaciones, seguridad y consentimiento informado.`,`Diluciones según zona y efecto buscado; dosificación estratégica.`,`Tercio superior: frontal, glabelares y periorbitarios.`,`Tercio inferior, cuello, axilas y palmas.`,`Resultados naturales, precisos y predecibles priorizando la seguridad.`],keywords:[`toxina`,`botox`,`botulinica`,`diluciones`,`hiperhidrosis`,`axilas`,`tercio superior`,`cuello`,`anatomia`]},{id:`futuro-es-ahora`,title:`El Futuro es Ahora`,tagline:`La nueva era de la medicina estética es regenerativa`,area:`Estética regenerativa`,dates:`7, 8, 9 y 10 de julio, 2027`,start:`2027-07-07`,end:`2027-07-10`,shortDate:`07—10 JUL`,price:85e3,earlyPrice:72250,mode:`Presencial`,seats:12,speakers:[`Dra. Alex Castro`,`Dr. Jorge Torres`,`Dra. Itzel Durand`],cover:`/images/portada-mc5-futuro.webp`,card:`/images/event-88-cover.webp`,url:`${F}/event/el-futuro-es-ahora-88`,summary:`Experiencia inmersiva de alto nivel para crear armonía y longevidad facial con visión regenerativa, criterio anatómico y técnica de precisión.`,learn:[`Bioestimuladores de colágeno: Radiesse®, Sculptra® y Ellansé®.`,`Polinucleótidos de salmón (PDRN + PN) por zona.`,`Juvelook y Sunekos: bioestimulación e hidratación intradérmica.`,`Ácido hialurónico estratégico y Full Face Mapping.`,`Toxina avanzada, exosomas y más.`],keywords:[`bioestimuladores`,`radiesse`,`sculptra`,`ellanse`,`polinucleotidos`,`pdrn`,`exosomas`,`avanzado`,`full face`,`colageno`,`juvelook`,`sunekos`],program:{diff:[`Formación clínica 100% personalizada y one-to-one: sin compartir pacientes, sin simulaciones.`,`Cupo limitado para garantizar práctica individual y acompañamiento cercano.`,`Ponentes con experiencia internacional en medicina estética y regenerativa.`,`Protocolos reales, actuales y aplicables en consulta desde el día siguiente.`,`Anatomía aplicada y seguridad avanzada: complicaciones, criterios de riesgo y decisiones clínicas.`,`Productos premium de alta gama incluidos.`],days:[{t:`Bioestimulación avanzada`,items:[`Radiesse®, Sculptra®, Ellansé® y Juvelook`]},{t:`Regeneración dérmica`,items:[`PN y PDRN de salmón`,`Sunekos`,`Exosomas y fibroblastos`]},{t:`Ácido hialurónico y armonización facial estratégica`,items:[`Full Face Mapping`,`Ácido hialurónico estratégico por zona`]},{t:`Toxina botulínica y zonas especiales`,items:[`Toxina botulínica avanzada`,`Cuello, escote y manos`,`Manejo de complicaciones`]}],practice:{t:`Práctica con paciente individual`,sub:`Practicarás tú solo con 3 pacientes, sin compartirlos`,items:[`Rostro, cuello, escote y manos con práctica clínica 1:1 en paciente real`,`Acompañamiento directo de speakers durante toda la práctica en vivo`,`Diagnóstico y tratamiento reales, como en tu consultorio`]},kit:{t:`Kit de aprendizaje personalizado`,items:[`Guía anatómica facial aplicada: marcaje seguro, planos, puntos clave y zonas de riesgo`,`Guía de productos, zonas a infiltrar y técnica por plano`,`Guía actualizada de manejo de complicaciones y fármacos indispensables`,`1 vial de toxina botulínica (50 U – Xeomeen® · Merz)`,`2 jeringas de ácido hialurónico Belotero® · Merz`,`1 jeringa de Radiesse®`,`Aplicación de polinucleótidos (PDRN + PN)`]}}}],z=[{id:`alex-castro`,name:`Dra. Alex Castro`,role:`Fundadora y Líder Académica`,photo:`/images/dra-alex.webp`,bio:`Especialista en medicina estética facial y corporal, maestría en medicina estética y antienvejecimiento, diplomado en medicina funcional y sueroterapia intravenosa. Referente en anatomía facial avanzada, armonización integral y medicina regenerativa. Médico fundador de INSIDERS, clínica de longevidad.`},{id:`jorge-torres`,name:`Dr. Jorge Torres`,role:`Speaker · Estética y longevidad`,photo:`/images/dr-jorge-torres-3.webp`,bio:`Medicina estética y longevidad con más de 11 años de experiencia en armonización con toxina, ácido hialurónico y bioestimuladores; uno de los médicos con mayor volumen de aplicación de Radiesse a nivel nacional. Fundador de ALLURE Clínica Antiaging.`},{id:`itzel-durand`,name:`Dra. Itzel Durand`,role:`Speaker · Estética y regenerativa`,photo:`/images/dra-itzel-durand.webp`,bio:`Especialista en medicina estética y regenerativa. Speaker de Dr. to Dr. Academy.`},{id:`maritgen-chacon`,name:`Dra. Maritgen Chacón`,role:`Speaker · Medicina estética`,photo:`/images/dra-maritgen-chacon.webp`,bio:`Imparte Belleza con Propósito junto a la Dra. Alex Castro.`},{id:`eduardo-villasenor`,name:`Eduardo Villaseñor`,role:`Speaker · Visión empresarial`,photo:`/images/eduardo-villasenor.webp`,bio:`Lic. en Administración Financiera (ITESM). Más de 10 años de experiencia; ha asesorado a más de 90 empresas en más de 120 proyectos. Aporta la visión financiera y de operación clínica.`}],_e=`La armonía visible se origina en lo invisible: en la anatomía precisa, la célula sana y la conexión interna del paciente.`,B=[{name:`Dr. Fabricio García`,place:`León, Guanajuato · México`,photo:`/images/alumnos-4.webp`,quote:`El que seamos pocas personas en la Masterclass ayuda a que el one to one durante la práctica sea más personalizado: la Dra. Alex nos puede prestar mayor atención para corregir nuestra técnica.`},{name:`Dra. Mariana Serratos`,place:`Guadalajara · México`,photo:`/images/alumnos-1.webp`,quote:`Nos enseña muchas bases teóricas que nos dan seguridad, además nos ayuda a dar un abordaje integral del paciente para usar diferentes técnicas y darle un mejor resultado.`},{name:`Dra. Daniela Gálvez`,place:`Michoacán · México`,photo:`/images/alumnos-3.webp`,quote:`Me llevo su amplia experiencia en anatomía facial, el uso de la cánula según el plano y, sobre todo, saber cómo resolver una complicación en caso de haberla.`},{name:`Dra. Stephania Laguado`,place:`Medellín · Colombia`,photo:`/images/stephania.webp`,quote:`La Dra. Alex es una gran profesora, tiene mucha paciencia para explicar cada técnica; me dio confianza y seguridad al momento de inyectar a mis pacientes.`}],V=[{id:`pn-pdrn`,title:`Polinucleótidos (PN) y PDRN de Salmón`,subtitle:`Mecanismos avanzados y evidencia clínica en medicina estética regenerativa`,date:`28 nov 2025`,category:`Medicina regenerativa`,image:`/images/blog-polinucleotidos.webp`,url:`${F}/blog/medicina-regenerativa-3/polinucleotidos-pn-y-pdrn-de-salmon-mecanismos-avanzados-y-evidencia-clinica-en-medicina-estetica-regenerativa-2`,summary:`Los PN (ADN de salmón altamente purificado, >1 500 kDa) actúan sobre todo de forma extracelular: viscoelasticidad, retención hídrica, acción antioxidante y reorganización dérmica. El PDRN, de menor peso molecular, modula vías celulares (receptor A2A de adenosina) favoreciendo reparación tisular, angiogénesis y control inflamatorio.`,keywords:[`polinucleotidos`,`pn`,`pdrn`,`salmon`,`adn`,`regenerativa`]},{id:`bioestimuladores`,title:`Bioestimuladores de Colágeno`,subtitle:`La ciencia detrás del rejuvenecimiento natural`,date:`17 nov 2025`,category:`Medicina regenerativa`,image:`/images/blog-bioestimuladores.webp`,url:`${F}/blog/medicina-regenerativa-3/bioestimuladores-de-colageno-la-ciencia-detras-del-rejuvenecimiento-natural-1`,summary:`Inyectables biocompatibles que estimulan colágeno tipo I y III activando fibroblastos. A diferencia del ácido hialurónico (relleno inmediato), reestructuran la piel desde capas profundas: CaHA (Radiesse®) con microesferas de 25–45 µm y PLLA (Sculptra®), entre otros.`,keywords:[`bioestimuladores`,`colageno`,`radiesse`,`sculptra`,`caha`,`plla`,`fibroblastos`]}],ve=[{q:`¿Las masterclasses cuentan con validez oficial?`,a:`Sí, cuentan con validez oficial ante la SEP.`},{q:`¿Si no soy médico, puedo tomarlas?`,a:`Nuestras masterclasses son exclusivas para médicos, dentistas, odontólogos y dermatólogos.`},{q:`¿Cuentan con facilidades de pago?`,a:`Sí. Puedes apartar tu lugar con el 30% y liquidar el saldo en 2 pagos (a más tardar 30 días antes). La inscripción anticipada tiene 15% de descuento.`},{q:`¿Cuáles son los métodos de pago?`,a:`En nuestras oficinas en Guadalajara, transferencia, depósito en BanBajío o mediante una liga de pago que te generamos.`},{q:`¿Aplican meses sin intereses?`,a:`Sí, a 3 y 6 meses sin intereses con todas las tarjetas de crédito, excepto American Express.`},{q:`¿Tienen masterclasses en línea?`,a:`Sí. Hoy la modalidad online aplica a Medicina Regenerativa 360° (en vivo); el resto son presenciales en Guadalajara.`},{q:`¿En qué ciudades se imparten?`,a:`Por el momento, de manera presencial sólo en Guadalajara (sede INSIDERS).`},{q:`¿Podré practicar con un paciente?`,a:`Sí. Las masterclasses de medicina estética tienen un enfoque práctico one to one con paciente, en grupos reducidos.`}],ye=[`Los bioestimuladores no rellenan: inducen neocolagénesis. Sus resultados se construyen en semanas y duran meses.`,`El PDRN actúa sobre el receptor A2A de adenosina: por eso se asocia con reparación tisular y menor inflamación.`,`Elegir la dilución de la toxina según zona y efecto buscado cambia la difusión y la precisión del resultado.`,`Conocer el plano anatómico es la mejor prevención de complicaciones con ácido hialurónico.`,`La medicina regenerativa evalúa al paciente de adentro hacia afuera: genética, epigenética y metabolismo.`],be=[{n:`01`,title:`Estética`,text:`Anatomía facial avanzada, ácido hialurónico, toxina botulínica y armonización integral con precisión clínica.`},{n:`02`,title:`Regenerativa`,text:`Células madre mesenquimales y Muse, polinucleótidos, exosomas y bioestimuladores: restaurar la biología del tejido.`},{n:`03`,title:`Funcional`,text:`Test epigenético, sueroterapia intravenosa y suplementación de precisión para una medicina de longevidad.`}],xe=[{value:`SEP`,label:`Validez oficial en todas las masterclasses`},{value:`1:1`,label:`Práctica uno a uno con paciente`},{value:`12–16`,label:`Médicos por grupo: cupo limitado`},{value:`15%`,label:`Ahorro con inscripción anticipada`}],Se=xe.map(e=>e.value===`1:1`?{...e,label:`Práctica clínica individual bajo supervisión experta.`}:e),Ce=[{n:`01`,title:`Estética`,image:`/images/captura-2025-04-21.webp`,text:`Armonización facial con ácido hialurónico y toxina botulínica, integrando anatomía avanzada, técnicas de aplicación y precisión clínica.`},{n:`02`,title:`Regenerativa`,image:`/images/portada-mc4-regenerativa.webp`,text:`Polinucleótidos de salmón, PDRN, bioestimuladores de colágeno y terapias celulares con células madre mesenquimales y Muse, con un enfoque en la biología y regeneración tisular.`},{n:`03`,title:`Funcional`,image:`/images/portada-mc5-futuro.webp`,text:`Péptidos, microbiota intestinal, test epigenético, sueroterapia intravenosa y suplementación de precisión, desde un enfoque integral y personalizado de la medicina de longevidad.`}],H=e=>`$`+e.toLocaleString(`es-MX`)+` MXN`,U={early:`Inscripción anticipada: 15% de descuento sobre el precio de lista.`,options:[`Pago de contado`,`3 y 6 meses sin intereses (todas las tarjetas excepto American Express)`,`Apartado del 30% y saldo en 2 pagos, liquidado 30 días antes`],methods:`En oficinas (Guadalajara), transferencia, depósito en BanBajío o liga de pago.`,invoice:`Factura: solicitarla dentro del mes fiscal a hi@drtodracademy.com.`},we={legal:`AESTHETIC & ANTIAGING INNOVATION CORP, S.C.`,audience:`Exclusivo para médicos, dentistas, odontólogos y dermatólogos con cédula profesional.`},Te=864e5;function Ee(e){let[t,n,r]=e.split(`-`).map(Number);return Date.UTC(t,n-1,r)}function W(e){return new Date(e).toISOString().slice(0,10)}var De=(e,t)=>W(Ee(e)+t*Te),Oe=e=>String(e??``).replace(/\\/g,`\\\\`).replace(/\n/g,`\\n`).replace(/,/g,`\\,`).replace(/;/g,`\\;`);function ke(e){let t=[...e];if(t.length<=74)return e;let n=[];for(let e=0;e<t.length;e+=e===0?74:73)n.push((e===0?``:` `)+t.slice(e,e+(e===0?74:73)).join(``));return n.join(`\r
`)}function Ae(e,{name:t=`Dr. to Dr. Academy · 2027`,stamp:n}={}){let r=(n||new Date().toISOString()).replace(/[-:]/g,``).replace(/\.\d+/,``).slice(0,15)+`Z`,i=[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Dr to Dr Academy//Calendario//ES`,`CALSCALE:GREGORIAN`,`METHOD:PUBLISH`,`X-WR-CALNAME:${Oe(t)}`,`X-WR-TIMEZONE:America/Mexico_City`];for(let t of e){let e=De(t.end||t.start,1).replace(/-/g,``);i.push(`BEGIN:VEVENT`,`UID:${t.uid}@drtodracademy.com`,`DTSTAMP:${r}`,`DTSTART;VALUE=DATE:${t.start.replace(/-/g,``)}`,`DTEND;VALUE=DATE:${e}`,`SUMMARY:${Oe(t.title)}`),t.location&&i.push(`LOCATION:${Oe(t.location)}`),t.description&&i.push(`DESCRIPTION:${Oe(t.description)}`),t.url&&i.push(`URL:${t.url}`);for(let e of t.alarms||[])i.push(`BEGIN:VALARM`,`TRIGGER:-P${e}D`,`ACTION:DISPLAY`,`DESCRIPTION:${Oe(e===1?`Mañana: ${t.title}`:`Faltan ${e} días: ${t.title}`)}`,`END:VALARM`);i.push(`END:VEVENT`)}return i.push(`END:VCALENDAR`),i.map(ke).join(`\r
`)}var je=e=>(e||``).toLowerCase().normalize(`NFD`).replace(/\p{Diacritic}/gu,``).replace(/[^\p{L}\p{N}\s]/gu,` `).replace(/\s+/g,` `).trim(),Me=()=>{let e=new Date;return ye[Math.floor((e-new Date(e.getFullYear(),0,0))/864e5)%ye.length]},Ne=e=>`https://wa.me/${I.whatsapp}?text=${encodeURIComponent(e)}`,Pe=e=>typeof URL<`u`&&typeof URL.createObjectURL==`function`&&typeof Blob<`u`?URL.createObjectURL(new Blob([e],{type:`text/calendar`})):`data:text/calendar;charset=utf-8,`+encodeURIComponent(e),Fe=e=>({uid:`${e.id}-2027`,start:e.start,end:e.end,title:`${e.title} · Dr. to Dr. Academy`,description:`${e.tagline}. Más información: ${e.url}`,location:I.address,url:e.url,alarms:[7,1]});function Ie(e){let t=e=>e.replace(/-/g,``),n=new Date(e.end+`T12:00:00`);n.setDate(n.getDate()+1);let r=n.toISOString().slice(0,10).replace(/-/g,``);return{icsUrl:Pe(Ae([Fe(e)],{name:e.title})),google:`https://calendar.google.com/calendar/render?action=TEMPLATE&text=${encodeURIComponent(e.title+` · Dr. to Dr. Academy`)}&dates=${t(e.start)}/${r}&location=${encodeURIComponent(I.address)}&details=${encodeURIComponent(e.url)}`,filename:`${e.id}.ics`}}function Le(e=R){let t=(Array.isArray(e)&&e.length?e:R).slice().sort((e,t)=>e.start<t.start?-1:1),n=Ae(t.map(Fe),{name:`Dr. to Dr. Academy · 2027`}),r=Pe(n);return{icsUrl:r,url:r,filename:t.length===R.length?`dr-to-dr-academy-2027.ics`:`masterclasses-dr-to-dr-2027.ics`,ics:n}}var G=(e,t=document)=>t.querySelector(e),K=(e,t=document)=>[...t.querySelectorAll(e)],Re={"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`},q=e=>String(e??``).replace(/[&<>"']/g,e=>Re[e]),ze=e=>String(e??``).toLowerCase().normalize(`NFD`).replace(/[̀-ͯ]/g,``).replace(/[^a-z0-9ñ\s]/g,` `).replace(/\s+/g,` `).trim();function Be(e,t=`w`){if(!e||e.dataset.split===`1`)return;e.dataset.split=`1`;let n=e=>{[...e.childNodes].forEach(e=>{if(e.nodeType===3){let n=document.createDocumentFragment();e.textContent.split(/(\s+)/).forEach(e=>{if(!e)return;if(/^\s+$/.test(e))return n.appendChild(document.createTextNode(e));let r=document.createElement(`span`);r.className=t;let i=document.createElement(`span`);i.textContent=e,r.appendChild(i),n.appendChild(r)}),e.replaceWith(n)}else e.nodeType===1&&n(e)})};n(e)}function Ve(e){let t=ze(e).replace(/^(dra?|lic|mtro?a?)\s+/,``);return t&&z.find(e=>{let n=ze(e.name).replace(/^(dra?|lic|mtro?a?)\s+/,``);return n===t||t.includes(n)||n.includes(t)})||null}var He=`01·—/<>+×∆◇ABCDEFGHIJKLMNOPQRSTUVWXYZ`;function Ue(e,{duration:t=900,delay:n=0}={}){if(e.dataset.fxScrambled||(e.dataset.fxScrambled=`1`,e.children.length))return;let r=e.textContent;if(!r.trim())return;let i=r.length,a=0,o=0,s=c=>{a||=c;let l=Math.min(1,(c-a-n)/t);if(l<0){o=requestAnimationFrame(s);return}let u=Math.floor(l*i*1.15),d=``;for(let e=0;e<i;e++){let t=r[e];d+=e<u||t===` `||t===`\xA0`?t:He[Math.random()*37|0]}e.textContent=d,l<1?o=requestAnimationFrame(s):e.textContent=r};return e.setAttribute(`aria-label`,r),o=requestAnimationFrame(s),()=>{cancelAnimationFrame(o),e.textContent=r}}function We(e){for(let t=e.parentElement,n=0;t&&n<3;t=t.parentElement,n++){let e=getComputedStyle(t);if(e.overflow===`hidden`||e.overflowY===`hidden`||e.overflow===`clip`||e.clipPath!==`none`)return!0}return!1}var Ge=`.mcs__rail, .home-explore__grid, .fac-grid, .proof__grid, .aca-stats`;function Ke(e,{gsap:t}){t&&(e.__riseGrids=[...e.querySelectorAll(Ge)].map(e=>{let n=[...e.children];return n.forEach(e=>e.classList.remove(`reveal`)),t.set(n,{opacity:0,y:70,rotateX:-14,transformPerspective:900,transformOrigin:`50% 100%`}),{grid:e,cards:n}}).filter(e=>e.cards.length))}function qe(e,{gsap:t,ScrollTrigger:n}){t&&n&&(e.querySelectorAll(`img`).forEach(e=>{if(e.closest(`[data-fx="none"], .catalog-tray, .enr-opt, .chat, button`))return;let n=e.getBoundingClientRect();n.width<220||n.height<160||We(e)&&t.fromTo(e,{scale:1.14,yPercent:-4},{scale:1.04,yPercent:4,ease:`none`,scrollTrigger:{trigger:e.parentElement,start:`top bottom`,end:`bottom top`,scrub:.6}})}),e.querySelectorAll(`.eyebrow, .stat b, .aca-stats dt`).forEach(e=>{n.create({trigger:e,start:`top 92%`,once:!0,onEnter:()=>Ue(e,{duration:e.matches(`.eyebrow`)?700:1e3})})}),(e.__riseGrids||[]).forEach(({grid:e,cards:r})=>{n.create({trigger:e,start:`top 90%`,once:!0,onEnter:()=>t.to(r,{opacity:1,y:0,rotateX:0,duration:1.15,ease:`expo.out`,stagger:.08,clearProps:`transform,opacity`})})}))}var Je=`Dr. to Dr. Academy`;function Ye(e){if(e===`*`)return{pattern:e,match:()=>({}),wildcard:!0};let t=e.split(`/`).filter(Boolean);return{pattern:e,match(e){let n=e.split(`/`).filter(Boolean);if(n.length!==t.length)return null;let r={};for(let e=0;e<t.length;e++){let i=t[e];if(i.startsWith(`:`))try{r[i.slice(1)]=decodeURIComponent(n[e])}catch{return null}else if(i!==n[e])return null}return r}}}var Xe=e=>{let t=(`/`+String(e||``).replace(/^\/+/,``)).replace(/\/{2,}/g,`/`);return t.length>1?t.replace(/\/+$/,``):t};function Ze(e,t){if(!e||t.defaultPrevented||t.button!==0||t.metaKey||t.ctrlKey||t.shiftKey||t.altKey||e.hasAttribute(`download`)||e.hasAttribute(`data-no-route`))return!1;let n=e.getAttribute(`target`);if(n&&n!==`_self`)return!1;let r=e.getAttribute(`href`);if(!r||!r.startsWith(`/`)||r.startsWith(`//`)||/^\/api(\/|$|\?)/.test(r))return!1;let i=r.split(/[?#]/)[0].split(`/`).pop();return!/\.[a-z0-9]{1,6}$/i.test(i)}function Qe({view:e,routes:t,ctxBase:n={},onRoute:r=()=>{},scrollTo:i}={}){let{gsap:a,ScrollTrigger:o}=n,s=!!n.reduced,c=t.filter(e=>e&&e.path&&e.path!==`*`).map(e=>({page:e,...Ye(e.path)})),l=t.find(e=>e&&e.path===`*`)||{path:`*`,title:`Página no encontrada`,scene:`galaxy`,chapter:`404`,render:()=>`<section class="page-head"><h1 class="h1">Página no encontrada</h1><p class="lead"><a class="link" href="/">Volver al inicio</a></p></section>`},u=i||(e=>{typeof e==`number`?window.scrollTo(0,e):e?.scrollIntoView?.({block:`start`})}),d=null,f=0,p=null,m=!0;`scrollRestoration`in history&&(history.scrollRestoration=`manual`);let h={"/aithra":`/masterclasses`,"/studio":`/masterclasses`};function g(e){let t=Xe(e);h[t]&&(t=h[t],history.replaceState(history.state,``,t));for(let e of c){let n=e.match(t);if(n)return{page:e.page,params:n,path:t}}return{page:l,params:{path:t},path:t,missing:!0}}let _=(e,t,n)=>typeof e==`function`?e(t,n):e;function v(e,t,n){let r=``;try{r=_(e.title,t,n)||``}catch{r=``}document.title=r?r.includes(`Dr. to Dr.`)?r:`${r} · ${Je}`:`${Je} · Medicina estética, regenerativa y funcional`;let i=``;try{i=_(e.description,t,n)||``}catch{i=``}let a=(e,t)=>document.querySelector(e)?.setAttribute(`content`,t);i&&(a(`meta[name="description"]`,i),a(`meta[property="og:description"]`,i),a(`meta[name="twitter:description"]`,i)),a(`meta[property="og:title"]`,document.title),a(`meta[name="twitter:title"]`,document.title);let o=document.querySelector(`link[rel="canonical"]`);if(o){let e=location.origin;try{e=new URL(o.getAttribute(`href`),location.href).origin}catch{}let t=Xe(location.pathname);o.setAttribute(`href`,e+(t===`/`?`/`:t)),a(`meta[property="og:url"]`,o.getAttribute(`href`))}}function ee(e){document.querySelectorAll(`[data-nav]`).forEach(t=>{let n=t.getAttribute(`href`)||``,r=n===`/`?e===`/`:e===n||e.startsWith(n+`/`);t.classList.toggle(`is-active`,r),r?t.setAttribute(`aria-current`,`page`):t.removeAttribute(`aria-current`)})}function te(e){return!e||s||!a?Promise.resolve():new Promise(t=>{let n=!1,r=()=>{n||(n=!0,clearTimeout(o),p=null,t())},i=a.to(e,{opacity:0,y:-14,filter:`blur(6px)`,duration:.32,ease:`power2.in`,onComplete:r}),o=setTimeout(()=>{i.kill(),r()},600);p={tween:i,resolve:r}})}function ne(e){a&&!s&&a.fromTo(e,{opacity:0,y:18,filter:`blur(8px)`},{opacity:1,y:0,filter:`blur(0px)`,duration:.7,ease:`expo.out`,clearProps:`opacity,transform,filter`})}function re(){if(d){try{d.cleanup?.()}catch(e){console.error(`[router] cleanup`,e)}d.ticks.clear(),d.root.remove(),o?.getAll().forEach(e=>e.kill()),d=null}}function ie(e){let t=[...e.querySelectorAll(`.split`)];t.forEach(e=>Be(e)),!s&&a&&o&&Ke(e,{gsap:a});let n=[...e.querySelectorAll(`.reveal`)];s||!a||!o?n.forEach(e=>{e.style.opacity=1,e.style.transform=`none`}):window.__appReady?y(e,t,n):window.addEventListener(`app:ready`,()=>{e.isConnected&&y(e,t,n)},{once:!0})}function y(e,t,n){try{qe(e,{gsap:a,ScrollTrigger:o})}catch(e){console.error(`[fx]`,e)}t.forEach(e=>{a.from(e.querySelectorAll(`.w > span`),{yPercent:110,duration:1.2,stagger:.05,ease:`expo.out`,delay:.08,scrollTrigger:{trigger:e,start:`top 90%`}})}),n.length&&o.batch(n,{start:`top 92%`,onEnter:e=>a.to(e,{opacity:1,y:0,duration:1.05,stagger:.07,ease:`expo.out`,overwrite:!0})})}function b(t,n=e){if(!t||t.length<2)return!1;let r=null;try{r=n.querySelector(decodeURIComponent(t))||document.getElementById(decodeURIComponent(t.slice(1)))}catch{r=document.getElementById(t.slice(1))}return r?(u(r,{offset:-90}),!0):!1}async function x(t,{push:i=!0,replace:a=!1,scrollY:s=null}={}){let c=new URL(t,location.origin),h=++f,{page:_,params:y,path:x,missing:C}=g(c.pathname),w=c.searchParams;if(d&&d.path===x&&d.search===c.search){i&&history[a?`replaceState`:`pushState`]({y:0},``,x+c.search+c.hash),b(c.hash)||u(0,{duration:1.1});return}let T=null,E=_;try{T=_.render(y,w)}catch(e){console.error(`[router] render`,e),T=null}if(T??=(E=l,l.render({path:x},w)),i){try{history.replaceState({...history.state||{},y:window.scrollY},``)}catch{}history[a?`replaceState`:`pushState`]({y:0},``,x+c.search+c.hash)}if(p?(p.tween.kill(),p.resolve(),p=null):d&&!m&&await te(d.root),h!==f)return;re();let D=document.createElement(`div`);D.className=`page`,D.dataset.page=(E.path||``).replace(/[/:*]+/g,`-`).replace(/^-|-$/g,``)||`home`,D.innerHTML=T,e.appendChild(D);let ae=new Set;d={page:E,root:D,cleanup:null,ticks:ae,path:x,search:c.search,params:y,query:w};let O=E.chapter||``;window.__route={path:x,params:y,chapter:O,query:Object.fromEntries(w)},v(E,y,w),ee(x),u(0,{immediate:!0});try{r({page:E,path:x,params:y,query:w,chapter:O,missing:C||E===l,first:m})}catch(e){console.error(`[router] onRoute`,e)}let k={...n,root:D,params:y,query:w,navigate:S,onTick:e=>(typeof e==`function`&&ae.add(e),()=>ae.delete(e))};try{let e=E.mount?.(k);d.cleanup=typeof e==`function`?e:null}catch(e){console.error(`[router] mount`,e)}if(ie(D),m||ne(D),requestAnimationFrame(()=>{h===f&&(o?.refresh(),c.hash?b(c.hash,D):typeof s==`number`&&s>0&&u(s,{immediate:!0}))}),!m){let t=D.querySelector(`h1`)||e;t.hasAttribute(`tabindex`)||t.setAttribute(`tabindex`,`-1`),t.focus({preventScroll:!0})}m=!1,window.dispatchEvent(new CustomEvent(`route:change`,{detail:window.__route}))}function S(e,{replace:t=!1}={}){return x(e,{push:!0,replace:t})}function C(e){let t=e.target.closest?.(`a[href]`);if(!t)return;let n=t.getAttribute(`href`);if(n.startsWith(`#`)&&n.length>1&&!e.defaultPrevented&&!e.metaKey&&!e.ctrlKey){let t=document.getElementById(decodeURIComponent(n.slice(1)));if(!t)return;e.preventDefault(),u(t,{offset:-90}),(t.id===`view`||t.hasAttribute(`tabindex`))&&t.focus({preventScroll:!0})}else Ze(t,e)&&(e.preventDefault(),S(n))}function w(e){let t=new URL(location.href),n=Xe(t.pathname);d&&d.path===n&&d.search===t.search?b(t.hash):x(location.href,{push:!1,scrollY:e.state?.y??0})}return document.addEventListener(`click`,C),window.addEventListener(`popstate`,w),{start(){return x(location.href,{push:!1})},navigate:S,tick(e){if(d)for(let t of d.ticks)try{t(e)}catch(e){console.error(`[router] tick`,e),d.ticks.delete(t)}},get current(){return d?{path:d.path,params:d.params,page:d.page,root:d.root}:null},destroy(){document.removeEventListener(`click`,C),window.removeEventListener(`popstate`,w),re()}}}var $e=[`enero`,`febrero`,`marzo`,`abril`,`mayo`,`junio`,`julio`,`agosto`,`septiembre`,`octubre`,`noviembre`,`diciembre`],et=[`ENE`,`FEB`,`MAR`,`ABR`,`MAY`,`JUN`,`JUL`,`AGO`,`SEP`,`OCT`,`NOV`,`DIC`],tt=e=>new Date(e+`T00:00:00`),nt=e=>tt(e.start).getMonth(),rt=e=>Math.round((tt(e.end)-tt(e.start))/864e5)+1,it=e=>R.indexOf(e)+1,at=e=>`MC-0`+it(e),ot=e=>/est[eé]tica/i.test(e.area),st=e=>e.seats?`${e.seats} médicos`+(e.online?` · ${e.online.seats} online`:``):`Cupo limitado`,ct=e=>e.speakers[0]+(e.speakers.length>1?` +`+(e.speakers.length-1):``),lt=(e=Date.now())=>[...R].sort((e,t)=>e.start.localeCompare(t.start)).find(t=>tt(t.start).getTime()+864e5>e)||null;function ut(e,t=Date.now()){let n=Math.max(0,tt(e).getTime()-t);return{done:n===0,d:Math.floor(n/864e5),h:Math.floor(n%864e5/36e5),m:Math.floor(n%36e5/6e4),s:Math.floor(n%6e4/1e3)}}var dt=e=>String(e).padStart(2,`0`);function ft(e,t=``){let n=ut(e.start);return`<div class="mc-cd ${t}" data-countdown="${e.start}" role="timer" aria-label="Faltan ${n.d} días para ${q(e.title)}">
    <div class="mc-cd__u"><b data-cd="d">${n.d}</b><span>días</span></div>
    <div class="mc-cd__u"><b data-cd="h">${dt(n.h)}</b><span>horas</span></div>
    <div class="mc-cd__u"><b data-cd="m">${dt(n.m)}</b><span>min</span></div>
    <div class="mc-cd__u mc-cd__u--s" aria-hidden="true"><b data-cd="s">${dt(n.s)}</b><span>seg</span></div>
  </div>`}function pt(e){let t=[...e.querySelectorAll(`[data-countdown]`)];if(!t.length)return()=>{};let n=()=>t.forEach(e=>{let t=ut(e.dataset.countdown);[`d`,`h`,`m`,`s`].forEach(n=>{let r=e.querySelector(`[data-cd="${n}"]`),i=n===`d`?String(t[n]):dt(t[n]);r&&r.textContent!==i&&(r.textContent=i)})});n();let r=setInterval(n,1e3);return()=>clearInterval(r)}function mt(e,{compare:t=!1,compact:n=!1}={}){let r=e.seats?Math.round((1-Math.min(e.seats,30)/34)*100):40,i=`/masterclasses/${e.id}`;return`<article class="card mc catalog-card${n?` catalog-card--compact`:``} reveal" data-id="${e.id}" data-area="${q(e.area)}">
    <a class="mc__media" href="${i}" data-route tabindex="-1" aria-hidden="true">
      <img src="${q(e.cover)}" alt="" loading="lazy" decoding="async" />
      <span class="mc__code mono">${at(e)}</span>
      <span class="mc__area mono">${q(e.area)}</span>
      <span class="mc__date">${q(e.shortDate)}</span>
    </a>
    <div class="mc__body">
      <h3 class="mc__title"><a href="${i}" data-route>${q(e.title)}</a></h3>
      <p class="mc__tag">${q(e.tagline)}</p>
      ${n?``:`<div class="mc__meta mono"><span>${q(e.mode)}</span><span>${q(st(e))}</span><span>${q(ct(e))}</span></div>
      <div class="seats" aria-hidden="true"><i style="width:${r}%"></i></div>`}
      <div class="mc__price"><s>${H(e.price)}</s><b>${H(e.earlyPrice)}</b><small>PREVENTA −15%</small></div>
      <div class="mc__actions">
        <a class="btn btn--primary btn--sm magnetic" href="${i}" data-route>Ver masterclass</a>
        ${t?`<label class="catalog-compare"><input type="checkbox" value="${e.id}" data-compare /><span>Comparar</span></label>`:``}
      </div>
    </div>
  </article>`}var ht=e=>e.toLowerCase().normalize(`NFD`).replace(/\p{Diacritic}/gu,``),gt=[{v:`all`,label:`Todas`},{v:`estetica`,label:`Estética`},{v:`regenerativa`,label:`Regenerativa`}],_t=[{v:`all`,label:`Todas`},{v:`presencial`,label:`Presencial`},{v:`online`,label:`Online`}],vt=()=>[...new Set(R.map(nt))].sort((e,t)=>e-t),yt=(e,t,n)=>`
  <div class="catalog-filter">
    <span class="catalog-filter__label mono" id="f-${e}">${t}</span>
    <div class="filters" role="group" aria-labelledby="f-${e}" data-fgroup="${e}">
      ${n.map((e,t)=>`<button type="button" aria-pressed="${t===0}" data-v="${e.v}">${q(e.label)}</button>`).join(``)}
    </div>
  </div>`;function bt(e,t){return!(t.area!==`all`&&!ht(e.area).includes(t.area)||t.mode===`online`&&!e.online||t.mode===`presencial`&&!/presencial/i.test(e.mode)||t.month!==`all`&&nt(e)!==+t.month)}function xt(e){let t=(t,n)=>`<tr><th scope="row" class="mono">${t}</th>${e.map(e=>`<td>${n(e)}</td>`).join(``)}</tr>`,n=Math.min(...e.map(e=>e.earlyPrice));return`
  <div class="catalog-table-wrap" tabindex="0" role="region" aria-label="Tabla comparativa">
    <table class="catalog-table">
      <caption class="mc-sr-only">Comparativa de ${e.length} masterclasses</caption>
      <thead><tr><td></td>${e.map(e=>`<th scope="col"><span class="mono">${at(e)} · ${q(e.area)}</span><a href="/masterclasses/${e.id}" data-route>${q(e.title)}</a></th>`).join(``)}</tr></thead>
      <tbody>
        ${t(`Fechas`,e=>q(e.dates))}
        ${t(`Duración`,e=>`${rt(e)} días`)}
        ${t(`Modalidad`,e=>q(e.mode))}
        ${t(`Cupo`,e=>q(st(e)))}
        ${t(`Precio de lista`,e=>H(e.price))}
        ${t(`Preventa −15%`,e=>`<b class="${e.earlyPrice===n?`is-best`:``}">${H(e.earlyPrice)}</b>`)}
        ${t(`Online`,e=>e.online?`${H(e.online.earlyPrice)} preventa<br><span class="muted tiny">lista ${H(e.online.price)}</span>`:`<span class="muted">Solo presencial</span>`)}
        ${t(`Práctica con paciente`,e=>ot(e)?`Uno a uno`:`<span class="muted">—</span>`)}
        ${t(`Imparte`,e=>e.speakers.map(q).join(`<br>`))}
        ${t(`Temas clave`,e=>`<ul>${e.learn.slice(0,3).map(e=>`<li>${q(e)}</li>`).join(``)}</ul>`)}
        ${t(``,e=>`<a class="btn btn--ghost btn--sm" href="/masterclasses/${e.id}" data-route>Ver detalle</a>`)}
      </tbody>
    </table>
  </div>`}var St={path:`/masterclasses`,title:`Masterclasses 2027 · Dr. to Dr. Academy`,description:`Catálogo de masterclasses 2027 en medicina estética y regenerativa: fechas, precios, modalidades y comparador. Sede INSIDERS, Guadalajara.`,scene:`prism`,chapter:`Masterclasses`,render(){let e=vt();return`
    <header class="page-head">
      <p class="eyebrow mono">— Calendario 2027 · Sede INSIDERS, Guadalajara</p>
      <h1 class="h1 split" tabindex="-1">Masterclasses <em>2027.</em></h1>
      <p class="lead">${R.length} experiencias intensivas con validez SEP, grupos reducidos y práctica uno a uno. Filtra, compara y elige la tuya.</p>
      <div class="early-offer"><strong>15%</strong><span>de descuento<small>por inscripción anticipada</small></span></div>
    </header>

    <section class="catalog" aria-labelledby="catTitle">
      <h2 class="mc-sr-only" id="catTitle">Catálogo de masterclasses</h2>
      <div class="catalog-toolbar reveal">
        ${yt(`area`,`Área`,gt)}
        ${yt(`mode`,`Modalidad`,_t)}
        ${yt(`month`,`Mes`,[{v:`all`,label:`Todos`},...e.map(e=>({v:String(e),label:$e[e][0].toUpperCase()+$e[e].slice(1)}))])}
      </div>
      <p class="catalog-count mono" aria-live="polite" data-count>${R.length} masterclasses</p>
      <div class="mcs__rail catalog-grid" data-grid>
        ${R.map(e=>mt(e,{compare:!0})).join(``)}
      </div>
      <div class="catalog-empty card" data-empty hidden>
        <p>Ninguna masterclass coincide con esos filtros.</p>
        <div class="catalog-empty__actions">
          <button type="button" class="btn btn--ghost btn--sm" data-reset>Quitar filtros</button>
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
          <p class="muted">${q(U.early)}</p>
        </div>
        <ol class="catalog-pay__list">
          ${U.options.map((e,t)=>`<li><span class="mono">0${t+1}</span><p>${q(e)}</p></li>`).join(``)}
        </ol>
        <dl class="catalog-pay__facts">
          <div><dt class="mono">Métodos</dt><dd>${q(U.methods)}</dd></div>
          <div><dt class="mono">Factura</dt><dd>${q(U.invoice)}</dd></div>
          <div><dt class="mono">Dudas</dt><dd>${q(I.hours)}</dd></div>
        </dl>
        <div class="catalog-pay__ctas">
          <a class="btn btn--primary magnetic" href="/inscripcion" data-route>Iniciar inscripción</a>
        </div>
      </div>
    </section>`},mount(e){let{root:t}=e,n=[],r=(e,t,r,i)=>{e.addEventListener(t,r,i),n.push(()=>e.removeEventListener(t,r,i))},i={area:`all`,mode:`all`,month:`all`},a=[...t.querySelectorAll(`.catalog-card`)],o=t.querySelector(`[data-count]`),s=t.querySelector(`[data-empty]`),c=()=>{let t=0;a.forEach(e=>{let n=bt(R.find(t=>t.id===e.dataset.id),i);e.classList.toggle(`is-hidden`,!n),n&&(t++,e.style.opacity=1,e.style.transform=``)}),o.textContent=t===1?`1 masterclass`:`${t} masterclasses`,s.hidden=t>0,e.ScrollTrigger?.refresh()},l=(e,t)=>{e.querySelectorAll(`button`).forEach(e=>{let n=e.dataset.v===t;e.setAttribute(`aria-pressed`,String(n))})};t.querySelectorAll(`[data-fgroup]`).forEach(e=>r(e,`click`,t=>{let n=t.target.closest(`button`);n&&(i[e.dataset.fgroup]=n.dataset.v,l(e,n.dataset.v),c())})),r(t.querySelector(`[data-reset]`),`click`,()=>{Object.keys(i).forEach(e=>i[e]=`all`),t.querySelectorAll(`[data-fgroup]`).forEach(e=>l(e,`all`)),c()});let u=[],d=document.createElement(`div`);d.className=`catalog-tray`,d.setAttribute(`role`,`region`),d.setAttribute(`aria-label`,`Masterclasses seleccionadas para comparar`),d.hidden=!0,document.body.appendChild(d),n.push(()=>d.remove());let f=t.querySelector(`[data-compare-sec]`),p=t.querySelector(`[data-compare-out]`),m=t.querySelector(`[data-compare-actions]`),h=[...t.querySelectorAll(`[data-compare]`)],g=()=>{d.hidden=u.length===0;let e=u.map(e=>R.find(t=>t.id===e));d.innerHTML=`
        <div class="catalog-tray__items">
          <span class="mono catalog-tray__n">${u.length}/4</span>
          ${e.map(e=>`<span class="catalog-tray__chip"><img src="${q(e.card||e.cover)}" alt="" />${q(e.title)}<button type="button" aria-label="Quitar ${q(e.title)}" data-untray="${e.id}">✕</button></span>`).join(``)}
          ${u.length<2?`<span class="tiny muted">Elige al menos 2</span>`:``}
        </div>
        <button type="button" class="btn btn--primary btn--sm" data-do-compare ${u.length<2?`disabled aria-disabled="true"`:``}>Comparar</button>`,h.forEach(e=>{e.checked=u.includes(e.value),e.disabled=!e.checked&&u.length>=4}),document.body.classList.toggle(`has-catalog-tray`,!d.hidden)};n.push(()=>document.body.classList.remove(`has-catalog-tray`));let _=()=>{if(u.length<2)return;let n=u.map(e=>R.find(t=>t.id===e));p.innerHTML=xt(n),m.innerHTML=`
        <button type="button" class="btn btn--ghost btn--sm" data-clear-compare>Limpiar</button>`,f.hidden=!1,e.ScrollTrigger?.refresh(),f.scrollIntoView({behavior:e.reduced?`auto`:`smooth`,block:`start`}),t.querySelector(`#cmpTitle`).focus({preventScroll:!0})};return r(t,`change`,e=>{let t=e.target.closest(`[data-compare]`);if(!t)return;let n=u.indexOf(t.value);t.checked&&n<0&&u.length<4&&u.push(t.value),!t.checked&&n>=0&&u.splice(n,1),g()}),r(d,`click`,e=>{let t=e.target.closest(`[data-untray]`);t?(u.splice(u.indexOf(t.dataset.untray),1),g()):e.target.closest(`[data-do-compare]`)&&_()}),r(t,`click`,t=>{t.target.closest(`[data-clear-compare]`)&&(u.length=0,g(),f.hidden=!0,p.innerHTML=``,e.ScrollTrigger?.refresh())}),()=>n.forEach(e=>e())}},Ct=`No enseñamos técnicas. Formamos criterio. La ciencia y la anatomía se convierten en valor real para tu práctica, tu crecimiento y el bienestar de tus pacientes. Una comunidad de élite que comparte experiencias, resuelve dudas y crece unida.`,wt=new Set([`criterio.`,`comunidad`,`élite`,`valor`,`real`]),Tt,Et=()=>Tt||=[N({width:1.4,stroke:`#9cc2ff`,opts:{tri:0,side:16,samples:10}}),N({width:1.4,stroke:`#9cc2ff`,opts:{tri:16,side:0,samples:10}}),N({width:1.4,stroke:`#9cc2ff`,opts:{tri:8,side:8,samples:10}})],Dt=[{href:`/masterclasses`,k:`Catálogo 2027`,t:`Masterclasses`,d:`Filtra, compara y calcula tu inversión.`,img:`/images/masterclass-cover.webp`},{href:`/universo`,k:`Mundo 3D`,t:`Universo`,d:`Recorre la academia como una constelación interactiva.`,img:`/images/galaxy-bg.webp`},{href:`/comunidad`,k:`México y Latinoamérica`,t:`Comunidad`,d:`Alumnos, eventos y testimonios de colegas.`,img:`/images/nosotros-comunidad.webp`},{href:`/ciencia`,k:`Blog`,t:`Ciencia`,d:`Evidencia aplicada, explicada y lista para repasar.`,img:`/images/blog-polinucleotidos.webp`},{href:`/academia`,k:`Fundadora y método`,t:`Academia`,d:`Dra. Alex Castro, la sede INSIDERS y nuestro estándar.`,img:`/images/bio-dra-alex-2.webp`}],Ot={path:`/`,title:`Dr. to Dr. Academy · Medicina estética, regenerativa y funcional`,description:`Academia de élite por y para doctores. Masterclasses 2027 con validez SEP, práctica uno a uno en grupos reducidos.`,scene:`homeLogo`,chapter:`Inicio`,render(){let e=lt()||R[0],t=Et(),n=new Date(e.start+`T00:00:00`);return`
    <section class="hero home-hero" aria-labelledby="homeTitle">
      <div class="home-hero__symbol" aria-hidden="true">${N({width:1.2,opts:{radial:!0,side:38,tri:32,samples:12}})}</div>
      <div class="hero__badge reveal">
        <span class="dot"></span>
        <span class="mono">Próxima · ${q(e.title)} · ${q(e.shortDate)} ${n.getFullYear()}</span>
      </div>
      <h1 class="hero__title" id="homeTitle" tabindex="-1">
        <span class="line"><span>La medicina del futuro</span></span>
        <span class="line"><span>se aprende <em>entre colegas.</em></span></span>
      </h1>
      <p class="hero__lead reveal">Domina las técnicas más avanzadas en medicina estética, regenerativa y funcional. Una academia por y para doctores, con validez SEP y práctica uno a uno.</p>
      <div class="early-offer"><strong>15%</strong><span>de descuento<small>por inscripción anticipada</small></span></div>
      <div class="hero__ctas reveal">
        <a class="btn btn--primary magnetic" href="/masterclasses" data-route>Explorar masterclasses 2027</a>
        <a class="btn btn--ghost magnetic" href="/calendario" data-route>Ver calendario</a>
      </div>
      <div class="hero__scroll mono" aria-hidden="true">SCROLL <span>↓</span></div>
    </section>

    <section class="proof home-proof" aria-label="Datos clave">
      <div class="proof__grid">${Se.map(e=>`<div class="stat reveal"><b>${q(e.value)}</b><span>${q(e.label)}</span></div>`).join(``)}</div>
    </section>

    <section class="manifesto home-manifesto" aria-label="Manifiesto">
      <div class="manifesto__sticky">
        <p class="eyebrow mono">— Más que una academia</p>
        <p class="manifesto__text">${Ct.split(/\s+/).map(e=>`<span class="mw${wt.has(e)?` is-em`:``}">${q(e)}</span>`).join(` `)}</p>
      </div>
    </section>

    <section class="pillars home-pillars" aria-labelledby="homePillars">
      <header class="sec-head">
        <p class="eyebrow mono">— Tres disciplinas, un estándar</p>
        <h2 class="h2 split" id="homePillars">Medicina con <em>propósito.</em></h2>
      </header>
      <div class="pillars__grid">
        ${Ce.map((e,n)=>`<article class="card pillar reveal">
          <img class="pillar__photo" src="${q(e.image)}" alt="" loading="lazy" decoding="async" />
          ${t[n]}<span class="pillar__n">${q(e.n)}</span><h3>${q(e.title)}</h3><p>${q(e.text)}</p></article>`).join(``)}
      </div>
    </section>

    <section class="home-next" aria-labelledby="homeNext">
      <header class="sec-head sec-head--row">
        <div>
          <p class="eyebrow mono">— Próxima masterclass</p>
          <h2 class="h2 split" id="homeNext">Empieza <em>en ${$e[n.getMonth()]}.</em></h2>
        </div>
        <a class="link mono" href="/calendario" data-route>Calendario 2027 →</a>
      </header>
      <article class="home-next__card card reveal">
        <a class="home-next__media" href="/masterclasses/${e.id}" data-route tabindex="-1" aria-hidden="true">
          <img src="${q(e.cover)}" alt="" loading="lazy" decoding="async" />
          <span class="mc__date">${q(e.shortDate)}</span>
        </a>
        <div class="home-next__body">
          <span class="mono home-next__k">${at(e)} · ${q(e.area)} · ${q(e.mode)}</span>
          <h3><a href="/masterclasses/${e.id}" data-route>${q(e.title)}</a></h3>
          <p class="muted">${q(e.tagline)}. ${q(e.dates)} · ${q(st(e))}.</p>
          ${ft(e,`home-cd`)}
          <div class="mc__price"><s>${H(e.price)}</s><b>${H(e.earlyPrice)}</b><small>PREVENTA −15%</small></div>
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
        ${Dt.map((e,t)=>`<li class="reveal">
          <a class="home-tile card${t===0?` home-tile--xl`:``}" href="${e.href}" data-route>
            <img src="${e.img}" alt="" loading="lazy" decoding="async" />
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
        ${B.slice(0,2).map(e=>`<figure class="card voice reveal">
          <img src="${q(e.photo)}" alt="" loading="lazy" decoding="async" />
          <div class="voice__body"><span class="stars" role="img" aria-label="5 de 5">★★★★★</span><blockquote><p>“${q(e.quote)}”</p></blockquote><figcaption><b>${q(e.name)}</b><span>${q(e.place)}</span></figcaption></div>
        </figure>`).join(``)}
      </div>
      <p class="home-voices__more"><a class="link mono" href="/comunidad" data-route>Más historias de la comunidad →</a></p>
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
    </section>`},mount(e){let{root:t,gsap:n,ScrollTrigger:r,reduced:i}=e,a=[];if(!i&&n){let e=t.querySelectorAll(`.hero__title .line > span`),r=null,i=()=>{r=n.fromTo(e,{yPercent:110},{yPercent:0,duration:1.3,stagger:.12,ease:`expo.out`,delay:.15})};window.__appReady?i():(n.set(e,{yPercent:110}),window.addEventListener(`app:ready`,i,{once:!0}),a.push(()=>window.removeEventListener(`app:ready`,i))),a.push(()=>r?.kill())}let o=[...t.querySelectorAll(`.home-manifesto .mw`)];if(i||!r)o.forEach(e=>e.classList.add(`is-lit`));else{let e=r.create({trigger:t.querySelector(`.home-manifesto`),start:`top top`,end:`bottom bottom`,scrub:!0,onUpdate:e=>{let t=Math.round(e.progress*1.15*o.length);o.forEach((e,n)=>e.classList.toggle(`is-lit`,n<t))}});a.push(()=>e.kill())}return a.push(pt(t)),()=>a.forEach(e=>e&&e())}},kt=[{v:`1`,label:`Contado`},{v:`3`,label:`3 MSI`},{v:`6`,label:`6 MSI`},{v:`ap`,label:`Apartado 30%`}];function At(e,t){let n=t.mod===`online`&&!!e.online,r=n?e.online:e,i=t.tier===`early`?r.earlyPrice:r.price,a=r.price-r.earlyPrice;if(t.plan===`ap`){if(n)return{available:!1,total:i,headline:`No disponible en online`,detail:`La modalidad online se paga de contado o a MSI.`,schedule:[]};let e=Math.round(i*.3),t=Math.round(i*.35);return{available:!0,total:i,headline:`${H(e)} para apartar`,detail:`+ 2 pagos de ${H(t)} · liquidar 30 días antes`,schedule:[{label:`Apartado (30%)`,amount:e},{label:`Segundo pago (35%)`,amount:t},{label:`Tercer pago (35%), a más tardar 30 días antes`,amount:t}]}}if(t.plan===`1`)return{available:!0,total:i,headline:H(i),detail:`Un solo pago · ${t.tier===`early`?`ahorras `+H(a):`precio de lista`}`,schedule:[{label:`Pago único`,amount:i}]};let o=+t.plan,s=Math.round(i/o);return{available:!0,total:i,headline:`${H(s)} / mes`,detail:`${o} meses sin intereses · total ${H(i)} · excepto AMEX`,schedule:Array.from({length:o},(e,t)=>({label:`Mensualidad ${t+1}`,amount:s}))}}var jt=(e,t,n,r)=>`
  <div class="calc__opts" role="group" aria-label="${t}" data-group="${e}">
    ${n.map(e=>`<button type="button" aria-pressed="${e.v===r}" data-v="${e.v}">${e.label}</button>`).join(``)}
  </div>`;function Mt(e){return`
  <div class="calc mcd-calc" data-calc="${e.id}">
    <p class="mono" style="color:var(--ice);margin:0">Calcula tu inversión</p>
    ${e.online?jt(`mod`,`Modalidad`,[{v:`presencial`,label:`Presencial`},{v:`online`,label:`Online`}],`presencial`):``}
    ${jt(`tier`,`Precio`,[{v:`early`,label:`Preventa −15%`},{v:`list`,label:`Precio de lista`}],`early`)}
    ${jt(`plan`,`Forma de pago`,kt,`1`)}
    <div class="calc__out" data-calc-out aria-live="polite"></div>
    <p class="tiny muted mcd-calc__note">Cálculo de referencia con los precios publicados. ${U.methods}</p>
  </div>`}function Nt(e,t){let n=e.querySelector(`[data-calc="${t.id}"]`)||e.querySelector(`[data-calc]`);if(!n)return()=>{};let r=n.querySelector(`[data-calc-out]`),i={mod:`presencial`,tier:`early`,plan:`1`},a=()=>{let e=At(t,i);r.innerHTML=`${e.headline}<small>${e.detail}</small>`},o=e=>{let t=e.target.closest(`.calc__opts button`);if(!t)return;let n=t.closest(`.calc__opts`);n.querySelectorAll(`button`).forEach(e=>e.setAttribute(`aria-pressed`,String(e===t))),i[n.dataset.group]=t.dataset.v,a()};return n.addEventListener(`click`,o),a(),()=>n.removeEventListener(`click`,o)}var Pt=e=>R.find(t=>t.id===e);function Ft(e){let t=[{k:`Certificación`,t:`Validez oficial ante la SEP`,d:`Todas las masterclasses cuentan con validez oficial.`}];return ot(e)&&t.push({k:`Práctica`,t:`Uno a uno con paciente`,d:`Enfoque práctico con paciente y supervisión directa, en grupo reducido.`}),e.seats&&t.push({k:`Grupo`,t:`Grupo reducido · ${e.seats} médicos`,d:e.online?`Presencial: ${e.seats} lugares. Online en vivo: ${e.online.seats} lugares.`:`Cupo limitado para una atención personalizada.`}),t.push({k:`Sede`,t:`INSIDERS · Guadalajara`,d:I.address}),e.online&&t.push({k:`Online`,t:`También en vivo online`,d:`Precio online: ${H(e.online.earlyPrice)} en preventa (lista ${H(e.online.price)}).`}),t.push({k:`Pagos`,t:`3 y 6 meses sin intereses`,d:`Con todas las tarjetas de crédito, excepto American Express.`}),t}function It(e){return ve.filter(t=>!t.q.toLowerCase().includes(`practicar`)||ot(e))}function Lt(e){let t=Ve(e);return t?`<li class="mcd-speaker card reveal">
    <a href="/claustro/${q(t.id)}" data-route class="mcd-speaker__link">
      <img src="${q(t.photo)}" alt="" loading="lazy" decoding="async" />
      <div><b>${q(t.name)}</b><span class="muted tiny">${q(t.role)}</span><span class="link tiny">Ver perfil →</span></div>
    </a>
  </li>`:`<li class="mcd-speaker card reveal"><div class="mcd-speaker__ph" aria-hidden="true">✦</div><div><b>${q(e)}</b><span class="muted tiny">Speaker invitado</span></div></li>`}var Rt={path:`/masterclasses/:id`,title:e=>{let t=Pt(e.id);return t?`${t.title} · Masterclass 2027 · Dr. to Dr. Academy`:`Masterclass no encontrada · Dr. to Dr. Academy`},description:e=>{let t=Pt(e.id);return t?`${t.tagline}. ${t.dates}, ${t.mode}. ${t.summary}`.slice(0,300):`Masterclass no encontrada.`},scene:`prism`,chapter:`Masterclasses`,render(e){let t=Pt(e.id);if(!t)return null;let n=R.filter(e=>e.id!==t.id);n.find(e=>e.area===t.area)||n[0];let r=`/inscripcion?mc=${encodeURIComponent(t.id)}`,i=Ne(`Hola, quiero información de ${t.title} (${t.dates}).`),a=rt(t);return`
    <article class="mcd">
      <nav class="mcd-crumbs mono" aria-label="Ruta de navegación">
        <ol><li><a href="/" data-route>Inicio</a></li><li><a href="/masterclasses" data-route>Masterclasses</a></li><li aria-current="page">${q(t.title)}</li></ol>
      </nav>

      <header class="mcd-hero">
        <div class="mcd-hero__media" aria-hidden="true"><img src="${q(t.cover)}" alt="" fetchpriority="high" /></div>
        <div class="mcd-hero__inner">
          <p class="eyebrow mono">${at(t)} · ${q(t.area)} · ${q(t.mode)}</p>
          <h1 class="h1 mcd-hero__title" tabindex="-1">${q(t.title)}</h1>
          <p class="mcd-hero__tag">${q(t.tagline)}.</p>
          <div class="mcd-hero__row">
            <p class="mcd-hero__date"><span>${q(t.shortDate)}</span><small class="mono">2027 · ${a} días · Guadalajara</small></p>
            <div class="mcd-hero__ctas">
              <a class="btn btn--primary magnetic" href="${r}" data-route>Inscríbete</a>
              ${t.trailer?`<a class="btn btn--ghost" href="${q(t.trailer)}" target="_blank" rel="noopener">▶ Ver trailer</a>`:``}
            </div>
          </div>
        </div>
      </header>

      <div class="mcd-layout">
        <div class="mcd-main">
          <section class="mcd-sec" aria-labelledby="mcdSum">
            <p class="eyebrow mono" id="mcdSum">— Resumen</p>
            <p class="mcd-summary reveal">${q(t.summary)}</p>
            <dl class="facts mcd-facts reveal">
              <div><dt class="mono">Fechas</dt><dd>${q(t.dates)}</dd></div>
              <div><dt class="mono">Modalidad</dt><dd>${q(t.mode)}</dd></div>
              <div><dt class="mono">Sede</dt><dd>${q(I.venue)}</dd></div>
              <div><dt class="mono">Cupo</dt><dd>${q(st(t))}</dd></div>
            </dl>
          </section>

          <section class="mcd-sec" aria-labelledby="mcdLearn">
            <p class="eyebrow mono">— Programa</p>
            <h2 class="h2 mcd-h2" id="mcdLearn">Lo que <em>aprenderás.</em></h2>
            <ol class="mcd-learn">
              ${t.learn.map((e,t)=>`<li class="reveal"><span class="mono">${String(t+1).padStart(2,`0`)}</span><p>${q(e)}</p></li>`).join(``)}
            </ol>
          </section>

          <section class="mcd-sec" aria-labelledby="mcdInc">
            <p class="eyebrow mono">— Qué incluye</p>
            <h2 class="h2 mcd-h2" id="mcdInc">Todo lo que <em>necesitas.</em></h2>
            <ul class="mcd-inc">
              ${Ft(t).map(e=>`<li class="card reveal"><span class="mono">${q(e.k)}</span><b>${q(e.t)}</b><p>${q(e.d)}</p></li>`).join(``)}
            </ul>
          </section>

          <section class="mcd-sec" aria-labelledby="mcdSp">
            <p class="eyebrow mono">— Imparten</p>
            <h2 class="h2 mcd-h2" id="mcdSp">Aprende <em>de quien lo hace.</em></h2>
            <ul class="mcd-speakers">${t.speakers.map(Lt).join(``)}</ul>
          </section>

          <section class="mcd-sec" aria-labelledby="mcdInv">
            <p class="eyebrow mono">— Inversión</p>
            <h2 class="h2 mcd-h2" id="mcdInv">Calcula <em>tu plan.</em></h2>
            <div class="mcd-inv">
              <div class="mcd-inv__prices reveal">
                <div><span class="mono">Preventa −15%</span><b>${H(t.earlyPrice)}</b></div>
                <div><span class="mono">Precio de lista</span><s>${H(t.price)}</s></div>
                ${t.online?`<div><span class="mono">Online · preventa</span><b>${H(t.online.earlyPrice)}</b></div>`:``}
                <p class="tiny muted">${q(U.methods)} ${q(U.invoice)}</p>
              </div>
              <div class="reveal">${Mt(t)}</div>
            </div>
          </section>

          <section class="mcd-sec" aria-labelledby="mcdDates">
            <p class="eyebrow mono">— Fechas</p>
            <h2 class="h2 mcd-h2" id="mcdDates">Aparta <em>tu agenda.</em></h2>
            <div class="mcd-dates card reveal">
              <div class="mcd-dates__main">
                <b class="mcd-dates__big">${q(t.dates)}</b>
                <span class="muted">${a} días intensivos · ${q(I.venue)}</span>
                ${ft(t,`mcd-cd`)}
              </div>
              <div class="mcd-dates__actions">
                <a class="btn btn--ghost btn--sm" data-cal="google" href="#" target="_blank" rel="noopener">Google Calendar</a>
                <a class="btn btn--ghost btn--sm" data-cal="ics" href="#" download="${q(t.id)}.ics">Descargar .ics</a>
                <a class="link mono" href="/calendario" data-route>Ver calendario 2027 →</a>
              </div>
            </div>
            ${t.trailer?`<a class="mcd-trailer card reveal" href="${q(t.trailer)}" target="_blank" rel="noopener">
              <img src="${q(t.card||t.cover)}" alt="" loading="lazy" decoding="async" />
              <span class="mcd-trailer__play" aria-hidden="true">▶</span>
              <span class="mcd-trailer__txt"><span class="mono">Trailer · Vimeo</span><b>Mira cómo se vive ${q(t.title)}</b></span>
            </a>`:``}
          </section>

          <section class="mcd-sec" aria-labelledby="mcdFaq">
            <p class="eyebrow mono">— Preguntas frecuentes</p>
            <h2 class="h2 mcd-h2" id="mcdFaq">Antes de <em>inscribirte.</em></h2>
            <div class="faq__list mcd-faq">
              ${It(t).map(e=>`<details class="faq__item"><summary>${q(e.q)}<i aria-hidden="true"></i></summary><p>${q(e.a)}</p></details>`).join(``)}
            </div>
            <p class="faq__more mcd-faq__more">¿Otra duda? <a class="link" href="/faq" data-route>Ver todas las preguntas</a></p>
          </section>
        </div>

        <aside class="mcd-aside" aria-label="Inscripción">
          <div class="mcd-aside__card card">
            <span class="mono mcd-aside__k">Preventa −15%</span>
            <b class="mcd-aside__price">${H(t.earlyPrice)}</b>
            <span class="muted tiny">Lista <s>${H(t.price)}</s>${t.online?` · Online desde ${H(t.online.earlyPrice)}`:``}</span>
            <ul class="mcd-aside__facts tiny">
              <li>${q(t.dates)}</li>
              <li>${q(st(t))}</li>
              <li>Validez oficial SEP</li>
            </ul>
            <a class="btn btn--primary magnetic" href="${r}" data-route>Inscríbete</a>
            <a class="btn btn--ghost btn--sm" href="${q(t.url)}" target="_blank" rel="noopener">Inscripción oficial ↗</a>
            <a class="btn btn--ghost btn--sm" href="${q(i)}" target="_blank" rel="noopener">WhatsApp</a>
            <p class="tiny muted">${q(we.audience)}</p>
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
        <div class="mcd-related__grid">${n.map(e=>mt(e,{compact:!0})).join(``)}</div>
      </section>

      <div class="mcd-sticky" data-sticky role="region" aria-label="Inscripción rápida">
        <div class="mcd-sticky__price"><span class="mono">Preventa</span><b>${H(t.earlyPrice)}</b></div>
        <a class="btn btn--ghost btn--sm" href="${q(i)}" target="_blank" rel="noopener" aria-label="WhatsApp">WhatsApp</a>
        <a class="btn btn--primary btn--sm" href="${r}" data-route>Inscríbete</a>
      </div>
    </article>`},mount(e){let{root:t,params:n}=e,r=Pt(n.id);if(!r)return;let i=[],a=Ie(r);t.querySelector(`[data-cal="google"]`)?.setAttribute(`href`,a.google);let o=t.querySelector(`[data-cal="ics"]`);o&&(o.href=a.icsUrl,o.download=a.filename),i.push(()=>URL.revokeObjectURL(a.icsUrl)),i.push(Nt(t,r)),i.push(pt(t));let s=t.querySelector(`[data-sticky]`);if(s){document.body.appendChild(s),document.body.classList.add(`has-mcd-sticky`);let e=t.querySelector(`.mcd-hero`),n;`IntersectionObserver`in window&&e?(n=new IntersectionObserver(([e])=>s.classList.toggle(`is-on`,!e.isIntersecting),{threshold:0}),n.observe(e)):s.classList.add(`is-on`),i.push(()=>{n?.disconnect(),s.remove(),document.body.classList.remove(`has-mcd-sticky`)})}if(!e.reduced&&e.gsap&&e.ScrollTrigger){let n=t.querySelector(`.mcd-hero__media img`);if(n){let r=e.gsap.fromTo(n,{yPercent:0,scale:1.08},{yPercent:12,scale:1.02,ease:`none`,scrollTrigger:{trigger:t.querySelector(`.mcd-hero`),start:`top top`,end:`bottom top`,scrub:!0}});i.push(()=>{r.scrollTrigger?.kill(),r.kill()})}}return()=>i.forEach(e=>e&&e())}},zt=2027,Bt=()=>[...R].sort((e,t)=>e.start.localeCompare(t.start)),Vt=e=>{let t=new Date(e+`T00:00:00`);return Math.round((t-new Date(zt,0,1))/864e5)},Ht=()=>Math.round((new Date(2028,0,1)-new Date(zt,0,1))/864e5);function Ut(e){let t=e=>e.replace(/-/g,``),n=new Date().toISOString().replace(/[-:]/g,``).slice(0,15)+`Z`,r=[`BEGIN:VCALENDAR`,`VERSION:2.0`,`PRODID:-//Dr to Dr Academy//Calendario//ES`,`CALSCALE:GREGORIAN`,`X-WR-CALNAME:Dr. to Dr. Academy 2027`];return e.forEach(e=>{let i=new Date(e.end+`T12:00:00`);i.setDate(i.getDate()+1);let a=i.toISOString().slice(0,10).replace(/-/g,``);r.push(`BEGIN:VEVENT`,`UID:${e.id}-2027@drtodracademy.com`,`DTSTAMP:${n}`,`DTSTART;VALUE=DATE:${t(e.start)}`,`DTEND;VALUE=DATE:${a}`,`SUMMARY:${e.title} · Dr. to Dr. Academy`,`LOCATION:${I.address.replace(/,/g,`\\,`)}`,`DESCRIPTION:${e.tagline}. Más información: ${e.url}`,`URL:${e.url}`,`BEGIN:VALARM`,`TRIGGER:-P7D`,`ACTION:DISPLAY`,`DESCRIPTION:Faltan 7 días`,`END:VALARM`,`BEGIN:VALARM`,`TRIGGER:-P1D`,`ACTION:DISPLAY`,`DESCRIPTION:Mañana comienza tu masterclass`,`END:VALARM`,`END:VEVENT`)}),r.push(`END:VCALENDAR`),{icsUrl:URL.createObjectURL(new Blob([r.join(`\r
`)],{type:`text/calendar`})),filename:`dr-to-dr-academy-2027.ics`}}var Wt={path:`/calendario`,title:`Calendario 2027 · Dr. to Dr. Academy`,description:`Todas las fechas 2027 de las masterclasses de Dr. to Dr. Academy en una línea de tiempo. Guarda cada fecha o descarga el calendario completo.`,scene:`orbit`,chapter:`Calendario`,render(){let e=Bt(),t=lt(),n=Ht(),r=$e.map((t,n)=>e.filter(e=>nt(e)===n));return`
    <header class="page-head">
      <p class="eyebrow mono">— Agenda ${zt} · Guadalajara</p>
      <h1 class="h1 split" tabindex="-1">Tu año, <em>planeado.</em></h1>
      <p class="lead">${e.length} masterclasses entre ${$e[nt(e[0])]} y ${$e[nt(e[e.length-1])]}. Guarda cada fecha con recordatorios a 7 días y a 1 día, o descárgalas todas de una vez.</p>
      <div class="cal-head__ctas">
        <a class="btn btn--primary magnetic" data-ics-all href="#" download="dr-to-dr-academy-${zt}.ics">Descargar todas las fechas (.ics)</a>
      </div>
    </header>

    ${t?`<section class="cal-next" aria-labelledby="calNext">
      <div class="cal-next__card card reveal">
        <img class="cal-next__bg" src="${q(t.cover)}" alt="" loading="lazy" decoding="async" />
        <div class="cal-next__body">
          <p class="mono cal-next__k"><span class="dot"></span> Próxima masterclass</p>
          <h2 class="cal-next__title" id="calNext"><a href="/masterclasses/${t.id}" data-route>${q(t.title)}</a></h2>
          <p class="muted">${q(t.dates)} · ${q(t.mode)}</p>
          ${ft(t,`cal-cd`)}
        </div>
      </div>
    </section>`:``}

    <section class="cal-line-sec" aria-labelledby="calLine">
      <header class="sec-head">
        <p class="eyebrow mono">— Línea de tiempo</p>
        <h2 class="h2" id="calLine">Doce meses, <em>${e.length} encuentros.</em></h2>
      </header>
      <div class="cal-scroll reveal" tabindex="0" role="region" aria-label="Línea de tiempo ${zt}, desplázate horizontalmente">
        <div class="cal-line">
          <ol class="cal-months" aria-hidden="true">
            ${et.map((e,t)=>`<li class="${r[t].length?`has-ev`:``}"><span class="mono">${e}</span></li>`).join(``)}
          </ol>
          <div class="cal-track" aria-hidden="true"><i class="cal-track__now" data-now hidden></i></div>
          <ol class="cal-events">
            ${e.map((e,t)=>{let r=Vt(e.start)/n*100,i=Math.max(rt(e)/n*100,.8);return`<li class="cal-ev cal-ev--${t%2?`b`:`a`}" style="--l:${r.toFixed(3)}%;--w:${i.toFixed(3)}%">
                <a href="/masterclasses/${e.id}" data-route aria-label="${q(e.title)}, ${q(e.dates)}">
                  <span class="cal-ev__bar" aria-hidden="true"></span>
                  <span class="cal-ev__label"><span class="mono">${q(e.shortDate)}</span><b>${q(e.title)}</b></span>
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
            <span class="mono">${$e[nt(e)]} ${zt}</span>
            <b>${q(e.shortDate.split(` `)[0])}</b>
            <span class="mono">${rt(e)} días</span>
          </div>
          <div class="cal-item__img" aria-hidden="true"><img src="${q(e.card||e.cover)}" alt="" loading="lazy" decoding="async" /></div>
          <div class="cal-item__body">
            <span class="mono cal-item__k">${at(e)} · ${q(e.area)}</span>
            <h3><a href="/masterclasses/${e.id}" data-route>${q(e.title)}</a></h3>
            <p class="muted">${q(e.dates)} · ${q(e.mode)} · ${q(st(e))}</p>
            <p class="cal-item__price"><b>${H(e.earlyPrice)}</b> <span class="muted tiny">preventa · lista ${H(e.price)}</span></p>
            <div class="cal-item__actions">
              <a class="btn btn--ghost btn--sm" data-g="${e.id}" href="#" target="_blank" rel="noopener">Google Calendar</a>
              <a class="btn btn--ghost btn--sm" data-ics="${e.id}" href="#" download="${e.id}.ics">Guardar fecha (.ics)</a>
              <a class="btn btn--primary btn--sm" href="/inscripcion?mc=${e.id}" data-route>Inscribirme</a>
            </div>
          </div>
        </li>`).join(``)}
      </ol>
      <p class="tiny muted cal-note">Sede: ${q(I.venue)}. Los archivos .ics funcionan con Apple Calendar, Google Calendar y Outlook.</p>
    </section>`},mount(e){let{root:t}=e,n=[],r=[],i=Bt(),a=typeof Le==`function`?Le(i):Ut(i),o=t.querySelector(`[data-ics-all]`);o&&a&&(o.href=a.icsUrl||a.url,o.download=a.filename||`dr-to-dr-academy-${zt}.ics`,(a.icsUrl||a.url||``).startsWith(`blob:`)&&r.push(a.icsUrl||a.url)),i.forEach(e=>{let n=Ie(e);r.push(n.icsUrl);let i=t.querySelector(`[data-g="${e.id}"]`),a=t.querySelector(`[data-ics="${e.id}"]`);i&&(i.href=n.google),a&&(a.href=n.icsUrl,a.download=n.filename)}),n.push(()=>r.forEach(e=>URL.revokeObjectURL(e)));let s=new Date;if(s.getFullYear()===zt){let e=t.querySelector(`[data-now]`);e&&(e.hidden=!1,e.style.left=(Vt(s.toISOString().slice(0,10))/Ht()*100).toFixed(2)+`%`)}if(n.push(pt(t)),!e.reduced&&e.gsap){let r=t.querySelectorAll(`.cal-ev__bar`),i=e.gsap.fromTo(r,{scaleX:0},{scaleX:1,duration:1.2,stagger:.12,ease:`expo.out`,scrollTrigger:{trigger:t.querySelector(`.cal-line`),start:`top 85%`}});n.push(()=>{i.scrollTrigger?.kill(),i.kill()})}return()=>n.forEach(e=>e&&e())}},J=[{id:`mc`,label:`Masterclass`,title:`¿Qué masterclass te interesa?`},{id:`mod`,label:`Modalidad`,title:`¿Cómo quieres vivirla?`},{id:`tier`,label:`Precio`,title:`¿Qué precio quieres consultar?`},{id:`plan`,label:`Pago`,title:`¿Cómo prefieres pagar?`},{id:`data`,label:`Tus datos`,title:`Cuéntanos de ti`},{id:`sum`,label:`Resumen`,title:`Revisa y envía`}],Gt=[`Medicina general`,`Medicina estética`,`Dermatología`,`Cirugía plástica`,`Odontología`,`Otra especialidad médica`],Kt={1:`Pago de contado`,3:`3 meses sin intereses`,6:`6 meses sin intereses`,ap:`Apartado 30% + 2 pagos de 35%`},qt=e=>R.find(t=>t.id===e);function Jt(e,t,n,r,i,a=``){return`<label class="enr-opt card${n?` is-on`:``}">
    <input type="radio" name="${e}" value="${q(t)}" ${n?`checked`:``} />
    ${a}
    <span class="enr-opt__txt"><b>${r}</b>${i?`<span>${i}</span>`:``}</span>
    <span class="enr-opt__tick" aria-hidden="true"></span>
  </label>`}var Yt={path:`/inscripcion`,title:`Inscripción · Dr. to Dr. Academy`,description:`Asistente de inscripción a las masterclasses 2027: elige masterclass, modalidad y forma de pago, y envía tu solicitud por WhatsApp.`,scene:`logo`,chapter:`Inscripción`,render(e,t){let n=t?.get?.(`mc`),r=!!qt(n);return`
    <header class="page-head enr-head">
      <p class="eyebrow mono">— Inscripción 2027</p>
      <h1 class="h1 split" tabindex="-1">Reserva <em>tu lugar.</em></h1>
      <p class="lead">Seis pasos, menos de dos minutos. Al final tendrás tu resumen listo para enviarlo por WhatsApp o completar la inscripción oficial.</p>
      <p class="enr-audience tiny"><span class="dot" aria-hidden="true"></span>${q(we.audience)}</p>
    </header>

    <section class="enr" aria-label="Asistente de inscripción">
      <div class="enr-shell card">
        <div class="enr-progress">
          <div class="enr-progress__bar" role="progressbar" aria-label="Progreso de la inscripción" aria-valuemin="1" aria-valuemax="${J.length}" aria-valuenow="1" data-progress><i></i></div>
          <ol class="enr-steps">
            ${J.map((e,t)=>`<li data-step-dot="${t}"><button type="button" data-goto="${t}" disabled><span class="mono">${String(t+1).padStart(2,`0`)}</span>${e.label}</button></li>`).join(``)}
          </ol>
        </div>

        <form class="enr-form" novalidate data-form>
          <!-- Paso 1 -->
          <fieldset class="enr-step" data-step="0">
            <legend class="enr-title" tabindex="-1">${J[0].title}</legend>
            <div class="enr-grid enr-grid--mc">
              ${R.map((e,t)=>Jt(`mc`,e.id,r?e.id===n:t===0,q(e.title),`${q(e.dates)} · ${q(e.mode)}<br><span class="enr-opt__price">${H(e.earlyPrice)} preventa</span>`,`<img class="enr-opt__img" src="${q(e.card||e.cover)}" alt="" loading="lazy" decoding="async" /><span class="mono enr-opt__code">${at(e)}</span>`)).join(``)}
            </div>
          </fieldset>

          <!-- Paso 2 -->
          <fieldset class="enr-step" data-step="1" hidden>
            <legend class="enr-title" tabindex="-1">${J[1].title}</legend>
            <div class="enr-grid" data-mod-opts></div>
          </fieldset>

          <!-- Paso 3 -->
          <fieldset class="enr-step" data-step="2" hidden>
            <legend class="enr-title" tabindex="-1">${J[2].title}</legend>
            <div class="enr-grid" data-tier-opts></div>
            <p class="tiny muted enr-note">${q(U.early)} La vigencia de la preventa la confirma el equipo al responder tu solicitud.</p>
          </fieldset>

          <!-- Paso 4 -->
          <fieldset class="enr-step" data-step="3" hidden>
            <legend class="enr-title" tabindex="-1">${J[3].title}</legend>
            <div class="enr-grid" data-plan-opts></div>
            <p class="tiny muted enr-note">${q(U.methods)}</p>
          </fieldset>

          <!-- Paso 5 -->
          <fieldset class="enr-step" data-step="4" hidden>
            <legend class="enr-title" tabindex="-1">${J[4].title}</legend>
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
                  ${Gt.map(e=>`<option>${q(e)}</option>`).join(``)}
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
            <legend class="enr-title" tabindex="-1">${J[5].title}</legend>
            <div class="enr-summary" data-summary></div>
          </fieldset>

          <div class="enr-nav">
            <button type="button" class="btn btn--ghost" data-back hidden>← Atrás</button>
            <span class="enr-nav__count mono" data-count aria-hidden="true">Paso 1 de ${J.length}</span>
            <button type="submit" class="btn btn--primary magnetic" data-next>Continuar →</button>
          </div>
        </form>
      </div>
      <aside class="enr-help">
        <p class="mono">¿Dudas antes de decidir?</p>
        <a class="btn btn--ghost btn--sm" href="/contacto" data-route>Solicitar información</a>
        <a class="link tiny" href="/masterclasses" data-route>Comparar masterclasses →</a>
      </aside>
    </section>`},mount(e){let{root:t}=e,n=t.querySelector(`[data-form]`),r=[...t.querySelectorAll(`[data-step]`)],i=t.querySelector(`[data-back]`),a=t.querySelector(`[data-next]`),o=t.querySelector(`[data-progress]`),s=t.querySelector(`[data-count]`),c=[...t.querySelectorAll(`[data-step-dot]`)],l=[],u=(e,t,n)=>{e.addEventListener(t,n),l.push(()=>e.removeEventListener(t,n))},d=e.query?.get?.(`mc`),f={mc:qt(d)?d:R[0].id,mod:`presencial`,tier:`early`,plan:`1`,name:``,spec:``,city:``,cedula:!1},p=0,m=0,h=()=>qt(f.mc),g=()=>{let e=h(),n=t.querySelector(`[data-mod-opts]`);e.online||(f.mod=`presencial`),n.innerHTML=Jt(`mod`,`presencial`,f.mod===`presencial`,`Presencial`,`Sede INSIDERS, Guadalajara · ${q(String(e.seats))} lugares${/est[eé]tica/i.test(e.area)?` · práctica uno a uno con paciente`:``}`)+(e.online?Jt(`mod`,`online`,f.mod===`online`,`Online en vivo`,`${q(String(e.online.seats))} lugares · desde ${H(e.online.earlyPrice)}`):`<p class="enr-note tiny muted">${q(e.title)} se imparte solo de forma presencial.</p>`)},_=()=>{let e=h(),n=f.mod===`online`&&e.online?e.online:e;t.querySelector(`[data-tier-opts]`).innerHTML=Jt(`tier`,`early`,f.tier===`early`,`Preventa −15% · ${H(n.earlyPrice)}`,`Ahorras ${H(n.price-n.earlyPrice)} con inscripción anticipada.`)+Jt(`tier`,`list`,f.tier===`list`,`Precio de lista · ${H(n.price)}`,`Precio regular publicado.`)},v=()=>{let e=h();f.mod===`online`&&f.plan===`ap`&&(f.plan=`1`),t.querySelector(`[data-plan-opts]`).innerHTML=kt.map(t=>{let n=At(e,{mod:f.mod,tier:f.tier,plan:t.v});return n.available?Jt(`plan`,t.v,f.plan===t.v,`${q(Kt[t.v])} · ${q(n.headline)}`,q(n.detail)):`<div class="enr-opt card is-off" aria-disabled="true"><span class="enr-opt__txt"><b>${q(Kt[t.v])}</b><span>${q(n.detail)}</span></span></div>`}).join(``)},ee=()=>{let e=h(),t=At(e,f);return[`Hola, quiero inscribirme a una masterclass de Dr. to Dr. Academy.`,`Masterclass: ${e.title} (${e.dates})`,`Modalidad: ${f.mod===`online`?`Online en vivo`:`Presencial`}`,`Precio: ${f.tier===`early`?`Preventa −15%`:`Precio de lista`} · total ${H(t.total)}`,`Forma de pago: ${Kt[f.plan]} (${t.headline})`,`Nombre: ${f.name}`,`Especialidad: ${f.spec}`,`Ciudad: ${f.city}`,`Confirmo contar con cédula profesional.`].join(`
`)},te=()=>{let e=h(),n=At(e,f),r=(e,t,n)=>`<div><dt class="mono">${e}</dt><dd>${t}</dd><dd class="enr-sum__edit"><button type="button" class="link tiny" data-goto="${n}">Editar<span class="mc-sr-only"> ${e}</span></button></dd></div>`;t.querySelector(`[data-summary]`).innerHTML=`
        <div class="enr-sum__hero"><img src="${q(e.cover)}" alt="" /><div><span class="mono">${at(e)} · ${q(e.dates)}</span><b>${q(e.title)}</b></div></div>
        <dl class="enr-sum">
          ${r(`Masterclass`,q(e.title),0)}
          ${r(`Modalidad`,f.mod===`online`?`Online en vivo`:`Presencial · INSIDERS, Guadalajara`,1)}
          ${r(`Precio`,`${f.tier===`early`?`Preventa −15%`:`Precio de lista`} · <b>${H(n.total)}</b>`,2)}
          ${r(`Pago`,`${q(Kt[f.plan])} · ${q(n.headline)}`,3)}
          ${r(`Doctor(a)`,`${q(f.name)} · ${q(f.spec)} · ${q(f.city)}`,4)}
        </dl>
        ${n.schedule.length>1?`<details class="enr-sched"><summary>Ver calendario de pagos</summary><ol>${n.schedule.map(e=>`<li><span>${q(e.label)}</span><b>${H(e.amount)}</b></li>`).join(``)}</ol></details>`:``}
        <div class="enr-final">
          <a class="btn btn--primary magnetic" href="${q(Ne(ee()))}" target="_blank" rel="noopener">Enviar por WhatsApp</a>
          <a class="btn btn--ghost" href="${q(e.url)}" target="_blank" rel="noopener">Inscripción oficial ↗</a>
        </div>
        <p class="tiny muted">El equipo confirmará disponibilidad, vigencia de la preventa y la liga de pago. ${q(U.invoice)}</p>`},ne=e=>{e===1&&g(),e===2&&_(),e===3&&v(),e===5&&te()},re=(e,n,r)=>{let i=t.querySelector(`#`+e);i&&(i.textContent=n),r&&r.setAttribute(`aria-invalid`,n?`true`:`false`)},ie=e=>{if(e!==4)return!0;let t=n.elements;f.name=t.name.value.trim(),f.spec=t.spec.value,f.city=t.city.value.trim(),f.cedula=t.cedula.checked;let r=[[`enrNameErr`,f.name.length>=3?``:`Escribe tu nombre completo.`,t.name],[`enrSpecErr`,f.spec?``:`Elige tu especialidad.`,t.spec],[`enrCityErr`,f.city.length>=2?``:`Escribe tu ciudad.`,t.city],[`enrCedErr`,f.cedula?``:`Las masterclasses son exclusivas para profesionales con cédula.`,t.cedula]];r.forEach(([e,t,n])=>re(e,t,n));let i=r.find(e=>e[1]);return!i||(i[2].focus(),!1)},y=(t,{focus:n=!0}={})=>{p=t,m=Math.max(m,t),ne(t),r.forEach((e,n)=>e.hidden=n!==t),i.hidden=t===0,a.hidden=t===J.length-1,s.textContent=`Paso ${t+1} de ${J.length}`,o.setAttribute(`aria-valuenow`,String(t+1)),o.setAttribute(`aria-valuetext`,`Paso ${t+1} de ${J.length}: ${J[t].label}`),o.querySelector(`i`).style.transform=`scaleX(${(t+1)/J.length})`,c.forEach((e,n)=>{e.classList.toggle(`is-done`,n<t),e.classList.toggle(`is-cur`,n===t);let r=e.querySelector(`button`);r.disabled=n>m||n===t,n===t?r.setAttribute(`aria-current`,`step`):r.removeAttribute(`aria-current`)}),a.textContent=t===J.length-2?`Ver resumen →`:`Continuar →`;let l=r[t];!e.reduced&&e.gsap&&e.gsap.fromTo(l,{opacity:0,y:14},{opacity:1,y:0,duration:.6,ease:`expo.out`}),n&&l.querySelector(`.enr-title`)?.focus({preventScroll:!0})};return u(n,`submit`,e=>{e.preventDefault(),ie(p)&&p<J.length-1&&y(p+1)}),u(i,`click`,()=>p>0&&y(p-1)),u(t,`click`,e=>{let t=e.target.closest(`[data-goto]`);if(!t||t.disabled)return;let n=+t.dataset.goto;n>p&&!ie(p)||n<=m&&y(n)}),u(n,`change`,e=>{let t=e.target;t.type===`radio`&&(f[t.name]=t.value,n.querySelectorAll(`input[name="${t.name}"]`).forEach(e=>e.closest(`.enr-opt`)?.classList.toggle(`is-on`,e.checked)),t.name===`mc`&&(m=p),(t.name===`mod`||t.name===`tier`)&&(m=Math.min(m,p)))}),u(n,`input`,e=>{if(e.target.getAttribute(`aria-invalid`)===`true`){e.target.setAttribute(`aria-invalid`,`false`);let n=e.target.getAttribute(`aria-describedby`);n&&(t.querySelector(`#`+n).textContent=``)}}),y(+!!qt(d),{focus:!1}),qt(d)&&(m=1,c[0].querySelector(`button`).disabled=!1),()=>l.forEach(e=>e())}},Xt=[{id:`Masterclass`,color:`#c9dcff`},{id:`Speaker`,color:`#9cc2ff`},{id:`Ciencia`,color:`#d9c29a`},{id:`Academia`,color:`#eef2f8`},{id:`IA`,color:`#6f9dff`}],Y=[...R.map((e,t)=>({id:`mc:`+e.id,kind:`Masterclass`,label:e.title,ring:2,ringIndex:1,angle:t/R.length*Math.PI*2+.3,size:.55,color:`#c9dcff`,text:`${e.dates} · ${e.mode}. ${e.tagline}.`,href:`/masterclasses/${e.id}`,cta:`Ver masterclass`})),...z.map((e,t)=>({id:`sp:`+e.id,kind:`Speaker`,label:e.name,ring:2.9,ringIndex:2,angle:t/z.length*Math.PI*2+1.1,size:.4,color:`#9cc2ff`,text:`${e.role}. ${e.bio}`,href:`/claustro/${e.id}`,cta:`Ver perfil`})),...V.map((e,t)=>({id:`bl:`+e.id,kind:`Ciencia`,label:e.title,ring:3.8,ringIndex:3,angle:t*1.6+.2,size:.38,color:`#d9c29a`,text:e.summary,href:`/ciencia/${e.id}`,cta:`Leer resumen`})),{id:`comunidad`,kind:`Academia`,label:`Comunidad`,ring:3.8,ringIndex:3,angle:2.7,size:.36,color:`#eef2f8`,text:`Testimonios, galería de alumnos y eventos de una comunidad médica que crece unida.`,href:`/comunidad`,cta:`Ver comunidad`},{id:`sede`,kind:`Academia`,label:`INSIDERS · Guadalajara`,ring:3.8,ringIndex:3,angle:3.6,size:.38,color:`#eef2f8`,text:`${I.address}. ${I.hours}.`,href:`/academia`,cta:`Conocer la sede`,ext:{href:I.maps,label:`Abrir mapa`}},{id:`core`,kind:`Academia`,label:`Dr. to Dr. Academy`,ring:1,ringIndex:0,angle:1.2,size:.36,color:`#ffffff`,text:`Una academia por y para doctores. Más que una academia: una comunidad de élite.`,href:`/academia`,cta:`Conocer la academia`}],Zt=Y.map(({id:e,kind:t,label:n,ring:r,ringIndex:i,angle:a,size:o,color:s})=>({id:e,kind:t,label:n,ring:r,ringIndex:i,angle:a,size:o,color:s})),Qt=e=>`<li><a class="card uni-item" href="${e.href}" data-route>
    <span class="uni-item__kind mono"><i style="background:${e.color}" aria-hidden="true"></i>${q(e.kind)}</span>
    <b>${q(e.label)}</b>
    <span class="muted tiny">${q(e.text)}</span>
    <span class="uni-item__go mono" aria-hidden="true">${q(e.cta)} →</span>
  </a></li>`,$t={path:`/universo`,title:`Universo 3D · Dr. to Dr. Academy`,description:`Explora en 3D las masterclasses 2027, la ciencia y la comunidad de Dr. to Dr. Academy.`,scene:`universe`,chapter:`Universo`,render(){return`<section class="uni" aria-labelledby="uniTitle">
      <div class="uni__head">
        <p class="eyebrow mono">— Mundo 3D interactivo</p>
        <h1 class="h1 uni__title" id="uniTitle" tabindex="-1">Explora el universo <em>Dr. to Dr.</em></h1>
        <p class="lead uni__lead">Arrastra para girar. Toca un astro para descubrir masterclasses, speakers y ciencia; cada uno te lleva a su página.</p>
        <div class="uni__tools">
          <button class="btn btn--ghost btn--sm" type="button" data-uni-toggle aria-expanded="false" aria-controls="uniList">Ver como lista</button>
          <ul class="uni__legend mono" aria-label="Leyenda">
            ${Xt.map(e=>({...e,n:Y.filter(t=>t.kind===e.id).length})).filter(e=>e.n).map(e=>`<li><i style="background:${e.color}" aria-hidden="true"></i>${q(e.id)} · ${e.n}</li>`).join(``)}
          </ul>
        </div>
      </div>
      <div class="uni__stage" id="universeStage" tabindex="0" aria-describedby="uniHint" aria-label="Universo 3D">
        <div class="uni__labels" aria-hidden="true">
          ${Y.map((e,t)=>`<button class="uni-label" type="button" tabindex="-1" data-uni-i="${t}"><small>${q(e.kind)}</small>${q(e.label)}</button>`).join(``)}
        </div>
        <p class="uni__hint mono" id="uniHint">← → para recorrer · Enter para abrir · Esc para cerrar</p>
      </div>
      <aside class="uni__panel card" aria-live="polite" hidden></aside>
      <div class="uni__list-wrap" id="uniList" hidden>
        <ul class="uni__list">${Y.map(Qt).join(``)}</ul>
      </div>
    </section>`},mount(e){let{root:t,world:n,gsap:r,reduced:i}=e,a=t.querySelector(`.uni__stage`),o=t.querySelector(`.uni__panel`),s=t.querySelector(`.uni__list-wrap`),c=t.querySelector(`[data-uni-toggle]`),l=[...t.querySelectorAll(`.uni-label`)],u=[],d=(e,t,n,r)=>{e.addEventListener(t,n,r),u.push(()=>e.removeEventListener(t,n,r))},f=t=>{s.hidden=!t,c.setAttribute(`aria-expanded`,String(t)),c.textContent=t?`Ocultar lista`:`Ver como lista`,e.ScrollTrigger?.refresh()};if(d(c,`click`,()=>f(s.hidden)),!n)return t.querySelector(`.uni`).classList.add(`uni--flat`),a.hidden=!0,c.hidden=!0,f(!0),()=>u.forEach(e=>e());n.__uNodes||=(n.setNodes(Zt),!0),n.__uBound=n.__uBound||new WeakSet,n.__uBound.has(a)||(n.bindUniverse(a),n.__uBound.add(a));let p=-1,m=()=>{o.hidden=!0,p=-1,l.forEach(e=>e.classList.remove(`is-active`)),n.setHovered(null)},h=e=>{if(e<0||e>=Y.length)return;p=e;let t=Y[e];l.forEach((t,n)=>t.classList.toggle(`is-active`,n===e)),n.setHovered(t.id),o.innerHTML=`<button class="uni__close" type="button" aria-label="Cerrar" data-uni-close>✕</button>
        <span class="mono uni__kind"><i style="background:${t.color}" aria-hidden="true"></i>${q(t.kind)}</span>
        <h2 class="uni__ptitle">${q(t.label)}</h2>
        <p>${q(t.text)}</p>
        <div class="uni__pact">
          <a class="btn btn--primary btn--sm" href="${t.href}" data-route>${q(t.cta)}</a>
          ${t.ext?`<a class="btn btn--ghost btn--sm" href="${q(t.ext.href)}" target="_blank" rel="noopener">${q(t.ext.label)}</a>`:``}
        </div>`,o.hidden=!1,!i&&r&&r.fromTo(o,{opacity:0,y:16},{opacity:1,y:0,duration:.6,ease:`expo.out`})};n.onSelect(e=>h(Y.findIndex(t=>t.id===e.id))),l.forEach(e=>{let t=+e.dataset.uniI;d(e,`pointerdown`,e=>e.stopPropagation()),d(e,`click`,()=>h(t)),d(e,`mouseenter`,()=>n.setHovered(Y[t].id)),d(e,`mouseleave`,()=>n.setHovered(p>=0?Y[p].id:null))}),d(o,`click`,e=>{e.target.closest(`[data-uni-close]`)&&(m(),a.focus({preventScroll:!0}))}),d(a,`keydown`,t=>{let n=Y.length;t.key===`ArrowRight`||t.key===`ArrowDown`?(t.preventDefault(),h((p+1)%n)):t.key===`ArrowLeft`||t.key===`ArrowUp`?(t.preventDefault(),h((p-1+n)%n)):t.key===`Enter`&&p>=0?(t.preventDefault(),e.navigate(Y[p].href)):t.key===`Escape`&&!o.hidden&&(t.preventDefault(),m())}),d(document,`keydown`,e=>{e.key===`Escape`&&!o.hidden&&!a.contains(document.activeElement)&&m()});let g=new Map(Y.map((e,t)=>[e.id,l[t]]));return e.onTick(()=>{if(a.hidden)return;let e=a.getBoundingClientRect();if(!(e.bottom<0||e.top>innerHeight))for(let t of n.projectNodes()){let n=g.get(t.id);if(!n)continue;let r=t.opacity>.3&&!t.behind&&t.y>e.top&&t.y<e.bottom&&t.x>e.left&&t.x<e.right;n.style.opacity=r?t.z>.985?.35:1:0,n.style.pointerEvents=r?`auto`:`none`,n.style.transform=`translate(${t.x-e.left}px, ${t.y-e.top}px) translate(-50%, -160%)`}}),()=>{u.forEach(e=>e()),n.onSelect(()=>{}),n.setHovered(null),l.forEach(e=>{e.style.opacity=0,e.style.pointerEvents=`none`})}}},en=`No enseñamos técnicas. Formamos criterio. La ciencia y la anatomía se convierten en valor real para tu práctica, tu crecimiento y el bienestar de tus pacientes. Una comunidad de élite que comparte experiencias, resuelve dudas y crece unida.`,tn=new Set([`criterio.`,`valor`,`real`,`comunidad`,`élite`]),nn=[{n:`01`,title:`Ciencia con evidencia`,text:`Fundamentos científicos y anatómicos globales, protocolos basados en evidencia y videos de disección.`},{n:`02`,title:`Práctica uno a uno`,text:`Grupos reducidos de 12 a 16 médicos, con paciente propio y supervisión directa.`},{n:`03`,title:`Comunidad y seguimiento`,text:`Una red activa para compartir casos, resolver complicaciones y acceder a workshops exclusivos.`}],rn=[{href:`/comunidad`,k:`Comunidad`,t:`Quién aprende`,d:`Testimonios y galería de médicos de México y Latinoamérica.`},{href:`/ciencia`,k:`Ciencia`,t:`Qué leemos`,d:`Artículos del blog con resumen y puntos clave.`},{href:`/universo`,k:`Universo 3D`,t:`Todo, en un mapa`,d:`Recorre la academia como un sistema interactivo.`}],an={path:`/academia`,title:`La academia · Dr. to Dr. Academy`,description:`Dr. to Dr. Academy: academia por y para doctores en medicina estética, regenerativa y funcional, fundada por la Dra. Alex Castro en Guadalajara.`,scene:`logo-side`,chapter:`Academia`,render(){let e=z[0];return`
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
        <h2 class="h2 split" id="acaFounder">${q(e.name.replace(/ Castro$/,``))} <em>Castro.</em></h2>
        <blockquote class="aca-quote reveal">“${q(_e)}”</blockquote>
        <p class="muted reveal">${q(e.bio)}</p>
        <div class="aca-tags mono reveal"><span>Anatomía avanzada</span><span>Células madre</span><span>Sueroterapia IV</span><span>Longevidad</span></div>
        <a class="link mono reveal" href="/claustro/${e.id}" data-route>Ver perfil completo →</a>
      </div>
    </section>

    <section class="aca-manifesto" aria-labelledby="acaMan">
      <div class="pi-wrap">
        <p class="eyebrow mono" id="acaMan">— Manifiesto</p>
        <p class="aca-manifesto__text">${en.split(/\s+/).map(e=>`<span class="aca-mw${tn.has(e)?` is-em`:``}">${q(e)}</span>`).join(` `)}</p>
      </div>
    </section>

    <section aria-labelledby="acaMethod">
      <div class="pi-wrap">
        <header class="sec-head">
          <p class="eyebrow mono">— El estándar Dr. to Dr.</p>
          <h2 class="h2 split" id="acaMethod">Cómo <em>aprendes.</em></h2>
        </header>
        <ol class="aca-steps">
          ${nn.map(e=>`<li class="reveal"><span class="aca-steps__n" aria-hidden="true">${e.n}</span><h3>${q(e.title)}</h3><p>${q(e.text)}</p></li>`).join(``)}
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
          ${be.map(e=>`<article class="card aca-pillar reveal"><span class="mono">${q(e.n)}</span><h3>${q(e.title)}</h3><p>${q(e.text)}</p></article>`).join(``)}
        </div>
        <dl class="aca-stats">
          ${xe.map(e=>`<div class="reveal"><dt>${q(e.value)}</dt><dd>${q(e.label)}</dd></div>`).join(``)}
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
            <div><dt class="mono">Dirección</dt><dd>${q(I.address)}</dd></div>
            <div><dt class="mono">Horario de atención</dt><dd>${q(I.hours)}</dd></div>
            <div><dt class="mono">Teléfono</dt><dd><a class="link" href="tel:${q(I.phone.replace(/[^\d+]/g,``))}">${q(I.phone)}</a></dd></div>
          </dl>
          <div class="pi-actions reveal">
            <a class="btn btn--primary btn--sm magnetic" href="${q(I.maps)}" target="_blank" rel="noopener">Cómo llegar</a>
            <a class="btn btn--ghost btn--sm" href="/contacto" data-route>Contacto</a>
          </div>
        </div>
        <a class="aca-map card reveal" href="${q(I.maps)}" target="_blank" rel="noopener" aria-label="Abrir la ubicación de INSIDERS en Google Maps">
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
          ${rn.map(e=>`<a class="card pi-explore__item reveal" href="${e.href}" data-route><span class="mono">${q(e.k)}</span><b>${q(e.t)}</b><span class="muted tiny">${q(e.d)}</span><i aria-hidden="true">→</i></a>`).join(``)}
        </div>
      </div>
    </section>

    <section class="aca-legal" aria-label="Datos legales">
      <div class="pi-wrap">
        <dl class="aca-legal__grid">
          <div><dt class="mono">Razón social</dt><dd>${q(we.legal)}</dd></div>
          <div><dt class="mono">Dirigido a</dt><dd>${q(we.audience)}</dd></div>
          <div><dt class="mono">Más información</dt><dd><a class="link" href="${q(L.nosotros)}" target="_blank" rel="noopener">Nosotros (sitio anterior) ↗</a><br /><a class="link" href="${q(L.terminos)}" target="_blank" rel="noopener">Términos y condiciones ↗</a></dd></div>
        </dl>
      </div>
    </section>`},mount(e){let{root:t,ScrollTrigger:n,reduced:r}=e,i=[...t.querySelectorAll(`.aca-mw`)],a=t.querySelector(`.aca-manifesto__text`);r||!n||!a?i.forEach(e=>e.classList.add(`is-lit`)):n.create({trigger:a,start:`top 80%`,end:`bottom 35%`,scrub:!0,onUpdate:e=>{let t=Math.round(e.progress*1.1*i.length);i.forEach((e,n)=>e.classList.toggle(`is-lit`,n<t))}})}},on={"alex-castro":[`/images/dra-alex.webp`,`/images/dra-alex-2.jpg`,`/images/bio-dra-alex-4.webp`],"jorge-torres":[`/images/dr-jorge-torres-3.webp`,`/images/dr-jorge-torres-2.webp`,`/images/dr-jorge-torres.webp`],"itzel-durand":[`/images/dra-itzel-durand.webp`,`/images/dra-itzel-durand-bg.webp`],"maritgen-chacon":[`/images/dra-maritgen-chacon.webp`,`/images/dra-maritgen-chacon-bg.webp`]},sn=e=>z.find(t=>t.id===e),cn=e=>R.filter(t=>t.speakers.includes(e.name)),ln={path:`/claustro/:id`,title:e=>`${sn(e.id)?.name||`Speaker`} · Dr. to Dr. Academy`,description:e=>{let t=sn(e.id);return t?`${t.name}, ${t.role}. ${t.bio}`.slice(0,160):`Perfil de Dr. to Dr. Academy.`},scene:`network`,chapter:`Academia`,render(e){let t=sn(e.id);if(!t)return null;let n=z.indexOf(t),r=z[(n-1+z.length)%z.length],i=z[(n+1)%z.length],a=cn(t),o=(on[t.id]||[t.photo]).filter((e,t,n)=>n.indexOf(e)===t),[s,...c]=t.name.split(` `),l=c.pop(),u=`${q([s,...c].join(` `))} <em>${q(l)}.</em>`;return`
    <header class="page-head fac-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li><a href="/academia" data-route>Academia</a></li><li aria-current="page">${q(t.name)}</li></ol></nav>
    </header>

    <section class="fac-profile" aria-labelledby="facName">
      <figure class="fac-profile__img reveal"><img src="${q(o[0])}" alt="Retrato de ${q(t.name)}" fetchpriority="high" /></figure>
      <div class="fac-profile__body">
        <p class="eyebrow mono">— ${q(t.role)}</p>
        <h1 class="h1 split" id="facName" tabindex="-1">${u}</h1>
        <p class="lead reveal">${q(t.bio)}</p>
        <dl class="fac-facts reveal">
          <div><dt class="mono">Rol</dt><dd>${q(t.role)}</dd></div>
          <div><dt class="mono">Masterclasses 2027</dt><dd>${a.length?a.length:`—`}</dd></div>
          <div><dt class="mono">Sede</dt><dd>Guadalajara</dd></div>
        </dl>
        <div class="pi-actions reveal">
          ${a[0]?`<a class="btn btn--primary magnetic" href="/masterclasses/${a[0].id}" data-route>Ver ${q(a[0].title)}</a>`:`<a class="btn btn--primary magnetic" href="/masterclasses" data-route>Ver masterclasses 2027</a>`}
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
            <span class="fac-mc__img"><img src="${q(e.card||e.cover)}" alt="" loading="lazy" decoding="async" /></span>
            <span class="fac-mc__body">
              <span class="mono">${q(e.area)} · ${q(e.shortDate)}</span>
              <b>${q(e.title)}</b>
              <span class="muted tiny">${q(e.tagline)}. ${q(e.mode)}.</span>
              <span class="fac-mc__with tiny">${e.speakers.length>1?`Con `+q(e.speakers.filter(e=>e!==t.name).join(` · `)):`Imparte en solitario`}</span>
            </span>
            <span class="fac-card__go" aria-hidden="true">→</span>
          </a></li>`).join(``)}
        </ul>`:`<p class="muted reveal">Por ahora no aparece en el programa publicado de las masterclasses 2027. Consulta el <a class="link" href="/calendario" data-route>calendario</a> para conocer las novedades.</p>`}
      </div>
    </section>

    ${o.length>1?`<section aria-label="Galería de ${q(t.name)}">
      <div class="pi-wrap">
        <ul class="fac-gallery">
          ${o.slice(1).map(e=>`<li class="reveal"><img src="${q(e)}" alt="${q(t.name)}" loading="lazy" decoding="async" /></li>`).join(``)}
        </ul>
      </div>
    </section>`:``}

    <section aria-label="Otros perfiles">
      <div class="pi-wrap">
        <nav class="fac-pager" aria-label="Otros speakers">
          <a class="card fac-pager__item" href="/claustro/${r.id}" data-route><span class="mono">← Anterior</span><b>${q(r.name)}</b></a>
          <a class="card fac-pager__item fac-pager__item--next" href="/claustro/${i.id}" data-route><span class="mono">Siguiente →</span><b>${q(i.name)}</b></a>
        </nav>
      </div>
    </section>`}},un=e=>R.find(t=>t.card===e),dn=[{src:`/images/nosotros-comunidad.webp`,alt:`Comunidad de médicos de Dr. to Dr. Academy`,tall:!0},{src:`/images/alumnos-1.webp`,alt:`Alumna de Dr. to Dr. Academy`},{src:`/images/event-85-cover.webp`},{src:`/images/img-8400.webp`,alt:`Sesión de Dr. to Dr. Academy`,tall:!0},{src:`/images/alumnos-2.webp`,alt:`Alumnos de Dr. to Dr. Academy`},{src:`/images/event-86-cover.webp`},{src:`/images/alumnos-3.webp`,alt:`Alumna de Dr. to Dr. Academy`},{src:`/images/event-87-cover.webp`},{src:`/images/captura-2025-04-21.webp`,alt:`Momento de una masterclass de Dr. to Dr. Academy`},{src:`/images/alumnos-4.webp`,alt:`Alumno de Dr. to Dr. Academy`,tall:!0},{src:`/images/event-88-cover.webp`}].map(e=>{let t=un(e.src);return{...e,alt:e.alt||(t?`Portada de ${t.title}`:`Dr. to Dr. Academy`),caption:t?`${t.title} · ${t.dates}`:e.alt}}),fn={path:`/comunidad`,title:`Comunidad · Dr. to Dr. Academy`,description:`Testimonios, galería de alumnos y eventos de la comunidad médica de Dr. to Dr. Academy en México y Latinoamérica.`,scene:`galaxy`,chapter:`Comunidad`,render(){return`
    <header class="page-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li aria-current="page">Comunidad</li></ol></nav>
      <p class="eyebrow mono">— Comunidad · México y Latinoamérica</p>
      <h1 class="h1 split" tabindex="-1">Una academia <em>por y para doctores.</em></h1>
      <p class="lead">Más que una academia: una comunidad de élite que comparte experiencias, resuelve dudas y crece unida.</p>
    </header>

    <section aria-label="Datos de la comunidad">
      <div class="pi-wrap">
        <dl class="com-stats">
          ${xe.map(e=>`<div class="reveal"><dt>${q(e.value)}</dt><dd>${q(e.label)}</dd></div>`).join(``)}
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
          ${B.map((e,t)=>`<figure class="card com-voice reveal${t===0?` com-voice--lead`:``}">
            <blockquote><p>“${q(e.quote)}”</p></blockquote>
            <figcaption>
              <img src="${q(e.photo)}" alt="" loading="lazy" decoding="async" />
              <span><b>${q(e.name)}</b><span class="muted tiny">${q(e.place)}</span></span>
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
          ${dn.map((e,t)=>`<li class="reveal${e.tall?` is-tall`:``}"><button class="com-shot" type="button" data-shot="${t}" aria-label="Ampliar: ${q(e.alt)}">
            <img src="${q(e.src)}" alt="" loading="lazy" decoding="async" />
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
          <a class="card com-net reveal" href="${q(I.instagram)}" target="_blank" rel="noopener"><span class="mono">Instagram</span><b>@drtodr.academy</b><i aria-hidden="true">↗</i></a>
          <a class="card com-net reveal" href="${q(I.facebook)}" target="_blank" rel="noopener"><span class="mono">Facebook</span><b>Dr. to Dr. Academy</b><i aria-hidden="true">↗</i></a>
        </div>
      </div>
    </section>

    <section aria-labelledby="comShare">
      <div class="pi-wrap pi-cta card reveal">
        <div>
          <p class="eyebrow mono">— Comparte con colegas</p>
          <h2 class="pi-cta__title" id="comShare">Presenta un caso sin exponer a tu paciente.</h2>
          <p class="muted">En la app de Dr. to Dr. los alumnos comparten casos en grupos privados, sin nombres, fotos de rostro ni datos que identifiquen al paciente.</p>
        </div>
        <div class="pi-actions">
          <a class="btn btn--primary magnetic" href="/inscripcion" data-route>Únete a una masterclass</a>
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
    </dialog>`},mount(e){let{root:t,gsap:n,reduced:r}=e,i=t.querySelector(`.com-lightbox`),a=i.querySelector(`img`),o=i.querySelector(`figcaption`),s=0,c=null,l=e=>{s=(e+dn.length)%dn.length;let t=dn[s];a.src=t.src,a.alt=t.alt,o.textContent=`${String(s+1).padStart(2,`0`)} / ${String(dn.length).padStart(2,`0`)} · ${t.caption}`,!r&&n&&n.fromTo(a,{opacity:0,scale:.98},{opacity:1,scale:1,duration:.5,ease:`expo.out`})},u=e=>{let t=e.target.closest(`[data-shot]`);t&&(c=t,l(+t.dataset.shot),typeof i.showModal==`function`?i.showModal():i.setAttribute(`open`,``),i.querySelector(`[data-lb="close"]`).focus())},d=e=>{let t=e.target.closest(`[data-lb]`)?.dataset.lb;t===`close`||e.target===i?i.close():t===`prev`?l(s-1):t===`next`&&l(s+1)},f=e=>{e.key===`ArrowLeft`&&(e.preventDefault(),l(s-1)),e.key===`ArrowRight`&&(e.preventDefault(),l(s+1))},p=()=>c?.focus({preventScroll:!0});return t.addEventListener(`click`,u),i.addEventListener(`click`,d),i.addEventListener(`keydown`,f),i.addEventListener(`close`,p),()=>{t.removeEventListener(`click`,u),i.removeEventListener(`click`,d),i.removeEventListener(`keydown`,f),i.removeEventListener(`close`,p),i.open&&i.close()}}},pn=()=>[...new Set(V.map(e=>e.category))],mn=e=>`<article class="card sci-post reveal" data-cat="${q(e.category)}">
  <a class="sci-post__img" href="/ciencia/${e.id}" data-route tabindex="-1" aria-hidden="true"><img src="${q(e.image)}" alt="" loading="lazy" decoding="async" /></a>
  <div class="sci-post__body">
    <span class="mono sci-post__meta">${q(e.category)} · ${q(e.date)}</span>
    <h2 class="sci-post__title"><a href="/ciencia/${e.id}" data-route>${q(e.title)}</a></h2>
    <p class="muted">${q(e.subtitle)}.</p>
    <div class="sci-post__actions">
      <a class="btn btn--ghost btn--sm" href="/ciencia/${e.id}" data-route>Leer resumen</a>
    </div>
  </div>
</article>`,hn={path:`/ciencia`,title:`Ciencia · Dr. to Dr. Academy`,description:`Artículos de medicina estética y regenerativa con resumen y Dato del día.`,scene:`helix`,chapter:`Ciencia`,render(){let e=pn();return`
    <header class="page-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li aria-current="page">Ciencia</li></ol></nav>
      <p class="eyebrow mono">— Blog · Ciencia aplicada</p>
      <h1 class="h1 split" tabindex="-1">Conocimiento <em>que se aplica.</em></h1>
      <p class="lead">Mecanismos, evidencia y criterio clínico en lenguaje de colega. Lee el resumen y llévalo a la práctica.</p>
    </header>

    <section aria-label="Dato del día">
      <div class="pi-wrap">
        <figure class="sci-fact reveal">
          <span class="mono">✦ Dato del día</span>
          <blockquote><p>${q(Me())}</p></blockquote>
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
            ${e.map(e=>`<button type="button" aria-pressed="false" data-cat="${q(e)}">${q(e)}</button>`).join(``)}
          </div>
        </header>
        <div class="sci-grid">${V.map(mn).join(``)}</div>
        <p class="sci-empty muted" hidden>No hay artículos en esta categoría todavía.</p>
        <p class="sci-more"><a class="link mono" href="${q(L.blog)}" target="_blank" rel="noopener">Ver el blog original completo ↗</a></p>
      </div>
    </section>

`},mount(e){let{root:t,ScrollTrigger:n}=e,r=[...t.querySelectorAll(`.filters [data-cat]`)],i=[...t.querySelectorAll(`.sci-post`)],a=t.querySelector(`.sci-empty`),o=e=>{let t=e.target.closest(`[data-cat]`);if(!t)return;let o=t.dataset.cat;r.forEach(e=>{let n=e===t;e.setAttribute(`aria-pressed`,String(n))});let s=0;i.forEach(e=>{let t=o===`all`||e.dataset.cat===o;e.hidden=!t,t&&(s++,e.style.opacity=1,e.style.transform=`none`)}),a.hidden=s>0,n?.refresh()},s=t.querySelector(`.filters`);return s.addEventListener(`click`,o),()=>{s.removeEventListener(`click`,o)}}},gn=e=>V.find(t=>t.id===e),_n=[{k:[`pdrn`,`polinucleotidos`,`pn`],tema:`pdrn`,label:`PDRN y polinucleótidos`,terms:[`PDRN`,`PN`,`Polinucleótidos`]},{k:[`bioestimuladores`,`caha`,`plla`,`colageno`],tema:`bioestimuladores`,label:`Bioestimuladores`,terms:[`CaHA`,`PLLA`,`Neocolagénesis`]},{k:[`toxina`,`botulinica`],tema:`toxina`,label:`Toxina botulínica`,terms:[`Toxina botulínica`,`Difusión`]},{k:[`hialuronico`,`relleno`],tema:`hialuronico`,label:`Ácido hialurónico`,terms:[`Reología`,`Cánula vs aguja`]},{k:[`regenerativa`,`celulas madre`,`exosomas`],tema:`regenerativa`,label:`Medicina regenerativa`,terms:[`Exosomas`,`Mesenquimales`]}],vn=e=>_n.find(t=>t.k.some(t=>e.keywords.map(je).includes(je(t))))||_n[4];function yn(e){return e.split(/(?<=[.!?])\s+(?=[A-ZÁÉÍÓÚÑ¿¡])/u).map(e=>e.trim()).filter(Boolean).map(e=>{let t=e.indexOf(`: `);if(t>12&&t<e.length-12){let n=e.slice(t+2);return{lead:e.slice(0,t),text:n.charAt(0).toUpperCase()+n.slice(1)}}return{lead:``,text:e}})}function bn(e){let t=new Set(e.keywords.map(je));return R.map(e=>({m:e,score:e.keywords.map(je).filter(e=>t.has(e)||[...t].some(t=>t.length>4&&e.includes(t))).length})).filter(e=>e.score>0).sort((e,t)=>t.score-e.score).map(e=>e.m).slice(0,2)}var xn={path:`/ciencia/:id`,title:e=>`${gn(e.id)?.title||`Artículo`} · Ciencia · Dr. to Dr. Academy`,description:e=>gn(e.id)?.summary.slice(0,160)||`Ciencia aplicada de Dr. to Dr. Academy.`,scene:`helix`,chapter:`Ciencia`,render(e){let t=gn(e.id);if(!t)return null;let n=V.indexOf(t),r=V.filter(e=>e!==t),i=yn(t.summary);vn(t);let a=bn(t);return`
    <header class="page-head arti-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li><a href="/ciencia" data-route>Ciencia</a></li><li aria-current="page">${q(t.title)}</li></ol></nav>
      <p class="eyebrow mono">— ${q(t.category)} · ${q(t.date)}</p>
      <h1 class="h1 split" tabindex="-1">${q(t.title)}</h1>
      <p class="lead">${q(t.subtitle)}.</p>
    </header>

    <div class="pi-wrap">
      <figure class="arti-hero reveal"><img src="${q(t.image)}" alt="${q(t.title)}" fetchpriority="high" /></figure>
    </div>

    <section aria-labelledby="artSum">
      <div class="pi-wrap arti-layout">
        <article class="arti-body">
          <h2 class="arti-h" id="artSum">Resumen</h2>
          <p class="arti-summary reveal">${q(t.summary)}</p>

          <h2 class="arti-h">Puntos clave</h2>
          <ol class="arti-points">
            ${i.map((e,t)=>`<li class="reveal"><span class="arti-points__n mono" aria-hidden="true">${String(t+1).padStart(2,`0`)}</span><p>${e.lead?`<b>${q(e.lead)}.</b> `:``}${q(e.text)}</p></li>`).join(``)}
          </ol>

          <div class="arti-source card reveal">
            <div>
              <span class="mono">Artículo original</span>
              <p>Este es un resumen. La versión completa, con referencias, está en el blog de Dr. to Dr. Academy.</p>
            </div>
            <a class="btn btn--primary btn--sm magnetic" href="${q(t.url)}" target="_blank" rel="noopener">Leer artículo completo ↗</a>
          </div>
          <p class="arti-note muted tiny">Contenido educativo para profesionales de la salud. No sustituye el juicio clínico ni constituye indicación para pacientes concretos.</p>
        </article>

      </div>
    </section>

    ${a.length?`<section aria-labelledby="artRel">
      <div class="pi-wrap">
        <header class="sec-head">
          <p class="eyebrow mono">— Llévalo a la práctica</p>
          <h2 class="h2 split" id="artRel">Masterclass <em>relacionada.</em></h2>
        </header>
        <div class="arti-rel">
          ${a.map(e=>`<a class="card arti-mc reveal" href="/masterclasses/${e.id}" data-route>
            <span class="arti-mc__img"><img src="${q(e.cover)}" alt="" loading="lazy" decoding="async" /></span>
            <span class="arti-mc__body"><span class="mono">${q(e.area)} · ${q(e.shortDate)}</span><b>${q(e.title)}</b><span class="muted tiny">${q(e.tagline)}.</span><span class="link mono">Ver masterclass →</span></span>
          </a>`).join(``)}
        </div>
      </div>
    </section>`:``}

    ${r.length?`<section aria-label="Más artículos">
      <div class="pi-wrap">
        <nav class="fac-pager" aria-label="Otros artículos">
          ${r.slice(0,2).map(e=>`<a class="card fac-pager__item${V.indexOf(e)>n?` fac-pager__item--next`:``}" href="/ciencia/${e.id}" data-route><span class="mono">${V.indexOf(e)>n?`Siguiente →`:`← Anterior`}</span><b>${q(e.title)}</b></a>`).join(``)}
        </nav>
        <p class="fac-back"><a class="link mono" href="/ciencia" data-route>Ver todos los artículos</a></p>
      </div>
    </section>`:``}`}},Sn=e=>String(e||``).toLowerCase().normalize(`NFD`).replace(/\p{Diacritic}/gu,``).replace(/[^\p{L}\p{N}\s]/gu,` `).replace(/\s+/g,` `).trim(),Cn=[{id:`pagos`,label:`Inscripción y pagos`,k:[`pago`,`pagar`,`meses`,`intereses`,`facilidades`,`metodos`,`precio`,`inscrip`],go:{href:`/inscripcion`,label:`Ir a inscripción`}},{id:`modalidad`,label:`Modalidad y sede`,k:[`linea`,`online`,`ciudad`,`sede`,`presencial`],go:{href:`/academia`,label:`Conocer la sede`}},{id:`requisitos`,label:`Requisitos y certificación`,k:[`validez`,`oficial`,`medico`,`requisito`,`certific`],go:{href:`/masterclasses`,label:`Ver masterclasses`}},{id:`practica`,label:`Práctica`,k:[`practicar`,`paciente`,`practica`],go:{href:`/academia`,label:`Conocer la academia`}}],wn=e=>{let t=Sn(e.q);return(Cn.find(e=>e.k.some(e=>t.includes(e)))||Cn[0]).id},Tn=ve.map((e,t)=>({...e,i:t,cat:wn(e),hay:Sn(e.q+` `+e.a)}));function En(e,t){let n=q(e);if(!t.length)return n;let r=e.normalize(`NFC`).normalize(`NFD`).replace(/\p{Diacritic}/gu,``).toLowerCase();if(r.length!==e.length)return n;let i=Array(e.length).fill(!1);for(let e of t){let t=0,n;for(;(n=r.indexOf(e,t))!==-1;){for(let t=n;t<n+e.length;t++)i[t]=!0;t=n+e.length}}let a=``,o=!1;for(let t=0;t<e.length;t++)i[t]&&!o&&(a+=`<mark>`,o=!0),!i[t]&&o&&(a+=`</mark>`,o=!1),a+=q(e[t]);return a+(o?`</mark>`:``)}var Dn=(e,t=[])=>`<li class="faqp-item" data-cat="${e.cat}" data-i="${e.i}">
  <h2 class="faqp-q"><button type="button" aria-expanded="false" aria-controls="faqA${e.i}" id="faqQ${e.i}"><span>${En(e.q,t)}</span><i aria-hidden="true"></i></button></h2>
  <div class="faqp-a" id="faqA${e.i}" role="region" aria-labelledby="faqQ${e.i}" hidden><p>${En(e.a,t)}</p></div>
</li>`,On={path:`/faq`,title:`Preguntas frecuentes · Dr. to Dr. Academy`,description:`Resuelve tus dudas sobre inscripción, pagos, modalidad, sede, requisitos, certificación SEP y práctica con paciente.`,scene:`logo-side`,chapter:`Preguntas`,render(e,t){return`
    <header class="page-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li aria-current="page">Preguntas frecuentes</li></ol></nav>
      <p class="eyebrow mono">— Preguntas frecuentes</p>
      <h1 class="h1 split" tabindex="-1">Todo lo que <em>necesitas saber.</em></h1>
      <p class="lead">Inscripción, pagos, sede, requisitos y práctica. Si no encuentras tu respuesta, escríbenos.</p>
    </header>

    <section aria-label="Buscador de preguntas">
      <div class="pi-wrap faqp">
        <div class="faqp-tools">
          <div class="faqp-search">
            <label class="pi-sr" for="faqSearch">Buscar en preguntas frecuentes</label>
            <span aria-hidden="true" class="faqp-search__icon">⌕</span>
            <input id="faqSearch" type="search" placeholder="Busca: pagos, SEP, online, paciente…" value="${q((t?.get?.(`q`)||``).slice(0,120))}" autocomplete="off" spellcheck="false" />
            <button class="faqp-search__clear" type="button" aria-label="Borrar búsqueda" hidden>✕</button>
          </div>
          <div class="filters faqp-cats" role="group" aria-label="Categorías">
            <button type="button" aria-pressed="true" data-cat="all">Todas</button>
            ${Cn.filter(e=>Tn.some(t=>t.cat===e.id)).map(e=>`<button type="button" aria-pressed="false" data-cat="${e.id}">${q(e.label)}</button>`).join(``)}
          </div>
          <p class="faqp-count mono" aria-live="polite"></p>
        </div>

        <ul class="faqp-list">${Tn.map(e=>Dn(e)).join(``)}</ul>

        <div class="faqp-empty card" hidden>
          <p class="mono">Sin coincidencias</p>
          <p>No encontramos “<span data-echo></span>” en las preguntas frecuentes, pero el equipo puede responderte.</p>
        </div>

        <div class="faqp-ask card reveal">
          <div>
            <p class="eyebrow mono">— ¿No está tu pregunta?</p>
            <p class="faqp-ask__t">Escríbele al equipo.</p>
            <p class="muted tiny">Te respondemos en horario de oficina con los datos oficiales de fechas, precios, sede y requisitos.</p>
          </div>
          <div class="pi-actions">
            <a class="btn btn--primary magnetic" href="/contacto" data-route data-faq-ask>Hablar con el equipo</a>
          </div>
        </div>
        <p class="faqp-more muted tiny">También puedes consultar la <a class="link" href="${q(L.faq)}" target="_blank" rel="noopener">FAQ del sitio original ↗</a> o escribir a <a class="link" href="mailto:${q(I.email)}">${q(I.email)}</a>.</p>
      </div>
    </section>`},mount(e){let{root:t,ScrollTrigger:n}=e,r=t.querySelector(`#faqSearch`),i=t.querySelector(`.faqp-search__clear`),a=t.querySelector(`.faqp-list`),o=t.querySelector(`.faqp-cats`),s=t.querySelector(`.faqp-count`),c=t.querySelector(`.faqp-empty`),l=t.querySelector(`[data-echo]`),u=t.querySelector(`[data-faq-ask]`),d=`all`,f=(e,n)=>{let r=n??e.getAttribute(`aria-expanded`)!==`true`;e.setAttribute(`aria-expanded`,String(r));let i=t.querySelector(`#`+e.getAttribute(`aria-controls`));i.hidden=!r,e.closest(`.faqp-item`).classList.toggle(`is-open`,r)},p=()=>{let e=r.value.trim(),t=Sn(e).split(` `).filter(e=>e.length>1);i.hidden=!e;let o=0;for(let e of a.children){let n=Tn[+e.dataset.i],r=(d===`all`||n.cat===d)&&t.every(e=>n.hay.includes(e));e.hidden=!r,e.style.opacity=1,e.style.transform=`none`,r&&(o++,e.querySelector(`.faqp-q span`).innerHTML=En(n.q,t),e.querySelector(`.faqp-a p`).innerHTML=En(n.a,t),t.length&&f(e.querySelector(`.faqp-q button`),o<=2))}s.textContent=e||d!==`all`?`${o} ${o===1?`resultado`:`resultados`}`:`${Tn.length} preguntas`,c.hidden=o>0,l.textContent=e,u.href=e?`/contacto?asunto=${encodeURIComponent(e.slice(0,120))}`:`/contacto`,n?.refresh()},m=e=>{let t=e.target.closest(`.faqp-q button`);t&&f(t)},h=e=>{let t=e.target.closest(`.faqp-q button`);if(!t||![`ArrowDown`,`ArrowUp`,`Home`,`End`].includes(e.key))return;let n=[...a.querySelectorAll(`.faqp-item:not([hidden]) .faqp-q button`)],r=n.indexOf(t),i=e.key===`Home`?0:e.key===`End`?n.length-1:e.key===`ArrowDown`?Math.min(n.length-1,r+1):Math.max(0,r-1);e.preventDefault(),n[i]?.focus()},g=e=>{let t=e.target.closest(`[data-cat]`);t&&(d=t.dataset.cat,[...o.children].forEach(e=>e.setAttribute(`aria-pressed`,String(e===t))),p())},_=()=>{r.value=``,p(),r.focus()},v=e=>{e.key===`Escape`&&r.value&&(e.preventDefault(),_())};return a.addEventListener(`click`,m),a.addEventListener(`keydown`,h),o.addEventListener(`click`,g),r.addEventListener(`input`,p),r.addEventListener(`keydown`,v),i.addEventListener(`click`,_),p(),()=>{a.removeEventListener(`click`,m),a.removeEventListener(`keydown`,h),o.removeEventListener(`click`,g),r.removeEventListener(`input`,p),r.removeEventListener(`keydown`,v),i.removeEventListener(`click`,_)}}},kn=[`Medicina general`,`Medicina estética`,`Dermatología`,`Cirugía`,`Odontología`,`Otra especialidad`],An=`tel:`+I.phone.replace(/[^\d+]/g,``),jn=e=>`https://wa.me/${I.whatsapp}?text=${encodeURIComponent(e)}`,Mn=[{k:`WhatsApp`,v:I.phone,d:`La vía más rápida. Respuesta en horario de atención.`,href:jn(`¡Hola! Me gustaría recibir información sobre las masterclasses de Dr. to Dr. Academy.`),ext:!0,icon:`◐`,primary:!0},{k:`Correo`,v:I.email,d:`Para facturación, convenios y solicitudes formales.`,href:`mailto:${I.email}`,icon:`✉`},{k:`Teléfono`,v:I.phone,d:I.hours,href:An,icon:`☏`},{k:`Instagram`,v:(e=>`@`+e.replace(/\/+$/,``).split(`/`).pop())(I.instagram),d:`Casos, ciencia y fechas de preventa.`,href:I.instagram,ext:!0,icon:`◎`},{k:`Facebook`,v:`Dr. to Dr. Academy`,d:`Noticias y eventos de la comunidad.`,href:I.facebook,ext:!0,icon:`ƒ`}];function Nn({nombre:e,especialidad:t,interes:n,mensaje:r}){let i=[`Hola, soy ${e.trim()}${t?` (${t})`:``}.`];return n&&n!==`Otro`?i.push(`Me interesa la masterclass ${n}.`):n===`Otro`&&i.push(`Tengo una consulta general.`),r.trim()&&i.push(``,r.trim()),i.join(`
`)}var Pn={path:`/contacto`,title:`Contacto · Dr. to Dr. Academy`,description:`Escríbenos por WhatsApp, correo o teléfono. Sede INSIDERS en Guadalajara; atención de lunes a viernes.`,scene:`logo`,chapter:`Contacto`,render(e,t){let n=R.find(e=>e.id===t?.get?.(`mc`));return`
    <header class="page-head">
      <nav class="pi-crumbs mono" aria-label="Ruta de navegación"><ol><li><a href="/" data-route>Inicio</a></li><li aria-current="page">Contacto</li></ol></nav>
      <p class="eyebrow mono">— Únete a la comunidad</p>
      <h1 class="h1 split" tabindex="-1">Hablemos de <em>tu práctica.</em></h1>
      <p class="lead">Queremos llevarte al siguiente nivel de especialización. Elige el canal que prefieras o deja que armemos tu mensaje.</p>
    </header>

    <section aria-label="Canales de contacto">
      <div class="pi-wrap">
        <ul class="ctc-channels">
          ${Mn.map(e=>`<li class="reveal"><a class="card ctc-ch${e.primary?` ctc-ch--primary`:``}" href="${q(e.href)}"${e.ext?` target="_blank" rel="noopener"`:``}>
            <span class="ctc-ch__icon" aria-hidden="true">${e.icon}</span>
            <span class="mono">${q(e.k)}</span>
            <b>${q(e.v)}</b>
            <span class="muted tiny">${q(e.d)}</span>
            <i aria-hidden="true">${e.ext?`↗`:`→`}</i>
          </a></li>`).join(``)}
          <li class="reveal"><a class="card ctc-ch ctc-map" href="${q(I.maps)}" target="_blank" rel="noopener" aria-label="Abrir la sede INSIDERS en Google Maps">
            <span class="ctc-map__grid" aria-hidden="true"></span>
            <span class="ctc-map__pin" aria-hidden="true"><i></i></span>
            <span class="mono">Sede · Mapa</span>
            <b>INSIDERS</b>
            <span class="muted tiny">${q(I.address)}</span>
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
            <div><dt class="mono">Horario</dt><dd>${q(I.hours)}</dd></div>
            <div><dt class="mono">Sede</dt><dd>${q(I.venue)}</dd></div>
          </dl>
          <p class="reveal"><a class="link mono" href="/faq" data-route>Ver preguntas frecuentes →</a></p>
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
                ${kn.map(e=>`<option>${q(e)}</option>`).join(``)}
              </select>
            </div>
            <div class="ctc-field">
              <label for="ctcInt">Interés</label>
              <select id="ctcInt" name="interes">
                ${R.map(e=>`<option value="${q(e.title)}"${n===e?` selected`:``}>${q(e.title)} · ${q(e.shortDate)}</option>`).join(``)}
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
          <p class="muted tiny ctc-legal">Al enviar, se abre tu app de WhatsApp o de correo con el texto listo; tú decides si lo mandas. Consulta los <a class="link" href="${q(L.terminos)}" target="_blank" rel="noopener">términos y condiciones ↗</a>.</p>
        </form>
      </div>
    </section>`},mount(e){let{root:t}=e,n=t.querySelector(`.ctc-form`),r=n.querySelector(`.ctc-preview pre`),i=n.querySelector(`.ctc-status`),a=n.querySelector(`#ctcNameErr`),o=()=>({nombre:n.nombre.value,especialidad:n.especialidad.value,interes:n.interes.value,mensaje:n.mensaje.value}),s=()=>{let e=o();r.textContent=Nn({...e,nombre:e.nombre.trim()||`[tu nombre]`}),e.nombre.trim()&&(a.hidden=!0,n.nombre.removeAttribute(`aria-invalid`))},c=e=>{e.preventDefault();let t=o();if(!t.nombre.trim()){a.hidden=!1,n.nombre.setAttribute(`aria-invalid`,`true`),n.nombre.focus(),i.textContent=``;return}let r=Nn(t);if(e.submitter?.value===`mail`){let e=t.interes&&t.interes!==`Otro`?`Información: ${t.interes}`:`Contacto desde el sitio`;location.href=`mailto:${I.email}?subject=${encodeURIComponent(e)}&body=${encodeURIComponent(r)}`,i.textContent=`Abrimos tu app de correo con el mensaje listo. Solo revisa y envía.`}else window.open(jn(r),`_blank`,`noopener`),i.textContent=`Abrimos WhatsApp con tu mensaje listo. Solo presiona enviar.`};return n.addEventListener(`input`,s),n.addEventListener(`change`,s),n.addEventListener(`submit`,c),s(),()=>{n.removeEventListener(`input`,s),n.removeEventListener(`change`,s),n.removeEventListener(`submit`,c)}}},Fn=[{href:`/masterclasses`,label:`Masterclasses 2027`,hint:`Catálogo, fechas y precios`},{href:`/calendario`,label:`Calendario`,hint:`Todo el año en una línea de tiempo`},{href:`/inscripcion`,label:`Inscripción`,hint:`Elige masterclass y modalidad`},{href:`/ciencia`,label:`Ciencia`,hint:`Artículos y Dato del día`},{href:`/faq`,label:`Preguntas frecuentes`,hint:`Pagos, sede y requisitos`},{href:`/contacto`,label:`Contacto`,hint:`WhatsApp, correo y mapa`}],In={path:`*`,title:`Página no encontrada`,description:`La página que buscas no existe o cambió de lugar. Explora las masterclasses 2027 o el calendario.`,scene:`galaxy`,chapter:`Fuera de órbita`,render(e={}){return`
    <section class="page-head nf">
      <p class="eyebrow mono">— Error 404 · Fuera de órbita</p>
      <h1 class="h1 split" tabindex="-1">Esta página se perdió <em>en el universo.</em></h1>
      <p class="lead reveal">No encontramos <span class="mono nf__path">${q(e.path||``)}</span>. Quizá cambió de lugar o el enlace está incompleto. Elige un destino.</p>
      <div class="nf__ctas reveal">
        <a class="btn btn--primary magnetic" href="/">Volver al inicio</a>
      </div>
    </section>
    <section class="section section--tight">
      <div class="container">
        <p class="eyebrow mono">— Destinos sugeridos</p>
        <ul class="nf__grid grid-3" role="list">
          ${Fn.map(e=>`<li class="reveal"><a class="card nf__card" href="${e.href}"><b>${q(e.label)}</b><span class="muted">${q(e.hint)}</span><i aria-hidden="true">→</i></a></li>`).join(``)}
        </ul>
      </div>
    </section>`}};t.registerPlugin(e);var X=matchMedia(`(prefers-reduced-motion: reduce)`).matches,Ln=matchMedia(`(hover: hover) and (pointer: fine)`).matches,Rn=()=>innerWidth<860,zn=(navigator.hardwareConcurrency||8)<=4||(navigator.deviceMemory||8)<=4,Bn=!Ln&&zn?`low`:`high`;document.documentElement.classList.toggle(`no-motion`,X),document.body.classList.add(`is-loading`),G(`#loaderLogo`).innerHTML=N({width:1.05,opts:{radial:!0,side:42,tri:32}}),G(`#navMark`).innerHTML=N({width:1.6,opts:{radial:!0,tri:18,side:22,samples:12}}),G(`#footerLogo`).innerHTML=N({width:.55,stroke:`#9cc2ff`}),K(`#loaderLogo path`).forEach(e=>e.setAttribute(`pathLength`,`1`));var Vn=document.querySelector(`link[rel=icon]`);Vn&&(Vn.href=`data:image/svg+xml,`+encodeURIComponent(N({width:3,stroke:`#9cc2ff`,opts:{tri:10,side:12,samples:8}}).replace(`<svg `,`<svg xmlns="http://www.w3.org/2000/svg" `))),K(`[data-link]`).forEach(e=>e.href=L[e.dataset.link]||I[e.dataset.link]||`#`),K(`[data-contact]`).forEach(e=>e.href=I[e.dataset.contact]||`#`),K(`[data-wa]`).forEach(e=>e.href=Ne(`¡Hola! Me interesa recibir información sobre las masterclasses de Dr. to Dr. Academy.`)),G(`#year`).textContent=new Date().getFullYear(),G(`#legalName`).textContent=we.legal;var Hn=-1,Un=null;try{Un=ge(G(`#world`),{quality:Bn,reduced:X}),document.documentElement.classList.add(`has-world`)}catch(e){console.warn(`WebGL no disponible`,e),G(`#world`).style.display=`none`}var Wn={x:0,y:0,z:0,rx:0,ry:0,s:1,o:.85,uni:0},Gn={homeLogo:{state:`logo`,d:{y:.15,o:.55},m:{y:.78,o:.32}},logo:{state:`logo`,d:{x:1.2,y:.55,s:1,o:.95},m:{x:0,y:1,s:.6,o:.9}},galaxy:{state:`galaxy`,d:{x:.4,y:0,s:1.05,o:.55,rx:.25},m:{x:0,y:0,s:.75,o:.45,rx:.25}},helix:{state:`helix`,d:{x:2.4,y:0,s:.95,o:.6,rx:.15,ry:0},m:{x:0,y:0,s:.8,o:.3}},prism:{state:`cell`,d:{x:2.7,y:.6,s:1,o:.38},m:{x:0,y:.6,s:.7,o:.25}},universe:{state:`orbit`,d:{x:0,y:-.45,s:1,o:.7,uni:1},m:{x:0,y:-.3,s:.55,o:.6,uni:1}},orbit:{state:`orbit`,d:{x:1.6,y:.2,s:.9,o:.5},m:{x:0,y:.5,s:.6,o:.35}},"logo-side":{state:`logo`,d:{x:-2.2,y:0,s:.75,o:.22},m:{x:0,y:.6,s:.55,o:.18}},network:{state:`galaxy`,d:{x:-1.4,y:0,s:1.1,o:.4,rx:.4},m:{x:0,y:0,s:.8,o:.3,rx:.4}},"galaxy-dim":{state:`galaxy`,d:{x:0,y:0,s:1.1,o:.2,rx:.3},m:{x:0,y:0,s:.8,o:.16,rx:.3}}},Kn=`galaxy`,qn=!1;function Jn(e){let t=Gn[e]?e:`galaxy`;if(Kn=t,!Un||!qn)return;let n=Gn[t],r={...Wn,...Rn()?n.m:n.d,fibers:0};if(t===`homeLogo`){let e=innerWidth/innerHeight;if(r.s=Math.min(1.55,e*.85),Rn()){let e=Math.min(innerWidth*.43,205);r.s=e*2.21/innerHeight,r.y=(.5-(99+e/2)/innerHeight)*4.54,r.o=.85}r.x=Rn()?0:e*.6,r.fibers=+!X}Un.setState(n.state,r)}addEventListener(`resize`,()=>Jn(Kn));var Z=null;!X&&Ln&&(Z=new n({lerp:.1,duration:1.1,smoothWheel:!0,prevent:e=>!!e.closest?.(`dialog[open], .menu, .chat, [data-lenis-prevent]`)}),Z.on(`scroll`,e.update),t.ticker.lagSmoothing(0));function Yn(t,{immediate:n=!1,offset:r=0,duration:i}={}){if(Z){Z.scrollTo(t,{immediate:n,offset:r,duration:i||1.3,force:!0}),n&&e.update();return}let a=typeof t==`number`?t:t.getBoundingClientRect().top+scrollY+r;window.scrollTo({top:Math.max(0,a),behavior:n||X?`auto`:`smooth`})}var Xn=null,Zn=(e,t)=>Xn?.navigate(e,t),Q=G(`#burger`),$=G(`#menu`),Qn=[`#view`,`.footer`,`#chapter`,`.nav__logo`,`.nav__links`];function $n(e){Qn.forEach(t=>{let n=document.querySelector(t);n&&(n.inert=e)}),[...Q.parentElement?.children||[]].forEach(t=>{t!==Q&&(t.inert=e)})}function er(e){if(e.key!==`Tab`||$.hidden)return;let t=[Q,...K(`a[href], button:not([disabled])`,$)].filter(e=>e.offsetParent!==null||e===Q);if(!t.length)return;let n=t[0],r=t[t.length-1],i=t.indexOf(document.activeElement);e.shiftKey&&i<=0?(e.preventDefault(),r.focus()):e.shiftKey||i!==-1&&i!==t.length-1||(e.preventDefault(),n.focus())}document.addEventListener(`keydown`,er);function tr(e=!1){$.hidden=!1,$n(!0),document.documentElement.classList.add(`menu-open`),Q.setAttribute(`aria-expanded`,`true`),Q.setAttribute(`aria-label`,`Cerrar menú`),Z?.stop(),document.body.style.overflow=`hidden`,X||t.from(K(`.menu__nav a, .menu__foot > *`,$),{y:26,opacity:0,stagger:.035,duration:.7,ease:`expo.out`,clearProps:`all`}),e&&G(`.menu__nav a`,$)?.focus({preventScroll:!0})}function nr(e=!1){$.hidden||($.hidden=!0,$n(!1),document.documentElement.classList.remove(`menu-open`),Q.setAttribute(`aria-expanded`,`false`),Q.setAttribute(`aria-label`,`Abrir menú`),document.body.style.overflow=``,Z?.start(),e&&Q.focus({preventScroll:!0}))}Q.addEventListener(`click`,e=>$.hidden?tr(e.detail===0):nr()),$.addEventListener(`click`,e=>{e.target.closest(`a`)&&nr()}),document.addEventListener(`keydown`,e=>{e.key===`Escape`&&!$.hidden&&nr(!0)}),addEventListener(`resize`,()=>{innerWidth>1100&&nr()});var rr=[`/`,`/masterclasses`,`/calendario`,`/inscripcion`,`/universo`,`/academia`,`/comunidad`,`/ciencia`,`/faq`,`/contacto`],ir=G(`#chapter`);function ar(e,t){let n=`/`+(e.split(`/`)[1]||``),r=rr.indexOf(n);G(`#chapterNum`).textContent=r>=0?`${String(r+1).padStart(2,`0`)} / ${rr.length}`:`—`,G(`#chapterName`).textContent=(t||``).toUpperCase(),ir.classList.remove(`is-swap`),ir.offsetWidth,ir.classList.add(`is-swap`)}var or=G(`#nav`),sr=G(`#progressBar`);Xn=Qe({view:G(`#view`),routes:[Ot,St,Rt,Wt,Yt,$t,an,ln,fn,hn,xn,On,Pn,In],ctxBase:{world:Un,gsap:t,ScrollTrigger:e,reduced:X,mobile:Rn},scrollTo:Yn,onRoute({page:e,path:t,chapter:n}){nr(),Z?.resize(),or.classList.remove(`is-hidden`),sr.style.transform=`scaleX(0)`,Hn=0,document.body.dataset.route=t===`/`?`home`:t.split(`/`)[1],Jn(e.scene||`galaxy`),ar(t,n||e.chapter)}}),window.__app={navigate:Zn},addEventListener(`mc:open`,e=>{e.detail&&Zn(`/masterclasses/`+encodeURIComponent(e.detail))}),Xn.start();var cr=scrollY,lr=0,ur=scrollY;t.ticker.add(e=>{Z&&Z.raf(e*1e3);let t=Z?Z.scroll:scrollY;lr=lr*.85+(t-cr)*.15,cr=t;let n=Math.max(1,document.documentElement.scrollHeight-innerHeight),r=Math.min(1,Math.max(0,t/n));if(r!==Hn&&(sr.style.transform=`scaleX(${r})`,Hn=r),Math.abs(t-ur)>8){let e=t>ur;or.classList.toggle(`is-hidden`,e&&t>300&&$.hidden),ur=t}Un&&(Un.setVelocity(lr*.04),Un.tick()),Xn.tick(e)});var dr=sessionStorage.getItem(`d2d:seen`),fr=X?0:dr?180:1200,pr=performance.now(),mr=G(`#loaderCount`),hr=G(`#loaderBar`);function gr(){let e=fr?Math.min(1,(performance.now()-pr)/fr):1;if(hr.style.transform=`scaleX(${e})`,e===1)return _r();mr.textContent=String(Math.floor(e*100)).padStart(3,`0`),requestAnimationFrame(gr)}requestAnimationFrame(gr);function _r(){G(`#loaderCount`).textContent=`100`,sessionStorage.setItem(`d2d:seen`,`1`),G(`#loader`).classList.add(`is-done`),document.body.classList.remove(`is-loading`),Un?.intro(),setTimeout(()=>{qn=!0,Jn(Kn)},X?0:500),setTimeout(()=>or.classList.add(`is-in`),X?0:450),window.__appReady=!0,window.dispatchEvent(new Event(`app:ready`)),setTimeout(()=>e.refresh(),400)}function vr(e){e.dataset.mag=`1`,e.addEventListener(`pointermove`,n=>{let r=e.getBoundingClientRect();t.to(e,{x:(n.clientX-r.left-r.width/2)*.18,y:(n.clientY-r.top-r.height/2)*.3,duration:.4,ease:`power3.out`})}),e.addEventListener(`pointerleave`,()=>t.to(e,{x:0,y:0,duration:.7,ease:`elastic.out(1, .4)`}))}if(Ln&&!X){let e=G(`.cursor`),n=G(`i`,e),r=G(`b`,e),i=-100,a=-100,o=-100,s=-100;addEventListener(`pointermove`,e=>{i=e.clientX,a=e.clientY},{passive:!0}),t.ticker.add(()=>{(o!==i||s!==a)&&(o+=(i-o)*.18,s+=(a-s)*.18,Math.abs(i-o)+Math.abs(a-s)<.1&&(o=i,s=a),n.style.transform=`translate3d(${i}px, ${a}px, 0)`,r.style.transform=`translate3d(${o}px, ${s}px, 0)`)}),document.addEventListener(`pointerover`,t=>{let n=t.target;e.classList.toggle(`is-hover`,!!n.closest?.(`a, button, summary, label, select, [role="option"], .u-label`)),e.classList.toggle(`is-drag`,!!n.closest?.(`#universeStage, [data-cursor="drag"]`)&&!n.closest(`.u-label, button, a`))}),K(`.magnetic`).forEach(vr),new MutationObserver(()=>K(`.magnetic:not([data-mag])`).forEach(vr)).observe(document.body,{childList:!0,subtree:!0}),document.addEventListener(`pointermove`,e=>{let t=e.target.closest?.(`.card`);if(!t)return;let n=t.getBoundingClientRect();if(t.style.setProperty(`--x`,e.clientX-n.left+`px`),t.style.setProperty(`--y`,e.clientY-n.top+`px`),t.matches(`.mc, [data-tilt]`)){let r=(e.clientX-n.left)/n.width-.5,i=(e.clientY-n.top)/n.height-.5;t.style.transform=`perspective(1000px) rotateY(${r*5}deg) rotateX(${-i*5}deg)`}},{passive:!0}),document.addEventListener(`pointerout`,e=>{let t=e.target.closest?.(`.mc, [data-tilt]`);t&&!t.contains(e.relatedTarget)&&(t.style.transform=``)})}var yr=G(`#footerLogo`);yr.addEventListener(`pointermove`,e=>{let t=yr.getBoundingClientRect(),n=(e.clientX-t.left)/t.width*370-185,r=(e.clientY-t.top)/t.height*200-100;K(`path`,yr).forEach((e,t)=>{if(t%2)return;let i=e.getBBox(),a=Math.hypot(i.x+i.width/2-n,i.y+i.height/2-r);e.style.stroke=a<40?`#ffffff`:``})}),document.fonts?.ready.then(()=>e.refresh());