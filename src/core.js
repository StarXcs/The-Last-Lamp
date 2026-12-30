// ===================== RULES: survival, days, people, supply runs, journeys =====================
let rand=Math.random;
const chance=p=>rand()<p, pick=a=>a[rand()*a.length|0], ri=(a,b)=>a+Math.floor(rand()*(b-a+1));
const NAMES=['Tess','Milo','Greta','Ned','Ivy','Rufus','Opal','Silas','Edie','Boyd','Wren','Hugo'];
const JOBS={
  medic:{n:'Medic',d:'Treating someone heals twice as much'},mech:{n:'Mechanic',d:'Repairs cost 1 part, not 2, and fix more'},
  scout:{n:'Scout',d:'Carries more and takes less radiation up top'},guard:{n:'Guard',d:'Fights use less ammo and go better'},
  cook:{n:'Cook',d:'Food goes further every day'},farmer:{n:'Farmer',d:'The garden grows faster and gives more'},
  radio:{n:'Radio operator',d:'Always hears something useful on the radio'},heart:{n:'Morale',d:'Rest, meals and evenings build more trust'},
  fixer:{n:'Dealer',d:'Better trades, and can talk raiders down'},drifter:{n:'Drifter',d:'An extra pair of hands'},
};
const RES={food:'Food',water:'Water',meds:'Medicine',ammo:'Ammo',parts:'Parts'};
const SYS={air:{n:'Air filter',d:'Below 40, radiation creeps in'},power:{n:'Generator',d:'Runs the water pump, heat and lamps'},door:{n:'Hatch',d:'Holds raiders out'}};
const RATIONS=[{n:'Scraps',u:.5},{n:'Half',u:1},{n:'Full',u:2}];
const ITEMVAL={food:3,water:3,meds:1,ammo:3,parts:1};
const SITES={
  houses:{n:'Maple Street',d:'Houses. A bit of everything.',loot:{food:4,water:3,meds:1,parts:1,ammo:.5},risk:1,sign:'HOME',sc:'#55704a'},
  market:{n:'Supermarket',d:'Food, and dogs that want it too.',loot:{food:7,water:3},risk:2,sign:'FOOD',sc:'#a8332a'},
  pump:{n:'Pump station',d:'Clean water and a few parts.',loot:{water:8,parts:1.5},risk:1,sign:'WATER',sc:'#2f6d86'},
  garage:{n:'Garage',d:'Parts to keep the bunker running.',loot:{parts:6,water:1,ammo:.6,food:.6},risk:2,sign:'AUTO',sc:'#b8702a'},
  pharmacy:{n:'Pharmacy',d:'Medicine. Others want it as well.',loot:{meds:5,water:1.5,food:1},risk:3,sign:'DRUGS',sc:'#3f7f66'},
  police:{n:'Police station',d:'Ammo, and people who already have some.',loot:{ammo:6,meds:1,parts:1},risk:3,sign:'POLICE',sc:'#34507c'},
  depot:{n:'Army depot',d:'Only you have the gate code.',loot:{food:3,meds:3,ammo:3,parts:3},risk:2,sign:'DEPOT',sc:'#59623f',hidden:'depot'},
  metro:{n:'Subway station',d:'You dug your own way in. Hardly any radiation.',loot:{food:3,water:3,parts:2.5,meds:1},risk:2,sign:'METRO',sc:'#7a3a6a',hidden:'metro',under:1},
};
const ILLS={
  dysentery:{n:'dysentery',hp:6},fever:{n:'a fever',hp:5},infection:{n:'an infected cut',hp:6,hurt:1},burns:{n:'radiation burns',hp:5,hurt:1},
  arm:{n:'a broken arm',hp:2,hurt:1},pneumonia:{n:'pneumonia',hp:7},wound:{n:'a gunshot wound',hp:8,hurt:1},ankle:{n:'a twisted ankle',hp:2,hurt:1},
};
const PACK={food:{n:'Food',per:6},water:{n:'Water',per:6},meds:{n:'Medicine',per:2},ammo:{n:'Ammo',per:6},parts:{n:'Parts',per:2}};
const PACK_BASE={food:15,water:15,meds:1,ammo:4,parts:2};
const WARN=[{n:'An hour',d:'Easier. Time to pack properly.',loads:26,h:.72,m:1},{n:'Twenty minutes',d:'The way it was meant to be.',loads:20,h:1,m:1.5},{n:'Five minutes',d:'Brutal. Grab what you can.',loads:13,h:1.25,m:2}];
const HOURS=3;
const RECIPES={
  pack:{n:'Bigger backpack',d:'Carry 2 more on every supply run',cost:{parts:3}},mask:{n:'Better masks',d:'A quarter less radiation outside',cost:{parts:3}},
  still:{n:'Water still',d:'2 more water every day',cost:{parts:4}},snare:{n:'Snares',d:'1 food every day',cost:{parts:2}},
  brace:{n:'Hatch brace',d:'Fights go better and the hatch wears slower',cost:{parts:4}},stove:{n:'Smokeless stove',d:'The air filter lasts longer',cost:{parts:3}},
  cart:{n:'Handcart',d:'Travel faster and carry more on journeys',cost:{parts:4}},bell:{n:'Tripwire bell',d:'Raiders never take you by surprise',cost:{parts:2}},
  ammo:{n:'Reload ammo',d:'5 ammo',cost:{parts:1},again:1},brew:{n:'Brew medicine',d:'1 medicine. Needs a medic',cost:{food:3,water:3},again:1,role:'medic'},
};
// places on the map you can set out for
const GOALS={
  tower:{n:'Signal Hill',miles:26,d:'The old radio mast is still standing.',get:'A working radio, tomorrow’s radiation reading every day, and a clear look at who Station Nine really is.',
    path:[[330,250],[262,206],[240,164],[215,128]],kind:1,marks:[[10,'Crossroads diner','Every plate is still on the tables. Somebody has written “OPEN” in the dust on the window.'],[19,'The burnt pines','The trees are black to the top. It is so quiet that you can hear the ash land.']]},
  farm:{n:'Cutler Farm',miles:34,d:'A seed store in a stone barn.',get:'Good seed: the garden grows faster and gives far more. Plus whatever is in the cellar.',
    path:[[330,250],[230,298],[150,330]],kind:2,marks:[[12,'The orchard','Rows of grey apple trees. On the very last one there is one apple.'],[24,'Cutler Creek','The bridge is out. The water is fast, brown and cold.','ford']]},
  hosp:{n:'County Hospital',miles:40,d:'Three floors, one of them sealed since the first day.',get:'A great deal of medicine, and vaccines: half as much illness from then on.',
    path:[[330,250],[420,286],[470,290],[520,300]],kind:0,marks:[[9,'Miller’s Rest','A village of eleven houses. One chimney is smoking. The curtain moves, then it does not.'],[22,'The long jam','Four miles of cars, all pointing the same way, all with the doors open.'],[33,'River bridge','The bridge stands, but something has been hung across it on a rope. It is a row of bells.','bells']]},
  dam:{n:'Harlan Dam',miles:58,d:'The turbines may still turn.',get:'Power from the dam: the generator wears out half as fast and the pump gives more water.',
    path:[[330,250],[420,286],[470,290],[540,236],[580,170],[612,112]],kind:1,marks:[[9,'Miller’s Rest','The chimney is still smoking. Someone has left a jug of water on the wall, and gone back in.'],[22,'The long jam','You walk on the roofs. It is quicker.'],[36,'The edge of Fairmont','This was the city. The ground is glass in places, and it is still warm.','crater'],[48,'The dam tunnel','Half a mile of dark. The torch shows water, then a door, then eyes.','tunnel']]},
  valley:{n:'The Green Valley',miles:130,d:'Past the hills, where the wind never blew from the east.',get:'The end of the journey. Everyone goes, and nobody comes back to the bunker.',final:1,
    path:[[330,250],[356,300],[404,350],[380,392],[300,398],[200,412],[90,430],[48,436]],kind:0,marks:[[14,'The last house','The last house with a roof. You all sit in the chairs for a minute, like people.'],[34,'Miller’s River','The river is a quarter mile wide and the bridge is in it.','river'],[56,'Pinewood','A forest that did not burn. You had forgotten that smell.'],[78,'Carver’s Pass','The road goes over the top. The sky up there is the wrong colour.','pass'],[101,'The toll','Three trucks across the road, a sofa, and a man with a clipboard.','toll'],[118,'First grass','It is only a patch, the size of a blanket. Everyone walks round it.']]},
};

// rooms open one at a time over the first week, so there is never too much to learn at once
const OPENS=[
  {k:'garden',d:2,room:'garden',t:'The garden is ready',l:'Trays, lamps and seed. An hour of care and a little water each time, and it pays you back in food without anyone going outside.'},
  {k:'craft',d:3,room:'shop',t:'The workshop is clear',l:'You have shifted the boxes off the bench. Spare parts can become things that last: a bigger backpack, a water still, a brace for the hatch.'},
  {k:'people',d:4,room:'common',t:'People are starting to talk',l:'Everyone was too shocked to talk at first. Now you can sit with someone, bring two people together, or cook for all of them. Friends help each other through the night.'},
  {k:'watch',d:5,room:'radio',t:'The watch post',l:'There is a stool by the hatch and a radio behind the panel. Posting a guard means raiders cannot surprise you.'},
  {k:'map',d:6,room:'map',t:'A map of the county',l:'There are places worth walking to. Each one makes life down here better for good. Send two or three people, with food for the road.'},
  {k:'dig',d:7,room:'dig',t:'The far wall is hollow',l:'Somebody knocked on it, and it knocked back. Dig when you have an hour to spare. Two friends dig fastest.'}];
const isOpen=k=>{if(!S||!S.steps||S.final)return true;const o=OPENS.find(o=>o.k===k);return!o||S.day>=o.d};
const roomOpen=r=>{if(!S||!S.steps||S.final)return true;const o=OPENS.find(o=>o.room===r);return!o||o.k==='people'||S.day>=o.d};
let S=null,TR=false; // TR: we are out on the road, so "here" means the travelling party
const onAll=()=>S.people.filter(p=>p.on), party=()=>S.final?onAll():S.people.filter(p=>p.on&&p.away), homeP=()=>S.people.filter(p=>p.on&&!p.away);
const here=()=>S.final?onAll():TR?party():homeP();
const does=(p,j)=>p.job===j||p.job2===j;
const has=j=>here().find(p=>does(p,j)), perk=k=>here().find(p=>p.perk===k), flaw=k=>here().find(p=>p.flaw===k);
const who=cid=>here().find(p=>p.cid===cid);
const avg=k=>{const a=here();return a.length?a.reduce((s,p)=>s+p[k],0)/a.length:0};
const phaseOf=d=>S&&S.start==='winter'?(d<=8?0:d<=18?1:d<=62?2:3):d<=12?0:d<=28?1:d<=48?2:d<=66?3:[1,2,3][Math.floor((d-67)/18)%3];
const later=(n,id,data)=>S.queue.push({day:S.day+n,id,data:data||{}});
const hpWord=h=>h>75?'Good':h>50?'Fair':h>25?'Poor':'Very poor';
const radWord=r=>r<20?'Low':r<40?'Raised':r<60?'High':'Deadly';
const trustWord=t=>t>70?'Loyal':t>45?'Steady':t>25?'Uneasy':'Bitter';
const cap1=s=>s[0].toUpperCase()+s.slice(1);
const listed=a=>a.length<2?a.join(''):a.slice(0,-1).join(', ')+' and '+a[a.length-1];

function person(id,cid,o={}){const c=CAST[cid]||{};return{id,cid:cid||null,name:o.name||c.n,job:o.job||c.job,perk:c.perk||null,flaw:c.flaw||null,hp:100,rad:0,trust:60,ill:null,on:true,...o}}
function newGame(crew,loads,warn=1,o={}){
  const res={...PACK_BASE};for(const k in PACK)res[k]+=(loads[k]||0)*PACK[k].per;
  S={v:2,hard:WARN[warn].h,mult:WARN[warn].m,day:1,hrs:HOURS,...res,air:85,power:90,door:85,ration:1,queue:[],seen:{},last:{},f:{},keys:[],log:[],hot:{},sites:{},fallen:[],runs:0,uid:5,garden:10,dig:0,craft:{},rel:{},goals:{},
    people:crew.map((c,i)=>person(i,c.cid,{name:c.name||CAST[c.cid].n})),nine:chance(.6),blocked:0,over:null,surf:1.2,trek:null,final:false};
  S.left=CASTIDS.filter(k=>!crew.some(c=>c.cid===k));for(const p of S.people)initRel(p);
  {const fit={key:['marcus','vera','hank','mina','cole','faye','otis'],deserter:['cole','gus','nell','faye','theo','ines','marcus'],ill:CASTIDS},ks=['key','deserter','ill'].sort(()=>rand()-.5);for(const k of ks){const m=S.people.filter(p=>fit[k].includes(p.cid));if(m.length){S.secret={id:pick(m).id,k};break}}}
  for(const k in SITES)S.sites[k]=100;
  S.steps=o.steps?1:0;S.start=o.start||'';S.shown={};
  if(S.start==='winter')S.mult*=1.5;if(S.start==='luck')S.mult*=1.25;
  if(S.start==='under'){Object.assign(S,{day:20,air:62,power:58,door:66,garden:70,dig:44,arcDay:15,steps:0});S.f.radio=1;S.f.dog=1;S.seen={neighbour:1,radio0:1,leak:1,intake:1};S.last={radio0:14};S.food=Math.round(S.food*.6);S.water=Math.round(S.water*.6);for(const k in S.sites)S.sites[k]=ri(45,85);for(const p of S.people){p.hp=ri(62,88);p.rad=ri(8,26);p.trust=ri(46,66)}relAll(4)}
  note('The sirens stopped. The hatch is shut. There are five of you.');rollSurface();return S;
}
// older saves: fill in what did not exist yet
function migrate(s){S=s;if(!(s.v>=2)){s.v=2;s.hrs=HOURS;s.rel={};s.garden=s.f.garden?40:10;s.dig=s.f.lake?100:0;s.craft={};s.goals={};s.trek=null;s.final=false;s.left=CASTIDS.slice();for(const p of s.people)initRel(p)}return s}
const note=t=>{S.log.push({d:S.day,t});if(S.log.length>400)S.log.splice(0,50)};
const key=t=>{S.keys.push({d:S.day,t})};
function nextSurf(day){let b=.12+2.3*Math.pow(day,-.85);b*=.7+rand()*.65;if(S.hot[day])b=Math.max(b*2.5,1.7);return b}
function rollSurface(){S.surf=S.fore&&S.fore.d===S.day?S.fore.v:nextSurf(S.day);if(S.hot[S.day]&&S.surf<1.4)S.surf=1.7;if(S.f.tower||S.f.geiger)S.fore={d:S.day+1,v:nextSurf(S.day+1)}}
const wordFor=v=>v>1.4?'Deadly':v>.65?'High':v>.33?'Raised':'Low', surfWord=()=>wordFor(S.surf);
const surfBars=()=>S.surf>1.4?4:S.surf>.65?3:S.surf>.33?2:1;

// ---- who gets on with whom ----
const rk=(a,b)=>a.id<b.id?a.id+'-'+b.id:b.id+'-'+a.id, relOf=(a,b)=>S.rel[rk(a,b)]||0;
function addRel(a,b,n){if(!a||!b||a===b)return;const k=rk(a,b);S.rel[k]=clamp((S.rel[k]||0)+n,-100,100)}
function initRel(p){for(const q of S.people){if(q===p||S.rel[rk(p,q)]!=null)continue;const r=p.cid&&q.cid&&relBase(p.cid,q.cid);let v=r?r[2]*38:ri(-8,8);if(!r&&(p.flaw==='record'||q.flaw==='record'))v-=14;S.rel[rk(p,q)]=v}}
const pairs=(a=here())=>{const o=[];for(let i=0;i<a.length;i++)for(let j=i+1;j<a.length;j++)o.push([a[i],a[j],relOf(a[i],a[j])]);return o};
const worstPair=()=>pairs().sort((x,y)=>x[2]-y[2])[0], bestPair=()=>pairs().sort((x,y)=>y[2]-x[2])[0];
const why=(a,b)=>{const r=a.cid&&b.cid&&relBase(a.cid,b.cid);return r?r[3]:''};
const relAll=n=>pairs().forEach(([a,b])=>addRel(a,b,n));

// ---- changes to people and stores ----
const onRoad=k=>TR&&!S.final&&S.trek&&k in RES;
const stock=k=>onRoad(k)?S.trek.pack[k]||0:S[k];
const add=(k,n)=>{if(onRoad(k)){S.trek.pack[k]=Math.max(0,Math.round((S.trek.pack[k]||0)+n));return}S[k]=k in SYS?clamp(S[k]+n,0,100):Math.max(0,Math.round(S[k]+n))};
const trust=(p,n)=>{if(p&&p.on)p.trust=clamp(p.trust+(p.flaw==='proud'&&n>0?n*.5:n),0,100)};
const trustAll=(n,but)=>here().forEach(p=>p!==but&&trust(p,n));
const rad=(p,n)=>{if(p&&p.on)p.rad=clamp(p.rad+(n>0&&p.perk==='lead'?n*.67:n),0,100)};
const radAll=n=>here().forEach(p=>rad(p,n));
const tough=p=>p.perk==='tough'?.67:p.flaw==='frail'?1.33:1;
const hurt=(p,n,cause)=>{if(!p||!p.on)return;p.hp=clamp(p.hp-(n>0?n*tough(p):n),0,100);if(p.hp<=0)die(p,cause||'injuries')};
const hurtAll=(n,cause)=>here().forEach(p=>hurt(p,n,cause));
const sicken=(p,k)=>{if(p&&p.on&&!p.ill)p.ill={k,d:0}};
function die(p,cause){if(!p.on)return;p.on=false;p.dead={day:S.day,cause};if(p.away)p.dead.road=1;S.fallen.push(p.id);note(`${p.name} died of ${cause}.`);
  for(const q of onAll()){const r=relOf(p,q);trust(q,r<-30?0:r>30?-11:-5);if(r>45){q.hp=clamp(q.hp-5,1,100);if(!S.final&&!q.away)later(1,'grief',{id:q.id,n:p.name})}}}
function leave(p){if(!p.on)return;p.on=false;p.left=S.day;note(`${p.name} left the bunker.`)}
function join(name,job,trustV=50,cid=null){const p=person(S.uid++,cid,{name,job,hp:ri(60,80),rad:ri(8,22),trust:trustV});if(!cid)p.look={skin:ri(0,4),hair:ri(0,5),style:ri(0,4)};S.people.push(p);initRel(p);if(cid)S.left=S.left.filter(k=>k!==cid);note(`${name} joined the bunker.`);return p}
const freshName=()=>{const u=S.people.map(p=>p.name.toLowerCase());return pick(NAMES.filter(n=>!u.includes(n.toLowerCase())))||'Kit'};

const eats=p=>(p.perk==='light'?.5:p.flaw==='hungry'?1.5:1)*1.3;
const foodUse=()=>here().reduce((s,p)=>s+eats(p),0)*RATIONS[S.ration].u*(has('cook')?.8:1)+(S.f.dog?.5:0)+(S.f.guests?1.5:0);
const waterUse=()=>here().length*1.1*RATIONS[S.ration].u+(S.f.dog?.5:0)+(S.f.guests?1.5:0);
const waterMake=()=>S.final?0:(S.power<15?0:S.power/100*(S.f.dam?6.5:4))+(S.f.lake?3:0)+(S.f.spring?1:0)+(S.craft&&S.craft.still?2:0);
const foodMake=()=>S.final?0:(S.f.fish?1:0)+(S.f.cow?2.2:0)+(S.craft&&S.craft.snare?1:0)+(perk('hunter')?.8:0);
const foodDays=()=>{const n=foodUse()-foodMake();return n<=0?99:S.food/n};
const waterDays=()=>{const n=waterUse()-waterMake();return n<=0?99:S.water/n};
function mood(){const n=here().length;if(!n)return 0;const pw=S.final?avg('hp'):S.power;
  const w=.36*avg('hp')/100+.2*pw/100+.16*avg('trust')/100+.14*Math.min(1,S.food/(n*4))+.14*Math.min(1,S.water/(n*4))-.05*S.people.filter(p=>p.dead).length;
  return clamp((w-.28)/.47,0,1)}

// ---- the jobs you can give the group ----
const spend=n=>{S.hrs=Math.max(0,S.hrs-n)};
const heart=()=>(has('heart')?1.5:1)*(perk('cheer')?1.25:1);
function doTreat(p){S.meds--;spend(1);const m=perk('surgeon')?2.5:has('medic')?2:1;let t;
  if(p.ill){t=`${p.name} got treatment for ${ILLS[p.ill.k].n}.`;p.ill=null}else t=`${p.name} got a course of iodine and rest.`;
  p.hp=clamp(p.hp+14*m,0,100);rad(p,-12*Math.min(2,m));trust(p,5);return t}
const fixCost=()=>has('mech')?1:2;
function oops(){const c=flaw('clumsy');if(c&&chance(.14)&&S.parts>0){S.parts--;return` ${c.name} snapped a part doing it.`}return''}
function doFix(k){S.parts-=fixCost();spend(1);add(k,(has('mech')?45:30)+(perk('handy')?14:0));return`${SYS[k].n} repaired to ${Math.round(S[k])}%.`+oops()}
function doRest(){spend(1);here().forEach(p=>{p.hp=clamp(p.hp+4,0,100);trust(p,1.8*heart());if(p.ill&&!ILLS[p.ill.k].hurt&&chance(.15))p.ill=null});return pick(['Cards, a shared blanket and an early night.','Everyone slept past noon. Nobody apologised.','You talked about food from before. It helped, somehow.','Somebody hummed. Somebody else joined in.'])}
const gardenStep=()=>11*(has('farmer')?1.5:1)*(perk('green')?1.3:1)*(S.f.seed?1.4:1)*(S.power<25?.5:1);
const gardenYield=()=>14+(has('farmer')?5:0)+(S.f.seed?9:0);
function harvest(){if(S.garden<100)return'';S.garden=8;const n=gardenYield();add('food',n);trustAll(4);return` It is ready. You pick ${n} food.`}
function doGarden(){spend(1);add('water',-2);S.garden=Math.min(100,S.garden+gardenStep());const f=has('farmer');return(f?`${f.name} waters, prunes and mutters at the beans.`:'You water the trays and pull out anything grey.')+harvest()}
function craftNo(k){const r=RECIPES[k];if(!r.again&&S.craft[k])return'Already built';if(r.role&&!has(r.role))return`No ${JOBS[r.role].n.toLowerCase()}`;for(const c in r.cost)if(S[c]<r.cost[c])return`Not enough ${RES[c].toLowerCase()}`;return''}
function doCraft(k){const r=RECIPES[k];spend(1);for(const c in r.cost)add(c,-r.cost[c]);if(!r.again)S.craft[k]=1;if(k==='ammo')add('ammo',5);if(k==='brew')add('meds',1);if(!r.again){trustAll(2);key(`Built: ${r.n.toLowerCase()}`)}return({pack:'Two old coats, one car seat. It carries like a dream.',mask:'New charcoal, new seals. Everyone sounds like a diver.',still:'Copper pipe and patience. It drips all night.',snare:'Wire loops along the drain pipe. Something is caught by morning.',brace:'A steel bar as thick as an arm drops into place behind the hatch.',stove:'It hardly smokes at all now. The filter will thank you.',cart:'Pram wheels, a door and a rope. It squeaks. It is beautiful.',bell:'A wire, a tin and a teaspoon. Nobody gets near without you knowing.',ammo:'You tip, press and count. Five good ones.',brew:'It smells of feet. It works.'}[k])+oops()}
function doDig(a,b){spend(1);const r=b?relOf(a,b):0,n=Math.round((7+(b?5:0)+clamp(r/14,-5,6)+(a.perk==='carry'||(b&&b.perk==='carry')?3:0))*(.85+rand()*.4)),was=S.dig;S.dig=Math.min(100,S.dig+Math.max(3,n));
  for(const p of b?[a,b]:[a])hurt(p,2.5,'exhaustion');let t=b?(r>25?`${a.name} and ${b.name} fall into a rhythm and sing the same three songs.`:r<-20?`${a.name} and ${b.name} dig facing away from each other.`:`${a.name} and ${b.name} swap the pick and the barrow.`):`${a.name} digs alone until the lamp burns low.`;
  if(b)addRel(a,b,r<-20?(chance(.55)?9:-5):4);const hit=x=>was<x&&S.dig>=x;
  if(hit(20)){add('parts',3);t+=' You hit an old pipe run. Good copper.'}else if(hit(42)){S.f.capsule=1;later(0,'capsule');t+=' The pick rings on something made of tin.'}else if(hit(68)){S.f.metro=1;S.sites.metro=100;key('Dug through to the subway');t+=' The wall falls in, and there are white tiles behind it. It is a subway station. You can search it without going outside.'}
  else if(hit(100)){t+=' The floor opens on a lake, black and still.';if(!S.f.lake){S.f.lake=1;trustAll(6);later(4,'lake');key('Dug down to the underground lake')}}
  else if(chance(.07)){const v=b?pick([a,b]):a;hurt(v,ri(8,16),'a cave-in');t+=` A slab comes down and catches ${v.name}.`}else if(chance(.2)){const k=pick(['parts','water','fossil']);if(k==='fossil'){trustAll(2);t+=' You find a shell from a sea that dried up before there were people.'}else{add(k,k==='parts'?1:4);t+=k==='parts'?' You pull out something useful.':' A seam of clean water. You fill every pot.'}}
  return t}
function doListen(){spend(1);const op=has('radio')||S.f.clear,L=['weather','weather','tip','tip','music'];if(S.f.radio===2&&!S.f.clue2)L.push('nine','nine');if(!op)L.push('static','static','static');
  switch(pick(L)){
    case'weather':S.fore={d:S.day+1,v:nextSurf(S.day+1)};return`A weather station, still sending to nobody. Tomorrow the surface will be ${wordFor(S.fore.v).toLowerCase()}.`;
    case'tip':{const k=pick(Object.keys(SITES).filter(k=>!SITES[k].hidden));S.sites[k]=100;return`Two truckers talking. Someone cleared the rubble at ${SITES[k].n}. There is plenty there again.`}
    case'music':trustAll(3*heart());return'A dance band. You turn it up, and people come out of their rooms.';
    case'nine':S.f.clue2=1;return S.nine?'You catch Station Nine reading out names. Not orders, just names, of people who have been found. It takes them forty minutes.':'You catch Station Nine talking to someone else. “How many can shoot?” it asks. It is the same voice, and the same words, every time.';
    default:return'Static, all evening. Once, you think it might be breathing.'}}
function doWatch(){spend(1);S.f.watch=S.day;const p=has('guard')||pick(here());return`${p.name} takes the ladder tonight, with a blanket and a flask. Nobody will creep up on you.`}
function doDrill(){spend(1);add('ammo',-2);S.f.drill=Math.min(4,(S.f.drill||0)+1);return'Tins on a shelf at the far end of the tunnel. By the end everyone can hit one. Nearly everyone.'}
function doSit(p){spend(1);trust(p,8*Math.min(1.5,heart()));p.hp=clamp(p.hp+3,0,100);const c=p.cid&&CAST[p.cid];if(c&&!p.told&&p.trust>40){p.told=1;c.tale[2]();key(`Heard ${p.name}’s story`);return{big:c.f,t:c.tale[0],r:c.tale[1]}}return{t:pick([`You and ${p.name} share a tin of peaches and say nothing much. It is a good hour.`,`${p.name} talks. You mostly listen. That was the job.`,`You help ${p.name} mend a sleeve. You are both bad at it.`])}}
function doBring(a,b){spend(1);const r=relOf(a,b),m=perk('music')||(has('heart')&&has('heart')!==a&&has('heart')!==b);if(r>-20){addRel(a,b,14*heart());trust(a,3);trust(b,3);return r>45?`${a.name} and ${b.name} need no help from you. You leave them laughing.`:`${a.name} teaches ${b.name} a card game with far too many rules. They are at it until the lamp goes out.`}
  if(chance(.5+(m?.25:0))){addRel(a,b,28);trust(a,4);trust(b,4);return`It starts badly. Then ${a.name} says something true, and ${b.name} has to sit down. They are not friends. But it is a start.`}addRel(a,b,-9);trust(a,-3);trust(b,-3);return`${a.name} says it was never about that. ${b.name} says it was only ever about that. You wish you had stayed in bed.`}
function doMeal(){spend(1);add('food',-5);trustAll(3*heart());relAll(5);hurtAll(-3);const c=has('cook');return c?`${c.name} takes over the stove and will not be helped. For an hour nobody mentions the surface.`:'It is burnt at the edges and raw in the middle. Everyone has seconds.'}
function doEvening(){spend(1);trustAll(2.5*heart());relAll(perk('music')?9:4);const m=perk('music');return m?`${m.name} plays the table, the pipes and the soup pot. Old arguments get quieter.`:'Charades by lamplight. Nobody can agree what a gazebo looks like.'}
function doTeach(t,s,j){spend(1);s.learn=s.learn||{};const r=relOf(t,s);s.learn[j]=(s.learn[j]||0)+(r>25?1.5:r<-20?.5:1);addRel(t,s,4);if(s.learn[j]>=3){s.job2=j;trust(s,6);key(`${t.name} taught ${s.name} to be a ${JOBS[j].n.toLowerCase()}`);return`${t.name} has nothing left to teach. ${s.name} is a ${JOBS[j].n.toLowerCase()} now, too.`}return`${t.name} shows ${s.name} how it is done, again. ${Math.ceil((3-s.learn[j])/(r>25?1.5:r<-20?.5:1))} more ${Math.ceil((3-s.learn[j])/(r>25?1.5:r<-20?.5:1))===1?'lesson':'lessons'} to go.`}

const carryCap=p=>8+(does(p,'scout')?3:0)+(p.perk==='carry'?3:0)+(S.craft&&S.craft.pack?2:0);
const runRadMul=p=>(does(p,'scout')?.7:1)*(S.craft&&S.craft.mask?.75:1);
const runSpeed=p=>(does(p,'scout')?78:66)*(p.perk==='fast'?1.16:p.flaw==='slow'?.86:1);
const siteSurf=site=>S.surf*(SITES[site].under?.2:1);
function lootPick(site){const w=SITES[site].loot;let t=0;for(const k in w)t+=w[k];let r=rand()*t;for(const k in w){r-=w[k];if(r<=0)return k}return Object.keys(w)[0]}
function applyRun(p,site,items,o={}){ // items: list of kinds; o: hp, rad
  S.runs++;spend(2);if(p.perk==='lucky'&&p.on&&items.length)items=[...items,lootPick(site)];const got={};for(const k of items){got[k]=(got[k]||0)+ITEMVAL[k];S.sites[site]=Math.max(0,S.sites[site]-7)}
  p.hp=clamp(p.hp-3,1,100);if(o.rad)p.rad=clamp(p.rad+o.rad,0,100);if(p.last===S.day-1||p.last===S.day-2)trust(p,-4);p.last=S.day;
  if(o.hp){p.hp=clamp(p.hp-o.hp,0,100);if(p.hp<=0)die(p,o.cause||'injuries on the surface')}
  if(p.on)for(const k in got)add(k,got[k]);
  if(p.on&&p.hp<70&&o.hp>18&&chance(.3))sicken(p,'infection');
  const l=Object.entries(got).map(([k,n])=>`${n} ${RES[k].toLowerCase()}`);
  const t=!p.on?`${p.name} did not come back from ${SITES[site].n}.`:l.length?`${p.name} came back from ${SITES[site].n} with ${listed(l)}.`:`${p.name} came back from ${SITES[site].n} with nothing.`;
  note(t);return t}
function autoRun(p,site){const s=SITES[site],rich=S.sites[site]/100,n=Math.round(carryCap(p)*(.5+rand()*.35)*(.12+.88*rich)),items=[];for(let i=0;i<n;i++)items.push(lootPick(site));
  const armed=S.ammo>=2;let hp=0;if(chance(s.risk*(armed?.13:.24)*S.hard)){hp=ri(10,28)*tough(p);if(armed)add('ammo',-2)}
  return applyRun(p,site,items,{hp,rad:siteSurf(site)*34*runRadMul(p)*(p.perk==='lead'?.67:1)})}

// ---- one night passes in the bunker ----
function endDay(){
  const rep=[],P=phaseOf(S.day),use=RATIONS[S.ration].u,H=here();
  if(H.length){
  S.waterAcc=(S.waterAcc||0)+waterMake()-waterUse();S.foodAcc=(S.foodAcc||0)-foodUse()+foodMake();
  let dw=Math.trunc(S.waterAcc),df=Math.trunc(S.foodAcc);S.waterAcc-=dw;S.foodAcc-=df;
  const dry=S.water+dw<0,starve=S.food+df<0;S.water=Math.max(0,S.water+dw);S.food=Math.max(0,S.food+df);
  if(dry)rep.push('There was not enough water.');if(starve)rep.push('There was not enough food.');
  const calmer=perk('calm')?.5:0,strict=flaw('strict')?-.35:0;
  for(const p of H){let d=0,c='exhaustion';
    d+=starve?-10:use>=2?3:use>=1?-1:-6;if(starve||use<1)c='hunger';
    if(dry){d-=15;c='thirst'}
    if(p.ill){const i=ILLS[p.ill.k];d-=i.hp;p.ill.d++;if(i.hp>=5||!dry)c=i.n;if(chance(i.hurt?.1:.13)&&!dry&&!starve){rep.push(`${p.name} is over ${i.n}.`);p.ill=null}}
    const r=p.rad;if(r>=80){d-=13;c='radiation sickness'}else if(r>=60){d-=7;c='radiation sickness'}else if(r>=40){d-=3;if(!p.ill&&!dry&&!starve)c='radiation sickness'}
    rad(p,-(has('medic')?1.5:1)+(S.air<15?5:S.air<40?2:0));
    if(S.air<15){d-=4;if(!dry&&!starve)c='bad air'}
    if(S.power<20&&P===2){d-=6;if(!dry&&!starve)c='the cold'}
    p.hp=clamp(p.hp+(d<0?d*S.hard*tough(p):d),0,100);
    let tr=starve||dry?-5:use>=2?.8:use<1?-2.6:p.trust>50?-.9:-.1;tr+=calmer+(p.flaw==='strict'?0:strict);if(p.flaw==='loner'&&H.length>3)tr-=.6;if(p.flaw==='greedy'&&use<2)tr-=.7;
    let soc=0;for(const q of H)if(q!==p&&q.on){const v=relOf(p,q);if(v>=25)soc+=v/130;else if(v<=-20)soc+=v/115}tr+=clamp(soc,-1.6,1.3);
    trust(p,tr);
    if(p.hp<=0){die(p,c);continue}
    if(!p.ill&&chance(.07*S.hard*(p.hp<50?1.6:1)*(S.air<40?1.8:1)*(has('medic')?.7:1)*(p.rad>50?1.5:1)*(p.flaw==='sickly'?1.9:1)*(S.f.vax?.5:1))){const k=P===2?pick(['pneumonia','fever','dysentery']):p.rad>50?'burns':pick(['dysentery','fever','infection']);sicken(p,k);rep.push(`${p.name} has ${ILLS[k].n}.`)}
  }
  for(const[a,b,v]of pairs())addRel(a,b,v<-20?-.7:v>25?.25:.15);
  const th=flaw('thief');if(th&&!S.f.lockup&&!perk('count')&&S.food>12&&chance(.14)){add('food',-ri(1,3));S.f.missing=(S.f.missing||0)+1}
  S.garden=Math.min(100,(S.garden||0)+(S.power>=25?2.6:0)*(S.f.seed?1.4:1));if(S.garden>=100)rep.push('The garden is ready.'+harvest());
  }
  const wear=(1+Math.max(0,S.day-60)/20)*(.6+.4*S.hard);add('air',-(2.8+rand()*3)*wear*(S.craft.stove?.7:1)-(flaw('smoker')?.7:0));add('power',-(2.8+rand()*3)*wear*(S.f.dam?.5:1));add('door',-rand()*1.1*wear*(S.craft.brace?.5:1));
  for(const k in S.sites)S.sites[k]=Math.min(100,S.sites[k]+.8);
  if(H.length){if(S.air<40&&S.air>34)rep.push('The air is starting to taste of metal.');if(S.power<20)rep.push('The lamps are barely on.')}
  nextMorning(rep);return rep}
function nextMorning(rep){S.day++;S.hrs=HOURS;rollSurface();
  const ph=phaseOf(S.day);if(S.day<70&&ph!==phaseOf(S.day-1))rep.push(['','The fires are out. Now the ash comes down.','It has started to snow, and the snow is grey.','Something is dripping. The thaw has started.'][ph])}

// ---- journeys ----
const packFor=(g,n)=>Math.ceil(GOALS[g].miles/13*1.9)*n;
function startTrek(g,ps,pack){for(const p of ps)p.away=1;for(const k in pack)S[k]-=pack[k];S.trek={g,dir:1,mile:0,total:GOALS[g].miles,pack:{food:0,water:0,meds:0,ammo:0,parts:0,...pack},seen:[],d0:S.day};S.hrs=Math.max(0,S.hrs-1);S.goals[g]=S.goals[g]||0;key(`Set out for ${GOALS[g].n}`);note(`${listed(ps.map(p=>p.name))} set out for ${GOALS[g].n}, ${GOALS[g].miles} miles away.`)}
function startFinal(){S.final=true;for(const p of S.people)p.away=0;const n=onAll().length,cap=n*13+(S.craft.cart?26:0);S.food=Math.min(S.food,cap);S.water=Math.min(S.water,cap);if(S.trek&&!S.trek.final){const k=S.trek.pack;for(const r in k)add(r,k[r])}
  S.trek={g:'valley',dir:1,mile:0,total:GOALS.valley.miles,pack:{},seen:[],d0:S.day,final:1};S.queue=[];S.fore=null;S.hrs=1;S.power=80;S.air=100;S.blocked=0;key('Left the bunker for good');note('The lamp is out. The hatch is open. Everyone is walking.')}
function pace(){const P=party(),t=S.trek;let m=13;if(P.some(p=>does(p,'scout')))m+=3;if(P.some(p=>p.flaw==='slow'))m-=2;if(S.craft.cart)m+=2;if(phaseOf(S.day)===2)m-=3;if(P.some(p=>p.hp<35||p.ill))m-=2;return Math.max(5,m*(t.dir<0?1.25:1))}
// how = 0 rest, 1 walk, 1.45 push hard (only on the final journey)
function trekDay(how=1){const t=S.trek,P=party(),rep=[],from=t.mile,F=S.final,wasTR=TR;TR=true;
  const u=F?RATIONS[S.ration].u:1,nf=P.reduce((s,p)=>s+eats(p),0)*u,nw=P.length*u*(F?.62:.9);t.fa=(t.fa||0)+nf;t.wa=(t.wa||0)+nw;const f=Math.floor(t.fa),w=Math.floor(t.wa);t.fa-=f;t.wa-=w;
  const st=stock('food')<f,dr=stock('water')<w;add('food',-f);add('water',-w);
  if(st)rep.push(F?'There was not enough food.':'The travellers ran out of food.');if(dr)rep.push(F?'There was not enough water.':'The travellers ran out of water.');
  for(const p of P){let d=how===0?9:how>1?-5:-1,c='the road';if(phaseOf(S.day)===2)d-=2;if(st){d-=10;c='hunger'}else if(F)d+=u>=2?4:u<1?-4:0;if(dr){d-=14;c='thirst'}if(p.ill){d-=ILLS[p.ill.k].hp*(how===0?.4:1);c=ILLS[p.ill.k].n;if(chance(how===0?.35:.12))p.ill=null}if(p.rad>=60){d-=6;c='radiation sickness'}
    p.hp=clamp(p.hp+(d<0?d*S.hard*tough(p):d),0,100);rad(p,S.surf*(how===0?4:8)*runRadMul(p)-.8);if(F)trust(p,u>=2?.8:u<1?-1.6:0);if(p.hp<=0)die(p,c)}
  for(const[a,b,v]of pairs(P.filter(p=>p.on)))addRel(a,b,v<-20?(chance(.4)?7:-3):2);
  if(party().length&&how>0){t.mile=clamp(t.mile+t.dir*pace()*how*(.88+rand()*.26),0,t.total)}TR=wasTR;
  if(!party().length){if(!F)rep.push(`Nobody is left on the road to ${GOALS[t.g].n}.`);return{from,to:t.mile,rep,lost:1}}
  let mark=null;if(t.dir>0)for(const m of GOALS[t.g].marks)if(m[0]>from&&m[0]<=t.mile&&!t.seen.includes(m[0])){t.seen.push(m[0]);t.mile=m[0];mark=m;break}
  return{from,to:t.mile,rep,mark,arrive:t.dir>0&&t.mile>=t.total,home:t.dir<0&&t.mile<=0}}
function trekHome(){const t=S.trek,P=party();for(const p of P)p.away=0;const got=[];for(const k in t.pack)if(t.pack[k]>0){S[k]+=t.pack[k];got.push(`${t.pack[k]} ${RES[k].toLowerCase()}`)}S.trek=null;const s=`${listed(P.map(p=>p.name))} ${P.length>1?'are':'is'} home from ${GOALS[t.g].n}${got.length?` with ${listed(got)}`:''}.`;note(s);return s}
function trekLost(){S.trek=null}
function roadNight(how){const r=trekDay(how);nextMorning(r.rep);return r}

// ---- what matters most right now ----
function advise(){const a=advice0();if(S.steps&&!S.final&&here().length&&S.hrs>0){
    if(S.day===1&&!here().some(p=>p.ill))return S.hrs===HOURS?{t:'The surface is deadly for the first days, so stay in. Rest for an hour, or repair something.',j:'rest'}:{t:'Repair the air filter or the generator while you have parts, then end the day.',j:S.parts>=fixCost()&&S.air<100?'fix':'end'};
    if(!isOpen(a.j)){const n=['garden','craft','people','watch','map','dig'].find(k=>isOpen(k)&&k!=='map');if(avg('hp')<88)return{t:'Nothing is urgent. Let everyone rest.',j:'rest'};if(n==='garden'&&S.water>6)return{t:'Nothing is urgent. Tend the garden.',j:'garden'};return{t:'Nothing is urgent. Rest, or end the day.',j:'rest'}}}
  return a}
function advice0(){const h=here(),d=n=>n<1?'today':n<2?'in about a day':`in about ${Math.floor(n)} days`,w=waterDays(),f=foodDays();
  if(!h.length)return{t:'The bunker is empty. All you can do is wait for the others.',j:'end'};
  const ill=h.filter(p=>p.ill).sort((a,b)=>a.hp-b.hp)[0],wk=h.slice().sort((a,b)=>a.hp-b.hp)[0];
  if(S.final){if(ill&&S.meds>0)return{t:`Treat ${ill.name} for ${ILLS[ill.ill.k].n} before you walk on.`,j:'treat'};if(f<1.5||w<1.5)return{t:`${w<f?'Water':'Food'} runs out ${d(Math.min(w,f))}. Stop and search a place nearby.`,j:'forage'};if(wk.hp<32)return{t:`${wk.name} can hardly stand. Rest for a day.`,j:'rest0'};return{t:`Walk on. ${Math.ceil(S.trek.total-S.trek.mile)} miles to the valley.`,j:'walk'}}
  if(S.hrs<1)return{t:'The day’s work is done. End the day.',j:'end'};
  const danger=S.surf>1.4,can=S.hrs>=2&&S.blocked<=S.day,part=S.parts>=fixCost(),wp=worstPair(),run=(t,o)=>can?{t,j:'run'}:o||{t:t.replace(/Send someone.*|Try the.*/,'Plan a supply run for tomorrow morning.'),j:'end'};
  if(S.blocked>S.day&&(w<2||f<2))return{t:'The hatch is snowed in and supplies are nearly gone. Cut the rations to scraps.',j:'rest'};
  if(ill&&S.meds>0&&(ill.hp<75||ILLS[ill.ill.k].hp>=6))return{t:`Treat ${ill.name} for ${ILLS[ill.ill.k].n}. It gets worse every night.`,j:'treat'};
  if(w<2.5)return run(`Water runs out ${d(w)}. Send someone to the pump station.`);if(f<2.5)return run(`Food runs out ${d(f)}. Send someone to the supermarket.`);
  if(S.air<40)return part?{t:'The air filter is failing. Fix it today.',j:'fix'}:run('The air filter is failing and you have no parts. Try the garage.');
  if(S.power<35)return part?{t:'The generator is failing. Fix it before the pump stops.',j:'fix'}:run('The generator is failing and you have no parts. Try the garage.');
  if(ill&&!S.meds&&!danger&&can)return{t:`${ill.name} has ${ILLS[ill.ill.k].n} and there is no medicine. Try the pharmacy.`,j:'run'};
  if(S.door<35&&part)return{t:'The hatch will not hold off a raid. Repair it.',j:'fix'};
  if(wk.rad>=55&&S.meds>0)return{t:`${wk.name} is carrying a deadly dose. Treat ${wk.name} to bring it down.`,j:'treat'};
  if(avg('trust')<38)return{t:'The group is turning on you. Cook a meal, or sit with someone.',j:'people'};
  if(!danger&&f<6&&can)return{t:`Food lasts about ${Math.floor(f)} more days. A supply run would help.`,j:'run'};
  if(!danger&&w<6&&can)return{t:`Water lasts about ${Math.floor(w)} more days. The pump station would help.`,j:'run'};
  if(!danger&&S.parts<2&&can)return{t:'You are almost out of parts. The garage should have some.',j:'run'};
  if(wp&&wp[2]<-55)return{t:`${wp[0].name} and ${wp[1].name} cannot stand each other. Bring them together before it boils over.`,j:'people'};
  if(!S.trek&&S.day>=9&&S.hrs>=1&&h.length>2&&!danger&&f>7&&S.food>34&&Object.keys(GOALS).some(k=>!GOALS[k].final&&S.goals[k]!==2))return{t:'You are steady enough to plan something bigger. Pick a goal on the map.',j:'map'};
  if(S.parts>=5&&Object.keys(RECIPES).some(k=>!RECIPES[k].again&&!S.craft[k]))return{t:'You have spare parts. Build something in the workshop.',j:'craft'};
  if(avg('hp')<70)return{t:'People are worn down. Some rest would help.',j:'rest'};
  if(S.garden<100&&S.water>14)return{t:'Nothing is urgent. Tend the garden, or dig.',j:'garden'};
  return{t:'Nothing is urgent. Spend time with people, or dig.',j:'people'}}

// ---- picking the next event ----
const EV={},EVL=[];
function E(id,o){o.id=id;EV[id]=o;EVL.push(o)}
function openEvent(id,data){const o=EV[id];if(!o)return null;const was=TR;TR=!!o.trek;const c={d:data||{}};if(o.pre&&o.pre(c)===false){TR=was;return null}TR=was;
  if(!o.opt&&(('a'in c&&!c.a)||('b'in c&&!c.b)))return null; // it needs somebody who is not here
  S.seen[id]=(S.seen[id]||0)+1;S.last[id]=S.day;return{o,c}}
function drawFrom(pool){for(let tries=0;tries<9&&pool.length;tries++){const ws=pool.map(o=>typeof o.w==='function'?o.w():o.w||3);let r=rand()*ws.reduce((a,b)=>a+b,0),i=0;for(;i<ws.length-1;i++){r-=ws[i];if(r<=0)break}
    const e=openEvent(pool[i].id);if(e)return e;pool.splice(i,1)}return null}
const fresh=o=>!(o.once&&S.seen[o.id])&&(!S.last[o.id]||S.day-S.last[o.id]>=(o.cool||15));
function nextEvent(){
  if(S.final||!here().length)return null;
  S.queue.sort((a,b)=>a.day-b.day);
  while(S.queue.length&&S.queue[0].day<=S.day){const q=S.queue.shift();const e=openEvent(q.id,q.data);if(e)return e}
  for(const o of EVL)if(o.force&&!S.seen[o.id]&&o.when()){const e=openEvent(o.id);if(e)return e}
  const st=nextStory();if(st)return st;
  if(!chance(S.quiet?.9:.7)){S.quiet=1;return null}S.quiet=0;
  return drawFrom(EVL.filter(o=>!o.force&&!o.q&&!o.trek&&fresh(o)&&(!o.when||o.when())))}
function trekEvent(r){if(!S.trek||!party().length)return null;if(r.arrive)return openEvent('arr_'+S.trek.g);if(r.mark)return openEvent(r.mark[3]?'m_'+r.mark[3]:'mark',{m:r.mark});
  if(!chance(S.final?.6:S.trek.dir>0?.55:.25))return null;const was=TR;TR=true;const pool=EVL.filter(o=>o.trek&&!o.q&&fresh(o)&&(!o.when||o.when()));TR=was;return drawFrom(pool)}
const snap=()=>({r:Object.fromEntries([...Object.keys(RES),...Object.keys(SYS)].map(k=>[k,stock(k)])),g:S.garden,rel:{...S.rel},p:S.people.map(p=>({id:p.id,hp:p.hp,rad:p.rad,trust:p.trust,on:p.on,ill:p.ill&&p.ill.k}))});
function diff(a){const out=[],b=snap();
  for(const k in b.r){const d=Math.round(b.r[k]-a.r[k]);if(d)out.push({k,t:`${d>0?'+':'−'}${Math.abs(d)}${k in SYS?'%':''} ${(RES[k]||SYS[k].n).toLowerCase()}`,g:d>0})}
  const cur=b.p.filter(p=>p.on&&a.p.find(q=>q.id===p.id&&q.on)),was=id=>a.p.find(q=>q.id===id),nm=id=>S.people.find(p=>p.id===id).name;
  for(const[f,up,dn,th]of[['hp','health up','health down',2],['rad','radiation down','radiation up',2],['trust','trust up','trust down',2]]){
    const ch=cur.map(p=>[p.id,(p[f]-was(p.id)[f])*(f==='rad'?-1:1)]).filter(x=>Math.abs(x[1])>=th);if(!ch.length)continue;
    for(const s of[1,-1]){const m=ch.filter(x=>Math.sign(x[1])===s);if(!m.length)continue;const w=s>0?up:dn;out.push({k:f,g:s>0,t:m.length===cur.length&&cur.length>1?`Everyone: ${w}`:m.length>2?`${m.length} people: ${w}`:`${m.map(x=>nm(x[0])).join(' and ')}: ${w}`})}}
  const rc=Object.keys(b.rel).map(k=>[k,b.rel[k]-(a.rel[k]??b.rel[k])]).filter(x=>Math.abs(x[1])>=6);if(rc.length>3)out.push({k:'rel',g:rc[0][1]>0,t:rc[0][1]>0?'The group is closer':'The group is falling out'});else for(const[k,d]of rc){const[i,j]=k.split('-').map(Number);out.push({k:'rel',g:d>0,t:`${nm(i)} and ${nm(j)}: ${d>0?'closer':'further apart'}`})}
  for(const p of b.p){const q=was(p.id),P=S.people.find(x=>x.id===p.id);if(!q){out.push({k:'crew',g:true,t:`${P.name} joined`});continue}
    if(q.on&&!p.on)out.push({k:'crew',g:false,t:P.dead?`${P.name} died`:`${P.name} left`});else if(p.on&&p.ill&&!q.ill)out.push({k:'crew',g:false,t:`${P.name} has ${ILLS[p.ill].n}`});else if(p.on&&!p.ill&&q.ill)out.push({k:'crew',g:true,t:`${P.name} is cured`})}
  return out}
function canPick(ch){if(ch.role&&!has(ch.role))return`No ${JOBS[ch.role].n.toLowerCase()}`;if(ch.cost)for(const k in ch.cost)if(stock(k)<ch.cost[k])return`Not enough ${(RES[k]||SYS[k].n).toLowerCase()}`;if(ch.if){const r=ch.if();if(r!==true)return r||'Not possible'}return''}
function choose(ev,ch){const was=TR;TR=!!ev.o.trek;const a=snap();if(ch.cost)for(const k in ch.cost)add(k,-ch.cost[k]);const t=ch.do(ev.c);if(ch.key)key(typeof ch.key==='function'?ch.key(ev.c):ch.key);const r={t,ch:diff(a),go:ev.c.go};TR=was;return r}
function score(){const n=onAll().length,e=S.over;return Math.round(S.mult*(S.day*10+Object.values(S.goals||{}).filter(v=>v===2).length*60+S.people.filter(p=>p.arc&&p.arc.st===2).length*40+(S.vil&&S.vil.done==='won'?120:0)-(S.start==='under'?190:0)+(e&&(e.k==='rescued'||e.k==='walked')?n*120+200:0)+(n?Math.min(150,(S.food+S.water)/2+S.meds*4+S.parts*2):0)))}
