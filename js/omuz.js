// Omuz kuşağı: ayrı kürek kemiği. Kol 30 dereceyi geçince kürek kendiliğinden yukarı döner
// (180'de 54 derece: üst kol / kürek yaklaşık 2,3:1), köprücük ucu hafif yükselir ve kendi ekseninde geriye döner.
// Dönme merkezi eklem çukurudur: üst kol yerinden oynamaz.
// Yalnız görünüş ve kas uçları: kemik dönmeleri, pozlar ve sınırlar değişmez.
import {alanAraclari} from './alan.js?v=1';
export function omuzKur(T,B,parca){
 const {kure,cubuk,ucgen,birlesim,ag}=alanAraclari(T);
 const R=Math.PI/180,V=(x,y,z)=>new T.Vector3(x,y,z),Q=()=>new T.Quaternion(),YAN=[['Left',1],['Right',-1]];
 const kurek={},kopru={},u=V(0,0,0),q=Q(),yarim=Q(),qd=Q(),e=new T.Euler(),v=V(0,0,0),g0=V(0,0,0),a=V(0,0,0);
 // Noktalar omuz eklemine göre, sol taraf (+x dışarı, +z ön). Sağ taraf aynalanır.
 const UST=[-.108,.006,-.074],ALT=[-.084,-.14,-.068],IC=[-.113,-.045,-.08],CUKUR=[-.076,-.052,-.086],
  DIS=[-.054,-.078,-.052],BOYUN=[-.04,-.014,-.032],CENTIK=[-.055,.008,-.05],GLEN=[-.029,-.012,-.018];
 function kurekAgi(){
  const yuz=[[UST,IC,CUKUR],[UST,CUKUR,CENTIK],[CENTIK,CUKUR,BOYUN],[IC,ALT,CUKUR],[CUKUR,ALT,DIS],[CUKUR,DIS,BOYUN]]
   .map(([a,b,c])=>ucgen(a,b,c,.0031));                       // ince plaka: ön yüz çukur
  const kenar=[[UST,IC,.0042],[IC,ALT,.0042],[ALT,DIS,.0055],[DIS,BOYUN,.0068],[UST,CENTIK,.0035],[CENTIK,BOYUN,.004]]
   .map(([a,b,r])=>cubuk(a,b,r));
  const diken=[[-.111,-.024,-.088],[-.072,-.01,-.094],[-.034,.008,-.07],[-.004,.027,-.042],[.012,.028,-.016],[.006,.028,.004]];
  const cikinti=[
   ucgen(diken[0],diken[1],IC,.0028),ucgen(diken[1],IC,CUKUR,.0028),ucgen(diken[1],diken[2],CUKUR,.0025),ucgen(diken[2],BOYUN,CUKUR,.0025),
   cubuk(diken[0],diken[1],.004,.0055),cubuk(diken[1],diken[2],.0055,.006),cubuk(diken[2],diken[3],.006,.0062),
   cubuk(diken[3],diken[4],.0068,.0085),cubuk(diken[4],diken[5],.0085,.0065),        // diken ve akromion
   cubuk([-.044,0,-.036],[-.038,.012,-.008],.0075,.0062),cubuk([-.038,.012,-.008],[-.018,.002,.016],.0062,.0052), // karga gagası
   cubuk(BOYUN,GLEN,.009,.011),cubuk([-.029,.002,-.019],[-.029,-.03,-.016],.0085,.0115)]; // boyun ve eklem yüzü
  const govde=birlesim([...yuz,...kenar,...cikinti],.007),oyuk=kure([0,-.006,-.008],.0262); // üst kol başı yuvası
  return ag(p=>Math.max(govde(p),-oyuk(p)),[-.125,-.152,-.105],[.028,.046,.03],.0025);
 }
 const ayna=g=>{g.scale(-1,1,1);const i=g.index.array;for(let k=0;k<i.length;k+=3){const t=i[k+1];i[k+1]=i[k+2];i[k+2]=t}return g};
 let hazir=null;
 // köprücük: S biçimli; göğüs ucu kalın, dış ucu yassı; akromiona bağlanır
 function kopruGeo(v,s){
  const yol=new T.CatmullRomCurve3([V(0,0,0),V(v.x*.3,.01,.017),V(v.x*.55,.016,.002),V(v.x*.78,.022,-.024),V(v.x-.004*s,.028,v.z+.004)]);
  const N=32,M=10,geo=new T.TubeGeometry(yol,N,1,M),p=geo.attributes.position,c=V(0,0,0),d=V(0,0,0);
  for(let i=0;i<=N;i++){const t=i/N;yol.getPointAt(t,c);
   const r=.0068+.0052*Math.max(0,1-t/.22)**2+.0018*Math.max(0,(t-.75)/.25),bas=1-.38*T.MathUtils.smoothstep(t,.6,.95),
    uc=i===0||i===N?.35:1;
   for(let j=0;j<=M;j++){const n=i*(M+1)+j;d.fromBufferAttribute(p,n).sub(c);d.y*=bas;d.multiplyScalar(r*uc).add(c);p.setXYZ(n,d.x,d.y,d.z)}}
  geo.computeVertexNormals();return geo;
 }
 function ciz(){
  hazir=hazir||kurekAgi();
  for(const [y,s] of YAN){if(kurek[y])kurek[y].removeFromParent();
   const g=new T.Group(),j=y+'Shoulder';B[j].add(g);kurek[y]=g;
   g.add(parca(j,y+'Arm',s<0?ayna(hazir.clone()):hazir.clone()));
   kopru[y]=parca(j,y+'Arm',kopruGeo(B[y+'Arm'].position,s));
   // üst kol başı (çap ~49 mm) ve dış yumru
   const bas=(geo)=>parca(y+'Arm',y+'ForeArm',geo);
   bas(new T.SphereGeometry(.0245,20,16).translate(-.004*s,-.007,-.002));
   bas(new T.SphereGeometry(.012,12,10).scale(.8,1.25,1).translate(.016*s,-.016,.002))}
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
   qd.setFromEuler(e.set(-don*.15*R,-don*.12*s*R,don*s*R)); // yukarı dönme, geriye eğilme, dışa dönme
   // eklem çukuru (g0) yerinde kalır; köprücüğe bağlı uç (a) ona göre yer değiştirir
   g0.set(-.029*s,-.012,-.018);a.copy(g0).negate().applyQuaternion(qd).add(g0);
   q.copy(omuz).invert().multiply(yarim);a.applyQuaternion(q);g0.applyQuaternion(q).sub(v.set(-.029*s,-.012,-.018).applyQuaternion(q));
   // göğüs kafesi üstünde kayma: kol öne uzanınca kürek dışa-öne, geriye gidince omurgaya doğru
   const one=Math.max(0,u.z),arka=Math.max(0,-u.z);
   a.x+=(.016*one-.012*arka)*s;a.z+=.007*one;
   kurek[y].position.copy(kol.position).add(a);kurek[y].quaternion.copy(q).multiply(qd);
   // köprücük: ucu kürekle birlikte gider
   v.copy(kol.position).add(a);u.copy(kol.position).normalize();
   kopru[y].quaternion.setFromUnitVectors(u,g0.copy(v).normalize()).multiply(q.setFromAxisAngle(u,-don*.5*s*R));
   kopru[y].scale.setScalar(v.length()/kol.position.length());
  }
 }
 // kürekteki kas ucu (omuz kemiğinin yerel uzayında) kürekle birlikte döner
 const kaydir=(y,d)=>d.sub(B[y+'Arm'].position).applyQuaternion(kurek[y].quaternion).add(kurek[y].position);
 return{ciz,guncelle,kaydir,kurek};
}
