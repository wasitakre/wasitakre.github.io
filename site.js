/* بطاقات العروض والبحث والمفضلة، مشتركة بين الصفحات العربية والإنجليزية */
window.WX=(()=>{
const EN=document.documentElement.lang==='en',WA='966555320697';
const T=(a,e)=>EN?e:a;
const esc=s=>String(s).replace(/[&<>"']/g,m=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m]));
const fmt=n=>Number(n).toLocaleString('en-US');
/* للعملاء: يظهر فقط العرض اللي له ترخيص إعلان ساري (بتوقيت الرياض). المنتهي يبقى في صفحة الإدارة فقط */
const today=new Date(Date.now()+108e5).toISOString().slice(0,10);
const L=(window.WL||[]).filter(o=>!o.hide&&o.adLic&&!(o.adExp&&today>o.adExp));
const TYM={'شقة':'Apartment','شقة استوديو':'Studio apartment','أرض سكنية تجارية':'Residential-commercial land','أرض سكنية':'Residential land','مزرعة':'Farm','أرض زراعية':'Agricultural land'};
const DIM={'الصفا':'Al-Safa','السلامة':'Al-Salamah','البوادي':'Al-Bawadi','الشرائع مخطط 5':'Al-Shara\u2019i, Plan 5','الفلق الجديد':'Al-Falaq Al-Jadeed','الريان':'Al-Rayyan','الشامية':'Al-Shamiyah','المريرة بالشامية':'Al-Mureira, Al-Shamiyah'};
const CIM={'جدة':'Jeddah','العاصمة المقدسة':'Makkah','عسفان':'Asfan'};
const FRM={'شمالية':'North','جنوبية':'South','شرقية':'East','غربية':'West','شمالية غربية':'North-west','جنوبية غربية':'South-west'};
const NTM={'مشروع بثلاثة نماذج: أمامية 4 غرف، خلفية 3 غرف، وملحق 5 غرف مع سطح':'Project with three layouts: front 4 rooms, back 3 rooms, and a 5-room annex with roof','مجلس ومدخلين، واجهة على شارعين، ضمان 20 سنة على الهيكل':'Majlis and two entrances, fronts two streets, 20-year structural warranty','مجلس ومدخلين، تكييف سبليت، غاز مركزي':'Majlis and two entrances, split AC, central gas','عليها رخصة بناء':'Building permit issued','مخطط ولي العهد، على شارع عرض 25 م':'Wali Al-Ahd plan, on a 25 m wide street'};
const TY=o=>T(o.type,TYM[o.type]||o.type),CI=o=>T(o.city,CIM[o.city]||o.city),DI=o=>T(o.district,o.districtEn||DIM[o.district]||o.district);
const cat=o=>o.type.startsWith('شقة')?'شقة':/مزرعة|زراعي/.test(o.type)?'زراعي':o.type.startsWith('أرض')?'أرض':o.type;
const catName=t=>({'شقة':T('شقق','Apartments'),'أرض':T('أراضٍ','Land'),'زراعي':T('زراعية','Agricultural')})[t]||T(t,TYM[t]||t);
/* الاسم المختصر على البطاقة: النوع والحي والمدينة فقط؛ اسم المشروع ورقم المخطط والنوع الكامل في التفاصيل */
const PL=/[،,]?\s*(مخطط|Plan)\s*\d+$/,sd=o=>DI(o).replace(PL,''),sc=o=>T(o.city==='العاصمة المقدسة'?'مكة المكرمة':o.city,CI(o));
const TS={'أرض سكنية تجارية':['أرض تجارية','Commercial land']},sty=o=>TS[o.type]?T(...TS[o.type]):TY(o);
const place=o=>T((/مزرعة|زراعية/.test(o.type)?'':'حي ')+sd(o)+'، '+sc(o),sd(o)+', '+sc(o));
const name=o=>sty(o)+T(' في ',' in ')+place(o);
const more=o=>{const t=T(o.title,o.titleEn),p=(DI(o).match(PL)||[''])[0].replace(/^[،,]?\s*/,'');
 return [t&&cat(o)==='شقة'&&t.replace(/^شقق /,'').replace(/ للبيع$/,'').replace(/ for sale$/,'').replace(/ apartments$/,''),TS[o.type]&&TY(o),p]};
const rooms=n=>T(n==1?'غرفة واحدة':n==2?'غرفتان':n<=10?n+' غرف':n+' غرفة',n+(n==1?' bedroom':' bedrooms'));
const baths=n=>T(n==1?'دورة مياه واحدة':n==2?'دورتا مياه':n<=10?n+' دورات مياه':n+' دورة مياه',n+(n==1?' bathroom':' bathrooms'));
const ST={rd:T('جاهز','Ready'),uc:T('تحت الإنشاء','Under construction')};
/* سطر الأيقونات تحت السعر: الغرف والمساحة؛ والباقي في التفاصيل */
const RK=/^(الغرف|Bedrooms)$/,AK=/^(المساحة|Area)$/;
const stx=o=>T(o.stx,o.stxEn)||[],pick=(o,k)=>(stx(o).find(x=>k.test(x[0]))||[])[1];
const IB='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3 5v14M3 16h18v3M21 16v-3a3 3 0 0 0-3-3h-7v6M3 13h8"/><circle cx="7" cy="9.500" r="1.800"/></svg>',IA='<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 4h16v16H4zM12 4v16M4 12h16"/></svg>';
const icons=o=>{const b=o.beds||pick(o,RK),a=pick(o,AK)||(o.area&&fmt(o.area)+T(' م²',' m²'));
 return (b?`<span role="img" aria-label="${esc(typeof b==='number'?rooms(b):b+T(' غرف',' bedrooms'))}">${IB}<bdi>${esc(b)}</bdi></span>`:'')+(a?`<span>${IA}<bdi>${esc(a)}</bdi></span>`:'')};
const meta=o=>stx(o).length?stx(o).filter(([k])=>!RK.test(k)&&!AK.test(k)).map(([k,v])=>k==='الصك'?'صك '+v:k==='Deed'?v+' deed':v):[ST[o.st]];
const enc=encodeURIComponent,wa=m=>`https://wa.me/${WA}?text=${enc(m)}`;
const ask=o=>{const d=EN?[`🏠 Property type: ${TY(o)}`]:[`🏠 نوع العقار: ${o.type}`];
 if(o.beds)d.push(T('🛏️ عدد الغرف: ','🛏️ Bedrooms: ')+o.beds);if(o.area)d.push(T('📐 المساحة: ','📐 Area: ')+fmt(o.area)+T(' م²',' m²'));
 d.push(T('📍 الموقع: ','📍 Location: ')+place(o));d.push(T(`💰 السعر: ${o.from?'يبدأ من ':''}${fmt(o.price)} ريال`,`💰 Price: ${o.from?'from ':''}SAR ${fmt(o.price)}`));d.push(T('🔖 رقم الإعلان: ','🔖 Ad number: ')+o.id);
 return wa(T(`السلام عليكم ورحمة الله وبركاته،\nأرغب في الاستفسار عن العقار التالي:\n\n${d.join('\n')}\n\nوأتطلع لتواصلكم، شكرًا لكم.`,`Hello,\nI would like to inquire about the following property:\n\n${d.join('\n')}\n\nI look forward to hearing from you. Thank you.`))};
const noImg="data:image/svg+xml,"+enc('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 300"><rect width="400" height="300" fill="#283b49"/><path d="M110 260V150l50-24v134z" fill="#bfb39b"/><path d="M160 260V126l90 36v98z" fill="#f1ebdf"/><path d="M160 126l90 36" stroke="#c49537" stroke-width="5"/><rect y="260" width="400" height="40" fill="#c49537"/></svg>');
/* المفضلة: تُحفظ في جهاز العميل فقط */
let favs=[];try{favs=JSON.parse(localStorage.getItem('wsFav')||'[]')}catch(_){}
if(!Array.isArray(favs))favs=[];
const card=o=>{const n=name(o),on=favs.includes(o.id),lic=o.elan?`<a href="${esc(o.elan)}" target="_blank" rel="noopener">${esc(o.adLic)}</a>`:esc(o.adLic),link=T(o.link,o.linkEn);
 const nt=o.note?T(o.note,o.noteEn||NTM[o.note]||o.note):'',li=[...more(o),...meta(o),o.baths&&baths(o.baths),o.front&&T('واجهة '+o.front,(FRM[o.front]||o.front)+'-facing'),...nt.split('\n')].filter(Boolean).map(t=>`<li>${esc(t)}</li>`).join('');
 return `<article class="xc"><div class="im"><img loading="lazy" decoding="async" src="${esc(o.imgUrl||noImg)}" alt="${esc(n)}"${o.id==='88072572'?' style="object-position:78% 50%"':''}><button type="button" class="hb" data-id="${esc(o.id)}" aria-pressed="${on}" aria-label="${esc(T('المفضلة: ','Favourite: ')+n)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20.5S3.5 15.4 3.5 9.3A4.6 4.6 0 0 1 12 7a4.6 4.6 0 0 1 8.5 2.3c0 6.1-8.5 11.200-8.5 11.200z"/></svg></button></div>
 <div class="rw"><div class="tx"><div class="p">${o.from?`<small>${T('يبدأ من','From')}</small> `:''}${fmt(o.price)} <span class="sar">⃁</span>${o.neg?` <small>${T('قابل للتفاوض','Negotiable')}</small>`:''}</div><div class="ic">${icons(o)}</div><h3>${esc(n)}</h3><details class="dt"><summary>${T('التفاصيل','Details')}<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 9l7 7 7-7"/></svg></summary><ul>${li}<li>${T('ترخيص الإعلان: ','Ad license: ')}${lic}</li>${link?`<li><a href="${esc(link)}" target="_blank" rel="noopener">${T('الصور في ديل','Photos on Deal')}</a></li>`:''}</ul></details></div>
 <a class="w" href="${ask(o)}" target="_blank" rel="noopener" aria-label="${esc(T('استفسار عبر واتساب عن ','Ask on WhatsApp about ')+n)}"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M3.500 20.500l1.300-4.400a8.500 8.500 0 1 1 3.200 3.100z"/><path d="M9 8.300c-.6 3 3.400 7 6.600 6.700l.7-1.700-2-1.100-1 .9c-1-.4-1.900-1.300-2.300-2.300l.9-1-1-2z"/></svg></a></div></article>`};
const none=`<p class="xn">${T('لا يوجد عرض مطابق حاليًا. أرسل طلبك وسنبحث لك عن الأنسب.','No matching property right now. Send us your request and we will search for you.')}</p>`;
const fv=document.getElementById('fav');
function fav(){if(!fv)return;const s=L.filter(o=>favs.includes(o.id));fv.hidden=!s.length;fv.textContent=T('أرسل مفضلتك على واتساب','Send your favourites on WhatsApp')+` (${s.length})`;
 fv.href=wa(T('السلام عليكم ورحمة الله وبركاته،\nأرغب في تفاصيل هذه العقارات:\n\n','Hello,\nI would like details of these properties:\n\n')+s.map(o=>`• ${name(o)} – ${T(fmt(o.price)+' ريال','SAR '+fmt(o.price))} (${o.id})`).join('\n'))}
document.addEventListener('click',e=>{const b=e.target.closest('.hb');if(!b)return;const i=b.dataset.id,on=!favs.includes(i);favs=on?[...favs,i]:favs.filter(x=>x!==i);b.setAttribute('aria-pressed',on);try{localStorage.setItem('wsFav',JSON.stringify(favs))}catch(_){}fav()});
document.addEventListener('error',e=>{const i=e.target;if(i.tagName==='IMG'&&i.closest('.im')&&i.src!==noImg)i.src=noImg},true);
fav();
/* الصفحة الرئيسية */
const box=document.getElementById('xg');
if(box){const c=document.getElementById('xc'),p=document.getElementById('xp'),go=document.getElementById('xgo'),tabs=document.getElementById('xt'),uniq=a=>[...new Set(a)];let k='';
 /* الرئيسية تعرض كل العروض السارية؛ هذه تظهر أولًا */
 const first=['88137718','87987764','87969888','88096113','87988119','88072572'],rk=o=>{const i=first.indexOf(o.id);return i<0?99:i};
 c.innerHTML+=uniq(L.map(o=>o.city)).map(v=>`<option value="${esc(v)}">${esc(CI({city:v}))}</option>`).join('');
 tabs.innerHTML=['',...uniq(L.map(cat))].map(v=>`<button type="button" data-k="${esc(v)}">${v?esc(catName(v)):T('الكل','All')}</button>`).join('');
 const show=()=>{const [a,b]=(p.value||'0-1e15').split('-').map(Number),l=L.filter(o=>(!c.value||o.city===c.value)&&(!k||cat(o)===k)&&o.price>=a&&o.price<b),any=c.value||p.value||k;
  box.innerHTML=l.length?(any?l:[...l].sort((x,y)=>rk(x)-rk(y))).map(o=>card(o)).join(''):none;go.textContent=l.length?T('عرض النتائج','Show results')+` (${l.length})`:T('لا توجد نتائج مطابقة','No matching results');
  tabs.querySelectorAll('button').forEach(t=>t.setAttribute('aria-pressed',t.dataset.k===k))};
 c.addEventListener('change',show);p.addEventListener('change',show);tabs.addEventListener('click',e=>{const t=e.target.closest('button');if(t){k=t.dataset.k;show()}});show()}
document.querySelectorAll('[data-mode=buy]').forEach(a=>a.addEventListener('click',()=>{const m=document.getElementById('m-buy');if(m){m.checked=true;m.dispatchEvent(new Event('change',{bubbles:true}))}}));
return {L,card,none,cat,catName,CI,DI,esc};
})();
