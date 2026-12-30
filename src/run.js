// ===================== SUPPLY RUNS: the playable part up top =====================
const keys={};
function startRun(p,site){const L=buildLevel(site),rich=S.sites[site]/100,cap=carryCap(p),scene=mk(L.W*2,L.H*2);
  // share the loot out: a little near the way in, most of it in the hard places
  let pool=0;const want=cap*(.12+1.2*rich),W=L.spots.reduce((a,s)=>a+(s.w||0),0),spots=L.spots.map(s=>({...s,items:[],p:0,done:false,open:!s.lock}));
  for(let i=0;i<want*1.15&&W;i++){let q=Math.random()*W,k=0;while(k<spots.length-1&&(q-=spots[k].w||0)>0)k++;spots[k].items.push(lootPick(site));pool++}
  const foes=L.foes.map(f=>({y:L.floors[f.f].y,cd:0,f0:0,an:Math.random()*8,dir:Math.random()<.5?-1:1,hp:2,sus:0,al:0,wind:0,hx:f.x,c:pick(['#7a5433','#5c5048','#8a6a44']),look:{skin:ri(0,3),hair:0,style:0},stole:[],...f})),e=L.exits[0];
  run={p,site,L,under:L.under,img:L.img,scene,g:scene.getContext('2d'),spots,pud:L.pud||[],foes,shots:[],pops:[],x:e.x,fl:e.f,y:L.floors[e.f].y,vx:0,vy:0,dir:e.x>L.W/2?-1:1,f:0,hp:p.hp,rad:p.rad,hp0:p.hp,rad0:p.rad,bag:[],cap,t:0,T:L.T,cd:0,ammo:0,over:false,hurtT:0,geig:0,cause:'a supply run',before:snap(),surf:siteSurf(site),msg:'',near:null,shake:0,card:true,alarm:0,lit:0,dry:0};
  mode='run';home=false;$('say').hidden=true;$('app').className='run';$('hud').hidden=false;for(const k in keys)keys[k]=0;
  const touch=isTouch();$('pad').hidden=true;$('padk').textContent=L.sneak?'Sneak':L.ladders.length?'Down':'Search';$('padk').hidden=!L.sneak&&!L.ladders.length;resize();runCam(true);snd.tone(180,.4,'sawtooth',.08,320);runCard()}
// a card at the start says what is special about this place
function runCard(){const r=RULE[run.site][0],t=ruleOf(run.site),tc=isTouch();$('rcard').replaceChildren(h('h2',{},r),h('p',{},t),h('p',{className:'lo'},tc?'Hold Search at anything with a marker. Get back to the way in before time runs out.':`Arrows or A and D move. Space jumps.${run.L.ladders.length?' Up and Down climb.':''}${run.L.sneak?' Hold Down to go quietly.':''} E searches, F shoots.`),h('button',{on:{click:runGo}},'Go'));$('rcard').hidden=false}
function runGo(){if(!run||!run.card)return;run.card=false;$('rcard').hidden=true;$('pad').hidden=!isTouch();snd.click()}
function runCam(sn){const zoom=clamp(vh>vw?vw/430:vh/(run.L.ladders.length?452:420),minS(),9*dpr),fy=run.L.floors[run.fl].y,oy=run.climb?run.y:Math.min(run.y,fy)*.25+fy*.75;to.s=Math.max(zoom,minS());to.x=(run.x+run.dir*26)*2;to.y=run.L.ladders.length?oy*2-70:fy*2-vh/to.s*(vh>vw?.18:.27);clampCam(to);if(sn)Object.assign(cam,to)}
const KM={ArrowLeft:'l',a:'l',A:'l',ArrowRight:'r',d:'r',D:'r',ArrowUp:'j',w:'j',W:'j',' ':'j',e:'e',E:'e',ArrowDown:'k',s:'k',S:'k',Shift:'k',f:'f',F:'f',x:'f',X:'f'};
function press(k,v){if(!run)return;if(run.card){if(v&&/[jek]/.test(k))runGo();return}if(k==='k'&&!run.L.sneak&&!run.L.ladders.length)k='e';const was=keys[k];keys[k]=v;if(!v||was)return;if(k==='f')shoot();if(k==='j')jump();if(k==='k')goDown();if(k==='e'){run.eq=1;tryPick()}}
function runKey(e,v){if(e.key==='Enter'&&run&&run.card){e.preventDefault();return v&&runGo()}const k=KM[e.key];if(!k)return;e.preventDefault();if(v&&e.repeat)return;press(k,v)}
{const mkB=(k,t,l,id)=>{const b=h('button',{'aria-label':l,id:id||''},t);const on=e=>{e.preventDefault();press(k,1)},off=()=>press(k,0);b.addEventListener('pointerdown',on);for(const v of['pointerup','pointercancel','pointerleave'])b.addEventListener(v,off);b.addEventListener('contextmenu',e=>e.preventDefault());return b};
 $('pad').append(h('div',{},mkB('l','◀','Move left'),mkB('r','▶','Move right')),h('div',{},mkB('f','Shoot','Shoot'),mkB('k','Sneak','Go quietly, hide or climb down','padk'),mkB('e','Search','Search or leave'),mkB('j','Jump','Jump or climb up')))}
addEventListener('blur',()=>{for(const k in keys)keys[k]=0});
const ground=()=>run.L.floors[run.fl].y, airborne=()=>run.y<ground()-.01||run.vy<0;
const ladderAt=up=>run.L.ladders.find(l=>Math.abs(l.x-run.x)<10&&(up?l.b===run.fl:l.a===run.fl));
function climb(l,up){const r=run;r.climb={to:up?l.a:l.b};r.x=l.x;r.vy=0;r.pick=null;snd.tone(up?260:220,.06,'square',.05)}
function jump(){const r=run;if(!r||r.over||r.climb||airborne())return;const l=ladderAt(true);if(l)return climb(l,true);r.pick=null;r.vy=-158;snd.tone(200,.1,'square',.06,340);noise(38)}
function goDown(){const r=run;if(!r||r.over||r.climb||airborne())return;const l=ladderAt(false);if(l)climb(l,false)}
function shoot(){const r=run;if(!r||r.over||r.cd>0||r.climb)return;if(S.ammo<1){r.msg='No ammo';r.msgT=1.2;snd.click();return}S.ammo--;r.ammo++;r.cd=.42;r.aim=.3;r.pick=null;r.shots.push({x:r.x+r.dir*13,y:r.y-14,v:r.dir*330,me:1,f:r.fl});snd.shot();r.shake=.12;noise(260)}
// anything that makes a sound can wake a dog or turn a head
function noise(rad){const r=run;for(const f of r.foes){if(f.gone||f.flee||f.out>0)continue;const d=Math.abs(f.x-r.x)+(f.f===r.fl?0:90);if(d>rad)continue;if(f.k==='dog'&&f.sleep){f.sleep=0;f.on=true;f.cd=.5;bark()}else if(f.k==='guard'&&!f.al&&f.f===r.fl){f.go=r.x;f.sus=Math.max(f.sus,.35)}}}
const bark=()=>{snd.tone(300,.09,'sawtooth',.13,180);setTimeout(()=>snd.tone(280,.1,'sawtooth',.13,160),130)};
function pop(x,y,t,c){run.pops.push({x,y,t,c,a:0})}
function say2(m,s=1.4){run.msg=m;run.msgT=s}
function wound(n,cause){const r=run;if(r.hurtT>0)return;r.hp-=n*S.hard*tough(r.p);r.hurtT=.8;r.cause=cause;r.shake=.2;r.pick=null;snd.bad();pop(r.x,r.y-30,'ouch','bad');if(r.hp<=0)endRun(true)}
// opening a lock: press when the marker crosses the bright part
function tryPick(){const r=run,s=r.near;if(r.over||r.climb||!s||s.open||r.bag.length>=r.cap)return;if(!r.pick||r.pick.s!==s){r.pick={s,t:0,hits:0,z:.2+Math.random()*.6,w:r.p.perk==='locks'?.21:.13};return}
  const k=r.pick,pos=.5+.5*Math.sin(k.t*3.1);if(Math.abs(pos-k.z)<k.w){k.hits++;snd.tone(520+k.hits*90,.07,'triangle',.2);k.z=.12+Math.random()*.76;if(k.hits>=s.lock){s.open=true;s.p=.5;r.pick=null;snd.good();say2('It is open.')}}else{snd.noise(.06,.5,1500);k.hits=Math.max(0,k.hits-1);noise(95);say2('It slipped. That was loud.')}}
const covered=()=>{const r=run;return(r.L.cover||[]).some(c=>c.f===r.fl&&Math.abs(c.x-r.x)<(c.w||22)&&(c.free||keys.k))};
function stepRun(dt,t){const r=run,L=r.L;if(document.hidden)return;if(r.card){runCam();hud(t,false);return}if(r.over){r.over-=dt;if(r.over<=0)closeRun();return}
  r.t+=dt;r.cd-=dt;r.hurtT-=dt;r.aim=(r.aim||0)-dt;r.shake-=dt;if(r.msgT>0)r.msgT-=dt;else r.msg='';
  r.quiet=!!keys.k&&L.sneak&&!airborne();const sp=runSpeed(r.p)*(r.quiet?.42:1);let ax=(keys.r?1:0)-(keys.l?1:0);
  if(r.climb){const ty=L.floors[r.climb.to].y,d=ty-r.y;r.y+=Math.sign(d)*Math.min(Math.abs(d),dt*(r.p.perk==='fast'?92:76));r.f+=dt*7;if(r.y===ty){r.fl=r.climb.to;r.climb=null}ax=0}
  const gy=ground(),air=!r.climb&&airborne();
  r.near=null;if(!r.climb)for(const s of r.spots)if(!s.done&&s.f===r.fl&&Math.abs(s.x-r.x)<(s.kind==='carlift'?26:15)&&(!r.near||Math.abs(s.x-r.x)<Math.abs(r.near.x-r.x)))r.near=s;
  const ex=!r.climb&&L.exits.find(e=>e.f===r.fl&&Math.abs(e.x-r.x)<14),atExit=!!ex&&!(r.near&&Math.abs(r.near.x-r.x)<Math.abs(ex.x-r.x));
  // knocking out a guard from behind
  const vic=!r.climb&&!air&&r.foes.find(f=>f.k==='guard'&&!f.gone&&!(f.out>0)&&!f.al&&f.f===r.fl&&Math.abs(f.x-r.x)<17&&Math.sign(r.x-f.x)===-f.dir);r.vic=vic;
  const gate=!r.climb&&L.gates.find(q=>!q.open&&q.f===r.fl&&Math.abs(q.x-r.x)<20);r.gate=gate;
  const use=keys.e||r.eq;r.eq=0;if(use&&!air&&!r.climb){
    if(vic){vic.out=15;vic.sus=0;keys.e=0;snd.noise(.09,.7,260);snd.tone(110,.12,'sine',.4,70);say2('He will be out for a while.')}
    else if(gate){if(r.key){gate.open=true;snd.tone(330,.1,'square',.12);snd.noise(.2,.4,300);say2('The key turns.')}else say2('Locked. There must be a key somewhere.')}
    else if(atExit&&r.t>1&&!r.near)return endRun(false);
    else if(r.near&&!r.near.open)ax=0;
    else if(r.near){const s=r.near;if(!s.key&&!s.valve&&r.bag.length>=r.cap)say2('Your bag is full. Head back.',1);else{ax=0;s.p+=dt/s.t*(r.p.perk==='locks'?1.7:1);if(Math.random()<dt*9)snd.noise(.03,.2,500+Math.random()*700);if(s.p>=1)openSpot(s)}}
    else if(atExit&&r.t>1)return endRun(false)}
  else if(r.near&&r.near.p<1&&r.near.open)r.near.p=Math.max(0,r.near.p-dt*.6);
  if(r.pick){r.pick.t+=dt;if(ax||r.near!==r.pick.s)r.pick=null}
  // moving, walls and closed doors
  const deep=L.water?gy-L.water.y:0,wet=L.water&&r.fl===2&&L.water.y<gy-4;r.busy=(keys.e&&r.near&&r.bag.length<r.cap)||!!r.pick;r.vx=ax*sp*(wet?.45:1);if(ax)r.dir=ax;const seg=L.floors[r.fl].segs.find(s=>r.x>=s[0]-2&&r.x<=s[1]+2)||[0,L.W],x0=r.x;r.x=clamp(r.x+r.vx*dt,seg[0]+8,seg[1]-8);for(const q of L.gates)if(!q.open&&q.f===r.fl&&(x0-q.x)*(r.x-q.x)<=0)r.x=x0;r.f+=Math.abs(r.vx)*dt*.16;
  if(!r.climb&&(r.y<gy||r.vy<0)){r.vy+=430*dt;r.y=Math.min(gy,r.y+r.vy*dt);if(r.y>=gy){r.vy=0;if(!r.quiet)noise(44)}}
  if(ax&&!r.quiet&&!air&&L.sneak){r.stp=(r.stp||0)-dt;if(r.stp<0){r.stp=.3;noise(L.dark?64:58);snd.noise(.025,.1,300)}}
  // radiation, and running out of time
  const left=r.T-r.t;let rate=r.surf*(L.storm?1.05:L.out||L.under?.9:.7);r.wall=L.storm?SW+140-(SW+100)*(r.t/r.T):1e9;
  for(const p of r.pud)if(!air&&!r.climb&&r.x>p.x-2&&r.x<p.x+p.w+2){if(!p.spark)rate+=11;else if((r.t+p.ph)%2.4<1.3)wound(11,'the live rail')}
  if(L.storm?r.x>r.wall:left<0){if(!L.under)rate+=8;r.hp-=2.5*dt;if(r.hp<=0){r.cause=L.under?'the dark':'the storm';return endRun(true)}}
  rate*=runRadMul(r.p)*(r.p.perk==='lead'?.67:1);r.rad=clamp(r.rad+rate*dt,0,100);r.rate=rate;r.geig-=dt*(1.2+rate*3.2);if(r.geig<0){snd.tick();r.geig=Math.random()*.9+.1}
  if(r.rad>=100){r.cause='radiation sickness';return endRun(true)}
  hazards(r,L,dt,t,air);if(r.over)return;r.hid=covered();foesStep(r,L,dt,t);if(r.over||!run)return;
  for(const s of r.shots){s.x+=s.v*dt;const sg=L.floors[s.f].segs.find(q=>s.x>=q[0]&&s.x<=q[1]);if(!sg||L.gates.some(q=>!q.open&&q.f===s.f&&Math.abs(q.x-s.x)<5)){s.x=-999;continue}
    if(s.me){for(const f of r.foes)if(!f.gone&&!f.flee&&!(f.out>0)&&f.f===s.f&&Math.abs(f.x-s.x)<9){s.x=-999;hitFoe(r,f);break}}
    else if(s.f===r.fl&&!r.climb&&Math.abs(s.x-r.x)<6&&r.y-24<s.y&&r.y>s.y+1&&!(r.quiet&&r.hid)){s.x=-999;wound(18,'a gunshot')}}
  if(r.over)return;r.shots=r.shots.filter(s=>s.x>-50&&Math.abs(s.x-r.x)<420);for(const q of r.pops)q.a+=dt;r.pops=r.pops.filter(q=>q.a<1.3);
  r.atExit=atExit;runCam();hud(t,atExit)}
function openSpot(s){const r=run;s.done=true;if(s.key){r.key=1;snd.good();say2('You have the armoury key.',2.4);return}if(s.valve){s.done=false;s.p=0;keys.e=0;r.L.water.dry=17;snd.tone(120,1.2,'sawtooth',.1,60);snd.noise(1.2,.35,400,.6);say2('It is draining. Go!',2.4);return}
  if(s.lit){noise(200);const you=Math.random();if(you<.7){snd.shot();r.pops.push({x:s.x,y:r.y-30,t:1,a:0});wound(15,'a frightened neighbour');say2('Someone still lives here!',2.4)}else say2('An old man shuts the door in your face.',2.4);return}
  if(!s.items.length){say2('Empty',1);return}s.items.forEach((k,i)=>{if(r.bag.length<r.cap){r.bag.push(k);r.pops.push({x:s.x,y:r.y-26-i*11,icon:k,a:-i*.1})}});snd.good()}
function hitFoe(r,f){if(f.k==='dog'){f.flee=Math.sign(f.x-r.x)||1;f.sleep=0;snd.tone(520,.2,'triangle',.2,240)}else if(f.k==='thief'){drop(r,f);f.flee=Math.sign(f.x-r.x)||1;say2('He drops his sack and runs.',2)}
  else if(--f.hp<1){f.flee=Math.sign(f.x-r.x)||1;f.al=0;if(r.bag.length<r.cap){r.bag.push('ammo');r.pops.push({x:f.x,y:f.y-30,icon:'ammo',a:0})}}else{f.cd=.9;f.al=6}}
function drop(r,f){if(f.stole.length){r.spots.push({x:f.x,f:f.f,kind:'sack',items:f.stole,p:0,t:.4,open:true,done:false,w:0});f.stole=[]}}
// steam, floods, searchlights, broken glass and the truck
function hazards(r,L,dt,t,air){
  for(const s of L.steam||[]){s.on=(r.t+s.ph)%(s.per+1.5)>s.per;if(s.on&&!s.was)snd.noise(.5,.18,2400,.5);s.was=s.on;if(s.on&&r.fl===s.f&&!r.climb&&Math.abs(r.x-s.x)<10)wound(12,'steam')}
  if(L.water){const w=L.water;w.dry-=dt;const target=w.dry>0?w.lo:w.hi;w.y+=clamp(target-w.y,-dt*9,dt*26);if(r.fl===2&&!r.climb&&r.y-w.y>23){r.hp-=6*dt;if(Math.random()<dt*5)snd.noise(.05,.2,300);if(r.hp<=0){r.cause='drowning';return endRun(true)}}if(w.dry>0&&w.dry<4&&!w.warn){w.warn=1;say2('The water is coming back!',2);snd.bad()}if(w.dry>5)w.warn=0}
  for(const q of L.glass||[])if(q.f===r.fl&&!air&&!r.climb&&!r.quiet&&r.vx&&r.x>q.x&&r.x<q.x+q.w){q.c=(q.c||0)-dt;if(q.c<0){q.c=.35;noise(150);snd.noise(.07,.5,4200,2)}}
  if(L.lights){let lit=false;for(const l of L.lights){l.x=l.c+Math.sin(r.t*l.sp+l.ph)*l.a;if(Math.abs(l.x-r.x)<27&&!r.hid)lit=true}r.lit=clamp(r.lit+(lit?dt*1.7:-dt*1.1),0,1.2);if(r.lit>.75&&!(r.gun>0)){r.gun=.75;snd.shot();r.shake=.2;wound(17,'the depot guns');say2('Get behind something!')}r.gun=(r.gun||0)-dt}
  if(L.truck){const q=L.truck-r.t;if(q<8&&!r.w1){r.w1=1;say2('Engines, not far off.',2.2);snd.tone(70,1.4,'sawtooth',.12,95)}if(q<0&&!r.w2){r.w2=1;snd.tone(330,.5,'square',.12);say2('They are here.',2.4);r.shake=.3;const n=2+(S.day>18?1:0),e=L.exits[0];for(let i=0;i<n;i++)r.foes.push({k:'guard',x:e.x+(e.x<L.W/2?1:-1)*(8+i*26),f:1,y:L.floors[1].y,a:30,b:L.W-30,dir:e.x<L.W/2?1:-1,hp:2,sus:0,al:0,wind:0,cd:0,an:i*3,look:{skin:i,hair:0,style:0},stole:[],late:i*.5})}}}
function foesStep(r,L,dt,t){const siren=r.alarm>0;if(siren)r.alarm-=dt;
  for(const f of r.foes){if(f.gone)continue;const same=f.f===r.fl&&!r.climb,d=r.x-f.x,ad=same?Math.abs(d):999,sg=L.floors[f.f].segs.find(s=>f.x>=s[0]-4&&f.x<=s[1]+4)||[0,L.W];f.cd-=dt;f.an+=dt*10;f.y=L.floors[f.f].y;
    const step=v=>{const n=clamp(f.x+v*dt,sg[0]+7,sg[1]-7);if(L.gates.some(q=>!q.open&&q.f===f.f&&(f.x-q.x)*(n-q.x)<=0)||n===f.x)return false;f.x=n;return true};
    if(f.flee){f.dir=f.flee;f.pose='walk';if(!step(f.flee*(f.k==='dog'?110:84))||ad>380){f.t=(f.t||0)+dt;if(f.t>.4)f.gone=1}continue}
    if(f.k==='dog'){if(f.sleep){if(same&&ad<15&&!r.quiet){f.sleep=0;f.on=true;f.cd=.4;bark()}else if(same&&ad<9&&Math.random()<dt*.5){f.sleep=0;f.on=true;bark()}continue}
      if(!f.on&&ad<135){f.on=true;bark()}if(f.on){if(!same){f.on=false;continue}if(ad>9||r.y<ground()-14){if(ad>7)f.dir=Math.sign(d);step(f.dir*(f.cd>0?30:80))}if(ad<11&&r.y>ground()-13&&f.cd<=0){f.cd=1.3;wound(10,'dogs');if(r.over)return}if(ad>300)f.on=false}}
    else if(f.k==='thief'){if(ad<150&&r.aim>0&&Math.sign(f.x-r.x)===r.dir){drop(r,f);f.flee=Math.sign(f.x-r.x)||1;say2('He drops his sack and runs.',2);continue}
      if(!f.tg||f.tg.done){f.tg=r.spots.filter(s=>!s.done&&s.open&&s.items.length&&s!==r.near).sort((a,b)=>(Math.abs(a.x-f.x)+(a.f===f.f?0:200))-(Math.abs(b.x-f.x)+(b.f===f.f?0:200)))[0];f.w=0}
      if(!f.tg){f.pose='stand';continue}if(f.tg.f!==f.f){const l=L.ladders.find(l=>(l.a===f.f&&l.b===f.tg.f)||(l.b===f.f&&l.a===f.tg.f))||L.ladders.find(l=>l.a===f.f||l.b===f.f);if(Math.abs(l.x-f.x)<4){f.w+=dt;f.pose='climb';if(f.w>1.4){f.f=l.a===f.f?l.b:l.a;f.w=0}}else{f.dir=Math.sign(l.x-f.x);step(f.dir*40);f.pose='walk'}}
      else if(Math.abs(f.tg.x-f.x)>5){f.dir=Math.sign(f.tg.x-f.x);step(f.dir*40);f.pose='walk'}else{f.pose='work';f.w+=dt;if(f.w>4.2){f.stole.push(...f.tg.items);f.tg.items=[];f.tg.done=true;if(ad<300)say2('The other one got there first.',1.6)}}}
    else if(f.k==='guard')guardStep(r,L,f,dt,same,d,ad,step);
    else{if(ad<165){f.dir=Math.sign(d)||1;if(f.cd<=0){f.cd=2.1;f.wind=.75}if(f.wind>0){f.wind-=dt;f.pose='aim';if(f.wind<=0){r.shots.push({x:f.x+f.dir*13,y:f.y-14,v:f.dir*150,f:f.f});snd.shot()}}else f.pose='stand'}else{f.pose='stand';f.wind=0}}}}
// guards walk a beat, look where they are going, and remember where you were
function guardStep(r,L,f,dt,same,d,ad,step){if(f.late>0){f.late-=dt;f.pose='stand';return}if(f.out>0){f.out-=dt;f.pose='lie';f.al=0;return}
  const facing=Math.sign(d)===f.dir,sees=same&&!r.hid&&(facing?ad<(L.dark?78:104):ad<13&&!r.quiet)&&r.hp>0;if(sees)f.sus+=dt*(ad<45?3.4:r.quiet?1.05:1.7);else f.sus=Math.max(0,f.sus-dt*.45);
  if(f.sus>=1&&!f.al){f.al=7;f.wind=.55;snd.tone(660,.12,'square',.14);snd.tone(880,.2,'square',.1);say2('They have seen you!',1.6);for(const g of r.foes)if(g!==f&&g.k==='guard'&&g.f===f.f&&!(g.out>0)){g.go=r.x;g.sus=Math.max(g.sus,.6)}}
  if(f.al>0){f.al-=dt;if(sees)f.al=5;if(same&&!r.hid&&ad<170){f.dir=Math.sign(d)||f.dir;if(f.cd<=0&&f.wind<=0)f.wind=.6;if(f.wind>0){f.wind-=dt;f.pose='aim';if(f.wind<=0){f.cd=1.5;r.shots.push({x:f.x+f.dir*13,y:f.y-14,v:f.dir*165,f:f.f});snd.shot()}}else if(ad>70){step(f.dir*46);f.pose='walk'}else f.pose='stand'}else{f.pose='walk';if(!step(f.dir*30))f.dir*=-1}if(f.al<=0){f.al=0;f.sus=.3}return}
  if(f.go!=null){const q=f.go-f.x;if(Math.abs(q)<6){f.go=null;f.wait=1.6}else{f.dir=Math.sign(q);f.pose='walk';if(!step(f.dir*36))f.go=null}return}
  if(f.wait>0){f.wait-=dt;f.pose='stand';if(f.wait<=0)f.dir*=-1;return}
  f.pose='walk';if(!step(f.dir*24)||(f.dir>0&&f.x>f.b)||(f.dir<0&&f.x<f.a)){f.wait=.9+Math.random()*1.1}}
let hudT=0;
function hud(t,atExit){if(t-hudT<.1)return;hudT=t;const r=run,L=r.L,tc=isTouch(),left=Math.max(0,r.T-r.t),s=Math.ceil(left),E=tc?'Search':'E',full=r.bag.length>=r.cap;
  const tip=r.card?'':r.msg||(r.pick?`${E} when the marker is in the bright part`:r.vic?`${E}: knock him out`:r.gate?(r.key?`${E}: open the door`:'Locked. Find the key.'):r.near&&!r.near.open?`${E}: pick the lock`:r.near&&r.near.valve?`Hold ${E}: turn the wheel`:r.near&&(!full||r.near.key)?`Hold ${E}: search`:atExit&&r.t>1.5&&(r.bag.length||r.t>8)?(tc?'Tap Search to leave':'E: leave'):ladderAt(true)&&ladderAt(false)?'Up or Down to climb':ladderAt(true)?`${tc?'Jump':'Up'}: climb`:ladderAt(false)?`${tc?$('padk').textContent:'Down'}: climb down`:L.truck&&!r.w2&&r.t>L.truck-9?`The truck is ${Math.max(1,Math.ceil(L.truck-r.t))} seconds away`:full?'Your bag is full. Head back.':L.storm&&r.wall<SW-60&&r.wall-r.x<200?'The storm is close. Run left!':s<14?(L.under?'Your torch is nearly dead. Go back!':'Time to get out!'):'');
  $('hud').replaceChildren(h('div',{},'Bag',h('b',{},`${r.bag.length} of ${r.cap}`)),h('div',{},'Ammo',h('b',{},S.ammo)),h('div',{},`Health`,bar(clamp(r.hp,0,100))),h('div',{className:r.rate>5?'warn':''},'Dose',bar(r.rad,1)),h('div',{className:s<18?'warn':''},L.clock,h('b',{},s>0?`${s} seconds`:'Now')),r.key&&L.gates.some(q=>!q.open)?h('div',{},'Key',h('b',{},'Armoury')):'',r.hid?h('div',{},h('b',{},'Hidden')):'',tip?h('div',{},h('b',{},tip)):'')}
let shade=null;
function drawRun(t,dt){const r=run,L=r.L,g=r.g,ph=phaseOf(S.day),W=L.W*2,H=L.H*2,G=ground()*2,x0=clamp(cam.x-vw/cam.s/2-6|0,0,W-1),y0=clamp(cam.y-vh/cam.s/2-6|0,0,H-1),w0=Math.min(W-x0,vw/cam.s+14|0),h0=Math.min(H-y0,vh/cam.s+14|0),fy=f=>L.floors[f].y*2;g.drawImage(r.img,x0,y0,w0,h0,x0,y0,w0,h0);
  for(const p of r.pud){const X=p.x*2,w=p.w*2,Y=fy(0);if(p.spark){const on=(r.t+p.ph)%2.4<1.3;g.fillStyle='#3a3e44';g.fillRect(X-4,Y-1,w+8,5);g.fillStyle='#8b9296';g.fillRect(X-4,Y-1,w+8,2);if(on)for(let i=0;i<9;i++){const a=hash(i,t*20|0);g.fillStyle=a>.5?'#dff4ff':'#7ac8ff';g.fillRect(X+hash(i+3,t*20|0)*w|0,Y-3-a*18|0,2,3+a*5|0)}continue}
    for(let x=0;x<w;x++){const k=vnoise((x+t*16)/5,p.x),e=x<4||x>w-5;g.fillStyle=k>.62?'#e4ff8a':k>.4?'#a4e04a':'#7cc030';g.fillRect(X+x,Y+(e?2:0),1,e?2:5)}for(let i=0;i<7;i++){const a=(t*.7+hash(i,p.x))%1;g.fillStyle=a<.7?'#c8f070':'#8fd43a';g.fillRect(X+hash(i,p.x+3)*w|0,Y-a*26|0,2,2)}g.fillStyle='rgba(170,240,80,.10)';g.fillRect(X-8,Y-22,w+16,24);g.fillStyle='rgba(170,240,80,.12)';g.fillRect(X-2,Y-10,w+4,12)}
  for(const q of L.glass||[]){const Y=fy(q.f);for(let i=0;i<14;i++){g.fillStyle=i%3?'#8fb8c4':'#e4f6fa';g.fillRect(q.x*2+hash(i,q.x|0)*q.w*2|0,Y-1-(i%3),3+i%3,2)}if(Math.sin(t*3)>.7){g.fillStyle='#fff';g.fillRect(q.x*2+hash(t*2|0,2)*q.w*2|0,Y-4,2,2)}}
  for(const q of L.gates){const X=q.x*2,Y=fy(q.f);if(q.open){g.fillStyle=tone('#5a646c');g.fillRect(X-26,Y-96,8,96)}else{g.fillStyle=tone('#4a545c');g.fillRect(X-7,Y-150,14,150);g.fillStyle=tone('#6d7a84');g.fillRect(X-5,Y-148,4,146);for(let i=0;i<7;i++){g.fillStyle=tone('#2e363c');g.fillRect(X-7,Y-140+i*21,14,3)}g.fillStyle=(t*2|0)%2?'#ff5a40':'#8a2a20';g.fillRect(X-3,Y-72,6,6)}}
  for(const s of r.spots){if(s.kind==='sack'&&!s.done){const X=s.x*2,Y=fy(s.f);g.fillStyle=tone('#8a6a40');g.fillRect(X-9,Y-16,18,16);g.fillStyle=tone('#b08c58');g.fillRect(X-7,Y-18,10,4)}if(s.lit&&!s.done){const X=s.x*2,Y=fy(s.f);for(const o of[-40,24]){g.fillStyle=`rgba(255,206,110,${.72+Math.sin(t*5+s.x)*.06})`;g.fillRect(X+o,Y-62,16,18);g.fillStyle='rgba(60,30,20,.8)';g.fillRect(X+o+7,Y-62,2,18)}g.fillStyle='rgba(255,200,110,.10)';g.fillRect(X-54,Y-72,108,72)}
    if(s.done)continue;const X=s.x*2,Y=fy(s.f),up={door:66,car:48,shelf:112,cabinet:104,lockers:106,rack:102,tank:100,carlift:98,files:82,toolbox:72,tyres:66,key:72,valve:88,sack:34,safe:58}[s.kind]||(s.box?98:62),y=Y-up+Math.round(Math.sin(t*4+s.x)*2),c=s.lock&&!s.open?'#ff9a5c':s.key?'#ffe04a':s.valve?'#ff6a50':'#fff0b0';g.fillStyle='#2a1710';g.fillRect(X-4,y-1,9,10);g.fillStyle=c;g.fillRect(X-3,y,7,4);g.fillRect(X-2,y+4,5,2);g.fillRect(X-1,y+6,3,2);if(s.lock&&!s.open){g.fillStyle='#2a1710';g.fillRect(X-5,y-13,11,11);g.fillStyle=c;g.fillRect(X-4,y-8,9,6);g.fillRect(X-3,y-12,2,4);g.fillRect(X+2,y-12,2,4);g.fillRect(X-3,y-12,7,1)}
    if(s.p>0&&s.open){g.fillStyle='#1d100c';g.fillRect(X-20,y-14,40,8);g.fillStyle='#5a3424';g.fillRect(X-18,y-12,36,4);g.fillStyle='#ffc05c';g.fillRect(X-18,y-12,Math.round(36*Math.min(1,s.p)),4);g.fillStyle='#ffe4a8';g.fillRect(X-18,y-12,Math.round(36*Math.min(1,s.p)),1)}}
  for(const s of L.steam||[]){const X=s.x*2,Y=fy(s.f);g.fillStyle=tone('#8a4a34');g.fillRect(X-7,Y-138,14,12);g.fillRect(X-5,Y-126,10,5);const w1=(r.t+s.ph)%(s.per+1.5)/s.per;if(s.on)for(let i=0;i<34;i++){const a=(hash(i,3)+t*2.6)%1,b=6+a*22;g.fillStyle=`rgba(236,242,244,${.55*(1-a*.6)})`;g.fillRect(X-b/2+(hash(i,5)-.5)*b|0,Y-120+a*118|0,5+a*7|0,5+a*5|0)}else if(w1>.72){g.fillStyle='#fff';for(let i=0;i<4;i++)g.fillRect(X-4+hash(i,t*16|0)*8|0,Y-120+hash(i+4,t*16|0)*20|0,2,3)}}
  // guards' torch beams
  for(const f of r.foes)if(f.k==='guard'&&!f.gone&&!f.flee&&!(f.out>0)&&!(f.late>0)){const X=f.x*2,Y=f.y*2,R=(L.dark?78:104)*2,c=f.al?'255,90,60':f.sus>.3?'255,190,80':'255,240,180';for(let i=0;i<R;i+=4){const hh=6+i*.2;g.fillStyle=`rgba(${c},${(f.al?.34:.24)*(1-i/R*.75)})`;g.fillRect(f.dir>0?X+14+i:X-18-i,Y-34-hh*.5+i*.05|0,4,hh+i*.06|0)}}
  for(const f of r.foes)if(!f.gone){const X=f.x*2,Y=f.y*2+3;if(f.k==='dog'){if(f.sleep){drawDog(g,X,Y,{dir:f.dir,pose:'lie',c:f.c});g.fillStyle='#e8f0ff';for(let i=0;i<2;i++){const a=(t*.45+i*.5+f.x)%1,zx=X+f.dir*20+a*10|0,zy=Y-24-a*24|0,z=4+a*4|0;g.globalAlpha=1-a;g.fillRect(zx,zy,z,1);g.fillRect(zx,zy+z,z,1);for(let k=0;k<z;k++)g.fillRect(zx+z-1-k,zy+k,1,1);g.globalAlpha=1}}else drawDog(g,X,Y,{dir:f.dir,pose:f.on||f.flee?'run':'stand',f:f.an|0,c:f.c,mad:1})}
    else{const K=f.k==='thief'?lookOf({job:'stranger',look:{skin:1,hair:1,style:0}}):lookOf({job:'raider',look:f.look});drawPerson(g,f.pose==='lie'?X+20:X,Y,K,{dir:f.dir,pose:f.pose||'stand',f:f.an*(f.pose==='walk'?.8:1)|0,pack:f.k==='thief'});const mark=f.out>0?'':f.al||f.wind>0?'#ff5a40':f.sus>.15?'#ffd060':'';if(mark){g.fillStyle='#1d100c';g.fillRect((X|0)-5,Y-84,11,21);g.fillStyle=mark;g.fillRect((X|0)-2,Y-82,5,11);g.fillRect((X|0)-2,Y-69,5,4);if(!f.al&&f.k==='guard'){g.fillStyle='#1d100c';g.fillRect((X|0)-12,Y-60,24,4);g.fillStyle=mark;g.fillRect((X|0)-11,Y-59,22*Math.min(1,f.sus)|0,2)}}}}
  // you
  const K=lookOf(r.p),X=r.x*2,Y=Math.round(r.y*2)+3,air=!r.climb&&airborne();if(r.over&&r.down)drawPerson(g,X+20,G+3,K,{pose:'lie'});else if(!(r.hurtT>0&&(t*14|0)%2)){if(r.hid)g.globalAlpha=.62;drawPerson(g,X,Y,K,{dir:r.dir,mask:!L.under,pack:1,f:r.busy?t*9|0:r.f*.62|0,pose:r.climb?'climb':air?'jump':r.aim>0?'aim':r.busy?'work':r.vx?'walk':r.quiet?'sit':'stand'});g.globalAlpha=1}
  if(L.water){const w=L.water,Y=w.y*2|0,b=fy(2)+2;for(const s of L.floors[2].segs)if(Y<b){const a=s[0]*2+1,W2=(s[1]-s[0])*2-2;g.fillStyle='rgba(48,122,132,.62)';g.fillRect(a,Y,W2,b-Y);g.fillStyle='rgba(20,60,76,.35)';g.fillRect(a,Y+(b-Y)*.5,W2,(b-Y)*.5);for(let x=0;x<W2;x+=5){g.fillStyle=vnoise((x+t*30)/16,2)>.5?'#c6fff2':'#6fc6c4';g.fillRect(a+x,Y+Math.sin(x*.05+t*3)*1.5|0,5,2)}}}
  for(const s of r.shots){const sx=s.x*2|0,sy=s.y*2|0;g.fillStyle='#ffe09a';g.fillRect(sx,sy,11,2);g.fillStyle='#fffbe0';g.fillRect(sx+(s.v>0?8:0),sy,3,2)}if(r.aim>.2){g.fillStyle='#fff0b0';const mx=X+r.dir*34|0;g.fillRect(mx-4,Y-36,9,5);g.fillRect(mx-1,Y-39,3,11)}
  if(L.lights)for(const l of L.lights){const tw=L.towers.reduce((a,b)=>Math.abs(b-l.c)<Math.abs(a-l.c)?b:a),ax=tw*2,ay=G-222,bx=l.x*2;for(let i=0;i<46;i++){const q=i/46,cx=lerp(ax,bx,q),cy=lerp(ay,G,q),w=6+q*96;g.fillStyle=`rgba(255,246,200,${.05+q*.11})`;g.fillRect(cx-w/2|0,cy|0,w|0,G/46+3|0)}g.fillStyle='rgba(255,250,214,.30)';g.fillRect(bx-54,G-3,108,8)}
  if(L.storm)weather(g,W,fy(0),ph,dt,t);
  const w=r.wall*2|0;if(L.storm&&w<W){const c=ph===2?'205,220,232':'196,120,58';for(let i=0;i<9;i++){g.fillStyle=`rgba(${c},.13)`;const e=w+i*15+Math.sin(t*3+i)*8|0;g.fillRect(e,0,W-e,G+8)}for(let i=0;i<190;i++){const y=hash(i,2)*G,x=w+((hash(i,5)*620-t*(180+hash(i,7)*260))%620+620)%620-30;g.fillStyle=`rgba(${c},${.45+hash(i,4)*.45})`;g.fillRect(x|0,y+Math.sin(t*4+i)*8|0,5+hash(i,9)*18,hash(i,3)>.7?3:1)}for(let i=0;i<16;i++){const y=hash(i,12)*G,x=w+((hash(i,15)*500-t*220)%500+500)%500;g.fillStyle='rgba(60,40,30,.7)';g.fillRect(x|0,y|0,5,4)}}
  // the dark, with a hole where the torch is
  if(L.dark){const sw=Math.ceil(w0/2)+1,sh=Math.ceil(h0/2)+1;if(!shade||shade.width<sw||shade.height<sh)shade=mk(Math.max(sw,shade?shade.width:0),Math.max(sh,shade?shade.height:0));const q=shade.getContext('2d'),q0=L.under?clamp((r.T-r.t)/r.T,.08,1):1,R=(L.under?26+q0*62:62)+Math.sin(t*11)*1.5;q.globalCompositeOperation='source-over';q.clearRect(0,0,sw,sh);q.fillStyle=`rgba(5,4,14,${L.dark})`;q.fillRect(0,0,sw,sh);q.globalCompositeOperation='destination-out';const px=(X-x0)/2,py=(Y-28-y0)/2,cf=r.climb?null:[(G-(L.ladders.length?158:400)-y0)/2,(L.ladders.length?168:430)/2];if(cf){q.save();q.beginPath();q.rect(0,cf[0]|0,sw,cf[1]|0);q.clip()}
    for(const[k,a]of[[1,.25],[.8,.3],[.6,.4],[.42,.6]]){q.fillStyle=`rgba(0,0,0,${a})`;q.beginPath();q.arc(px|0,py|0,R*k,0,7);q.fill()}for(const[k,a]of[[1,.32],[.72,.4],[.46,.5]]){q.fillStyle=`rgba(0,0,0,${a})`;const Z=R*2.3*(L.under?q0*.6+.4:1);q.beginPath();q.moveTo(px,py);q.lineTo(px+r.dir*Z,py-Z*.36*k);q.lineTo(px+r.dir*Z,py+Z*.34*k);q.fill()}
    if(cf)q.restore();for(const f of r.foes)if((f.k==='guard'||f.k==='thief')&&!f.gone&&!(f.out>0)){q.fillStyle='rgba(0,0,0,.5)';q.beginPath();q.arc((f.x*2-x0)/2,(f.y*2-30-y0)/2,f.k==='guard'?22:16,0,7);q.fill();if(f.k==='guard'){q.beginPath();q.moveTo((f.x*2-x0)/2,(f.y*2-34-y0)/2);q.lineTo((f.x*2-x0)/2+f.dir*78,(f.y*2-60-y0)/2);q.lineTo((f.x*2-x0)/2+f.dir*78,(f.y*2-6-y0)/2);q.fill()}}
    for(const e of L.exits){q.fillStyle='rgba(0,0,0,.55)';q.beginPath();q.arc((e.x*2-x0)/2,(fy(e.f)-40-y0)/2,26,0,7);q.fill()}g.imageSmoothingEnabled=false;g.drawImage(shade,0,0,sw,sh,x0,y0,sw*2,sh*2)}
  // the lock, over everything
  if(r.pick){const k=r.pick,bx=X-46,by=Y-104,pos=.5+.5*Math.sin(k.t*3.1);g.fillStyle='#1d100c';g.fillRect(bx-4,by-4,100,28);g.fillStyle='#4a3024';g.fillRect(bx,by,92,12);g.fillStyle='#ffc05c';g.fillRect(bx+(k.z-k.w)*92|0,by,k.w*184|0,12);g.fillStyle='#fff8e0';g.fillRect(bx+pos*90|0,by-3,3,18);for(let i=0;i<k.s.lock;i++){g.fillStyle=i<k.hits?'#a8e08a':'#5a4438';g.fillRect(bx+i*12,by+15,8,4)}}
  if(L.lights&&r.lit>.1){g.fillStyle='#1d100c';g.fillRect(X-14,Y-74,28,5);g.fillStyle='#ff6a50';g.fillRect(X-13,Y-73,26*Math.min(1,r.lit/.75)|0,3)}
  for(const q of r.pops){if(q.a<0)continue;const y=(q.y-q.a*16)*2;if(q.icon){const im=ICIM[q.icon];if(im.complete)g.drawImage(im,q.x*2-10|0,y|0)}else{g.fillStyle='#ff8f70';for(const[a,b]of[[-6,0],[4,-5],[-1,-9],[8,3]])g.fillRect((q.x*2|0)+a,(y|0)+b,4,4)}}
  if(r.shake>0&&!calm){cam.x+=(Math.random()-.5)*4.6;cam.y+=(Math.random()-.5)*4.6}}
const ICIM={};for(const k in IMG){ICIM[k]=new Image();ICIM[k].src=IMG[k]}
function endRun(dead){const r=run;if(r.over)return;r.over=dead?1.7:.35;r.down=dead;r.pick=null;if(!dead)snd.tone(240,.25,'triangle',.18,120)}
function closeRun(){const r=run;run=null;$('hud').hidden=true;$('rcard').hidden=true;$('pad').hidden=true;$('app').className='';mode='home';const t=applyRun(r.p,r.site,r.down?[]:r.bag,{hp:r.down?200:Math.max(0,r.hp0-r.hp),rad:Math.max(0,r.rad-r.rad0),cause:r.cause});S.fallen=[...new Set(S.fallen)];after(t,r.before,r.p)}

// ---- start ----
function boot(data){repaint();if(data&&data.S&&!data.S.over)resume(data.S);else title();resize();requestAnimationFrame(loop)}
window.claude?.hot?.snapshot?.(()=>({S:S&&!S.over&&mode!=='setup'?S:null}));
if(window.claude?.hot?.ready)window.claude.hot.ready(boot);else boot(window.claude?.hot?.data||{});
