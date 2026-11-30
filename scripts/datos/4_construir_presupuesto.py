import pandas as pd, json, sys, io
sys.stdout=io.TextIOWrapper(sys.stdout.buffer,encoding='utf-8')
R, OUT = sys.argv[1], sys.argv[2]
needs=json.load(open(R+'/../needs_pm.json',encoding='utf-8'))
vict=json.load(open(R+'/../envipe_victimas.json',encoding='utf-8'))
s=pd.read_csv(R+'/ejercicio/ejercicio_del_gasto/pagado_shcp.csv',encoding='latin-1')
def rubro(r):
    pp=str(r.DESC_PP); ra=r.ID_RAMO
    if ra==33:
        if pp.startswith(('FONE','FAETA','FAM Infraestructura')): return 'educacion'
        if pp=='FASSA': return 'salud'
        if pp.startswith('FAIS'): return 'infra'
        if pp=='FORTAMUN': return 'fortamun'
        if pp=='FAFEF': return 'fafef'
        if pp=='FASP': return 'seguridad'
        if pp=='FAM Asistencia Social': return 'asistencia'
        raise ValueError(pp)
    return {11:'educacion',48:'educacion',38:'educacion',12:'salud',47:'salud',36:'seguridad',4:'seguridad',16:'infra',54:'asistencia'}.get(ra,'otros')
s['rubro']=s.apply(rubro,axis=1)
s['mun']=s.DESC_PP.isin(['FAIS Municipal y de las Demarcaciones Territoriales del Distrito Federal','FORTAMUN'])
d=pd.read_csv(R+'/destino/ef2025.csv',encoding='latin-1',low_memory=False,usecols=['ID_ENTIDAD_FEDERATIVA','ID_MUNICIPIO','CLASIFICACION','PAGADO','DESC_ESTATUS'])
d=d[d.DESC_ESTATUS!='Cancelado']
cmap={'Agua y saneamiento':'agua','Urbanización':'urbanizacion','Transportes y vialidades':'vialidades','Vivienda':'vivienda','Educación':'educacion','Salud':'salud','Seguridad':'seguridad'}
d['clas']=d.CLASIFICACION.map(cmap).fillna('otros')
d['nivel']=d.ID_MUNICIPIO.eq(0).map({True:'est',False:'mun'})
m=lambda x: round(float(x)/1e6,1)
states=[]
for i in range(1,33):
    n=needs[str(i)]; si=s[s.ID_ENTIDAD_FEDERATIVA==i]; di=d[d.ID_ENTIDAD_FEDERATIVA==i]
    nombre=si.ENTIDAD_FEDERATIVA.iloc[0]
    vk=[k for k in vict if k==nombre] or [k for k in vict if nombre.startswith(k)]
    rec={'id':i,'nombre':{'Coahuila de Zaragoza':'Coahuila','Michoacán de Ocampo':'Michoacán','Veracruz de Ignacio de la Llave':'Veracruz','México':'Estado de México'}.get(nombre,nombre),
         'pob':n['poblacion'],
         'nec':{k:n[k] for k in ['pobreza','extrema','rezago','salud','segsoc','vivienda','servicios','alimentacion']}|{'victimas':vict[vk[0]]},
         'tr':{k:m(v) for k,v in si.groupby('rubro').PAGADO_SHCP.sum().items()},
         'trMun':m(si[si.mun].PAGADO_SHCP.sum()),
         'obra':{c:{lv:m(v) for lv,v in g.groupby('nivel').PAGADO.sum().items()} for c,g in di.groupby('clas')},
         'proyectos':int(len(di))}
    states.append(rec)
tot=sum(sum(x['tr'].values()) for x in states)
print('total transferido mdp',round(tot), 'mun',round(sum(x['trMun'] for x in states)), 'obra',round(sum(sum(v.values()) for x in states for v in x['obra'].values())), 'proyectos',sum(x['proyectos'] for x in states))
meta={'corte':'2026-11-29','fuentes':{'transferencias':'SHCP · Transparencia Presupuestaria, Gasto Federalizado 2025, Informe Definitivo (pagado_shcp.csv)','obra':'SHCP · Transparencia Presupuestaria, Destino del Gasto 2025, Informe Definitivo (ef2025.csv)','pobreza':'INEGI · Pobreza multidimensional 2024 (infografías estatales)','victimas':'INEGI · ENVIPE 2026, cuadro 2 (tasa de víctimas 2025)'}}
with open(OUT,'w',encoding='utf-8',newline='\n') as f:
    f.write("'use strict';\n// Generado a partir de datos abiertos de SHCP e INEGI. Montos en millones de pesos (mdp).\n")
    f.write('const PRESUPUESTO_META='+json.dumps(meta,ensure_ascii=False)+';\n')
    f.write('const PRESUPUESTO_EDOS='+json.dumps(states,ensure_ascii=False,separators=(',',':'))+';\n')
