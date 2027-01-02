// Kol ve bacak kemik uçları + diz kapağı. Ölçüler metre (erkek); biçimler elle yazıldı.
import {alanAraclari} from './alan.js?v=1';
export function uclarKur(T,B,parca){
 const {kure,cubuk,elips,birlesim,ag}=alanAraclari(T),V=(x,y,z)=>new T.Vector3(x,y,z);
 // Tarif: eklemden aşağı (-y) L boyunda; +x dışarı, +z ön
 const tarif={
  humerus:L=>[cubuk([0,-.02,0],[0,-.08,0],.017,.012),cubuk([0,-.08,0],[0,-L+.07,0],.012,.0105),
   cubuk([0,-L+.07,0],[0,-L+.025,0],.0105,.016),cubuk([-.026,-L+.018,-.003],[.022,-L+.02,0],.008),
   cubuk([-.012,-L+.006,.002],[.004,-L+.006,.002],.01),kure([.017,-L+.008,.006],.01),
   cubuk([.008,-.1,.001],[.006,-.145,.001],.0065,.004)], // deltoid pürtüğü
  ulna:L=>[cubuk([0,.018,-.012],[0,-.006,-.008],.009,.011),cubuk([0,-.006,-.008],[0,-.014,.007],.01,.005),
   cubuk([0,-.012,-.004],[0,-.08,-.002],.01,.007),cubuk([0,-.08,-.002],[0,-L*.6,-.003],.007,.0062),cubuk([0,-L*.6,-.003],[0,-L+.012,0],.0062,.0055),
   kure([0,-L+.008,0],.0085),cubuk([0,-L+.006,-.006],[0,-L-.006,-.007],.0035,.002)],
  radius:L=>[cubuk([0,-.012,0],[0,-.019,0],.0105),cubuk([0,-.022,0],[0,-.05,0],.006),kure([-.004,-.048,0],.0065),
   cubuk([0,-.05,0],[0,-L*.55,.0065],.0065,.0078),cubuk([0,-L*.55,.0065],[0,-L+.06,.002],.0078,.0082), // ulnadan dışa yay
   cubuk([0,-L+.06,.002],[0,-L+.014,0],.0082,.014),
   cubuk([-.006,-L+.012,.002],[.008,-L+.01,.002],.0095)],
  tibia:L=>[elips([0,-.017,-.002],[.039,.013,.027]),cubuk([0,-.018,0],[0,-.075,.004],.027,.014),
   kure([0,-.05,.021],.008),cubuk([0,-.07,.004],[-.005,-L*.55,.001],.0145,.012),cubuk([-.005,-L*.55,.001],[-.001,-L+.08,-.001],.012,.0115), // hafif S
   cubuk([-.001,-L+.08,-.001],[0,-L+.02,0],.0115,.021),
   cubuk([.001,-.055,.021],[-.005,-L*.5,.0115],.0065,.0042),cubuk([-.005,-L*.5,.0115],[-.006,-L+.09,.007],.0042,.003), // ön kenar
   cubuk([-.016,-L+.022,0],[-.019,-L-.006,0],.01,.007)],
  fibula:L=>[kure([0,-.04,0],.011),cubuk([0,-.045,0],[.0035,-L*.5,-.005],.0065,.0062),cubuk([.0035,-L*.5,-.005],[0,-L+.04,0],.0062,.0062),cubuk([0,-L+.04,0],[0,-L-.012,0],.0075,.0095)]
 };
 const hazir={},ayna=g=>{g.scale(-1,1,1);const i=g.index.array;for(let k=0;k<i.length;k+=3){const t=i[k+1];i[k+1]=i[k+2];i[k+2]=t}return g};
 const ASAGI=V(0,-1,0),Y=V(0,1,0);
 // Sonuç kemik() ile aynı düzende: +y boyunca, çağıran yön dönüşünü kendisi verir
 function kemikUc(tur,s,vektor){
  const u=vektor.length(),ad=tur+s;
  if(!hazir[ad]){const alt=[-.05,-u-.03,-.04],ust=[.05,.035,.04];
   const g=ag(birlesim(tarif[tur](u),.008),alt,ust,.003);hazir[ad]={g:s<0?ayna(g):g,u}}
  const yon=vektor.clone().normalize(),g=hazir[ad].g.clone().scale(1,u/hazir[ad].u,1);
  g.applyQuaternion(new T.Quaternion().setFromUnitVectors(ASAGI,yon));
  return g.applyQuaternion(new T.Quaternion().setFromUnitVectors(Y,yon).invert());
 }
 // Diz kapağı: uyluğa bağlı, diz bükümünün yarısını izler
 const grup={};let kapakGeo=null;
 function ciz(){
  kapakGeo=kapakGeo||ag(birlesim([elips([0,.004,0],[.022,.019,.01]),cubuk([0,-.006,0],[0,-.019,-.002],.009,.004)],.008),
   [-.03,-.03,-.018],[.03,.03,.018],.0028);
  for(const y of ['Left','Right']){
   let g=grup[y];
   if(!g){g=grup[y]=new T.Group();B[y+'UpLeg'].add(g);
    g.updateMatrixWorld=function(f){this.quaternion.identity().slerp(B[y+'Leg'].quaternion,.5);
     // bükümde diz kapağı uyluk yumrularının arasına oturur
     const t=Math.min(1,2*Math.acos(Math.min(1,Math.abs(B[y+'Leg'].quaternion.w)))/2.36);
     if(this.kapak)this.kapak.position.z=.037-.019*t;
     T.Group.prototype.updateMatrixWorld.call(this,f)}}
   g.position.copy(B[y+'Leg'].position);
   const m=parca(y+'Leg',y+'Foot',kapakGeo.clone());m.position.set(0,.004,.037);g.add(m);g.kapak=m}
 }
 return{kemikUc,ciz};
}
