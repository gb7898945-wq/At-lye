// Bilge K1: kas bağlantıları. Her kas bir yol: başlangıç -> ara nokta(lar) -> bitiş.
// Noktalar [kemik, x, y, z]: sol taraf, dinlenme duruşunda metre. Sağ taraf aynalanır.
// Hazır/lisanslı veri yok; konumlar yaklaşık, elle yazıldı.
export const KASLAR=`
Boyun|Göğüs-köprücük-meme kası (SCM)|.009|Başı karşı yana çevirir, öne eğer|Spine2 .016 1.406 .082;Head .047 1.604 -.013
Sırt|Trapez üst|.011|Omzu yukarı kaldırır|Head .012 1.622 -.062;Neck .04 1.49 -.065;Shoulder .147 1.452 -.032
Sırt|Trapez orta|.01|Küreği ortaya çeker|Spine2 .004 1.4 -.085;Shoulder .17 1.45 -.055
Sırt|Trapez alt|.008|Küreği aşağı çeker|Spine1 .004 1.22 -.085;Shoulder .09 1.42 -.1
Sırt|Geniş sırt kası|.016|Kolu aşağı ve geriye çeker|Spine .007 1.099 -.086;Spine2 .12 1.25 -.07;Arm .185 1.36 -.005
Sırt|Omurga doğrultucu|.016|Gövdeyi dikleştirir|Hips .035 1 -.065;Spine .032 1.1 -.065;Spine1 .032 1.2 -.08;Spine2 .041 1.374 -.071
Gövde|Karın düz kası|.017|Gövdeyi öne büker|Hips .02 .925 .06;Spine .032 1.07 .085;Spine2 .039 1.24 .087
Gövde|Dış yan karın|.013|Gövdeyi yana büker ve döndürür|Spine2 .112 1.215 .044;Hips .104 .988 .036
Göğüs|Göğüs üst lifleri|.012|Kolu öne-yukarı kaldırır|Shoulder .075 1.43 .06;Arm .198 1.35 -.004
Göğüs|Göğüs orta lifleri|.015|Kolu içe çeker|Spine2 .016 1.345 .095;Spine2 .11 1.35 .085;Arm .199 1.347 -.004
Göğüs|Göğüs alt lifleri|.012|Kolu aşağı-içe çeker|Spine2 .028 1.247 .089;Spine2 .11 1.29 .08;Arm .195 1.365 -.004
Omuz|Deltoid ön|.015|Kolu öne kaldırır|Shoulder .14 1.445 .03;Arm .2 1.425 .02;Arm .207 1.29 -.006
Omuz|Deltoid yan|.017|Kolu yana kaldırır|Shoulder .185 1.46 -.02;Arm .228 1.42 -.02;Arm .213 1.29 -.02
Omuz|Deltoid arka|.014|Kolu geriye çeker|Shoulder .142 1.447 -.082;Arm .2 1.42 -.062;Arm .207 1.29 -.033
Kol|Pazı (biceps)|.022|Dirseği büker|Shoulder .16 1.43 .005;Arm .2 1.38 .02;Arm .222 1.23 .022;ForeArm .24 1.085 -.006
Kol|Pazı altı (brachialis)|.014|Dirseği büker|Arm .215 1.259 -.008;ForeArm .235 1.095 -.012
Kol|Arka kol (triceps)|.022|Dirseği açar|Shoulder .15 1.41 -.045;Arm .21 1.28 -.06;Arm .234 1.15 -.05;ForeArm .237 1.135 -.055
Ön kol|Kol-kirişkemiği kası|.013|Dirseği büker|Arm .236 1.18 -.01;ForeArmTwist .285 .915 .014
Ön kol|İçe çevirici (pronator)|.009|Ön kolu içe çevirir|Arm .215 1.14 -.022;ForeArmTwist .265 1.02 .01
Ön kol|El bükücüler|.016|Bileği avuca büker|Arm .215 1.135 -.03;ForeArm .242 1.02 .008;Hand .281 .85 .012
Ön kol|El açıcılar|.014|Bileği geriye açar|Arm .255 1.14 -.032;ForeArm .266 1.02 -.032;Hand .29 .85 -.012
Kalça|Büyük kalça kası|.032|Kalçayı açar (kalkma, tırmanma)|Hips .039 .993 -.07;Hips .09 .92 -.085;UpLeg .12 .819 -.011
Kalça|Orta kalça kası|.022|Bacağı yana açar|Hips .11 1.035 -.03;UpLeg .127 .919 -.025
Kalça|Bel-kalça bükücü (iliopsoas)|.016|Uyluğu öne kaldırır|Spine .025 1.09 -.01;Hips .07 .945 .045;UpLeg .12 .862 -.022
Uyluk|Ön uyluk düz kası|.022|Dizi açar, kalçayı büker|Hips .109 .971 .028;UpLeg .1 .72 .066;Leg .095 .515 .05;Leg .095 .44 .03
Uyluk|Dış geniş kas|.026|Dizi açar|UpLeg .149 .865 .012;UpLeg .138 .68 .022;Leg .1 .515 .047
Uyluk|İç geniş kas|.022|Dizi açar|UpLeg .096 .747 .02;UpLeg .065 .6 .035;Leg .09 .515 .047
Uyluk|Dış arka uyluk|.019|Dizi büker, kalçayı açar|Hips .07 .89 -.03;UpLeg .115 .7 -.056;Leg .125 .46 -.022
Uyluk|İç arka uyluk|.019|Dizi büker, kalçayı açar|Hips .06 .885 -.025;UpLeg .075 .7 -.056;Leg .065 .46 -.018
Uyluk|İç çekici (adductor)|.024|Bacağı içe çeker|Hips .026 .889 .027;UpLeg .092 .68 0
Uyluk|Terzi kası|.01|Bacağı büküp dışa döndürür|Hips .125 1.01 .01;UpLeg .08 .75 .056;UpLeg .045 .57 .005;Leg .08 .45 .018
Baldır|İkiz baldır dış|.019|Topuğu kaldırır, dizi büker|UpLeg .12 .52 -.032;Leg .12 .38 -.06;Leg .096 .2 -.045;Foot .095 .055 -.07
Baldır|İkiz baldır iç|.02|Topuğu kaldırır, dizi büker|UpLeg .07 .52 -.032;Leg .07 .37 -.062;Leg .094 .2 -.045;Foot .095 .055 -.07
Baldır|Derin baldır (soleus)|.018|Topuğu kaldırır|Leg .095 .431 -.02;Leg .095 .28 -.05;Foot .095 .055 -.07
Baldır|Ön kaval kası|.012|Ayağı yukarı çeker|Leg .109 .442 .01;Leg .112 .26 .026;Leg .085 .12 .016;Foot .072 .04 .06
Kürek|Ön dişli kas (üst)|.009|Küreği öne çeker, göğse bastırır|Spine2 .1 1.375 .02;Spine2 .118 1.38 -.045;Scapula .076 1.41 -.09
Kürek|Ön dişli kas (orta)|.01|Küreği öne çeker (yayı iten kol)|Spine2 .12 1.305 .02;Spine2 .128 1.325 -.045;Scapula .08 1.36 -.092
Kürek|Ön dişli kas (alt)|.01|Küreği yukarı döndürür|Spine1 .118 1.235 .02;Spine2 .128 1.26 -.045;Scapula .095 1.3 -.084
Kürek|Küçük eşkenar kas|.007|Küreği omurgaya çeker|Neck .006 1.472 -.072;Scapula .07 1.42 -.097
Kürek|Büyük eşkenar kas|.01|Küreği omurgaya çeker (yay germe)|Spine2 .006 1.405 -.088;Scapula .078 1.335 -.096
Kürek|Kürek kaldırıcı|.007|Küreği yukarı çeker|Neck1 .022 1.545 -.02;Neck .045 1.49 -.06;Scapula .072 1.44 -.088
Omuz|Diken üstü kas|.01|Kolu yana kaldırmayı başlatır|Scapula .088 1.432 -.094;Scapula .15 1.458 -.045;Arm .196 1.445 -.022
Omuz|Diken altı kas|.015|Kolu dışa döndürür|Scapula .09 1.375 -.108;Scapula .14 1.395 -.07;Arm .199 1.42 -.042
Omuz|Küçük yuvarlak kas|.007|Kolu dışa döndürür|Scapula .118 1.348 -.082;Scapula .156 1.385 -.062;Arm .197 1.402 -.04
Omuz|Büyük yuvarlak kas|.012|Kolu geriye ve içe çeker|Scapula .098 1.292 -.094;Scapula .15 1.345 -.055;Arm .186 1.36 -.012
Omuz|Kürek altı kası|.013|Kolu içe döndürür|Scapula .085 1.365 -.09;Scapula .14 1.385 -.048;Arm .174 1.408 -.006
El|İşaret parmağı bükücü|.008|İşaret parmağını büker|Arm .215 1.135 -.02;ForeArm .246 1 0.008;Hand .27 .87 0.009;HandIndex1 0.287 0.79 0.028;HandIndex2 0.291 0.758 0.03;HandIndex3 0.294 0.736 0.031
El|İşaret parmağı açıcı|.007|İşaret parmağını açar|Arm .255 1.14 -.028;ForeArm .262 1 -0.007;Hand .292 .875 0.009;HandIndex1 0.303 0.79 0.028;HandIndex2 0.307 0.758 0.03;HandIndex3 0.31 0.736 0.031
El|Orta parmağı bükücü|.008|Orta parmağını büker|Arm .215 1.135 -.02;ForeArm .246 1 0.002;Hand .27 .87 0.003;HandMiddle1 0.287 0.785 0.009;HandMiddle2 0.291 0.751 0.009;HandMiddle3 0.294 0.727 0.009
El|Orta parmağı açıcı|.007|Orta parmağını açar|Arm .255 1.14 -.028;ForeArm .262 1 -0.013;Hand .292 .875 0.003;HandMiddle1 0.303 0.785 0.009;HandMiddle2 0.307 0.751 0.009;HandMiddle3 0.31 0.727 0.009
El|Yüzük parmağı bükücü|.008|Yüzük parmağını büker|Arm .215 1.135 -.02;ForeArm .246 1 -0.003;Hand .27 .87 -0.004;HandRing1 0.287 0.787 -0.011;HandRing2 0.291 0.754 -0.012;HandRing3 0.294 0.732 -0.013
El|Yüzük parmağı açıcı|.007|Yüzük parmağını açar|Arm .255 1.14 -.028;ForeArm .262 1 -0.018;Hand .292 .875 -0.004;HandRing1 0.303 0.787 -0.011;HandRing2 0.307 0.754 -0.012;HandRing3 0.31 0.732 -0.013
El|Serçe parmağı bükücü|.008|Serçe parmağını büker|Arm .215 1.135 -.02;ForeArm .246 1 -0.009;Hand .27 .87 -0.01;HandPinky1 0.287 0.793 -0.03;HandPinky2 0.291 0.768 -0.032;HandPinky3 0.294 0.75 -0.034
El|Serçe parmağı açıcı|.007|Serçe parmağını açar|Arm .255 1.14 -.028;ForeArm .262 1 -0.024;Hand .292 .875 -0.01;HandPinky1 0.303 0.793 -0.03;HandPinky2 0.307 0.768 -0.032;HandPinky3 0.31 0.75 -0.034
El|Başparmak uzun bükücü|.008|Başparmağı büker (zihgir çekişi)|ForeArm .245 1.05 -.008;Hand .268 .872 .012;HandThumb1 0.267 0.837 0.036;HandThumb2 0.265 0.806 0.051;HandThumb3 0.264 0.78 0.059
El|Başparmak uzun açıcı|.006|Başparmağı açar (bırakış)|ForeArm .255 1.01 -.028;Hand .292 .875 .01;HandThumb1 0.281 0.837 0.036;HandThumb2 0.279 0.806 0.051;HandThumb3 0.278 0.78 0.059
El|Başparmak kabartısı|.009|Başparmağı avuca karşı getirir|Hand .272 .862 .012;HandThumb1 .267 .836 .036;HandThumb2 .265 .815 .049
El|Başparmak yaklaştırıcı|.007|Başparmağı işaret parmağına bastırır (zihgir kilidi)|Hand .286 .828 .01;HandThumb2 .267 .813 .048
`.trim().split('\n').map(s=>{const [grup,ad,r,is,yol]=s.split('|');
 return{grup,ad,r:+r,is,yol:yol.split(';').map(n=>{const [k,...p]=n.split(' ');return[k,...p.map(Number)]})}});

// Sarma yüzeyleri (sol ad; sağ aynalanır): eklemde kas yolu bu küre/silindirin içinden geçemez.
// [taşıyan kemik, eklem kemiği, kayma, yarıçap, yarı boy (silindir; 0 = küre), {kas adı: 1 ön, -1 arka, 0 yansız}]
const SARMA=[
 ['UpLeg','Leg',[0,.012,-.006],.034,.065,{'Ön uyluk düz kası':1,'Dış geniş kas':1,'İç geniş kas':1,'Dış arka uyluk':-1,'İç arka uyluk':-1,'İkiz baldır dış':-1,'İkiz baldır iç':-1}],
 ['Arm','ForeArm',[0,.004,0],.025,.045,{'Pazı (biceps)':1,'Pazı altı (brachialis)':1,'Kol-kirişkemiği kası':1,'Arka kol (triceps)':-1}],
 ['Shoulder','Arm',[0,-.004,0],.033,0,{'Deltoid ön':0,'Deltoid yan':0,'Deltoid arka':0,'Pazı (biceps)':0,'Diken üstü kas':0,'Diken altı kas':0,'Küçük yuvarlak kas':0,'Kürek altı kası':0}],
 ['Hips','UpLeg',[0,0,0],.036,0,{'Büyük kalça kası':-1,'Bel-kalça bükücü (iliopsoas)':1,'Ön uyluk düz kası':1}]
];

const ORTAK=/^(Hips|Spine|Spine1|Spine2|Neck|Neck1|Head)$/;
const COCUK={Spine:'Spine1',Spine1:'Spine2',Spine2:'Neck',Shoulder:'Arm',Arm:'ForeArm',ForeArm:'Hand',UpLeg:'Leg',Leg:'Foot'};

export function kasKur(T,sahne,B,K,kurekte){
 const Y=new T.Vector3(0,1,0), kaslar=[];
 // dinlenme duruşunda (dönmesiz) bir kemiğin dünya konumu, güncel kemik boylarıyla
 const dinKonum=b=>{const v=new T.Vector3();for(;b&&b.isBone;b=b.parent)v.add(b.position);return v};
 const ADIM=8, HALKA=8; // her parça için örnek sayısı, kesit köşe sayısı
 // kas karnı: yolun hangi bölümü etli (gerisi kiriş) [baş, son]; yaklaşık
 const KARIN=[[/parmağı|Başparmak uzun/,.12,.5],[/İkiz/,.02,.55],[/soleus|Ön kaval/,.05,.7],[/El |Pronator|pronator|Kol-kiriş/,.04,.58],
  [/Pazı \(/,.14,.8],[/triceps/,.06,.72],[/arka uyluk/,.1,.72],[/Ön uyluk/,.08,.8],[/kabartısı|yaklaştırıcı|Terzi/,0,1]];
 // yassı kaslar: en/kalınlık oranı (kesit alanı aynı kalır)
 const YASSI=[[/Trapez|Geniş sırt|Göğüs|Karın|yan karın|Ön dişli|eşkenar/,2.4],[/Deltoid|Büyük kalça|Orta kalça|Diken altı|Kürek altı|Terzi/,1.7]];
 // İğ biçimi: 0..1 boyunca yarıçap oranı
 const profil=t=>Math.max(.12,Math.sin(Math.PI*t));
 // Çarpışma kapsülleri: [kemik, baş, uç, yarıçap] (kemiğin yerel uzayında)
 const kapsuller=[],V=(x,y,z)=>new T.Vector3(x,y,z);
 for(const ad in K){const {ust,k}=K[ad];if(!ust||ad==='HeadTop'||/Hand.|Toe/.test(ad))continue;
  kapsuller.push({b:B[ust],a:V(0,0,0),uc:B[ad],r:Math.max(.02,K[ust].k*1.25)})}
 kapsuller.push({b:B.Spine2,a:V(0,-.09,.025),u:V(0,.06,.025),r:.088},{b:B.Head,a:V(0,.09,0),u:V(0,.1,0),r:.085},{b:B.Hips,a:V(-.06,0,-.01),u:V(.06,0,-.01),r:.06});
 const grup=new T.Group();sahne.add(grup);
 for(const k of KASLAR)for(const [y,s] of [['Left',1],['Right',-1]]){
  const noktalar=k.yol.map(([ad,x,h,z])=>{
   const kurekUcu=ad==='Scapula';if(kurekUcu)ad='Shoulder'; // Scapula: her zaman kürekle döner
   const ana=ORTAK.test(ad)?ad:y+ad, w=new T.Vector3(x*s,h,z);
   // burulma kemiğinin dinlenme yeri üst kemikten hesaplanır
   const temel=ad==='ForeArmTwist'?K[y+'ForeArm'].p.clone().lerp(K[y+'Hand'].p,.7):K[ana].p;
   const o=w.sub(temel), c=COCUK[ad]&&(ORTAK.test(ad)?COCUK[ad]:y+COCUK[ad]);
   let eks=null,t=0;
   if(c){eks=K[c].p.clone().sub(K[ana].p);t=o.dot(eks)/eks.lengthSq()}
   // omzun arka noktaları kürek kemiğindedir
   // diz kapağına bağlanan uçlar kavalla tam değil, diz kapağıyla birlikte (yarım açı) döner
   const kapak=ad==='Leg'&&h>.5&&z>.04?o.clone():null;
   return{b:B[ana],makara:/^Hand/.test(ad),kurek:ad==='Shoulder'&&(kurekUcu||z<-.03)?y:null,kapak,o,c,eks,t,yer:new T.Vector3(),din:new T.Vector3()}});
  const mat=new T.MeshStandardMaterial({color:0x9c4a42,roughness:.8,transparent:true,opacity:.85,vertexColors:true});
  const n=(noktalar.length-1)*ADIM+1,geo=new T.BufferGeometry(),dizin=[];
  geo.setAttribute('position',new T.BufferAttribute(new Float32Array(n*HALKA*3),3));
  for(let i=0;i<n-1;i++)for(let j=0;j<HALKA;j++){const a=i*HALKA+j,b=i*HALKA+(j+1)%HALKA;dizin.push(a,b,a+HALKA,b,b+HALKA,a+HALKA)}
  geo.setAttribute('color',new T.BufferAttribute(new Float32Array(n*HALKA*3),3));
  const karin=(KARIN.find(x=>x[0].test(k.ad))||[0,.05,.92]).slice(1),yassi=(YASSI.find(x=>x[0].test(k.ad))||[0,1])[1];
  geo.setIndex(dizin);const ag=new T.Mesh(geo,mat);ag.frustumCulled=false;grup.add(ag);
  const sarma=[];
  SARMA.forEach(([tasiyan,eklem,kay,r,boy,uye])=>{if(!(k.ad in uye))return;
   const e=B[y+eklem],ust=tasiyan==='Hips'?B.Hips:B[y+tasiyan];
   sarma.push({ust,e,kay:V(kay[0]*s,kay[1],kay[2]),r:r+k.r*.35,boy,yon:uye[k.ad],c:V(0,0,0),eks:V(1,0,0),on:V(0,0,1),dc:V(0,0,0)})});
  kaslar.push({...k,karin,yassi,sarma,yan:y==='Left'?'Sol':'Sağ',noktalar,ag,mat,oran:1,ornek:Array.from({length:n},()=>({p:V(0,0,0),din:V(0,0,0),sinir:[]}))});
 }
 // arayüz
 const kutu=document.createElement('div');kutu.style.cssText='padding:0 12px 16px';
 kutu.innerHTML='<div class="sira" style="padding:0 0 8px"><button class="secili">Kas: açık</button><select style="min-width:0;background:#48484b;color:#eae6da;font:inherit;border-radius:6px"><option value="">Tüm kaslar</option></select></div><div style="line-height:1.5"></div>';
 document.body.append(kutu);
 const dugme=kutu.querySelector('button'),sec=kutu.querySelector('select'),yazi=kutu.lastElementChild;
 KASLAR.forEach((k,i)=>sec.add(new Option(k.grup+': '+k.ad,i)));
 dugme.onclick=()=>{grup.visible=!grup.visible;dugme.textContent='Kas: '+(grup.visible?'açık':'kapalı');dugme.classList.toggle('secili',grup.visible)};
 const notr=new T.Color(0x9c4a42),kisa=new T.Color(0xf2d13d),uzun=new T.Color(0x3d7fe0),d=new T.Vector3();
 let son=0,iz=NaN;
 const ab=V(0,0,0),ap=V(0,0,0),yakin=V(0,0,0),teget=V(0,0,0),n1=V(0,0,0),n2=V(0,0,0);
 function uzaklik(p,a,b){ab.subVectors(b,a);const t=T.MathUtils.clamp(ap.subVectors(p,a).dot(ab)/(ab.lengthSq()||1),0,1);yakin.copy(a).addScaledVector(ab,t);return p.distanceTo(yakin)}
 // dinlenme duruşunda her örneğin kapsüllere uzaklığı: kas bundan daha fazla yaklaştırılmaz
 function sinirHesapla(){const s2=dinKonum(B.Spine2);km.set(0,1.27,.005).sub(s2);
  for(const c of kapsuller){const o=dinKonum(c.b);c.da=o.clone().add(c.a);c.du=o.clone().add(c.uc?c.uc.position:c.u);c.wa=c.wa||V(0,0,0);c.wu=c.wu||V(0,0,0)}
  for(const k of kaslar){k.ornek.forEach((o,i)=>{const s=Math.min(k.noktalar.length-2,Math.floor(i/ADIM)),t=i/ADIM-s;
    o.din.lerpVectors(k.noktalar[s].din,k.noktalar[s+1].din,t);
    o.kaf=Math.min(1,kafesOran(ap.subVectors(o.din,s2)));
    o.sinir=kapsuller.map(c=>Math.min(uzaklik(o.din,c.da,c.du),c.r+k.r*.45))});
   // sarma yüzeyi sınırı: dinlenmedeki uzaklıktan fazlası istenmez (dinlenme biçimi değişmez)
   for(const w of k.sarma){w.dc.copy(dinKonum(w.e)).add(w.kay);
    w.sinir=k.ornek.map(o=>{ap.subVectors(o.din,w.dc);if(w.boy){if(Math.abs(ap.x)>w.boy)return 0;ap.x=0}return Math.min(ap.length(),w.r)})}}}
 // eklemin güncel yeri: silindir ekseni ve kasın kalacağı yüz (eklem açısının yarısı kadar döner)
 const yarim=new T.Quaternion(),uq=new T.Quaternion(),uv=V(0,0,0);
 function sarmaKur(w){w.ust.getWorldQuaternion(uq);w.e.getWorldPosition(w.c);w.c.add(uv.copy(w.kay).applyQuaternion(uq));
  yarim.identity().slerp(w.e.quaternion,.5);w.eks.set(1,0,0).applyQuaternion(uq);w.on.set(0,0,w.yon).applyQuaternion(yarim).applyQuaternion(uq)}
 function sar(k,q,i){for(const w of k.sarma){const m=w.sinir[i];if(!m)continue;
   ap.subVectors(q.p,w.c);let a=0;if(w.boy){a=ap.dot(w.eks);if(Math.abs(a)>w.boy)continue;ap.addScaledVector(w.eks,-a)}
   const u=ap.length();if(u>=m-1e-5)continue;
   if(w.yon){const f=ap.dot(w.on);if(f<0)ap.addScaledVector(w.on,-2*f);if(ap.lengthSq()<1e-8)ap.copy(w.on)}
   q.p.copy(w.c).addScaledVector(w.eks,a).addScaledVector(ap.normalize(),m)}}
 const kafes=new T.Matrix4(),kp=V(0,0,0),km=V(0,0,0),KR=V(.13,.19,.095);
 const kafesOran=p=>kp.copy(p).sub(km).divide(KR).length();
 function it(o){if(o.kaf>.7){kp.copy(o.p).applyMatrix4(kafes);const u=kafesOran(kp);
   if(u<o.kaf&&u>1e-5)o.p.applyMatrix4(kafes).sub(km).multiplyScalar(o.kaf/u).add(km).applyMatrix4(B.Spine2.matrixWorld)}
  for(let i=0;i<kapsuller.length;i++){const c=kapsuller[i],m=o.sinir[i],u=uzaklik(o.p,c.wa,c.wu);
   if(u<m&&u>1e-5)o.p.sub(yakin).multiplyScalar(m/u).add(yakin)}}
 const dis=V(0,0,0),onceki=V(0,0,0);
 // yassı kasın kalınlık yönü: en yakın kemikten dışarı
 function disYon(p){let en=1e9;for(const c of kapsuller){const u=uzaklik(p,c.wa,c.wu)-c.r;if(u<en){en=u;dis.subVectors(p,yakin)}}return dis}
 function yolKur(k){const o=k.ornek,n=o.length;
  o.forEach((q,i)=>{const s=Math.min(k.noktalar.length-2,Math.floor(i/ADIM));q.p.lerpVectors(k.noktalar[s].yer,k.noktalar[s+1].yer,i/ADIM-s)});
  for(let i=1;i<n-1;i++){it(o[i]);sar(k,o[i],i)}
  for(let g=0;g<2;g++)for(let i=1;i<n-1;i++){o[i].p.lerp(ab.addVectors(o[i-1].p,o[i+1].p).multiplyScalar(.5),.5);it(o[i]);sar(k,o[i],i)}
 }
 function ciz(k,sisme){const o=k.ornek,n=o.length;
  const dizi=k.ag.geometry.attributes.position.array,renk=k.ag.geometry.attributes.color.array;n1.set(1,0,0);let w=0,yol=0,top=0;
  for(let i=1;i<n;i++)top+=o[i].p.distanceTo(o[i-1].p);
  const[bas,son]=k.karin,en=Math.sqrt(k.yassi);
  for(let i=0;i<n;i++){teget.subVectors(o[Math.min(n-1,i+1)].p,o[Math.max(0,i-1)].p).normalize();
   onceki.copy(n1);
   if(k.yassi>1){disYon(o[i].p).normalize();if(i){if(dis.dot(onceki)<0)dis.negate();n1.lerp(dis,.5)}else n1.copy(dis)}
   n1.addScaledVector(teget,-n1.dot(teget));if(n1.lengthSq()<1e-6)n1.set(0,0,1).addScaledVector(teget,-teget.z);n1.normalize();n2.crossVectors(teget,n1);
   if(i)yol+=o[i].p.distanceTo(o[i-1].p);
   const t=(yol/(top||1)-bas)/(son-bas),et=t>0&&t<1?Math.pow(Math.sin(Math.PI*t),.7):0,uc=i===0||i===n-1,
    kiris=k.r*.22,r=uc?0:Math.max(kiris,k.r*sisme*et),y1=1+(en-1)*Math.min(1,et*2),beyaz=1-Math.min(1,et*3);
   for(let j=0;j<HALKA;j++){const a=j/HALKA*Math.PI*2,x=Math.cos(a)*r/y1,y=Math.sin(a)*r*y1,p=o[i].p;
    renk[w]=1+.9*beyaz;renk[w+1]=1+6*beyaz;renk[w+2]=1+6*beyaz;
    dizi[w++]=p.x+n1.x*x+n2.x*y;dizi[w++]=p.y+n1.y*x+n2.y*y;dizi[w++]=p.z+n1.z*x+n2.z*y}}
  k.ag.geometry.attributes.color.needsUpdate=true;
  k.ag.geometry.attributes.position.needsUpdate=true;k.ag.geometry.computeVertexNormals()}
 // kas-kas teması: iki kas, dinlenmedeki yakınlığından fazla iç içe giremez
 const HUCRE=.045,anahtar=(x,y,z)=>((x+64)*128+y+64)*128+z+64;
 function temas(){const izgara=new Map(),hepsi=[];
  kaslar.forEach((k,m)=>{const n=k.ornek.length,[bas,son]=k.karin;
   for(let i=2;i<n-2;i++){const o=k.ornek[i],t=(i/(n-1)-bas)/(son-bas);
    o.m=m;o.i=i;o.y=k.r*(t>0&&t<1?Math.max(.22,Math.sin(Math.PI*t)):.22)*.8/Math.sqrt(k.yassi);
    o.it=o.it||V(0,0,0);o.it.set(0,0,0);o.say=0;hepsi.push(o);
    const a=anahtar(Math.floor(o.p.x/HUCRE),Math.floor(o.p.y/HUCRE),Math.floor(o.p.z/HUCRE)),l=izgara.get(a);l?l.push(o):izgara.set(a,[o])}});
  for(const o of hepsi){const x=Math.floor(o.p.x/HUCRE),y=Math.floor(o.p.y/HUCRE),z=Math.floor(o.p.z/HUCRE);
   for(let a=-1;a<2;a++)for(let b=-1;b<2;b++)for(let c=-1;c<2;c++){const l=izgara.get(anahtar(x+a,y+b,z+c));if(l)for(const q of l){
     if(q.m<=o.m)continue;const r=o.y+q.y,dx=o.p.x-q.p.x,dy=o.p.y-q.p.y,dz=o.p.z-q.p.z,d2=dx*dx+dy*dy+dz*dz;
     if(d2>=r*r||d2<1e-10)continue;const d=Math.sqrt(d2),hedef=Math.min(r,o.din.distanceTo(q.din)*.9);if(d>=hedef)continue;
     const s=(hedef-d)/d*.5;o.it.x+=dx*s;o.it.y+=dy*s;o.it.z+=dz*s;q.it.x-=dx*s;q.it.y-=dy*s;q.it.z-=dz*s;o.say++;q.say++}}}
  // kemik her zaman önceliklidir
  for(const o of hepsi)if(o.say){o.p.addScaledVector(o.it,1/o.say);it(o);sar(kaslar[o.m],o,o.i)}
 }
 let boyIz=NaN;
 function guncelle(){
  const secili=sec.value===''?null:KASLAR[sec.value].ad;
  // duruş değişmediyse hiçbir şey yeniden hesaplanmaz (telefon için)
  let yeniIz=sec.selectedIndex*7.31,yeniBoy=0,i=1;
  for(const ad in B){const b=B[ad],q=b.quaternion,p=b.position;i++;yeniIz+=(q.x*1.1+q.y*2.3+q.z*3.7+q.w*5.9+p.x*11+p.y*13+p.z*17)*i;yeniBoy+=p.length()*i}
  const degisti=yeniIz!==iz;iz=yeniIz;
  if(degisti){sahne.updateMatrixWorld();
  for(const k of kaslar){let boy=0,din=0,uzunI=0,enUzun=0;
   k.noktalar.forEach((n,i)=>{d.copy(n.o);if(n.c)d.addScaledVector(B[n.c].position.clone().sub(n.eks),n.t);
    n.din.copy(dinKonum(n.b)).add(d);if(n.kurek&&kurekte)kurekte(n.kurek,d);
    if(n.kapak){const t=Math.min(1,2*Math.acos(Math.min(1,Math.abs(n.b.quaternion.w)))/2.36);
     d.copy(n.kapak);d.z-=.019*t;d.applyQuaternion(yarim.identity().slerp(n.b.quaternion,.5)).add(n.b.position);
     n.yer.copy(d).applyMatrix4(n.b.parent.matrixWorld)}
    else if(n.makara){yarim.identity().slerp(n.b.quaternion,.5);
     d.applyQuaternion(yarim).multiplyScalar(Math.min(1.6,1/Math.abs(yarim.w))).add(n.b.position);n.yer.copy(d).applyMatrix4(n.b.parent.matrixWorld)}
    else n.yer.copy(d).applyMatrix4(n.b.matrixWorld);
    if(i){const p=k.noktalar[i-1],u=n.yer.distanceTo(p.yer);boy+=u;din+=n.din.distanceTo(p.din);if(u>enUzun){enUzun=u;uzunI=i-1}}});
   k.oran=boy/din;k.uzunI=uzunI}
  // kemik boyu değiştiyse dinlenme sınırları yenilenir (yuvarlama farkı sayılmaz)
  if(!(Math.abs(yeniBoy-boyIz)<1e-6)){boyIz=yeniBoy;sinirHesapla()}
  for(const c of kapsuller){c.wa.copy(c.a).applyMatrix4(c.b.matrixWorld);c.wu.copy(c.uc?c.uc.position:c.u).applyMatrix4(c.b.matrixWorld)}
  kafes.copy(B.Spine2.matrixWorld).invert();
  for(const k of kaslar){for(const w of k.sarma)sarmaKur(w);yolKur(k)}
  temas();temas();
  for(const k of kaslar){
   const sisme=Math.min(1.35,Math.max(.75,1/Math.sqrt(k.oran))); // hacim korunur: kısalan kalınlaşır
   k.mat.color.copy(notr).lerp(k.oran<1?kisa:uzun,Math.min(1,Math.abs(k.oran-1)*6));
   k.mat.opacity=!secili||secili===k.ad?.85:.08;
   ciz(k,sisme)}}
  if(performance.now()-son<250)return;son=performance.now();
  const yuzde=k=>k.yan+' '+k.ad+' %'+Math.round(Math.abs(k.oran-1)*100);
  if(secili){const k=KASLAR[sec.value];
   yazi.textContent=k.is+'. Bağlantı: '+[...new Set(k.yol.map(n=>n[0]))].join(' → ')+'. '+kaslar.filter(x=>x.ad===secili).map(x=>x.yan+' boy %'+Math.round(x.oran*100)).join(', ');return}
  const s=[...kaslar].sort((a,b)=>a.oran-b.oran),k=s.filter(x=>x.oran<.97).slice(0,4),u=s.reverse().filter(x=>x.oran>1.03).slice(0,4);
  yazi.textContent=k.length||u.length?'Kısalan (sarı): '+(k.map(yuzde).join(', ')||'yok')+'. Uzayan (mavi): '+(u.map(yuzde).join(', ')||'yok'):'Bir eklemi oynat: kısalan ve uzayan kaslar burada yazar.';
 }
 return{guncelle,kaslar};
}
