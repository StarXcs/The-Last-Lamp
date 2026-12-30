// ===================== LEVELS: every place plays by its own rules =====================
const J=(a,b)=>a+Math.random()*(b-a);
const RULE={
  houses:['Maple Street','A storm is rolling in from the right. If a window is lit, somebody still lives there. Leave that door alone.'],
  market:['Supermarket','The dogs are asleep. Hold Down to walk quietly past them. Running, shooting and jumping wake them up.'],
  pharmacy:['Pharmacy','It is dark in here. The best cabinets are locked: press E when the marker is in the bright part. Someone else is searching too.'],
  police:['Police station','They patrol. Stay out of their light. Hold Down behind a desk to hide. Find the key, then open the armoury upstairs.'],
  garage:['Garage','Stripping a car takes time but pays best. A truck is on its way. Leave by either door before it comes, or hide in the pit.'],
  pump:['Pump station','The lower floor is flooded. Turn the red wheel upstairs to drain it, then hurry. Wait for the steam to stop before you pass.'],
  depot:['Army depot','Searchlights and automatic guns. Wait behind a container until the light has passed.'],
  metro:['Subway station','Your torch is dying, and the light shrinks as it goes. Jump the sparks on the live rail.'],
};
const span=segs=>segs.length?[Math.min(...segs.map(s=>s[0])),Math.max(...segs.map(s=>s[1]))]:null;
function mkLevel(o){o.H=LH;o.span=o.floors.map(f=>span(f.segs));o.gates=o.gates||[];o.cover=o.cover||[];o.exits=o.exits||[{x:40,f:1}];return o}
const F3=(a,b,c)=>[{y:FY[0],segs:a},{y:FY[1],segs:b},{y:FY[2],segs:c}];
const LEVELS={
  market(day){let up=[[24,452],[486,880]],dn=[[24,246],[276,704],[732,880]];const lad=[{x:290,to:0},{x:418,to:0},{x:562,to:2},{x:672,to:2},{x:806,to:0},{x:84,to:2},{x:852,to:2}];const L={W:904,floors:F3(up,[[20,322],[350,612],[640,884]],dn),ladders:lad.map(l=>l.to===0?{x:l.x,a:0,b:1}:{x:l.x,a:1,b:2}),spots:[],foes:[]};
    const add=(x,f,kind,w,t)=>L.spots.push({x:x+J(-6,6)|0,f,kind,w,t,tall:/shelf|cabinet/.test(kind),s:x|0});
    for(const x of[160,226])add(x,1,'shelf',.5,1);add(106,1,'checkout',.3,.8);for(const x of[388,480,580])add(x,1,'shelf',1.3,1.1);for(const x of[720,776])add(x,1,'shelf',2,1.1);add(120,0,'boxes',.8,1);add(196,0,'lockers',.7,1);add(540,0,'boxes',1.6,1);add(640,0,'boxes',1.8,1);add(724,0,'lockers',1.4,1);add(150,2,'freezer',1,1.2);add(334,2,'freezer',1.6,1.2);add(430,2,'freezer',1.8,1.2);add(504,2,'boxes',1.6,1);add(792,2,'freezer',2.6,1.2);
    const n=4+(day>20?1:0)+(day>40?1:0),P=[[250,1],[440,1],[700,1],[250,0],[600,0],[200,2],[380,2],[620,2],[760,2],[840,0]].sort(()=>Math.random()-.5).slice(0,n);for(const[x,f]of P)L.foes.push({k:'dog',x:x+J(-14,14),f,sleep:1});
    L.decor=(g,p)=>{for(const[t,x]of[['FRESH',420],['BREAD',720],['MILK',180]]){const w=textW(t,3);obj(g,x*2-w/2-8,FY[1]*2-150,w+16,24,o=>{o.r(x*2-w/2-7,FY[1]*2-149,w+14,22,'#2f6a52');pixText(o.g,t,x*2-w/2,FY[1]*2-145,'#f4ead0',3)},{shadow:3})}};
    return mkLevel({...L,sneak:1,T:78,clock:'Storm outside'})},
  pharmacy(day){const L={W:660,floors:F3([[150,636]],[[20,640]],[[24,340]]),ladders:[{x:470,a:0,b:1},{x:252,a:1,b:2}],spots:[],foes:[],glass:[{x:J(100,130),w:34,f:1},{x:J(380,410),w:30,f:1},{x:J(320,360),w:34,f:0},{x:J(110,140),w:26,f:2}]};
    const add=(x,f,kind,w,t,lock)=>L.spots.push({x:x|0,f,kind,w,t,lock,tall:1,s:x|0});add(180,1,'shelf',.6,1);add(330,1,'shelf',.8,1);add(550,1,'counter',1,1);add(600,1,'cabinet',2.4,.5,2);add(220,0,'cabinet',2.6,.5,2);add(300,0,'cabinet',2.6,.5,2);add(400,0,'desk',.8,1);add(560,0,'cabinet',3,.5,3);add(160,2,'boxes',1,1);add(60,2,'safe',4,.5,4);
    L.cover=[{x:550,f:1},{x:400,f:0},{x:430,f:1,k:'desk'}];L.foes.push({k:'thief',x:585,f:1});if(day>=14)L.foes.push({k:'guard',x:480,f:0,a:180,b:600});
    return mkLevel({...L,sneak:1,dark:.94,T:80,clock:'Storm outside'})},
  police(day){const L={W:840,floors:F3([[130,808]],[[20,820]],[[200,808]]),ladders:[{x:176,a:0,b:1},{x:434,a:1,b:2},{x:716,a:1,b:2}],spots:[],foes:[],gates:[{x:560,f:0}]};
    const add=(x,f,kind,w,t)=>L.spots.push({x:x|0,f,kind,w,t,tall:/lock|rack|file/.test(kind),s:x|0});add(150,1,'files',.6,1);add(330,1,'files',1,1);add(530,1,'lockers',1.2,1);add(775,1,'files',1.4,1);add(300,0,'lockers',1,1);add(470,0,'files',1,1);for(const x of[620,690,760])add(x,0,'rack',3.4,1);add(560,2,'boxes',1.2,1);const kx=Math.random()<.5?250:760;L.spots.push({x:kx,f:2,kind:'key',w:0,t:.6,key:1});
    L.cover=[{x:240,f:1,k:'desk'},{x:390,f:1,k:'desk'},{x:600,f:1,k:'desk'},{x:690,f:1,k:'desk'},{x:240,f:0,k:'desk'},{x:390,f:0,k:'desk'},{x:330,f:2,k:'bed'},{x:480,f:2,k:'bed'},{x:650,f:2,k:'bed'}];
    L.foes.push({k:'guard',x:480,f:1,a:270,b:540},{k:'guard',x:330,f:0,a:220,b:530},{k:'guard',x:560,f:2,a:300,b:700});if(day>14)L.foes.push({k:'guard',x:700,f:1,a:580,b:790});
    L.decor=(g,p)=>{for(let x=560;x<1580;x+=150){const y=FY[2]*2;for(let i=0;i<9;i++)p.r(x+i*9,y-130,3,130,'#4a5058');p.r(x-2,y-132,82,4,'#5c636b');p.r(x-2,y-70,82,4,'#5c636b')}};
    return mkLevel({...L,sneak:1,T:95,clock:'Storm outside'})},
  garage(day){const L={W:780,floors:F3([[110,680]],[[20,760]],[[170,590]]),ladders:[{x:404,a:0,b:1},{x:236,a:1,b:2},{x:536,a:1,b:2}],exits:[{x:40,f:1},{x:742,f:1}],spots:[],foes:[]};
    const add=(x,f,kind,w,t)=>L.spots.push({x:x|0,f,kind,w,t,tall:/lift|tool/.test(kind),s:x|0});add(320,1,'carlift',3.4,3.4);add(472,1,'carlift',3.4,3.4);add(636,1,'carlift',3.4,3.4);add(110,1,'tyres',.4,.8);add(170,1,'toolbox',1,1.1);add(700,1,'toolbox',1,1.1);add(200,0,'boxes',1,1);add(300,0,'toolbox',1.3,1.1);add(520,0,'boxes',1,1);add(620,0,'toolbox',1.6,1.1);add(300,2,'boxes',1.1,1);add(450,2,'toolbox',1.4,1.1);
    L.cover=[{x:380,f:2,w:200,free:1}];L.truck=J(26,31);L.decor=(g,p)=>{for(const x of[470,900,1240])obj(g,x,FY[1]*2-150,60,30,o=>{o.r(x,FY[1]*2-149,58,28,'#d9b25a');pixText(o.g,x===900?'OIL':'TYRES',x+(x===900?14:4),FY[1]*2-142,'#4a2a1c',x===900?3:2)},{shadow:3})};
    return mkLevel({...L,sneak:1,T:85,clock:'Storm outside'})},
  pump(day){const L={W:780,floors:F3([[60,720]],[[20,760]],[[130,660]]),ladders:[{x:96,a:0,b:1},{x:670,a:0,b:1},{x:184,a:1,b:2},{x:612,a:1,b:2}],spots:[],foes:[],steam:[250,360,452,548].map((x,i)=>({x:x+J(-12,12)|0,f:1,per:2.6+i*.4,ph:i*1.1}))};
    const add=(x,f,kind,w,t)=>L.spots.push({x:x|0,f,kind,w,t,tall:/tank/.test(kind),s:x|0});add(140,1,'boxes',.7,1);add(310,1,'boxes',.8,1);add(500,1,'boxes',.8,1);add(180,0,'boxes',.9,1);add(560,0,'boxes',.9,1);for(const x of[250,340,430,530])add(x,2,'tank',3,1.1);L.spots.push({x:(Math.random()<.5?380:460),f:0,kind:'valve',w:0,t:1.5,valve:1});
    if(day>16)L.foes.push({k:'dog',x:560,f:0});L.water={hi:FY[2]-40,lo:FY[2]+8,y:FY[2]-40,dry:0};L.decor=(g,p)=>{for(const f of[0,1]){const y=FY[f]*2-138;obj(g,130,y,1380,14,o=>{o.r(130,y+2,1380,9,'#6f8a7c');o.r(130,y+2,1380,2,'#9fb8aa');for(let x=180;x<1500;x+=96)o.r(x,y,8,13,'#87a294')},{tex:'metal',shadow:6})}};
    return mkLevel({...L,T:85,clock:'Storm outside'})},
  depot(day){const L={W:1060,floors:[{y:SG,segs:[[20,1040]]}],ladders:[],exits:[{x:44,f:0}],spots:[],foes:[],towers:[330,800],out:'depot'};const xs=[];for(let x=190;x<980;x+=J(128,150))xs.push(x|0);L.back=xs;L.cover=xs.map(x=>({x,f:0,w:33,free:1}));
    xs.forEach((x,i)=>{if(i)L.spots.push({x:x+J(-14,14)|0,f:0,kind:'',w:1+i*.5,t:1.2,s:i,box:1})});for(let i=0;i<4;i++)L.spots.push({x:(xs[i+1]+xs[i+2])/2|0,f:0,kind:'boxes',w:1.4,t:.9,s:i});L.lights=[{c:300,a:240,sp:.62,ph:0},{c:760,a:260,sp:.52,ph:2}];
    return mkLevel({...L,night:1,T:80,clock:'Guard change'})},
};
// Maple Street and the subway keep the street they always had
function streetLevel(site,phase,seed,day){const st=paintStreet(site,phase,seed),under=!!SITES[site].under,L=mkLevel({W:SW,floors:[{y:SG,segs:[[20,SW-20]]}],ladders:[],exits:[{x:50,f:0}],spots:st.spots.map(s=>({...s,f:0,w:s.x<440?.45:s.n*.9,lit:!under&&s.kind==='door'&&s.x>200&&s.n<3&&Math.random()<.3})),foes:[],pud:[],under,storm:!under,dark:under?.93:0,img:st.img,T:under?58:phase===0?45:50,clock:under?'Torch lasts':'Storm hits hatch'});
  for(let x=210;x<SW-120;x+=120+J(0,110))if(!L.spots.some(s=>Math.abs(s.x-x)<34))L.pud.push({x:x|0,w:under?18:22+J(0,14)|0,spark:under,ph:J(0,3)});const risk=SITES[site].risk,nd=Math.round((risk*.8+J(0,1.2))*(S.hard>.9?1:.7));for(let i=0;i<nd;i++)L.foes.push({k:'dog',x:380+J(0,600),f:0});
  if(day>=8)for(let i=0;i<(risk>1&&Math.random()<.6?1:0);i++)L.foes.push({k:'man',x:560+i*230+J(0,90),f:0});return L}

// half the time the building is the other way round
function mirrored(L){const W=L.W,m=x=>W-x;for(const f of L.floors)f.segs=f.segs.map(([a,b])=>[m(b),m(a)]).reverse();for(const k of['ladders','spots','foes','gates','cover','exits','steam'])for(const o of L[k]||[]){o.x=m(o.x);if(o.a!=null&&o.k==='guard')[o.a,o.b]=[m(o.b),m(o.a)]}for(const o of L.glass||[])o.x=m(o.x)-o.w;L.span=L.floors.map(f=>span(f.segs));return L}
function buildLevel(site){const ph=phaseOf(S.day),seed=S.day*31+site.length*7+(Math.random()*900|0);if(!LEVELS[site])return streetLevel(site,ph,seed,S.day);let L=LEVELS[site](S.day);if(!L.out&&Math.random()<.5)L=mirrored(L);L.img=L.out?paintDepot(L,ph,seed):paintInside(L,site,ph,seed);return L}
const isTouch=()=>matchMedia('(pointer:coarse)').matches||navigator.maxTouchPoints>0, ruleOf=k=>isTouch()?RULE[k][1].replace(/\bDown\b/g,'Sneak'):RULE[k][1];
