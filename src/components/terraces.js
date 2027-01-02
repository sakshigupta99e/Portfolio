// Animation for belief 02, from terraces.html. Drag a point on the base and every layer above follows.
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
/* ease-out cubic-bezier(.23,1,.32,1) and ease-in-out cubic-bezier(.77,0,.175,1) */
const bez=(a,b,c,d)=>x=>{if(x<=0)return 0;if(x>=1)return 1;const f=(p,q,t)=>3*p*t*(1-t)**2+3*q*t*t*(1-t)+t**3;let lo=0,hi=1;for(let i=0;i<22;i++){const m=(lo+hi)/2;f(a,c,m)<x?lo=m:hi=m}return f(b,d,(lo+hi)/2)};
const out=bez(.23,1,.32,1),io=bez(.77,0,.175,1),lin=x=>x;
const seg=(t,a,b,e=io)=>e(cl((t-a)/(b-a)));
const DK='#482531',LN='#482531',HOT='#c65a7c',COL=['#f4c9d2','#e4d8ee','#fae8de','#d9bccf','#d3dec8'],POOL=15,DROP=1.25,W=800,H=450;
const SKY=[['#ffffff','#ffffff','#ffffff','#ffffff']];
const sine=x=>(1-Math.cos(Math.PI*x))/2,f1=n=>n.toFixed(1);
/* weight: pushes a few percent past its mark, then settles */
const press=d=>d<=0?0:d>4?1:1-Math.exp(-3.6*d)*(Math.cos(3.4*d)+1.06*Math.sin(3.4*d));
/* smooth line through knots, level at each one */
const through=k=>x=>{if(x<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(x<=k[i][0])return mix(k[i-1][1],k[i][1],sine((x-k[i-1][0])/(k[i][0]-k[i-1][0])));return k.at(-1)[1]};
const line=(f,a,b,n=90)=>{let d='';for(let i=0;i<=n;i++){const p=f(mix(a,b,i/n));d+=(i?'L':'')+f1(p[0])+' '+f1(p[1])}return d};
const txt=(x,y,t,a='middle',s=17,f='#e9cfd9',c='')=>`<text class="${c}" x="${x}" y="${y}" font-size="${s}" font-weight="500" fill="${f}" text-anchor="${a}">${t}</text>`;
/* every version gives: handles, a surface at(s,cum) where s runs along the base and cum is the height above it,
   the bedrock outline, the lift of an arriving layer, and where the years sit */
const V=[
['Terraces','The base has sharp steps. Each new layer smooths them a little more.',{
 P:2.7,mx:60,r:.56,mn:5.5,a:0,b:W,far:330,hs:[[100,372],[300,334],[500,296],[700,340]],lim:[262,386],ax:1,
 drift:[[372,334,296,340],[366,300,352,316],[310,340,300,372],[340,372,326,290]],
 mk(h){return(s,c)=>{const w=9+c*.52;let y=h[0];for(let i=0;i<3;i++)y+=(h[i+1]-h[i])*sine(cl((s-(i+1)*200)/(2*w)+.5));return[s,y-c]}},
 floor:`L${W} ${H}H0Z`,year:{s:752,d:0},lab:['Color','Type','Space','Components'].map((n,i)=>txt(100+i*200,424,n)).join('')}]
];
let uid=0;
const make=(el,i,live)=>{const v=V[i][2],u=++uid;
 el.innerHTML=`<svg viewBox="0 0 800 450" ${live?'':`role="img" aria-label="${V[i][0]}: ${V[i][1]}"`}><defs><clipPath id="k${u}"><rect width="800" height="450" rx="28"/></clipPath></defs><g clip-path="url(#k${u})"><rect width="800" height="450" fill="${SKY[i][0]}"/>${SKY[i].slice(1).map(c=>`<path class="sk" fill="${c}"/>`).join('')}<path class="rk" fill="${DK}"/>${[1,2,3].map(()=>`<path class="gr" fill="none" stroke="#6b4150" stroke-width="1.5" stroke-dasharray="14 12 3 12"/>`).join('')}${v.lab}${[...Array(POOL)].map(()=>`<g class="l"><path class="f"/><path class="e" fill="none" stroke="${LN}"/><path class="o" fill="none" stroke="${LN}" stroke-width="1.8"/></g>`).join('')}${[0,1,2,3].map(()=>`<text class="y" font-size="17" font-weight="500" fill="${LN}" text-anchor="middle"></text>`).join('')}${v.hs.map((h,n)=>`<g class="h" ${live?`tabindex="0" role="slider" aria-label="Base point ${n+1}" aria-valuemin="${v.lim[0]}" aria-valuemax="${v.lim[1]}"`:''}><circle r="26" fill="transparent"/><circle class="hr" r="13" fill="none" stroke="${HOT}" stroke-width="2.5" opacity="0"/><circle r="9" fill="${HOT}" stroke="#fff" stroke-width="3"/></g>`).join('')}</g><rect x=".75" y=".75" width="798.5" height="448.5" rx="27.5" fill="none" stroke="#e4dade" stroke-width="1.5"/></svg>`;
 const q=s=>[...el.querySelectorAll(s)],rk=q('.rk')[0],gr=q('.gr'),sk=q('.sk'),n0=220,L=q('.l').map(e=>[e,...e.children]),Y=q('.y'),Hn=q('.h'),w0=q('.w0')[0],w1=q('.w1')[0];
 const cur=v.hs.map(h=>h[1]),goal=[...cur],vel=cur.map(()=>0);let held=-1e9,down=-1;
 const draw=(t,dt)=>{
  const step=Math.floor(t/(v.P*2));if(t-held>9&&down<0){const d=v.drift[step%v.drift.length];goal.forEach((_,n)=>goal[n]=d[n])}
  /* critically damped: starts from rest, settles without a bounce */
  const w=down>=0?26:3.4,ex=Math.exp(-w*dt);cur.forEach((c,n)=>{if(!dt){cur[n]=goal[n];return}const x=c-goal[n],m=(vel[n]+w*x)*dt;vel[n]=(vel[n]-w*m)*ex;cur[n]=goal[n]+(x+m)*ex});
  const at=v.mk(cur);rk.setAttribute('d','M'+line(s=>at(s,0),v.a,v.b,n0)+v.floor);
  sk.forEach((e,n)=>{const c=(v.ax===0?392:232)+n*(v.ax===0?74:46);e.setAttribute('d','M'+line(s=>at(s,c),v.a,v.b,n0)+'L'+line(s=>at(s,c+700),v.b,v.a,40)+'Z')});
  gr.forEach((e,n)=>e.setAttribute('d','M'+line(s=>at(s,-26-n*24),v.a,v.b,50)));
  const K=Math.floor(t/v.P);let cum=0;const top=[];
  for(let k=K-POOL+1;k<=K;k++){let age=0;for(let j=k+1;j<=K;j++)age+=press(t-j*v.P-DROP*.6-.05*(j-k));
   const self=1-.05*press(t-k*v.P-DROP*.6),th=(v.mn+(v.mx-v.mn)*Math.pow(v.r,age))*self*(1-cl(age-(POOL-3.2))),lift=k===K?v.far*(1-seg(t-k*v.P,0,DROP,out)):0;
   const [g,f,e,o]=L[((k%POOL)+POOL)%POOL],lo=cum+lift,hi=cum+th+lift;
   f.setAttribute('d','M'+line(s=>at(s,hi),v.a,v.b,n0)+'L'+line(s=>at(s,lo),v.b,v.a,n0)+'Z');f.setAttribute('fill',COL[((k%5)+5)%5]);
   o.setAttribute('d','M'+line(s=>at(s,hi),v.a,v.b,n0));o.setAttribute('stroke-width',mix(1.1,2,Math.pow(v.r,age)));
   e.setAttribute('d',lift>.6?'M'+line(s=>at(s,lo),v.a,v.b,n0):'');e.setAttribute('stroke-width',1.6);
   top.push([k,th,(lo+hi)/2]);cum+=th}
  L[((K%POOL)+POOL)%POOL][0].parentNode.insertBefore(L[((K%POOL)+POOL)%POOL][0],Y[0]);
  /* years hand over softly: the old ones fade, then return one layer lower */
  const fresh=t-K*v.P,was=fresh<.25;Y.forEach((e,n)=>{const a=top[top.length-1-n-(was?1:0)];if(!a)return;const p=at(v.year.s,a[2]),need=v.ax===0?44:15,o=cl((a[1]-need)/7),sw=was?1-seg(fresh,0,.22,sine):seg(fresh,.28,.6,sine);e.setAttribute('x',f1(p[0]));e.setAttribute('y',f1(p[1]+6));e.textContent=2026-n;e.style.opacity=o*sw});
  Hn.forEach((e,n)=>{const p=at(v.hs[n][0],0);e.setAttribute('transform',`translate(${f1(p[0])} ${f1(p[1])})`);if(live)e.setAttribute('aria-valuenow',Math.round(goal[n]))});
  if(w0){const sp=Math.max(...cur)-Math.min(...cur),s=cl((sp-10)/26);w0.style.opacity=cl(s*2-1);w1.style.opacity=cl(1-s*2)}
 };
 const o={draw,touch:null};
 if(live){const svg=el.firstChild;let now=0;const put=(n,x)=>{goal[n]=cl(x,...v.lim);held=now},pos=ev=>{const r=svg.getBoundingClientRect();return[(ev.clientX-r.left)*W/r.width,(ev.clientY-r.top)*H/r.height]};
  const val=([x,y],n)=>v.ax===1?y:v.ax===0?x:Math.hypot((x-400)/1.12,y-486);
  Hn.forEach((e,n)=>{e.addEventListener('pointerdown',ev=>{down=n;e.setPointerCapture(ev.pointerId);e.classList.add('on');put(n,val(pos(ev),n));ev.preventDefault();e.focus({preventScroll:true})});
   e.addEventListener('pointermove',ev=>{if(down===n){put(n,val(pos(ev),n));o.touch&&o.touch()}});for(const z of['pointerup','pointercancel'])e.addEventListener(z,()=>{if(down===n){down=-1;held=now;e.classList.remove('on')}});
   e.addEventListener('keydown',ev=>{const d={ArrowUp:-1,ArrowDown:1,ArrowLeft:-1,ArrowRight:1}[ev.key];if(!d)return;ev.preventDefault();put(n,goal[n]+d*8*(v.ax===2?-1:1));o.touch&&o.touch()})});
  o.draw=(t,dt)=>{now=t;draw(t,dt)}}
 return o};

export function startTerraces(stage){
const mq=matchMedia('(prefers-reduced-motion:reduce)'),film=make(stage,0,true);
let t=2.2,last=0,seen=true;
film.touch=()=>{if(mq.matches)film.draw(t,.05)};
film.draw(t,0);
/* runs only while it is on screen; stays still for people who ask for reduced motion */
const io=new IntersectionObserver(e=>seen=e.at(-1).isIntersecting);io.observe(stage);
const tick=n=>{const d=Math.min(.05,(n-last)/1000);last=n;if(seen&&!mq.matches){t+=d;film.draw(t,d)}raf=requestAnimationFrame(tick)};
let raf=requestAnimationFrame(tick);
return()=>{cancelAnimationFrame(raf);io.disconnect();stage.innerHTML=''}
}
