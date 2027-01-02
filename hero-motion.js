/* حركة صورة الواجهة: الموج والنخيل يتحركان في الصورة نفسها. القناع hero-motion.png: أحمر=البحر، أخضر=الشجر، أزرق=الموج القادم للشاطئ */
(()=>{const im=document.querySelector('.xh-k>img');if(!im||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const VS='attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D I,M;uniform float t;
const vec2 Z=vec2(1320.,594.);
vec3 px(vec2 p){return texture2D(I,p/Z).rgb;}
void main(){vec2 p=u*Z,o=vec2(0.);vec3 m=texture2D(M,u).rgb;m.r*=clamp((594.-p.y)/45.,0.,1.);vec3 c;
 if(m.g>.004){float g=.72+.28*sin(t*.6-p.x*.006);
  o.x+=m.g*g*(7.2*sin(t*1.45-p.x*.012)+2.2*sin(t*3.1+p.x*.08+p.y*.03));
  o.y+=m.g*g*(2.*sin(t*2.4+p.x*.10)+.7*sin(t*3.7-p.y*.05+p.x*.05));}
 if(m.r>.004){float s=clamp((p.y-439.)/60.,0.,1.),k=mix(1.05,.30,s);
  o.y+=m.r*mix(.5,2.,s)*sin(p.y*k-t*2.1+1.6*sin(p.x*.028+t*.45));
  o.x+=m.r*mix(.7,2.4,s)*sin(p.y*k*.7+p.x*.045+t*1.5);
  o.y+=m.r*m.b*s*1.8*sin(t*.9+p.x*.01);
  float L=m.r*m.b*mix(2.,10.,s),f=fract(t/3.6),h=fract(f+.5);vec2 d=vec2(-.25,1.)*L;
  c=mix(px(p+o-d*(h-.5)),px(p+o-d*(f-.5)),1.-abs(2.*f-1.));
  float w=sin(p.y*k*1.3-t*2.4+sin(p.x*.05-t*.6)*2.)*sin(p.x*.09+p.y*.21+t*1.1);
  float sun=exp(-pow((p.x-210.)/34.,2.));
  c*=1.+m.r*.17*w;c+=m.r*sun*vec3(.28,.16,.09)*max(0.,w);
 }else c=px(p+o);
 gl_FragColor=vec4(c,1.);}`;
const load=s=>new Promise((y,n)=>{const i=new Image;i.onload=()=>y(i);i.onerror=n;i.src=s});
/* السمك: لوحة شفافة فوق الصورة، سرب صغير يسبح تحت سطح البحر */
const pond=base=>{const c=document.createElement('canvas');c.width=1320;c.height=594;c.className='fsh';c.setAttribute('aria-hidden','true');base.after(c);const g=c.getContext('2d');
 const R=(a,b)=>a+Math.random()*(b-a);
 const body=(L,w)=>{const p=new Path2D(),h=L*.17;p.moveTo(L*.5,0);p.bezierCurveTo(L*.36,-h*1.05,L*.04,-h*1.25,-L*.3,-h*.26+w*.4);p.lineTo(-L*.5,-h*1.05+w);p.quadraticCurveTo(-L*.41,w*.7,-L*.5,h*1.05+w);p.lineTo(-L*.3,h*.26+w*.4);p.bezierCurveTo(L*.04,h*1.25,L*.36,h*.95,L*.5,0);p.closePath();return p};
 /* الجوال يعرض الجهة اليمنى من الصورة فقط، فيسبح السرب في الجزء الظاهر من البحر */
 const P={wide:{a:0,b:480,y:464,s:11,n:6,L:24,v:17},near:{a:641,b:786,y:488,s:6,n:4,L:20,v:10}};let mode,S=[],last=0;
 const fill=z=>{S=Array.from({length:z.n},(_,i)=>({x:z.a+(z.b-z.a)*.55-i*z.L*1.35+R(-5,5),y:z.y+(i%3)*z.s+R(-2,2),v:z.v*R(.92,1.08),p:R(0,6)}))};
/* الموج يضرب الصخور والجدار: قمة تتقدم، ثم رذاذ، ثم زبد ينسحب إلى البحر */
 const dot=document.createElement('canvas');dot.width=dot.height=32;{const k=dot.getContext('2d'),q=k.createRadialGradient(16,16,0,16,16,16);q.addColorStop(0,'rgba(216,226,231,.95)');q.addColorStop(.35,'rgba(212,223,229,.5)');q.addColorStop(1,'rgba(208,220,226,0)');k.fillStyle=q;k.fillRect(0,0,32,32)}
 const put=(x,y,w,h,a)=>{if(a<=.01)return;g.globalAlpha=Math.min(1,a);g.drawImage(dot,x-w/2,y-h/2,w,h)};
 const mk=(pts,o)=>{const e=[];for(let i=1;i<pts.length;i++){const [x,y]=pts[i-1],[X,Y]=pts[i],n=Math.max(2,Math.round(Math.hypot(X-x,Y-y)/2.6));for(let k=0;k<n;k++)e.push({x:x+(X-x)*k/n,y:y+(Y-y)*k/n,r:Math.random(),q:Math.random(),j:R(-3.2,3.2)})}e.forEach((p,i)=>{p.y+=1.6*Math.sin(i*.31+1)+1.2*Math.sin(i*.83);p.e=Math.pow(Math.sin(Math.PI*(i+.5)/e.length),.8)});return {e,...o,t0:-9,next:o.first,hit:0,pw:1}};
 const SH=[mk([[404,475],[440,470],[470,465],[500,461],[518,459],[540,463]],{first:1e9,h:56,sx:-1,sy:-.12,gap:[3.6,5.4],hot:.8,n:260}),
  mk([[690,480],[720,484],[745,489],[772,494],[800,499],[826,503]],{first:2.6,h:27,sx:-.75,sy:.35,gap:[3.8,5.6],hot:.66,n:130})];
 let Q=[];
 /* موجة تأتي من الأفق، تكبر وهي تمشي، وتنكسر على طرف الجدار البعيد */
 const RO=[];let launch=.4;
 const roll=(t,dt)=>{if(t>=launch){RO.push({t,T:R(4.6,5.3),p:R(0,60),w:R(.85,1.15),y:R(-1.5,1.5)});launch=t+R(4.8,6.2)}
  for(let j=RO.length;j--;){const o=RO[j],kk=(t-o.t)/o.T,k=Math.min(1,kk),fd=Math.max(0,1-Math.max(0,kk-1)*o.T/1.1);/* بعد الضربة تنهار وتذوب خلال ثانية */if(k>=1&&!o.h){o.h=1;const w=SH[0];w.t0=t-1.15;w.pw=o.w;w.hit=0;w.ph=o.p;w.hot2=.8+R(-.08,.08);w.next=1e9}if(!fd){RO.splice(j,1);continue}
   const e=k*(.55+.45*k),z=.26+.74*e,X=150+368*e,Y=442.5+17*e+o.y*e,LN=265*z*(.8+.2*k),SL=21*z,H=(4+12.5*e)*o.w*(.25+.75*fd),al=Math.min(1,k/.12)*fd,N=72,P=[];
   for(let i=0;i<=N;i++){const q=i/N,E=Math.pow(Math.sin(Math.PI*Math.min(1,.06+q*.94)),.7),bow=Math.sin(q*2.6+o.p)*2.6*z;P.push({x:X-LN*q,y:Y+SL*q+bow,h:H*E*(.8+.2*Math.sin(q*9+o.p*2+t*.9)),E})}
   /* وجه الموجة الغامق ثم حافتها المضيئة */
   g.globalAlpha=al*.55;const G=g.createLinearGradient(0,Y-H,0,Y+SL+H*.7);G.addColorStop(0,'rgba(24,48,66,.85)');G.addColorStop(1,'rgba(20,42,58,.35)');g.fillStyle=G;g.beginPath();P.forEach((p,i)=>i?g.lineTo(p.x,p.y-p.h):g.moveTo(p.x,p.y-p.h));for(let i=N;i>=0;i--)g.lineTo(P[i].x-3*z,P[i].y+P[i].h*.45);g.closePath();g.fill();
   g.strokeStyle='rgba(176,198,210,.9)';for(let i=0;i<N;i++){const p=P[i],n=P[i+1];g.globalAlpha=al*p.E*(.42+.36*e);g.lineWidth=.7+1.3*z*p.E;g.beginPath();g.moveTo(p.x,p.y-p.h);g.lineTo(n.x,n.y-n.h);g.stroke()}
   /* الزبد يزيد كلما قربت من الجدار */
   const wh=Math.max(0,Math.min(1,(k-.22)/.6));if(wh)P.forEach((p,i)=>{for(let c=0;c<3;c++){const n=Math.sin(i*12.99+c*78.2+o.p)*43758.5,q=n-Math.floor(n),d=Math.max(0,Math.min(1,.62+.45*Math.sin(i*.27+o.p)+.3*Math.sin(i*.71-o.p*2)+wh*.35-.35));put(p.x+(q-.5)*7*z,p.y-p.h+(c*.38+q*.25)*p.h*1.15,(6+9*q)*z,(2.6+3.4*q)*z,al*wh*d*p.E*(.78-c*.2))}})}
  g.globalAlpha=1};
 const surf=(t,dt)=>{for(const w of SH){if(t>=w.next){w.t0=t;w.pw=R(.68,1.15);w.ph=R(0,60);w.hit=0;w.hot2=w.hot+R(-.16,.14);w.next=t+R(...w.gap)}
   const u=t-w.t0,A=1.15,N=w.e.length,den=i=>{const n=.5+.32*Math.sin(i*.19+w.ph)+.3*Math.sin(i*.43-w.ph*1.7);return Math.max(0,Math.min(1,n*1.35-.22))*w.e[i].e};if(u<0||u>4.4)continue;
   if(u<A){const k=u/A,D=46*(1-k)*(1-k*.25);w.e.forEach((p,i)=>{const b=den(i);put(p.x+w.sx*D+p.j,p.y+w.sy*D+p.j*.6,8+p.r*9,2.2+p.q*2,k*k*b*(.08+.26*p.r)*w.pw)})}
   else{const v=u-A,up=Math.sin(Math.min(1,v/.55)*Math.PI/2)*Math.max(0,1-Math.max(0,v-.55)/1.5),f=Math.max(0,1-v/3.1);
    w.e.forEach((p,i)=>{const back=Math.max(0,v-.8)*7*p.q;put(p.x+w.sx*back+p.j,p.y-up*(1+7*p.r*p.q)*w.pw+w.sy*back+p.j*.7,6+p.r*9+v*2.6,2.6+p.q*3+up*2.6,f*f*den(i)*(.1+.4*p.r)*w.pw)});
    /* الرذاذ يخرج خلال نصف ثانية متتابعًا على امتداد الجدار */
    const want=Math.round(w.n*w.pw*Math.min(1,v/.5));while(w.hit<want){w.hit++;const c=w.hot2+(Math.random()+Math.random()-1)*.34,p=w.e[Math.max(0,Math.min(N-1,Math.floor(c*N)))],near=Math.exp(-Math.pow((c-w.hot2)/.17,2)),V=Math.sqrt(2*150*w.h*w.pw*R(.12,1)*(.25+.75*near)),fine=Math.random()<.3;
     Q.push({x:p.x+R(-3,3),y:p.y+R(-2,1),vx:R(-15,11)+(-w.sx)*4,vy:-V,l:0,T:R(.7,1.35),r:fine?R(.7,1.35):R(3.2,8),a:fine?.6:R(.1,.27),m:fine?0:10,y0:p.y+2})}}}
  Q=Q.filter(o=>{o.l+=dt;if(o.l>=o.T)return false;o.vy+=150*dt;o.vx*=1-dt*.5;o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.vy>0&&o.y>o.y0)return false;const k=o.l/o.T,z=o.r*2+o.m*k;put(o.x,o.y,z,z*(o.m?.9:1.25),o.a*(1-k*k));return true});g.globalAlpha=1};
 return t=>{const dt=Math.min(.06,t-last);last=t;g.clearRect(0,0,1320,594);const q=c.getBoundingClientRect(),m=q.width/q.height<1.6?'near':'wide',z=P[m];if(m!==mode){mode=m;fill(z)}
  g.fillStyle='#0c1b26';for(const f of S){f.x+=f.v*dt;if(f.x>z.b+z.L)f.x=z.a-z.L*R(1,2.5);const a=Math.max(0,Math.min(1,(f.x-z.a)/30,(z.b-f.x)/40))*.42;if(!a)continue;
   g.save();g.translate(f.x,f.y+Math.sin(t*1.1+f.p)*(m==='near'?1.2:2.2));g.rotate(Math.sin(t*.9+f.p)*.07);g.globalAlpha=a;g.fill(body(z.L,Math.sin(t*8+f.p)*2));g.restore()}if(m==='wide')roll(t,dt);surf(t,dt)}};
/* السياح: يمشون ذهابًا وإيابًا خلف سور الممشى، وقضبان السور تظهر أمامهم، ويصغرون كلما ابتعدوا */
const walk=base=>{const c=document.createElement('canvas');c.width=1320;c.height=594;c.className='wlk';c.setAttribute('aria-hidden','true');base.after(c);const g=c.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a);
 const TB=[[520,435.5,446],[640,435.5,446],[800,434.5,446.5],[822,434,448],[860,434,449.8],[900,434.3,451.8],[960,435,455],[1000,436,457.6],[1060,437.4,460.6],[1100,437.6,462.6],[1160,438,465.2],[1200,438,467],[1250,438.2,469.4],[1330,438.4,470.6]];
 const at=x=>{let i=1;while(i<TB.length-1&&TB[i][0]<x)i++;const a=TB[i-1],b=TB[i],k=Math.max(0,Math.min(1,(x-a[0])/(b[0]-a[0])));return [a[1]+(b[1]-a[1])*k,a[2]+(b[2]-a[2])*k]};
 const PO=[];for(let x=823;x<905;x+=6.7)PO.push(x);PO.push(908,916,923.6,931.6,940,949,958,967,977,987.6,998.6,1009.6,1022,1034.6,1049,1064,1080,1097.4,1117,1137,1158,1180,1203,1228,1256,1286,1318);
 const BAR=[.17,.29,.41,.53,.66,.78,.9],SK=['#b98d6c','#c9a07f','#8f6547','#a97d5d'];
 /* k: رجل، امرأة، ثوب، عباية، طفل — t: الجزء العلوي، b: السفلي، o: الإضافات */
 const M=(k,t,b,o={})=>({k,t,b,sk:SK[Math.floor(R(0,4))],hr:'#2a211c',s:R(.96,1.04),...o});
 const GR=[{p:[M('m','#b9c3c6','#5d5647',{hat:'#cfc3a4',bag:'#7a4a3a',sh:1}),M('w','#b58d80','#e0d8c8',{sun:'#c4b791',dx:.36})]},
  {p:[M('t','#cfd2d0','#cfd2d0',{gh:'#b88f88'}),M('a','#1c1d22','#1c1d22',{dx:.4,s:.94}),M('c','#a8935c','#3c4a5c',{dx:.72,s:.6})]},
  {p:[M('m','#5f7f96','#2f3640',{bag:'#39434b'})]},{p:[M('w','#dfe3e2','#4c5f78',{hr:'#6b4a2c',bag:'#7f5546'}),M('m','#7d8b6a','#8d8268',{sh:1,hat:'#3b4a58',dx:-.38})]},
  {p:[M('t','#d3d5d3','#d3d5d3',{gh:'#ececea'})]},{p:[M('a','#23212b','#23212b',{s:.94}),M('a','#3a3140','#3a3140',{dx:.36,s:.92})]},
  {p:[M('m','#93564e','#3a4350',{hat:'#d8d3c6',sh:1})]}];
 const ST=[1010,1130,905,1235,760,1075,620];GR.forEach((q,i)=>{q.x=ST[i]+R(-15,15);q.d=i%2?1:-1;q.v=R(.52,.7);q.z=R(0,1);q.ph=R(0,6);q.w=0;q.lo=i%3?R(540,790):R(815,880);q.hi=i%3===1?R(1180,1270):1350;q.m=1});
 const man=(p,x,y,h,a,mv,d)=>{const L=(X,Y,X2,Y2,w,cl)=>{g.strokeStyle=cl;g.lineWidth=w;g.beginPath();g.moveTo(X,Y);g.lineTo(X2,Y2);g.stroke()},sw=Math.sin(a)*mv,bob=Math.abs(Math.cos(a))*h*.012*mv,hip=y-h*.47-bob,shd=y-h*.8-bob,hd=y-h*.915-bob,w=h*.075;g.lineCap='round';
  g.globalAlpha=.3;g.fillStyle='#14181c';g.beginPath();g.ellipse(x,y+.3,h*.17,h*.025,0,0,7);g.fill();g.globalAlpha=1;
  const long=p.k==='t'||p.k==='a';
  /* الأرجل */
  if(!long)for(const q of [-1,1]){const f=sw*q,kx=x+f*h*.085+d*h*.018,ky=y-h*.25-bob*.5,fx=x+f*h*.155-d*Math.max(0,-f)*h*.03,fy=y-Math.max(0,Math.cos(a)*q)*h*.035*mv,cl=p.k==='w'&&!p.sh?p.b:p.b;L(x,hip,kx,ky,w*1.05,cl);L(kx,ky,fx,fy-h*.02,w*.85,p.sh?p.sk:cl);L(fx,fy-h*.012,fx+d*h*.045,fy-h*.008,h*.03,q>0?'#d9d6cf':'#c9c5bd')}
  else{for(const q of [-1,1]){const f=sw*q;L(x+f*h*.09,y-h*.05,x+f*h*.12+d*h*.03,y-h*.01,h*.03,'#4a3a30')}g.fillStyle=p.b;g.beginPath();g.moveTo(x-h*.075,shd+h*.1);g.lineTo(x+h*.075,shd+h*.1);g.quadraticCurveTo(x+h*.078,hip,x+h*.085+sw*h*.03,y-h*.035);g.lineTo(x-h*.085+sw*h*.03,y-h*.035);g.quadraticCurveTo(x-h*.078,hip,x-h*.075,shd+h*.1);g.fill()}
  /* الذراع البعيدة ثم الجذع ثم القريبة */
  const arm=(q,cl)=>{const f=-sw*q,ex=x+f*h*.07,ey=shd+h*.2,hx=x+f*h*.13+d*h*.03,hy=hip+h*.0;L(x,shd+h*.05,ex,ey,h*.05,cl);L(ex,ey,hx,hy,h*.038,long?cl:p.sk)};
  arm(1,p.t);g.fillStyle=p.t;g.beginPath();g.moveTo(x-h*.08,shd+h*.03);g.quadraticCurveTo(x,shd-h*.03,x+h*.08,shd+h*.03);g.lineTo(x+h*.07,hip+h*.02);g.lineTo(x-h*.07,hip+h*.02);g.closePath();g.fill();
  if(p.bag){g.fillStyle=p.bag;g.beginPath();g.ellipse(x-d*h*.085,shd+h*.13,h*.055,h*.105,0,0,7);g.fill()}arm(-1,p.t);
  /* الرأس وغطاؤه */
  L(x,shd,x+d*h*.005,hd+h*.03,h*.045,p.sk);g.fillStyle=p.sk;g.beginPath();g.ellipse(x+d*h*.008,hd,h*.052,h*.066,0,0,7);g.fill();
  if(p.k==='a'||p.gh){g.fillStyle=p.gh||p.t;g.beginPath();g.ellipse(x-d*h*.01,hd-h*.008,h*.052,h*.062,0,0,7);g.fill();g.beginPath();g.moveTo(x-d*h*.058,hd);g.lineTo(x-d*h*.07,shd+h*.05);g.lineTo(x+d*h*.03,shd+h*.03);g.lineTo(x+d*h*.015,hd);g.fill();g.fillStyle=p.sk;g.beginPath();g.ellipse(x+d*h*.028,hd+h*.006,h*.028,h*.042,0,0,7);g.fill();if(p.gh)L(x-h*.05,hd-h*.042,x+h*.05,hd-h*.042,h*.016,'#1b1b1b')}
  else{g.fillStyle=p.hr;g.beginPath();g.ellipse(x-d*h*.012,hd-h*.018,h*.054,h*.056,0,Math.PI*.95,Math.PI*2.05);g.fill();if(p.k==='w'){g.beginPath();g.ellipse(x-d*h*.04,hd+h*.03,h*.03,h*.07,0,0,7);g.fill()}
   if(p.hat){g.fillStyle=p.hat;g.beginPath();g.ellipse(x,hd-h*.035,h*.057,h*.042,0,Math.PI,0);g.fill();L(x,hd-h*.036,x+d*h*.085,hd-h*.032,h*.015,p.hat)}
   if(p.sun){g.fillStyle=p.sun;g.beginPath();g.ellipse(x,hd-h*.034,h*.105,h*.022,0,0,7);g.fill();g.beginPath();g.ellipse(x,hd-h*.04,h*.052,h*.045,0,Math.PI,0);g.fill()}}};
 let last=0;return t=>{const dt=Math.min(.06,t-last);last=t;g.setTransform(1,0,0,1,0,0);g.globalCompositeOperation='source-over';g.clearRect(500,380,820,110);
  for(const q of [...GR].sort((a,b)=>b.z-a.z)){let [T,B]=at(q.x);const H=(B-T)*1.6;
   /* وقفة قصيرة أحيانًا، والتفاف عند نهاية المشوار */
   if(q.w>0)q.w-=dt;else{if(Math.random()<dt*.035)q.w=R(2,4.5);if(q.x<q.lo&&q.d<0||q.x>q.hi&&q.d>0){q.d*=-1;q.w=q.x>1330?0:R(.6,1.6)}}
   const go=q.w>0?0:1;q.m+=(go-q.m)*Math.min(1,dt*4);q.x+=q.d*q.v*H*dt*q.m;q.ph+=q.v*dt*q.m*Math.PI/.4;
   for(const p of q.p){const x=q.x+(p.dx||0)*H,[a,b]=at(x),h=(b-a)*1.6*p.s*(1-.05*q.z);man(p,x,b-.6-q.z*(b-a)*.13,h,q.ph*(p.k==='c'?1.5:1)+(p.dx||0)*5,q.m,q.d)}}
  /* إضاءة الغروب نفسها: أغمق من تحت، ثم السور فوق الأشخاص فقط */
  g.globalCompositeOperation='source-atop';g.globalAlpha=1;{const q=g.createLinearGradient(0,415,0,470);q.addColorStop(0,'rgba(34,56,74,.2)');q.addColorStop(1,'rgba(34,56,74,.44)');g.fillStyle=q;g.fillRect(500,380,820,110)}
  g.globalAlpha=.86;g.strokeStyle='#67747e';g.lineCap='butt';
  for(const f of [0,...BAR]){g.lineWidth=f?1.05:1.7;g.beginPath();TB.forEach(([x,a,b],i)=>i?g.lineTo(x,a+(b-a)*f):g.moveTo(x,a+(b-a)*f));g.globalAlpha=f?.72:.95;g.stroke()}
  g.globalAlpha=.9;g.strokeStyle='#5c6973';for(const x of PO){const [a,b]=at(x),k=(b-a)/29;g.lineWidth=.8+1.3*k;g.beginPath();g.moveTo(x,b);g.quadraticCurveTo(x-3*k,(a+b)/2,x+7*k,a);g.stroke()}
  g.globalAlpha=1}};
/* الإنارة: أعمدة الصورة نفسها تضيء واحدًا تلو الآخر، وكشافات صغيرة أسفل السور، ثم تثبت بلا رسم متكرر */
const lamp=base=>{const c=document.createElement('canvas');c.width=1320;c.height=594;c.className='lmp';c.setAttribute('aria-hidden','true');base.after(c);const g=c.getContext('2d');
 const G=(x,y,rx,ry,a,col='255,190,104')=>{g.save();g.translate(x,y);g.scale(1,ry/rx);const q=g.createRadialGradient(0,0,0,0,0,rx);q.addColorStop(0,`rgba(${col},${a})`);q.addColorStop(.3,`rgba(${col},${a*.45})`);q.addColorStop(1,`rgba(${col},0)`);g.fillStyle=q;g.fillRect(-rx,-rx,rx*2,rx*2);g.restore()};
 /* س، ص للرأس، الحجم، ص الأرض (0 = إنارة شارع بعيدة) */
 const L=[[531,425,.55,445],[897.5,399,.75,450],[957,391,.9,453],[1019,384.5,1,457],[1172.5,369,1.25,463],[1246,373.5,1.3,467],[1077,388.5,.4,0],[1091,388.5,.4,0],[1103,374.5,.5,0],[1122,374.5,.5,0],[1146,363.5,.6,0],[1169,363.5,.6,0]];
 const base2=[[823,447.6],[843,448.6],[863,450],[883,451],[903,452],[923.6,453],[949,454.4],[977,456.2],[1009.6,458],[1049,460],[1097.4,462.4],[1137,464.2],[1180,466],[1228,468.3],[1286,470]];
 const deck=[];for(let x=532;x<800;x+=27)deck.push([x,446.5]);
 const J=[...L.map((l,i)=>({t:.5+i*.16,f:a=>{const [x,y,z,b]=l;G(x,y,95*z,80*z,.15*a);G(x,y,30*z,30*z,.62*a);G(x,y,6.5*z,6*z,1*a,'255,236,200');G(x,y,3.4*z,3*z,1*a,'255,250,236');
   if(b){const q=g.createLinearGradient(0,y,0,b);q.addColorStop(0,`rgba(255,196,116,${.13*a})`);q.addColorStop(1,`rgba(255,196,116,${.03*a})`);g.fillStyle=q;g.beginPath();g.moveTo(x-1.5,y);g.lineTo(x+1.5,y);g.lineTo(x+30*z,b);g.lineTo(x-30*z,b);g.closePath();g.fill();G(x,b-3*z,46*z,6.5*z,.4*a)}}})),
  ...base2.map(([x,y],i)=>({t:1.6+i*.09,f:a=>{const k=.55+(x-820)/700;G(x,y-1,15*k,8*k,.5*a);G(x,y+5*k,17*k,9*k,.3*a);G(x,y-1,2.6*k,2.2*k,1*a,'255,240,208')}})),
  ...deck.map(([x,y],i)=>({t:1.5+i*.08,f:a=>{G(x,y,10,5.5,.46*a);G(x,y+4.5,12,7,.24*a);G(x,y,1.8,1.6,1*a,'255,240,208');if(x>545&&x<745)G(x,494,3.2,13,.2*a)}}))];
 let done=false;return t=>{if(done)return;g.clearRect(0,0,1320,594);let all=true;for(const j of J){const a=Math.max(0,Math.min(1,(t-j.t)/.7));if(a<1)all=false;if(a)j.f(a)}done=all}};
/* النوارس: سرب صغير يطير فوق البحر، يرفرف ثم ينساب. كل طائر مجسّم بسيط يُسقط على الصورة، فتتغير أجنحته مع الميل والاتجاه */
const gulls=base=>{const c=document.createElement('canvas');c.width=1980;c.height=891;c.className='fsh';c.setAttribute('aria-hidden','true');base.after(c);const g=c.getContext('2d'),R=(a,b)=>a+Math.random()*(b-a),mix=(a,b,k)=>a+(b-a)*k;
 /* wide: الصورة كاملة، near: الجزء الأيمن الظاهر في الجوال */
 const P={wide:{a:-60,b:1120,n:8,s:[.62,1.6],y:[290,352],up:165},near:{a:610,b:1345,n:5,s:[.62,1.15],y:[238,284],up:0}};
 const N=12,CH=s=>.30*Math.pow(1-s,.55)*(1-.25*s)+.035*(1-s),LE=s=>.13+.13*Math.sin(Math.min(1,s/.48)*Math.PI/2)-Math.pow(Math.max(0,s-.42)/.58,1.5)*.46;
 let mode,B=[],last=0,tk=0,of=0,ln=0;
 const born=(z,i,first)=>{const k=z.n>1?(i+.5)/z.n:.5,d=i%3===2?-1:1,s=mix(z.s[0],z.s[1],Math.pow(k,1.4))*R(.93,1.07);return {d,s,x:first?mix(z.a+80,z.b-80,((i*.618+.17)%1)):d>0?z.a-R(20,160):z.b+R(20,160),y:mix(z.y[1],z.y[0],((i*.382+.3)%1))+R(-14,14),v:R(21,27)*(.45+.55*s),yaw:R(.5,.85),ph:R(0,6.3),w:R(2.9,3.5)/Math.sqrt(s),f:Math.random()<.5?1:0,fa:.5,ft:R(.5,3),q:R(0,6.3),z:k}};
 const bird=(b,t)=>{const S=30*b.s,sl=Math.sin(t*.5+b.q),roll=.16*Math.sin(t*.43+b.q*1.7),pit=.05+.07*sl,E=.42,cy=Math.cos(b.yaw),sy=Math.sin(b.yaw),cr=Math.cos(roll),sr=Math.sin(roll),cp=Math.cos(pit),sp=Math.sin(pit),cE=Math.cos(E),sE=Math.sin(E);
  /* x للأمام، y للجانب، z للأعلى */
  const pr=(x,y,z)=>{let Y=y*cr-z*sr,Z=y*sr+z*cr,X=x*cp-Z*sp;Z=x*sp+Z*cp;const u=X*cy-Y*sy,w=X*sy+Y*cy;return [u*b.d*S,-(Z*cE+w*sE)*S]};
  const fl=b.fa,a1=mix(.16,.1+.62*Math.sin(b.ph),fl),a2=mix(-.12,-.1+.55*Math.sin(b.ph-.95),fl),bob=-fl*Math.sin(b.ph)*.05;
  const wing=q=>{const L=[],T=[];let y=.05,z=.03+bob;for(let i=0;i<=N;i++){const s=i/N;if(i){const a=mix(a1,a2,Math.max(0,Math.min(1,(s-.28)/.3)));y+=Math.cos(a)/N;z+=Math.sin(a)/N}const l=LE(s);L.push(pr(l,q*y,z));T.push(pr(l-CH(s),q*y,z-.012))}return {L,T}};
  const path=(W,i0)=>{g.beginPath();W.L.forEach((p,i)=>{if(i>=i0)i===i0?g.moveTo(p[0],p[1]):g.lineTo(p[0],p[1])});for(let i=N;i>=i0;i--)g.lineTo(W.T[i][0],W.T[i][1]);g.closePath()};
  const paint=(q,far)=>{const W=wing(q),r=W.L[0],e=W.L[N],G=g.createLinearGradient(r[0],r[1],e[0],e[1]);G.addColorStop(0,far?'#a9adb2':'#dcdbd8');G.addColorStop(.6,far?'#979ca3':'#c6c8ca');G.addColorStop(1,far?'#7f858d':'#a2a7ad');g.fillStyle=G;path(W,0);g.fill();
   /* طرف الجناح الأسود وحافة خلفية فاتحة */
   g.fillStyle='#2b3036';path(W,N-3);g.fill();g.strokeStyle=far?'rgba(214,214,212,.5)':'rgba(244,240,234,.75)';g.lineWidth=.022*S;g.beginPath();W.T.slice(0,N-2).forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke();
   g.strokeStyle='rgba(84,92,101,.55)';g.lineWidth=.02*S;g.beginPath();W.L.forEach((p,i)=>i?g.lineTo(p[0],p[1]):g.moveTo(p[0],p[1]));g.stroke()};
  g.save();g.translate(b.x,b.y+sl*7*b.s-b.up);g.lineJoin=g.lineCap='round';g.globalAlpha=b.al*mix(.82,1,b.z);
  paint(1,true);
  /* الذيل ثم الجسم ثم الرأس والمنقار */
  g.fillStyle='#d4d3d0';g.beginPath();[[-.26,.035],[-.5,.1],[-.52,0],[-.5,-.1],[-.26,-.035]].forEach((p,i)=>{const e=pr(p[0],p[1],bob);i?g.lineTo(e[0],e[1]):g.moveTo(e[0],e[1])});g.closePath();g.fill();
  const el=(x,z,rx,rz,f)=>{const m=pr(x,0,z+bob),n=pr(x+.1,0,z+bob);g.fillStyle=f;g.beginPath();g.ellipse(m[0],m[1],Math.max(rz,rx*Math.hypot(n[0]-m[0],n[1]-m[1])/(.1*S))*S,rz*S,Math.atan2((n[1]-m[1]),(n[0]-m[0])),0,7);g.fill()};
  const t0=pr(0,0,.1+bob),t1=pr(0,0,-.1+bob),G=g.createLinearGradient(0,t0[1],0,t1[1]);G.addColorStop(0,'#f1eeea');G.addColorStop(.55,'#dddad6');G.addColorStop(1,'#a8a7a8');
  el(-.02,0,.33,.085,G);el(.27,.03,.1,.066,'#ece9e5');
  const k0=pr(.35,0,.025+bob),k1=pr(.45,0,.005+bob);g.strokeStyle='#c98f3c';g.lineWidth=.032*S;g.beginPath();g.moveTo(k0[0],k0[1]);g.lineTo(k1[0],k1[1]);g.stroke();
  if(S>22){const e=pr(.31,-.05,.045+bob);g.fillStyle='#23272b';g.beginPath();g.arc(e[0],e[1],.013*S,0,7);g.fill()}
  paint(-1,false);g.restore()};
 return t=>{const dt=Math.min(.06,t-last);last=t;const q=c.getBoundingClientRect(),m=q.width/q.height<1.6?'near':'wide',z=P[m];/* أعلى حد للطيران: تحت الاسم والرخصة، مهما كان قص الصورة */
  if(!(tk++%30)){const sc=Math.max(q.width/1320,q.height/594),h=document.querySelector('.hn');of=Math.max(0,(document.querySelector('.xh-b').getBoundingClientRect().top-q.top)/sc);ln=h?of+(h.getBoundingClientRect().bottom-q.top)/sc+38:0}
  if(m!==mode){mode=m;B=Array.from({length:z.n},(_,i)=>born(z,i,true))}
  g.setTransform(1,0,0,1,0,0);g.clearRect(0,0,1980,891);g.setTransform(1.5,0,0,1.5,0,0);
  B.forEach((b,i)=>{b.x+=b.d*b.v*dt;if(b.d>0?b.x>z.b+40:b.x<z.a-40)b=B[i]=born(z,i,false);
   /* رفرفة قصيرة ثم انسياب */
   b.ft-=dt;if(b.ft<0){b.f=1-b.f;b.ft=b.f?R(1.6,3.6):R(2,4.5)}b.fa+=(b.f-b.fa)*Math.min(1,dt*2.2);b.ph+=b.w*dt*mix(1.2,2.1,b.fa);
   /* يتلاشى قبل البرج حتى لا يمر فوقه */
   b.al=Math.max(0,Math.min(1,(1165-b.x)/55))*Math.min(1,t/1.2);/* يرتفع عند الأطراف وينزل تحت الاسم ورقم الرخصة */
   {const k=Math.max(0,Math.min(1,(Math.abs(b.x-660)-250)/230));b.up=z.up*k*k*(3-2*k)*(.25+.75*Math.abs(Math.sin(b.q*3)));const Y=Math.max(b.y,ln+(b.y-z.y[0])*.35);b.up=Math.min(b.up,Math.max(0,Y-of-34))+b.y-Y}if(b.al>.01)bird(b,t)})}};
const go=async()=>{const [A,B]=await Promise.all([load(im.currentSrc||im.src),load('img/hero-motion.png?v=3')]);
 const c=document.createElement('canvas');c.width=1320;c.height=594;
 const g=c.getContext('webgl',{alpha:false,antialias:false,depth:false,powerPreference:'low-power'});if(!g)return;
 const P=g.createProgram();for(const [k,s] of [[g.VERTEX_SHADER,VS],[g.FRAGMENT_SHADER,FS]]){const h=g.createShader(k);g.shaderSource(h,s);g.compileShader(h);g.attachShader(P,h)}
 g.linkProgram(P);if(!g.getProgramParameter(P,g.LINK_STATUS))return;g.useProgram(P);
 g.bindBuffer(g.ARRAY_BUFFER,g.createBuffer());g.bufferData(g.ARRAY_BUFFER,new Float32Array([-1,-1,3,-1,-1,3]),g.STATIC_DRAW);
 const a=g.getAttribLocation(P,'a');g.enableVertexAttribArray(a);g.vertexAttribPointer(a,2,g.FLOAT,false,0,0);
 [[A,'I'],[B,'M']].forEach(([x,n],i)=>{g.activeTexture(g.TEXTURE0+i);g.bindTexture(g.TEXTURE_2D,g.createTexture());for(const q of [g.TEXTURE_WRAP_S,g.TEXTURE_WRAP_T])g.texParameteri(g.TEXTURE_2D,q,g.CLAMP_TO_EDGE);for(const q of [g.TEXTURE_MIN_FILTER,g.TEXTURE_MAG_FILTER])g.texParameteri(g.TEXTURE_2D,q,g.LINEAR);g.texImage2D(g.TEXTURE_2D,0,g.RGB,g.RGB,g.UNSIGNED_BYTE,x);g.uniform1i(g.getUniformLocation(P,n),i)});
 const T=g.getUniformLocation(P,'t');let time=0,last=0,on=false,dead=false;
 const draw=()=>{g.uniform1f(T,time);g.drawArrays(g.TRIANGLES,0,3)};
 const tick=n=>{if(!on||dead)return;requestAnimationFrame(tick);const d=n-last;if(d<30)return;last=n;time+=Math.min(d,60)/1000;draw();ppl(time);lit(time);fish(time);fly(time)};
 c.setAttribute('role','img');c.setAttribute('aria-label',im.alt);
 c.addEventListener('webglcontextlost',()=>{dead=true;c.remove();document.querySelectorAll('.fsh,.wlk,.lmp').forEach(x=>x.remove());im.hidden=false;im.style.display=''});
 draw();im.after(c);im.style.display='none';const fish=pond(c),ppl=walk(c),lit=lamp(document.querySelector('.wlk')),fly=gulls(c);
 new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(tick)}else if(!v)on=false}).observe(c)};
const run=()=>go().catch(()=>{});document.readyState==='complete'?run():addEventListener('load',run)})();
