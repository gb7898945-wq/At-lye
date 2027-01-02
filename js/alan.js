// Mesafe alanı araçları: temel biçimler, yumuşak birleştirme ve yüzey ağı (surface nets).
export function alanAraclari(T){
 // --- temel biçimler (nokta [x,y,z] -> uzaklık) ---
 const cikar=(a,b)=>[a[0]-b[0],a[1]-b[1],a[2]-b[2]],ic=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],boy=a=>Math.hypot(a[0],a[1],a[2]);
 const kure=([x,y,z],r)=>p=>{const a=p[0]-x,b=p[1]-y,c=p[2]-z;return Math.sqrt(a*a+b*b+c*c)-r};
 // iki ucu farklı kalınlıkta çubuk
 const cubuk=([x,y,z],b,r1,r2=r1)=>{const u=b[0]-x,v=b[1]-y,w=b[2]-z,L=u*u+v*v+w*w;return p=>{const a=p[0]-x,c=p[1]-y,e=p[2]-z;
  let t=(a*u+c*v+e*w)/L;t=t>1?1:t>0?t:0;const m=a-u*t,n=c-v*t,o=e-w*t;return Math.sqrt(m*m+n*n+o*o)-(r1+(r2-r1)*t)}};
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
   const h0=i+X*(j+Y*k),ic0=d[h0]<0;
   if((d[h0+1]<0)===ic0&&(d[h0+X]<0)===ic0&&(d[h0+X+1]<0)===ic0&&(d[h0+X*Y]<0)===ic0&&(d[h0+X*Y+1]<0)===ic0&&(d[h0+X*Y+X]<0)===ic0&&(d[h0+X*Y+X+1]<0)===ic0)continue;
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
   const h0=i+X*(j+Y*k);if((d[h0]<0)===(d[h0+(e===0?1:e===1?X:X*Y)]<0))continue;
   const a=[i,j,k],u=(e+1)%3,v=(e+2)%3;if(!a[u]||!a[v])continue;
   const b=a.slice();b[e]++;const da=d[no(...a)];if(da<0===d[no(...b)]<0)continue;
   const c=(du,dv)=>{const m=a.slice();m[u]-=du;m[v]-=dv;return kose[no(...m)]};
   const q=[c(1,1),c(0,1),c(0,0),c(1,0)];if(da>=0)q.reverse();
   dizin.push(q[0],q[1],q[2],q[0],q[2],q[3])}
  const geo=new T.BufferGeometry();geo.setAttribute('position',new T.Float32BufferAttribute(yer,3));
  geo.setAttribute('normal',new T.Float32BufferAttribute(nor,3));geo.setIndex(dizin);return geo;
 }

 // yaklaşık elipsoit
 const elips=(c,r)=>p=>{const q=cikar(p,c),a=Math.hypot(q[0]/r[0],q[1]/r[1],q[2]/r[2]),b=Math.hypot(q[0]/r[0]**2,q[1]/r[1]**2,q[2]/r[2]**2);
  return b?a*(a-1)/b:-Math.min(...r)};
 return{kure,cubuk,ucgen,elips,kaynas,sira,birlesim,ag};
}
