// Ayak: 7 ayak bileği (tarsal) kemiği, kemerli tarak kemikleri, parmak kemikleri. Biçimler elle yazıldı.
import {alanAraclari} from './alan.js?v=1';
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export function ayakKur(T,B,parca){
 const {kure,cubuk,elips,birlesim,ag}=alanAraclari(T),V=(x,y,z)=>new T.Vector3(x,y,z);
 // ayak bileği eklemine göre; +x dışarı, +z ön
 const TARSAL=[
  [elips([0,-.017,.002],[.018,.016,.024]),cubuk([-.002,-.022,.014],[-.009,-.029,.031],.011,.01)],   // aşık
  [cubuk([.006,-.052,-.042],[.006,-.047,-.012],.019,.015),cubuk([.006,-.047,-.012],[.017,-.045,.022],.015,.01),
   cubuk([.002,-.044,-.012],[-.012,-.038,.004],.009,.006)],                                           // topuk
  [elips([-.013,-.033,.043],[.017,.013,.009])],                                                       // sandal
  [elips([.021,-.049,.043],[.012,.012,.017])],                                                        // küp
  [elips([-.023,-.043,.059],[.0085,.014,.012])],[elips([-.0085,-.037,.059],[.0065,.011,.009])],       // iç, orta kama
  [elips([.0055,-.041,.059],[.0068,.011,.01])]                                                        // dış kama
 ];
 // tarak kemiği tabanları (1-5): ortası yüksek enine kemer
 const TABAN=[[-.023,-.045,.072],[-.009,-.039,.069],[.005,-.043,.07],[.018,-.049,.063],[.029,-.056,.056]];
 const cubukGeo=(a,b,c,bas,L,n=10)=>new T.LatheGeometry([[0,0],[a*.8,.02],[a,.08],[b*1.15,.24],[b,.52],[b*1.08,.72],[c,.9],[c*.72,.975],[0,1]]
  .map(([r,h])=>new T.Vector2(r,bas+h*L)),n);
 function kemik(ust,ad,v){
  if(ust.endsWith('Foot'))return null; // tarak kemikleri ciz() içinde, tabandan başlar
  const [,no,n]=ust.match(/Toe(\d)_(\d)$/),u=v.length(),k=no==='1'?1.45:no==='5'?.85:1;
  const yap=(bas,L)=>cubukGeo(.0055*k,.0033*k,.0046*k,bas+.0006,L-.0012);
  if(n==='1'||no==='1')return yap(0,u);
  return mergeGeometries([yap(0,u*.58),yap(u*.58,u*.42)]); // 2-5: orta + uç (tek eklemle birlikte döner)
 }
 const ayna=g=>{g.scale(-1,1,1);const i=g.index.array;for(let k=0;k<i.length;k+=3){const t=i[k+1];i[k+1]=i[k+2];i[k+2]=t}return g};
 let hazir=null;
 function ciz(){
  hazir=hazir||TARSAL.map(f=>ag(birlesim(f,.006),[-.04,-.076,-.066],[.044,.006,.078],.0022));
  for(const [y,s] of [['Left',1],['Right',-1]]){
   for(const g of hazir)parca(y+'Foot',y+'Toe3_1',s<0?ayna(g.clone()):g.clone());
   TABAN.forEach(([x,py,z],i)=>{
    const ad=y+'Toe'+(i+1)+'_1',taban=V(x*s,py,z),yon=B[ad].position.clone().sub(taban),k=i?1:1.55;
    const m=parca(y+'Foot',ad,cubukGeo(.0068*k,.0037*k,.0056*k,0,yon.length()-.001));
    m.position.copy(taban);m.quaternion.setFromUnitVectors(V(0,1,0),yon.normalize())})}
 }
 return{kemik,ciz};
}
