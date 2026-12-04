import{Zt as e,un as t,x as n,xn as r,zt as i}from"./mundo-CdtLEnAG.js";var a=`
varying vec3 vPos;
varying float vDist;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vPos = w.xyz;
  vec4 mv = viewMatrix * w;
  vDist = -mv.z;
  gl_Position = projectionMatrix * mv;
}
`,o=`
${n}
uniform sampler2D uAtlas;
uniform float uN;
uniform float uDensidad;
uniform vec3 uOrigenFuego;
uniform vec3 uFondo;
uniform float uPaseCelda;
uniform vec3 uDerecha;
uniform float uTamano;
uniform float uAncho;
// Rejilla común de la pantalla (aldea, ronda 4b; z = 0 en los demás actos).
uniform vec3 uRejillaPantalla;
varying vec3 vPos;
varying float vDist;
void main() {
  // Rejilla en el plano del panel (que siempre mira a la cámara): x a lo largo de uDerecha, y vertical.
  vec2 uv = vec2(dot(vPos - uOrigenFuego, uDerecha), vPos.y);
  vec2 celda = vec2(0.6, 1.0) / (uDensidad * uEscalaLetra);
  vec2 g = uv / celda;
  vec2 c = floor(g);
  vec2 f = fract(g);
  vec2 pc = (c + 0.5) * celda;
  // Aldea en rejilla de pantalla (ronda 4b): la llama se escribe en la celda común; su forma se evalúa en el punto
  // del panel que cae en el centro de esa celda.
  if (uRejillaPantalla.z > 0.5) {
    vec2 gp = gl_FragCoord.xy / uRejillaPantalla.xy;
    c = floor(gp);
    f = fract(gp);
    pc = uv + mat2(dFdx(uv), dFdy(uv)) * ((c + 0.5) * uRejillaPantalla.xy - gl_FragCoord.xy);
  }
  // uTamano escala la llama entera (0 = apagada, 1 = llama de antorcha): alto, ancho y brasas.
  float h = (pc.y - uOrigenFuego.y) / max(uTamano, 1e-3);
  float alto = clamp(h / 0.9, 0.0, 1.0);
  float d = pc.x + (ruido(vec2(h * 6.0 - uTiempo * 4.0, uTiempo * 1.3)) - 0.5) * 0.12 * alto;
  float ancho = 0.2 * uAncho * pow(max(uTamano, 0.0), 0.75) * (1.0 - alto * 0.8);
  float lengua = fbm(vec2(d * 14.0, h * 7.0 - uTiempo * 5.0));
  // (smoothstep exige borde0 < borde1: los descensos se escriben como 1 - smoothstep)
  float v = (1.0 - smoothstep(ancho * 0.2, ancho, abs(d)))
          * (1.0 - smoothstep(0.25, 1.0, alto + (lengua - 0.5) * 0.5)) * step(-0.02, h);
  float brasa = step(0.96, hash21(vec2(c.x, c.y - floor(uTiempo * 9.0)))) * step(0.45, h)
              * (1.0 - smoothstep(0.6, 1.25, h)) * step(abs(d), 0.2 * uAncho * pow(max(uTamano, 0.0), 0.75));
  float e = max(v, brasa * 0.55);
  if (e < 0.12) discard;
  if (uPaseCelda > 0.5) {
    gl_FragColor = vec4(0.0, 0.0, 3.0, 0.0);
    return;
  }
  float fi = floor(clamp(0.15 + e * 0.85, 0.0, 0.999) * uN);
  float ft = texture2D(uAtlas, vec2((fi + f.x) / uN, mix(f.y, 1.0 - f.y, uEspejo))).r;
  vec3 cf = mix(vec3(1.0, 0.86, 0.45), vec3(0.95, 0.32, 0.06), clamp(alto * 1.2 + (1.0 - e) * 0.5, 0.0, 1.0));
  cf *= 0.6 + 0.65 * e;
  // Celda opaca como en una terminal: su letra sobre fondo oscuro con un brillo cálido tenue.
  gl_FragColor = vec4(uFondo + cf * ft + cf * 0.06 * e, 1.0);
}
`;function s(n){let s=new t({vertexShader:a,fragmentShader:o,uniforms:{...n.comunes,uAtlas:{value:n.atlas.textura},uN:{value:n.atlas.n},uDensidad:{value:n.densidad},uFondo:{value:n.fondo},uPaseCelda:{value:0},uDerecha:{value:new r(1,0,0)},uOrigenFuego:n.origen??n.comunes.uOrigenFuego,uTamano:n.tamano??{value:1},uAncho:{value:n.ancho??1}},side:2});return s.userData.directo=!0,new i(new e(.5,1.35),s)}function c(e,t){let n=t.position;e.rotation.set(0,Math.atan2(n.x-e.position.x,n.z-e.position.z),0),e.updateMatrixWorld(),e.material.uniforms.uDerecha.value.set(1,0,0).applyQuaternion(e.quaternion)}export{c as n,s as t};