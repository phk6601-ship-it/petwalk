/* ───────── 교실 연결 (Firebase는 petwalk 칸만 쓴다) ───────── */
const FB={apiKey:"AIzaSyBGeoUHm3P6_SnodXkL4pPe0ELxBKow7WE",authDomain:"paperboom.firebaseapp.com",databaseURL:"https://paperboom-default-rtdb.asia-southeast1.firebasedatabase.app",projectId:"paperboom",storageBucket:"paperboom.firebasestorage.app",messagingSenderId:"128502426641",appId:"1:128502426641:web:433b6d35066051f076d5b0"};
const QS=new URLSearchParams(location.search),DEMO=QS.has('demo'),NET={room:/^\d{4}$/.test(QS.get('c')||'')?QS.get('c'):'',off:0,db:null,now:()=>Date.now()+NET.off};
const HALF=12*36e5,isOpen=s=>!!s&&!!s.open&&NET.now()-(s.openAt||0)<HALF;   // 켜 둔 채 12시간이 지나면 저절로 잠긴다
const LS={get(k){try{return JSON.parse(localStorage.getItem('petwalk-'+k)||'null')}catch(e){return null}},set(k,v){try{v==null?localStorage.removeItem('petwalk-'+k):localStorage.setItem('petwalk-'+k,JSON.stringify(v))}catch(e){}}};
const addJs=u=>new Promise((ok,no)=>{const s=document.createElement('script');s.src=u;s.onload=ok;s.onerror=()=>no(new Error('load'));document.head.append(s)});
let fbDb=null;
async function connect(){
  if(DEMO){NET.db=demoDb();return}
  if(!fbDb){const u='https://www.gstatic.com/firebasejs/10.12.2/firebase-';await addJs(u+'app-compat.js');await Promise.all([addJs(u+'database-compat.js'),addJs(u+'auth-compat.js')]);firebase.initializeApp(FB);await firebase.auth().signInAnonymously();fbDb=firebase.database();fbDb.ref('.info/serverTimeOffset').on('value',s=>NET.off=s.val()||0)}
  const base='petwalk/r'+NET.room+'/',r=p=>fbDb.ref(base+p);
  NET.db={on:(p,f,e)=>{const q=r(p),h=q.on('value',s=>f(s.val()),x=>e&&e(x));return()=>q.off('value',h)},get:p=>r(p).get().then(s=>s.val()),set:(p,v)=>r(p).set(v),update:(p,v)=>r(p).update(v),remove:p=>r(p).remove(),tx:(p,f)=>r(p).transaction(f),wipe:()=>fbDb.ref('petwalk/r'+NET.room).remove(),conn:f=>fbDb.ref('.info/connected').on('value',s=>f(!!s.val())),bye:(p,v)=>r(p).onDisconnect().update(v)}}
/* 시험 모드(?demo): 인터넷 없이 같은 브라우저 안에서만 */
function demoDb(){const K='petwalk-demo-r'+NET.room,L=[],all=()=>{try{return JSON.parse(localStorage.getItem(K)||'{}')||{}}catch(e){return{}}},at=(o,p)=>p.split('/').reduce((a,k)=>a?.[k],o),put=(p,v)=>{const o=all(),k=p.split('/');let a=o;k.slice(0,-1).forEach(q=>a=a[q]&&typeof a[q]==='object'?a[q]:a[q]={});v==null?delete a[k.at(-1)]:a[k.at(-1)]=v;localStorage.setItem(K,JSON.stringify(o));fire()},fire=()=>{const o=all();[...L].forEach(l=>{const j=JSON.stringify(at(o,l.p)??null);if(j!==l.j){l.j=j;l.f(JSON.parse(j))}})};
  addEventListener('storage',e=>e.key===K&&fire());const later=f=>new Promise(ok=>setTimeout(()=>{f();ok()},12));
  return{on:(p,f)=>{const l={p,f};L.push(l);setTimeout(fire,8);return()=>{const i=L.indexOf(l);i>=0&&L.splice(i,1)}},get:async p=>at(all(),p)??null,set:(p,v)=>later(()=>put(p,v)),update:(p,v)=>later(()=>{const m={...at(all(),p)};for(const k in v)v[k]===null?delete m[k]:m[k]=v[k];put(p,m)}),remove:p=>later(()=>put(p,null)),tx:async(p,f)=>{const v=f(at(all(),p)??null);if(v!==undefined)put(p,v);return{committed:v!==undefined}},wipe:()=>later(()=>{localStorage.removeItem(K);fire()}),conn:f=>f(true),bye(){}}}
