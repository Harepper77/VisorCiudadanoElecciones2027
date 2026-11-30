import pymupdf, re, json, sys, io
sys.stdout=io.TextIOWrapper(sys.stdout.buffer,encoding='utf-8')
R=sys.argv[1]
names=['Aguascalientes','Baja California Sur','Baja California','Campeche','Coahuila de Zaragoza','Colima','Chiapas','Chihuahua','Ciudad de México','Durango','Guanajuato','Guerrero','Hidalgo','Jalisco','México','Michoacán de Ocampo','Morelos','Nayarit','Nuevo León','Oaxaca','Puebla','Querétaro','Quintana Roo','San Luis Potosí','Sinaloa','Sonora','Tabasco','Tamaulipas','Tlaxcala','Veracruz de Ignacio de la Llave','Yucatán','Zacatecas']
def parse(page):
    t=re.sub(r'\s+',' ',pymupdf.open(R+'/envipe_rr.pdf')[page].get_text())
    t=t[t.index('Estados Unidos Mexicanos'):]
    out={}
    for n in names:
        pat=re.escape(n).replace(r'\ ',r'\s+')
        for m in re.finditer(r'(?<![A-Za-zá-ú])'+pat+r'\s+(\d{1,2} \d{3})\s+(\d{1,2} \d{3})',t):
            if n=='México' and t[max(0,m.start()-12):m.start()].strip().endswith(('Ciudad de','Unidos')): continue
            if n=='Baja California' and t[m.end(0)-len(m.group(0)):].startswith('Baja California Sur'): continue
            out[n]=int(m.group(2).replace(' ',''))
    return out
v=parse(4)
print(len(v)); [print(k,x) for k,x in v.items()]
json.dump(v,open(R+'/../envipe_victimas.json','w',encoding='utf-8'),ensure_ascii=False,indent=1)
