// @ts-nocheck
/**
 * Portada del monitor: un globo en Collage 27 (tierra gris sobre negro pleno, el
 * país del especial en rojo) y, alrededor, el desplegable, la lista, la ficha y
 * el resumen. Los datos vienen armados desde MonitorPortada.astro; acá solo se
 * filtran, se dibujan y se conectan con el globo.
 */
const $ = (i) => document.getElementById(i), R = Math.PI / 180;
const ROOT = $('mp'), BASE = ROOT.dataset.base, D = JSON.parse($('mp-datos').textContent), TEND = JSON.parse($('mp-tend').textContent);
const quieto = matchMedia('(prefers-reduced-motion:reduce)').matches;
const movil = () => matchMedia('(max-width:1000px)').matches;
const EW = () => $('mp-esc').clientWidth, EH = () => $('mp-esc').clientHeight;
const v3 = (la, lo, r = 1) => new THREE.Vector3(Math.cos(la * R) * Math.cos(lo * R) * r, Math.sin(la * R) * r, -Math.cos(la * R) * Math.sin(lo * R) * r);
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (ch) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[ch]);
const norm = (s) => String(s ?? '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const hoy = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Montevideo' });

const MODOS = [
  ...D.esps.map((e) => ({ id: e.id, tipo: 'esp', nombre: e.nombre, e })),
  ...D.modosSen.map((m) => ({ id: m.id, tipo: 'sen', eje: m.eje, nombre: m.eje ? m.nombre : 'Todas' })),
];
let modo = MODOS.find((m) => m.id === ROOT.dataset.modo) ?? MODOS[0];
let filas = [], vis = [], q = '', cat = '', sel = null, luz = null, marcas = [];

/* ---------- escena ---------- */
let ren, esc3, cam, mat, ok = true, sucio = true, vuelo = null, visible = true, paisObj = 0, pais = 0;
const c = { lat: 20, lon: 40, r: 2.2, p: 90, h: 0 };
const texPais = {};
try {
  ren = new THREE.WebGLRenderer({ canvas: $('mp-cv'), antialias: true });
  ren.outputColorSpace = THREE.LinearSRGBColorSpace; THREE.ColorManagement.enabled = false;
  ren.setClearColor(new THREE.Color(6 / 255, 6 / 255, 7 / 255));
  esc3 = new THREE.Scene(); cam = new THREE.PerspectiveCamera(34, 1, 0.01, 20);
  const negro = new THREE.DataTexture(new Uint8Array([0, 0, 0, 255]), 1, 1); negro.needsUpdate = true;
  mat = new THREE.ShaderMaterial({
    uniforms: { tBase: { value: null }, tPais: { value: negro }, uPais: { value: 0 } },
    vertexShader: 'varying vec2 vUv;varying float vF;void main(){vUv=uv;vec4 w=modelViewMatrix*vec4(position,1.);vF=1.-max(0.,dot(normalize(normalMatrix*normal),normalize(-w.xyz)));gl_Position=projectionMatrix*w;}',
    fragmentShader: `uniform sampler2D tBase,tPais;uniform float uPais;varying vec2 vUv;varying float vF;
      void main(){vec3 b=texture2D(tBase,vUv).rgb;float m=texture2D(tPais,vUv).r;
        b=mix(b,vec3(.878,.125,.165),smoothstep(.3,.7,m)*.92*uPais);
        b+=vec3(.6,.58,.55)*pow(vF,3.)*.16;gl_FragColor=vec4(b,1.);}`,
  });
  const esfera = new THREE.Mesh(new THREE.SphereGeometry(1, 192, 128), mat); esfera.visible = false;
  const aire = new THREE.Mesh(new THREE.SphereGeometry(1.05, 96, 64), new THREE.ShaderMaterial({
    side: THREE.BackSide, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    vertexShader: 'varying vec3 n,w;void main(){n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*q;}',
    fragmentShader: 'varying vec3 n,w;void main(){float f=abs(dot(n,normalize(w)));gl_FragColor=vec4(.62,.6,.56,1.)*smoothstep(0.,.35,f)*.16*smoothstep(0.,.12,f);}',
  }));
  esc3.add(aire, esfera);
  new THREE.TextureLoader().load(BASE + 'tierra-gris-4k.webp', (x) => { x.anisotropy = ren.capabilities.getMaxAnisotropy(); mat.uniforms.tBase.value = x; esfera.visible = true; sucio = true; ROOT.classList.add('mp-listo'); });
} catch (e) { ok = false; ROOT.classList.add('mp-listo'); }
function usarPais() {
  const e = modo.tipo === 'esp' ? modo.e : null;
  paisObj = e && e.pais ? 1 : 0;
  if (!ok || !e || !e.pais) return;
  if (texPais[e.id]) { mat.uniforms.tPais.value = texPais[e.id]; return; }
  new THREE.TextureLoader().load(e.pais, (x) => { texPais[e.id] = x; if (modo.e === e) { mat.uniforms.tPais.value = x; sucio = true; } });
}

/* ---------- cámara ---------- */
let DX = 0, UTIL = 0; // corre el globo al hueco entre las columnas
function ir(o, ms = 1600) {
  const a = { ...c }, b = { ...c, ...o }; b.lon = a.lon + ((((b.lon - a.lon + 540) % 360) + 360) % 360 - 180);
  if (quieto || !ok) { Object.assign(c, b); sucio = true; return; }
  vuelo = { a, b, t: performance.now(), ms };
}
function camara() {
  const u = v3(c.lat, c.lon), e = new THREE.Vector3(-Math.sin(c.lon * R), 0, -Math.cos(c.lon * R)), n = new THREE.Vector3().crossVectors(u, e);
  const f = n.multiplyScalar(Math.cos(c.h * R)).addScaledVector(e, Math.sin(c.h * R));
  cam.position.copy(u).addScaledVector(u, c.r * Math.sin(c.p * R)).addScaledVector(f, -c.r * Math.cos(c.p * R));
  cam.up.copy(f); cam.lookAt(u); cam.aspect = EW() / EH(); cam.setViewOffset(EW(), EH(), -DX, 0, EW(), EH()); cam.updateProjectionMatrix(); cam.updateMatrixWorld();
}
const ajuste = () => Math.max(1, Math.min(2.4, 1.1 / ((UTIL || EW()) / EH())));
function vista(lista) {
  if (!lista.length) return { lat: 18, lon: -30, r: 2.6 };
  const v = new THREE.Vector3(); lista.forEach((x) => v.add(v3(x.la, x.lo))); if (v.length() < 0.2) v.copy(v3(18, -30)); v.normalize();
  const lat = Math.max(-35, Math.min(55, Math.asin(v.y) / R)), lon = Math.atan2(-v.z, v.x) / R, u = v3(lat, lon);
  const abre = Math.max(...lista.map((x) => u.angleTo(v3(x.la, x.lo)) / R));
  return { lat, lon, r: 1.9 + Math.max(0, Math.min(1, (abre - 20) / 55)) * 1.15 };
}
function encuadre() {
  if (modo.tipo === 'esp') return { lat: modo.e.foco.lat + 4, lon: modo.e.foco.lon + 2, r: 2.0 };
  return vista(filas);
}
function encuadrar(ms) { const k = encuadre(); ir({ ...k, r: k.r * ajuste(), p: 90 }, ms); }

/* ---------- filas y lista ---------- */
const filasDe = (m) => (m.tipo === 'esp' ? m.e.filas : D.filasSen.filter((f) => !m.eje || f.e === m.eje));
const umOn = (f) => f.um && Date.now() < f.um;
const INT = [0, 5, 9, 14];
function filaHTML(f, i) {
  if (modo.tipo === 'esp') {
    return `<li><button type="button" class="mp-f" data-i="${i}"><span class="mp-f__k">${esc(f.kn)} · ${esc(f.cu)}${f.nu ? '<em>Nuevo</em>' : ''}</span><span class="mp-f__t">${esc(f.ti)}</span></button></li>`;
  }
  const tir = f.tir.map((x) => (x.t ? `<i class="${x.t}" style="height:${INT[x.i] ?? 5}px" title="Semana ${x.s}: ${esc(TEND[x.t])}, intensidad ${x.i}"></i>` : `<i class="no" title="Semana ${x.s}: sin esta señal"></i>`)).join('');
  const lectura = f.tir.map((x) => (x.t ? `semana ${x.s}, ${TEND[x.t].toLowerCase()}` : `semana ${x.s}, sin señal`)).join('; ');
  return `<li><button type="button" class="mp-f" data-i="${i}"><span class="mp-f__k">${esc(f.en)} · Señal ${f.n}${umOn(f) ? '<em>Último momento</em>' : ''}</span><span class="mp-f__t">${esc(f.ti)}</span>` +
    `<span class="mp-f__m"><b class="t-${f.t}">${esc(TEND[f.t])}</b><span class="mp-int" role="img" aria-label="Intensidad ${f.i} de 3">${[1, 2, 3].map((k) => `<i class="${k <= f.i ? 'l' : ''}"></i>`).join('')}</span>` +
    `<span class="mp-tir" role="img" aria-label="${esc(lectura)}">${tir}</span><span class="mp-tir-pie">S${D.sen.desde} a S${D.sen.hasta}</span></span></button></li>`;
}
function textoDe(f) { return [f.ti, f.lu, f.h, f.kn, f.en, f.p].join(' '); }
function pintarLista() {
  const ql = norm(q.trim());
  vis = filas.map((_, i) => i).filter((i) => (!cat || filas[i].k === cat) && (!ql || norm(textoDe(filas[i])).includes(ql)));
  $('mp-lista').innerHTML = vis.map((i) => filaHTML(filas[i], i)).join('');
  $('mp-vacio').hidden = vis.length > 0;
  marcarFilas(); armarMarcas();
}
function marcarFilas() {
  const idx = luz ? new Set(luz.idx) : null;
  for (const b of $('mp-lista').querySelectorAll('.mp-f')) { const i = +b.dataset.i; b.classList.toggle('on', i === sel); b.classList.toggle('luz', !!idx && idx.has(i) && i !== sel); }
}

/* ---------- cabeza, filtros y columna derecha ---------- */
function hora(iso) {
  const h = iso.slice(11, 16).replace(/^0/, '');
  if (iso.slice(0, 10) === hoy()) return `Actualizado a las ${h}`;
  const dia = new Date(`${iso}:00-03:00`).toLocaleDateString('es-UY', { day: 'numeric', month: 'short', timeZone: 'America/Montevideo' }).replace('.', '');
  return `Actualizado el ${dia}, a las ${h}`;
}
function vieneHTML(lista) {
  return lista.length ? `<div class="mp-viene"><p class="mp-sub">Lo que viene</p><ul>${lista.map((v) => `<li><b>${esc(v.c)}.</b> ${esc(v.t)}</li>`).join('')}</ul></div>` : '';
}
function pintarMarco() {
  if (modo.tipo === 'esp') {
    const e = modo.e;
    $('mp-cabeza').innerHTML = `<h2 class="mp-h">${esc(e.titulo)}</h2>` + (e.lectura ? `<div class="mp-lec"><p class="mp-sub">${e.borrador ? 'La lectura (borrador, sin firmar)' : 'La lectura de Martín Sarthou'}</p><p>${esc(e.lectura)}</p><a href="${e.url}#lectura">Seguir leyendo <span aria-hidden="true">→</span></a></div>` : '');
    $('mp-filtros').innerHTML = `<button type="button" role="tab" data-cat="" aria-selected="${!cat}">Todo <small>${e.total}</small></button>` +
      e.cats.map((k) => `<button type="button" role="tab" data-cat="${esc(k.k)}" aria-selected="${cat === k.k}">${esc(k.n)} <small>${k.c}</small></button>`).join('');
    $('mp-der').innerHTML = `<p class="mp-num">${e.total}</p><p class="mp-num-txt">hechos y declaraciones con fuente, desde el ${esc(e.desde)}</p>` +
      (e.nuevos ? `<p class="mp-nuevos">${e.nuevos} ${e.nuevos === 1 ? 'nuevo' : 'nuevos'} en las últimas tres horas</p>` : '') +
      `<p class="mp-hora">${esc(hora(e.iso))}</p><p class="mp-cad">${esc(e.cadencia)}</p>` + vieneHTML(e.viene);
    $('mp-viene2').innerHTML = vieneHTML(e.viene);
    $('mp-q').placeholder = `Buscar en el especial ${e.nombre.replace(/^Especial /, '')}`;
  } else {
    const s = D.sen, n = filas.length, escalan = filas.filter((f) => f.t === 'escala').length, donde = modo.eje ? modo.nombre : 'los cuatro ejes';
    $('mp-cabeza').innerHTML = `<h2 class="mp-h">Señales, semana ${s.semana}${modo.eje ? `: ${esc(modo.nombre)}` : ''}</h2>` +
      `<p class="mp-res"><b>${escalan} de ${n}</b> ${n === 1 ? 'señal' : 'señales'} ${escalan === 1 ? 'escala' : 'escalan'} en ${esc(donde)}. Edición del ${esc(s.edicion)}.</p>`;
    $('mp-filtros').innerHTML = '';
    const agenda = s.agenda.filter((a) => !modo.eje || a.e === modo.eje).slice(0, 3);
    $('mp-der').innerHTML = `<p class="mp-num">${n}</p><p class="mp-num-txt">${n === 1 ? 'señal' : 'señales'} ${modo.eje ? `de ${esc(modo.nombre)}` : 'esta semana'}</p>` +
      (s.hora ? `<p class="mp-hora">Actualizado el ${esc(s.hora)}</p>` : `<p class="mp-hora">Edición del ${esc(s.edicion)}</p>`) +
      `<p class="mp-cad">Semanal, con actualizaciones diarias</p>` + vieneHTML(agenda);
    $('mp-viene2').innerHTML = vieneHTML(agenda);
    $('mp-q').placeholder = 'Buscar en Señales';
  }
  $('mp-modo-txt').textContent = modo.tipo === 'esp' ? modo.nombre : `Señales: ${modo.eje ? modo.nombre : 'todas'}`;
  const vivo = $('mp-modo').querySelector('.mp-vivo');
  if (modo.tipo === 'esp' && !vivo) $('mp-modo').insertAdjacentHTML('afterbegin', '<span class="mp-vivo" aria-hidden="true"></span>');
  if (modo.tipo !== 'esp' && vivo) vivo.remove();
  for (const o of $('mp-opciones').querySelectorAll('[data-modo]')) o.setAttribute('aria-selected', String(o.dataset.modo === modo.id));
}

/* ---------- ficha ---------- */
function seccion(titulo, html, clase = '') { return `<section class="${clase}"><p class="mp-sub">${titulo}</p>${html}</section>`; }
function abrir(i) {
  sel = i; luz = null; const f = filas[i];
  if (modo.tipo === 'esp') {
    const e = modo.e;
    $('mp-f-k').textContent = `${f.kn} · ${f.cu}${f.nu ? ' · Nuevo' : ''}`;
    $('mp-f-c').innerHTML = seccion('El hecho', `<p>${esc(f.h)}</p>${f.es || f.co ? `<p class="mp-est">${esc(f.es)}${f.co ? `${f.es ? ' · ' : ''}Corregido: ${esc(f.co)}` : ''}</p>` : ''}`) +
      seccion('Dónde', `<p>${esc(f.lu)}</p>`) + seccion(f.f.length > 1 ? 'Fuentes' : 'Fuente', `<ul>${f.f.map((x) => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.n)}</a></li>`).join('')}</ul>`);
    $('mp-f-a').href = `${e.url}#e-${f.id}`;
    $('mp-f-a').firstChild.textContent = `Ver en el especial ${e.nombre.replace(/^Especial /, '')} `;
  } else {
    $('mp-f-k').textContent = `${f.en} · Señal ${f.n} · ${TEND[f.t]} · intensidad ${f.i} · ${f.act}`;
    $('mp-f-c').innerHTML = seccion('El hecho', `<p>${esc(f.h)}</p>`) + (f.lec ? seccion('La lectura de Martín Sarthou', `<p>${esc(f.lec)}</p>`, 'mp-lec-f') : '') +
      seccion('Dónde', `<p>${esc(f.lu)}</p>`) + seccion('Fuente', `<ul>${f.f.map((x) => `<li><a href="${esc(x.u)}" target="_blank" rel="noopener">${esc(x.n)}</a></li>`).join('')}</ul>`);
    $('mp-f-a').href = `/senales/#senal-${f.n}`; $('mp-f-a').firstChild.textContent = 'Ver la señal completa ';
  }
  $('mp-f-t').textContent = f.ti; $('mp-ficha').hidden = false; $('mp-ficha').scrollTop = 0; ROOT.classList.add('mp-con-ficha');
  marcarFilas(); armarMarcas();
  requestAnimationFrame(() => { medirTapas(); ir({ lat: f.la, lon: f.lo, r: 1.55 * ajuste(), p: 86 }, 1300); });
}
function cerrar() { if ($('mp-ficha').hidden) return; $('mp-ficha').hidden = true; ROOT.classList.remove('mp-con-ficha'); sel = null; marcarFilas(); armarMarcas(); requestAnimationFrame(medirTapas); }
$('mp-ficha').querySelector('.mp-ficha__x').onclick = cerrar;

/* ---------- marcas en el globo ---------- */
function armarMarcas() {
  $('mp-marcas').replaceChildren();
  const grupos = new Map();
  for (const i of vis) {
    const f = filas[i], k = modo.tipo === 'esp' ? f.p : f.id;
    const g = grupos.get(k) ?? { k, c: f.p, la: f.la, lo: f.lo, idx: [], sen: modo.tipo === 'sen' };
    g.idx.push(i); grupos.set(k, g);
  }
  const selK = sel !== null ? (modo.tipo === 'esp' ? filas[sel].p : filas[sel].id) : null;
  marcas = [...grupos.values()].slice(0, 80).map((g) => {
    const b = document.createElement('button'), i = document.createElement('i'), l = document.createElement('span');
    const t = g.sen ? filas[g.idx[0]].i : g.idx.length >= 5 ? 3 : g.idx.length >= 2 ? 2 : 1;
    b.className = 'mp-m'; b.type = 'button'; b.dataset.t = t; b.title = g.c;
    b.setAttribute('aria-label', g.sen ? `${g.c}: ${filas[g.idx[0]].ti}` : `${g.c}: ${g.idx.length} ${g.idx.length === 1 ? 'hecho' : 'hechos'}`);
    l.textContent = g.c; b.append(i, l); b.onclick = () => tocarPunto(g);
    $('mp-marcas').append(b);
    return { g, b, l, p: v3(g.la, g.lo, 1.002), on: g.k === selK || (luz && luz.k === g.k) };
  });
  sucio = true;
}
function tocarPunto(g) {
  if (movil()) { abrir(g.idx[0]); return; } // en el celular la lista queda abajo: se abre la ficha
  luz = g; sel = null; $('mp-ficha').hidden = true; ROOT.classList.remove('mp-con-ficha'); marcarFilas(); armarMarcas(); requestAnimationFrame(medirTapas);
  const b = $('mp-lista').querySelector(`.mp-f[data-i="${g.idx[0]}"]`); if (b) b.scrollIntoView({ block: 'nearest', behavior: quieto ? 'auto' : 'smooth' });
  ir({ lat: g.la, lon: g.lo, r: Math.min(c.r, 1.7 * ajuste()), p: 88 }, 1100);
}
let tapas = [];
function medirTapas() {
  const e = $('mp-esc').getBoundingClientRect(), W = e.width;
  tapas = ['.mp-izq', '.mp-der', '.mp-menu', '#mp-ficha'].map((s) => ROOT.querySelector(s)).filter((x) => x && !x.hidden && getComputedStyle(x).visibility !== 'hidden').map((x) => x.getBoundingClientRect())
    .filter((r) => r.width && r.bottom > e.top && r.top < e.bottom && r.right > e.left && r.left < e.right).map((r) => [r.left - e.left - 8, r.top - e.top - 6, r.right - e.left + 8, r.bottom - e.top + 6]);
  if (!movil()) {
    const izq = ROOT.querySelector('.mp-izq').getBoundingClientRect(), der = ($('mp-ficha').hidden ? ROOT.querySelector('.mp-der') : $('mp-ficha')).getBoundingClientRect();
    const a = izq.right - e.left + 12, b = der.left - e.left - 12;
    DX = (a + b) / 2 - W / 2; UTIL = Math.max(200, b - a);
  } else { DX = 0; UTIL = 0; }
  sucio = true;
}
function ubicar() {
  const W = EW(), H = EH(), cp = cam.position, oc = [...tapas], d = new THREE.Vector3();
  const o = new THREE.Vector3().project(cam), cx = ((o.x + 1) / 2) * W, cy = ((1 - o.y) / 2) * H;
  const Dc = cp.length(), w = cp.clone().normalize(), up = cam.up.clone().sub(w.clone().multiplyScalar(cam.up.dot(w))).normalize();
  const hq = w.clone().multiplyScalar(1 / Dc).addScaledVector(up, Math.sqrt(1 - 1 / (Dc * Dc))).project(cam);
  const rr = Math.hypot(((hq.x + 1) / 2) * W - cx, ((1 - hq.y) / 2) * H - cy);
  const dentro = (x, y) => tapas.some((r) => x > r[0] && x < r[2] && y > r[1] && y < r[3]);
  const L = marcas.map((m) => {
    const q = m.p.clone().project(cam); let sx = ((q.x + 1) / 2) * W, sy = ((1 - q.y) / 2) * H;
    m.cara = d.copy(cp).sub(m.p).normalize().dot(m.p) / m.p.length();
    m.atras = m.cara <= 0.06; m.dx = 1; let libre = true;
    if (m.atras && (!m.g.sen || rr * 1.08 + 18 > Math.min(W, H) / 2 + 60)) libre = false;
    else if (m.atras) { // señales del otro lado: en el borde del globo, en su dirección
      const a0 = Math.atan2(sy - cy, sx - cx); libre = false;
      for (const k of [0, 1, -1, 2, -2, 3, -3, 4, -4, 5, -5]) { const a = a0 + k * 0.12, x = cx + Math.cos(a) * (rr * 1.08 + 18), y = cy + Math.sin(a) * (rr * 1.08 + 18); if (x > 10 && x < W - 10 && y > 10 && y < H - 10 && !dentro(x, y)) { sx = x; sy = y; libre = true; break; } }
      m.dx = sx - cx;
    }
    m.sx = sx; m.sy = sy; m.vis = libre && sx > 8 && sx < W - 8 && sy > 8 && sy < H - 8 && (m.atras || !dentro(sx, sy));
    return m;
  }).sort((a, b) => b.on - a.on || a.atras - b.atras || b.g.idx.length - a.g.idx.length);
  for (const m of L) if (m.vis) oc.push([m.sx - 6, m.sy - 6, m.sx + 6, m.sy + 6, m, 'punto']);
  for (const m of L) {
    m.b.style.display = m.vis ? '' : 'none'; if (!m.vis) continue;
    m.b.classList.toggle('on', m.on); m.b.classList.toggle('atras', m.atras); m.b.style.transform = `translate(${m.sx}px,${m.sy}px)`;
    const w = m.l.offsetWidth, h = m.l.offsetHeight || 18, der = [12, -h / 2], izq = [-12 - w, -h / 2];
    const op = m.atras ? (m.dx >= 0 ? [der, izq] : [izq, der]) : [der, izq, [-w / 2, -12 - h], [-w / 2, 12]];
    let y = null;
    if (m.atras || m.cara > 0.2 || m.on) for (const [a, b] of op) { const r = [m.sx + a, m.sy + b, m.sx + a + w, m.sy + b + h]; if (r[0] < 4 || r[2] > W - 4 || r[1] < 4 || r[3] > H - 4) continue; if (!oc.some((o) => o[4] !== m && !(m.on && o[5]) && r[0] < o[2] && r[2] > o[0] && r[1] < o[3] && r[3] > o[1])) { y = [a, b]; oc.push([...r, m]); break; } }
    m.l.style.visibility = y ? '' : 'hidden'; if (y) { m.l.style.left = y[0] + 'px'; m.l.style.top = y[1] + 'px'; }
  }
}

/* ---------- modos ---------- */
function elegir(id, ms) {
  modo = MODOS.find((m) => m.id === id) ?? modo; ROOT.dataset.modo = modo.id;
  filas = filasDe(modo); q = ''; cat = ''; sel = null; luz = null; $('mp-q').value = ''; $('mp-ficha').hidden = true; ROOT.classList.remove('mp-con-ficha');
  pintarMarco(); pintarLista(); usarPais(); encuadrar(ms); requestAnimationFrame(medirTapas);
}
function menu(abrirlo) {
  $('mp-opciones').hidden = !abrirlo; $('mp-modo').setAttribute('aria-expanded', String(abrirlo));
  if (abrirlo) ($('mp-opciones').querySelector('[aria-selected=true]') ?? $('mp-opciones').querySelector('[data-modo]')).focus();
}
$('mp-modo').onclick = () => menu($('mp-opciones').hidden);
$('mp-opciones').addEventListener('click', (e) => { const b = e.target.closest('[data-modo]'); if (!b) return; menu(false); $('mp-modo').focus(); if (b.dataset.modo !== modo.id) elegir(b.dataset.modo); });
$('mp-opciones').addEventListener('keydown', (e) => {
  const ops = [...$('mp-opciones').querySelectorAll('[data-modo]')], i = ops.indexOf(document.activeElement);
  if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); ops[(i + (e.key === 'ArrowDown' ? 1 : -1) + ops.length) % ops.length].focus(); }
});
document.addEventListener('click', (e) => { if (!$('mp-opciones').hidden && !e.target.closest('.mp-menu')) menu(false); });
document.addEventListener('keydown', (e) => { if (e.key !== 'Escape') return; if (!$('mp-opciones').hidden) { menu(false); $('mp-modo').focus(); } else cerrar(); });
$('mp-q').addEventListener('input', (e) => { q = e.target.value; luz = null; pintarLista(); });
$('mp-filtros').addEventListener('click', (e) => { const b = e.target.closest('[data-cat]'); if (!b) return; cat = b.dataset.cat; luz = null; for (const x of $('mp-filtros').querySelectorAll('[data-cat]')) x.setAttribute('aria-selected', String(x === b)); pintarLista(); });
$('mp-lista').addEventListener('click', (e) => { const b = e.target.closest('.mp-f'); if (b) abrir(+b.dataset.i); });
{ // arrastre
  const pt = new Map(), el = $('mp-cv');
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
  if (vuelo) { const k = Math.min(1, (now - vuelo.t) / vuelo.ms), e = k < 0.5 ? 4 * k * k * k : 1 - (-2 * k + 2) ** 3 / 2, { a, b } = vuelo; for (const x of ['lat', 'lon', 'p', 'h', 'r']) c[x] = a[x] + (b[x] - a[x]) * e; sucio = true; if (k === 1) vuelo = null; }
  if (Math.abs(paisObj - pais) > 0.002) { pais += (paisObj - pais) * Math.min(1, quieto ? 1 : dt * 4); mat.uniforms.uPais.value = pais; sucio = true; } else if (pais !== paisObj) { pais = paisObj; mat.uniforms.uPais.value = pais; sucio = true; }
  if (!sucio) return; sucio = false;
  camara(); ren.render(esc3, cam); ubicar();
}
function medir() { if (!ok) return; ren.setPixelRatio(Math.min(devicePixelRatio, EW() < 700 ? 1.5 : 2)); ren.setSize(EW(), EH(), false); medirTapas(); }
new ResizeObserver(medir).observe($('mp-esc'));
new IntersectionObserver(([e]) => { visible = e.isIntersecting; sucio = true; }).observe($('mp-esc'));
medir();
elegir(modo.id, 0);
Object.assign(c, encuadre()); c.r *= ajuste(); vuelo = null; sucio = true;
requestAnimationFrame(cuadro);
export {};
