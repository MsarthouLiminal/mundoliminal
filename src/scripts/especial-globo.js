// @ts-nocheck
/**
 * Especial (/cuba, /iran): el globo centrado en el lugar del hecho, con las entradas del
 * seguimiento marcadas por categoría. Dos vistas: de cerca y el mundo. Tocar una
 * entrada lleva el globo a su lugar; tocar un punto lleva a sus entradas.
 * Usa el mismo three.js (r160) y el mismo relieve que el globo de la portada.
 */
const $=i=>document.getElementById(i),R=Math.PI/180;
const ROOT=$('ec'),BASE=ROOT.dataset.base,DATOS=JSON.parse($('ec-datos').textContent);
const quieto=matchMedia('(prefers-reduced-motion:reduce)').matches,EW=()=>$('ec-esc').clientWidth,EH=()=>$('ec-esc').clientHeight;
const TES=new Set($('ec-teselas').textContent.split(','));
const v3=(la,lo,r=1)=>new THREE.Vector3(Math.cos(la*R)*Math.cos(lo*R)*r,Math.sin(la*R)*r,-Math.cos(la*R)*Math.sin(lo*R)*r);
const COLOR=Object.fromEntries(Object.entries(DATOS.colores).map(([k,v])=>[k,parseInt(v.slice(1),16)])),GL=DATOS.globo;
let ren,esc3,cam,arcos,parche,ok=true,sucio=true,vuelo=null,visible=true,filtro='todo',sel=null;
const VISTAS={cerca:{...GL.cerca,h:0},mundo:{...GL.mundo,h:0}},c={...VISTAS.cerca};
let vista='cerca';
const ajuste=()=>EW()/EH()<.9?Math.min(1.8,.95/(EW()/EH())):1;

try{
 ren=new THREE.WebGLRenderer({canvas:$('ec-cv'),antialias:true});ren.outputColorSpace=THREE.LinearSRGBColorSpace;THREE.ColorManagement.enabled=false;ren.setClearColor(new THREE.Color(6/255,6/255,7/255));
 esc3=new THREE.Scene();cam=new THREE.PerspectiveCamera(36,1,.01,10);arcos=new THREE.Group();
 const tx=new THREE.TextureLoader(),PAIS={value:null},HAY={value:0},mt=new THREE.ShaderMaterial({uniforms:{t:{value:null},tp:PAIS,up:HAY},transparent:true,depthWrite:false,
  vertexShader:'varying vec2 u;varying float f;void main(){u=uv;vec4 w=modelViewMatrix*vec4(position,1.);f=1.-max(0.,dot(normalize(normalMatrix*normal),normalize(-w.xyz)));gl_Position=projectionMatrix*w;}',
  fragmentShader:'uniform sampler2D t,tp;uniform float up;varying vec2 u;varying float f;void main(){vec3 k=texture2D(t,u).rgb;k=mix(k,vec3(.878,.125,.165)*.92,texture2D(tp,u).r*up);gl_FragColor=vec4(k+vec3(.42,.41,.39)*pow(f,5.)*.35,1.);}'});
 const esfera=new THREE.Mesh(new THREE.SphereGeometry(1,192,128),mt);esfera.visible=false;
 const aire=new THREE.Mesh(new THREE.SphereGeometry(1.045,96,64),new THREE.ShaderMaterial({side:THREE.BackSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,
  vertexShader:'varying vec3 n,w;void main(){n=normalize(normalMatrix*normal);vec4 q=modelViewMatrix*vec4(position,1.);w=q.xyz;gl_Position=projectionMatrix*q;}',
  fragmentShader:'varying vec3 n,w;void main(){float f=abs(dot(n,normalize(w)));gl_FragColor=vec4(.46,.45,.43,1.)*smoothstep(0.,.3,f)*.32*smoothstep(0.,.12,f);}'}));
 aire.renderOrder=0;esfera.renderOrder=1;arcos.renderOrder=3;esc3.add(aire,esfera,arcos);
 tx.load(BASE+'tierra-gris-4k.webp',t=>{t.anisotropy=ren.capabilities.getMaxAnisotropy();mt.uniforms.t.value=t;esfera.visible=true;sucio=true});
 PAIS.value=new THREE.DataTexture(new Uint8Array([0,0,0,255]),1,1);PAIS.value.needsUpdate=true;
 tx.load(BASE+'pais-'+ROOT.dataset.slug+'.webp',t=>{PAIS.value=t;HAY.value=1;sucio=true},undefined,()=>{});
 // Relieve de cerca: las mismas teselas de 10 grados que usa la portada.
 const hechos=new Set(),cache=new Map(),tesela=k=>cache.get(k)??cache.set(k,Promise.all(['.webp','.h.webp'].map(x=>tx.loadAsync(BASE+'r/'+k+x)))).get(k);
 parche=(la,lo)=>{const id=Math.round(la)+','+Math.round(lo);if(hechos.has(id))return;hechos.add(id);const ce=v3(la,lo),an=8.5/Math.max(.3,Math.cos(la*R));
  for(let a=Math.floor((la-8.5)/10)*10;a<la+8.5;a+=10)for(let o=Math.floor((lo-an)/10)*10;o<lo+an;o+=10){const w=((o+180)%360+360)%360-180,k=w+'_'+a;if(!TES.has(k))continue;tesela(k).then(([t,h])=>{
   t.anisotropy=8;const N=128,ge=new THREE.PlaneGeometry(1,1,N,N),ps=ge.attributes.position,uv=ge.attributes.uv;for(let i=0;i<ps.count;i++){const q=v3(a+uv.getY(i)*10,w+uv.getX(i)*10);ps.setXYZ(i,q.x,q.y,q.z)}ge.computeBoundingSphere();
   const ma=new THREE.ShaderMaterial({transparent:true,uniforms:{t:{value:t},h:{value:h},c:{value:ce},o:{value:1},tp:PAIS,up:HAY,ll:{value:new THREE.Vector2(a,w)}},
    vertexShader:'uniform sampler2D h;uniform vec3 c;varying vec2 u;varying float b;void main(){u=uv;b=1.-smoothstep(5.5,9.,degrees(acos(min(1.,dot(position,c)))));float z=texture2D(h,(uv*128.+.5)/129.).r;gl_Position=projectionMatrix*modelViewMatrix*vec4(position*(1.+z*z*b*.0062),1.);}',
    fragmentShader:'uniform sampler2D t,tp;uniform float o,up;uniform vec2 ll;varying vec2 u;varying float b;void main(){if(b<=0.)discard;float l=dot(texture2D(t,u).rgb,vec3(.299,.587,.114));vec3 k=vec3(max(0.,l-.045)*1.45)*vec3(1.,.985,.955);vec2 q=vec2((ll.y+u.x*10.+180.)/360.,(ll.x+u.y*10.+90.)/180.);k=mix(k,vec3(.878,.125,.165)*.92,texture2D(tp,q).r*up);gl_FragColor=vec4(k,b*o);}'});
   const me=new THREE.Mesh(ge,ma);me.renderOrder=2;esc3.add(me);sucio=true}).catch(()=>{})}};
}catch(e){ok=false;parche=()=>{};$('ec-esc').classList.add('ec-sin-globo')}

function ir(o,ms=2200){const a={...c},b={...c,...o};b.lon=a.lon+(((b.lon-a.lon+540)%360+360)%360-180);
 if(quieto||!ok){Object.assign(c,b);sucio=true;return}
 const ang=v3(a.lat,a.lon).angleTo(v3(b.lat,b.lon)),alto=Math.max(0,ang*.7-Math.max(a.r,b.r)*.35);vuelo={a,b,t:performance.now(),ms,alto}}
function camara(){
 const u=v3(c.lat,c.lon),e=new THREE.Vector3(-Math.sin(c.lon*R),0,-Math.cos(c.lon*R)),n=new THREE.Vector3().crossVectors(u,e),f=n.multiplyScalar(Math.cos(c.h*R)).addScaledVector(e,Math.sin(c.h*R));
 cam.position.copy(u).addScaledVector(u,c.r*Math.sin(c.p*R)).addScaledVector(f,-c.r*Math.cos(c.p*R));cam.up.copy(f);cam.lookAt(u);cam.near=c.r*.05;cam.far=c.r+3;
 cam.aspect=EW()/EH();cam.updateProjectionMatrix();cam.updateMatrixWorld()}
function medir(){if(!ok)return;ren.setPixelRatio(Math.min(devicePixelRatio,2));ren.setSize(EW(),EH(),false);sucio=true}
function cuadro(t){requestAnimationFrame(cuadro);
 if(vuelo){const k=Math.min(1,(t-vuelo.t)/vuelo.ms),q=k<.5?4*k*k*k:1-(-2*k+2)**3/2,{a,b}=vuelo;for(const x of['lat','lon','p','h'])c[x]=a[x]+(b[x]-a[x])*q;c.r=Math.exp(Math.log(a.r)+(Math.log(b.r)-Math.log(a.r))*q)+vuelo.alto*Math.sin(Math.PI*q);sucio=true;if(k==1)vuelo=null}
 if(!sucio||!ok||!visible)return;sucio=false;camara();const op=Math.min(.75,.18+c.r*.24);arcos.children.forEach(l=>l.material.opacity=op);ren.render(esc3,cam);marcas()}

/* arrastre y pellizco */
{const pt=new Map();let d0=0;const el=$('ec-cv');
 el.addEventListener('pointerdown',e=>{pt.set(e.pointerId,[e.clientX,e.clientY]);el.setPointerCapture(e.pointerId);vuelo=null;d0=0});
 el.addEventListener('pointermove',e=>{const a=pt.get(e.pointerId);if(!a)return;const k=c.r/EH()*38;
  if(pt.size==1){c.lon-=(e.clientX-a[0])*k/Math.max(.3,Math.cos(c.lat*R));c.lat=Math.max(-78,Math.min(80,c.lat+(e.clientY-a[1])*k))}
  pt.set(e.pointerId,[e.clientX,e.clientY]);if(pt.size==2){const[p,q]=[...pt.values()],d=Math.hypot(p[0]-q[0],p[1]-q[1]);if(d0){c.r=Math.max(.12,Math.min(4.2,c.r*d0/d));c.p=c.r>1.4?82:c.r<.3?60:60+(c.r-.3)/1.1*22}d0=d}sucio=true});
 for(const x of['pointerup','pointercancel'])el.addEventListener(x,e=>{pt.delete(e.pointerId);d0=0});
}

/* puntos: uno por ciudad, con el color de la categoría que más pesa ahí */
const ciudad=e=>e.lugar.split(',').pop().trim();
let grupos=[];
function puntos(){
 const ver=DATOS.entradas.filter(e=>filtro=='todo'||e.categoria==filtro),m=new Map();
 for(const e of ver){const k=ciudad(e);m.has(k)?m.get(k).push(e):m.set(k,[e])}
 $('ec-marcas').replaceChildren();
 grupos=[...m.entries()].map(([nom,L])=>{const cu={};L.forEach(e=>cu[e.categoria]=(cu[e.categoria]||0)+1);const cat=Object.keys(cu).sort((a,b)=>cu[b]-cu[a])[0],s=L[0];
  const b=document.createElement('button'),i=document.createElement('i'),x=document.createElement('span');b.className='ec-m c-'+cat;b.setAttribute('aria-label',`${nom}: ${L.length} ${L.length==1?'entrada':'entradas'}`);
  x.textContent=L.length>1?`${nom} (${L.length})`:nom;b.append(i,x);b.onclick=()=>irAEntrada(L[0].id,true);$('ec-marcas').append(b);
  return{nom,L,b,x,cat,p:v3(s.lat,s.lon,1.0005)}});
 if(ok){arcos.clear();const hav=grupos.find(g=>g.nom==GL.centro)||{p:v3(DATOS.foco.lat,DATOS.foco.lon)};
  for(const g of grupos){if(g.nom==GL.centro)continue;const a=g.p.clone().normalize(),b=hav.p.clone().normalize(),w=a.angleTo(b);if(w<.01)continue;const q=[];
   for(let i=0;i<=80;i++){const t=i/80;q.push(a.clone().multiplyScalar(Math.sin((1-t)*w)/Math.sin(w)).addScaledVector(b,Math.sin(t*w)/Math.sin(w)).multiplyScalar(1+Math.sin(Math.PI*t)*w*.12))}
   const l=new THREE.Line(new THREE.BufferGeometry().setFromPoints(q),new THREE.LineBasicMaterial({color:COLOR[g.cat],transparent:true,opacity:.7}));l.renderOrder=3;arcos.add(l)}}
 sucio=true}
function marcas(){const W=EW(),H=EH(),oc=[],cp=cam.position;
 const L=grupos.map(g=>{const q=g.p.clone().project(cam);g.sx=(q.x+1)/2*W;g.sy=(1-q.y)/2*H;g.on=g.p.dot(cp)>1.002&&q.z<1&&g.sx>-20&&g.sx<W+20&&g.sy>-20&&g.sy<H+20;g.sel=!!sel&&g.L.some(e=>e.id==sel);return g}).sort((a,b)=>b.sel-a.sel||b.L.length-a.L.length);
 for(const g of L)if(g.on)oc.push([g.sx-9,g.sy-9,g.sx+9,g.sy+9,g]);
 for(const g of L){g.b.style.display=g.on?'':'none';if(!g.on)continue;g.b.classList.toggle('sel',g.sel);g.b.style.transform=`translate(${g.sx}px,${g.sy}px)`;g.b.style.zIndex=g.sel?5:3;
  const w=g.x.offsetWidth,h=g.x.offsetHeight||20,op=[[14,-h/2],[-14-w,-h/2],[-w/2,-14-h],[-w/2,14]];let y=null;
  for(const[a,b]of op){const r=[g.sx+a,g.sy+b,g.sx+a+w,g.sy+b+h];if(r[0]<6||r[2]>W-6||r[1]<54||r[3]>H-6)continue;if(!oc.some(o=>o[4]!==g&&r[0]<o[2]&&r[2]>o[0]&&r[1]<o[3]&&r[3]>o[1])){y=[a,b];oc.push([...r,g]);break}}
  if(!y&&g.sel)y=op[0];g.x.style.visibility=y?'':'hidden';if(y){g.x.style.left=y[0]+'px';g.x.style.top=y[1]+'px'}}}

/* panel: revisión, filtros, entradas */
function verVista(v){vista=v;document.querySelectorAll('[data-vista]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.vista==v));const o={...VISTAS[v]};if(v=='mundo')o.r*=ajuste();ir(o)}
function irAEntrada(id,desdeGlobo){const e=DATOS.entradas.find(x=>x.id==id);if(!e)return;sel=id;
 document.querySelectorAll('.ec-e').forEach(a=>a.classList.toggle('ec-sel',a.dataset.id==id));
 const lejos=v3(e.lat,e.lon).angleTo(v3(VISTAS.cerca.lat,VISTAS.cerca.lon))>GL.radio;
 if(lejos){parche(e.lat,e.lon);ir({lat:e.lat,lon:e.lon,r:.5,p:64,h:0});document.querySelectorAll('[data-vista]').forEach(b=>b.setAttribute('aria-pressed','false'))}
 else{ir(VISTAS.cerca);vista='cerca';document.querySelectorAll('[data-vista]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.vista=='cerca'))}
 if(desdeGlobo){const a=document.querySelector(`.ec-e[data-id="${id}"]`);if(a){if(filtro!='todo'&&a.dataset.cat!=filtro)filtrar('todo');a.scrollIntoView({behavior:quieto?'auto':'smooth',block:'center'});a.querySelector('h3 button')?.focus({preventScroll:true})}}
 sucio=true}
function filtrar(f){filtro=f;document.querySelectorAll('[data-filtro]').forEach(b=>b.setAttribute('aria-selected',b.dataset.filtro==f));
 document.querySelectorAll('.ec-cat').forEach(s=>s.hidden=f!='todo'&&s.dataset.cat!=f);puntos();
 const bar=document.querySelector('.ec-filtros'),pan=$('ec-panel');if(pan.scrollHeight>pan.clientHeight&&getComputedStyle(pan).overflowY=='auto')pan.scrollTo({top:bar.offsetTop,behavior:quieto?'auto':'smooth'});else document.querySelector('.ec-cat:not([hidden])')?.scrollIntoView({block:'start',behavior:quieto?'auto':'smooth'})}
function revision(n){document.querySelectorAll('[data-rev]').forEach(b=>b.setAttribute('aria-current',b.dataset.rev==n?'true':'false'));
 document.querySelectorAll('.ec-cambio').forEach(d=>d.hidden=d.dataset.rev!=n);
 document.querySelectorAll('.ec-e').forEach(a=>{const r=+a.dataset.rev;a.hidden=r>n;a.classList.toggle('ec-nueva',r==n&&n>1)})}

ROOT.addEventListener('click',ev=>{const b=ev.target.closest('[data-vista],[data-filtro],[data-ir],[data-rev]');if(!b||b.disabled)return;const d=b.dataset;
 if(d.vista)verVista(d.vista);else if(d.filtro)filtrar(d.filtro);else if(d.ir)irAEntrada(d.ir,false);else if(d.rev)revision(+d.rev)});
new ResizeObserver(medir).observe($('ec-esc'));new IntersectionObserver(([e])=>{visible=e.isIntersecting;sucio=true}).observe($('ec-esc'));
medir();GL.relieve.forEach(([la,lo])=>parche(la,lo));puntos();ROOT.classList.add('ec-listo');requestAnimationFrame(cuadro);
