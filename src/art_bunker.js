// ===================== THE BUNKER AND THE GROUND AROUND IT =====================
const WW=1600, WH=1200, GROUND=280, LADDER=816;
const ROOMS={
  bunk:  {x0:396,x1:640,top:420,floor:532,name:'Bunks',lvl:0,act:'rest'},
  common:{x0:652,x1:968,top:420,floor:532,name:'Common room',lvl:0,act:'people'},
  radio: {x0:980,x1:1176,top:420,floor:532,name:'Watch post',lvl:0,act:'watch'},
  store: {x0:432,x1:704,top:584,floor:696,name:'Storeroom',lvl:1,act:'stores'},
  power: {x0:716,x1:944,top:584,floor:696,name:'Machine room',lvl:1,act:'fix'},
  med:   {x0:956,x1:1192,top:584,floor:696,name:'Infirmary',lvl:1,act:'treat'},
  garden:{x0:384,x1:650,top:748,floor:860,name:'Garden',lvl:2,act:'garden'},
  shop:  {x0:662,x1:930,top:748,floor:860,name:'Workshop',lvl:2,act:'craft'},
  dig:   {x0:942,x1:1216,top:748,floor:860,name:'The tunnel',lvl:2,act:'dig'},
};
const FL=[532,696,860];
const LAMPS=[[518,446,'bunk'],[728,446,'common'],[902,446,'common'],[1070,446,'radio'],[566,610,'store'],[850,610,'power'],[1080,610,'med'],[450,772,'garden'],[584,772,'garden'],[750,774,'shop'],[884,774,'shop'],[992,778,'dig']];
const groundY=x=>GROUND+Math.round((Math.sin(x/74)*4.4+Math.sin(x/22)*2+vnoise(x/44,1)*6+vnoise(x/9,5)*2-4)*(Math.abs(x-LADDER)<72?0:1));
function deadTree(p,x,y,h,c='#2c1d18',seed=1){const R=mulberry(seed*97+(x|0)),hi='#55392c';
  const br=(x,y,a,l,t)=>{for(let i=0;i<l;i++){p.r(x-t/2,y,Math.max(1,t),2,c);if(t>2)p.r(x-t/2,y,1,2,hi);x+=Math.cos(a);y+=Math.sin(a);a+=(R()-.5)*.16;if(t>1&&i>l*.25&&R()<.075)br(x,y,a+(R()<.5?-1:1)*(.5+R()*.5),(l-i)*.75,t*.55)}if(t>1.4){br(x,y,a-.45,l*.55,t*.6);br(x,y,a+.4,l*.5,t*.6)}};
  p.oval(x,y-1,h*.12+3,3,c);br(x,y,-Math.PI/2+(R()-.5)*.14,h*.55,h*.085)}
function wreckCar(g,x,y,c='#8a4030',o={}){obj(g,x-2,y-32,74,33,p=>{const d=mul(c,.66),l=mul(c,1.24);
    for(let i=0;i<66;i++){const t=i/66,top=i<6?-15+(6-i)*.8:i>60?-15+(i-60)*.7:-17;p.r(x+i,y+top,1,-top-5,i<2||i>63?d:c)}
    for(let i=12;i<50;i++){const u=i<20?(20-i)*1.5:i>42?(i-42)*1.5:0;p.r(x+i,y-29+u,1,13-u,c)}p.r(x+20,y-29,22,2,l);p.r(x+1,y-17,63,1,l);
    p.r(x+17,y-26,12,9,'#1b1518');p.r(x+32,y-26,12,9,'#1b1518');p.line(x+18,y-18,x+25,y-26,'#56707a');p.line(x+20,y-18,x+27,y-26,'#3d525c');p.r(x+34,y-20,3,3,'#8aa4ac');p.r(x+40,y-25,3,2,'#8aa4ac');
    p.r(x+30,y-17,1,11,d);p.r(x+15,y-16,1,9,d);p.r(x+46,y-16,1,9,d);p.r(x+25,y-13,4,1,'#c9c0ae');p.r(x+1,y-13,4,4,'#d8c690');p.r(x+61,y-13,3,4,'#a8322a');p.r(x,y-8,66,2,'#3a302c');p.r(x-1,y-9,5,3,'#8b8780');p.r(x+62,y-9,5,3,'#8b8780');
    for(const w of[14,51]){p.disc(x+w,y-6,7,'#1a1413');p.disc(x+w,y-6,4,'#6a625b');p.disc(x+w,y-6,2,'#3a3432')}p.oval(x+14,y-1,8,1,'#1a1413')},{tex:'rust',shadow:0})}
// a ruined brick building. door = x of the doorway in world pixels
function ruinHouse(g,x,y,w,h,o={}){const R=mulberry(o.seed||x*7),c=o.c||'#80604c',top=[];let q=0;const big=o.big;
  for(let i=0;i<w;){const s=5+R()*12|0,u=(R()*22|0)*(R()<.3?0:1);for(let k=0;k<s&&i<w;k++,i++)top[i]=u}
  if(!big){const cut=w*(.55+R()*.25)|0,dir=R()<.5;for(let i=0;i<w;i++){const k=dir?i:w-1-i;if(k>cut)top[i]=-Math.min(h*.55,(k-cut)*(1.1+R()*.5))|0}}
  obj(g,x-4,y-h-26,w+8,h+27,p=>{const im=[mul(c,.8),c,mul(c,1.1),mul(c,.92)],mt=mul(c,.6);
    for(let i=0;i<w;i++){const t=y-h-top[i];for(let j=t;j<y;j++){const row=Math.floor((j+4000)/5),bx=i+(row%2?5:0),mort=(j+4000)%5===0||bx%10===0;let col=mort?mt:im[Math.floor(HT[((row&255)<<8)|((bx/10|0)*7+x&255)]*4)];if(!mort&&vnoise((x+i)/12,j/12)>.72)col=mul(c,.7);p.g.fillStyle=col;p.g.fillRect(x+i,j,1,1)}}
    // floors showing where the wall has gone, rebar
    for(let i=2;i<w-2;i+=6)if(top[i]<-8&&R()<.6){const t=y-h-top[i];p.line(x+i,t,x+i+(R()*6-3),t-8-R()*9,'#3a2a26');}
    p.r(x-2,y-7,w+4,7,mul(c,.55));p.r(x-2,y-7,w+4,1,mul(c,.95));
    const rows=big?[h*.52]:h>80?[h*.8,h*.42]:[h*.62];
    for(const ry of rows)for(let i=x+10;i<x+w-22;i+=27){const wy=y-ry-6|0;if(o.door&&Math.abs(i+8-o.door)<24&&ry<h*.6&&!big)continue;if(wy-6<y-h-top[clamp(i-x+8,0,w-1)])continue;
      p.r(i-2,wy-3,20,3,mul(c,1.35));p.r(i-1,wy,18,22,'#3a2a24');p.r(i,wy,16,21,'#171115');const v=R();if(v<.3){p.line(i,wy+2,i+15,wy+17,'#7a5a42',3);p.line(i+15,wy+3,i,wy+16,'#6b4c36',3)}else if(v<.55){p.r(i,wy,7,14,'#8a5a56');p.r(i,wy,2,17,'#a06e68');p.r(i+4,wy,1,15,'#6d4442')}else if(v<.8){for(let k=0;k<7;k++)p.r(i+k,wy+20-k*2,1,k*2,'#5d7a86');p.r(i+12,wy,4,6,'#5d7a86');p.r(i+1,wy+18,1,2,'#a8c4cc')}else{p.r(i+7,wy,1,21,'#4a372e');p.r(i,wy+10,16,1,'#4a372e')}
      p.r(i-3,wy+21,22,3,mul(c,1.3));p.r(i-2,wy+24,20,1,mul(c,.5));if(R()<.5)for(let k=0;k<9;k++)p.r(i+2+k%5*3,wy+25+k%3*3,1,3+R()*8,mul(c,.7))}
    if(o.door){const d=o.door;p.r(d-15,y-50,30,50,mul(c,1.32));p.r(d-12,y-47,24,47,'#120e11');p.r(d-12,y-47,9,47,'#5a3b28');p.r(d-12,y-47,9,1,'#8a5f42');p.r(d-10,y-42,5,14,'#6e4a33');p.r(d-10,y-24,5,17,'#6e4a33');p.r(d-5,y-25,2,2,'#c9a23a');p.r(d-17,y-3,34,3,'#8b7f74');p.r(d-17,y-3,34,1,'#b5a99b')}
    if(o.sign){const tw=textW(o.sign,4),a=o.door-tw/2-9|0,b=y-h+10|0;p.r(a,b,tw+14,30,mul(o.sc,.6));p.r(a+2,b+2,tw+10,26,o.sc);p.r(a+2,b+2,tw+10,2,mul(o.sc,1.35));pixText(p.g,o.sign,a+9,b+6,mul(o.sc,.5),4);pixText(p.g,o.sign,a+8,b+5,'#f6ead0',4);for(let i=a+5;i<a+tw+10;i+=11)p.r(i,b+25,2,2,R()<.6?'#ffe9a0':'#6a5040');for(let i=0;i<o.sign.length*2;i++)p.r(a+4+R()*tw,b+4+R()*20,1+R()*4,1+R()*3,mul(o.sc,.72));
      p.r(o.door-40,y-56,80,4,'#5a4a40');for(let i=0;i<80;i+=8)p.r(o.door-40+i,y-52,8,9-(R()<.3?5:0),i%16?'#d8ccb0':o.sc)}
  },{tex:'stone',shadow:0});
  // rubble at the foot
  const p=pen(g);for(let i=0;i<w/9;i++){const a=x+R()*w,r=2+R()*5|0;if(o.door&&Math.abs(a-o.door)<22)continue;p.ball(a,y-r*.5,r+1,r,mix(c,'#7a6a60',R()),{n:3})}}
let soilC=null;
function buried(p,g){const R=mulberry(4242);
  for(let i=0;i<620;i++){const x=R()*WW,y=GROUND+34+R()*(WH-GROUND-44),big=R()<.12,r=big?5+R()*7:1.5+R()*3.2,dp=(y-GROUND)/900,c=dp<.14?'#8a5a3c':dp<.36?'#96604a':dp<.62?'#75565c':'#565478';p.ball(x,y,r*1.35,r,c,{n:4})}
  const root=(x,y,a,l,t)=>{for(let i=0;i<l;i++){p.r(x,y,Math.max(1,t),Math.max(1,t),'#3a2417');if(t>1.5&&i%2)p.r(x,y,1,1,'#7a5536');x+=Math.cos(a);y+=Math.sin(a);a+=(R()-.5)*.5;if(t>.9&&R()<.06)root(x,y,a+(R()<.5?.8:-.8),l*.55,t*.6)}};
  for(const x of[216,300,1404,1290,130])for(let k=0;k<5;k++)root(x+k*4-8,groundY(x)+3,.5+k*.55,64+R()*60,3.4-Math.abs(k-2)*.5);
  // ant city
  for(const[x,y]of[[186,306],[1346,318]]){let a=x,b=y;const rooms=[];for(let i=0;i<190;i++){p.r(a,b,4,4,'#33200f');p.r(a,b,4,1,'#5a3c22');a+=R()*6-3;b+=R()*1.7;if(i%30===22)rooms.push([a+(R()<.5?-14:14),b])}for(const[u,v]of rooms){p.oval(u,v,13,6,'#33200f');p.oval(u,v+3,11,2,'#55381f');for(let k=0;k<5;k++)p.r(u-8+R()*16,v+1,2,1,k%2?'#e8dcc0':'#120a06')}}
  // the sleeping fossil
  {const bx=1290,by=1010,b='#dccaa2',s='#9c8768',d='#5d4a4a';for(let i=0;i<30;i++){const x=bx+i*9,y=by+Math.sin(i/5)*17;p.ball(x,y,5.5,5,b,{n:3});p.r(x-1,y-8,3,4,s);if(i>4&&i<22){const h=44-Math.abs(i-12)*3.4;for(let k=0;k<h;k++){p.r(x+1-Math.sin(k/h*2.7)*11,y+6+k,3,1,k%9===8?s:b);p.r(x+4-Math.sin(k/h*2.7)*11,y+6+k,1,1,d)}}}
   p.ball(bx-26,by-3,25,15,b,{n:5});p.ball(bx-52,by,22,10,b,{n:4});p.oval(bx-24,by-7,6,5,'#33253a');p.oval(bx-24,by-5,3,2,'#1d1424');p.r(bx-66,by-4,4,3,'#33253a');p.line(bx-72,by+5,bx-12,by+7,'#33253a',2);for(let i=0;i<12;i++){p.r(bx-70+i*4,by+5,2,4,'#f3e9cd');p.r(bx-68+i*4,by+8,2,3,'#e0d2ae')}p.ball(bx-34,by+12,28,5,b,{n:4})
   for(let k=0;k<26;k++){p.r(bx+66+k*.7,by+38+k,4,1,b)}for(let k=0;k<3;k++)p.line(bx+84,by+64,bx+92+k*5,by+70-k*3,b,2)}
  for(const[x,y,r]of[[236,720,17],[1430,600,15],[120,900,13],[1236,930,12],[300,830,9],[1500,800,18]]){p.ball(x,y,r,r,'#b0926f',{n:4});for(let a=0;a<26;a+=.12){const q=r*(1-a/27);p.r(x+Math.cos(a)*q,y+Math.sin(a)*q,1,1,'#604a42')}for(let a=0;a<18;a++)p.line(x+Math.cos(a*.349)*(r-1),y+Math.sin(a*.349)*(r-1),x+Math.cos(a*.349)*(r-4),y+Math.sin(a*.349)*(r-4),'#7d6350')}
  // lost things
  obj(g,0,352,312,30,q=>{q.r(0,358,300,15,'#77756c');q.r(0,360,300,2,'#b0ada0');q.r(0,370,300,3,'#46443f');for(let x=36;x<300;x+=84){q.r(x,354,12,23,'#8d8a7e');for(const b of[357,372])q.r(x+4,b,3,2,'#3f3d3a')}q.r(292,351,16,27,'#6a675f');q.r(300,355,8,19,'#1d1a1a')},{tex:'rust',shadow:5});for(let i=0;i<13;i++)p.r(303+i%3,376+i*3,2,3,i%4?'#7fae6a':'#b5d89a');
  obj(g,1300,410,60,56,q=>{q.r(1306,428,44,32,'#5a4334');q.r(1310,432,28,23,'#2a3a3a');q.oval(1324,443,13,10,'#4f6d68');q.line(1314,449,1326,436,'#90b4ac',2);q.r(1342,433,5,5,'#c9a23a');q.r(1342,441,5,5,'#8a6f3a');for(let i=0;i<4;i++)q.r(1341,449+i*2,7,1,'#2a1d18');q.line(1324,428,1310,412,'#4a3b32',2);q.line(1330,428,1346,414,'#4a3b32',2);q.r(1309,459,4,5,'#3a2a20');q.r(1342,459,4,5,'#3a2a20')},{tex:'wood'});
  p.ball(196,560,19,19,'#332a2c',{n:3});p.ball(196,560,11,11,'#7a4634',{n:2});p.disc(196,560,5,'#2a1e20');for(let a=0;a<22;a++)p.r(196+Math.cos(a*.2856)*17,560+Math.sin(a*.2856)*17,2,2,'#1a1416');
  obj(g,1454,356,14,30,q=>{q.r(1456,366,10,18,'#4f8258');q.r(1459,357,4,10,'#4f8258');q.r(1458,356,6,3,'#c9b98a');q.r(1457,370,8,7,'#e8ddbf');q.r(1457,366,2,17,'#8fc49a')},{shadow:0});
  obj(g,60,470,50,40,q=>{q.ball(84,488,17,14,'#6d6a5c');q.r(74,474,20,3,'#8c8878');q.r(82,466,5,9,'#5a5648');q.r(78,484,12,8,'#d8cba8');q.r(83,486,2,4,'#a8322a')},{tex:'rust'}); // old milk can
  obj(g,1500,480,64,40,q=>{q.ball(1530,498,27,11,'#8d949a',{n:6});q.r(1551,488,7,20,'#6a7178');q.r(1500,494,8,8,'#a8322a');q.r(1526,486,3,24,'#6a7178')},{tex:'metal'}); // the one that never went off
  // crystals
  for(const[x,y,c1]of[[60,980,'#5fb0a8'],[96,1010,'#5fb0a8'],[1090,1120,'#b86a9a'],[1130,1142,'#b86a9a'],[1500,1120,'#c9a23a'],[960,1150,'#5fb0a8'],[1420,860,'#b86a9a'],[330,620,'#c9a23a']])for(let k=0;k<7;k++){const h=8+((k*7)%5)*4+((k*3)%4)*2,a=x+k*6-(k%2)*2,s=(k-3)*.35;for(let j=0;j<h;j++){const w=j<4?Math.ceil(j/1.4)+1:5;p.r(a-w/2+(h-j)*s*.5,y-h+j,Math.ceil(w/2),1,mul(c1,1.45));p.r(a+(h-j)*s*.5,y-h+j,Math.ceil(w/2),1,mul(c1,.8))}}
  // the cavern and its lake
  {const cx=560,cy=1046;for(let x=150;x<970;x++){const t=(x-cx)/410,e=1-t*t;if(e<=0)continue;const top=cy-Math.sqrt(e)*78-vnoise(x/18,5)*24-vnoise(x/5,8)*5+10,bot=cy+Math.sqrt(e)*62+vnoise(x/26,8)*14;
    for(let y=top|0;y<bot;y++){const k=(y-top)/(bot-top),n=vnoise(x/13,y/9);p.r(x,y,1,1,k<.07?'#5a5880':n>.62?'#272a4a':n<.36?'#17182f':'#1f2140')}p.r(x,top|0,1,2,'#77759c');p.r(x,bot|0,1,3,'#6a688c');
    const st=hash(x>>3,2);if(st>.62&&x%8<5){const w=x%8,h=(10+st*46)*(1-Math.abs(w-2)/2.6);if(h>0){p.r(x,top,1,h,w<2?'#7a789f':'#4b4970');if(w===2)p.r(x,top+h,1,2,'#9fe3dc')}}
    const wl=cy+27;if(bot>wl)for(let y=wl;y<bot;y++){const q=y-wl,n=vnoise(x/20,y/2.2);p.r(x,y,1,1,q<1?'#c6fff2':q<2?'#6fc6c4':q<5?'#3f97a0':n>.66?'#2f8090':n<.3?'#174a60':'#1f5f74')}}
   for(const[x,h]of[[300,26],[312,18],[340,30],[760,22],[784,32],[800,16],[430,14]])for(let j=0;j<h;j++){const w=j<5?j*.9+1:6;p.r(x-w/2,cy+27-h+j,Math.ceil(w/2),1,'#c9fff0');p.r(x,cy+27-h+j,Math.ceil(w/2),1,'#4fb7a8')}
   for(const[x,y,s]of[[246,cy+14,1],[262,cy+19,1.5],[884,cy+8,1.3],[870,cy+13,.8],[640,cy+27,1],[656,cy+27,1.4]]){p.r(x-1,y-10*s,3,10*s,'#d8c9a8');p.ball(x,y-10*s,8*s,5*s,'#e8784a',{n:3,if:(a,b)=>b<=y-10*s+1});p.r(x-3*s,y-12*s,2,2,'#ffe0b8');p.r(x+2*s,y-13*s,2,1,'#ffe0b8')}
   p.r(520,cy+18,1,9,'#6a5a4a');obj(g,470,cy+8,60,22,q=>{for(let i=0;i<48;i++){const u=Math.abs(i-24)/24;q.r(476+i,cy+18+u*u*-5,1,9-u*u*4,'#6d4a34')}q.r(478,cy+15,44,2,'#94684a')},{tex:'wood',shadow:0})}
}
function surface(g,p,phase){const gy=GROUND,grass=phase===3;
  ruinHouse(g,20,gy+6,128,112,{seed:5,c:'#8a5e4c'});ruinHouse(g,1040,gy+6,156,128,{seed:14,c:'#7a6b60'});ruinHouse(g,1392,gy+6,140,96,{seed:23,c:'#93694c'});
  deadTree(p,216,groundY(216)+3,104,'#2c1d18',3);deadTree(p,1282,groundY(1282)+3,118,'#2c1d18',7);deadTree(p,1566,groundY(1566)+3,84,'#2c1d18',9);deadTree(p,344,groundY(344)+3,58,'#33231c',4);
  wreckCar(g,934,gy+4,'#8a4030');
  // telegraph pole, wires, street things
  obj(g,888,gy-136,56,142,q=>{q.r(910,gy-132,6,138,'#4d372a');q.r(892,gy-122,42,4,'#4d372a');q.r(898,gy-108,30,3,'#4d372a');for(const x of[894,904,922,931])q.r(x,gy-127,3,5,'#8fb0a8');q.r(908,gy-60,10,12,'#8b8f8a');for(let i=0;i<5;i++)q.r(907+(i%2)*9,gy-30-i*14,4,2,'#8b8780')},{tex:'wood',shadow:0});
  const wire=(x0,y0,x1,y1,s)=>{for(let i=0;i<=120;i++){const t=i/120;p.r(lerp(x0,x1,t),lerp(y0,y1,t)+Math.sin(t*Math.PI)*s,2,1,'#1f1516')}};wire(895,gy-124,560,gy-70,26);wire(905,gy-124,540,gy-40,34);wire(932,gy-124,1060,gy-96,16);wire(932,gy-107,1052,gy-60,14);
  p.line(560,gy-70,548,gy+2,'#3c2a22',4);p.line(553,gy-64,572,gy-72,'#3c2a22',3);
  obj(g,724,gy-86,60,92,q=>{q.r(752,gy-40,4,46,'#5a5a54');q.r(730,gy-80,48,40,'#1c1512');q.r(732,gy-78,44,36,'#e0a92e');q.disc(754,gy-60,14,'#1c1512');for(let a=0;a<3;a++){const t=-Math.PI/2+a*2.094;for(let r=4;r<13;r++)for(let u=-.5;u<=.5;u+=.05)q.r(754+Math.cos(t+u)*r,gy-60+Math.sin(t+u)*r,1,1,'#e0a92e')}q.disc(754,gy-60,2,'#e0a92e');q.r(735,gy-75,1,1,'#8a6a1c');q.r(772,gy-75,1,1,'#8a6a1c');q.line(733,gy-48,744,gy-43,'#a87a20',2)},{tex:'rust',shadow:0});
  obj(g,640,gy-26,34,34,q=>{q.r(644,gy-16,24,18,'#7c4a3a');q.ball(656,gy-16,12,7,'#7c4a3a');q.r(644,gy-12,3,2,'#c23b2a');q.r(654,gy+2,4,5,'#5a4030');q.r(664,gy-14,3,8,'#3a2620')},{tex:'rust',shadow:0}); // mailbox
  // ground line: stubble, grass, litter
  for(let x=0;x<WW;x++){const y=groundY(x);if(Math.abs(x-LADDER)<44)continue;p.r(x,y,1,3,grass&&vnoise(x/7,4)>.42?'#6f8a4a':'#7f5d3e');const h=hash(x,9);if(h>.86)p.r(x,y-2-hash(x,3)*8,1,4+hash(x,3)*5,grass?(h>.95?'#a4c26a':'#6f9048'):'#6a4e33');if(h<.012)p.ball(x,y,4,3,'#7d6a5a',{n:2});if(grass&&h>.985){p.r(x-1,y-12,3,3,'#f0d060');p.r(x,y-9,1,8,'#7da052')}}
  // hatch collar
  obj(g,LADDER-44,gy-16,88,30,q=>{q.r(LADDER-38,gy-8,76,16,'#7a7269');q.r(LADDER-42,gy+6,84,6,'#58524b');for(const x of[-34,-20,18,32])q.r(LADDER+x,gy-4,3,3,'#3a3532')},{tex:'stone',shadow:0});
}
const hx3=(c,m,d,i)=>{const q=rgb(c);d[i]=Math.min(255,q[0]*m);d[i+1]=Math.min(255,q[1]*m);d[i+2]=Math.min(255,q[2]*m);d[i+3]=255};
function wall(g,k,r){const w=r.x1-r.x0,h=r.floor-r.top,im=g.createImageData(w,h),d=im.data;
  for(let y=0;y<h;y++)for(let x=0;x<w;x++){const X=x+r.x0,Y=y+r.top,low=y>h-46;let c,m=1;const n=vnoise(X/22,Y/16),n2=vnoise(X/4,Y/4);m*=.93+n*.14+(n2-.5)*.08;
    if(k==='bunk'){const row=Y/11|0,bx=X+(row%2)*11;c=low?'#648579':'#bda780';if(Y%11===0||bx%22===0)m*=.8;else if(Y%11===1)m*=1.07;if(low&&vnoise(X/6,Y/5+30)>.8)c='#a39478'}
    else if(k==='common'){if(low){c='#8d5635';if(X%13===0)m*=.55;else if(X%13===1)m*=1.16;m*=1+(vnoise(X/1.6,Y/14)-.5)*.3}else{c='#cda25c';const a=(X+Y)%20,b=(X-Y+4000)%20;if(a===0||b===0)c='#b88843';if((a===10&&b===10)||(a===9&&b===9)||(a===11&&b===11))c='#a8542f';if(vnoise(X/9,Y/30+9)>.83)c='#b7a184'}}
    else if(k==='radio'){c=low?'#626a4c':'#97926a';const px=X%44,py=Y%36;if(px===0||py===0)m*=.62;else if(px===1||py===1)m*=1.16;if((px===5||px===39)&&(py===5||py===31))m*=1.5;if((px===6||px===40)&&(py===6||py===32))m*=.6;if(vnoise(X/7,Y/26)>.8)c='#8a6242'}
    else if(k==='store'){c=low?'#80736a':'#998b7e';if(X%68===0||Y%52===0)m*=.7;if(X%34===17&&Y%26===13)m*=.45;m*=1+(HT[((Y&255)<<8)|(X&255)]-.5)*.1}
    else if(k==='power'){const row=Y/7|0,bx=X+(row%2)*8;const j=HT[((row&255)<<8)|((bx>>4)*5&255)];c=j>.82?'#7c4234':j<.2?'#b06c50':'#985643';if(Y%7===0||bx%16===0){c='#5e4238'}if(low)m*=.84}
    else if(k==='med'){const j=HT[((Y/11&255)<<8)|((X/11|0)*3&255)];c=low?'#7cada8':'#d9d8c8';if(X%11===0||Y%11===0)m*=.8;else if(X%11===1||Y%11===1)m*=1.06;if(j>.96)m*=.86;if(y===h-46||y===h-45)c='#4f7f7d'}
    else if(k==='garden'){c=low?'#7d9164':'#cdcaa8';if(Y%15===0)m*=.68;else if(Y%15===1)m*=1.1;m*=1+(vnoise(X/18,Y*.9)-.5)*.2;if(y>h-20&&vnoise(X/6,Y/6)>.5)c='#5c7a44'}
    else if(k==='shop'){c=low?'#7f736a':'#b48e5c';if(!low&&X%8===4&&Y%8===4)m*=.5;if(low&&X%60===0)m*=.7}
    // corners are darker, damp runs down from the ceiling
    m*=1-.32*Math.exp(-y/9)-.2*Math.exp(-(h-y)/8)-.24*Math.exp(-x/12)-.24*Math.exp(-(w-x)/12);
    const st=vnoise(X/8,77);if(st>.7&&y<h*(st-.55)*2.2)m*=.86;if(y===h-47||y===h-46)m*=.72;
    hx3(c,m,d,(y*w+x)*4)}
  g.putImageData(im,r.x0,r.top)}
function paintBunker(phase,opt){
  const c=mk(WW,WH),g=c.getContext('2d',{willReadFrequently:true}),p=pen(g);
  if(!soilC){const s=mk(WW,WH),sg0=s.getContext('2d',{willReadFrequently:true}),img=sg0.createImageData(WW,WH);soil(img,WW,WH,groundY);sg0.putImageData(img,0,0);buried(pen(sg0),sg0);soilC=s}
  g.drawImage(soilC,0,0);surface(g,p,phase);
  // shaft
  const gy=GROUND;p.r(LADDER-28,gy+2,56,142,'#655c53');for(let y=gy+2;y<gy+144;y++)for(const x of[-28,-27,-26,-25,-24,23,24,25,26,27])if(hash(x,y)>.6)p.r(LADDER+x,y,1,1,'#544b44');p.r(LADDER-22,gy,44,144,'#2a2321');for(let y=gy+12;y<424;y+=18){p.r(LADDER-28,y,6,2,'#463e39');p.r(LADDER+22,y,6,2,'#463e39')}for(let y=gy+4;y<424;y++){const n=vnoise(3,y/6);if(n>.6)p.r(LADDER-22,y,2+n*5,1,'#3a312d');if(n<.4)p.r(LADDER+14+n*10,y,8-n*10,1,'#1f1a19')}
  // concrete shell
  for(const[k,r]of Object.entries(ROOMS)){if(k==='dig')continue;obj(g,r.x0-12,r.top-12,r.x1-r.x0+24,r.floor-r.top+28,q=>{q.r(r.x0-12,r.top-12,r.x1-r.x0+24,r.floor-r.top+28,'#6b6158');for(let x=r.x0-6;x<r.x1+10;x+=26){q.r(x,r.top-9,2,2,'#3f3833');q.r(x,r.floor+10,2,2,'#3f3833')}for(let i=0;i<5;i++){const x=r.x0+hash(i,r.x0)*(r.x1-r.x0);q.line(x,r.top-12,x+7,r.top-3,'#49413b')}},{tex:'stone',shadow:0})}
  for(const[k,r]of Object.entries(ROOMS)){if(k==='dig')continue;wall(g,k,r);const w=r.x1-r.x0;
    for(let x=r.x0;x<r.x1;x++)for(let j=0;j<9;j++){const n=vnoise(x/4,j/2+r.x0);p.r(x,r.floor+j,1,1,j===0?'#b3a18c':(x-r.x0)%28===0?'#54483f':n>.6?'#8b7b6c':n<.35?'#6f6156':'#7d6e60')}
    p.r(r.x0,r.top,w,5,'#4c433c');p.r(r.x0,r.top+5,w,1,'#342c28');for(let x=r.x0+18;x<r.x1-10;x+=62){p.r(x,r.top,7,8,'#5d534a');p.r(x,r.top,1,8,'#7d7166')}}
  digRoom(g,p);
  for(const y of[[412,14],[532,56],[696,56]])p.r(LADDER-22,y[0],44,y[1],'#2a2321');
  // doorways between rooms
  for(const[a,y]of[[646,532],[974,532],[710,696],[950,696],[656,860],[936,860]]){obj(g,a-10,y-70,20,72,q=>{q.r(a-9,y-68,18,68,'#8b8074');q.r(a-6,y-64,12,64,'#241c1b')},{tex:'stone',shadow:0});p.r(a-6,y,12,9,'#7d6e60');p.r(a-6,y,12,1,'#b3a18c');p.r(a-5,y-62,2,60,'#35292a')}
  furnish(g,p);
  // ladders
  const lad=(a,b)=>obj(g,LADDER-14,a,28,b-a,q=>{q.r(LADDER-12,a,4,b-a,'#b98f4c');q.r(LADDER+8,a,4,b-a,'#a07c42');for(let y=a+6;y<b;y+=10){q.r(LADDER-10,y,20,3,'#cfa862')}},{tex:'metal',shadow:3});lad(gy+4,532);lad(536,696);lad(700,860);
  // hatch lid with its wheel
  obj(g,LADDER-30,gy-26,62,22,q=>{q.r(LADDER-27,gy-15,54,9,'#9a4430');q.r(LADDER-22,gy-18,44,4,'#b0523a');q.r(LADDER-2,gy-24,4,7,'#5a2920');q.r(LADDER-10,gy-25,20,3,'#6e3326');for(const x of[-23,-12,10,21])q.r(LADDER+x,gy-12,2,2,'#5a2920');q.r(LADDER+24,gy-13,6,6,'#6b6158')},{tex:'rust',shadow:0});
  if(phase===2)snowPass(g,WW,GROUND+20,6);
  const f=mk(WW,WH),fg=f.getContext('2d',{willReadFrequently:true}),sky=mk(WW,GROUND+16);skyPaint(sky.getContext('2d'),WW,GROUND+16,phase,opt);fg.drawImage(sky,0,0);fg.drawImage(c,0,0);return fg.getImageData(0,0,WW,WH)}
function digRoom(g,p){const r=ROOMS.dig,R=mulberry(9);
  for(let x=r.x0-8;x<r.x1+14;x++){const t=(x-r.x0)/(r.x1-r.x0),top=r.top+8+vnoise(x/16,3)*13+vnoise(x/5,9)*4+Math.max(0,t-.85)*160,bot=r.floor+vnoise(x/10,6)*3-1-Math.max(0,t-.92)*200;for(let y=top|0;y<bot;y++){const n=vnoise(x/14,y/8)*.6+vnoise(x/4,y/3)*.4;p.r(x,y,1,1,n>.62?'#6e4c46':n<.4?'#3c2a2e':'#533a3a')}p.r(x,top|0,1,2,'#2a1c20');p.r(x,bot|0,1,3,'#8a6354');if(hash(x,5)>.9)p.ball(x,bot-1,4,3,'#7a5a50',{n:2})}
  const beam=(x,y,w,h)=>obj(g,x,y,w,h,q=>{q.r(x,y,w,h,'#7d5836')},{tex:'wood'});for(const x of[960,1048,1136]){beam(x,r.top+16,9,96);beam(x+22-14,r.top+12,62,8);p.line(x+9,r.top+34,x+24,r.top+20,'#6b4a2c',4)}
  obj(g,964,r.floor-34,60,36,q=>{q.line(972,r.floor-18,1014,r.floor-24,'#7d5836',3);q.line(1002,r.floor-14,1008,r.floor-2,'#7d5836',3);for(let i=0;i<30;i++)q.r(974+i,r.floor-28+Math.max(0,4-i)*2,1,15-Math.abs(i-15)*.4,'#5d6b70');q.ball(988,r.floor-28,13,7,'#7a5244',{n:3});q.disc(976,r.floor-5,5,'#2a2222');q.disc(976,r.floor-5,2,'#8b8780')},{tex:'metal'});
  obj(g,1090,r.floor-62,54,64,q=>{q.line(1112,r.floor-2,1124,r.floor-50,'#8a6238',3);for(let i=-15;i<=15;i++)q.r(1125+i,r.floor-53+i*i*.045,1,4,'#8b9296');q.line(1098,r.floor-14,1106,r.floor-52,'#8a6238',3);q.r(1093,r.floor-16,10,14,'#7a8186');q.r(1095,r.floor-3,6,2,'#7a8186')},{tex:'wood'});
}
function furnish(g,p){
  // --- bunks ---
  let y=532;
  const bunk=(x,ca,cb)=>{obj(g,x-2,y-88,104,88,q=>{for(const a of[x,x+94]){q.r(a,y-86,5,86,'#6a6f70');q.r(a,y-86,2,86,'#93999a')}for(const k of[0,1]){const Y=y-22-k*42;q.r(x,Y,99,5,'#585d5f');q.r(x+5,Y-8,89,8,'#d8cdb4');for(let i=0;i<89;i+=7)q.r(x+5+i,Y-7,2,7,'#b4a98f')}for(let i=0;i<5;i++)q.r(x+80,y-18-i*13,14,2,'#7d8385');q.r(x+79,y-78,2,78,'#7d8385')},{tex:'metal'});
    for(const k of[0,1]){const Y=y-30-k*42,c=k?cb:ca;obj(g,x+4,Y-10,92,22,q=>{for(let i=0;i<66;i++){const u=Math.sin(i/7)*1.2;for(let j=0;j<15;j++){const s=((i/8|0)+(j/5|0))%3;q.r(x+28+i,Y-4+u+j,1,1,s===0?c:s===1?mul(c,1.22):mul(c,.78))}}q.r(x+28,Y-4,66,2,'#e9dfc8');q.ball(x+16,Y-2,11,5,'#efe7d3',{n:4})},{tex:'cloth',shadow:2})}};
  bunk(406,'#a8452f','#8f8138');bunk(534,'#3f6d7a','#8a5575');
  obj(g,508,y-72,24,74,q=>{for(const a of[508,520]){q.r(a,y-70,12,70,'#72877e');q.r(a+1,y-69,10,68,'#7f958b');for(let i=0;i<3;i++)q.r(a+3,y-62+i*4,6,1,'#46554f');q.r(a+8,y-38,2,6,'#d9c9a0')}q.r(511,y-30,5,5,'#d0503c');q.r(522,y-52,7,5,'#e8d9b8')},{tex:'metal'});
  obj(g,440,y-106,34,24,q=>{q.r(440,y-106,34,24,'#5d4431');q.r(443,y-103,28,18,'#8fb4c0');q.r(443,y-93,28,8,'#6a8a4a');q.ball(464,y-99,3,3,'#f4e2a0');for(let i=0;i<12;i++)q.r(446+i,y-93-Math.abs(6-i)*-1-6,1,6-Math.abs(6-i),'#5f7f9a')},{shadow:3});
  obj(g,566,y-108,24,30,q=>{q.r(566,y-108,24,30,'#e6d8b6');q.r(568,y-106,20,20,'#c9643f');q.ball(578,y-96,6,7,'#f0c79c');q.r(572,y-104,12,5,'#4a2f22');q.r(570,y-83,16,2,'#8a7a5c');q.r(572,y-80,12,1,'#8a7a5c')},{shadow:2});
  for(let i=0;i<7;i++){const X=486+i*12,Y=y-98+Math.sin(i/6*Math.PI)*6;p.r(X,Y,1,4,'#c9b98a');p.r(X-3,Y+4,8,9,'#efe6cf');p.r(X-2,Y+5,6,6,['#8a9a7a','#a87a5a','#7a8aa0','#b89a6a'][i%4])}for(let i=0;i<76;i++)p.r(484+i,y-98+Math.sin(i/75*Math.PI)*7,1,1,'#4a3a30');
  obj(g,470,y-13,30,14,q=>{q.r(471,y-11,28,11,'#8a5f3a');q.r(471,y-11,28,2,'#ac7e52');q.r(481,y-14,8,3,'#5a3c24');q.r(476,y-11,2,11,'#5a3c24');q.r(492,y-11,2,11,'#5a3c24')},{tex:'wood',shadow:2});
  for(const x of[602,612])obj(g,x,y-9,10,10,q=>{q.r(x,y-8,5,6,'#4a3226');q.r(x,y-3,9,3,'#4a3226')},{shadow:2});
  // --- common room ---
  obj(g,664,y-8,140,10,q=>{for(let i=0;i<132;i++){q.r(668+i,y-1,1,3,(i/6|0)%2?'#a8452f':'#d8b070')}},{shadow:0});
  obj(g,684,y-30,84,32,q=>{q.r(686,y-27,80,5,'#9a6a40');q.r(690,y-22,5,22,'#6f4a2c');q.r(757,y-22,5,22,'#6f4a2c');q.r(694,y-20,64,2,'#6f4a2c')},{tex:'wood'});
  const chair=(x,d)=>obj(g,x-3,y-36,26,38,q=>{const a=d>0?x:x+16;q.r(a,y-34,4,34,'#75502f');q.r(a,y-34,4,2,'#a87a4c');q.r(x,y-17,20,4,'#8d6440');q.r(x,y-14,3,14,'#6a4628');q.r(x+17,y-14,3,14,'#6a4628');q.r(a+(d>0?-0:-0),y-28,4,3,'#a87a4c')},{tex:'wood'});chair(666,1);chair(766,-1);
  obj(g,694,y-46,70,20,q=>{q.r(696,y-32,8,6,'#c9d0c4');q.r(704,y-31,2,3,'#c9d0c4');q.r(712,y-29,13,2,'#efe6cf');q.r(714,y-31,9,2,'#d8c9a4');for(let i=0;i<5;i++)q.r(730+i*4,y-29-(i%2),5,2,i%2?'#f4efe2':'#c23b2a');q.r(752,y-40,6,13,'#7f3f2e');q.r(753,y-43,4,3,'#7f3f2e');q.r(752,y-36,6,5,'#e8d9b8')},{shadow:2});
  obj(g,664,y-106,42,34,q=>{q.r(664,y-106,42,34,'#5d3f2a');q.r(666,y-104,38,30,'#b58a58');const N=[[668,-102,10,8,'#f0e6cc'],[680,-101,12,11,'#e8d07a'],[694,-103,8,9,'#cfe0d8'],[669,-91,12,13,'#f0e6cc'],[684,-88,9,11,'#e0b0a0'],[695,-91,7,12,'#f0e6cc']];for(const[a,b,w,h,c]of N){q.r(a,y+b,w,h,c);for(let i=2;i<h-1;i+=2)q.r(a+1,y+b+i,w-2-(i%4),1,'#8a7a5c');q.r(a+w/2,y+b,1,1,'#c23b2a')}},{tex:'wood',shadow:3});
  p.ball(738,y-92,13,13,'#4a3a32');p.ball(738,y-92,11,11,'#f1e6cc',{ks:[.8,.86,.92,.97,1,1.02]});for(let a=0;a<12;a++)p.r(738+Math.cos(a*.5236)*9-.5,y-92+Math.sin(a*.5236)*9-.5,a%3?1:2,a%3?1:2,'#3a2a22');
  obj(g,770,y-104,26,50,q=>{q.r(770,y-104,26,50,'#6f4a2c');for(const b of[-102,-86,-70]){q.r(772,y+b,22,14,'#3a261a');let X=772;const C=['#a8452f','#5e8a62','#d9b25a','#3f6d84','#8a5575','#c9b98a'];for(let i=0,B=-b;X<791;i++){const w=3+(i*7+B)%3,h=9+(i*5+B)%4,k=C[(i*5+(B>>4))%6];q.r(X,y+b+14-h,w,h,k);q.r(X,y+b+14-h,1,h,mul(k,1.3));if(i%2)q.r(X,y+b+14-h+2,w,1,'#f0e0b0');X+=w}}},{tex:'wood',shadow:3});
  obj(g,846,y-28,54,30,q=>{q.r(848,y-24,50,13,'#8f4a3a');q.r(846,y-20,7,18,'#a85a46');q.r(893,y-20,7,18,'#a85a46');q.r(853,y-12,40,8,'#a85a46');q.r(872,y-12,1,8,'#6d3428');q.r(849,y-3,4,3,'#3a261a');q.r(893,y-3,4,3,'#3a261a');q.r(856,y-22,12,9,'#d9b25a');q.r(858,y-20,8,5,'#b8862a')},{tex:'cloth'});
  obj(g,908,y-50,42,52,q=>{q.r(910,y-40,38,34,'#4c4745');q.r(908,y-44,42,5,'#6d6763');q.r(915,y-32,28,18,'#241f1f');q.r(917,y-30,24,14,'#6f2a18');q.r(912,y-6,6,6,'#363130');q.r(940,y-6,6,6,'#363130');q.r(945,y-26,3,5,'#c9c0ae');q.r(913,y-12,32,4,'#5c5653')},{tex:'metal'});
  obj(g,924,y-112,10,70,q=>{q.r(925,y-112,8,68,'#625b57');q.r(925,y-86,8,3,'#8c847e');q.r(925,y-62,8,3,'#8c847e')},{tex:'metal'});
  obj(g,911,y-60,24,18,q=>{q.r(912,y-57,20,12,'#8f9994');q.r(911,y-58,22,2,'#c5cec8');q.r(906,y-54,6,2,'#4a4e4c');q.r(919,y-60,5,2,'#4a4e4c')},{tex:'metal',shadow:2});
  for(const[a,b]of[[940,-96],[940,-76]]){obj(g,938,y+b,28,4,q=>q.r(938,y+b,28,3,'#8d6440'),{tex:'wood',shadow:3});for(let i=0;i<4;i++){const c=['#c2503a','#d9b25a','#5e8a62','#c9d0c4'][(i+(b&3))%4],h=8+i%3*2;obj(g,941+i*6,y+b-h,5,h,q=>{q.r(941+i*6,y+b-h,5,h,c);q.r(941+i*6,y+b-h,5,2,'#8b8780');q.r(942+i*6,y+b-h+4,3,3,'#f3e8cc')},{shadow:0})}}
  // --- watch post ---
  obj(g,1080,y-32,90,34,q=>{q.r(1080,y-30,90,5,'#7d7352');q.r(1083,y-25,5,25,'#544d38');q.r(1162,y-25,5,25,'#544d38');q.r(1126,y-25,34,20,'#6a6246');for(const b of[-23,-13]){q.r(1129,y+b,28,8,'#7d7352');q.r(1140,y+b+3,6,1,'#c9b98a')}},{tex:'metal'});
  obj(g,1088,y-62,62,33,q=>{q.r(1090,y-59,58,29,'#565c50');q.r(1090,y-59,58,3,'#7d8577');q.r(1094,y-53,24,16,'#101c15');for(const[a,b]of[[1126,-48],[1138,-48]]){q.disc(a,y+b,4,'#2b2f29');q.r(a,y+b-4,1,4,'#e8dcc0')}for(let i=0;i<6;i++)q.r(1123+i*4,y-39,2,4,'#23261f');q.r(1094,y-34,50,2,'#3a3f36');q.r(1152,y-44,4,14,'#3a3f36')},{tex:'metal'});
  p.line(1146,y-59,1168,y-110,'#a3aaa4');obj(g,1152,y-46,18,18,q=>{q.r(1158,y-34,3,5,'#2b2b31');q.ball(1159,y-39,5,6,'#5a5f66');q.r(1155,y-31,9,2,'#2b2b31')},{shadow:2});
  obj(g,1058,y-34,20,36,q=>{q.r(1060,y-18,17,4,'#8a4a3a');q.r(1066,y-14,4,12,'#4a4e50');q.r(1060,y-2,16,2,'#4a4e50');q.r(1060,y-34,3,17,'#8a4a3a')},{tex:'cloth'});
  obj(g,1000,y-108,66,46,q=>{q.r(1000,y-108,66,46,'#4a3526');q.r(1003,y-105,60,40,'#cdbf92');for(let i=0;i<60;i++){const a=y-86+Math.sin(i/9)*6+Math.sin(i/4)*2;q.r(1003+i,a,1,2,'#7d9aa8')}for(const[a,b]of[[1012,-98],[1030,-78],[1050,-96],[1020,-72]])q.ball(a,y+b,5,3,'#9aa878');q.line(1010,y-70,1032,y-90,'#b8432f');q.line(1032,y-90,1056,y-76,'#b8432f');for(const[a,b]of[[1010,-70],[1032,-90],[1056,-76]])q.r(a-1,y+b-1,4,4,'#c23b2a')},{tex:'cloth',shadow:3});
  obj(g,988,y-54,56,34,q=>{q.r(988,y-54,3,34,'#544d38');q.r(1040,y-54,3,34,'#544d38');for(const b of[-50,-38,-26]){q.r(992,y+b,16,5,'#6b4529');q.r(1005,y+b,14,3,'#4a3324');q.r(1016,y+b,22,2,'#33343a');q.r(1008,y+b+3,4,3,'#33343a')}},{tex:'metal',shadow:3});
  // --- storeroom shelving (stock is drawn live) ---
  y=696;for(const x of[440,526])obj(g,x,y-100,82,102,q=>{for(const a of[x,x+77]){q.r(a,y-100,4,100,'#5b5654');for(let i=0;i<14;i++)q.r(a+1,y-97+i*7,2,2,'#2c2928')}for(const b of[-26,-54,-82]){q.r(x,y+b,81,4,'#87807a');q.r(x,y+b+4,81,1,'#46413f')}q.line(x+4,y-100,x+76,y-60,'#4b4645')},{tex:'metal'});
  obj(g,612,y-104,34,26,q=>{q.r(612,y-104,34,26,'#4a3a2e');q.r(614,y-102,30,22,'#2f3a34');for(let i=0;i<4;i++)q.r(617,y-98+i*4,8+((i*7)%14),1,'#d8dccf')},{shadow:3});
  // --- machine room ---
  obj(g,836,y-64,86,66,q=>{q.r(840,y-48,66,42,'#b25c32');q.r(840,y-48,66,4,'#dc8650');q.r(846,y-60,40,14,'#8f4826');for(let i=0;i<6;i++){q.r(849+i*6,y-60,3,14,'#6a331c')}q.r(836,y-6,76,6,'#403230');q.r(846,y-38,24,20,'#7b3b20');for(let i=0;i<6;i++)q.r(848,y-36+i*3,20,1,'#33190f');q.r(876,y-40,24,18,'#33302f');q.disc(883,y-32,5,'#efe3c8');q.disc(894,y-32,4,'#efe3c8');q.r(840,y-14,66,2,'#7b3b20');for(const a of[842,858,874,890,902])q.r(a,y-12,2,2,'#f0b080')},{tex:'rust'});
  obj(g,900,y-50,44,52,q=>{q.disc(920,y-25,19,'#4c4643');q.disc(920,y-25,15,'#8a807a');q.disc(920,y-25,12,'#3a3432');for(let a=0;a<6;a++)q.line(920,y-25,920+Math.cos(a*1.047)*13,y-25+Math.sin(a*1.047)*13,'#8a807a',3);q.disc(920,y-25,4,'#b5aaa2');q.r(906,y-6,28,6,'#403230')},{tex:'metal'});
  obj(g,900,y-112,10,56,q=>{q.r(901,y-112,8,54,'#67605b');q.r(901,y-84,8,3,'#958c85')},{tex:'metal'});
  obj(g,722,y-108,54,54,q=>{q.r(724,y-106,50,50,'#637472');q.r(724,y-106,50,3,'#93a9a4');q.disc(749,y-81,21,'#8fa4a0');q.disc(749,y-81,18,'#161d1c');for(const[a,b]of[[727,-103],[769,-103],[727,-60],[769,-60]])q.r(a,y+b,2,2,'#2a3332')},{tex:'metal'});
  obj(g,774,y-100,130,16,q=>{q.r(774,y-96,128,9,'#7a8a86');q.r(774,y-96,128,2,'#aebfba');for(let x=790;x<900;x+=30){q.r(x,y-98,6,13,'#93a7a2')}},{tex:'metal'});
  obj(g,784,y-78,22,30,q=>{q.r(784,y-78,22,30,'#5b6a68');q.r(786,y-76,18,26,'#77898a');for(let i=0;i<4;i++){q.r(788,y-73+i*6,5,4,'#2c3434');q.r(796,y-73+i*6,5,4,'#2c3434');q.r(789,y-72+i*6,2,2,i%2?'#d0503c':'#c9d0c4')}},{tex:'metal',shadow:3});
  for(const[x,c]of[[724,'#a8322a'],[742,'#c08a2a']])obj(g,x,y-26,16,27,q=>{q.r(x,y-22,15,22,c);q.r(x+2,y-26,8,3,mul(c,.7));q.r(x+11,y-26,3,5,'#3a302c');q.line(x+2,y-19,x+12,y-4,mul(c,.7),2);q.line(x+12,y-19,x+2,y-4,mul(c,.7),2)},{tex:'metal'});
  // --- infirmary ---
  y=696;
  obj(g,962,y-104,54,42,q=>{q.r(962,y-104,54,42,'#ece6d4');q.r(964,y-102,24,38,'#fbf7ea');q.r(990,y-102,24,38,'#fbf7ea');q.r(972,y-88,8,3,'#c23b2a');q.r(974.5,y-91,3,9,'#c23b2a');q.r(998,y-88,8,3,'#c23b2a');q.r(1000.5,y-91,3,9,'#c23b2a');q.r(985,y-84,2,6,'#a39a86');q.r(991,y-84,2,6,'#a39a86')},{shadow:4});
  obj(g,962,y-38,58,40,q=>{q.r(962,y-32,56,6,'#dfe4dd');q.r(966,y-26,48,26,'#8fb0ab');q.r(989,y-26,1,26,'#5c7a76');q.r(984,y-16,3,5,'#e8efe8');q.r(992,y-16,3,5,'#e8efe8');q.r(976,y-34,26,3,'#b9c4be');q.r(988,y-46,3,13,'#a8b2b0');q.r(980,y-46,10,3,'#a8b2b0')},{tex:'metal'});
  obj(g,1028,y-106,28,40,q=>{q.r(1028,y-106,28,40,'#f6f1e2');const L='EFPTOZ';pixText(q.g,'E',1039,y-103,'#2a2422',2);pixText(q.g,'FP',1037,y-90,'#2a2422',1);for(let i=0;i<4;i++)q.r(1034+i*4,y-82,3,3,'#2a2422');for(let i=0;i<6;i++)q.r(1033+i*3,y-76,2,2,'#2a2422');for(let i=0;i<8;i++)q.r(1032+i*2.5,y-71,1,1,'#2a2422')},{shadow:2});
  obj(g,1062,y-110,46,92,q=>{q.r(1062,y-109,46,2,'#75868a');for(let i=0;i<22;i++)q.r(1063+i*2,y-107,2,80+(i%5)*2,i%4<2?'#9cc4bd':'#7fa9a3')},{tex:'cloth',shadow:3});
  obj(g,1094,y-40,92,42,q=>{q.r(1096,y-26,86,5,'#b8c2c0');q.r(1096,y-32,86,7,'#f2eee0');q.r(1122,y-34,60,10,'#a7cbc6');q.r(1122,y-34,60,2,'#fbf7ea');q.r(1178,y-38,4,38,'#8d9a99');q.r(1096,y-42,4,42,'#8d9a99');q.r(1098,y-12,82,2,'#8d9a99');q.disc(1099,y-2,2,'#2a2a2c');q.disc(1179,y-2,2,'#2a2a2c');q.ball(1109,y-35,9,4,'#fffaf0')},{tex:'cloth'});
  obj(g,1080,y-88,18,90,q=>{q.r(1088,y-86,2,86,'#a8b4b2');q.r(1082,y-86,14,2,'#a8b4b2');q.r(1082,y-2,14,2,'#7d8987');q.r(1079,y-83,8,16,'#dff0ec');q.r(1079,y-76,8,9,'#8fc6be')},{shadow:2});p.line(1083,y-67,1104,y-36,'#c9e4df');
  // --- garden: trays (plants are drawn live) ---
  y=860;for(const x of[394,522])obj(g,x,y-78,112,80,q=>{for(const a of[x,x+106]){q.r(a,y-78,4,78,'#7d5836')}for(const b of[-28,-66]){q.r(x-2,y+b,114,4,'#94693f');q.r(x+3,y+b-9,104,10,'#5f6e70');q.r(x+3,y+b-9,104,2,'#8a9c9e');q.r(x+5,y+b-8,100,3,'#4a2f20')}},{tex:'wood'});
  obj(g,630,y-34,20,36,q=>{q.ball(640,y-13,9,13,'#a08a5c',{n:3});q.r(635,y-29,10,5,'#8a744a');q.r(635,y-16,10,5,'#5e7a44')},{tex:'cloth'});
  obj(g,386,y-20,14,20,q=>{q.r(388,y-14,11,14,'#5e8a8f');q.line(398,y-10,404,y-16,'#5e8a8f',2);q.r(389,y-19,8,2,'#7fb0b4')},{shadow:1});
  p.line(394,y-104,640,y-104,'#8a6f4c',2);for(let i=0;i<9;i++)obj(g,506+i*3,y-104,4,16,q=>{q.r(506+i*3,y-100,3,9+i%3*2,i%2?'#8aa05a':'#a88a5a')},{shadow:1});
  // --- workshop ---
  obj(g,672,y-36,118,38,q=>{q.r(672,y-32,118,7,'#a27245');q.r(676,y-25,7,25,'#6f4a2c');q.r(780,y-25,7,25,'#6f4a2c');q.r(684,y-12,96,4,'#7d5533');q.r(700,y-24,26,9,'#7d5533');q.r(710,y-20,6,2,'#d9c9a0')},{tex:'wood'});
  obj(g,680,y-54,102,26,q=>{q.r(682,y-42,16,10,'#4a6a78');q.r(686,y-48,8,6,'#5f8494');q.r(680,y-38,20,3,'#33464f');q.r(710,y-40,10,8,'#8b8780');q.disc(715,y-41,5,'#b5afa6');q.r(732,y-36,14,4,'#c08a2a');q.r(750,y-44,3,12,'#c23b2a');q.r(756,y-42,3,10,'#d9b25a');q.r(762,y-38,14,6,'#6a5a4a');q.r(764,y-41,3,3,'#c9d0c4');q.r(770,y-40,3,2,'#c9d0c4')},{tex:'metal',shadow:2});
  const tool=(x,b,fn)=>obj(g,x,y+b,26,30,fn,{tex:'metal',shadow:3});
  tool(676,-104,q=>{q.r(680,y-102,4,22,'#8a5f3a');q.r(675,y-104,14,6,'#7d8488')});tool(698,-104,q=>{q.r(702,y-102,4,24,'#a7adb0');q.disc(704,y-101,5,'#a7adb0');q.disc(704,y-101,2,'#b48e5c');q.disc(704,y-78,4,'#a7adb0')});tool(718,-104,q=>{for(let i=0;i<20;i++)q.r(720+i,y-100+i*.4,1,9-i*.3,'#aab0b2');q.r(715,y-103,8,12,'#8a4a2c')});tool(748,-104,q=>{q.r(750,y-102,2,20,'#c23b2a');q.r(756,y-102,2,17,'#d9b25a');q.r(762,y-102,2,22,'#4a7a8a');for(const x of[750,756,762])q.r(x,y-84,2,8,'#a7adb0')});
  obj(g,846,y-84,80,86,q=>{q.r(846,y-84,4,84,'#5b5654');q.r(922,y-84,4,84,'#5b5654');for(const b of[-24,-52,-80])q.r(846,y+b,80,4,'#87807a')},{tex:'metal'});
  obj(g,850,y-82,74,80,q=>{q.ball(862,y-32,9,8,'#a8562e',{n:3});q.r(876,y-40,14,15,'#5a6b70');q.r(876,y-40,14,3,'#8a9ca0');q.disc(906,y-33,8,'#7a736c');q.disc(906,y-33,4,'#3a3432');q.r(852,y-64,20,11,'#8a5f3a');q.r(854,y-68,4,5,'#c9d0c4');q.r(862,y-67,3,4,'#b87f4c');q.line(880,y-54,900,y-66,'#b87f4c',3);q.r(904,y-66,15,13,'#c9a23a');q.r(904,y-62,15,3,'#8a6a1c');q.disc(864,y-10,9,'#2a2424');q.disc(864,y-10,5,'#6a625b');q.r(884,y-18,30,14,'#6d5a48');q.r(886,y-21,4,4,'#8b9490');q.r(896,y-23,6,6,'#b87f4c')},{tex:'rust',shadow:2});
}

// ---- light ----
function lightMaps(){const N=WW*WH,amb=new Uint8Array(N),lamp=new Uint8Array(N),emi=new Uint8Array(N),V=200;
  for(let y=0;y<WH;y++){const d=y-GROUND;amb.fill((d<0?1:.76-clamp(d/900,0,1)*.24)*V,y*WW,(y+1)*WW)}
  const up=(i,v)=>{v=Math.min(255,v*V);if(v>lamp[i])lamp[i]=v};
  for(const[k,r]of Object.entries(ROOMS))for(let y=r.top-54;y<r.floor+58;y++)for(let x=r.x0-54;x<r.x1+54;x++){const i=y*WW+x,ox=Math.max(r.x0-x,0,x-r.x1+1),oy=Math.max(r.top-y,0,y-r.floor-6),o=Math.hypot(ox,oy);if(o===0)amb[i]=(k==='dig'?.34+.34*clamp((x-r.x0-150)/110,0,1)+.3*clamp((r.top+26-y)/26,0,1):.2)*V;else if(o<54)up(i,Math.pow(1-o/54,1.4)*.42)}
  for(let y=GROUND;y<420;y++)for(let x=LADDER-22;x<LADDER+22;x++)amb[y*WW+x]=(.26+.42*(1-(y-GROUND)/140))*V;for(const[a,b]of[[532,584],[696,748]])for(let y=a+8;y<b;y++)for(let x=LADDER-22;x<LADDER+22;x++){amb[y*WW+x]=.26*V;lamp[y*WW+x]=30}
  for(const[lx,ly,k]of LAMPS){const r=ROOMS[k],R0=k==='dig'?150:190;for(let y=r.top;y<r.floor+9;y++)for(let x=r.x0;x<r.x1;x++){const d=Math.hypot(x-lx,(y-ly)*1.12),i=y*WW+x,cone=y>ly?1:.72+.28*Math.exp(-(ly-y)/8);const v=Math.pow(clamp(1-d/R0,0,1),.85)*(k==='dig'?.7:1.06)*cone;lamp[i]=Math.min(255,lamp[i]+v*V)}}
  for(let y=930;y<1140;y++)for(let x=140;x<990;x++){const d=Math.hypot((x-560)/1.9,y-1080);emi[y*WW+x]=clamp(1.1-d/190,0,.86)*V}
  const spot=(cx,cy,r,v)=>{for(let y=cy-r;y<cy+r;y++)for(let x=cx-r;x<cx+r;x++){if(x<0||y<0||x>=WW||y>=WH)continue;const d=Math.hypot(x-cx,y-cy),q=v*Math.pow(1-d/r,1.2)*V;if(d<r&&q>emi[y*WW+x])emi[y*WW+x]=q}};
  spot(1106,488,46,.95);spot(929,510,44,.95);for(const[x,y]of[[78,980],[114,1006],[1110,1116],[1150,1138],[1520,1116],[978,1146],[1440,852],[350,612]])spot(x,y,46,.78);spot(84,488,1,0);
  return{amb,lamp,emi}}
