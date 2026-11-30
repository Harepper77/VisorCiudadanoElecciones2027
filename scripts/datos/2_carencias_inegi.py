import pymupdf, re, json, sys, io
sys.stdout=io.TextIOWrapper(sys.stdout.buffer,encoding='utf-8')
R=sys.argv[1]
prev=json.load(open(R+'/../needs_pm.json',encoding='utf-8'))
order=['rezago','vivienda','salud','servicios','segsoc','alimentacion']
bad=0
for i in range(1,33):
    p2=pymupdf.open(f'{R}/infog/{i:02d}.pdf')[1].get_text()
    m=re.search(r'promedio nacional\.\n((?:\d+(?:\.\d)?\n){30})Carencia',p2)
    rec=prev[str(i)]
    if not m: print('NO BLOCK',i); bad+=1; continue
    vals=[float(x) for x in m.group(1).split()]
    for j,k in enumerate(order):
        v=vals[j*5+4]
        if rec.get(k) is not None and abs(rec[k]-v)>0.05: print('MISMATCH',i,k,rec[k],v); bad+=1
        rec[k]=v
print('problems',bad)
for k,v in prev.items(): print(k,v['nombre'],[v[x] for x in ['pobreza','extrema']+order])
json.dump(prev,open(R+'/../needs_pm.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
