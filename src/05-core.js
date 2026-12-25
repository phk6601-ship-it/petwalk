/* ───────── 5. 화면·입력·이야기 진행 틀 ───────── */
const cv=$('cv');let cx=cv.getContext('2d');   // 가끔 다른 도화지에 그리려고 바꿔 끼운다
const G={t:0,VW:1280,VH:800,PW:400,PH:260,S:1,GY:600,gy:240,scene:null,cam:{x:0,y:0},shake:0,parts:[],run:0,speed:1,paused:false,flash:0,photos:[],secrets:new Set(),berries:0};
const calm=matchMedia('(prefers-reduced-motion:reduce)').matches;
function resize(){
  // 도트 한 칸이 화면에서 늘 같은 크기의 정사각형이 되게 맞춘다
  const w=innerWidth,h=innerHeight,d=devicePixelRatio||1,n=Math.max(1,Math.floor(Math.min(w/640,h/600)*d*U+.12));
  G.PW=Math.ceil(w*d/n);G.PH=Math.ceil(h*d/n);cv.width=G.PW;cv.height=G.PH;cv.style.width=G.PW*n/d+'px';cv.style.height=G.PH*n/d+'px';cx.imageSmoothingEnabled=false;
  G.VW=G.PW*U;G.VH=G.PH*U;G.S=n/d/U;G.GY=G.VH-(w<h?Math.max(230,G.VH*.29):170);G.gy=Math.round(G.GY/U);buildArt()}
const toW=(sx,sy)=>[sx-G.VW/2+G.cam.x,sy-G.GY+G.cam.y];
let camX=0,camY=0;const lockCam=()=>{camX=Math.round(G.cam.x/U)-(G.PW>>1);camY=Math.round(G.cam.y/U)-G.gy};
const X=v=>Math.round(v/U)-camX,Y=v=>Math.round(v/U)-camY;

/* 입력 */
const IN={l:0,r:0,down:0,hold:0};
let ptr=null;
cv.addEventListener('pointerdown',e=>{SND.init();const p=[e.clientX/G.S,e.clientY/G.S];ptr={id:e.pointerId,x:p[0],y:p[1],t:G.t,moved:0};try{cv.setPointerCapture(e.pointerId)}catch(_){}
  if(talk){talkTap();ptr=null;return}G.scene?.press?.(...p,...toW(...p))});
cv.addEventListener('pointermove',e=>{if(!ptr||e.pointerId!==ptr.id)return;const p=[e.clientX/G.S,e.clientY/G.S],dx=p[0]-ptr.x,dy=p[1]-ptr.y;ptr.moved+=Math.hypot(dx,dy);ptr.x=p[0];ptr.y=p[1];G.scene?.drag?.(...p,dx,dy)});
const up=e=>{if(!ptr||e.pointerId!==ptr.id)return;G.scene?.release?.(ptr.x,ptr.y);ptr=null};cv.addEventListener('pointerup',up);cv.addEventListener('pointercancel',up);
document.addEventListener('contextmenu',e=>e.preventDefault());
function hold(id,on,off){const b=$(id);b.addEventListener('pointerdown',e=>{e.preventDefault();SND.init();try{b.setPointerCapture(e.pointerId)}catch(_){}b.classList.add('on');on()});const f=()=>{b.classList.remove('on');off&&off()};b.addEventListener('pointerup',f);b.addEventListener('pointercancel',f);b.addEventListener('lostpointercapture',f)}
hold('bL',()=>IN.l=1,()=>IN.l=0);hold('bR',()=>IN.r=1,()=>IN.r=0);
hold('bJ',()=>G.scene?.jump?.(),()=>G.scene?.jumpEnd?.());hold('bA',()=>{if(talk)return;IN.hold=1;G.scene?.act?.()},()=>{if(IN.hold){IN.hold=0;G.scene?.actEnd?.()}});hold('bD',()=>IN.down=1,()=>IN.down=0);hold('bF',()=>{if(!talk)F.feed()});
addEventListener('keydown',e=>{if(e.target.tagName==='INPUT')return;const k=e.key;
  if(talk&&(k===' '||k==='Enter')){e.preventDefault();if(!e.repeat)talkTap();return}
  if(k==='ArrowLeft'||k==='a')IN.l=1;else if(k==='ArrowRight'||k==='d')IN.r=1;else if(k==='ArrowDown'||k==='s')IN.down=1;
  else if(k==='ArrowUp'||k==='w'){if(!e.repeat)G.scene?.jump?.()}else if(k==='f'){if(!e.repeat&&G.foodOn)F.feed()}
  else if(k===' '&&e.target.tagName!=='BUTTON'){if(!e.repeat){G.scene?.keyAct?G.scene.keyAct():(IN.hold=1,G.scene?.act?.())}}else return;e.preventDefault()});
addEventListener('keyup',e=>{const k=e.key;if(k==='ArrowLeft'||k==='a')IN.l=0;if(k==='ArrowRight'||k==='d')IN.r=0;if(k==='ArrowDown'||k==='s')IN.down=0;if(k===' '&&IN.hold){IN.hold=0;G.scene?.actEnd?.()}});
addEventListener('blur',()=>{IN.l=IN.r=IN.down=0});
document.addEventListener('visibilitychange',()=>SND.sleep(document.hidden));

/* 이야기 진행: 장면을 건너뛰면 앞의 이야기는 조용히 끝난다 */
const STOP=Symbol('stop');let waits=[];
const until=f=>{const run=G.run;return new Promise((ok,no)=>waits.push({f,ok,no,run}))};
const wait=s=>{const e=G.t+s;return until(()=>G.t>=e)};
function runWaits(){const w=waits;waits=[];for(const q of w){if(q.run!==G.run)q.no(STOP);else if(q.f())q.ok();else waits.push(q)}}
async function chapter(fn){G.run++;talkEnd();hint('');show('choice',false);$('note').classList.remove('on');G.parts=[];G.shake=0;IN.l=IN.r=IN.down=IN.hold=0;const run=G.run;try{await fn()}catch(e){if(e!==STOP)throw e}}
let talk=null;
function talkEnd(){talk=null;$('talk').classList.remove('on')}
function talkTap(){if(!talk||performance.now()-talk.at<260)return;const n=talk.n;if(n<talk.s.length){talk.n=talk.s.length;$('talkT').textContent=talk.s;return}talk.done=1}
$('talk').addEventListener('pointerdown',e=>{e.preventDefault();SND.init();talkTap()});
async function say(s,who=''){if(talk)talkEnd();const me=talk={s,n:0,at:performance.now(),t0:G.t};$('talkW').textContent=who;$('talkW').hidden=!who;$('talkT').textContent='';$('talk').classList.add('on');IN.l=IN.r=0;
  await until(()=>{if(talk!==me)return true;const n=Math.min(s.length,Math.max(me.n,Math.floor((G.t-me.t0)*34)));if(n!==me.n||n===s.length){me.n=n;const e=$('talkT');if(e.textContent.length!==n)e.textContent=s.slice(0,n)}return me.done});if(talk===me)talkEnd()}
let noteT=0;function note(s,sec=2.6){$('note').textContent=s;$('note').classList.add('on');noteT=G.t+sec}
function hint(s){$('hint').textContent=s;$('hint').classList.toggle('on',!!s)}
function buttons({walk,jump,duck,act,food}={}){G.foodOn=!!food;snackBtn();for(const[i,v]of[['bL',walk],['bR',walk],['bJ',jump],['bD',duck],['bA',act]])$(i).hidden=!v;if(act)$('bAt').textContent=act;if(!walk)IN.l=IN.r=0;if(!duck)IN.down=0}
/* 고르기: 누른 번호를 돌려준다 */
function choose(title,opts){$('chT').textContent=title;$('chO').replaceChildren(...opts.map((t,i)=>{const b=document.createElement('button');b.className='btn';b.type='button';b.textContent=t;b.onclick=()=>{SND.play('pop');choose.v=i};return b}));choose.v=null;show('choice');
  return until(()=>choose.v!==null).then(()=>{show('choice',false);return choose.v},e=>{show('choice',false);throw e})}
const show=(id,v=true)=>$(id).hidden=!v;

/* 알갱이 */
function part(o){if(G.parts.length<260)G.parts.push({vx:0,vy:0,g:0,life:1,t:0,s:6,rot:rand(TAU),vr:0,...o})}
function burst(x,y,n,o){for(let i=0;i<n;i++){const a=rand(TAU),v=rand(40,o.v||220);part({x,y,vx:Math.cos(a)*v,vy:Math.sin(a)*v-(o.up||60),g:o.g??500,life:rand(.5,1.1),s:rand(3,8),...o,col:Array.isArray(o.col)?pick(o.col):o.col})}}
const hearts=(x,y,n=5)=>{for(let i=0;i<n;i++)part({k:'heart',x:x+rand(-24,24),y:y+rand(-14,8),vx:rand(-26,26),vy:rand(-90,-45),life:rand(.9,1.5),s:rand(6,10),col:pick(['#ef6f6c','#f59bb0']),rot:0})};
function drawParts(fx=X,fy=Y){for(const p of G.parts){const x=fx(p.x),y=fy(p.y),k=p.t/p.life;
  if(p.k==='heart'){if(k<.8||Math.sin(G.t*40)>0)spr(IT.heart,x,y)}
  else if(p.k==='text'){if(k<.85||Math.sin(G.t*40)>0)spr(txt(p.txt,p.col,p.bg||'#fffbe8',p.s>=30?22:11),x,y)}
  else if(p.k==='petal'){const f=Math.sin(p.rot)>0;box(p.col,x,y,f?2:1,f?1:2)}
  else if(p.k==='leaf')spr(LEAFS[p.i][Math.sin(p.rot)>0?0:1],x,y);
  else if(p.k==='bubble'){const r=Math.max(2,Math.round(p.s/U));disc('#bfe9f7',x,y,r);disc('#e9fbff',x,y,r-1);box('#ffffff',x-r+1,y-1,1,1)}
  else if(p.k==='gas'){const r=Math.round((p.s*(1+p.t*1.6))/U*(1-k*.6));disc(k<.4?'#d6c94f':'#e8e08a',x,y,r)}
  else{const r=Math.max(1,Math.round(p.s/U*(1-k*.6)));box(p.col,x-(r>>1),y-(r>>1),r,r)}}}
const pop=(x,y,txt,col=LINE,s=30)=>part({k:'text',x,y,txt,col,s,vy:-46,life:1.5,rot:0});
function stepParts(dt){for(const p of G.parts){p.t+=dt;p.vy+=p.g*dt;p.x+=p.vx*dt;p.y+=p.vy*dt;p.rot+=p.vr*dt;if(p.floor!==undefined&&p.y>p.floor){p.y=p.floor;p.vx*=.6;p.vy=0}}G.parts=G.parts.filter(p=>p.t<p.life)}

/* 추억 사진: 지금 화면에서 한 부분을 찍어 둔다 */
function photo(cap,wx,wy,w=470,screen){
  lockCam();const sx=screen?Math.round(wx/U):X(wx),sy=screen?Math.round(wy/U):Y(wy),sw=Math.min(Math.round(w/U),G.PW),sh=Math.min(Math.round(sw*.75),G.PH);
  const x=clamp(sx-(sw>>1),0,G.PW-sw),y=clamp(sy-(sh>>1),0,G.PH-sh),[c,q]=mk(sw*3,sh*3);
  G.scene.draw();if(!G.scene.ownParts)drawParts();q.drawImage(cv,x,y,sw,sh,0,0,sw*3,sh*3);
  G.photos.push({cap,src:c.toDataURL('image/png')});G.flash=1;SND.play('camera');save()}

/* 저장 (이 기기에서만) */
const KEY='walk-with-you';
function save(ch){if(ch!==undefined)G.ch=ch;try{const o={pet:PET,photos:G.photos,ch:G.ch,berries:G.berries,gems:G.gems,wish:G.wish,letter:G.letter,done:G.done,secrets:[...G.secrets],snack:G.snack,own:[...G.own],stamps:[...G.stamps],stat:G.stat};localStorage.setItem(KEY,JSON.stringify(o))}catch(e){}}
function load(){try{return JSON.parse(localStorage.getItem(KEY))}catch(e){return null}}

/* 되풀이 */
let last=0;
function frame(now){
  requestAnimationFrame(frame);
  let dt=Math.min(.04,(now-last)/1000||0);last=now;if(G.paused||cls?.locked)return;
  const n=G.speed;for(let i=0;i<n;i++)tickOnce(dt);
  render()}
function tickOnce(dt){G.t+=dt;G.scene?.update?.(dt);stepParts(dt);runWaits();if(noteT&&G.t>noteT){noteT=0;$('note').classList.remove('on')}G.shake=Math.max(0,G.shake-dt*30);G.flash=Math.max(0,G.flash-dt*2.2)}
function render(){
  lockCam();if(G.shake&&!calm){camX+=Math.round(rand(-1,1)*G.shake/U);camY+=Math.round(rand(-1,1)*G.shake/U)}
  if(!G.scene)return;G.scene.draw();if(!G.scene.ownParts)drawParts();G.scene.top?.();
  if(G.flash){cx.fillStyle=`rgba(255,252,240,${Math.round(G.flash*4)/4*(calm?.4:.85)})`;cx.fillRect(0,0,G.PW,G.PH)}}
const LEAFS=[['#d97a35','#a8452a'],['#c94f42','#962f3a'],['#f5d05a','#d9ab38']].map(([a,b])=>[leafS(a,b),grid(`.aa..\naab..\n.abb.\n..b..`,{a,b})]);
