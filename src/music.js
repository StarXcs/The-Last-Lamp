// ===================== MUSIC: written as it plays, warm when things go well and cold when they do not =====================
const SCALES={maj:[0,2,4,5,7,9,11],mix:[0,2,4,5,7,9,10],dor:[0,2,3,5,7,9,10],aeo:[0,2,3,5,7,8,10]};
// the tune, as steps of the scale and lengths in eighths; the scale underneath changes with the mood
const TUNE=[[[4,3],[5,1],[4,2],[2,2]],[[1,3],[2,1],[0,4]],[[3,3],[4,1],[5,2],[3,2]],[[4,6],[null,2]],[[7,3],[6,1],[5,2],[4,2]],[[5,3],[4,1],[2,4]],[[3,2],[2,2],[1,2],[3,2]],[[0,6],[null,2]]];
const CHORDS=[0,5,3,4,0,5,3,0], CHORDS2=[3,0,5,4,3,0,1,4];
function mkMusic(ctx,dest){
  const G=v=>{const g=ctx.createGain();g.gain.value=v;return g},out=G(1),wet=G(.34),comp=ctx.createDynamicsCompressor();comp.threshold.value=-20;comp.ratio.value=3.5;comp.attack.value=.01;comp.release.value=.3;out.connect(comp).connect(dest);
  const len=ctx.sampleRate*2.6|0,ir=ctx.createBuffer(2,len,ctx.sampleRate);for(let c=0;c<2;c++){const d=ir.getChannelData(c);let lp=0;for(let i=0;i<len;i++){const q=i/len;lp+=((Math.random()*2-1)-lp)*(.5-.38*q);d[i]=lp*Math.pow(1-q,2.6)}}const rev=ctx.createConvolver();rev.buffer=ir;wet.connect(rev).connect(out);
  const nb=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate);{const d=nb.getChannelData(0);let a=0;for(let i=0;i<d.length;i++){a+=((Math.random()*2-1)-a)*.35;d[i]=a}for(let i=0;i<4000;i++){const q=i/4000;d[i]=d[i]*q+d[d.length-4000+i]*(1-q)}}
  const hiss=(f,q)=>{const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=G(0);s.buffer=nb;s.loop=true;s.loopEnd=(nb.length-4000)/ctx.sampleRate;b.type='bandpass';b.frequency.value=f;b.Q.value=q;s.connect(b).connect(g).connect(out);s.start();return{b,g}};
  const wind=hiss(420,1.1),room=hiss(110,.7),hum=ctx.createOscillator(),humG=G(0);hum.type='triangle';hum.frequency.value=55;hum.connect(humG).connect(out);hum.start();
  const hz=n=>440*Math.pow(2,(n-69)/12);
  const voice=(t,f,d,v,o={})=>{const g=G(0),lp=ctx.createBiquadFilter();lp.type='lowpass';lp.frequency.setValueAtTime(o.cut||2400,t);if(o.sweep)lp.frequency.exponentialRampToValueAtTime(Math.max(120,o.sweep),t+d);lp.Q.value=o.q||.5;const a=o.a||.005,r=o.r||.1;g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(v,t+a);if(o.hold){g.gain.setValueAtTime(v,t+Math.max(a,d-r));g.gain.linearRampToValueAtTime(.0001,t+d)}else g.gain.exponentialRampToValueAtTime(.0001,t+d);
    for(const[type,mul,dt,amp]of o.osc||[['triangle',1,0,1]]){const s=ctx.createOscillator();s.type=type;s.frequency.value=f*mul;s.detune.value=dt;if(amp===1)s.connect(lp);else{const k=G(amp);s.connect(k).connect(lp)}s.start(t);s.stop(t+d+.05)}
    lp.connect(g);g.connect(out);if(o.wet!==0){const w=G(o.wet??.8);g.connect(w).connect(wet)}};
  const hit=(t,f,d,v,q=1)=>{const s=ctx.createBufferSource(),b=ctx.createBiquadFilter(),g=G(0);s.buffer=nb;b.type='bandpass';b.frequency.value=f;b.Q.value=q;g.gain.setValueAtTime(v,t);g.gain.exponentialRampToValueAtTime(.0001,t+d);s.connect(b).connect(g).connect(out);s.start(t,Math.random()*3);s.stop(t+d+.02)};
  const pluck=(t,n,v,d=1.9)=>voice(t,hz(n),d,v,{osc:[['triangle',1,0,1],['sine',2,3,.4]],cut:4600,sweep:800,wet:.75});
  const glass=(t,n,v,d=3)=>voice(t,hz(n),d,v,{osc:[['sine',1,0,1],['sine',2.76,0,.16]],cut:5000,wet:1.2});
  const bass=(t,n,v,d=1.6)=>voice(t,hz(n),d,v,{osc:[['triangle',1,0,1],['sine',1,0,.6]],cut:520,sweep:180,wet:.12,a:.012});
  const pad=(t,ns,d,v,cut)=>{for(const n of ns)voice(t,hz(n),d+1.4,v,{osc:[['sawtooth',1,-5,.7],['triangle',1.004,6,1]],cut,hold:1,a:1.5,r:1.8,wet:.5,q:.3})};
  const drum=(t,v)=>{voice(t,62,.5,v,{osc:[['sine',1,0,1]],cut:300,wet:.5});hit(t,160,.12,v*.5,.8)};
  const E={t:0,bar:0,step:0,sc:null,wet};
  // one bar of music, eight eighths long, starting at t
  E.bar1=(t,s)=>{const sc=s.sc,m=s.mood,b=E.bar,scale=SCALES[sc==='run'||sc==='siege'?'aeo':sc==='good'||sc==='title'?'maj':sc==='bad'?'aeo':m>.6?'maj':m>.42?'mix':m>.22?'dor':'aeo'],root=62+(sc==='siege'||sc==='run'?-2:0);
    const N=(d,o=0)=>root+12*(o+Math.floor(d/7))+scale[((d%7)+7)%7],bpm={title:66,home:62+m*8,event:58,road:84,run:s.hot?126:112,siege:92,night:52,good:72,bad:50}[sc],e=30/bpm,half=(b>>3)&1,ch=(half&&sc!=='title'?CHORDS2:CHORDS)[b&7],tri=[ch,ch+2,ch+4],H=v=>v*(.9+Math.random()*.2),j=()=>Math.random()*.012;
    const tune=(v,oct,play)=>{let x=0;for(const[d,l]of TUNE[b&7]){if(d!=null&&Math.random()<play)pluck(t+x*e+j(),N(d,oct),H(v),e*l+1.3);x+=l}};
    if(sc==='title'){pad(t,tri.map(d=>N(d,-1)),e*8,.030,900);bass(t,N(ch,-2),.16,e*7);if(b>=4||b%16<8)tune(.15,0,1);for(let i=0;i<8;i+=2)pluck(t+i*e+e+j(),N(tri[(i>>1)%3],-1),H(.05))}
    else if(sc==='home'){pad(t,(m>.3?tri:[ch,ch+4]).map(d=>N(d,-1)),e*8,.020+.008*(1-m),420+m*700);if(b%2===0||m>.5)bass(t,N(ch,-2),.10+.03*m,e*7);
      const sing=(b>>3)%3===1;if(sing)tune(.085+.03*m,m<.22?-1:0,m>.4?1:.8);else if(m>.35){const p=[0,2,4,7,4,2];for(let i=0;i<6;i++)if(Math.random()<.35+m*.35)pluck(t+(i+(b&1))*e+j(),N(ch+p[i],i%3?0:-1),H(.045))}
      if(m<.42&&b%4===2)glass(t+e*2,N(ch+4+(Math.random()<.5?2:0),1),.028);if(Math.random()<.3)glass(t+Math.random()*e*8,N(7+[0,2,4][Math.random()*3|0],1),.010+.008*(1-m),1.2)}
    else if(sc==='event'){pad(t,[N(ch,-1),N(ch+4,-1)],e*8,.024,480);if(b%2===0)bass(t,N(ch,-2),.10,e*8);if(b%2)pluck(t+e*2,N(ch+2+(b&2),0),H(.05));if(b%4===3)glass(t+e*4,N(ch+6,0),.02)}
    else if(sc==='road'){const p=[0,4,7,4,9,4,7,4];for(let i=0;i<8;i++)pluck(t+i*e+j(),N(ch+p[i],-1),H(i%4?.05:.075),1.2);bass(t,N(ch,-2),.13,e*4);bass(t+e*4,N(ch+4,-2),.08,e*3);pad(t,[N(ch,-1),N(ch+4,-1)],e*8,.012,700);if((b>>3)%2)tune(.10,0,.95);for(let i=0;i<8;i+=2)hit(t+i*e,i%4?2600:240,.05,i%4?.03:.05)}
    else if(sc==='run'){const r=[0,0,7,0,0,5,0,7][b&7]?ch%3:0;for(let i=0;i<8;i++){bass(t+i*e,N(i===6?r+1:r,-2),H(i%2?.07:.13),e*1.3);if(i%2===(s.hot?0:1))hit(t+i*e,4200,.03,.035)}drum(t,.13);if(s.hot){drum(t+e*3,.10);drum(t+e*6,.12)}if(b%2===0)pad(t,[N(r,-1),N(r+4,-1)],e*16,.014,520);if(b%4===3)glass(t+e*4,N([2,6,4,1][(b>>2)&3],1),.022,1.6);if(s.hot&&b%2)for(let i=0;i<4;i++)pluck(t+i*2*e,N([0,2,4,2][i],0),.035,.5)}
    else if(sc==='siege'){drum(t,.20);drum(t+e*3,.11);drum(t+e*4,.16);if(b%2)drum(t+e*7,.10);bass(t,N(b%4===3?1:0,-2),.16,e*7);pad(t,[N(0,-1),N(b%4===3?1:4,-1)],e*8,.022,420);if(b%2===0)pluck(t+e*2,N([2,1,0,-1][(b>>1)&3],-1),.07,2)}
    else if(sc==='night'){pad(t,tri.map(d=>N(d,-1)),e*8,.018,380);if(b%2===0)glass(t+e*2,N(ch+4,0),.03)}
    else if(sc==='good'){pad(t,[...tri,ch+7].map(d=>N(d,-1)),e*8,.028,1500);bass(t,N(ch,-2),.16,e*7);tune(.16,0,1);tune(.05,1,1);for(let i=1;i<8;i+=2)pluck(t+i*e+j(),N(tri[i%3],-1),H(.05))}
    else if(sc==='bad'){pad(t,[N(ch,-1),N(ch+4,-1)],e*8,.014,340);tune(.10,-1,b%16<8?1:.4)}
    // the air around it
    const T=.9,set=(p,v)=>p.setTargetAtTime(v,t,T);set(wind.g.gain,(s.out?.10:sc==='title'?.03:.008+s.cold*.03)*(.7+Math.random()*.6));set(wind.b.frequency,300+Math.random()*420);set(room.g.gain,s.under?.05:.02);set(humG.gain,sc==='home'||sc==='event'||sc==='night'?.012*s.power:0);
    E.bar++;return e*8};
  E.fill=(until,state)=>{while(E.t<until){const s=state();if(s.sc!==E.sc){if(/run|siege|good|bad|title|road/.test(s.sc)||/run|siege/.test(E.sc||''))E.bar=0;E.sc=s.sc}E.t+=E.bar1(E.t,s)}};
  return E}
const mus={vol:store.get('mus')??2,mute:false,E:null,g:null,
  set(v){this.vol=v;store.set('mus',v);this.level()},level(){if(this.g)this.g.gain.setTargetAtTime(this.mute?0:[0,.42,.85,1.35][this.vol],snd.ctx.currentTime,.15)},
  scene(){const sc=!S?'title':S.over?(happy()?'good':'bad'):mode==='run'?'run':evNow&&(evNow.o.cam==='raider'||/^siege/.test(evNow.o.id))?'siege':!$('trail').hidden||S.final?'road':!$('veil').hidden?'night':evNow?'event':'home';
    return{sc,mood:S?shown:1,hot:!!(run&&!run.card&&(run.T-run.t<20||run.foes.some(f=>!f.gone&&(f.al>0||(f.k==='dog'&&f.on&&!f.flee))))),out:mode==='run'&&run?!!run.L.out||!!run.L.storm:!!(S&&S.final),under:mode==='run'&&run&&run.L.under,cold:S&&phaseOf(S.day)===2?1:0,power:S?S.power/100:1}},
  tick(){const c=snd.ctx;if(!c||c.state!=='running'||document.hidden)return;if(!this.E){this.g=c.createGain();this.g.gain.value=0;this.g.connect(c.destination);this.E=mkMusic(c,this.g);this.level()}
    if(this.vol===0||this.mute){this.E.t=c.currentTime+.1;return}const s=this.scene();
    if(this.E.t<c.currentTime)this.E.t=c.currentTime+.08;
    this.E.fill(c.currentTime+.35,()=>s)}};
setInterval(()=>{try{mus.tick()}catch(e){}},90);
document.addEventListener('visibilitychange',()=>{const c=snd.ctx;if(c)document.hidden?c.suspend().catch(()=>{}):c.resume().catch(()=>{})});
