/* بطاقات العروض والبحث والمفضلة، مشتركة بين الصفحات العربية والإنجليزية */
window.WX=(()=>{
const EN=document.documentElement.lang==='en',WA='966555320697';
const T=(a,e)=>EN?e:a;
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const fmt=n=>Number(n).toLocaleString('en-US');
/* للعملاء: يظهر فقط العرض اللي له ترخيص إعلان ساري (بتوقيت الرياض). المنتهي يبقى في صفحة الإدارة فقط */
const today=new Date(Date.now()+108e5).toISOString().slice(0,10);
const L=(window.WL||[]).filter(o=>!o.hide&&o.adLic&&!(o.adExp&&today>o.adExp));
const TYM={'شقة':'Apartment','شقة استوديو':'Studio apartment','أرض سكنية تجارية':'Residential-commercial land','أرض سكنية':'Residential land','مزرعة':'Farm','أرض زراعية':'Agricultural land','أرض تجارية':'Commercial land','أرض':'Land','فيلا':'Villa','عمارة':'Building'};
const DIM={'الصفا':'Al-Safa','السلامة':'Al-Salamah','البوادي':'Al-Bawadi','الشرائع مخطط 5':'Al-Shara\u2019i, Plan 5','الفلق الجديد':'Al-Falaq Al-Jadeed','الريان':'Al-Rayyan','الشامية':'Al-Shamiyah','الطينة بالشامية':'Al-Tinah, Al-Shamiyah','المريرة بالشامية':'Al-Mureira, Al-Shamiyah'};
const CIM={'جدة':'Jeddah','العاصمة المقدسة':'Makkah','عسفان':'Asfan'};
const FRM={'شمالية':'North','جنوبية':'South','شرقية':'East','غربية':'West','شمالية غربية':'North-west','جنوبية غربية':'South-west'};
const NTM={'مشروع بثلاثة نماذج: أمامية 4 غرف، خلفية 3 غرف، وملحق 5 غرف مع سطح':'Project with three layouts: front 4 rooms, back 3 rooms, and a 5-room annex with roof','مجلس ومدخلين، واجهة على شارعين، ضمان 20 سنة على الهيكل':'Majlis and two entrances, fronts two streets, 20-year structural warranty','مجلس ومدخلين، تكييف سبليت، غاز مركزي':'Majlis and two entrances, split AC, central gas','عليها رخصة بناء':'Building permit issued','مخطط ولي العهد، على شارع عرض 25 م':'Wali Al-Ahd plan, on a 25 m wide street'};
const TY=o=>T(o.type,TYM[o.type]||o.type),CI=o=>T(o.city,CIM[o.city]||o.city),DI=o=>T(o.district,o.districtEn||DIM[o.district]||o.district);
const cat=o=>o.type.startsWith('شقة')?'شقة':/مزرعة|زراعي/.test(o.type)?'زراعي':/^أرض.*تجاري/.test(o.type)?'تجاري':o.type.startsWith('أرض')?'أرض':o.type;
/* ترتيب العروض في كل الصفحات: الأراضي متجاورة أولًا، ثم الشقق */
const FI=['88137718','87987764','87969888','88096113','87988119','88072572'],CO=['أرض','زراعي','تجاري','شقة'],ix=(a,v)=>{const i=a.indexOf(v);return i<0?99:i};
L.sort((x,y)=>ix(CO,cat(x))-ix(CO,cat(y))||ix(FI,x.id)-ix(FI,y.id));
const catName=t=>({'شقة':T('شقق سكنية','Apartments'),'أرض':T('أراضٍ سكنية','Residential land'),'تجاري':T('أراضٍ تجارية','Commercial land'),'زراعي':T('أراضٍ زراعية','Agricultural land')})[t]||T(t,TYM[t]||t);
/* الاسم المختصر على البطاقة: النوع والحي والمدينة فقط؛ اسم المشروع ورقم المخطط والنوع الكامل في التفاصيل */
const PL=/[،,]?\s*(مخطط|Plan)\s*\d+$/,sd=o=>DI(o).replace(PL,''),sc=o=>T(o.city==='العاصمة المقدسة'?'مكة المكرمة':o.city,CI(o));
const TS={'أرض سكنية تجارية':['أرض تجارية','Commercial land'],'مزرعة':['أرض زراعية','Agricultural land']},sty=o=>TS[o.type]?T(...TS[o.type]):TY(o);
const place=o=>T((/مزرعة|زراعية/.test(o.type)?'':'حي ')+sd(o)+'، '+sc(o),sd(o)+', '+sc(o));
const name=o=>sty(o)+T(' في ',' in ')+place(o);
/* اسم البطاقة في سطر واحد: الشقق بالحي والمدينة، والأراضي بالمدينة فقط */
const short=o=>cat(o)==='شقة'?name(o):sty(o)+T('، ',', ')+sc(o);
/* صفوف صفحة العقار: [العنوان، القيمة] */
const rows=o=>{const t=cat(o)==='شقة'&&T(o.title,o.titleEn),b=o.beds||pick(o,RK),a=pick(o,AK)||(o.area&&fmt(o.area)+T(' م²',' m²')),hasSt=stx(o).some(([k])=>/^(الحالة|Status)$/.test(k));
 return [[T('نوع العقار','Property type'),TY(o)],[T('المشروع','Project'),t&&t.replace(/^شقق /,'').replace(/ للبيع$/,'').replace(/ for sale$/,'').replace(/ apartments$/,'').replace(/^مشروع /,'')],
 [T('المدينة','City'),sc(o)],[T('الحي','District'),sd(o)],[T('المخطط','Plan'),(DI(o).match(/(?:مخطط|Plan)\s*(\d+)$/)||[])[1]],[T('الغرف','Bedrooms'),b],[T('دورات المياه','Bathrooms'),o.baths],[T('المساحة','Area'),a],
 [T('حالة العقار','Status'),!hasSt&&ST[o.st]],...stx(o).filter(([k])=>!RK.test(k)&&!AK.test(k)),[T('الواجهة','Facing'),o.front&&T(o.front,FRM[o.front]||o.front)]].filter(x=>x[1])};
const rooms=n=>T(n==1?'غرفة واحدة':n==2?'غرفتان':n<=10?n+' غرف':n+' غرفة',n+(n==1?' bedroom':' bedrooms'));
const baths=n=>T(n==1?'دورة مياه واحدة':n==2?'دورتا مياه':n<=10?n+' دورات مياه':n+' دورة مياه',n+(n==1?' bathroom':' bathrooms'));
const ST={rd:T('جاهز','Ready'),uc:T('تحت الإنشاء','Under construction')};
/* سطر الأيقونات تحت السعر: الغرف والمساحة؛ والباقي في التفاصيل */
const RK=/^(الغرف|Bedrooms)$/,AK=/^(المساحة|Area)$/;
const stx=o=>T(o.stx,o.stxEn)||[],pick=(o,k)=>(stx(o).find(x=>k.test(x[0]))||[])[1];
const IB='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5v14M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6M3 13h8"/><circle cx="7" cy="9.500" r="1.800"/></svg>',IA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4zM12 4v16M4 12h16"/></svg>';
const icons=o=>{const b=o.beds||pick(o,RK),a=pick(o,AK)||(o.area&&fmt(o.area)+T(' م²',' m²'));
 return (b?`<span role="img" aria-label="${esc(typeof b==='number'?rooms(b):b+T(' غرف',' bedrooms'))}">${IB}<bdi>${esc(b)}</bdi></span>`:'')+(a?`<span>${IA}<bdi>${esc(a)}</bdi></span>`:'')};
const enc=encodeURIComponent,wa=m=>`https://wa.me/${WA}?text=${enc(m)}`;
const ask=o=>{const d=EN?[`🏠 Property type: ${TY(o)}`]:[`🏠 نوع العقار: ${o.type}`];
 if(o.beds)d.push(T('🛏️ عدد الغرف: ','🛏️ Bedrooms: ')+o.beds);if(o.area)d.push(T('📐 المساحة: ','📐 Area: ')+fmt(o.area)+T(' م²',' m²'));
 d.push(T('📍 الموقع: ','📍 Location: ')+place(o));d.push(T(`💰 السعر: ${o.from?'يبدأ من ':''}${fmt(o.price)} ريال`,`💰 Price: ${o.from?'from ':''}SAR ${fmt(o.price)}`));if(o.adLic)d.push(T('🔖 رقم ترخيص الإعلان: ','🔖 Ad licence number: ')+o.adLic);
 return wa(T(`السلام عليكم ورحمة الله وبركاته،\nأرغب في الاستفسار عن العقار التالي:\n\n${d.join('\n')}\n\nوأتطلع لتواصلكم، شكرًا لكم.`,`Hello,\nI would like to inquire about the following property:\n\n${d.join('\n')}\n\nI look forward to hearing from you. Thank you.`))};
const noImg="data:image/svg+xml,"+enc('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#283b49"/><path d="M110 260V150l50-24v134z" fill="#bfb39b"/><path d="M160 260V126l90 36v98z" fill="#f1ebdf"/><path d="M160 126l90 36" stroke="#c49537" stroke-width="5"/><rect y="260" width="400" height="40" fill="#c49537"/></svg>');
/* المفضلة: تُحفظ في جهاز العميل فقط */
let favs=[];try{favs=JSON.parse(localStorage.getItem('wsFav')||'[]')}catch(_){}
if(!Array.isArray(favs))favs=[];
const page=o=>T('property.html','property-en.html')+'?id='+enc(o.id);
const heart=(o,n)=>`<button type="button" class="hb" data-id="${esc(o.id)}" aria-pressed="${favs.includes(o.id)}" aria-label="${esc(T('المفضلة: ','Favourite: ')+n)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15.4 3.5 9.3A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.3c0 6.1-8.5 11.200-8.5 11.200z"/></svg></button>`;
const price=(o,full)=>`<div class="p">${o.from?`<small>${T('يبدأ من','From')}</small> `:''}${fmt(o.price)} <span class="sar">⃁</span>${full&&o.neg?` <small>${T('قابل للتفاوض','Negotiable')}</small>`:''}</div>`;
const card=o=>{const n=name(o);
 return `<article class="xc"><div class="im"><a class="ima" href="${page(o)}" tabindex="-1" aria-hidden="true"><img loading="lazy" decoding="async" src="${esc(o.imgUrl||noImg)}" alt="${esc(n)}"${o.id==='88072572'?' style="object-position:78% 50%"':''}></a>${heart(o,n)}</div>
 <div class="rw"><div class="tx">${price(o)}<div class="ic">${icons(o)}</div><h3><a href="${page(o)}">${esc(short(o))}</a></h3><a class="dt" href="${page(o)}" aria-label="${esc(T('تفاصيل ','Details: ')+n)}">${T('التفاصيل','Details')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15 5l-7 7 7 7"/></svg></a></div></div></article>`};
const none=`<p class="xn">${T('لا يوجد عرض مطابق حاليًا. أرسل طلبك وسنبحث لك عن الأنسب.','No matching property right now. Send us your request and we will search for you.')}</p>`;
const favMsg=s=>wa(T('السلام عليكم ورحمة الله وبركاته،\nأرغب في تفاصيل هذه العقارات:\n\n','Hello,\nI would like details of these properties:\n\n')+s.map(o=>`• ${name(o)} – ${T(fmt(o.price)+' ريال','SAR '+fmt(o.price))}${o.adLic?T(' – ترخيص الإعلان ',' – ad licence ')+o.adLic:''}`).join('\n'));
document.addEventListener('click',e=>{const b=e.target.closest('.hb');if(!b)return;const i=b.dataset.id,on=!favs.includes(i);favs=on?[...favs,i]:favs.filter(x=>x!==i);document.querySelectorAll('.hb').forEach(h=>{if(h.dataset.id===i)h.setAttribute('aria-pressed',on)});try{localStorage.setItem('wsFav',JSON.stringify(favs))}catch(_){}});
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.closest('.im')&&i.src!==noImg)i.src=noImg},true);
/* عروض لها أكثر من صورة: الصورة الرئيسية ثم بقية الصور */
const GAL={...(window.WG||{}),'img/listing-almureira-1.webp':['img/listing-almureira-2.webp','img/listing-almureira-3.webp'],'img/listing-asfan-farm-1.webp':['img/listing-asfan-farm.webp']};
/* المخططات: صورة عريضة للبطاقة، ونسخة أكبر طولية لصفحة العقار */
const BIG=['10415131','10415273','10415531'].reduce((m,k)=>(m[`img/plan-${k}.webp`]=`img/plan-${k}-l.webp`,m),{'img/listing-asfan-farm-1.webp':'img/listing-asfan-farm-1-l.webp'});
const PLN={'img/photo-10414983.webp':'img/plan-10414983-l.webp'};
const VID={'img/listing-almureira-1.webp':'img/video-almureira'};
const shots=(o,n)=>{const g=[BIG[o.imgUrl]||o.imgUrl||noImg,...(GAL[o.imgUrl]||[])],one=(u,i)=>`<img src="${esc(u)}" alt="${esc(n+(i?T('، صورة ',', photo ')+(i+1):''))}">`;
 return g.length<2?`<div class="gl"><div class="im">${one(g[0],0)}${heart(o,n)}</div>${PLN[o.imgUrl]?`<img class="gv" loading="lazy" src="${PLN[o.imgUrl]}" alt="${esc(T('مخطط ','Floor plan: ')+n)}">`:''}</div>`:`<div class="gl"><div class="im"><div class="gt" tabindex="0" role="group" aria-label="${T('صور العقار','Property photos')}">${g.map(one).join('')}</div>${heart(o,n)}</div><div class="gn">${g.map((u,i)=>`<button type="button" aria-pressed="${!i}" aria-label="${T('صورة ','Photo ')+(i+1)}"><img src="${esc(u)}" alt=""></button>`).join('')}</div>${VID[o.imgUrl]?`<video class="gv" controls playsinline preload="none" width="960" height="816" poster="${VID[o.imgUrl]}.webp" src="${VID[o.imgUrl]}.mp4?v=2" aria-label="${esc(T('فيديو العقار: ','Property video: ')+n)}"></video>`:''}</div>`};
/* صفحة العقار المستقلة */
const pg=document.getElementById('prop');
if(pg){const id=new URLSearchParams(location.search).get('id'),o=L.find(x=>x.id===id);
 document.querySelectorAll('.lgp a').forEach(a=>{if(id)a.href=a.getAttribute('href')+'?id='+enc(id)});
 if(!o)pg.innerHTML=`<p class="xn">${T('هذا العرض غير متاح حاليًا.','This property is not available right now.')}</p>`;
 else{const n=name(o),lic=o.elan?`<a href="${esc(o.elan)}" target="_blank" rel="noopener">${esc(o.adLic)}</a>`:esc(o.adLic),nt=o.note?T(o.note,o.noteEn||NTM[o.note]||o.note).split('\n'):[];
  document.title=n+T(' | وسيطك العقاري',' | Wasitak Real Estate');
  const row=(k,v)=>`<div><dt>${esc(k)}</dt><dd>${v}</dd></div>`;
  pg.innerHTML=`${shots(o,n)}
 <div class="pi"><h1>${esc(n)}</h1>${price(o,true)}<div class="ic">${icons(o)}</div>
 <h2>${T('تفاصيل العقار','Property details')}</h2><dl>${rows(o).map(([k,v])=>row(k,`<bdi>${esc(v)}</bdi>`)).join('')}${row(T('ترخيص الإعلان','Ad license'),lic)}</dl>
 ${nt.length?`<h2>${T('معلومات إضافية','More information')}</h2><ul>${nt.map(x=>`<li>${esc(x)}</li>`).join('')}</ul>`:''}</div>`;
  const gt=pg.querySelector('.gt');if(gt){const b=[...pg.querySelectorAll('.gn button')];
   b.forEach((x,i)=>x.addEventListener('click',()=>gt.scrollTo({left:(EN?1:-1)*i*gt.clientWidth,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})));
   gt.addEventListener('scroll',()=>{const k=Math.round(Math.abs(gt.scrollLeft)/gt.clientWidth);b.forEach((x,i)=>x.setAttribute('aria-pressed',i===k))},{passive:true})}}}
/* الصفحة الرئيسية: بحث ينقل إلى صفحة العروض، وبنر متحرك بعروض مختارة من كل نوع */
const LP=T('listings.html','listings-en.html');
(()=>{const c=document.getElementById('xc'),p=document.getElementById('xp'),go=document.getElementById('xgo');if(!go)return;
 /* خانة النوع بين المدينة والسعر، بنفس أسماء التصنيفات */
 const tl=document.createElement('label'),t=document.createElement('select');t.id='xt';t.innerHTML=`<option value="">${T('الكل','All')}</option>`+['شقة',...CO.filter(k=>k!=='شقة')].filter(k=>L.some(o=>cat(o)===k)).map(k=>`<option value="${esc(k)}">${esc(catName(k))}</option>`).join('');tl.append(T('النوع','Type'),t);c.closest('label').after(tl);
 c.innerHTML+=[...new Set(L.map(o=>o.city))].map(v=>`<option value="${esc(v)}">${esc(CI({city:v}))}</option>`).join('');
 /* النوع حسب المدينة، والسعر حسب المدينة والنوع: لا يظهر إلا ما له عروض */
 const inP=(o,v)=>{const [a,b]=v.split('-').map(Number);return o.price>=a&&o.price<b},lim=(s,ok)=>{for(const x of s.options)x.hidden=x.disabled=!!x.value&&!ok(x.value);if(s.selectedOptions[0]&&s.selectedOptions[0].hidden){s.value='';s.dispatchEvent(new Event('change'))}};
 const fit=()=>{const A=L.filter(o=>!c.value||o.city===c.value);lim(t,v=>A.some(o=>cat(o)===v));const B=A.filter(o=>!t.value||cat(o)===t.value);lim(p,v=>B.some(o=>inP(o,v)))};
 const show=()=>{fit();const [a,b]=(p.value||'0-1e15').split('-').map(Number),n=L.filter(o=>(!c.value||o.city===c.value)&&(!t.value||cat(o)===t.value)&&o.price>=a&&o.price<b).length,q=new URLSearchParams();
  if(c.value)q.set('city',c.value);if(t.value)q.set('type',t.value);if(p.value)q.set('price',p.value);go.href=LP+(q.size||String(q)?'?'+q:'');
  go.textContent=n?T('بحث','Search'):T('لا توجد نتائج مطابقة','No matching results')};
 [c,t,p].forEach(e=>e.addEventListener('change',show));window.addEventListener('pageshow',show);show()})();
(()=>{const k=document.getElementById('ock');if(!k)return;
 const g=CO.map(t=>L.filter(o=>cat(o)===t)).concat([L.filter(o=>!CO.includes(cat(o)))]),l=[];
 for(let i=0;l.length<6&&g.some(x=>x[i]);i++)g.forEach(x=>{if(x[i]&&l.length<6)l.push(x[i])});
 const h=l.map(o=>card(o).replace(/<button[^>]*class="hb"[\s\S]*?<\/button>/,''));/* القلب في صفحتي العروض والعقار فقط */
 k.innerHTML=(EN?h.reverse():h).join('');
 document.getElementById('oall').textContent=T('المزيد','More')})();
document.querySelectorAll('[data-mode=buy]').forEach(a=>a.addEventListener('click',()=>{const m=document.getElementById('m-buy');if(m){m.checked=true;const y=document.getElementById('ty'),v=a.dataset.ty;if(y&&v){y.value=v;y.dataset.auto=v}else if(y&&y.dataset.auto&&y.value===y.dataset.auto){y.value='';y.dataset.auto=''}m.dispatchEvent(new Event('change',{bubbles:true}))}}));
/* رقم الجوال: إذا بدأ بصفر يحمرّ الإطار ثم يُحذف الصفر أمام العميل. والأرقام العربية ٠١٢ تتحول إلى 012 */
(()=>{const ph=document.getElementById('ph');if(!ph)return;let t1,t2;
 const m=document.createElement('p');m.className='phm';m.id='phm';m.setAttribute('role','status');ph.closest('.f').append(m);ph.setAttribute('aria-describedby','phm');
 const put=(v,c)=>{ph.value=v;try{ph.setSelectionRange(c,c)}catch(_){}};
 ph.addEventListener('input',()=>{const v=ph.value,w=v.replace(/[٠-٩]/g,d=>d.charCodeAt(0)-1632).replace(/[۰-۹]/g,d=>d.charCodeAt(0)-1776);
  if(w!==v)put(w,ph.selectionStart);
  if(!/^\s*0/.test(w)){clearTimeout(t1);ph.classList.remove('bad');return}
  if(ph.classList.contains('bad'))return;
  clearTimeout(t2);ph.classList.add('bad');m.textContent=T('اكتب الرقم بدون الصفر','Type the number without the leading 0');
  t1=setTimeout(()=>{const a=ph.value,b=a.replace(/^[\s0]+/,''),c=Math.max(0,ph.selectionStart-(a.length-b.length));put(b,c);ph.classList.remove('bad');ph.dispatchEvent(new Event('input',{bubbles:true}));t2=setTimeout(()=>m.textContent='',2500)},1200)})})();
/* الأشرطة المتحركة (المدن والعروض): من اليمين لليسار بالعربي، والعكس بالإنجليزي، وتُسحب بالإصبع */
const strip=(k,end)=>{if(!k||!k.children.length)return;const box=k.parentNode;if(matchMedia('(prefers-reduced-motion:reduce)').matches){box.classList.add('calm');if(end)box.scrollLeft=box.scrollWidth;return}
 [...k.children].forEach(f=>{const c=f.cloneNode(true);c.setAttribute('aria-hidden','true');c.querySelectorAll('img').forEach(i=>i.alt='');[c,...c.querySelectorAll('a,button')].forEach(e=>{if(e.matches('a,button'))e.tabIndex=-1});k.append(c)});
 const n=k.children.length/2,W=()=>k.children[n].offsetLeft-k.children[0].offsetLeft;let x=0,last=0,on=false,drag=null,hold=false,moved=false,rest=0;
 const draw=()=>{const w=W();if(w){x=((x%w)+w)%w;k.style.transform=`translate3d(${-x}px,0,0)`}};
 const tick=t=>{if(!on)return;const dt=Math.min(50,t-(last||t));last=t;if(!drag&&!hold&&t>rest){x+=(EN?-1:1)*dt*.035;draw()}requestAnimationFrame(tick)};
 new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!on){on=true;last=0;k.querySelectorAll('img[loading=lazy]').forEach(i=>i.loading='eager');requestAnimationFrame(tick)}else if(!v)on=false},{rootMargin:'200px 0px'}).observe(box);
 box.addEventListener('dragstart',e=>e.preventDefault());
 box.addEventListener('pointerdown',e=>{if(e.button)return;drag={p:e.clientX,x};moved=false});
 box.addEventListener('pointermove',e=>{if(!drag)return;if(!e.buttons){drag=null;return}const d=e.clientX-drag.p;if(!moved&&Math.abs(d)<8)return;if(!moved){moved=true;try{box.setPointerCapture(e.pointerId)}catch(_){}}x=drag.x-d;draw()});
 ['pointerup','pointercancel'].forEach(v=>box.addEventListener(v,()=>{if(drag)rest=performance.now()+1500;drag=null}));
 box.addEventListener('click',e=>{if(moved){e.preventDefault();e.stopPropagation();moved=false}},true);
 box.addEventListener('pointerenter',e=>{if(e.pointerType==='mouse')hold=true});box.addEventListener('pointerleave',()=>{hold=false;if(!moved)drag=null});
 /* لوحة المفاتيح: يتوقف الشريط وتظهر البطاقة المختارة */
 box.addEventListener('focusin',e=>{if(!e.target.matches(':focus-visible'))return;hold=true;const c=[...k.children].find(f=>f.contains(e.target));box.scrollLeft=0;if(c){x=c.offsetLeft-k.children[0].offsetLeft;draw()}});
 box.addEventListener('focusout',()=>hold=false);
 if(end)x=W()-box.clientWidth;draw()};
strip(document.getElementById('ctk'));strip(document.getElementById('ock'),EN);
/* واتساب واحد في الموقع: يفتح نافذة فيها قائمة العقارات، والرسالة تُجهَّز حسب الاختيار */
(()=>{const WI='<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm5.4 14.2c-.2.6-1.3 1.2-1.8 1.2-.5.1-1 .2-3.4-.7-2.8-1.1-4.6-4-4.8-4.2-.1-.2-1.1-1.5-1.1-2.9s.7-2 1-2.3c.2-.3.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.9 2.1c.1.2.1.4 0 .5l-.3.5-.4.4c-.1.1-.3.3-.1.6.2.3.8 1.3 1.7 2.1 1.2 1 2.1 1.4 2.4 1.5.3.1.5.1.6-.1l.9-1c.2-.3.4-.2.6-.1l2 1c.3.1.5.2.5.3.1.1.1.6-.1 1.2Z"/></svg>';
 if(!document.querySelector('.fab')){const f=document.createElement('a');f.className='fab ln';f.href='https://wa.me/'+WA;f.target='_blank';f.rel='noopener';f.setAttribute('aria-label',T('تواصل على واتساب','Chat on WhatsApp'));f.innerHTML=WI;document.body.append(f)}
 const d=document.createElement('dialog');if(!d.showModal)return;
 d.className='wd';d.setAttribute('aria-labelledby','wdh');
 d.innerHTML=`<button type="button" class="wx" aria-label="${T('إغلاق','Close')}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 6l12 12M18 6L6 18"/></svg></button><h2 id="wdh">${T('تواصل عبر واتساب','Contact us on WhatsApp')}</h2><p class="wl" id="wdl">${T('اختر العقار، أو تابع مباشرةً لاستفسار عام','Choose a property, or continue with a general enquiry')}</p><details class="wp"><summary aria-describedby="wdl"><span></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></summary><div class="wo" role="radiogroup" aria-labelledby="wdl"></div></details><a class="btn" target="_blank" rel="noopener">${T('متابعة إلى واتساب','Continue to WhatsApp')}</a>`;
 document.body.append(d);
 const box=d.querySelector('.wp'),lst=d.querySelector('.wo'),lab=d.querySelector('summary span'),sel={value:''},go=d.querySelector('a'),cur=pg&&new URLSearchParams(location.search).get('id'),mine=()=>L.filter(o=>favs.includes(o.id));
 const line=o=>[sd(o),(o.beds||pick(o,RK))?(typeof o.beds==='number'?rooms(o.beds):(o.beds||pick(o,RK))+T(' غرف',' bedrooms')):pick(o,AK)||(o.area?fmt(o.area)+T(' م²',' m²'):''),(o.from?T('من ','from '):'')+T(fmt(o.price)+' ريال','SAR '+fmt(o.price))].filter(Boolean).join(T('، ',', '));
 const set=()=>{const i=[...lst.querySelectorAll('input')].find(x=>x.value===sel.value)||null;if(i)i.checked=true;sel.value=i?i.value:'';lab.textContent=i?i.nextElementSibling.textContent:T('اختر نوع العقار','Choose a property type');const o=L.find(x=>x.id===sel.value);go.href=o?ask(o):sel.value==='fav'?favMsg(mine()):wa(T('السلام عليكم ورحمة الله وبركاته،\nلدي استفسار عن العقارات المعروضة في موقع وسيطك العقاري.','Hello,\nI have a question about the properties listed on the Wasitak Real Estate website.'))};
 const fill=()=>{const n=mine().length,keep=cur||'';
  const op=(v,t)=>`<label><input type="radio" name="wds" value="${esc(v)}"><span>${esc(t)}</span></label>`;
  lst.innerHTML=(n?op('fav',T('عقاراتي المفضلة','My favourites')+' ('+n+')'):'')+[...new Set(L.map(cat))].sort((x,y)=>(y==='شقة')-(x==='شقة')).map(k=>`<div class="wg"><button type="button" class="wc" aria-expanded="false"><span>${esc(catName(k))}</span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 9l6 6 6-6"/></svg></button><div class="wi" role="group" aria-label="${esc(catName(k))}" hidden>${L.filter(o=>cat(o)===k).sort((x,y)=>x.price-y.price).map(o=>op(o.id,line(o))).join('')}</div></div>`).join('');
  sel.value=keep;box.open=false;set()};
 /* التصنيفات أولًا، والضغط على تصنيف يعرض عقاراته ويطوي غيره */
 const grp=g=>lst.querySelectorAll('.wg').forEach(x=>{const on=x===g;x.querySelector('.wi').hidden=!on;x.querySelector('.wc').setAttribute('aria-expanded',on)});
 lst.addEventListener('click',e=>{const b=e.target.closest('.wc');if(!b)return;const g=b.parentNode;grp(b.getAttribute('aria-expanded')==='true'?null:g);lst.scrollTop=g.offsetTop+g.offsetHeight>lst.scrollTop+lst.clientHeight||g.offsetTop<lst.scrollTop?g.offsetTop:lst.scrollTop});
 box.addEventListener('toggle',()=>{if(box.open){lab.textContent=T('اختر نوع العقار','Choose a property type');const c=lst.querySelector('input:checked');grp(c&&c.closest('.wg'))}else set()});
 lst.addEventListener('change',e=>{sel.value=e.target.value;set()});lst.addEventListener('click',e=>{if(e.target.matches('label,label span'))setTimeout(()=>{box.open=false},120)});lst.addEventListener('keydown',e=>{if(e.key==='Enter'&&e.target.matches('input')){box.open=false;box.firstElementChild.focus()}});go.addEventListener('click',()=>setTimeout(()=>d.close(),0));
 d.querySelector('.wx').addEventListener('click',()=>d.close());d.addEventListener('click',e=>{if(e.target===d)d.close()});
 document.querySelectorAll('.fab,.xb a[href*="wa.me"],.ci[href*="wa.me"]').forEach(a=>{a.setAttribute('aria-haspopup','dialog');a.addEventListener('click',e=>{e.preventDefault();fill();d.showModal()})})})();
/* الاشتراك بالبريد في الفوتر الموحد */
{const f=document.getElementById('subf');if(f){const e=document.getElementById('sube'),b=document.getElementById('subb'),m=document.getElementById('subm');const SUB='https://script.google.com/macros/s/AKfycbzlzjtLo9GfHTdQBujx9Fs2iD1VXGhSXjNoZNzuS7w59wk7uQc0ai7uwx0Et204svSW/exec';f.addEventListener('submit',ev=>{ev.preventDefault();const v=e.value.trim().toLowerCase();m.className='sm';if(!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v)||v.length>120){m.classList.add('er');m.textContent=T('يُرجى كتابة بريد إلكتروني صحيح.',"Please enter a valid email address.");e.focus();return}let done=[];try{done=JSON.parse(localStorage.getItem('wsSub')||'[]')}catch(_){}if(done.includes(v)){m.classList.add('ok');m.textContent=T('أنت مشترك بالفعل ✓',"You're already subscribed ✓");return}const body=JSON.stringify({mode:'subscribe',email:v,lang:T('ar','en'),name:v,type:'اشتراك بالإيميل',district:'اشتراك بالإيميل',notes:T('اشتراك في العروض الجديدة (عربي)','اشتراك في العروض الجديدة (English)')});b.disabled=true;let sent=false;try{sent=navigator.sendBeacon&&navigator.sendBeacon(SUB,new Blob([body],{type:'text/plain;charset=utf-8'}))}catch(_){}if(!sent){try{fetch(SUB,{method:'POST',mode:'no-cors',headers:{'Content-Type':'text/plain;charset=utf-8'},body})}catch(_){}}done.push(v);try{localStorage.setItem('wsSub',JSON.stringify(done.slice(-5)))}catch(_){}m.classList.add('ok');m.textContent=T('تم اشتراكك ✓ سيصلك كل عرض جديد على بريدك.',"You're subscribed ✓ Every new listing will reach your inbox.");e.value='';setTimeout(()=>{b.disabled=false},3000)})}}
return {L,card,none,cat,catName,CI,DI,esc};
})();
{const c=document.getElementById('contact');if(c&&'IntersectionObserver' in window)new IntersectionObserver(es=>{const e=es[es.length-1],h=e.isIntersecting||e.boundingClientRect.top<0;document.querySelectorAll('.fab').forEach(f=>f.classList.toggle('off',h))},{rootMargin:'0px 0px -60px 0px'}).observe(c)}

/* قوائم النموذج بتصميم الموقع: القائمة الأصلية تبقى مصدر القيمة، وفوقها زر يفتح لوحة كحلية وذهبية */
(()=>{const T=(a,e)=>document.documentElement.lang==='en'?e:a,all=document.querySelectorAll('.req select,.xs select,.srch select');if(!all.length)return;let P=null;
 const norm=s=>s.toLowerCase().replace(/[أإآ]/g,'ا').replace(/ة/g,'ه').replace(/ى/g,'ي').replace(/[\u064B-\u0652]/g,'').trim();
 const close=back=>{if(!P)return;const {p,b,w}=P;P=null;p.remove();w.classList.remove('on');b.setAttribute('aria-expanded','false');if(back)b.focus({preventScroll:true})};
 all.forEach((s,i)=>{const w=document.createElement('span'),b=document.createElement('button');w.className='qsel';b.type='button';s.before(w);w.append(s,b);
  const flt=!s.closest('.req'),lb=flt?s.closest('label')||document.querySelector('label[for="'+s.id+'"]'):s.closest('.f').querySelector('label'),nm=()=>s.getAttribute('aria-label')||(lb.contains(s)?lb.firstChild:lb).textContent.replace('*','').replace(/\(.*\)/,'').trim();
  const say=()=>b.setAttribute('aria-label',nm()+T('، ',', ')+(s.selectedOptions[0]?s.selectedOptions[0].textContent:''));
  s.tabIndex=-1;s.setAttribute('aria-hidden','true');b.setAttribute('aria-haspopup','listbox');b.setAttribute('aria-expanded','false');say();
  s.addEventListener('focus',()=>b.focus());s.addEventListener('change',say);b.addEventListener('focus',say);
  if(s.id!=='cc')lb.addEventListener('click',e=>{if(!w.contains(e.target)&&s.style.display!=='none'){e.preventDefault();b.focus()}});
  const open=()=>{close();const p=document.createElement('div'),o=document.createElement('div'),rows=[],FIND=['cc','hys'].includes(s.id)&&s.options.length>12;p.className='qlist '+(s.id==='cc'?'cc':'');o.className='so';o.setAttribute('role','listbox');o.setAttribute('aria-label',nm());
   /* الفلاتر: اسم الخانة ظاهر فوقها فلا يتكرر داخل القائمة */
   if(!flt){p.innerHTML='<div class="sh"></div>';p.firstChild.textContent=nm()}
   const pick=x=>{s.value=x.value;s.selectedIndex=x.index;close(true);s.dispatchEvent(new Event('input',{bubbles:true}));s.dispatchEvent(new Event('change',{bubbles:true}))};
   let g=null;for(const x of s.options){if(x.disabled||x.hidden||(s.id!=='fs'&&!x.value&&x.selected&&s.options.length>1))continue;/* «الكل» يظهر فقط للرجوع إليه بعد اختيار غيره */const G=x.parentNode.label;if(G&&G!==g){const h=document.createElement('b');h.textContent=G;o.append(h)}g=G;
    const r=document.createElement('div');r.setAttribute('role','option');r.tabIndex=-1;r.setAttribute('aria-selected',x.selected);const t=document.createElement('span');t.textContent=x.textContent;if(s.dir)t.dir=s.dir;r.append(t);r._k=norm(x.textContent+' '+(x.title||''));r.addEventListener('click',()=>pick(x));o.append(r);rows.push(r)}
   if(FIND){const q=document.createElement('div'),n=document.createElement('input'),z=document.createElement('p');q.className='sq';n.type='search';n.autocomplete='off';n.placeholder=T('ابحث','Search');n.setAttribute('aria-label',n.placeholder);z.className='sn0';z.textContent=T('لا توجد نتائج','No results');z.hidden=true;q.append(n);p.append(q);o.append(z);
    n.addEventListener('input',()=>{const v=norm(n.value);let c=0;rows.forEach(r=>{r.hidden=!r._k.includes(v);c+=!r.hidden});o.querySelectorAll('b').forEach(h=>h.hidden=!!v);z.hidden=!!c;o.scrollTop=0});
    n.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();const r=rows.find(r=>!r.hidden);if(r)r.click()}})}
   p.append(o);document.body.append(p);
   /* فلاتر البحث: ترتفع الصفحة قليلًا لتفتح القائمة تحت الخانة ولا تغطي ما فوقها */
   if(flt){const r=b.getBoundingClientRect(),m=Math.min(380,p.offsetHeight)+26-(innerHeight-r.bottom);if(m>0)scrollBy({top:Math.min(m,Math.max(0,r.top-150)),behavior:'instant'})}
   const R=b.getBoundingClientRect(),vw=document.documentElement.clientWidth,W=Math.min(vw-24,Math.max(R.width,s.id==='cc'?310:230)),dn=innerHeight-R.bottom-20,up=R.top-130,flip=dn<240&&up>dn,H=Math.min(FIND?420:380,Math.max(200,flip?up:dn));
   let L=getComputedStyle(b).direction==='rtl'?R.right-W:R.left;L=Math.min(Math.max(12,L),vw-W-12);
   p.style.cssText=`width:${W}px;left:${L+scrollX}px;max-height:${H}px`;p.style.top=(flip?R.top-6-p.offsetHeight:R.bottom+6)+scrollY+'px';
   P={p,b,w};w.classList.add('on');b.setAttribute('aria-expanded','true');
   const c=rows.find(r=>r.getAttribute('aria-selected')==='true')||rows[0];if(c){o.scrollTop=c.offsetTop-o.offsetTop-o.clientHeight/2+23;c.focus({preventScroll:true})}
   let buf='',tm;p.addEventListener('keydown',e=>{const v=rows.filter(r=>!r.hidden),k=v.indexOf(document.activeElement),go=n=>{e.preventDefault();const r=v[Math.max(0,Math.min(v.length-1,n))];if(r)r.focus()};
    if(e.key==='Escape'){e.preventDefault();close(true)}else if(e.key==='ArrowDown')go(k+1);else if(e.key==='ArrowUp')go(k-1);
    else if(k>=0){if(e.key==='Home')go(0);else if(e.key==='End')go(v.length-1);else if(e.key==='Enter'||e.key===' '){e.preventDefault();v[k].click()}else if(e.key==='Tab'){if(!(FIND&&e.shiftKey)){e.preventDefault();close(true)}}
     else if(e.key.length===1&&!e.ctrlKey&&!e.metaKey){clearTimeout(tm);buf+=norm(e.key);tm=setTimeout(()=>buf='',700);const r=v.find(r=>r._k.startsWith(buf));if(r)r.focus()}}})};
  b.addEventListener('click',()=>P&&P.b===b?close(true):open());
  b.addEventListener('keydown',e=>{if(e.key==='ArrowDown'||e.key==='ArrowUp'){e.preventDefault();open()}})});
 document.addEventListener('pointerdown',e=>{if(P&&!P.p.contains(e.target)&&!P.w.contains(e.target))close()});
 let vw=innerWidth;addEventListener('resize',()=>{if(innerWidth!==vw){vw=innerWidth;close()}})})();
