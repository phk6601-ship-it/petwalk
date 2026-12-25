/* ───────── 9. 처음 화면·꾸미기·앨범·차림표 ───────── */
const bare=()=>{show('hud');$('hud').classList.add('bare')};
const fade=async(s=.45)=>{$('note').classList.remove('on');hint('');$('veil').style.transitionDuration=s+'s';$('veil').classList.add('on');await wait(s+.05)};
const unfade=async(s=.45)=>{$('veil').style.transitionDuration=s+'s';$('veil').classList.remove('on');await wait(s*.6)};
function hud(){$('hB').textContent=G.berries;const it=WORLDS[F.w]?.item;if(it)$('hI').src=icon(it);$('hS').textContent=G.secrets.size+'/9';const c=G.scene===C;$('hud').classList.remove('bare');$('hud').classList.toggle('cart',c);$('hG').textContent=c?C.got:0}
/* 꾸미기 화면 */
const E={ownParts:1,mood:'normal',m:0,update(){if(E.m&&G.t>E.m){E.m=0;E.mood='normal'}},press(x,y){const[a,b]=E.at();if(Math.hypot(x-a,y-b)<190){E.mood='happy';E.m=G.t+1.1;hearts(a,b-90,5);SND.play(Math.random()<.5?'purr':'voice')}},
  at(){const r=$('make').getBoundingClientRect(),side=innerWidth>innerHeight;return side?[r.left/2/G.S,Math.max(150,G.VH/2-62)]:[G.VW/2,Math.max(142,r.top/G.S-225)]},
  draw(){const[a,b]=E.at(),x=Math.round(a/U),y=Math.round(b/U),g=y+86;cx.drawImage(ART.sky,0,0);tile(ART.far,120,g-108);tile(ART.mid,300,g-158);spr(ART.tree[4],x-92,g+4);spr(ART.tree[0],x+96,g+4);tile(ART.ground,0,g-4);if(g+236<G.PH)box('#3b2338',0,g+236,G.PW,G.PH);spr(ART.bush[0],x-62,g+8);spr(ART.bush[1],x+68,g+8);box('rgba(43,32,56,.25)',x-34,y+96,68,3);
    spr(frontSpr(G.t%3.9<.13&&!E.m?'closed':E.mood,{ear:E.m&&(G.t*8&1)?1:0}),x,y+(E.m&&(G.t*8&1)?-2:0));drawParts(v=>Math.round(v/U),v=>Math.round(v/U))}};
function swatches(id,arr,key,html){const el=$(id);el.innerHTML=arr.map((v,i)=>`<button type="button" data-i="${i}" aria-pressed="${PET[key]===i}">${html(v,i)}</button>`).join('');el.onclick=e=>{const b=e.target.closest('button');if(!b)return;PET[key]=+b.dataset.i;[...el.children].forEach(c=>c.setAttribute('aria-pressed',c===b));SND.play('pop')}}
const NAMES=['콩이','보리','초코','모카','두부','구름','호두','망고','치즈','까미','루루','감자'];
function make(){
  chapter(async()=>{G.scene=E;show('title',false);show('album',false);show('hud',false);buttons();$('veil').classList.remove('on');SND.music('forest');PET.wear=bareWear();Object.assign(PET,{grow:.72,old:0,mud:0});show('make');
    const kinds=()=>{for(const k of['dog','cat'])$('k-'+k).setAttribute('aria-pressed',PET.kind===k)};kinds();for(const k of['dog','cat'])$('k-'+k).onclick=()=>{PET.kind=k;kinds();SND.init();SND.play('voice');E.mood='happy';E.m=G.t+1};
    swatches('sF',FURS,'fur',f=>`<i style="background:${f[1][2]}"></i><span>${f[0]}</span>`);swatches('sM',MARKS,'mark',m=>`<span>${m}</span>`);swatches('sC',COLLARS,'collar',(c,i)=>`<i style="background:${c[2]}"></i><span class="sr">목줄 ${i+1}</span>`);$('nm').value=PET.name})}
$('nmR').onclick=()=>{$('nm').value=pick(NAMES.filter(n=>n!==$('nm').value));SND.play('pop')};
$('make').addEventListener('submit',e=>{e.preventDefault();SND.init();PET.name=$('nm').value.trim().slice(0,6)||'콩이';document.activeElement?.blur();show('make',false);Object.assign(G,fresh());go(0)});
/* 장면 고르기: 자란 정도, 나이, 꾸밈을 그 장면에 맞춘다 */
const PARTS=[['숲 산책과 공놀이',()=>forest(0)],['살금살금 신발 도둑',()=>forest(1)],['킁킁 보물찾기',()=>forest(2)],['목욕 소동',()=>forest(3)],['두근두근 광차',cart],['노을 언덕',dusk],
  ['바닷가와 물고기',()=>summer(0)],['파도 타기',()=>summer(1)],['부르면 달려와',()=>summer(2)],['별자리와 소원',()=>summer(3)],
  ['낙엽 더미',()=>autumn(0)],['연날리기',()=>autumn(1)],['다리 놓기',()=>autumn(2)],['돌봐 주기',()=>autumn(3)],['겨울 집',()=>winter(0)],['눈길 산책',()=>winter(1)],['언덕',()=>winter(2)],['편지와 앨범',letter]];
const GROW=[.72,.78,.84,.9,.95,1,1.2,1.2,1.2,1.2,1,1,1,1,.9,.9,.9,.9];
function go(i){for(const k of['title','make','album','menu','letter','season','stamps','closet'])show(k,false);G.paused=false;chapter(async()=>{$('veil').style.transitionDuration='0s';$('veil').classList.remove('on');PET.grow=GROW[i];PET.old=i<10?0:i<14?1:2;PET.mud=0;{const W3=['hat','scarf','glasses'];if(i<3)for(const k of W3){PET.wear[k]=0;G.own.delete(k)}else if(!G.own.has('hat'))for(const k of W3){G.own.add(k);PET.wear[k]=1;PET.wear.crown=0}}$('bA').classList.remove('glow');F.tug=F.toss=null;F.waitTap=0;kid.shoe=true;kid.arms='';kid.mood='normal';pet.gone=0;pet.behind=0;save(i);G.ci=i;cls?.mark?.(i);await PARTS[i][1]()})}
$('mList').innerHTML=[['봄',0,6],['여름',6,10],['가을',10,14],['겨울',14,18]].map(([t,a,b])=>`<h3>${t}</h3>`+PARTS.slice(a,b).map((p,i)=>`<button type="button" data-i="${a+i}">${p[0]}</button>`).join('')).join('');$('mList').onclick=e=>{const b=e.target.closest('button');if(b)go(+b.dataset.i)};
$('mAl').onclick=()=>{show('menu',false);album(0)};
$('mCl').onclick=closet;$('mSt').onclick=stampBook;$('clB').onclick=()=>{show('closet',false);show('menu')};$('stB').onclick=()=>{if($('stB').textContent==='좋아요'){stampCard.ok=1;return}show('stamps',false);show('menu')};
$('menuB').onclick=()=>{G.paused=true;show('mCl',G.own.size>0&&G.scene!==B&&(G.ci|0)<16);show('mSt',G.stamps.size>0&&(G.ci|0)<14);show('mPick',!cls?.on);show('menu');$('mGo').focus()};$('mGo').onclick=()=>{show('menu',false);G.paused=false};$('mNew').onclick=()=>{show('menu',false);G.paused=false;make()};
$('mS').onclick=()=>{SND.init();const on=SND.toggle();$('mS').textContent=on?'소리 끄기':'소리 켜기'};
/* 앨범 (end=1이면 이야기가 끝난 뒤) */
function album(end){show('album');show('letter',false);$('alT').textContent=end?`${N()}와 걸은 길`.replace(/^(.*)와 /,(_,n)=>J(n,'과/와')+' '):`${N()}의 앨범`;$('alP').replaceChildren(...G.photos.map(p=>{const f=document.createElement('figure'),m=new Image(),c=document.createElement('figcaption');m.src=p.src;m.alt=p.cap;c.textContent=p.cap;f.append(m,c);return f}));
  $('alN').textContent=`${G.photos.length}장의 사진, 비밀 장소 ${G.secrets.size}곳, 주워 모은 것 ${G.berries+(G.gems||0)}개`;show('alL',!!G.letter&&!!end);$('alL').textContent=G.letter||'';for(const k of['alR','alA','alC'])show(k,!!end);show('alB',!end);save();$('album').scrollTop=0}
$('alB').onclick=()=>{show('album',false);G.paused=false};$('alR').onclick=()=>{show('album',false);letter()};$('alA').onclick=()=>{show('album',false);G.photos=[];make()};
wireLetter();
/* 처음 화면 */
const T={update(){if(Math.random()<.05)part({k:'petal',x:G.cam.x+rand(-G.VW/2,G.VW/2+200),y:-G.VH*.6,vx:-45,vy:55,vr:2,life:11,s:rand(4,8),col:pick(['#f7c3cb','#fde3e4','#f2a6b6'])});G.cam.x+=1.1;kid.x=G.cam.x+(G.VW>G.VH?G.VW*.12:-40);kid.ph+=.11;pet.x=kid.x+110+Math.sin(G.t*.8)*20;pet.ph+=.2;pet.y=0;pet.dir=1;kid.vx=90;pet.vx=150;if(G.cam.x>5000)G.cam.x=1100},
  draw(){const m=F.mode;F.mode='title';F.holes=[];F.pops=[];F.draw();F.mode=m}};
function title(){chapter(async()=>{F.build();F.logs=[];F.berries=[];F.reset(1100);kid.y=0;pet.mood='happy';pet.wag=.8;G.scene=T;show('title');const s=load();if(s&&s.pet&&s.ch!==undefined&&s.pet.name){PET={...newPet(),...s.pet,wear:{...bareWear(),...s.pet.wear}};Object.assign(G,{snack:{berry:0,fish:0,sweet:0,...s.snack},own:new Set(s.own||[]),stamps:new Set(s.stamps||[]),stat:{fed:0,...s.stat}});Object.assign(G,{photos:s.photos||[],berries:s.berries||0,gems:s.gems||0,wish:s.wish||'',letter:s.letter||'',done:s.done||0});G.secrets=new Set(s.secrets||[]);$('tC').hidden=false;const i=typeof s.ch==='number'?s.ch:0;$('tC').textContent=`${J(N(),'과/와')} 이어서 하기`;$('tC').onclick=()=>{SND.init();go(i)}}})}
$('tS').onclick=()=>{SND.init();make()};

resize();document.fonts?.load('11px Galmuri11','가').then(()=>{for(const k in TXT)delete TXT[k]}).catch(()=>{});addEventListener('resize',resize);
requestAnimationFrame(frame);cls=mkClass();cls?cls.start():title();
