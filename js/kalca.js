// Leğen ve uyluk kemiği: mesafe alanı (yumuşak birleşen biçimler) + yüzey ağı. Açılışta bir kez üretilir.
// Ölçüler metre, erkek, boy 1.74. Hazır/lisanslı veri yok; biçimler elle yazıldı.
export function kalcaKur(T,B,parca){
 const V=(x,y,z)=>new T.Vector3(x,y,z);
 // --- temel biçimler (nokta [x,y,z] -> uzaklık) ---
 const cikar=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],ic=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],boy=a=>Math.hypot(a[0],a[1],a[2]);
 const kure=(c,r)=>p=>boy(cikar(p,c))-r;
 // iki ucu farklı kalınlıkta çubuk
 const cubuk=(a,b,r1,r2=r1)=>{const ab=cikar(b,a),L=ic(ab,ab);return p=>{const ap=cikar(p,a),t=Math.max(0,Math.min(1,ic(ap,ab)/L));
  return Math.hypot(ap[0]-ab[0]*t,ap[1]-ab[1]*t,ap[2]-ab[2]*t)-(r1+(r2-r1)*t)}};
 // kalınlığı olan üçgen plaka
 const ucgen=(a,b,c,r)=>{const ab=cikar(b,a),ac=cikar(c,a);
  const n=[ab[1]*ac[2]-ab[2]*ac[1],ab[2]*ac[0]-ab[0]*ac[2],ab[0]*ac[1]-ab[1]*ac[0]],nn=ic(n,n);
  const kenar=[cubuk(a,b,0),cubuk(b,c,0),cubuk(c,a,0)];
  return p=>{const ap=cikar(p,a),d00=ic(ab,ab),d01=ic(ab,ac),d11=ic(ac,ac),d20=ic(ap,ab),d21=ic(ap,ac),k=d00*d11-d01*d01;
   const v=(d11*d20-d01*d21)/k,w=(d00*d21-d01*d20)/k;
   return(v>=0&&w>=0&&v+w<=1?Math.abs(ic(ap,n))/Math.sqrt(nn):Math.min(kenar[0](p),kenar[1](p),kenar[2](p)))-r}};
 const kaynas=(a,b,k)=>{const h=Math.max(k-Math.abs(a-b),0)/k;return Math.min(a,b)-h*h*k/4};
 const sira=liste=>p=>Math.min(...liste.map(f=>f(p)));
 const birlesim=(liste,k)=>p=>{let d=1e9;for(const f of liste)d=kaynas(d,f(p),k);return d};

 // --- yüzey ağı (surface nets) ---
 function ag(f,alt,ust,h){
  const n=alt.map((a,i)=>Math.ceil((ust[i]-a)/h)+1),[X,Y,Z]=n,d=new Float32Array(X*Y*Z),no=(i,j,k)=>i+X*(j+Y*k);
  // yüzeyden uzak bloklar tek örnekle doldurulur (telefonda hız)
  const B4=4,nokta=(i,j,k)=>[alt[0]+i*h,alt[1]+j*h,alt[2]+k*h];
  for(let k=0;k<Z;k+=B4)for(let j=0;j<Y;j+=B4)for(let i=0;i<X;i+=B4){
   const orta=f(nokta(i+1.5,j+1.5,k+1.5)),uzak=Math.abs(orta)>h*5;
   for(let c=k;c<Math.min(Z,k+B4);c++)for(let b=j;b<Math.min(Y,j+B4);b++)for(let a=i;a<Math.min(X,i+B4);a++)d[no(a,b,c)]=uzak?orta:f(nokta(a,b,c))}
  const kose=new Int32Array(X*Y*Z).fill(-1),yer=[],nor=[],dizin=[];
  for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++){
   let sx=0,sy=0,sz=0,say=0;
   for(let e=0;e<3;e++)for(let u=0;u<2;u++)for(let v=0;v<2;v++){
    const a=[i,j,k];a[(e+1)%3]+=u;a[(e+2)%3]+=v;const b=a.slice();b[e]++;
    const da=d[no(...a)],db=d[no(...b)];if(da<0===db<0)continue;
    const t=da/(da-db);sx+=a[0]+(e===0?t:0);sy+=a[1]+(e===1?t:0);sz+=a[2]+(e===2?t:0);say++}
   if(!say)continue;
   const p=[alt[0]+sx/say*h,alt[1]+sy/say*h,alt[2]+sz/say*h],q=h*.5;
   const g=[0,1,2].map(e=>{const a=p.slice(),b=p.slice();a[e]+=q;b[e]-=q;return f(a)-f(b)}),L=boy(g)||1;
   kose[no(i,j,k)]=yer.length/3;yer.push(...p);nor.push(g[0]/L,g[1]/L,g[2]/L)}
  for(let k=0;k<Z-1;k++)for(let j=0;j<Y-1;j++)for(let i=0;i<X-1;i++)for(let e=0;e<3;e++){
   const a=[i,j,k],u=(e+1)%3,v=(e+2)%3;if(!a[u]||!a[v])continue;
   const b=a.slice();b[e]++;const da=d[no(...a)];if(da<0===d[no(...b)]<0)continue;
   const c=(du,dv)=>{const m=a.slice();m[u]-=du;m[v]-=dv;return kose[no(...m)]};
   const q=[c(1,1),c(0,1),c(0,0),c(1,0)];if(da>=0)q.reverse();
   dizin.push(q[0],q[1],q[2],q[0],q[2],q[3])}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(yer,3));
  geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));geo.setIndex(dizin);return geo;
 }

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
   sira([cubuk([.042,-.035,-.007],[.026,-.115,.002],.019,.0145),cubuk([.026,-.115,.002],[.012,-.23,.01],.0145,.0132),
    cubuk([.012,-.23,.01],[.002,-.35,.004],.0132,.0145),cubuk([.002,-.35,.004],[0,-.398,0],.0145,.026)]),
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
