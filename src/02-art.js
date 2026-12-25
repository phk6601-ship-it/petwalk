/* ───────── 2. 도트 찍기 ───────── */
const U=2.5;                       // 도트 한 칸 = 게임 거리 2.5
const LINE='#2b2038';              // 바깥 테두리 색
const rgb=(()=>{const m={};return h=>m[h]||(m[h]=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)])})();
function mk(w,h){const c=document.createElement('canvas');c.width=w;c.height=h;const x=c.getContext('2d');x.imageSmoothingEnabled=false;return[c,x]}
/* 도트 그림 한 장: 모양을 겹쳐 찍고, 모양마다 안쪽 선과 명암을 자동으로 넣는다. (ox,oy)=기준점 */
class Px{
  constructor(w,h,ox,oy){this.w=w;this.h=h;this.ox=ox;this.oy=oy;this.d=new Array(w*h).fill(null)}
  set(x,y,c){x=Math.round(x+this.ox);y=Math.round(y+this.oy);if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c;return this}
  get(x,y){x+=this.ox;y+=this.oy;return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:null}
  /* f(x,y)가 참인 칸을 칠한다. r=[선,어두움,중간,밝음] */
  part(f,r,{dk=2,lt=2,line=true,clip}={}){const w=this.w,h=this.h,M=new Uint8Array(w*h),at=(i,j)=>i>=0&&j>=0&&i<w&&j<h?M[j*w+i]:0;
    for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(f(i-this.ox,j-this.oy)&&(!clip||clip.has(j*w+i)))M[j*w+i]=1;
    const S=new Set();
    for(let j=0;j<h;j++)for(let i=0;i<w;i++){const k=j*w+i;if(M[k]){S.add(k);this.d[k]=dk&&(!at(i+1,j+dk)||!at(i,j+dk))?r[1]:lt&&(!at(i-1,j-lt)||!at(i,j-lt))?r[3]:r[2]}
      else if(line&&r[0]&&(at(i-1,j)||at(i+1,j)||at(i,j-1)||at(i,j+1)))this.d[k]=r[0]}
    return S}
  ell(cx,cy,rx,ry,r,o){return this.part((x,y)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1,r,o)}
  cap(x0,y0,x1,y1,a,b,r,o){const dx=x1-x0,dy=y1-y0,L=dx*dx+dy*dy||1;return this.part((x,y)=>{const t=clamp(((x-x0)*dx+(y-y0)*dy)/L,0,1);return Math.hypot(x-x0-dx*t,y-y0-dy*t)<=a+(b-a)*t},r,o)}
  poly(p,r,o){return this.part((x,y)=>{let c=false;for(let i=0,j=p.length-1;i<p.length;j=i++){const[a,b]=p[i],[q,s]=p[j];if((b>y)!==(s>y)&&x<(q-a)*(y-b)/(s-b)+a)c=!c}return c},r,o)}
  tint(S,f){for(const k of S){const x=k%this.w-this.ox,y=(k/this.w|0)-this.oy,c=f(x,y,this.d[k]);if(c)this.d[k]=c}}
  row(x,y,s,pal){[...s].forEach((c,i)=>pal[c]&&this.set(x+i,y,pal[c]));return this}
  ink(c=LINE){const w=this.w,h=this.h,D=this.d,o=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(D[j*w+i])continue;if((i&&D[j*w+i-1])||(i<w-1&&D[j*w+i+1])||(j&&D[(j-1)*w+i])||(j<h-1&&D[(j+1)*w+i]))o.push(j*w+i)}
    // 이미 있는 바깥쪽 선을 진하게
    const e=[];for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(D[j*w+i]&&(!i||!D[j*w+i-1]||i===w-1||!D[j*w+i+1]||!j||!D[(j-1)*w+i]||j===h-1||!D[(j+1)*w+i]))e.push(j*w+i);for(const k of e)D[k]=c;return this}
  done(){const[c,x]=mk(this.w,this.h),im=x.createImageData(this.w,this.h);this.d.forEach((v,i)=>{if(v){const q=rgb(v);im.data.set([q[0],q[1],q[2],255],i*4)}});x.putImageData(im,0,0);c.ox=this.ox;c.oy=this.oy;return c}
}
/* 글자로 찍은 작은 그림 */
function grid(s,pal,ink){const R=s.trim().split('\n').map(l=>l.trim()),w=Math.max(...R.map(r=>r.length))+2,h=R.length+2,p=new Px(w,h,0,0);R.forEach((r,j)=>[...r].forEach((c,i)=>{if(pal[c])p.d[(j+1)*w+i+1]=pal[c]}));
  if(ink){const D=p.d.slice();for(let j=0;j<h;j++)for(let i=0;i<w;i++)if(!D[j*w+i]&&((i&&D[j*w+i-1])||(i<w-1&&D[j*w+i+1])||(j&&D[(j-1)*w+i])||(j<h-1&&D[(j+1)*w+i])))p.d[j*w+i]=LINE}
  p.ox=w>>1;p.oy=h>>1;return p.done()}
const B4=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5];
const bayer=(x,y)=>(B4[(y&3)*4+(x&3)]+.5)/16;
function put(im,w,x,y,c,a=255){const i=(y*w+x)*4,q=rgb(c);im.data[i]=q[0];im.data[i+1]=q[1];im.data[i+2]=q[2];im.data[i+3]=a}
/* 점점 바뀌는 하늘: 색 띠 사이를 엇갈린 점으로 잇는다 */
function skyPx(w,h,cols,extra){const[c,x]=mk(w,h),im=x.createImageData(w,h),n=cols.length-1;for(let j=0;j<h;j++){const t=j/h*n,k=Math.min(n-1,t|0),f=clamp((t-k-.3)/.4,0,1);for(let i=0;i<w;i++)put(im,w,i,j,f>bayer(i,j)?cols[k+1]:cols[k])}x.putImageData(im,0,0);extra&&extra(x,w,h);return c}
function cloudPx(x,cx,cy,s,R,cols){const b=[];for(let i=0;i<5;i++){const t=i/4*2-1;b.push([cx+t*s,cy-(1-t*t)*s*.28*R(),s*(.2+.28*(1-t*t))+R()*2])}
  for(let j=-s;j<=0;j++)for(let i=-s*1.6|0;i<s*1.6;i++){const px=cx+i,py=cy+j|0;let top=1e9,inn=0;for(const[a,q,r]of b)if((px-a)**2+(py-q)**2<r*r){inn=1;top=Math.min(top,q-r)}if(inn){const v=(py-top)/(cy-top+1);x.fillStyle=v<.42?cols[0]:v<.75?cols[1]:cols[2];x.fillRect(px|0,py,1,1)}}}
/* 나무: 잎 뭉치를 뒤에서 앞으로 쌓는다 */
const LEAF={or:['#6b2a1e','#a8452a','#d97a35','#f2a64a','#ffd27a'],red:['#5a1f2e','#962f3a','#c94f42','#e88058','#ffb98a'],yel:['#6b4a1e','#a87a2a','#d9ab38','#f5d05a','#fff0a0'],palea:['#b08a78','#c9a283','#dcb891','#ecd0a6','#f7e4c4'],green:['#1f4a3d','#2f6b41','#4f9347','#84bd4d','#c0dd68'],teal:['#1f3f4a','#28605c','#3b8a6c','#66b27a','#a5d58e'],pink:['#6b2f55','#a84a72','#dd7597','#f5a3b4','#ffd3d3'],pale:['#5b9a8e','#6fb099','#87c4a5','#a0d4b2','#bfe4c4'],palep:['#a88fa6','#c5a2b1','#dcb6bf','#eccacb','#f7dfda']};
const BARK=['#3a2430','#5a3838','#7d5044','#a4705a'];
function canopy(p,blobs,pal,R,dens=1){for(const[bx,by,r]of blobs){const n=Array.from({length:24},()=>R());for(let j=-r-2;j<=r+2;j++)for(let i=-r-2;i<=r+2;i++){const a=(Math.atan2(j,i)/TAU+.5)*24,k=n[a|0],q=Math.hypot(i,j*1.12);if(q>r+k*2.4-1)continue;const v=(j*.85-i*-.25)/r+(((i*7+j*13+((i>>1)*5))&7)/7-.5)*.42*dens;p.set(bx+i,by+j,pal[q>r-.6+k&&j>0?0:v>.55?0:v>.12?1:v>-.38?2:v>-.78?3:4])}
    // 잎 자국
    for(let q=0;q<r*1.3*dens;q++){const a=R()*TAU,d=Math.sqrt(R())*r*.85,lx=bx+Math.cos(a)*d|0,ly=by+Math.sin(a)*d|0,c=pal[ly<by-r*.2?4:ly<by+r*.3?3:1];p.set(lx,ly,c);p.set(lx+1,ly,c);p.set(lx+1,ly+1,c)}}}
function treePx(seed,kind,s=1){const R=seeded(seed),W=128*s|0,H=176*s|0,p=new Px(W,H,W>>1,H-1),b=(x,y,r)=>[Math.round(x*s),Math.round(y*s),Math.round(r*s)],pal=LEAF[kind],far=kind.startsWith('pale'),bk=kind==='palea'?['#a88a86','#b89a90','#c4a898','#d4baa6']:far?['#5d8d86','#6b9c91','#79aa9b','#8ab8a6']:BARK;
  p.poly([[-7*s,1],[-5*s,-30*s],[-6*s,-88*s],[6*s,-88*s],[5*s,-30*s],[9*s,1]],bk,{dk:0,lt:0});for(let y=0;y>-88*s;y--){const w=5*s;p.set(-w+2,y,bk[3]);if(R()<.5)p.set(-w+3,y,bk[3]);p.set(w-1,y,bk[1]);p.set(w-2,y,bk[1]);if(R()<.12)for(let q=0;q<4;q++)p.set((R()*4-2)|0,y+q,bk[1])}
  p.cap(0,-62*s,24*s,-86*s,2.6*s,1.6*s,bk,{dk:1,lt:1});p.cap(0,-54*s,-22*s,-80*s,2.4*s,1.5*s,bk,{dk:1,lt:1});
  canopy(p,[b(0,-92,24),b(-34,-94,19),b(34,-96,20),b(-20,-112,24),b(22,-116,25),b(-36,-116,15),b(0,-134,25),b(38,-120,15)].map(q=>[q[0]+(R()*6-3|0),q[1]+(R()*6-3|0),q[2]]),pal,R,far?.6:1);if(!far)p.ink(pal[0]);return p.done()}
function bushPx(seed,fl){const R=seeded(seed),p=new Px(78,48,39,46);canopy(p,[[-20,-12,13],[20,-12,14],[0,-14,17],[-10,-22,13],[12,-23,13]],LEAF.green,R);if(fl)for(let i=0;i<11;i++){const x=(R()*52-26)|0,y=(-8-R()*24)|0;p.set(x,y,fl);p.set(x+2,y,fl);p.set(x+1,y-1,fl);p.set(x+1,y+1,fl);p.set(x+1,y,'#ffd84d')}p.ink(LEAF.green[0]);return p.done()}
const ART={};
/* 옆으로 이어지는 산등성이 */
function hillsPx(w,h,rows,R){const[c,x]=mk(w,h);rows.forEach(([col,hi,y0,amp,f,tuft])=>{let prev=0;for(let i=0;i<w;i++){const a=i/w*TAU,y=Math.round(y0-Math.sin(a*f+y0)*amp-Math.sin(a*(f*2+1)+1)*amp*.4),t=tuft?Math.abs(Math.sin(i*.42+y0)*3+Math.sin(i*.97)*2)|0:0;x.fillStyle=col;x.fillRect(i,y-t,1,h);x.fillStyle=hi;x.fillRect(i,y-t,1,tuft?2:1);if(tuft&&R()<.5)x.fillRect(i,y+4+R()*22|0,2,1);prev=y}});return c}
/* 땅: 풀밭, 오솔길, 그 아래 흙속 단면 */
function groundPx(w,h,P,R,stuff){const[c,x]=mk(w,h),f=(col,a,b,q=1,s=1)=>{x.fillStyle=col;x.fillRect(a|0,b|0,q,s)};
  f(P.g[2],0,6,w,24);f(P.g[1],0,24,w,6);
  if(!P.flat)for(let i=0;i<w;i++){const t=2+((i*7919%5)+(i%3)*1.4|0);f(P.g[2],i,7-t,1,t);if(i%3===0)f(P.g[3],i,6-t,1,3);if(i%7===2)f(P.g[1],i,8-t,1,5)}
  for(let i=0;i<w*.5;i++){const a=R()*w,b=8+R()*18;f(R()<.5?P.g[3]:P.g[1],a,b,2,1)}
  // 오솔길
  for(let i=0;i<w;i++){const a=12+Math.round(Math.sin(i/w*TAU*4)*1.4),b=23+Math.round(Math.sin(i/w*TAU*3+1)*1.4);f(P.p[1],i,a,1,b-a);f(P.p[0],i,b-1);f(P.p[2],i,a+1,1,1);if((i*31%11)<3)f(P.g[2],i,a);if((i*17%9)<3)f(P.g[1],i,b)}
  for(let i=0;i<w/9;i++){const a=R()*w,b=14+R()*7;f(P.p[R()<.5?0:2],a,b,2,1)}
  // 풀 끝이 흙으로 내려오는 부분
  for(let i=0;i<w;i++){const t=[3,5,4,2,1,2,4,6,5,3,2,1][i%12]+(R()*2|0);f(P.g[1],i,29,1,t);f(P.g[0],i,29+t)}
  const y1=31;for(let j=y1;j<h;j++)for(let i=0;i<w;i++){const q=x.getImageData;break}
  const im=x.getImageData(0,0,w,h),A=im.data;for(let j=y1;j<h;j++)for(let i=0;i<w;i++){const k=(j*w+i)*4;if(A[k+3])continue;const d=(j-y1)/90,n=Math.sin(i/w*TAU*5+j*.12)*.08+Math.sin(i/w*TAU*11-j*.3)*.05;const v=d+n;put(im,w,i,j,v<.16?P.s[3]:v<.5?(v<.2&&bayer(i,j)<.5?P.s[3]:P.s[2]):v<.95?(v<.56&&bayer(i,j)<.5?P.s[2]:P.s[1]):P.s[0])}x.putImageData(im,0,0);
  for(let i=0;i<w*h/420;i++){const a=R()*w,b=y1+8+R()*(h-y1-10);f(P.s[R()<.5?3:1],a,b,2,1);if(R()<.3)f(P.s[1],a+1,b+1,2,1)}
  if(stuff)for(let i=0;i<w/46;i++){const a=14+i*46+R()*16,b=48+R()*Math.min(70,h-70),r=3+R()*4|0;for(let j=-r;j<=r;j++)for(let q=-r-1;q<=r+1;q++)if((q/(r+1))**2+(j/r)**2<=1)f(j<-r*.3?P.r[2]:j<r*.4?P.r[1]:P.r[0],a+q,b+j)}
  return c}
const TXT={};
function txt(s,col='#2b2038',bg='#fffbe8',size=11){const key=s+col+bg+size;if(TXT[key])return TXT[key];const[,m]=mk(1,1),font=`${size===11?'':'bold '}${size}px Galmuri11`;m.font=font;const w=Math.ceil(m.measureText(s).width)+6,h=size+8,[c,x]=mk(w,h);x.font=font;x.textBaseline='middle';x.fillStyle='#000';x.fillText(s,3,h/2+.5);
  const a=x.getImageData(0,0,w,h),o=x.createImageData(w,h),on=(i,j)=>i>=0&&j>=0&&i<w&&j<h&&a.data[(j*w+i)*4+3]>110;for(let j=0;j<h;j++)for(let i=0;i<w;i++){if(on(i,j))put(o,w,i,j,col);else if(bg&&(on(i-1,j)||on(i+1,j)||on(i,j-1)||on(i,j+1)||on(i-1,j-1)||on(i+1,j+1)||on(i+1,j-1)||on(i-1,j+1)))put(o,w,i,j,bg)}
  x.putImageData(o,0,0);c.ox=w>>1;c.oy=h>>1;return TXT[key]=c}

function buildArt(){
  const w=G.PW,h=G.PH,R=seeded(42),k=w+'x'+h;
  if(ART.k!==k){ART.k=k;
    ART.sky=skyPx(w,h,['#4aa3d8','#6cbce2','#93d3e6','#bfe6e2','#e6f3d4'],(x)=>{const r=seeded(5);for(let i=0;i<Math.max(5,w/60);i++)cloudPx(x,r()*w,18+r()*h*.36,16+r()*22|0,r,['#ffffff','#e3f4f3','#bfe2ea'])});
    const gy=Math.round(G.GY/U);
    ART.dusk=skyPx(w,h,['#3f4a8c','#6d5aa0','#b0669c','#e57f86','#f8a873','#fdd28a','#fdd28a'],(x)=>{const r=seeded(8),sx=w*.62|0,sy=gy-52;for(let j=-15;j<=15;j++){const q=Math.sqrt(225-j*j)|0;x.fillStyle=j<-4?'#fff6cf':'#ffe9a0';x.fillRect(sx-q,sy+j,q*2,1)}for(let i=0;i<6;i++)cloudPx(x,r()*w,20+r()*(gy-90),14+r()*20|0,r,['#ffd9b0','#f2a08e','#c77a9a'])});
  }
  if(ART.done)return;ART.done=1;
  ART.far=hillsPx(720,130,[['#8fcdc6','#a6dace',40,14,2],['#74b9a8','#93cdb0',66,12,3,1],['#5fa690','#7dbd97',90,9,4,1]],seeded(3));
  ART.mid=(()=>{const[c,x]=mk(840,170),r=seeded(21),T=[treePx(61,'pale',.9),treePx(62,'pale',.75),treePx(63,'palep',.85),treePx(64,'pale',1)];for(let i=0;i<14;i++){const t=T[[0,1,3,2,1,0,3,1,2,0][i%10]],X=20+i*60+r()*20|0;for(const o of[-840,0,840])x.drawImage(t,X-t.ox+o,172-t.height)}return c})();
  ART.tree=[treePx(1,'green'),treePx(2,'teal'),treePx(3,'green',1.12),treePx(4,'pink'),treePx(5,'pink',1.1)];
  ART.bush=[bushPx(11,'#ffffff'),bushPx(12,'#ff8fae'),bushPx(13),bushPx(14,'#ffe36b')];
  const GR=['#2c5c3f','#3f7f45','#5fa84a','#93cf58'],SO=['#3b2338','#573142','#7a4748','#99604f'];
  ART.ground=groundPx(560,240,{g:GR,p:['#b8875a','#dcb67a','#f0d79c'],s:SO,r:['#5d5a78','#8785a3','#b3b4c9']},seeded(9),1);
  ART.hill=groundPx(560,240,{g:['#3a3f66','#4c5a72','#6b7a76','#a09a78'],p:['#8a6a78','#b08a82','#d6ae90'],s:['#2a1c3a','#3c2748','#553558','#6d4560'],r:['#4d4870','#6f6890','#918bab']},seeded(9),1);
  ART.flower=['#ffffff','#ff8fae','#ffe36b','#b69cf0'].map(c=>grid(`.a.\naya\n.a.\n.g.\nig.\n.g.`,{a:c,y:'#f0a83a',g:'#3f7f45',i:'#5fa84a'}));
  ART.grass=grid(`a..b..a\nab.b.ab\n.abbab.\n.abbab.`,{a:'#93cf58',b:'#3f7f45'});
  seasons();
  // 동굴
  const cr=(cs,seed)=>{const p=new Px(52,48,26,46),r=seeded(seed);for(const[dx,l,wd,a]of[[-14,17,4,-.45],[14,18,4,.45],[-7,28,5,-.2],[8,25,5,.22],[0,36,6,.02]]){const tx=dx+Math.sin(a)*l,ty=-Math.cos(a)*l;p.poly([[dx*.5-wd,0],[tx-wd,ty+wd],[tx,ty-1],[tx+wd,ty+wd],[dx*.5+wd,0]],cs,{dk:0,lt:0});p.poly([[dx*.5-wd+1,0],[tx-wd+1,ty+wd],[tx,ty],[tx-1,ty+wd],[dx*.5-1,0]],[null,cs[3],cs[3],cs[3]],{line:false,dk:0,lt:0})}p.ink(cs[0]);return p.done()};
  ART.crystal=[cr(['#1c4a70','#2f86a8','#4cc3cf','#b8f5ea'],1),cr(['#5b2468','#a83f92','#e573b4','#ffc9e4'],2),cr(['#7a4318','#cc7f2c','#f7bd4a','#fff0ae'],3)];
  ART.cave=(()=>{const W=640,H=420,r=seeded(61),[c,x]=mk(W,H),im=x.createImageData(W,H),cols=['#1a1433','#241b46','#30255a','#3d316c'];const bl=Array.from({length:46},()=>[r()*W,r()*H,20+r()*46,r()]);for(let j=0;j<H;j++)for(let i=0;i<W;i++){let v=.34+Math.sin(j/H*Math.PI)*.22;for(const[a,b,q,z]of bl){let dx=Math.abs(i-a);dx=Math.min(dx,W-dx);const d=Math.hypot(dx,(j-b)*1.3)/q;if(d<1)v+=z>.5?(1-d)*.3:-(1-d)*.26}v=clamp(v,0,.99)*3;const k=v|0;put(im,W,i,j,(v-k)>bayer(i,j)*.6+.2?cols[k+1]:cols[k])}x.putImageData(im,0,0);
    {const[c2,y]=mk(W,96);for(let i=0;i<20;i++){const X=i*32+r()*14|0,L=20+r()*70|0;for(let j=0;j<L;j++){const q=Math.round((1-j/L)*9);y.fillStyle='#150f2a';y.fillRect(X-q,j,q*2+1,1);y.fillStyle='#2c2252';y.fillRect(X-q,j,1,1)}}ART.spikes=c2}
    for(let i=0;i<90;i++){x.fillStyle=['#8a7cc4','#5e54a0','#ffe9a0'][i%3];x.fillRect(r()*W|0,r()*H|0,1,1)}return c})();
  buildItems();moreItems();
}
/* ── 계절 ── */
const SKY={spring:[['#4aa3d8','#6cbce2','#93d3e6','#bfe6e2','#e6f3d4'],['#ffffff','#e3f4f3','#bfe2ea'],5],summer:[['#1f7fd0','#3b9ce0','#6cbdec','#a5def2','#dff6ee'],['#ffffff','#eafaff','#c5e8f7'],15],autumn:[['#5a8fc4','#86b2d2','#b9cfd2','#f0dcb4','#ffe2a8'],['#fff6e6','#f5dcc0','#e0bda8'],25],
  winter:[['#7d9cc4','#9db8d6','#bfd3e6','#dde8f2','#f2f4f6'],['#ffffff','#eef3f8','#d3e0ec'],35],night:[['#0f1238','#1a1d4e','#2a2d68','#3d3f80','#55528f'],null,45],dawn:[['#2c3566','#4d4f8c','#8a6ba0','#d08aa0','#f7b48a','#ffdf9c'],['#ffd9b8','#e39aa0','#a878a4'],55]};
const skyOf=n=>cached('sky'+n+G.PW+'x'+G.PH,()=>{const[c,cl,sd]=SKY[n];return skyPx(G.PW,G.PH,c,x=>{const r=seeded(sd),w=G.PW,h=G.PH;if(cl)for(let i=0;i<Math.max(5,w/60);i++)cloudPx(x,r()*w,18+r()*h*.36,(n==='summer'?20:16)+r()*22|0,r,cl);if(n==='night')for(let i=0;i<w*h/700;i++){x.fillStyle=['#ffffff','#b8c0ff','#ffe9b0'][i%3];x.globalAlpha=.4+r()*.5;x.fillRect(r()*w|0,r()*h*.8|0,1,1)}})});
function barePx(seed,s=1,snow=1,pale){const R=seeded(seed),p=new Px(210*s|0,200*s|0,105*s|0,(200*s|0)-2),B=pale?['#8fa4c4','#9cb0ce','#aabcd8','#b8c9e2']:BARK,go=(x,y,a,l,w,d)=>{const X=x+Math.sin(a)*l,Y=y-Math.cos(a)*l;p.cap(x,y,X,Y,w,w*.72,B,{dk:w>2?1:0,lt:w>2?1:0});if(d)for(const q of d>3?[-.5,.42]:[-.55-R()*.2,.05+R()*.2,.6+R()*.15])go(X,Y,a+q*(.8+R()*.4),l*(.66+R()*.12),w*.62,d-1)};
  go(0,0,0,56*s,6*s,3);if(!pale)p.ink();if(snow){const D=p.d.slice(),w=p.w;for(let j=2;j<p.h;j++)for(let i=0;i<w;i++){const k=j*w+i;if(D[k]&&!D[k-w]){p.d[k]='#ffffff';p.d[k-w]='#ffffff';if(D[k+w]&&(i*7+j*3)%5<3)p.d[k+w]='#cddff0'}}}return p.done()}
function palmPx(seed,s=1,pale){const R=seeded(seed),p=new Px(170,190,80,186),B=pale?['#7cb4c0','#86bcc6','#92c6cc','#9ecfd2']:['#5a3a2c','#8a5f3e','#b98a58','#dcb67a'],L=pale?['#6bb0a8','#78bbae','#88c7b4','#9ad3bc']:['#1a4a3a','#2a7a4a','#4faa50','#9ad85a'],bend=(R()-.3)*34;let x=0,y=0;const n=11;for(let i=0;i<n;i++){const t=(i+1)/n,X=Math.sin(t*1.4)*bend,Y=-t*112*s;p.cap(x,y,X,Y,5.2-t*2,5-t*2,B,{dk:1,lt:1});x=X;y=Y}
  for(let i=0;i<9;i++){const a=-1.75+i*.44+(R()-.5)*.14;let px=x,py=y,an=a;const len=9;for(let k=0;k<len;k++){const X=px+Math.sin(an)*7*s,Y=py-Math.cos(an)*7*s,w=k<2?1.8:k<6?3.6:2.4;p.cap(px,py,X,Y,w,w,L,{dk:1,lt:1,line:k<2});px=X;py=Y;an+=(an<0?-1:1)*(.13+Math.abs(Math.sin(an))*.09)}}
  if(!pale)for(const[a,b]of[[-4,3],[4,4],[0,7]])p.ell(x+a,y+b,3.6,3.8,['#3a2430','#6b4430','#8f6040','#b8875a'],{dk:1,lt:1});if(!pale)p.ink();return p.done()}
function strip(w,h,items){const[c,x]=mk(w,h);for(const[im,X,Y]of items)for(const o of[-w,0,w])x.drawImage(im,X-im.ox+o,(Y??h+2)-im.oy);return c}
function reedPx(seed){const R=seeded(seed),p=new Px(46,52,23,50);for(let i=0;i<11;i++){const x=(i-5)*3+R()*2,l=22+R()*18,b=(R()-.3)*12;p.cap(x,0,x+b*.5,-l*.7,.7,.6,['#8a6a34','#a8843c','#c9a24a','#e0c46a'],{line:false,dk:0,lt:0});p.cap(x+b*.5,-l*.7,x+b,-l,1.7,1,['#b09a88','#e0d0ba','#f7ecd8','#ffffff'],{line:false,dk:1,lt:1})}return p.ink('#6b4a2e').done()}
const season=n=>ART.S[n]||(ART.S[n]=MAKE[n]());
function seasons(){ART.S={spring:{far:ART.far,mid:ART.mid,tree:ART.tree,bush:ART.bush,ground:ART.ground,deco:[ART.grass,...ART.flower]}}}
const MAKE={summer(){
  const P=[palmPx(1),palmPx(2,1.12),palmPx(5,.92)],pp=[palmPx(3,.8,1),palmPx(4,.7,1)],r=seeded(4);
  const isle=(()=>{const[c,x]=mk(720,60);for(const[cx0,w,h]of[[120,70,24],[330,110,34],[560,46,16]])for(let i=-w;i<w;i++){const y=Math.round(h*Math.sqrt(1-(i/w)**2)+Math.sin(i*.5)*1.5);x.fillStyle='#6fb8b0';x.fillRect(cx0+i,60-y,1,y);x.fillStyle='#8fd0b8';x.fillRect(cx0+i,60-y,1,3)}return c})();
  const pebble=grid(`.aa.\nabbb\n.bb.`,{a:'#ffffff',b:'#d9c8b8'}),starf=grid(`..a..\naabaa\n.aba.\n.a.a.`,{a:'#f0785a',b:'#ffb08a'}),shell0=grid(`.aba.\nababa\nababa\n.bbb.`,{a:'#ffd3dc',b:'#f598ac'}),bgr=grid(`a...a\n.a.a.\n.aaa.`,{a:'#a8b45a'});
  return{far:isle,mid:null,tree:[P[0],P[1],P[2]],bush:[parasol('#e5484d'),parasol('#35b0a0'),reedPx(7),reedPx(8)],ground:groundPx(560,240,{flat:1,g:['#c49a62','#e0ba7c','#f5dca2','#fff0c4'],p:['#d6b076','#f0d498','#fdeebc'],s:['#7a5644','#a0744f','#c4945f','#dcb278'],r:['#c48a7a','#e8b8a0','#fbe0cc']},seeded(19),1),deco:[bgr,pebble,starf,shell0,pebble]}},
autumn(){const r=seeded(4);
  const ot=[treePx(1,'or'),treePx(2,'red'),treePx(3,'yel',1.1),treePx(4,'or',1.05),treePx(5,'red',1.1)],am=[treePx(61,'palea',.9),treePx(62,'palea',.75),treePx(64,'palea',1)];
  return{far:hillsPx(720,130,[['#c9b8a8','#dccbb4',40,14,2],['#c99a72','#ddb488',66,12,3,1],['#b8804f','#d6a262',90,9,4,1]],seeded(3)),mid:strip(840,170,Array.from({length:12},(_,i)=>[am[i%3],20+i*70+r()*20|0,172])),tree:ot,bush:[reedPx(1),reedPx(2),reedPx(3),reedPx(4)],ground:groundPx(560,240,{g:['#5a4526','#8a6f30','#b89640','#e0c25c'],p:['#a8764a','#cc9c64','#e6c088'],s:['#38222e','#573440','#784a40','#96603e'],r:['#5d5a78','#8785a3','#b3b4c9']},seeded(9),1),deco:[grid(`a..b..a\nab.b.ab\n.abbab.`,{a:'#e0c25c',b:'#8a6f30'}),leafS('#d97a35','#a8452a'),leafS('#c94f42','#962f3a'),leafS('#f5d05a','#d9ab38'),leafS('#d97a35','#a8452a')]}},
winter(){const r=seeded(6),pebble=grid(`.aa.\nabbb\n.bb.`,{a:'#ffffff',b:'#b5cde6'});
  const wt=[barePx(1),barePx(2,.95),barePx(3,1.05),barePx(4),barePx(5,1.02)],wp=[barePx(6,.8,0,1),barePx(7,.7,0,1)],sb=(seed)=>{const R=seeded(seed),p=new Px(78,48,39,46);canopy(p,[[-20,-10,12],[20,-10,13],[0,-12,16],[-9,-20,12],[12,-21,12]],['#8fb0d6','#b5cde6','#dbe8f5','#f2f8fd','#ffffff'],R,.5);return p.ink('#6f8cb8').done()};
  return{far:hillsPx(720,130,[['#c3d3e4','#dbe6f0',40,14,2],['#b0c4dc','#d0deec',66,12,3,1],['#9cb4d2','#c2d4e8',90,9,4,1]],seeded(3)),mid:strip(840,170,Array.from({length:12},(_,i)=>[wp[i%2],20+i*70+r()*20|0,172])),tree:wt,bush:[sb(11),sb(12),sb(13),sb(14)],ground:groundPx(560,240,{g:['#7f9cc4','#b5cde6','#e2eef8','#ffffff'],p:['#a9bfdc','#cddff0','#e8f1fa'],s:['#332a48','#4d3f5e','#6b5670','#887082'],r:['#5d5a78','#8785a3','#c3cce0']},seeded(9),1),deco:[grid(`.a.\naba`,{a:'#ffffff',b:'#b5cde6'}),pebble,grid(`.a.\naba`,{a:'#ffffff',b:'#b5cde6'}),pebble,pebble]}}};
const leafS=(a,b)=>grid(`..a..\n.aba.\naabaa\n.aba.\n..b..`,{a,b});
function parasol(c){const p=new Px(84,84,42,82);p.poly([[-1.5,0],[-1.5,-66],[1.5,-66],[1.5,0]],['#8a7f96','#d6d0dc','#ffffff','#ffffff'],{dk:0,lt:0});const D=[LINE,shadeHex(c,-.25),c,shadeHex(c,.3)],S=p.part((x,y)=>y<=-46&&(x/36)**2+((y+46)/27)**2<1,D,{dk:2,lt:2});p.tint(S,(x,y)=>{const k=Math.floor((x/Math.sqrt(Math.max(.05,1-((y+46)/27)**2))+36)/14.5);return k%2?'#fffbe8':null});p.poly([[8,0],[30,-9],[34,-7],[13,3]],[LINE,'#3a86c0','#6cbce8','#b8e8fa'],{dk:1,lt:1});return p.ink().done()}
/* 반짝이는 바다: y0에서 y1까지 */
function sea(y0,y1,cols=['#2f8fd0','#35a4d8','#45bcdc','#6fd3e0'],sp='#e6fbff'){const h=y1-y0;for(let j=0;j<h;j++)box(cols[Math.min(3,Math.floor(j/h*4+bayer(j,j>>1)*.6))],0,y0+j,G.PW,1);for(let i=0;i<G.PW/5;i++){const v=(i*53)%h,q=1+v/h*7|0;if(Math.sin(G.t*1.7+i*2.3)>.1)box(sp,((i*97-camX*(.15+v/h*.5)+Math.sin(G.t+i)*5)%G.PW+G.PW)%G.PW,y0+v,q,1)}}
const tile=(img,off,y,w=img.width)=>{off=Math.round(off);let s=-(((off%w)+w)%w);for(;s<G.PW;s+=w)cx.drawImage(img,s,Math.round(y))};
const spr=(img,x,y,flip)=>{x=Math.round(x);y=Math.round(y);if(flip){cx.save();cx.translate(x+1,0);cx.scale(-1,1);cx.drawImage(img,-img.ox,y-img.oy);cx.restore()}else cx.drawImage(img,x-img.ox,y-img.oy)};
const box=(c,x,y,w,h)=>{cx.fillStyle=c;cx.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))};
const disc=(c,x,y,r)=>{cx.fillStyle=c;x=Math.round(x);y=Math.round(y);for(let j=-r;j<=r;j++){const q=Math.round(Math.sqrt(r*r-j*j+r*.6));cx.fillRect(x-q,y+j,q*2+1,1)}};
