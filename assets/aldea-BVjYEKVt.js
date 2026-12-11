import{a as e,i as t,n,o as r,r as i,t as a}from"./personaje-D_unTRk4.js";import{At as o,F as s,H as c,Ht as l,J as u,Jt as d,Lt as f,Q as p,Qt as m,R as h,Rt as g,Sn as _,V as v,X as y,Xt as b,Y as x,Z as S,Zt as C,_ as w,an as T,at as E,b as D,bn as O,d as ee,dt as k,ft as te,ht as ne,in as A,l as re,ln as ie,mn as ae,mt as j,nn as oe,on as se,ot as ce,pt as le,r as ue,rt as M,sn as de,u as fe,un as N,v as pe,wn as me,x as P,xn as F,yn as I,yt as he,zt as L}from"./mundo-Cokw2Zhh.js";import{n as ge,t as _e}from"./fuego-BrVA5IiG.js";var ve={casa_a:{ancho:7.588,fondo:5.343,alto:6.719,triangulos:2741,chimenea:{nodo:`chimenea_casa_a`,triangulos:192}},casa_b:{ancho:5.359,fondo:7.588,alto:10.319,triangulos:3304,chimenea:{nodo:`chimenea_casa_b`,triangulos:192}},casa_c:{ancho:5.359,fondo:6.588,alto:10.169,triangulos:3558,chimenea:{nodo:`chimenea_casa_c`,triangulos:192}},casa_d:{ancho:9.588,fondo:5.343,alto:6.719,triangulos:2656,chimenea:{nodo:`chimenea_casa_d`,triangulos:192}},carreta:{ancho:1.977,fondo:4.024,alto:1.551,triangulos:463},cajas:{ancho:2.276,fondo:1.216,alto:1.892,triangulos:329},cerca_tramo:{ancho:2.064,fondo:.12,alto:.838,triangulos:36},enredadera_1:{ancho:1.446,fondo:.567,alto:2.515,triangulos:130},enredadera_2:{ancho:2.274,fondo:1.157,alto:2.772,triangulos:130},farol:{ancho:.951,fondo:.42,alto:2.95,triangulos:130},pozo:{ancho:2,fondo:1.6,alto:2.25,triangulos:282},arbol_alto:{ancho:5.022,fondo:3.89,alto:7.701,triangulos:448,copaDesde:3.467,copaRadio:2.691},arbol_joven:{ancho:2.938,fondo:1.804,alto:4.223,triangulos:268,copaDesde:2.364,copaRadio:1.49},roca_grande:{ancho:2.119,fondo:1.37,alto:1.084,triangulos:28},roca_media:{ancho:.803,fondo:1.046,alto:.592,triangulos:28},rocas_grupo:{ancho:2.047,fondo:1.52,alto:.537,triangulos:72},carreta_mano:{ancho:1.2,fondo:2.221,alto:1.016,triangulos:160}},ye=[`.`,`:`,`o`,`8`],be=`#a38f78`,xe=4.2,Se=.9,Ce=[1,.35],R=.32,we=1e3,Te=.015,z=2.5;function Ee(e){return R*Math.max(0,e)**1.3}function De(e){let t=e.length,n=new Float32Array(t*4*3),r=new Float32Array(t*4*2),i=new Float32Array(t*4),a=[],o=[[-1,0],[1,0],[1,1],[-1,1]];e.forEach((e,t)=>{for(let a=0;a<4;a++){let s=t*4+a;n.set([e.x,e.y,e.z],s*3),r.set(o[a],s*2),i[s]=t}a.push(t*4,t*4+1,t*4+2,t*4,t*4+2,t*4+3)});let s=new S;s.setAttribute(`position`,new y(n.slice(),3)),s.setAttribute(`aBoca`,new y(n,3)),s.setAttribute(`aEsquina`,new y(r,2)),s.setAttribute(`aChimenea`,new y(i,1)),s.setIndex(a);let c=new u,l=xe+Ee(7)+.5;for(let t of e)c.expandByPoint(new F(t.x-l,t.y,t.z-l)),c.expandByPoint(new F(t.x+l,t.y+7,t.z+l));return s.boundingBox=c,s.boundingSphere=c.getBoundingSphere(new ae),s}var Oe=`
attribute vec3 aBoca;
attribute vec2 aEsquina;
attribute float aChimenea;
uniform vec2 uViento;
varying vec2 vLocal;
varying float vChimenea;
varying vec4 vClip;
void main() {
  // Derecha de la cámara en el mundo (fila 0 de la matriz de vista): el panel siempre la mira.
  vec3 der = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]));
  float vDer = dot(vec3(uViento.x, 0.0, uViento.y), der);
  // Arriba el panel se corre con el viento (lineal; el humo traza su curva adentro).
  float h = aEsquina.y * ${7 .toFixed(2)};
  float x = aEsquina.x * ${xe.toFixed(2)} + vDer * ${R.toFixed(3)} * pow(${7 .toFixed(2)}, 1.3) * aEsquina.y;
  vec3 w = aBoca + der * x + vec3(0.0, h, 0.0);
  vLocal = vec2(x, h);
  vChimenea = aChimenea;
  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);
  // Recorte del vértice: interpolado con perspectiva y dividido por w da la posición exacta del píxel en pantalla.
  vClip = gl_Position;
}
`,ke=e=>`
${P}
uniform sampler2D uAtlasTodo;
uniform float uNTodo;
uniform float uDensidad;
uniform float uKMin;
uniform vec3 uFondo;
uniform vec3 uColor;
uniform float uPaseCelda;
uniform vec2 uViento;
uniform float uCeldaGeneral;
varying vec2 vLocal;
varying float vChimenea;
varying vec4 vClip;
${fe()}
void main() {
  vec3 der = normalize(vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]));
  float vDer = dot(vec3(uViento.x, 0.0, uViento.y), der);
  // Rejilla del panel, anclada a la boca; la celda del entorno (uDensidad · uEscalaLetra letras por metro), que no
  // baja de uKMin px en pantalla (se agrupa como celda.js).
  vec2 celda = vec2(0.6, 1.0) / (uDensidad * uEscalaLetra);
  vec2 g = vLocal / celda;
  float k0 = 1.0 / max(length(vec2(dFdx(g.x), dFdy(g.x))), 1e-6);
  if (k0 < uKMin) {
    float m = exp2(-0.125 * ceil(8.0 * log2(uKMin / k0)));
    g *= m;
    celda /= m;
  }
  vec2 c = floor(g);
  vec2 f = fract(g);
  vec2 pc = (c + 0.5) * celda;
  // Rejilla de pantalla (prototipo ronda 4a): celda fija de la pantalla; el penacho se evalúa en el punto del panel
  // que cae en el centro de esa celda.
  if (uRejillaPantalla.z > 0.5) {
    vec2 gp = gl_FragCoord.xy / uRejillaPantalla.xy;
    c = floor(gp);
    f = fract(gp);
    pc = vLocal + mat2(dFdx(vLocal), dFdy(vLocal)) * ((c + 0.5) * uRejillaPantalla.xy - gl_FragCoord.xy);
  }
  float h = pc.y;
  float semilla = vChimenea * 7.13;
  // Centro del penacho a la altura h (se inclina con el viento).
  float x0 = vDer * ${R.toFixed(3)} * pow(max(h, 0.0), 1.3);
  // Tallo junto a la boca (el humo sale continuo) y volutas que suben.
  float e = (1.0 - smoothstep(0.5, 1.0, abs(pc.x - x0) / 0.4)) * (1.0 - smoothstep(0.5, 1.2, h)) * step(0.0, h);
  float fase0 = uTiempo * ${(Se/7).toFixed(4)} + fract(semilla * 0.37);
  for (int k = 0; k < 5; k++) {
    float u = fase0 + float(k) / ${5 .toFixed(1)};
    float fase = fract(u);
    float ciclo = floor(u);
    float hc = ${7 .toFixed(2)} * pow(fase, 1.5);
    // Cada voluta (cada vuelta) se corre un poco a su lado; más arriba, más.
    float lado = (hash21(vec2(float(k) + semilla, ciclo)) - 0.5) * 0.5 * hc / ${7 .toFixed(2)};
    float xc = vDer * ${R.toFixed(3)} * pow(hc, 1.3) + lado;
    vec2 r = vec2(0.45 + 0.5 * hc, 0.35 + 0.14 * hc);
    float d = length((pc - vec2(xc, hc)) / r);
    float v = (1.0 - smoothstep(0.55, 1.0, d)) * (1.0 - smoothstep(0.55, 1.0, fase));
    e = max(e, v);
  }
  // El ruido (que sube con el humo) deshilacha las orillas.
  float hilo = fbm(vec2((pc.x - x0) * 2.2 + semilla, h * 1.8 - uTiempo * 1.6 + semilla * 3.1));
  e *= smoothstep(0.25, 0.5, hilo + 0.25 * (1.0 - h / ${7 .toFixed(2)}));
  // Ronda 4b: junto al título que se ve, el humo se deshace antes de su caja (en el centro de la celda común).
  vec2 uvP = vClip.xy / vClip.w * 0.5 + 0.5;
  if (uRejillaPantalla.z > 0.5) {
    vec2 res = gl_FragCoord.xy / max(uvP, vec2(1e-4));
    uvP += ((c + 0.5) * uRejillaPantalla.xy - gl_FragCoord.xy) / res;
  }
  if (uVisibleTitulo > 0.0) {
    vec2 fuera = max(uCajaTitulo.xy - uvP, uvP - uCajaTitulo.zw);
    e *= smoothstep(0.0, ${Te.toFixed(3)}, max(fuera.x, fuera.y));
  }
  // Letras sueltas: la celda lleva letra si su sorteo (que sube con el humo) cae bajo la densidad.
  vec2 clave = floor(vec2(pc.x * ${z.toFixed(2)}, (pc.y - uTiempo * ${Se.toFixed(2)}) * ${z.toFixed(2)}));
  float sorteo = hash21(clave + vec2(semilla, 3.7));
  // Junto a la boca casi todas las celdas llevan letra (el tallo se mide); arriba, sueltas.
  if (e < 0.2 || sorteo > e * (1.5 - 0.9 * h / ${7 .toFixed(2)}) - 0.1) discard;
  if (uPaseCelda > 0.5) {
    // Marca: chimenea y altura sobre la boca (r), celda (g), alto de la celda en px (a).
    float altoPx = celda.y / max(length(vec2(dFdx(vLocal.y), dFdy(vLocal.y))), 1e-6);
    gl_FragColor = vec4(${we.toFixed(1)} + 16.0 * vChimenea + min(max(h, 0.0), 15.9), (c.x + 512.0) + 1024.0 * c.y, 3.0, altoPx);
    return;
  }
  // Más alto, más delgado y tenue: la letra baja con la altura además de con la densidad; el sorteo la mueve.
  float t = e * (1.0 - 0.6 * h / ${7 .toFixed(2)}) + (hash21(clave + vec2(9.1, semilla)) - 0.5) * 0.45;
  int i = int(floor(clamp(t, 0.0, 0.999) * ${3 .toFixed(1)}));
  float idx = i == 0 ? ${e[0].toFixed(1)} : (i == 1 ? ${e[1].toFixed(1)} : ${e[2].toFixed(1)});
  vec2 fl = clamp((f - 0.5) * 0.9 + 0.5, 0.0, 1.0);
  float tinta = texture2D(uAtlasTodo, vec2((idx + fl.x) / uNTodo, mix(fl.y, 1.0 - fl.y, uEspejo))).r;
  // Tenue: la letra suelta sobre el fondo, sin velo de celda.
  vec3 col = uColor * (0.6 + 0.4 * e) * (1.0 - 0.45 * h / ${7 .toFixed(2)});
  gl_FragColor = vec4(uFondo + col * tinta, 1.0);
}
`;function Ae(e){let t=ye.map(t=>{let n=e.todo.glifos.indexOf(t);if(n<0)throw Error(`la letra ${t} no está en el atlas`);return n}),n=new N({vertexShader:Oe,fragmentShader:ke(t),uniforms:{...e.comunes,uAtlasTodo:{value:e.todo.textura},uNTodo:{value:e.todo.n},uDensidad:{value:e.densidad},uFondo:{value:e.fondo},uColor:{value:new M().setStyle(be,``)},uPaseCelda:{value:0},uViento:{value:new O(...Ce).normalize()},uCajaTitulo:e.titulo?.uniforms.uCaja??{value:new _(0,0,1,1)},uVisibleTitulo:e.titulo?.uniforms.uVisible??{value:0}},side:2,transparent:!0});n.userData.directo=!0,n.userData.mezclaDirecta=!0;let r=new L(De(e.bocas),n);return r.name=`humo`,r.frustumCulled=!0,r.renderOrder=1001,r}var je=[[0,-16],[1.8,-8],[-1.2,0],[1.2,8],[0,16]],B=.25,Me=3.2,Ne=2.8,V=1.3,Pe=[.15,.8],Fe=1.8,Ie=[`casa_a`,`casa_b`,`casa_c`,`casa_d`],Le=[`carreta`,`cajas`,`cerca_tramo`,`enredadera_1`,`enredadera_2`,`farol`,`pozo`,`carreta_mano`],Re=[`arbol_alto`,`arbol_joven`],ze=[`roca_grande`,`roca_media`,`rocas_grupo`],Be=.6,Ve=Object.freeze({casa_a:{ancho:6,fondo:5,alto:5},casa_b:{ancho:6.5,fondo:5.5,alto:7.5},casa_c:{ancho:7,fondo:6,alto:8},casa_d:{ancho:5,fondo:5,alto:6.5},carreta:{ancho:2.4,fondo:1.4,alto:1.4},cajas:{ancho:1.2,fondo:1.2,alto:1.2},cerca_tramo:{ancho:2,fondo:.2,alto:1},enredadera_1:{ancho:1.2,fondo:.15,alto:2.4},enredadera_2:{ancho:.9,fondo:.15,alto:3},farol:{ancho:.4,fondo:.4,alto:3},pozo:{ancho:1.8,fondo:1.8,alto:2.6},carreta_mano:{ancho:1.2,fondo:2.22,alto:1.02},arbol_alto:{ancho:5.02,fondo:3.89,alto:7.7},arbol_joven:{ancho:2.94,fondo:1.8,alto:4.22},roca_grande:{ancho:2.12,fondo:1.37,alto:1.08},roca_media:{ancho:.8,fondo:1.05,alto:.59},rocas_grupo:{ancho:2.05,fondo:1.52,alto:.54}}),H=e=>typeof e==`number`&&Number.isFinite(e)&&e>0;function He(e){let t={};for(let[e,n]of Object.entries(Ve))t[e]={...n};if(typeof e!=`object`||!e)return{medidas:t,origen:`provisional`,provisionales:Object.keys(t)};let n=e,r=new Set;for(let[e,i]of Object.entries(n)){if(!(e in Ve))continue;let n=i??{};if(!H(n.ancho)||!H(n.fondo)||!H(n.alto))throw Error(`recetas.json: medidas inválidas en "${e}"`);let a={ancho:Number(n.ancho),fondo:Number(n.fondo),alto:Number(n.alto)};H(n.triangulos)&&(a.triangulos=Number(n.triangulos)),t[e]=a,r.add(e)}return{medidas:t,origen:`recetas.json`,provisionales:Object.keys(t).filter(e=>!r.has(e))}}function Ue(e,t){let n=t=>e(Math.min(1,Math.max(0,t))),r=Math.min(.01,B/t),[i,a]=n(0),[o,s]=n(r),c=Math.hypot(o-i,s-a),[l,u]=n(1-r),[d,f]=n(1),p=Math.hypot(d-l,f-u),m=[],h=Math.round(14/B);for(let e=h;e>0;e--)m.push(i-(o-i)/c*e*B,a-(s-a)/c*e*B);let g=Math.ceil(t/B);for(let e=0;e<=g;e++)m.push(...n(e/g));let _=Math.round(40/B);for(let e=1;e<=_;e++)m.push(d+(d-l)/p*e*B,f+(f-u)/p*e*B);return Float64Array.from(m)}function We(e){let t=Math.cos(e.giro),n=Math.sin(e.giro),r=e.ancho/2,i=e.fondo/2;return[[-r,-i],[r,-i],[r,i],[-r,i]].map(([r,i])=>[e.x+r*t+i*n,e.z-r*n+i*t])}function Ge(e,t,n){let r=Math.cos(e.giro),i=Math.sin(e.giro),a=t-e.x,o=n-e.z;return[a*r-o*i,a*i+o*r]}function Ke(e,t,n=0,r=0){let i=Math.max(0,Math.abs(e)-n),a=Math.max(0,Math.abs(t)-r);return Math.hypot(i,a)}function U(e,t,n,r,i,a){let o=i-n,s=a-r,c=o*o+s*s,l=c>0?Math.min(1,Math.max(0,((e-n)*o+(t-r)*s)/c)):0;return Math.hypot(e-n-l*o,t-r-l*s)}function W(e,t,n,r,i,a){let o=0,s=1,c=n-e,l=r-t;for(let[n,r]of[[-c,e+i],[c,i-e],[-l,t+a],[l,a-t]])if(n===0){if(r<0)return!1}else{let e=r/n;if(n<0?o=Math.max(o,e):s=Math.min(s,e),o>s)return!1}return!0}function G(e,t){let n=t.ancho/2,r=t.fondo/2,i=[];for(let n=0;n<e.length;n+=2)i.push(Ge(t,e[n],e[n+1]));let a=1/0;for(let e=0;e<i.length;e++){let[t,o]=i[e];if(a=Math.min(a,Ke(t,o,n,r)),e===0)continue;let[s,c]=i[e-1];if(W(s,c,t,o,n,r))return 0;for(let[e,i]of[[-n,-r],[n,-r],[n,r],[-n,r]])a=Math.min(a,U(e,i,s,c,t,o))}return a}function qe(e,t){let n=We(e),r=We(t);for(let i of[e.giro,t.giro])for(let[e,t]of[[Math.cos(i),-Math.sin(i)],[Math.sin(i),Math.cos(i)]]){let i=n=>n.map(([n,r])=>n*e+r*t),a=i(n),o=i(r);if(Math.max(...a)<=Math.min(...o)||Math.max(...o)<=Math.min(...a))return!0}return!1}function K(e,t){if(!qe(e,t))return 0;let n=1/0;for(let[r,i]of[[e,t],[t,e]])for(let[e,t]of We(i)){let[i,a]=Ge(r,e,t);n=Math.min(n,Ke(i,a,r.ancho/2,r.fondo/2))}return n}function Je(e){let t=e*0x9e3779b1>>>0;return()=>{t=t+0x6d2b79f5>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ye({eje:e,medidas:t,semilla:n}){let r=Je(n),i=e.length/2,a=new Float64Array(i);for(let t=1;t<i;t++)a[t]=a[t-1]+Math.hypot(e[2*t]-e[2*t-2],e[2*t+1]-e[2*t-1]);let o=a[i-1];function s(t){let n=0;for(;n<i-2&&a[n+1]<t;)n++;let r=Math.min(1,Math.max(0,(t-a[n])/Math.max(1e-9,a[n+1]-a[n]))),o=e[2*n]+r*(e[2*n+2]-e[2*n]),s=e[2*n+1]+r*(e[2*n+3]-e[2*n+1]),c=Math.max(0,n-2),l=Math.min(i-1,n+3),u=e[2*l]-e[2*c],d=e[2*l+1]-e[2*c+1],f=Math.hypot(u,d)||1;return{x:o,z:s,tx:u/f,tz:d/f,nx:-d/f,nz:u/f}}let c=Me/2,l=o-14-40,u=o-4,d=14+l*.45,f=Fe,p=14+l*Pe[0],m=14+l*Pe[1],h=e=>e>=p-6&&e<=m+6,g=[],_=[...Ie];for(let e=_.length-1;e>0;e--){let t=Math.floor(r()*(e+1));[_[e],_[t]]=[_[t],_[e]]}let v={1:8,"-1":10.5},y=0;for(let n=0;n<200;n++){let n=v[1]<=v[-1]?1:-1;if(v[String(n)]>u)break;let i=_[y%_.length],a=.92+.16*r(),o=v[String(n)];if(n===1&&o<d+f){let e=_.map((e,t)=>_[(y+t)%_.length]).find(e=>o+t[e].ancho*a<=d-f);e?i=e:o=d+f+.5}let c=t[i],l=c.ancho*a,p=c.fondo*a,m=(r()-.5)*.2,b=r(),x=2.2+p/2+.05+b*(h(o)?.2:.7),S=o+l/2,C=null;for(let t=0;t<80&&S+l/2<=u;t++){let t=s(S),r=Math.atan2(-n*t.nx,-n*t.nz)+m,o={receta:i,x:t.x+n*t.nx*x,z:t.z+n*t.nz*x,giro:r,desvio:m,escala:a,ancho:l,fondo:p,alto:c.alto*a,lado:n};if(G(e,o)<2.2+1e-6)x+=.15;else if(g.some(e=>K(e,o)<2.8))S+=.5;else{C=o;break}}if(!C){v[String(n)]=1/0;continue}g.push(C),y++;let w=r();v[String(n)]=S+l/2+Ne+w*(h(S)?.2:.8)}let b=[...Ie].sort((e,n)=>t[e].ancho-t[n].ancho);for(let n=p-4;n<=m+4;n+=.5)for(let i of[1,-1])if(!(i===1&&Math.abs(n-d)<4.8))for(let a of b){let o=.92+.16*r(),c=t[a],l=(r()-.5)*.2,u=s(n),d=c.fondo*o,f={receta:a,x:0,z:0,giro:Math.atan2(-i*u.nx,-i*u.nz)+l,desvio:l,escala:o,ancho:c.ancho*o,fondo:d,alto:c.alto*o,lado:i},p=2.2+d/2+.05;for(let t=0;t<20&&G(e,{...f,x:u.x+i*u.nx*p,z:u.z+i*u.nz*p})<2.2+1e-6;t++)p+=.15;if(f.x=u.x+i*u.nx*p,f.z=u.z+i*u.nz*p,!(G(e,f)<2.2+1e-6)&&!g.some(e=>K(e,f)<2.8)){g.push(f);break}}let x=[];function S(n,r,i,a,l,u=1){let d=t[n],f=d.ancho*u,p=d.fondo*u;for(let t=0;t<24;t++){let m=r+(t%2==0?1:-1)*Math.ceil(t/2)*.5;if(m<1||m>o-1)continue;let h=s(m),_=l(h),v=Math.abs(Math.cos(_)*h.nx-Math.sin(_)*h.nz),y=Math.abs(Math.sin(_)*h.nx+Math.cos(_)*h.nz),b=c+a+(v*f+y*p)/2,S={receta:n,x:h.x+i*h.nx*b,z:h.z+i*h.nz*b,giro:_,escala:u,ancho:f,fondo:p,alto:d.alto*u};if(G(e,S)<1.8||g.some(e=>K(e,S)<.2))continue;let C=e=>e.receta===`cerca_tramo`&&n===`cerca_tramo`?.02:.1;if(!x.some(e=>!e.receta.startsWith(`enredadera`)&&K(e,S)<C(e)))return x.push(S),S}return null}let C=e=>t=>Math.atan2(-e*t.nx,-e*t.nz),w=e=>Math.atan2(-e.tz,e.tx);S(`pozo`,d,1,1.4,C(1));for(let e of[.06,.18,.3,.42,.54,.66,.78,.9])S(`farol`,14+l*e,1,.25,C(1));let T=t.carreta,E=T.fondo>T.ancho?Math.PI/2:0;S(`carreta`,14+l*.3,-1,.5,e=>w(e)+E+.15);for(let[e,t]of[[.22,1],[.7,-1],[.8,1]])S(`cajas`,14+l*e,t,.4,()=>r()*Math.PI,.9+.2*r());let D=t.cerca_tramo.ancho+.06;for(let e of[1,-1])for(let t=0;t<2;t++)S(`cerca_tramo`,6.5-t*D,e,.6,w);for(let e=8;e<u;e+=6)S(`cerca_tramo`,e,r()<.5?1:-1,.9,w);for(let e=16,t=0;e<o-2;e+=4,t++)S(t%3==2?`cajas`:`cerca_tramo`,e,t%2==0?1:-1,.7,t%3==2?()=>r()*Math.PI:w,t%3==2?.9:1);return g.forEach((e,n)=>{if(n%2!=0)return;let r=n%4==0?`enredadera_1`:`enredadera_2`,i=t[r],a=(n%3==0?1:-1)*Math.max(0,e.ancho/2-i.ancho/2-.3),o=e.fondo/2+i.fondo/2,s=Math.cos(e.giro),c=Math.sin(e.giro);x.push({receta:r,x:e.x+a*s+o*c,z:e.z-a*c+o*s,giro:e.giro,escala:1,ancho:i.ancho,fondo:i.fondo,alto:i.alto,casa:n})}),{casas:g,utileria:x}}var Xe=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)},Ze=4;function Qe(e){let t=(e,t)=>.16*Math.sin(e*.09+1.3)*Math.cos(t*.07+.4)+.06*Math.sin(e*.21+t*.13+2)+1.4*Xe((Math.abs(e)-20)/22);function n(n,r){let i=0;for(let t of e){let[e,a]=Ge(t,n,r),o=Ke(e,a,t.ancho/2+V,t.fondo/2+V);if(o<Ze&&(i=Math.max(i,1-Xe(o/Ze))),i>=1)break}return t(n,r)*(1-i)}return{altura:n,piso:e.map(()=>0)}}function $e({eje:e,medidas:t,semilla:n,casas:r,utileria:i}){let a=Je(n*7919+13),o=e.length/2,s=new Float64Array(o);for(let t=1;t<o;t++)s[t]=s[t-1]+Math.hypot(e[2*t]-e[2*t-2],e[2*t+1]-e[2*t-1]);let c=s[o-1];function l(t){let n=0;for(;n<o-2&&s[n+1]<t;)n++;let r=Math.min(1,Math.max(0,(t-s[n])/Math.max(1e-9,s[n+1]-s[n]))),i=e[2*n]+r*(e[2*n+2]-e[2*n]),a=e[2*n+1]+r*(e[2*n+3]-e[2*n+1]),c=Math.max(0,n-2),l=Math.min(o-1,n+3),u=e[2*l]-e[2*c],d=e[2*l+1]-e[2*c+1],f=Math.hypot(u,d)||1;return{x:i,z:a,nx:-d/f,nz:u/f}}let u=c-14-40,d=[];function f(n,o,s,u,f,m){let h=t[n],g=a()*Math.PI*2,_=.9+.2*a();for(let t=0;t<42;t++){let a=o+(t%2==0?1:-1)*Math.ceil(t/2)*.7;if(a<1||a>c-1)continue;let v=l(a),y=u+Math.floor(t/6)*f,b={receta:n,x:v.x+s*v.nx*y,z:v.z+s*v.nz*y,giro:g,escala:_,ancho:h.ancho*_,fondo:h.fondo*_,alto:h.alto*_};if(!(G(e,b)<2.2)&&!(m&&G(e,{x:b.x,z:b.z,giro:0,ancho:0,fondo:0})<3.1)&&!(m?p(b):[...r,...i,...d].some(e=>K(e,b)<.3)))return d.push(b),!0}return!1}function p(e){let t={x:e.x,z:e.z,giro:0,ancho:0,fondo:0},n={...e,ancho:Math.max(0,e.ancho-2*Be),fondo:Math.max(0,e.fondo-2*Be)};return r.some(e=>K(e,t)<.600001||K(e,n)<.05)||i.some(e=>K(e,t)<.1)||i.some(t=>(t.receta===`farol`||t.receta===`pozo`)&&K(t,e)<.1)?!0:d.some(t=>Re.includes(t.receta)?K({...t,ancho:Math.max(0,t.ancho-1.2),fondo:Math.max(0,t.fondo-1.2)},n)<.1:K(t,e)<.3)}let m=t.arbol_joven,h=-1/0;for(let t=14;t<c-40&&d.length<4;t+=.5){if(t-h<9)continue;let n=l(t),r=2.2+m.ancho/2+.05,i={receta:`arbol_joven`,x:n.x-n.nx*r,z:n.z-n.nz*r,giro:Math.atan2(n.nx,n.nz)+Math.PI/2,escala:1,ancho:m.ancho,fondo:m.fondo,alto:m.alto};G(e,i)<2.2||G(e,{x:i.x,z:i.z,giro:0,ancho:0,fondo:0})<3.1||p(i)||(d.push(i),h=t)}for(let e=0;e<8&&d.length<8;e++){let n=14+u*(.02+.94*(e+.5)/8)+(a()-.5)*3,r=e%3==2?`arbol_joven`:`arbol_alto`,i=t[r];f(r,n,-1,2.5+Math.max(i.ancho,i.fondo)/2+a(),1,!0)||f(r,n,-1,14.6+a()*3,1.5,!0)}let g=0;for(let e of[.56,.64,.84,.92,1.04]){if(g>=4)break;let n=t.roca_media;f(`roca_media`,14+u*e,-1,2.25+Math.max(n.ancho,n.fondo)/2,.25,!1)&&g++}let _=[`roca_grande`,`roca_media`,`rocas_grupo`,`roca_media`];for(let e=0;e<13&&!(d.filter(e=>ze.includes(e.receta)).length>=13);e++){let n=14+u*(.03+.94*(e+.5)/13)+(a()-.5)*2,r=_[e%_.length],i=t[r];f(r,n,-1,2.7+Math.max(i.ancho,i.fondo)/2+a(),1.2,!1)}return f(`roca_media`,20,1,5.3,.25,!1),f(`arbol_joven`,56,-1,2.5+Math.max(m.ancho,m.fondo)/2,.5,!0),d}var et=`/ascua/modelos/aldea.glb`,q=Object.freeze({yeso:s.yeso,madera:s.madera,teja:s.teja,piedra:s.piedra,metal:s.metal,hoja:s.follaje,vidrio:s.vidrio}),J=Object.freeze({copa:s.follaje,tronco:s.madera}),tt=Object.keys(q),Y=Object.keys(J),nt=[...tt,...Y];function rt(e){return Object.hasOwn(q,e)||Object.hasOwn(J,e)}function it(e){if(!rt(e))throw Error(`material de la aldea fuera del contrato: "${e}"`);return e in J?J[e]:q[e]}var at=Object.freeze({yeso:`#d8c8a8`,madera:`#6a4a30`,teja:`#a0503a`,piedra:`#8a8278`,metal:`#3a3a40`,hoja:`#4a7a3a`,vidrio:`#ffd890`,copa:`#8c3626`,tronco:`#2b1d14`});function ot(e,t){let n=new S,r=e.getAttribute(`position`);n.setAttribute(`position`,r.clone());let i=e.getAttribute(`normal`);i&&n.setAttribute(`normal`,i.clone());let a=e.getAttribute(`color`),o=new Float32Array(r.count*3).fill(1);if(a)for(let e=0;e<r.count;e++)o.set([a.getX(e),a.getY(e),a.getZ(e)],e*3);n.setAttribute(`color`,new y(o,3));let s=e.getIndex();return s?n.setIndex(s.clone()):n.setIndex([...Array(r.count).keys()]),n.applyMatrix4(t),i||n.computeVertexNormals(),n}function st(e,t){e.updateMatrixWorld(!0);let n=new Map,r=new g,i=new g;for(let a of t){let t=e.getObjectByName(a);if(!t)throw Error(`el modelo de la aldea no tiene la receta "${a}"`);r.copy(t.matrixWorld).invert();let o=new Map,s=new Map,c=e=>{for(let n=e;n&&n!==t;n=n.parent)if(n.name.startsWith(`chimenea`))return!0;return!1},l={};if(t.traverse(e=>{if(e.name.startsWith(`ancla_`)){let t=e.name.replace(/_\d+$/,``);l[t]=new F().setFromMatrixPosition(i.multiplyMatrices(r,e.matrixWorld));return}let t=e;if(!t.isMesh)return;let n=Array.isArray(t.material)?t.material:[t.material];if(n.length!==1)throw Error(`receta "${a}": una malla con varios materiales`);let u=n[0].name;if(!rt(u))throw Error(`receta "${a}": material fuera del contrato "${u}"`);let d=c(t)?s:o,f=d.get(u)??[];f.push(ot(t.geometry,i.multiplyMatrices(r,t.matrixWorld))),d.set(u,f)}),o.size===0)throw Error(`la receta "${a}" no tiene mallas`);let d=new u,f=e=>[...e.entries()].sort(([e],[t])=>nt.indexOf(e)-nt.indexOf(t)).map(([e,t])=>{let n=t.length===1?t[0]:v(t);if(t.length>1)for(let e of t)e.dispose();return n.computeBoundingBox(),d.union(n.boundingBox),{material:e,geometria:n}}),p=f(o),m=f(s);n.set(a,m.length?{partes:p,anclas:l,caja:d,chimeneas:m}:{partes:p,anclas:l,caja:d})}return n}async function ct(e=et){return(await new i().parseAsync(await n(e),``)).scene}function X(e,t,n){e.translate(...n);let r=e.getAttribute(`position`).count,i=new M(at[t]),a=new Float32Array(r*3);for(let e=0;e<r;e++)i.toArray(a,e*3);return e.setAttribute(`color`,new y(a,3)),new L(e,new l({name:t,vertexColors:!0}))}function lt(e,t,n){let r=e/2,i=n/2,a=[-r,0,i,r,0,i,r,t,0,-r,0,i,r,t,0,-r,t,0,r,0,-i,-r,0,-i,-r,t,0,r,0,-i,-r,t,0,r,t,0,r,0,i,r,0,-i,r,t,0,-r,0,-i,-r,0,i,-r,t,0],o=new S;return o.setAttribute(`position`,new k(a,3)),o.computeVertexNormals(),o}function ut(e){let t=new j,n=(e,n,r)=>{let i=new j;i.name=e,i.add(...n);for(let[e,t]of Object.entries(r)){let n=new d;n.name=e,n.position.set(...t),i.add(n)}t.add(i)};for(let t of[`casa_a`,`casa_b`,`casa_c`,`casa_d`]){let{ancho:r,fondo:i,alto:a}=e[t],o=a*.58,s=t===`casa_a`||t===`casa_d`?1:2,c=[];for(let e=0;e<s;e++)for(let t of[-.3,.3])c.push(X(new x(.8,.8,.08),`vidrio`,[t*r,1.5+e*2.4,i/2+.02]));n(t,[X(new x(r,o,i),`yeso`,[0,o/2,0]),X(new x(r+.1,.4,i+.1),`piedra`,[0,.2,0]),X(lt(r+.5,a-o,i+.5),`teja`,[0,o,0]),X(new x(1.1,2.1,.12),`madera`,[0,1.05,i/2+.04]),X(new x(.6,a*.35,.6),`piedra`,[r*.3,a*.8,-i*.2]),...c],{ancla_puerta:[0,0,i/2],ancla_humo:[r*.3,a*.98,-i*.2]})}let r=(t,n)=>{let{ancho:r,fondo:i,alto:a}=e[t];return X(new x(r,a,i),n,[0,a/2,0])};n(`carreta`,[r(`carreta`,`madera`)],{}),n(`carreta_mano`,[r(`carreta_mano`,`madera`)],{}),n(`cajas`,[r(`cajas`,`madera`)],{}),n(`cerca_tramo`,[r(`cerca_tramo`,`madera`)],{}),n(`enredadera_1`,[r(`enredadera_1`,`hoja`)],{}),n(`enredadera_2`,[r(`enredadera_2`,`hoja`)],{});let i=e.farol;n(`farol`,[X(new x(.12,i.alto-.4,.12),`metal`,[0,(i.alto-.4)/2,0]),X(new x(.35,.4,.35),`vidrio`,[0,i.alto-.2,0])],{ancla_luz:[0,i.alto-.2,0]});let a=e.pozo;return n(`pozo`,[X(new E(a.ancho/2,a.ancho/2,.9,12),`piedra`,[0,.45,0]),X(lt(a.ancho,.6,a.fondo),`madera`,[0,a.alto-.6,0])],{}),t}var dt=.6;function ft(e){let t=e.getAttribute(`position`);if(!t)return[];let n=e.getIndex(),r=(n?n.count:t.count)/3,i=e=>n?n.getX(e):e,a=new F,o=new F,s=new F,c=[];for(let e=0;e<r;e++){a.fromBufferAttribute(t,i(3*e)),o.fromBufferAttribute(t,i(3*e+1)),s.fromBufferAttribute(t,i(3*e+2));let n=new F().crossVectors(o.clone().sub(a),s.clone().sub(a)),r=n.length()/2;r<1e-6||c.push({cx:(a.x+o.x+s.x)/3,cy:(a.y+o.y+s.y)/3,cz:(a.z+o.z+s.z)/3,area:r,n})}let l=c.map((e,t)=>t),u=e=>{let t=e;for(;l[t]!==t;)t=l[t];for(;l[e]!==t;)[e,l[e]]=[l[e],t];return t};for(let e=0;e<c.length;e++)for(let t=e+1;t<c.length;t++)Math.hypot(c[e].cx-c[t].cx,c[e].cy-c[t].cy,c[e].cz-c[t].cz)<dt&&(l[u(e)]=u(t));let d=new Map;c.forEach((e,t)=>{let n=u(t),r=d.get(n)??[];r.push(t),d.set(n,r)});let f=[];for(let e of d.values()){let t=0,n=0,r=0,i=0,a=new F,o=c[e.reduce((e,t)=>c[t].area>c[e].area?t:e,e[0])].n;for(let s of e){let e=c[s];t+=e.area,n+=e.cx*e.area,r+=e.cy*e.area,i+=e.cz*e.area,a.addScaledVector(e.n,e.n.dot(o)>=0?1:-1)}n/=t,r/=t,i/=t;let s=Math.hypot(a.x,a.z);if(s<.5*a.length())continue;let l=a.x/s,u=a.z/s;l*n+u*i<0&&(l=-l,u=-u),f.push({x:n,y:r,z:i,nx:l,nz:u})}return f}function pt(e,t,n,r){let i=[];for(let a of e){let e=Math.cos(a.giro),o=Math.sin(a.giro);for(let s of t.get(a.receta)??[]){let t=s.y*a.escala,c=a.x+(s.x*e+s.z*o)*a.escala,l=a.z+(-s.x*o+s.z*e)*a.escala,u=s.nx*e+s.nz*o,d=-s.nx*o+s.nz*e;if(r&&u*r.x+d*r.z>0)continue;let f=.9+.35*t,p=c+u*f,m=l+d*f;i.push({x:p,y:n(p,m),z:m,radio:1+.15*t,tipo:`ventana`})}}return i}var mt=.04;function ht(e,t=6,n=mt){if(e.length<2||e.length%2)throw Error(`regionCampo: el eje debe traer pares x, z`);let r=1/0,i=-1/0,a=1/0,o=-1/0;for(let t=0;t<e.length;t+=2)r=Math.min(r,e[t]),i=Math.max(i,e[t]),a=Math.min(a,e[t+1]),o=Math.max(o,e[t+1]);let s=Math.ceil((i-r+2*t)/n),c=Math.ceil((o-a+2*t)/n);return{x0:r-t,z0:a-t,tamX:s*n,tamZ:c*n,ancho:s,alto:c}}function gt(e){return(e.ancho*e.alto+262144)*4}var _t=`
float hSuelo(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float rSuelo(vec2 p) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hSuelo(i), hSuelo(i + vec2(1.0, 0.0)), f.x), mix(hSuelo(i + vec2(0.0, 1.0)), hSuelo(i + vec2(1.0, 1.0)), f.x), f.y);
}
float fSuelo(vec2 p) {
  return 0.5 * rSuelo(p) + 0.25 * rSuelo(p * 2.03 + 1.7) + 0.125 * rSuelo(p * 4.01 + 3.1) + 0.125 * rSuelo(p * 8.03 + 5.3);
}
float rPer(vec2 p, float per) {
  vec2 i = floor(p);
  vec2 f = fract(p);
  f = f * f * (3.0 - 2.0 * f);
  return mix(mix(hSuelo(mod(i, per)), hSuelo(mod(i + vec2(1.0, 0.0), per)), f.x),
    mix(hSuelo(mod(i + vec2(0.0, 1.0), per)), hSuelo(mod(i + vec2(1.0, 1.0), per)), f.x), f.y);
}
float fPer(vec2 p, float per) {
  return 0.5 * rPer(p, per) + 0.25 * rPer(p * 2.0 + 1.7, per * 2.0) + 0.125 * rPer(p * 4.0 + 3.1, per * 4.0)
    + 0.125 * rPer(p * 8.0 + 5.3, per * 8.0);
}`,vt=`
void main() { gl_Position = vec4(position.xy, 0.0, 1.0); }`,yt=`
${_t}
void main() {
  vec2 uv = gl_FragCoord.xy / ${512 .toFixed(1)};
  // Empedrado (Voronoi periódico): juntas oscuras entre piedras y un brillo propio por piedra.
  vec2 g = uv * ${16 .toFixed(1)};
  vec2 gi = floor(g);
  vec2 gf = fract(g);
  float d1 = 8.0;
  float d2 = 8.0;
  float idP = 0.0;
  for (int j = -1; j <= 1; j++)
    for (int i = -1; i <= 1; i++) {
      vec2 o = vec2(float(i), float(j));
      vec2 c = mod(gi + o, ${16 .toFixed(1)});
      vec2 r = o + vec2(hSuelo(c), hSuelo(c + 17.3)) - gf;
      float d = dot(r, r);
      if (d < d1) {
        d2 = d1;
        d1 = d;
        idP = hSuelo(c + 5.1);
      } else if (d < d2) {
        d2 = d;
      }
    }
  float junta = smoothstep(0.03, 0.16, sqrt(d2) - sqrt(d1));
  // Matas del pasto (~1.2 ciclos por m) y borde de los charcos (~1.6 por m), periódicos en el mosaico.
  float mata = fPer(uv * 6.0 + 11.0, 6.0);
  float borde = fPer(uv * 8.0 + 21.0, 8.0);
  gl_FragColor = vec4(junta, idP, mata, borde);
}`,bt=`
attribute float aCalle;
uniform vec2 uMin;
uniform vec2 uTam;
varying float vCalle;
varying vec2 vMundo;
void main() {
  vCalle = aCalle;
  vMundo = position.xz;
  gl_Position = vec4((position.xz - uMin) / uTam * 2.0 - 1.0, 0.0, 1.0);
}`,Z=`
${_t}
varying float vCalle;
varying vec2 vMundo;
void main() {
  vec2 w = vMundo;
  // Borde irregular entre la calle y el pasto; tierra suelta entre las piedras; manchas de la calle.
  float calle = smoothstep(0.4, 0.6, vCalle + (fSuelo(w * 1.1) - 0.5) * 0.8);
  float suelta = smoothstep(0.42, 0.3, fSuelo(w * 0.45 + 7.0));
  float mancha = smoothstep(0.55, 0.75, fSuelo(w * 0.35 + 3.0));
  gl_FragColor = vec4(calle, suelta, mancha, 1.0);
}`;function xt(e,t,n){if(gt(n)>8388608)throw Error(`hornearSuelo: el suelo pasa del tope de memoria`);let r={depthBuffer:!1,generateMipmaps:!1,minFilter:o,magFilter:o,type:I,format:A},i=new me(512,512,{...r,wrapS:de,wrapT:de}),a=new me(n.ancho,n.alto,r),s=new T({glslVersion:`100`,vertexShader:`precision highp float;\nattribute vec3 position;${vt}`,fragmentShader:`precision highp float;${yt}`,depthTest:!1,depthWrite:!1}),c=new T({glslVersion:`100`,uniforms:{uMin:{value:new O(n.x0,n.z0)},uTam:{value:new O(n.tamX,n.tamZ)}},vertexShader:`precision highp float;\nattribute vec3 position;${bt}`,fragmentShader:`precision highp float;${Z}`,depthTest:!1,depthWrite:!1,side:2}),l=new C(2,2),u=new ie,d=new L(l,s);d.frustumCulled=!1,u.add(d);let f=new p,m=e.getRenderTarget(),h=e.getClearColor(new M),g=e.getClearAlpha();try{e.setClearColor(0,0),e.setRenderTarget(i),e.clear(),e.render(u,f),d.geometry=t,d.material=c,e.setRenderTarget(a),e.clear(),e.render(u,f)}finally{e.setRenderTarget(m),e.setClearColor(h,g),l.dispose(),s.dispose(),c.dispose()}return{losa:i.texture,campo:a.texture,liberar(){i.dispose(),a.dispose()}}}var St=Object.values([ve])[0]??null,Ct=38,wt=10,Tt=10,Q=.55,Et=`#f0a028`,Dt=.42,Ot=1.25,kt=`#9e9178`,At=32,jt=new M(`#ffa850`),Mt={apaisado:.6,vertical:.4},Nt=2.2,Pt=400,Ft=6,It=new F(-.6,.62,.6),Lt=7,Rt=2.2,zt=`#6a7894`,Bt=16,Vt=[{cerca:[-.837,8.756],mover:[0,-2],radio:1.5}],Ht=[{cerca:[-2.789,20.453],radio:.7}];function Ut(e,t){return t.find(t=>(t.cerca[0]-e.x)**2+(t.cerca[1]-e.z)**2<.3**2)}var Wt={borde:`#d98a3a`,centro:`#f6dcab`,radio:2.5,fuerza:.2,caida:.12},Gt=.35,Kt=.15,qt=.3,Jt=[[1,1],[1,-1],[-1,1],[-1,-1]],Yt={color:`#ff9a3c`,intensidad:4,alcance:6,caida:1.6},Xt=new F(0,.3,0),Zt=.45,Qt=new F(0,.25,0),$t={apaisado:33,vertical:33},en={apaisado:{cerca:1.95,lejos:1.92},vertical:{cerca:1.78,lejos:2}},tn={apaisado:{fov:34,cerca:{dist:6.4,incl:5,az:4,ade:.2,alto:1.5,lat:0},lejos:{dist:11,incl:42,az:8,ade:1.8,alto:.6,lat:0}},vertical:{fov:62,cerca:{dist:4.6,incl:14,az:2,ade:.3,alto:1.4,lat:-.5},lejos:{dist:11,incl:42,az:8,ade:3,alto:.4,lat:-.8}}},nn={pastoOscuro:`#2e6a38`,pastoClaro:`#5a8e44`,tierra:`#86847c`,flores:[`#e8e6dc`,`#b8281c`,`#d8b030`]};function rn(e,t,n){let r=e=>new M(e);e.onBeforeCompile=e=>{e.uniforms.uCharcos=t.uCharcos,e.uniforms.uNCharcos=t.uNCharcos,e.uniforms.uCharcoTea=t.uCharcoTea,e.uniforms.uTeaBorde={value:r(Wt.borde).multiplyScalar(Bt*Wt.fuerza)},e.uniforms.uTeaCentro={value:r(Wt.centro).multiplyScalar(Bt*Wt.fuerza)},e.uniforms.uLuzCharco={value:jt.clone().multiplyScalar(Bt)},e.uniforms.uPastoOscuro={value:r(nn.pastoOscuro)},e.uniforms.uPastoClaro={value:r(nn.pastoClaro)},e.uniforms.uTierra={value:r(nn.tierra)},e.uniforms.uFlores={value:nn.flores.map(r)},e.uniforms.uLosa={value:n.losa},e.uniforms.uCampo={value:n.campo},e.uniforms.uCampoMin={value:new O(n.region.x0,n.region.z0)},e.uniforms.uCampoTam={value:new O(n.region.tamX,n.region.tamZ)},e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
attribute float aCalle;
varying float vCalle;
varying vec3 vMundoCharco;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vCalle = aCalle;
vMundoCharco = (modelMatrix * vec4(transformed, 1.0)).xyz;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vMundoCharco;
varying float vCalle;
uniform vec4 uCharcos[${At}];
uniform int uNCharcos;
uniform vec3 uLuzCharco;
uniform vec4 uCharcoTea;
uniform vec3 uTeaBorde;
uniform vec3 uTeaCentro;
uniform vec3 uPastoOscuro;
uniform vec3 uPastoClaro;
uniform vec3 uTierra;
uniform vec3 uFlores[3];
float claseSuelo = 1.0;
float luzCharcoSuelo = 0.0;
${_t}
uniform sampler2D uLosa;
uniform sampler2D uCampo;
uniform vec2 uCampoMin;
uniform vec2 uCampoTam;`).replace(`#include <color_fragment>`,`{
  vec2 w = vMundoCharco.xz;
  // Patrón horneado (sueloAldea.js): calle, tierra suelta y manchas del campo; juntas, piedra y matas del mosaico.
  vec3 campo = texture2D(uCampo, (w - uCampoMin) / uCampoTam).rgb;
  vec4 losa = texture2D(uLosa, w / ${5 .toFixed(1)});
  float calle = campo.r;
  float piedra = mix(0.72, 1.18, losa.g) * mix(0.3, 1.0, max(losa.r, campo.g));
  float grano = 0.6 + 0.8 * hSuelo(floor(w * 22.0));
  vec3 colTierra = uTierra * piedra * (1.0 - 0.5 * campo.b) * grano;
  // Pasto: matas de verde distinto y briznas sueltas (grano fino).
  vec3 colPasto = mix(uPastoOscuro, uPastoClaro, losa.b) * (0.7 + 0.6 * hSuelo(floor(w * 18.0) + 3.3));
  diffuseColor.rgb = mix(colPasto, colTierra, calle);
  // Clase discreta (el color sí se funde): un valor intermedio se leería como luz de charco (letraSuelo).
  claseSuelo = calle > 0.5 ? 1.0 : 0.5;
  // Flores sueltas en el pasto: una cada pocas celdas, casi todas blancas y unas pocas rojas o amarillas.
  vec2 cf = floor(w * 4.0);
  float hf = hSuelo(cf + 9.7);
  vec2 centroF = (cf + 0.5 + (vec2(hSuelo(cf + 1.3), hSuelo(cf + 2.9)) - 0.5) * 0.5) / 4.0;
  if (calle < 0.2 && hf < 0.07 && length(w - centroF) < 0.045) {
    diffuseColor.rgb = hf < 0.05 ? uFlores[0] : (hf < 0.06 ? uFlores[1] : uFlores[2]);
    claseSuelo = 0.0;
  }
}`).replace(`#include <dithering_fragment>`,`#include <dithering_fragment>
// Clase del suelo y luz de charco en el alfa (letraSuelo): tierra 1 − 0.2·c, pasto 0.5 + 0.2·c, flor 0.2·c.
gl_FragColor.a = claseSuelo + (claseSuelo > 0.75 ? -0.2 : 0.2) * luzCharcoSuelo;`).replace(`#include <opaque_fragment>`,`{
  float luzC = 0.0;
  for (int i = 0; i < ${At}; i++) {
    if (i >= uNCharcos) break;
    vec2 d = vMundoCharco.xz - uCharcos[i].xz;
    float r = uCharcos[i].w;
    // Caída suave (gaussiana ancha) con un núcleo claro al centro (ronda 2c: no un disco plano).
    float q = dot(d, d) / (r * r);
    luzC += 0.75 * exp(-q / 0.35) + 0.6 * exp(-q / 0.05);
  }
  // El charco toma el color del material que ilumina (ronda 2c): pasto → verde cálido amarillento, piedra → ocre.
  vec3 albedoCharco = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11))), 0.15);
  // Borde irregular (ruido del mundo): un charco de luz, no el disco de un reflector.
  luzC *= 0.75 + 0.5 * texture2D(uLosa, vMundoCharco.xz / ${5 .toFixed(1)}).a;
  outgoingLight += albedoCharco * uLuzCharco * min(luzC, 1.5);
  // Charco de la tea (ronda 2g, B): caída suave sin núcleo duro; ámbar oscuro en el borde, claro al centro.
  float luzT = 0.0;
  if (uCharcoTea.w > 0.0) {
    vec2 dT = vMundoCharco.xz - uCharcoTea.xz;
    float qT = dot(dT, dT) / (uCharcoTea.w * uCharcoTea.w);
    luzT = 0.85 * exp(-qT / ${Wt.caida.toFixed(3)});
    outgoingLight += albedoCharco * mix(uTeaBorde, uTeaCentro, exp(-qT / 0.08)) * luzT;
  }
  // En la clase del suelo (letraSuelo) solo cuenta su núcleo: la cola tenue no libra a la sombra de su tinta fría
  // (sin esto la cola dejaba letras grises: L3, familia neutra).
  luzCharcoSuelo = clamp(luzC + luzT * smoothstep(0.15, 0.4, luzT), 0.0, 1.0);
}
#include <opaque_fragment>`)},e.customProgramCacheKey=()=>`suelo-charcos`}function $(e){e.onBeforeCompile=e=>{e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vMundoV;
varying vec3 vNormalV;`).replace(`#include <project_vertex>`,`#include <project_vertex>
vec4 pV = vec4(transformed, 1.0);
vec3 nV = objectNormal;
#ifdef USE_INSTANCING
  pV = instanceMatrix * pV;
  nV = mat3(instanceMatrix) * nV;
#endif
vMundoV = (modelMatrix * pV).xyz;
vNormalV = normalize(mat3(modelMatrix) * nV);`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vMundoV;
varying vec3 vNormalV;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
{
  vec3 nV = normalize(vNormalV);
  float uPared = abs(nV.x) > abs(nV.z) ? vMundoV.z : vMundoV.x;
  vec2 g = vec2(uPared, vMundoV.y) / ${Dt.toFixed(2)};
  vec2 b = abs(fract(g) - 0.5);
  float barra = max(step(0.38, b.x), step(0.38, b.y));
  vec2 celdaV = floor(vec2(uPared, vMundoV.y) / 1.1);
  float h = fract(sin(dot(celdaV + floor(vMundoV.xz * 0.05) * 13.0, vec2(12.9898, 78.233))) * 43758.5453);
  totalEmissiveRadiance *= (1.0 - 0.9 * barra) * mix(0.35, 1.1, h);
  diffuseColor.rgb *= 1.0 - 0.6 * barra;
}`)},e.customProgramCacheKey=()=>`vidrio-travesanos`}function an(e){e.boundingBox||e.computeBoundingBox();let t=e.boundingBox;return new O(t.min.y,t.max.y)}function on(e,t,n){let r=e.onBeforeCompile;e.onBeforeCompile=(i,a)=>{r.call(e,i,a),i.uniforms.uVaivenTau=n,i.uniforms.uCopa={value:t},i.vertexShader=i.vertexShader.replace(`void main() {`,`${ue}\nvoid main() {`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
transformed = vaivenCopa(transformed);`)},e.customProgramCacheKey=()=>`copa-vaiven`}function sn(e){let t=new l({name:e,vertexColors:!0,roughness:e===`metal`?.5:e===`vidrio`?.3:.9,metalness:e===`metal`?.4:0}),n={madera:Ot,metal:2}[e];return n&&t.color.setScalar(n),e===`yeso`&&t.color.set(kt),e===`vidrio`&&(t.emissive.set(Et),t.emissiveIntensity=Q,$(t)),t}var cn=e=>{let t=Math.min(1,Math.max(0,e));return t*t*(3-2*t)};async function ln(n){let{recursos:i}=n,{comunes:o}=i,s=ee(i),l=i.nivel===`alta`,d=new ie;d.fog=new te(`#121522`,.014);let p=new b(34,16/9,.1,220),v=await a({antorcha:!0,luzDura:!0}),x=v.antorcha,S=t({puntos:je,altura:()=>0,zancada:1}),T=Ue(e=>{let t=S.curva.getPointAt(e);return[t.x,t.z]},S.largo),{medidas:E,origen:O}=He(St),k=Ye({eje:T,medidas:E,semilla:Ct}),A=St&&Object.hasOwn(St,`arbol_alto`)?$e({eje:T,medidas:E,semilla:Ct,casas:k.casas,utileria:k.utileria}):[],{altura:j}=Qe(k.casas),ue=t({puntos:je,altura:j,zancada:v.zancada}),de=T.length/2;function fe(e,t){let n=1/0;for(let r=0;r<de;r++){let i=T[2*r]-e,a=T[2*r+1]-t;n=Math.min(n,i*i+a*a)}return Math.sqrt(n)}let N=It.clone().normalize(),me=new M(`#ffeab8`),P=new ce(me,Lt);P.castShadow=!0,P.shadow.bias=-6e-4,P.shadow.normalBias=.04,d.add(P,P.target),d.add(new ne(zt,`#2c2a26`,Rt)),await c();let I=new C(150,150,170,170);I.rotateX(-Math.PI/2),I.translate(0,0,8);let L=I.getAttribute(`position`),ve=new Float32Array(L.count*3),ye=new Float32Array(L.count),be=new M(`#a8a860`),xe=new M(`#6a6a4c`),Se=new M(`#2e4a2c`),Ce=new M(`#4a6a3c`),R=new M,we=new M,Te=Me/2;for(let e=0;e<L.count;e++){let t=L.getX(e),n=L.getZ(e);L.setY(e,j(t,n));let r=.5+.5*Math.sin(t*2.3+n*1.7)*Math.cos(n*3.1-t*.7);R.copy(Se).lerp(Ce,r);let i=Math.abs(t)<16?fe(t,n):99,a=1-Math.min(1,Math.max(0,(i-Te)/.5));ye[e]=1-Math.min(1,Math.max(0,(i-Te+1)/2)),we.copy(xe).lerp(be,.3+.7*r),R.lerp(we,a),R.toArray(ve,e*3)}I.computeVertexNormals(),I.setAttribute(`color`,new y(ve,3)),I.setAttribute(`aCalle`,new y(ye,1));let z=h(I,Tt,.95);z.name=`terreno`,z.userData.ascii.pantallaLejos=!0;let Ee={uCharcos:{value:Array.from({length:At},()=>new _)},uNCharcos:{value:0},uCharcoTea:{value:new _}},De=ht(T),Oe=xt(n.renderer,I,De);s.tomar({dispose:Oe.liberar}),rn(z.material,Ee,{...Oe,region:De}),z.renderOrder=1,d.add(z),await c();let ke=St?await ct():ut(E),Ne=St?`aldea.glb`:`provisional`,V=st(ke,[...Ie,...Le,...Re,...ze].filter(e=>k.casas.some(t=>t.receta===e)||k.utileria.some(t=>t.receta===e)||A.some(t=>t.receta===e))),Pe=new Map,Fe=new Map,Be={value:0},Ve=new g,H=new oe,We=new F(0,1,0),Ge=new F,Ke=new F,U=k.casas.map(e=>({...e,y:j(e.x,e.z)})),W=[...k.utileria,...A].map(e=>{let t=e.receta===`farol`?Ut(e,Vt):void 0,n=e.x+(t?.mover?.[0]??0),r=e.z+(t?.mover?.[1]??0);return{...e,x:n,z:r,y:j(n,r),radioCharco:t?.radio??1.5}});for(let[e,t]of V){let n=(e.startsWith(`casa_`)?U:W).filter(t=>t.receta===e),r=[],i=new Set(t.chimeneas??[]);for(let a of[...t.partes,...i]){let t=a.material===`copa`?an(a.geometria):void 0,o=t?`copa:${e}`:a.material,s=Pe.get(o);s||(s=sn(a.material),t&&on(s,t,Be),Pe.set(o,s));let c=new he(a.geometria,s,n.length);c.name=i.has(a)?`${e}:chimenea:${a.material}`:`${e}:${a.material}`,i.has(a)&&(c.userData.chimenea=!0),n.forEach((e,t)=>{H.setFromAxisAngle(We,e.giro),c.setMatrixAt(t,Ve.compose(Ge.set(e.x,e.y,e.z),H,Ke.setScalar(e.escala)))}),c.instanceMatrix.needsUpdate=!0,c.computeBoundingSphere(),c.castShadow=!0,c.receiveShadow=!0,c.userData.ascii={densidad:wt,modo:`mundo`,material:t?23:e.startsWith(`roca`)?24:it(a.material),...t?{vaiven:{tau:Be,copa:t}}:{}},d.add(c),r.push(c)}Fe.set(e,r)}let G=new Map;for(let[e,t]of V){let n=t.partes.find(e=>e.material===`vidrio`);n&&G.set(e,ft(n.geometria))}let qe=W.filter(e=>e.receta===`farol`),K=[...pt(U,G,j,{x:N.x,z:N.z}).filter(e=>qe.every(t=>(t.x-e.x)**2+(t.z-e.z)**2>=1.5**2)).map(e=>({...e,radio:Ut(e,Ht)?.radio??e.radio})),...W.filter(e=>e.receta===`farol`).map(e=>({x:e.x,y:j(e.x,e.z),z:e.z,radio:e.radioCharco,tipo:`farol`}))],Je=[...Fe.values()].flat(),Xe=new se;Xe.far=80;let Ze=new F,et=Array.from({length:401},(e,t)=>{let n=ue.en(t/Pt);return Xe.set(Ze.set(n.x,j(n.x,n.z)+.05,n.z),N),+!Xe.intersectObjects(Je,!1).length}),q=et.map((e,t)=>{let n=0,r=0;for(let e=Math.max(0,t-Ft);e<=Math.min(Pt,t+Ft);e++)n+=et[e],r++;return n/r});ke.traverse(e=>{let t=e;if(t.isMesh){t.geometry.dispose();for(let e of Array.isArray(t.material)?t.material:[t.material])e.dispose()}}),await c(),pe(d,o,!1),await c();let J=new u;for(let e of[...U,...W])J.expandByPoint(new F(e.x,e.y,e.z));let tt=J.getCenter(new F),Y=J.getSize(new F).length()/2+10;P.shadow.mapSize.set(2048,2048),l?Object.assign(P.shadow.camera,{left:-26,right:26,top:26,bottom:-26,near:1,far:140}):(Object.assign(P.shadow.camera,{left:-Y,right:Y,top:Y,bottom:-Y,near:1,far:2*Y+60}),P.target.position.copy(tt),P.position.copy(tt).addScaledVector(N,Y+30),P.target.updateMatrixWorld(),P.updateMatrixWorld(),P.shadow.autoUpdate=!1,P.shadow.needsUpdate=!0),P.shadow.camera.updateProjectionMatrix(),await c(),d.add(v.grupo),v.grupo.updateMatrixWorld(!0);let nt=new u().setFromObject(v.malla).getSize(new F).y,rt=new F,at=new F,ot=new F;l||v.grupo.traverse(e=>{e.castShadow=!1});let X=l?null:w(d,{suave:!0}),lt=_e({atlas:i.rampa,comunes:o,fondo:D,densidad:110,ancho:1,tamano:{value:Zt}});d.add(lt);let dt=new m(Yt.color,Yt.intensidad,Yt.alcance,Yt.caida);d.add(dt),await c();let mt=U.flatMap(e=>{let t=V.get(e.receta)?.anclas.ancla_humo;if(!t)return[];let n=Math.cos(e.giro),r=Math.sin(e.giro);return[new F(e.x+(t.x*n+t.z*r)*e.escala,e.y+t.y*e.escala,e.z+(-t.x*r+t.z*n)*e.escala)]}),gt=re({todo:i.todo,comunes:o,fondo:D});d.add(gt.malla);let _t=gt.malla.material,vt=Ae({bocas:mt,todo:i.todo,comunes:o,fondo:D,densidad:wt,titulo:gt.malla.material});d.add(vt);let yt=U.reduce((e,t)=>e+(G.get(t.receta)?.length??0),0),bt=U.flatMap(e=>{let t=Math.cos(e.giro),n=Math.sin(e.giro);return(G.get(e.receta)??[]).map(r=>({x:e.x+(r.x*t+r.z*n)*e.escala,y:e.y+r.y*e.escala,z:e.z+(-r.x*n+r.z*t)*e.escala,nx:r.nx*t+r.nz*n,nz:-r.nx*n+r.nz*t}))}),Z=new F;s.adoptar(d);for(let e of Fe.values())for(let t of e)s.tomar(t);let Q=new F,Et=new F,Dt=new le,Ot=new g,kt=new F,jt=new ae,Bt=new F;function nn(t,n,i,a={}){let s=ue.en(t),c=e(s.fase,a.paso),u=r(s.peso,a.andar),d=a.trote??0;v.grupo.position.set(s.x,s.y-v.pisoLocal(c,u,d),s.z),v.grupo.rotation.set(0,s.rumbo-v.frente,0),v.grupo.updateMatrixWorld(!0),v.posar(c,u,n,{alzar:1},d),Be.value=n,X&&X.position.set(s.x,s.y+.02,s.z),x.punta.getWorldPosition(Z),lt.position.copy(Z).add(Xt),dt.position.copy(Z).add(Qt),dt.intensity=Yt.intensidad*(.85+.08*Math.sin(n*13)*Math.sin(n*7.3+1)+.07*Math.sin(n*23+2)),o.uOrigenFuego.value.copy(Z),$.tono.alturaSuelo=s.y,Ee.uCharcoTea.value.set(Z.x,j(Z.x,Z.z),Z.z,Wt.radio),o.uLuz.value.copy(dt.position),o.uIntensidad.value=0;let m=i<1,h=m?tn.vertical:tn.apaisado,g=cn(t/Kt),_=e=>h.cerca[e]+(h.lejos[e]-h.cerca[e])*g,y=h.cerca.dist*(h.lejos.dist/h.cerca.dist)**g,b=f.degToRad(_(`incl`)),S=f.degToRad(_(`az`)),C=Math.max(0,Math.min(de-2,Math.round((14+s.distancia)/B))),w=Math.min(de-1,C+4),E=Math.max(0,w-8);Q.set(T[w*2]-T[E*2],0,T[w*2+1]-T[E*2+1]).normalize(),Et.set(-Q.z,0,Q.x),Bt.set(s.x,s.y+_(`alto`),s.z).addScaledVector(Q,_(`ade`)).addScaledVector(Et,_(`lat`)),p.fov=h.fov,p.aspect=i,p.updateProjectionMatrix(),p.position.copy(Bt).addScaledVector(Q,-Math.cos(S)*Math.cos(b)*y).addScaledVector(Et,Math.sin(S)*Math.cos(b)*y),p.position.y+=Math.sin(b)*y,p.lookAt(Bt),p.updateMatrixWorld(),gt.poner(t,i,a.titulo),$.tono.cajaTitulo={caja:_t.uniforms.uCaja.value,visible:_t.uniforms.uVisible.value};let D=$.rejillaCaballero;rt.set(s.x,s.y,s.z).project(p),at.set(s.x,s.y+nt,s.z).project(p),D.fraccion=Math.abs(at.y-rt.y)/2,D.yPies=rt.y*.5+.5,D.xPies=rt.x*.5+.5,D.yCima=at.y*.5+.5;let O=1/0,ee=-1/0;for(let[e,t]of Jt)for(let n of[0,nt])ot.set(s.x+e*qt,s.y+n,s.z+t*qt).project(p),O=Math.min(O,ot.y),ee=Math.max(ee,ot.y);D.fraccionPantalla=(ee-O)/2,ge(lt,p),$.escalaLetra=$t.apaisado/y,$.escalaLetraVertical=$t.vertical/y;let k=m?en.vertical:en.apaisado;$.tono.gan=k.cerca+(k.lejos-k.cerca)*g;let te=t*Pt,ne=Math.floor(te),A=m?Mt.vertical:Mt.apaisado,re=Math.min(q[ne]+(q[Math.min(Pt,ne+1)]-q[ne])*(te-ne),et[Math.round(te)]);$.tono.ganCaballero=Nt*(A+(1-A)*re),$.tono.solCaballero=A+(1-A)*re,Dt.setFromProjectionMatrix(Ot.multiplyMatrices(p.projectionMatrix,p.matrixWorldInverse));let ie=K.filter(e=>Dt.intersectsSphere(jt.set(kt.set(e.x,e.y,e.z),2*e.radio))).map(e=>({c:e,d:p.position.distanceToSquared(kt.set(e.x,e.y,e.z))})).sort((e,t)=>e.d-t.d||e.c.x-t.c.x).slice(0,At);ie.forEach(({c:e},t)=>{Ee.uCharcos.value[t].set(e.x,e.y,e.z,e.radio)}),Ee.uNCharcos.value=ie.length,l&&(P.target.position.set(s.x+Q.x*6,s.y,s.z+Q.z*6),P.position.copy(P.target.position).addScaledVector(N,70),P.target.updateMatrixWorld(),P.updateMatrixWorld())}let $={escena:d,camara:p,rejilla:n.rejilla===`mundo`?`mundo`:`pantalla`,tono:{cieloAlto:new M(`#2a2440`),cieloHorizonte:new M(`#6a5060`),mezcla:new M(`#8a7a6a`),curvaCielo:.5,gan:en.apaisado.lejos,expo:3.2,sat:.7,velo:0,pisoLetra:.7,llenar:.6,sombraFria:{fuerza:.85,tono:new M(.6,.75,1)},estrellas:!1,suelo:{piso:.4,base:.05,sat:.6,techo:.6,pasto:.9,ralo:0,curva:1.5},luzCaballero:36,satCaballero:1,ganCaballero:Nt,caballeroFino:!0,luzDura:!0,nubesSuelo:Gt,alturaSuelo:0,vaiven:!0},escalaLetra:$t.apaisado/tn.apaisado.lejos.dist,escalaLetraVertical:$t.vertical/tn.vertical.lejos.dist,rejillaCaballero:{altoCeldaPx:5.8,filasMin:80,altoUv:nt,fraccion:0,yPies:0,yCima:0,xPies:0,celdasPx:[[4,6],[3,4]],filasPx:66},celdaMinCaballero:2,actualizar:nn,marcha:{metros:e=>ue.en(e).distancia,zancada:v.zancada,zancadaTrote:v.zancadaTrote},liberar(){s.adoptar(d),s.soltar()},diagnostico:{caballero:v.grupo,malla:v.malla,pies:v.pies,altura:j,caminata:ue.en,zancada:v.zancada,extra:{eje:T,casas:U,utileria:W,instancias:Fe,recetas:V,suelo:[z],briznas:0,origenModelo:Ne,origenMedidas:O,dirSol:N,sombraCaballero:Mt,anchoCalle:Me,charcos:K,bocasHumo:mt,ventanasMundo:yt,ventanasPuntos:bt,camara:tn}}};return $}export{ln as crearAldea};