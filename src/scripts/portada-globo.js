// @ts-nocheck
/**
 * Globo de Señales (/senales/globo): las señales en su lugar, el resumen que vuela de
 * una a otra, las semanas anteriores y los hilos por tema. Lee /senales/globo.json, que
 * se arma en el build con las ediciones. three.js (r160, licencia MIT) y el relieve
 * están en public/senales-globo/. El detalle está en CLAUDE.md.
 */
const $=i=>document.getElementById(i),esc=s=>String(s??'').replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';'),R=Math.PI/180;
const MES='ene feb mar abr may jun jul ago set oct nov dic'.split(' '),dia=f=>+f.slice(8,10)+' '+MES[+f.slice(5,7)-1],hora=f=>dia(f)+', '+f.slice(11,16);
let EJE={};const TEN={escala:'↗ Escala',estable:'→ Se sostiene',afloja:'↘ Afloja'},INT=['','baja','media','alta'];
let HILOS={},ULT;const BASE=document.getElementById('pg').dataset.base;
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,chico=()=>innerWidth<=860,EW=()=>$('pg-esc').clientWidth,EH=()=>$('pg-esc').clientHeight;
let D,vis=[],vista='inicio',abierta=null,hilo=null,film=null,capa='hecho',visible=true;

/* ---------- globo ---------- */
let parche;const TES=new Set($('teselas').textContent.split(','));
const v3=(la,lo,r=1)=>new THREE.Vector3(Math.cos(la*R)*Math.cos(lo*R)*r,Math.sin(la*R)*r,-Math.cos(la*R)*Math.sin(lo*R)*r);
let ren,esc3,cam,sucio=true,arcos,parches=new Map(),ok=true;
const c={lat:14,lon:-12,r:2.35,p:80,h:0,ox:0,oy:0};let vuelo=null,suelto=true;
try{
 ren=new THREE.WebGLRenderer({canvas:$('cv'),antialias:true});ren.outputColorSpace=THREE.LinearSRGBColorSpace;THREE.ColorManagement.enabled=false;ren.setClearColor(new THREE.Color(6/255,13/255,23/255));
 esc3=new THREE.Scene();cam=new THREE.PerspectiveCamera(36,1,.01,10);arcos=new THREE.Group();
 const tx=new THREE.TextureLoader(),mt=new THREE.ShaderMaterial({uniforms:{t:{value:null}},transparent:true,depthWrite:false,
  vertexShader:'varying vec2 u;varying float f;void main(){u=uv;vec4 w=modelViewMatrix*vec4(position,1.);f=1.-max(0.,dot(normalize(normalMatrix*normal),normalize(-w.xyz)));gl_Position=projectionMatrix*w;}',
  fragmentShader:'uniform sampler2D t;varying vec2 u;varying float f;void main(){vec3 k=texture2D(t,u).rgb;gl_FragColor=vec4(k*1.12+vec3(.20,.33,.50)*pow(f,5.)*.75,1.);}'});
 const esfera=new THREE.Mesh(new THREE.SphereGeometry(1,192,128),mt);esfera.visible=false;
 const aire=new THREE.Mesh(new THREE.SphereGeometry(1.045,96,64),new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:'varying vec3 n,w;void main(){n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*q;}',
  fragmentShader:'varying vec3 n,w;void main(){float f=abs(dot(n,normalize(w)));gl_FragColor=vec4(.35,.52,.75,1.)*smoothstep(0.,.3,f)*.55*smoothstep(0.,.12,f);}'}));
 aire.renderOrder=0;esfera.renderOrder=1;arcos.renderOrder=3;esc3.add(aire,esfera,arcos);
 const carga=n=>tx.load(BASE+n,t=>{t.anisotropy=ren.capabilities.getMaxAnisotropy();mt.uniforms.t.value=t;esfera.visible=true;sucio=true;});carga('tierra-4k.jpg');
 // Relieve de cerca: teselas de 10 grados, solo las que rodean a la señal. Sirven para cualquier punto del mundo.
 const cache=new Map(),tesela=k=>cache.get(k)??cache.set(k,Promise.all(['.webp','.h.webp'].map(x=>tx.loadAsync(BASE+'r/'+k+x))).then(t=>{t[0].anisotropy=8;return t})).get(k);
 parche=(la,lo)=>{const id=la+','+lo;if(parches.has(id)){const q=parches.get(id);parches.delete(id);parches.set(id,q);return}
  const g=new THREE.Group(),ce=v3(la,lo),ks=[];g.op=0;g.mats=[];parches.set(id,g);esc3.add(g);const an=8.5/Math.max(.3,Math.cos(la*R));
  for(let a=Math.floor((la-8.5)/10)*10;a<la+8.5;a+=10)for(let o=Math.floor((lo-an)/10)*10;o<lo+an;o+=10){const w=((o+180)%360+360)%360-180,k=w+'_'+a;if(!TES.has(k))continue;ks.push(tesela(k).then(([t,h])=>{
   const N=128,ge=new THREE.PlaneGeometry(1,1,N,N),ps=ge.attributes.position,uv=ge.attributes.uv;for(let i=0;i<ps.count;i++){const q=v3(a+uv.getY(i)*10,w+uv.getX(i)*10);ps.setXYZ(i,q.x,q.y,q.z)}ge.computeBoundingSphere();
   const ma=new THREE.ShaderMaterial({transparent:true,uniforms:{t:{value:t},h:{value:h},o:{value:0},c:{value:ce}},
    vertexShader:'uniform sampler2D h;uniform vec3 c;varying vec2 u;varying float b;void main(){u=uv;b=1.-smoothstep(4.6,8.2,degrees(acos(min(1.,dot(position,c)))));float z=texture2D(h,(uv*128.+.5)/129.).r;gl_Position=projectionMatrix*modelViewMatrix*vec4(position*(1.+z*z*b*.0062),1.);}',
    fragmentShader:'uniform sampler2D t;uniform float o;varying vec2 u;varying float b;void main(){if(b<=0.)discard;gl_FragColor=vec4(texture2D(t,u).rgb*1.12,b*o);}'});
   const me=new THREE.Mesh(ge,ma);me.renderOrder=2;g.mats.push(ma);g.add(me)}))}
  Promise.allSettled(ks).then(()=>{g.t0=performance.now();sucio=true});
  while(parches.size>5){const[k0,m0]=parches.entries().next().value;esc3.remove(m0);m0.children.forEach(x=>{x.geometry.dispose();x.material.dispose()});parches.delete(k0)}};
}catch(e){ok=false;parche=()=>{};$('pg-esc').hidden=true}

const sc=()=>EW()/EH()<.9?Math.min(1.9,.95/(EW()/EH())):1;
function mano(){suelto=false;vuelo=null}
function ir(o,ms=2600){suelto=false;const a={...c},b={...c,...o};let dl=((b.lon-a.lon+540)%360+360)%360-180;b.lon=a.lon+dl;
 if(quieto||!ok){Object.assign(c,b);sucio=true;return}
 const ang=v3(a.lat,a.lon).angleTo(v3(b.lat,b.lon)),alto=Math.max(0,ang*.75-Math.max(a.r,b.r)*.35);vuelo={a,b,t:performance.now(),ms,alto}}
const lejos=()=>({r:(chico()?2.3:2.72)*sc(),p:82,h:0}),cerca=()=>({r:.2*sc(),p:50,h:0});
function camara(){
 const u=v3(c.lat,c.lon),e=new THREE.Vector3(-Math.sin(c.lon*R),0,-Math.cos(c.lon*R)),n=new THREE.Vector3().crossVectors(u,e),f=n.multiplyScalar(Math.cos(c.h*R)).addScaledVector(e,Math.sin(c.h*R));
 cam.position.copy(u).addScaledVector(u,c.r*Math.sin(c.p*R)).addScaledVector(f,-c.r*Math.cos(c.p*R));cam.up.copy(f);cam.lookAt(u);cam.near=c.r*.05;cam.far=c.r+3;
 const W=EW(),H=EH();cam.aspect=W/H;cam.setViewOffset(W,H,-c.ox*W,c.oy*H,W,H);cam.updateMatrixWorld()}
function medir(){if(!ok)return;ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.setSize(EW(),EH(),false);sucio=true}
const corr=()=>film?{ox:0,oy:.08}:chico()?{ox:0,oy:0}:{ox:Math.min(.2,225/EW()),oy:.07};
let antes=0;
function cuadro(t){requestAnimationFrame(cuadro);const dt=Math.min(60,t-antes);antes=t;
 if(film&&!film.pausa)pasoFilm(dt);
 if(vuelo){const k=Math.min(1,(t-vuelo.t)/vuelo.ms),q=k<.5?4*k*k*k:1-(-2*k+2)**3/2,{a,b}=vuelo;for(const x of['lat','lon','p','h'])c[x]=a[x]+(b[x]-a[x])*q;c.r=Math.exp(Math.log(a.r)+(Math.log(b.r)-Math.log(a.r))*q)+vuelo.alto*Math.sin(Math.PI*q);sucio=true;if(k==1)vuelo=null}
 else if(suelto&&!quieto&&ok&&visible&&!document.hidden){c.lon+=dt*.0022;sucio=true}
 const o=corr();for(const x of['ox','oy']){const d=o[x]-c[x];if(Math.abs(d)>.0005){c[x]+=quieto?d:d*Math.min(1,dt*.005);sucio=true}}
 for(const m of parches.values())if(m.t0){const q=Math.min(1,(t-m.t0)/600);m.op=q;sucio=true;if(q==1)m.t0=0}
 if(!sucio||!ok)return;sucio=false;camara();{const u=v3(c.lat,c.lon);for(const[k,g]of parches){const[a,o]=k.split(',').map(Number),z=g.op*Math.max(0,Math.min(1,(1.15-c.r)/.35))*Math.max(0,Math.min(1,(.42-u.angleTo(v3(a,o)))/.12));g.visible=z>0;g.mats.forEach(m=>m.uniforms.o.value=z)}}ren.render(esc3,cam);marcas()}

/* arrastre, rueda y pellizco */
{const pt=new Map();let mov=0,d0=0;const el=$('cv');
 el.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId);mano();d0=0});
 el.addEventListener('pointermove',e=>{const a=pt.get(e.pointerId);if(!a)return;const k=c.r/EH()*38;
  if(pt.size==1){c.lon-=(e.clientX-a[0])*k/Math.max(.3,Math.cos(c.lat*R));c.lat=Math.max(-78,Math.min(80,c.lat+(e.clientY-a[1])*k))}
  pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size==2){const[p,q]=[...pt.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d0)zoom(d0/d);d0=d}sucio=true});
 for(const x of['pointerup','pointercancel'])el.addEventListener(x,e=>{pt.delete(e.pointerId);d0=0});
 const zoom=f=>{mano();c.r=Math.max(.09,Math.min(4.6,c.r*f));c.p=c.r>1.4?82:c.r<.25?50:50+(c.r-.25)/1.15*32;sucio=true};
}

/* ---------- puntos y rótulos ---------- */
let grupos=[];
function puntos(){const g=new Map();for(const s of vis){const k=Math.round(s.lat*2)+','+Math.round(s.lon*2);g.has(k)?g.get(k).push(s):g.set(k,[s])}
 $('marcas').replaceChildren();grupos=[...g.values()].map(L=>{L=[...L].sort((a,b)=>(!!a.rotada)-(!!b.rotada));const s=L[0],b=document.createElement('button'),i=document.createElement('i'),x=document.createElement('span'),vj=s.rotada&&!hilo;
  b.className=`m ${s.tendencia} x${s.intensidad} ${vj?'vieja':''}`;const nom=q=>q.corto||(q.lugarMapa||q.lugar).split(/[,/]/)[0].trim();
  x.textContent=hilo?(q=>'S'+q[0].sem+(q[0].id!=q.at(-1).id?' a S'+q.at(-1).sem:''))([...L].sort((a,b)=>a.id.localeCompare(b.id))):[...new Set(L.filter(q=>vj||!q.rotada).map(nom))].slice(0,2).join(', ');b.setAttribute('aria-label',s.titulo);b.append(i,x);b.onclick=()=>abrir(s);$('marcas').append(b);return{L,b,x,p:v3(s.lat,s.lon,1.0005),s,vj,nom:nom(s)}});
 if(ok){arcos.clear();for(const s of vis)if(s.arco&&!s.rotada){const a=v3(s.lat,s.lon),b=v3(s.arco.lat,s.arco.lon),w=a.angleTo(b),q=[];for(let i=0;i<=80;i++){const t=i/80;q.push(a.clone().multiplyScalar(Math.sin((1-t)*w)/Math.sin(w)).addScaledVector(b,Math.sin(t*w)/Math.sin(w)).multiplyScalar(1+Math.sin(Math.PI*t)*w*.11))}
  arcos.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(q),new THREE.LineBasicMaterial({color:0xaabace,transparent:true,opacity:.75})));arcos.children.forEach(l=>l.renderOrder=3)}}sucio=true}
function marcas(){const W=EW(),H=EH(),oc=[],cp=cam.position,sel=film?film.act:abierta;
 const L=grupos.map(g=>{const q=g.p.clone().project(cam);g.sx=(q.x+1)/2*W;g.sy=(1-q.y)/2*H;g.on=g.p.dot(cp)>1.002&&q.z<1&&(!film||!g.vj);g.sel=!!sel&&g.L.includes(sel);return g}).sort((a,b)=>b.sel-a.sel||a.vj-b.vj||b.s.intensidad-a.s.intensidad);
 const x0=chico()?0:470,y1=chico()?H:H-$('pg-riel').offsetHeight-6;
 for(const g of L)if(g.on)oc.push([g.sx-9,g.sy-9,g.sx+9,g.sy+9,g]);
 for(const g of L){g.b.style.display=g.on?'':'none';if(!g.on)continue;g.b.classList.toggle('sel',g.sel);g.b.style.transform=`translate(${g.sx}px,${g.sy}px)`;g.b.style.zIndex=g.sel?5:g.vj?1:3;
  const w=(g.w||=0)||g.x.offsetWidth,h=g.x.offsetHeight||20,op=[[14,-h/2],[-14-w,-h/2],[-w/2,-14-h],[-w/2,14]];let y=null;
  for(const[a,b]of op){const r=[g.sx+a,g.sy+b,g.sx+a+w,g.sy+b+h];if(r[0]<x0+4||r[2]>W-6||r[1]<8||r[3]>y1)continue;if(!oc.some(o=>o[4]!==g&&r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1])){y=[a,b];oc.push([...r,g]);break}}
  if(!y&&g.sel)y=op[0];g.x.style.visibility=y&&!(g.vj&&!g.sel)?'':'hidden';if(y){g.x.style.left=y[0]+'px';g.x.style.top=y[1]+'px'}}}

/* ---------- panel: la persona elige, nada avanza solo ---------- */
const TODAS=()=>D.senales,HOY=()=>D.senales.filter(s=>s.id==D.id&&!s.rotada),delHilo=h=>TODAS().filter(s=>s.hilos.includes(h)).sort((a,b)=>a.fecha.localeCompare(b.fecha));
const nombre=s=>s.corto||(s.lugarMapa||s.lugar).split(/[,/]/)[0].trim(),lista=()=>hilo?delHilo(hilo):HOY();
const fila=s=>`<button class="pg-fila" data-k="${s.k}"><small>${dia(s.fecha)}${s.id==D.id?', esta semana':', semana '+s.sem}</small><b>${esc(s.titulo)}</b><span class="t ${s.tendencia}">${TEN[s.tendencia]}</span></button>`;
const inicio=$('pg-panel').innerHTML;
function pintar(foco){
 const p=$('pg-panel');let h='';
 if(abierta){const s=abierta,L=lista(),i=L.indexOf(s),a=L[i-1],b=L[i+1],hh=s.hilos.filter(x=>delHilo(x).length>1);if(capa.startsWith('h:')&&!hh.includes(capa.slice(2)))capa='hecho';
  const cu=capa=='hecho'?`${s.dato?`<p class="pg-dato">${esc(s.dato[0].toUpperCase()+s.dato.slice(1))}</p>`:''}<p>${esc(s.hecho)}</p><p class="pg-meta">Fuente: <a target="_blank" rel="noopener" href="${/^https?:/.test(s.fuente.url)?esc(s.fuente.url):'#'}">${esc(s.fuente.nombre)}</a></p>`
   :capa=='lectura'?`<p class="pg-lec">${esc(s.lectura)}</p><p class="pg-meta">Lectura de Martín Sarthou, Director de LIMINAL.</p>`
   :`<p class="pg-meta">Las señales de este tema, de la más vieja a la más nueva. Tocá una para ir.</p>`+delHilo(capa.slice(2)).map(x=>x==s?`<div class="pg-fila pg-aca"><small>${dia(x.fecha)}, estás acá</small><b>${esc(x.titulo)}</b></div>`:fila(x)).join('');
  const T=(id,t)=>`<button role="tab" aria-selected="${capa==id}" data-capa="${id}">${t}</button>`;
  h=`<button class="pg-volver" data-a="volver">← ${hilo?'Volver al hilo':'Todo el globo'}</button><p class="pg-meta">${esc(EJE[s.eje])}, ${esc(s.lugar)}, ${dia(s.fecha)}</p><h2 tabindex="-1">${esc(s.titulo)}</h2><p class="pg-ten"><span class="t ${s.tendencia}">${TEN[s.tendencia]}</span>, intensidad ${INT[s.intensidad]}</p>
  <div class="pg-capas" role="tablist">${T('hecho','Qué pasó')}${T('lectura','La lectura')}${hh.map(x=>T('h:'+x,`Hilo: ${esc(HILOS[x][0])} (${delHilo(x).length})`)).join('')}</div><div class="pg-cuerpo">${cu}</div>
  <div class="pg-paso">${a?`<button data-k="${a.k}"><small>← Anterior</small>${esc(nombre(a))}</button>`:'<span></span>'}${b?`<button data-k="${b.k}"><small>Siguiente →</small>${esc(nombre(b))}</button>`:`<button data-a="volver"><small>Fin del recorrido</small>Volver</button>`}</div>`}
 else if(vista=='hilos'&&hilo){const L=delHilo(hilo);h=`<button class="pg-volver" data-a="hilos">← Todos los hilos</button><h2 tabindex="-1">${esc(HILOS[hilo][0])}</h2><p>${esc(HILOS[hilo][1])}. ${L.length} señales, del ${dia(L[0].fecha)} al ${dia(L.at(-1).fecha)}.</p><div class="pg-cuerpo">${L.map(fila).join('')}</div>`}
 else if(vista=='hilos')h=`<button class="pg-volver" data-a="inicio">← Todo el globo</button><h2 tabindex="-1">Hilos</h2><p>Un tema seguido en el tiempo, de una edición a otra.</p><div class="pg-cuerpo">${Object.keys(HILOS).map(k=>`<button class="pg-hilo" data-h="${k}"><b>${esc(HILOS[k][0])}</b><small>${esc(HILOS[k][1])}. ${delHilo(k).length} señales.</small></button>`).join('')}</div>`;
 else if(vista=='agenda')h=`<button class="pg-volver" data-a="inicio">← Todo el globo</button><h2 tabindex="-1">Lo que viene</h2><div class="pg-cuerpo">${D.agenda.map(a=>`<div class="pg-ag"><b>${esc(a.texto)}</b><p><small>${esc(a.eje)}</small>${esc(a.detalle)}</p></div>`).join('')}</div>`;
 else h=inicio;
 p.innerHTML=h;p.scrollTop=0;p.classList.toggle('pg-abierto',h!=inicio);
 document.querySelectorAll('#pg-riel [data-k]').forEach(b=>b.toggleAttribute('aria-current',abierta?.k==b.dataset.k));
 if(foco)p.querySelector('h2,h1')?.focus({preventScroll:true})}
function encuadre(){const m=new THREE.Vector3();vis.forEach(s=>m.add(v3(s.lat,s.lon)));m.normalize();const a=Math.max(...vis.map(s=>m.angleTo(v3(s.lat,s.lon))));ir({lat:Math.asin(m.y)/R,lon:Math.atan2(-m.z,m.x)/R,r:Math.max(.6,Math.min(2.4,a*3.4))*sc(),p:a>.5?82:64,h:0},2200)}
function abrir(s){abierta=s;capa='hecho';const L=lista();if(!L.includes(s)){hilo=null;vis=L.includes(s)?L:[...HOY(),s]}else vis=L;puntos();parche(s.lat,s.lon);ir({lat:s.lat,lon:s.lon,...cerca()});pintar(true);
 if(chico()){const y=$('pg').getBoundingClientRect().top+scrollY;if(Math.abs(scrollY-y)>40)scrollTo({top:y,behavior:quieto?'auto':'smooth'})}}
function casa(){abierta=hilo=null;vista='inicio';vis=HOY();puntos();pintar(true);ir(lejos(),1800);setTimeout(()=>{if(vista=='inicio'&&!abierta)suelto=true},2000)}
$('pg').addEventListener('click',e=>{const b=e.target.closest('[data-k],[data-a],[data-h],[data-capa]');if(!b||!D)return;e.preventDefault();const d=b.dataset;
 if(d.k){if(b.closest('#pg-riel'))hilo=null;abrir(TODAS().find(s=>s.k==d.k))}
 else if(d.capa){capa=d.capa;pintar();$('pg-panel').querySelector('[aria-selected=true]').focus({preventScroll:true})}
 else if(d.h){hilo=d.h;vista='hilos';abierta=null;vis=delHilo(hilo);puntos();pintar(true);encuadre()}
 else if(d.a=='recorrer'){hilo=null;abrir(HOY()[0])}
 else if(d.a=='hilos'){hilo=abierta=null;vista='hilos';vis=HOY();puntos();pintar(true);ir(lejos(),1500)}
 else if(d.a=='agenda'){vista='agenda';pintar(true)}
 else if(d.a=='volver'&&hilo){abierta=null;vista='hilos';vis=delHilo(hilo);puntos();pintar(true);encuadre()}
 else casa()});
$('pg').addEventListener('keydown',e=>{if(e.key=='Escape'&&(abierta||vista!='inicio'))casa()});
new ResizeObserver(medir).observe($('pg-esc'));new IntersectionObserver(([e])=>{visible=e.isIntersecting;sucio=true}).observe($('pg-esc'));
fetch($('pg').dataset.json).then(r=>r.json()).then(d=>{D=d;EJE=d.ejes;HILOS=Object.fromEntries(d.hilos.map(h=>[h.id,[h.nombre,h.baja]]));vis=HOY();medir();Object.assign(c,lejos(),corr(),{lat:18,lon:-62});$('pg').style.setProperty('--riel',$('pg-riel').offsetHeight+'px');puntos();$('pg').classList.add('pg-listo');requestAnimationFrame(cuadro);const irA=()=>{const m=location.hash.match(/^#ver-(\d+)$/),s=m&&HOY().find(x=>x.n==m[1]);if(s){hilo=null;abrir(s)}};irA();addEventListener('hashchange',irA)});
