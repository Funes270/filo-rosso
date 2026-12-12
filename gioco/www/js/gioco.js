// Modalità di gioco e menu
const EROI=[['arianna','Arianna','Parte con 5 metri di filo in più'],['teseo','Teseo','Il primo errore di ogni piano non costa filo'],['dedalo','Dedalo','Vede subito tutte le stanze del piano'],['atalanta','Atalanta','8 secondi in più nelle prove a tempo, e un paio di sandali a ogni piano']];
const DIFF=[['Passeggiata','Domande più facili, e 4 metri di filo in più.'],['Labirinto','Domande via via più difficili.'],['Incubo','Domande difficili, prove a tempo, errori più cari.']];
const LUNG=[['3 piani',3],['6 piani',6],['Infinita',99]];
const FAVORI=['5 secondi in più nelle prove a tempo','Il mercante ti fa metà prezzo','3 metri di filo a ogni nuovo piano','Una dracma in più per ogni prova speciale','Una dracma in più per ogni domanda','«Credo di sì» non costa più filo'];
const BEN={lungo:['Gomitolo grande','Recuperi 6 m, e il massimo sale di 5'],scudo:['Pelle di leone','Con «Sicuro» perdi 1 m in meno'],luce:['Occhio di Argo','Vedi subito tutte le stanze di ogni piano'],borsa:['Bisaccia','Porti 2 oggetti in più, e ne ricevi uno ora'],ninna:['Ninna nanna','Il Minotauro comincia ogni piano addormentato'],cura:['Ago d\'oro','Ogni prova speciale superata ti dà 1 m'],occhio:['Corno spezzato','Negli scontri con il Minotauro ti basta una risposta giusta'],fama:['Alloro','Guadagni il 50% di punti in più']};
const CUSTODI=[{k:'cerbero',n:'Cerbero',a:2,f:['domanda','intruso','domanda','piu'],x:'Tre teste, tre ringhi. Ti chiederà soprattutto della natura.'},{k:'sfinge',n:'La Sfinge',a:0,f:['indizi','domanda','parola','stima'],x:'Vuole indovinelli e storia antica.'},{k:'sirene',n:'Le Sirene',a:4,f:['vf','domanda','coppie','raffica'],x:'Cantano mezze verità. Attento a che cosa credi.'},{k:'talos',n:'Talos',a:3,f:['ordine','domanda','coppie','stima'],x:'Il gigante di bronzo rispetta solo l\'ingegno.'},{k:'polifemo',n:'Polifemo',a:1,f:['intruso','domanda','ordine','piu'],x:'Ha un occhio solo, ma conosce ogni terra.'},{k:'minotauro',n:'Il Minotauro',a:-1,f:['domanda','vf','intruso','domanda','piu','parola','coppie','domanda','stima','ordine','raffica'],x:'Niente più muri tra voi. Ti metterà alla prova su tutto.'}];
const TROFEI={piano:['Primo passo','Supera il primo piano'],fuori:['Fuori dal labirinto','Finisci un\'avventura'],incubo:['Senza sonno','Finisci un\'avventura in modalità Incubo'],sei:['Filo lungo','Finisci un\'avventura di 6 piani'],abisso:['Abisso','Arriva al piano 10 in modalità infinita'],toro:['Preso per le corna','Batti il Minotauro'],pulito:['Passo leggero','Supera un piano senza errori'],sicuro:['Nessun dubbio','Cinque «Sicuro» giusti di fila'],ricco:['Re Mida','Tieni in borsa 60 dracme'],favori:['Amato dagli dei','Ottieni quattro favori nella stessa avventura'],lampo:['Fulmine','Fai sei su sei in Vero o falso'],mente:['Oracolo','Indovina Chi sono? al primo indizio'],ordine:['Tutto al suo posto','Metti in ordine senza errori'],cento:['Cento','Cento risposte giuste'],mille:['Mille','Mille risposte giuste'],giorno:['Giornata perfetta','Dieci su dieci nella sfida del giorno'],sette:['Una settimana','Sette sfide del giorno di fila'],duello:['Faccia a faccia','Finite una festa o un duello'],bilancia:['Ago della bilancia','Fai cinque su cinque in Più o meno'],occhio:['Occhio di lince','Fai una stima perfetta'],raffica:['Tempesta','Dieci giuste in una Raffica'],imprese:['Al servizio di Creta','Compi dieci imprese'],presagi:['Sotto ogni cielo','Supera un piano con ciascun presagio'],festa6:['Casa piena','Finite una festa in sei'],leggenda:['Leggenda','Raggiungi il grado più alto']};
// ogni piano, dal secondo in poi, può avere una regola sua
const PRES={dioniso:['Festa di Dioniso',()=>'Dracme doppie, ma le domande sono a tempo.'],atena:['Lo sguardo di Atena',()=>'Ogni «Sicuro» giusto ti fa recuperare 1 m di filo.'],crono:['La sabbia di Crono',()=>'Tutte le prove sono a tempo, ma i punti raddoppiano.'],muse:['Il piano delle Muse',a=>`Le porte portano solo a ${AREE[a.muse[0]]} e ${AREE[a.muse[1]]}. Una dracma in più per ogni risposta giusta.`],ade:["L'ombra di Ade",()=>'Ogni errore costa 1 m in più, ogni risposta giusta vale 2 dracme in più.'],eco:['La voce di Eco',()=>'Vedi subito dove sono i sigilli, ma il custode resiste 3 colpi in più.'],tyche:['La ruota di Tyche',()=>'A ogni risposta giusta, una possibilità su quattro di trovare un oggetto.']};
const OCCHIO='M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12zM12 9a3 3 0 1 1 0 6 3 3 0 0 1 0-6z';
// imprese: a ogni piano un personaggio chiede qualcosa in cambio di un premio
const CHI=['Icaro','Fedra','Minosse','Pasifae','Glauco','Androgeo','Dedalo','Arianna','Teseo','Atalanta'];
const IMPRESE={area:{t:s=>`rispondi giusto a ${s.n} domande di ${AREE[s.a]}`,n:()=>3,conta:1},sicuro:{t:s=>`vinci ${s.n} volte con «Sicuro»`,n:()=>3,conta:1},speciali:{t:s=>`supera ${s.n} prove speciali`,n:()=>3,conta:1},serie:{t:s=>`fai ${s.n} risposte giuste di fila`,n:()=>A.diff==2?3:4,conta:1},pulito:{t:()=>'arriva in fondo al piano con al massimo un errore'},sigilli:{t:()=>'apri i tre sigilli senza mai fallirne uno'},ricco:{t:s=>`arriva dal custode con almeno ${s.n} dracme`,n:()=>A.drac+14}};
const PREMI={dracme:a=>[`${8+a.piano*2} dracme`,()=>{A.drac+=8+A.piano*2}],filo:()=>['5 m di filo',()=>maxT(5)],ogg:()=>['un oggetto a sorpresa',()=>avviso(dai(caso()))],punti:a=>[`${150+a.piano*50} punti`,()=>{A.punti+=150+A.piano*50}]};
// gradi: si sale con i punti gloria, che arrivano da ogni risposta giusta, dai trofei e dalle partite
const GRADI=[['Apprendista',0],['Viandante',400],['Esploratore',1200],['Cercatore',2500],['Eroe',4500],['Campione',7500],['Semidio',12000],['Leggenda',20000]];
let A=null,vistaUI='menu',scelte={eroe:0,diff:1,lung:1,...store.get('scelte',{})};
const stat=()=>store.get('stat',{ok:0,no:0,aok:[0,0,0,0,0,0],ano:[0,0,0,0,0,0],avv:0,vinte:0,best:0,piano:0});
function conta(r,a){if(r.salta)return;const s=stat();r.ok?s.ok++:s.no++;if(a>=0)(r.ok?s.aok:s.ano)[a]++;store.set('stat',s);if(s.ok>=100)trofeo('cento');if(s.ok>=1000)trofeo('mille');if(r.ok){gloria(5);if(r.tr)trofeo(r.tr)}}
function trofeo(k){const L=store.get('trofei',[]);if(L.includes(k))return;store.set('trofei',[...L,k]);avviso(`Trofeo: ${TROFEI[k][0]}`);setTimeout(()=>Suono('tesoro'),500);gloria(50)}
function gloriaTot(){let g=store.get('gloria',null);if(g==null){const s=stat();g=s.ok*5+store.get('trofei',[]).length*50+s.vinte*100+Math.round(s.best/10);store.set('gloria',g)}return g}
const grado=g=>{let i=0;while(i+1<GRADI.length&&g>=GRADI[i+1][1])i++;return i};
function gloria(n){const g0=gloriaTot(),g=g0+Math.round(n),a=grado(g0),b=grado(g);store.set('gloria',g);if(b>a){setTimeout(()=>{avviso(`Nuovo grado: ${GRADI[b][0]}`);Suono('vinto')},1200);if(b==GRADI.length-1)trofeo('leggenda')}}
const gradoHTML=()=>{const g=gloriaTot(),i=grado(g),nx=GRADI[i+1];return`<div class="grado"><b>${GRADI[i][0]}</b><span>${nx?`${g} di ${nx[1]} punti gloria`:`${g} punti gloria`}</span><i style="--v:${nx?(g-GRADI[i][1])/(nx[1]-GRADI[i][1]):1}"></i></div>`};
function avviso(t){const e=document.createElement('p');e.textContent=t;$('avvisi').append(e);setTimeout(()=>e.remove(),3600)}
const pl=(n,a,b)=>`${n} ${n==1?a:b}`;

// ---------------- Avventura
const vicino=(m,i,d)=>d==0?i-m.w:d==1?i+1:d==2?i+m.w:i-1;
function distanze(m,da){const D=Array(m.c.length).fill(99);D[da]=0;const q=[da];for(const i of q)m.c[i].p.forEach((p,d)=>{const j=vicino(m,i,d);if(p&&D[j]==99){D[j]=D[i]+1;q.push(j)}});return D}
function nuovoPiano(){
  const n=A.piano,w=4+(n>1),h=n<2?5:6,N=w*h,m={w,h,c:Array.from({length:N},()=>({t:'domanda',s:0,p:[0,0,0,0]}))};
  const apri=(i,d)=>{const j=vicino(m,i,d);m.c[i].p[d]=1;m.c[j].p[(d+2)%4]=1};
  const lati=i=>[0,1,2,3].filter(d=>!(d==0&&i<w||d==2&&i>=N-w||d==1&&i%w==w-1||d==3&&i%w==0));
  const st=[N-1-(w>>1)],vis=new Set(st);while(st.length){const i=st.at(-1),L=lati(i).filter(d=>!vis.has(vicino(m,i,d)));if(!L.length){st.pop();continue}const d=L[Math.random()*L.length|0],j=vicino(m,i,d);apri(i,d);vis.add(j);st.push(j)}
  for(let k=0;k<N*.28;k++){const i=Math.random()*N|0,L=lati(i).filter(d=>!m.c[i].p[d]);if(L.length)apri(i,mix(L)[0])}
  A.pos=N-1-(w>>1);const D=distanze(m,A.pos),ord=[...D.keys()].sort((a,b)=>D[b]-D[a]);
  // la stanza del custode non deve mai sbarrare la strada verso le altre
  const libero=x=>{const v=new Set([A.pos]),q=[A.pos];for(const i of q)m.c[i].p.forEach((p,d)=>{const j=vicino(m,i,d);if(p&&j!=x&&!v.has(j)){v.add(j);q.push(j)}});return v.size==N-1};
  const fuori=ord.find(libero);m.c[fuori].t='custode';let lib=mix(ord.slice(1).filter(i=>D[i]>1));
  const metti=(t,n=1,f=()=>true)=>{for(let k=0;k<n;k++){const i=lib.findIndex(f);if(i<0)return;m.c[lib[i]].t=t;lib.splice(i,1)}};
  const sig=[];for(let k=0;k<3;k++){const j=lib.findIndex(i=>D[i]>2&&sig.every(s=>distanze(m,s)[i]>1));const i=lib.splice(j<0?0:j,1)[0];sig.push(i);m.c[i].t='sigillo'}
  metti('tesoro',2);metti('mercante');metti('fonte');metti('evento',2);
  mix(SPECIALI).slice(0,h>5?7:5).forEach(f=>metti(f,1));if(h>5)mix(SPECIALI).slice(0,2).forEach(f=>metti(f,1));
  m.c[A.pos].s=2;m.c[A.pos].t='inizio';A.m=m;A.mosse=0;A.errP=0;A.sig=0;A.passi=[A.pos];
  A.mino=A.caccia?ord.find(i=>i!=fuori)??fuori:-1;A.sonno=A.caccia?A.ben.includes('ninna')?7:2:0;
  if(A.eroe==3&&A.ogg.length<spazio())A.ogg.push('sandali');
  if(A.eroe==2||A.ben.includes('luce'))m.c.forEach(c=>c.s=Math.max(c.s,1));
  const pu=A.presU||[],pk=A.piano>0&&Math.random()<.8?mix(Object.keys(PRES).filter(x=>!pu.slice(-3).includes(x)))[0]:'';A.pres=pk;A.mis=null;
  if(pk){A.presU=[...pu,pk];if(pk=='muse')A.muse=scelti([0,1,2,3,4,5],2,Math.random);if(pk=='eco')m.c.forEach(c=>{if(c.t=='sigillo')c.s=Math.max(c.s,1)})}
  porte();
}
const dPiano=()=>A.diff==0?[1,2]:A.diff==2?[2,3]:A.piano<2?[1,2]:A.piano<4?[1,3]:[2,3];
function bivi(q,n,usate,d=[1,3],serve=[],solo=null){
  const ok=x=>!solo||solo.includes(x.a);
  let L=[];for(const t of q.t){const k=t.replace('>','');for(const j of IN[k]||[]){const x=Q.get(j);if(!usate.includes(j)&&x.o[0]!=q.o[0]&&!(q.k&&q.k!='mie'&&x.k==q.k)&&ok(x))L.push([k,j])}}
  const B=L.filter(x=>{const y=Q.get(x[1]).d;return y>=d[0]&&y<=d[1]});if(B.length>12)L=B;
  L=sorteggia(L,x=>Q.get(x[1]));const out=[],add=f=>{const x=L.find(([t,j])=>!out.some(o=>o[0]==t||o[1]==j)&&f(Q.get(j).a));if(x)out.push(x);return x};
  const altra=a=>!out.some(o=>Q.get(o[1]).a==a);if(serve.length)add(a=>serve.includes(a));
  while(out.length<n&&(add(altra)||add(()=>true)));
  while(out.length<n){const x=sorteggia(attive().filter(x=>ok(x)&&!usate.includes(x.i)&&!out.some(o=>o[1]==x.i)&&x.d>=d[0]&&x.d<=d[1]))[0]||mix(attive())[0];out.push(['',x.i])}
  return out;
}
function porte(){ // le stanze accanto prendono i temi dell'ultima risposta
  const m=A.m,L=[];m.c[A.pos].p.forEach((p,d)=>{if(p){const c=m.c[vicino(m,A.pos,d)];c.s=Math.max(c.s,1);if(c.s==1&&c.t=='domanda')L.push(c)}});
  if(L.length){const b=bivi(Q.get(A.last)||mix(attive())[0],L.length,A.usate,dPiano(),[],A.pres=='muse'?A.muse:null);L.forEach((c,i)=>{[c.via,c.q]=b[i];c.area=Q.get(c.q).a})}
}
const salva=()=>store.set('avv',A);
function iniziaAvv(){
  turno++;store.set('scelte',scelte);const s=stat();s.avv++;store.set('stat',s);
  A={caccia:store.get('caccia',false),eroe:scelte.eroe,diff:scelte.diff,piani:LUNG[scelte.lung][1],piano:0,filo:(scelte.eroe==0?17:12)+(scelte.diff==0?4:0),max:20,drac:4,ogg:['forbici',mix(['specchio','clessidra'])[0]],ben:[],fav:[0,0,0,0,0,0],usate:[],last:sorteggia(attive().filter(q=>!q.k))[0].i,punti:0,ok:0,no:0,serie:0,catena:[]};
  if(A.eroe==0)A.max=25;nuovoPiano();entra(true);
}
async function entra(nuovo){
  vistaUI='avv';chiudi();document.body.className='gioca';Scena.piano(A.m,A.pos,A.mino,A.eroe,A.passi);Scena.dorme(A.sonno>0);hud();salva();
  if(nuovo){const c=custode(),off=offerte();
    const r=await scelta(`Piano ${A.piano+1}`,`Trova <b>3 sigilli</b>, poi affronta ${c.n.replace(/^(La|Le|Il) /,x=>x.toLowerCase())} davanti alla porta. ${A.piano?'':'Il filo è la tua vita: ogni errore lo accorcia.'+(A.caccia?' E non sei solo, qui dentro.':'')}${A.pres?`<span class="pres"><b>${PRES[A.pres][0]}.</b> ${PRES[A.pres][1](A)}</span>`:''}<span class="pres">Puoi accettare un'impresa, in cambio di un premio.</span>`,[...off.map(s=>[`L'impresa di ${s.chi}`,`${cap(IMPRESE[s.k].t(s))}. Premio: ${PREMI[s.p](A)[0]}.`,0,SEGNI.sigillo[1]]),['Nessuna impresa','Entra e basta']],Tondo(c.k,'grande'));
    if(r<0)return;A.mis=r<off.length?off[r]:null;salva();chiudi();hud()}
}
function offerte(){
  const ks=scelti(Object.keys(IMPRESE),2,Math.random),chi=scelti(CHI.filter(x=>x!=EROI[A.eroe][1]),2,Math.random),ps=scelti(Object.keys(PREMI),2,Math.random);
  return ks.map((k,i)=>{const s={k,chi:chi[i],p:ps[i],c:0,fatto:false,persa:false,n:IMPRESE[k].n?.()||0};if(k=='area')s.a=mix(A.pres=='muse'?A.muse:[0,1,2,3,4,5])[0];return s});
}
function compiuta(){const s=A.mis;s.fatto=true;const[t,f]=PREMI[s.p](A);f();Suono('tesoro');const n=store.get('imprese',0)+1;store.set('imprese',n);if(n>=10)trofeo('imprese');return`Impresa compiuta! ${s.chi} ti dà ${t}`}
function avanza(r,X,special){
  const s=A.mis;if(!s||s.fatto||s.persa||r.salta)return'';
  if(s.k=='area'&&r.ok&&X.a==s.a)s.c++;else if(s.k=='sicuro'&&r.ok&&!special&&r.bet==2)s.c++;else if(s.k=='speciali'&&r.ok&&special)s.c++;else if(s.k=='serie')s.c=r.ok?s.c+1:0;
  if(s.k=='pulito'&&A.errP>1){s.persa=true;return`Impresa di ${s.chi} fallita`}
  return IMPRESE[s.k].conta&&s.c>=s.n?`<b>${compiuta()}</b>`:'';
}
const custode=()=>{const n=A.piano;if(A.piani==3)return CUSTODI[[0,2,5][n]];return CUSTODI[n%6]};
const haFav=a=>A.fav[a]>=5,spazio=()=>4+(A.ben.includes('borsa')?2:0),maxT=x=>A.filo=Math.min(A.max,A.filo+x);
function dai(k){if(A.ogg.length>=spazio()){A.drac+=3;return`Borsa piena: ${OGG[k][0].toLowerCase()} in cambio di 3 dracme.`}A.ogg.push(k);return`Hai ottenuto: ${OGG[k][0].toLowerCase()}.`}
const merci=()=>Object.keys(OGG).filter(k=>A.caccia||k!='lira'),caso=()=>mix(merci())[0];
function costi(){return BET.map(([n,s,g],i)=>[n,s,Math.max(0,g+(A.diff==2&&!A.caccia?1:0)-(i==2&&A.ben.includes('scudo')?1:0)-(i==1&&haFav(5)?1:0))])}
function premia(r,X,special){
  conta(r,X.a);if(r.salta)return'I sandali ti portano oltre. Nessun premio.';
  let m=[];const a=X.a;
  if(r.ok){
    A.ok++;let d=special?r.voto+1+(haFav(3)?1:0):BET[r.bet][1]+(haFav(4)?1:0);if(A.pres=='ade')d+=2;if(A.pres=='muse')d++;if(A.pres=='dioniso')d*=2;A.drac+=d;m.push(`+${pl(d,'dracma','dracme')}`);
    A.punti+=Math.round((special?25+r.voto*5:10*(r.bet+1))*(A.ben.includes('fama')?1.5:1)*(1+A.diff*.25)*(A.pres=='crono'?2:1));
    if(A.pres=='atena'&&!special&&r.bet==2&&A.filo<A.max){maxT(1);m.push('Atena ti restituisce 1 m di filo')}
    if(A.pres=='tyche'&&Math.random()<.25)m.push('Tyche gira la ruota. '+dai(caso()).replace(/\.$/,''));
    if(special&&A.ben.includes('cura')){maxT(1);m.push('+1 m di filo')}
    if(!special){A.serie=r.bet==2?A.serie+1:A.serie;if(A.serie>=5)trofeo('sicuro')}
    if(a>=0&&++A.fav[a]==5){m.push(`<b>Favore di ${AREE[a]}:</b> ${FAVORI[a].toLowerCase()}`);if(A.fav.filter(x=>x>=5).length>=4)trofeo('favori')}
    if(r.pieno&&X.f=='vf')trofeo('lampo');if(r.pieno&&X.f=='ordine')trofeo('ordine');if(r.primo)trofeo('mente');if(A.drac>=60)trofeo('ricco');
  }else{
    A.no++;A.errP++;A.serie=0;let g=special?2:costi()[r.bet][2];if(A.pres=='ade')g++;
    if(g&&A.eroe==1&&A.errP==1){g=0;m.push('Teseo incassa il colpo: nessun filo perso')}
    A.filo=Math.max(0,A.filo-g);if(g)m.push(`−${g} m di filo`);if(A.caccia)m.push('Il Minotauro ti ha sentito');if(!m.length)m.push('Nessun filo perso');
  }
  const im=avanza(r,X,special);if(im)m.push(im);
  return m.join('. ')+'.';
}
const opzProva=x=>{const ex=(haFav(0)?5:0)+(A.eroe==3?8:0);let tempo=x.tempo;if(!tempo&&x.dom&&(A.pres=='dioniso'||A.pres=='crono'))tempo=(A.pres=='crono'?25:20)+ex;else if(!tempo&&x.spec&&A.pres=='crono')tempo=30;return{ogg:A.ogg,bet:true,bets:costi(),extra:ex,...x,tempo}};
let occupato=false;
async function muovi(i,transito){
  if(occupato||!A||vistaUI!='avv'||!$('foglio').hidden)return;const m=A.m,d=m.c[A.pos].p.findIndex((p,d)=>p&&vicino(m,A.pos,d)==i);
  if(d<0){ // stanza lontana ma già aperta: ci si va un passo alla volta
    if(i==A.pos||!m.c[i]||m.c[i].s<2)return;const pr={},q=[A.pos];pr[A.pos]=-1;for(const x of q)m.c[x].p.forEach((p,d)=>{const j=vicino(m,x,d);if(p&&!(j in pr)&&m.c[j].s==2){pr[j]=x;q.push(j)}});if(!(i in pr))return;
    const st=[];for(let x=i;x!=A.pos;x=pr[x])st.unshift(x);for(const x of st){const t=turno;await muovi(x,x!=i);if(t!=turno||A.pos!=x||!$('foglio').hidden)return}return;
  }
  occupato=true;try{await passo(i,transito)}finally{occupato=false}
}
async function passo(i,transito){
  const t=turno,c=A.m.c[i];let err=0,apre=true;Suono('passo');
  if(c.s<2||!transito&&(c.t=='custode'||c.t=='mercante')){
    if(c.t=='custode'&&A.sig<3){avviso(`Ti mancano ${pl(3-A.sig,'sigillo','sigilli')}`);return}
    await Scena.vai(i,.42);if(t!=turno)return;
    const r=await stanza(c);if(t!=turno||!r)return;
    err=r.err||0;apre=r.apre!==false;if(r.fine)return;
  }
  chiudi();
  if(A.filo<=0)return finita(false);
  if(apre){A.pos=i;A.passi.push(i);if(A.passi.length>90)A.passi.shift();c.s=2;porte()}
  Scena.stato();hud();salva();await Scena.vai(A.pos,1);if(t!=turno)return;
  A.mosse++;if(!A.caccia)return;let k=err;const ogni=A.diff==0?0:A.diff==1?3:2;
  if(A.sonno>0){A.sonno--;k=0;if(!A.sonno){Scena.dorme(false);avviso('Il Minotauro si è svegliato');Suono('toro')}}
  else if(ogni&&A.mosse%(ogni+(A.eroe==3?1:0))==0)k++;
  await caccia(k,t);
}
async function caccia(k,t){
  for(;k>0;k--){const D=distanze(A.m,A.pos);if(D[A.mino]==0)break;const j=A.m.c[A.mino].p.map((p,d)=>p?vicino(A.m,A.mino,d):-1).filter(x=>x>=0).sort((a,b)=>D[a]-D[b])[0];A.mino=j;await Scena.mostro(j);if(t!=turno)return}
  const d=distanze(A.m,A.pos)[A.mino];hud();salva();if(d==0)return scontro();if(d<=2&&!A.sonno)Suono('cuore');
}
async function stanza(c){
  const u=x=>{A.usate.push(x);A.last=x;A.catena.push(x)},U=A.usate,d=dPiano();
  if(c.t=='domanda'){const q=Q.get(c.q)||sorteggia(attive())[0],X=creaProva('domanda',{q}),r=await prova(X,opzProva({via:c.via,dom:true}));if(!r)return;u(r.q.i);X.a=r.q.a;const m=premia(r,X);return await esito(r,m)?{err:r.ok?0:1}:null}
  if(SPECIALI.includes(c.t)){const X=creaProva(c.t,{d,usate:U}),r=await prova(X,opzProva({tempo:A.diff==2?40:c.t=='vf'?38:0,spec:true}));if(!r)return;if(r.q)u(r.q.i);const m=premia(r,X,true);return await esito(r,m)?{err:r.ok?0:1}:null}
  if(c.t=='sigillo'){
    const f=mix(['domanda','domanda',...SPECIALI])[0],X=creaProva(f,{d:[2,3],usate:U}),r=await prova(X,opzProva({titolo:'Sigillo',bet:false,boss:true,tempo:(f=='vf'?38:f=='domanda'||f=='intruso'?22:40)+(haFav(0)?5:0)+(A.eroe==3?8:0),extra:0}));if(!r)return;if(r.q)u(r.q.i);
    if(r.salta)r.ok=true;r.bet=1;const s=A.mis;if(s?.k=='sigilli'&&!r.ok&&!s.fatto)s.persa=true;let m=premia({...r,salta:false},X,f!='domanda');if(r.ok){A.sig++;A.punti+=50;m=`<b>Sigillo ${A.sig} di 3.</b> `+m;Suono('tesoro');if(A.sig==3&&s?.k=='sigilli'&&!s.persa&&!s.fatto)m+=` <b>${compiuta()}.</b>`}else m+=' Il sigillo resta chiuso: puoi riprovare.'+(s?.k=='sigilli'&&!s.fatto?` Impresa di ${s.chi} fallita.`:'');
    return await esito(r,m)?{err:r.ok?0:1,apre:r.ok}:null}
  if(c.t=='tesoro'){const o=scelti(merci(),2,Math.random),g=5+A.piano;Suono('tesoro');const r=await scelta('Un\'anfora sigillata','Puoi prendere una cosa sola.',[...o.map(k=>[OGG[k][0],OGG[k][1],0,OGG[k][2]]),[`${g} dracme`,'Da spendere dal mercante',0,SEGNI.mercante[1]],['3 metri di filo',`Ora ne hai ${A.filo}`,0,SEGNI.fonte[1]]]);if(r<0)return;if(r<2)avviso(dai(o[r]));else if(r==2)A.drac+=g;else maxT(3);return{}}
  if(c.t=='mercante'){
    c.merce??=scelti(merci(),3,Math.random).map(k=>[k,9+(Math.random()*5|0)+A.piano]);const pz=x=>haFav(1)?Math.ceil(x/2):x;
    for(;;){const L=c.merce.map(([k,p])=>[`${OGG[k][0]}, ${pz(p)} dracme`,OGG[k][1],A.drac<pz(p)||A.ogg.length>=spazio(),OGG[k][2]]);L.push([`4 m di filo, ${pz(10)} dracme`,`Ora ne hai ${A.filo} su ${A.max}`,A.drac<pz(10)||A.filo>=A.max,SEGNI.fonte[1]],['Esci']);
      const r=await scelta('Il mercante',`Hai ${pl(A.drac,'dracma','dracme')} e ${A.ogg.length} oggetti su ${spazio()}.`,L);if(r<0)return;if(r==L.length-1)return{};
      if(r<c.merce.length){const[k,p]=c.merce.splice(r,1)[0];A.drac-=pz(p);A.ogg.push(k)}else{A.drac-=pz(10);maxT(4)}Suono('tesoro')}}
  if(c.t=='fonte'){const r=await scelta('Una fonte','L\'acqua è fresca, e qualcosa luccica sul fondo.',[['Bevi','+4 m di filo',0,SEGNI.fonte[1]],A.caccia?['Cancella le tue tracce','Il Minotauro dorme per 6 mosse',0,OGG.lira[2]]:['Cerca sul fondo','6 dracme',0,SEGNI.mercante[1]]]);if(r<0)return;if(!r)maxT(4);else if(A.caccia)dormi(6);else A.drac+=6;return{}}
  if(c.t=='evento')return evento();
  if(c.t=='custode')return boss();
  return{};
}
function dormi(n){A.sonno=Math.max(A.sonno,n+1);Scena.dorme(true)}
async function evento(){
  const mezzo=Math.random()<.5,o=caso();let m='',err=0;
  const E=[
    ['Una statua tende la mano','Il palmo è consumato da secoli di offerte.',[['Lascia 4 dracme','Di solito ricambia',A.drac<4],['Passa oltre']],r=>{if(!r){A.drac-=4;m=dai(o)}}],
    ['Due anfore','Una vibra. L\'altra è fredda e immobile.',[['Apri quella che vibra','Può andare molto bene, o male'],['Apri quella fredda','Poco, ma sicuro']],r=>{if(r){A.drac+=2;m='Dentro ci sono 2 dracme.'}else if(mezzo){A.drac+=9;m='Nove dracme!'}else{A.filo=Math.max(1,A.filo-2);m='Uno sciame di vespe: −2 m di filo.'}}],
    ['Uno scheletro con una borsa','Non sei il primo ad arrivare qui.',[['Fruga nella borsa',A.caccia?'Le ossa faranno rumore':'Un oggetto, ma ti impigli: −1 m di filo'],['Lascialo in pace','+1 m di filo']],r=>{if(r){maxT(1)}else{m=dai(o);if(A.caccia){m+=' Ma qualcuno ti ha sentito.';err=2}else A.filo=Math.max(1,A.filo-1)}}],
    ['La tessitrice','«Posso allungarti il filo. Che cosa mi dai?»',[['5 dracme','+5 m di filo',A.drac<5],['Un oggetto a caso','+6 m di filo',!A.ogg.length],['Niente']],r=>{if(r==0){A.drac-=5;maxT(5)}if(r==1){const k=A.ogg.splice(Math.random()*A.ogg.length|0,1)[0];maxT(6);m=`Hai ceduto: ${OGG[k][0].toLowerCase()}.`}}],
    ['L\'eco','La tua voce torna indietro da una direzione precisa.',[['Segui l\'eco','Scopri dove sono i sigilli'],A.caccia?['Urla','Il Minotauro scappa lontano']:['Ascolta e basta','+2 m di filo']],r=>{if(r&&!A.caccia)maxT(2);else if(r){A.mino=lontano();Scena.via(A.mino);m='I suoi passi si allontanano.'}else A.m.c.forEach(c=>{if(c.t=='sigillo')c.s=Math.max(c.s,1)})}],
    ['L\'altare di Ermes','Il dio dei viaggiatori ama il rischio.',[['Punta 3 dracme','Ne tornano 9, o nessuna',A.drac<3],['Prega','+2 m di filo']],r=>{if(r)maxT(2);else if(mezzo){A.drac+=6;m='Ermes sorride: 9 dracme.'}else{A.drac-=3;m='Ermes si è tenuto tutto.'}}]];
  const ev=A.ev||[];let F=[...Array(12).keys()].filter(i=>!ev.includes(i));if(!F.length)F=[...Array(12).keys()];const f=mix(F)[0];A.ev=[...ev,f].slice(-8);
  if(f==7){const r=await scelta('Il giocatore di dadi','«Una domanda difficile. Se la sai, raddoppio le tue dracme. Se sbagli, me ne prendo metà.»',[['Gioca',`Ora hai ${pl(A.drac,'dracma','dracme')}`,A.drac<4],['No, grazie']]);if(r<0)return;if(r)return{};
    const X=creaProva('domanda',{d:[3,3],usate:A.usate}),x=await prova(X,opzProva({bet:false,titolo:'Il giocatore di dadi'}));if(!x)return;A.usate.push(x.q.i);A.last=x.q.i;conta(x,X.a);let m;
    if(x.ok){const g=Math.min(A.drac,30);A.drac+=g;A.ok++;m=`Raddoppiate: +${g} dracme.`}else{const g=Math.ceil(A.drac/2);A.drac-=g;A.no++;A.errP++;m=`Il giocatore si prende ${pl(g,'dracma','dracme')}.`}
    return await esito(x,m)?{}:null}
  if(f==8){const r=await scelta('Il vaso di Pandora','È chiuso con la cera, e dentro qualcosa si agita.',[['Aprilo','Può succedere di tutto'],['Lascialo chiuso','+1 dracma']]);if(r<0)return;if(r){A.drac++;return{}}
    if(Math.random()<.55){const m=[dai(caso()),dai(caso())];A.drac+=5;Suono('tesoro');await scelta('Doni!',`${m.join(' ')} E 5 dracme.`,[['Avanti']])}
    else{A.filo=Math.max(1,A.filo-3);const k=A.ogg.length?A.ogg.splice(Math.random()*A.ogg.length|0,1)[0]:null;maxT(1);Suono('no');await scelta('Guai!',`Ne escono vespe e venti: −3 m di filo${k?`, e perdi ${OGG[k][0].toLowerCase()}`:''}. Sul fondo però resta la speranza: +1 m.`,[['Avanti']])}
    return{}}
  if(f==9){const r=await scelta('Le Moire','Tre sorelle filano, misurano e tagliano. «Possiamo filare anche per te.»',[['Il filo d\'oro','Il filo massimo sale di 3 m, e ne recuperi 3. Costa 8 dracme',A.drac<8],['Il fuso di Cloto','Scopri tutte le stanze del piano'],['Vai via']]);if(r<0)return;
    if(r==0){A.drac-=8;A.max+=3;maxT(3)}else if(r==1){A.m.c.forEach(c=>c.s=Math.max(c.s,1));Scena.stato()}return{}}
  if(f==10){const a=mix([0,1,2,3,4,5])[0],r=await scelta('L\'aedo',`Un cantore cieco accorda la cetra. «Tre domande di ${AREE[a]}: per ogni risposta giusta, 3 dracme. E nessun rischio.»`,[['Ascolta',`Tre domande di ${AREE[a]}`,0,ICO[a]],['Prosegui']]);if(r<0)return;if(r)return{};
    for(let k=0;k<3;k++){const X=creaProva('domanda',{area:a,d:dPiano(),usate:A.usate}),x=await prova(X,opzProva({bet:false,titolo:`L'aedo, ${k+1} di 3`}));if(!x)return;A.usate.push(x.q.i);A.last=x.q.i;conta(x,X.a);if(x.ok){A.drac+=3;A.ok++}if(!await esito(x,x.ok?'+3 dracme.':'Niente dracme, ma nemmeno filo perso.',k<2?'Avanti':'Continua'))return}
    return{}}
  if(f==11){const r=await scelta('Il bivio di Eracle','Due sentieri: uno scende dolce, l\'altro sale ripido tra i sassi.',[['Il sentiero facile','+4 dracme'],['Il sentiero ripido','Una domanda difficile: se la sai, un dono degli dei. Se sbagli, −3 m di filo']]);if(r<0)return;if(!r){A.drac+=4;return{}}
    const X=creaProva('domanda',{d:[3,3],usate:A.usate}),x=await prova(X,opzProva({bet:false,titolo:'Il sentiero ripido'}));if(!x)return;A.usate.push(x.q.i);A.last=x.q.i;conta(x,X.a);
    if(!x.ok){A.filo=Math.max(0,A.filo-3);A.no++;A.errP++;return await esito(x,'−3 m di filo.')?{err:1}:null}
    A.ok++;if(!await esito(x,'Gli dei ti hanno visto salire.','Scegli il dono'))return;const t=turno;await scegliDono('Un dono per la salita');return t==turno?{}:null}
  if(f==6){const r=await scelta('Un vecchio filosofo','«Una sola domanda, difficile. Se la sai, ti do la mia borsa.»',[['Accetto','Giusta: 8 dracme e 2 m. Sbagliata: −2 m'],['No, grazie']]);if(r<0)return;if(r)return{};
    const X=creaProva('domanda',{d:[3,3],usate:A.usate}),x=await prova(X,opzProva({bet:false,titolo:'Il filosofo'}));if(!x)return;A.usate.push(x.q.i);A.last=x.q.i;conta(x,X.a);if(x.ok){A.drac+=8;maxT(2);A.ok++}else{A.filo=Math.max(0,A.filo-2);A.no++;A.errP++}return await esito(x,x.ok?'+8 dracme e +2 m di filo.':'−2 m di filo.')?{err:x.ok?0:1}:null}
  const[t,x,O,fx]=E[f],r=await scelta(t,x,O);if(r<0)return;fx(r);if(m)avviso(m);return{err};
}
const lontano=()=>{const D=distanze(A.m,A.pos);return[...D.keys()].sort((a,b)=>D[b]-D[a])[0]};
async function scontro(){
  const t=turno;Suono('toro');Scena.vicino(true);Scena.scossa(.9);try{navigator.vibrate?.([80,60,160])}catch{}
  const serve=A.ben.includes('occhio')?1:2;await pausa(600);if(t!=turno)return;
  if(await scelta('Il Minotauro ti ha trovato',`Tre domande, ${15+(haFav(0)?5:0)+(A.eroe==3?8:0)} secondi l'una. ${serve==1?'Te ne basta una.':'Te ne servono due.'}`,[['Affrontalo']],Tondo('minotauro','grande'))<0)return;
  let n=0,e=0;while(n<serve&&e<=3-serve){const X=creaProva('domanda',{d:dPiano(),usate:A.usate}),r=await prova(X,opzProva({bet:false,boss:true,titolo:`Scontro, ${n} su ${serve}`,tempo:15+(haFav(0)?5:0)+(A.eroe==3?8:0)}));if(!r)return;A.usate.push(r.q.i);A.last=r.q.i;conta(r,X.a);if(r.ok){n++;A.ok++;A.fav[X.a]++}else{e++;A.no++;A.errP++}if(!await esito(r,n>=serve?'Lo hai respinto!':e>3-serve?'Ti ha travolto.':`Colpi a segno: ${n} su ${serve}.`))return}
  const ok=n>=serve;if(ok){A.drac+=6;A.punti+=80;trofeo('toro');avviso('Il Minotauro fugge. +6 dracme')}else{A.filo=Math.max(0,A.filo-5);avviso('−5 m di filo')}
  Scena.vicino(false);chiudi();if(A.filo<=0)return finita(false);
  A.mino=lontano();Scena.via(A.mino);dormi(ok?6:3);porte();Scena.stato();hud();salva();
}
async function boss(){
  const c=custode(),max=Math.min(12,6+A.piano)+(A.pres=='eco'?3:0);let v=max,i=0;Scena.vicino(true);Suono('toro');
  if(A.mis?.k=='ricco'&&!A.mis.fatto&&A.drac>=A.mis.n){avviso(compiuta());hud()}
  if(await scelta(c.n,c.x+' Ogni risposta giusta lo ferisce: più sei sicuro, più colpisci forte.',[['Combatti',`Resistenza ${max}, il tuo filo ${A.filo} m`],['Torna indietro']],Tondo(c.k,'grande'))!=0){Scena.vicino(false);return{apre:false}}
  const t=turno;
  while(v>0&&A.filo>0){
    const f=c.f[i++%c.f.length],a=c.a>=0&&Math.random()<.65?c.a:-1,X=creaProva(f,{area:a,d:A.diff==0?[1,2]:[Math.min(2,1+(A.piano>0)),3],usate:A.usate});
    const r=await prova(X,opzProva({boss:true,titolo:`${c.n}: ${v} di ${max}`,premio:k=>`${k+1} ${k?'colpi':'colpo'}`,tempo:f=='vf'?38:0,dom:f=='domanda',spec:f!='domanda'}));if(!r||t!=turno)return;if(r.q){A.usate.push(r.q.i);A.last=r.q.i}
    const col=r.salta?0:f=='domanda'?r.bet+1:r.voto;conta(r,X.a);let m;
    if(r.ok){v=Math.max(0,v-col);A.ok++;m=`${pl(col,'colpo','colpi')} a segno. ${v?`Resistenza: ${v} di ${max}`:`${c.n} cede il passo`}.`}else{const g=f=='domanda'?Math.max(1,costi()[r.bet][2]):2;A.filo=Math.max(0,A.filo-g);A.no++;A.errP++;m=`−${g} m di filo. Te ne restano ${A.filo}.`}
    if(!await esito(r,`<span class="vita" style="--v:${v/max}"></span>${m}`,v?'Avanti':'Vittoria'))return;
  }
  Scena.vicino(false);if(A.filo<=0){chiudi();finita(false);return{fine:true}}
  A.punti+=150+A.piano*25;Suono('vinto');trofeo('piano');if(c.k=='minotauro')trofeo('toro');if(!A.errP)trofeo('pulito');
  if(A.mis?.k=='pulito'&&!A.mis.fatto&&A.errP<=1)avviso(compiuta());
  if(A.pres){const pv=new Set(store.get('presV',[]));pv.add(A.pres);store.set('presV',[...pv]);if(pv.size>=Object.keys(PRES).length)trofeo('presagi')}
  A.piano++;if(A.piano>=9)trofeo('abisso');
  if(A.piano>=A.piani){chiudi();finita(true);return{fine:true}}
  await scegliDono('Scegli un dono',Tondo(c.k));if(t!=turno)return;
  maxT(3+(haFav(2)?3:0));nuovoPiano();occupato=false;entra(true);return{fine:true};
}
async function scegliDono(tit,img=''){
  const L=scelti(Object.keys(BEN).filter(k=>!A.ben.includes(k)&&(A.caccia||k!='ninna'&&k!='occhio')),3,Math.random);if(!L.length){A.drac+=10;avviso('Hai già tutti i doni: +10 dracme');return}
  const r=await scelta(tit,'Vale fino alla fine dell\'avventura.',L.map(k=>[BEN[k][0],BEN[k][1]]),img);if(r<0)return;const k=L[r];A.ben.push(k);if(k=='lungo'){A.max+=5;maxT(6)}if(k=='borsa')A.ogg.push(caso());
}
function finita(v){
  turno++;const a=A,s=stat();gloria(a.punti/10);s.best=Math.max(s.best,a.punti);s.piano=Math.max(s.piano,a.piano+(v?0:1));if(v){s.vinte++;trofeo('fuori');if(a.diff==2)trofeo('incubo');if(a.piani==6)trofeo('sei')}store.set('stat',s);store.set('avv',null);A=null;vistaUI='fine';Suono(v?'vinto':'no');document.body.className='gioca';
  if(store.get('auto',false)&&typeof sample=='function')crea(mix(Object.keys(IN))[0]);
  const ca=a.catena.map(i=>Q.get(i)?.o[0]).filter(Boolean);
  foglio(`${Tondo(v?EROI[a.eroe][0]:'minotauro','grande')}<h2 class="t" tabindex="-1">${v?'Sei fuori dal labirinto':'Il filo si è spezzato'}</h2><p class="num"><b>${a.punti}</b> punti${a.punti>=s.best&&a.punti?', il tuo record':`. Record: ${s.best}`}</p><dl><dt>Piano raggiunto</dt><dd>${a.piano+(v?0:1)}</dd><dt>Risposte giuste</dt><dd>${a.ok} su ${a.ok+a.no}</dd><dt>Favori ottenuti</dt><dd>${a.fav.filter(x=>x>=5).length}</dd></dl><button class="main" data-x="prepara">Gioca ancora</button><button class="alt" data-x="menu">Menu</button>${ca.length?`<h3>Il tuo filo</h3><p class="catena">${ca.map(esc).join(' <i></i> ')}</p>`:''}`,'fine');
}
// ---- barra e comandi dell'avventura
const DIR=['In alto','A destra','In basso','A sinistra'];
function hud(){
  if(!A||vistaUI!='avv')return;const d=A.caccia?distanze(A.m,A.pos)[A.mino]:99,cu=custode();
  $('hud').innerHTML=`<button class="tondino" data-x="menu" aria-label="Menu">${segno('M4 7h16M4 12h16M4 17h16')}</button><div class="filo" role="img" aria-label="Filo: ${A.filo} metri su ${A.max}"><i style="width:${A.filo/A.max*100}%"></i><b>${A.filo} m</b></div><span class="dr">${segno(SEGNI.mercante[1],'#f2c14e')}${A.drac}</span><span class="sg" role="img" aria-label="Sigilli: ${A.sig} su 3">${[0,1,2].map(i=>`<svg viewBox="0 0 24 24"><path d="${SEGNI.sigillo[1]}" fill="${i<A.sig?'#ff2d46':'none'}" stroke="#ff2d46" stroke-width="2"/></svg>`).join('')}</span><p>${!A.caccia?`Piano ${A.piano+1}${A.piani<99?' di '+A.piani:''}. Custode: ${cu.n.replace(/^(La|Le|Il) /,x=>x.toLowerCase())}`:A.sonno?`Piano ${A.piano+1}. Il Minotauro dorme ancora ${pl(A.sonno,'mossa','mosse')}`:`Piano ${A.piano+1}. Il Minotauro è a ${pl(d,'stanza','stanze')}`}</p>`;
  document.body.classList.toggle('allarme',!!A.caccia&&!A.sonno&&d<=2);
  const L=A.m.c[A.pos].p.map((p,k)=>p?[k,vicino(A.m,A.pos,k)]:0).filter(Boolean).sort((x,y)=>(A.m.c[x[1]].s==2)-(A.m.c[y[1]].s==2));
  $('dock').innerHTML=`<div class="porte">${L.map(([k,i])=>{const c=A.m.c[i],f=c.s==2,dm=c.t=='domanda';const t=f?(c.t=='custode'?'Custode':c.t=='mercante'?'Mercante':'Torna qui'):dm?cap(c.via||AREE[c.area]):c.t=='sigillo'?'Sigillo':c.t=='custode'?'La porta':c.t=='tesoro'?'Tesoro':c.t=='mercante'?'Mercante':c.t=='fonte'?'Fonte':c.t=='evento'?'Incontro':NOMEPROVA[c.t];
    const col=f?'#8a6a58':dm?COL[c.area]:SEGNI[c.t][0];return`<button data-x="vai:${i}" class="${f?'gia':''}" style="--c:${col}" aria-label="${DIR[k]}: ${esc(t)}">${segno(['M12 20V4M5 11l7-7 7 7','M4 12h16M13 5l7 7-7 7','M12 4v16M5 13l7 7 7-7','M20 12H4M11 5l-7 7 7 7'][k])}<b>${esc(t)}</b>${f?'':`<span>${dm?AREE[c.area]:c.t=='sigillo'?'Prova a tempo':c.t=='custode'?A.sig+' sigilli su 3':SPECIALI.includes(c.t)?'Prova speciale':c.t=='evento'?'Una scelta da fare':'Nessuna domanda'}</span>`}</button>`}).join('')}</div>
  <div class="borsa">${A.ogg.map((k,i)=>`<button data-x="usa:${k}" title="${OGG[k][1]}" class="${k=='lira'||k=='fiaccola'?'':'poi'}">${segno(OGG[k][2])}<span>${OGG[k][0]}</span></button>`).join('')}${A.fav.map((v,a)=>v>=5?`<em style="--c:${COL[a]}" title="${FAVORI[a]}">${segno(ICO[a])}</em>`:'').join('')}</div>${regole()}`;
  if(!Scena.attiva)mappa2();
}
function regole(){
  let h='';if(A.pres)h+=`<p>${segno(OCCHIO)}<span><b>${PRES[A.pres][0]}.</b> ${PRES[A.pres][1](A)}</span></p>`;
  const s=A.mis;if(s){const persa=s.persa||s.k=='pulito'&&A.errP>1&&!s.fatto,st=s.fatto?'Compiuta!':persa?'Fallita.':IMPRESE[s.k].conta?`${s.c} su ${s.n}.`:s.k=='ricco'?`Ne hai ${A.drac}.`:s.k=='pulito'?`Errori: ${A.errP}.`:'';
    h+=`<p class="${s.fatto?'fatta':persa?'persa':''}">${segno(SEGNI.sigillo[1])}<span><b>${s.chi}:</b> ${IMPRESE[s.k].t(s)}. ${st}</span></p>`}
  return h?`<div class="regole">${h}</div>`:'';
}
function mappa2(){ // mappa semplice, quando il 3D non c'è
  const m=A.m;let h='';m.c.forEach((c,i)=>{if(!c.s)return;const x=i%m.w*40,y=(i/m.w|0)*40;h+=`<g data-x="vai:${i}"><rect x="${x+3}" y="${y+3}" width="34" height="34" rx="4" fill="${c.s==2?'#b4552c':'#3a2230'}"/>${c.p[1]?`<rect x="${x+36}" y="${y+14}" width="8" height="12" fill="#b4552c"/>`:''}${c.p[2]?`<rect x="${x+14}" y="${y+36}" width="12" height="8" fill="#b4552c"/>`:''}${c.s==1&&SEGNI[c.t]?`<path d="${c.t=='domanda'?ICO[c.area??0]:SEGNI[c.t][1]}" transform="translate(${x+10} ${y+10}) scale(.83)" fill="none" stroke="${c.t=='domanda'?COL[c.area??0]:SEGNI[c.t][0]}" stroke-width="2"/>`:''}</g>`});
  const p=i=>[i%m.w*40+20,(i/m.w|0)*40+20];h+=`<polyline points="${A.passi.map(i=>p(i).join()).join(' ')}" fill="none" stroke="#ff1e3c" stroke-width="3"/><circle cx="${p(A.pos)[0]}" cy="${p(A.pos)[1]}" r="9" fill="#ffe9c9"/>${A.caccia?`<circle cx="${p(A.mino)[0]}" cy="${p(A.mino)[1]}" r="9" fill="#ff2a1a"/>`:''}`;
  $('mappa').innerHTML=`<svg viewBox="0 0 ${m.w*40} ${m.h*40}">${h}</svg>`;
}

// ---------------- Festa: da 2 a 6 giocatori sullo stesso telefono
const COLG=['#ff6a7c','#79b2ff','#8fd66a','#f2c14e','#c58cff','#e8e0d0'],NOMI=['Rosso','Blu','Verde','Oro','Viola','Bianco'],FACCE=['arianna','teseo','atalanta','dedalo','sfinge','sirene'];
let festaN=store.get('festaN',2);
const nomiFesta=()=>{const L=store.get('nomi',[]);return NOMI.map((n,i)=>String(L[i]||'').trim().slice(0,14)||n)};
async function duello(giri){
  turno++;const t=turno,N=festaN,nomi=nomiFesta().slice(0,N);vistaUI='duello';document.body.className='gioca duel';$('dock').innerHTML='';
  const G=nomi.map(()=>({k:[0,0,0,0,0,0],m:8,ogg:['forbici','specchio','clessidra','sandali']})),usate=[];let w=0,q=sorteggia(attive().filter(x=>!x.k))[0],n=0;
  const tab=()=>{$('hud').innerHTML=`<button class="tondino" data-x="menu" aria-label="Menu">${segno('M4 7h16M4 12h16M4 17h16')}</button><div class="gara ${N>2?'molti':''}">${G.map((g,i)=>`<div class="${i==w?'ora':''}" style="--pc:${COLG[i]}"><b>${esc(nomi[i])} <small>${g.m} m</small></b><span>${g.k.map((v,a)=>`<i style="--c:${COL[a]};--v:${v/giri}" class="${v>=giri?'pieno':''}">${segno(ICO[a])}</i>`).join('')}</span></div>`).join('')}</div>`};
  if(await scelta(N==2?'Duello':`Festa in ${N}`,`A turno, passandovi il telefono. Vince chi conquista per primo tutte e sei le aree, con ${giri} punti ciascuna. Ognuno ha quattro oggetti, da usare una volta sola.`,[['Cominciamo']],`<div class="vs ${N>2?'molti':''}">${nomi.map((x,i)=>Tondo(FACCE[i])).join('')}</div>`)<0)return;
  for(;;){
    const g=G[w],manca=g.k.map((v,a)=>v<giri?a:-1).filter(a=>a>=0);tab();const b=bivi(q,3,usate,n<4*N/2?[1,2]:[1,3],manca),sp=mix(SPECIALI)[0],sa=mix(manca)[0];
    const r=await scelta(`Tocca a ${esc(nomi[w])}`,q.i&&n?`Si riparte da «${esc(q.o[0])}». Dove vai?`:'Da dove cominci?',[...b.map(([v,j])=>{const x=Q.get(j);return[esc(cap(v||AREE[x.a])),`${AREE[x.a]}, ${Math.min(giri,g.k[x.a])} su ${giri}`,0,ICO[x.a]]}),[NOMEPROVA[sp],`Prova speciale: 2 punti in ${AREE[sa]}`,0,SEGNI[sp][1]]]);if(r<0||t!=turno)return;
    const X=r<3?creaProva('domanda',{q:Q.get(b[r][1])}):creaProva(sp,{area:sa,usate});
    const x=await prova(X,{ogg:g.ogg,bet:true,via:r<3?b[r][0]:'',bets:[['Forse',1,0],['Credo di sì',2,1],['Sicuro',3,3]],premio:i=>`+${i+1} ${i?'punti':'punto'}`});if(!x||t!=turno)return;
    if(x.q){usate.push(x.q.i);q=x.q}n++;const a=r<3?x.q?.a??X.a:sa;conta(x,a);let m='';
    if(x.salta)m='Passa senza punti.';else if(x.ok){const p=r<3?x.bet+1:2,era=g.k[a]>=giri;if(era){g.m=Math.min(12,g.m+p);m=`Area già conquistata: +${p} m di filo.`}else{g.k[a]=Math.min(giri,g.k[a]+p);m=g.k[a]>=giri?`<b>${AREE[a]} conquistata!</b>`:`${AREE[a]}: ${g.k[a]} su ${giri}.`}}
    else{const p=r<3?[0,1,3][x.bet]:1;g.m=Math.max(0,g.m-p);m=p?`−${p} m di filo.`:'Nessun filo perso.';if(!g.m){const z=g.k.lastIndexOf(Math.max(...g.k));g.k[z]=0;g.m=5;m=`<b>Il filo si spezza!</b> Persa l'area ${AREE[z]}.`}}
    tab();const fine=g.k.every(v=>v>=giri);if(!await esito(x,m,fine?'Vittoria':`Passa a ${esc(nomi[(w+1)%N])}`))return;
    if(fine){
      trofeo('duello');if(N==6)trofeo('festa6');Suono('vinto');const cl=G.map((g,i)=>[i,g.k.filter(v=>v>=giri).length,g.k.reduce((s,v)=>s+Math.min(v,giri),0)]).sort((x,y)=>(y[0]==w)-(x[0]==w)||y[1]-x[1]||y[2]-x[2]);
      foglio(`${Tondo(FACCE[w],'grande')}<h2 class="t" tabindex="-1">Vince ${esc(nomi[w])}</h2><p>In ${pl(n,'turno','turni')}.</p><ol class="classifica">${cl.map(([i,a,p])=>`<li style="--pc:${COLG[i]}"><b>${esc(nomi[i])}</b><span>${pl(a,'area','aree')}, ${pl(p,'punto','punti')}</span></li>`).join('')}</ol><button class="main" data-x="duello:${giri}">Rivincita</button><button class="alt" data-x="menu">Menu</button>`,'fine');return}
    w=(w+1)%N;
  }
}
// ---------------- Sfida del giorno: uguale per tutti
const oggi=()=>{const d=new Date;return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,0)}-${String(d.getDate()).padStart(2,0)}`};
const ieri=()=>{const d=new Date;d.setDate(d.getDate()-1);return`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,0)}-${String(d.getDate()).padStart(2,0)}`};
async function giorno(){
  turno++;const t=turno;vistaUI='giorno';document.body.className='gioca solo';$('dock').innerHTML=$('hud').innerHTML='';
  let s=parseInt(impronta('filo'+oggi()),36)%2147483646+1;const R=()=>(s=s*16807%2147483647)/2147483647;
  const sp=new Set(spenti);spenti=new Set(['mie']);const F=['domanda','intruso','piu','ordine','vf','domanda','stima','coppie','parola','indizi'],us=[],X=F.map((f,i)=>{const x=creaProva(f,{d:i<4?[1,2]:[2,3],usate:us,R});if(x.q)us.push(x.q.i);x.L?.forEach(y=>y.q&&us.push(y.q.i));return x});spenti=sp;
  if(await scelta('Sfida del giorno','Dieci prove, le stesse per tutti. Niente oggetti, e un solo tentativo al giorno.',[['Comincia']],Tondo('sfinge','grande'))<0)return;
  let p=0,n=0;const g=[];store.set('giorno',{...store.get('giorno',{}),data:oggi(),ok:0,punti:0});
  for(let i=0;i<10;i++){const t0=performance.now(),tm={domanda:20,intruso:20,vf:38,indizi:0,piu:25}[F[i]]??30,r=await prova(X[i],{titolo:`Prova ${i+1} di 10`,tempo:tm});if(!r||t!=turno)return;conta(r,X[i].a);const b=r.ok?60+Math.max(0,Math.round(40*(1-(performance.now()-t0)/45000))):0;p+=b;if(r.ok)n++;g.push(r.ok);if(!await esito(r,`+${b} punti. Totale ${p}.`))return}
  gloria(p/10);const v=store.get('giorno',{}),serie=v.ult==ieri()?(v.serie||0)+1:1;store.set('giorno',{data:oggi(),ult:oggi(),serie,ok:n,punti:p,g});if(n==10)trofeo('giorno');if(serie>=7)trofeo('sette');Suono('vinto');fineGiorno();
}
function fineGiorno(){const v=store.get('giorno',{});document.body.className='gioca solo';$('dock').innerHTML=$('hud').innerHTML='';foglio(`${Tondo('sfinge','grande')}<h2 class="t" tabindex="-1">${v.ok} su 10</h2><p class="num"><b>${v.punti}</b> punti</p>${v.g?`<div class="punti">${v.g.map(x=>`<i class="${x?'si':'no'}"></i>`).join('')}</div>`:''}<p>${v.serie>1?`Giochi da ${v.serie} giorni di fila. `:''}La prossima sfida arriva a mezzanotte.</p>${v.g?'<button class="main" data-x="vanto">Copia il risultato</button>':''}<button class="alt" data-x="menu">Menu</button>`,'fine')}
// ---------------- Allenamento
async function allena(area,f){
  turno++;const t=turno;vistaUI='allena';document.body.className='gioca solo';$('dock').innerHTML=$('hud').innerHTML='';let s=0,ok=0,n=0;const u=[],k='serie'+area+f;
  for(;;){const X=creaProva(f=='mista'?mix(['domanda','domanda','domanda',...SPECIALI])[0]:f,{area,usate:u,d:ok<6?[1,2]:[1,3]}),r=await prova(X,{titolo:`Serie ${s}`});if(!r||t!=turno)return;n++;if(r.q)u.push(r.q.i);conta(r,X.a);if(r.ok){s++;ok++}else s=0;const b=Math.max(s,store.get(k,0));store.set(k,b);
    $('hud').innerHTML=`<button class="tondino" data-x="menu" aria-label="Menu">${segno('M4 7h16M4 12h16M4 17h16')}</button><p>${ok} giuste su ${n}</p>`;if(!await esito(r,`Serie: ${s}. Migliore: ${b}.`,'Avanti'))return}
}

// ---------------- Menu
const gruppo=(k,L,v,id)=>`<div class="seg" role="group" aria-label="${id}">${L.map((x,i)=>`<button data-x="${k}:${i}" aria-pressed="${i==v}">${x[0]}</button>`).join('')}</div>`;
const VISTE={
  menu(){const g=store.get('giorno',{}),a=store.get('avv',null);return`<div class="menu">${gradoHTML()}${a?`<button class="main grosso" data-x="continua"><b>Continua l'avventura</b><span>Piano ${a.piano+1}, ${a.filo} m di filo</span></button>`:`<button class="main grosso" data-x="prepara"><b>Avventura</b><span>Trova i sigilli, batti i custodi, esci vivo</span></button>`}<div class="tre"><button data-x="vista:duello">${segno('M8 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM16 11a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM2 20c0-4 3-6 6-6s6 2 6 6M14 15c.6-.7 1.4-1 2-1 3 0 6 2 6 6')}<b>Festa</b></button><button data-x="giorno">${segno('M12 3v3M12 18v3M3 12h3M18 12h3M12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z')}<b>Oggi</b>${g.data==oggi()?`<span>${g.ok} su 10</span>`:''}</button><button data-x="vista:allena">${segno('M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 8a4 4 0 1 1 0 8 4 4 0 0 1 0-8z')}<b>Allenati</b></button></div><nav>${a?'<button data-x="prepara">Nuova</button>':''}<button data-x="vista:trofei">Trofei</button><button data-x="vista:archivi">Archivi</button><button data-x="vista:opzioni">Opzioni</button></nav></div>`},
  prepara(){const s=scelte;return`<h2 class="t" tabindex="-1">Chi entra nel labirinto?</h2><div class="eroi" role="group" aria-label="Eroe">${EROI.map((e,i)=>`<button data-x="eroe:${i}" aria-pressed="${i==s.eroe}">${Tondo(e[0])}<b>${e[1]}</b></button>`).join('')}</div><p class="msg">${EROI[s.eroe][2]}.</p>${gruppo('diff',DIFF,s.diff,'Difficoltà')}<p class="sotto">${DIFF[s.diff][1]}</p>${gruppo('lung',LUNG,s.lung,'Durata')}<p class="sotto">${['Circa 25 minuti.','Circa un\'ora. Si salva da sola: puoi smettere e riprendere.','Finché il filo regge.'][s.lung]}</p><button class="main" data-x="parti">Entra</button><button class="link" data-x="menu">Indietro</button>`},
  duello:()=>`<h2 class="t" tabindex="-1">Festa</h2><p>Da 2 a 6 giocatori sullo stesso telefono, passandovelo a turno. Scrivete i vostri nomi, se volete.</p>${gruppo('np',[['2'],['3'],['4'],['5'],['6']],festaN-2,'Giocatori')}<div class="nomi">${NOMI.slice(0,festaN).map((x,i)=>`<input data-n="${i}" style="--pc:${COLG[i]}" maxlength="14" placeholder="${x}" value="${esc(store.get('nomi',[])[i]||'')}" aria-label="Nome del giocatore ${i+1}">`).join('')}</div><div class="scelte"><button data-x="duello:3"><b>Breve</b><span>3 punti per area, circa ${festaN*7} minuti</span></button><button data-x="duello:5"><b>Lungo</b><span>5 punti per area, circa ${festaN*15} minuti</span></button><button data-x="duello:8"><b>Epico</b><span>8 punti per area, una serata</span></button></div><button class="link" data-x="menu">Indietro</button>`,
  allena(){const a=allenaS;return`<h2 class="t" tabindex="-1">Allenamento</h2><p>Senza filo e senza custodi: quante ne infili di seguito?</p><div class="aree" role="group" aria-label="Area"><button data-x="aArea:-1" aria-pressed="${a.area<0}">${segno(SEGNI.sigillo[1])}<b>Tutte</b></button>${AREE.map((n,i)=>`<button data-x="aArea:${i}" aria-pressed="${a.area==i}" style="--c:${COL[i]}">${segno(ICO[i])}<b>${n}</b></button>`).join('')}</div><div class="seg molti" role="group" aria-label="Prova">${['mista','domanda',...SPECIALI].map(f=>`<button data-x="aProva:${f}" aria-pressed="${a.f==f}">${f=='mista'?'Miste':NOMEPROVA[f]}</button>`).join('')}</div><button class="main" data-x="allena">Comincia</button><button class="link" data-x="menu">Indietro</button>`},
  trofei(){const s=stat(),L=store.get('trofei',[]),gl=gloriaTot();return`<h2 class="t" tabindex="-1">${L.length} trofei su ${Object.keys(TROFEI).length}</h2><dl><dt>Grado</dt><dd>${GRADI[grado(gl)][0]}</dd><dt>Punti gloria</dt><dd>${gl}</dd><dt>Imprese compiute</dt><dd>${store.get('imprese',0)}</dd><dt>Risposte giuste</dt><dd>${s.ok} su ${s.ok+s.no}</dd><dt>Avventure finite</dt><dd>${s.vinte} su ${s.avv}</dd><dt>Record di punti</dt><dd>${s.best}</dd></dl><div class="barre">${AREE.map((n,i)=>{const t=s.aok[i]+s.ano[i];return`<p style="--c:${COL[i]}"><span>${n}</span><i><u style="width:${t?s.aok[i]/t*100:0}%"></u></i><b>${t?Math.round(s.aok[i]/t*100)+'%':'–'}</b></p>`}).join('')}</div><ul class="trof">${Object.entries(TROFEI).map(([k,[n,d]])=>`<li class="${L.includes(k)?'':'no'}">${segno(SEGNI.sigillo[1])}<b>${n}</b><span>${d}</span></li>`).join('')}</ul><button class="link" data-x="menu">Indietro</button>`},
  opzioni:()=>`<h2 class="t" tabindex="-1">Opzioni</h2><ul class="arch"><li><button role="switch" aria-checked="${Suono.acceso()}" data-x="suono"><b>Suoni</b><span>Passi e risposte</span><i></i></button></li><li><button role="switch" aria-checked="${store.get('caccia',false)}" data-x="caccia"><b>Il Minotauro ti insegue</b><span>Per chi vuole più tensione. Vale dalla prossima avventura</span><i></i></button></li><li><button role="switch" aria-checked="${!store.get('leggera',false)}" data-x="leggera"><b>Labirinto in 3D</b><span>Spegnilo se il telefono è lento o si scalda</span><i></i></button></li></ul><button class="link" data-x="menu">Indietro</button>`,
  archivi(){const n=store.get('segnalate',[]).length,au=store.get('auto',false);return`<h2 class="t" tabindex="-1">${attive().length} domande</h2><ul class="arch">${ARCH.filter(a=>a.n).map(a=>`<li><button role="switch" aria-checked="${!spenti.has(a.id)}" data-x="accendi:${esc(a.id)}"><b>${esc(a.nome)}</b><span>${a.n}. ${esc(a.nota)}</span><i></i></button></li>`).join('')}</ul><p id="stato" role="status">${esc(stato)}</p><h3>${window.APP?'Archivi nuovi':'Domande nuove da Claude'}</h3>${window.APP?`<p>Quando sei online l'app li scarica da sola. ${esc(novita)}</p>`:sample?`<label for="tema">Su che cosa?</label><input id="tema" maxlength="60" placeholder="Per esempio: i mulini, Torino, le api" ${lavora?'disabled':''}><button class="main" data-x="crea" ${lavora?'disabled':''}>${lavora?'Un momento...':'Crea domande nuove'}</button><ul class="arch"><li><button role="switch" aria-checked="${au}" data-x="auto"><b>Aggiungile da sole</b><span>Un gruppo nuovo alla fine di ogni avventura. Usa il tuo piano Claude.</span><i></i></button></li></ul>`:'<p class="sotto">Disponibile quando apri la pagina dentro Claude, con il tuo account.</p>'}<h3>Carica un archivio</h3><label for="file">Da un file</label><input id="file" type="file" accept=".json,.jsonl,.csv,.tsv,.txt"><label for="incolla">Oppure incolla qui</label><textarea id="incolla" rows="4" placeholder="Domanda | giusta | sbagliata | sbagliata | sbagliata | curiosità"></textarea><button class="alt" data-x="importa">Aggiungi all'archivio</button><p class="sotto">Una domanda per riga, con le parti separate da |, tabulazione o punto e virgola. Vanno bene anche i file di Open Trivia DB, The Trivia API e ITALIC.</p>${n?`<button class="link" data-x="segnalate">Copia le domande segnalate (${n})</button>`:''}<button class="link" data-x="menu">Indietro</button>`}
};
let allenaS={area:-1,f:'mista'};
function mostra(v){vistaUI=v;const m=v=='menu';document.body.className=m?'home':'home altro';$('hud').innerHTML=$('dock').innerHTML=$('mappa').innerHTML='';if(m){chiudi();$('dock').innerHTML=pronto?VISTE.menu():`<p class="carica">${errore?'Non riesco a caricare le domande. Controlla la connessione e riapri la pagina.':'Carico le domande...'}</p>`}else foglio(VISTE[v](),'vista')}
const rifai=()=>{const y=$('foglio').scrollTop;foglio(VISTE[vistaUI](),'vista');$('foglio').scrollTop=y};
const act={
  menu(){turno++;occupato=false;attesa=null;if(A)salva();A=null;Scena.titolo(scelte.eroe);mostra('menu')},
  vista:v=>mostra(v),prepara(){turno++;A=null;Scena.titolo(scelte.eroe);mostra('prepara')},
  np(i){festaN=+i+2;store.set('festaN',festaN);rifai()},
  eroe(i){scelte.eroe=+i;Scena.eroe(+i);rifai()},diff(i){scelte.diff=+i;rifai()},lung(i){scelte.lung=+i;rifai()},parti:()=>iniziaAvv(),
  continua(){turno++;occupato=false;A=store.get('avv',null);if(!A)return mostra('menu');if(!A.caccia){A.mino=-1;A.sonno=0;A.ogg=A.ogg.map(k=>k=='lira'?'fiaccola':k);A.ben=A.ben.map(k=>k=='ninna'||k=='occhio'?'cura':k);A.m.c.forEach(c=>{if(c.merce)c.merce=c.merce.filter(x=>x[0]!='lira')})}A.m.c.forEach(c=>{if(c.q&&!Q.has(c.q)){c.q=mix(attive())[0].i;c.via='';c.area=Q.get(c.q).a}});entra(false)},
  vai:i=>muovi(+i),
  usa(k){if(occupato||!A)return;if(k=='lira'){A.ogg.splice(A.ogg.indexOf(k),1);dormi(6);A.sonno=6;Suono('tesoro');avviso('Il Minotauro si addormenta')}else if(k=='fiaccola'){A.ogg.splice(A.ogg.indexOf(k),1);A.m.c.forEach(c=>c.s=Math.max(c.s,1));Scena.stato();Suono('tesoro')}else return avviso(`${OGG[k][0]}: ${OGG[k][1].toLowerCase()}. Si usa durante una prova.`);hud();salva()},
  duello:g=>duello(+g),giorno:()=>store.get('giorno',{}).data==oggi()?(turno++,fineGiorno()):giorno(),
  vanto(_,b){const v=store.get('giorno',{});copia(`Filo Rosso, sfida del ${oggi().split('-').reverse().join('/')}: ${v.ok} su 10, ${v.punti} punti`,b)},
  aArea(i){allenaS.area=+i;rifai()},aProva(f){allenaS.f=f;rifai()},allena:()=>allena(allenaS.area,allenaS.f),
  suono(){Suono.cambia();rifai()},caccia(){store.set('caccia',!store.get('caccia',false));rifai()},leggera(){store.set('leggera',!store.get('leggera',false));rifai();avviso('Vale dalla prossima apertura')},
  accendi(x){spenti.has(x)?spenti.delete(x):spenti.add(x);stato='';if(attive().length<200){spenti.delete(x);stato='Servono almeno 200 domande accese per giocare.'}store.set('spenti',[...spenti]);indicizza();rifai()},
  async crea(){const t=$('tema').value.trim().slice(0,60)||mix(Object.keys(IN))[0];if(lavora)return;const p=crea(t);rifai();await p;if(vistaUI=='archivi')rifai()},
  auto(){store.set('auto',!store.get('auto',false));rifai()},
  async importa(){const f=$('file').files[0];let t=$('incolla').value;try{if(f)t+='\n'+await f.text();const L=leggi(t.trim()),n=L.length?await conserva(L,f?f.name:'testo incollato'):0;stato=n?(n==1?'Aggiunta una domanda.':`Aggiunte ${n} domande.`):L.length?'Queste domande ci sono già.':'Non ho riconosciuto nessuna domanda. Controlla il formato qui sotto.'}catch{stato='Non riesco a leggere questo file.'}rifai()},
  segnala(i,b){const q=Q.get(i),L=store.get('segnalate',[]);if(!L.includes(i))store.set('segnalate',[...L,i]);db?.collection('segnalate').doc(i).set({domanda:q.q,giusta:q.o[0],curiosita:q.c,archivio:q.p,quando:new Date().toISOString()}).catch(()=>{});b.textContent='Segnalata';b.disabled=true},
  segnalate(_,b){copia('Domande da controllare in Filo Rosso:\n'+store.get('segnalate',[]).filter(i=>Q.has(i)).map(i=>{const q=Q.get(i);return`- ${q.q} (${q.o[0]}) ${q.c}`}).join('\n'),b)}
};
document.addEventListener('click',e=>{const r=e.target.closest('[data-r]');if(r&&!r.disabled){risolvi(r.dataset.r);return}const b=e.target.closest('[data-x]');if(b&&!b.disabled){const[f,...x]=b.dataset.x.split(':');if(f!='vai')Suono('tocco');act[f]?.(x.join(':'),b)}});
document.addEventListener('input',e=>{const n=e.target.dataset?.n;if(n!=null){const L=store.get('nomi',[]);L[+n]=e.target.value;store.set('nomi',L)}});
document.addEventListener('keydown',e=>{const d={ArrowUp:0,ArrowRight:1,ArrowDown:2,ArrowLeft:3}[e.key];if(d!=null&&vistaUI=='avv'&&A&&$('foglio').hidden&&A.m.c[A.pos].p[d]){e.preventDefault();muovi(vicino(A.m,A.pos,d))}});
ridisegna=()=>{if(vistaUI=='menu')mostra('menu');else if(vistaUI=='archivi'&&!lavora&&!$('incolla')?.value&&!$('tema')?.value)rifai()};
async function avvio(d){
  if(store.get('leggera',false)||!Scena.avvia($('scena'),i=>muovi(i)))document.body.dataset.piatto=1;else Scena.titolo(scelte.eroe);
  mostra('menu');await carica();mostra('menu');collega();await resto;scaricaNovita();
  if(d?.A){store.set('avv',d.A);if(d.v=='avv'&&vistaUI=='menu')act.continua()}
}
const hot=window.claude?.hot;hot?.snapshot?.(()=>({A:A||store.get('avv',null),v:vistaUI}));
if(hot?.ready)hot.ready(avvio);else avvio(hot?.data??{});
