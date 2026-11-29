'use strict';
// Datos reales del Proceso Electoral 2026-2027 (sin personas). Fuentes en index.html.

// Calendario federal. fin = null para eventos de un solo día. nota = aviso de verificación.
const calendario = [
  {etapa:'Inicio del proceso electoral', inicio:'2026-09-10', fin:null, fuente:'INE'},
  {etapa:'Precampañas', inicio:'2027-01-04', fin:'2027-02-12', fuente:'INE/ACRT/28/2026'},
  {etapa:'Último día para tramitar o actualizar la credencial', inicio:'2027-01-25', fin:null, fuente:'Prensa', nota:'Confirma en ine.mx/credencial'},
  {etapa:'Último día para pedir reposición de credencial', inicio:'2027-02-08', fin:null, fuente:'Prensa', nota:'Confirma en ine.mx/credencial'},
  {etapa:'Intercampaña', inicio:'2027-02-13', fin:'2027-04-03', fuente:'INE/ACRT/28/2026'},
  {etapa:'Registro de candidaturas', inicio:'2027-03-22', fin:'2027-04-03', fuente:'INE', destacado:true},
  {etapa:'Campañas', inicio:'2027-04-04', fin:'2027-06-02', fuente:'INE/ACRT/28/2026', destacado:true},
  {etapa:'Veda electoral (periodo de reflexión)', inicio:'2027-06-03', fin:'2027-06-05', fuente:'INE/ACRT/28/2026'},
  {etapa:'Jornada electoral · 8:00 a 18:00 h', inicio:'2027-06-06', fin:null, fuente:'INE', destacado:true},
  {etapa:'Cómputos distritales (resultados oficiales)', inicio:'2027-06-09', fin:'2027-06-11', fuente:'INE', destacado:true},
  {etapa:'Cómputo de circunscripción plurinominal', inicio:'2027-06-13', fin:null, fuente:'INE'},
  {etapa:'Asignación de diputaciones plurinominales', inicio:'2027-08-01', fin:'2027-08-23', fuente:'INE'}
];

// Cargos locales por entidad. g = gubernatura; mr/rp = diputaciones locales; ay = ayuntamientos o alcaldías el 6 de junio.
const entidades = [
  ['Aguascalientes',1,18,9,11,''],
  ['Baja California',1,17,8,7,''],
  ['Baja California Sur',1,16,5,5,''],
  ['Campeche',1,21,14,13,'23 juntas municipales (presidencia, sindicatura y regidurías)'],
  ['Chiapas',0,24,16,123,'1 municipio por autogobierno indígena no renueva en 2027'],
  ['Chihuahua',1,22,11,67,'67 sindicaturas en boleta aparte'],
  ['Ciudad de México',0,34,32,16,'Alcaldías con sus concejalías; incluye 1 diputación migrante'],
  ['Coahuila',0,0,0,38,'El Congreso se renovó en 2026'],
  ['Colima',1,16,9,10,''],
  ['Durango',0,15,10,0,'Sin elección de ayuntamientos en 2027'],
  ['Guanajuato',0,22,14,46,''],
  ['Guerrero',1,28,18,83,'2 municipios eligen por sistema propio'],
  ['Hidalgo',0,18,12,84,''],
  ['Jalisco',0,20,18,125,''],
  ['Estado de México',0,45,30,125,''],
  ['Michoacán',1,24,16,112,'Cherán elige por sistema propio'],
  ['Morelos',0,12,8,33,'3 municipios eligen por sistema propio'],
  ['Nayarit',1,18,12,20,'Regidurías en boleta aparte'],
  ['Nuevo León',1,26,16,51,''],
  ['Oaxaca',0,25,17,152,'418 municipios se rigen por sistemas normativos indígenas'],
  ['Puebla',0,26,15,217,''],
  ['Querétaro',1,15,10,18,''],
  ['Quintana Roo',1,15,10,11,''],
  ['San Luis Potosí',1,15,12,59,''],
  ['Sinaloa',1,24,16,20,''],
  ['Sonora',1,21,12,72,'Regiduría étnica designada por usos y costumbres'],
  ['Tabasco',0,21,14,17,''],
  ['Tamaulipas',0,22,14,43,''],
  ['Tlaxcala',1,15,10,60,'299 presidencias de comunidad'],
  ['Veracruz',0,30,20,0,'Sin elección de ayuntamientos en 2027'],
  ['Yucatán',0,21,14,106,''],
  ['Zacatecas',1,18,12,58,'Incluye 2 diputaciones migrantes']
].map(([nombre,g,mr,rp,ay,otros])=>({nombre,g:!!g,mr,rp,ay,otros}));

(()=>{
  const $=id=>document.getElementById(id);
  const el=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n};
  const fecha=new Intl.DateTimeFormat('es-MX',{day:'numeric',month:'long',year:'numeric',timeZone:'UTC'});
  const corta=new Intl.DateTimeFormat('es-MX',{day:'numeric',month:'short',timeZone:'UTC'});
  const num=new Intl.NumberFormat('es-MX');
  const d=s=>new Date(s+'T00:00:00Z');
  const now=new Date();const hoy=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate());

  // Calendario
  $('timeline').replaceChildren(...calendario.map(x=>{
    const ini=d(x.inicio),fin=x.fin?d(x.fin):ini;
    const estado=hoy>fin?'Concluido':hoy>=ini?'En curso':'Próximo';
    const rango=x.fin?`${corta.format(ini)} – ${fecha.format(fin)}`:fecha.format(ini);
    const meta=el('small',{},`Fuente: ${x.fuente}`+(x.nota?` · ${x.nota}`:''));
    return el('li',{className:`event ${estado==='Concluido'?'done':estado==='En curso'?'now':''}${x.destacado?' key':''}`},
      el('time',{dateTime:x.inicio},rango),
      el('div',{},el('strong',{},x.etapa),meta),
      el('span',{className:'status'},estado));
  }));
  const jornada=d('2027-06-06'),dias=Math.ceil((jornada-hoy)/864e5);
  $('countdown').textContent=dias>0?`Faltan ${num.format(dias)} días para la jornada electoral`:dias===0?'Hoy es la jornada electoral':'La jornada electoral ya ocurrió';

  // Cargos
  const tbody=$('cargos-body'),filtro=$('cargos-filtro');
  const sum=(arr,k)=>arr.reduce((a,x)=>a+x[k],0);
  function renderCargos(){
    const f=filtro.value;
    const rows=entidades.filter(x=>f===''||(f==='g'&&x.g)||(f==='c'&&x.mr+x.rp>0)||(f==='a'&&x.ay>0));
    const cell=(v,cls='')=>el('td',{className:cls},v);
    tbody.replaceChildren(...rows.map(x=>el('tr',{},
      el('th',{scope:'row'},x.nombre),
      cell(x.g?'Sí':'—',x.g?'yes':'muted'),
      cell(x.mr+x.rp?`${x.mr+x.rp}`:'—',x.mr+x.rp?'n':'n muted'),
      cell(x.mr+x.rp?`${x.mr} + ${x.rp}`:'—','n muted'),
      cell(x.ay?num.format(x.ay):'—',x.ay?'n':'n muted'),
      cell(x.otros,'note'))));
    const dip=sum(rows,'mr')+sum(rows,'rp');
    $('cargos-foot').replaceChildren(el('tr',{},
      el('th',{scope:'row'},`Total (${rows.length} ${rows.length===1?'entidad':'entidades'})`),
      cell(String(rows.filter(x=>x.g).length)),
      cell(num.format(dip),'n'),
      cell(`${num.format(sum(rows,'mr'))} + ${num.format(sum(rows,'rp'))}`,'n'),
      cell(num.format(sum(rows,'ay')),'n'),
      cell('')));
  }
  filtro.addEventListener('change',renderCargos);renderCargos();
})();
