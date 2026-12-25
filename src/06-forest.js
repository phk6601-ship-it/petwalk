/* ───────── 6. 봄 숲 ───────── */
const kid={x:0,y:0,vx:0,vy:0,dir:1,ph:0,shoe:true,mood:'normal',arms:'',auto:null,sit:0};
const pet={x:90,y:0,vx:0,vy:0,dir:1,ph:0,st:'follow',t:0,pose:'stand',mood:'normal',wag:.3,hold:null,auto:null,rot:0,mud:0,hide:0,head:0};
const HOLD={ball:()=>IT.ball,branch:()=>IT.branch,frog:()=>IT.frog,shoe:()=>IT.shoe};

const STAGE={fetch:1000,thief:2350,dig0:3380,dig1:4720,bath:5560,cave:6260};
const F={
  free:false,mode:'walk',stop:0,wear:null,
  reset(x){Object.assign(kid,{x,y:0,vx:0,vy:0,dir:1,shoe:true,mood:'normal',arms:'',auto:null,sit:0});Object.assign(pet,{x:x+90,y:0,vx:0,vy:0,dir:1,st:'follow',t:0,pose:'stand',mood:'normal',wag:.3,hold:null,auto:null,mud:0,hide:0,rot:0,head:0});this.mode='walk';this.next=G.t+5;this.idle=0;this.bush=[];this.holes=[];this.pops=[];this.limitR=1e9;G.cam.x=x+120;G.cam.y=0;this.camTo=null;this.sn=null;this.blocked=null;this.slow=this.w==='autumn';this.bloom=null;this.mudpit=0;this.ball=null;this.power=0;this.ring=null;this.found=0;this.cave=0;this.toss=null;this.tug=null;this.sec=0;this.wasAir=false;pet.lf=0;pet.log=null;pet.lick=0},
  mk(w){const W=WORLDS[w],R=seeded(W.seed),o={w,gim:(W.gim||[]).map(g=>({st:0,...g})),trees:[],bushes:[],deco:[],berries:[],flies:[],props:W.props||[]},free=(x,m=0)=>!(W.skip||[]).some(([a,b])=>x>a-m&&x<b+m);
    for(let x=-900;x<W.end;x+=W.tg[0]+R()*W.tg[1]){const q=R();if(free(x))o.trees.push({x,i:q<.34?(R()<.5?3:4):q<.6?0:q<.8?1:2})}(W.tree||[]).forEach(t=>o.trees.push({...t}));
    for(let x=-700;x<W.end;x+=W.bg[0]+R()*W.bg[1])if(free(x)&&Math.abs(x-2020)>110)o.bushes.push({x,i:Math.floor(R()*4)});
    for(let x=-900;x<W.end;x+=26+R()*60)o.deco.push({x,i:R()<.55?0:1+Math.floor(R()*4),y:R()<.6?0:1});
    o.logs=(W.logs||[]).map(x=>typeof x==='number'?{x}:{...x});
    if(W.item){for(const l of o.logs)for(let i=0;i<5;i++)o.berries.push({x:l.x-100+i*50,y:-62-Math.sin(i/4*Math.PI)*92});for(const b of W.items)o.berries.push({x:b[0],y:b[1]})}
    if(W.flies)o.flies=Array.from({length:9},(_,i)=>({x:300+i*680,y:-120,c:i%4,p:i*2}));return o},
  build(w='spring'){season(w);Object.assign(this,this.mk(w))},
  /* 조작 */
  jump(){if(this.free&&kid.y===0&&!talk){kid.vy=-640;SND.play('jump')}},
  act(){const m=this.mode;if(m==='walk'&&this.free&&this.blocked&&Math.abs(kid.x-pet.x)<150)this.lift();else if(m==='walk'&&this.free)this.call();else if(m==='fetch'&&this.can){this.charging=1;this.pt=0}else if(m==='dig'&&this.free)this.dig();else if(m==='tug')this.pull()},
  actEnd(){if(this.mode==='fetch'&&this.charging){this.charging=0;this.thrown=this.power}},
  keyAct(){IN.hold=1;this.act()},
  press(sx,sy,wx,wy){
    if(this.mode==='sneak'){this.touchS=1;return}if(this.mode==='tug'){this.pull();return}if(this.waitTap){this.waitTap=0;return}if(this.tapGim(wx,wy))return;
    if(this.mode==='fetch'&&this.can){this.act();return}
    for(const[i,s]of SECRETS.entries())if(s.w===this.w&&!G.secrets.has(i)&&Math.hypot(wx-s.x,wy-s.y)<62){G.secrets.add(i);s.t=G.t;this.sec=0;SND.play('yay');burst(s.x,s.y,16,{col:['#ffe48a','#fff','#f59bb0'],g:200});note('비밀 장소 발견! '+s.say,4.5);hud();save();return}
    if(Math.hypot(wx-pet.x,wy-(pet.y-45))<62&&pet.st==='follow'){hearts(pet.x,pet.y-90,4);pet.mood='happy';pet.t=G.t+1.2;SND.play(Math.random()<.5?'purr':'voice');return}
    if(this.free)this.touch=1},
  drag(){},release(){this.touch=0;this.touchS=0;IN.tl=IN.tr=0;if(this.charging)this.actEnd()},
  call(){SND.play('pop');pop(kid.x,-150,J(PET.name,'아/야')+'!');if(pet.st!=='called'&&pet.st!=='eat'){pet.st='called';pet.hold=null;pet.lf=0;pet.lick=0}},
  lift(){const l=this.blocked;this.blocked=null;SND.play('jump');pet.vy=-380;pet.auto=l.x+66;pet.autoV=230;pet.st='pose';pet.fix='stand';l.ok=1;hearts(pet.x,-80,4);setTimeout(()=>{pet.st='follow'},700);this.lifted=(this.lifted||0)+1},
  /* 흐름 */
  update(dt){
    if(this.touch&&ptr&&G.t-ptr.t>.16&&this.free){const wx=toW(ptr.x,ptr.y)[0];IN.tr=wx>kid.x+30?1:0;IN.tl=wx<kid.x-30?1:0}
    // 아이
    let ax=0;if(kid.auto!==null){const d=kid.auto-kid.x;if(Math.abs(d)<6){kid.auto=null}else ax=Math.sign(d)}else if(this.mode==='sneak')ax=0;else if((this.free)&&!talk&&!this.digging)ax=(IN.r||IN.tr?1:0)-(IN.l||IN.tl?1:0);
    kid.vx=lerp(kid.vx,ax*(this.mode==='carry'?128:245),1-Math.exp(-dt*12));if(Math.abs(kid.vx)<4)kid.vx=0;if(ax)kid.dir=ax;
    let nx=kid.x+kid.vx*dt;for(const l of this.logs)if(kid.auto===null&&kid.y>-26&&Math.abs(nx-l.x)<34&&Math.abs(nx-l.x)<Math.abs(kid.x-l.x)){nx=kid.x;kid.vx=0;l.w=G.t}
    if(this.slow&&!kid.auto&&kid.auto!==0&&nx>pet.x+330){nx=Math.min(nx,Math.max(kid.x,pet.x+330));if(nx<=kid.x)kid.vx=0;if(G.t>(this.waitT||0)){this.waitT=G.t+7;note(pick([`${J(N(),'이/가')} 저만치 뒤에서 오고 있어요. 조금 기다려 줘요.`,'이제는 내가 속도를 맞출 차례예요.']))}}
    kid.x=clamp(nx,this.limitL??-200,this.limitR);
    if(kid.vy||kid.y<0){kid.vy+=1750*dt;kid.y+=kid.vy*dt;const lg=this.logs.find(l=>Math.abs(l.x-kid.x)<30);const fl=lg&&kid.y<0&&kid.vy>0&&kid.auto===null?-24:0;if(kid.y>=fl&&kid.vy>0){if(fl){kid.y=fl;kid.vy=-260}else{kid.y=0;kid.vy=0;SND.play('land')}}}
    const op=kid.ph;kid.ph+=Math.abs(kid.vx)*dt*.042;if(kid.vx&&kid.y===0&&Math.floor(op/Math.PI)!==Math.floor(kid.ph/Math.PI))SND.play('step');
    if(this.slow&&this.mode==='walk'&&this.free){const lb=this.blocked&&Math.abs(kid.x-pet.x)<150?'안아 주기':'부르기';if($('bAt').textContent!==lb)$('bAt').textContent=lb;$('bA').classList.toggle('glow',lb==='안아 주기')}
    this.idle=kid.vx?0:this.idle+dt;
    this.petAI(dt);
    // 딸기
    for(const b of this.berries)if(!b.got){if(Math.hypot(b.x-kid.x,b.y-(kid.y-70))<58){b.got=1;G.berries++;SND.play('pick');const it=WORLDS[this.w].item;burst(b.x,b.y,5,{col:it==='berry'?'#e8584f':it==='shell'?'#f598ac':'#c8587a',v:110});if(it!=='shell'){G.snack[it]++;snackBtn();if(G.snack[it]>=3&&!G.stat.tip){G.stat.tip=1;note(`오른쪽 간식 버튼으로 ${N()}에게 ${J(SNAME[it],'을/를')} 나눠 줄 수 있어요.`,4)}}hud();gifts()}
      else if(pet.st==='butterfly'&&this.w==='spring'&&Math.abs(b.x-pet.x)<30&&b.y>-70){b.got=1;pop(b.x,b.y-40,'냠!','#c8303a');SND.play('pop')}}
    this.stepToss(dt);if(this.mode==='walk')this.stepGim(dt);
    // 카메라
    const cx0=this.camTo??kid.x+(kid.dir>0?1:-.4)*Math.min(150,G.VW*.14);G.cam.x+=(cx0-G.cam.x)*(1-Math.exp(-dt*3.4));if(this.mode==='sneak')this.stepSneak(dt);
    const wt=WORLDS[this.w].weather;if(wt==='leaf'&&Math.random()<dt*2.6)part({k:'leaf',i:Math.floor(rand(3)),x:G.cam.x+rand(-G.VW/2,G.VW/2+250),y:-G.VH*.62,vx:-rand(30,80),vy:rand(45,80),vr:3,life:9,floor:rand(0,60)});
    if(wt==='snow'&&Math.random()<dt*14)part({x:G.cam.x+rand(-G.VW/2,G.VW/2+200),y:-G.VH*.62,vx:-rand(8,34),vy:rand(38,75),life:12,s:rand(3,6),col:'#ffffff',floor:rand(0,60)});
    if(wt==='petal'&&Math.random()<dt*2.2)part({k:'petal',x:G.cam.x+rand(-G.VW/2,G.VW/2+200),y:-G.VH*.62,vx:-rand(30,60),vy:rand(40,75),vr:2,life:9,s:rand(4,7),col:pick(['#f7c3cb','#fde3e4','#f2a6b6']),floor:rand(0,60)});
    if(this.mode==='fetch')this.stepFetch(dt);
    for(const p of this.pops)p.t+=dt;this.pops=this.pops.filter(p=>p.t<p.life)},
  petAI(dt){
    const p=pet;let tx=null,mx=430,k=4;p.pose='stand';if(this.mode==='carry')return;const slow=this.slow;
    if(p.auto!==null){tx=p.auto;mx=p.autoV||430;k=9;if(Math.abs(p.x-tx)<8){p.x=tx;p.auto=null;p.vx=0}}
    else if(p.st==='follow'){tx=kid.x+(kid.dir>0?82:-82);if(this.mode==='dig')tx=kid.x+kid.dir*58;if(slow){tx=kid.x-64*(kid.dir>0?1:-1);mx=158;if(p.mood==='normal')p.mood='tired'}if(p.mood!=='normal'&&G.t>p.t)p.mood='normal';
      if(slow&&this.mode==='walk'&&this.free&&!talk&&G.t>this.next&&!this.blocked){this.next=G.t+rand(9,13);p.st='sit';p.t=G.t+4;pop(p.x,-110,'휴…','#7a4a14',11)}else if(!slow&&this.mode==='walk'&&this.free&&G.t>this.next&&!talk){this.next=G.t+rand(6,9);p.t=G.t+(p.st=this.whim(p),WHIM[p.st]);p.mood='normal';if(p.st==='toot'){SND.play('toot');for(let i=0;i<5;i++)part({k:'gas',x:p.x-p.dir*46,y:-28,vx:-p.dir*rand(20,60),vy:-rand(5,30),s:rand(6,11),life:1.6,col:'#d6c94f'})}if(p.st==='butterfly'){this.bf={x:p.x+90,y:-90}}}}
    else if(p.st==='called'){tx=kid.x+(p.x>kid.x?30:-30);mx=slow?235:640;k=8;p.mood='happy';if(slow&&Math.abs(p.x-kid.x)<50){p.st='follow';p.t=G.t+1.5;hearts(p.x,-90,5);this.called=(this.called||0)+1;SND.play('voice')}else if(!slow&&Math.abs(p.x-kid.x)<120&&p.y===0&&!p.vy){p.vy=-430;p.leap=1}if(p.leap&&Math.abs(p.x-kid.x)<46){hearts(kid.x,-120,8);SND.play('voice');kid.mood='happy';p.leap=0;p.st='follow';p.t=G.t+1.5;this.next=G.t+7;this.called=(this.called||0)+1;setTimeout(()=>kid.mood==='happy'&&(kid.mood='normal'),1300)}}
    else if(p.st==='butterfly'){const b=this.bf;b.x+=(130+Math.sin(G.t*3)*120)*kid.dir*dt;b.y=-95+Math.sin(G.t*5)*26;tx=b.x-20*kid.dir;mx=480;p.mood='happy';if(p.y===0&&!p.vy&&Math.random()<dt*2.6){p.vy=-420}if(G.t>p.t){p.st='follow';p.mood='normal'}}
    else if(p.st==='tail'){p.dir=Math.sin(G.t*22)>0?1:-1;p.y=-Math.abs(Math.sin(G.t*11))*10;p.mood='wow';if(G.t>p.t){p.y=0;p.st='follow';p.mood='closed';p.t=G.t+1;pop(p.x,-110,'어질어질…')}}
    else if(p.st==='toot'){p.mood=G.t<p.t-.8?'wow':'smug';if(G.t>p.t){p.st='follow';p.mood='normal'}}
    else if(p.st==='sit'){p.pose='sit';if((!slow&&kid.vx)||G.t>p.t){p.st='follow'}}
    else if(p.st==='pose'){p.pose=p.fix||'stand'}else if(p.st==='sneak'){p.pose='stand'}else{const q=this.petExtra(p,dt);if(q!=null){tx=q;mx=p.st==='stick'?330:430}}
    let v=0;if(tx!==null){v=clamp((tx-p.x)*k,-mx,mx);if(Math.abs(tx-p.x)<10&&p.auto===null)v=0;if(p.auto!==null&&Math.abs(v)<120)v=Math.sign(tx-p.x)*120}
    p.vx=lerp(p.vx,v,1-Math.exp(-dt*11));if(Math.abs(p.vx)<9)p.vx=0;
    const px=p.x;p.x+=p.vx*dt;if(p.auto!==null&&(px-p.auto)*(p.x-p.auto)<=0){p.x=p.auto;p.auto=null;p.vx=0}
    if(p.st!=='tail'&&!(p.st==='loaf'&&p.lf)){if(p.vx&&p.st!=='eat')p.dir=Math.sign(p.vx);else if(p.st==='follow'||p.st==='called')p.dir=kid.dir>0?1:-1;
      if(slow&&p.auto===null){const l=this.logs.find(l=>!l.ok&&l.x>p.x&&l.x-p.x<56);if(l&&p.vx>=0){p.vx=0;p.x=Math.min(p.x,l.x-50);if(!this.blocked){this.blocked=l;p.mood='tired';SND.play('whine');note(`${J(N(),'은/는')} 이제 통나무를 넘지 못해요. 곁으로 가서 안아 넘겨 줘요.`,4)}}}
      if(!slow)for(const l of this.logs)if(p.y===0&&!p.vy&&Math.abs(p.vx)>60&&(l.x-p.x)*p.vx>0&&Math.abs(l.x-p.x)<58)p.vy=-400;
      if(p.vy||p.y<0){p.vy+=1650*dt;p.y+=p.vy*dt;if(p.y>=0){p.y=0;p.vy=0;if(PET.wear.bell)SND.play('bell')}}}
    p.ph+=Math.abs(p.vx)*dt*.055;
    p.wag+=((p.st==='called'||p.mood==='happy'?1:this.mode==='dig'?this.smell/5:.25)-p.wag)*Math.min(1,dt*5)},
  /* 공 던지기 */
  stepFetch(dt){if(this.charging){this.pt+=dt;this.power=(1-Math.cos(this.pt*2.6))/2}
    const b=this.ball;if(b&&b.fly){b.t+=dt/b.T;const t=Math.min(1,b.t);b.x=lerp(b.x0,b.x1,t);b.y=-90*(1-t)-Math.sin(t*Math.PI)*b.h;b.r+=dt*9;if(b.t>=1){b.fly=0;b.y=-9}}},
  landing(p){return kid.x+190+p*(this.span||400)},
  /* 냄새 맡고 파기 */
  dig(){
    if(this.digging){this.tap();return}
    const near=this.tre.find(t=>!t.got&&Math.abs(t.x-pet.x)<52);
    if(this.holes.some(h=>Math.abs(h.x-pet.x)<34)){note('여긴 벌써 판 곳이에요.');return}
    this.digging={x:near?near.x:pet.x,n:0,need:near?6:4,near};this.holes.push(this.digging);pet.st='pose';pet.fix='dig';pet.x=this.digging.x-22*pet.dir;this.tap()},
  tap(){const d=this.digging;if(d.end)return;d.n++;SND.play('dig');G.shake=2;burst(d.x,-6,9,{col:['#8b6a50','#a98363','#6f5340'],v:260,up:190,g:900});
    if(d.n>=d.need){d.end=1;this.onDig&&this.onDig(d)}},
  /* 살금살금: 돌아볼 때 움직이면 들킨다 */
  stepSneak(dt){const q=this.sn;if(!q||q.off)return;const go=(IN.hold||IN.r||this.touchS)&&!q.stun;q.t-=dt;if(q.stun)q.stun=Math.max(0,q.stun-dt);
    if(q.t<=0){if(q.st==='away'){q.st='warn';q.t=.62-q.r*.08;q.fake=q.r&&Math.random()<.3;pet.mood='wow';pop(pet.x,-120,'?','#7a4a14',20);SND.play('pop')}
      else if(q.st==='warn'){if(q.fake){q.st='away';q.t=rand(.6,1.3);pet.mood='normal'}else{q.st='look';q.t=rand(.9,1.7);q.g=.2;pet.dir=-1;pet.mood='smug'}}
      else{q.st='away';q.t=rand(1.1,2.4)-q.r*.25;pet.dir=1;pet.mood='normal'}}
    kid.vx=go?112:0;if(go){kid.x+=30*dt;kid.ph+=dt*8;if(Math.random()<dt*6)SND.play('step')}
    q.move=go;if(q.st==='look'){if(go){q.g-=dt;if(q.g<0){q.st='look';q.t=1.3;q.stun=1.15;q.miss++;pet.mood='happy';kid.mood='wow';SND.play('voice');pop(kid.x,-165,'들켰다!','#c8303a',30);G.shake=5;q.back=Math.max(q.x0,kid.x-105)}}}
    if(q.stun&&q.back!==undefined){kid.x=lerp(kid.x,q.back,1-Math.exp(-dt*9));}else if(q.back!==undefined){kid.mood='normal';q.back=undefined}
    if(kid.x>pet.x-74)q.off=1},
  /* 그리기 */
  back(){
    const c=camX,gy=G.gy,L=G.cam.x-G.VW/2-220,R=G.cam.x+G.VW/2+220,on=o=>o.x>L&&o.x<R,A=season(this.w),su=this.w==='summer',pine=this.w==='spring'||this.w==='winter';
    cx.drawImage(skyOf(this.w),0,0);
    if(su){tile(A.far,c*.06,gy-78);sea(gy-20,gy+4);for(let i=0;i<G.PW;i+=1){const q=Math.round(Math.sin(i*.09+G.t*1.2+c*.02)*1.5+Math.sin(G.t*.9)*2);box('#ffffff',i,gy+q-1,1,2)}}
    else{tile(A.far,c*.12,gy-108);tile(A.mid,c*.4,gy-158)}
    for(const t of this.trees)if(on(t))spr(A.tree[t.i%A.tree.length],X(t.x),gy+4);
    for(const b of this.bushes)if(on(b))spr(A.bush[b.i],X(b.x),gy+6);
    for(const q of this.props)if(on(q))q.d(X(q.x),gy);
    if(pine&&R>STAGE.cave-300)drawCaveMouth(X(STAGE.cave),gy);
    tile(A.ground,c,gy-4);const bot=gy+236;if(bot<G.PH)box({summer:'#7a5644',winter:'#332a48',autumn:'#38222e'}[this.w]||'#3b2338',0,bot,G.PW,G.PH-bot);
    for(const d of this.deco)if(on(d))spr(A.deco[d.i],X(d.x),gy+(d.y?24:3));
    this.drawGim();SECRETS.forEach((s,i)=>{if((s.w===this.w||this.w==='winter'&&i===0)&&on(s))s.d(G.secrets.has(i),X(s.x),Y(s.y),G.t-(s.t||0))});
    for(const l of this.logs)if(on(l))spr(IT.log,X(l.x)+(l.w&&G.t-l.w<.25?(G.t*30&1):0),gy+13);
    for(const b of this.berries)if(!b.got&&on(b))spr(IT[WORLDS[this.w].item],X(b.x),Y(b.y)+Math.round(Math.sin(G.t*3+b.x)*1.4));
    for(const f of this.flies)if(on(f))bfly(f.x+Math.sin(G.t*.7+f.p)*90,f.y+Math.sin(G.t*1.9+f.p)*30,f.c)},
  draw(){
    const gy=G.gy,L=G.cam.x-G.VW/2-200,R=G.cam.x+G.VW/2+200,on=o=>o.x>L&&o.x<R;this.back();if(this.bloom)this.drawBloom();
    if(this.mudpit)drawMud(X(STAGE.bath),gy+15);
    for(const d of this.holes)if(on(d)){const n=Math.min(d.n,6),x=X(d.x),y=gy+14;box('#3b2338',x-9,y,18,2+n*3);box('#573142',x-9,y,2,2+n*3);box('#2b1728',x-6,y+2,12,n*3);disc('#7a4748',x-13,y+1,2+(n>>1));disc('#99604f',x-14,y,1+(n>>1));disc('#7a4748',x+13,y+1,2+(n>>1));disc('#99604f',x+12,y,1+(n>>1))}
    if(this.ring&&this.mode==='fetch'){const r=this.ring,q=r.w/U;for(let i=0;i<60;i++)if((i+(G.t*12|0))%6<4){const a=i/60*TAU;box(i%2?'#e5484d':'#ff8a7a',X(r.x)+Math.cos(a)*q,gy+16+Math.sin(a)*q*.3,3,2)}}
    if(this.mode==='carry'){const f=Math.floor(kid.ph/(Math.PI/2))&3;box('rgba(43,32,56,.25)',X(kid.x)-12,gy+11,24,2);spr(carrySpr(kid.vx?f:0,kid.mood,pet.mood,pet.wag>.3?[-1,0,1,0][G.t*4&3]:0),X(kid.x),gy+13,kid.dir<0);return}
    if(!pet.behind)this.drawKid();this.drawPet();if(pet.behind)this.drawKid();
    this.drawToss();if(this.sec){const s=SECRETS[0];spr(IT.arrow,X(s.x),Y(s.y)-16-(G.t*5&1)*2)}
    for(const p of this.pops)if(p.t<p.life){const k=Math.sin(Math.min(1,p.t/.18)*Math.PI/2);spr(p.d(),X(p.x),gy+12-Math.round(k*52));if(p.t>.18&&p.good)for(let i=0;i<8;i++){const a=i/8*TAU+G.t*2;box('#ffe88f',X(p.x)+Math.cos(a)*18,gy-40+Math.sin(a)*14,2,2)}}
    if(pet.st==='butterfly')bfly(this.bf.x,this.bf.y,0);
    if(this.ball)spr(IT.ball,X(this.ball.x),Y(this.ball.y)+(this.ball.fly===0?8:0),(this.ball.r|0)%2);
    if(this.mode==='fetch'&&this.charging){const x1=this.landing(this.power);for(let i=1;i<14;i++){const t=i/14;box('#fffbe8',X(lerp(kid.x+34,x1,t)),Y(-90*(1-t)-Math.sin(t*Math.PI)*(120+this.power*90)),2,2)}spr(IT.arrow,X(x1),gy-2+(G.t*6&1))}
    if(this.mode==='dig'&&!this.digging)this.drawSniff()},
  drawKid(){const f=Math.floor(kid.ph/(Math.PI/2))&3,q=this.sn,sn=this.mode==='sneak'&&q;box('rgba(43,32,56,.25)',X(kid.x)-10,G.gy+11,20,2);
    const pose=sn?(q.st==='look'&&!q.move&&!q.stun?'hide':'sneak'):kid.y<0?'air':kid.sit?'sit':kid.arms||(kid.vx?'walk':'stand');spr(kidSpr(pose,pose==='walk'||(sn&&q.move&&pose==='sneak')?f:pose==='sneak'?0:0,kid.mood,kid.shoe?1:0),X(kid.x),Y(kid.y)+13,kid.dir<0)},
  drawPet(){if(pet.gone)return;const v=Math.abs(pet.vx),f=Math.floor(pet.ph/(Math.PI/2))&3,w=[-1,0,1,0][Math.floor(G.t*(pet.wag>.6?14:4))&3];let pose=pet.pose,k=0;
    if(pet.st==='loaf'&&pet.lf>=1)pose='sleep';else if(pet.y<0&&pet.st!=='tail')pose='air';else if(pose==='sit')k=pet.st==='groom'&&pet.lick?1:0;else if(pose==='dig')k=G.t*12&1;else if(pose==='stand'&&v>20){pose=v>270?'run':'walk';k=f}
    const im=petSpr(pose,k,(G.t%3.7<.12&&pet.mood==='normal')?'closed':pet.mood,w),x=X(pet.x),y=Y(pet.y)+16;box('rgba(43,32,56,.25)',x-11,G.gy+14,22,2);
    const ch=this.mode==='sneak'&&pet.dir>0&&this.sn?.st==='away'?(G.t*7&1):0;spr(im,x,y+0,pet.dir<0);if(pet.hold)spr(pet.hold(),x+pet.dir*(im.mx+(pet.hold===HOLD.branch?0:3)),y+im.my+2-ch,pet.dir<0);
    if(pet.st==='tail')for(let i=0;i<3;i++)box('#fffbe8',x+Math.cos(G.t*20+i*2)*18,y-8+Math.sin(G.t*20+i*2)*5,3,1)},
  drawSniff(){const n=this.smell,x=X(pet.x),y=G.gy+16-[34,40,50][stage()]-16;box(LINE,x-26,y-8,52,15);box(LINE,x-25,y-9,50,17);box('#fffbe8',x-25,y-8,50,15);box(LINE,x-3,y+8,6,2);box('#fffbe8',x-2,y+7,4,2);box(LINE,x-1,y+10,2,1);for(let i=0;i<5;i++)spr(IT.paw[i<n?Math.min(4,i):0],x-19+i*10,y+(i<n?(Math.sin(G.t*(6+n*3)+i)>.3?-1:0):0))}
};
const SECRETS=[
  {w:'spring',x:620,y:-128,say:'도토리 은행을 지키는 다람쥐예요.',d(on,x,y){for(let j=-8;j<=8;j++){const q=Math.round(Math.sqrt(64-j*j)*.8);box('#a4705a',x-q-1,y+j,q*2+3,1)}for(let j=-7;j<=7;j++){const q=Math.round(Math.sqrt(49-j*j)*.8);box('#1f1426',x-q,y+j,q*2+1,1)}if(on)spr(IT.squirrel,x,y+8);else{if(G.t%5>.15){box('#ffffff',x-3,y-1,2,2);box('#ffffff',x+2,y-1,2,2)}twinkle(x+8,y-9)}}},
  {w:'spring',x:2020,y:-20,say:'편지를 나르는 달팽이 우체부예요. 도착까지 3년 걸려요.',d(on,x,y,t){y=G.gy+11;spr(IT.mush[1],x-12,y+1);spr(IT.mush[0],x+2,y);spr(IT.mush[1],x+15,y+2);if(on)spr(IT.snail,x-16+(t*4)%56,y+4);else twinkle(x+10,y-24)}},
  {w:'spring',x:5142,y:-206,say:'파란 아기 새 세 마리가 태어났어요.',d(on,x,y){if(on)for(const d of[-9,0,9])spr(IT.bird[Math.sin(G.t*9+d)>0?1:0],x+d,y-1-(Math.sin(G.t*6+d)>0?2:0));else{for(const d of[-6,0,6]){disc('#8fc8dc',x+d,y-3,3);disc('#d6f2f7',x+d,y-4,2)}twinkle(x+9,y-9)}spr(IT.nest,x,y)}},
  {w:'summer',x:430,y:-10,say:'유리병 속 쪽지예요. 「이걸 읽는 너에게 좋은 일이 생기길.」',d(on,x,y){spr(IT.bottle,x,G.gy+12);if(!on)twinkle(x+7,G.gy-2)}},
  {w:'summer',x:1420,y:-10,say:'깡통 집으로 이사한 소라게예요. 집들이 선물은 안 받는대요.',d(on,x,y,t){spr(IT.can,x+(on?Math.round(Math.sin(t*1.4)*14):0),G.gy+13);if(on)spr(IT.crab,x+Math.round(Math.sin(t*1.4)*14)+7,G.gy+14);else twinkle(x+8,G.gy-2)}},
  {w:'summer',x:2140,y:-10,say:'바다로 가는 아기 거북이에요. 천천히, 하지만 꼭 도착해요.',d(on,x,y,t){if(on)spr(IT.turtle,x+Math.min(60,t*3),G.gy+13);else{disc('#e0ba7c',x,G.gy+10,6);disc('#f5dca2',x,G.gy+9,5);twinkle(x+6,G.gy)}}},
  {w:'autumn',x:560,y:-12,say:'겨울잠 이불을 고르는 고슴도치예요. 단풍잎 무늬로 정했대요.',d(on,x,y){for(let i=0;i<9;i++)spr(LEAFS[i%3][i&1],x-12+i*3,G.gy+11-(i*7%6));if(on)spr(IT.hog,x+2,G.gy+13);else twinkle(x+8,G.gy-2)}},
  {w:'autumn',x:1700,y:-70,say:'허수아비가 윙크를 했어요. 정말이에요.',d(on,x,y){spr(IT.scare[on&&G.t%3<.3?1:0],x,G.gy+10);if(!on)twinkle(x+12,y-8)}},
  {w:'autumn',x:3300,y:-150,say:'낮잠을 방해받은 부엉이예요. 한쪽 눈만 떴어요.',d(on,x,y){box('#5a3838',x-14,y+9,30,3);spr(IT.owl[on?1:0],x,y+9);if(!on)twinkle(x+10,y-10)}}
];
const WORLDS={
  spring:{seed:77,end:7300,tg:[190,230],bg:[200,260],skip:[[470,770],[4930,5230],[5960,6800]],tree:[{x:620,i:2},{x:5080,i:4}],logs:[480,790,1900,4960,5900],item:'berry',items:[[300,-40],[640,-40],[3180,-40],[3240,-40],[5200,-40],[5250,-40]],weather:'petal',flies:1,gim:[{k:'puddle',x:1660,w:46},{k:'puddle',x:2110,w:34},{k:'puddle',x:5330,w:50}]},
  winter:{seed:77,end:7300,tg:[190,230],bg:[200,260],skip:[[470,770],[4930,5230],[5960,6800]],tree:[{x:620,i:2},{x:5080,i:4}],weather:'snow'},
  summer:{seed:12,end:3900,tg:[330,420],bg:[330,420],skip:[[820,1330],[1800,2500]],logs:[640,1560],item:'shell',items:[[200,-40],[250,-40],[1250,-40],[1300,-90],[1350,-40],[1720,-40],[1770,-40]],gim:[{k:'castle',x:1130},{k:'castle',x:1700}]},
  autumn:{seed:31,end:5200,gim:[{k:'leaves',x:180,b:460},{k:'leaves',x:980,b:1340},{k:'leaves',x:1860,b:2060},{k:'leaves',x:2240,b:2680},{k:'leaves',x:3110,b:3280},{k:'leaves',x:3560,b:3740}],tg:[230,280],bg:[70,150],skip:[[760,1240],[1960,2500],[3900,4700]],tree:[{x:3340,i:1}],logs:[{x:1450},{x:2760}],item:'sweet',items:[[250,-40],[300,-40],[700,-40],[1640,-40],[1700,-90],[1760,-40],[3000,-40],[3060,-40],[3560,-40]],weather:'leaf',props:[{x:4300,d:(x,gy)=>spr(IT.clinic,x,gy+8)}]}
};
function twinkle(x,y){const a=(G.t*2+x*.01)%2;if(a<1.3)spr(IT.star,x,y);if(a>.3&&a<.9){box('#fff6c0',x-5,y,2,1);box('#fff6c0',x+4,y,2,1);box('#fff6c0',x,y-5,1,2);box('#fff6c0',x,y+4,1,2)}}
const bfly=(x,y,c)=>spr(IT.bfly[c][G.t*9+x*.01&1],X(x),Y(y));
function drawMud(x,y){for(let j=-7;j<=7;j++){const q=Math.round(Math.sqrt(1-(j/7.6)**2)*60+Math.sin(j*2)*2);box(j<-4?'#3a2430':'#5a3838',x-q,y+j,q*2,1);if(j>-5&&j<5)box('#7d5044',x-q+6,y+j,q*2-14,1)}for(const[a,b,w]of[[-34,-3,16],[-10,1,8],[18,-2,12],[30,3,9]])box('#a4705a',x+a,y+b,w,1);if(G.t*1.5&1)disc('#8f6050',x+6,y+1,2)}
let MOUTH;function drawCaveMouth(x,gy){
  if(!MOUTH){const R=seeded(31),p=new Px(420,170,150,160),c=['#2c2a4a','#5d5a78','#8785a3','#b3b4c9'],top=X=>{const t=(X+130)/370;return -Math.max(0,Math.sin(clamp(t,0,1)*Math.PI*.82+.12)*138+Math.sin(X*.13)*3+Math.sin(X*.05)*5)};
    const S=p.part((a,b)=>a>-130&&b>=top(a)&&b<=2,c,{dk:4,lt:4});p.tint(S,(a,b)=>{const v=Math.sin(a*.11+b*.07)+Math.sin(a*.05-b*.13)+R()*.35;return v>1.25?c[3]:v<-1.15?c[1]:null});p.tint(S,(a,b)=>b<top(a)+6+((a*7&7)>>1)?(b<top(a)+2?'#93cf58':'#5fa84a'):null);
    p.part((a,b)=>b<=2&&Math.abs(a)<38&&b>-(44+Math.sqrt(Math.max(0,1-(a/38)**2))*24),['#1a1433','#1a1433','#1a1433','#1a1433'],{dk:0,lt:0});p.part((a,b)=>b<=2&&Math.abs(a)<30&&b>-(34+Math.sqrt(Math.max(0,1-(a/30)**2))*24),['#241b46','#241b46','#241b46','#241b46'],{dk:0,lt:0,line:false});
    for(const d of[-1,1])p.poly([[d*40-4,2],[d*38-4,-64],[d*38+4,-64],[d*40+4,2]],BARK,{dk:1,lt:1});p.poly([[-50,-70],[50,-72],[50,-61],[-50,-60]],BARK,{dk:2,lt:2});p.ink();MOUTH=p.done()}
  spr(MOUTH,x,gy+8);spr(IT.sign,x,gy-74);spr(txt('두근두근 광차','#5a3838',null),x,gy-74);spr(IT.lamp,x-62,gy+8);spr(IT.glow,x-49,gy-40);
  spr(ART.crystal[0],x-92,gy+8);spr(ART.crystal[1],x+72,gy+8);const p=cartOnly();spr(p,x,gy+10)}

const petTo=(x,v=430)=>{pet.st='pose';pet.fix='stand';pet.auto=x;pet.autoV=v;return until(()=>pet.auto===null)};
const kidTo=x=>{F.limitR=1e9;kid.auto=x;return until(()=>kid.auto===null)};
const walkTo=async x=>{F.free=true;F.mode='walk';F.limitR=x+20;buttons({walk:1,jump:1,act:'부르기',food:1});await until(()=>kid.x>=x&&kid.y===0);await until(()=>pet.st!=='eat');F.free=false;buttons();$('bA').classList.remove('glow');kid.vx=0;if(['called','loaf','groom','stick'].includes(pet.st)){pet.st='follow';pet.hold=null}pet.lf=0;pet.lick=0;pet.y=0;pet.vy=0};
const N=()=>PET.name;

async function forest(from=0){
  G.scene=F;F.build('spring');pet.gone=0;SND.music('forest');show('hud');hud();
  const X=[-60,STAGE.thief-430,STAGE.dig0-330,STAGE.bath-520][from];F.reset(X);F.limitL=-200;PET.grow=[.72,.78,.84,.9][from];if(from===3)PET.wear=PET.wear;
  if(from<1){
    F.free=false;buttons();await wait(.5);
    await say(`봄이에요. 오늘은 ${J(N(),'과/와')} 처음으로 숲에 가는 날!`);
    await say(isDog()?'멍! 멍멍!':'…야옹.',N());
    await say(isDog()?`${J(N(),'은/는')} 벌써 신이 났어요. 어디로 튈지 모르겠네요.`:`${J(N(),'은/는')} 관심 없는 척하지만 꼬리가 살랑거려요.`);
    hint('▶ 버튼을 누르거나 화면을 꾹 눌러 걸어요');F.free=true;buttons({walk:1,jump:1,act:'부르기',food:1});F.next=G.t+99;
    await until(()=>kid.x>200);hint('통나무는 위쪽 화살표 버튼으로 폴짝 넘어요');
    await until(()=>kid.x>530);
    if(!G.secrets.has(0)){pet.hold=null;await Promise.race([petTo(612,520),wait(1.6)]);pet.auto=null;pet.st='pose';pet.fix='sit';pet.mood='wow';pop(pet.x-62,-70,'?','#7a4a14',30);SND.play('voice');F.sec=1;F.limitR=700;hint('나무 구멍이 반짝여요. 손가락으로 눌러 봐요!');const t0=G.t;await until(()=>G.secrets.has(0)||G.t-t0>10);F.sec=0;F.limitR=1e9;hint('');pet.mood='happy';if(G.secrets.has(0))await wait(1.6);pet.st='follow'}
    hint(`딴짓하는 ${J(N(),'을/를')} 불러 보세요`);F.called=0;pet.st='butterfly';pet.t=G.t+9;F.bf={x:pet.x+80,y:-90};
    await until(()=>F.called>0||kid.x>940);hint('');F.next=G.t+6;
    await walkTo(STAGE.fetch);await fetchGame()}
  if(from<2){mark(1);await walkTo(STAGE.thief-160);await thiefGame()}
  if(from<3){mark(2);await walkTo(STAGE.dig0-60);await digGame()}
  mark(3);await walkTo(STAGE.bath-250);await bathGame();
  await walkTo(STAGE.cave-190);await say('산 아래에 굴이 있어요. 낡은 광차 한 대가 반짝거려요.');await say(isDog()?'멍!! (타자! 타자! 타자!)':'야옹. (…맨 앞자리는 내 거야.)',N());
  pet.mood='happy';await petTo(STAGE.cave-20,420);pet.vy=-520;SND.play('jump');await wait(.35);await kidTo(STAGE.cave-60);
  await fade();return cart()}

/* 놀이 1. 공 던지기 */
async function fetchGame(){
  F.mode='fetch';F.span=clamp(G.VW-430,230,600);F.camTo=kid.x+G.VW/2-130;kid.dir=1;pet.st='pose';pet.fix='sit';pet.dir=1;
  await say(`넓은 풀밭이에요. ${J(N(),'과/와')} 공놀이를 해 볼까요?`);
  hint('던지기를 꾹 눌렀다가, 화살표가 동그라미에 올 때 떼요');buttons({act:'던지기'});
  const items=['ball','branch','ball','frog','ball'],W=[80,72,64,58,54];let good=0;
  for(let i=0;i<5;i++){
    F.ring={x:kid.x+190+rand(.12,.95)*F.span,w:W[i]};kid.arms='fwd';F.ball={x:kid.x+42,y:-60};pet.st='pose';pet.fix='sit';pet.dir=1;pet.x=kid.x+100;pet.mood='normal';
    F.thrown=null;F.can=1;await until(()=>F.thrown!==null);F.can=0;kid.arms='';SND.play('throw');
    const x1=F.landing(F.thrown),hit=Math.abs(x1-F.ring.x)<F.ring.w;F.ball={fly:1,t:0,T:.95,x0:kid.x+34,x1,h:120+F.thrown*90,x:0,y:0,r:0};pet.mood='happy';pet.st='pose';pet.fix='stand';pet.auto=x1-(hit?30:60);pet.autoV=560;
    if(hit){await until(()=>F.ball.t>.62);pet.vy=-470;await until(()=>F.ball.t>.86);pet.auto=null;pet.x=x1-34;F.ball=null;pet.hold=HOLD.ball;good++;SND.play('yay');pop(x1,-190,pick(['공중 잡기!','멋지다!','최고!']),'#c8303a',20);burst(x1,-120,18,{col:['#ffe48a','#f59bb0','#fff']});if(good===1)photo(`${J(N(),'이/가')} 처음으로 공을 잡은 날`,x1-20,-80,430)}
    else{await until(()=>!F.ball.fly);SND.play('land');await until(()=>pet.auto===null);F.ball=null;pet.hold=HOLD.ball}
    if(items[i]!=='ball'){pet.hold=null;await petTo(x1+160,500);pet.dir=-1;pet.hold=HOLD[items[i]];SND.play(items[i]==='frog'?'toot':'pop');await wait(.4)}
    if(i===2&&!isDog()){await catPaw(x1);continue}
    await wait(.25);await petTo(kid.x+74,470);pet.dir=-1;pet.st='pose';pet.fix='stand';pet.mood='normal';
    if(i===4){await tugGame();continue}
    if(i===1){kid.mood='wow';await say('공을 던졌는데 나무를 뽑아 왔어요.');}
    else if(i===3){kid.mood='wow';await say('개굴. (저기요, 저 여기 살아요.)','개구리');await say('개구리에게 사과하고 집에 데려다줬어요.')}
    else{hearts(pet.x,-90,4);SND.play('voice');await wait(.7)}
    pet.hold=null;kid.mood='normal'}
  F.can=0;F.ring=null;hint('');buttons();F.mode='fetch';earn('s1',good>=4);
  await say(good>=4?`다섯 번 중에 ${good}번이나 공중에서 잡았어요! ${J(N(),'은/는')} 천재일지도 몰라요.`:good?`공중에서 ${good}번 잡았어요. ${J(N(),'은/는')} 땀이 나도록 뛰었어요.`:`한 번도 공중에서 못 잡았지만, ${J(N(),'은/는')} 세상에서 제일 행복해 보여요.`);
  pet.st='follow';F.mode='walk';F.camTo=null;PET.grow=.78;save()}

/* 고양이는 공을 앞발로 쳐 놓고 모르는 척한다 */
async function catPaw(x1){
  F.ring=null;pet.st='pose';pet.fix='stand';pet.dir=1;await wait(.3);const bx=pet.x+34,x0=kid.x;pet.hold=null;F.ball={fly:0,x:bx,y:-9,r:0};SND.play('pop');pet.mood='wow';await wait(.5);pet.fix='dig';SND.play('swish');await wait(.16);const t0=G.t;await until(()=>{const u=Math.min(1,(G.t-t0)/.8);F.ball.x=bx+ease(u)*110;F.ball.r=u*12;return u>=1});
  pet.fix='sit';pet.dir=-1;pet.mood='smug';pop(pet.x,-115,'(휙)','#7a4a14',20);await wait(.5);await say('(…공? 무슨 공? 난 몰라.)',N());kid.mood='wow';await say('결국 공은 내가 주우러 갔어요.');kid.mood='normal';F.camTo=null;await kidTo(bx+82);F.ball=null;SND.play('pick');kid.mood='happy';await kidTo(x0);kid.dir=1;kid.mood='normal';F.camTo=x0+G.VW/2-130;pet.x=kid.x+100}
/* 공 줄다리기: 마지막 공은 놓아 주지 않는다 */
F.pull=function(){const q=this.tug;if(!q||q.done)return;q.v=Math.min(1,q.v+.08);q.n++;q.k=G.t;SND.play(q.n%3?'land':'whine');G.shake=2;burst(pet.x,-2,3,{col:['#8b6a50','#a98363'],v:120,up:60})};
async function tugGame(){
  pet.mood='grumpy';kid.arms='fwd';const kx=kid.x,px=kid.x+72;SND.play('voice');await say(`어라? ${J(N(),'이/가')} 이번에는 공을 놓지 않아요!`);await say(isDog()?'으르르르! (내 거야! 재밌다!)':'그르르르. (안 놔. 절대 안 놔.)',N());
  F.tug={v:.3,n:0,k:0};F.mode='tug';buttons({act:'당기기'});hint('당기기를 빠르게 여러 번 눌러요!');let l=G.t;
  await until(()=>{const q=F.tug,d=G.t-l;l=G.t;q.v=Math.max(0,q.v-d*Math.max(.04,.12-q.n*.006));if(q.v>.68&&!q.yank){q.yank=1;q.v=.32;SND.play('voice');G.shake=5;pop(pet.x,-120,'영차!','#7a4a14',20)}const s=(.5-q.v)*56+Math.sin(G.t*30)*(G.t-q.k<.12?3:1);kid.x=kx+s;pet.x=px+s;pet.dir=-1;pet.y=0;return q.v>=.94});
  F.tug.done=1;F.mode='fetch';buttons();hint('');pet.hold=null;SND.play('pop');SND.play('yay');G.shake=8;pop(kid.x,-175,'쏙!','#c8303a',30);kid.arms='';kid.mood='wow';kid.vy=-300;await until(()=>kid.y===0&&!kid.vy);photo(`${N()}, 공 좀 놔!`,(kid.x+pet.x)/2,-70,400);pet.mood='happy';kid.mood='happy';hearts((kid.x+pet.x)/2,-100,8);await wait(.5);
  await say(`이겼다! …그런데 ${J(N(),'은/는')} 또 던져 달라고 엉덩이를 흔들어요.`);kid.mood='normal';F.tug=null}

/* 놀이 2. 신발 도둑 (살금살금 다가가기) */
async function thiefGame(){
  const D=Math.min(340,G.VW*.5);F.mode='thief';F.sn=null;F.limitR=1e9;F.camTo=kid.x+D*.5;
  await say('잠깐 앉아서 신발 끈을 묶는데…');pet.mood='smug';pet.behind=1;await petTo(kid.x+48,300);pet.dir=-1;await wait(.3);SND.play('pop');kid.shoe=false;kid.mood='wow';pet.hold=HOLD.shoe;G.shake=6;pop(kid.x,-165,'내 신발!','#c8303a',20);
  await wait(.5);pet.behind=0;photo('신발 도둑, 현장에서 딱 걸림',kid.x+26,-70,400);await wait(.5);SND.music('play');await say(`${J(N(),'이/가')} 신발을 물고 도망가요!`);
  let miss=0;for(let r=0;r<3;r++){
    pet.mood='happy';pet.wag=1;await petTo(kid.x+D,520);pet.dir=1;pet.st='sneak';pet.mood='normal';kid.mood='normal';F.camTo=kid.x+D*.5;await wait(.4);
    if(!r){await say('저만치 앉아서 신발을 잘근잘근 씹고 있어요. 뒤에서 살금살금 다가가요.');await say('돌아볼 때는 꼼짝 말고 멈춰요. 나뭇가지로 숨을 수 있어요!')}
    F.sn={r,st:'away',t:1.5,x0:kid.x,miss:0,stun:0};F.mode='sneak';buttons({act:'살금'});hint(r?'이번엔 더 자주 돌아봐요. 속임수도 써요!':'꾹 누르면 살금살금, 돌아보면 손 떼기');
    await until(()=>F.sn.off);const m=F.sn.miss;miss+=m;F.mode='thief';F.sn=null;hint('');buttons();kid.vx=0;kid.mood='happy';pet.dir=-1;pet.mood='wow';kid.vy=-420;SND.play('jump');await wait(.28);G.shake=7;SND.play('yay');burst(pet.x,-40,18,{col:['#ffe36b','#ffffff','#ff8fae']});pop(pet.x,-170,m?'잡았다!':'한 번에 잡았다!','#c8303a');await wait(.7);
    if(r<2){pet.vy=-560;pet.auto=pet.x+90;pet.autoV=420;pet.st='pose';pet.fix='stand';SND.play('swish');await wait(.6);kid.mood='wow';await say([`앗, 품에서 쏙 빠져나갔어요!`,`${J(N(),'은/는')} 이게 너무 재미있나 봐요. 마지막 한 번 더!`][r])}}
  pet.st='pose';pet.fix='stand';pet.mood='happy';pet.dir=-1;await wait(.3);pet.hold=null;kid.shoe=true;kid.mood='normal';hearts(kid.x+30,-110,7);SND.play('voice');
  await say('신발을 돌려받았어요. 그런데… 축축해요.');await say('이 신발 도둑은 앞으로도 자주 나타날 것 같아요.');earn('s2',miss<=1);
  SND.music('forest');pet.st='follow';F.mode='walk';F.camTo=null;PET.grow=.84;save()}

/* 놀이 3. 킁킁 보물찾기 */
const JUNK=[['누군가의 양말 한 짝. 냄새가 아주 강해요.',()=>IT.sock],['지렁이가 이불을 덮고 자고 있었어요. 미안!',()=>IT.worm],['두더지: 아, 문 좀 닫아요!',()=>IT.mole],['돌멩이. 그냥 돌멩이. 아주 평범해요.',()=>IT.stone]];
const GOODS=[['hat','밀짚모자',()=>IT.hat],['scarf','빨간 목도리',()=>IT.scarf],['glasses','동그란 안경',()=>IT.glasses]];
async function digGame(){
  F.camTo=null;await petTo(kid.x+90,300);pet.st='pose';pet.fix='stand';pet.head=.3;await wait(.6);SND.play('purr');pet.head=0;
  await say(`킁킁. ${J(N(),'이/가')} 무슨 냄새를 맡았어요.`);await say('발자국이 많이 켜질수록 보물에 가까워요. 땅속에 보물이 세 개 있어요!');
  const a=STAGE.dig0+60,w=(STAGE.dig1-a)/3;F.tre=[0,1,2].map(i=>({x:a+w*i+rand(70,w-70)}));const goods=shuffle([...GOODS]);let junk=shuffle([...JUNK]),got=0,bad=0;
  F.mode='dig';F.smell=0;F.free=true;F.digging=null;F.limitL=STAGE.dig0-80;F.limitR=STAGE.dig1;pet.st='follow';buttons({walk:1,jump:1,act:'파기'});hint('냄새를 따라 걷다가, 여기다 싶으면 파기!');
  const near=()=>{const d=Math.min(...F.tre.filter(t=>!t.got).map(t=>Math.abs(t.x-pet.x)));F.smell=d<46?5:d<100?4:d<175?3:d<270?2:d<400?1:0;if(F.smell>2&&G.t>(F.sniffT||0)){F.sniffT=G.t+1.1-F.smell*.15;SND.play('rattle');part({k:'text',txt:'킁',s:11,col:'#7a4a14',x:pet.x+pet.dir*60+rand(-8,8),y:-60,vy:-40,life:.7,rot:0})}};
  while(got<3){
    let d=null;F.onDig=q=>d=q;await until(()=>{near();if(F.digging)hint('파기를 여러 번 눌러요!');return d});
    const good=d.near,it=good?goods[got]:junk.pop()||JUNK[3];hint('');await wait(.25);F.pops.push({x:d.x,d:good?it[2]:it[1],t:0,life:2.2,good});
    if(good){got++;d.near.got=1;SND.play('big');burst(d.x,-90,24,{col:['#ffe48a','#f6c945','#fff']});pop(d.x,-210,it[1]+'!','#c8303a',38);pet.st='pose';pet.fix='sit';pet.mood='happy';await wait(1.5);G.own.add(it[0]);putOn(it[0]);hearts(pet.x,-100,6);SND.play('voice');hud();
      if(got===3){await wait(.9);F.pops=[];photo('보물로 한껏 멋을 부렸어요',pet.x,-60,330)}
      await say([`${J(N(),'이/가')} 바로 써 봤어요. 꽤 잘 어울리죠?`,'하나 더 찾았어요. 점점 멋쟁이가 되어 가요.','세 개 다 찾았어요! 이 숲에서 제일 멋진 친구예요.'][got-1])}
    else{bad++;SND.play('no');note(it[0],3);pet.st='pose';pet.fix='stand';pet.mood='wow';await wait(1.5)}
    pet.mood='normal';pet.st='follow';F.digging=null;F.smell=0;if(got<3)hint(`남은 보물 ${3-got}개`)}
  F.free=false;hint('');buttons();F.limitL=STAGE.dig1-500;F.mode='walk';PET.grow=.9;earn('s3',bad<=2);save()}

/* 놀이 4. 목욕 소동 */
async function bathGame(){
  F.mudpit=1;F.camTo=STAGE.bath-90;F.free=false;buttons();await wait(.4);
  await say('앗, 저 앞에 진흙탕이 있어요.');pet.mood='happy';kid.mood='wow';
  await say(`${N()}? ${N()}, 안 돼. 안 돼!`,'나');
  await petTo(STAGE.bath-90,620);pet.vy=-620;pet.auto=STAGE.bath;pet.autoV=420;await until(()=>pet.y===0&&pet.auto===null);SND.play('splash');G.shake=12;PET.mud=1;burst(STAGE.bath,0,60,{col:['#6f4f38','#8a6446','#a57c58'],v:520,up:260,g:900});pet.st='pose';pet.fix='sit';
  await wait(1);SND.play('voice');await say(isDog()?'(세상에서 가장 행복한 얼굴)':'(…실수였어. 웃지 마.)',N());await fade();
  await bathScene();
  G.scene=F;F.camTo=null;PET.mud=0;pet.x=STAGE.bath+150;kid.x=STAGE.bath+70;F.limitL=STAGE.bath-60;G.cam.x=kid.x+80;pet.st='follow';pet.mood='happy';pet.t=G.t+2;kid.mood='normal';SND.music('forest');PET.grow=.95;save();
  await unfade();await say(`뽀송뽀송해진 ${N()}. 꽃향기가 나요.`);await say('그러고 보니 처음 숲에 들어왔을 때보다 조금 자란 것 같아요.')}
const B={mud:[],foam:[],
  init(){this.hits=0;this.s=1.12;this.mud=[];const S=[[-50,-44],[-10,-58],[38,-50],[66,-14],[-70,0],[-30,-18],[20,-20],[50,30],[-56,40],[-14,14],[24,52],[-26,60],[0,100],[-46,110],[46,108],[-24,132],[26,134],[62,70],[-66,72],[4,-34]];for(const p of S)this.add(...p);this.t0=G.t;this.next=G.t+5;this.st='';this.mood=isDog()?'happy':'grumpy';this.splat=[];this.foam=[];this.clean=0;this.fluff=0},
  add(x,y){this.mud.push({x:x+rand(-9,9),y:y+rand(-8,8),r:rand(15,24),hp:1,i:Math.floor(rand(3))})},
  c(){return[G.VW/2,G.VH*(G.VH>G.VW?.4:.37)]},
  press(x,y){this.on=1;this.drag(x,y,0,0)},release(){this.on=0},
  drag(x,y,dx,dy){if(!this.on||this.done)return;const[a,b]=this.c(),px=(x-a)/this.s,py=(y-b)/this.s,m=Math.hypot(dx,dy);this.sx=x;this.sy=y;
    if(this.st==='shake'){if(!this.hitS){this.hitS=1;this.spray()}return}
    if(Math.abs(px)>150||py<-120||py>175)return;
    if(m>1){if(Math.random()<.4){SND.play(Math.random()<.5?'rub':'bub');if(this.foam.length<46)this.foam.push({x:px+rand(-16,16),y:py+rand(-12,12),r:rand(6,15),t:G.t})}
      if(Math.random()<.25)part({k:'bubble',x,y,vx:rand(-30,30),vy:-rand(30,80),life:1.6,s:rand(4,11),col:'rgba(200,235,250,.4)'})}
    for(const d of this.mud)if(Math.hypot(d.x-px,d.y-py)<d.r+20){d.hp-=.012+m*.0062;if(d.hp<=0)SND.play('pop')}
    this.mud=this.mud.filter(d=>d.hp>0)},
  spray(){this.hits++;SND.play('splash');G.shake=10;this.mood='happy';for(let i=0;i<5;i++)this.add(rand(-64,64),rand(-50,110));for(let i=0;i<7;i++)this.splat.push({x:rand(.08,.92)*G.VW,y:rand(.1,.8)*G.VH,r:rand(22,60),t:0,i:Math.floor(rand(3))});note('으악! 같이 진흙투성이가 됐어요. 흔들 때는 손을 떼요!',2.6)},
  update(dt){for(const s of this.splat)s.t+=dt;this.splat=this.splat.filter(s=>s.t<3.4);for(const p of G.parts)if(p.k==='bubble')p.vx+=Math.sin(G.t*3+p.y)*30*dt;
    if(this.done)return;
    if(this.st===''&&G.t>this.next&&this.mud.length>3){this.st='warn';this.at=G.t+1.05;SND.play('whine');hint('털려고 해요! 손을 떼요!')}
    else if(this.st==='warn'&&G.t>this.at){this.st='shake';this.at=G.t+1;this.hitS=0;SND.play('shake');if(this.on){this.hitS=1;this.spray()}}
    else if(this.st==='shake'){const[a,b]=this.c();if(Math.random()<.7)part({x:a+rand(-90,90),y:b+rand(-60,80),vx:rand(-420,420),vy:rand(-260,60),g:600,life:.8,s:rand(3,8),col:pick(['#8a6446','#bfe6f2','#6f4f38'])});if(G.t>this.at){if(!this.hitS){this.mud.splice(0,3);SND.play('yay');const[a,b]=this.c();hearts(a,b-90,6);note('잘 피했어요! 진흙이 저절로 떨어졌어요.',2)}this.st='';this.next=G.t+rand(4,6);hint('문질러서 진흙을 닦아요')}}},
  ownParts:1,
  draw(){const[a,b]=this.c(),x=Math.round(a/U),y=Math.round(b/U),q=this.s/U,sh=this.st==='shake'?Math.sin(G.t*48):0,wn=this.st==='warn'?(G.t*20&1):0,g=y+50;
    cx.drawImage(ART.sky,0,0);tile(ART.far,280,g-108);tile(ART.mid,600,g-158);tile(ART.ground,100,g-4);if(g+236<G.PH)box('#3b2338',0,g+236,G.PW,G.PH);
    spr(ART.tree[3],x-150,g+4);spr(ART.tree[0],x+158,g+4);spr(ART.bush[1],x-104,g+8);spr(ART.bush[0],x+112,g+8);
    spr(tubSpr(0),x,y+66);const X0=x+Math.round(sh*3)+wn,ear=this.st==='shake'?(sh>0?1:-1):0;
    spr(frontSpr(this.st==='shake'?'closed':this.st==='warn'?'wow':this.done?'happy':this.mood,{ear,bath:1,fluff:this.fluff>.5?1:0}),X0,y);
    for(const m of this.mud)spr(mudSpr(m.hp>.66?2:m.hp>.33?1:0,m.i),X0+m.x*q,y+m.y*q);
    for(const f of this.foam){const r=Math.max(1,Math.round(f.r/U*clamp((G.t-f.t)*5,.3,1)));disc('#9fd3e6',X0+f.x*q,y+f.y*q,r+1);disc('#ffffff',X0+f.x*q,y+f.y*q,r)}
    spr(tubSpr(1),x,y+66);for(let i=0;i<15;i++){const u=x-77+i*11,v=y+70+Math.round(Math.sin(G.t*2+i)*1.2)+(i%2);disc('#9fd3e6',u,v,6);disc('#ffffff',u,v-1,5);box('#dff4fb',u+1,v+2,3,1)}
    const F0=FURS[PET.fur][1],P=PET.mark===3?[F0[0],shadeHex(F0[4],-.12),F0[4],F0[4]]:F0;for(const d of[-1,1])spr(cached('paw'+look(),()=>{const p=new Px(30,34,15,22);p.cap(0,-12,0,-2,6,6,F0,{dk:1,lt:1});p.ell(0,2,9,5.5,P,{dk:1,lt:1});for(const t of[-3,2])p.set(t,4,F0[0]).set(t,5,F0[0]);return p.ink().done()}),x+d*36,y+74);
    if(this.on&&!this.done)spr(IT.sponge,this.sx/U,this.sy/U);
    drawParts(v=>Math.round(v/U),v=>Math.round(v/U))},
  top(){for(const s of this.splat){if(s.t>2.6&&(G.t*12&1))continue;const x=Math.round(s.x/U),y=Math.round(s.y/U+s.t*s.t*3);spr(mudSpr(3,s.i),x,y);box('#5a3838',x-3,y+6,3,s.t*9);box('#7d5044',x+5,y+4,2,s.t*6)}
    if(!this.done){const n=clamp(1-this.mud.reduce((a,m)=>a+m.hp,0)/20,0,1),W=Math.min(130,G.PW*.5)|0,x=(G.PW-W)>>1,y=G.PH-20;box(LINE,x-1,y-2,W+2,12);box(LINE,x-2,y-1,W+4,10);box('#fffbe8',x,y,W,8);box('#4cb4dc',x,y,W*n,8);box('#a5e2f5',x,y+1,W*n,2);spr(txt('깨끗해진 정도'),G.PW>>1,y-9)}}};
const mudSpr=(z,i)=>cached('mud'+z+i,()=>{const r=[4,6,8,15][z],p=new Px(r*3+8,r*3+8,r*1.5+4|0,r*1.5+4|0),R=seeded(i*7+z),n=Array.from({length:10},()=>.72+R()*.5),S=p.part((x,y)=>{const a=(Math.atan2(y,x)/TAU+.5)*10;return Math.hypot(x,y*1.1)<r*lerp(n[a|0],n[((a|0)+1)%10],a%1)},['#3a2430','#5a3838','#7d5044','#a4705a'],{dk:2,lt:1});return p.done()});
const tubSpr=f=>cached('tub'+f,()=>{const p=new Px(200,70,100,8),c=['#4a5a8c','#a9bfe0','#e3eefb','#ffffff'];
  if(!f){p.ell(0,1,90,8,c,{dk:0,lt:1});p.ell(0,2,83,6,['#2f7fa8','#4cb4dc','#7dd0ec','#c8f2fb'],{dk:1,lt:1})}
  else{p.poly([[-90,2],[90,2],[80,50],[74,54],[-74,54],[-80,50]],c,{dk:6,lt:0});for(let i=-3;i<4;i++)p.ell(i*22,24+(i&1)*10,4.5,4.5,['#ff8fae','#ff8fae','#ff8fae','#ffc0d0'],{dk:0,lt:1,line:false});for(let i=-60;i<=60;i+=120)p.ell(i,56,6,4,STRAW,{dk:1,lt:1})}
  return p.ink().done()});
async function bathScene(){
  const w={...PET.wear};PET.wear=bareWear();B.done=0;B.init();G.scene=B;SND.music('play');buttons();
  try{await unfade();await say(isDog()?'목욕 시작! 손가락으로 박박 문질러 줘요.':'고양이 목욕이라니… 각오하고 문질러 줘요.');B.next=G.t+4.5;hint('문질러서 진흙을 닦아요');
  await until(()=>B.mud.length===0&&B.st==='');B.done=1;hint('');SND.play('big');const[a,b]=B.c();hearts(a,b-60,14);
  await wait(.7);B.foam=[];SND.play('shake');const t0=G.t;await until(()=>{B.fluff=Math.min(1,(G.t-t0)*2.5);return B.fluff>=1});SND.play('pop');G.shake=8;await wait(.3);photo('목욕 끝! 털이 폭발했어요',a,b+50,440,true);await wait(.5);
  await say('펑! 말렸더니 두 배로 커졌어요.');earn('s4',!B.hits)}finally{PET.wear=w}
  B.fluff=0;await fade()}
