// El: 8 bilek kemiği, ayrı biçimli tarak ve parmak kemikleri. Biçimler elle yazıldı.
import {alanAraclari} from './alan.js?v=2';
export function elKur(T,parca){
 const {elips,kure,birlesim,ag}=alanAraclari(T);
 // Bilek: [yukarıdan aşağı y, başparmak yönü z, avuca doğru, yarıçaplar (x,y,z), çıkıntı [x,y,z,r]]
 const BILEK=[
  // üst sıra: kayık, ay, üçgen, bezelye
  [-.011,.013,0,[.0065,.0062,.0078],[0,-.007,.004,.0038]],[-.0105,0,0,[.0065,.0056,.0062]],
  [-.012,-.011,0,[.006,.0055,.0055]],[-.014,-.015,.0075,[.0042,.0048,.0042]],
  // alt sıra: yamuk, yamuksu, başlı, çengelli
  [-.022,.017,.001,[.006,.0055,.0062],[.005,-.001,.002,.0032]],[-.0225,.0075,0,[.0055,.005,.0048]],
  [-.0215,-.002,0,[.0065,.0085,.0055],[0,.006,0,.0042]],[-.022,-.0125,0,[.006,.0065,.0058],[.007,-.003,0,.003]]
 ];
 let bilek=null;
 // tür: [taban, gövde, baş yarıçapı]
 const TUR={tarak:[.0068,.0036,.0058],bas:[.0085,.0047,.0068],ilk:[.0062,.0037,.0048],orta:[.005,.0031,.0041],uc:[.0042,.0023,.0027]};
 function kemik(ust,uc,vektor){
  const parmak=ust.match(/(Thumb|Index|Middle|Ring|Pinky)(\d)$/),u=vektor.length();
  let tur,bas=0;
  if(!parmak){if(uc.includes('Thumb'))return null;tur='tarak';bas=.019} // bilek → tarak: ilk kısım bilek kemikleri
  else{const [,ad,n]=parmak;tur=ad==='Thumb'?['bas','ilk','uc'][n-1]:['ilk','orta','uc'][n-1]}
  const [a,b,c]=TUR[tur],ince=uc.includes('Pinky')?.86:1,L=u-bas-.0016;
  const q=[[0,0],[a*.8,.02],[a,.07],[b*1.18,.22],[b,.5],[b*1.08,.7],[c*.82,.83],[c,.91],[c*.72,.975],[0,1]];
  return new T.LatheGeometry(q.map(([r,h])=>new T.Vector2(r*ince,bas+.0008+h*L)),10);
 }
 function ciz(){
  bilek=bilek||[['Left',1],['Right',-1]].map(([y,s])=>[y,BILEK.map(([py,pz,avuc,r,k])=>{
   const govde=elips([0,0,0],[r[0],r[1]*.75,r[2]]),f=k?birlesim([govde,kure([-k[0]*s,k[1],k[2]],k[3])],.003):govde;
   return{g:ag(f,[-.014,-.017,-.014],[.014,.017,.014],.0013),p:[(.0035*(-py/.022)-avuc)*s,py*.72,pz]}})]);
  for(const [y,liste] of bilek)for(const {g,p} of liste)parca(y+'Hand',y+'HandMiddle1',g.clone()).position.set(...p);
 }
 return{kemik,ciz};
}
