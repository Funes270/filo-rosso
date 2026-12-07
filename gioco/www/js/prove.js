// Le prove: domanda, vero o falso, coppie, ordine, intruso, parola nascosta, indizi
const NOMEPROVA={domanda:'Domanda',vf:'Vero o falso',coppie:'Abbina',ordine:'Metti in ordine',intruso:"Trova l'intruso",parola:'Parola nascosta',indizi:'Chi sono?'};
const SPECIALI=['vf','coppie','ordine','intruso','parola','indizi'];
const BET=[['Forse',1,0],['Credo di sì',2,1],['Sicuro',4,3]]; // nome, dracme, metri persi
const OGG={forbici:['Forbici','Toglie due risposte sbagliate','M6 18a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM18 18a3 3 0 1 1 0-6 3 3 0 0 1 0 6zM8 13 17 3M16 13 7 3'],specchio:['Specchio','Il prossimo errore non conta','M12 2a7 8 0 1 1 0 16 7 8 0 0 1 0-16zM12 18v4M8 8l4-3'],clessidra:['Clessidra','Cambia domanda, o dà 15 secondi',ICO[0]],sandali:['Sandali','Passi senza rispondere','M4 18h14c3 0 3-4 0-5L10 8 4 12zM10 8c4-6 8-5 12-5-2 4-5 6-9 7'],lira:['Lira','Addormenta il Minotauro per 6 mosse','M6 3c-4 8 0 16 6 16S22 11 18 3M6 7h12M9 7v10M12 7v12M15 7v10'],fiaccola:['Fiaccola','Illumina tutto il piano','M10 12h4l-1 10h-2zM12 2c5 4 4 10 0 10S7 6 12 2z']};
const scelti=(L,n,R)=>{L=[...L];const o=[];while(o.length<n&&L.length)o.push(L.splice(R()*L.length|0,1)[0]);return o};
const mescola=(L,R)=>scelti(L,L.length,R);
const segno=(d,c='currentColor')=>`<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${d}" fill="none" stroke="${c}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
const bandiera=q=>esc(q).replace(/[\u{1F1E6}-\u{1F1FF}]{2}/u,'<span class="flag">$&</span>');
const anno=(v,u)=>u?`${Math.abs(v).toLocaleString('it-IT')}${u}`:v<0?`${Math.abs(v).toLocaleString('it-IT',{useGrouping:Math.abs(v)>9999})} a.C.`:''+v;

// ---- preparazione
const tutteQ=()=>attive();
function creaProva(f,{area=-1,d=[1,3],usate=[],R=Math.random,q}={}){
  const va=x=>area<0||x.a==area,giusta=x=>va(x)&&x.d>=d[0]&&x.d<=d[1]&&!usate.includes(x.i);
  const pesca=(g,n=1)=>{let L=tutteQ().filter(x=>giusta(x)&&g(x));if(L.length<n*3)L=tutteQ().filter(x=>va(x)&&g(x)&&!usate.includes(x.i));if(L.length<n)L=tutteQ().filter(g);return sorteggia(L,x=>x,R).slice(0,n)};
  const uno=L=>{const V=L.filter(va);return(V.length?V:L)[R()*(V.length||L.length)|0]};
  if(f=='domanda'||!PROVE.ordini.length&&f!='vf'&&f!='parola'){const x=q||pesca(()=>true)[0];return{f:'domanda',a:x.a,q:x,ord:mescola([0,1,2,3],R)}}
  if(f=='vf')return{f,a:area,L:pesca(x=>!/proverbio/.test(x.q),6).map(x=>{const v=R()<.5;return{q:x,v,r:x.o[v?0:1+(R()*3|0)]}})};
  if(f=='coppie'){const g=uno(PROVE.coppie),p=[];for(const x of mescola(g.p,R))if(p.length<5&&!p.some(y=>y[1]==x[1]||y[0]==x[0]))p.push(x);return{f,a:g.a,t:g.t,p,dx:mescola([0,1,2,3,4],R)}}
  if(f=='ordine'){const g=uno(PROVE.ordini),p=[],lon=(a,b)=>g.u||Math.abs(a)<300?Math.abs(a-b)>.08*Math.max(Math.abs(a),Math.abs(b))||/latitudine/.test(g.u)&&Math.abs(a-b)>.6:Math.abs(a-b)>=6;for(const x of mescola(g.v,R))if(p.length<5&&p.every(y=>lon(x[1],y[1])))p.push(x);return{f,a:g.a,t:g.t,u:g.u,p,s:[...p].sort((x,y)=>x[1]-y[1])}}
  if(f=='intruso'){const g=uno(PROVE.intrusi),x=scelti(g.n,1,R)[0];return{f,a:g.a,t:`Tutti tranne uno ${g.f}. Chi è l'intruso?`,o:mescola([x,...scelti(g.v,Math.min(5,g.v.length),R)],R),x}}
  if(f=='parola'){const x=pesca(x=>/^[A-Za-zÀ-ù]{4,9}$/.test(x.o[0])&&!/lettera/.test(x.q))[0],w=norm(x.o[0]).toUpperCase(),ex=scelti([...'AEIORSTLNCMP'],w.length<7?3:2,R);return{f,a:x.a,q:x,w,l:mescola([...w,...ex],R)}}
  const g=uno(PROVE.indizi),al=PROVE.indizi.filter(y=>y.r!=g.r),st=mescola(al.filter(y=>y.f==g.f),R),gr=f=>/uomo|donna|mito/.test(f)?1:/animale|pianta|cielo|elemento/.test(f)?2:f=='luogo'?3:4,alt=[...new Set([...st,...mescola(al.filter(y=>gr(y.f)==gr(g.f)),R),...mescola(al,R)])].slice(0,5);return{f:'indizi',a:g.a,r:g.r,i:g.i,o:mescola([g.r,...alt.map(y=>y.r)],R)};
}

// ---- foglio e attese
let attesa=null,orologio=null,turno=0;
const tocco=()=>new Promise(r=>attesa=r);
const risolvi=v=>{const a=attesa;attesa=null;a?.(v)};
function foglio(h,c=''){const f=$('foglio');f.className=c;$('f').innerHTML=h;f.hidden=false;f.scrollTop=0;document.body.classList.add('aperto');Scena.foglio(1);$('f').querySelector('[tabindex]')?.focus({preventScroll:true})}
function chiudi(){$('foglio').hidden=true;document.body.classList.remove('aperto');Scena.foglio(0);ferma()}
function ferma(){clearInterval(orologio);orologio=null}
function via(sec){ferma();let t=sec,ult=performance.now();const b=$('tempo');const su=()=>{const n=performance.now();if(!document.hidden)t-=(n-ult)/1000;ult=n;const e=$('tempo');if(e){e.style.setProperty('--t',Math.max(0,Math.min(1,t/sec)));e.classList.toggle('poco',t<6)}if(t<6&&t>0&&Math.ceil(t)!=su.s){su.s=Math.ceil(t);Suono('tic')}if(t<=0){ferma();risolvi('tempo')}};orologio=setInterval(su,100);su();return{piu:x=>{t+=x;sec=Math.max(sec,t)}}}
const barra=s=>s?'<div id="tempo" role="timer" aria-label="Tempo"></div>':'';
const testa=(X,o,t='')=>`<div class="capo" style="--c:${X.a>=0?COL[X.a]:'#f2c14e'}">${segno(X.f=='domanda'&&X.a>=0?ICO[X.a]:SEGNI[X.f][1])}<span>${esc(o.titolo||NOMEPROVA[X.f])}${X.a>=0?`, ${AREE[X.a]}`:''}${t}</span></div>${barra(o.tempo)}`;
const borsa=(o,si)=>{const L=(o.ogg||[]).filter((x,i,a)=>si.includes(x)&&a.indexOf(x)==i);return L.length?`<div class="borsa">${L.map(k=>`<button data-r="g:${k}" title="${OGG[k][1]}">${segno(OGG[k][2])}<span>${OGG[k][0]}</span></button>`).join('')}</div>`:''};
const consuma=(o,k)=>{o.ogg.splice(o.ogg.indexOf(k),1);Suono('tesoro')};

// ---- svolgimento. Restituisce {ok,bet,voto,q,giusta,curio,salta}
async function prova(X,o={}){
  const t=turno,vivo=()=>t==turno;let scudo=false,tm=null;
  const oggetto=k=>{consuma(o,k);if(k=='specchio'){scudo=true;return'Specchio pronto: il prossimo errore non conta.'}if(k=='clessidra'&&tm){tm.piu(15);return'Quindici secondi in più.'}return''};
  const nota=s=>{const e=$('nota');if(e)e.textContent=s};
  if(X.f=='domanda'){
    let q=X.q,tolte=[],bet=o.bet?-1:1,msg='';vista(q.i);
    const h=()=>testa({...X,a:q.a},o,o.via?`<small>${esc(cap(o.via))}</small>`:'')+`<h2 class="q" tabindex="-1">${bandiera(q.q)}</h2>`;
    if(o.bet){
      for(;;){
        const b=o.bets||BET;foglio(h()+`<p class="sotto">Quanto sei sicuro di saperla?</p><div class="bets">${b.map(([n,su,giu],i)=>`<button data-r="${i}"><b>${n}</b><span>${o.premio?o.premio(i):'+'+su+(su==1?' dracma':' dracme')}</span><span>${giu?`−${giu} m se sbagli`:'non perdi filo'}</span></button>`).join('')}</div>${borsa(o,['clessidra','sandali'].filter(k=>k!='sandali'||!o.boss))}`,'prova');
        const r=await tocco();if(!vivo())return;
        if(r=='g:sandali'){consuma(o,'sandali');return{salta:true,ok:true,q,bet:0}}
        if(r=='g:clessidra'){consuma(o,'clessidra');X=creaProva('domanda',{area:q.a,usate:[q.i],d:[1,2]});q=X.q;vista(q.i);continue}
        bet=+r;break;
      }
    }
    foglio(h()+`<div class="opts">${X.ord.map(i=>`<button data-r="o:${i}">${esc(q.o[i])}</button>`).join('')}</div><p id="nota" class="sotto" role="status"></p>${borsa(o,['forbici','specchio',...(o.tempo?['clessidra']:[])])}`,'prova');
    if(o.tempo)tm=via(o.tempo);
    for(;;){
      const r=await tocco();if(!vivo())return;
      if(r.startsWith('g:')){const k=r.slice(2);nota(oggetto(k));if(k=='forbici'){tolte=scelti([1,2,3],2,Math.random);for(const i of tolte){const b=document.querySelector(`[data-r="o:${i}"]`);if(b){b.disabled=true}}}document.querySelector(`[data-r="${r}"]`)?.remove();continue}
      const c=r=='tempo'?-1:+r.slice(2),b=document.querySelector(`[data-r="${r}"]`);
      if(c!=0&&scudo&&c>0){scudo=false;b.disabled=true;nota('Lo specchio ha assorbito l\'errore. Riprova.');Suono('no');continue}
      ferma();b?.classList.add(c==0?'si':'no');document.querySelector('[data-r="o:0"]')?.classList.add('si');
      await pausa(c==0?420:750);if(!vivo())return;
      return{ok:c==0,bet,voto:bet+1,q,giusta:q.o[0],curio:q.c,tempo:c<0};
    }
  }
  if(X.f=='vf'){
    let n=0;const tot=X.L.length,serve=o.serve||tot-1;o={...o,tempo:(o.tempo||38)+(o.extra||0)};let i=0;
    foglio(testa(X,{...o,tempo:0})+`<h2 class="q" tabindex="-1">${tot} affermazioni, ${o.tempo} secondi</h2><p>Te ne servono ${serve} giuste. Per ognuna devi dire se la risposta proposta è quella vera.</p><button class="main" data-r="via">Via</button>${borsa(o,['sandali'])}`,'prova');
    let r=await tocco();if(!vivo())return;if(r=='g:sandali'){consuma(o,'sandali');return{salta:true,ok:true}}
    foglio(testa(X,o,`<small id="conta"></small>`)+`<h2 class="q" id="vq" tabindex="-1"></h2><p class="prop" id="vr"></p><div class="two"><button class="vero" data-r="1">Vero</button><button class="falso" data-r="0">Falso</button></div><div class="punti">${X.L.map(()=>'<i></i>').join('')}</div>${borsa(o,['clessidra'])}`,'prova');tm=via(o.tempo);
    const fatti=document.querySelectorAll('.punti i'),err=[];
    while(i<tot){
      const s=X.L[i];vista(s.q.i);$('vq').innerHTML=bandiera(s.q.q);$('vr').textContent=s.r;$('conta').textContent=`${i+1} di ${tot}`;
      r=await tocco();if(!vivo())return;if(r=='tempo')break;if(r=='g:clessidra'){oggetto('clessidra');document.querySelector('[data-r="g:clessidra"]')?.remove();continue}
      const ok=!!+r==s.v;if(ok)n++;else err.push(s);fatti[i].className=ok?'si':'no';Suono(ok?'tocco':'no');i++;
    }
    ferma();return{ok:n>=serve,voto:n==tot?3:2,pieno:n==tot,giusta:`${n} giuste su ${tot}`,curio:err.slice(0,3).map(s=>`${s.q.q} ${s.q.o[0]}.`).join(' ')};
  }
  if(X.f=='coppie'){
    let sx=-1,fatte=0,err=0;const n=X.p.length;
    foglio(testa(X,o)+`<h2 class="q" tabindex="-1">${esc(X.t)}</h2><p id="nota" class="sotto" role="status">Tocca a sinistra, poi a destra. Puoi sbagliare una volta.</p><div class="coppie"><div>${X.p.map((p,i)=>`<button data-r="s${i}">${esc(p[0])}</button>`).join('')}</div><div>${X.dx.filter(i=>i<n).map(i=>`<button data-r="d${i}">${esc(X.p[i][1])}</button>`).join('')}</div></div>${borsa(o,['specchio','sandali',...(o.tempo?['clessidra']:[])])}`,'prova');if(o.tempo)tm=via(o.tempo+20);
    while(fatte<n&&err<2){
      const r=await tocco();if(!vivo())return;if(r=='tempo'){err=2;break}
      if(r=='g:sandali'){consuma(o,'sandali');ferma();return{salta:true,ok:true}}if(r.startsWith('g:')){nota(oggetto(r.slice(2)));document.querySelector(`[data-r="${r}"]`)?.remove();continue}
      const b=document.querySelector(`[data-r="${r}"]`),i=+r.slice(1);
      if(r[0]=='s'){document.querySelector('.coppie .su')?.classList.remove('su');sx=i;b.classList.add('su');Suono('tocco');continue}
      if(sx<0){nota('Prima tocca una voce a sinistra.');continue}
      const a=document.querySelector(`[data-r="s${sx}"]`);
      if(sx==i){fatte++;for(const e of[a,b]){e.disabled=true;e.className='si'}Suono('tesoro');sx=-1}
      else if(scudo){scudo=false;nota('Lo specchio ha assorbito l\'errore.')}
      else{err++;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),500);nota(err<2?'No. Ancora uno e la prova è persa.':'');Suono('no')}
    }
    ferma();return{ok:err<2,voto:err?2:3,pieno:!err,giusta:X.t,curio:X.p.map(p=>`${p[0]}: ${p[1]}`).join('. ')+'.'};
  }
  if(X.f=='ordine'){
    let k=0,err=0;const n=X.p.length;
    foglio(testa(X,o)+`<h2 class="q" tabindex="-1">${esc(X.t)}</h2><p id="nota" class="sotto" role="status">Tocca le voci nell'ordine giusto. Puoi sbagliare una volta.</p><div class="opts">${X.p.map((p,i)=>`<button data-r="p${i}"><em></em><span>${esc(p[0])}</span><small></small></button>`).join('')}</div>${borsa(o,['specchio','sandali'])}`,'prova ord');if(o.tempo)tm=via(o.tempo+20);
    while(k<n&&err<2){
      const r=await tocco();if(!vivo())return;if(r=='tempo'){err=2;break}
      if(r=='g:sandali'){consuma(o,'sandali');ferma();return{salta:true,ok:true}}if(r.startsWith('g:')){nota(oggetto(r.slice(2)));document.querySelector(`[data-r="${r}"]`)?.remove();continue}
      const p=X.p[+r.slice(1)],b=document.querySelector(`[data-r="${r}"]`);
      if(p==X.s[k]){k++;b.disabled=true;b.className='si';b.querySelector('em').textContent=k;b.querySelector('small').textContent=/lontano/.test(X.t)&&!X.u?'':anno(p[1],X.u);Suono('tocco')}
      else if(scudo){scudo=false;nota('Lo specchio ha assorbito l\'errore.')}
      else{err++;b.classList.add('no');setTimeout(()=>b.classList.remove('no'),500);nota('No, prima ce n\'è un altro.');Suono('no')}
    }
    ferma();return{ok:err<2,voto:err?2:3,pieno:!err,giusta:X.s.map(p=>p[0]).join(', '),curio:''};
  }
  if(X.f=='intruso'){
    foglio(testa(X,o)+`<h2 class="q" tabindex="-1">${esc(X.t)}</h2><p id="nota" class="sotto" role="status"></p><div class="opts due">${X.o.map((v,i)=>`<button data-r="i${i}">${esc(v)}</button>`).join('')}</div>${borsa(o,['forbici','specchio','sandali'])}`,'prova');if(o.tempo)tm=via(o.tempo);
    for(;;){
      const r=await tocco();if(!vivo())return;
      if(r=='g:sandali'){consuma(o,'sandali');ferma();return{salta:true,ok:true}}
      if(r.startsWith('g:')){nota(oggetto(r.slice(2)));if(r=='g:forbici')scelti(X.o.map((v,i)=>i).filter(i=>X.o[i]!=X.x),2,Math.random).forEach(i=>document.querySelector(`[data-r="i${i}"]`).disabled=true);document.querySelector(`[data-r="${r}"]`)?.remove();continue}
      const ok=r!='tempo'&&X.o[+r.slice(1)]==X.x,b=document.querySelector(`[data-r="${r}"]`);
      if(!ok&&scudo&&b){scudo=false;b.disabled=true;nota('Lo specchio ha assorbito l\'errore. Riprova.');continue}
      ferma();b?.classList.add(ok?'si':'no');document.querySelector(`[data-r="i${X.o.indexOf(X.x)}"]`).classList.add('si');await pausa(ok?420:800);if(!vivo())return;
      return{ok,voto:2,giusta:X.x,curio:''};
    }
  }
  if(X.f=='parola'){
    let s=[],err=0;vista(X.q.i);
    foglio(testa(X,o)+`<h2 class="q" tabindex="-1">${bandiera(X.q.q)}</h2><div class="slot">${[...X.w].map(()=>'<i></i>').join('')}</div><p id="nota" class="sotto" role="status">Componi la risposta. Hai due tentativi.</p><div class="lett">${X.l.map((c,i)=>`<button data-r="l${i}">${c}</button>`).join('')}</div><div class="two"><button class="alt" data-r="canc">Cancella</button><button class="alt" data-r="resa">Non la so</button></div>${borsa(o,['sandali'])}`,'prova');if(o.tempo)tm=via(o.tempo+20);
    const mostra=()=>document.querySelectorAll('.slot i').forEach((e,i)=>e.textContent=s[i]!=null?X.l[s[i]]:'');
    for(;;){
      const r=await tocco();if(!vivo())return;
      if(r=='g:sandali'){consuma(o,'sandali');ferma();return{salta:true,ok:true}}
      if(r=='canc'){const i=s.pop();if(i!=null)document.querySelector(`[data-r="l${i}"]`).disabled=false;mostra();continue}
      let ok=false;
      if(r[0]=='l'){s.push(+r.slice(1));document.querySelector(`[data-r="${r}"]`).disabled=true;Suono('tocco');mostra();if(s.length<X.w.length)continue;
        ok=s.map(i=>X.l[i]).join('')==X.w;if(!ok&&++err<2){Suono('no');nota('Non è questa. Ultimo tentativo.');await pausa(500);s.forEach(i=>document.querySelector(`[data-r="l${i}"]`).disabled=false);s=[];mostra();continue}}
      ferma();document.querySelector('.slot').classList.add(ok?'si':'no');await pausa(500);if(!vivo())return;return{ok,voto:err?2:3,q:X.q,giusta:X.q.o[0],curio:X.q.c};
    }
  }
  // indizi
  let n=1;
  for(;;){
    foglio(testa(X,{...o,tempo:0})+`<h2 class="q" tabindex="-1">${esc(X.i[n-1])}</h2>${n>1?`<ul class="ind">${X.i.slice(0,n-1).map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}<p class="sotto">${n<4?`Indizio ${n} di 4. Prima indovini, più guadagni.`:'Ultimo indizio.'}</p><div class="opts due">${X.o.map((v,i)=>`<button data-r="i${i}">${esc(v)}</button>`).join('')}</div>${n<4?'<button class="alt" data-r="piu">Un altro indizio</button>':''}${borsa(o,['sandali'])}`,'prova');
    const r=await tocco();if(!vivo())return;
    if(r=='piu'){n++;continue}if(r=='g:sandali'){consuma(o,'sandali');return{salta:true,ok:true}}
    const ok=X.o[+r.slice(1)]==X.r;document.querySelector(`[data-r="${r}"]`).classList.add(ok?'si':'no');document.querySelector(`[data-r="i${X.o.indexOf(X.r)}"]`).classList.add('si');await pausa(ok?420:800);if(!vivo())return;
    return{ok,voto:n==1?4:n==2?3:n==3?2:1,primo:ok&&n==1,giusta:X.r,curio:X.i.join('. ')+'.'};
  }
}
const pausa=ms=>new Promise(r=>setTimeout(r,ms));
async function esito(r,msg,b='Continua'){
  const t=turno;Suono(r.ok?'ok':'no');if(!r.ok)Scena.scossa(.35);Scena.lampo(r.ok?'#ffe08a':'#ff2a1a');
  if(!r.ok)try{navigator.vibrate?.(120)}catch{}
  foglio(`<div class="esito ${r.ok?'si':'no'}" tabindex="-1" role="status"><b>${r.salta?'Passi oltre':r.ok?'Giusto!':r.tempo?'Tempo scaduto':'Sbagliato'}</b>${r.giusta?`<strong>${esc(r.giusta)}</strong>`:''}${r.curio?`<p>${esc(r.curio)}</p>`:''}</div>${msg?`<p class="msg">${msg}</p>`:''}<button class="main" data-r="ok">${b}</button>${r.q&&!r.salta?`<button class="link" data-x="segnala:${r.q.i}">Segnala un errore</button>`:''}`,'fine');
  await tocco();return t==turno;
}
// finestra con una scelta. opz: [testo, sotto, disattivata]
async function scelta(tit,txt,opz,img=''){
  const t=turno;foglio(`${img}<h2 class="t" tabindex="-1">${tit}</h2>${txt?`<p>${txt}</p>`:''}<div class="scelte">${opz.map(([a,s,no,ic],i)=>`<button data-r="${i}" ${no?'disabled':''}>${ic?segno(ic):''}<b>${a}</b>${s?`<span>${s}</span>`:''}</button>`).join('')}</div>`,'scelta');
  const r=await tocco();return t==turno?+r:-1;
}
