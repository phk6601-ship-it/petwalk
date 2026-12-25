/* ───────── 8-2. 간식, 옷장, 도장, 길 위의 장난 ───────── */
const SNACK={spring:'berry',summer:'fish',autumn:'sweet'},SNAME={berry:'딸기',fish:'물고기',sweet:'고구마'};
const snackImg=k=>k==='fish'?IT.fish[0][0]:IT[k];
const icon=k=>{const m=icon.m||(icon.m={});return m[k]||(m[k]=(Array.isArray(IT[k])?snackImg(k):IT[k]).toDataURL())};
const snackKey=()=>{const s=G.snack;return[SNACK[F.w],'sweet','fish','berry'].find(k=>s[k]>0)};
function snackBtn(){const k=G.foodOn&&F.free&&snackKey();$('bF').hidden=!k;if(k){$('bFi').src=icon(k);$('bFn').textContent=G.snack[k];$('bF').setAttribute('aria-label',SNAME[k]+' 주기')}}
/* 새 이야기를 시작할 때 비우는 것들 */
const fresh=()=>({photos:[],secrets:new Set(),berries:0,gems:0,wish:'',letter:'',done:0,snack:{berry:0,fish:0,sweet:0},own:new Set(),stamps:new Set(),stat:{fed:0}});
Object.assign(G,fresh());

/* 간식 던져 주기 */
F.feed=function(){const k=snackKey();if(!k||!this.free||talk||this.mode!=='walk'||this.toss||pet.st==='eat'||this.blocked)return;
  if(Math.abs(pet.x-kid.x)>330){this.call();return}
  G.snack[k]--;G.stat.fed++;snackBtn();kid.dir=pet.x>kid.x?1:-1;this.toss={k,t:0,x0:kid.x+kid.dir*22,T:this.slow?.75:.5};pet.st='eat';pet.eat=0;pet.hold=null;pet.y=Math.min(0,pet.y);pet.dir=-kid.dir;pet.mood='wow';SND.play('throw')};
F.stepToss=function(dt){const q=this.toss;if(!q)return;q.t+=dt/q.T;if(q.t<1)return;this.toss=null;if(pet.st!=='eat')return;
  const cat=!isDog();pet.eat=1;
  if(this.slow){pet.t=G.t+3.4;pet.next=0;pop(pet.x,-105,'오물오물','#7a4a14',11);SND.play('munch');if(!G.stat.slow){G.stat.slow=1;note(`이가 약해졌나 봐요. ${J(N(),'은/는')} 작은 간식 하나도 오래오래 씹어 먹어요.`,4)}}
  else if(cat&&Math.random()<.5){pet.eat=.5;pet.t=G.t+1;pop(pet.x,-115,'흥.','#7a4a14',20)}
  else{pet.t=G.t+1.1;pop(pet.x,-120,cat?'냠.':'냠!','#c8303a',30);SND.play('munch');hearts(pet.x,-90,5)}
  if(G.stat.fed===1)setTimeout(()=>{if(G.scene===F&&pet.st==='eat')photo('첫 간식을 나눠 먹은 날',(kid.x+pet.x)/2,-70,400)},260);
  if(G.stat.fed===5&&!this.slow)note(`${J(N(),'이/가')} 간식 주머니를 외웠어요. 자꾸 킁킁거려요.`,3)};
F.drawToss=function(){const q=this.toss;if(!q)return;const t=q.t;spr(turned('ts'+q.k,snackImg(q.k),(t*24|0)%40),X(lerp(q.x0,pet.x-kid.dir*26,t)),Y(lerp(-62,pet.y-46,t)-Math.sin(t*Math.PI)*70))};
/* 간식을 먹고, 식빵을 굽고, 털을 고르고, 나뭇가지를 자랑하는 동안의 움직임. 목표 자리를 돌려준다 */
F.petExtra=function(p,dt){const slow=this.slow;
  if(p.st==='eat'){p.dir=kid.x>p.x?1:-1;if(!p.eat){p.pose='stand';p.mood='wow';const q=this.toss;if(!q){p.st='follow'}else if(q.t>.45&&!slow&&isDog()&&p.y===0&&!p.vy)p.vy=-330;return null}
    if(p.eat===.5){p.pose='sit';p.mood='smug';p.dir*=-1;if(G.t>p.t){p.eat=1;p.t=G.t+1;pop(p.x,-115,'…냠.','#c8303a',20);SND.play('munch');hearts(p.x,-90,4)}return null}
    p.pose='sit';p.mood=slow?(G.t*2.2&1?'closed':'tired'):'happy';if(Math.random()<dt*7)part({x:p.x+p.dir*24,y:-40,vx:rand(-30,30),vy:-20,g:400,life:.5,s:3,col:'#e8a060'});if(slow&&G.t>(p.next||0)){p.next=G.t+1;SND.play('munch')}
    if(G.t>p.t){p.st='follow';p.mood='happy';p.t=G.t+1.4;hearts(p.x,-90,slow?6:3);SND.play(slow?'purr':'voice');this.next=G.t+6}return null}
  if(p.st==='loaf'){const l=p.log;p.pose='sleep';p.mood='smug';if(!p.lf){if(Math.abs(l.x-p.x)>64)return l.x;p.lf=.01;p.lx=p.x;SND.play('jump')}
    if(p.lf<1){p.lf=Math.min(1,p.lf+dt*3);p.x=lerp(p.lx,l.x,p.lf);p.y=-35*p.lf-Math.sin(p.lf*Math.PI)*34;p.pose='air';if(p.lf===1){SND.play('land');pop(l.x,-120,'(식빵 굽는 중)','#7a4a14',20);if(!G.stat.loaf){G.stat.loaf=1;note(`통나무가 마음에 들었나 봐요. ${J(N(),'은/는')} 불러야 내려와요.`,3.6)}}}
    p.vx=0;if(p.lf===1&&(G.t>p.t||Math.abs(kid.x-p.x)>G.VW*.55)){p.st='called';p.lf=0;pop(p.x,-130,'(같이 가!)','#7a4a14',20)}return null}
  if(p.st==='groom'){p.pose='sit';p.lick=G.t*3.4&1;p.mood=p.lick?'closed':'normal';if(kid.vx||G.t>p.t){p.st='follow';p.lick=0;p.mood='normal'}return null}
  if(p.st==='stick'){p.mood='happy';p.hold=HOLD.branch;if(G.t>p.t){p.hold=null;p.st='follow';p.mood='normal';pop(p.x,-110,'툭','#7a4a14',11);SND.play('land')}return kid.x+(kid.dir>0?150:-150)}
  return undefined};
/* 심심할 때 무엇을 할지: 강아지와 고양이가 다르다 */
F.whim=function(p){const dog=isDog(),l=!dog&&this.logs.find(l=>l.x>p.x+40&&l.x-p.x<330&&l!==p.log);
  if(l&&kid.vx&&Math.random()<.75){p.log=l;p.lf=0;return'loaf'}
  return pick(dog?(kid.vx?['butterfly','stick','toot','tail']:['tail','toot','sit']):(kid.vx?['butterfly','butterfly','toot']:['groom','groom','sit','toot']))};
const WHIM={butterfly:2.4,tail:1.7,toot:1.5,sit:2.6,loaf:9,groom:3.4,stick:4.5};

/* 모은 만큼 옷장에 새 물건이 생긴다 */
const GIFTS=[[10,'crown','꽃관'],[24,'cape','작은 망토'],[40,'bell','방울']];
const WEARS=[['hat','밀짚모자'],['crown','꽃관'],['glasses','동그란 안경'],['scarf','빨간 목도리'],['cape','작은 망토'],['bell','방울']];
function putOn(k,v=1){PET.wear[k]=v;if(v&&k==='hat')PET.wear.crown=0;if(v&&k==='crown')PET.wear.hat=0}
function gifts(){for(const[n,k,nm]of GIFTS)if(G.berries>=n&&!G.own.has(k)){G.own.add(k);putOn(k);SND.play('big');burst(pet.x,-70,24,{col:['#ffe48a','#f59bb0','#fff']});pet.mood='happy';pet.t=G.t+2;note(`${n}개를 모았어요! ${J(N(),'에게/에게')} ${nm} 선물. 옷장에서 갈아입힐 수 있어요.`,4.6);save();return}}
function closet(){show('menu',false);show('closet');const d=()=>{const c=$('clP'),q=frontSpr('happy');c.width=q.width;c.height=q.height;c.getContext('2d').drawImage(q,0,0);$('clL').replaceChildren(...WEARS.filter(([k])=>G.own.has(k)).map(([k,nm])=>{const b=document.createElement('button'),m=new Image(),t=document.createElement('span');b.type='button';b.setAttribute('aria-pressed',!!PET.wear[k]);m.src=icon(k);m.alt='';t.textContent=nm;b.append(m,t);b.onclick=()=>{putOn(k,PET.wear[k]?0:1);SND.play(k==='bell'?'bell':'pop');d();save()};return b}))};d()}

/* 도장: 봄과 여름이 끝날 때만 보여 준다. 마지막 앨범에는 넣지 않는다 */
const STAMPS=[
  ['s0','봄','첫 여행 단짝','봄 숲을 끝까지 함께 걷기','heart'],['s1','봄','공중 잡기 명수','공을 공중에서 네 번 넘게 잡기','ball'],['s2','봄','살금살금 달인','한 번 넘게 들키지 않고 신발 되찾기','shoe'],
  ['s3','봄','킁킁 박사','헛파기 두 번 안에 보물 찾기','paw3'],['s4','봄','거품 대장','털 때마다 손을 떼서 피하기','sponge'],['s5','봄','광차 에이스','광차에서 거의 부딪히지 않기','gem0'],['s6','봄','간식 배달부','간식을 다섯 번 넘게 나눠 주기','berry'],
  ['m0','여름','바다를 건넌 단짝','여름 바다를 끝까지 함께 보내기','heart'],['m1','여름','낚시왕','물고기 점수 45점 넘기','fish'],['m2','여름','파도 위의 단짝','파도에서 거의 부딪히지 않기','ring'],['m3','여름','별 기억왕','별자리를 거의 틀리지 않고 잇기','goldstar'],['m4','여름','비밀 탐험가','비밀 장소 네 곳 넘게 찾기','shell']];
const stampSrc=k=>{const m=/^(paw|gem)(\d)$/.exec(k);if(m)return IT[m[1]][+m[2]].toDataURL();return icon(k)};
const earn=(id,ok=true)=>{if(ok)G.stamps.add(id)};
function stampList(season,all){$('stL').replaceChildren(...STAMPS.filter(s=>(!season||s[1]===season)&&(all||G.stamps.has(s[0]))).map((s,i)=>{const on=G.stamps.has(s[0]),d=document.createElement('div'),b=document.createElement('i'),m=new Image(),t=document.createElement('b'),p=document.createElement('span');d.className='stp'+(on?' on':'');d.style.setProperty('--i',i);d.style.setProperty('--r',[-5,3,-2,6,-4,2,5][i%7]+'deg');m.src=stampSrc(s[4]);m.alt='';b.append(m);t.textContent=s[2];p.textContent=s[3];d.append(b,t,p);return d}))}
async function stampCard(season){
  earn(season==='봄'?'s0':'m0');if(season==='봄'){earn('s6',G.stat.fed>=5);earn('s5',C.hits<=2&&C.x>=C.end)}else earn('m4',G.secrets.size>=4);save();
  buttons();show('hud',false);$('stT').textContent=season+' 여행 도장';stampList(season);const n=$('stL').children.length;$('stN').textContent=n>1?`${J(N(),'과/와')} 함께 도장 ${n}개를 모았어요.`:`${J(N(),'과/와')} 함께 첫 도장을 찍었어요.`;stampCard.ok=0;$('stB').textContent='좋아요';show('stamps');
  try{for(let i=0;i<n;i++){await wait(.28);SND.play('land')}SND.play('yay');await until(()=>stampCard.ok)}finally{show('stamps',false)}}
function stampBook(){show('menu',false);$('stT').textContent='여행 도장';stampList('',1);$('stN').textContent=`지금까지 ${G.stamps.size}개를 모았어요.`;$('stB').textContent='돌아가기';show('stamps')}

/* 길 위의 장난: 물웅덩이, 모래성, 낙엽 길 */
F.stepGim=function(dt){const air=kid.y<0,land=this.wasAir&&!air;this.wasAir=air;
  for(const g of this.gim||[]){
    if(g.k==='puddle'){const on=!air&&Math.abs(kid.x-g.x)<g.w;
      if(on&&land){g.n=(g.n||0)+1;g.sp=G.t;SND.play('splash');G.shake=4;burst(kid.x,-4,26,{col:['#ffffff','#a5def2','#6cc4e8'],v:300,up:210,g:900});pop(kid.x,-175,'첨벙!','#1f6a72',30);kid.mood='happy';setTimeout(()=>kid.mood==='happy'&&(kid.mood='normal'),900);
        if(pet.st==='follow'&&Math.abs(pet.x-kid.x)<260){if(isDog()){pet.vy=-440;pet.mood='happy';pet.t=G.t+1.6;SND.play('voice')}else{pet.mood='grumpy';pet.t=G.t+1.6;pop(pet.x,-120,'(…튀었잖아.)','#7a4a14',20)}}}
      else if(on&&kid.vx&&G.t>(g.s||0)){g.s=G.t+.24;g.sp=G.t;SND.play('bub');burst(kid.x,-2,4,{col:['#ffffff','#a5def2'],v:110,up:70,g:700});if(!G.stat.pud){G.stat.pud=1;note('물웅덩이예요! 폴짝 뛰어들어 볼까요?',2.6)}}
      if(pet.y===0&&Math.abs(pet.x-g.x)<g.w&&Math.abs(pet.vx)>40&&G.t>(g.p||0)){g.p=G.t+.2;burst(pet.x,-2,3,{col:['#ffffff','#a5def2'],v:100,up:60,g:700})}}
    else if(g.k==='castle'){if(!g.st&&Math.abs(pet.x-g.x)<30&&pet.st!=='pose'){g.st=1;g.t=G.t;SND.play('dig');SND.play('land');G.shake=6;burst(g.x,-40,26,{col:['#f2d494','#dcb06c','#fff0c4'],v:240,g:700});kid.mood='wow';setTimeout(()=>kid.mood==='wow'&&(kid.mood='normal'),1300);pet.mood=isDog()?'happy':'smug';pet.t=G.t+2.2;note((isDog()?'신나게 달리다가 모래성을 밟아 버렸어요!':'앞발로 톡. 모래성이 와르르 무너졌어요!')+' 눌러서 다시 쌓아 볼까요?',4)}}
    else if(g.k==='leaves')for(const o of[kid,pet])if(o.y===0&&o.x>g.x&&o.x<g.b&&Math.abs(o.vx)>40&&G.t>(o.lfT||0)){o.lfT=G.t+.13;SND.play('leaf');for(let i=0;i<3;i++)part({k:'leaf',i:Math.floor(rand(3)),x:o.x+rand(-20,20),y:-6,vx:-Math.sign(o.vx)*rand(10,70),vy:-rand(60,190),g:260,vr:5,life:1.1,floor:4})}}};
F.tapGim=function(wx,wy){const g=(this.gim||[]).find(g=>g.k==='castle'&&g.st===1&&Math.abs(wx-g.x)<90&&wy>-130&&wy<50);if(!g||!this.free)return false;g.n=(g.n||0)+1;SND.play('rub');SND.play('land');burst(g.x,-20-g.n*14,8,{col:['#f2d494','#fff0c4'],v:120,g:600});
  if(g.n>=4){g.st=2;SND.play('yay');hearts(g.x,-120,7);note('둘이 함께 다시 쌓은 모래성이에요. 이번에는 깃발도 달았어요!',3.4);G.berries+=2;hud();gifts()}return true};
F.drawGim=function(){const gy=G.gy,L=G.cam.x-G.VW/2-200,R=G.cam.x+G.VW/2+200;for(const g of this.gim||[]){
  if(g.k==='puddle'){if(g.x<L||g.x>R)continue;const x=X(g.x),w=Math.round(g.w/U)+4;for(let j=-4;j<=4;j++){const q=Math.round(Math.sqrt(1-(j/4.6)**2)*w);box(Math.abs(j)>3?'#4a7f9c':'#6cbce0',x-q,gy+13+j,q*2,1)}box('#d6f2ff',x-w*.5,gy+11,w*.45,1);box('#a5def2',x+w*.1,gy+14,w*.5,1);const a=G.t-(g.sp??-9);if(a<.7){const q=Math.round(a*w*1.1);box('#ffffff',x-q,gy+12,3,1);box('#ffffff',x+q-3,gy+12,3,1);box('#ffffff',x-(q>>1),gy+15,3,1);box('#ffffff',x+(q>>1),gy+10,3,1)}}
  else if(g.k==='castle'){if(g.x<L||g.x>R)continue;const im=IT.castle[g.st],x=X(g.x);if(g.st===1&&g.n){cx.save();cx.beginPath();cx.rect(x-40,gy+12-g.n*13,80,g.n*13+2);cx.clip();spr(IT.castle[0],x,gy+12);cx.restore()}else spr(im,x,gy+12);if(g.st===1)twinkle(x+20,gy-14)}
  else if(g.k==='leaves'){const a=Math.max(L,g.x),b=Math.min(R,g.b);for(let x=Math.ceil(a/11)*11;x<b;x+=11){const h=Math.imul(x|0,2654435761)>>>0;spr(LEAFS[h%3][h>>3&1],X(x+(h>>6)%9),gy+7+((h>>9)%9))}}}};
