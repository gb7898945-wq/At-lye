// Kafatası, alt çene ve dişler. Ölçü (erkek): uzunluk ~18 cm, genişlik ~15 cm, elmacık ~13,5 cm.
// Baş kemiğine göre, metre. Hazır/lisanslı veri yok; biçimler elle yazıldı.
import {alanAraclari} from './alan.js?v=1';
export function kafaKur(T,parca,koyu){
 const {kure,cubuk,ucgen,elips,kaynas,sira,birlesim,ag}=alanAraclari(T);
 const ayna=f=>p=>f([Math.abs(p[0]),p[1],p[2]]); // sol yarıyı sağa yansıtır
 const oy=(f,bosluk,k)=>p=>-kaynas(-f(p),bosluk(p),k);
 function kafatasi(){
  // beyin kutusu; iki yanda şakak çukuru (elmacık yayı onun dışından geçer)
  const kutu=elips([0,.098,-.01],[.073,.064,.088]),sakak=elips([.082,.062,.024],[.03,.034,.038]);
  const dolu=ayna(birlesim([
   p=>-kaynas(-kutu(p),sakak(p),.012),
   elips([0,.094,.032],[.058,.056,.05]),         // alın
   elips([0,.064,-.006],[.05,.04,.055]),         // taban
   elips([0,.05,.056],[.034,.028,.03]),          // üst çene
   sira([cubuk([.026,.033,.064],[.016,.033,.076],.0065),cubuk([.016,.033,.076],[0,.033,.081],.0065)]), // diş yuvası kemeri
   cubuk([.004,.089,.081],[.044,.092,.066],.0075), // kaş kemeri
   cubuk([.047,.086,.062],[.05,.064,.064],.0065),  // göz çukuru dış kenarı
   cubuk([.012,.056,.08],[.046,.058,.064],.0075),  // göz çukuru alt kenarı
   kure([.046,.056,.059],.012),                    // elmacık
   sira([cubuk([.05,.055,.055],[.065,.057,.028],.0058,.0045),cubuk([.065,.057,.028],[.063,.059,-.006],.0045,.0055)]), // elmacık yayı
   cubuk([0,.082,.082],[0,.062,.093],.0065,.0045), // burun kemiği
   cubuk([.05,.052,-.014],[.048,.033,-.01],.011,.006) // meme çıkıntısı
  ],.012));
  const bosluk=ayna(p=>Math.min(
   elips([.0265,.073,.09],[.0185,.016,.034])(p),  // göz çukuru
   elips([0,.05,.092],[.0105,.015,.028])(p),      // burun boşluğu
   kure([.07,.052,-.008],.0065)(p),               // kulak deliği
   kure([0,.022,-.016],.019)(p)));                // büyük delik (omurilik)
  return ag(oy(dolu,bosluk,.005),[-.08,.012,-.108],[.08,.172,.106],.0031);
 }
 function cene(){
  const kemer=(y,r,z)=>sira([cubuk([0,y,.079+z],[.021,y,.07+z],r),cubuk([.021,y,.07+z],[.036,y+.002,.043],r),cubuk([.036,y+.002,.043],[.048,y+.011,.015],r)]);
  const f=ayna(birlesim([
   kemer(.001,.0078,0),kemer(.011,.0055,-.002),                 // gövde
   elips([0,0,.079],[.017,.01,.009]),                            // çene ucu
   ucgen([.048,.012,.013],[.056,.056,-.003],[.049,.05,.027],.0038),
   ucgen([.048,.012,.013],[.049,.05,.027],[.043,.012,.033],.0038), // çene kolu
   kure([.056,.058,-.003],.0068)                                 // eklem başı
  ],.008));
  return ag(f,[-.07,-.014,-.015],[.07,.07,.094],.0028);
 }
 function disler(){
  const liste=[];
  for(let i=-6;i<=6;i++)for(const [y,h] of [[.0255,.0095],[.0166,.0075]]){
   const a=Math.abs(i),g=new T.CylinderGeometry(a<2?.0027:.0029,a<2?.0022:.0026,h,7).scale(1,1,a<3?.65:1);
   if(y<.02)g.rotateX(Math.PI);
   liste.push({g,x:i*.0048,y,z:.0855-a*a*.00075,don:i*.09})}
  return liste;
 }
 let hazir=null;
 function ciz(){
  hazir=hazir||{ust:kafatasi(),alt:cene()};
  const ekle=(geo,m)=>{const p=parca('Head','HeadTop',geo);if(m)p.material=m;return p};
  ekle(hazir.ust.clone());ekle(hazir.alt.clone());
  for(const d of disler()){const p=ekle(d.g);p.position.set(d.x,d.y,d.z);p.rotation.y=d.don}
  // göz ve burun boşluğunun dibi (koyu, derinlik için)
  for(const x of [-.027,.027])ekle(new T.SphereGeometry(.012,12,10).scale(1,.85,.45),koyu).position.set(x,.073,.062);
  ekle(new T.SphereGeometry(.009,10,8).scale(.8,1.3,.5),koyu).position.set(0,.049,.07);
 }
 return{ciz};
}
