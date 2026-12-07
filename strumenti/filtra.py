import json,re,collections
L=[json.loads(l) for l in open('/home/claude/crisp-unimib/italic/italic.jsonl',encoding='utf8')]
bad=re.compile(r"seguent|quest[ei] |tra quest|fra quest|elencat|riportat|indicat|sottoelencat|NON |non |art\.|articolo|legge|D\.?Lgs|frase|sinonim|contrari|regolament|parco |comun[ei] di|provincia di|assessor|prefett|turism|alberg|ISTAT|attual|oggi|presidente|ministr|quale affermazione|corrett|quanto riguarda|alternativ|opzion",re.I)
out=[]
for x in L:
    if x['category'] not in('literature','art_history','geography','history','tourism','current_events'):continue
    o=[list(d.values())[0] if isinstance(d,dict) else d for d in x['options']]
    o=[str(v).strip().rstrip('.').strip() for v in o]
    q=re.sub(r'\s+',' ',x['question']).strip()
    if len(o)!=4 or len(set(v.lower() for v in o))<4 or max(map(len,o))>28 or len(q)>105 or len(q)<18:continue
    if not q.endswith('?') or bad.search(q) or any(re.search(r'nessun|tutte|entrambe|altre|risposta',v,re.I) for v in o):continue
    if not re.match(r"(Chi|Quale|Qual|Quali|Dove|In |A |Da |Di |Come|Con |Che|Cosa|Quando|Quanti|Quante|Per |Su |Contro|Nel|L'|La |Il )",q):continue
    i='ABCDE'.index(x['answer']);out.append((x['category'],q,[o[i]]+o[:i]+o[i+1:]))
print(len(out),collections.Counter(c for c,_,_ in out))
json.dump(out,open('dati/italic_filtrate.json','w'),ensure_ascii=False)
