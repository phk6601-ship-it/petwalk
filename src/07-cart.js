/* ───────── 7. 두근두근 광차 ───────── */
const STEP=20;
const C={ownParts:0,
  build(){
    const Y=[0];let y=0;const ob=[],gem=[],loops=[],marks={};const X=()=>(Y.length-1)*STEP;
    const to=(dy,l)=>{const n=Math.round(l/STEP),y0=y;for(let i=1;i<=n;i++)Y.push(y0+dy*(1-Math.cos(i/n*Math.PI))/2);y=y0+dy},flat=l=>to(0,l);
    const gems=(x,n,h,arc=0)=>{for(let i=0;i<n;i++)gem.push({x:x+i*46,h:h+Math.sin(i/(n-1||1)*Math.PI)*arc,c:gem.length%3})};
    const rock=()=>{flat(340);ob.push({k:'rock',x:X()});gems(X()-92,5,70,95);flat(320)};
    const bat=()=>{flat(360);ob.push({k:'bat',x:X()});gems(X()-70,4,34);flat(300)};
    const icicle=()=>{flat(360);ob.push({k:'ice',x:X()});gems(X()-70,4,34);flat(280)};
    const gap=w=>{flat(300);ob.push({k:'gap',x:X()+w/2,w});gems(X()-60,6,64,110);flat(w+320)};
    const hills=(n,a,l)=>{for(let i=0;i<n;i++){to(-a,l);gems(X()-40,3,46);to(a*1.15,l*.86)}};
    const loop=()=>{flat(460);loops.push({x:X(),R:150});flat(420)};
    flat(700);gems(X(),6,46);flat(420);marks.jump=X()-150;gems(X()+90,6,70,100);flat(500);rock();to(120,500);marks.duck=X()+20;flat(120);bat();
    to(-90,420);to(260,560);gems(X()-300,6,46);flat(120);gap(150);icicle();hills(3,110,300);
    marks.loop=X();loop();rock();bat();gap(170);to(-160,520);to(420,640);gems(X()-420,8,46);flat(160);loop();
    hills(4,130,270);rock();rock();icicle();to(-120,460);gap(190);to(340,520);bat();gap(170);hills(2,170,300);loop();loop();
    rock();icicle();gap(180);marks.dark=X();flat(500);to(-60,400);bat();rock();to(-280,1300);marks.top=X();flat(260);marks.drop=X()+300;to(1150,1300);gems(X()-1100,14,46);to(-240,460);to(190,420);marks.light=X();hills(2,90,300);flat(1500);
    this.Y=Y;this.ob=ob;this.gem=gem;this.loops=loops;this.m=marks;this.end=X()-1100},
  reset(){this.build();Object.assign(this,{x:60,y:0,v:0,vy:0,air:0,loop:null,li:0,got:0,hurt:0,duck:0,rot:0,go:0,cy:0,dark:0,yell:0,mood:'happy',hits:0,line:0});G.cam.y=0},
  ty(x){const i=clamp(x/STEP,0,this.Y.length-2),k=Math.floor(i);return lerp(this.Y[k],this.Y[k+1],i-k)},
  jump(){if(!this.go||this.loop||talk)return;if(!this.air){this.vy=-790;this.air=1;SND.play('jump')}else this.buf=G.t},
  jumpEnd(){if(this.air&&this.vy<-360)this.vy=-360},
  press(sx){if(sx<G.VW/2)IN.dp=1;else this.jump()},release(){IN.dp=0;this.jumpEnd()},drag(){},keyAct(){this.jump()},
  hit(o){if(this.hurt>0)return;o.done=1;this.hurt=1.3;this.hits++;const n=Math.min(this.got,3);this.got-=n;for(let i=0;i<n+2;i++)part({x:this.x,y:this.y-60,vx:rand(-200,260),vy:rand(-420,-160),g:900,life:1,s:7,col:pick(['#7fe0d8','#f59bc0','#ffd76a'])});SND.play('crash');G.shake=14;this.mood='wow';this.v*=.72;hud();
    const L=[isDog()?'멍!? (쿵 했어!)':'야옹!? (누가 운전하는 거야?)','덜컹! 엉덩이가 붕 떴어요.',`${N()}: 한 번 더! 한 번 더!`];note(L[this.line++%3],1.5)},
  update(dt){
    const m=this.m,down=IN.down||IN.dp;this.duck+=((down&&!this.air?1:0)-this.duck)*Math.min(1,dt*16);this.hurt-=dt;if(this.hurt<.4&&this.mood==='wow')this.mood='happy';
    if(this.go){
      const sl=(this.ty(this.x+14)-this.ty(this.x-14))/28;
      if(this.loop){const l=this.loop;l.a+=Math.max(560,this.v)/l.R*dt;const a=l.a;this.px=l.x+Math.sin(a)*l.R;this.y=this.ty(l.x)-l.R+Math.cos(a)*l.R;this.rot=-a;const q=Math.floor(a/TAU*8);if(q>l.q){l.q=q;this.got++;SND.play('gem');burst(this.px,this.y-20,3,{col:'#ffd76a',v:90});hud()}if(a>=TAU){this.loop=null;this.x=l.x+4;this.rot=0;this.y=this.ty(this.x);SND.play('yay')}}
      else{
        const base=this.x>m.drop?760:470+Math.min(150,this.x*.0062);this.v+=(sl*820-(this.v-base*(G.VW<G.VH?.86:1))*.9)*dt;this.v=clamp(this.v,300,1050);this.x+=this.v*dt;this.px=this.x;const g=this.ty(this.x);
        if(this.air){this.vy+=2250*dt;this.y+=this.vy*dt;if(this.y>=g&&this.vy>0){this.y=g;this.air=0;this.vy=0;SND.play('land');G.shake=Math.max(G.shake,3);burst(this.x-30,g,6,{col:['#ffd76a','#fff'],v:160});if(this.buf&&G.t-this.buf<.14)this.jump();this.buf=0}}else this.y=g;
        const tr=this.air?clamp(this.vy/2600,-.22,.25):Math.atan(sl);this.rot+=(tr-this.rot)*Math.min(1,dt*(this.air?6:22));
        G.wheel=(G.wheel||0)+this.v*dt/14;if(!this.air&&Math.random()<dt*this.v*.012)SND.play('rattle');if(!this.air&&sl>.35&&Math.random()<.4)part({x:this.x-36,y:g-4,vx:-rand(60,200),vy:-rand(40,160),g:700,life:.4,s:3,col:'#ffd76a'});
        for(const l of this.loops)if(!l.used&&this.x>=l.x){if(this.air){this.air=0;this.vy=0}l.used=1;l.a=0;l.q=0;this.loop=l;SND.play('scream');SND.play('whoosh')}
        if(this.hurt<0)for(const o of this.ob){if(o.done||Math.abs(o.x-this.x)>200)continue;const dx=Math.abs(o.x-this.x),h=this.ty(this.x)-this.y;
          if(o.k==='rock'&&dx<50&&h<34)this.hit(o);else if(o.k==='gap'&&dx<o.w/2-26&&!this.air)this.hit(o);else if((o.k==='bat'||o.k==='ice')&&dx<44&&(this.duck<.45||h>40))this.hit(o);
          else if(o.x<this.x-60&&!o.ok){o.ok=1}}
        if(sl>.4&&!this.yell){this.yell=1;if(this.x>m.duck+400)SND.play('scream')}if(sl<.05)this.yell=0;this.sl=sl}
      for(const q of this.gem)if(!q.got&&Math.abs(q.x-this.px)<52){const gy=this.ty(q.x)-q.h;if(Math.abs(gy-(this.y-50+this.duck*22))<62){q.got=1;this.got++;SND.play('gem');burst(q.x,gy,4,{col:['#7fe0d8','#f59bc0','#ffd76a'][q.c],v:120,up:20});hud()}}}
    else{this.px=this.x;this.y=this.ty(this.x)}
    this.dark+=((this.x>m.dark+200&&this.x<m.drop?1:0)-this.dark)*Math.min(1,dt*2.4);
    const wide=G.VW>G.VH;G.cam.x=this.px+G.VW*(wide?.24:.27);const fy=this.air?lerp(this.ty(this.x),this.y,.3):this.y;this.cy+=(fy-this.cy)*Math.min(1,dt*(this.loop?5:9));G.cam.y=this.cy-(wide?-4:40)},
  rider(){const du=Math.round(this.duck*2),dn=(this.sl||0)>.22||this.loop||this.air,kp=du?'stand':dn?'up':'stand',km=du?'closed':dn?'wow':'happy',pm=du?'closed':this.mood==='wow'?'wow':'happy',key=`car${look()}${stage()}${du}${kp}${km}${pm}`;
    return[key,cached(key,()=>{const[c,x]=mk(96,120);const oy=100,cut=oy-27;x.save();x.beginPath();x.rect(0,0,96,cut);x.clip();const d=du*9,k=kidSpr(kp,0,km);x.drawImage(k,38-k.ox,oy+2+d-k.oy);const p=petSpr('sit',0,pm,0);x.drawImage(p,58-p.ox,oy-9+d-p.oy);x.restore();const q=cached('cartbody',()=>{const p=new Px(66,40,33,34);cartPx(p,0);return p.ink().done()});x.drawImage(q,48-q.ox,oy-q.oy);c.ox=48;c.oy=oy;return c})]},
  draw(){
    const w=G.PW,h=G.PH;let y0=((Math.round(-camY*.12)%420)+420)%420-420;for(;y0<h;y0+=420)tile(ART.cave,camX*.25,y0);tile(ART.spikes,camX*.4,0);
    const L=G.cam.x-G.VW/2-160,R=G.cam.x+G.VW/2+160,gaps=this.ob.filter(o=>o.k==='gap'&&o.x>L-200&&o.x<R+200),gapAt=v=>gaps.some(o=>Math.abs(v-o.x)<o.w/2),lim=this.Y.length*STEP-60;
    for(let i=Math.max(0,Math.floor(L/380)),x;(x=i*380+150)<R;i++)spr(ART.crystal[i%3],X(x),Y(this.ty(x)+44+(i*77%120))+16);
    for(let x=Math.max(0,Math.ceil(L/120)*120);x<R&&x<lim;x+=120)if(!gapAt(x)){const a=X(x),b=Y(this.ty(x))+2;box('#3a2c50',a-2,b,5,h-b);box('#54406a',a-2,b,1,h-b);if(!gapAt(x+60)&&!gapAt(x+118)){const a2=X(x+120),b2=Y(this.ty(x+120))+42;for(let i=0;i<a2-a;i++)box('#33274a',a+i,Math.round(lerp(b+16,b2,i/(a2-a))),1,3)}}
    for(let i=Math.max(1,Math.floor(L/600)),x;(x=i*600)<R;i++)if(!gapAt(x)){const a=X(x),b=Y(this.ty(x))+3;spr(IT.glow,a+13,b-48);spr(IT.lamp,a,b)}
    // 레일
    let py=null;const x0=G.cam.x-G.VW/2;for(let i=0;i<w;i++){const v=(i+camX)*U;if(v<0||v>lim||gapAt(v)){py=null;continue}const y=Y(this.ty(v)),a=py===null?y:Math.min(y,py),b=py===null?y:Math.max(y,py);if((i+camX+9999)%10<5){box('#5a3838',i,y+3,1,4);box('#a4705a',i,y+3,1,1)}box(LINE,i,a-1,1,b-a+5);box('#cfcfe4',i,a,1,b-a+1);box('#8785a3',i,b+1,1,2);py=y}
    for(const l of this.loops)if(l.x>L-300&&l.x<R+300){const cy=Y(this.ty(l.x)-l.R),cxx=X(l.x),r=l.R/U;for(let i=0;i<720;i++){const a=i/720*TAU,c=Math.cos(a),s=Math.sin(a);if(i%24<11)box('#a4705a',cxx+c*(r+4),cy+s*(r+4),2,2);box(LINE,cxx+c*(r+2),cy+s*(r+2),2,2)}for(let i=0;i<720;i++){const a=i/720*TAU;box('#cfcfe4',cxx+Math.cos(a)*(r+.5),cy+Math.sin(a)*(r+.5),2,2)}
      if(!l.used)for(let i=1;i<8;i++){const a=i/8*TAU;spr(IT.gem[2],cxx+Math.sin(a)*(r-20),cy+Math.cos(a)*(r-20))}}
    for(const o of this.ob)if(o.x>L&&o.x<R){const x=X(o.x),y=Y(this.ty(o.x));
      if(o.k==='rock')spr(IT.rock,x,y);if(o.k==='bat')spr(IT.bat[G.t*8&1],x,y-41+Math.round(Math.sin(G.t*4+o.x)*2));if(o.k==='ice')spr(IT.ice,x,y-32);
      if(o.k==='gap')for(const d of[-1,1]){const e=X(o.x+d*o.w/2),q=Y(this.ty(o.x+d*o.w/2));for(let i=0;i<5;i++)box(i<4?'#a4705a':'#5a3838',e-d*i-1,q+3+i,3,2)}}
    for(const q of this.gem)if(!q.got&&q.x>L&&q.x<R)spr(IT.gem[q.c],X(q.x),Y(this.ty(q.x)-q.h)+Math.round(Math.sin(G.t*4+q.x)*1.3));
    // 광차
    if(!(this.hurt>0&&(G.t*16&1)&&!calm)){const st=((Math.round(this.rot/TAU*40)%40)+40)%40,[key,img]=this.rider(),x=X(this.px),y=Y(this.y);spr(turned(key,img,st),x,y);const w4=(G.wheel||0)*1.2&3;for(const d of[-13,13]){const c=Math.cos(this.rot),s=Math.sin(this.rot),a=x+d*c+4*s,b=y+d*s-4*c;box(LINE,a+[2,0,-2,0][w4],b+[0,2,0,-2][w4],2,2)}}
    if(this.dark>.03){const m=darkMask();cx.globalAlpha=Math.round(this.dark*5)/5;cx.drawImage(m,X(this.px)+48-(m.width>>1),Y(this.y)-24-(m.height>>1));cx.globalAlpha=1}
    if(this.v>680&&this.go&&!calm)for(let i=0;i<14;i++){const y=(i*97)%h,x=w-((G.t*760+i*131)%(w+160));box('#fffbe8',x,y,18+i%4*8,1)}}
};
const darkMask=()=>cached('dark'+G.PW+'x'+G.PH,()=>{const W=G.PW*2+120,H=G.PH*3,[c,x]=mk(W,H),im=x.createImageData(W,H);for(let j=0;j<H;j++)for(let i=0;i<W;i++){const d=Math.hypot(i-W/2,(j-H/2)*1.1),v=(d-78)/92;if(v>bayer(i,j))put(im,W,i,j,'#0e0920',v>1.35?255:238)}x.putImageData(im,0,0);return c});

async function cart(){
  mark(4);SND.music('cart');PET.grow=Math.max(.95,PET.grow);C.reset();G.scene=C;show('hud');hud();buttons();
  await unfade();await say('광차가 삐걱삐걱 움직이기 시작해요. 꽉 잡아요!');
  C.go=1;C.v=300;buttons({jump:1,duck:1});SND.play('whoosh');
  const tip=async(x,s,d=420)=>{await until(()=>C.x>x);hint(s);await until(()=>C.x>x+d);hint('')};
  await tip(C.m.jump-260,'오른쪽을 누르면 점프!',1100);await tip(C.m.duck-120,'왼쪽을 꾹 누르면 몸 숙이기!',640);
  await until(()=>C.x>C.m.loop);note('어, 어, 길이 동그랗게 말려 있어요!',2);
  await until(()=>C.x>C.m.dark+200);note('깜깜해요… 불빛 안에 보이는 것만 믿어요.',3);
  await until(()=>C.x>C.m.top);C.v=Math.min(C.v,360);note(isDog()?'…멍? (아래가 안 보여.)':'…야옹? (나 내릴래.)',2.2);
  await until(()=>C.x>C.m.drop+420);photo('광차에서 찍힌 사진. 표정이 볼만해요',C.x+20,C.y-70,360);
  await until(()=>C.x>C.end);buttons();hint('');SND.play('big');await fade(1);G.gems=C.got;return dusk()}

/* ───────── 8. 노을 언덕 ───────── */
const D={sleep:0,v:'dusk',update(dt){if(Math.random()<dt*3)part({x:G.cam.x+rand(-G.VW/2,G.VW/2),y:rand(-190,20),vx:rand(-14,14),vy:-rand(8,22),life:3.4,s:rand(2,3.4),col:'#fff3b0'});if(D.sleep&&Math.random()<dt*.8)part({k:'text',txt:'z',s:11,col:'#fffbe8',bg:'#6d4f86',x:110,y:-50,vx:12,vy:-26,life:2,rot:0})},
  draw(){const w=G.PW,h=G.PH,gy=G.gy,sx=w*.62|0;cx.drawImage(ART.dusk,0,0);
    for(let j=0;j<44;j++)box(['#a35f98','#8a5a9c','#6f5598','#5b4c8c'][Math.min(3,j/9|0)],0,gy-38+j,w,1);
    for(let i=0;i<44;i++){const y=gy-37+(i*7%40),q=2+(y-gy+37)*.45,o=Math.sin(G.t*1.6+i*2.1);box(i%3?'#fdd28a':'#fff6cf',sx-q+(i*13%Math.max(2,q*2|0))+o*2,y,3+(i%4)*2,1)}
    for(let i=0;i<16;i++)box('#8f78b4',(i*61+Math.sin(G.t+i)*4)%w,gy-34+(i*11%36),7,1);
    box('#6d4f86',0,gy-41,w*.34,4);box('#7d5a90',0,gy-43,w*.22,2);box('#6d4f86',w*.83,gy-41,w,4);
    spr(ART.tree[3],X(-215),gy+4);tile(ART.hill,40,gy-4);if(gy+236<h)box('#2a1c3a',0,gy+236,w,h);
    spr(kidSpr('sit',0,D.sleep?'closed':'happy'),X(-44),gy+15);if(D.sleep)spr(IT.shoe,X(66)+22,gy+12);spr(petSpr(D.sleep?'sleep':'sit',0,D.sleep?'closed':'happy',D.sleep?0:[-1,0,1,0][G.t*5&3]),X(66),gy+16);
    if(!D.tint){}}};
async function dusk(){
  mark(5);SND.music('dusk');PET.grow=1;D.sleep=0;G.scene=D;G.parts=[];D.v='dusk';Object.assign(G.cam,{x:0,y:0});bare();buttons();kid.x=0;
  await unfade(1);await wait(.8);await say('굴을 빠져나오니, 노을 지는 언덕이에요. 저 멀리 바다가 보여요.');
  await say(isDog()?'멍. (저기도 가 보자.)':'야옹. (저기, 물고기 많겠다.)',N());
  await say(`${N()}의 등에 손을 얹어 봤어요. 아침보다 조금 더 커진 것 같아요.`);await wait(.4);
  photo('첫 번째 여행이 끝난 저녁',10,-95,480);await wait(.8);D.sleep=1;await wait(1);
  await say(`${J(N(),'은/는')} 내 신발을 베고 잠들었어요.`);await say('오늘은 신발을 돌려 달라고 하지 않기로 했어요.');await wait(.6);await fade(1);await stampCard('봄');return summer(0)}
