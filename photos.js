/* رفع صور العقار في نموذج «عرض عقار». تبقى الخانة مخفية حتى يوضع رابط المستقبِل (photos-backend.txt) في PHOTO_URL */
window.WPH=(()=>{
const PHOTO_URL='https://script.google.com/macros/s/AKfycbyRLvRz5P6-eiwdTJC5asaCbfqzFRdM5wMkIaMhP_8MyeV31NGWezYeDpTEV4BKscGxRg/exec';
const MAX=8,EN=document.documentElement.lang==='en',T=(a,e)=>EN?e:a,box=document.getElementById('phsw');
const S={on:!!PHOTO_URL&&!!box,url:'',items:[]},U=PHOTO_URL;
S.count=()=>S.items.filter(i=>i.s==='ok').length;S.busy=()=>S.items.some(i=>i.s==='up');
if(!S.on)return S;
const inp=document.getElementById('phs'),grid=document.getElementById('phsg'),msg=document.getElementById('phsm');
const code=[...crypto.getRandomValues(new Uint8Array(16))].map(b=>b.toString(16).padStart(2,'0')).join('');
let q=Promise.resolve();
const post=async d=>{const c=new AbortController(),t=setTimeout(()=>c.abort(),60000);try{const r=await fetch(U,{method:'POST',headers:{'Content-Type':'text/plain;charset=utf-8'},body:JSON.stringify({code,...d}),signal:c.signal});return await r.json()}finally{clearTimeout(t)}};
/* تصغير الصورة، وحذف بيانات الموقع الجغرافي المخزنة فيها */
const shrink=f=>new Promise((ok,no)=>{const u=URL.createObjectURL(f),i=new Image;i.onload=()=>{const k=Math.min(1,1600/Math.max(i.naturalWidth,i.naturalHeight)),c=document.createElement('canvas');c.width=Math.max(1,Math.round(i.naturalWidth*k));c.height=Math.max(1,Math.round(i.naturalHeight*k));const x=c.getContext('2d');x.fillStyle='#fff';x.fillRect(0,0,c.width,c.height);x.drawImage(i,0,0,c.width,c.height);URL.revokeObjectURL(u);const d=c.toDataURL('image/jpeg',.82);d.startsWith('data:image/jpeg')?ok(d):no()};i.onerror=()=>{URL.revokeObjectURL(u);no()};i.src=u});
const changed=()=>document.getElementById('f').dispatchEvent(new Event('change'));
const draw=()=>{grid.textContent='';S.items.forEach((it,n)=>{const d=document.createElement('div');d.className='pt '+it.s;if(it.d){const i=new Image;i.src=it.d;i.alt=T('صورة ','Photo ')+(n+1);d.append(i)}
 const b=document.createElement('button');b.type='button';b.textContent='×';b.setAttribute('aria-label',T('حذف الصورة ','Remove photo ')+(n+1));b.onclick=()=>{S.items.splice(S.items.indexOf(it),1);it.gone=true;if(it.id)q=q.then(()=>post({a:'del',id:it.id})).catch(()=>{});draw();changed()};d.append(b);grid.append(d)});
 const up=S.items.filter(i=>i.s==='up').length,er=S.items.filter(i=>i.s==='er').length;
 msg.textContent=up?T('جارٍ رفع الصور…','Uploading photos…'):er?T('تعذّر رفع بعض الصور. احذفها وأضفها من جديد.','Some photos failed. Remove them and add them again.'):S.count()?T(`تم رفع الصور (${S.count()}) ✓`,`Photos uploaded (${S.count()}) ✓`):'';msg.className='phsm'+(er&&!up?' er':'')};
inp.addEventListener('change',()=>{const fs=[...inp.files],room=MAX-S.items.length;inp.value='';
 fs.slice(0,Math.max(0,room)).forEach(f=>{const it={s:'up'};S.items.push(it);q=q.then(async()=>{if(it.gone)return;try{it.d=await shrink(f);draw();const r=await post({a:'add',img:it.d.split(',')[1]});if(!r.ok)throw 0;it.id=r.id;S.url=r.url;it.s='ok';if(it.gone)await post({a:'del',id:it.id})}catch(_){it.s='er'}draw();changed()})});
 draw();if(fs.length>room)msg.textContent=T(`الحد الأعلى ${MAX} صور.`,`Up to ${MAX} photos.`)});
return S})();
