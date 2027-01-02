// Leğen ve uyluk kemiği: mesafe alanı (yumuşak birleşen biçimler) + yüzey ağı. Açılışta bir kez üretilir.
// Ölçüler metre, erkek, boy 1.74. Hazır/lisanslı veri yok; biçimler elle yazıldı.
import {alanAraclari} from './alan.js?v=1';
export function kalcaKur(T,B,parca){
 const V=(x,y,z)=>new T.Vector3(x,y,z),{kure,cubuk,ucgen,kaynas,sira,birlesim,ag}=alanAraclari(T);
 // --- leğen (Hips kemiğine göre; sol yarı x>0, sağ yarı aynadır) ---
 function legenAlani(){
  const A=[.124,.028,.045],F=[.137,.058,.022],C=[.134,.076,-.012],Bk=[.095,.08,-.05],P=[.045,.038,-.07],
   Ac=[.097,-.022,-.006],S=[.044,-.02,-.05];
  const yarim=birlesim([
   // kalça kanadı ve kenarı
   ucgen(Ac,A,F,.0045),ucgen(Ac,F,C,.0045),ucgen(Ac,C,Bk,.0045),ucgen(Ac,Bk,P,.0045),ucgen(Ac,P,S,.006),
   cubuk(A,F,.0075),cubuk(F,C,.0085),cubuk(C,Bk,.008),cubuk(Bk,P,.0085),cubuk(A,Ac,.0065,.012),
   // kalça çukurunun gövdesi
   kure([.09,-.048,-.002],.031),
   // çatı kemiği (pubis) ve orta birleşim
   cubuk([.083,-.04,.022],[.018,-.066,.056],.0115,.008),cubuk([.011,-.062,.056],[.012,-.096,.05],.0095),
   // oturga kemiği ve alt kol
   cubuk([.09,-.062,-.016],[.062,-.11,-.028],.015,.012),kure([.06,-.112,-.026],.016),cubuk([.061,-.114,-.022],[.013,-.098,.046],.0078,.007)
  ],.012);
  // sağrı kemiği ve kuyruk
  const sagri=birlesim([ucgen([0,.014,-.04],[.05,.008,-.052],[0,-.088,-.07],.0075),cubuk([0,.012,-.03],[0,-.03,-.055],.019,.014),
   cubuk([0,-.03,-.058],[0,-.085,-.07],.012,.007),cubuk([0,-.088,-.07],[0,-.112,-.056],.0065,.0035)],.01);
  return p=>{const m=[Math.abs(p[0]),p[1],p[2]];
   let d=kaynas(yarim(m),sagri(m),.006);
   return -kaynas(-d,Math.hypot(m[0]-.103,m[1]+.055,m[2]-.004)-.027,.006)}; // uyluk başının oturduğu çukur
 }
 // --- uyluk (kalça eklemine göre; sol taraf, dışarısı +x) ---
 function uylukAlani(){
  const govde=birlesim([
   cubuk([0,0,0],[.04,-.03,-.007],.0145,.0165),                 // boyun (gövdeyle yaklaşık 125°)
   cubuk([.049,-.013,-.009],[.045,-.045,-.007],.015,.017),      // büyük çıkıntı
   kure([.028,-.068,-.017],.0095),                              // küçük çıkıntı
   sira([cubuk([.042,-.035,-.007],[.027,-.115,.01],.019,.0145),cubuk([.027,-.115,.01],[.013,-.225,.021],.0145,.0132), // öne doğru yay
    cubuk([.013,-.225,.021],[.003,-.33,.011],.0132,.0145),cubuk([.003,-.33,.011],[0,-.398,0],.0145,.026)]),
   sira([cubuk([.032,-.12,-.003],[.013,-.225,.0085],.0048,.0055),cubuk([.013,-.225,.0085],[.004,-.32,-.001],.0055,.0045)]), // arka sırt
   cubuk([-.021,-.41,-.004],[-.021,-.408,-.018],.022,.019),     // iç ve dış yumru
   cubuk([.021,-.41,-.004],[.021,-.408,-.018],.022,.019),
   cubuk([-.016,-.396,.012],[.019,-.396,.014],.013,.014)        // diz kapağı yüzü
  ],.014);
  const bas=kure([0,0,0],.023);
  return p=>Math.max(kaynas(govde(p),bas(p),.004),-cubuk([0,-.445,-.04],[0,-.4,-.03],.012)(p)); // yumrular arası oyuk
 }
 const ayna=g=>{const a=g.clone().scale(-1,1,1),i=a.index.array;for(let k=0;k<i.length;k+=3){const t=i[k+1];i[k+1]=i[k+2];i[k+2]=t}return a};
 let hazir=null;
 function uret(){
  const legen=ag(legenAlani(),[-.155,-.14,-.092],[.155,.095,.076],.0038);
  const sol=ag(uylukAlani(),[-.05,-.44,-.05],[.075,.03,.045],.0034);
  return{legen,Left:sol,Right:ayna(sol)};
 }
 function ciz(){
  hazir=hazir||uret();
  // kemik boyu değişirse biçimler esner
  const l=parca('Hips','Spine',hazir.legen.clone());l.scale.x=Math.abs(B.LeftUpLeg.position.x)/.095;
  for(const[y,s]of[['Left',1],['Right',-1]]){
   const m=parca(y+'UpLeg',y+'Leg',hazir[y].clone()),v=B[y+'Leg'].position;
   m.scale.y=v.length()/.43;m.quaternion.setFromUnitVectors(V(0,-1,0),v.clone().normalize())}
 }
 return{ciz};
}
