/* ───────── 10. 여름 바다 ───────── */
const mark=i=>{G.ci=i;save(i);cls?.mark?.(i)};
async function seasonCard(t,s){$('ssT').textContent=t;$('ssS').textContent=s;show('season');show('hud',false);buttons();await wait(2.6);show('season',false)}
/* 여름 이야기. part: 0 바닷가, 1 파도 타기, 2 구조, 3 별밤 */
async function summer(part=0){
  PET.old=0;PET.grow=1.2;pet.gone=0;G.parts=[];
  if(part<1){
    mark(6);await fade(.3);await seasonCard('여름','바다');G.scene=F;F.build('summer');F.reset(-40);F.limitL=-200;show('hud');hud();SND.music('sea');buttons();await unfade();
    await say('여름이 왔어요. 우리는 언덕에서 봤던 바로 그 바다에 도착했어요.');kid.mood='wow';
    await say(`그런데 ${N()}… 언제 이렇게 컸어요?`);await say(isDog()?'멍!!! (목소리도 커졌다)':'냐아아옹. (당당)',N());kid.mood='normal';
    await say(`봄에는 내가 ${J(N(),'을/를')} 안아 줬는데, 이제는 ${J(N(),'이/가')} 나를 태워 줄 수 있어요.`);
    hint('조개를 주우며 걸어요');await walkTo(900);hint('');await fishGame();
    note('남은 물고기는 간식 주머니에 챙겼어요.',3);await say('배가 부르니 바다가 더 파랗게 보여요. 이제 헤엄치러 갈까요?');await walkTo(1840)}
  if(part<2){mark(7);if(part===1){season('summer');await fade(.2)}else{pet.mood='happy';await say(isDog()?'멍! (타! 얼른 타!)':'야옹. (꽉 잡아. 떨어져도 난 몰라.)',N());await fade()}await swimGame()}
  if(part<3){mark(8);if(part===2)season('summer');await rescue();await fade(.8)}
  mark(9);await starNight();await fade(1);await stampCard('여름');return autumn(0)}

/* 놀이 5. 물고기 낚아채기 */
const FI={ownParts:1,obs:[],p:null,score:0,left:0,
  init(){Object.assign(this,{obs:[],score:0,left:42,next:G.t+.8,combo:0,face:'normal',ft:0,jump:null,on:0,n:0})},
  home(){return[G.PW>>1,G.gy+4]},
  press(sx,sy){if(!this.on)return;const x=sx/U,y=sy/U,o=this.obs.filter(o=>!o.got).map(o=>[Math.hypot(o.x-x,o.y-y),o]).sort((a,b)=>a[0]-b[0])[0];SND.play('swish');if(o&&o[0]<25)this.jump={t:0,o:o[1],x:o[1].x,y:o[1].y};else{this.jump={t:0,x,y:Math.min(y,G.gy+6)};this.combo=0}},
  update(dt){this.ft-=dt;if(this.ft<0)this.face='normal';if(!this.on)return;this.left-=dt;
    if(G.t>this.next&&this.left>1.6){this.next=G.t+Math.max(.42,.95-this.n*.011)*rand(.7,1.2);this.n++;const q=Math.random(),k=q<.6?0:q<.72?1:q<.8?2:q<.88?'melon':q<.95?'boot':'puffer';const x=rand(24,G.PW-24);this.obs.push({k,x,x0:x,dx:rand(-22,22),t:0,T:rand(1.5,2)-Math.min(.4,this.n*.008),h:rand(62,Math.min(130,G.gy-34))});SND.play('bub')}
    for(const o of this.obs){o.t+=dt;const u=o.t/o.T;o.x=o.x0+o.dx*u;o.y=G.gy+14-Math.sin(u*Math.PI)*o.h;o.v=Math.cos(u*Math.PI);if(o.t<.05&&!o.s){o.s=1;burst(o.x*U,(G.gy+4)*U,7,{col:['#ffffff','#a5def2'],v:170,up:120})}}
    this.obs=this.obs.filter(o=>!o.got&&o.t<o.T);
    const j=this.jump;if(j){j.t+=dt;if(j.t>.11&&!j.hit){j.hit=1;const o=j.o;if(o&&!o.got&&o.t<o.T){o.got=1;const X=o.x*U,Y0=o.y*U,P=(s,c)=>pop(X,Y0-20,s,c,11);
        if(typeof o.k==='number'){this.combo++;const v=[1,3,5][o.k]+(this.combo>4?1:0);this.score+=v;P('+'+v,'#1f6a72');SND.play(o.k?'yay':'pick');this.face='happy';burst(X,Y0,8,{col:['#ffffff','#a5def2','#ffe36b'],v:200})}
        else if(o.k==='melon'){this.score+=2;P('수박이다! +2','#1f5a3a');SND.play('pick');this.face='happy'}
        else if(o.k==='boot'){this.combo=0;P('장화…?','#5a3838');SND.play('no');this.face='grumpy'}
        else{this.combo=0;this.score=Math.max(0,this.score-2);P('뾰족해! -2','#c8303a');SND.play('no');this.face='wow';G.shake=6}this.ft=.8;$('hB').textContent=this.score}}
      if(j.t>.34)this.jump=null}},
  draw(){const gy=G.gy,w=G.PW,[hx,hy]=this.home(),A=season('summer');cx.drawImage(skyOf('summer'),0,0);tile(A.far,60,gy-92);sea(gy-34,G.PH);
    spr(A.tree[1],18,gy+38);spr(A.tree[0],w-12,gy+38);
    for(const o of this.obs){if(o.got)continue;if(typeof o.k==='number'){const st=(Math.round((o.v>0?.25:-.25)*40)+40)%40;spr(turned('fish'+o.k+(G.t*8&1),IT.fish[o.k][G.t*8&1],o.v>0?10:30),o.x,o.y)}else spr(IT[o.k],o.x,o.y)}
    for(let i=0;i<w;i++){const q=Math.round(Math.sin(i*.11+G.t*2)*2);box('#35a4d8',i,gy+12+q,1,16);box('#e6fbff',i,gy+12+q,1,1)}
    // 나루터
    const D=['#5a3838','#a4705a','#c99a72','#e6c49a'];box(LINE,hx-58,gy+17,116,9);box(D[2],hx-57,gy+18,114,6);box(D[3],hx-57,gy+18,114,1);for(let i=-57;i<57;i+=13)box(D[0],hx+i,gy+18,1,6);for(const x of[-50,-8,36]){box(LINE,hx+x-1,gy+25,8,G.PH);box(D[1],hx+x,gy+25,6,G.PH)}
    spr(kidSpr(this.face==='happy'?'up':'stand',0,this.face==='happy'?'happy':'normal'),hx-38,gy+18);
    const j=this.jump;let x=hx+18,y=gy+18,pose='sit',f=0,fl=0;if(j){const u=j.t<.11?j.t/.11:Math.max(0,1-(j.t-.11)/.23);x=lerp(hx+18,j.x,u);y=lerp(gy+18,j.y+14,u);pose='air';fl=j.x<hx+18}spr(petSpr(pose,f,this.face,[-1,0,1,0][G.t*10&3],2),x,y,fl);
    if(j?.hit&&j.o?.got)spr(typeof j.o.k==='number'?IT.fish[j.o.k][0]:IT[j.o.k],x+(fl?-16:16),y-22);
    drawParts(v=>Math.round(v/U),v=>Math.round(v/U));
    if(this.on||this.left<41){const W=Math.min(120,w*.45)|0,X0=(w-W)>>1,Y0=G.PH-14;bar(X0,Y0,W,this.left/42,'#ffd04d','#fff0a0')}}};
const bar=(x,y,W,n,c,h)=>{box(LINE,x-1,y-2,W+2,11);box(LINE,x-2,y-1,W+4,9);box('#fffbe8',x,y,W,7);box(c,x,y,Math.max(0,W*n),7);box(h,x,y+1,Math.max(0,W*n),2)};
async function fishGame(){
  await say('나루터에 앉으니 물고기가 폴짝폴짝 뛰어올라요. 점심거리다!');await fade();buttons();FI.init();G.scene=FI;SND.music('play');$('hS').textContent='';G.keepHud=1;$('hB').textContent=0;$('hI').src=icon('fish');await unfade();
  await say('뛰어오르는 물고기를 눌러요. 장화랑 복어는 조심!');FI.on=1;FI.next=G.t+.3;hint('뛰어오르는 물고기를 눌러요');await wait(6);hint('');
  await until(()=>FI.left<=0);FI.on=0;FI.obs=[];FI.face='happy';FI.ft=9;SND.play('big');await wait(.6);
  await say(FI.score>=45?`${FI.score}점! 갈매기들이 구경하다가 박수를 쳤어요.`:FI.score>=22?`${FI.score}점! 둘이 배부르게 먹고도 남았어요.`:`${FI.score}점. 물고기는 조금이지만, 같이 먹으니 맛있어요.`);
  photo('바닷가 점심시간',(G.PW/2)*U,(G.gy-12)*U,430,true);G.keepHud=0;earn('m1',FI.score>=45);G.snack.fish+=clamp(Math.round(FI.score/6),3,9);await wait(.5);await fade();G.scene=F;hud();F.camTo=null;SND.music('sea');await unfade()}

/* 놀이 6. 파도 타기: 누르면 잠수, 떼면 솟아오르기 */
const SW={ownParts:0,
  surf(x){return Math.sin(x*.0062+G.t*1.3)*13*this.amp+Math.sin(x*.0141+G.t*.7)*8*this.amp},
  init(){this.amp=1;const o=[];let x=1000,i=0;const add=(k,X0,y,e)=>o.push({k,x:X0,y,...e});
    const pats=[X0=>{for(let j=0;j<8;j++)add('star',X0+j*52,-40-Math.sin(j/7*Math.PI)*170)},X0=>{for(let j=0;j<8;j++)add('shell',X0+j*52,50+Math.sin(j/7*Math.PI)*170)},X0=>{add('jelly',X0+90,150);for(let j=0;j<5;j++)add('star',X0+j*46,-50-Math.sin(j/4*Math.PI)*90)},X0=>{add('barrel',X0+80,0);for(let j=0;j<6;j++)add('shell',X0-60+j*56,60+Math.sin(j/5*Math.PI)*110)},X0=>{for(let j=0;j<12;j++)add(j<6?'shell':'star',X0+j*50,Math.sin(j/11*TAU)*150*1.05)},X0=>{add('jelly',X0+40,90);add('jelly',X0+210,210);for(let j=0;j<5;j++)add('shell',X0+90+j*30,270-j*36)},X0=>{add('whale',X0+160,6);for(let j=0;j<9;j++)add('star',X0+150+j*40,-190-Math.sin(j/8*Math.PI)*170)}];
    const ord=[0,1,0,2,3,6,4,1,3,5,2,6,4,3,5,0,2,6,5,4,3,1,6,4,2,5,0,3,6,4];for(const p of ord){pats[p](x);x+=[620,640,520,520,860,560,860][p]}
    this.end=x+300;Object.assign(this,{o,x:0,y:10,vx:300,vy:0,got:0,hurt:0,hits:0,inn:1,hold:0,go:0,rot:0,ph:0,mood:'happy',best:0,mode:'swim'})},
  press(){this.hold=1},release(){this.hold=0},drag(){},act(){this.hold=1},actEnd(){this.hold=0},keyAct(){IN.hold=1;this.hold=1},
  update(dt){if(this.mode==='rescue')return this.upR(dt);
    this.hurt-=dt;this.ph+=dt*9;if(Math.random()<dt*1.5)part({k:'bubble',x:this.x+rand(-100,900),y:rand(80,330),vy:-rand(30,60),life:3,s:rand(5,9)});
    if(this.go){const hold=this.hold||IN.down,sy=this.surf(this.x),inn=this.y>sy+4;
      if(inn){this.vy+=(hold?1500:-1750)*dt;this.vy*=Math.exp(-dt*1.7);if(this.y>315){this.y=315;this.vy=Math.min(0,this.vy)}}else this.vy+=(hold?2100:1150)*dt;
      if(this.inn&&!inn&&this.vy<-260){SND.play('splash');burst(this.x,sy,14,{col:['#ffffff','#a5def2'],v:260,up:160});this.apex=0}if(!this.inn&&inn){SND.play('splash');burst(this.x,sy,18,{col:['#ffffff','#a5def2'],v:300,up:200});if(this.vy>430){this.vx+=70;if(this.apex<-190)pop(this.x,-150,'시원하다!','#1f6a72',11)}}
      if(!inn)this.apex=Math.min(this.apex||0,this.y);this.inn=inn;const base=(345+Math.min(90,this.x*.0035))*(G.VW<G.VH?.86:1);this.vx+=(base-this.vx)*dt*.8;this.x+=this.vx*dt;this.y+=this.vy*dt;if(!hold&&inn&&this.y<sy+22&&Math.abs(this.vy)<150)this.vy*=Math.exp(-dt*7);
      this.rot+=(clamp(this.vy/900,-.75,.75)-this.rot)*Math.min(1,dt*10);
      for(const q of this.o){if(q.got||Math.abs(q.x-this.x)>190)continue;const d=Math.hypot(q.x-this.x,(q.y-(this.y-32)));
        if(q.k==='star'||q.k==='shell'){if(d<64){q.got=1;this.got++;SND.play('gem');burst(q.x,q.y,4,{col:['#ffd84d','#ffffff'],v:120});$('hB').textContent=this.got}}
        else if(q.k==='whale'){if(Math.abs(q.x-this.x)<62&&this.y>-90){q.got=1;this.vy=-1010;this.y=Math.min(this.y,-30);this.inn=0;SND.play('scream');SND.play('whoosh');q.sp=G.t;G.shake=6;pop(this.x,-220,'고래 분수!','#1f6a72',11)}}
        else if(this.hurt<0){const yy=q.k==='barrel'?this.surf(q.x)+6:q.y;if(Math.abs(q.x-this.x)<52&&Math.abs(yy-(this.y-20))<(q.k==='barrel'?44:52)){this.hurt=1.4;this.hits++;this.vx*=.6;const n=Math.min(3,this.got);this.got-=n;$('hB').textContent=this.got;SND.play(q.k==='jelly'?'no':'crash');G.shake=9;this.mood='wow';note(q.k==='jelly'?'찌릿! 해파리에 닿아서 털이 쭈뼛 섰어요.':'쿵! 떠내려온 통이에요. 뛰어넘거나 잠수해요.',1.8)}}}
      if(this.hurt<.3)this.mood='happy'}
    G.cam.x=this.x+G.VW*.22;const cy=clamp(this.y*.5,-150,150)+(G.VH>G.VW?40:52);G.cam.y+=(cy-G.cam.y)*Math.min(1,dt*5)},
  upR(dt){const r=this.r;this.amp+=(2.2-this.amp)*dt;r.px+=r.pv*dt;r.pv*=Math.exp(-dt*1.4);if(r.on&&r.px<r.kx-70)r.px-=20*dt;r.kx+=Math.sin(G.t*.7)*9*dt;const c=(r.kx+Math.max(r.px,r.kx-G.VW*.72))/2;G.cam.x+=(c-G.cam.x)*Math.min(1,dt*3);G.cam.y=46;if(Math.random()<dt*4)part({x:G.cam.x+rand(-G.VW/2,G.VW/2+100),y:-G.VH*.6,vx:-90,vy:520,life:1.4,s:3,col:'#a5c8e8'})},
  draw(){const w=G.PW,h=G.PH,R=this.mode==='rescue',c=camX;cx.drawImage(skyOf(R?'winter':'summer'),0,0);const hz=Y(0);tile(season('summer').far,c*.05,hz-66);
    for(let i=0;i<4;i++)spr(IT.gull[(G.t*4+i|0)&1],((i*140+G.t*9-c*.08)%(w+60)+w+60)%(w+60)-30,26+i*13);
    const C=R?['#3a6a94','#2f5c88','#264d78','#1e3f66']:['#45b4e0','#2f98d0','#237fbc','#1a66a0'];const ys=[Y(28),Y(110),Y(190),Y(270)];
    for(let j=Math.max(0,Y(-60));j<h;j++){let k=j<ys[1]?0:j<ys[2]?1:j<ys[3]?2:3;const n=k<3&&ys[k+1]-j<5&&(j&1);if(j>=ys[0])box(C[n?k+1:k],0,j,w,1)}
    const bed=Y(345);if(bed<h){box(R?'#5a6a7a':'#c4a878',0,bed,w,h);box(R?'#7a8a96':'#e6cc98',0,bed,w,2);for(let i=0;i<w+40;i+=17){const a=((i-c)%(w+40)+w+40)%(w+40)-20|0,H=8+(i*7%11);for(let j=0;j<H;j++)box(i%3?'#2a8a6a':'#c84f6a',a+Math.round(Math.sin(j*.4+G.t*2+i)*1.6),bed-j,2,1)}}
    const P=()=>{for(let i=0;i<w;i++){const s=Y(this.surf((i+c)*U));if(s<ys[0])box(C[0],i,s,1,ys[0]-s)}};P();
    for(let i=0;i<9;i++){const X0=((i*83-c*.5)%(w+50)+w+50)%(w+50)-25,Y0=Y(95+i*27%210);box(R?'#4a7aa0':'#6cc4e8',X0,Y0,6,2);box(R?'#4a7aa0':'#6cc4e8',X0+5,Y0-1,2,4)}
    for(const q of this.o||[]){if(q.x<G.cam.x-G.VW/2-140||q.x>G.cam.x+G.VW/2+140||R)continue;const x=X(q.x),y=Y(q.y);
      if(q.k==='whale'){const s=Y(this.surf(q.x));spr(IT.whale,x,s+8);const on=q.sp&&G.t-q.sp<1.6,H=on?70:16+Math.sin(G.t*3)*4;for(let i=0;i<H;i++)box(i%3?'#d6f4ff':'#ffffff',x-3+Math.round(Math.sin(i*.4+G.t*14)*(1+i*.05)),s-10-i,on?7:4,1)}}
    if(!R){if(!(this.hurt>0&&(G.t*16&1)&&!calm)){const f=this.ph&3,im=rideSpr(f,this.mood==='wow'?'wow':!this.inn?'wow':'happy',this.mood),st=((Math.round(this.rot/TAU*40)%40)+40)%40;spr(turned(`rd${look()}${f}${this.mood}${this.inn?1:0}`,im,st),X(this.x),Y(this.y)+8)}}
    else{const r=this.r,ky=Y(this.surf(r.kx)),k=kidSpr(r.done?'stand':'up',0,r.done?'happy':'wow');if(!r.gone){cx.save();cx.beginPath();cx.rect(0,0,w,ky+4);cx.clip();spr(k,X(r.kx),ky+20);cx.restore();spr(IT.ring,X(r.kx),ky+4)}
      if(r.px>-1e8){const py=Y(this.surf(r.px));if(r.gone)spr(rideSpr(G.t*6&3,'happy','happy'),X(r.px),py+16);else{const v=r.pv>40;spr(petSpr('run',G.t*(v?11:5)&3,v?'normal':'tired',0,3),X(r.px),py+18)}}}
    // 물속에 잠긴 부분은 푸르게
    cx.globalAlpha=.27;for(let i=0;i<w;i++){const s=Y(this.surf((i+c)*U))+2;box(C[1],i,s,1,h-s)}cx.globalAlpha=1;for(let i=0;i<w;i++){const s=Y(this.surf((i+c)*U));box('#ffffff',i,s,1,(i+c)%9<5?2:1)}
    if(!R)for(const q of this.o){if(q.x<G.cam.x-G.VW/2-60||q.x>G.cam.x+G.VW/2+60||q.k==='whale')continue;const x=X(q.x),y=Y(q.y);
      if(q.got)continue;if(q.k==='star')spr(IT.goldstar,x,y+Math.round(Math.sin(G.t*4+q.x)*1.4));else if(q.k==='shell')spr(IT.shell,x,y);else if(q.k==='jelly')spr(IT.jelly[G.t*3&1],x,y+Math.round(Math.sin(G.t*2+q.x)*3));else spr(IT.barrel,x,Y(this.surf(q.x))+3)}
    if(!R&&this.go){const W=Math.min(130,w*.4)|0;bar((w-W)>>1,h-13,W,this.x/this.end,'#4cb4dc','#a5e2f5')}}};
async function swimGame(){
  SW.init();G.scene=SW;G.parts=[];show('hud');hud();G.keepHud=1;$('hB').textContent=0;$('hS').textContent='';buttons();SND.music('sea');G.cam.x=G.VW*.22;G.cam.y=50;await unfade();
  await say(`${N()}의 등에 올라타고 바다로! 꾹 누르면 잠수하고, 떼면 물 위로 솟아올라요.`);SW.go=1;buttons({act:'잠수'});hint('꾹 눌러 잠수, 떼면 점프!');await until(()=>SW.x>1700);hint('깊이 잠수했다 떼면 더 높이 뛰어요');await until(()=>SW.x>2900);hint('');
  await until(()=>SW.x>SW.end*.45);photo('파도를 가르는 최고의 단짝',SW.x+10,SW.y-60,380);await until(()=>SW.x>SW.end);buttons();SW.go=0;SW.hold=0;G.gems=(G.gems||0)+SW.got;earn('m2',SW.hits<=1);
  await say(`조개와 별을 ${SW.got}개나 모았어요! 이보다 더 신날 수 있을까요?`);SND.play('wind');await say('그때, 먼바다에서 커다란 파도가 밀려왔어요.');G.shake=22;SND.play('splash');await wait(.3);await fade(.25)}
/* 구조: 부르면 언제나 달려온다 */
async function rescue(){
  SW.o=[];SW.mode='rescue';SW.amp=1;SW.r={kx:0,px:-1e9,pv:0,n:0,on:0};G.scene=SW;G.parts=[];bare();G.cam.x=0;G.cam.y=46;buttons();SND.music(null);SND.play('wind');await unfade(.8);
  await say('파도에 휩쓸려 혼자가 됐어요. 튜브를 꼭 붙잡았지만, 바닷가가 점점 멀어져요.');await say(`${J(N(),'은/는')} 어디 있을까요? 이름을 크게 불러요.`);
  SW.act=()=>{const r=SW.r;if(!r.on||G.t<(r.cd||0))return;r.cd=G.t+1.05;r.n++;SND.play('pop');pop(r.kx,-120,J(N(),'아/야')+'!','#c8303a',30);if(r.n===2){r.px=r.kx-Math.max(560,G.VW*.7);SND.play('voice');note('저 멀리서 소리가 들려요!',2)}if(r.n>1){r.pv=r.n===2?90:290;if(r.n>2)SND.play('splash')}};
  SW.r.on=1;buttons({act:'부르기'});hint('부르기를 눌러 이름을 불러요');await until(()=>SW.r.n>=2);await wait(1.2);hint('계속 불러요! 목소리를 듣고 헤엄쳐 오고 있어요');
  await until(()=>SW.r.px>SW.r.kx-95);SW.r.on=0;SW.act=function(){this.hold=1};buttons();hint('');SW.r.pv=0;SW.r.done=1;SND.play('big');hearts(SW.r.kx,-90,12);SND.music('sea');await wait(.8);
  await say(`${J(N(),'이/가')} 왔어요. 커다란 파도를 몇 개나 넘어서.`);SW.r.gone=1;SW.r.pv=60;photo('나를 구해 준 날',SW.r.px+10,-40,420);await wait(.6);
  await say('나는 젖은 목덜미를 꼭 끌어안았어요.');await say('그날 알았어요. 내가 부르면, 언제나 달려와 준다는 걸.');SW.mode='swim'}

/* 놀이 7. 별자리 기억하기 */
const NI={ownParts:1,pts:[],lit:0,line:[],
  set(shape){const w=G.PW,h=G.gy-62,s=Math.min(w*.36,h*.62,96),ox=w>>1,oy=34+h*.46;this.pts=shape.map(([x,y])=>[Math.round(ox+x*s),Math.round(oy+y*s)]);this.line=[];this.show=[];this.on=0;this.picked=null},
  press(sx,sy){if(!this.on)return;const x=sx/U,y=sy/U;let b=-1,d=19;this.pts.forEach((p,i)=>{const q=Math.hypot(p[0]-x,p[1]-y);if(q<d&&this.line[this.line.length-1]!==i){d=q;b=i}});if(b>=0)this.picked=b},
  update(dt){if(this.shoot)this.shoot.t+=dt;if(Math.random()<dt*2)part({x:(G.PW*.5+62)*U+rand(-8,8),y:(G.gy-8)*U,vx:rand(-10,10),vy:-rand(40,90),life:1.6,s:3,col:pick(['#ffb03c','#ffe36b'])})},
  draw(){const w=G.PW,gy=G.gy,A=season('summer');cx.drawImage(skyOf('night'),0,0);disc('#fff6cf',w-44,34,11);disc('#1a1d4e',w-39,31,10);sea(gy-22,gy+4,['#1f2f66','#243a78','#2a4688','#33549a'],'#8fa6e8');cx.globalAlpha=.5;tile(A.far,60,gy-80);cx.globalAlpha=1;
    spr(A.tree[1],24,gy+4);tile(A.ground,100,gy-4);if(gy+236<G.PH)box('#3a3560',0,gy+236,w,G.PH);cx.fillStyle='rgba(26,24,74,.62)';cx.fillRect(0,gy-5,w,G.PH);
    const L=(a,b,c)=>{const[x0,y0]=this.pts[a],[x1,y1]=this.pts[b],n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0));for(let i=0;i<=n;i++)if(i%3<2)box(c,lerp(x0,x1,i/n),lerp(y0,y1,i/n),1,1)};
    for(let i=1;i<this.show.length;i++)L(this.show[i-1],this.show[i],'#8fe0ff');for(let i=1;i<this.line.length;i++)L(this.line[i-1],this.line[i],'#ffe36b');
    if(this.help!=null&&this.on){const[hx,hy]=this.pts[this.help],q=7+(Math.sin(G.t*4)>0?1:0);for(let i=0;i<28;i++){const a=i/28*TAU;box(i&1?'#fff6c0':'#ffe36b',hx+Math.cos(a)*q,hy+Math.sin(a)*q,1,1)}cx.globalAlpha=.35;disc('#ffe36b',hx,hy,6);cx.globalAlpha=1}
    this.pts.forEach((p,i)=>{const on=this.line.includes(i)||this.show.includes(i),tw=Math.sin(G.t*3+i*1.7)>0;disc(on?'#ffe36b':'#c8d2ff',p[0],p[1],on?3:2);box('#ffffff',p[0],p[1],1,1);if(tw||on){box(on?'#fff6c0':'#e6ecff',p[0]-5,p[1],11,1);box(on?'#fff6c0':'#e6ecff',p[0],p[1]-5,1,11)}});
    if(this.shoot&&this.shoot.t<1.5){const t=this.shoot.t/1.5,x=lerp(w*.1,w*.86,t),y=lerp(20,gy*.45,t);for(let i=0;i<34;i++){box(i<8?'#ffffff':i<20?'#ffe9a0':'#8fa6e8',x-i*1.6,y-i*.62,i<6?3:2,i<6?3:1)}}
    const cxx=w>>1;spr(IT.glow,cxx+62,gy+2);spr(kidSpr('sit',0,this.m||'normal'),cxx-20,gy+15);spr(petSpr(this.pose||'sit',0,this.pm||'normal',[-1,0,1,0][G.t*3&3],2),cxx+22,gy+16);spr(IT.fire[(G.t*8|0)%3],cxx+62,gy+17);drawParts(v=>Math.round(v/U),v=>Math.round(v/U))}};
const SHAPES={
  '신발 자리':[[-.9,-.5],[-.9,.42],[.9,.42],[.82,.02],[.1,-.12],[-.28,-.55]],
  dog:['뼈다귀 자리',[[-.55,-.12],[-.85,-.42],[-1,-.05],[-.82,.38],[-.55,.12],[.55,.12],[.82,.38],[1,.05],[.85,-.42],[.55,-.12]]],
  cat:['물고기 자리',[[-1,0],[-.5,-.42],[.05,-.42],[.5,-.05],[.98,-.45],[.86,0],[.98,.45],[.5,.1],[.05,.42],[-.5,.42]]],
  '단짝 자리':[[-.95,-.05],[-.75,-.6],[-.42,-.32],[0,-.7],[.42,-.32],[.75,-.6],[.95,-.05],[.62,.5],[0,.75],[-.62,.5]]};
const TUNE=[72,69,70,72,74,72,69,67,65,69,72,77,76];
async function starNight(){
  PET.grow=1.2;G.scene=NI;NI.pts=[];NI.show=[];NI.line=[];NI.on=0;NI.pose='sit';NI.pm='normal';NI.m='normal';NI.shoot=null;G.parts=[];bare();buttons();SND.music('night');await unfade(1);
  await say('밤이 됐어요. 모닥불 옆에 나란히 앉으니 별이 쏟아질 것 같아요.');await say('별을 이으면 별자리가 돼요. 이어지는 순서를 잘 기억했다가 그대로 눌러 봐요.');
  const third=SHAPES[PET.kind],list=[['신발 자리',SHAPES['신발 자리']],third,['단짝 자리',SHAPES['단짝 자리']]];
  let miss=0;NI.help=null;for(let r=0;r<3;r++){const[nm,sh]=list[r],n=sh.length;NI.set(sh);SND.music(null);await wait(.6);
    // 외워야 하는 길이가 조금씩 길어진다
    for(let from=0,len=[3,4,5][r];from<n;from+=len){const seg=[];for(let i=from;i<Math.min(n,from+len);i++)seg.push(i);if(from+len>=n)seg.push(0);
      for(let ok=0,bad=0;!ok;){hint('잘 봐요');NI.show=from?[from-1]:[];for(const i of seg){NI.show.push(i);SND.note(TUNE[i%13]);await wait([.62,.5,.42][r])}await wait(.4);NI.show=[];hint('이제 순서대로 눌러요');NI.on=1;ok=1;const base=NI.line.length;
        for(const i of seg){NI.picked=null;NI.help=bad>1?i:null;await until(()=>NI.picked!==null);if(NI.picked!==i){SND.play('no');ok=0;bad++;miss++;NI.line.length=base;note(bad>1?'괜찮아요. 이번에는 별이 살짝 빛나며 도와줄 거예요.':'괜찮아요. 다시 보여 줄게요.',2);break}NI.line.push(i);SND.note(TUNE[i%13]);burst(NI.pts[i][0]*U,NI.pts[i][1]*U,6,{col:['#ffe36b','#ffffff'],v:90,g:60})}NI.on=0;NI.help=null;await wait(.5)}}
    hint('');SND.play('big');NI.m=NI.pm='happy';for(const p of NI.pts)burst(p[0]*U,p[1]*U,5,{col:['#ffe36b','#ffffff','#8fe0ff'],v:120,g:80});await wait(.7);await say(`${nm}가 완성됐어요!`);if(r===2)photo('우리가 이은 단짝 자리',G.PW/2*U,G.gy*.62*U,Math.min(G.VW,560),true);NI.m=NI.pm='normal'}
  earn('m3',miss<=1);SND.music('night');NI.pts=[];NI.line=[];await wait(.4);NI.shoot={t:0};SND.play('whoosh');await wait(1.4);NI.m='wow';await say('방금 봤어요? 별똥별이에요! 얼른 소원을 빌어요.');
  const W=[`${J(N(),'이/가')} 오래오래 건강하게 해 주세요`,'내년 여름에도 여기 같이 오게 해 주세요','우리 둘이 언제까지나 단짝이게 해 주세요'];G.wish=W[await choose('어떤 소원을 빌까요?',W)];save();NI.m='closed';NI.shoot={t:0};SND.play('whoosh');await wait(1.2);
  await say(`「${G.wish}」`,'나');NI.pose='sleep';NI.pm='closed';await say(`${J(N(),'은/는')} 벌써 내 옆에서 코를 골아요. 여름밤이 천천히 깊어 갔어요.`);await wait(.8)}
