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
let HILOS={},ULT;const BASE='/senales-globo/';
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,chico=()=>innerWidth<=860;
let D,vis=[],vista='sem',sem,abierta=null,hilo=null,film=null;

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
 const carga=n=>tx.load(BASE+n,t=>{t.anisotropy=ren.capabilities.getMaxAnisotropy();mt.uniforms.t.value=t;esfera.visible=true;sucio=true;if(n=='tierra-4k.jpg'&&ren.capabilities.maxTextureSize>=8192&&!chico())carga('tierra-8k.jpg')});carga('tierra-4k.jpg');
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
}catch(e){ok=false;parche=()=>{};$('cv').hidden=true}

const sc=()=>innerWidth/innerHeight<.9?Math.min(1.9,.95/(innerWidth/innerHeight)):1;
function mano(){suelto=false;vuelo=null}
function ir(o,ms=2600){suelto=false;const a={...c},b={...c,...o};let dl=((b.lon-a.lon+540)%360+360)%360-180;b.lon=a.lon+dl;
 if(quieto||!ok){Object.assign(c,b);sucio=true;return}
 const ang=v3(a.lat,a.lon).angleTo(v3(b.lat,b.lon)),alto=Math.max(0,ang*.75-Math.max(a.r,b.r)*.35);vuelo={a,b,t:performance.now(),ms,alto}}
const lejos=()=>({r:(chico()?2.6:2.65)*sc(),p:82,h:0}),cerca=()=>({r:.2*sc(),p:50,h:0});
function camara(){
 const u=v3(c.lat,c.lon),e=new THREE.Vector3(-Math.sin(c.lon*R),0,-Math.cos(c.lon*R)),n=new THREE.Vector3().crossVectors(u,e),f=n.multiplyScalar(Math.cos(c.h*R)).addScaledVector(e,Math.sin(c.h*R));
 cam.position.copy(u).addScaledVector(u,c.r*Math.sin(c.p*R)).addScaledVector(f,-c.r*Math.cos(c.p*R));cam.up.copy(f);cam.lookAt(u);cam.near=c.r*.05;cam.far=c.r+3;
 const W=innerWidth,H=innerHeight;cam.aspect=W/H;cam.setViewOffset(W,H,-c.ox*W,c.oy*H,W,H);cam.updateMatrixWorld()}
function medir(){if(!ok)return;ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.setSize(innerWidth,innerHeight,false);sucio=true}
const corr=()=>film?{ox:0,oy:.08}:chico()?{ox:0,oy:.24}:{ox:Math.min(.2,190/innerWidth),oy:.045};
let antes=0;
function cuadro(t){requestAnimationFrame(cuadro);const dt=Math.min(60,t-antes);antes=t;
 if(film&&!film.pausa)pasoFilm(dt);
 if(vuelo){const k=Math.min(1,(t-vuelo.t)/vuelo.ms),q=k<.5?4*k*k*k:1-(-2*k+2)**3/2,{a,b}=vuelo;for(const x of['lat','lon','p','h'])c[x]=a[x]+(b[x]-a[x])*q;c.r=Math.exp(Math.log(a.r)+(Math.log(b.r)-Math.log(a.r))*q)+vuelo.alto*Math.sin(Math.PI*q);sucio=true;if(k==1)vuelo=null}
 else if(suelto&&!quieto&&ok&&!document.hidden){c.lon+=dt*.0022;sucio=true}
 const o=corr();for(const x of['ox','oy']){const d=o[x]-c[x];if(Math.abs(d)>.0005){c[x]+=quieto?d:d*Math.min(1,dt*.005);sucio=true}}
 for(const m of parches.values())if(m.t0){const q=Math.min(1,(t-m.t0)/600);m.op=q;sucio=true;if(q==1)m.t0=0}
 if(!sucio||!ok)return;sucio=false;camara();{const u=v3(c.lat,c.lon);for(const[k,g]of parches){const[a,o]=k.split(',').map(Number),z=g.op*Math.max(0,Math.min(1,(1.15-c.r)/.35))*Math.max(0,Math.min(1,(.42-u.angleTo(v3(a,o)))/.12));g.visible=z>0;g.mats.forEach(m=>m.uniforms.o.value=z)}}ren.render(esc3,cam);marcas()}

/* arrastre, rueda y pellizco */
{const pt=new Map();let mov=0,d0=0;const el=$('cv');
 el.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId);mano();d0=0});
 el.addEventListener('pointermove',e=>{const a=pt.get(e.pointerId);if(!a)return;const k=c.r/innerHeight*38;
  if(pt.size==1){c.lon-=(e.clientX-a[0])*k/Math.max(.3,Math.cos(c.lat*R));c.lat=Math.max(-78,Math.min(80,c.lat+(e.clientY-a[1])*k))}
  pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size==2){const[p,q]=[...pt.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d0)zoom(d0/d);d0=d}sucio=true});
 for(const x of['pointerup','pointercancel'])el.addEventListener(x,e=>{pt.delete(e.pointerId);d0=0});
 const zoom=f=>{mano();c.r=Math.max(.09,Math.min(4.6,c.r*f));c.p=c.r>1.4?82:c.r<.25?50:50+(c.r-.25)/1.15*32;sucio=true};
 el.addEventListener('wheel',e=>{e.preventDefault();zoom(Math.exp(e.deltaY*.0012))},{passive:false})}

/* ---------- puntos y rótulos ---------- */
let grupos=[];
function puntos(){const g=new Map();for(const s of vis){const k=Math.round(s.lat*2)+','+Math.round(s.lon*2);g.has(k)?g.get(k).push(s):g.set(k,[s])}
 $('marcas').replaceChildren();grupos=[...g.values()].map(L=>{L=[...L].sort((a,b)=>(!!a.rotada)-(!!b.rotada));const s=L[0],b=document.createElement('button'),i=document.createElement('i'),x=document.createElement('span'),vj=s.rotada&&vista=='sem';
  b.className=`m ${s.tendencia} x${s.intensidad} ${vj?'vieja':''}`;const nom=q=>q.corto||(q.lugarMapa||q.lugar).split(/[,/]/)[0].trim();
  x.textContent=hilo?(q=>'S'+q[0].sem+(q[0].id!=q.at(-1).id?' a S'+q.at(-1).sem:''))([...L].sort((a,b)=>a.id.localeCompare(b.id))):[...new Set(L.filter(q=>vj||!q.rotada).map(nom))].slice(0,2).join(', ');b.setAttribute('aria-label',s.titulo);b.append(i,x);b.onclick=()=>abrir(s);$('marcas').append(b);return{L,b,x,p:v3(s.lat,s.lon,1.0005),s,vj,nom:nom(s)}});
 if(ok){arcos.clear();for(const s of vis)if(s.arco&&!s.rotada){const a=v3(s.lat,s.lon),b=v3(s.arco.lat,s.arco.lon),w=a.angleTo(b),q=[];for(let i=0;i<=80;i++){const t=i/80;q.push(a.clone().multiplyScalar(Math.sin((1-t)*w)/Math.sin(w)).addScaledVector(b,Math.sin(t*w)/Math.sin(w)).multiplyScalar(1+Math.sin(Math.PI*t)*w*.11))}
  arcos.add(new THREE.Line(new THREE.BufferGeometry().setFromPoints(q),new THREE.LineBasicMaterial({color:0xaabace,transparent:true,opacity:.75})));arcos.children.forEach(l=>l.renderOrder=3)}}sucio=true}
function marcas(){const W=innerWidth,H=innerHeight,oc=[],cp=cam.position,sel=film?film.act:abierta;
 const L=grupos.map(g=>{const q=g.p.clone().project(cam);g.sx=(q.x+1)/2*W;g.sy=(1-q.y)/2*H;g.on=g.p.dot(cp)>1.002&&q.z<1&&(!film||!g.vj);g.sel=!!sel&&g.L.includes(sel);return g}).sort((a,b)=>b.sel-a.sel||a.vj-b.vj||b.s.intensidad-a.s.intensidad);
 const x0=film||chico()?0:372,y1=film?H:chico()?H*.5-66:H-84;
 for(const g of L)if(g.on)oc.push([g.sx-9,g.sy-9,g.sx+9,g.sy+9,g]);
 for(const g of L){g.b.style.display=g.on?'':'none';if(!g.on)continue;g.b.classList.toggle('sel',g.sel);g.b.style.transform=`translate(${g.sx}px,${g.sy}px)`;g.b.style.zIndex=g.sel?5:g.vj?1:3;
  const w=(g.w||=0)||g.x.offsetWidth,h=g.x.offsetHeight||20,op=[[14,-h/2],[-14-w,-h/2],[-w/2,-14-h],[-w/2,14]];let y=null;
  for(const[a,b]of op){const r=[g.sx+a,g.sy+b,g.sx+a+w,g.sy+b+h];if(r[0]<x0+4||r[2]>W-6||r[1]<56||r[3]>y1)continue;if(!oc.some(o=>o[4]!==g&&r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1])){y=[a,b];oc.push([...r,g]);break}}
  if(!y&&g.sel)y=op[0];g.x.style.visibility=y&&!(g.vj&&!g.sel)?'':'hidden';if(y){g.x.style.left=y[0]+'px';g.x.style.top=y[1]+'px'}}}

/* ---------- panel ---------- */
const fila=s=>`<button class="fila ${s.tendencia} ${s.rotada&&!hilo?'vieja':''}" data-k="${s.k}"><b>${esc(s.titulo)}</b><small><span class="t">${TEN[s.tendencia]}</span>, ${esc(s.lugar.split(/ \/ |,| \(/)[0])}, ${dia(s.fecha)}${hilo?`, semana ${s.sem}`:''}</small></button>`;
const ed=id=>D.ediciones.find(x=>x.id==id),todas=()=>D.ediciones.flatMap(e=>e.senales),act=e=>e.senales.filter(s=>!s.rotada),delHilo=h=>todas().filter(s=>s.hilos.includes(h)).sort((a,b)=>a.fecha.localeCompare(b.fecha));
function cab(t,s){$('tit').textContent=t;$('sub').textContent=s}
function pintar(){const e=ed(sem),A=act(e),esA=A.filter(s=>s.tendencia=='escala').length;
 for(const[i,v]of[['n-sem','sem'],['n-hil','hil'],['n-age','age']])$(i).setAttribute('aria-pressed',vista==v);
 [...$('sems').children].forEach(b=>b.setAttribute('aria-pressed',!hilo&&b.dataset.s==sem));$('play').textContent=hilo?'▶ Recorrer':'▶ Resumen';
 const ul=e.senales.map(s=>s.actualizado||'').sort().pop();cab(`${esA} de ${A.length} señales escalan`,`Semana ${e.sem}, del ${dia(e.fecha)}.${ul?` Actualizada el ${hora(ul)}.`:''}`);
 let h='';$('cab').hidden=!!abierta;
 if(abierta){const s=abierta,L=lista(),i=L.indexOf(s);h=`<div class="acc"><button data-a="volver">← Volver</button><button data-a="ant" ${i<1?'disabled hidden':''}>Anterior</button><button data-a="sig" ${i<0||i>=L.length-1?'disabled hidden':''}>Siguiente</button></div><article class="det"><p class="meta">${EJE[s.eje]}, semana ${s.sem}, señal ${s.n}</p><h2>${esc(s.titulo)}</h2><p class="meta"><span class="t ${s.tendencia}">${TEN[s.tendencia]}</span>, intensidad ${INT[s.intensidad]}. ${esc(s.lugar)}, ${dia(s.fecha)}.${s.actualizado?` Actualizada el ${hora(s.actualizado)}.`:''}</p>${s.dato?`<p class="big">${esc(s.dato)}</p>`:''}${s.objetivo?`<p class="meta">${esc(s.objetivo)}</p>`:''}<h3>El hecho</h3><p>${esc(s.hecho)}</p><h3>La lectura</h3><p class="lec">${esc(s.lectura)}</p><p class="meta">Fuente: <a target="_blank" rel="noopener" href="${/^https?:/.test(s.fuente.url)?esc(s.fuente.url):'#'}">${esc(s.fuente.nombre)}</a></p>${hilo?'':s.hilos.map(x=>`<button class="fuerte" data-h="${x}">Seguir el hilo: ${HILOS[x][0]}</button>`).join(' ')}</article>`}
 else if(vista=='sem'){for(const k in EJE){const L=A.filter(s=>s.eje==k);if(L.length)h+=`<h2>${EJE[k]}</h2>`+L.map(fila).join('')}const V=e.senales.filter(s=>s.rotada);if(V.length)h+='<h2>Antes en la semana</h2>'+V.map(fila).join('')}
 else if(vista=='hil'){if(hilo){const L=delHilo(hilo);cab(HILOS[hilo][0],`${L.length} señales, del ${dia(L[0].fecha)} al ${dia(L[L.length-1].fecha)}.`);h='<div class="acc"><button data-a="hilos">← Todos los hilos</button></div>'+L.map(fila).join('')}
  else h=Object.keys(HILOS).map(k=>{const L=delHilo(k);return`<button class="hilo" data-h="${k}"><b>${HILOS[k][0]}</b><small class="meta">${HILOS[k][1]}. ${L.length} señales.</small><span class="sem" aria-hidden="true">${D.ediciones.slice(-12).map(x=>`<i class="${L.some(s=>s.id==x.id)?'s':''}"></i>`).join('')}</span></button>`}).join('')+'<p class="meta" style="padding:12px 20px">Cada cuadro es una semana, hasta la actual. En amarillo, las que tuvieron una señal del tema.</p>'}
 else h=ULT.agenda.map(a=>`<div class="ag"><b>${esc(a.texto)}</b><div><small class="meta">${esc(a.eje)}</small><br>${esc(a.detalle)}</div></div>`).join('');
 $('cuerpo').innerHTML=h;$('cuerpo').scrollTop=0}
const lista=()=>{if(hilo)return delHilo(hilo);const e=ed(sem),o=Object.keys(EJE);return[...act(e)].sort((a,b)=>o.indexOf(a.eje)-o.indexOf(b.eje)).concat(e.senales.filter(s=>s.rotada))};
function verSem(n,volar=true){film&&salir();sem=n;hilo=abierta=null;vista='sem';vis=ed(n).senales;puntos();pintar();if(volar)ir(lejos(),1400)}
function verHilo(h){hilo=h;vista='hil';abierta=null;vis=delHilo(h);puntos();pintar();encuadre()}
function encuadre(){const m=new THREE.Vector3();vis.forEach(s=>m.add(v3(s.lat,s.lon)));m.normalize();let q=vis.map(s=>v3(s.lat,s.lon)).sort((x,y)=>m.angleTo(x)-m.angleTo(y)).slice(0,Math.ceil(vis.length*.8));m.set(0,0,0);q.forEach(x=>m.add(x));m.normalize();const a=Math.max(...q.map(x=>m.angleTo(x)));ir({lat:Math.asin(m.y)/R,lon:Math.atan2(-m.z,m.x)/R,r:Math.max(.45,Math.min(2.4,a*3.4))*sc(),p:a>.5?82:64,h:0},2200)}
function abrir(s){if(film)return;abierta=s;if(!vis.includes(s)){vis=ed(s.id).senales;puntos()}parche(s.lat,s.lon);ir({lat:s.lat,lon:s.lon,...cerca()});pintar()}
function volver(){abierta=null;pintar();hilo?encuadre():ir(lejos(),1800)}
$('cuerpo').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;const d=b.dataset;if(d.k)abrir(todas().find(s=>s.k==d.k));else if(d.h)verHilo(d.h);else if(d.a=='volver')volver();else if(d.a=='hilos'){verSem(sem);vista='hil';pintar()}else if(d.a)saltar(d.a=='sig'?1:-1)});
function saltar(n){const L=lista(),s=L[L.indexOf(abierta)+n];if(s)abrir(s)}
$('n-sem').onclick=()=>verSem(sem,!!(abierta||hilo));$('n-hil').onclick=()=>{if(abierta||hilo)verSem(sem);vista='hil';pintar()};$('n-age').onclick=()=>{if(abierta||hilo)verSem(sem);vista='age';pintar()};

/* ---------- resumen ---------- */
function elegir(){const A=act(ed(sem)),o=(a,b)=>!!b.fija-!!a.fija||b.intensidad-a.intensidad||((b.actualizado||b.fecha)>(a.actualizado||a.fecha)?1:-1),t=[...A].sort(o),L=Object.keys(EJE).map(k=>t.find(s=>s.eje==k)).filter(Boolean);for(const s of t)if(L.length<6&&!L.includes(s))L.push(s);return L.sort(o)}
function rodar(){const L=hilo?delHilo(hilo):elegir(),ag=ULT.agenda,fin=!hilo&&sem==ULT.id;
 const T=[{k:hilo?`Hilo, ${L.length} señales`:`Semana ${ed(sem).sem}`,t:$('tit').textContent,d:hilo?$('sub').textContent:$('sub').textContent.replace(/^[^.]*\. ?/,''),ms:4600},...L.map(s=>({s,k:`${EJE[s.eje]}, ${dia(s.fecha)}`,t:s.titulo,d:`${TEN[s.tendencia]}. ${s.dato?s.dato[0].toUpperCase()+s.dato.slice(1)+'. ':''}Fuente: ${s.fuente.nombre}`,ms:7600}))];
 if(fin)T.push({k:'Lo que viene',t:'Qué observar',d:ag.slice(0,3).map(a=>a.texto+': '+a.detalle).join(' '),ms:9000});
 abierta=null;film={T,i:-1,t:0,pausa:false,act:null};document.body.classList.add('film');$('film').hidden=false;$('barras').innerHTML=T.map(()=>'<i></i>').join('');toma(0);$('f-p').focus({preventScroll:true})}
function toma(i){if(i>=film.T.length)return salir();i=Math.max(0,i);film.i=i;film.t=0;const q=film.T[i];film.act=q.s||null;$('ftxt').style.opacity=0;film.puesto=false;
 [...$('barras').children].forEach((b,j)=>b.style.setProperty('--p',j<i?'100%':'0%'));
 const s=q.s;if(s){for(const g of grupos)if(g.L.includes(s)){g.x.textContent=s.corto||(s.lugarMapa||s.lugar).split(/[,/]/)[0]}parche(s.lat,s.lon);const n=film.T[i+1]?.s;if(n)parche(n.lat,n.lon);ir({lat:s.lat,lon:s.lon,r:.24*sc(),p:44,h:i%2?-14:12},3400)}else ir({lat:14,lon:i?-30:c.lon,...lejos()},i?3000:1200)}
function pasoFilm(dt){const f=film,q=f.T[f.i];f.t+=dt;if(!f.puesto&&f.t>(q.s?1700:300)){f.puesto=true;$('ftxt').innerHTML=`<p class="k d" style="color:var(--ink)">${esc(q.k)}</p><h2>${esc(q.t)}</h2><p class="d">${esc(q.d)}</p>`;$('ftxt').style.opacity=1}
 if(!vuelo&&!quieto&&q.s){c.h+=dt*.0012*(f.i%2?1:-1);sucio=true}$('barras').children[f.i].style.setProperty('--p',Math.min(100,f.t/q.ms*100)+'%');if(f.t>q.ms)toma(f.i+1)}
function salir(){film=null;document.body.classList.remove('film');$('film').hidden=true;$('f-p').textContent='Pausa';puntos();hilo?encuadre():ir(lejos(),1800)}
const pausa=()=>{film.pausa=!film.pausa;$('f-p').textContent=film.pausa?'Seguir':'Pausa'};
$('play').onclick=()=>rodar();$('f-a').onclick=()=>toma(film.i-1);$('f-s').onclick=()=>toma(film.i+1);$('f-x').onclick=salir;$('f-p').onclick=pausa;
$('pc').onclick=()=>{const p=document.fullscreenElement?document.exitFullscreen():document.documentElement.requestFullscreen?.();p?.catch(()=>{})};
addEventListener('keydown',e=>{const k=e.key;if(film){if(k=='ArrowRight'||k=='PageDown')toma(film.i+1);else if(k=='ArrowLeft'||k=='PageUp')toma(film.i-1);else if(k=='Escape')salir();else if(k==' '){e.preventDefault();pausa()}}else if(abierta){if(k=='ArrowRight')saltar(1);else if(k=='ArrowLeft')saltar(-1);else if(k=='Escape')volver()}});
addEventListener('resize',medir);

fetch('/senales/globo.json').then(r=>r.json()).then(d=>{D=d;EJE=d.ejes;HILOS=Object.fromEntries(d.hilos.map(h=>[h.id,[h.nombre,h.baja]]));ULT=d.ediciones.at(-1);
 const SM=D.ediciones.slice(-12),mx=Math.max(...SM.map(e=>e.senales.length));$('sems').innerHTML=SM.map(e=>`<button data-s="${e.id}" aria-label="Semana ${e.sem}, ${e.senales.length} señales"><i style="height:${Math.round(e.senales.length/mx*(chico()?28:42))}px"></i>${e.sem}</button>`).join('');
 $('sems').onclick=e=>{const b=e.target.closest('button');if(b)verSem(b.dataset.s)};
 medir();Object.assign(c,lejos(),corr());verSem(ULT.id,false);requestAnimationFrame(cuadro);if(location.hash=='#resumen')setTimeout(rodar,1200)}).catch(()=>cab('Señales','No se pudieron cargar las señales. Recargá la página.'));

