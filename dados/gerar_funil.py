import csv, random, datetime as dt
random.seed(2026)
ORIG=[("Formulário do site",.35,.30),("Disparo WhatsApp",.30,.18),("Evento",.15,.38),("Instagram",.12,.22),("Indicação",.08,.48)]
SEG=["Pecuária de corte","Grãos","Leite","Café","Cana-de-açúcar","Hortifruti"]
FUNC=[("1 a 3",.22),("4 a 10",.38),("11 a 50",.25),("51+",.10)]
FAT=[("até R$ 1 mi",.25),("R$ 1 a 5 mi",.42),("R$ 5 a 20 mi",.20),("acima de R$ 20 mi",.10)]
CLOSER=["Closer A","Closer B","Closer C"]
TICKET=[18000,24000,36000,48000]
def pick(opts): return random.choices([o[0] for o in opts],[o[1] for o in opts])[0]
rows=[];n=0
d=dt.date(2026,7,1)
while d<=dt.date(2026,9,30):
    auto = d>=dt.date(2026,8,1)
    vol = random.randint(7,11) if d.weekday()<5 else random.randint(1,3)
    for _ in range(vol):
        n+=1
        o=random.choices(ORIG,[x[1] for x in ORIG])[0]
        func,fat=pick(FUNC),pick(FAT)
        icp = func!="1 a 3" and fat!="até R$ 1 mi"
        t = max(1,int(random.gauss(4,2))) if auto else max(20,int(random.gauss(240,120)))
        r=dict(id_lead=f"L{n:04d}",data_entrada=d.isoformat(),mes=d.strftime("%Y-%m"),
               fase_processo="Automatizado" if auto else "Manual",origem=o[0],segmento=random.choice(SEG),
               funcionarios=func,faturamento=fat,icp="Sim" if icp else "Não",
               tempo_1o_contato_min=t,lead=1,contatado=0,respondeu=0,qualificado=0,agendou=0,
               compareceu=0,venda=0,valor_venda=0,closer="",etapa_final="Lead",motivo_perda="")
        def stop(m): r["motivo_perda"]=m
        if random.random() < (.97 if auto else .85):
            r.update(contatado=1,etapa_final="Contatado")
            if random.random() < (.42 if auto else .28):
                r.update(respondeu=1,etapa_final="Respondeu")
                if random.random() < (.80 if icp else .15):
                    r.update(qualificado=1,etapa_final="Qualificado")
                    if random.random() < (.62 if auto else .55):
                        r.update(agendou=1,etapa_final="Agendou",closer=random.choice(CLOSER))
                        if random.random() < (.80 if auto else .68):
                            r.update(compareceu=1,etapa_final="Compareceu")
                            if random.random() < o[2]:
                                r.update(venda=1,etapa_final="Venda",valor_venda=random.choice(TICKET))
                            else: stop(random.choice(["Preço","Timing","Escolheu concorrente"]))
                        else: stop("Não compareceu")
                    else: stop(random.choice(["Sem interesse","Sem agenda"]))
                else: stop("Fora do perfil")
            else: stop("Sem resposta")
        else: stop("Não contatado")
        rows.append(r)
    d+=dt.timedelta(days=1)
out="funil_ficticio.csv"
with open(out,"w",newline="",encoding="utf-8") as f:
    w=csv.DictWriter(f,fieldnames=list(rows[0]));w.writeheader();w.writerows(rows)
import collections
for fase in ["Manual","Automatizado"]:
    s=[x for x in rows if x["fase_processo"]==fase]
    tot={k:sum(x[k] for x in s) for k in ["lead","contatado","respondeu","qualificado","agendou","compareceu","venda","valor_venda"]}
    print(fase,tot)
print(len(rows),"linhas")
