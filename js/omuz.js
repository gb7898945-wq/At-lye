// Omuz kuşağı: ayrı kürek kemiği. Kol 30 dereceyi geçince kürek kendiliğinden yukarı döner
// (180'de 54 derece: üst kol / kürek yaklaşık 2,3:1), köprücük ucu hafif yükselir ve kendi ekseninde geriye döner.
// Dönme merkezi eklem çukurudur: üst kol yerinden oynamaz.
// Yalnız görünüş ve kas uçları: kemik dönmeleri, pozlar ve sınırlar değişmez.
export function omuzKur(T,B,parca){
 const R=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),YAN=[['Left',1],['Right',-1]];
 const kurek={},kopru={},u=V(0,0,0),q=Q(),yarim=Q(),qd=Q(),e=new T.Euler(),v=V(0,0,0),g0=V(0,0,0),a=V(0,0,0);
 // noktalar omuz ekleminin yanındaki uca (akromion) göre, sol taraf için
 function geometriler(s){
  const P=(x,y,z)=>V(x*s,y,z), derin=x=>-.022+x*.5; // plaka göğüs kafesine yaslanır
  const b=new T.Shape(),m=(x,y)=>[x*s,y];
  b.moveTo(...m(-.026,-.006));b.quadraticCurveTo(...m(-.06,.012),...m(-.108,.004));
  b.quadraticCurveTo(...m(-.118,-.05),...m(-.09,-.138));b.quadraticCurveTo(...m(-.07,-.148),...m(-.062,-.128));
  b.quadraticCurveTo(...m(-.035,-.07),...m(-.022,-.03));b.closePath();
  const plaka=new T.ExtrudeGeometry(b,{depth:.003,bevelSize:.003,bevelThickness:.0015,curveSegments:10}),p=plaka.attributes.position;
  for(let i=0;i<p.count;i++)p.setZ(i,p.getZ(i)+derin(Math.abs(p.getX(i))*-1));
  plaka.computeVertexNormals();
  const boru=(n,r)=>new T.TubeGeometry(new T.CatmullRomCurve3(n.map(a=>P(...a))),16,r,6);
  return[plaka,
   boru([[-.11,-.022,-.087],[-.07,-.012,-.078],[-.03,.002,-.058],[-.002,.014,-.03],[.004,.012,-.006]],.0058), // diken ve akromion
   boru([[-.04,-.002,-.04],[-.034,.002,-.012],[-.024,-.012,.008]],.0048), // karga gagası çıkıntısı
   new T.SphereGeometry(.014,12,10).scale(.45,1.15,.85).translate(-.022*s,-.012,-.018)]; // eklem çukuru
 }
 function ciz(){
  for(const [y,s] of YAN){if(kurek[y])kurek[y].removeFromParent();
   const g=new T.Group(),j=y+'Shoulder';B[j].add(g);kurek[y]=g;
   for(const geo of geometriler(s))g.add(parca(j,y+'Arm',geo));
   const v=B[y+'Arm'].position;
   const yol=new T.CatmullRomCurve3([V(0,0,0),V(v.x*.35,.008,.014),V(v.x*.72,0,-.022),v.clone()]);
   kopru[y]=parca(j,y+'Arm',new T.TubeGeometry(yol,20,.0082,8));
   // üst kol başı: eklem çukuruna oturan top
   parca(y+'Arm',y+'ForeArm',new T.SphereGeometry(.019,14,12).translate(-.004*s,-.004,0))}
  guncelle();
 }
 function guncelle(){
  if(!kurek.Left)return;
  B.Spine2.updateWorldMatrix(true,false);
  for(const [y,s] of YAN){
   const kol=B[y+'Arm'],dirsek=B[y+'ForeArm'];dirsek.updateWorldMatrix(true,false);
   u.setFromMatrixPosition(dirsek.matrixWorld).sub(V(0,0,0).setFromMatrixPosition(kol.matrixWorld))
    .applyQuaternion(B.Spine2.getWorldQuaternion(q).invert()).normalize();
   const aci=Math.acos(T.MathUtils.clamp(-u.y,-1,1))/R;
   // kol geriye giderken kürek yukarı dönmez
   const geri=1-T.MathUtils.clamp(-u.z/.7,0,1)*T.MathUtils.clamp((90-aci)/30,0,1);
   const don=Math.min(54,Math.max(0,aci-30)*.36)*geri;
   const omuz=B[y+'Shoulder'].quaternion;
   yarim.identity().slerp(omuz,.5);
   qd.setFromEuler(e.set(-don*.15*R,0,don*s*R));
   // eklem çukuru (g0) yerinde kalır; köprücüğe bağlı uç (a) ona göre yer değiştirir
   g0.set(-.022*s,-.012,-.018);a.copy(g0).negate().applyQuaternion(qd).add(g0);
   q.copy(omuz).invert().multiply(yarim);a.applyQuaternion(q);g0.applyQuaternion(q).sub(v.set(-.022*s,-.012,-.018).applyQuaternion(q));
   kurek[y].position.copy(kol.position).add(a);kurek[y].quaternion.copy(q).multiply(qd);
   // köprücük: ucu kürekle birlikte gider
   v.copy(kol.position).add(a);u.copy(kol.position).normalize();
   kopru[y].quaternion.setFromUnitVectors(u,g0.copy(v).normalize()).multiply(q.setFromAxisAngle(u,-don*.5*s*R));
   kopru[y].scale.setScalar(v.length()/kol.position.length());
  }
 }
 // kürekteki kas ucu (omuz kemiğinin yerel uzayında) kürekle birlikte döner
 const kaydir=(y,d)=>d.sub(kurek[y].position).applyQuaternion(kurek[y].quaternion).add(kurek[y].position);
 return{ciz,guncelle,kaydir,kurek};
}
