// Bilge K1: kas bağlantıları. Her kas bir yol: başlangıç -> ara nokta(lar) -> bitiş.
// Noktalar [kemik, x, y, z]: sol taraf, dinlenme duruşunda metre. Sağ taraf aynalanır.
// Hazır/lisanslı veri yok; konumlar yaklaşık, elle yazıldı.
export const KASLAR=`
Boyun|Göğüs-köprücük-meme kası (SCM)|.009|Başı karşı yana çevirir, öne eğer|Spine2 .012 1.41 .085;Head .055 1.59 -.02
Sırt|Trapez üst|.011|Omzu yukarı kaldırır|Head .015 1.61 -.07;Neck .04 1.49 -.065;Shoulder .15 1.455 -.035
Sırt|Trapez orta|.01|Küreği ortaya çeker|Spine2 .004 1.4 -.085;Shoulder .17 1.45 -.055
Sırt|Trapez alt|.008|Küreği aşağı çeker|Spine1 .004 1.22 -.085;Shoulder .09 1.42 -.1
Sırt|Geniş sırt kası|.016|Kolu aşağı ve geriye çeker|Spine .005 1.1 -.075;Spine2 .12 1.25 -.07;Arm .185 1.36 -.005
Sırt|Omurga doğrultucu|.016|Gövdeyi dikleştirir|Hips .035 1 -.065;Spine .032 1.1 -.065;Spine1 .032 1.2 -.08;Spine2 .03 1.38 -.08
Gövde|Karın düz kası|.017|Gövdeyi öne büker|Hips .02 .925 .06;Spine .032 1.07 .085;Spine2 .035 1.23 .1
Gövde|Dış yan karın|.013|Gövdeyi yana büker ve döndürür|Spine2 .12 1.22 .045;Hips .075 .98 .06
Göğüs|Göğüs üst lifleri|.012|Kolu öne-yukarı kaldırır|Shoulder .075 1.43 .06;Arm .2 1.35 .01
Göğüs|Göğüs orta lifleri|.015|Kolu içe çeker|Spine2 .02 1.34 .1;Spine2 .11 1.35 .085;Arm .2 1.345 .008
Göğüs|Göğüs alt lifleri|.012|Kolu aşağı-içe çeker|Spine2 .03 1.25 .1;Spine2 .11 1.29 .08;Arm .198 1.365 .008
Omuz|Deltoid ön|.015|Kolu öne kaldırır|Shoulder .14 1.445 .03;Arm .2 1.425 .02;Arm .207 1.29 -.006
Omuz|Deltoid yan|.017|Kolu yana kaldırır|Shoulder .185 1.46 -.02;Arm .228 1.42 -.02;Arm .213 1.29 -.02
Omuz|Deltoid arka|.014|Kolu geriye çeker|Shoulder .14 1.45 -.08;Arm .2 1.42 -.062;Arm .207 1.29 -.033
Kol|Pazı (biceps)|.022|Dirseği büker|Shoulder .16 1.43 .005;Arm .2 1.38 .02;Arm .222 1.23 .022;ForeArm .24 1.085 -.006
Kol|Pazı altı (brachialis)|.014|Dirseği büker|Arm .218 1.26 -.004;ForeArm .235 1.095 -.012
Kol|Arka kol (triceps)|.022|Dirseği açar|Shoulder .15 1.41 -.045;Arm .21 1.28 -.06;Arm .234 1.15 -.05;ForeArm .237 1.135 -.055
Ön kol|Kol-kirişkemiği kası|.013|Dirseği büker|Arm .236 1.18 -.01;ForeArmTwist .285 .915 .014
Ön kol|İçe çevirici (pronator)|.009|Ön kolu içe çevirir|Arm .215 1.14 -.022;ForeArmTwist .265 1.02 .01
Ön kol|El bükücüler|.016|Bileği avuca büker|Arm .215 1.135 -.03;ForeArm .242 1.02 .008;Hand .281 .85 .012
Ön kol|El açıcılar|.014|Bileği geriye açar|Arm .255 1.14 -.032;ForeArm .266 1.02 -.032;Hand .29 .85 -.012
Kalça|Büyük kalça kası|.032|Kalçayı açar (kalkma, tırmanma)|Hips .03 .99 -.075;Hips .09 .92 -.085;UpLeg .12 .82 -.022
Kalça|Orta kalça kası|.022|Bacağı yana açar|Hips .11 1.035 -.03;UpLeg .132 .91 -.012
Kalça|Bel-kalça bükücü (iliopsoas)|.016|Uyluğu öne kaldırır|Spine .025 1.09 -.01;Hips .07 .945 .045;UpLeg .09 .86 .008
Uyluk|Ön uyluk düz kası|.022|Dizi açar, kalçayı büker|Hips .11 .965 .035;UpLeg .1 .72 .066;Leg .095 .515 .05;Leg .095 .44 .03
Uyluk|Dış geniş kas|.026|Dizi açar|UpLeg .135 .87 0;UpLeg .138 .68 .022;Leg .1 .515 .047
Uyluk|İç geniş kas|.022|Dizi açar|UpLeg .085 .75 .022;UpLeg .065 .6 .035;Leg .09 .515 .047
Uyluk|Dış arka uyluk|.019|Dizi büker, kalçayı açar|Hips .07 .89 -.03;UpLeg .115 .7 -.056;Leg .125 .46 -.022
Uyluk|İç arka uyluk|.019|Dizi büker, kalçayı açar|Hips .06 .885 -.025;UpLeg .075 .7 -.056;Leg .065 .46 -.018
Uyluk|İç çekici (adductor)|.024|Bacağı içe çeker|Hips .025 .895 .025;UpLeg .092 .68 0
Uyluk|Terzi kası|.01|Bacağı büküp dışa döndürür|Hips .125 1.01 .01;UpLeg .08 .75 .056;UpLeg .045 .57 .005;Leg .08 .45 .018
Baldır|İkiz baldır dış|.019|Topuğu kaldırır, dizi büker|UpLeg .12 .52 -.032;Leg .12 .38 -.06;Leg .096 .2 -.045;Foot .095 .055 -.07
Baldır|İkiz baldır iç|.02|Topuğu kaldırır, dizi büker|UpLeg .07 .52 -.032;Leg .07 .37 -.062;Leg .094 .2 -.045;Foot .095 .055 -.07
Baldır|Derin baldır (soleus)|.018|Topuğu kaldırır|Leg .1 .43 -.03;Leg .095 .28 -.05;Foot .095 .055 -.07
Baldır|Ön kaval kası|.012|Ayağı yukarı çeker|Leg .12 .44 .015;Leg .112 .26 .026;Leg .085 .12 .016;Foot .072 .04 .06
`.trim().split('\n').map(s=>{const [grup,ad,r,is,yol]=s.split('|');
 return{grup,ad,r:+r,is,yol:yol.split(';').map(n=>{const [k,...p]=n.split(' ');return[k,...p.map(Number)]})}});

const ORTAK=/^(Hips|Spine|Spine1|Spine2|Neck|Neck1|Head)$/;
const COCUK={Spine:'Spine1',Spine1:'Spine2',Spine2:'Neck',Shoulder:'Arm',Arm:'ForeArm',ForeArm:'Hand',UpLeg:'Leg',Leg:'Foot'};

export function kasKur(T,sahne,B,K){
 const Y=new T.Vector3(0,1,0), kaslar=[];
 // dinlenme duruşunda (dönmesiz) bir kemiğin dünya konumu, güncel kemik boylarıyla
 const dinKonum=b=>{const v=new T.Vector3();for(;b&&b.isBone;b=b.parent)v.add(b.position);return v};
 const igGeo=new T.LatheGeometry([[0,0],[.25,.06],[.75,.25],[1,.5],[.75,.75],[.25,.94],[0,1]].map(([x,y])=>new T.Vector2(x,y)),10);
 const kirisGeo=new T.CylinderGeometry(1,1,1,6).translate(0,.5,0);
 const grup=new T.Group();sahne.add(grup);
 for(const k of KASLAR)for(const [y,s] of [['Left',1],['Right',-1]]){
  const noktalar=k.yol.map(([ad,x,h,z])=>{
   const ana=ORTAK.test(ad)?ad:y+ad, w=new T.Vector3(x*s,h,z);
   // burulma kemiğinin dinlenme yeri üst kemikten hesaplanır
   const temel=ad==='ForeArmTwist'?K[y+'ForeArm'].p.clone().lerp(K[y+'Hand'].p,.7):K[ana].p;
   const o=w.sub(temel), c=COCUK[ad]&&(ORTAK.test(ad)?COCUK[ad]:y+COCUK[ad]);
   let eks=null,t=0;
   if(c){eks=K[c].p.clone().sub(K[ana].p);t=o.dot(eks)/eks.lengthSq()}
   return{b:B[ana],o,c,eks,t,yer:new T.Vector3(),din:new T.Vector3()}});
  const mat=new T.MeshStandardMaterial({color:0x9c4a42,roughness:.8,transparent:true,opacity:.85});
  const parca=noktalar.slice(1).map(()=>{const m=new T.Mesh(igGeo,mat);grup.add(m);return m});
  kaslar.push({...k,yan:y==='Left'?'Sol':'Sağ',noktalar,parca,mat,oran:1});
 }
 // arayüz
 const kutu=document.createElement('div');kutu.style.cssText='padding:0 12px 16px';
 kutu.innerHTML='<div class="sira" style="padding:0 0 8px"><button class="secili">Kas: açık</button><select style="background:#48484b;color:#eae6da;font:inherit;border-radius:6px"><option value="">Tüm kaslar</option></select></div><div style="line-height:1.5"></div>';
 document.body.append(kutu);
 const dugme=kutu.querySelector('button'),sec=kutu.querySelector('select'),yazi=kutu.lastElementChild;
 KASLAR.forEach((k,i)=>sec.add(new Option(k.grup+': '+k.ad,i)));
 dugme.onclick=()=>{grup.visible=!grup.visible;dugme.textContent='Kas: '+(grup.visible?'açık':'kapalı');dugme.classList.toggle('secili',grup.visible)};
 const notr=new T.Color(0x9c4a42),kisa=new T.Color(0xff8a1e),uzun=new T.Color(0x3d7fe0),d=new T.Vector3();
 let son=0;
 function guncelle(){
  sahne.updateMatrixWorld();const secili=sec.value===''?null:KASLAR[sec.value].ad;
  for(const k of kaslar){let boy=0,din=0,uzunI=0,enUzun=0;
   k.noktalar.forEach((n,i)=>{d.copy(n.o);if(n.c)d.addScaledVector(B[n.c].position.clone().sub(n.eks),n.t);
    n.din.copy(dinKonum(n.b)).add(d);n.yer.copy(d).applyMatrix4(n.b.matrixWorld);
    if(i){const p=k.noktalar[i-1],u=n.yer.distanceTo(p.yer);boy+=u;din+=n.din.distanceTo(p.din);if(u>enUzun){enUzun=u;uzunI=i-1}}});
   k.oran=boy/din;
   const sisme=Math.min(1.35,Math.max(.75,1/Math.sqrt(k.oran))); // hacim korunur: kısalan kalınlaşır
   k.mat.color.copy(notr).lerp(k.oran<1?kisa:uzun,Math.min(1,Math.abs(k.oran-1)*6));
   k.mat.opacity=!secili||secili===k.ad?.85:.08;
   k.parca.forEach((m,i)=>{const a=k.noktalar[i].yer,b=k.noktalar[i+1].yer;d.subVectors(b,a);const u=d.length();
    const karin=i===uzunI,r=karin?k.r*sisme:k.r*.28;
    m.geometry=karin?igGeo:kirisGeo;m.position.copy(a);m.quaternion.setFromUnitVectors(Y,d.divideScalar(u||1));m.scale.set(r,u,r)});
  }
  if(performance.now()-son<250)return;son=performance.now();
  const yuzde=k=>k.yan+' '+k.ad+' %'+Math.round(Math.abs(k.oran-1)*100);
  if(secili){const k=KASLAR[sec.value];
   yazi.textContent=k.is+'. Bağlantı: '+[...new Set(k.yol.map(n=>n[0]))].join(' → ')+'. '+kaslar.filter(x=>x.ad===secili).map(x=>x.yan+' boy %'+Math.round(x.oran*100)).join(', ');return}
  const s=[...kaslar].sort((a,b)=>a.oran-b.oran),k=s.filter(x=>x.oran<.97).slice(0,4),u=s.reverse().filter(x=>x.oran>1.03).slice(0,4);
  yazi.textContent=k.length||u.length?'Kısalan (turuncu): '+(k.map(yuzde).join(', ')||'yok')+'. Uzayan (mavi): '+(u.map(yuzde).join(', ')||'yok'):'Bir eklemi oynat: kısalan ve uzayan kaslar burada yazar.';
 }
 return{guncelle,kaslar};
}
