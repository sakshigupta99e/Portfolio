// Animation for belief 01, from quiet-card.html: the request, what was recorded, then what they meant.
const cl=(x,a=0,b=1)=>Math.min(b,Math.max(a,x)),mix=(a,b,k)=>a+(b-a)*k;
/* ease-out cubic-bezier(.23,1,.32,1) and ease-in-out cubic-bezier(.77,0,.175,1) */
const bez=(a,b,c,d)=>x=>{if(x<=0)return 0;if(x>=1)return 1;const f=(p,q,t)=>3*p*t*(1-t)**2+3*q*t*t*(1-t)+t**3;let lo=0,hi=1;for(let i=0;i<22;i++){const m=(lo+hi)/2;f(a,c,m)<x?lo=m:hi=m}return f(b,d,(lo+hi)/2)};
const out=bez(.23,1,.32,1),io=bez(.77,0,.175,1),lin=x=>x;
const seg=(t,a,b,e=io)=>e(cl((t-a)/(b-a)));
const T=10.5,REST=8.6;
/* critically damped spring: no overshoot, response in seconds */
const spring=(t,a,r=.42)=>{const d=t-a;if(d<=0)return 0;const w=2*Math.PI/r*.8;return 1-Math.exp(-w*d)*(1+w*d)};
const fadeIn=(t,a,l=.3)=>seg(t,a,a+l,lin);
const sty=(e,o,x=0,y=0,s=1,b=0)=>{e.style.opacity=o.toFixed(3);e.style.transform=`translate(${x.toFixed(2)}px,${y.toFixed(2)}px) scale(${s.toFixed(4)})`;if(b!==null)e.style.filter=b>.05?`blur(${b.toFixed(2)}px)`:''};
/* press: down fast, back slower */
const press=(t,a)=>seg(t,a,a+.1,out)-seg(t,a+.16,a+.45,out);
const bell=`<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="#824f5e" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M6 9.500a6 6 0 0 1 12 0c0 5 2 6 2 7H4c0-1 2-2 2-7Z"/><path d="M10 20a2.200 2.200 0 0 0 4 0"/></svg>`;
const art=`<svg viewBox="0 0 500 190" preserveAspectRatio="xMidYMid slice" aria-hidden="true"><defs><linearGradient id="qc-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f3e6ec"/><stop offset="1" stop-color="#fbeee6"/></linearGradient></defs><rect width="500" height="190" fill="url(#qc-sky)"/><circle cx="372" cy="74" r="25" fill="#fff"/><path d="M0 128C80 92 140 96 210 122S360 150 500 96V190H0Z" fill="#dcc6d3"/><path d="M0 156C100 128 190 150 280 156S430 140 500 150V190H0Z" fill="#b58fa4"/></svg>`;
const page=(more='')=>`<div class="pg"><div class="bar"><i></i><b>Fieldnote</b></div><div class="sc"><div class="sk">${[[0,0,330,28],[0,42,190,14],[0,78,500,190],[0,292,500,12],[0,314,470,12],[0,336,490,12]].map(r=>`<s style="left:${r[0]}px;top:${r[1]}px;width:${r[2]}px;height:${r[3]}px"></s>`).join('')}</div><div class="ld"><h3>A slower morning</h3><small>Six minute read</small><div class="im">${art}</div><p>Most of us reach for a screen before we reach for the curtains. For one week I tried doing it the other way round.</p>${more}</div></div></div>`;
const dot='<div class="dot"></div>';
const V=[
['One quiet card','No flip. The same card softly changes: the request, what was recorded, then what they meant.',
 ()=>page()+`<div class="card"><div class="f f1"><span class="ic">${bell}</span><h4>Turn on notifications?</h4><p>Get updates from Fieldnote.</p><div class="bt"><span class="no">Not now</span><span class="ok">Allow</span></div></div><div class="f mid f2"><small>Recorded as</small><h4>Not interested</h4></div><div class="f mid f3"><small>What they meant</small><h4>“You asked before<br>I’d seen anything.”</h4></div></div>${dot}`,
 q=>{const [pg,cd,a,b,c,no,d]=['.pg','.card','.f1','.f2','.f3','.no','.dot'].map(s=>q(s)[0]);return t=>{const k=spring(t,.9);pg.style.opacity=mix(1,.5,seg(t,.8,1.3,lin));sty(cd,fadeIn(t,.9,.22),0,10*(1-k),mix(.97,1,k),null);
  const p=press(t,2.75);no.style.transform=`scale(${1-.04*p})`;no.style.background=p>.02?`rgba(130,79,94,${.1*p})`:'';sty(d,fadeIn(t,1.9,.3)*(1-fadeIn(t,3,.25)),mix(60,24,seg(t,1.9,2.6)),mix(36,0,seg(t,1.9,2.6)),1-.16*p,null);
  const x=seg(t,3.15,3.5,lin),y=seg(t,3.35,3.75,lin),z=seg(t,5.2,5.6,lin),w=seg(t,5.45,5.95,lin);sty(a,1-x,0,0,1,3*x);sty(b,y*(1-z),0,5*(1-spring(t,3.35)),1,3*Math.max(1-y,z));sty(c,w,0,5*(1-spring(t,5.45)),1,3*(1-w))}}]
];
const make=(el,i)=>{el.innerHTML=`<div class="fit"><div class="root" aria-hidden="true">${V[i][2]()}</div></div>`;const root=el.querySelector('.root'),f=V[i][3](s=>[...root.querySelectorAll(s)]),fit=()=>{const w=el.clientWidth||800,near=w<480,k=w/(near?660:714);/* closer in on the card, so its words match the lettering in beliefs 02 and 03 */
  root.style.scale=k;root.style.left=(near?-70:-43)*k+'px';root.style.top=(near?-38:-24)*k+'px'},ro=new ResizeObserver(fit);ro.observe(el);fit();
 const draw=t=>{f(t);root.style.opacity=Math.min(seg(t,0,.4,lin),1-seg(t,T-.6,T,lin))};
 return{draw,stop:()=>ro.disconnect()}};
export function startQuietCard(stage){
const mq=matchMedia('(prefers-reduced-motion:reduce)'),{draw,stop}=make(stage,0);
let t=0,last=0,seen=true;
draw(mq.matches?REST:0);
/* plays only while on screen; shows the final message, still, for people who ask for reduced motion */
const io=new IntersectionObserver(e=>seen=e.at(-1).isIntersecting);io.observe(stage);
const tick=n=>{const d=Math.min(.05,(n-last)/1000);last=n;if(mq.matches)draw(REST);else if(seen){t=(t+d)%T;draw(t)}raf=requestAnimationFrame(tick)};
let raf=requestAnimationFrame(tick);
return()=>{cancelAnimationFrame(raf);io.disconnect();stop();stage.innerHTML=''}
}
