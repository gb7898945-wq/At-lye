// Omur biçimleri (atlas ve eksen dahil) ve diskler. Yerel eksen: +y yukarı, +z ön; merkez omur gövdesi.
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export function omurAraclari(T){
 const V=(x,y,z)=>new T.Vector3(x,y,z),Y=V(0,1,0);
 // iki nokta arasında uçları yuvarlak, incelen çubuk; en<1 yandan basık
 function kol(a,b,ra,rb,en=1){
  const y=b.clone().sub(a),L=y.length();
  const q=[[0,-ra*.7],[ra*.75,-ra*.45],[ra,0],[rb,L],[rb*.75,L+rb*.45],[0,L+rb*.7]];
  const g=new T.LatheGeometry(q.map(([r,h])=>new T.Vector2(r,h)),8).scale(en,1,1);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y,y.normalize()));
  return g.translate(a.x,a.y,a.z);
 }
 // gövde: beli ince, arkası düz/hafif çukur (böbrek biçimi)
 function govde(t,h,beli=.86){
  const q=[[0,-.5],[.82,-.5],[1,-.42],[beli+.03,-.22],[beli,0],[beli+.03,.22],[1,.42],[.82,.5],[0,.5]];
  const g=new T.LatheGeometry(q.map(([r,y])=>new T.Vector2(r*t,y*h)),22),p=g.attributes.position;
  for(let i=0;i<p.count;i++){const x=p.getX(i),z=p.getZ(i)*.8;
   p.setZ(i,z<0?z*.8+t*.16*Math.max(0,1-(x/(t*.7))**2):z)}
  g.computeVertexNormals();return g;
 }
 // n: 0 = L5 (en alt) ... 23 = C1 (atlas)
 function omur(n){
  const s=[-1,1],g=[];
  if(n===23){ // atlas: gövdesiz halka, yan kütleler, uzun yan çıkıntı
   const halka=new T.TorusGeometry(.0165,.0033,8,28).rotateX(Math.PI/2).scale(1.12,1.2,1).translate(0,0,-.011);g.push(halka);
   for(const y of s)g.push(kol(V(.015*y,-.004,-.006),V(.017*y,.004,-.003),.0062,.0068),
    kol(V(.018*y,0,-.009),V(.036*y,-.002,-.012),.0042,.0033));
   g.push(kol(V(0,0,.008),V(0,0,.0095),.0035,.003),kol(V(0,0,-.03),V(0,.001,-.033),.003,.002));
   return mergeGeometries(g);
  }
  const bel=n<5,boyun=n>=17,sirt=!bel&&!boyun;
  const t=bel?.027-n*.0012:boyun?.0125+(22-n)*.0004:.022-(n-5)*.0006,h=bel?.024:boyun?.0105:.019;
  const k=bel?.0092:boyun?.0088:.0078,zk=-(t*.62+k); // omurilik kanalı yarıçapı ve merkezi
  g.push(govde(t,h));
  const arka=V(0,-h*.1,zk-k-.0015);
  for(const y of s){
   const kok=V(t*.55*y,h*.12,-t*.5),kose=V((k+.002)*y,h*.08,zk);
   g.push(kol(kok,kose,bel?.0062:boyun?.0028:.0042,bel?.0056:boyun?.0028:.004,.7)); // pedikül
   g.push(kol(kose,arka,bel?.0048:.0028,bel?.0042:.0026,bel?1:.8));                  // lamina
   // eklem çıkıntıları (üst ve alt)
   const r=bel?.0052:boyun?.0036:.0036,ex=(k+(bel?.004:.003))*y;
   g.push(kol(kose,V(ex,h*.62,zk+(bel?.002:0)),r,r*.85,bel?.6:1),
          kol(kose,V(ex*(bel?.65:1),-h*.62,zk-.004),r,r*.85,bel?.6:1));
   // yan çıkıntılar: belde düz ve uzun, sırtta geriye-yukarı (kaburga dayanağı), boyunda kısa
   if(bel)g.push(kol(kose,V((n===1||n===2?.047:.041)*y,h*.1,zk+.002),.004,.0028,1));
   else if(sirt)g.push(kol(kose,V((.033-Math.max(0,n-11)*.002)*y,h*.38,zk-.009),.0045,.0042));
   else g.push(kol(V(t*.8*y,0,-t*.15),V((n===17?.031:.025)*y,-h*.15,-t*.35),.0027,.0025));
  }
  // dikensi çıkıntı
  if(bel){const uc=V(0,-h*.22,arka.z-.028);
   for(let i=-1;i<=1;i++)g.push(kol(V(0,arka.y+i*h*.2,arka.z),V(0,uc.y+i*h*.26,uc.z),.0045,.004,.75))}
  else if(sirt){const a=(40+22*Math.sin(Math.PI*Math.min(1,(16-n)/10)))*Math.PI/180,L=.035;
   const aci=n<8?.42+(n-5)*.15:a; // alt sırtta yatığa döner
   g.push(kol(arka,V(0,arka.y-L*Math.sin(aci),arka.z-L*Math.cos(aci)),.0045,.003,.75))}
  else if(n===17){g.push(kol(arka,V(0,-h*.7,arka.z-.028),.0038,.0042))} // C7 belirgin diken
  else{const uc=V(0,-h*.45,arka.z-.012);
   for(const y of s)g.push(kol(arka,V(.0048*y,uc.y,uc.z),.003,.0025))} // çatallı
  if(n===22)g.push(kol(V(0,h*.3,.001),V(0,h*.5+.015,-.001),.0048,.0038)); // eksen: diş çıkıntısı
  return mergeGeometries(g);
 }
 function olcu(n){const bel=n<5,boyun=n>=17;
  return{t:bel?.027-n*.0012:boyun?.0125+(22-n)*.0004:.022-(n-5)*.0006,h:bel?.024:boyun?.0105:.019}}
 return{omur,olcu,govde};
}
