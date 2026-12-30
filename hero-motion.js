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
 const tick=n=>{if(!on||dead)return;requestAnimationFrame(tick);const d=n-last;if(d<30)return;last=n;time+=Math.min(d,60)/1000;draw()};
 c.setAttribute('role','img');c.setAttribute('aria-label',im.alt);
 c.addEventListener('webglcontextlost',()=>{dead=true;c.remove();im.hidden=false;im.style.display=''});
 draw();im.after(c);im.style.display='none';
 new IntersectionObserver(e=>{const v=e[e.length-1].isIntersecting;if(v&&!on){on=true;last=performance.now();requestAnimationFrame(tick)}else if(!v)on=false}).observe(c)};
const run=()=>go().catch(()=>{});document.readyState==='complete'?run():addEventListener('load',run)})();
