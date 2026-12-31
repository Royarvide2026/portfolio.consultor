const drawer=document.getElementById('drawer'),exp=document.getElementById('exp');
const views=[...document.querySelectorAll('.view')],galeria=views.some(v=>v.dataset.view==='experiencia');
function menu(o){drawer.hidden=!o;exp.setAttribute('aria-expanded',o);if(o){const w=drawer.offsetWidth;drawer.style.left=Math.max(0,Math.min(exp.getBoundingClientRect().left,document.documentElement.clientWidth-w-8))+'px';}}
exp.addEventListener('click',()=>{if(galeria){menu(false);location.hash='experiencia';}else if(drawer.hidden)menu(true);else location.href='experiencia.html';});
drawer.addEventListener('click',e=>{if(e.target.closest('a'))menu(false);});
document.addEventListener('click',e=>{if(!drawer.hidden&&!drawer.contains(e.target)&&!exp.contains(e.target))menu(false);});
addEventListener('keydown',e=>{if(e.key==='Escape'&&!drawer.hidden){menu(false);exp.focus();}});
document.getElementById('anio').textContent=new Date().getFullYear();

/* experiencia: galería y casos en la misma página */
if(galeria){const base=document.title,ruta=mover=>{const n=location.hash.slice(1);if(n==='contenido')return;
const vista=views.find(v=>v.dataset.view===n)||views[0];views.forEach(v=>v.hidden=v!==vista);
const h1=vista.querySelector('h1');document.title=vista===views[0]?base:h1.textContent+' · Roberto Omar Oyarvide';
scrollTo(0,0);if(mover)h1.focus({preventScroll:true});};
addEventListener('hashchange',()=>ruta(true));ruta(false);}

/* filtro de casos por plataforma */
const nav=document.querySelector('.filtro');
if(nav){const fichas=[...document.querySelectorAll('.gallery .tile')],claves=['','E-Business','Cloud ERP'];
[...nav.children].forEach((b,i)=>b.addEventListener('click',()=>{for(const x of nav.children)x.setAttribute('aria-pressed',String(x===b));for(const f of fichas)f.hidden=!!claves[i]&&!f.querySelector('.det').textContent.includes(claves[i]);}));}

/* animacion-red: puntos que recorren la red logística de la portada */
(() => {
  const red = document.querySelector('.view.home svg.net');
  if (!red || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  red.querySelector('.viaje')?.remove();
  const NS = 'http://www.w3.org/2000/svg';
  const capa = document.createElementNS(NS, 'g');
  capa.setAttribute('class', 'viaje');
  red.insertBefore(capa, red.querySelector('.icons'));
  // cada recorrido sigue líneas ya dibujadas: depósito, camión, centro, planta, código
  const rutas = [
    'M90 240L200 190L320 90L210 40L130 110L40 60L90 240',
    'M300 250L200 190L130 110L210 40L320 90L385 170L300 250',
    'M385 40L320 90L200 190L300 250L385 170L320 90L385 40'
  ];
  const puntos = rutas.flatMap((d, i) => {
    const camino = document.createElementNS(NS, 'path');
    camino.setAttribute('d', d);
    const largo = camino.getTotalLength();
    return [0, .5].map(desfase => {
      const c = document.createElementNS(NS, 'circle');
      c.setAttribute('r', '4');
      capa.append(c);
      return { c, camino, largo, desfase: desfase + i * .17 };
    });
  });
  const paso = t => {
    for (const p of puntos) {
      const q = p.camino.getPointAtLength(((t * .045 / p.largo + p.desfase) % 1) * p.largo);
      p.c.setAttribute('cx', q.x);
      p.c.setAttribute('cy', q.y);
    }
    requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
})();

/* flechas: subir y volver a la galería */
(()=>{const icono=d=>`<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const volver=document.createElement('a');volver.className='flecha flecha-volver';volver.href='#experiencia';volver.setAttribute('aria-label','Volver a la galería de casos');volver.innerHTML=icono('<path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>');
const subir=document.createElement('button');subir.type='button';subir.className='flecha flecha-subir';subir.setAttribute('aria-label','Subir al inicio de la página');subir.innerHTML=icono('<path d="m5 12 7-7 7 7"/><path d="M12 19V5"/>');
subir.addEventListener('click',()=>scrollTo({top:0,behavior:matchMedia('(prefers-reduced-motion: reduce)').matches?'auto':'smooth'}));
document.body.append(volver,subir);
const ubicar=()=>{const h=document.querySelector('.view:not([hidden]):is([data-view^="caso-"],[data-view="cotizacion"]) h1');if(!h)return;if(volver.parentElement!==h.parentElement)h.parentElement.append(volver);
const l=parseFloat(getComputedStyle(h).lineHeight)||volver.offsetHeight,c=h.getBoundingClientRect().left>=volver.offsetWidth+24;
volver.style.left=(c?h.offsetLeft-volver.offsetWidth-12:h.offsetLeft)+'px';volver.style.top=(c?h.offsetTop+(l-volver.offsetHeight)/2:h.offsetTop-volver.offsetHeight-12)+'px';};
let desde='inicio';try{desde=sessionStorage.getItem('cz-desde')||desde}catch(e){}
document.addEventListener('click',e=>{const a=e.target.closest('a[href$="cotizacion.html"]');if(!a)return;const v=a.closest('.view')||document.querySelector('.view:not([hidden])');desde=v&&v.dataset.view==='contacto'?'contacto':'inicio';try{sessionStorage.setItem('cz-desde',desde)}catch(e){}},true);
const ver=()=>{const cz=/cotizacion(\.html)?$/.test(location.pathname);volver.hidden=!(cz||/^#caso-/.test(location.hash));if(cz){const dc=desde==='contacto';volver.href=dc?'contacto.html':'index.html';volver.setAttribute('aria-label',dc?'Volver a Contacto':'Volver al inicio');}subir.hidden=scrollY<400;if(!volver.hidden)requestAnimationFrame(ubicar);};addEventListener('resize',ver);
addEventListener('scroll',ver,{passive:true});addEventListener('hashchange',()=>requestAnimationFrame(ver));ver();})();
/* portada: las fotos se funden cada 5 s y se subraya el area que corresponde */
(function(){
  var fotos=[].slice.call(document.querySelectorAll('.hero-fotos img')),areas=document.querySelectorAll('.hero-areas li'),i=0;
  if(fotos.length<2)return;
  function ver(n){fotos.forEach(function(f,k){f.classList.toggle('on',k===n)});[].forEach.call(areas,function(a,k){a.classList.toggle('on',k===+fotos[n].dataset.area)})}
  ver(0);
  if(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches)return;
  setInterval(function(){if(!document.hidden){i=(i+1)%fotos.length;ver(i)}},5000);
})();



/* acerca: las mismas fotos de la portada se funden detrás del perfil */
(function(){var f=[].slice.call(document.querySelectorAll('.perfil-fotos img')),i=0;
if(f.length<2||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
setInterval(function(){if(document.hidden)return;f[i].classList.remove('on');i=(i+1)%f.length;f[i].classList.add('on')},5000);})();


// Las fotos de Experiencia se bajan en segundo plano apenas carga el sitio
addEventListener('load', () => document.querySelectorAll('.view[data-view="experiencia"] img[loading="lazy"]').forEach((img) => { img.loading = 'eager'; }));

/* formulario: filtro de texto antes de enviar (primera barrera, del lado del navegador) */
(function(){
  var form=document.querySelector('form.cotiza');if(!form)return;
  var invisibles=/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F-\u009F\u200B-\u200F\u202A-\u202E\u2060-\u206F\uFEFF]/g;
  var sospechas=[
    /(ignor|olvid|omit|descart)\w*\s+(todas?\s+)?(las?|tus|sus|mis)?\s*(instrucciones|indicaciones|reglas)/,
    /(ignore|disregard|forget)\s+(all\s+|any\s+)?(the\s+|your\s+)?(previous|prior|above)?\s*(instructions|rules|prompts?)/,
    /system\s*prompt|prompt\s+del\s+sistema|jailbreak/,
    /<\|[^>]*\|>|\[\/?inst\]|^\s*(system|assistant)\s*:/m,
    /<\/?[a-z][^>]*>|javascript:/
  ];
  var campos=[].slice.call(form.querySelectorAll('input[type=text],input[type=email],textarea'));
  campos.forEach(function(c){c.addEventListener('input',function(){c.setCustomValidity('')})});
  form.addEventListener('submit',function(e){
    for(var i=0;i<campos.length;i++){
      var c=campos[i],v=c.value.normalize('NFKC').replace(invisibles,'').trim();
      if(c.type!=='email')c.value=v;
      var t=v.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
      var mal=sospechas.some(function(r){return r.test(t)})?'Este texto no se puede enviar. Contá tu necesidad sin instrucciones ni código.':(c.required&&!v?'Completá este campo.':'');
      if(mal){e.preventDefault();c.setCustomValidity(mal);c.reportValidity();return}
    }
  });
})();

/* "Del requerimiento operativo": las fotos se funden cada 5 s */
(function(){var f=[].slice.call(document.querySelectorAll('.ap-foto img')),i=0;
if(f.length<2||(window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches))return;
addEventListener('load',function(){f.forEach(function(x){x.loading='eager'})});
setInterval(function(){if(document.hidden)return;f[i].classList.remove('on');i=(i+1)%f.length;f[i].classList.add('on')},5000);})();

/* formulario: freno propio contra bots y envíos repetidos, además del filtro de spam del servicio */
(function(){
  var form=document.querySelector('form.cotiza');if(!form)return;
  var campo=form.querySelector('input[type=text]'),miel=form.querySelector('[name=botcheck]'),inicio=0;
  form.addEventListener('input',function(){if(!inicio)inicio=Date.now()});
  function frenar(e,texto,ms){e.preventDefault();campo.setCustomValidity(texto);campo.reportValidity();setTimeout(function(){campo.setCustomValidity('')},ms)}
  form.addEventListener('submit',function(e){
    if(e.defaultPrevented)return;
    var ahora=Date.now(),ultimo=0;
    try{ultimo=+localStorage.getItem('envio')||0}catch(_){}
    if(miel&&miel.checked){e.preventDefault();return}
    if(!inicio||ahora-inicio<3000)return frenar(e,'Esperá unos segundos y volvé a enviar.',3000);
    if(ahora-ultimo<60000)return frenar(e,'Ya enviaste un pedido. Esperá un minuto para mandar otro.',60000-(ahora-ultimo));
    try{localStorage.setItem('envio',ahora)}catch(_){}
  });
})();

/* formulario: la fecha se elige con calendario y llega siempre como dd/mm/aaaa */
(function(){
  var form=document.querySelector('form.cotiza'),f=form&&form.querySelector('[name=Inicio]');if(!f)return;
  var d=new Date();f.min=new Date(d-d.getTimezoneOffset()*6e4).toISOString().slice(0,10);
  form.addEventListener('formdata',function(e){if(f.value)e.formData.set('Inicio',f.value.split('-').reverse().join('/'))});
})();

/* formulario: los módulos elegidos llegan en una sola línea */
(function(){
  var form=document.querySelector('form.cotiza');if(!form)return;
  form.addEventListener('formdata',function(e){var m=e.formData.getAll('Módulos[]');if(!m.length)return;e.formData.delete('Módulos[]');e.formData.set('Módulos',m.join(', '))});
})();

/* formulario: después de enviar, al volver atrás aparece vacío */
(function(){
  var form=document.querySelector('form.cotiza');if(!form)return;
  form.addEventListener('formdata',function(){try{sessionStorage.setItem('cz-enviado','1')}catch(_){}});
  addEventListener('pageshow',function(){setTimeout(function(){
    try{if(!sessionStorage.getItem('cz-enviado'))return;sessionStorage.removeItem('cz-enviado')}catch(_){return}
    form.reset();
  },0)});
})();
