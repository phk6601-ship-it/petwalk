/* ───────── 12. 겨울, 그리고 ───────── */
async function winter(part=0){
  PET.old=2;PET.grow=.9;pet.gone=0;G.parts=[];
  if(part<1){
    await cls?.gate?.();                       // 교실에서는 선생님이 겨울 문을 열 때까지 기다린다
    mark(14);await fade(.3);SND.music(null);await seasonCard('겨울','우리 집');G.scene=HM;HM.init('winter');HM.blank=1;HM.toy=1;bare();buttons();SND.music('home');await unfade(1);
    await say('이제부터 나오는 이야기에는 헤어짐이 있어요.');G.way=await choose('어떤 길로 갈까요?',['끝까지 함께 있어 주기','헤어지지 않고 계속 걷기']);save();
    await say(`첫눈이 왔어요. ${J(N(),'은/는')} 요즘 하루의 대부분을 잠으로 보내요.`);
    let c=0;HM.act=()=>{if(G.t<(HM.cd||0))return;HM.cd=G.t+1.6;c++;SND.play('pop');pop((G.PW/2-70)*U,(HM.at()[1]-10)*U,J(N(),'아/야')+'!','#c8303a',11);HM.face2=c===3?'happy':'tired';HM.ft=1.3;if(c<3)note(c===1?'귀가 살짝 움직였어요.':'이불 속에서 꼬리가 톡, 톡 움직여요.',1.8)};
    HM.face='closed';hint('이름을 불러 볼까요?');buttons({act:'부르기'});await until(()=>c>=3);buttons();hint('');HM.act=null;await wait(1);await say('이제 달려오지는 못해요. 그래도 알아요. 듣고 있다는 걸.');
    await lastBerry();
    HM.blank=0;HM.face='tired';await say(`그런데 ${J(N(),'이/가')} 천천히 몸을 일으켰어요.`);await fade(.5);HM.walk=1;HM.down=0;HM.sx=70;await unfade(.6);for(let i=0;i<7;i++){await wait(.55);HM.mv=1;const t=G.t,x=HM.sx;SND.play('step');await until(()=>{HM.sx=Math.round(x-11*Math.min(1,(G.t-t)/.4));return G.t-t>.4});HM.mv=0}await wait(.5);HM.down=1;SND.play('land');await wait(.8);
    await say('내 신발이에요.');await say('물고 도망가던 그 신발을, 오늘은 내 발 앞에 가만히 내려놓았어요.');HM.face2='happy';HM.ft=3;await say('산책 가자는 뜻이에요.');photo('신발을 가져다준 날',G.PW/2*U,HM.at()[1]*U,430,true);
    await say('그래. 가자. 이번에는 내가 안아 줄게.','나');await fade(1)}
  if(part<2){mark(15);await lastWalk()}
  mark(16);if(G.way===1)await together();else await goodbye();mark(17);G.done=1;save();letter()}

/* 봄에 따서 말려 둔 마지막 딸기 한 알 */
async function lastBerry(){
  await say('주머니를 뒤져 보니, 봄에 따서 말려 둔 딸기가 딱 한 알 남아 있었어요.');const[a,b]=HM.at(),S=[a+76,Math.min(b+50,G.PH-20)],M=[a+20,b+29],slide=async(p,q,s,hand)=>{const t0=G.t;await until(()=>{const u=ease(Math.min(1,(G.t-t0)/s)),x=lerp(p[0],q[0],u),y=lerp(p[1],q[1],u);Object.assign(HM.offer,hand===1?{hx:x,hy:y}:hand===2?{x,y}:{x,y,hx:x,hy:y});return u>=1})};
  HM.offer={x:S[0],y:S[1],hx:S[0],hy:S[1]};let go=0;HM.act=()=>{go=1};buttons({act:'주기'});await until(()=>go);HM.act=null;buttons();HM.face='tired';await slide(S,M,1.3);await wait(.3);await slide(M,S,.9,1);await wait(.4);SND.play('purr');HM.face2='closed';HM.ft=1.4;await wait(1.6);await say('킁킁. 한참 냄새만 맡았어요.');
  SND.play('pop');await slide(M,S,1.8,2);hearts(S[0]*U,(S[1]-10)*U,2);await say('그러고는 코끝으로 톡, 내 쪽으로 밀어 줬어요.');await say('봄에는 한입에 꿀꺽 삼키던 녀석이. 이건 나 먹으라는 거래요.');HM.offer=null;HM.face='closed'}

/* 마지막 산책: 추억이 있던 자리마다 봄이 되살아난다 */
const young=(g,wear,f)=>{const P=PET;PET={...P,old:0,mud:0,grow:g,wear:wear?{...bareWear(),hat:1,scarf:1,glasses:1}:bareWear()};f();PET=P};
const BLOOM=[
  {x:1000,t:['여기서 처음 공놀이를 했어요.','공을 던지면 나무를 뽑아 오던 녀석이었죠.'],d(x,gy,t){const u=t%2.4/2.4,bx=x-60+u*130;if(u<.72)spr(IT.ball,bx,gy-10-Math.sin(u/.72*Math.PI)*52);young(.75,0,()=>{const a=u<.5;const im=petSpr(a?'run':u<.76?'air':'stand',t*12&3,'happy',[-1,0,1,0][t*12&3]);spr(im,x-30+Math.min(1,u*1.35)*96,gy+16-(u>.5&&u<.76?Math.sin((u-.5)/.26*Math.PI)*26:0));if(u>.74)spr(IT.ball,x+66+im.mx,gy+16+im.my)});spr(kidSpr(u<.12?'fwd':'up',0,'happy'),x-74,gy+13)}},
  {x:2230,t:['살금살금 다가가던 길.','돌아볼 때마다 나는 나뭇가지 뒤로 숨었어요.'],d(x,gy,t){const l=t%3.2>1.9;spr(kidSpr(l?'hide':'sneak',l?0:t*6&3,'normal',0),x-40+(l?26:Math.min(26,t%3.2*14)),gy+13);young(.8,0,()=>{const im=petSpr('stand',0,l?'smug':'normal',[-1,0,1,0][t*8&3]);spr(im,x+46,gy+16,l);spr(IT.shoe,x+46+(l?-1:1)*(im.mx+3),gy+18+im.my,l)})}},
  {x:3860,t:['킁킁, 보물 냄새를 맡던 곳이에요.','모자랑 목도리랑 안경. 아직도 잘 어울려요.'],d(x,gy,t){young(.88,1,()=>spr(petSpr('dig',t*12&1,'happy',[-1,0,1,0][t*12&3]),x+6,gy+16));for(let i=0;i<5;i++){const u=(t*1.6+i*.2)%1;box('#a98363',x+22-u*34,gy+10-Math.sin(u*Math.PI)*22,2,2)}spr(kidSpr('up',0,'happy'),x-46,gy+13)}},
  {x:5560,t:['진흙탕에 뛰어들던 자리도 하얗게 얼었어요.','그날은 정말이지, 둘 다 엉망이었죠.'],d(x,gy,t){drawMud(x+10,gy+15);const u=t%1.8/1.8;young(.93,0,()=>{PET.mud=1;spr(petSpr(u<.6?'air':'sit',0,'happy',1),x-30+Math.min(1,u/.6)*40,gy+15-(u<.6?Math.sin(u/.6*Math.PI)*40:0))});if(u>.6)for(let i=0;i<9;i++)box('#7d5044',x+10+(i-4)*(u-.6)*60,gy+8-Math.sin((u-.6)*2.5*Math.PI)*(14+i%3*7),3,3);spr(kidSpr('stand',0,'wow'),x-74,gy+13)}}];
F.drawBloom=function(){const b=this.bloom,x=X(b.x),gy=G.gy,r=Math.round(b.r/U);if(r<2)return;const W=this.w,keep={};for(const k of['trees','bushes','deco','logs','berries','flies','props','gim'])keep[k]=this[k];
  cx.save();cx.beginPath();for(let j=-r;j<=r;j++){const q=Math.round(Math.sqrt(r*r-j*j));cx.rect(x-q,gy-20+j,q*2,1)}cx.clip();this.sp=this.sp||this.mk('spring');Object.assign(this,this.sp,{w:'spring',logs:[],berries:[]});this.back();b.d(x,gy,G.t-b.t0);if(b.dim>0){cx.fillStyle=`rgba(196,212,238,${b.dim})`;cx.fillRect(x-r,gy-20-r,r*2,r*2)}cx.restore();Object.assign(this,keep,{w:W});
  if(b.dim>0){const q=r+4+(G.t*2%1)*12;for(let i=0;i<60;i++)if(i&1){const a=i/60*TAU;box('#ffffff',x+Math.cos(a)*q,gy-20+Math.sin(a)*q,1,1)}twinkle(x,gy-20)}
  for(let i=0;i<90;i++){const a=i/90*TAU+G.t*.12;if((i*7+(G.t*3|0))%4)box(['#ffe36b','#ff8fae','#ffffff'][i%3],x+Math.cos(a)*r,gy-20+Math.sin(a)*r,2,2)}};
async function lastWalk(){
  await fade(.2);G.scene=F;season('spring');F.build('winter');F.reset(-40);F.mode='carry';F.limitL=-60;kid.mood='normal';pet.mood='tired';pet.wag=0;G.parts=[];bare();SND.music('dusk');G.cam.x=60;await unfade(1);
  await say(`우리가 처음 만난 봄 숲으로 갔어요. ${J(N(),'은/는')} 깃털처럼 가벼웠어요.`);F.free=true;F.limitR=1e9;hint('▶ 버튼으로 천천히 걸어요');
  const walk=async x=>{F.free=true;F.limitR=x;buttons({walk:1});await until(()=>kid.x>=x-2);F.free=false;buttons();kid.vx=0};
  for(let i=0;i<BLOOM.length;i++){const b={...BLOOM[i],r:0,t0:G.t};
    // 추억 자리 사이의 먼 길은 눈보라로 건너뛴다
    if(i){await walk(kid.x+330);await fade(.6);kid.x=b.x-620;G.cam.x=kid.x+80;await unfade(.6)}
    await walk(b.x-300);hint('');SND.note([72,76,79,81][i]);F.bloom=b;F.camTo=b.x-90;b.t0=G.t;const R=Math.min(330,G.VW*.46),r0=R*.36;b.dim=.62;await until(()=>{b.r=r0*ease(Math.min(1,(G.t-b.t0)/.9));return G.t-b.t0>.9});
    // 눈 덮인 추억을 손끝으로 한 번 톡
    F.waitTap=1;hint(i?'':'눈 속에 무언가 비쳐요. 가만히 눌러 봐요');const w0=G.t;await until(()=>{if(IN.hold)F.waitTap=0;if(i&&G.t-w0>5)$('hint').textContent||hint('가만히 눌러 봐요');return!F.waitTap});hint('');SND.note([76,79,81,84][i]);burst(b.x,-60,16,{col:['#ffffff','#ffe36b','#ff8fae'],v:200,g:120});b.t0=G.t;await until(()=>{const u=ease(Math.min(1,(G.t-b.t0)/1.3));b.r=lerp(r0,R,u);b.dim=.62*(1-u);return G.t-b.t0>1.3});b.dim=0;pet.mood='happy';pet.wag=1;hearts(kid.x+20,-70,4);await say(b.t[0]);await say(b.t[1]);await wait(.5);const t1=G.t;await until(()=>{b.r=R*(1-ease(Math.min(1,(G.t-t1)/1.2)));return G.t-t1>1.2});F.bloom=null;F.camTo=null;pet.mood='tired';pet.wag=0}
  await walk(kid.x+260);await say('광차를 타던 굴도 지났어요. 이제 마지막 언덕이에요.');photo(G.way===1?'눈 내리는 숲 산책':'눈 내리는 숲, 마지막 산책',kid.x,-80,430);await wait(.4);await fade(1.2)}

/* 언덕: 이별 */
const HL={ownParts:1,zoom:1,zt:1,v:'winter',br:2,held:0,hold:0,petOn:1,kidP:'sit',kidM:'normal',kx:-20,step:[],
  update(dt){const wt=this.v==='winter'?10:3;if(Math.random()<dt*wt)part({k:this.v==='winter'?undefined:'petal',x:G.cam.x+rand(-G.VW/2,G.VW/2+150),y:-G.VH*.6,vx:-rand(10,34),vy:rand(34,64),vr:2,life:11,s:rand(3,6),col:this.v==='winter'?'#ffffff':pick(['#f7c3cb','#fde3e4','#f2a6b6']),floor:rand(0,60)});if(this.held&&this.can){this.hold+=dt;if(G.t>(this.pT||0)){this.pT=G.t+1.2+this.hold*.16;SND.play('heart')}}if(this.cu)this.upClose(dt);this.zoom+=(this.zt-this.zoom)*Math.min(1,dt*1.6);if(Math.abs(this.zt-this.zoom)<.02)this.zoom=this.zt;if(this.walk){this.kx+=60*dt;this.ph=(this.ph||0)+dt*7}},
  press(){this.held=1},release(){this.held=0},drag(){},
  draw(){if(this.cu)return this.close();const w=G.PW,h=G.PH,gy=G.gy,A=season(this.v);cx.drawImage(skyOf(this.sky||'dawn'),0,0);sea(gy-40,gy+4,this.v==='winter'?['#8a7ab0','#7a74b0','#6a6caa','#5a62a0']:['#6fc4e0','#5ab8dc','#4aa8d4','#3a98c8'],'#ffe9c8');if(this.sun!==undefined){const y=gy-38-this.sun*46,x=w*.66|0;for(let j=-13;j<=13;j++){const Y0=Math.round(y+j);if(Y0<gy-40){const q=Math.round(Math.sqrt(169-j*j));box(j<-3?'#fffbe0':'#ffe9a0',x-q,Y0,q*2,1)}}}
    spr(A.tree[this.v==='winter'?0:3],X(-200),gy+4);tile(A.ground,40,gy-4);if(gy+236<h)box(this.v==='winter'?'#332a48':'#3b2338',0,gy+236,w,h);if(this.v!=='winter')for(let i=0;i<14;i++)spr(A.deco[i%5],w*(i/14)+6,gy+3+(i&1)*21);
    for(const s of this.step){const a=clamp((G.t-s.t)*1.4,0,1);cx.globalAlpha=a;spr(cached('foot'+this.v,()=>grid(`.a.a.\na.a.a\n.aaa.\naaaaa\n.aaa.`,{a:this.v==='winter'?'#7f9cc4':'#96643c'})),X(s.x),gy+13+(s.i&1)*4);cx.globalAlpha=1}
    const kx=X(this.kx);spr(kidSpr(this.walk?'walk':this.kidP,this.walk?(this.ph|0)&3:0,this.kidM),kx,gy+(this.kidP==='sit'&&!this.walk?15:13));if(this.off&&this.petOn)(this.took||[]).forEach((k,i)=>spr(IT[k==='cape'?'fold':k],kx-26-(k==='cape'?24:0),gy+(k==='glasses'?17:k==='cape'?18:12)));const PW0=PET.wear;if(this.off)PET.wear={...bareWear(),scarf:1};if(this.petOn){const b=Math.sin(G.t*this.br)>0&&this.br?1:0,im=petSpr('sleep',0,this.pm||'tired',this.wag?[-1,0,1,0][G.t*4&3]:0,1);cx.globalAlpha=this.pa??1;if(this.wk)spr(petSpr('walk',(G.t*5|0)&3,'happy',[-1,0,1,0][G.t*6&3],1),kx+36,gy+16);else spr(im,kx+20,gy+6-b);cx.globalAlpha=1}PET.wear=PW0;if(this.shoe)spr(IT.shoe,kx+30,gy+14);drawParts();
    if(this.zoom>1){const z=this.zoom,W=w/z,H=h/z,x0=clamp(kx+12-W/2,0,w-W),y0=clamp(gy-16-H*.52,0,h-H);cx.drawImage(cv,x0,y0,W,H,0,0,w,h)}}};
/* 가까이에서: 친구를 품에 안은 아이. st는 울음의 깊이, near는 얼굴을 기댄 정도 */
HL.upClose=function(dt){this.near+=((this.nearT||0)-this.near)*Math.min(1,dt*1.1);
  const gap=[0,2.7,1.15][this.st];if(gap&&G.t>(this.tT||0)){this.tT=G.t+gap*rand(.75,1.25);this.tears.push({s:this.st===1?-1:(this.ts=-(this.ts||1)),t:0})}
  for(const q of this.tears)q.t+=dt;this.tears=this.tears.filter(q=>q.t<2.5);
  if(this.st===2&&G.t>(this.sT||0)){this.sT=G.t+rand(3.4,4.8);this.sob=G.t;SND.play('sob')}};
HL.close=function(){
  const w=G.PW,h=G.PH,mx=w>>1,my=Math.round(h*(h>w?.52:.57)),n=this.near;cx.drawImage(skyOf('dawn'),0,0);box('rgba(34,22,78,.34)',0,0,w,h);drawParts();
  // 흐느낄 때만 어깨가 살짝 들썩인다
  const d=G.t-(this.sob??-9),up=this.st===2&&d<.75?(d<.14||d>.24&&d<.38?-2:d>.58?1:0):0,br=this.br&&Math.sin(G.t*this.br)>0?1:0;
  const kx=mx-24+Math.round(n*8),ky=my-30+Math.round(n*7)+up,px=mx+25,py=my+40-br;
  spr(cached('coat',()=>{const Y=['#9a6414','#d99a24','#f7c93e','#ffe88a'],p=new Px(230,190,115,30);
    const f=(x,y)=>y>-14&&y<158&&(Math.abs(x)<34+Math.sqrt(Math.max(0,1-((44-Math.min(44,y))/58)**2))*42-14+Math.max(0,y-44)*.12),S=p.part(f,Y,{dk:5,lt:4});
    // 옷 주름
    p.tint(S,(x,y)=>{if(Math.abs(x+4-(y-20)*.05)<.8&&y>18)return Y[0];for(const[a,b,l,k]of[[-22,40,34,.5],[-62,60,44,-.25],[-30,84,30,.35]]){const t=y-b;if(t>0&&t<l&&Math.abs(x-a-t*k)<1.1*(1-t/l)+.5)return Y[1]}return null});
    return p.ink().done()}),kx-4,ky+44);
  // 친구 뒤로 감아 올린 팔
  spr(cached('armB',()=>{const Y=['#9a6414','#d99a24','#f7c93e','#ffe88a'],p=new Px(150,110,20,80);p.cap(26,-10,62,-26,13,13,Y,{dk:4,lt:3});p.cap(62,-26,84,-34,13,11,Y,{dk:4,lt:3});return p.ink().done()}),px-38,py+8);
  const W0=PET.wear;PET.wear={...bareWear(),scarf:1};const pm=this.pm==='closed'?'closed':'tired';spr(turned('cp'+look()+pm,frontSpr(pm),38),px,py);PET.wear=W0;
  const st=this.st,qv=st===2&&(G.t*5&1)?1:0,step=n>.5?3:2;spr(turned('ck'+st+qv,kidFace(st,qv),step),kx,ky);
  // 눈물이 볼을 타고 내려와 목도리에 떨어진다
  const an=step/40*TAU,co=Math.cos(an),si=Math.sin(an);
  for(const q of this.tears){const t=Math.min(1,q.t/1.6),e=t*t,lx=6+q.s*(18+e*3),ly=17+e*24,X0=kx+lx*co-ly*si,Y0=ky+lx*si+ly*co,f=Math.max(0,q.t-1.6),y=Y0+f*f*190;if(y>py+46)continue;box('#7cc4e4',X0-1,y,3,4);box('#d8f3ff',X0-1,y+1,2,2);box('#ffffff',X0-1,y,1,1);box('#a5dcf2',X0,y-1,1,1)}
  // 감싸 안은 팔과 쓰다듬는 손
  spr(cached('arm',()=>{const Y=['#9a6414','#d99a24','#f7c93e','#ffe88a'],p=new Px(190,80,95,40);p.cap(-74,20,30,6,15,12,Y,{dk:4,lt:3});p.ell(42,4,10,9,['#a8604a','#eab08c','#ffd6b4','#ffe8d0'],{dk:2,lt:2});for(const i of[0,1,2])p.cap(47,-1+i*5,54,1+i*5,2.4,2.2,['#a8604a','#eab08c','#ffd6b4','#ffe8d0'],{dk:0,lt:0});return p.ink().done()}),mx-8,my+92+up);
  {const s=this.held&&this.can?Math.sin(G.t*1.7)*5:0;spr(handSpr(),px+38+s,py-27+Math.abs(s)*.3)}
  if(h>my+124){tile(season('winter').ground,30,my+112);if(my+352<h)box('#332a48',0,my+352,w,h)}
  if(this.flake!==undefined){const t=Math.min(1,(G.t-this.flake)/2.6),X0=lerp(px+34,px+3,t)+Math.sin(t*9)*5*(1-t),Y0=lerp(-6,py+4,t);box('#ffffff',X0-1,Y0,3,1);box('#ffffff',X0,Y0-1,1,3)}};
const SAYS=[['고마워. 내 친구가 되어 줘서.','꼬리가 톡, 하고 움직였어요.'],['사랑해. 아주 많이.','내 손을 한 번, 천천히 핥아 줬어요.'],['미안해. 더 많이 놀아 줄걸.',`괜찮다는 듯 이마를 내 손에 기댔어요.`],['네가 있어서 하루하루가 신났어.','귀가 쫑긋, 아기 때처럼 섰어요.'],['내 신발, 가져가도 돼.','눈이 초승달처럼 휘었어요. 웃은 것 같아요.'],['이제 푹 쉬어도 돼.','길고 편안한 숨을 내쉬었어요.']];
async function hillStart(){G.scene=HL;Object.assign(HL,{cu:0,st:0,near:0,nearT:0,tears:[],stroke:0,flake:undefined,sob:-9,v:'winter',sky:'dawn',sun:undefined,br:2,held:0,hold:0,can:0,petOn:1,pa:1,off:0,zoom:1,zt:1,kidP:'sit',kidM:'normal',pm:'tired',wag:0,walk:0,wk:0,kx:-20,step:[],shoe:0});G.parts=[];Object.assign(G.cam,{x:0,y:0});season('spring');bare();buttons();SND.music('still');await fade(.1);await unfade(1.4);await wait(.6);
  await say('처음 함께 바다를 봤던 언덕이에요. 해가 뜨기 전, 하늘이 조금씩 밝아져요.');await say(`${J(N(),'은/는')} 내 무릎 위에서 바다를 바라봤어요.`);if(G.wish)await say(`여름밤, 별똥별에 빌었던 소원이 생각났어요. 「${G.wish}」`)}
async function goodbye(){
  await hillStart();const w=PET.wear,T=[['hat','모자'],['crown','꽃관'],['glasses','안경'],['cape','망토']].filter(([k])=>w[k]),nm=T.map(q=>q[1]),last=nm.pop();HL.took=T.map(q=>q[0]);HL.off=1;HL.kidM='sad';
  await say((last?`${nm.map(n=>J(n,'과/와')+' ').join('')}${J(last,'을/를')} 벗겨 옆에 가지런히 두고, `:'')+(w.scarf?'목도리를 다시 여며 줬어요.':'내 목도리를 둘러 줬어요.'));HL.zt=2;await wait(1.6);await say('하고 싶은 말이 있어요. 지금 해야 하는 말이요.');let left=[...SAYS];
  for(let i=0;i<3;i++){const ops=i<2?left.slice(0,3+i):left.slice(0,4);if(i===2)await say('목이 메어서, 말이 잘 나오지 않았어요.');const k=await choose(['무슨 말을 해 줄까요?','또 해 주고 싶은 말은?','마지막으로 한마디만 더.'][i],ops.map(o=>o[0])),o=ops[k];left=left.filter(q=>q!==o);if(i)HL.kidM='cry';await say(o[0],'나');HL.pm='closed';HL.wag=1;SND.play(i<2?'purr':'heart');await wait(.9);await say(o[1]);HL.pm='tired';HL.wag=0;HL.kidM=i<1?'sad':'cry'}
  await say('웃으면서 보내 주고 싶었어요. 그래서 꾹 참았어요.');await fade(.9);
  // 가까이에서
  G.parts=[];HL.cu=1;HL.st=0;HL.br=1.1;HL.pm='tired';HL.sob=-9;await unfade(1.2);await wait(1);await say(`${N()}의 숨이 천천히, 아주 천천히 느려져요.`);
  HL.can=1;hint('화면을 가만히 누른 채 쓰다듬어 줘요');await until(()=>{HL.br=lerp(1.1,.42,clamp(HL.hold/11,0,1));HL.st=HL.hold>4.5?1:0;if(HL.hold>2)$('hint').classList.remove('on');return HL.hold>11});HL.can=0;HL.stroke=1;hint('');
  HL.pm='closed';SND.play('sigh');await wait(1.6);HL.br=0;SND.music(null);await wait(3.2);
  await say(`…${J(N(),'아/야')}?`,'나');await wait(1.4);HL.flake=G.t;await wait(3.4);await say('대답 대신, 눈송이 하나가 가만히 내려앉았어요.');await wait(.8);
  HL.stroke=0;HL.st=2;HL.sT=G.t;await wait(2.6);await say(`${J(N(),'은/는')} 내 품에서, 편안히 잠들었어요.`);SND.music('still');HL.nearT=1;await wait(1.8);await say('참으려고 했는데, 눈물이 자꾸만 흘러내렸어요.');await wait(2.2);await say('조금만. 조금만 더 이렇게 안고 있을게.','나');await wait(3);await fade(1.6);
  // 다시 멀리서, 해가 뜬다
  Object.assign(HL,{cu:0,flake:undefined,tears:[],zoom:2,zt:2,kidP:'bow',kidM:'cry'});G.parts=[];await unfade(1.4);await wait(1.2);HL.zt=1;HL.sun=0;const t0=G.t;await until(()=>{HL.sun=ease(Math.min(1,(G.t-t0)/6));return G.t-t0>6});await say('해가 떠올랐어요. 따뜻했어요. 꼭 네 등처럼.');await wait(1.6);await fade(2.2);
  // 다시 봄
  Object.assign(HL,{v:'spring',sky:'spring',sun:undefined,petOn:0,kidP:'stand',kidM:'sad',kx:-90,shoe:0});G.parts=[];await wait(1.2);await seasonCard('다시, 봄','');SND.music('dusk');await unfade(2);await wait(1);await say('봄이 다시 왔어요. 나무에 꽃이 피고, 바다는 여전히 파래요.');await say('나는 이제 혼자 걸어요. 그런데 이상하죠.');
  HL.walk=1;G.cam.x=0;for(let i=0;i<9;i++){await wait(.55);HL.step.push({x:HL.kx+46,t:G.t,i});SND.note(TUNE[i])}HL.walk=0;HL.kidP='stand';await wait(.6);await say('내 발자국 옆에, 자꾸 작은 발자국이 보이는 것 같아요.');HL.shoe=1;HL.kidM='wow';await wait(.6);await say('그날 아침, 내 신발 한 짝이 조금 축축했어요.');await say('아침 이슬 때문이었을까요?');HL.kidM='happy';SND.note(81);await wait(.5);photo('다시 봄, 너와 걷는 길',HL.kx+20,-90,480);await wait(1.4);await fade(1.4)}
async function together(){
  await hillStart();await say('해가 떠오르자, 눈밭이 온통 금빛이 됐어요.');HL.sun=0;const t0=G.t;await until(()=>{HL.sun=ease(Math.min(1,(G.t-t0)/3.5));return G.t-t0>3.5});HL.pm='happy';HL.wag=1;SND.play('voice');await say(isDog()?'멍. (조금만 더 걷자.)':'야옹. (아직 갈 데가 많잖아.)',N());HL.kidM='happy';await say(`${J(N(),'이/가')} 내 무릎에서 내려와, 눈 위에 발자국을 찍었어요.`);
  SND.music('dusk');HL.kidP='stand';HL.walk=1;HL.wk=1;for(let i=0;i<10;i++){await wait(.5);HL.step.push({x:HL.kx+20,t:G.t,i});SND.note(TUNE[i])}photo('천천히, 오래오래 함께',HL.kx+30,-80,460);await say('빠르지 않아도 괜찮아요. 멀리 못 가도 괜찮아요.');await say('우리는 천천히, 오래오래 함께 걸었어요.');await fade(1.6);HL.walk=HL.wk=0}

/* 편지와 앨범 */
function letter(){
  for(const k of['hud','menu'])show(k,false);buttons();SND.music('home');$('veil').classList.remove('on');G.scene=HL;$('leN').textContent=J(N(),'에게/에게');$('leT').value=G.letter||'';$('leE').textContent='';show('letter');$('letter').scrollTop=0;cls?.letterOpen?.()}
function wireLetter(){
  const T=['우리가 가장 신났던 순간은…','너한테 꼭 하고 싶은 말은…','네가 나에게 가르쳐 준 건…','다시 만난다면 제일 먼저…'];$('leH').replaceChildren(...T.map(t=>{const b=document.createElement('button');b.type='button';b.textContent=t;b.onclick=()=>{const a=$('leT');a.value+=(a.value&&!a.value.endsWith('\n')?'\n':'')+t.replace('…',' ');a.focus();a.dispatchEvent(new Event('input'))};return b}));
  $('leT').addEventListener('input',()=>{G.letter=$('leT').value;clearTimeout(wireLetter.t);wireLetter.t=setTimeout(()=>save(),500)});
  $('leG').onclick=()=>{G.letter=$('leT').value.trim();if(G.letter.length<5){$('leE').textContent='한 문장이라도 좋아요. 마음을 적어 봐요.';$('leT').focus();return}save();cls?.sendLetter?.(G.letter);show('letter',false);album(1)}}
