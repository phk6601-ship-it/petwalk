/* ───────── 4. 소리 (모두 코드로 만든 소리) ───────── */
const SND=(()=>{
  let ac,out,mus,noise,mode=null,next=0,step=0,on=true;
  // 이 게임의 주제 가락. 장면마다 빠르기와 악기만 바뀐다.
  const MEL=[72,0,69,70,72,74,72,0,69,67,0,0,65,0,69,72,0,77,76,74,70,72,0,0,72,0,69,70,72,74,77,0,74,72,0,0,70,0,74,72,0,69,67,69,67,65,0,0];
  const CH=[[41,57,60],[46,58,62],[41,57,60],[48,55,64],[41,57,60],[50,57,65],[48,58,64],[48,55,64],[41,57,60],[46,58,62],[46,58,65],[41,57,60],[43,58,62],[41,57,60],[48,58,64],[41,57,60]];
  const f=m=>440*2**((m-69)/12);
  function init(){if(ac){if(ac.state==='suspended')ac.resume();return}try{ac=new(window.AudioContext||window.webkitAudioContext)();out=ac.createGain();out.gain.value=on?.8:0;const c=ac.createDynamicsCompressor();out.connect(c);c.connect(ac.destination);mus=ac.createGain();mus.gain.value=.5;mus.connect(out);
    noise=ac.createBuffer(1,ac.sampleRate,ac.sampleRate);const d=noise.getChannelData(0);for(let i=0;i<d.length;i++)d[i]=Math.random()*2-1;setInterval(tick,60)}catch(e){}}
  function tone(fr,t,d,v,type='sine',to,dst=out){const o=ac.createOscillator(),g=ac.createGain();o.type=type;o.frequency.setValueAtTime(fr,t);if(to)o.frequency.exponentialRampToValueAtTime(to,t+d);g.gain.setValueAtTime(0,t);g.gain.linearRampToValueAtTime(v,t+.008);g.gain.exponentialRampToValueAtTime(.0008,t+d);o.connect(g);g.connect(dst);o.start(t);o.stop(t+d+.03)}
  function hiss(t,d,v,fr,q=1,to){const s=ac.createBufferSource(),b=ac.createBiquadFilter(),g=ac.createGain();s.buffer=noise;s.loop=true;b.type='bandpass';b.frequency.setValueAtTime(fr,t);if(to)b.frequency.exponentialRampToValueAtTime(to,t+d);b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0008,t+d);s.connect(b);b.connect(g);g.connect(out);s.start(t,Math.random());s.stop(t+d+.03)}
  const box=(m,t,v,d=1.5)=>{tone(f(m),t,d,v,'sine',0,mus);tone(f(m)*3,t,d*.35,v*.22,'sine',0,mus);tone(f(m)*2,t,d*.5,v*.25,'triangle',0,mus)};
  const MODES={forest:[.44,.2],play:[.27,.17],cart:[.185,.15],dusk:[.62,.22],sea:[.33,.17],night:[.7,.2],kite:[.4,.18],home:[.56,.2],still:[1.05,.24]};
  function tick(){if(!mode||!ac||ac.state!=='running')return;const[B,V]=MODES[mode];if(next<ac.currentTime)next=ac.currentTime+.08;
    while(next<ac.currentTime+.3){const i=step%48,m=MEL[i],c=CH[i/3|0],b=i%3;if(m)box(m+(mode==='cart'?0:0),next,V,mode==='play'?.5:mode==='cart'?.4:mode==='still'?3:1.8);
      if(mode==='still'){if(b===0)box(c[1]-12,next,V*.25,3)}else if(b===0)tone(f(c[0]),next,B*2.2,V*1.1,'triangle',0,mus);else if(mode!=='dusk'||b===1){box(c[1],next,V*.3,.8);box(c[2],next,V*.3,.8)}
      if(mode==='cart'){tone(f(c[0]+12),next+B/2,.12,V*.8,'triangle',0,mus);hiss(next,.04,b===0?.09:.04,b===0?300:6000)}
      if((mode==='play'||mode==='sea')&&b)hiss(next,.03,.03,5200);next+=B;step++}}
  const FX={
    bell(t){tone(2350,t,.5,.07);tone(3520,t+.02,.35,.035);tone(2640,t+.11,.45,.05)},munch(t){for(let i=0;i<3;i++)hiss(t+i*.13,.06,.12,rand(900,1500),2)},blow(t){hiss(t,.7,.09,900,.8,500)},
    voice(t){if(PET.kind==='dog'){const k=1.25-PET.grow*.3;for(const d of pick([[0],[0,.17]])){tone(620*k,t+d,.12,.32,'sawtooth',260*k);hiss(t+d,.08,.18,900,2)}}else{tone(560,t,.16,.16,'triangle',980);tone(980,t+.14,.34,.18,'triangle',470);tone(1960,t+.14,.25,.04,'sine',940)}},
    whine(t){tone(700,t,.45,.12,'triangle',1100);tone(1000,t+.4,.35,.1,'triangle',600)},
    purr(t){for(let i=0;i<9;i++)hiss(t+i*.07,.05,.12,PET.kind==='dog'?700:140,2)},
    step(t){hiss(t,.05,.05,rand(500,900),1.5)},jump(t){tone(300,t,.16,.14,'sine',640)},land(t){tone(130,t,.12,.25,'sine',60)},
    pop(t){tone(500,t,.09,.2,'sine',1100)},pick(t){tone(880,t,.1,.14);tone(1320,t+.06,.2,.12)},gem(t){tone(rand(1300,1500),t,.22,.09);tone(2200,t+.04,.2,.05)},
    yay(t){[72,76,79,84].forEach((m,i)=>box(m,t+i*.09,.4,1))},big(t){[65,69,72,77,81,84].forEach((m,i)=>box(m,t+i*.11,.42,1.6))},no(t){tone(300,t,.13,.16,'triangle',220);tone(220,t+.13,.2,.16,'triangle',150)},
    throw(t){hiss(t,.28,.16,500,1,2400)},swish(t){hiss(t,.16,.12,900,1,2600)},dig(t){hiss(t,.12,.26,rand(300,600),1.2)},rub(t){hiss(t,.07,.06,rand(2500,4500),2)},bub(t){tone(rand(500,1300),t,.06,.06,'sine',rand(1400,2200))},
    splash(t){hiss(t,.5,.35,700,.7,2200);tone(200,t,.2,.2,'sine',80)},shake(t){for(let i=0;i<12;i++)hiss(t+i*.055,.045,.22,1400+i%2*900,1.4)},
    toot(t){tone(130,t,.32,.24,'sawtooth',85);tone(95,t+.05,.3,.18,'square',70)},rattle(t){hiss(t,.03,.05,1700,3)},crash(t){hiss(t,.25,.4,500,.8,150);tone(110,t,.2,.3,'square',50)},whoosh(t){hiss(t,1.1,.3,300,.8,1800)},scream(t){for(const k of[1,1.27]){tone(600*k,t,.5,.08,'triangle',1050*k);tone(1050*k,t+.45,1.1,.09,'triangle',520*k)}},camera(t){hiss(t,.04,.4,3000);hiss(t+.09,.05,.3,2000)},sob(t){hiss(t,.15,.05,800,1.3,1250);hiss(t+.24,.13,.045,900,1.3,1300);hiss(t+.58,.7,.05,680,1.1,380)},sigh(t){hiss(t,1.3,.05,620,.9,260)},tear(t){tone(1150,t,.09,.03,'sine',760)},heart(t){tone(58,t,.16,.4,'sine',42);tone(52,t+.22,.2,.3,'sine',38)},wind(t){hiss(t,1.6,.12,260,.8,700)},cough(t){hiss(t,.09,.3,700,1.4);hiss(t+.2,.1,.26,600,1.4)},leaf(t){hiss(t,.13,.1,3200,1.2,1800)},bat(t){tone(2600,t,.08,.05,'square',3200)}};
  return{init,note(m){if(ac&&on)box(m,ac.currentTime+.005,.5,1.6)},play(n){if(ac&&on&&FX[n])try{FX[n](ac.currentTime+.005)}catch(e){}},music(m){if(m!==mode){mode=m;step=0;next=0}},toggle(){on=!on;if(out)out.gain.value=on?.8:0;return on},get on(){return on},sleep(z){if(ac)z?ac.suspend():ac.resume()}}
})();
