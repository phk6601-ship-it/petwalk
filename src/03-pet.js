/* ───────── 3. 반려동물·아이·물건 도트 ───────── */
// 선, 어두움, 중간, 밝음, 배
const FURS=[['크림',['#8a5a3c','#d9ac6c','#f0d090','#fbe8bb','#fff8e4']],['캐러멜',['#7a3b22','#b8642c','#dc8c3e','#f2b05c','#fdeacb']],['초콜릿',['#3d2026','#6b3d30','#8f5840','#b07a54','#ecccaa']],['눈송이',['#8a7f96','#cfc6d6','#f0eaee','#ffffff','#ffffff']],['안개',['#434a66','#7b84a0','#a3adc4','#c8d0de','#f4f5f8']],['까망',['#1b1828','#332f45','#4b475e','#68647d','#e4dde4']]];
const MARKS=['민무늬','얼룩','줄무늬','양말'];
const COLLARS=[['#7a1f2b','#b5303a','#e5484d','#ff8a7a'],['#14474f','#1f7a7a','#35b0a0','#8fe3cb'],['#7a4a14','#c98a22','#f5c13c','#ffe88f'],['#3b2a6b','#5f4aa8','#8a74d8','#c3b3f5']];
const RED=COLLARS[0],STRAW=['#8a5a24','#cf9a45','#efc76b','#fbe6a0'];
const CAPE=['#1f3a6a','#3560a0','#4f86cc','#9cc4f0'],BLOSSOM=[['#ff8fae','#ffe36b'],['#ffffff','#ffc04d'],['#ffd84d','#d9743a'],['#c9a5f0','#ffffff']];
const bareWear=()=>({hat:0,scarf:0,glasses:0,crown:0,cape:0,bell:0});
const newPet=()=>({kind:'dog',fur:1,mark:3,collar:0,name:'콩이',wear:bareWear(),grow:.72});
let PET=newPet();
const isDog=()=>PET.kind==='dog',stage=()=>PET.grow<.8?0:PET.grow<.93?1:PET.grow<1.1?2:3;
const GEO=[{L:11,r:5,y:-9,hx:8,hy:-18,a:9,b:8,w:1.7},{L:14,r:5.8,y:-11,hx:10,hy:-21,a:9.4,b:8.4,w:1.9},{L:18,r:6.8,y:-14,hx:13,hy:-26,a:10,b:9,w:2.2},{L:27,r:9.4,y:-20,hx:19,hy:-36,a:11.6,b:10.4,w:3}];
const SPR={};let sprN=0;
const cached=(key,f)=>SPR[key]||(sprN++>900&&(sprN=0,Object.keys(SPR).forEach(k=>delete SPR[k])),SPR[key]=f());
/* 나이가 들면 털빛이 옅어지고 얼굴이 하얘진다 */
const furNow=()=>{const f=FURS[PET.fur][1];return PET.old?cached('fur'+PET.fur+PET.old,()=>f.map((c,i)=>i&&i<4?mixHex(c,'#c9c2cc',PET.old*.13):c)):f};
const gray=(x,y)=>((Math.imul(x*73856093^y*19349663,2654435761)>>>0)%100)<16;   // 드문드문 난 흰 털
const mixHex=(a,b,t)=>'#'+rgb(a).map((v,i)=>Math.round(lerp(v,rgb(b)[i],t)).toString(16).padStart(2,'0')).join('');
const look=()=>`${PET.kind}${PET.fur}${PET.mark}${PET.collar}${PET.wear.hat|0}${PET.wear.scarf|0}${PET.wear.glasses|0}${PET.wear.crown|0}${PET.wear.cape|0}${PET.wear.bell|0}${PET.mud|0}${PET.old|0}`;
/* 옆모습 한 장. pose: stand walk run air sit sleep dig, f: 장 번호 */
function petSpr(pose,f,mood,wag,st=stage()){return cached(`p${look()}${pose}${f}${mood}${wag}${st}`,()=>{
  const g=GEO[st],F=furNow(),dog=isDog(),lite=F[4],far=[F[0],F[1],F[1],F[1]],LT=[F[0],shadeHex(lite,-.12),lite,lite],p=new Px(112,94,52,84),m=PET.mark;
  let by=g.y,hx=g.hx,hy=g.hy,lean=0;
  const rear=-g.L*.52,front=g.L*.42;
  const leg=(x,dx,l,r)=>{p.cap(x,by+1,x+dx,-2-l,g.w+.5,g.w,r,{dk:0,lt:0});const paw=m===3&&r!==far?LT:r;p.ell(x+dx+1,-1.4-l,g.w+1,1.5,paw,{dk:0,lt:1})};
  const tail=(x,y)=>{const t=[-3,0,3][wag+1],n=st+1;if(dog){p.cap(x,y,x-4-n,y-5-n+Math.abs(t)*.3,2,1.8,F,{dk:0,lt:1});p.cap(x-4-n,y-5-n,x-4-n+t,y-10-n*1.5,1.8,1.3,F,{dk:0,lt:1});if(m===3)p.ell(x-4-n+t,y-10-n*1.5,1.6,1.8,LT,{line:false,dk:0})}else{const q=x-6-n;p.cap(x,y,q,y-1,1.5,1.4,F,{dk:0,lt:0});p.cap(q,y-1,q-1+t*.5,y-9-n*2,1.4,1.4,F,{dk:0,lt:0});p.cap(q-1+t*.5,y-9-n*2,q+2+t,y-13-n*2,1.4,1.1,m===3?LT:F,{dk:0,lt:0})}};
  const stripes=S=>{if(m===2)p.tint(S,(x,y,c)=>y<by+1&&((x-y*.3+200|0)%5)<2?F[1]:null);if(m===1)p.tint(S,(x,y)=>((x-rear-1)/5.2)**2+((y-by+2.5)/4)**2<1||((x-front+3)/3)**2+((y-by-1)/2.6)**2<1?F[1]:null);if(m===3||m===1)p.tint(S,(x,y)=>y>by+g.r*.45?lite:null)};
  if(pose==='sit'){
    hy=g.y-g.r-g.b*.95;hx=3+st;tail(-g.L*.5,-3);leg(5+st,0,0,far);
    const S=p.poly([[-g.L*.55,0],[-g.L*.62,-7],[-g.L*.3,g.y-g.r],[2,hy+4],[8+st,hy+6],[8+st,-6],[5,0]],F,{dk:1,lt:2});stripes(S);if(m===3)p.tint(S,(x,y)=>x>3&&y<-5?lite:null);
    p.ell(-g.L*.28,-4.4,g.L*.3,4.6,F,{dk:1,lt:1});if(PET.wear.cape)p.poly([[4+st,hy+g.b*.7],[-g.L*.3,g.y-g.r-1.4],[-g.L*.68,-7],[-g.L*.62,-1],[-g.L*.16,-5],[3,hy+g.b*1.9]],CAPE,{dk:1,lt:1});by=-9-st;if(f)p.cap(4+st,by+1,hx+g.a*.55,hy+g.b*.95,g.w+.4,g.w,m===3?LT:F,{dk:0,lt:1});else leg(3+st,0,0,F);p.ell(-g.L*.1,-1.4,3.4,1.5,m===3?LT:F,{dk:0,lt:0})}
  else if(pose==='sleep'){const ty=wag*2;p.cap(-g.L*.7,-3,-g.L*.7-8,-3+Math.min(0,ty),2,1.8,F,{dk:0,lt:1});p.cap(-g.L*.7-8,-3+Math.min(0,ty),-g.L*.7-13,-4-Math.abs(ty)*1.5,1.8,1.2,m===3?LT:F,{dk:0,lt:0});const S=p.poly([[-g.L*.8,0],[-g.L*.85,-6],[-g.L*.4,-g.r*2],[4,-g.r*2],[g.L*.7,-7],[g.L*.8,0]],F,{dk:2,lt:2});stripes(S);p.ell(g.L*.7+3,-1.5,4,1.6,m===3?LT:F,{dk:0,lt:0});if(PET.wear.cape)p.poly([[4,-g.r*2-1],[-g.L*.4,-g.r*2-1.2],[-g.L*.9,-6],[-g.L*.66,-2],[1,-5]],CAPE,{dk:1,lt:1});hx=g.L*.62;hy=-g.b+1}
  else{
    let a,b,c,d,u=0;
    if(pose==='walk'){const X=[3,1,-3,-1],Y=[0,0,0,2],q=i=>[X[(f+i)&3]*(1+st*.2),Y[(f+i)&3]];a=q(0);b=q(2);c=q(2);d=q(0);u=f&1?-1:0}
    else if(pose==='run'){const Q=[[[-6,2],[-4,3],[6,2],[4,1]],[[-2,0],[0,1],[1,0],[-1,2]],[[5,1],[3,0],[-4,2],[-2,1]],[[2,0],[0,0],[1,3],[3,3]]][f&3];[a,c,b,d]=Q;u=[-2,-1,0,-1][f&3];lean=f===0?1:0}
    else if(pose==='air'){a=[-6,1];c=[-4,2];b=[6,3];d=[4,2];u=-1}
    else if(pose==='dig'){a=[-1,0];c=[1,0];b=f?[6,2]:[1,0];d=f?[1,0]:[6,2]}
    else a=b=c=d=[0,0];
    by+=u;hy+=u;if(pose==='dig'){hy+=9+st;hx+=4}
    tail(rear-2,by-g.r*.4);
    leg(rear+3,c[0],c[1],far);leg(front+2.5,d[0],d[1],far);
    const S=p.cap(rear,by+(pose==='dig'?-2:0),front+1,by+(pose==='dig'?2:-.6),g.r,g.r*(dog?1.04:.92),F,{dk:2,lt:2});stripes(S);
    leg(rear,a[0],a[1],F);leg(front,b[0],b[1],F);
    if(PET.wear.cape){const q=pose==='run'||pose==='air'?(f&1?5:3):pose==='walk'?f&1:0;p.poly([[front+1,by-g.r-1.2],[front-2,by+g.r*.2],[rear+4,by+g.r*.5-q],[rear-4-q,by+g.r*.35-q*1.5],[rear-1,by-g.r-1.4]],CAPE,{dk:2,lt:1});const sx=Math.round(rear+g.L*.36),sy=Math.round(by-g.r*.35);p.set(sx,sy-1,'#ffd84d').set(sx-1,sy,'#ffd84d').set(sx,sy,'#fff6c0').set(sx+1,sy,'#ffd84d').set(sx,sy+1,'#ffd84d')}
    // 목
    p.cap(front+1,by-1,hx-2,hy+3,g.r*.78,g.r*.74,F,{line:false,dk:0,lt:0})}
  if(pose!=='sleep'){const cy=hy+g.b-.5,cxx=hx-3;if(PET.wear.scarf){p.cap(cxx-4,cy,cxx+5,cy+1.5,2.2,2.2,RED,{dk:1,lt:1});p.cap(cxx-3,cy+2,cxx-6,cy+9,2,2.2,RED,{dk:0,lt:1});for(const i of[-1,0,1])p.set(cxx-5.5+i,cy+7,'#fffbe8')}else{p.cap(cxx-4,cy-.4,cxx+5,cy+.8,1.3,1.3,COLLARS[PET.collar],{dk:0,lt:1});p.ell(cxx+4,cy+3,1.5,1.5,STRAW,{dk:0,lt:1})}if(PET.wear.bell){const q=Math.round(cxx+4),v=Math.round(cy+4);p.ell(q,v,2.7,2.7,STRAW,{dk:1,lt:1});p.set(q-1,v+1,LINE).set(q,v+1,LINE).set(q+1,v+1,LINE).set(q,v+2,LINE)}}
  headPx(p,hx,hy,g,F,LT,far,mood,dog,m,pose==='run'||pose==='air');
  if(PET.mud)p.d=p.d.map((c,i)=>{const x=i%p.w,y=i/p.w|0;return c&&Math.sin(x*.7+y*.4)+Math.sin(y*.9-x*.3)>.35?(Math.sin(x*1.1+y)>.2?'#7d5044':'#5a3838'):c});
  p.ink();const o=p.done();o.mx=hx+g.a*.95;o.my=hy+g.b*.55;o.top=hy-g.b;return o})}
const shadeHex=(h,k)=>'#'+rgb(h).map(v=>clamp(Math.round(k<0?v*(1+k):v+(255-v)*k),0,255).toString(16).padStart(2,'0')).join('');
function headPx(p,x,y,g,F,LT,far,mood,dog,m,fast){
  const a=g.a,b=g.b,e=LINE,lite=F[4],earC=m?[F[0],shadeHex(F[1],-.12),F[1],F[2]]:[F[0],F[1],F[1],F[2]];
  if(dog)p.ell(x+a*.5,y-b*.75,3.2,3,far,{dk:0,lt:0});else p.poly([[x+1,y-b*.7],[x+a*.62,y-b-7],[x+a*.9,y-b*.3]],far,{dk:0,lt:0});
  const S=p.ell(x,y,a,b,F,{dk:2,lt:2});
  if(m===3)p.tint(S,(i,j)=>(i>x+3&&i<x+6.5&&j<y)||((i-x-6)/6.5)**2+((j-y-5)/5.5)**2<1?lite:null);
  if(m===1)p.tint(S,(i,j)=>((i-x-1)/4.6)**2+((j-y+1.5)/5)**2<1?F[1]:null);
  if(m===2)p.tint(S,(i,j)=>(j<y-b*.42&&((i-x+40|0)%4)<2&&i>x-5&&i<x+6)||(i<x-a*.55&&((j-y+30|0)%4)<2)?F[1]:null);
  if(PET.old)p.tint(S,(i,j)=>((i-x-5)/(5+PET.old*2))**2+((j-y-3)/(5+PET.old*1.6))**2<1||(PET.old>1&&j<y-2&&gray(Math.round(i),Math.round(j)))?'#f4f0f2':null);
  // 주둥이
  if(dog)p.ell(x+a*.62,y+b*.4,4.8,3.4,LT,{line:false,dk:1,lt:0});else p.ell(x+a*.55,y+b*.42,3.7,2.8,LT,{line:false,dk:0,lt:0});
  const nx=Math.round(x+a*.62),ny=Math.round(y+b*.12);
  if(dog){p.row(nx+1,ny,'kkk',{k:e}).row(nx+1,ny+1,'kkk',{k:e}).set(nx+1,ny,'#8a8298').set(nx+2,ny+2,e)}else p.row(nx,ny+1,'nn',{n:'#e0607a'}).set(nx+1,ny+2,e);
  const my=ny+(dog?4:3);
  if(mood==='happy')p.row(nx-1,my-1,'kkkk',{k:e}).row(nx,my,'rr',{r:'#e5484d'}).row(nx,my+1,'pp',{p:'#ff9aa0'});else if(mood==='grumpy')p.set(nx-1,my+1,e).set(nx,my,e).set(nx+1,my,e).set(nx+2,my+1,e);else p.set(nx-1,my-1,e).set(nx,my,e).set(nx+1,my,e).set(nx+2,my-1,e);
  // 눈
  const dark=PET.fur===5||PET.fur===2,iris=dog?null:PET.fur===4||PET.fur===5?'#f5c13c':'#4fae6a';
  for(const[i,q]of[[x-1.5,0],[x+a*.42,1]]){const X=Math.round(i),Y=Math.round(y-b*.28);
    if(mood==='happy')p.set(X-1,Y+1,e).set(X,Y,e).set(X+1,Y,e).set(X+2,Y+1,e);
    else if(mood==='closed')p.set(X-1,Y+1,e).set(X,Y+2,e).set(X+1,Y+2,e).set(X+2,Y+1,e);
    else if(mood==='wow'){for(let v=-1;v<4;v++)for(let u=-1;u<3;u++)p.set(X+u,Y+v,'#ffffff');p.set(X,Y+1,e).set(X+1,Y+1,e)}
    else if(mood==='tired'){p.row(X-1,Y+1,'kkkk',{k:e}).row(X,Y+2,'kk',{k:e})}
    else if(mood==='smug'){p.row(X-1,Y,'kkkk',{k:e}).row(X,Y+1,'kk',{k:e}).set(X+1,Y+1,'#ffffff')}
    else{if(iris){for(let v=0;v<3;v++)for(let u=0;u<(q?2:3);u++)p.set(X+u,Y+v,iris);p.set(X+1,Y,e).set(X+1,Y+1,e).set(X+1,Y+2,e).set(X,Y,'#ffffff')}else{if(dark)for(let v=-1;v<4;v++)p.set(X-1,Y+v,F[3]).set(X+2,Y+v,F[3]);for(let v=0;v<3;v++)p.set(X,Y+v,e).set(X+1,Y+v,e);p.set(X,Y,'#ffffff')}
      if(mood==='grumpy')p.set(X-(q?-1:1),Y-(q?1:2),e).set(X+(q?1:0),Y-(q?2:1),e).set(X+(q?2:1),Y-(q?2:1),e)}}
  p.set(x-3,y+b*.32,'#f0838a').set(x-2,y+b*.32,'#f0838a');
  if(!dog)for(const[u,v]of[[a*.15,2],[a*.1,4]])p.set(x-u-2,y+v,F[0]).set(x-u-3,y+v,F[0]);
  if(dog){fast?p.cap(x-a*.42,y-b*.62,x-a*1.15,y-b*.3,3,2.6,earC,{dk:1,lt:1}):p.cap(x-a*.5,y-b*.58,x-a*.72,y+b*.42,3,3.3,earC,{dk:1,lt:1})}
  else{p.poly([[x-a*.92,y-b*.25],[x-a*.68,y-b-7.5],[x-a*.02,y-b*.78]],F,{dk:0,lt:1});p.poly([[x-a*.72,y-b*.6],[x-a*.62,y-b-3.5],[x-a*.28,y-b*.82]],[null,'#e88a92','#e88a92','#f5aeb0'],{line:false,dk:0,lt:0})}
  if(PET.wear.glasses){const Y=Math.round(y-b*.28);for(const i of[x-1.5,x+a*.42]){const X=Math.round(i);for(let u=-1;u<3;u++)p.set(X+u,Y-2,'#e5484d').set(X+u,Y+4,'#e5484d');for(let v=-1;v<4;v++)p.set(X-2,Y+v,'#e5484d').set(X+3,Y+v,'#e5484d')}}
  if(PET.wear.hat){const Y=y-b+1;p.ell(x+.5,Y-2.4,6,4.6,STRAW,{dk:1,lt:1});for(let i=-5;i<=6;i++)p.set(x+i,Y-1,'#e5484d').set(x+i,Y-2,'#e5484d');p.ell(x+.5,Y+1,11,1.7,STRAW,{dk:1,lt:1})}
  else if(PET.wear.crown){const Y=y-b+1;for(let i=-7;i<=8;i++)p.set(x+i,Y+Math.round(i*i*.045),i&1?'#5fa84a':'#3f7f45');[-6,-2,2,6].forEach((i,k)=>{const X=Math.round(x+i+.5),V=Math.round(Y-.6+i*i*.045),[c,d]=BLOSSOM[k];p.set(X-1,V,c).set(X+1,V,c).set(X,V-1,c).set(X,V+1,c).set(X,V,d)})}
}
/* 앞모습 (꾸미기 화면, 목욕) */
function frontSpr(mood,o={}){return cached(`f${look()}${mood}${o.ear|0}${o.bath|0}${o.fluff|0}`,()=>{
  const F=furNow(),dog=isDog(),m=PET.mark,lite=F[4],LT=[F[0],shadeHex(lite,-.12),lite,lite],e=LINE,p=new Px(130,160,65,62),dark=[F[0],shadeHex(F[1],-.14),F[1],F[2]];
  if(o.fluff)p.part((x,y)=>{const a=Math.atan2(y-4,x);return Math.hypot(x/1.08,y-4)<50+Math.abs(Math.sin(a*9))*6},F,{dk:4,lt:4});
  if(PET.wear.cape&&!o.fluff)p.poly([[-20,26],[-40,58],[-44,93],[44,93],[40,58],[20,26]],CAPE,{dk:3,lt:2});
  if(!o.fluff||o.bath){const S=p.poly([[-23,24],[-32,50],[-35,72],[-31,94],[31,94],[35,72],[32,50],[23,24]],F,{dk:3,lt:2});if(m)p.tint(S,(x,y)=>(x/16)**2+((y-58)/25)**2<1?lite:null);if(m===2)p.tint(S,(x,y)=>Math.abs(x)>20&&((y|0)%9)<3?F[1]:null)}
  if(!o.bath)for(const s of[-1,1]){p.cap(s*13,66,s*13,88,6,6,F,{dk:0,lt:1});p.ell(s*13,92,9,5.4,m===3?LT:F,{dk:1,lt:1});for(const t of[-3,2])p.set(s*13+t,93,F[0]).set(s*13+t,94,F[0])}
  if(PET.wear.scarf){p.cap(-20,30,20,30,5,5,RED,{dk:2,lt:2});p.cap(-8,34,-14,56,5,5.5,RED,{dk:1,lt:2});for(let i=-19;i<-9;i++)p.set(i,51,'#fffbe8').set(i,52,'#fffbe8')}else{p.cap(-21,30,21,30,3,3,COLLARS[PET.collar],{dk:1,lt:1});p.ell(0,36,4.5,4.5,STRAW,{dk:1,lt:1});p.set(0,37,e).set(0,38,e)}
  if(PET.wear.bell){p.ell(0,40,7.5,7.5,STRAW,{dk:2,lt:2});for(let i=-5;i<=5;i++)p.set(i,41,e);p.set(0,42,e).set(0,43,e).set(-1,44,e).set(0,44,e).set(1,44,e)}
  const er=(o.ear|0)*9;
  if(!dog)for(const s of[-1,1]){p.poly([[s*34,-4],[s*(31+er*.3),-46],[s*7,-26]],F,{dk:0,lt:2});p.poly([[s*30,-12],[s*(28+er*.3),-38],[s*14,-25]],[null,'#e88a92','#e88a92','#f5aeb0'],{line:false,dk:2,lt:0})}
  const S=p.ell(0,0,dog?36:39,dog?33:31,F,{dk:4,lt:4});
  if(m===1)p.tint(S,(x,y)=>((x-15)/14)**2+((y+6)/17)**2<1||((x+29)/9)**2+((y-19)/7)**2<1?F[1]:null);
  if(m===2)p.tint(S,(x,y)=>(y<-19+Math.abs(x)*.25&&((x+42|0)%9)<4&&Math.abs(x)<15)||(Math.abs(x)>25&&y>2&&y<20&&((y|0)%8)<3)?F[1]:null);
  if(m===3)p.tint(S,(x,y)=>Math.abs(x)<4+Math.max(0,(y+12)*.42)||(x/22)**2+((y-18)/18)**2<1?lite:null);
  if(PET.old)p.tint(S,(x,y)=>(x/26)**2+((y-14)/22)**2<1||(PET.old>1&&gray(x,y)&&y<-8)?'#f4f0f2':null);
  p.ell(0,14,dog?16:13,dog?11:9,LT,{line:false,dk:2,lt:0});
  for(const s of[-1,1]){const X=s*16,Y=-3,bx=(a,b,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p.set(a+i,b+j,c)};
    if(mood==='happy'){for(let i=-5;i<=5;i++){const q=Math.round(Math.sqrt(30-i*i)*.8);p.set(X+i,Y+3-q,e).set(X+i,Y+4-q,e)}}
    else if(mood==='closed'){for(let i=-5;i<=5;i++){const q=Math.round(Math.sqrt(30-i*i)*.7);p.set(X+i,Y-1+q,e).set(X+i,Y+q,e)}}
    else if(mood==='tired'){p.ell(X,Y+2,5,4,[e,e,e,e],{line:false});for(let i=-7;i<=7;i++)for(let v=-6;v<0;v++)if(Math.abs(i)<7||v>-3)p.set(X+i,Y+v,v===-1?e:F[2]);p.set(X-2,Y+1,'#ffffff')}
    else if(mood==='wow'){p.ell(X,Y,7.4,8,[e,'#dfe6f5','#ffffff','#ffffff'],{dk:1,lt:0});bx(X-1,Y-1,3,4,e)}
    else{if(PET.fur===5||PET.fur===2)p.ell(X,Y,6.2,7,[null,F[3],F[3],F[3]],{line:false});if(dog)p.ell(X,Y,4.8,5.8,[e,e,e,e],{line:false});else{const c=PET.fur===4||PET.fur===5?'#f5c13c':'#4fae6a';p.ell(X,Y,5.4,6,[e,shadeHex(c,-.2),c,c],{dk:2,lt:0});p.ell(X,Y,2.2,4.8,[e,e,e,e],{line:false})}bx(X-3,Y-4,3,3,'#ffffff');bx(X+2,Y+2,2,1,'#ffffff');
      if(mood==='grumpy')for(let i=-6;i<=6;i++)p.set(X+i,Y-9+Math.round(-i*s*.35),e).set(X+i,Y-8+Math.round(-i*s*.35),e)}
    for(let j=0;j<4;j++)for(let i=0;i<8;i++)if((i+j)%2===0)p.set(s*27-4+i,8+j,'#f0838a')}
  if(dog){p.ell(0,8,6.4,4,[e,e,'#3d3250','#3d3250'],{dk:2,lt:0,line:false});p.set(-3,6,'#a59cb8').set(-2,6,'#a59cb8').set(-4,7,'#a59cb8')}else{p.poly([[-4.5,6],[4.5,6],[.5,11]],[null,'#c4486a','#e0607a','#f58ca0'],{line:false,dk:1,lt:1})}
  const M=(a,b)=>p.set(a,b,e).set(-a,b,e);
  if(mood==='happy'){p.part((x,y)=>y>=16&&(x/9)**2+((y-16)/10)**2<1,[e,'#a82a3a','#c93a45','#c93a45'],{dk:0,lt:0});p.ell(0,23,5,3,[null,'#ff9aa0','#ff9aa0','#ffc0bf'],{line:false})}
  else if(mood==='grumpy'){for(let i=0;i<=6;i++)M(i,17+Math.round(i*i*.09))}
  else{M(0,12);M(0,13);for(let i=0;i<=8;i++)M(i,14+Math.round(Math.sin(i/8*Math.PI)*3))}
  if(!dog)for(const s of[-1,1])for(const[y,d]of[[11,-1],[15,0],[19,1]])for(let i=0;i<14;i++)p.set(s*(28+i),y+Math.round(i*d*.25),F[0]);
  if(dog)for(const s of[-1,1]){const E=o.ear?[s*46,-34+Math.abs(er)*.2]:[s*36,2];p.cap(s*27,-22,E[0],E[1],8,9.5,m?dark:[F[0],F[1],F[1],F[2]],{dk:3,lt:2})}
  if(PET.wear.glasses)for(const s of[-1,1]){for(let t=0;t<90;t++){const a=t/90*TAU;for(const r of[10,11])p.set(s*16+Math.cos(a)*r,-3+Math.sin(a)*r,r>10?'#a82a3a':'#e5484d')}for(let i=0;i<6;i++)p.set(s*i,-4,'#e5484d')}
  if(PET.wear.hat){p.ell(0,-37,20,15,STRAW,{dk:3,lt:3});for(let y=-33;y<-28;y++)for(let i=-20;i<=20;i++)p.set(i,y,y>-30?'#b5303a':'#e5484d');p.ell(0,-26,37,5,STRAW,{dk:2,lt:2})}
  else if(PET.wear.crown){for(let a=-1;a<=1;a+=.02){const X=Math.sin(a)*35,V=-Math.cos(a)*32+3;p.set(X,V,'#3f7f45').set(X,V+1,'#5fa84a')}[-.96,-.64,-.32,0,.32,.64,.96].forEach((a,k)=>{const X=Math.sin(a)*35,V=-Math.cos(a)*32+3,[c,d]=BLOSSOM[k%4];for(let i=0;i<5;i++){const q=i/5*TAU-.3;p.ell(X+Math.cos(q)*3,V+Math.sin(q)*3,2.3,2.3,[c,shadeHex(c,-.1),c,c],{dk:0,lt:0,line:false})}p.ell(X,V,1.7,1.7,[d,d,d,d],{dk:0,lt:0,line:false})})}
  p.ink();return p.done()})}
/* 노란 비옷을 입은 아이 */
function kidSpr(pose,f,mood='normal',shoe=1){return cached(`k${pose}${f}${mood}${shoe}`,()=>{
  const Y=['#9a6414','#d99a24','#f7c93e','#ffe88a'],Yf=['#9a6414','#c4861f','#d99a24','#d99a24'],J=['#22305c','#33508a','#4a74b4','#7fa6d8'],T=['#14474f','#1f7a7a','#35b0a0','#8fe3cb'],SK=['#a8604a','#eab08c','#ffd6b4','#ffe8d0'],W=['#8a7f96','#d6d0dc','#ffffff','#ffffff'],e=LINE,p=new Px(74,80,36,72);
  let u=0,hy=-43,lean=0;const crouch=pose==='sneak';if(crouch){u=6;lean=4}if(pose==='walk')u=f&1?-1:0;if(pose==='sit'||pose==='bow')u=9;if(pose==='bow')lean=3;if(pose==='ride')u=7;
  const leg=(x,dx,l,far)=>{const yy=-17+u;p.cap(x,yy,x+dx,-6-l,2.8,2.5,far?[J[0],J[1],J[1],J[1]]:J,{dk:0,lt:far?0:1});if(!far&&!shoe){p.ell(x+dx+1.6,-2.4-l,4.2,2.2,W,{dk:1,lt:0});for(let i=-1;i<3;i++)p.set(x+dx+i,-5-l,'#35b0a0')}else{p.poly([[x+dx-3,-5.5-l],[x+dx+2,-5.5-l],[x+dx+6.5,-3-l],[x+dx+6.5,0-l],[x+dx-3,0-l]],RED,{dk:0,lt:1});for(let i=-3;i<7;i++)p.set(x+dx+i,-1-l,'#ffffff')}};
  if(pose==='walk'||pose==='carry'||crouch){const X=[4,1,-4,-1],L=[0,0,0,2];leg(-2.5,X[(f+2)&3],L[(f+2)&3],1);leg(2.5,X[f&3],L[f&3],0)}
  else if(pose==='air'){leg(-3,-3,3,1);leg(3,4,4,0)}
  else if(pose==='ride'){p.cap(1,-9,7,-4,2.9,2.7,J,{dk:0,lt:1});p.cap(7,-4,4,3,2.6,2.4,J,{dk:0,lt:1});p.poly([[1,2],[6,2],[10,5],[10,8],[1,8]],RED,{dk:0,lt:1})}
  else if(pose==='sit'||pose==='bow'){p.cap(0,-5,13,-4,2.8,2.5,J,{dk:0,lt:1});p.poly([[13,-8],[17,-8],[18,0],[13,0]],RED,{dk:0,lt:1})}
  else{leg(-3,0,0,1);leg(3,0,0,0)}
  const by=u;
  p.poly([[-15+lean*.4,-33+by],[-7,-34+by],[-7,-17+by],[-15,-17+by]],T,{dk:2,lt:1});p.poly([[-15,-25+by],[-11,-25+by],[-11,-20+by],[-15,-20+by]],T,{dk:0,lt:1});
  if(pose==='up'){p.cap(4,-31+by,14,-50+by,2.6,2.4,Yf,{dk:0,lt:0});p.ell(15,-52+by,2.2,2.2,SK,{dk:0})}
  p.poly([[-6+lean,-36+by],[6+lean,-36+by],[11,-14+by],[-11,-14+by]],Y,{dk:2,lt:2});for(const q of[-29,-24,-19])p.set(5+lean*.6,q+by,'#ffffff');
  const hx=1+lean+(pose==='bow'?4:0);hy+=by+(pose==='bow'?6:0);
  if(pose!=='up')if(pose==='fwd'||pose==='ride'||pose==='bow')p.cap(0,-30+by,13,-31+by,2.6,2.3,Y,{dk:1,lt:1});else if(pose==='carry'){}else if(crouch){p.cap(2,-29+by,13,-29+by,2.6,2.3,Y,{dk:1,lt:1})}else{const s=pose==='walk'?[-4,0,4,0][f&3]:0;p.cap(0,-30+by,s+1,-20+by,2.6,2.3,Y,{dk:0,lt:1});p.ell(s+1.4,-18+by,1.9,1.9,SK,{dk:0,lt:0})}
  p.ell(hx,hy,12.4,11.8,Y,{dk:3,lt:3});p.poly([[hx-9,hy-8],[hx-13,hy-13],[hx-3,hy-11]],Y,{dk:0,lt:1});
  const S=p.ell(hx+3.4,hy+1.4,8.4,8,SK,{dk:1,lt:0});p.tint(S,(x,y)=>y<hy-3.4+((x+60|0)%5<2?2:0)?(y<hy-5?'#5a3438':'#7d4a40'):null);
  for(const X of[hx+2,hx+8]){const a=Math.round(X),b=Math.round(hy+1);if(mood==='happy')p.set(a-1,b+1,e).set(a,b,e).set(a+1,b+1,e);else if(mood==='wow'){for(let v=-1;v<3;v++)p.set(a,b+v,e).set(a+1,b+v,e);p.set(a,b-1,'#ffffff')}else if(mood==='sad'||mood==='cry'){const far=X>hx+5,br='#5a3438';p.set(a+(far?2:-2),b-2,br).set(a+(far?1:-1),b-3,br).set(a,b-3,br);
      if(mood==='sad')p.set(a,b,e).set(a+1,b,e).set(a,b+1,e).set(a+1,b+1,e).set(a,b+2,'#8fd3f0').set(a+1,b+2,'#d8f3ff').set(a,b,'#ffffff');else p.set(a-1,b+1,e).set(a,b+2,e).set(a+1,b+1,e).set(a,b+3,'#d8f3ff').set(a,b+4,'#8fd3f0').set(a,b+5,'#d8f3ff')}
    else if(mood==='closed')p.set(a-1,b+1,e).set(a,b+2,e).set(a+1,b+1,e);else p.set(a,b,e).set(a,b+1,e).set(a,b+2,e).set(a+1,b,e).set(a+1,b+1,e).set(a+1,b+2,e).set(a,b,'#ffffff')}
  p.row(hx-1,hy+5,'pp',{p:'#f58c86'}).row(hx+10,hy+5,'p',{p:'#f58c86'});const mx=Math.round(hx+5),my=Math.round(hy+6);
  if(mood==='happy')p.row(mx-1,my,'kkk',{k:'#a82a3a'}).row(mx-1,my+1,'krk',{k:'#a82a3a',r:'#ff9aa0'});else if(mood==='wow')p.row(mx,my,'kk',{k:'#a82a3a'}).row(mx,my+1,'kk',{k:'#a82a3a'}).row(mx,my+2,'kk',{k:'#a82a3a'});else if(mood==='sad'||mood==='cry')p.row(mx-1,my+1,'k.k',{k:'#8f4a3c'}).set(mx,my,'#8f4a3c');else p.row(mx-1,my,'k.k',{k:'#a8604a'}).set(mx,my+1,'#a8604a');
  if(pose==='up'){p.cap(-5,-31+by,-16,-49+by,2.6,2.4,Y,{dk:0,lt:1});p.ell(-17,-51+by,2.2,2.2,SK,{dk:0})}
  if(pose==='hide'||crouch){const L=LEAF.green,R=seeded(4);p.cap(15,-8+by*.4,16,-34+by,1.2,1,BARK,{dk:0,lt:0});if(pose!=='hide')canopy(p,[[16,-33+by,7]],L,R);else canopy(p,[[13,-22+by,9],[14,-36+by,10],[9,-29+by,8]],L,R)}
  p.ink();return p.done()})}
/* 가까이에서 본 아이 얼굴. st: 0 울음을 참음, 1 눈물이 고임, 2 흐느낌, 3 얼굴을 묻음 */
function kidFace(st,quiver=0){return cached(`kf${st}${quiver}`,()=>{
  const Y=['#9a6414','#d99a24','#f7c93e','#ffe88a'],SK=['#a8604a','#eab08c','#ffd6b4','#ffe8d0'],H=['#3d2228','#5a3438','#7d4a40','#96604f'],e=LINE,p=new Px(150,140,72,74);
  p.poly([[-30,-38],[-46,-50],[-44,-55],[-12,-49]],Y,{dk:2,lt:2});p.ell(0,0,51,49,Y,{dk:6,lt:5});p.ell(5,7,38,36,['#9a6414','#b87a1c','#b87a1c','#c4861f'],{dk:0,lt:0});
  const S=p.ell(6,9,34.5,33,SK,{dk:3,lt:0});
  // 앞머리: 가닥이 눈썹 위로 흘러내린다
  p.tint(S,(x,y)=>{const u=(x-6)/34,edge=-9-10*(1-u*u)+Math.abs(((x+70)%13)-6.5)*1.15+(x<-10?7:0)+(x>24?6:0);return y<edge?(y<edge-9?H[1]:((x*3+y)&7)<2?H[3]:H[2]):y<edge+2?'#e39c7c':null});
  const px=(a,b,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)p.set(a+i,b+j,c)},wet='#a5dcf2',hi='#e8f9ff';
  // 울어서 붉어진 눈가와 코, 볼
  const blush=(X,Y0,rx,ry,c)=>{for(let j=-ry;j<=ry;j++)for(let i=-rx;i<=rx;i++)if((i/rx)**2+(j/ry)**2<=1){const q=p.get(X+i,Y0+j);if(q===SK[2]||q==='#fcc4a8')p.set(X+i,Y0+j,c)}};
  for(const s of[-1,1]){if(st)blush(6+s*15,12,10,st>1?8:6,'#fcc4a8');if(st>1)blush(6+s*15,12,7,5,'#f7b095');blush(6+s*20,24,6,3,'#f9b19c')}
  px(5,18,4,2,'#ee9078');px(5,20,4,1,'#d9765f');px(6,18,1,1,'#ffd9c8');
  for(const s of[-1,1]){const X=6+s*15,B=st>1?-3:-5;
    // 안쪽이 올라간 눈썹
    for(let i=0;i<=11;i++){const x=X+s*(i-5),y=B+Math.round(i*i*.045)+(st>1&&i<3?1:0);p.set(x,y,H[1]).set(x,y+1,H[1]);if(i>1&&i<9)p.set(x,y+2,H[2])}
    if(st<2){for(let j=-6;j<=6;j++)for(let i=-5;i<=5;i++)if((i/5.2)**2+(j/6.2)**2<=1)p.set(X+i,8+j,j<-1?e:j<3?'#3d2a48':'#5f4a78');px(X-3,4,3,3,'#ffffff');px(X+1,9,2,2,'#c8b8e0');
      for(let i=-6;i<=6;i++){p.set(X+i,2+Math.round(Math.abs(i)*.34),e).set(X+i,1+Math.round(Math.abs(i)*.34),e)}
      // 아래 눈꺼풀에 고인 눈물
      const n=st?4:2;for(let k=0;k<n;k++)for(let i=-5+(k>1?0:1);i<=5-(k>1?0:1);i++)if(Math.abs(i)<6-(3-k)*.8)p.set(X+i,14-k,k===n-1?hi:wet);if(st)px(X-4,13,2,1,'#ffffff')}
    else{ // 꼭 감은 눈
      for(let i=-7;i<=7;i++){const y=11+Math.round((1-(i/7)**2)*3.4);p.set(X+i,y,e).set(X+i,y+1,e)}for(const k of[-6,-1,4])p.set(X+k*s,15+(Math.abs(k)<3?2:0),e).set(X+k*s+s,16+(Math.abs(k)<3?2:0),e);p.set(X-s*8,9,'#d98a70').set(X-s*7,8,'#d98a70');
      for(let i=-4;i<=4;i++)p.set(X+i,16+Math.round((1-(i/7)**2)*.9),wet)}
    if(st>1||st===1&&s<0){const tr=2,x0=X+s*3;for(let y=16;y<37;y++){const x=x0+Math.round(Math.sin((y-16)*.13)*2)*s;if(p.get(x,y)&&p.get(x,y)!==LINE)for(let q=0;q<tr;q++)p.set(x+q,y,q===0?hi:wet)}}}
  // 떨리는 입
  const m='#8f3f3a',qv=quiver?1:0;if(st===0){for(let i=-5;i<=5;i++)p.set(7+i,29+Math.round(i*i*.07),m)}
  else if(st===1){for(let i=-6;i<=6;i++)p.set(7+i,29+Math.round(i*i*.09)+((i+qv)&3?0:1),m);px(5,33,5,1,'#e39c7c')}
  else{p.part((x,y)=>y>=28+((x-7)**2)*.045&&y<=33-((x-7)**2)*.02+qv&&Math.abs(x-7)<8,['#8f3f3a','#7a2a30','#8f2f38','#8f2f38'],{dk:0,lt:0});px(4,29,7,1,'#fff1ea');px(5,36+qv,5,1,'#e39c7c')}
  p.ink();return p.done()})}
/* 물건들 */
const IT={};
function buildItems(){
  const r=RED,k=LINE,w='#ffffff';
  IT.ball=grid(`..rrr..\n.rlrrr.\nrlrrwwr\nrrrwrrr\nrrwrrdr\n.wrrdd.\n..rdd..`,{r:'#e5484d',l:'#ffb0a0',w:'#fffbe8',d:'#a82a3a'},1);
  IT.shoe=grid(`rrr.......\nrlrr......\nrrlwr.....\nrrrwrrr...\nrrrrrwrrr.\ndrrrrrrrrr\nwwwwwwwwww`,{r:'#e5484d',l:'#ff9a8a',w,d:'#a82a3a'},1);
  IT.berry=grid(`..g.g..\n.ggggg.\nrlrrrrr\nrrryrrr\nryrrryr\n.rrrrd.\n..ryd..\n...d...`,{g:'#5fa84a',r:'#e5484d',l:'#ffb0a0',y:'#ffe36b',d:'#a82a3a'},1);
  IT.hat=(()=>{const p=new Px(30,20,15,14);p.ell(0,-3,7,6,STRAW,{dk:1,lt:1});for(let i=-7;i<=7;i++)p.set(i,-2,'#e5484d').set(i,-1,'#b5303a');p.ell(0,1,13,2.2,STRAW,{dk:1,lt:1});return p.ink().done()})();
  IT.scarf=(()=>{const p=new Px(26,24,12,8);p.cap(-7,-2,7,-2,3,3,r,{dk:1,lt:1});p.cap(-2,2,-5,11,3,3.2,r,{dk:1,lt:1});for(let i=-8;i<-1;i++)p.set(i,9,'#fffbe8');return p.ink().done()})();
  IT.glasses=grid(`.rrrr...rrrr.\nrwbbbrrrwbbbr\nrbbbbr.rbbbbr\nrbbbbr.rbbbbr\n.rrrr...rrrr.`,{r:'#e5484d',b:'#bfe6f2',w},1);
  IT.sock=grid(`bbbb...\nwwww...\nbbbb...\nwwww...\nbbbbbb.\nbbbbbbb\n.bbbbb.`,{b:'#5aa7d8',w},1);
  IT.worm=grid(`.ppp....pp\nppppp..pkp\npp.pp..ppp\n...ppppp..\n....ppp...`,{p:'#f0919c',k},1);
  IT.stone=grid(`..aaaa..\n.aaabbb.\naaabbbbc\nabbbbbcc\n.bbbccc.`,{a:'#b3b4c9',b:'#8785a3',c:'#5d5a78'},1);
  IT.mole=(()=>{const p=new Px(26,24,12,16),m=['#2e2430','#55434f','#77606c','#9a8290'];p.ell(0,-2,9,9,m,{dk:2,lt:2});p.ell(3,1,4,3,['#a8485a','#e88a92','#f5aeb0','#ffd3d3'],{dk:1,lt:0});p.set(3,0,k).set(4,0,k);p.set(-3,-4,k).set(-3,-5,w).set(6,-4,k).set(6,-5,w);return p.ink().done()})();
  IT.frog=(()=>{const p=new Px(28,24,13,20),g=['#1f4a3d','#3f7f45','#5fa84a','#a5d858'];p.ell(0,-6,9,6,g,{dk:2,lt:2});for(const s of[-1,1]){p.ell(s*5,-12,3.4,3.4,g,{dk:0,lt:1});p.set(s*5,-13,w).set(s*5-1,-13,w).set(s*5,-12,k).set(s*5-1,-12,k);p.ell(s*8,-1,3.4,1.6,g,{dk:0,lt:1})}for(let i=-4;i<=4;i++)p.set(i,-5+(Math.abs(i)>2?1:0),k);return p.ink().done()})();
  IT.branch=(()=>{const p=new Px(64,24,32,13);p.cap(-26,1,26,-1,1.8,1.4,BARK,{dk:1,lt:1});p.cap(10,0,18,-7,1.3,1,BARK,{dk:0,lt:0});p.cap(-12,1,-18,-6,1.3,1,BARK,{dk:0,lt:0});for(const[x,y]of[[20,-8],[24,-5],[-20,-7],[29,-2]])p.ell(x,y,2.8,1.8,LEAF.green.slice(1),{dk:0,lt:1});return p.ink().done()})();
  IT.log=(()=>{const p=new Px(42,24,20,20),b=['#3a2430','#5a3838','#7d5044','#a4705a'];p.cap(-10,-7,10,-7,7,7,b,{dk:3,lt:2});p.poly([[-17,-14],[12,-14],[12,0],[-17,0]],b,{dk:3,lt:2,line:false});p.ell(12,-7,5,7,['#7d5044','#d9a872','#f0cf9a','#fbe6c0'],{dk:1,lt:1});p.ell(12,-7,2.4,3.6,['#b8875a','#f0cf9a','#f0cf9a','#f0cf9a'],{dk:0,lt:0});for(let i=-15;i<4;i++){const h=2+((i*5&3));for(let j=0;j<h;j++)p.set(i,-15+j,j?'#5fa84a':'#93cf58')}for(const[x,y]of[[-11,-6],[-4,-8],[2,-5]])for(let i=0;i<4;i++)p.set(x+i,y,b[1]);return p.ink().done()})();
  IT.mush=[1,.72].map(s=>{const p=new Px(30,34,15,32),C=RED;p.poly([[-3*s,0],[-2.4*s,-14*s],[2.4*s,-14*s],[3*s,0]],['#a8886a','#e0cba8','#fff4dc','#ffffff'],{dk:0,lt:0});p.part((x,y)=>y<=-12*s&&(x/(11*s))**2+((y+12*s)/(11*s))**2<1,C,{dk:2,lt:2});for(const[a,b]of[[-5,-16],[4,-18],[0,-21],[7,-14]])p.set(a*s,b*s,w).set(a*s+1,b*s,w).set(a*s,b*s+1,w).set(a*s+1,b*s+1,w);return p.ink().done()});
  IT.snail=(()=>{const p=new Px(34,30,16,26),b=['#8a5a3c','#d9ac6c','#f0d090','#fbe8bb'],v=COLLARS[3];p.cap(-10,-1.5,9,-1.5,1.8,2,b,{dk:0,lt:1});p.cap(9,-3,10,-9,2,2,b,{dk:0,lt:1});p.set(9,-12,LINE).set(12,-12,LINE).set(9,-11,b[0]).set(12,-11,b[0]);p.ell(-2,-8,6.4,6,v,{dk:2,lt:2});for(let t=0;t<26;t++){const a=t*.45,q=.4+t*.15;p.set(-2+Math.cos(a)*q,-8+Math.sin(a)*q,v[0])}p.poly([[-7,-22],[4,-22],[4,-15],[-7,-15]],['#8a7f96','#ffffff','#ffffff','#ffffff'],{dk:0,lt:0});for(let i=0;i<5;i++)p.set(-6+i,-21+i*.8,'#e5484d').set(3-i,-21+i*.8,'#e5484d');return p.ink().done()})();
  IT.squirrel=(()=>{const p=new Px(30,32,14,28),q=['#6b2f22','#a8552c','#d67f3a','#f5ab5c'];p.cap(-6,-4,-9,-15,3.4,5,q,{dk:2,lt:2});p.ell(1,-6,5,6,q,{dk:1,lt:1});p.ell(3,-15,5.4,4.8,q,{dk:1,lt:1});p.poly([[0,-18],[0,-24],[4,-19]],q,{dk:0,lt:0});p.set(3,-16,LINE).set(3,-15,LINE).set(7,-16,LINE).set(7,-15,LINE).set(6,-13,LINE);p.ell(6,-6,2.4,3,['#3a2430','#7d5044','#b8875a','#e0b488'],{dk:0,lt:1});return p.ink().done()})();
  IT.bird=[0,1].map(o=>{const p=new Px(20,18,9,14),b=['#1f4a80','#3a86c0','#6cbce8','#b8e8fa'];p.ell(0,-5,5,5,b,{dk:1,lt:1});p.set(1,-7,LINE).set(1,-6,LINE);if(o){p.row(5,-8,'yy',{y:'#f5a83c'}).row(5,-5,'yy',{y:'#f5a83c'}).row(5,-7,'r',{r:'#e5484d'}).row(5,-6,'r',{r:'#e5484d'})}else p.row(5,-6,'yy',{y:'#f5a83c'}).row(5,-5,'y',{y:'#d07a20'});return p.ink().done()});
  IT.nest=(()=>{const p=new Px(34,16,17,6);p.part((x,y)=>y>=-2&&(x/14)**2+((y+2)/9)**2<1,BARK,{dk:2,lt:1});for(let i=-12;i<12;i+=2)p.set(i,(i&3)-1,BARK[3]).set(i+1,2+(i&3),BARK[1]);return p.ink().done()})();
  IT.gem=[['#1c4a70','#2f9fb8','#5fd8dc','#d6fff5'],['#5b2468','#c8509e','#f28cc4','#ffe0ee'],['#7a4318','#e0962c','#ffd04d','#fff6c0']].map(c=>{const p=new Px(13,15,6,7);p.poly([[0,-6],[5,-2],[0,6],[-5,-2]],c,{dk:0,lt:0});for(let y=-4;y<5;y++)p.set(-1,y,c[3]);p.set(-2,-2,c[3]).set(-2,-1,c[3]).set(-2,0,c[3]).set(2,1,c[1]).set(2,0,c[1]).set(3,-1,c[1]).set(1,3,c[1]);return p.ink().done()});
  IT.bfly=['#ff8fae','#ffd84d','#ffffff','#8fd0f5'].map(c=>[grid(`cc...cc\ncccgccc\n.ccgcc.\n.c.g.c.`,{c,g:k},1),grid(`.c.c.\n.cgc.\n.cgc.\n..g..`,{c,g:k},1)]);
  IT.heart=grid(`.rr.rr.\nrlrrrrr\nrrrrrrr\n.rrrrr.\n..rrr..\n...r...`,{r:'#e5484d',l:'#ffc0bf'},1);
  IT.star=grid(`...a...\n...a...\n..aba..\naabbbaa\n..aba..\n...a...\n...a...`,{a:'#fff6c0',b:'#ffffff'});
  IT.arrow=grid(`rrrrrrr\n.rrrrr.\n..rrr..\n...r...`,{r:'#e5484d'},1);
  IT.paw=['#c9b8a8','#ffd04d','#f7a83c','#f0803c','#e5484d'].map(c=>grid(`.a.a.\na.a.a\n.aaa.\naaaaa\n.aaa.`,{a:c}));
  IT.sponge=(()=>{const p=new Px(30,22,15,11);p.poly([[-12,-7],[11,-8],[13,5],[-11,7]],STRAW,{dk:2,lt:2});for(const[a,b]of[[-6,-3],[2,-4],[6,1],[-3,2],[-9,1]])p.set(a,b,STRAW[1]).set(a+1,b,STRAW[1]).set(a,b+1,STRAW[0]);return p.ink().done()})();
  IT.rock=(()=>{const p=new Px(34,24,16,20),c=['#2c2a4a','#5d5a88','#8785b3','#b9b8dc'];p.poly([[-13,1],[-12,-9],[-5,-16],[4,-16],[11,-9],[13,1]],c,{dk:3,lt:3});p.set(-3,-9,c[1]).set(-2,-8,c[1]).set(-1,-7,c[1]).set(4,-5,c[1]).set(5,-4,c[1]);return p.ink().done()})();
  IT.bat=[0,1].map(f=>{const p=new Px(56,34,28,17),c=['#241848','#4d3a92','#7a62c8','#a893ee'],d=f?7:-8;for(const s of[-1,1])p.poly([[s*4,-2],[s*13,-8+d*.6],[s*24,-3+d],[s*20,2+d*.7],[s*16,1+d*.5],[s*12,5+d*.3],[s*8,3],[s*4,5]],c,{dk:0,lt:1});p.ell(0,0,6.4,6,c,{dk:2,lt:2});for(const s of[-1,1]){p.poly([[s*2,-4],[s*6,-11],[s*7,-2]],c,{dk:0,lt:0});p.set(s*3,-1,w).set(s*2,-1,w).set(s*3,0,w).set(s*2,0,k)}p.set(-1,4,w).set(1,4,w);return p.ink().done()});
  IT.ice=(()=>{const p=new Px(38,180,18,150),c=['#2f5f90','#62a8d0','#a0dcf0','#e8fbff'];p.poly([[-15,-150],[15,-150],[9,-70],[3,-14],[0,0],[-4,-14],[-10,-70]],c,{dk:0,lt:0});for(let y=-149;y<-14;y++){const q=Math.round(-13+(-y<80?(80+y)*.12:0));if(p.get(q,y))p.set(q+1,y,c[3]).set(q+2,y,c[3]);if(p.get(6+(y>-70?(-70-y)*.07|0:0),y))p.set(6+(y>-70?(-70-y)*.07|0:0),y,c[1])}return p.ink().done()})();
  IT.lamp=(()=>{const p=new Px(30,66,6,62),b=['#2b2038','#4d3548','#6d4d58','#8f6a68'];p.poly([[-2,0],[-2,-58],[2,-58],[2,0]],b,{dk:0,lt:1});p.cap(0,-57,13,-57,1.2,1.2,b,{dk:0,lt:0});p.poly([[8,-53],[18,-53],[19,-42],[7,-42]],['#9a6414','#f7b93e','#ffe88a','#fffbe0'],{dk:2,lt:2});p.poly([[6,-55],[20,-55],[18,-52],[8,-52]],b,{dk:0,lt:0});return p.ink().done()})();
  IT.glow=(()=>{const n=140,[c,x]=mk(n,n),im=x.createImageData(n,n);for(let j=0;j<n;j++)for(let i=0;i<n;i++){const v=1-Math.hypot(i-n/2,j-n/2)/(n/2);if(v>0){const q=v*v*1.1;if(q>bayer(i,j)*.9)put(im,n,i,j,'#ffcf6b',v>.55?70:38)}}x.putImageData(im,0,0);c.ox=c.oy=n/2;return c})();
  IT.sign=(()=>{const p=new Px(90,30,45,15),b=['#5a3838','#c99a62','#ecc88c','#fbe6c0'];p.poly([[-42,-11],[42,-12],[42,11],[-42,12]],b,{dk:2,lt:2});return p.ink().done()})();
}
/* 광차 (수레만) */
function cartPx(p,a){const w=['#2b2038','#6d6a88','#9a98b8','#cfcfe4'],Y=['#9a6414','#d99a24','#f7c93e','#ffe88a'];for(const d of[-13,13]){p.ell(d,-4,5,5,w,{dk:1,lt:1});p.set(d,-4,LINE).set(d+[3,0,-3,0][a&3],-4+[0,3,0,-3][a&3],LINE)}
  p.poly([[-25,-25],[25,-25],[21,-7],[-21,-7]],RED,{dk:3,lt:2});p.poly([[-28,-29],[28,-29],[28,-24],[-28,-24]],Y,{dk:2,lt:1});for(const[x,y]of[[0,-14],[-1,-14],[1,-14],[-2,-13],[2,-13],[0,-13],[-1,-13],[1,-13],[0,-15],[-1,-12],[0,-12],[1,-12],[-3,-17],[-1,-18],[1,-18],[3,-17]])p.set(x,y,'#fffbe8')}
const cartOnly=()=>cached('cart',()=>{const p=new Px(66,40,33,34);cartPx(p,0);return p.ink().done()});
/* 도트를 뭉개지 않고 돌리기: 네 배로 다듬어 키운 뒤 가장 가까운 칸을 고른다 */
function turned(key,img,step){if(!step)return img;return cached(key+'r'+step,()=>{const w=img.width,h=img.height;let W=w,H=h,A=new Uint32Array(img.getContext('2d').getImageData(0,0,w,h).data.buffer.slice(0));
  if(!img.big){for(let k=0;k<2;k++){const B=new Uint32Array(W*H*4),g=(x,y)=>x<0||y<0||x>=W||y>=H?0:A[y*W+x];for(let y=0;y<H;y++)for(let x=0;x<W;x++){const P=A[y*W+x],a=g(x,y-1),b=g(x+1,y),c=g(x-1,y),d=g(x,y+1),o=(y*2)*W*2+x*2;B[o]=c===a&&c!==d&&a!==b?a:P;B[o+1]=a===b&&a!==c&&b!==d?b:P;B[o+W*2]=d===c&&d!==b&&c!==a?c:P;B[o+W*2+1]=b===d&&b!==a&&d!==c?d:P}A=B;W*=2;H*=2}img.big=[A,W,H]}
  [A,W,H]=img.big;const n=Math.ceil(Math.hypot(w,h))+2,[c,x]=mk(n,n),im=x.createImageData(n,n),O=new Uint32Array(im.data.buffer),an=step/40*TAU,co=Math.cos(an),si=Math.sin(an);
  for(let j=0;j<n;j++)for(let i=0;i<n;i++){const u=i-n/2+.5,v=j-n/2+.5,sx=((u*co+v*si+img.ox+.5)*4)|0,sy=((-u*si+v*co+img.oy+.5)*4)|0;if(sx>=0&&sy>=0&&sx<W&&sy<H)O[j*n+i]=A[sy*W+sx]}
  x.putImageData(im,0,0);c.ox=c.oy=n>>1;return c})}

/* 등에 탄 모습, 안고 있는 모습 */
function rideSpr(f,km='happy',pm='happy',pose='run'){return cached(`ride${look()}${f}${km}${pm}${pose}`,()=>{const p=petSpr(pose,f,pm,[-1,0,1,0][f&3],3),k=kidSpr('ride',0,km),[c,x]=mk(112,130),oy=116;x.drawImage(p,52-p.ox,oy-p.oy);x.drawImage(k,46-k.ox,oy-26-k.oy);c.ox=52;c.oy=oy;return c})}
function carrySpr(f,km='normal',pm='tired',wag=0){return cached(`carry${look()}${f}${km}${pm}${wag}`,()=>{const k=kidSpr('carry',f,km),p=petSpr('sleep',0,pm,wag,1),[c,x]=mk(112,100),oy=90;x.drawImage(k,50-k.ox,oy-k.oy);x.drawImage(p,55-p.ox,oy-17-p.oy);
  const a=new Px(40,20,20,10),Y=['#9a6414','#d99a24','#f7c93e','#ffe88a'];a.cap(-12,-4,12,2,2.6,2.4,Y,{dk:1,lt:1});a.ell(14,2,2.2,2.2,['#a8604a','#eab08c','#ffd6b4','#ffe8d0'],{dk:0});const ac=a.ink().done();x.drawImage(ac,52-ac.ox,oy-19-ac.oy);c.ox=50;c.oy=oy;return c})}
