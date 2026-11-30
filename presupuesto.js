'use strict';
// Dashboard "Necesidades vs. presupuesto" por entidad. Datos en data/presupuesto-2025.js.
(()=>{
  if(typeof PRESUPUESTO_EDOS==='undefined')return;
  const E=PRESUPUESTO_EDOS;
  const $=id=>document.getElementById(id);
  const NS='http://www.w3.org/2000/svg';
  const el=(tag,props={},...kids)=>{const n=Object.assign(document.createElement(tag),props);n.append(...kids);return n};
  const sv=(tag,attrs={})=>{const n=document.createElementNS(NS,tag);for(const k in attrs)n.setAttribute(k,attrs[k]);return n};
  const fmt0=new Intl.NumberFormat('es-MX',{maximumFractionDigits:0});
  const fmt1=new Intl.NumberFormat('es-MX',{maximumFractionDigits:1,minimumFractionDigits:1});
  const fmt2=new Intl.NumberFormat('es-MX',{maximumFractionDigits:2,minimumFractionDigits:2});
  const wid=h=>Math.max(260,Math.round(h.clientWidth||600));
  const mdp=v=>v>=1e6?`${fmt2.format(v/1e6)} billones`:v>=1e3?`${fmt1.format(v/1e3)} mil millones`:`${fmt0.format(v)} millones`;
  const pesos=v=>`$${fmt0.format(v)}`;
  const compact=v=>v>=1e4?`${fmt0.format(v/1e3)} mil`:fmt0.format(v);

  // Rubros de transferencias, en orden fijo de color (slots 1-7) + Otros en gris.
  const CORTO={infra:'FAIS (infraestructura)',fortamun:'FORTAMUN (municipios)',fafef:'FAFEF (estatal)',asistencia:'Asistencia',vialidades:'Vialidades',agua:'Agua y saneamiento'};
  const RUBROS=[
    ['educacion','Educación'],['salud','Salud'],['infra','Infraestructura social (FAIS)'],['fortamun','Fortalecimiento municipal (FORTAMUN)'],
    ['fafef','Fortalecimiento estatal (FAFEF)'],['seguridad','Seguridad'],['asistencia','Asistencia social'],['otros','Otros']];
  const OBRA=[['agua','Agua y saneamiento'],['urbanizacion','Urbanización'],['vialidades','Transportes y vialidades'],['vivienda','Vivienda'],
    ['educacion','Educación'],['salud','Salud'],['seguridad','Seguridad'],['otros','Otros']];
  const COLORS=['#2a78d6','#eb6834','#1baf7a','#eda100','#e87ba4','#008300','#6250d6','#9a9a94'];
  const color=(list,key)=>COLORS[list.findIndex(x=>x[0]===key)];

  const sum=o=>Object.values(o).reduce((a,b)=>a+b,0);
  const nacional={id:0,nombre:'Nacional',pob:E.reduce((a,x)=>a+x.pob,0),tr:{},trMun:0,obra:{},proyectos:0};
  for(const x of E){
    for(const [k,v] of Object.entries(x.tr))nacional.tr[k]=(nacional.tr[k]||0)+v;
    nacional.trMun+=x.trMun;nacional.proyectos+=x.proyectos;
    for(const [k,o] of Object.entries(x.obra)){nacional.obra[k]=nacional.obra[k]||{};for(const [lv,v] of Object.entries(o))nacional.obra[k][lv]=(nacional.obra[k][lv]||0)+v}
  }
  const obraTot=x=>Object.values(x.obra).reduce((a,o)=>a+sum(o),0);
  const pc=(x,v)=>v*1e6/x.pob; // pesos por persona

  // Tooltip único
  const tip=$('pp-tip');
  function showTip(evt,title,rows){
    tip.replaceChildren(el('strong',{},title),...rows.map(([k,v,c])=>el('div',{className:'tip-row'},
      c?el('span',{className:'tip-key',style:`background:${c}`}):'',el('span',{className:'tip-val'},v),el('span',{},k))));
    tip.hidden=false;
    const r=tip.getBoundingClientRect(),pad=12;
    let x=evt.clientX+pad,y=evt.clientY+pad;
    if(x+r.width>innerWidth-8)x=evt.clientX-r.width-pad;
    if(y+r.height>innerHeight-8)y=evt.clientY-r.height-pad;
    tip.style.left=x+'px';tip.style.top=y+'px';
  }
  const hideTip=()=>{tip.hidden=true};
  function hover(node,fn){
    node.setAttribute('tabindex','0');
    node.addEventListener('pointermove',e=>fn(e));
    node.addEventListener('pointerleave',hideTip);
    node.addEventListener('focus',()=>{const b=node.getBoundingClientRect();fn({clientX:b.right,clientY:b.top})});
    node.addEventListener('blur',hideTip);
  }

  // Controles
  const selEnt=$('pp-entidad'),selPar=$('pp-par');
  selEnt.add(new Option('Nacional (32 entidades)','0'));
  [...E].sort((a,b)=>a.nombre.localeCompare(b.nombre,'es')).forEach(x=>selEnt.add(new Option(x.nombre,String(x.id))));
  const actual=()=>selEnt.value==='0'?nacional:E.find(x=>x.id===+selEnt.value);

  // KPIs
  function kpis(x){
    const t=sum(x.tr);
    const items=[
      [mdp(t),'transferidos por la Federación en 2025'],
      [pesos(pc(x,t)),'por habitante'],
      [mdp(x.trMun),`para municipios y alcaldías (${fmt0.format(100*x.trMun/t)} %)`],
      [fmt0.format(x.proyectos),`obras y acciones reportadas · ${mdp(obraTot(x))} pagados`]];
    $('pp-kpis').replaceChildren(...items.map(([v,l])=>el('article',{},el('strong',{},v),el('span',{},l))));
  }

  // Barras horizontales por rubro (entidad seleccionada)
  function barrasRubro(x){
    const host=$('pp-rubros');host.replaceChildren();
    const W=wid(host),narrow=W<480;
    const rows=RUBROS.map(([k,l])=>({k,l:narrow&&CORTO[k]||l,full:l,v:x.tr[k]||0})).filter(r=>r.v>0);
    const rowH=34,left=Math.min(230,W*(narrow?.5:.42)),right=Math.min(150,W*.3),H=rows.length*rowH+8,max=Math.max(...rows.map(r=>r.v));
    const s=sv('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':`Transferencias por rubro, ${x.nombre}`,class:'viz'});
    rows.forEach((r,i)=>{
      const y=i*rowH+6,w=Math.max(2,(W-left-right)*r.v/max);
      const g=sv('g',{class:'mark'});
      const lab=sv('text',{x:left-10,y:y+16,'text-anchor':'end',class:'axis-label'});lab.textContent=r.l;
      const bar=sv('path',{d:`M${left},${y+4}h${w-4}a4,4 0 0 1 4,4v10a4,4 0 0 1 -4,4h${-(w-4)}z`,fill:color(RUBROS,r.k)});
      const val=sv('text',{x:left+w+8,y:y+16,class:'value-label'});val.textContent=narrow?pesos(pc(x,r.v)):`${pesos(pc(x,r.v))} por persona`;
      const hit=sv('rect',{x:0,y,width:W,height:rowH,fill:'transparent'});
      g.append(lab,bar,val,hit);s.append(g);
      hover(g,e=>showTip(e,r.full,[[`${pesos(pc(x,r.v))} por persona`,mdp(r.v)],['del total',`${fmt1.format(100*r.v/sum(x.tr))} %`]]));
    });
    host.append(s);
  }

  // Ranking apilado por entidad (pesos por persona)
  function ranking(sel){
    const host=$('pp-ranking');host.replaceChildren();
    const rows=E.map(x=>({x,t:pc(x,sum(x.tr))})).sort((a,b)=>b.t-a.t);
    const W=wid(host),rowH=22,left=130,right=70,top=22,H=rows.length*rowH+top+6,max=rows[0].t;
    const s=sv('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':'Transferencias por habitante, por entidad y rubro',class:'viz'});
    const scale=v=>(W-left-right)*v/max;
    for(const t of [0,10000,20000,30000,40000].filter(t=>t<=max)){
      const gx=left+scale(t);
      s.append(sv('line',{x1:gx,x2:gx,y1:top-4,y2:H-4,class:'grid'}));
      const tl=sv('text',{x:gx,y:12,'text-anchor':'middle',class:'tick'});tl.textContent=t?`$${compact(t)}`:'$0';s.append(tl);
    }
    rows.forEach(({x,t},i)=>{
      const y=top+i*rowH,g=sv('g',{class:'mark'+(sel&&sel.id===x.id?' selected':'')});
      const lab=sv('text',{x:left-8,y:y+14,'text-anchor':'end',class:'axis-label'+(sel&&sel.id===x.id?' strong':'')});lab.textContent=x.nombre;g.append(lab);
      let cx=left;
      const segs=RUBROS.map(([k])=>[k,pc(x,x.tr[k]||0)]).filter(([,v])=>v>0);
      segs.forEach(([k,v],j)=>{
        const w=scale(v),last=j===segs.length-1,gw=Math.max(0,w-(last?0:2));
        g.append(last?sv('path',{d:`M${cx},${y+4}h${Math.max(0,gw-4)}a4,4 0 0 1 4,4v6a4,4 0 0 1 -4,4h${-Math.max(0,gw-4)}z`,fill:color(RUBROS,k)}):sv('rect',{x:cx,y:y+4,width:gw,height:14,fill:color(RUBROS,k)}));
        cx+=w;
      });
      const val=sv('text',{x:cx+6,y:y+15,class:'value-label'});val.textContent=pesos(t);g.append(val);
      g.append(sv('rect',{x:0,y,width:W,height:rowH,fill:'transparent'}));
      hover(g,e=>showTip(e,`${x.nombre} · ${pesos(t)} por persona`,RUBROS.filter(([k])=>x.tr[k]).map(([k,l])=>[l,pesos(pc(x,x.tr[k])),color(RUBROS,k)])));
      g.addEventListener('click',()=>{selEnt.value=String(x.id);render()});
      s.append(g);
    });
    host.append(s);
  }

  // Leyenda
  const leyenda=(id,list,extra)=>$(id).replaceChildren(...list.map(([k,l],i)=>el('span',{className:'lg'},el('i',{style:`background:${extra?extra[i]:color(list,k)}`}),l)));

  // Pares necesidad vs. recurso
  const PARES={
    pobreza:{x:'Población en pobreza (%)',y:'Transferencias totales por habitante',nx:x=>x.nec.pobreza,ny:x=>pc(x,sum(x.tr)),nota:'Pobreza multidimensional 2024 (INEGI) frente a todo lo transferido en 2025.'},
    servicios:{x:'Carencia de servicios básicos en la vivienda (%)',y:'Obra de agua y urbanización por habitante',nx:x=>x.nec.servicios,ny:x=>pc(x,sum(x.obra.agua||{})+sum(x.obra.urbanizacion||{})),nota:'Agua, drenaje y electricidad en la vivienda (INEGI 2024) frente a obras pagadas de agua, saneamiento y urbanización en 2025.'},
    salud:{x:'Carencia por acceso a servicios de salud (%)',y:'Transferencias para salud por habitante',nx:x=>x.nec.salud,ny:x=>pc(x,x.tr.salud||0),nota:'Incluye FASSA, IMSS-Bienestar y programas de la Secretaría de Salud.'},
    seguridad:{x:'Víctimas de delito por cada 100 mil habitantes',y:'Transferencias para seguridad por habitante',nx:x=>x.nec.victimas,ny:x=>pc(x,x.tr.seguridad||0),nota:'ENVIPE 2026 (víctimas en 2025) frente a FASP y otros subsidios de seguridad. FORTAMUN también financia seguridad municipal, pero no se puede separar.'},
    rezago:{x:'Rezago educativo (%)',y:'Transferencias para educación por habitante',nx:x=>x.nec.rezago,ny:x=>pc(x,x.tr.educacion||0),nota:'En la Ciudad de México la Federación opera directamente la educación básica, por eso su monto es menor.'}
  };
  function scatter(sel){
    const p=PARES[selPar.value],host=$('pp-scatter');host.replaceChildren();
    const pts=E.map(x=>({x,a:p.nx(x),b:p.ny(x)}));
    const W=wid(host),H=Math.min(460,Math.max(320,W*.55)),m={l:70,r:24,t:20,b:52};
    const ax=Math.max(...pts.map(d=>d.a)),bx=Math.max(...pts.map(d=>d.b));
    const nice=v=>{const e=10**Math.floor(Math.log10(v)),f=v/e;return ([1,1.5,2,2.5,3,4,5,6,8,10].find(s=>f<=s))*e};
    const xmax=nice(ax*1.05),ymax=nice(bx*1.05);
    const X=v=>m.l+(W-m.l-m.r)*v/xmax,Y=v=>H-m.b-(H-m.t-m.b)*v/ymax;
    const s=sv('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':`${p.x} contra ${p.y}`,class:'viz'});
    const axisFmt=max=>v=>max>=1e4?(v?`${fmt0.format(v/1e3)} mil`:'0'):fmt0.format(v); // un estilo por eje
    const fx=axisFmt(xmax),fy=axisFmt(ymax);
    for(let i=0;i<=5;i++){
      const vx=xmax*i/5,vy=ymax*i/5;
      s.append(sv('line',{x1:m.l,x2:W-m.r,y1:Y(vy),y2:Y(vy),class:'grid'}));
      const ty=sv('text',{x:m.l-8,y:Y(vy)+4,'text-anchor':'end',class:'tick'});ty.textContent=`$${fy(vy)}`;s.append(ty);
      const tx=sv('text',{x:X(vx),y:H-m.b+18,'text-anchor':'middle',class:'tick'});tx.textContent=fx(vx);s.append(tx);
    }
    // Promedios (medianas) para leer cuadrantes
    const med=a=>{const s=[...a].sort((x,y)=>x-y),n=s.length;return n%2?s[(n-1)/2]:(s[n/2-1]+s[n/2])/2};
    const ma=med(pts.map(d=>d.a)),mb=med(pts.map(d=>d.b));
    s.append(sv('line',{x1:X(ma),x2:X(ma),y1:m.t,y2:H-m.b,class:'median'}),sv('line',{x1:m.l,x2:W-m.r,y1:Y(mb),y2:Y(mb),class:'median'}));
    const q=sv('text',{x:W-m.r-6,y:H-m.b-8,'text-anchor':'end',class:'quad'});q.textContent='Más necesidad · menos recursos';s.append(q);
    const q2=sv('text',{x:m.l+6,y:m.t+12,class:'quad'});q2.textContent='Menos necesidad · más recursos';s.append(q2);
    const xl=sv('text',{x:(m.l+W-m.r)/2,y:H-10,'text-anchor':'middle',class:'axis-title'});xl.textContent=p.x;s.append(xl);
    const yl=sv('text',{x:14,y:(m.t+H-m.b)/2,'text-anchor':'middle',transform:`rotate(-90 14 ${(m.t+H-m.b)/2})`,class:'axis-title'});yl.textContent=p.y;s.append(yl);
    // Etiquetas selectivas: seleccionada + 3 con más necesidad
    const etiquetar=new Set([...pts].sort((u,v)=>v.a-u.a).slice(0,3).map(d=>d.x.id));if(sel&&sel.id)etiquetar.add(sel.id);
    // Coloca etiquetas evitando que se encimen (desplaza hacia abajo si chocan)
    const pos=new Map(),usados=[];
    [...pts].filter(d=>etiquetar.has(d.x.id)).sort((u,v)=>Y(u.b)-Y(v.b)).forEach(d=>{
      const cx=X(d.a);let ly=Y(d.b)-8;const der=cx<W-m.r-120;
      while(usados.some(u=>Math.abs(u.y-ly)<14&&Math.abs(u.x-cx)<130))ly+=14;
      usados.push({x:cx,y:ly});pos.set(d.x.id,{x:der?cx+9:cx-9,y:ly,anchor:der?'start':'end'});
    });
    for(const d of pts){
      const on=sel&&sel.id===d.x.id,g=sv('g',{class:'mark'});
      const cx=X(d.a),cy=Y(d.b);
      g.append(sv('circle',{cx,cy,r:12,fill:'transparent'}),sv('circle',{cx,cy,r:on?7:5,fill:on?'#eb6834':'#2a78d6',stroke:'#fff','stroke-width':2}));
      const lp=pos.get(d.x.id);
      if(lp){const t=sv('text',{x:lp.x,y:lp.y,'text-anchor':lp.anchor,class:'pt-label'+(on?' strong':'')});t.textContent=d.x.nombre;g.append(t)}
      hover(g,e=>showTip(e,d.x.nombre,[[p.x,fmt1.format(d.a)],[p.y,pesos(d.b)]]));
      g.addEventListener('click',()=>{selEnt.value=String(d.x.id);render()});
      s.append(g);
    }
    host.append(s);
    $('pp-par-nota').textContent=p.nota+' Las líneas grises marcan la mediana de las 32 entidades.';
  }

  // Obra pública por tipo, estatal vs municipal
  function obra(x){
    const host=$('pp-obra');host.replaceChildren();
    const narrowO=wid(host)<480,mdpC=v=>narrowO?(v>=1e3?`${fmt1.format(v/1e3)} mil M`:`${fmt0.format(v)} M`):mdp(v);
    const rows=OBRA.map(([k,l])=>({k,l:narrowO&&CORTO[k]||l,e:(x.obra[k]||{}).est||0,mu:(x.obra[k]||{}).mun||0})).filter(r=>r.e+r.mu>0);
    const W=wid(host),rowH=34,left=Math.min(170,W*(narrowO?.4:.36)),right=Math.min(120,W*(narrowO?.24:.28)),H=rows.length*rowH+8,max=Math.max(...rows.map(r=>r.e+r.mu));
    const s=sv('svg',{viewBox:`0 0 ${W} ${H}`,role:'img','aria-label':`Obra pública por tipo, ${x.nombre}`,class:'viz'});
    const sc=v=>(W-left-right)*v/max;
    rows.forEach((r,i)=>{
      const y=i*rowH+6,g=sv('g',{class:'mark'});
      const lab=sv('text',{x:left-10,y:y+16,'text-anchor':'end',class:'axis-label'});lab.textContent=r.l;g.append(lab);
      const we=sc(r.e),wm=sc(r.mu);
      if(we>0)g.append(wm>0?sv('rect',{x:left,y:y+4,width:Math.max(0,we-2),height:18,fill:'#2a78d6'}):sv('path',{d:`M${left},${y+4}h${Math.max(0,we-4)}a4,4 0 0 1 4,4v10a4,4 0 0 1 -4,4h${-Math.max(0,we-4)}z`,fill:'#2a78d6'}));
      if(wm>0)g.append(sv('path',{d:`M${left+we},${y+4}h${Math.max(0,wm-4)}a4,4 0 0 1 4,4v10a4,4 0 0 1 -4,4h${-Math.max(0,wm-4)}z`,fill:'#eb6834'}));
      const v=sv('text',{x:left+we+wm+8,y:y+16,class:'value-label'});v.textContent=mdpC(r.e+r.mu);g.append(v);
      g.append(sv('rect',{x:0,y,width:W,height:rowH,fill:'transparent'}));
      hover(g,e=>showTip(e,r.l,[['Gobierno estatal',mdp(r.e),'#2a78d6'],['Municipios y alcaldías',mdp(r.mu),'#eb6834'],['Por habitante',pesos(pc(x,r.e+r.mu))]]));
      s.append(g);
    });
    host.append(s);
  }

  // Tabla
  function tabla(){
    const rows=[...E].sort((a,b)=>a.nombre.localeCompare(b.nombre,'es'));
    $('pp-tabla-body').replaceChildren(...rows.map(x=>el('tr',{},
      el('th',{scope:'row'},x.nombre),
      el('td',{className:'n'},fmt0.format(x.pob)),
      el('td',{className:'n'},fmt1.format(x.nec.pobreza)),
      el('td',{className:'n'},fmt1.format(x.nec.servicios)),
      el('td',{className:'n'},fmt1.format(x.nec.salud)),
      el('td',{className:'n'},fmt0.format(x.nec.victimas)),
      el('td',{className:'n'},pesos(pc(x,sum(x.tr)))),
      el('td',{className:'n'},pesos(pc(x,x.trMun))),
      el('td',{className:'n'},pesos(pc(x,obraTot(x)))))));
  }

  function render(){
    const x=actual();
    $('pp-sel-nombre').textContent=x.nombre;$('pp-sel-nombre2').textContent=x.nombre;
    kpis(x);barrasRubro(x);ranking(x.id?x:null);scatter(x.id?x:null);obra(x);
  }
  leyenda('pp-leyenda',RUBROS);
  leyenda('pp-leyenda-obra',[['est','Gobierno estatal'],['mun','Municipios y alcaldías']],['#2a78d6','#eb6834']);
  selEnt.addEventListener('change',render);selPar.addEventListener('change',()=>scatter(actual().id?actual():null));
  addEventListener('scroll',hideTip,{passive:true});
  let rz;addEventListener('resize',()=>{clearTimeout(rz);rz=setTimeout(render,150)});
  tabla();render();
})();
