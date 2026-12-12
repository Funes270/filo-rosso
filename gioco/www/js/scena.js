// Il labirinto in 3D. Tutto è costruito con forme semplici: nessuna immagine da caricare.
const COL=['#b0468c','#dd9a2e','#86a83c','#3f8fe0','#e8502f','#1fb0a0'];
// icone in un quadrato 24x24
const ICO=['M6 3h12M6 21h12M7 3c0 5 10 13 10 18M17 3c0 5-10 13-10 18','M2 19h20L15 7l-4 6-3-3z','M5 19C4 9 10 4 20 4c0 10-5 16-13 13M5 21c1-6 5-10 10-12','M9 21h6M9.5 18c0-3-4-4.5-4-9a6.5 6.5 0 0 1 13 0c0 4.500-4 6-4 9z','M9 18V5l10-2v12M9 18a3 3 0 1 1-6 0 3 3 0 0 1 6 0zM19 15a3 3 0 1 1-6 0 3 3 0 0 1 6 0z','M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21v-8M17 13c-3 0-3-10 0-10s3 10 0 10z'];
const SEGNI={
  domanda:['#8a6a58','M9 9a3 3 0 1 1 4 3c-1 .5-1 1-1 2.500M12 18v.5'],
  vf:['#f2c14e','M13 2 5 13h6l-1 9 9-12h-6z'],coppie:['#3f8fe0','M9 7H7a5 5 0 0 0 0 10h2M15 7h2a5 5 0 0 1 0 10h-2M8 12h8'],ordine:['#dd9a2e','M4 20v-4M10 20v-8M16 20V8M22 20V4'],
  piu:['#ff7a52','M8 20V4M4 8l4-4 4 4M16 4v16M12 16l4 4 4-4'],stima:['#c58cff','M3 18a9 9 0 0 1 18 0M12 18l5-7M3 18h18'],raffica:['#ff5a8a','M3 6l5 6-5 6M10 6l5 6-5 6M17 6l5 6-5 6'],
  intruso:['#b0468c','M3 12s3.500-6 9-6 9 6 9 6-3.500 6-9 6-9-6-9-6zM12 10v4'],parola:['#86a83c','M4 19 10 5h1l6 14M6.500 14h8'],indizi:['#1fb0a0','M10 4a6 6 0 1 1 0 12 6 6 0 0 1 0-12zM15 15l6 6'],
  sigillo:['#ff2d46','M12 2l3 6 7 1-5 5 1 7-6-3-6 3 1-7-5-5 7-1z'],tesoro:['#f2c14e','M8 3h8M9 3v4c-5 3-5 9 0 13h6c5-4 5-10 0-13V3M6 8c-3 0-3 4 0 5M18 8c3 0 3 4 0 5'],
  mercante:['#f2c14e','M12 3a9 9 0 1 1 0 18 9 9 0 0 1 0-18zM12 8l4.500 7.500h-9z'],fonte:['#47c7e8','M12 3c4 6 6 8 6 11a6 6 0 0 1-12 0c0-3 2-5 6-11z'],evento:['#e8d5b0','M12 3v10M12 17v3'],custode:['#ff2d46','M4 4c0 5 3 6 4 6M20 4c0 5-3 6-4 6M8 10c-2 6 1 10 4 11 3-1 6-5 4-11-2-2-6-2-8 0zM10 13v1M14 13v1']};
const Scena=(()=>{
  const L=4;let T,ren,sc,cam,cv,ok=false,tempo=0,ultimo=0,lento=0,foglio=0,fo=0,largo=false;
  let mondo,eroe,mostro,torcia,luceM,filoG,filoPunti=[],capo,celle=[],M=null,tocca=null,modo='',scuote=0,guarda,guardaA,dist=1,distA=1,polvere,anime=[],ICONE={};
  const rid=()=>matchMedia('(prefers-reduced-motion:reduce)').matches;
  const pos=(i,y=0)=>{const x=i%M.w,z=i/M.w|0;return new T.Vector3((x-(M.w-1)/2)*L,y,(z-(M.h-1)/2)*L)};
  const tela=(w,h,f)=>{const c=document.createElement('canvas');c.width=w;c.height=h;f(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.encoding=T.sRGBEncoding;return t};
  let mat={};
  function materiali(){
    const s=(()=>{let a=9;return()=>(a=a*16807%2147483647)/2147483647})();
    const pav=tela(256,256,(g,w)=>{g.fillStyle='#b4552c';g.fillRect(0,0,w,w);for(let y=0;y<4;y++)for(let x=0;x<4;x++){const v=s();g.fillStyle=(x+y)%2?`rgba(40,14,10,${.5+v*.14})`:`rgba(245,150,80,${.1+v*.16})`;g.fillRect(x*64+2,y*64+2,60,60)}for(let i=0;i<900;i++){g.fillStyle=`rgba(${s()>.5?'0,0,0':'255,210,160'},${s()*.1})`;g.fillRect(s()*w,s()*w,1+s()*3,1+s()*3)}});
    const muro=tela(512,128,(g,w,h)=>{g.fillStyle='#ecd3a6';g.fillRect(0,0,w,h);for(let i=0;i<700;i++){g.fillStyle=`rgba(${s()>.5?'120,70,40':'255,250,230'},${s()*.13})`;g.fillRect(s()*w,s()*h,2+s()*8,1+s()*4)}
      g.fillStyle='#a51f20';g.fillRect(0,86,w,42);g.fillStyle='#1b0d0b';g.fillRect(0,80,w,6);g.fillRect(0,14,w,5);g.fillRect(0,54,w,5);g.strokeStyle='#1b0d0b';g.lineWidth=5;for(let x=0;x<w;x+=32){g.beginPath();g.moveTo(x,50);g.lineTo(x,24);g.lineTo(x+25,24);g.lineTo(x+25,43);g.lineTo(x+10,43);g.lineTo(x+10,34);g.lineTo(x+17,34);g.stroke()}});
    const f=(o,c)=>new T.MeshStandardMaterial({roughness:.88,metalness:0,color:c,...o});
    mat={pav:f({map:pav},0xffffff),pavB:f({map:pav},0x8a7088),muro:f({map:muro},0xffffff),muroB:f({map:muro},0x8c7690),pez:f({vertexColors:true},0xffffff),pezB:f({vertexColors:true},0x8c7088)};
    mat.luce=tela(64,64,g=>{const r=g.createRadialGradient(32,32,0,32,32,32);r.addColorStop(0,'rgba(255,255,255,1)');r.addColorStop(.25,'rgba(255,255,255,.55)');r.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=r;g.fillRect(0,0,64,64)});
  }
  // unisce più forme in una sola, per disegnare in fretta anche sui telefoni
  function unisci(P){
    const p=[],n=[],u=[],c=[],k=new T.Color;
    for(const[g0,x,y,z,col,ry=0]of P){const g=g0.index?g0.toNonIndexed():g0.clone();if(ry)g.rotateY(ry);g.translate(x,y,z);p.push(...g.attributes.position.array);n.push(...g.attributes.normal.array);u.push(...g.attributes.uv.array);k.set(col||'#fff').convertSRGBToLinear();for(let i=0;i<g.attributes.position.count;i++)c.push(k.r,k.g,k.b)}
    const b=new T.BufferGeometry;for(const[a,v,s]of[['position',p,3],['normal',n,3],['uv',u,2],['color',c,3]])b.setAttribute(a,new T.Float32BufferAttribute(v,s));return b;
  }
  const scat=(x,y,z)=>{const g=new T.BoxGeometry(x,y,z);const u=g.attributes.uv,n=g.attributes.normal;for(let i=0;i<u.count;i++){const l=Math.abs(n.getX(i))>.5?z:x;u.setX(i,u.getX(i)*l/4);if(Math.abs(n.getY(i))>.5){u.setXY(i,.5,.98)}}return g};
  const H=1.150;
  function stanza(c){
    const G=new T.Group,muri=[],pez=[],b=L/2-.14;
    const pav=new T.Mesh(new T.BoxGeometry(L,.3,L),mat.pavB);pav.position.y=-.15;pav.receiveShadow=true;G.add(pav);
    const col=(x,z)=>pez.push([new T.CylinderGeometry(.15,.1,1.02,10),x,.51,z,'#c4262a'],[new T.CylinderGeometry(.19,.15,.1,10),x,1.06,z,'#17100f'],[new T.BoxGeometry(.36,.06,.36),x,1.14,z,'#e9b04a']);
    [[0,-b,0],[b,0,1],[0,b,0],[-b,0,1]].forEach(([x,z,v],d)=>{
      if(!c.p[d])muri.push([v?scat(.28,H,L):scat(L,H,.28),x,H/2,z]);
      else for(const s of[-1,1]){const o=s*(L/2-.6);muri.push([v?scat(.28,H,1.2):scat(1.2,H,.28),v?x:o,H/2,v?o:z]);const k=s*.9;col(v?x:k,v?k:z)}
    });
    const mu=new T.Mesh(unisci(muri),mat.muroB);mu.castShadow=mu.receiveShadow=true;G.add(mu);
    // un braciere in un angolo
    pez.push([new T.CylinderGeometry(.2,.1,.22,8),-1.45,.62,-1.45,'#3a241a'],[new T.CylinderGeometry(.04,.12,.55,6),-1.45,.27,-1.45,'#3a241a']);
    if(c.t=='fonte')pez.push([new T.CylinderGeometry(.8,.9,.3,16),0,.15,0,'#e9d2a8'],[new T.CylinderGeometry(.68,.68,.04,16),0,.3,0,'#1f9fd0']);
    if(c.t=='mercante')pez.push([new T.BoxGeometry(1.5,.5,.6),0,.25,-.9,'#7a4526'],[new T.ConeGeometry(1.1,.5,4),0,1.6,-.9,'#d2402c',Math.PI/4],[new T.CylinderGeometry(.04,.04,1.4,5),0,.7,-.9,'#3a241a']);
    if(c.t=='tesoro'||c.t=='evento')pez.push([new T.SphereGeometry(.34,10,8),1.1,.4,-1.1,'#d8662f'],[new T.CylinderGeometry(.12,.22,.4,8),1.1,.85,-1.1,'#1b0d0b'],[new T.CylinderGeometry(.2,.14,.1,8),1.1,1.07,-1.1,'#d8662f']);
    if(c.t=='sigillo'||c.t=='custode')pez.push([new T.CylinderGeometry(.5,.62,.5,6),0,.25,0,'#2a1512'],[new T.CylinderGeometry(.55,.5,.1,6),0,.55,0,'#f2c14e']);
    if(c.t=='custode')for(const s of[-1,1])pez.push([new T.ConeGeometry(.2,1.2,8),s*1.1,1.2,-1.3,'#f4e3c0'],[new T.CylinderGeometry(.24,.3,.7,8),s*1.1,.35,-1.3,'#a51f20']);
    const pz=new T.Mesh(unisci(pez),mat.pezB);pz.castShadow=true;G.add(pz);
    const fi=new T.Sprite(new T.SpriteMaterial({map:mat.luce,color:0xff8a2a,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));fi.position.set(-1.45,.95,-1.45);fi.scale.setScalar(0);G.add(fi);
    G.userData={pav,mu,pz,fi,ic:null,s:0,y:-5};G.visible=false;return G;
  }
  function icona(t,area){
    const k=t+area;if(ICONE[k])return ICONE[k];
    const[c,d]=t=='domanda'&&area>=0?[COL[area],ICO[area]]:SEGNI[t];
    return ICONE[k]=tela(128,128,g=>{g.beginPath();g.arc(64,64,56,0,7);g.fillStyle='#160c0b';g.fill();g.lineWidth=9;g.strokeStyle=c;g.stroke();g.translate(64,64);g.scale(2.9,2.9);g.translate(-12,-12);g.lineWidth=2.200;g.lineCap=g.lineJoin='round';g.strokeStyle=c;g.stroke(new Path2D(d))});
  }
  const ERO=[['#e8203c','#2a130d'],['#2f78c8','#d9a441'],['#dd9a2e','#cfc4b2'],['#5f9a3a','#7a3517']];
  function persona(i){
    const[a,b]=ERO[i],P=[[new T.ConeGeometry(.42,1.05,14),0,.56,0,a],[new T.CylinderGeometry(.43,.46,.08,14),0,.06,0,'#f2c14e'],[new T.SphereGeometry(.24,14,10),0,1.2,0,'#d58a5c'],[new T.CylinderGeometry(.16,.16,.22,10),.42,.62,.15,'#ff2238'],[new T.CylinderGeometry(.2,.2,.05,10),.42,.74,.15,'#f2c14e'],[new T.CylinderGeometry(.2,.2,.05,10),.42,.5,.15,'#f2c14e']];
    if(i==1)P.push([new T.SphereGeometry(.28,12,8,0,6.3,0,1.7),0,1.22,0,b],[new T.BoxGeometry(.07,.3,.62),0,1.5,-.04,'#c4262a']);
    else if(i==2)P.push([new T.SphereGeometry(.26,12,8,0,6.3,0,1.2),0,1.23,-.02,b],[new T.ConeGeometry(.16,.34,8),0,.98,.17,b]);
    else P.push([new T.SphereGeometry(.27,12,8,0,6.3,0,1.500),0,1.22,-.03,b],[new T.SphereGeometry(i?.12:.16,8,8),0,i?1.4:1.28,-.26,b],[new T.TorusGeometry(.25,.025,6,18),0,1.28,0,'#f2c14e']);
    const G=new T.Group,m=new T.Mesh(unisci(P),mat.pez);m.castShadow=true;m.scale.setScalar(1.380);G.add(m);const al=new T.Sprite(new T.SpriteMaterial({map:mat.luce,color:0xff9a40,opacity:.35,blending:T.AdditiveBlending,depthWrite:false,transparent:true}));al.position.y=.9;al.scale.setScalar(4);G.add(al);return G;
  }
  function toro(){
    const G=new T.Group,s='#3b201b',P=[[new T.SphereGeometry(.62,14,10),0,1.500,0,s],[new T.SphereGeometry(.34,10,8),-.6,1.65,0,s],[new T.SphereGeometry(.34,10,8),.6,1.65,0,s],[new T.CylinderGeometry(.38,.3,.6,10),0,.95,0,'#8c1d1d'],[new T.CylinderGeometry(.18,.14,.8,8),-.24,.4,0,s],[new T.CylinderGeometry(.18,.14,.8,8),.24,.4,0,s],[new T.CylinderGeometry(.14,.12,.8,8),-.78,1.2,.12,s],[new T.CylinderGeometry(.14,.12,.8,8),.78,1.2,.12,s],[new T.SphereGeometry(.17,8,8),-.8,.78,.16,s],[new T.SphereGeometry(.17,8,8),.8,.78,.16,s],
      [new T.BoxGeometry(.5,.5,.5),0,2.12,.2,s],[new T.BoxGeometry(.34,.3,.34),0,1.98,.54,'#6a4034'],[new T.SphereGeometry(.3,8,6),0,2.3,.02,'#22100d']];
    const c=new T.Mesh(unisci(P),mat.pez);c.castShadow=true;G.add(c);
    const av=new T.MeshStandardMaterial({color:0xf6e6c4,roughness:.5});
    for(const k of[-1,1]){const g=new T.TubeGeometry(new T.QuadraticBezierCurve3(new T.Vector3(k*.2,2.3,.15),new T.Vector3(k*.95,2.3,.1),new T.Vector3(k*.85,2.95,.3)),10,.085,7);const m=new T.Mesh(g,av);m.castShadow=true;G.add(m);const pt=new T.Mesh(new T.ConeGeometry(.085,.2,7),av);pt.position.set(k*.84,3.03,.33);G.add(pt);
      const o=new T.Mesh(new T.SphereGeometry(.07,8,8),new T.MeshBasicMaterial({color:0xff2a10,toneMapped:false}));o.position.set(k*.16,2.2,.45);G.add(o);const a=new T.Sprite(new T.SpriteMaterial({map:mat.luce,color:0xff1405,blending:T.AdditiveBlending,depthWrite:false,transparent:true,toneMapped:false}));a.position.set(k*.16,2.2,.55);a.scale.setScalar(.65);G.add(a)}
    const an=new T.Mesh(new T.TorusGeometry(.1,.025,6,14),new T.MeshStandardMaterial({color:0xf2c14e,metalness:.7,roughness:.3}));an.position.set(0,1.85,.72);G.add(an);return G;
  }
  function vuota(){
    if(mondo){sc.remove(mondo);mondo.traverse(o=>{o.geometry?.dispose()})}
    mondo=new T.Group;sc.add(mondo);celle=[];filoPunti=[];filoG=null;anime=[];
    eroe=mostro=capo=null;
  }
  function filo(){
    if(filoG){mondo.remove(filoG);filoG.traverse(o=>o.geometry?.dispose())}
    filoG=new T.Group;mondo.add(filoG);
    const P=filoPunti.filter((p,i)=>!i||p.distanceTo(filoPunti[i-1])>.05);if(P.length<2)return;
    const c=new T.CatmullRomCurve3(P,false,'catmullrom',.25),n=Math.min(500,P.length*12);
    filoG.add(new T.Mesh(new T.TubeGeometry(c,n,.075,6),new T.MeshBasicMaterial({color:0xff0a22,toneMapped:false})),new T.Mesh(new T.TubeGeometry(c,n,.19,6),new T.MeshBasicMaterial({color:0xe00018,transparent:true,opacity:.3,depthWrite:false,toneMapped:false})));
  }
  const nodo=p=>filoPunti.push(new T.Vector3(p.x+Math.sin(filoPunti.length*2.4)*.35,.12,p.z+Math.cos(filoPunti.length*1.7)*.35));
  function avvia(c,tap){
    cv=c;tocca=tap;T=window.THREE;if(!T)return false;
    try{ren=new T.WebGLRenderer({canvas:c,antialias:true,powerPreference:'high-performance'})}catch{return false}
    ren.outputEncoding=T.sRGBEncoding;ren.toneMapping=T.ACESFilmicToneMapping;ren.toneMappingExposure=1.25;ren.shadowMap.enabled=true;ren.shadowMap.type=T.PCFSoftShadowMap;ren.setPixelRatio(Math.min(devicePixelRatio||1,2));
    sc=new T.Scene;sc.background=new T.Color(0x0d0710);sc.fog=new T.FogExp2(0x0d0710,.034);cam=new T.PerspectiveCamera(46,1,.1,90);
    materiali();guarda=new T.Vector3;guardaA=new T.Vector3;
    sc.add(new T.HemisphereLight(0x7a6cd8,0x5a2414,.8));
    const d=new T.DirectionalLight(0x93a0ff,.55);d.position.set(-9,16,6);d.castShadow=true;d.shadow.mapSize.set(1024,1024);Object.assign(d.shadow.camera,{left:-13,right:13,top:15,bottom:-15,far:45});d.shadow.bias=-.002;sc.add(d);
    torcia=new T.PointLight(0xffa04a,2.4,17,1.500);sc.add(torcia);luceM=new T.PointLight(0xff1a10,0,8,1.6);sc.add(luceM);
    const n=160,g=new T.BufferGeometry,a=new Float32Array(n*3);for(let i=0;i<n;i++){a[i*3]=(Math.random()-.5)*26;a[i*3+1]=Math.random()*9;a[i*3+2]=(Math.random()-.5)*30}
    g.setAttribute('position',new T.BufferAttribute(a,3));polvere=new T.Points(g,new T.PointsMaterial({map:mat.luce,color:0xff8a3c,size:.16,transparent:true,opacity:.75,blending:T.AdditiveBlending,depthWrite:false}));sc.add(polvere);
    const ro=new ResizeObserver(misura);ro.observe(c.parentNode);misura();
    let gx=0,gy=0;c.addEventListener('pointerdown',e=>{gx=e.clientX;gy=e.clientY});
    c.addEventListener('pointerup',e=>{if(modo!='piano'||Math.hypot(e.clientX-gx,e.clientY-gy)>14)return;const b=c.getBoundingClientRect(),r=new T.Raycaster;r.setFromCamera({x:(e.clientX-b.left)/b.width*2-1,y:1-(e.clientY-b.top)/b.height*2},cam);const p=new T.Vector3;if(!r.ray.intersectPlane(new T.Plane(new T.Vector3(0,1,0),-.4),p))return;const x=Math.round(p.x/L+(M.w-1)/2),z=Math.round(p.z/L+(M.h-1)/2);if(x>=0&&z>=0&&x<M.w&&z<M.h)tocca(z*M.w+x)});
    c.addEventListener('webglcontextlost',e=>{e.preventDefault();ok=false});c.addEventListener('webglcontextrestored',()=>{ok=true;requestAnimationFrame(giro)});
    ok=true;requestAnimationFrame(giro);return true;
  }
  function misura(){const w=cv.parentNode.clientWidth,h=cv.parentNode.clientHeight;if(!w||!h||!ren)return;largo=w>=900;ren.setSize(w,h,false);cam.aspect=w/h;cam.fov=w/h<.7?52:44;cam.updateProjectionMatrix()}
  function giro(t){
    if(!ok)return;requestAnimationFrame(giro);if(document.hidden)return;
    if(foglio&&!anime.length&&(giro.n=(giro.n||0)+1)%3)return;
    const dt=Math.min(.05,(t-ultimo)/1000||.016);
    if(t-ultimo>45&&!foglio&&ultimo)lento++;else if(lento)lento-=.5;ultimo=t;tempo+=dt;
    if(lento>50){lento=-1e9;ren.setPixelRatio(1);ren.shadowMap.enabled=false;sc.traverse(o=>{if(o.material)o.material.needsUpdate=true});misura()}
    anime=anime.filter(a=>{a.t+=dt/a.d;const k=Math.min(1,a.t);a.f(k<.5?2*k*k:1-(-2*k+2)**2/2);if(k>=1)a.fine?.();return k<1});
    for(const g of celle){const u=g.userData;if(!g.visible)continue;u.y+=((u.s==2?0:u.s==1?-.32:-5)-u.y)*Math.min(1,dt*5);g.position.y=u.y;
      if(u.s==2)u.fi.scale.setScalar(1.05+Math.sin(tempo*11+g.position.x*3)*.14+Math.sin(tempo*23+g.position.z)*.07);
      if(u.ic){u.ic.position.y=1.65+Math.sin(tempo*2.2+g.position.x)*.13}}
    if(eroe){eroe.children[0].position.y=Math.abs(Math.sin(tempo*(eroe.userData.va?11:2.2)))*(eroe.userData.va?.16:.04);torcia.position.set(eroe.position.x+.5,modo=='titolo'?3.200:3,eroe.position.z+(modo=='titolo'?1.800:.7));torcia.intensity=2.5+Math.sin(tempo*9)*.16+Math.sin(tempo*21)*.1}
    if(mostro){const d=mostro.userData.dorme;mostro.children[0].position.y=0;mostro.position.y=d?-.45:Math.abs(Math.sin(tempo*(mostro.userData.va?9:1.500)))*(mostro.userData.va?.2:.05)*mostro.scale.x;luceM.position.set(mostro.position.x,2.8*mostro.scale.x,mostro.position.z+1.500*mostro.scale.x);luceM.intensity=d?.25:modo=='titolo'?3.2+Math.sin(tempo*2)*.7:1.500+Math.sin(tempo*4)*.5}
    const p=polvere.geometry.attributes.position;for(let i=0;i<p.count;i++){let y=p.getY(i)+dt*(.25+(i%5)*.09);if(y>9)y=0;p.setY(i,y)}p.needsUpdate=true;polvere.position.set(guarda.x,0,guarda.z);
    fo+=(foglio-fo)*Math.min(1,dt*4);dist+=(distA-dist)*Math.min(1,dt*3);scuote*=.9;
    if(modo=='titolo'){const a=rid()?0:Math.sin(tempo*.16)*.28;cam.position.set(Math.sin(a)*13,3.600+Math.sin(tempo*.3)*.2,Math.cos(a)*13-1);guarda.set(largo?3.600:0,largo?4.100:2.850-fo*2.200,-3);cam.lookAt(guarda);guarda.set(0,0,0)}
    else{guarda.lerp(guardaA,Math.min(1,dt*3.2));const s=scuote,k=dist*(cam.aspect<.7?1.620:1.250),x=guarda.x+(largo?4.200:0),z=guarda.z+(largo?.3:1.700+fo*5);cam.position.set(x+(Math.random()-.5)*s,12*k,z+7.800*k+(Math.random()-.5)*s);cam.lookAt(x,0,z)}
    ren.render(sc,cam);
  }
  function stato(){
    celle.forEach((g,i)=>{const c=M.c[i],u=g.userData;if(c.s&&!g.visible){g.visible=true;u.y=-3.500}
      if(u.s!=c.s){u.s=c.s;const b=c.s<2;u.pav.material=b?mat.pavB:mat.pav;u.mu.material=b?mat.muroB:mat.muro;u.pz.material=b?mat.pezB:mat.pez}
      const k=c.s==1||c.s==2&&c.t=='custode'||c.s==2&&c.t=='mercante'?c.t+(c.area??-1):'';
      if(u.k!=k){u.k=k;if(u.ic){g.remove(u.ic);u.ic=null}if(k){u.ic=new T.Sprite(new T.SpriteMaterial({map:icona(c.t,c.area??-1),transparent:true,depthTest:false}));u.ic.scale.setScalar(1.500);u.ic.renderOrder=5;g.add(u.ic)}}});
  }
  const cammina=(o,da,a,d,f)=>new Promise(r=>{if(!ok)return r();o.userData.va=1;o.rotation.y=Math.atan2(a.x-da.x,a.z-da.z);anime.push({t:0,d:rid()?.05:d,f:k=>{o.position.x=da.x+(a.x-da.x)*k;o.position.z=da.z+(a.z-da.z)*k;f?.(o.position)},fine:()=>{o.userData.va=0;r()}})});
  return{
    avvia,get attiva(){return ok},
    foglio(v){foglio=v?1:0},
    titolo(e=0){if(!ok)return;modo='titolo';vuota();sc.fog.density=.024;
      M={w:5,h:5,c:[]};for(let i=0;i<25;i++){const x=i%5,z=i/5|0;M.c.push({t:'domanda',s:2,p:[z>0,x<4,z<4,x>0]})}
      M.c.forEach((c,i)=>{const g=stanza(c);g.position.copy(pos(i));g.visible=true;g.userData.y=0;mondo.add(g);celle.push(g)});stato();
      mostro=toro();mostro.scale.setScalar(2.200);mostro.position.set(0,0,-5);mondo.add(mostro);this.eroe(e);
      [[1.100,-.9],[-.6,-.4],[-2.600,-1.400],[-4,-3.200],[-6.200,-3],[-5.600,-.4],[-3.200,.9],[-.4,1.500],[2.600,.8],[5.200,-.6],[6.800,-3.400],[4.200,-4.600],[2.600,-2.700]].forEach(([x,z])=>filoPunti.push(new T.Vector3(x,.14,z)));filo()},
    eroe(i){if(!ok)return;const p=eroe?eroe.position.clone():new T.Vector3(1.100,0,-.9);if(eroe)mondo.remove(eroe);eroe=persona(i);eroe.position.copy(p);eroe.rotation.y=modo=='titolo'?2.700:0;mondo.add(eroe)},
    piano(m,p,mi,e,passi){M=m;if(!ok)return;modo='piano';vuota();sc.fog.density=.017;m.c.forEach((c,i)=>{const g=stanza(c);g.position.copy(pos(i,-5));mondo.add(g);celle.push(g)});
      eroe=persona(e);eroe.position.copy(pos(p));mondo.add(eroe);mostro=null;if(mi>=0){mostro=toro();mostro.position.copy(pos(mi));mondo.add(mostro)}else luceM.intensity=0;
      for(const i of passi)nodo(pos(i));filo();guardaA.copy(pos(p));guarda.copy(guardaA);dist=1.7;distA=1;stato()},
    stato(){if(ok&&modo=='piano')stato()},
    async vai(i,quota=1){if(!ok||modo!='piano')return;const da=eroe.position.clone(),a=pos(i),q=da.clone().lerp(a,quota);guardaA.copy(q);await cammina(eroe,da,q,.42);if(quota==1){nodo(a);filo()}},
    async mostro(i,fiuto){if(!ok||!mostro)return;const a=pos(i);if(eroe&&a.distanceTo(eroe.position.clone().setY(0))<1.200)a.z-=1.350;await cammina(mostro,mostro.position.clone(),a,.5);scuote=.16;if(fiuto)scuote=.3},
    dorme(v){if(mostro)mostro.userData.dorme=v},
    via(i){if(ok&&mostro)mostro.position.copy(pos(i)).setY(0)},
    vicino(v){distA=v?.62:1},scossa(v=.5){scuote=rid()?0:v},
    lampo(c){if(!ok||!torcia)return;torcia.color.set(c);setTimeout(()=>torcia.color.set(0xffa04a),650)}
  };
})();
