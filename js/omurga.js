// Omurga ve göğüs kafesi: 24 omur (5 bel, 12 sırt, 7 boyun), 12 çift kaburga, göğüs kemiği.
// Ana kemikler değişmez; omurlar onların dönmesini yumuşak bir eğri boyunca paylaşır.
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
import {omurAraclari} from './omur.js?v=1';
export function omurgaKur(T,B,parca){
 const {omur,olcu,govde}=omurAraclari(T);
 const ZINCIR=['Hips','Spine','Spine1','Spine2','Neck','Neck1','Head'],
  Y0=[.98,1.08,1.2,1.32,1.47,1.525,1.58], Z0=[0,-.02,-.035,-.035,-.02,-.01,0];
 const V=(x=0,y=0,z=0)=>new T.Vector3(x,y,z), Q=()=>new T.Quaternion();
 const P=ZINCIR.map(()=>V()), D=ZINCIR.map(Q);
 // dinlenmede omur yükseklikleri: alttan üste
 const yukseklik=[];
 for(let i=0;i<5;i++)yukseklik.push(1.005+i*.033);
 for(let i=0;i<12;i++)yukseklik.push(1.168+i*.0261);
 for(let i=0;i<7;i++)yukseklik.push(1.478+i*.0147);
 const yer=y=>{let i=0;while(i<5&&y>=Y0[i+1])i++;return[i,(y-Y0[i])/(Y0[i+1]-Y0[i])]};
 let omurlar=[],kaburgalar=[],diskler=[],gogus=null,iz='';
 const a=V(),b=V(),m1=V(),m2=V(),q=Q();
 // eğri üzerinde konum (Hermite) ve yön (komşu kemikler arasında karışım)
 function cerceve(i,f,p,d){
  const teg=(k,L,v)=>v.subVectors(P[Math.min(k+1,6)],P[Math.max(k-1,0)]).setLength(L);
  const L=P[i].distanceTo(P[i+1]);teg(i,L,m1);teg(i+1,L,m2);
  const f2=f*f,f3=f2*f;
  p.copy(P[i]).multiplyScalar(2*f3-3*f2+1).addScaledVector(m1,f3-2*f2+f)
   .addScaledVector(P[i+1],-2*f3+3*f2).addScaledVector(m2,f3-f2);
  if(f<.5)d.slerpQuaternions(D[Math.max(i-1,0)],D[i],i?.5+f:1);
  else d.slerpQuaternions(D[i],D[i+1],f-.5);
 }
 function oku(){ZINCIR.forEach((ad,i)=>{B[ad].updateWorldMatrix(true,false);B[ad].matrixWorld.decompose(P[i],D[i],a)})}
 function yerlestir(o){cerceve(o.i,o.f,o.p,o.d);
  q.copy(D[o.i]).invert();o.g.position.copy(o.p).sub(P[o.i]).applyQuaternion(q);o.g.quaternion.multiplyQuaternions(q,o.d)}
 function guncelle(){
  if(!omurlar.length)return;
  // kıkırdak tonu (kaburga uçları)
  for(const k of kaburgalar){const c=k.geo.attributes.color,uv=k.geo.attributes.uv;if(k.kikirdak&&c&&uv&&!k.boyandi){k.boyandi=true;
   for(let n=0;n<c.count;n++)if(uv.getX(n)>.8)c.setXYZ(n,c.getX(n)*.74,c.getY(n)*.82,c.getZ(n)*.9);c.needsUpdate=true}}
  // disk tonu: görünüm köşe rengini verdikten sonra bir kez koyulaştır
  for(const k of diskler){const c=k.geo.attributes.color;if(c&&!k.boyandi){k.boyandi=true;
   for(let n=0;n<c.count;n++)c.setXYZ(n,c.getX(n)*.62,c.getY(n)*.68,c.getZ(n)*.74);c.needsUpdate=true}}
  oku();const yeni=ZINCIR.map((_,i)=>[...P[i].toArray(),...D[i].toArray()].map(v=>v.toFixed(5))).join();
  if(yeni===iz)return;iz=yeni;
  omurlar.forEach(yerlestir);yerlestir(gogus);
  // diskler: alt yüzü alttaki, üst yüzü üstteki omuru izler
  for(const k of diskler){const o=k.o,u=k.u,pos=k.geo.attributes.position,ters=q.copy(o.d).invert();
   for(let n=0;n<pos.count;n++){
    a.copy(k.ilk[n]).applyQuaternion(o.d).add(o.p);
    b.copy(k.ilk[n]).add(o.dur).sub(u.dur).applyQuaternion(u.d).add(u.p);
    a.lerp(b,k.w[n]).sub(o.p).applyQuaternion(ters);pos.setXYZ(n,a.x,a.y,a.z)}
   pos.needsUpdate=true;k.geo.computeVertexNormals();k.geo.computeBoundingSphere()}
  for(const k of kaburgalar){const o=k.o,s=gogus,pos=k.geo.attributes.position,ters=q.copy(o.d).invert();
   for(let n=0;n<pos.count;n++){
    a.copy(k.ilk[n]).sub(o.dur).applyQuaternion(o.d).add(o.p);
    if(k.w[n]){b.copy(k.ilk[n]).sub(s.dur).applyQuaternion(s.d).add(s.p);a.lerp(b,k.w[n])}
    a.sub(o.p).applyQuaternion(ters);pos.setXYZ(n,a.x,a.y,a.z)}
   pos.needsUpdate=true;k.geo.computeVertexNormals();k.geo.computeBoundingSphere()}
 }
 function grup(y,p0){const[i,f]=yer(y),j=ZINCIR[i],g=new T.Group();B[j].add(g);
  return{i,f,g,j,c:ZINCIR[i+1],p:V(),d:Q(),dur:p0}}
 const ekle=(o,j,c,geo)=>{const m=parca(j,c,geo);o.g.add(m);return m};
 function ciz(){
  for(const o of omurlar)o.g.removeFromParent();if(gogus)gogus.g.removeFromParent();
  omurlar=[];kaburgalar=[];diskler=[];iz='';
  // dinlenme eğrisi (kemik boyu değişse de şekiller sabit ölçüden kurulur)
  Y0.forEach((y,i)=>{P[i].set(0,y,Z0[i]);D[i].identity()});
  yukseklik.forEach((y,n)=>{const o=grup(y,V());cerceve(o.i,o.f,o.dur,o.d);omurlar.push(o);
   ekle(o,o.j,o.c,omur(n))});
  // diskler: L5 altı (sakrum) ile C2-C3 arası; atlas-eksen arasında disk yok
  for(let n=0;n<22;n++){const o=omurlar[n],u=omurlar[n+1],{t,h}=olcu(n),
    ara=o.dur.distanceTo(u.dur),bosluk=ara-(h+olcu(n+1).h)/2,geo=govde(t*.97,bosluk+.0012,1.04),
    pos=geo.attributes.position,ilk=[],w=[];
   const ust=V(0,1,0).applyQuaternion(o.d);
   for(let m=0;m<pos.count;m++){const p=V().fromBufferAttribute(pos,m);
    w.push(T.MathUtils.clamp(p.y/(bosluk+.0012)+.5,0,1));
    p.applyQuaternion(o.d).addScaledVector(ust,h/2+bosluk/2);ilk.push(p)}
   const dg=new T.Group();o.g.add(dg); // ayrı grup: kemikle birleştirilmesin
   dg.add(parca(o.j,o.c,geo));diskler.push({o,u,geo,ilk,w})}
  // göğüs kemiği: 5. sırt omurunun (T5) çerçevesini izler
  const t5=omurlar[5+12-5];gogus=grup(yukseklik[5+12-5],t5.dur.clone());
  // sap, gövde ve hançer çıkıntı; sapın üstü geriye yatar, köprücükler buraya oturur
  const derin=y=>y>1.4?.079-(y-1.4)*.8:y>1.36?.086-(y-1.36)*.175:.086+(1.36-y)*.036;
  const parcaKemik=(yari,kalin)=>{ // yari: [y, yarı genişlik] listesi, üstten alta
   const sekil=new T.Shape([...yari.map(([y,w])=>new T.Vector2(w,y)),...yari.slice().reverse().map(([y,w])=>new T.Vector2(-w,y))]);
   const geo=new T.ExtrudeGeometry(sekil,{depth:kalin,steps:1,bevelSize:.0025,bevelThickness:.0025,bevelSegments:3}),pos=geo.attributes.position;
   for(let i=0;i<pos.count;i++)pos.setZ(i,pos.getZ(i)-kalin/2+derin(pos.getY(i)));
   geo.computeVertexNormals();ekle(gogus,'Spine2','Neck',geo.translate(-gogus.dur.x,-gogus.dur.y,-gogus.dur.z))};
  parcaKemik([[1.423,.012],[1.428,.027],[1.408,.029],[1.392,.018],[1.366,.014]],.007);      // sap
  parcaKemik([[1.362,.0135],[1.345,.0115],[1.32,.0145],[1.298,.013],[1.27,.018],[1.252,.012]],.006); // gövde
  parcaKemik([[1.247,.006],[1.232,.0045],[1.218,.002]],.003);                               // hançer
  // kaburgalar: 1 (üstte) - 12 (altta)
  const onceki={},GEN=[.046,.068,.084,.096,.105,.112,.116,.117,.114,.104,.084,.064];
  for(let n=0;n<12;n++){const o=omurlar[16-n],g=GEN[n],y=o.dur.y,z=o.dur.z;
   for(const s of [-1,1]){
    let n5,uc,w=1;const on=onceki[s];
    if(n<7){uc=V(.017*s,1.397-n*.025,.084);n5=V(g*.72*s,(y+uc.y)/2-.03,.07)}
    else if(n<10){ // 8-10: kıkırdak bir üstteki kaburganınkine katılır (kaburga kemeri)
     const u=.9;uc=on.yol.getPointAt(u);w=on.w*u*u*(3-2*u);n5=V(g*.8*s,uc.y-.034,.062)}
    else{uc=V(g*(n===10?.95:.8)*s,y-.05,n===10?.012:-.018);n5=V(g*.86*s,y-.034,-.035);w=0}
    const yol=new T.CatmullRomCurve3([V(.012*s,y,z-.012),V(g*.66*s,y-.006,z-.038),V(g*s,y-.028,z+.018),n5,uc]);
    onceki[s]={yol,w};
    const geo=new T.TubeGeometry(yol,28,.0048,8),pos=geo.attributes.position,uv=geo.attributes.uv,ilk=[],ag=[];
    // yassı kesit: yüksekliği fazla, kalınlığı az; kıkırdak ucu biraz ince
    const c=V(),r=V(),dv=V();
    for(let k=0;k<pos.count;k++){const u=uv.getX(k);yol.getPointAt(u,c);dv.fromBufferAttribute(pos,k).sub(c);
     r.set(c.x,0,c.z-.01).normalize();dv.addScaledVector(r,-.35*dv.dot(r));dv.y*=1.35;
     if(n<10&&u>.8)dv.multiplyScalar(.85);c.add(dv);pos.setXYZ(k,c.x,c.y,c.z)}
    geo.computeVertexNormals();
    for(let k=0;k<pos.count;k++){ilk.push(V().fromBufferAttribute(pos,k));const u=uv.getX(k);ag.push(w*u*u*(3-2*u))}
    ekle(o,'Spine2','Neck',geo);kaburgalar.push({o,geo,ilk,w:ag,kikirdak:n<10})}}
  guncelle();
 }
 return{ciz,guncelle};
}
