// Görünüm ve hız: girinti gölgesi + hafif leke (köşe rengi), ışık, aynı kemikteki parçaları birleştirme.
import {mergeGeometries} from 'three/addons/utils/BufferGeometryUtils.js';
export function gorunumKur(T,sahne,mat){
 mat.color.set(0xe6dcc2);mat.roughness=.8;mat.vertexColors=true;
 const gunes=new T.DirectionalLight(0xfff4e0,1.5);gunes.position.set(1.5,3,2);sahne.add(gunes);
 function boyaKose(g){
  const p=g.attributes.position,n=g.attributes.normal,N=p.count,top=new Float32Array(N),say=new Uint16Array(N),ix=g.index&&g.index.array;
  if(ix)for(let t=0;t<ix.length;t+=3)for(let e=0;e<3;e++){
   const a=ix[t+e];for(const b of [ix[t+(e+1)%3],ix[t+(e+2)%3]]){
    const x=p.getX(b)-p.getX(a),y=p.getY(b)-p.getY(a),z=p.getZ(b)-p.getZ(a),L=Math.hypot(x,y,z);
    if(L>1e-6){top[a]+=(x*n.getX(a)+y*n.getY(a)+z*n.getZ(a))/L;say[a]++}}}
  const renk=new Float32Array(N*3);
  for(let i=0;i<N;i++){
   const oyuk=say[i]?Math.min(.45,Math.max(0,top[i]/say[i])*1.8):0;
   const leke=.06*Math.abs(Math.sin(p.getX(i)*230+1)*Math.sin(p.getY(i)*170+2)*Math.sin(p.getZ(i)*200+3));
   const v=1-oyuk-leke;renk.set([v,v*(1-oyuk*.12),v*(1-oyuk*.25)],i*3)}
  g.setAttribute('color',new T.BufferAttribute(renk,3));
 }
 // Biçimi sonradan değişen (kaburga, köprücük: TubeGeometry) ve hariç tutulan parçalar birleştirilmez
 function uygula(parcalar,haric){
  const kume=new Map(),sonuc=[];
  for(const m of parcalar){
   if(m.material===mat)boyaKose(m.geometry);
   if(haric.has(m)||m.geometry.type==='TubeGeometry'){sonuc.push(m);continue}
   const k=[m.parent.uuid,m.userData.j,m.userData.c,m.material.uuid,!!m.geometry.index].join();
   kume.has(k)?kume.get(k).push(m):kume.set(k,[m])}
  for(const liste of kume.values()){
   if(liste.length<2){sonuc.push(liste[0]);continue}
   const geo=mergeGeometries(liste.map(m=>{m.updateMatrix();const g=m.geometry.clone().applyMatrix4(m.matrix);g.deleteAttribute('uv');return g}));
   if(!geo){sonuc.push(...liste);continue}
   const ilk=liste[0],yeni=new T.Mesh(geo,ilk.material);yeni.userData={...ilk.userData};ilk.parent.add(yeni);sonuc.push(yeni);
   for(const m of liste){m.removeFromParent();m.geometry.dispose()}}
  return sonuc;
 }
 return{uygula};
}
