// Solo nell'app Android: tasto Indietro e archivi nuovi scaricati da GitHub
window.APP=location.hostname=='appassets.androidplatform.net';
const NOVITA='https://raw.githubusercontent.com/Funes270/filo-rosso/main/novita/';
let novita='';
// restituisce true se il tasto Indietro è stato usato dal gioco, false se l'app si può chiudere
window.indietro=()=>{if(vistaUI=='menu')return false;act.menu();return true};
async function scaricaNovita(){
  if(!window.APP)return;
  // con la rete prende la versione nuova e la conserva, senza rete usa l'ultima conservata
  const C=await caches.open('novita').catch(()=>null);let rete=true;
  const J=async f=>{const u=NOVITA+f;try{const r=await fetch(u,{cache:'no-cache'});if(!r.ok)throw r.status;await C?.put(u,r.clone());return r.json()}catch(e){rete=false;const r=await C?.match(u);if(!r)throw e;return r.json()}};
  try{
    const x=await J('indice.json');let n=0;
    for(const i of x.tolte||[])if(Q.delete(i))n++;
    for(const a of x.archivi||[])try{if(/^[\w-]+\.json$/.test(a.file))n+=aggiungi({id:a.id,nome:a.nome,nota:a.nota,n:0},await J(a.file))}catch{}
    if(n)indicizza();
    const k=(x.archivi||[]).length;novita=rete?k?`Archivi nuovi scaricati: ${k}.`:'Non ci sono ancora archivi nuovi.':'Sei offline: uso gli ultimi archivi scaricati.';
  }catch{novita='Sei offline: gli archivi nuovi arriveranno quando c\'è rete.'}
  ridisegna();
}
