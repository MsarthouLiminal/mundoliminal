// @ts-nocheck
/**
 * Señales por capas: una Tierra de noche y, encima, un campo que brilla donde
 * están las señales del monitor. Cada eje tiene su color; "Todos" los muestra
 * juntos. El tiempo recorre las últimas ediciones y el campo pasa de una a otra
 * sin saltos. Las cuentas salen del JSON de cada edición. La textura que se
 * mueve adentro del campo es decorativa y la página lo dice.
 *
 * Cada especial activo tiene su pestaña ("esp-cuba", "esp-iran"), y el globo
 * abre en la primera: un punto por lugar de los hechos del especial, con el
 * color de su categoría. Sus paneles vienen armados desde el servidor.
 *
 * En las pestañas del monitor manda la lista de señales (también armada en el
 * servidor): cada título abre su hecho, su lectura y su fuente. Con lugar al
 * costado del globo, la primera ya viene abierta; en el teléfono se ven todos
 * los títulos y cada uno se abre en su lugar. El punto del globo y el título son
 * la misma señal. "/#ver-7" abre la portada en esa señal.
 */
const $ = (i) => document.getElementById(i), R = Math.PI / 180;
const ROOT = $('cp'), BASE = ROOT.dataset.base, D = JSON.parse($('cp-datos').textContent);
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const EW = () => $('cp-esc').clientWidth, EH = () => $('cp-esc').clientHeight;
const COL = { con: [1, 0.42, 0.3], ia: [0.27, 0.74, 1], min: [0.94, 0.69, 0.23], cho: [0.21, 0.85, 0.64] };
const PESO_T = { escala: 1, estable: 0.72, afloja: 0.45 };
const ESPS = D.especiales ?? [], esEsp = (id) => id.startsWith('esp-');
let E = ESPS[0]; // el especial que se ve, o el último que se vio
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
const NOMBRE = Object.fromEntries(D.ejes.map((e) => [e.id, e.nombre]));
const MAX = 64;
const v3 = (la, lo, r = 1) => new THREE.Vector3(Math.cos(la * R) * Math.cos(lo * R) * r, Math.sin(la * R) * r, -Math.cos(la * R) * Math.sin(lo * R) * r);

let eje = E ? E.id : 'todo', semana = D.semanas.length - 1, t = semana, play = false, sel = null;
let ren, esc3, cam, mat, ok = true, sucio = true, vuelo = null, visible = true;
const mezcla = { con: +!E, ia: +!E, min: +!E, cho: +!E, ...Object.fromEntries(ESPS.map((x) => [x.id, +(x === E)])) }, objetivo = { ...mezcla };
const c = { lat: 18, lon: -30, r: 2.35, p: 90, h: 0 };

/* ---------- escena ---------- */
try {
  ren = new THREE.WebGLRenderer({ canvas: $('cp-cv'), antialias: true });
  ren.outputColorSpace = THREE.LinearSRGBColorSpace; THREE.ColorManagement.enabled = false;
  ren.setClearColor(new THREE.Color(3 / 255, 7 / 255, 13 / 255));
  esc3 = new THREE.Scene(); cam = new THREE.PerspectiveCamera(34, 1, 0.01, 20);
  const tx = new THREE.TextureLoader();
  const P = Array.from({ length: MAX }, () => new THREE.Vector4()), K = Array.from({ length: MAX }, () => new THREE.Vector4());
  mat = new THREE.ShaderMaterial({
    uniforms: { tBase: { value: null }, tLuz: { value: null }, uP: { value: P }, uK: { value: K }, uN: { value: 0 }, uT: { value: 0 }, uLuz: { value: 0 } },
    vertexShader: `varying vec2 vUv;varying vec3 vP;varying float vF;
      void main(){vUv=uv;vP=position;vec4 w=modelViewMatrix*vec4(position,1.);vF=1.-max(0.,dot(normalize(normalMatrix*normal),normalize(-w.xyz)));gl_Position=projectionMatrix*w;}`,
    fragmentShader: `uniform sampler2D tBase,tLuz;uniform vec4 uP[${MAX}];uniform vec4 uK[${MAX}];uniform int uN;uniform float uT,uLuz;
      varying vec2 vUv;varying vec3 vP;varying float vF;
      float h(vec3 p){p=fract(p*.3183099+.1);p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float ns(vec3 x){vec3 i=floor(x),f=fract(x);f=f*f*(3.-2.*f);
        return mix(mix(mix(h(i),h(i+vec3(1,0,0)),f.x),mix(h(i+vec3(0,1,0)),h(i+vec3(1,1,0)),f.x),f.y),mix(mix(h(i+vec3(0,0,1)),h(i+vec3(1,0,1)),f.x),mix(h(i+vec3(0,1,1)),h(i+vec3(1,1,1)),f.x),f.y),f.z);}
      float fbm(vec3 p){float a=.5,s=0.;for(int i=0;i<4;i++){s+=a*ns(p);p=p*2.02+vec3(1.7,9.2,3.4);a*=.5;}return s;}
      void main(){
        vec3 base=texture2D(tBase,vUv).rgb;
        float luz=texture2D(tLuz,vUv).r;
        base+=vec3(1.,.82,.55)*luz*uLuz*1.1;
        vec3 n=normalize(vP);
        float pre=0.;
        for(int i=0;i<${MAX};i++){if(i>=uN)break;float d=acos(clamp(dot(n,uP[i].xyz),-1.,1.));float s=uK[i].w*1.6;pre+=uP[i].w*exp(-d*d/(s*s));}
        vec3 c0=base+vec3(.16,.27,.42)*pow(vF,3.5)*.55;
        if(pre<.004){gl_FragColor=vec4(c0,1.);return;}
        vec3 q=n*2.6;
        vec3 w=vec3(fbm(q+vec3(uT*.020,0.,0.)),fbm(q+vec3(4.7,-uT*.017,1.3)),fbm(q+vec3(9.1,2.2,uT*.014)));
        vec3 nw=normalize(n+(w-.5)*.22);
        vec3 acc=vec3(0.);float tot=0.;
        for(int i=0;i<${MAX};i++){if(i>=uN)break;
          float d=acos(clamp(dot(nw,uP[i].xyz),-1.,1.));float s=uK[i].w;
          float g=uP[i].w*exp(-d*d/(s*s));acc+=uK[i].rgb*g;tot+=g;}
        float fil=.55+.9*fbm(nw*6.5+vec3(0.,uT*.03,0.));
        float a=1.-exp(-tot*1.25*fil);
        vec3 col=tot>0.?acc/tot:vec3(0.);
        col=mix(col,vec3(1.),smoothstep(.9,2.2,tot*fil)*.45);
        vec3 c=base*(1.-a*.5)+col*a*1.2;
        c+=vec3(.16,.27,.42)*pow(vF,3.5)*.55;
        gl_FragColor=vec4(c,1.);}`,
  });
  const esfera = new THREE.Mesh(new THREE.SphereGeometry(1, 192, 128), mat); esfera.visible = false;
  const aire = new THREE.Mesh(new THREE.SphereGeometry(1.06, 96, 64), new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 n,w;void main(){n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*q;}',
    fragmentShader: 'varying vec3 n,w;void main(){float f=abs(dot(n,normalize(w)));gl_FragColor=vec4(.3,.5,.8,1.)*smoothstep(0.,.35,f)*.5*smoothstep(0.,.14,f);}',
  }));
  esc3.add(aire, esfera);
  let cargadas = 0; const listo = () => { if (++cargadas === 2) { esfera.visible = true; sucio = true; ROOT.classList.add('cp-listo'); } };
  tx.load(BASE + 'tierra-noche-4k.webp', (x) => { x.anisotropy = ren.capabilities.getMaxAnisotropy(); mat.uniforms.tBase.value = x; listo(); });
  tx.load(BASE + 'tierra-luces-2k.webp', (x) => { mat.uniforms.tLuz.value = x; listo(); });
} catch (e) { ok = false; ROOT.classList.add('cp-listo'); $('cp-marcas').hidden = true; } // sin 3D no hay globo: quedan los paneles y la lista

/* ---------- cámara ---------- */
function ir(o, ms = 1800) {
  const a = { ...c }, b = { ...c, ...o }; b.lon = a.lon + ((((b.lon - a.lon + 540) % 360) + 360) % 360 - 180);
  if (quieto || !ok) { Object.assign(c, b); sucio = true; return; }
  vuelo = { a, b, t: performance.now(), ms };
}
function camara() {
  const u = v3(c.lat, c.lon), e = new THREE.Vector3(-Math.sin(c.lon * R), 0, -Math.cos(c.lon * R)), n = new THREE.Vector3().crossVectors(u, e);
  const f = n.multiplyScalar(Math.cos(c.h * R)).addScaledVector(e, Math.sin(c.h * R));
  cam.position.copy(u).addScaledVector(u, c.r * Math.sin(c.p * R)).addScaledVector(f, -c.r * Math.cos(c.p * R));
  cam.up.copy(f); cam.lookAt(u); cam.aspect = EW() / EH(); cam.setViewOffset(EW(), EH(), CORRE, -BAJA, EW(), EH()); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
/** Lo que ocupan, a cada lado del globo, la lista y la señal abierta. En el especial y en el teléfono, nada. */
function costados() {
  if (esEsp(eje) || EW() < 901) return [0, 0];
  const ancho = (q) => (q ? q.getBoundingClientRect().width + 40 : 0);
  return [ancho(ROOT.querySelector('.cp-lista')), alCostado() ? ancho(ROOT.querySelector('.cp-s__c:not([hidden])')) : 0];
}
const ajuste = () => { const [a, b] = costados(); return Math.max(1, Math.min(2.4, (a + b ? 0.95 : 1.1) / ((EW() - a - b) / EH()))); };
let BAJA = 0, CORRE = 0, CENTRO = 0; // corren el globo: abajo, lo que ocupan las pestañas; al costado, para centrarlo en el lugar libre

/* ---------- datos por semana, con transición ---------- */
const peso = (s) => (0.55 + 0.25 * s.i) * (PESO_T[s.t] ?? 0.7);
const sigma = (s) => (3.2 + 1.7 * s.i) * R;
function puntosEn(x) {
  const a = Math.floor(x), b = Math.min(D.semanas.length - 1, a + 1), f = x - a;
  const A = D.semanas[a].s, B = D.semanas[b].s, usadosB = new Set(), out = [];
  for (const s of A) {
    let m = -1, mejor = 4 * R;
    B.forEach((o, j) => { if (usadosB.has(j) || o.e !== s.e) return; const d = v3(s.la, s.lo).angleTo(v3(o.la, o.lo)); if (d < mejor) { mejor = d; m = j; } });
    if (m >= 0 && a !== b) {
      usadosB.add(m); const o = B[m];
      out.push({ e: s.e, la: s.la + (o.la - s.la) * f, lo: s.lo + (o.lo - s.lo) * f, w: peso(s) + (peso(o) - peso(s)) * f, sg: sigma(s) + (sigma(o) - sigma(s)) * f });
    } else out.push({ e: s.e, la: s.la, lo: s.lo, w: peso(s) * (a === b ? 1 : 1 - f), sg: sigma(s) });
  }
  if (a !== b) B.forEach((o, j) => { if (!usadosB.has(j)) out.push({ e: o.e, la: o.la, lo: o.lo, w: peso(o) * f, sg: sigma(o) }); });
  return out;
}
const pesoEsp = (n) => Math.min(1.9, 0.5 + 0.3 * Math.log2(1 + n));
const sigmaEsp = (n) => (2 + 0.5 * Math.log2(1 + n)) * R;
function subir() {
  if (!ok) return;
  const esp = ESPS.flatMap((x) => (mezcla[x.id] > 0.002 ? x.lugares.map((l) => ({ la: l.la, lo: l.lo, w: pesoEsp(l.t) * mezcla[x.id], sg: sigmaEsp(l.t), k: rgb(x.cats[l.k].color) })) : []));
  const sig = puntosEn(t).map((p) => ({ ...p, w: p.w * mezcla[p.e], k: COL[p.e] }));
  const pts = [...esp, ...sig].filter((p) => p.w > 0.002).slice(0, MAX);
  const P = mat.uniforms.uP.value, K = mat.uniforms.uK.value;
  pts.forEach((p, i) => { const u = v3(p.la, p.lo); P[i].set(u.x, u.y, u.z, p.w); K[i].set(p.k[0], p.k[1], p.k[2], p.sg); });
  mat.uniforms.uN.value = pts.length; sucio = true;
}

/* ---------- marcas: las señales de la semana que se ve ---------- */
let marcas = [];
function armarMarcas() {
  $('cp-marcas').replaceChildren();
  const s = D.semanas[semana];
  const lista = esEsp(eje) ? E.lugares.map((g) => ({ esp: true, e: g.k, la: g.la, lo: g.lo, i: g.t, c: g.n, ti: `${g.t} ${g.t === 1 ? 'hecho' : 'hechos'}`, g }))
    : s.s.filter((x) => eje === 'todo' || x.e === eje);
  if (esEsp(eje) && lista.length) { // el lugar del foco del especial siempre lleva su nombre
    const f = v3(E.foco.lat, E.foco.lon); lista.reduce((a, b) => (v3(a.la, a.lo).angleTo(f) <= v3(b.la, b.lo).angleTo(f) ? a : b)).foco = true;
  }
  marcas = lista.map((x) => {
    const b = document.createElement('button'), i = document.createElement('i'), l = document.createElement('span');
    b.className = 'cp-m c-' + x.e + (x.um > Date.now() ? ' um' : ''); b.type = 'button'; if (x.esp) b.style.setProperty('--c', E.cats[x.e].color); b.setAttribute('aria-label', `${x.c}: ${x.ti}`); b.title = x.c;
    l.textContent = x.c; b.append(i, l); b.onclick = () => (enLista(x) ? abrir(x.n, { mover: true }) : ficha(x)); $('cp-marcas').append(b);
    if (enLista(x)) { b.tabIndex = -1; b.setAttribute('aria-hidden', 'true'); } // con teclado o lector de pantalla, la señal está en la lista
    return { x, b, l, p: v3(x.la, x.lo, 1.002) };
  });
  sucio = true;
}
let tapas = [];
function medirTapas() {
  const e = $('cp-esc').getBoundingClientRect();
  const [izq, der] = costados(); CENTRO = (der - izq) / 2; if (quieto) CORRE = CENTRO;
  tapas = [...ROOT.querySelectorAll('.cp-izq, .cp-der, .cp-tira, .cp-pest, #cp-ficha, .cp-s__c')].filter((x) => !x.hidden).map((x) => x.getBoundingClientRect())
    .filter((r) => r.width && r.bottom > e.top && r.top < e.bottom).map((r) => [r.left - e.left - 8, r.top - e.top - 6, r.right - e.left + 8, r.bottom - e.top + 6, null]);
  const p = ROOT.querySelector('.cp-pest').getBoundingClientRect(); BAJA = Math.max(0, Math.min(40, (p.bottom - e.top) * 0.45)) * (izq ? 0.4 : 1); sucio = true;
}
function ubicar() {
  const W = EW(), H = EH(), cp = cam.position, oc = [...tapas], d = new THREE.Vector3();
  // centro y radio del globo en pantalla, para poner en el borde las señales que quedan del otro lado
  const o = new THREE.Vector3().project(cam), cx = ((o.x + 1) / 2) * W, cy = ((1 - o.y) / 2) * H;
  const Dc = cp.length(), w = cp.clone().normalize(), up = cam.up.clone().sub(w.clone().multiplyScalar(cam.up.dot(w))).normalize();
  const hq = w.clone().multiplyScalar(1 / Dc).addScaledVector(up, Math.sqrt(1 - 1 / (Dc * Dc))).project(cam);
  const rr = Math.hypot(((hq.x + 1) / 2) * W - cx, ((1 - hq.y) / 2) * H - cy);
  const L = marcas.map((m) => {
    const q = m.p.clone().project(cam); let sx = ((q.x + 1) / 2) * W, sy = ((1 - q.y) / 2) * H;
    m.cara = d.copy(cp).sub(m.p).normalize().dot(m.p) / m.p.length();
    m.atras = m.cara <= 0.06; m.dx = 1;
    let libre = true;
    if (m.atras && (m.x.esp || rr * 1.08 + 18 > Math.min(W, H) / 2 + 60)) libre = false; // globo muy cerca: no hay borde donde ponerlas
    else if (m.atras) { // en el borde, en la dirección de la señal; si un panel lo tapa, se corre por el borde
      const a0 = Math.atan2(sy - cy, sx - cx), tapa = (x, y) => x < 10 || x > W - 10 || y < 10 || y > H - 10 || tapas.some((r) => x > r[0] - 60 && x < r[2] + 60 && y > r[1] - 14 && y < r[3] + 14);
      libre = false;
      for (const k of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5, 6, -6]) { const a = a0 + k * 0.12, x = cx + Math.cos(a) * (rr * 1.08 + 18), y = cy + Math.sin(a) * (rr * 1.08 + 18); if (!tapa(x, y)) { sx = x; sy = y; libre = true; break; } }
      m.dx = sx - cx;
    }
    m.sx = sx; m.sy = sy;
    m.on = libre && sx > 10 && sx < W - 10 && sy > 10 && sy < H - 10 && (m.atras || !tapas.some((r) => sx > r[0] && sx < r[2] && sy > r[1] && sy < r[3]));
    return m;
  }).sort((a, b) => (b.x === sel || !!b.x.foco) - (a.x === sel || !!a.x.foco) || a.atras - b.atras || b.x.i - a.x.i);
  for (const m of L) if (m.on) oc.push([m.sx - 6, m.sy - 6, m.sx + 6, m.sy + 6, m, 'punto']);
  for (const m of L) {
    m.b.style.display = m.on ? '' : 'none'; if (!m.on) continue;
    m.b.classList.toggle('sel', m.x === sel); m.b.classList.toggle('atras', m.atras); m.b.style.transform = `translate(${m.sx}px,${m.sy}px)`;
    const w = m.l.offsetWidth, h = m.l.offsetHeight || 18, der = [10, -h / 2], izq = [-10 - w, -h / 2];
    const op = m.atras ? (m.dx >= 0 ? [der, izq] : [izq, der]) : [der, izq, [-w / 2, -10 - h], [-w / 2, 10]];
    let y = null;
    const fuerte = m.x === sel || m.x.foco; // a estas las tapa solo otro nombre o un panel, no un punto
    if (m.atras || m.cara > 0.2 || fuerte) for (const [a, b] of op) { const r = [m.sx + a, m.sy + b, m.sx + a + w, m.sy + b + h]; if (r[0] < 4 || r[2] > W - 4 || r[1] < 4 || r[3] > H - 4) continue; if (!oc.some((o) => o[4] !== m && !(fuerte && o[5]) && r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1])) { y = [a, b]; oc.push([...r, m]); break; } }
    m.l.style.visibility = y ? '' : 'hidden'; if (y) { m.l.style.left = y[0] + 'px'; m.l.style.top = y[1] + 'px'; }
  }
}
function ficha(x) {
  sel = x; const s = D.semanas[semana];
  $('cp-ficha').className = 'cp-ficha c-' + x.e; $('cp-ficha').hidden = false;
  if (x.esp) $('cp-ficha').style.setProperty('--c', E.cats[x.e].color); else $('cp-ficha').style.removeProperty('--c');
  if (x.esp) {
    const u = x.g.u;
    $('cp-f-k').textContent = `Especial ${E.nombre} · ${x.c} · ${x.ti}`;
    $('cp-f-t').textContent = u.ti;
    $('cp-f-l').textContent = `${E.cats[u.cat]?.nombre ?? ''} · ${u.cu}`;
    $('cp-f-a').href = `${E.url}#e-${u.id}`; $('cp-f-a').firstChild.textContent = 'Ver en el especial ';
  } else {
    $('cp-f-k').textContent = `${NOMBRE[x.e]} · señal ${x.n}`;
    $('cp-f-t').textContent = x.ti;
    $('cp-f-l').textContent = `${x.l} · ${{ escala: 'Escala', estable: 'Se sostiene', afloja: 'Afloja' }[x.t] ?? ''} · intensidad ${x.i}`;
    $('cp-f-a').href = `${s.url}#senal-${x.n}`; $('cp-f-a').firstChild.textContent = 'Leer la señal ';
  }
  ir({ lat: x.la, lon: x.lo, r: 1.5 * ajuste(), p: 86 }, 1400); medirTapas(); sucio = true;
}
$('cp-ficha').querySelector('.cp-ficha__x').onclick = () => {
  $('cp-ficha').hidden = true; sel = null; medirTapas(); sucio = true;
  const k = encuadre(); ir({ ...k, r: k.r * ajuste(), p: 90 }, 1400);
};

/* ---------- la lista: cada señal con su título y, al abrirla, su hecho, su lectura y su fuente ---------- */
const HOY = D.semanas.length - 1, FILAS = [...ROOT.querySelectorAll('.cp-s')];
const alCostado = () => matchMedia('(min-width:1180px)').matches; // hay lugar para leer al lado del globo
const fila = (n) => FILAS.find((f) => +f.dataset.n === n);
const aLaVista = () => FILAS.filter((f) => eje === 'todo' || f.closest('[data-grupo]').dataset.grupo === eje);
function enLista(x) { return !x.esp && semana === HOY && !!fila(x.n); }
function cerrar() {
  FILAS.forEach((f) => { f.querySelector('.cp-s__b').setAttribute('aria-expanded', 'false'); f.querySelector('.cp-s__c').hidden = true; });
  sel = null;
}
/** Abre una señal de la lista. mover: lleva la lista hasta ella; foco: también el foco del teclado; lejos: deja el globo abierto, sin acercarse. */
function abrir(n, { mover = false, foco = false, lejos = false } = {}) {
  const f = fila(n), x = D.semanas[HOY].s.find((s) => s.n === n); if (!f || !x) return;
  cerrar(); sel = x; $('cp-ficha').hidden = true;
  const b = f.querySelector('.cp-s__b'), c0 = f.querySelector('.cp-s__c'), vistas = aLaVista(), i = vistas.indexOf(f);
  b.setAttribute('aria-expanded', 'true'); c0.hidden = false;
  const texto = c0.querySelector('.cp-s__rollo'); texto.scrollTop = 0; if (alCostado()) texto.tabIndex = 0; else texto.removeAttribute('tabindex');
  for (const k of c0.querySelectorAll('[data-paso]')) { const o = vistas[i + +k.dataset.paso]; k.hidden = !o; if (o) k.setAttribute('aria-label', `${+k.dataset.paso > 0 ? 'Siguiente' : 'Anterior'}: ${o.querySelector('.cp-s__t').textContent}`); }
  if (foco) b.focus({ preventScroll: true });
  if (mover) {
    const r = b.getBoundingClientRect(), suave = quieto ? 'auto' : 'smooth';
    if (EW() > 900) { const q = $('cp-senales'), m = q.getBoundingClientRect(); if (r.top < m.top || r.bottom > m.bottom - 30) q.scrollBy({ top: r.top - m.top - 40, behavior: suave }); } else f.scrollIntoView({ block: 'start', behavior: suave });
  }
  medirTapas();
  const e = encuadre(), cerca = v3(e.lat, e.lon).angleTo(v3(x.la, x.lo)) / R < 50;
  if (lejos) ir({ ...(cerca ? e : { lat: x.la * 0.7, lon: x.lo }), r: Math.max(2, e.r) * ajuste(), p: 90 }); else ir({ lat: x.la, lon: x.lo, r: 1.75 * ajuste(), p: 88 }, 1400);
  sucio = true;
}
/** Con lugar al costado del globo, una señal de la pestaña ya viene abierta: la de último momento, si hay, o la primera. El orden de la lista no cambia. */
function abrirPrimera() { const v = aLaVista(), f = v.find((o) => o.querySelector('.cp-um:not([hidden])')) ?? v[0]; if (f && semana === HOY && alCostado()) abrir(+f.dataset.n, { lejos: true }); }
function soltar() { cerrar(); medirTapas(); const k = encuadre(); ir({ ...k, r: k.r * ajuste(), p: 90 }, 1400); }
FILAS.forEach((f) => {
  const n = +f.dataset.n, b = f.querySelector('.cp-s__b');
  b.onclick = () => { if (b.getAttribute('aria-expanded') === 'true') return soltar(); const antes = b.getBoundingClientRect().top; abrir(n); if (EW() <= 900) { const d = b.getBoundingClientRect().top - antes; if (Math.abs(d) > 1) scrollBy(0, d); if (b.getBoundingClientRect().top > innerHeight * 0.4) f.scrollIntoView({ block: 'start', behavior: quieto ? 'auto' : 'smooth' }); } };
  f.querySelector('.cp-s__x').onclick = () => { soltar(); b.focus(); };
  f.querySelectorAll('[data-paso]').forEach((k) => (k.onclick = () => { const v = aLaVista(), o = v[v.indexOf(f) + +k.dataset.paso]; if (o) abrir(+o.dataset.n, { mover: true, foco: true }); }));
});
ROOT.addEventListener('keydown', (e) => { if (e.key === 'Escape' && e.target.closest?.('.cp-s__c')) { const b = e.target.closest('.cp-s').querySelector('.cp-s__b'); soltar(); b.focus(); } });
$('cp-hoy').onclick = () => { parar(); irSemana(HOY); abrirPrimera(); $('cp-rango').focus({ preventScroll: true }); };

/** Una semana anterior: los títulos de esa edición, cada uno con su enlace. */
function listaVieja(s) {
  const el = (q, k, txt) => { const o = document.createElement(q); if (k) o.className = k; if (txt) o.textContent = txt; return o; };
  $('cp-viejas').replaceChildren(...D.ejes.filter((g) => (eje === 'todo' || g.id === eje) && s.s.some((x) => x.e === g.id)).map((g) => {
    const sec = el('section', 'cp-grupo c-' + g.id), ol = el('ol');
    sec.append(el('h3', 'cp-grupo__t', g.nombre), ol);
    for (const x of s.s.filter((y) => y.e === g.id)) {
      const li = el('li', 'cp-s'), a = el('a', 'cp-v'), k = el('span', 'cp-s__k');
      a.href = `${s.url}#senal-${x.n}`; k.append(el('b', '', x.c), el('span', '', x.f)); a.append(k, el('span', 'cp-s__t', x.ti)); li.append(a); ol.append(li);
    }
    return sec;
  }));
}

/* ---------- paneles ---------- */
function frase(n, total) { return !total ? 'Sin señales' : !n ? `Ninguna de ${total} escala` : `${n} de ${total} ${total === 1 ? 'señal' : 'señales'} ${n === 1 ? 'escala' : 'escalan'}`; }
function paneles() {
  ROOT.classList.toggle('cp-esp-on', esEsp(eje)); ROOT.classList.toggle('cp-todos', eje === 'todo');
  ROOT.querySelectorAll('[data-esp]').forEach((a) => a.classList.toggle('cp-on', a.dataset.esp === eje));
  if (esEsp(eje)) { ROOT.style.setProperty('--c', 'var(--esp)'); return; }
  const s = D.semanas[semana], lista = s.s.filter((x) => eje === 'todo' || x.e === eje), hoy = semana === HOY;
  ROOT.style.setProperty('--c', eje === 'todo' ? 'var(--todo)' : `var(--${eje})`);
  $('cp-capa').textContent = eje === 'todo' ? 'Todos los ejes' : NOMBRE[eje];
  $('cp-cuenta').textContent = frase(lista.filter((x) => x.t === 'escala').length, lista.length) + '.';
  $('cp-ed').textContent = `Semana ${s.sem}, edición del ${s.fecha}.`;
  $('cp-sem').textContent = `Semana ${s.sem}, ${s.fecha}`;
  $('cp-rango').value = semana; $('cp-rango').setAttribute('aria-valuetext', `Semana ${s.sem}, del ${s.fecha}`);
  $('cp-hoy').hidden = hoy; $('cp-viejas').hidden = hoy;
  ROOT.querySelectorAll('[data-grupo]').forEach((g) => (g.hidden = !hoy || !(eje === 'todo' || g.dataset.grupo === eje)));
  if (!hoy) { if (sel && !sel.esp) cerrar(); listaVieja(s); }
  curva();
}
function avisar() { if (!esEsp(eje)) $('cp-aviso').textContent = `${$('cp-capa').textContent}. ${$('cp-cuenta').textContent} ${$('cp-ed').textContent}`; }
function curva() {
  const vals = D.semanas.map((s) => s.s.filter((x) => (eje === 'todo' || x.e === eje) && x.t === 'escala').length);
  const mx = Math.max(1, ...vals), n = vals.length, X = (i) => (i / (n - 1)) * 236 + 2, Y = (v) => 60 - (v / mx) * 54;
  const pts = vals.map((v, i) => `${X(i).toFixed(1)},${Y(v).toFixed(1)}`).join(' ');
  const col = eje === 'todo' ? '#e6e8e5' : getComputedStyle(ROOT).getPropertyValue(`--${eje}`).trim();
  $('cp-svg').innerHTML = `<polyline points="${pts}" fill="none" stroke="${col}" stroke-width="1.6" vector-effect="non-scaling-stroke" opacity=".9"/>` +
    vals.map((v, i) => `<circle cx="${X(i)}" cy="${Y(v)}" r="${i === semana ? 3.6 : 1.6}" fill="${i === semana ? col : '#9fb0c4'}"/>`).join('') +
    `<line x1="${X(semana)}" x2="${X(semana)}" y1="0" y2="64" stroke="${col}" stroke-width="1" stroke-dasharray="2 3" vector-effect="non-scaling-stroke" opacity=".6"/>`;
}

/* ---------- eventos ---------- */
function vista(lista) {
  if (!lista.length) return { lat: 18, lon: -30, r: 2.6 };
  const v = new THREE.Vector3(); lista.forEach((x) => v.add(v3(x.la, x.lo))); if (v.length() < 0.2) v.copy(v3(18, -30)); v.normalize();
  const lat = Math.max(-35, Math.min(55, Math.asin(v.y) / R)), lon = Math.atan2(-v.z, v.x) / R, u = v3(lat, lon);
  const abre = Math.max(...lista.map((x) => u.angleTo(v3(x.la, x.lo)) / R));
  return { lat, lon, r: 1.9 + Math.max(0, Math.min(1, (abre - 20) / 55)) * 1.15 };
}
/** Dónde mira el globo en cada pestaña: el especial, en su foco; un eje, en el centro de sus señales. */
function encuadre() {
  if (esEsp(eje)) return { lat: E.foco.lat + 5, lon: E.foco.lon + 3, r: 2.0 };
  return vista(D.semanas[semana].s.filter((x) => eje === 'todo' || x.e === eje));
}
const LUZ = { ia: 1 }, luz = (id) => (esEsp(id) ? 0.45 : LUZ[id] ?? 0.15);
function elegirEje(id) {
  if (esEsp(id)) { E = ESPS.find((x) => x.id === id) ?? E; parar(); }
  eje = id; cerrar(); $('cp-ficha').hidden = true;
  document.querySelectorAll('[data-eje]').forEach((b) => b.setAttribute('aria-pressed', b.dataset.eje === id));
  for (const k of Object.keys(objetivo)) objetivo[k] = esEsp(k) ? +(id === k) : +(id === 'todo' || id === k);
  mat && (mat.uniforms.uLuz.value = luz(id));
  armarMarcas(); paneles(); avisar(); $('cp-senales').scrollTop = 0;
  const k = encuadre(); ir({ ...k, r: k.r * ajuste(), p: 90 });
  if (!esEsp(id)) abrirPrimera();
  requestAnimationFrame(medirTapas);
}
function irSemana(i) { semana = Math.max(0, Math.min(D.semanas.length - 1, i)); if (!play) t = semana; $('cp-ficha').hidden = true; armarMarcas(); paneles(); avisar(); subir(); requestAnimationFrame(medirTapas); }
document.querySelectorAll('[data-eje]').forEach((b) => (b.onclick = () => elegirEje(b.dataset.eje)));
$('cp-rango').oninput = (e) => { parar(); irSemana(+e.target.value); };
function parar() { play = false; $('cp-play').setAttribute('aria-pressed', 'false'); $('cp-play').firstElementChild.textContent = '▶'; }
$('cp-play').onclick = () => {
  if (play) return parar();
  if (semana >= D.semanas.length - 1) { semana = 0; t = 0; armarMarcas(); paneles(); }
  play = true; $('cp-play').setAttribute('aria-pressed', 'true'); $('cp-play').firstElementChild.textContent = '❚❚';
};
{ // arrastre
  const pt = new Map(); const el = $('cp-cv');
  el.addEventListener('pointerdown', (e) => { pt.set(e.pointerId, [e.clientX, e.clientY]); el.setPointerCapture(e.pointerId); vuelo = null; });
  el.addEventListener('pointermove', (e) => { const a = pt.get(e.pointerId); if (!a) return; const k = (c.r / EH()) * 42; c.lon -= ((e.clientX - a[0]) * k) / Math.max(0.3, Math.cos(c.lat * R)); c.lat = Math.max(-70, Math.min(75, c.lat + (e.clientY - a[1]) * k)); pt.set(e.pointerId, [e.clientX, e.clientY]); sucio = true; });
  for (const x of ['pointerup', 'pointercancel']) el.addEventListener(x, (e) => pt.delete(e.pointerId));
}

/* ---------- cuadro ---------- */
let ult = performance.now();
function cuadro(now) {
  requestAnimationFrame(cuadro);
  const dt = Math.min(0.1, (now - ult) / 1000); ult = now;
  if (!ok || !visible) return;
  if (vuelo) { const k = Math.min(1, (now - vuelo.t) / vuelo.ms), q = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, { a, b } = vuelo; for (const x of ['lat', 'lon', 'p', 'h', 'r']) c[x] = a[x] + (b[x] - a[x]) * q; sucio = true; if (k === 1) vuelo = null; }
  let cambia = false;
  for (const k of Object.keys(mezcla)) { const d = objetivo[k] - mezcla[k]; if (Math.abs(d) > 0.001) { mezcla[k] += d * Math.min(1, dt * 5); cambia = true; } else mezcla[k] = objetivo[k]; }
  if (play) {
    t = Math.min(D.semanas.length - 1, t + dt / 1.6);
    const s = Math.floor(t + 0.001); if (s !== semana) { semana = s; armarMarcas(); paneles(); }
    if (t >= D.semanas.length - 1) { t = semana = D.semanas.length - 1; parar(); paneles(); }
    cambia = true;
  }
  if (CORRE !== CENTRO) { CORRE = Math.abs(CENTRO - CORRE) < 0.5 ? CENTRO : CORRE + (CENTRO - CORRE) * Math.min(1, dt * 4); sucio = true; }
  if (cambia) subir();
  if (!quieto) { mat.uniforms.uT.value = now / 1000; sucio = true; }
  if (!sucio) return; sucio = false;
  camara(); ren.render(esc3, cam); ubicar();
}
function medir() { if (!ok) return; ren.setPixelRatio(Math.min(devicePixelRatio, EW() < 700 ? 1.5 : 2)); ren.setSize(EW(), EH(), false); medirTapas(); sucio = true; }
new ResizeObserver(medir).observe($('cp-esc'));
new IntersectionObserver(([e]) => { visible = e.isIntersecting; sucio = true; }).observe($('cp-esc'));
Object.assign(c, encuadre()); c.r *= ajuste(); medir(); if (mat) mat.uniforms.uLuz.value = luz(eje);
for (const h of document.querySelectorAll('.cp-esp-hora')) { // la hora del especial: si la última actualización no es de hoy, se dice el día
  const iso = h.dataset.iso;
  if (iso && iso.slice(0, 10) !== new Date().toLocaleDateString('en-CA', { timeZone: 'America/Montevideo' })) {
    const dia = new Date(`${iso}:00-03:00`).toLocaleDateString('es-UY', { day: 'numeric', month: 'short', timeZone: 'America/Montevideo' }).replace('.', '');
    h.textContent = `Actualizado el ${dia}, a las ${iso.slice(11, 16).replace(/^0/, '')}`;
  }
}
armarMarcas(); paneles(); subir(); medirTapas(); requestAnimationFrame(cuadro);
/** "/#ver-7": viene de /senales y abre esa señal en su eje. */
function desdeEnlace() {
  const n = +(location.hash.match(/^#ver-(\d+)$/)?.[1] ?? 0), x = n && D.semanas[HOY].s.find((s) => s.n === n);
  if (!x) return false;
  if (semana !== HOY) irSemana(HOY);
  elegirEje(x.e); if (EW() > 900) ROOT.scrollIntoView({ block: 'nearest' }); abrir(n, { mover: true }); return true;
}
addEventListener('hashchange', desdeEnlace);
if (!desdeEnlace() && !esEsp(eje)) abrirPrimera();
