// Archivi, importazione e domande nuove
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const mix=a=>{a=[...a];for(let i=a.length;i>1;){const j=Math.random()*i--|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const cap=s=>s[0].toUpperCase()+s.slice(1);
const store={get(k,d){try{return JSON.parse(localStorage.getItem('filorosso.'+k))??d}catch{return d}},set(k,v){try{localStorage.setItem('filorosso.'+k,JSON.stringify(v))}catch{}}};
// ---- archivi: ogni domanda è {i,a,d,q,o,c,t,k,p}; k è il gruppo, p l'archivio
const Q=new Map,IN={},ARCH=[],norm=s=>String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const impronta=s=>{let h=2166136261;for(const c of norm(s)){h^=c.codePointAt(0);h=Math.imul(h,16777619)}return(h>>>0).toString(36)};
let spenti=new Set(store.get('spenti',[])),stato='',lavora=false,pronto=false,errore=false,resto=null;
let ridisegna=()=>{},PROVE={coppie:[],intrusi:[],ordini:[],indizi:[]};
function aggiungi(A,L){
  let n=0;
  for(const[a,d,q,o,c,t,k]of L){
    if(!(a>=0&&a<6)||typeof q!='string'||!q||!Array.isArray(o)||o.length!=4||!Array.isArray(t))continue;
    const i=impronta(q+'|'+o[0]);if(Q.has(i))continue;
    Q.set(i,{i,a,d:d||2,q,o:o.map(String),c:String(c||''),t:t.map(String),k:k||(A.mie?'mie':''),p:A.id});n++;
  }
  A.n=(A.n||0)+n;if(!ARCH.includes(A))ARCH.push(A);return n;
}
function indicizza(){for(const k in IN)delete IN[k];for(const q of Q.values())if(!spenti.has(q.p))for(const t of q.t)if(t[0]!='>')(IN[t]??=[]).push(q.i)}
const attive=()=>[...Q.values()].filter(q=>!spenti.has(q.p));
const MIE={id:'mie',nome:'Le tue domande',nota:'Create con Claude o caricate da te',mie:1};
async function carica(){
  const J=async f=>{const r=await fetch(f);if(!r.ok)throw f;return r.json()};
  try{
    const ix=await J('archivi/indice.json');
    const[x,...altri]=ix;aggiungi({...x,n:0},await J(x.file));
    const vecchie=store.get('segnalate',[]).map(v=>typeof v=='number'?[...Q.keys()][v]:v).filter(Boolean);store.set('segnalate',[...new Set(vecchie)]);
    aggiungi(MIE,store.get('mie',[]));indicizza();pronto=true;
    J('archivi/prove.json').then(x=>{PROVE=x;ridisegna()},()=>{});
    resto=Promise.allSettled(altri.map(async y=>aggiungi({...y,n:0},await J(y.file)))).then(()=>{ARCH.sort((p,q)=>ix.findIndex(z=>z.id==p.id)-ix.findIndex(z=>z.id==q.id)||0);ARCH.push(...ARCH.splice(ARCH.indexOf(MIE),1));indicizza();ridisegna()});
  }catch{errore=true}
}
// ---- collegamento a Claude (domande nuove) e alla memoria della pagina
let sample=null,db=null;
async function collega(){
  const use=window.claude?.use;if(!use)return;
  use('sample').then(s=>{sample=s;ridisegna()},()=>{});
  db=await use('db').catch(()=>null);if(!db)return;
  try{const s=await db.collection('domande').get();let n=0;for(const d of s.docs){const L=JSON.parse(d.data().righe||'[]');n+=aggiungi(MIE,L)}if(n){indicizza();ridisegna()}}catch{}
}
async function conserva(L,da){
  const nuove=L.filter(x=>!Q.has(impronta(x[2]+'|'+x[3][0])));const n=aggiungi(MIE,nuove);indicizza();
  if(!n)return 0;
  let salvate=false;
  if(db)try{for(let i=0;i<nuove.length;i+=200)await db.collection('domande').doc().set({da,quando:new Date().toISOString(),righe:JSON.stringify(nuove.slice(i,i+200))});salvate=true}catch{}
  if(!salvate)store.set('mie',[...store.get('mie',[]),...nuove]);
  return n;
}
// ---- lettura di archivi di altri formati
const AREE=['Tempo','Terra','Natura','Ingegno','Arte','Vita'];
const PREDEF=[['misurare il tempo','guerra','re e regine','imperi'],['viaggi','montagne','mare','fiumi'],['piante','primati','mare','corpo umano'],['invenzioni','numeri','prime volte','elettricità'],['libri','pittura','suono','cinema'],['in cucina','giochi','parole','Olimpiadi']];
const AREADI=[[/histor|stori|politic|civic|current/,0],[/geogr|touris|luogh/,1],[/nature|animal|natura|biolog|anatom/,2],[/scien|comput|math|gadget|tecn|tech|vehicle/,3],[/art|film|movie|music|book|letter|liter|entertain|television|theat|mytholog|comic|anime|cartoon/,4],[/sport|food|game|societ|gioc|cucin|lexic|synon|orthog|syntax|morph|general/,5]];
function temiDi(testo){const w=norm(testo).split(/[^a-z0-9]+/);return Object.keys(IN).filter(t=>norm(t).split(' ').filter(x=>x.length>3).some(x=>{const r=x.slice(0,Math.max(4,x.length-1));return w.some(y=>y.startsWith(r)&&y.length<=x.length+2)}))}
function completa(q,o,c,cat,temi){
  let a=AREE.findIndex(x=>norm(x)==norm(cat||''));if(a<0)a=(AREADI.find(([r])=>r.test(norm(cat||'')))||[])[1]??5;
  const g=norm(o[0]);let t=(temi||[]).filter(x=>IN[x]);if(t.length<3)t=t.concat(temiDi(q+' '+c));
  t=[...new Set(t)].slice(0,5).map(x=>norm(x).split(' ').some(y=>y.length>3&&g.includes(y.slice(0,-1)))?'>'+x:x);
  for(const x of mix(PREDEF[a]))if(t.length<4&&!t.includes(x)&&!t.includes('>'+x))t.push('>'+x);
  if(!t.some(x=>x[0]!='>'))t.push(PREDEF[a].find(x=>!t.includes(x))||PREDEF[a][0]);
  return[a,2,q,o,c||'',t];
}
const testo=s=>new DOMParser().parseFromString(String(s??''),'text/html').documentElement.textContent.replace(/\s+/g,' ').trim();
function leggi(src){
  src=src.trim();let R=null;
  try{const j=JSON.parse(src);R=Array.isArray(j)?j:j.results||j.questions||j.domande||[j]}catch{
    const righe=src.split(/\r?\n/).map(x=>x.trim()).filter(x=>x&&x[0]!='#');
    if(righe[0]?.[0]=='{')R=righe.map(x=>{try{return JSON.parse(x)}catch{return null}});
    else R=righe.map(x=>{const d=['|','\t',';'].find(d=>x.split(d).length>=5);if(!d)return null;const c=x.split(d).map(y=>y.trim().replace(/^"|"$/g,''));return{q:c[0],ok:c[1],no:c.slice(2,5),c:c[5],cat:c[6]}});
  }
  const out=[];
  for(const x of R){
    if(!x)continue;
    if(Array.isArray(x)){if(x.length>=6&&Array.isArray(x[3]))out.push(completa(testo(x[2]),x[3].map(testo),testo(x[4]),AREE[x[0]],x[5]));continue}
    let q=x.domanda||x.q||x.question?.text||x.question,ok=x.giusta??x.ok??x.correct_answer??x.correctAnswer,no=x.sbagliate||x.no||x.incorrect_answers||x.incorrectAnswers;
    if(x.options&&x.answer!=null){const o=x.options.map(v=>typeof v=='object'?Object.values(v)[0]:v),i=typeof x.answer=='number'?x.answer:'ABCDE'.indexOf(x.answer);ok=i>=0?o[i]:x.answer;no=o.filter(v=>v!==ok)}
    if(!q||ok==null||!Array.isArray(no))continue;
    const o=[ok,...no].map(testo).filter(Boolean).slice(0,4);
    if(o.length==4&&new Set(o.map(norm)).size==4&&testo(q).length<220)out.push(completa(testo(q),o,testo(x.curiosita||x.curiosità||x.c),x.area||x.cat||x.category,x.temi));
  }
  return out;
}
// ---- domande nuove scritte da Claude, con una seconda lettura che scarta quelle dubbie
async function crea(tema){
  if(!sample||lavora)return 0;
  lavora=true;const dico=t=>{stato=t;const e=$('stato');if(e)e.textContent=t};
  try{
    dico('Claude sta scrivendo le domande...');
    const gia=mix(attive().filter(q=>norm(q.q+q.t.join()).includes(norm(tema).slice(0,6)))).slice(0,40).map(q=>q.q);
    const j=await sample.json(`Scrivi 12 domande di cultura generale in italiano per un quiz, sul tema «${tema}». Servono fatti certi, verificabili e che non cambiano nel tempo. La domanda deve avere senso anche prima di vedere le risposte, quindi niente «quale di queste». Una sola risposta giusta, tre sbagliate plausibili ma sicuramente sbagliate, risposte sotto i 28 caratteri, domanda sotto i 110. Aggiungi una curiosità vera di una frase. Difficoltà varia. Il tema non deve coincidere con la risposta.\nNon ripetere queste: ${JSON.stringify(gia)}\nArea: una tra ${AREE.join(', ')} (Tempo=storia, Terra=geografia, Natura=animali, piante, corpo e cielo, Ingegno=scienza e tecnica, Arte=arte, libri, musica, cinema, miti, Vita=cibo, sport, giochi, parole, moda). Temi: da 3 a 5 presi solo da questo elenco: ${Object.keys(IN).join(', ')}.\nRispondi solo con un array JSON di oggetti {"domanda":"","giusta":"","sbagliate":["","",""],"curiosita":"","area":"","temi":[""]}`,{cache:false});
    const L=leggi(JSON.stringify(j)).filter(x=>x[3][0].length<40);
    if(!L.length)throw 0;
    dico('Seconda lettura, per scartare quelle dubbie...');
    const ord=L.map(()=>mix([0,1,2,3]));
    const v=await sample.json(`Sei un revisore severo. Per ogni domanda scrivi il numero (0-3) dell'unica risposta giusta, oppure -1 se hai dubbi, se più risposte possono essere giuste, se nessuna lo è o se la curiosità contiene un errore. Rispondi solo con un array JSON di ${L.length} numeri.\n${JSON.stringify(L.map((x,i)=>({domanda:x[2],risposte:ord[i].map(k=>x[3][k]),curiosita:x[4]})))}`,{cache:false});
    const buone=L.filter((x,i)=>Array.isArray(v)&&ord[i][v[i]]===0);
    const n=await conserva(buone,'Claude: '+tema);
    stato=n?`Aggiunte ${n} domande su «${tema}». Scartate ${L.length-n}.`:'Nessuna domanda ha superato il controllo. Prova un altro tema.';
    return n;
  }catch(e){
    if(e?.code=='not_granted'){sample=null;stato='Claude non è disponibile in questa pagina.'}
    else stato=e?.code=='rate_limited'?'Hai raggiunto il limite di richieste a Claude. Riprova più tardi.':'Non ci sono riuscito. Riprova tra poco.';
    return 0;
  }finally{lavora=false}
}


async function copia(t,b){
  try{await navigator.clipboard.writeText(t);b.textContent='Copiato'}
  catch{const a=document.createElement('textarea');a.value=t;a.readOnly=true;a.rows=5;b.after(a);a.select()}
}
// ---- scelta delle domande
let seen=new Set(store.get('viste2',[]));
function sorteggia(L,f=x=>x,R=Math.random){ // ogni gruppo pesa uguale, quelle scritte a mano o nuove pesano di più
  const n={};for(const x of L)n[f(x).k]=(n[f(x).k]||0)+1;
  const gr=Object.keys(n).length,peso=q=>(q.k==''||q.k=='mie'?Math.max(2,gr*.9):1)/n[q.k];
  return L.map(x=>[x,-Math.log(R()||1e-9)/peso(f(x))+(R==Math.random&&seen.has(f(x).i)?1e9:0)]).sort((x,y)=>x[1]-y[1]).map(x=>x[0]);
}
function vista(i){seen.add(i);if(seen.size>attive().length*.8)seen=new Set([...seen].slice(-300));store.set('viste2',[...seen])}
