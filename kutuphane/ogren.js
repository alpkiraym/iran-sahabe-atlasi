/* Bugün, Öğren (yarışma, turlar, ders paketi) ve Daha bölümleri.
   Bütün metin ve sorular index.html içindeki veriden (makaleden) çıkar; buraya tarihî bilgi yazılmaz. */
(()=>{
const A=window.ATLAS,{Y,SA,B,D,map,esc,fold,REPO}=A,$=s=>document.querySelector(s),dil=()=>A.dil();
const l=(tr,en,ar)=>dil()==='ar'?ar:dil()==='en'?en:tr;
const ic=d=>`<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
const I={yar:ic('<path d="M8 4h8v5a4 4 0 0 1-8 0zM8 5H4.500c0 3 1.200 5 3.700 5M16 5h3.500c0 3-1.200 5-3.700 5M12 13v4M8.500 20h7M10 20c0-2 .8-3 2-3s2 1 2 3"/>'),tur:ic('<circle cx="6" cy="18" r="2.500"/><circle cx="18" cy="6" r="2.500"/><path d="M8.500 18H15a3 3 0 0 0 0-6H9a3 3 0 0 1 0-6h6.500"/>'),har:ic('<path d="M9 4 3 6.500V20l6-2.500 6 2.500 6-2.500V4l-6 2.500zM9 4v13.500M15 6.500V20"/>'),kis:ic('<circle cx="12" cy="8" r="4"/><path d="M4.500 20.500c.6-4.300 3.600-6.500 7.500-6.500s6.900 2.200 7.500 6.500"/>'),dos:ic('<path d="M6 3h8l4 4v14H6zM14 3v4h4M9 12h6M9 16h6"/>'),tab:ic('<rect x="3.500" y="4.500" width="17" height="15" rx="2"/><path d="M3.500 9.500h17M3.500 14.500h17M10 9.500v10"/>'),veri:ic('<path d="M12 4v11M7.500 11 12 15.500 16.500 11M4.500 19.500h15"/>'),pay:ic('<path d="M12 15V3M7.500 7.500 12 3l4.500 4.500M5 12v8.500h14V12"/>'),kal:ic('<path d="m4 20 1-4L16 5l3 3L8 19zM13.500 7.500l3 3"/>'),tel:ic('<rect x="6.500" y="2.500" width="11" height="19" rx="2.500"/><path d="M12 7v7M9 11.500l3 3 3-3"/>')};
const SITE='https://alpkiraym.github.io/iran-sahabe-atlasi/';
const kar=a=>{a=[...a];for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const NOT=x=>`<span${dil()==='tr'?'':' lang="tr" dir="ltr"'}>${esc(x)}</span>`;

// ---------- günün sahâbîsi: herkese aynı gün aynı kişi
const uygun=D.sahabiler.filter(s=>B.some(b=>b.no===s.no&&b.not&&!(b.roles.length===1&&b.roles[0]==='liste')));
const adim=[37,41,43,47].find(a=>{let x=a,y=uygun.length;while(y)[x,y]=[y,x%y];return x===1});
function gunun(){const d=new Date(),g=Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5);return uygun[g*adim%uygun.length]}
const ana=no=>B.filter(b=>b.no===no&&b.not&&!(b.roles.length===1&&b.roles[0]==='liste'));

let qa='';
function sonuc(){
 if(!qa.trim())return'';const f=fold(qa);
 const y=Object.entries(Y).filter(([i,v])=>fold(v.ad+' '+v.tr+' '+v.bugun).includes(f)).slice(0,6),s=D.sahabiler.filter(v=>fold(v.ad).includes(f)).slice(0,8);
 return `<ul class="list">${y.map(([i,v])=>`<li><button data-y="${i}"><span>${esc(v.ad)}<br><small>${esc(v.bugun)}</small></span><small>${l('yer','place','مكان')}</small></button></li>`).join('')}${s.map(v=>`<li><button data-s="${v.no}"><span>${esc(v.ad)}</span><small>${l('sahâbî','Companion','صحابي')}</small></button></li>`).join('')}</ul>${y.length+s.length?'':`<p class="src">${l('Sonuç bulunamadı.','No results.','لا نتائج.')}</p>`}`;
}
function bugun(){
 const s=gunun(),bs=ana(s.no);
 $('#p-bug').innerHTML=`<input class="search" id="qa" type="search" value="${esc(qa)}" placeholder="${l('Yer ya da sahâbî ara','Search a place or Companion','ابحث عن مكان أو صحابي')}" aria-label="${l('Ara','Search','بحث')}"><div id="qs">${sonuc()}</div>
 <section class="gun"><div class="u">${l('Günün sahâbîsi','Companion of the day','صحابي اليوم')} · ${new Date().toLocaleDateString(l('tr-TR','en-GB','ar-u-nu-latn'),{day:'numeric',month:'long'})}</div><h2>${esc(s.ad)}</h2>
 ${bs.slice(0,3).map(b=>`<p><b>${esc(Y[b.y].ad)}</b>${b.yil?` (${esc(b.yil)})`:''}: ${NOT(b.not)}</p>`).join('')}
 <div class="src">Alpkıray 2026, ${l('s.','p.','ص')} ${esc([...new Set(bs.slice(0,3).map(b=>b.s))].join('; '))}</div>
 <div class="dl"><button class="btn pri" data-s="${s.no}">${l('Kartını aç','Open card','افتح البطاقة')}</button><button class="btn" data-gorsel="${s.no}">${I.pay}${l('Görsel paylaş','Share image','شارك صورة')}</button></div></section>
 <div class="kutu"><button data-oy>${I.yar}<span>${l('Yarışma','Quiz','مسابقة')}<small>${l('10 soru','10 questions','10 أسئلة')}</small></span></button><button data-git="ogr">${I.tur}<span>${l('Harita turları','Map tours','جولات')}<small>${TUR.length} ${l('tur','tours','جولات')}</small></span></button><button data-harita>${I.har}<span>${l('Harita','Map','الخريطة')}<small>${Object.keys(Y).length} ${l('yer','places','مكان')}</small></span></button><button data-git="sah">${I.kis}<span>${l('Sahâbîler','Companions','الصحابة')}<small>${D.sahabiler.length} ${l('kişi','people','صحابي')}</small></span></button></div>`;
}

// ---------- paylaşım görseli (1080x1350)
async function gorsel(no,dg){
 const s=SA[no],bs=ana(no).slice(0,3),c=document.createElement('canvas');c.width=1080;c.height=1350;const g=c.getContext('2d'),F='system-ui,-apple-system,"Segoe UI",Roboto,sans-serif';
 const bg=g.createLinearGradient(0,0,700,1350);bg.addColorStop(0,'#1d2a6b');bg.addColorStop(1,'#0f1738');g.fillStyle=bg;g.fillRect(0,0,1080,1350);
 const px=(la,lo)=>[90+(lo-44)*46.500,60+(39.900-la)*46.500/Math.cos(32.500*Math.PI/180)];
 g.beginPath();(window.SINIR||[]).filter(x=>x[0]).forEach(x=>x[1].forEach(r=>{r.forEach((p,i)=>{const q=px(p[0],p[1]);i?g.lineTo(...q):g.moveTo(...q)});g.closePath()}));g.fillStyle='#2f43a0';g.fill();g.strokeStyle='#6f82da';g.lineWidth=2;g.stroke();
 const ys=new Set(B.filter(b=>b.no===no).map(b=>b.y));
 for(const[i,y]of Object.entries(Y))if(y.ll&&!ys.has(i)){g.beginPath();g.arc(...px(...y.ll),5,0,7);g.fillStyle='rgba(255,255,255,.35)';g.fill()}
 const kut=[];for(const i of ys)if(Y[i].ll){const[x,y]=px(...Y[i].ll);g.beginPath();g.arc(x,y,14,0,7);g.fillStyle='#f2b63c';g.fill();g.strokeStyle='#fff';g.lineWidth=4;g.stroke();g.font='700 28px '+F;const w=g.measureText(Y[i].tr).width,sx=x+w+30>1050?x-w-24:x+24;if(!kut.some(k=>Math.abs(k[1]-y)<34&&sx<k[0]+k[2]+8&&k[0]<sx+w+8)){kut.push([sx,y,w]);g.lineWidth=7;g.strokeStyle='#17225a';g.strokeText(Y[i].tr,sx,y+10);g.fillStyle='#fff';g.fillText(Y[i].tr,sx,y+10)}}
 const yaz=(t,x,y,w,h,max)=>{let sat='',n=0;const k=t.split(' ');for(let i=0;i<k.length;i++){const d=sat?sat+' '+k[i]:k[i];if(g.measureText(d).width>w&&sat){n++;if(n===max){g.fillText(sat.replace(/[.,;]?$/,'…'),x,y);return y+h}g.fillText(sat,x,y);y+=h;sat=k[i]}else sat=d}g.fillText(sat,x,y);return y+h};
 g.fillStyle='#f2b63c';g.font='700 32px '+F;g.fillText('Günün sahâbîsi',80,880);
 g.fillStyle='#fff';let p=62;do{g.font=`800 ${p}px `+F;p-=2}while(g.measureText(s.ad).width>920&&p>36);g.fillText(s.ad,80,948);
 let y=1008;for(const b of bs){g.font='500 31px '+F;g.fillStyle='#e3e8ff';y=yaz(`${Y[b.y].tr}${b.yil?` (${b.yil})`:''}: ${b.not}`,80,y,920,41,2)+10}
 g.font='500 24px '+F;g.fillStyle='#aeb9ea';g.fillText('Kaynak: Alpkıray, Akademik Siyer Dergisi 14 (2026), s. '+[...new Set(bs.map(b=>b.s))].join('; '),80,1275,920);g.fillText('alpkiraym.github.io/iran-sahabe-atlasi',80,1310);
 g.save();g.fillStyle='rgba(255,255,255,.10)';g.font='800 62px '+F;for(let a=0;a<4;a++)for(let b=0;b<3;b++){g.save();g.translate(180+b*390,190+a*350);g.rotate(-.49);g.textAlign='center';g.fillText('ÖRNEKTİR',0,0);g.restore()}g.restore();
 g.fillStyle='#b3264a';g.beginPath();g.rect(830,1284,170,38);g.fill();g.fillStyle='#fff';g.font='800 23px '+F;g.fillText('ÖRNEKTİR',854,1311);
 const bl=await new Promise(r=>c.toBlob(r,'image/png')),f=new File([bl],`gunun-sahabisi-${no}.png`,{type:'image/png'});
 if(navigator.canShare?.({files:[f]})){try{await navigator.share({files:[f],text:`${s.ad} · ${SITE}#s=${no}`})}catch(e){}return}
 const a=document.createElement('a');a.href=URL.createObjectURL(bl);a.download=f.name;a.click();if(dg)dg.textContent=l('İndirildi ✓','Downloaded ✓','تم التنزيل ✓');
}

// ---------- turlar: [sahâbî no, yer]; metin veriden gelir
const TUR=[
 {ad:['Nihâvend’e giden yol','The road to Nihavand','الطريق إلى نهاوند'],d:[[32,'hulvan'],[33,'masebezan'],[37,'ahvaz'],[37,'tuster'],[122,'cundisapur'],[90,'nihavend'],[62,'nihavend']]},
 {ad:['Nihâvend’den sonra','After Nihavand','بعد نهاوند'],d:[[91,'hemedan'],[37,'dinever'],[37,'kum'],[91,'rey'],[111,'kumis'],[111,'curcan'],[62,'erdebil'],[7,'isfahan']]},
 {ad:['Fars bölgesi','The Fars region','إقليم فارس'],d:[[85,'sabur'],[92,'tevvec'],[92,'errecan'],[92,'istahr'],[57,'kazerun'],[92,'nubendecan'],[5,'istahr']]},
 {ad:['Hazar kıyısı ve Horasan','The Caspian shore and Khurasan','ساحل الخزر وخراسان'],d:[[100,'taberistan'],[100,'curcan'],[5,'nisabur'],[103,'cilan'],[121,'taylesan']]},
 {ad:['Şehitler ve türbeler','Martyrs and shrines','الشهداء والأضرحة'],d:[[113,'ahvaz'],[29,'tuster'],[90,'nihavend'],[115,'istahr'],[38,'beyhak']]}
];
TUR.forEach(t=>t.b=t.d.map(([n,y])=>B.find(b=>b.no===n&&b.y===y)).filter(Boolean));
let tur=null,ti=0,oto=null;const kat=L.layerGroup().addTo(map);
const tk=$('#turk'),oy=$('#oyun');
function mod(m){if(m)document.body.dataset.mod=m;else delete document.body.dataset.mod;A.mod=m;tk.hidden=m!=='tur';oy.hidden=m!=='oyun';map.invalidateSize();const e=A.etiket;if(m==='oyun'){A.uydu();A.sat.removeLayer(e)}else if(!A.sat.hasLayer(e))A.sat.addLayer(e)}
function turAc(i){tur=TUR[i];ti=0;A.sec(null);A.setV('harita');mod('tur');durak()}
function turKapat(){clearInterval(oto);oto=null;kat.clearLayers();mod(null);tur=null;if(document.fullscreenElement)document.exitFullscreen();A.git('ogr')}
function durak(){
 const b=tur.b[ti],y=Y[b.y];
 tk.innerHTML=`<div class="tust"><span>${l(...tur.ad)}</span><span>${ti+1} / ${tur.b.length}</span></div><h3>${esc(y.ad)}${b.yil?` · ${esc(b.yil)}`:''}</h3><p><b>${esc(SA[b.no].ad)}.</b> ${NOT(b.not)}</p><div class="src">Alpkıray 2026, ${l('s.','p.','ص')} ${esc(b.s)}</div>
 <div class="ct"><button class="btn" data-tg="-1" ${ti?'':'disabled'} aria-label="${l('Önceki','Previous','السابق')}">${dil()==='ar'?'→':'←'}</button><button class="btn pri" data-tg="1">${ti===tur.b.length-1?l('Bitir','Finish','إنهاء'):l('Sonraki durak','Next stop','المحطة التالية')}</button><button class="btn" data-oto aria-pressed="${!!oto}" aria-label="${l('Otomatik ilerlet','Autoplay','تشغيل تلقائي')}">${oto?'❚❚':'▶'}</button>${document.fullscreenEnabled?`<button class="btn" data-tam aria-label="${l('Tam ekran','Full screen','ملء الشاشة')}">⛶</button>`:''}<button class="x" data-tk aria-label="${l('Turu kapat','Close tour','إغلاق')}">✕</button></div>`;
 kat.clearLayers();tur.b.slice(0,ti+1).forEach((v,i)=>{const p=Y[v.y].ll;if(p)L.circleMarker(p,{radius:i===ti?17:9,color:'#f2b63c',weight:i===ti?5:3,fill:false,interactive:false}).addTo(kat)});
 if(y.ll)map.flyToBounds([y.ll,y.ll],{maxZoom:7,paddingBottomRight:[0,tk.offsetHeight],duration:matchMedia('(prefers-reduced-motion:reduce)').matches?0:1.200});
}
function ilerle(n){ti+=n;if(ti>=tur.b.length){turKapat();return}ti=Math.max(0,ti);durak()}
tk.addEventListener('click',e=>{const x=e.target.closest('button');if(!x)return;if(x.dataset.tg)ilerle(+x.dataset.tg);else if('oto'in x.dataset){if(oto){clearInterval(oto);oto=null}else oto=setInterval(()=>{if(ti<tur.b.length-1)ilerle(1);else{clearInterval(oto);oto=null;durak()}},8000);durak()}else if('tam'in x.dataset){document.fullscreenElement?document.exitFullscreen():$('.mapbox').requestFullscreen().catch(()=>{})}else turKapat()});
document.addEventListener('fullscreenchange',()=>setTimeout(()=>{map.invalidateSize();if(tur)durak()},150));
document.addEventListener('keydown',e=>{if(!tur||e.target.matches('input'))return;if(e.key==='ArrowRight'||e.key==='PageDown')ilerle(1);else if(e.key==='ArrowLeft'||e.key==='PageUp')ilerle(-1)});

// ---------- yarışma
const YP=Object.keys(Y).filter(i=>Y[i].ll&&Y[i].durum!=='bolge'&&i!=='tabeseyn'); // Tâbeseyn'in konumu kesinleşmedi
const ROLS=['fetih','vali','sehit','kadi','yerlesti','vefat'];
let q=null;
const rek=()=>{try{return+localStorage.getItem('isa_rekor')||0}catch(e){return 0}};
function sorular(){
 const har=kar(YP).slice(0,3).map(y=>({t:'har',y}));
 const kim=kar(B.filter(b=>YP.includes(b.y)&&b.not&&ROLS.includes(b.roles[0]))).slice(0,3).map(b=>{const var_=new Set(B.filter(x=>x.y===b.y).map(x=>x.no));return{t:'kim',b,dog:b.no,s:kar([b.no,...kar(D.sahabiler.filter(s=>!var_.has(s.no))).slice(0,3).map(s=>s.no)])}});
 const ner=kar(B.filter(b=>YP.includes(b.y)&&b.not&&!kim.some(k=>k.b===b))).slice(0,2).map(b=>{const var_=new Set(B.filter(x=>x.no===b.no).map(x=>x.y));return{t:'ner',b,dog:b.y,s:kar([b.y,...kar(YP.filter(y=>!var_.has(y))).slice(0,3)])}});
 const ad=YP.filter(y=>!fold(Y[y].bugun).includes(fold(Y[y].tr)));
 const bug=kar(ad).slice(0,2).map(y=>({t:'bug',y,dog:y,s:kar([y,...kar(ad.filter(x=>x!==y)).slice(0,3)])}));
 return kar([...har,...kim,...ner,...bug]);
}
function basla(){q={l:sorular(),i:0,p:0};sor()}
const metin=x=>x.t==='har'?l(`Haritada <b>${esc(Y[x.y].ad)}</b> nerede? Yerine dokunun.`,`Where is <b>${esc(Y[x.y].ad)}</b>? Tap the map.`,`أين تقع <b>${esc(Y[x.y].ad)}</b>؟ اضغط على الخريطة.`)
 :x.t==='kim'?l(`Makaleye göre ${esc(Y[x.b.y].ad)} için “${esc(A.rol(x.b.roles[0]))}” rolüyle kim anılır?`,`According to the article, who is linked to ${esc(Y[x.b.y].ad)} as “${esc(A.rol(x.b.roles[0]))}”?`,`بحسب المقالة، من ارتبط بـ${esc(Y[x.b.y].ad)} بدور «${esc(A.rol(x.b.roles[0]))}»؟`)
 :x.t==='ner'?l(`Makaleye göre ${esc(SA[x.b.no].ad)} bu yerlerden hangisiyle anılır?`,`According to the article, which place is ${esc(SA[x.b.no].ad)} linked to?`,`بحسب المقالة، بأي مكان ارتبط ${esc(SA[x.b.no].ad)}؟`)
 :l(`${esc(Y[x.y].ad)} bugün nerededir?`,`Where is ${esc(Y[x.y].ad)} today?`,`أين تقع ${esc(Y[x.y].ad)} اليوم؟`);
const sikAd=(x,v)=>x.t==='kim'?SA[v].ad:x.t==='ner'?Y[v].ad:Y[v].bugun;
const bar=()=>`<div class="tust"><span>${l('Soru','Question','سؤال')} ${q.i+1} / ${q.l.length}</span><span>${l('Puan','Score','النقاط')}: ${q.p}</span></div>`;
function sor(){
 const x=q.l[q.i];kat.clearLayers();
 if(x.t==='har'){A.sec(null);A.setV('harita');mod('oyun');map.fitBounds(YP.map(i=>Y[i].ll),{padding:[24,24],paddingTopLeft:[24,110],animate:false});oy.innerHTML=`${bar()}<div class="ust"><p class="soru" style="flex:1">${metin(x)}</p><button class="x" data-ok aria-label="${l('Yarışmayı bırak','Quit','إنهاء')}">✕</button></div>`;return}
 mod(null);A.git('ogr',true);ogren();
}
map.on('click',e=>{
 const x=q&&q.l[q.i];if(A.mod!=='oyun'||!x||x.c!=null)return;
 const h=L.latLng(Y[x.y].ll),km=Math.round(map.distance(e.latlng,h)/1000);let en=null,m=1/0;YP.forEach(i=>{const d=map.distance(e.latlng,Y[i].ll);if(d<m){m=d;en=i}});
 x.c=en===x.y||km<=40?10:km<=150?5:0;q.p+=x.c;
 L.polyline([e.latlng,h],{color:'#fff',weight:3,dashArray:'6 6',interactive:false}).addTo(kat);L.circleMarker(e.latlng,{radius:7,color:'#fff',fillColor:'#b3264a',fillOpacity:1,interactive:false}).addTo(kat);
 L.circleMarker(h,{radius:15,color:'#f2b63c',weight:5,fill:false,interactive:false}).addTo(kat);L.marker(h,{opacity:0,interactive:false,icon:L.divIcon({className:'',iconSize:[0,0]})}).bindTooltip(Y[x.y].ad,{permanent:true,direction:'right',offset:[16,0],className:'lbl on hep'}).addTo(kat);
 oy.innerHTML=`${bar()}<p class="soru">${x.c===10?l('Doğru! +10','Correct! +10','صحيح! +10'):x.c?l('Yaklaştınız. +5','Close. +5','قريب. +5'):l('Olmadı.','Not quite.','ليس صحيحًا.')}</p><p>${esc(Y[x.y].ad)}: ${NOT(Y[x.y].bugun)}. ${x.c===10?'':l(`Dokunduğunuz yer ${km} km uzakta.`,`Your tap was ${km} km away.`,`بعيد ${km} كم.`)}</p><button class="btn pri" data-son>${sonra()}</button>`;
});
const sonra=()=>q.i===q.l.length-1?l('Sonucu gör','See result','النتيجة'):l('Sonraki soru','Next question','السؤال التالي');
function devam(){q.i++;if(q.i>=q.l.length){const r=rek();q.yeni=q.p>r;if(q.yeni)try{localStorage.setItem('isa_rekor',q.p)}catch(e){}q.bit=true;kat.clearLayers();mod(null);A.git('ogr',true);ogren()}else sor()}
function birak(){q=null;kat.clearLayers();mod(null);A.git('ogr')}
oy.addEventListener('click',e=>{if(e.target.closest('[data-son]'))devam();else if(e.target.closest('[data-ok]'))birak()});

function ogren(){
 const p=$('#p-ogr');
 if(q&&q.bit){p.innerHTML=`<h2 class="bh">${l('Yarışma bitti','Quiz finished','انتهت المسابقة')}</h2><div class="puan">${q.p}<span style="font-size:22px;color:var(--mut)"> / 100</span></div><p>${q.yeni?l('Yeni rekorunuz!','A new personal best!','رقم قياسي جديد!'):`${l('En iyi puanınız','Your best','أفضل نتيجة')}: ${rek()}`}</p><div class="dl"><button class="btn pri" data-oy>${l('Yeniden oyna','Play again','العب مجددًا')}</button><button class="btn" data-pypuan>${I.pay}${l('Puanı paylaş','Share score','شارك النتيجة')}</button><button class="btn" data-bk>${l('Kapat','Close','إغلاق')}</button></div>`;return}
 if(q){const x=q.l[q.i];if(x.t==='har'){p.innerHTML=`<p>${l('Yarışma haritada sürüyor.','The quiz continues on the map.','المسابقة مستمرة على الخريطة.')}</p><button class="btn pri" data-dv>${l('Haritaya dön','Back to map','إلى الخريطة')}</button>`;return}
  const cev=x.c!=null,b=x.b;p.innerHTML=`${bar()}<div class="ilr"><i style="width:${(q.i+(cev?1:0))/q.l.length*100}%"></i></div><p class="soru">${metin(x)}</p>${x.s.map(v=>`<button class="sik ${cev?(v===x.dog?'d':v===x.c?'y':''):''}" data-sik="${v}" ${cev?'disabled':''}>${esc(sikAd(x,v))}${cev&&v===x.dog?' ✓':''}</button>`).join('')}
  ${cev?`<div class="note" aria-live="polite">${b?`${esc(SA[b.no].ad)}, ${esc(Y[b.y].ad)}: ${NOT(b.not)}. <span class="src">${l('Makale s.','Article p.','المقالة ص')} ${esc(b.s)}</span>`:`${esc(Y[x.y].ad)}: ${NOT(Y[x.y].bugun)}.`}</div><button class="btn pri" data-son>${sonra()}</button> `:''}<button class="btn" data-bk>${l('Bırak','Quit','إنهاء')}</button>`;return}
 p.innerHTML=`<h2 class="bh">${l('Yarışma','Quiz','مسابقة')}</h2><button class="satir" data-oy>${I.yar}<span>${l('10 soruluk yarışmaya başla','Start a 10-question quiz','ابدأ مسابقة من 10 أسئلة')}<small>${l('Haritada bulma ve şıklı sorular','Map and multiple-choice questions','أسئلة على الخريطة واختيار من متعدد')}${rek()?` · ${l('rekorunuz','best','الأفضل')} ${rek()}`:''}</small></span></button>
 <h2 class="bh">${l('Harita turları','Map tours','جولات على الخريطة')}</h2>${TUR.map((t,i)=>`<button class="satir" data-tur="${i}">${I.tur}<span>${l(...t.ad)}<small>${t.b.length} ${l('durak','stops','محطات')}${t.b.some(b=>b.yil)?` · ${l('hicrî','AH','هـ')} ${(z=>z[0]===z.at(-1)?z[0]:z[0]+'-'+z.at(-1))(t.b.filter(b=>b.yr).map(b=>b.yr).sort((a,b)=>a-b))}`:''}</small></span></button>`).join('')}<p class="src">${l('Duraklar yıl sırasına göredir, bir güzergâh değildir.','Stops follow year order; they are not a route.','المحطات مرتبة بحسب السنة وليست خط سير.')}</p>
 <h2 class="bh">${l('Ders paketi','Lesson pack','حقيبة الدرس')}</h2>${[['sunum.pdf','Ders sunumu','Slides','عرض الدرس'],['calisma-kagidi.pdf','Çalışma kâğıdı ve cevapları','Worksheet with answers','ورقة عمل مع الأجوبة'],['afis.pdf','Karekodlu afiş','Poster with QR code','ملصق مع رمز QR']].map(x=>`<a class="satir" href="ders/${x[0]}" target="_blank" rel="noopener">${I.dos}<span>${l(x[1],x[2],x[3])}<small>PDF${dil()==='tr'?'':l('',' · in Turkish',' · بالتركية')}</small></span></a>`).join('')}`;
}
function daha(){
 const t=TEMA.secim,sr=(d,i,a,k='')=>`<button class="satir" ${d}>${i}<span>${a}${k?`<small>${k}</small>`:''}</span></button>`;
 $('#p-daha').innerHTML=`<h2 class="bh">${l('Ayarlar','Settings','الإعدادات')}</h2>
 <div class="ayar"><b>${l('Görünüm','Appearance','المظهر')}</b><div class="sec" role="group">${[['oto',l('Otomatik','Auto','تلقائي')],['light',l('Gündüz','Light','نهاري')],['dark',l('Gece','Dark','ليلي')]].map(([k,a])=>`<button data-tema="${k}" aria-pressed="${t===k}">${a}</button>`).join('')}</div></div>
 <div class="ayar"><b>${l('Dil','Language','اللغة')}</b><div class="sec" role="group">${[['tr','Türkçe'],['en','English'],['ar','العربية']].map(([k,a])=>`<button data-l="${k}" lang="${k}" aria-pressed="${dil()===k}">${a}</button>`).join('')}</div></div>
 <h2 class="bh">${l('Atlas','Atlas','الأطلس')}</h2>
 ${sr('data-git="tab"',I.tab,l('Tablo','Table','الجدول'),l('Bütün bağlantılar; süzülür, sıralanır','All links; filter and sort','كل الصلات'))}${sr('data-git="hak"',I.veri,l('Veri, atıf ve yöntem','Data, citation and method','البيانات والتوثيق والمنهج'))}
 ${sr('data-pay',I.pay,l('Atlası paylaş','Share the atlas','شارك الأطلس'))}${$('#kur').hidden?'':sr('data-kur',I.tel,l('Ana ekrana ekle','Add to home screen','أضف إلى الشاشة الرئيسية'))}
 <a class="satir" href="${REPO}/issues/new" target="_blank" rel="noopener">${I.kal}<span>${l('Düzeltme önerin','Suggest a correction','اقترح تصحيحًا')}</span></a>
 <p class="note">${l('Bu atlas bir örnektir (ÖRNEKTİR). Veriler yazar tarafından henüz onaylanmamıştır.','This atlas is a sample (ÖRNEKTİR). The author has not yet approved the data.','هذا الأطلس نموذج (ÖRNEKTİR) ولم يعتمد المؤلف بياناته بعد. والترجمة العربية لم تُراجع بعد.')}</p>`;
}
const paylas=(t,u,b)=>navigator.share?navigator.share({text:t,url:u}).catch(()=>{}):(navigator.clipboard?.writeText(t+' '+u)||Promise.reject()).then(()=>{if(b)b.textContent=l('Bağlantı kopyalandı ✓','Link copied ✓','تم نسخ الرابط ✓')},()=>prompt('URL',u));
$('.side').addEventListener('click',e=>{
 const h=s=>e.target.closest(s);let x;
 if(h('[data-oy]'))basla();else if(x=h('[data-gorsel]'))gorsel(+x.dataset.gorsel,x);else if(x=h('[data-tur]'))turAc(+x.dataset.tur);
 else if(x=h('[data-sik]')){const s=q.l[q.i],v=s.t==='kim'?+x.dataset.sik:x.dataset.sik;s.c=v;if(v===s.dog)q.p+=10;ogren();$('#p-ogr [data-son]')?.focus({preventScroll:false})}
 else if(h('[data-son]'))devam();else if(h('[data-bk]'))birak();else if(h('[data-dv]'))sor();
 else if(x=h('[data-pypuan]'))paylas(`İran Sahâbe Atlası yarışmasında ${q.p}/100 aldım.`,SITE+'?ac=ogr',x);
 else if(x=h('[data-tema]')){TEMA.sec(x.dataset.tema);daha()}
 else if(h('[data-harita]')){A.setV('harita');A.kaydet()}
 else if(x=h('[data-pay]'))paylas('İran Coğrafyası Dijital Sahâbe Atlası',SITE,x.querySelector('span'));else if(h('[data-kur]'))$('#kur').click();
});
$('.side').addEventListener('input',e=>{if(e.target.id==='qa'){qa=e.target.value;$('#qs').innerHTML=sonuc()}});
$('#tema').onclick=()=>{TEMA.sec(document.documentElement.dataset.theme==='dark'?'light':'dark');daha()};
A.ekCiz=()=>{bugun();ogren();daha();if(tur)durak()};
A.ekKapat=()=>{if(A.mod){clearInterval(oto);oto=null;tur=null;kat.clearLayers();mod(null);if(document.fullscreenElement)document.exitFullscreen()}};
A.ekCiz();
const m=(A.h0||'').match(/^#tur=(\d)$/);if(m&&TUR[m[1]-1])turAc(m[1]-1);
})();
