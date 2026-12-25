/* ───────── 1. 작은 도구들 ───────── */
const TAU=Math.PI*2, INK='#43303a';
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t, ease=t=>t*t*(3-2*t);
const rand=(a=1,b)=>b===undefined?Math.random()*a:a+Math.random()*(b-a), pick=a=>a[Math.floor(Math.random()*a.length)];
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function seeded(s){return()=>{s=s+0x6D2B79F5|0;let t=Math.imul(s^s>>>15,1|s);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
// 이름 뒤에 붙는 말을 받침에 맞게 고르기: J('콩','이/가') → '콩이'
function J(w,p){const c=w.charCodeAt(w.length-1)-0xAC00,b=c>=0&&c<11172&&c%28>0,[x,y]=p.split('/');return w+(b?x:y)}
const $=id=>document.getElementById(id);
const P2=d=>new Path2D(d);
