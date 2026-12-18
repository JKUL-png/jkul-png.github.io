// ---------- email: assembled only on click, never written in the HTML ----------
document.querySelectorAll('.js-mail').forEach(a=>a.addEventListener('click',e=>{e.preventDefault();
  location.href='mai'+'lto:'+['j','giraldo0237'].join('.')+'@'+['gmail','com'].join('.');}));

// ---------- language: English by default, remembered ----------
function setLang(l){
  document.documentElement.dataset.lang=l; document.documentElement.lang=l;
  document.querySelectorAll('.lang button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.lang===l));
  try{localStorage.setItem('lang',l)}catch(e){}
}
document.querySelectorAll('.lang button').forEach(b=>b.onclick=()=>setLang(b.dataset.lang));
try{if(localStorage.getItem('lang')==='es')setLang('es')}catch(e){}

// ---------- contact window ----------
const btn=document.getElementById('contactBtn'), pop=document.getElementById('pop');
function setPop(o){pop.classList.toggle('open',o);btn.setAttribute('aria-expanded',o)}
btn.onclick=e=>{e.stopPropagation();setPop(!pop.classList.contains('open'))};
document.addEventListener('click',e=>{if(!pop.contains(e.target))setPop(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')setPop(false)});

// ---------- section buttons: one open at a time ----------
const stage=document.getElementById('stage'), blks=[...document.querySelectorAll('.blk')];
function openSec(id){
  const cur=document.querySelector('.sec.active'), closing=cur&&cur.id===id;
  blks.forEach(b=>b.setAttribute('aria-expanded',!closing&&b.dataset.sec===id));
  document.querySelectorAll('.sec').forEach(s=>s.classList.toggle('active',!closing&&s.id===id));
  stage.classList.toggle('open',!closing);
  if(!closing) setTimeout(()=>document.querySelector('.nav').scrollIntoView({behavior:'smooth',block:'start'}),80);
}
blks.forEach(b=>b.onclick=()=>openSec(b.dataset.sec));

// ---------- dot fields ----------
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
function fit(cv){const r=cv.getBoundingClientRect(),d=Math.min(devicePixelRatio||1,2);cv.width=r.width*d;cv.height=r.height*d;return d}

// Hero: a slowly breathing "loss landscape" in perspective. White dots on blue, blue dots where the gradient turns light.
const F=document.getElementById('field'), fx=F.getContext('2d'); let fd=fit(F);
function land(x,z,T){
  return .55*Math.sin(1.25*x+.32*T)*Math.cos(1.05*z-.21*T)
       + .35*Math.sin(.7*x-1.5*z+.17*T)
       + .8*Math.exp(-((x-1.6*Math.sin(.09*T))**2+(z-1.4)**2)/.9)
       - .6*Math.exp(-((x+1.4)**2+(z-2.2-.3*Math.sin(.13*T))**2)/1.1);
}
function drawField(T){
  const W=F.width,H=F.height; fx.clearRect(0,0,W,H);
  const cols=150, rows=40, top=H*.50, span=H*.50, wide=W>760*fd;
  for(let r=0;r<rows;r++){
    const t=r/(rows-1), p=.4+.6*t, rowY=top+span*Math.pow(t,1.25);
    for(let c=0;c<cols;c++){
      const u=c/(cols-1)*2-1, x=W/2+u*W*(.56+.22*t);
      if(x<-10||x>W+10) continue;
      const h=land(u*3.4,t*3.2,T), v=Math.max(0,Math.min(1,(h+1)/2.4));
      const y=rowY-h*H*.085*p, f=y/H;
      const lvl=v>.56?2:v>.34?1:0;
      let a=(.25+.75*t)*[.16,.42,.85][lvl];
      if(wide){const q=Math.max(0,Math.min(1,(x/W-.38)/.4)); a*=.12+.88*q*q*(3-2*q);}   // quieter under the text
      if(a<.02) continue;
      const s=[.9,1.4,2.3][lvl]*p*fd;
      const k=Math.max(0,Math.min(1,(f-.74)/.12));
      if(k<1){fx.fillStyle=`rgba(255,255,255,${a*(1-k)})`;dot(fx,x,y,s,lvl===2)}
      if(k>0){fx.fillStyle=`rgba(62,96,188,${a*k})`;dot(fx,x,y,s,lvl===2)}
    }
  }
}
function dot(g,x,y,s,diamond){
  if(diamond){g.beginPath();g.moveTo(x,y-s);g.lineTo(x+s,y);g.lineTo(x,y+s);g.lineTo(x-s,y);g.fill()}
  else g.fillRect(x-s/2,y-s/2,s,s);
}

// Bottom band: a dotted price line drifting left, blue on the light background.
const C=document.getElementById('chart'), cx=C.getContext('2d'); let cd=fit(C);
function price(x){return .5*Math.sin(x*.011)+.28*Math.sin(x*.027+1.3)+.14*Math.sin(x*.063+.4)+.07*Math.sin(x*.131)}

// Bottom band: a flowing halftone field (domain-warped waves), a mouse lens and scroll-driven flow, with the price line on top.
const fine=matchMedia('(pointer:fine)').matches;
let mx=-1e4,my=-1e4,lens=0,lensT=0,scrollPhase=0;
if(fine&&!still){
  C.parentElement.addEventListener('pointermove',e=>{const r=C.getBoundingClientRect();mx=(e.clientX-r.left)*cd;my=(e.clientY-r.top)*cd;lensT=1});
  C.parentElement.addEventListener('pointerleave',()=>{lensT=0});
}
addEventListener('scroll',()=>{scrollPhase=scrollY*.0035},{passive:true});
function flow(x,y,t){
  const wx=x+38*Math.sin(y*.018+t*.7), wy=y+30*Math.cos(x*.014-t*.5);
  const a=Math.sin(wx*.012+t*.9+Math.sin(wy*.021-t*.4)*1.9);
  const b=Math.cos(wy*.019-t*.6+Math.sin(wx*.008+t*.3)*1.7);
  return .5+.5*(.65*a*b+.35*Math.sin((wx+wy)*.02-t*1.1));
}
function drawChart(T){
  const W=C.width,H=C.height; cx.clearRect(0,0,W,H);
  lens+=(lensT-lens)*.08;
  const g=(W>900*cd?10:9)*cd, t=T*.55+scrollPhase;
  const fxC=W/2, fyC=H-46*cd;                                         // calm zone around the copyright
  const R=150*cd;
  const PC=[],PD=[]; for(let i=0;i<6;i++){PC.push(new Path2D());PD.push(new Path2D())}
  for(let y=g/2;y<H;y+=g){
    const vy=Math.min(1,y/(H*.35));                                   // field gets stronger towards the bottom
    for(let x=g/2;x<W;x+=g){
      let v=flow(x/cd,y/cd,t)**1.1*(.55+.45*vy);
      const qx=(x-fxC)/(140*cd), qy=(y-fyC)/(34*cd), q=qx*qx+qy*qy;
      if(q<1.6) v*=Math.max(0,(q-.6))/1;                              // fade out under the text
      let px=x,py=y,sz=(.7+3.5*v)*cd,al=.22+.68*v;
      if(lens>.01){
        const dx=x-mx,dy=y-my,d=Math.hypot(dx,dy);
        if(d<R){const k=(1-d/R)**2*lens; sz*=1+1.6*k; al=Math.min(.95,al+.45*k); if(d>0){px+=dx/d*k*14*cd;py+=dy/d*k*14*cd}}
      }
      if(sz<.45*cd) continue;
      const bi=Math.min(5,(al*6)|0), path=v>.62?PD[bi]:PC[bi];
      if(v>.62){const h=sz*.8;path.moveTo(px,py-h);path.lineTo(px+h,py);path.lineTo(px,py+h);path.lineTo(px-h,py);path.closePath()}
      else {path.moveTo(px+sz/2,py);path.arc(px,py,sz/2,0,6.283)}
    }
  }
  for(let i=0;i<6;i++){const a=(i+.5)/6;
    cx.fillStyle=`rgba(62,96,188,${a})`; cx.fill(PC[i]);
    cx.fillStyle=`rgba(43,70,144,${a})`; cx.fill(PD[i]);}
  // price line drifting on top
  const s=8*cd, off=T*16*cd;
  for(let x=-(off%s);x<W;x+=s){
    const gx=(x+off)/cd, grow=.55+.45*Math.sin(gx*.0045+T*.22);
    const y1=H*.34-price(gx)*H*.2*grow*(.8+.2*Math.sin(T*.35));
    cx.fillStyle='rgba(25,33,61,.75)'; dot(cx,x,y1,2.2*cd,true);
  }
}

// Draw only what is on screen.
let heroOn=true, bandOn=false;
const io2=new IntersectionObserver(es=>es.forEach(e=>{if(e.target===F)heroOn=e.isIntersecting; else bandOn=e.isIntersecting}),{rootMargin:'100px'});
io2.observe(F); io2.observe(C);

let t0=performance.now(), running=true;
function frame(now){
  const T=still?8:(now-t0)/1000;
  if(heroOn||still) drawField(T);
  if(bandOn||still) drawChart(T);
  if(!still&&running) requestAnimationFrame(frame);
}
requestAnimationFrame(frame);
document.addEventListener('visibilitychange',()=>{running=!document.hidden; if(running&&!still) requestAnimationFrame(frame)});
addEventListener('resize',()=>{fd=fit(F);cd=fit(C);if(still)frame(0)});

// Halo dot bars: 50 dots, each 2%.
document.querySelectorAll('.dbar .d').forEach(el=>{const n=Math.round(parseFloat(el.dataset.v)/2);
  el.innerHTML=Array.from({length:50},(_,i)=>`<i${i<n?' class="on"':''}></i>`).join('')});

// ---------- entrance ----------
requestAnimationFrame(()=>requestAnimationFrame(()=>document.body.classList.add('ready')));
