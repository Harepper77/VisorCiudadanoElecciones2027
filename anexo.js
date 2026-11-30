'use strict';
// Anexo: atribuciones de cada cargo de elección popular que se vota el 6 de junio de 2027.
// Contenido orientativo; la base legal exacta está en la Constitución federal y en la de cada entidad.

const CPEUM = n => ({t:`Art. ${n} constitucional`, url:`https://museodelasconstituciones.unam.mx/articulo-${n}/`});

const cargos = [
  {
    id:'dip-federal', nombre:'Diputación federal', nivel:'Federal', cuantos:'500 en todo el país (300 MR + 200 RP)',
    duracion:'3 años', reeleccion:'Sí en 2027: hasta 4 periodos consecutivos. Desde 2030 se prohíbe la reelección inmediata.',
    resumen:'Integra la Cámara de Diputados del Congreso de la Unión. Hace leyes federales junto con el Senado y tiene la última palabra sobre en qué se gasta el dinero federal.',
    atribuciones:[
      ['Leyes federales','Presenta, discute y vota iniciativas de ley y reformas constitucionales junto con el Senado.'],
      ['Presupuesto federal','Facultad exclusiva de la Cámara: aprueba cada año el Presupuesto de Egresos de la Federación, es decir, cuánto dinero recibe cada programa, dependencia y estado.'],
      ['Fiscalización','Revisa la Cuenta Pública a través de la Auditoría Superior de la Federación para comprobar que el gasto se hizo conforme a lo aprobado.'],
      ['Control político','Puede citar a funcionarios, crear comisiones de investigación, declarar la procedencia (desafuero) y acusar en juicio político ante el Senado.'],
      ['Gestión y representación','Representa a la población de su distrito (MR) o de su circunscripción (RP) y canaliza sus demandas a las dependencias federales.']
    ],
    exigir:[
      'Que informe cómo votó cada iniciativa y por qué; las votaciones nominales son públicas en la Gaceta Parlamentaria.',
      'Que el presupuesto que aprueba atienda las necesidades de tu distrito (salud, educación, infraestructura federal).',
      'Asistencia a sesiones y comisiones, y un informe anual de actividades.',
      'Transparencia sobre su dieta, apoyos legislativos y gastos.'
    ],
    noLeToca:'No ejecuta obras ni reparte programas sociales: eso lo hace el Poder Ejecutivo. Si un candidato promete "pavimentar tu calle", esa es tarea del municipio.',
    base:[CPEUM(51),CPEUM(59),CPEUM(73),CPEUM(74)]
  },
  {
    id:'gubernatura', nombre:'Gubernatura', nivel:'Estatal', cuantos:'17 entidades en 2027',
    duracion:'Hasta 6 años', reeleccion:'Nunca. Quien fue electo gobernador no puede volver a ocupar el cargo.',
    resumen:'Titular del Poder Ejecutivo del estado: administra el gobierno estatal, ejecuta las leyes y coordina las políticas públicas en su territorio.',
    atribuciones:[
      ['Seguridad y orden público','Manda sobre la policía estatal, coordina la seguridad con la Federación y los municipios, y dirige la protección civil ante emergencias.'],
      ['Finanzas y administración','Presenta al Congreso local el presupuesto anual de ingresos y egresos, gestiona la recaudación estatal y ejecuta el Plan Estatal de Desarrollo: obra pública, salud, educación, movilidad y economía.'],
      ['Facultades legislativas','Promulga y publica las leyes que aprueba el Congreso local, expide reglamentos, presenta iniciativas y puede hacer observaciones (veto) a las leyes aprobadas.'],
      ['Gobierno y representación','Nombra y remueve a su gabinete, representa al estado ante la Federación y otras entidades, y auxilia al Poder Judicial para que se cumplan sus resoluciones.']
    ],
    exigir:[
      'Servicios estatales de calidad: hospitales y centros de salud del estado, educación (en coordinación con la Federación), carreteras estatales, transporte público y programas sociales estatales.',
      'Estrategias efectivas de prevención del delito, policía que respete los derechos humanos y procuración de justicia por medio de la fiscalía estatal.',
      'Un informe anual de gobierno y la entrega de la cuenta pública para que el Congreso local la fiscalice.',
      'Participar en consultas, plebiscitos o revocación de mandato, si la constitución de tu estado los prevé.'
    ],
    noLeToca:'El bacheo de calles locales, el alumbrado y la recolección de basura son servicios municipales. Las carreteras federales, el IMSS y la Guardia Nacional son de la Federación.',
    base:[CPEUM(116),{t:'IEPC Tabasco · Atribuciones del Gobernador',url:'https://iepctabasco.mx/docs/info/gobernador.pdf'},{t:'Constitución de Jalisco · Facultades del Gobernador',url:'https://mexico.justia.com/estatales/jalisco/constitucion-politica-del-estado-de-jalisco/titulo-quinto/capitulo-ii/'}]
  },
  {
    id:'dip-local', nombre:'Diputación local', nivel:'Estatal', cuantos:'1,098 en 31 congresos (664 MR + 434 RP)',
    duracion:'3 años', reeleccion:'Sí en 2027: hasta 4 periodos consecutivos, según tu constitución estatal. Desde 2030 se prohíbe la reelección inmediata.',
    resumen:'Integra el Congreso del estado (en la CDMX, el Congreso de la Ciudad). Hace las leyes estatales y vigila al gobierno estatal y a los municipios.',
    atribuciones:[
      ['Leyes estatales','Crea y reforma leyes estatales y la constitución local, por ejemplo en materia civil, penal, de movilidad, de transparencia o ambiental.'],
      ['Presupuesto','Aprueba el presupuesto de egresos del estado y las leyes de ingresos de cada municipio (predial, derechos de agua, etc.).'],
      ['Fiscalización','Revisa las cuentas públicas del gobierno estatal y de los ayuntamientos a través del órgano superior de fiscalización del estado.'],
      ['Control político','Puede llamar a comparecer a funcionarios estatales, aprobar nombramientos, y conocer juicios políticos y declaraciones de procedencia contra servidores públicos locales.']
    ],
    exigir:[
      'Saber cómo votó en cada ley y en la aprobación del presupuesto estatal.',
      'Que fiscalice el gasto del gobernador y de tu municipio, y publique los resultados.',
      'Que atienda tus planteamientos y presente un informe anual de actividades.',
      'Transparencia sobre su sueldo, apoyos y comisiones.'
    ],
    noLeToca:'No administra hospitales, escuelas ni obras: esos los opera el gobierno estatal o el municipio. Puede gestionar, pero no ejecutar.',
    base:[CPEUM(116),CPEUM(122)]
  },
  {
    id:'presidencia-municipal', nombre:'Presidencia municipal', nivel:'Municipal', cuantos:'1,802 ayuntamientos y alcaldías en 30 entidades',
    duracion:'Hasta 3 años', reeleccion:'Sí en 2027: un periodo adicional, si tu constitución estatal lo permite. Desde 2030 se prohíbe la reelección consecutiva.',
    resumen:'Encabeza el ayuntamiento y la administración municipal: ejecuta los acuerdos del cabildo y presta los servicios públicos más cercanos a la vida diaria.',
    atribuciones:[
      ['Servicios públicos','Agua potable, drenaje y tratamiento de aguas; alumbrado público; limpia y recolección de basura; mercados; panteones; rastro; calles, parques y jardines.'],
      ['Seguridad municipal','Policía preventiva municipal y tránsito.'],
      ['Desarrollo urbano','Planes de desarrollo urbano, uso de suelo, licencias de construcción y regularización de la tenencia de la tierra.'],
      ['Hacienda municipal','Cobra el predial y los derechos municipales, ejerce el presupuesto que aprueba el cabildo y rinde cuentas al Congreso local.'],
      ['Gobierno','Preside las sesiones de cabildo, ejecuta sus acuerdos, nombra a funcionarios municipales y representa políticamente al municipio.']
    ],
    exigir:[
      'Que los servicios funcionen: baches en calles locales, luminarias apagadas, fugas de agua, recolección de basura.',
      'Seguridad preventiva en tu colonia y un tránsito ordenado.',
      'Sesiones de cabildo públicas y acceso a las actas.',
      'Un informe anual y transparencia sobre obras, contratos y nómina municipal.'
    ],
    noLeToca:'Las carreteras estatales, los hospitales y las preparatorias suelen ser estatales o federales. El municipio puede gestionarlos, pero no los administra.',
    base:[CPEUM(115)]
  },
  {
    id:'sindicatura', nombre:'Sindicatura', nivel:'Municipal', cuantos:'1,890 en todo el país',
    duracion:'Igual que el ayuntamiento (hasta 3 años)', reeleccion:'Sí en 2027: un periodo adicional, si tu estado lo permite. Desde 2030 se prohíbe.',
    resumen:'Integra el cabildo con voz y voto. Es el defensor legal de los intereses del municipio y vigila su patrimonio y sus finanzas.',
    atribuciones:[
      ['Representación legal','Representa jurídicamente al ayuntamiento en juicios y contratos.'],
      ['Vigilancia de la hacienda','Revisa ingresos, egresos y la cuenta pública municipal antes de que se envíe al Congreso local.'],
      ['Patrimonio','Lleva el control del inventario de bienes muebles e inmuebles del municipio.'],
      ['Cabildo','Vota los acuerdos del ayuntamiento como cualquier integrante del cabildo.']
    ],
    exigir:[
      'Que denuncie irregularidades en el manejo del dinero municipal.',
      'Que el patrimonio municipal (terrenos, vehículos, edificios) esté inventariado y no se pierda ni se regale.',
      'Que explique cómo votó en el cabildo.'
    ],
    noLeToca:'No dirige la administración ni presta servicios: su papel es de control y representación legal. Sus atribuciones exactas cambian según la ley orgánica municipal de cada estado.',
    base:[CPEUM(115)]
  },
  {
    id:'regiduria', nombre:'Regiduría', nivel:'Municipal', cuantos:'14,365 en todo el país',
    duracion:'Igual que el ayuntamiento (hasta 3 años)', reeleccion:'Sí en 2027: un periodo adicional, si tu estado lo permite. Desde 2030 se prohíbe.',
    resumen:'Integra el cabildo, que es el órgano colegiado que gobierna el municipio. Decide en conjunto y vigila ramos de la administración mediante comisiones.',
    atribuciones:[
      ['Decidir en cabildo','Vota el presupuesto municipal, el bando de policía y gobierno, los reglamentos, los planes de desarrollo y las concesiones de servicios.'],
      ['Comisiones','Supervisa áreas como obras públicas, salud, seguridad, ecología o educación, y propone mejoras.'],
      ['Vigilancia','Revisa que el presidente municipal y las dependencias cumplan los acuerdos del cabildo.']
    ],
    exigir:[
      'Que asista a las sesiones y explique cómo vota.',
      'Que la comisión a su cargo dé resultados y rinda informes.',
      'Que lleve al cabildo los problemas de tu colonia o comunidad.'
    ],
    noLeToca:'No ordena obras ni contrata por sí sola: decide en conjunto con el cabildo. La ejecución corresponde a la presidencia municipal.',
    base:[CPEUM(115)]
  },
  {
    id:'alcaldia-cdmx', nombre:'Alcaldía y concejalía (CDMX)', nivel:'Demarcación de la Ciudad de México', cuantos:'16 alcaldías, cada una con su concejo',
    duracion:'3 años', reeleccion:'Sí en 2027: un periodo adicional. Desde 2030 se prohíbe la reelección consecutiva.',
    resumen:'La persona titular de la alcaldía gobierna su demarcación, con funciones parecidas a las de un municipio. El concejo la acompaña como órgano colegiado de supervisión.',
    atribuciones:[
      ['Alcaldía: servicios','Alumbrado, limpia, mantenimiento de vialidades secundarias, parques, mercados y panteones de la demarcación.'],
      ['Alcaldía: obras y gobierno','Obra pública local, licencias y verificación de establecimientos, y protección civil en su territorio.'],
      ['Concejo','Aprueba el proyecto de presupuesto de la alcaldía, supervisa y evalúa su gestión, y vigila el gasto.']
    ],
    exigir:[
      'Servicios urbanos en tu colonia: baches en calles secundarias, luminarias, poda y basura.',
      'Que el concejo publique cómo supervisa el gasto de la alcaldía.',
      'Informes públicos y audiencias vecinales.'
    ],
    noLeToca:'El agua potable, el Metro, las vialidades primarias y la policía de la CDMX dependen del Gobierno de la Ciudad, no de la alcaldía.',
    base:[CPEUM(122)]
  },
  {
    id:'auxiliares', nombre:'Autoridades auxiliares (Tlaxcala y Campeche)', nivel:'Submunicipal', cuantos:'299 presidencias de comunidad (Tlaxcala) y 23 juntas municipales (Campeche)',
    duracion:'3 años', reeleccion:'Según la ley de cada estado.',
    resumen:'Autoridades electas en comunidades o secciones de un municipio. Acercan la administración municipal a localidades alejadas de la cabecera.',
    atribuciones:[
      ['Presidencias de comunidad (Tlaxcala)','Ejercen de forma delegada la función administrativa municipal en su comunidad e integran el cabildo con voz y voto. Entre otras cosas, expiden constancias de radicación.'],
      ['Juntas municipales (Campeche)','Auxilian al ayuntamiento en la sección municipal donde fueron electas y envían un representante a las sesiones de cabildo.']
    ],
    exigir:[
      'Atención directa de trámites y servicios en tu comunidad.',
      'Que represente los intereses de tu localidad ante el cabildo.'
    ],
    noLeToca:'Sus funciones dependen de lo que les delegue la ley y el ayuntamiento. Revisa la ley municipal de tu estado.',
    base:[{t:'Ley Municipal de Tlaxcala',url:'https://tetlax.org.mx/wp-content/uploads/2024/05/Ley-Municipal.pdf'},{t:'Ley Orgánica de los Municipios de Campeche',url:'https://mexico.justia.com/estatales/campeche/leyes/ley-organica-de-los-municipios-del-estado-de-campeche'}]
  }
];

// ¿A quién le reclamo? Problema → nivel de gobierno responsable.
const reclamos = [
  ['Bache en una calle de tu colonia','Municipio o alcaldía'],
  ['Luminaria apagada, basura sin recoger','Municipio o alcaldía'],
  ['Fuga de agua o falta de agua potable','Municipio (organismo operador de agua); en la CDMX, el Gobierno de la Ciudad'],
  ['Policía de tu colonia, tránsito','Municipio; policía estatal en coordinación'],
  ['Carretera entre ciudades del estado','Gobierno estatal'],
  ['Hospital o centro de salud estatal','Gobierno estatal (o IMSS-Bienestar, si el estado se adhirió)'],
  ['Autopista federal, IMSS, Guardia Nacional','Gobierno federal'],
  ['Una ley estatal injusta o que falta','Diputación local'],
  ['Presupuesto federal para tu región','Diputación federal']
];

(()=>{
  const $=id=>document.getElementById(id);
  const el=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n};
  const link=b=>el('a',{href:b.url,target:'_blank',rel:'noopener noreferrer'},b.t+' ↗');

  // Tabla comparativa
  $('anexo-resumen').replaceChildren(...cargos.map(c=>el('tr',{},
    el('th',{scope:'row'},el('a',{href:`#cargo-${c.id}`},c.nombre)),
    el('td',{},c.nivel),el('td',{},c.duracion),el('td',{},c.reeleccion),el('td',{className:'note'},c.resumen))));

  // Fichas por cargo
  $('anexo-fichas').replaceChildren(...cargos.map(c=>{
    const lista=items=>el('ul',{},...items.map(x=>Array.isArray(x)?el('li',{},el('strong',{},x[0]+'. '),x[1]):el('li',{},x)));
    const fuentes=el('p',{className:'fine'},'Base legal: ');
    c.base.forEach((b,i)=>{if(i)fuentes.append(' · ');fuentes.append(link(b))});
    return el('details',{className:'ficha',id:`cargo-${c.id}`},
      el('summary',{},el('span',{className:'ficha-title'},c.nombre),el('span',{className:'badge'},c.nivel),el('span',{className:'ficha-meta'},c.cuantos)),
      el('div',{className:'ficha-body'},
        el('p',{className:'lead'},c.resumen),
        el('dl',{className:'ficha-dl'},el('dt',{},'Duración'),el('dd',{},c.duracion),el('dt',{},'Reelección'),el('dd',{},c.reeleccion)),
        el('div',{className:'ficha-cols'},
          el('section',{},el('h4',{},'Atribuciones principales'),lista(c.atribuciones)),
          el('section',{},el('h4',{},'¿Qué le puedes exigir?'),lista(c.exigir))),
        el('p',{className:'nolt'},el('strong',{},'Lo que no le toca: '),c.noLeToca),
        fuentes));
  }));

  // ¿A quién le reclamo?
  $('anexo-reclamos').replaceChildren(...reclamos.map(([p,r])=>el('tr',{},el('td',{},p),el('td',{},el('strong',{},r)))));

  // Abrir la ficha cuando se llega por enlace
  const abrir=()=>{const t=location.hash&&document.querySelector(location.hash);if(t&&t.tagName==='DETAILS')t.open=true};
  addEventListener('hashchange',abrir);abrir();
})();
