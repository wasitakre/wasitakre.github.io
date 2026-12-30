/* حركة صورة الواجهة: الموج والنخيل يتحركان في الصورة نفسها. القناع hero-motion.png: أحمر=البحر، أخضر=الشجر، أزرق=الموج القادم للشاطئ */
(()=>{const im=document.querySelector('.xh-k>img');if(!im||matchMedia('(prefers-reduced-motion:reduce)').matches)return;
const VS='attribute vec2 a;varying vec2 u;void main(){u=vec2(a.x*.5+.5,.5-a.y*.5);gl_Position=vec4(a,0.,1.);}';
const FS=`precision highp float;varying vec2 u;uniform sampler2D I,M;uniform float t;
const vec2 Z=vec2(1320.,594.);
vec3 px(vec2 p){return texture2D(I,p/Z).rgb;}
void main(){vec2 p=u*Z,o=vec2(0.);vec3 m=texture2D(M,u).rgb;vec3 c;
 if(m.g>.004){float g=.62+.38*sin(t*.55-p.x*.006);
  o.x+=m.g*g*(3.6*sin(t*1.25-p.x*.012)+1.7*sin(t*2.9+p.x*.11+p.y*.07));
  o.y+=m.g*g*(1.3*sin(t*2.3+p.x*.13)+.8*sin(t*3.7-p.y*.12+p.x*.05));}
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
/* السمك: لوحة شفافة فوق الصورة، سمك يقفز برذاذ وسرب يسبح تحت السطح */
const pond=base=>{const c=document.createElement('canvas');c.width=1320;c.height=594;c.className='fsh';c.setAttribute('aria-hidden','true');base.after(c);const g=c.getContext('2d');
 const R=(a,b)=>a+Math.random()*(b-a);
 const body=(L,w)=>{const p=new Path2D(),h=L*.17;p.moveTo(L*.5,0);p.bezierCurveTo(L*.36,-h*1.05,L*.04,-h*1.25,-L*.3,-h*.26+w*.4);p.lineTo(-L*.5,-h*1.05+w);p.quadraticCurveTo(-L*.41,w*.7,-L*.5,h*1.05+w);p.lineTo(-L*.3,h*.26+w*.4);p.bezierCurveTo(L*.04,h*1.25,L*.36,h*.95,L*.5,0);p.closePath();return p};
 const draw=(L,w)=>{const h=L*.17,q=g.createLinearGradient(0,-h,0,h);q.addColorStop(0,'#27404f');q.addColorStop(.42,'#7fa0b2');q.addColorStop(.62,'#dfe9ee');q.addColorStop(1,'#f6efe4');
  g.fillStyle='#35505f';g.beginPath();g.moveTo(L*.14,-h*.8);g.quadraticCurveTo(-L*.02,-h*1.9,-L*.12,-h*.72);g.closePath();g.fill();
  g.fillStyle=q;const b=body(L,w);g.fill(b);g.strokeStyle='rgba(24,42,54,.55)';g.lineWidth=.9;g.stroke(b);
  g.strokeStyle='rgba(30,52,66,.45)';g.beginPath();g.arc(L*.2,0,h*.78,-1.05,1.05);g.stroke();
  g.fillStyle='rgba(60,88,104,.8)';g.beginPath();g.moveTo(L*.14,h*.2);g.quadraticCurveTo(L*.02,h*1.15,-L*.05,h*.5);g.closePath();g.fill();
  g.fillStyle='#13222c';g.beginPath();g.arc(L*.36,-h*.24,Math.max(1.1,L*.026),0,7);g.fill()};
 let J=[],D=[],W=[],next=.6,last=0;const S=[0,1,2,3,4,5].map(i=>({x:-60-i*34+R(-8,8),y:464+(i%3)*11+R(-3,3),v:R(15,19),p:R(0,6)}));
 const splash=(x,y,n,t)=>{W.push({x,y,t});for(let i=0;i<n;i++)D.push({x:x+R(-5,5),y,vx:R(-34,34),vy:R(-95,-35),r:R(.8,2.1),y0:y})};
 return t=>{const dt=Math.min(.06,t-last);last=t;g.clearRect(0,0,1320,594);const b=c.getBoundingClientRect(),near=b.width/b.height<1.6;/* الجوال يعرض الجهة اليمنى من الصورة فقط */
  if(!near)for(const f of S){f.x+=f.v*dt;if(f.x>520)f.x=R(-120,-40);const a=Math.max(0,Math.min(1,(f.x-4)/40,(480-f.x)/70))*.42;if(!a)continue;g.save();g.translate(f.x,f.y+Math.sin(t*1.1+f.p)*2.2);g.rotate(Math.sin(t*.9+f.p)*.07);g.globalAlpha=a;g.fillStyle='#0c1b26';g.fill(body(24,Math.sin(t*8+f.p)*2));g.restore()}
  if(t>next){const k=!near&&Math.random()<.4?2:1,d=Math.random()<.5?1:-1;for(let i=0;i<k;i++){const w=near?R(38,48):R(66,92),n=near?1:Math.floor(R(1,3)),/* عدد النطات التالية */
    x=near?(d>0?R(676,690):R(752,766)):(d>0?R(60,170):R(340,450)),y=near?R(494,501):R(470,490);J.push({x:x-i*d*44,y:y+i*4,w,d,h:near?R(38,50):R(50,70),T:R(.95,1.15),t:t+i*.25,L:near?40:R(46,56),s:0,n:near?1:n})}next=t+R(3,4.6)}
  J=J.filter(f=>{const u=(t-f.t)/f.T;if(u<0)return true;if(!f.s){f.s=1;splash(f.x,f.y,9,t)}if(u>=1){splash(f.x+f.d*f.w,f.y,13,t);if(f.n-->0){f.x+=f.d*f.w;if(near){f.d*=-1}else f.x+=f.d*14;f.h*=.86;f.t=t+.16;f.s=0;return true}return false}
   const x=f.x+f.d*f.w*u,y=f.y+7-(f.h+7)*4*u*(1-u),an=Math.atan2(-(f.h+7)*4*(1-2*u),f.w);g.save();g.beginPath();g.rect(0,0,1320,f.y);g.clip();g.translate(x,y);g.scale(f.d,1);g.rotate(an);g.globalAlpha=.94;draw(f.L,Math.sin(t*17)*3);g.restore();return true});
  W=W.filter(o=>{const a=(t-o.t)/1.5;if(a>=1)return false;g.strokeStyle=`rgba(235,244,248,${.6*(1-a)})`;g.lineWidth=1.3;for(const k of [1,.55]){g.beginPath();g.ellipse(o.x,o.y+1,4+30*a*k,1.2+6*a*k,0,0,7);g.stroke()}return true});
  g.fillStyle='rgba(240,248,252,.88)';D=D.filter(o=>{o.vy+=230*dt;o.x+=o.vx*dt;o.y+=o.vy*dt;if(o.y>o.y0+1)return false;g.beginPath();g.arc(o.x,o.y,o.r,0,7);g.fill();return true})}};
const go=async()=>{const [A,B]=await Promise.all([load(im.currentSrc||im.src),load('img/hero-motion.png?v=1')]);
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
