/* حركة صورة الواجهة: الموج والنخيل يتحركان في الصورة نفسها. القناع hero-motion.png: أحمر=البحر، أخضر=الشجر، أزرق=الموج القادم للشاطئ */
(()=>{const im=document.querySelector('.xh-k>img');if(!im||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const VS='attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D I,M;uniform float t;
const vec2 Z=vec2(1320.,594.);
vec3 px(vec2 p){return texture2D(I,p/Z).rgb;}
void main(){vec2 p=u*Z,o=vec2(0.);vec3 m=texture2D(M,u).rgb;vec3 c;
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
 const tick=n=>{if(!on||dead)return;requestAnimationFrame(tick);const d=n-last;if(d<30)return;last=n;time+=Math.min(d,60)/1000;draw();fish(time)};
 c.setAttribute('role','img');c.setAttribute('aria-label',im.alt);
 c.addEventListener('webglcontextlost',()=>{dead=true;c.remove();document.querySelectorAll('.fsh').forEach(x=>x.remove());im.hidden=false;im.style.display=''});
 draw();im.after(c);im.style.display='none';const fish=pond(c);
 new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(tick)}else if(!v)on=false}).observe(c)};
const run=()=>go().catch(()=>{});document.readyState==='complete'?run():addEventListener('load',run)})();
