import pymupdf, re, json, sys, io
sys.stdout=io.TextIOWrapper(sys.stdout.buffer,encoding='utf-8')
R=sys.argv[1]
num=r'(\d+(?:\.\d)?)'
labels={'rezago':'rezago educativo','salud':'servicios de salud','segsoc':'seguridad social','vivienda':'calidad y espacios','servicios':'servicios básicos','alimentacion':'alimentación nutritiva'}
out={}
for i in range(1,33):
    d=pymupdf.open(f'{R}/infog/{i:02d}.pdf')
    p1=d[0].get_text(); p2=d[1].get_text()
    name=p1.strip().split('\n')[0].strip()
    pob=re.search(r'Población total\s*\n2024\s+([\d ]+)\n',p1)
    pobreza=re.search(r'de pobreza extrema\n'+r'\n'.join([num]*5),p1)
    extrema=re.search(r'de pobreza moderada\n'+r'\n'.join([num]*5),p1)
    rec={'nombre':name,'poblacion':int(pob.group(1).replace(' ','')) if pob else None,
         'pobreza':float(pobreza.group(5)) if pobreza else None,'extrema':float(extrema.group(5)) if extrema else None}
    flat=re.sub(r'\s+',' ',p2)
    for k,l in labels.items():
        m=re.search(num+r' % de la población de .{2,40}? present[oó] (?:carencia por (?:acceso a (?:los |la )?)?)?'+re.escape(l),flat)
        rec[k]=float(m.group(1)) if m else None
    out[i]=rec
for k,v in out.items(): print(k,v)
json.dump(out,open(R+'/../needs_pm.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
