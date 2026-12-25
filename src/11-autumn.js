/* ───────── 11. 가을 언덕 ───────── */
async function autumn(part=0){
  PET.old=1;PET.grow=1;pet.gone=0;G.parts=[];
  if(part<1){
    mark(10);await fade(.3);await seasonCard('가을','언덕');G.scene=F;F.build('autumn');F.reset(-40);F.limitL=-200;pet.x=-110;show('hud');hud();SND.music('home');buttons();await unfade();
    await say('바람이 선선해졌어요. 나무들이 하나둘 색을 갈아입어요.');await say(`${N()}의 얼굴에도 하얀 털이 났어요. 꼭 첫눈이 내려앉은 것 같아요.`);
    await say(isDog()?'멍. (천천히 가자.)':'야옹. (뭐가 그리 급해.)',N());
    await say(`${J(N(),'은/는')} 이제 나보다 느려요. 앞서 걷던 녀석이 내 뒤를 따라와요.`);hint('너무 멀어지면 기다려 줘요');await walkTo(900);hint('');await leafGame();
    await walkTo(1330);hint(`${J(N(),'이/가')} 통나무 앞에 멈추면 곁으로 가서 안아 줘요`);await walkTo(2080);hint('')}
  if(part<2){mark(11);if(part===1){season('autumn');await fade(.2)}else await fade();await kiteGame();await fade()}
  if(part<3){mark(12);G.scene=F;if(part===2||F.w!=='autumn'){F.build('autumn');F.reset(2100)}F.camTo=null;F.mode='walk';F.limitL=2000;pet.x=kid.x-70;pet.st='follow';show('hud');hud();SND.music('home');await unfade();await walkTo(3000);await say('개울이 나왔어요. 봄이라면 단숨에 뛰어넘었을 텐데.');await bridgeGame()}
  mark(13);G.scene=F;if(part===3||F.w!=='autumn'){F.build('autumn');F.reset(3500);F.limitL=3000}F.camTo=null;F.mode='walk';pet.st='follow';show('hud');hud();SND.music('home');await unfade();
  F.free=true;F.limitR=1e9;buttons({walk:1,jump:1,act:'부르기',food:1});await until(()=>kid.x>3760&&pet.st!=='eat');F.free=false;buttons();kid.vx=0;SND.play('cough');pet.st='pose';pet.fix='sit';pop(pet.x,-100,'콜록…','#7a4a14',11);await wait(1);SND.play('cough');kid.dir=-1;kid.mood='wow';
  await say(`${J(N(),'이/가')} 기침을 해요. 숨도 조금 가빠 보여요.`);kid.mood='normal';await say('언덕 아래에 동물병원이 있어요. 가 보자.','나');pet.st='follow';await walkTo(4230);await say('의사 선생님이 청진기를 대고 한참 동안 귀를 기울였어요.');
  await say('나이가 많이 들었네요. 사람으로 치면 아흔 살쯤 된 거예요.','의사');await say('제가 뭘 잘못해서 그런 건가요?','나');await say('아니요. 아주 오래, 아주 많이 사랑받은 심장이에요. 그래서 여기까지 온 거예요.','의사');await say('낫게 하는 약은 없지만, 아프지 않게 도와줄 수는 있어요. 곁에 있어 주세요.','의사');
  await fade(.8);await careGame();await fade(1);return winter(0)}

/* 놀이 8. 낙엽 더미 */
const LP={ownParts:1,L:[],
  init(){this.L=[];const w=this.rx=Math.min(G.PW*.4,112),cx0=G.PW>>1,cy=G.gy+14;for(let i=0;i<330;i++){const a=rand(TAU),d=Math.sqrt(Math.random()),x=cx0+Math.cos(a)*w*d,y=cy-Math.abs(Math.sin(a))*d*46*(1-Math.abs(x-cx0)/w*.6)+rand(4);this.L.push({x,y,vx:0,vy:0,i:Math.floor(rand(3)),r:Math.floor(rand(2)),g:1})}this.L.sort((a,b)=>a.y-b.y);
    const K=['acorn','acorn','ball','acorn','sock','acorn','chest'];this.H=K.map((k,i)=>({k,x:cx0+(i/(K.length-1)*2-1)*w*.78+rand(-5,5),y:cy-6-rand(4,26)*(1-Math.abs(i/(K.length-1)*2-1)*.7),got:0}));this.n=0;this.on=0;this.face='tired';this.jump=0;this.say=null},
  press(sx,sy){if(!this.on)return;const x=sx/U,y=sy/U,h=this.H.find(h=>!h.got&&h.open&&Math.hypot(h.x-x,h.y-y)<16);if(h){this.take(h);return}this.sweep(x,y,0,-2)},
  take(h){h.got=1;this.n++;SND.play('yay');burst(h.x*U,h.y*U,10,{col:['#ffe36b','#ffffff'],v:170});this.say={ball:'이건… 봄에 던지고 놀던 공이에요. 여기 있었구나.',sock:'봄에 파냈던 그 양말 냄새가 또 나요.',chest:'동그란 밤 한 톨. 주머니에 쏙 넣었어요.',acorn:null}[h.k];if(this.say)note(this.say,3.2);if(h.k==='ball')this.ball=1},
  drag(sx,sy,dx,dy){if(this.on)this.sweep(sx/U,sy/U,dx/U,dy/U)},release(){},
  sweep(x,y,dx,dy){let k=0;for(const l of this.L){const d=Math.hypot(l.x-x,l.y-y);if(d<17){const p=(1-d/17);l.vx+=dx*p*9+rand(-22,22)*p;l.vy+=dy*p*7-rand(16,60)*p;l.g=0;k++}}if(k&&G.t>(this.sT||0)){this.sT=G.t+.09;SND.play('leaf')}},
  update(dt){for(const l of this.L)if(!l.g){l.vy+=150*dt;l.vx*=Math.exp(-dt*1.6);l.vy*=Math.exp(-dt*1.2);l.x+=l.vx*dt;l.y+=l.vy*dt;l.r=(G.t*7+l.x|0)&1;const f=G.gy+14+(l.i*3);if(l.y>f){l.y=f;l.vx*=.3;l.vy=0;l.g=1}}
    for(const h of this.H)if(!h.got){let c=0;for(const l of this.L)if(Math.abs(l.x-h.x)<8&&Math.abs(l.y-h.y)<7)c++;h.open=c<=3;if(h.y<G.gy+8&&h.open)h.y=Math.min(G.gy+8,h.y+30*dt)}},
  draw(){const gy=G.gy,w=G.PW,A=season('autumn');cx.drawImage(skyOf('autumn'),0,0);tile(A.far,40,gy-108);tile(A.mid,90,gy-158);spr(A.tree[1],w*.12,gy+4);spr(A.tree[0],w*.9,gy+4);tile(A.ground,30,gy-4);if(gy+236<G.PH)box('#38222e',0,gy+236,w,G.PH);
    spr(kidSpr('stand',0,this.ball?'happy':'normal'),(w>>1)-this.rx-26,gy+13);if(!this.jump)spr(petSpr('sit',0,this.face,[-1,0,1,0][G.t*3&3]),(w>>1)+this.rx+24,gy+16,1);
    for(const h of this.H)if(!h.got){spr(h.k==='chest'?IT.stone:IT[h.k],h.x,h.y);}
    if(this.jump===2)spr(petSpr('sleep',0,'happy',0),(w>>1)+6,gy-8);
    for(const l of this.L)spr(LEAFS[l.i][l.r],l.x,l.y);
    for(const h of this.H)if(!h.got&&h.open){spr(h.k==='chest'?IT.stone:IT[h.k],h.x,h.y);if(Math.sin(G.t*6)>0)spr(IT.star,h.x+7,h.y-7)}
    if(this.jump===1){const t=Math.min(1,(G.t-this.jt)/.55);spr(petSpr('air',0,'happy',1),lerp((w>>1)+this.rx+24,(w>>1)+6,t),gy+10-Math.sin(t*Math.PI)*46,1)}
    drawParts(v=>Math.round(v/U),v=>Math.round(v/U))}};
async function leafGame(){
  await say('커다란 낙엽 더미예요! 안에 뭐가 숨어 있을까요?');await fade();bare();buttons();LP.init();G.scene=LP;G.parts=[];SND.music('play');await unfade();
  await say('손가락으로 낙엽을 쓸어 내고, 반짝이는 걸 눌러 주워요.');LP.on=1;hint('낙엽을 쓸어 내요');await until(()=>LP.n>=1);hint('숨은 물건은 모두 7개예요');await until(()=>LP.n>=4);
  LP.on=0;hint('');LP.face='happy';SND.play('voice');await wait(.5);LP.jump=1;LP.jt=G.t;await wait(.55);LP.jump=2;SND.play('leaf');SND.play('land');G.shake=8;for(const l of LP.L){l.g=0;l.vx+=((G.PW>>1)-l.x)*rand(.6,1.6);l.vy-=rand(50,130)}
  await wait(1.3);photo('오랜만에 아기처럼 풍덩',(G.PW>>1)*U,(G.gy-24)*U,400,true);await say(`${J(N(),'이/가')} 낙엽 속으로 풍덩! 오랜만에 아기 때처럼 웃었어요.`);await wait(.3);LP.jump=0;LP.face='tired';await say('그러고는 금세 숨이 차서 다시 앉았어요.');
  LP.on=1;hint('남은 물건도 마저 찾아요');await until(()=>LP.n>=7);hint('');LP.on=0;await wait(1.6);await say('찾은 공을 살짝 굴려 줬어요. 달려가는 대신, 코로 톡 밀어 돌려줬어요.');await say('봄에는 그렇게 안 놓으려고 버티더니, 이제는 순순히 내어 줘요.');
  G.berries+=4;await fade();G.scene=F;F.camTo=null;F.mode='walk';pet.st='follow';show('hud');hud();SND.music('home');await unfade()}

/* 놀이 9. 연날리기 */
const KT={ownParts:1,
  init(){const nm=N(),ph=(J(nm,'아/야')+'사랑해').split('');Object.assign(this,{x:G.PW*.4,y:G.PH*.4,vx:0,vy:0,ph,got:[],it:[],crow:[],on:0,next:G.t+1,cn:G.t+6,hurt:0,spin:0,trail:[]})},
  press(sx,sy){this.tg=[sx/U,sy/U]},drag(sx,sy){this.tg=[sx/U,sy/U]},release(){this.tg=null},
  update(dt){const w=G.PW,top=40,bot=G.gy-34;this.hurt-=dt;if(this.tg&&this.hurt<.8){this.vx+=(this.tg[0]-this.x)*5.2*dt*3;this.vy+=(this.tg[1]-this.y)*5.2*dt*3}else{this.vy+=26*dt;this.vx-=10*dt}
    if(IN.l)this.vx-=300*dt;if(IN.r)this.vx+=300*dt;if(IN.down)this.vy+=300*dt;if(IN.up)this.vy-=300*dt;this.vx+=Math.sin(G.t*1.1)*18*dt;this.vx*=Math.exp(-dt*3.2);this.vy*=Math.exp(-dt*3.2);this.x=clamp(this.x+this.vx*dt,16,w-16);this.y=clamp(this.y+this.vy*dt,top,bot);
    if(this.on){const nx=this.ph[this.got.length];if(nx&&!this.it.some(i=>i.c===nx&&i.ok)&&G.t>this.next){this.it.push({c:nx,ok:1,x:w+12,y:rand(top+12,bot-14),v:rand(34,46),p:rand(6)})}
      if(G.t>this.cn){this.cn=G.t+rand(2.6,4.4)-Math.min(1,this.got.length*.12);this.crow.push({x:w+20,y:clamp(this.y+rand(-30,30),top,bot),v:rand(62,88),p:rand(6)});SND.play('bat')}}
    for(const i of this.it){i.x-=i.v*dt;i.yy=i.y+Math.sin(G.t*2+i.p)*7;if(!i.done&&Math.hypot(i.x-this.x,i.yy-this.y)<17){i.done=1;this.got.push(i.c);this.next=G.t+.7;SND.note(TUNE[this.got.length%13]);SND.play('pick');burst(i.x*U,i.yy*U,10,{col:['#ffe36b','#ffffff'],v:150})}}this.it=this.it.filter(i=>!i.done&&i.x>-14);
    for(const c of this.crow){c.x-=c.v*dt;c.yy=c.y+Math.sin(G.t*3+c.p)*6;if(this.hurt<0&&Math.hypot(c.x-this.x,c.yy-this.y)<15){this.hurt=1.3;this.vy+=120;SND.play('no');G.shake=6;if(this.got.length){const l=this.got.pop();this.next=G.t+.6;note(`까마귀랑 부딪혀서 ‘${l}’ 자를 놓쳤어요. 다시 올 거예요!`,2)}}}this.crow=this.crow.filter(c=>c.x>-24)},
  draw(){const w=G.PW,gy=G.gy,A=season('autumn'),m=G.t*9;cx.drawImage(skyOf('autumn'),0,0);for(let i=0;i<4;i++){const x=((i*97-m*(1+i*.3))%(w+80)+w+80)%(w+80)-40;for(let q=0;q<3;q++)disc('#fff6e6',x+q*9,60+i*31-(q&1)*4,7-(q&1))}tile(A.far,m*.5,gy-108);tile(A.mid,60,gy-150);spr(A.bush[0],w*.55,gy+6);spr(A.bush[1],w*.72,gy+6);spr(A.bush[2],w*.9,gy+6);tile(A.ground,60,gy-4);if(gy+236<G.PH)box('#38222e',0,gy+236,w,G.PH);
    const kx=w*.2|0;spr(kidSpr('up',0,'happy'),kx,gy+13);spr(petSpr('sit',0,this.got.length>3?'happy':'tired',[-1,0,1,0][G.t*3&3]),kx+32,gy+16);
    const x0=kx+15,y0=gy-39,x1=this.x,y1=this.y+9;for(let i=0;i<=60;i++){const t=i/60;box('#fffbe8',lerp(x0,x1,t),lerp(y0,y1,t)+Math.sin(t*Math.PI)*14,1,1)}
    const k=cached('kite',()=>{const p=new Px(34,40,17,18);p.poly([[0,-15],[11,-2],[0,14],[-11,-2]],RED,{dk:0,lt:0});p.poly([[0,-15],[11,-2],[0,-2]],[null,'#ffd04d','#ffd04d','#ffd04d'],{line:false,dk:0,lt:0});p.poly([[0,-2],[-11,-2],[0,14]],[null,'#35b0a0','#35b0a0','#35b0a0'],{line:false,dk:0,lt:0});return p.ink().done()}),st=((Math.round((this.hurt>.5?G.t*3:clamp(this.vx*.006,-.6,.6))/TAU*40)%40)+40)%40;
    for(let i=1;i<9;i++)box(i&1?'#e5484d':'#ffd04d',this.x-this.vx*.012*i+Math.sin(G.t*6+i*.8)*3,this.y+13+i*4,3,2);spr(turned('kite',k,st),this.x,this.y);
    for(const i of this.it){disc(LINE,i.x,i.yy,11);disc('#fffbe8',i.x,i.yy,10);disc('#ffe9a0',i.x,i.yy+1,8);spr(txt(i.c,'#a8343c',null),i.x,i.yy)}
    for(const c of this.crow)spr(cached('crow'+(G.t*7&1),()=>{const p=new Px(34,24,17,12),f=G.t*7&1,q=['#15131f','#2f2c40','#474459','#66637a'];p.ell(0,0,7,4.4,q,{dk:1,lt:1});p.poly([[-2,-1],[4,f?-10:7],[8,-1]],q,{dk:0,lt:0});p.poly([[6,-1],[12,-3],[12,2]],q,{dk:0,lt:0});p.poly([[-7,-1],[-12,1],[-7,2]],['#7a4a14','#e0962c','#ffc04d','#ffc04d'],{dk:0,lt:0});p.set(-4,-1,'#ffffff');return p.ink('#15131f').done()}),c.x,c.yy);
    drawParts(v=>Math.round(v/U),v=>Math.round(v/U));
    const n=this.ph.length,X0=(w-n*15)>>1;for(let i=0;i<n;i++){const x=X0+i*15,on=i<this.got.length;box(LINE,x,22,14,16);box(on?'#ffe36b':'#fffbe8',x+1,23,12,14);if(on)spr(txt(this.ph[i],'#a8343c',null),x+7,30);else if(i===this.got.length)spr(txt(this.ph[i],'#cbb890',null),x+7,30)}}};
async function kiteGame(){
  bare();buttons();KT.init();G.scene=KT;G.parts=[];SND.music('kite');await unfade();await say('언덕 꼭대기는 바람이 좋아요. 하늘에 하고 싶은 말을 써 볼까요?');await say('화면을 누른 채 움직여 연을 조종해요. 글자는 받고, 까마귀는 피해요!');KT.on=1;hint('누른 채 움직이면 연이 따라와요');await until(()=>KT.got.length>1);hint('');
  await until(()=>KT.got.length>=KT.ph.length);KT.on=0;KT.crow=[];SND.play('big');for(let i=0;i<4;i++)hearts(rand(.2,.8)*G.VW,G.VH*.4,4);photo('하늘에 쓴 말',G.PW/2*U,G.PH*.36*U,G.VW,true);await wait(.6);await say(`「${J(N(),'아/야')}, 사랑해.」 바람이 온 언덕에 읽어 줬어요.`);await say(isDog()?'멍. (나도 읽을 수 있어. 그 말은.)':'야옹. (…나도 그래.)',N())}

/* 놀이 10. 다리 놓기 */
const BR={ownParts:1,
  set(w,n,ps){this.w=w;this.n=n;this.ps=ps.map((v,i)=>({v,i,on:0}));this.used=[];this.on=1;this.cell=Math.min(13,(G.PW-120)/12|0);this.pw=0;this.bad=0},
  sum(){return this.used.reduce((a,p)=>a+p.v,0)},
  press(sx,sy){if(!this.on)return;const x=sx/U,y=sy/U,W=38,X0=(G.PW-this.ps.length*W)>>1,Y0=G.PH-34;if(y>Y0-10&&x>X0&&x<X0+this.ps.length*W){const p=this.ps[(x-X0)/W|0];if(p.on){p.on=0;this.used=this.used.filter(q=>q!==p);SND.play('pop');return}if(this.used.length>=this.n){note(`판자는 ${this.n}장까지만 놓을 수 있어요.`,1.8);SND.play('no');return}if(this.sum()+p.v>this.w){note(`${this.sum()+p.v}칸은 너무 길어요. 개울은 ${this.w}칸!`,1.8);SND.play('no');return}p.on=1;this.used.push(p);SND.play('land');G.shake=3;if(this.used.length===this.n&&this.sum()<this.w)note(`${this.w-this.sum()}칸 모자라요. 판자를 눌러 빼고 바꿔 봐요.`,2.2)}},
  draw(){const w=G.PW,gy=G.gy,A=season('autumn'),c=this.cell,gw=this.w*c,L=(w-gw)>>1,R=L+gw;this.L=L;this.R=R;cx.drawImage(skyOf('autumn'),0,0);tile(A.far,140,gy-108);tile(A.mid,20,gy-158);spr(A.tree[2],L-70,gy+4);spr(A.tree[3],R+74,gy+4);spr(A.bush[0],R+22,gy+6);tile(A.ground,60,gy-4);if(gy+236<G.PH)box('#38222e',0,gy+236,w,G.PH);
    box('#38222e',L-2,gy+8,gw+4,40);box('#2f7fa8',L,gy+18,gw,30);box('#4cb4dc',L,gy+18,gw,10);for(let i=0;i<gw;i++)box('#c8f2fb',L+i,gy+17+Math.round(Math.sin(i*.2+G.t*3)),1,1);for(let i=0;i<7;i++)box('#a5e2f5',L+((i*31+G.t*14)%gw),gy+22+(i*5%18),5,1);
    for(let i=0;i<=this.w;i++)box('#fffbe8',L+i*c,gy+12,1,3);let x=L;for(const p of this.used){box(LINE,x,gy+7,p.v*c,8);box('#c99a72',x+1,gy+8,p.v*c-2,6);box('#e6c49a',x+1,gy+8,p.v*c-2,2);for(let i=1;i<p.v;i++)box('#a4705a',x+i*c,gy+8,1,6);x+=p.v*c}
    if(this.on){spr(txt(`지금 ${this.sum()}칸`,'#a8343c'),w>>1,gy-12)}
    const px=this.px??L-26;spr(kidSpr(this.kp||'stand',G.t*7&3,this.km||'normal'),this.kx??L-52,gy+13);spr(petSpr(this.walk?'walk':this.rest?'sit':'stand',this.walk?G.t*5&3:0,this.pm||'tired',[-1,0,1,0][G.t*3&3]),px,gy+(px>L-6&&px<R+6?11:16));drawParts(v=>Math.round(v/U),v=>Math.round(v/U));
    if(this.on){const W=38,X0=(w-this.ps.length*W)>>1,Y0=G.PH-34;this.ps.forEach((p,i)=>{const x=X0+i*W;box(LINE,x+1,Y0-8,W-3,34);box(p.on?'#b9a888':'#fffbe8',x+2,Y0-7,W-5,32);const n=p.v*5;box(LINE,x+W/2-n/2-1,Y0-2,n+1,8);for(let k=0;k<p.v;k++)box(p.on?'#96846a':'#c99a72',x+W/2-n/2+k*5,Y0-1,4,6);spr(txt(p.v+'칸',LINE,null),x+W/2-1,Y0+16)})}}};
async function bridgeGame(){
  await fade();bare();buttons();BR.pm='tired';BR.km='normal';SND.music('kite');G.parts=[];G.scene=BR;
  const Q=[[7,2,[2,3,4,6,5]],[11,3,[1,2,4,5,6]],[12,4,pick([[1,2,3,4,5],[1,2,3,4,6],[1,2,3,5,6]])]];
  for(let r=0;r<3;r++){const[w,n,ps]=Q[r];BR.px=BR.kx=undefined;BR.walk=BR.rest=0;BR.kp='stand';BR.set(w,n,shuffle([...ps]));await unfade();
    if(!r){await say('딱 맞는 다리를 놓아 주면 건널 수 있어요. 판자를 골라 봐요.')}else note(r===1?'이번 개울은 조금 더 넓어요.':'마지막이에요. 판자 네 장으로 딱 맞게!',2.6);
    hint(`개울 ${w}칸에 판자 ${n}장을 딱 맞게!`);await until(()=>BR.sum()===BR.w&&BR.used.length===BR.n);BR.on=0;hint('');SND.play('big');BR.km='happy';await wait(.7);BR.kp='walk';BR.walk=1;BR.px=BR.L-26;BR.kx=BR.L-52;const go=async(p,k,v=26)=>{let l=G.t;await until(()=>{const d=(G.t-l)*v;l=G.t;BR.px=Math.min(p,BR.px+d);BR.kx=Math.min(k,BR.kx+d*1.5);return BR.px>=p&&BR.kx>=k})};
    if(r===2){const m=(BR.L+BR.R)/2;await go(m,m-34);BR.walk=0;BR.rest=1;BR.kp='stand';BR.km='normal';await say('다리 한가운데서 주저앉았어요. 힘이 많이 드나 봐요.');let k=0;BR.press0=BR.press;BR.press=()=>{};G.scene.act=()=>{k++;SND.play('pop');pop((BR.kx)*U,(G.gy-60)*U,pick(['힘내!','할 수 있어!','천천히 와도 돼!','옆에 있을게!']),'#c8303a',11);hearts(BR.px*U,(G.gy-34)*U,3)};buttons({act:'응원'});hint('응원을 다섯 번 눌러 줘요');await until(()=>k>=5);hint('');buttons();G.scene.act=null;BR.press=BR.press0;BR.rest=0;BR.walk=1;BR.kp='walk';BR.pm='happy';BR.km='happy';SND.play('voice')}
    await go(BR.R+40,BR.R+12);BR.walk=0;BR.kp='stand';hearts(BR.px*U,(G.gy-34)*U,5);await wait(.6);if(r===2){photo('셋째 다리를 건넌 날',BR.px*U,(G.gy-20)*U,400,true);await say('다 건넜어요! 우리 둘 다 세상에서 제일 큰 산을 넘은 기분이었어요.')}await fade()}
  G.scene=F;F.camTo=null;F.mode='walk';kid.x=3080;pet.x=3010;F.limitL=2960;pet.st='follow';F.logs=[]}

/* 놀이 11. 돌봐 주기 (집 안 장면은 겨울에도 쓴다) */
const NEED=[['물','혀를 할짝거려요.',0],['담요','몸을 오들오들 떨어요.',1],['빗','털이 엉켜서 자꾸 긁어요.',2],['약','콜록콜록, 숨소리가 거칠어요.',3],['죽','배에서 꼬르륵 소리가 나요.',4],['공','옛날 생각이 나는지 창밖을 봐요.',5]];
function needArt(){if(IT.need)return;const w='#ffffff',C=['#4a5a8c','#a9bfe0','#e3eefb','#ffffff'],mkp=f=>{const p=new Px(34,30,17,15);f(p);return p.ink().done()};
  IT.need=[mkp(p=>{p.poly([[-12,-2],[12,-2],[9,8],[-9,8]],COLLARS[1],{dk:2,lt:1});p.ell(0,-2,11,3,['#14474f','#4cb4dc','#7dd0ec','#c8f2fb'],{dk:0,lt:1})}),mkp(p=>{p.poly([[-13,-5],[11,-8],[13,5],[-11,9]],COLLARS[3],{dk:2,lt:2});for(let i=-9;i<10;i+=5)for(let j=-5;j<8;j++)if(p.get(i,j))p.set(i,j,COLLARS[3][3])}),mkp(p=>{p.cap(-10,6,0,0,2.2,2.4,BARK,{dk:1,lt:1});p.poly([[-1,-8],[11,-3],[8,4],[-4,0]],STRAW,{dk:1,lt:1});for(let i=0;i<5;i++)p.cap(1+i*2.2,2+i*.8,0+i*2.2,7+i*.8,.6,.5,['#5a3838','#5a3838','#5a3838','#5a3838'],{line:false})}),mkp(p=>{p.poly([[-6,-4],[6,-4],[6,10],[-6,10]],['#7a4318','#cc7f2c','#f7bd4a','#fff0ae'],{dk:2,lt:2});p.poly([[-7,-9],[7,-9],[7,-5],[-7,-5]],C,{dk:1,lt:1});for(let i=-3;i<=3;i++)p.set(i,3,'#e5484d').set(0,3+i,'#e5484d')}),mkp(p=>{p.poly([[-12,-1],[12,-1],[8,9],[-8,9]],RED,{dk:2,lt:1});p.ell(0,-1,11,3.4,['#8a6a4a','#f0dcb0','#fff0cc','#ffffff'],{dk:0,lt:1});for(const q of[-4,2])p.set(q,-8,'#d6d0dc').set(q+1,-9,'#d6d0dc').set(q,-10,'#d6d0dc')}),mkp(p=>{p.ell(0,0,8,8,RED,{dk:2,lt:2});for(let i=-7;i<8;i++)p.set(i,Math.round(Math.sin(i*.4)*2),'#fffbe8')})]}
const roomSpr=(win)=>cached('room'+win+G.PW+'x'+G.PH,()=>{const w=G.PW,h=G.PH,[c,x]=mk(w,h),f=(a,X0,Y0,W,H)=>{x.fillStyle=a;x.fillRect(X0|0,Y0|0,W|0,H|0)},fl=Math.round(h*.7);f('#e6c79c',0,0,w,fl);for(let i=0;i<w;i+=16)f('#dcb988',i,0,2,fl);f('#8f6040',0,fl-9,w,9);f('#b07a54',0,fl-9,w,2);f('#a4705a',0,fl,w,h);for(let j=fl;j<h;j+=9){f('#8f5c48',0,j,w,1);for(let i=(j/9&1)*22;i<w;i+=44)f('#8f5c48',i,j,1,9)}
  const WX=Math.round(w*.5-44),WY=Math.max(26,fl-150),sk=win==='winter'?['#26305e','#3a4a80','#5a6ca0']:['#e8a060','#f5c480','#ffe2a8'];f(LINE,WX-5,WY-5,98,72);f('#8f6040',WX-4,WY-4,96,70);for(let j=0;j<62;j++)f(sk[Math.min(2,(j/21+bayer(j,1)*.4)|0)],WX,WY+j,88,1);if(win==='winter'){f('#e2eef8',WX,WY+50,88,12);f('#ffffff',WX,WY+50,88,2)}else{x.drawImage(season('autumn').tree[0],20,0,88,62,WX,WY,88,62)}f('#8f6040',WX+42,WY,4,62);f('#8f6040',WX,WY+29,88,4);for(const s of[0,1]){f('#b5303a',s?WX+80:WX-14,WY-8,22,80);f('#e5484d',s?WX+82:WX-12,WY-8,5,80);f('#e5484d',s?WX+92:WX-3,WY-8,5,80)}f('#5a3838',WX-20,WY-11,128,4);
  for(const[px,s]of[[.14,0],[.86,1]])if(w>280){const X0=w*px-15|0,Y0=WY+8;f(LINE,X0-1,Y0-1,32,26);f('#fffbe8',X0,Y0,30,24);f(s?'#4aa3d8':'#8cc78a',X0+3,Y0+3,24,18);f(s?'#ffd04d':'#dd7597',X0+(s?16:8),Y0+7,7,7)}
  x.fillStyle='#c84f42';for(let j=-15;j<=15;j++){const q=Math.sqrt(1-(j/15.5)**2)*w*.36;x.fillStyle=Math.abs(j)>12?'#a83a34':Math.abs(j)>9?'#ffd9a0':'#c84f42';x.fillRect(w/2-q|0,fl+30+j,q*2|0,1)}return c});
const HM={ownParts:1,win:'autumn',
  init(win){needArt();Object.assign(this,{walk:0,down:0,mv:0,sx:0,win,face:'tired',need:null,g:null,offer:null,on:0,ord:[0,1,2,3,4,5],love:0,blank:0,hold:0,held:0,ft:0,breath:2.2,kid:'normal'})},
  at(){return[G.PW>>1,Math.round(G.PH*.7)-(G.PH<300?30:22)]},
  press(sx,sy){const x=sx/U,y=sy/U,[a,b]=this.at();if(this.g){Object.assign(this.g,{on:1,fx:x,fy:y});return}if(this.on){const W=36,X0=(G.PW-6*W)>>1,Y0=G.PH-46;if(y>Y0-6&&x>X0&&x<X0+6*W){this.pick=this.ord[(x-X0)/W|0];return}}if(Math.hypot(x-a,y-b)<60)this.held=1},release(){this.held=0;if(this.g)this.g.on=0},drag(sx,sy,dx,dy){const[a,b]=this.at();if(this.g){this.g.fx=sx/U;this.g.fy=sy/U;this.g.m=(this.g.m||0)+Math.hypot(dx,dy)/U;return}if(!this.on&&Math.hypot(sx/U-a,sy/U-b)<64)this.held=1},
  update(dt){this.ft-=dt;if(this.g)this.stepCare(dt);if(this.held&&!this.on){this.hold+=dt;if(Math.random()<dt*3){const[a,b]=this.at();hearts((a+rand(-24,24))*U,(b-36)*U,1)}if(G.t>(this.pT||0)){this.pT=G.t+.9;SND.play('purr')}}if(this.win==='winter'&&Math.random()<dt*9)part({x:(G.PW/2+rand(-42,42))*U,y:(Math.max(26,Math.round(G.PH*.7)-150)+2)*U,vx:-8,vy:44,life:3.2,s:3,col:'#ffffff'})},
  draw(){const w=G.PW,[a,b]=this.at();cx.drawImage(roomSpr(this.win),0,0);drawParts(v=>Math.round(v/U),v=>Math.round(v/U));
    const q=cached('bed'+this.win,()=>{const p=new Px(170,80,85,30);p.ell(0,14,74,24,['#5a3838','#8f6040','#b8875a','#dcb27a'],{dk:4,lt:2});p.ell(0,9,62,17,['#5a3838','#d6b58a','#f2dcb4','#fff0d4'],{dk:2,lt:0});return p.ink().done()});spr(q,a,b+34);
    const br=Math.sin(G.t*this.breath)>0?0:1,fm=this.ft>0?this.face2||'happy':this.held&&!this.on?'closed':this.face;
    if(this.walk){const X0=a+this.sx;spr(frontSpr(fm),X0,b-6+(this.mv?(G.t*6&1):br));spr(bigShoe(),X0+(this.down?44:4),b+(this.down?84:22));if(this.toy)spr(IT.need[5],a+92,b+54);return}
    cx.save();cx.beginPath();cx.rect(0,0,w,b+60);cx.clip();spr(frontSpr(fm,{bath:1}),a,b+br);cx.restore();
    if(!this.blank)spr(cached('bedF',()=>{const p=new Px(170,80,85,30);p.part((x,y)=>y>8&&(x/74)**2+((y-14)/24)**2<1&&(x/62)**2+((y-6)/17)**2>=1,['#5a3838','#8f6040','#b8875a','#dcb27a'],{dk:4,lt:2});return p.ink().done()}),a,b+34);
    const bl=cached('blk',()=>{const p=new Px(170,90,85,20),V=COLLARS[3];p.part((x,y)=>y>=-2&&Math.abs(x)<66-Math.max(0,y-30)*.7&&y<44&&y>=-2+Math.abs(x)*.12,V,{dk:4,lt:3});for(let y=6;y<44;y+=12)for(let x=-64;x<64;x++)if(p.get(x,y)&&p.get(x,y)!==V[0])p.set(x,y,V[3]);for(let x=-54;x<64;x+=18)for(let y=0;y<44;y++)if(p.get(x,y)&&p.get(x,y)!==V[0])p.set(x,y,V[3]);return p.ink().done()});if(this.blank)spr(bl,a,b+52);else if(this.g?.k===1)spr(bl,a,this.g.y);
    if(!this.blank){const f=furNow();for(const d of[-1,1])spr(cached('paw2'+look()+d,()=>{const p=new Px(34,24,17,12);p.ell(0,0,12,7,PET.mark===3?[f[0],shadeHex(f[4],-.12),f[4],f[4]]:f,{dk:2,lt:1});for(const t of[-4,1])p.set(t,4,f[0]).set(t,5,f[0]);return p.ink().done()}),a+d*24,b+54)}
if(this.toy&&this.g?.k!==5)spr(IT.need[5],a+92,b+54);if(this.offer){spr(handSpr(),this.offer.hx+15,this.offer.hy+8);spr(IT.berry,this.offer.x,this.offer.y)}if(this.g)this.drawCare();
    if(this.on){const W=36,X0=(w-6*W)>>1,Y0=G.PH-46;this.ord.forEach((k,i)=>{const x=X0+i*W;box(LINE,x+1,Y0-4,W-3,45);box('#fffbe8',x+2,Y0-3,W-5,43);box('#dccba4',x+2,Y0+37,W-5,3);spr(IT.need[k],x+W/2,Y0+9);spr(txt(NEED[k][0],LINE,null),x+W/2,Y0+29)});bar((w>>1)-45,Y0-20,90,this.love,'#ff8fae','#ffd3dc');spr(IT.heart,(w>>1)-54,Y0-17)}}};
/* 고른 다음에는 손으로 직접 해 준다 */
const handSpr=()=>cached('hand',()=>{const K=['#a8604a','#eab08c','#ffd6b4','#ffe8d0'],p=new Px(60,50,30,24);p.ell(6,-2,10,8.5,K,{dk:2,lt:2});for(const i of[0,1,2])p.cap(0,-5+i*5,-10+i,-1+i*5.4,2.8,2.5,K,{dk:0,lt:1});return p.ink().done()});
const CARE=['그릇을 입가로 가져가 줘요','담요를 끌어 올려 덮어 줘요','빗으로 살살 여러 번 빗어 줘요','숟가락을 천천히 입가로 가져가요','뜨거워요! 꾹 눌러 호호 불어 줘요','공을 살살 굴려 줘요'];
HM.stepCare=function(dt){const g=this.g,[a,b]=this.at();if(g.end)return;g.idle=g.on?0:g.idle+dt;
  if(g.k===1){if(g.on)g.y=clamp(Math.min(g.y,lerp(g.y,g.fy,1-Math.exp(-dt*14))),g.ty,g.sy);g.n=clamp((g.sy-g.y)/(g.sy-g.ty),0,1);if(g.y<=g.ty+2){g.n=1;g.y=g.ty}if(g.on&&Math.random()<dt*7)SND.play('rub');return}
  const hold=g.k===4&&g.blow<1;
  if(g.back){g.bt+=dt*1.1;const u=ease(Math.min(1,g.bt));g.x=lerp(g.bx,g.sx,u);g.y=lerp(g.by,g.sy,u);if(g.bt>=1)g.n=1;return}
  if(g.on&&!hold){const q=1-Math.exp(-dt*16);g.x=lerp(g.x,g.fx,q);g.y=lerp(g.y,g.fy,q)}else if(!g.on){const q=1-Math.exp(-dt*4);g.x=lerp(g.x,g.sx,q);g.y=lerp(g.y,g.sy,q)}
  const near=Math.hypot(g.x-g.tx,g.y-g.ty)<(g.k===5?30:25),tick=(s,f)=>{if(G.t>(g.s||0)){g.s=G.t+s;f()}};
  if(g.k===2){if(g.on&&Math.abs(g.x-a)<66&&Math.abs(g.y-b)<74){g.n=Math.min(1,g.n+(g.m||0)/330);if(g.m>1)tick(.16,()=>{SND.play('rub');part({x:g.x*U+rand(-10,10),y:g.y*U,vx:rand(-50,50),vy:-rand(20,70),g:90,life:1,s:4,col:FURS[PET.fur][1][3]})});if(g.n>.4){this.face2='closed';this.ft=.3}}g.m=0;return}
  if(hold){if(g.on){g.blow+=dt/1.4;tick(.62,()=>SND.play('blow'));if(g.blow>=1){SND.play('pick');hint('딱 좋아요. 이제 입가로 가져가 줘요')}}return}
  if(g.k===5){if(near&&g.on){g.back=1;g.bt=0;g.bx=g.x;g.by=g.y;SND.play('pop');this.face2='happy';this.ft=2;note('코로 톡. 다시 나한테 밀어 줬어요.',2)}return}
  if(!near)return;
  if(g.k===3&&!g.no){g.no=1;g.wait=G.t+1;g.tx=a-30;SND.play('no');this.face2='grumpy';this.ft=1;pop(a*U,(b-46)*U,'도리도리','#7a4a14',11);hint('고개를 돌렸어요. 천천히 따라가 줘요');return}
  if(g.wait&&G.t<g.wait)return;
  g.n=Math.min(1,g.n+dt/(g.k===3?.7:1.3));this.face2='closed';this.ft=.3;tick(.32,()=>{SND.play(g.k?'munch':'bub');pop((a+rand(-26,26))*U,(b-34)*U,g.k===0?'할짝':g.k===3?'꿀꺽':'냠','#7a4a14',11)})};
HM.drawCare=function(){const g=this.g;if(g.end)return;const d=Math.hypot(g.tx-g.x,g.ty-g.y),n=Math.floor(d/9);
  if(g.k!==2&&!(g.k===4&&g.blow<1)&&!g.back&&g.n<.95)for(let i=2;i<n;i++){const u=(i+(G.t*2%1))/n;if(u<1)box('#fffbe8',lerp(g.x,g.tx,u),lerp(g.y,g.ty,u),2,2)}
  if(g.k===1){for(const s of[-1,1])spr(IT.up||(IT.up=grid(`...r...\n..rrr..\n.rrrrr.\nrrrrrrr`,{r:'#e5484d'},1)),(G.PW>>1)+s*34,g.y-12-(G.t*4&1)*2);return}
  if(g.k===2&&!g.on){const x=(G.PW>>1)+Math.sin(G.t*3)*34;box('#fffbe8',x,this.at()[1]+40,3,3)}
  spr(handSpr(),g.x+16,g.y+9);spr(IT.need[g.k],g.x,g.y);
  if(g.k===4&&g.blow<1)for(let i=0;i<4;i++){const u=(G.t*.7+i/4)%1;disc(g.on?'#dfe9f2':'#ffffff',g.x-7+i*4+Math.sin(u*7+i)*2+(g.on?-u*16:0),g.y-10-u*24*(1-g.blow*.7),Math.max(1,3-u*3*(.4+g.blow)))}
  const p=g.k===4&&g.blow<1?g.blow:g.n;if(p>.02&&p<1&&g.k!==5)bar((G.PW>>1)-45,G.PH-18,90,p,'#8fd07a','#d6f0b0')};
async function handCare(k){const[a,b]=HM.at(),x=a+Math.min(94,(G.PW>>1)-34),y=Math.min(b+62,G.PH-22),g=HM.g={k,n:0,on:0,idle:0,blow:0,x,y,sx:x,sy:y,tx:a+(k===3?6:10),ty:b+24};
  if(k===1){g.x=g.sx=g.tx=a;g.y=g.sy=Math.min(b+112,G.PH-14);g.ty=b+52}if(k===5){g.tx=a;g.ty=b+52}
  hint(CARE[k]);await until(()=>g.n>=1);g.end=1;hint('');if(k===1)HM.blank=1;if(k===5)HM.toy=1;HM.g=null}
async function careGame(){
  G.scene=HM;HM.init('autumn');G.parts=[];bare();buttons();SND.music('home');await unfade(.8);await say(`그날부터 나는 ${N()}의 간호사가 됐어요.`);await say('무엇이 필요한지 잘 살펴보고, 알맞은 걸 골라 손으로 직접 챙겨 줘요. 서두르지 않아도 괜찮아요.');
  const seq=[...shuffle([0,1,2,3,4,5]),...shuffle([0,2,3,4]).slice(0,2)];for(let i=0;i<seq.length;i++){const k=seq[i],t=NEED[k][1];HM.face=k===3?'grumpy':'tired';HM.ord=shuffle([0,1,2,3,4,5]);$('note').textContent=t;$('note').classList.add('on');noteT=0;if(k===3)SND.play('cough');else if(k!==5)SND.play('whine');HM.on=1;
    for(;;){HM.pick=null;await until(()=>HM.pick!==null);if(HM.pick===k)break;SND.play('no');HM.face2='grumpy';HM.ft=.6;pop(G.PW/2*U,(HM.at()[1]-46)*U,'도리도리','#7a4a14',11);await wait(.7)}
    HM.on=0;SND.play('pick');$('note').classList.remove('on');await handCare(k);HM.love=(i+1)/seq.length;HM.face2='happy';HM.ft=1.3;SND.play('yay');const[a,b]=HM.at();hearts(a*U,(b-40)*U,6);if(i===4)photo('내가 돌봐 줄 차례',a*U,b*U,420,true);await wait(1.4)}
  hint(`${J(N(),'을/를')} 꾹 눌러 쓰다듬어요`);HM.hold=0;await until(()=>HM.hold>3);hint('');HM.held=0;HM.face='closed';await say(`${J(N(),'은/는')} 내 손에 턱을 괴고 잠이 들었어요.`);await say('어릴 때 나를 지켜 주던 녀석을, 이제는 내가 지켜요.')}
const bigShoe=()=>cached('bigshoe',()=>{const p=new Px(60,40,30,20);p.poly([[-22,8],[-22,-14],[-10,-14],[-4,-6],[8,-1],[21,3],[24,9]],RED,{dk:3,lt:2});p.poly([[-24,8],[25,8],[24,14],[-23,14]],['#8a7f96','#d6d0dc','#ffffff','#ffffff'],{dk:1,lt:1});for(const[x,y]of[[-6,-8],[-1,-4],[5,-1]])for(let i=0;i<7;i++)p.set(x-i,y+i*.7,'#ffffff');return p.ink().done()});
