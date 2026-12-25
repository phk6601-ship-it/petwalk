/* ───────── 교실에서 할 때: 방 번호, 잠금, 겨울 문 ───────── */
let cls=null;
function mkClass(){
  // 깃허브 주소에서만 교실 모드. ?solo 는 잠금 없이 혼자 하기
  if(QS.has('solo')||!(DEMO||/\.github\.io$/.test(location.hostname)))return null;
  const c={on:1,locked:true,st:null,me:null,online:true},id=LS.get('dev')||(()=>{const v=Math.random().toString(36).slice(2,10);LS.set('dev',v);return v})();let bound=0;
  const lock=()=>{const open=isOpen(c.st)&&c.online&&c.me;c.locked=!open;const cover=!!c.me&&!open;show('lock',cover);if(cover){IN.l=IN.r=IN.down=IN.hold=0;document.activeElement?.blur?.();$('loT').textContent=c.online?'잠깐 멈춤':'인터넷을 연결하는 중';$('loP').textContent=c.online?'선생님이 켜면 이어서 할 수 있어요':'연결되면 이어서 할 수 있어요'}SND.sleep(cover||document.hidden)};
  const petInfo=()=>({kind:PET.kind,fur:PET.fur,mark:PET.mark,collar:PET.collar,name:PET.name,wear:PET.wear,grow:PET.grow,old:PET.old|0});
  const push=v=>c.me&&NET.db.update('players/'+c.me.num,{...v,at:NET.now(),on:true}).catch(()=>{});
  c.mark=i=>push({ch:i,pet:petInfo(),gate:null});
  c.gate=async()=>{if(c.st?.winter)return;push({gate:1,ch:14});show('hud',false);buttons();show('wait');try{await until(()=>c.st?.winter)}finally{show('wait',false)}push({gate:null})};
  c.letterOpen=()=>show('leS',true);c.sendLetter=t=>$('leK').checked?NET.db.set('letters/'+c.me.num,{t:t.slice(0,2000),name:c.me.name,pet:PET.name,at:NET.now()}).catch(()=>{}):NET.db.remove('letters/'+c.me.num).catch(()=>{});
  const err=t=>{const e=$('joE');if(e)e.textContent=t};
  function askRoom(m=''){c.me=null;show('ban1');show('lock',false);$('jo').innerHTML='<p style="margin-bottom:10px">선생님 화면에 있는 방 번호 4자리를 적어요</p><input id="rm" inputmode="numeric" maxlength="4" autocomplete="off" aria-label="방 번호"><p id="joE" style="color:#a8242c;min-height:27px;margin:8px 0"></p><button class="btn go" id="rmG">들어가기</button>';err(m);const f=()=>{const v=$('rm').value.trim();if(!/^\d{4}$/.test(v))return err('숫자 4자리를 적어 주세요');NET.room=v;enter()};$('rmG').onclick=f;$('rm').onkeydown=e=>e.key==='Enter'&&f()}
  async function enter(){err('들어가는 중이에요');try{await connect()}catch(e){return askRoom('연결하지 못했어요. 인터넷을 확인해 주세요')}let s;try{s=await NET.db.get('state')}catch(e){return askRoom('선생님께 알려 주세요: Firebase 규칙에 petwalk 칸이 없어요')}
    if(!s)return askRoom('그 번호의 방이 없어요. 다시 확인해 주세요');c.st=s;const m=LS.get('me');if(m&&m.room===NET.room){const p=await NET.db.get('players/'+m.num);if(p&&p.dev===id&&p.gid===s.gid)return joined(m)}askNum()}
  async function askNum(){show('ban1');const ps=await NET.db.get('players')||{};$('jo').innerHTML=`<label for="nmS">이름</label><input id="nmS" maxlength="8" autocomplete="off"><p style="margin-top:14px">번호를 골라요</p><div id="nums">${Array.from({length:c.st.max||25},(_,i)=>`<button type="button" data-n="${i+1}" aria-pressed="false" ${ps[i+1]&&ps[i+1].dev!==id?'disabled':''}>${i+1}</button>`).join('')}</div><p id="joE" style="color:#a8242c;min-height:27px"></p><button class="btn go" id="jG">시작하기</button>`;let n=0;
    $('nums').onclick=e=>{const b=e.target.closest('button');if(!b||b.disabled)return;n=+b.dataset.n;[...$('nums').children].forEach(q=>q.setAttribute('aria-pressed',q===b));SND.init()};
    $('jG').onclick=async()=>{SND.init();const name=$('nmS').value.trim();if(!name)return err('이름을 적어 주세요');if(!n)return err('번호를 골라 주세요');const r=await NET.db.tx('players/'+n,p=>p&&p.dev!==id&&p.gid===c.st.gid?undefined:{dev:id,name,num:n,gid:c.st.gid,at:NET.now(),on:true,ch:-1});if(!r.committed){askNum();return}const me={room:NET.room,num:n,name,gid:c.st.gid};LS.set('me',me);try{localStorage.removeItem(KEY)}catch(e){}joined(me)}}
  function joined(me){c.me=me;show('ban1',false);NET.db.bye('players/'+me.num,{on:false});push({});title();if(!bound){bound=1;NET.db.conn(v=>{c.online=v;if(v&&c.me){NET.db.bye('players/'+c.me.num,{on:false});push({})}lock()});NET.db.on('state',s=>{c.st=s;if(!s){G.run++;askRoom('방이 닫혔어요');return}lock()});setInterval(()=>{lock();if(!c.locked)push({})},25000)}
    c.un?.();c.un=NET.db.on('players/'+me.num,p=>{if(c.me&&(!p||p.dev!==id)){LS.set('me',null);c.me=null;G.run++;show('lock',false);askNum()}});lock()}
  c.start=()=>{title();const go2=()=>NET.room?(show('ban1'),$('jo').innerHTML='<p id="joE"></p>',enter()):askRoom();go2()};
  $('waA').onclick=()=>album(0);
  for(const k of['pointerdown','keydown','touchstart'])addEventListener(k,e=>{if(c.locked&&c.me){e.stopPropagation();e.preventDefault()}},{capture:true,passive:false});
  return c}
