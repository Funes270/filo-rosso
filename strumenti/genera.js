// Trasforma le tabelle di dati in domande e prepara gli archivi del gioco
const fs=require('fs'),D=__dirname;
const t1=require('./dati/tabelle1.js'),t2=require('./dati/tabelle2.js'),t3=require('./dati/tabelle3.js'),di=t1.di;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const cap=s=>s[0].toUpperCase()+s.slice(1);
const al=x=>di(x).replace(/^di /,'a ').replace(/^de(l|ll'|lla|llo|gli|lle|i)/,(m,g)=>'a'+g);
const REG={Marche:'le Marche',"Valle d'Aosta":"la Valle d'Aosta",Umbria:"l'Umbria",Abruzzo:"l'Abruzzo",'Emilia-Romagna':"l'Emilia-Romagna",Piemonte:'il Piemonte',Veneto:'il Veneto',Lazio:'il Lazio',Molise:'il Molise','Friuli-Venezia Giulia':'il Friuli-Venezia Giulia','Trentino-Alto Adige':'il Trentino-Alto Adige'};
const reg=r=>di(REG[r]||'la '+r);
let seme=7;const rnd=()=>(seme=seme*16807%2147483647)/2147483647;
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=rnd()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const plur=k=>/^(i|gli|le) /.test(k);
// temi di ogni gruppo: da dove ci si arriva, e dove si può andare dopo
const TEMI={capitali:['viaggi|imperi','architettura|denaro'],capitali2:['viaggi|imperi','bandiere|denaro'],bandiere:['bandiere|colori|viaggi','imperi|parole'],valute:['denaro|viaggi','metalli|numeri'],confini:['muri|viaggi','montagne|fiumi|guerra'],province:['viaggi','in cucina|architettura|Medioevo'],capoluoghi:['viaggi|architettura','in cucina|Medioevo'],luoghi:['viaggi|architettura','in cucina|Medioevo|misteri'],fiumi:['fiumi|acqua|ponti','navi|viaggi'],monumenti:['architettura|viaggi','ponti|re e regine|pittura'],isole:['isole|mare|viaggi','navi|esplorazioni'],monti:['montagne|viaggi|esplorazioni','ghiaccio|vulcani'],laghi:['acqua|viaggi','montagne|ghiaccio|misteri'],lingue:['parole|viaggi','alfabeti|imperi'],'cibo mondo':['in cucina|viaggi','spezie|piante'],'cibo Italia':['in cucina','vino|spezie|piante'],'nati a':['viaggi|prime volte','architettura|libri'],
simboli:['metalli|codici','alfabeti|fuoco|misteri'],simboli2:['metalli|codici','stelle|veleni|invenzioni'],strumenti:['invenzioni|numeri','parole|navi|medicina'],'unità':['numeri','elettricità|luce|velocità|invenzioni'],inventori:['invenzioni|prime volte','numeri|premi Nobel|errori'],scienze:['parole','libri|alfabeti|medicina|insetti'],sigle:['codici|parole|alfabeti','computer|invenzioni'],'cifre romane':['numeri|Roma antica|codici','misurare il tempo'],geometria:['numeri|antichi Greci','architettura|insetti|torri'],date:['misurare il tempo|numeri','guerra|rivoluzioni|prime volte'],soprannomi:['re e regine|parole|imperi','guerra|misteri'],battaglie:['guerra|imperi','re e regine|cavalli|navi'],'chi fu il primo':['prime volte|imperi','re e regine|misurare il tempo'],versi:['suono|parole','fiabe|cani|uccelli'],cuccioli:['parole|uova','fiabe|in cucina|cavalli'],gruppi:['parole|numeri','insetti|navi|uccelli'],classi:['mare|mostri|errori','uova|insetti|colori'],animali:['viaggi|esplorazioni|alberi','Africa|mostri|uova'],corpo:['corpo umano|medicina','cuore|parole|sculture'.replace('sculture','scultura')],'lune e cielo':['pianeti|stelle|dei','ghiaccio|vulcani|Luna'],frutti:['piante|alberi|in cucina','vino|spezie'],fobie:['parole|mostri|medicina','serpenti|insetti'],greco:['parole|antichi Greci|alfabeti','libri|codici'],latino:['parole|Roma antica','libri|poesia|vino'],'da dove viene':['parole|viaggi|errori','navi|in cucina'],proverbi:['parole|fiabe','in cucina|cavalli|felini'],sportivi:['giochi|Olimpiadi|velocità','corsa|primati'],squadre:['giochi|numeri','calcio|Olimpiadi'],olimpiadi:['Olimpiadi|viaggi','corsa|metalli|velocità'],mondiali:['calcio|giochi','numeri|viaggi'],stadi:['calcio|viaggi','giochi|architettura'],
libri:['libri','poesia|teatro|premi Nobel'],personaggi:['libri|fiabe','teatro|amore|misteri'],quadri:['pittura|colori','donne|scultura|luce'],architetti:['architettura|torri','scultura|numeri|ponti'],'musica classica':['strumenti musicali|suono','opera lirica|teatro|poesia'],film:['cinema','premi Nobel|amore|suono'.replace('premi Nobel','teatro')],canzoni:['suono|amore','strumenti musicali|poesia|cinema'],dei:['dei|miti|antichi Greci','stelle|poesia'],'dei romani':['dei|Roma antica','pianeti|miti|poesia'],miti:['miti|mostri|antichi Greci','poesia|dei'],fumetti:['fiabe|libri','cinema|giochi|pittura'],filosofi:['antichi Greci|libri'.replace('antichi Greci|',''),'parole|numeri|errori']};
const RINOMINA={'letargie e continenti':'animali','modi di dire':'proverbi','maschere e fumetti':'fumetti'};
// parole che nel testo fanno scattare un tema
const CHIAVI=[[/\bFrancia|frances|Napoleon|Lione|Marsiglia/,'Francia'],[/Parigi/,'Parigi'],[/Germania|tedesc|Berlino|Colonia|Baviera|Hitler/,'Germania'],[/Inghilterra|ingles|Londra|Regno Unito|Shakespeare|Liverpool/,'Inghilterra'],[/Spagna|spagnol|Madrid|Siviglia|Barcellona/,'Spagna'],[/Russia|russ[oa]|Mosca|Unione Sov/,'Russia'],[/\bCina|cinese|Pechino/,'Cina'],[/Giappone|giappones|Tokyo|Kyoto/,'Giappone'],[/\bIndia\b|Delhi|Gandhi/,'India'],[/Stati Uniti|American|americano|New York|Washington/,'Stati Uniti'],[/Brasile|Argentina|Messico|Perù|\bCile|Cuba|Colombia|Venezuela|Bolivia|Sud America/,'America Latina'],[/Africa|Etiopia|Kenya|Nigeria|Marocco/,'Africa'],[/Australia|Sydney/,'Australia'],[/Egitto|Cairo|Cleopatra/,'Egitto'],[/Sicilia|Palermo|Siracusa|Catania/,'Sicilia'],[/Napoli|napoletan/,'Napoli'],[/Firenze|fiorentin|Medici/,'Firenze'],[/Venezia|venezian/,'Venezia'],[/Milano|milanes/,'Milano'],[/\bRoma\b/,'Roma'],[/Luna\b/,'Luna'],[/\bmare\b|Mare\b|mari\b/,'mare'],[/\bamore|Amore/,'amore'],[/guerra|Guerra/,'guerra'],[/vulcan/,'vulcani'],[/cavall/,'cavalli'],[/\bre\b|regina|principe|imperator|Impero/,'re e regine'],[/cioccolat/,'cioccolato'],[/caffè/,'caffè'],[/\bvino|birra|prosecco/,'vino'],[/\boro\b|d'oro/,'oro'],[/serpent/,'serpenti'],[/\bcan[ei]\b/,'cani'],[/gatt[oi]|Gatt[oi]|\bleone|tigre/,'felini'],[/uccell|rondin|aquil/,'uccelli'],[/elettric/,'elettricità'],[/stell[ae]|Stell|spazio/,'stelle'],[/Sole\b/,'Sole'],[/veleno|velen/,'veleni'],[/\bposter|poeta|poesi/,'poesia'],[/isol[ae]\b|Isol[ae]\b/,'isole'],[/montagn|Montagn/,'montagne'],[/mostr[oi]|vampir/,'mostri'],[/teatro|tragedia|commedia/,'teatro'],[/donn[ae]\b|Donn[ae]\b/,'donne'],[/ponte/,'ponti'],[/muro\b|mura\b/,'muri'],[/ghiacci/,'ghiaccio'],[/zucchero/,'zucchero'],[/Nobel/,'premi Nobel'],[/computer|robot/,'computer']];
const temiDi=s=>CHIAVI.filter(([r])=>r.test(s)).map(x=>x[1]);
const scarta=(g,r)=>g=='confini'&&/Nepal/.test(r[1])||g=='cibo mondo'&&/Texas|New York|pavlova|Liegi/.test(r[0])||g=='lingue'&&/Pakistan|Paraguay|Moldavia|Filippine|Etiopia/.test(r[0])||g=='corpo'&&/ulna|quadric|sciatico|Achille|clavic/.test(r[0])||g=='da dove viene'&&/zaino/.test(r[0])||g=='animali'&&/bisonte/.test(r[0])||g=='date'&&/iPhone, il/.test(r[0]);
const CONF={corpo:[['Gamba','Ginocchio','Piede'],['Braccio','Mano'],['Viso','Occhio','Orecchio','Collo'],['Collo','Viso']],animali:[['Sud America','Nord America'],['Asia','Oceania']],'da dove viene':[['Arabo','Persiano','Turco','Hindi'],['Norvegese','Finlandese']],canzoni:[['The Beatles','John Lennon']],miti:[['Perseo','Bellerofonte']],libri:[['Emily Brontë','Charlotte Brontë']],strumenti:[["La pressione dell'aria",'La pressione del sangue','Il tempo']],dei:[['Ade','Persefone']],soprannomi:[['Federico I','Federico II']],'chi fu il primo':[['Romolo','Augusto']],gruppi:[['Branco','Gregge','Mandria','Muta','Banco'],['Covata','Figliata']],stadi:[],fobie:[['Altezze','Volare'],['Acqua','Mare profondo']],scienze:[],lingue:[['Filippino','Malese']]};
// testi "invece..." per i gruppi dove la frase va costruita meglio
const DOVE={Orecchio:"nell'orecchio",Occhio:"nell'occhio",Gamba:'nella gamba',Ginocchio:'nel ginocchio',Braccio:'nel braccio',Petto:'nel petto',Piede:'nel piede',Viso:'nel viso',Mano:'nella mano',Collo:'nel collo','Fondo della schiena':'in fondo alla schiena'};
const ALT={fiumi:r=>`il fiume che attraversa ${r[0]} si chiama ${r[1]}`,valute:r=>`la moneta ${di(r[0])} si chiama ${r[1].toLowerCase()}`,lingue:r=>`${r[0]} si parla ${r[1].toLowerCase()}`,personaggi:r=>`${r[0]} ${plur(r[0])||/ e la /.test(r[0])?'compaiono':'compare'} in «${r[1]}»`,isole:r=>`${r[0]} ${plur(r[0])?'appartengono':'appartiene'} ${al(r[1])}`,'cibo Italia':r=>`${r[0]} ${plur(r[0])?'vengono':'viene'} ${reg(r[1]).replace(/^de/,'da')}`,luoghi:r=>`${r[0]} è nel territorio ${reg(r[1])}`,fobie:r=>`chi soffre di ${r[0]} ha paura di: ${r[1].toLowerCase()}`,miti:r=>`${r[1]} ${r[0]}`,'cibo mondo':r=>`${r[0]} ${plur(r[0])?'vengono':'viene'} ${al(r[1]).replace(/^a /,'da ').replace(/^a(l|ll'|lla|llo|gli|lle|i)/,'da$1')}`,soprannomi:r=>`«${r[0].split(',')[0]}» era ${r[1]}`,corpo:r=>`${r[0]} si trova ${DOVE[r[1]]}`,monti:r=>`${r[0].replace(/, oltre.*/,'')} è nel territorio ${di(r[1])}`};
const DOM={cuccioli:r=>`${cap(r[0])} è il piccolo di quale animale?`,personaggi:r=>`In quale libro ${plur(r[0])||/ e la /.test(r[0])?'compaiono':'compare'} ${r[0]}?`,'cibo Italia':r=>`Da quale regione ${plur(r[0])?'vengono':'viene'} ${r[0]}?`,'cifre romane':r=>`Quanto vale il numero romano ${r[0]}?`,soprannomi:r=>{const[a,b]=r[0].split(',');return`Chi era soprannominato «${a}»${b?','+b:''}?`},simboli:null};
const NOTE={avocado:'In nahuatl si diceva «ahuacatl».'};

function genera(T){
  const out=[];
  for(const g of T){
    const k=RINOMINA[g.k]||g.k;
    let R=g.s.split(';').map(x=>x.split('=').map(y=>y.trim())).filter(r=>r[0]&&r[1]&&(!g.ok||g.ok(r))&&!scarta(k,r));
    const val=r=>k=='proverbi'?r[1]:g.maiusc?cap(r[g.r].replace(/^(il|lo|la|i|gli|le) |^l'/,'')):r[g.r],win={'chi fu il primo':4,soprannomi:6,battaglie:7,canzoni:16,'cifre romane':5}[k]||13;
    const[ent,esc]=TEMI[k];if(!ent)throw k;
    R.forEach((r,i)=>{
      const giusta=val(r),vietate=new Set([norm(giusta)]);
      for(const c of CONF[k]||[])if(c.includes(giusta))c.forEach(x=>vietate.add(norm(x)));
      // la stessa chiave può avere più righe (es. stesso anno): le altre risposte valide non vanno usate
      if(g.r==1)R.forEach(x=>x[0]==r[0]&&(x[2]||'')==(r[2]||'')&&vietate.add(norm(val(x))));
      let sb=[],da=null;
      if(g.anno){const y=+giusta,p=y<1700?[7,12,18,25,31,44]:y<1900?[3,6,9,14,21]:[1,2,3,4,5,7];
        for(const n of mix(p.flatMap(x=>[x,-x]))){const v=y+n;if(sb.length<3&&v<=2025&&!sb.includes(''+v)&&!vietate.has(''+v))sb.push(''+v)}
      }else{
        const pool=g.fisse?mix(g.fisse).map(v=>({v})):mix(R.map((x,j)=>({x,j,v:val(x),p:Math.abs(i-j)})).filter(x=>x.p&&x.p<=win)).concat(mix(R.map((x,j)=>({x,j,v:val(x)}))));
        for(const c of pool)if(sb.length<3&&!vietate.has(norm(c.v))&&!(g.r!=1&&c.x&&c.x[0]==r[0])){sb.push(c.v);vietate.add(norm(c.v));
          for(const cc of CONF[k]||[])if(k!='corpo'&&cc.includes(c.v)&&0)cc.forEach(x=>vietate.add(norm(x)));if(!da&&c.x)da=c.x}
      }
      if(sb.length<3)return console.log('POCHE RISPOSTE',k,r[0]);
      let q=(DOM[k]||g.q)(r).replace(/,(\?|$)/,'$1').replace(/,»/,'»').replace("dell'iodio",'dello iodio');
      if(k=='proverbi')q=`Completa il proverbio: «${r[0]}${r[0].endsWith("'")?'':' '}...»`;
      let c=NOTE[r[0]]||(k=='proverbi'?(r[2]||`Il proverbio intero: «${r[0]}${r[0].endsWith("'")?'':' '}${r[1]}».`):/^(luoghi|cibo Italia)$/.test(k)&&r[2]?r[2]:g.cur&&!/^(luoghi|cibo Italia)$/.test(k)?g.cur(r):'');
      const alt=ALT[k]||g.alt;
      if(!c&&alt&&da)c='Invece '+alt(da).replace(/(^| )a (?=A)/,'$1ad ').replace(/,$/,'').replace(/, (è|sono|appart|viene|vengono|si trova|misura)/,' $1')+'.';
      const tt=new Set(ent.split('|')),ee=new Set(esc.split('|')),an=norm(giusta);
      const kt=k=='date'||k=='quadri'||k=='film'||k=='libri'||k=='personaggi'||k=='canzoni'||k=='monumenti'||k=='architetti'||k=='inventori'||k=='chi fu il primo'||k=='soprannomi'||k=='cibo mondo'||k=='cibo Italia'||k=='miti'||k=='proverbi'||k=='battaglie'||k=='musica classica'?temiDi(r[0]):[];
      kt.forEach(t=>tt.add(t));
      temiDi(giusta+' '+(k.startsWith('capitali')||k=='bandiere'||k=='valute'?r[0]+' '+r[1]:'')+' '+(r[2]&&r[2].length>6?r[2]:'')).forEach(t=>ee.add(t));
      const temi=[...tt].filter(t=>{const n=norm(t);const s=an.includes(n.slice(0,Math.max(4,n.length-1)));if(s)ee.add(t);return!s});
      [...ee].forEach(t=>tt.has(t)&&temi.includes(t)||temi.push('>'+t));
      out.push([g.a,typeof g.d=='function'?g.d(r):g.d,q,[giusta,...sb],c||'',[...new Set(temi)],k]);
    });
  }
  return out;
}
const M=genera(t1),S=genera(t2),A=genera(t3);
// selezione di ITALIC, letta e scelta a mano
const IT=JSON.parse(fs.readFileSync(D+'/dati/italic_filtrate.json','utf8'));
const SCELTE=[5,7,10,11,13,22,24,26,29,31,35,36,37,39,40,43,45,49,54,71,73,89,97,98,102,103,104,105,108,114,117,121,127,128,129,132,134,138,143,151,152,162,170,173,177,178,181,189,190,193,194,199,204,214,216,222,226,227,231,234,281,283,286,291,292,294,301,304,307,312,314,325,326,330,332,338,343,344,345,349,351,354,356,357,358,359,362,364,369,374,377,381,386,391,395,401,407,408,409,411,414,415,431,432,435,437,444,447,458,464,468,499];
const AREA={l:4,a:4,h:0,g:1,c:5},BASE={l:['libri','>poesia','>teatro','>parole'],a:['>pittura','>architettura','>cinema','misteri'],h:['guerra','>rivoluzioni','>re e regine','imperi'],g:['viaggi','>montagne','>mare','>in cucina'],c:['parole','>giochi','>cinema','errori']};
const C=SCELTE.map(i=>{const[c,q0,o]=IT[i],x=c[0];const q=q0.replace(/\s+([?,])/g,'$1').replace(/''/g,'"').replace(/"([^"]*)"/g,'«$1»').replace(/[“”]/g,'"');
  const ans=o.map(v=>cap(v.replace(/’/g,"'").replace('San Francesco d\' Assisi','San Francesco').replace(/^David$/,'Jacques-Louis David')));
  const t=temiDi(q).filter(t=>!norm(ans[0]).includes(norm(t).slice(0,4)));return[AREA[x],2,q,ans,'',[...new Set([...BASE[x],...t])],'italic']});
// domande scritte a mano
const base=JSON.parse(fs.readFileSync(D+'/domande.json','utf8')).map(q=>[...q,'']);
const tutte=[...base,...M,...S,...A,...C],visti=new Map,ent={};
tutte.forEach(q=>q[5].forEach(t=>t[0]!='>'&&(ent[t]=(ent[t]||0)+1)));
let tolte=0;const pulisci=L=>L.filter(q=>{
  const k=norm(q[2]).replace(/[^a-z0-9\u{1F1E6}-\u{1F1FF}]+/gu,' ');
  if(visti.has(k)){tolte++;return false}visti.set(k,1);
  if(q[3].length!=4||new Set(q[3].map(norm)).size!=4||q[3].some(v=>!v||v=='undefined'))console.log('OPZIONI',q[2],q[3]);
  if(norm(q[3][0]).length>3&&norm(q[2]).includes(norm(q[3][0]))&&q[6]){console.log('SVELATA',q[2],'|',q[3][0]);return false}
  if(/undefined|=|NaN| ,/.test(q[2]+q[4]))console.log('TESTO',q[2],q[4]);
  q[5]=q[5].filter(t=>ent[t.replace('>','')]);if(q[5].length<3)console.log('POCHI TEMI',q[2],q[5]);
  return true});
const P=[['base','Filo Rosso','Scritte a mano, con una curiosità ciascuna',base],['mondo','Mondo e Italia','Capitali, bandiere, città, isole, piatti tipici',M],['sapere','Scienza, storia e sport','Elementi, date, animali, parole, campioni',S],['arte','Arte, libri e musica','Romanzi, quadri, film, canzoni, miti',A],['concorsi','Cultura italiana','Selezione da ITALIC, Crisp-Unimib, licenza MIT',C]];
fs.mkdirSync(D+'/archivi',{recursive:true});let tot=0;const idx=[];
for(const[id,nome,nota,L0]of P){const L=pulisci(L0);tot+=L.length;fs.writeFileSync(`${D}/archivi/${id}.json`,'[\n'+L.map(x=>JSON.stringify(x)).join(',\n')+'\n]\n');idx.push({id,nome,nota,n:L.length,file:`archivi/${id}.json`})}
fs.writeFileSync(D+'/archivi/indice.json','[\n'+idx.map(x=>JSON.stringify(x)).join(',\n')+'\n]\n');
console.log(idx.map(x=>x.id+' '+x.n).join(', '),'| totale',tot,'| doppioni tolti',tolte);
const ar=[0,0,0,0,0,0];tutte.forEach(q=>ar[q[0]]++);console.log('per area T E N I A V',ar.join(' '));
const gr={};[...M,...S,...A].forEach(q=>gr[q[6]]=(gr[q[6]]||0)+1);console.log(Object.entries(gr).map(x=>x.join(' ')).join(', '));
// ---- PROVE SPECIALI: coppie, intrusi, ordini, indizi
const X=require('./dati/prove.js'),nudo=x=>cap(x.replace(/^(il|lo|la|i|gli|le) |^l'/,''));
const righe=k=>[...t1,...t2,...t3].filter(g=>(RINOMINA[g.k]||g.k)==k).flatMap(g=>g.s.split(';').map(x=>x.split('=').map(y=>y.trim())).filter(r=>r[0]&&r[1]&&(!g.ok||g.ok(r))&&!scarta(k,r)));
const COPPIE=[['capitali','Paesi e capitali',1,r=>+r[3]>0&&+r[3]<3&&[nudo(r[0]),r[1]]],['fiumi','Città e fiumi',1,r=>[r[0],r[1]]],['capoluoghi','Regioni e capoluoghi',1,r=>[nudo(r[0]),r[1]]],['monti','Monti e Paesi',1,r=>[nudo(r[0]),nudo(r[1])]],['valute','Paesi e monete',5,r=>[nudo(r[0]),r[1]]],['simboli','Elementi e simboli',3,r=>noti(r[0])&&[r[0],r[1]]],['scienze','Scienze e che cosa studiano',3,r=>[nudo(r[0]),r[1]]],['strumenti','Strumenti e che cosa misurano',3,r=>[nudo(r[0]),r[1]]],['libri','Libri e autori',4,r=>r[2]!='3'&&!/,/.test(r[0])&&[nudoNo(r[0]),r[1]]],['quadri','Quadri e pittori',4,r=>[cap(r[0]),r[1]]],['film','Film e registi',4,r=>r[2]!='3'&&!/,/.test(r[0])&&[r[0],r[1]]],['canzoni','Canzoni e voci',4,r=>!/,/.test(r[0])&&[r[0],r[1]]],['musica classica','Musiche e compositori',4,r=>r[2]!='3'&&[cap(r[0]),r[1]]],['dei romani','Dei greci e romani',4,r=>[r[0],r[1]]],['personaggi','Personaggi e libri',4,r=>[cap(r[0]),r[1]]],['fumetti','Personaggi e creatori',4,r=>[cap(r[0]),r[1]]],['greco','Parole greche e significato',5,r=>[r[0]+'-',r[1]]],['cuccioli','Cuccioli e animali',2,r=>[nudo(r[0]),nudo(r[1])]],['versi','Versi e animali',2,r=>[cap(r[0]),nudo(r[1])]],['gruppi','Gruppi e nomi',2,r=>[cap(r[0]),r[1]]],['frutti','Prodotti e piante',2,r=>[nudo(r[0]),nudo(r[1])]],['soprannomi','Soprannomi e personaggi',0,r=>!/,/.test(r[0])&&[cap(r[0]),r[1]]],['battaglie','Battaglie e sconfitti',0,r=>[r[0],r[1]]],['date','Fatti e anni',0,r=>[cap(r[0]),r[1]]],['olimpiadi','Olimpiadi estive e città',5,r=>!r[2]&&[r[0],r[1]]],['sportivi','Campioni e sport',5,r=>[r[0],r[1]]]];
function noti(n){return/^(Idrogeno|Elio|Carbonio|Azoto|Ossigeno|Sodio|Alluminio|Ferro|Rame|Zinco|Argento|Oro|Calcio|Potassio|Uranio|Piombo|Mercurio|Litio|Neon|Magnesio|Silicio|Fosforo|Zolfo|Cloro|Titanio|Cromo|Cobalto|Nichel|Iodio|Stagno|Platino)$/.test(n)}
function nudoNo(x){return cap(x)}
const coppie=COPPIE.map(([k,t,a,f])=>({t,a,p:righe(k).map(f).filter(x=>x&&x[0].length<=30&&x[1].length<=24)})).filter(c=>c.p.length>=8);
const INTR=[['province',1,v=>`si trovano ${/^(Lazio|Veneto|Piemonte|Molise|Marche|Friuli|Trentino)/.test(v)?reg(v).replace(/^de/,'ne'):'in '+v}`,r=>r[0]],['cibo mondo',5,v=>`vengono ${al(v).replace(/^a /,'da ').replace(/^a(l|ll'|lla|llo|gli|lle|i)/,'da$1')}`,r=>nudo(r[0])],['cibo Italia',5,v=>`vengono ${reg(v).replace(/^de/,'da')}`,r=>nudo(r[0])],['film',4,v=>`sono film di ${v}`,r=>r[0]],['canzoni',4,v=>`sono canzoni di ${v}`,r=>r[0]],['sportivi',5,v=>`sono campioni di ${v.toLowerCase()}`,r=>r[0]],['da dove viene',5,v=>`sono parole che vengono ${v=='Arabo'||v=='Hindi'||v=='Inglese'?"dall'"+v.toLowerCase():v=='Spagnolo'?'dallo spagnolo':'dal '+v.toLowerCase()}`,r=>cap(r[0])],['isole',1,v=>`appartengono ${al(v)}`,r=>nudo(r[0])],['animali',2,v=>`vivono in ${v}`,r=>nudo(r[0])],['classi',2,v=>`sono ${{'Un mammifero':'mammiferi','Un pesce':'pesci','Un uccello':'uccelli','Un rettile':'rettili','Un anfibio':'anfibi','Un insetto':'insetti','Un crostaceo':'crostacei','Un mollusco':'molluschi','Un aracnide':'aracnidi'}[v]}`,r=>nudo(r[0])]];
const intrusi=[...X.gruppi];
for(const[k,a,f,n]of INTR){const R=righe(k).filter(r=>n(r).length<=30&&!/,/.test(r[0])),m={};R.forEach(r=>(m[r[1]]??=[]).push(n(r)));for(const v in m)if(m[v].length>=3)intrusi.push({f:f(v),a,v:m[v],n:R.filter(r=>r[1]!=v&&!(CONF[k]||[]).some(c=>c.includes(v)&&c.includes(r[1]))&&!m[v].includes(n(r))).map(n)})}
for(const[c,nome]of[['Eu','Europa'],['As','Asia'],['Af','Africa'],['Am','America']]){const L=t1.filter(g=>g.k=='capitali').map(g=>g.s.split(';').map(x=>nudo(x.split('=')[0]))),i={Eu:0,As:1,Af:2,Am:3}[c];intrusi.push({f:`sono in ${nome}`,a:1,v:L[i].filter(x=>!/Russia|Turchia|Egitto|Cipro|Georgia|Kazak|Azer|Armenia/.test(x)),n:L.flatMap((l,j)=>j==i||j==4?[]:l).filter(x=>!/Russia|Turchia|Egitto|Cipro|Georgia|Kazak|Azer|Armenia/.test(x))})}
const ordini=[...X.ordini,{t:'Dal fatto più antico al più recente',a:0,u:'',v:righe('date').filter(r=>r[0].length<46).map(r=>[cap(r[0]),+r[1]])}];
fs.writeFileSync(D+'/archivi/prove.json',JSON.stringify({coppie,intrusi,ordini,indizi:X.indizi}));
console.log('prove: coppie',coppie.map(c=>c.p.length).reduce((a,b)=>a+b),'in',coppie.length,'temi, intrusi',intrusi.length,'ordini',ordini.length,'indizi',X.indizi.length);
for(const g of intrusi)if(new Set(g.v).size<3||g.n.length<3||g.v.some(x=>g.n.includes(x)))console.log('INTRUSI?',g.f,g.v.filter(x=>g.n.includes(x)));
if(process.argv[2]=='prove'){console.log(intrusi.slice(50).map(g=>g.f+': '+g.v.slice(0,4).join(', ')+' | '+g.n.slice(0,3).join(', ')).join('\n'));console.log(coppie.map(c=>c.t+': '+c.p.slice(0,3).map(x=>x.join(' = ')).join('; ')).join('\n'))}
if(process.argv[2]=='mostra'){const v={};for(const q of[...M,...S,...A,...C]){v[q[6]]=(v[q[6]]||0)+1;if(v[q[6]]<=+process.argv[3])console.log(`[${q[6]}] ${q[2]} | ${q[3].join(' / ')} | ${q[4]} | ${q[5].join(',')}`)}}
