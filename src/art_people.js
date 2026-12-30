// ===================== PEOPLE =====================
const SKIN=['#f1c9a2','#dda274','#c78a5c','#a5683f','#6f4429','#ecc498'],HAIRC=['#2a1c16','#5a3218','#a8622a','#d9b25a','#9a958e','#3a2030'];
// people from older saves and strangers get a look built from the old numbers
const JOBFIT={medic:['coat','#ece8dc','#3f8a94','#4a5560'],mech:['overalls','#3f6d84','#d9822e','#3f6d84'],scout:['field','#66743c','#d9a93a','#4b3d2e'],guard:['army','#3a414f','#8a3a30','#5a5240'],cook:['apron','#8a3f55','#efe5cf','#4b4450'],drifter:['hoodie','#7a6248','#584532','#40382f'],farmer:['flannel','#a85a34','#3a2a2a','#4a6284'],radio:['vest','#6a7a8a','#d9c79a','#4a4650'],heart:['sweater','#9a6a8a','#efe2c8','#4a4456'],fixer:['suit','#5a5a4a','#e8e2d2','#5a5a4a'],stranger:['field','#6a6a5c','#4b4b41','#3b3630'],raider:['raider','#5a2a26','#2a2022','#26211f']};
function lookOf(p){if(p.cid&&CAST[p.cid])return CAST[p.cid].look;if(p.look&&p.look.fit)return p.look;const l=p.look||{skin:0,hair:0,style:0},j=JOBFIT[p.job]||JOBFIT.drifter,k=(l.skin*7+l.hair*3+l.style)+(p.job||'');
  if(!lookOf.c)lookOf.c={};return lookOf.c[k]||(lookOf.c[k]={sk:[0,1,2,3,0][l.skin]??0,hr:HAIRC[l.hair]||HAIRC[0],hs:['short','long','bun','bald','curls'][l.style]||'short',fit:j[0],c1:j[1],c2:j[2],leg:j[3],age:l.hair===4?2:0,beard:l.style===3?'full':'',hat:p.job==='mech'?'cap':p.job==='guard'?'helmet':'',hc:p.job==='mech'?'#c23b2a':'#6a7348',acc:p.job==='medic'?'steth':'',key:'g'+k})}
let LKN=0;const lookKey=L=>L.key||(L.key='k'+(++LKN));
// one figure, about 52 px tall, feet at 0,0, facing right. g is already moved to the feet.
function figure(g,L,o){
  const f=o.f||0,pose=o.pose||'stand',sk=SKIN[L.sk],S1=mul(sk,.8),b=L.b===1?2:L.b===2?-1:0,old=L.age===2?1:0,R=(x,y,w,h,c)=>{g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),w,h)};
  const limb=(x0,y0,x1,y1,w,c)=>{const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1));g.fillStyle=c;for(let i=0;i<=n;i++)g.fillRect(Math.round(lerp(x0,x1,i/n)-w/2),Math.round(lerp(y0,y1,i/n)-1),w,2)};
  const c1=L.c1,c2=L.c2,leg=L.leg,d1=mul(c1,.76),h1=mul(c1,1.16),lg=mul(leg,.74),boot='#33251f',fit=L.fit,ph=f/8*Math.PI*2,walk=pose==='walk',br=(pose==='stand'||pose==='talk')&&(f>>2&1)?1:0;
  let hy=0;if(pose==='sit')hy=9;if(walk)hy=Math.abs(Math.sin(ph))>.7?0:-1;if(pose==='jump')hy=-1;
  const skirt=fit==='dress';
  const Lg=(sx,foot,lift,c,cb)=>{const kx=sx+foot*.45+(foot>0?2:1),ky=-9-lift*.5;limb(sx,-18+hy,kx,ky,5+(b>0?1:0),c);limb(kx,ky,sx+foot,-3-lift,5,c);R(sx+foot-3,-4-lift,6,4,cb);R(sx+foot+2,-2-lift,3,2,cb);R(sx+foot-3,-1-lift,8,1,'#1a1210')};
  if(pose==='sit'){limb(-2,-9,8,-9,6,lg);limb(8,-9,8,-3,5,lg);limb(-1,-10,10,-10,6,leg);limb(10,-9,10,-3,5,leg);R(7,-4,6,4,boot);R(12,-2,3,2,boot);R(4,-4,6,3,mul(boot,.8))}
  else if(pose==='jump'){limb(-2,-18,-6,-12,5,lg);limb(-6,-12,-9,-7,5,lg);R(-13,-8,6,4,boot);limb(2,-18,7,-13,5,leg);limb(7,-13,6,-7,5,leg);R(4,-7,7,4,boot)}
  else if(pose==='climb'){const u=f&1?4:0;limb(-3,-18,-4,-4-u,5,lg);R(-7,-5-u,6,4,boot);limb(3,-18,4,-4-(4-u),5,leg);R(1,-5-(4-u),6,4,boot)}
  else if(walk){const s=Math.sin(ph),c=Math.cos(ph);Lg(-1,-s*8,Math.max(0,-c)*3,lg,mul(boot,.8));Lg(1,s*8,Math.max(0,c)*3,leg,boot)}
  else{Lg(-3,-1,0,lg,mul(boot,.8));Lg(2,1,0,leg,boot)}
  if(o.pack){R(-15-b,-36+hy,9,19,'#7d5b38');R(-15-b,-36+hy,9,3,'#a47c50');R(-15-b,-27+hy,9,1,'#4c3722');R(-14-b,-24+hy,6,5,'#8f6a43');R(-14-b,-40+hy,8,4,'#6d7a8a');R(-14-b,-40+hy,8,1,'#93a1b0')}
  // back arm
  const ty=-35+hy+br,sleeve=fit==='overalls'||fit==='waistcoat'||fit==='vest'?c2:c1,sl=mul(sleeve,.7),arm=(x,y,hx,hh,c)=>{const ex=(x+hx)/2-(hx>x+5?0:1.5),ey=(y+hh)/2+1;limb(x,y,ex,ey,5,c);limb(ex,ey,hx,hh,5,c)};
  const sw=walk?Math.sin(ph)*7:0;
  if(pose==='climb')arm(-4,ty+4,-5,ty-8+(f&1?6:0),sl);else if(pose!=='aim'&&pose!=='work'&&pose!=='sit')arm(-3-b*.5,ty+4,-4+sw,ty+17,sl);
  // torso
  const tx=-7-b,tw=15+b*2,th=19;
  if(old&&!skirt)R(tx-1,ty+2,2,8,d1);
  for(let j=0;j<th;j++)for(let i=0;i<tw;i++){if((j===0&&(i<2||i>tw-3))||(j===1&&(i<1||i>tw-2)))continue;let c=i<3?d1:i>tw-4&&j<8?h1:c1;const X=tx+i,Y=ty+j;
    if(fit==='flannel'){c=(i%5===1||j%5===1)?c2:c;if(i%5===1&&j%5===1)c=mul(c2,.7)}
    else if(fit==='check'){c=((i>>1)+(j>>1))%2?c:mul(c1,.84)}
    else if(fit==='sweater'){c=(j%6)<2?c2:c}
    else if(fit==='dress'){const q=hash(i*3+1,j*5);c=q>.86?c2:q<.05?'#f4e08a':c}
    else if(fit==='army'){const q=vnoise(X/3,Y/2.5);c=q>.62?mul(c1,.7):q<.34?mul(c1,1.18):c}
    else if(fit==='vest'){c=(i<3||i>tw-4)?c2:((i+j)%6===0||(i-j+60)%6===0)?mul(c2,.95):c1}
    R(X,Y,1,1,c)}
  if(fit==='coat'){R(2,ty+1,5,16,c2);R(1,ty,1,20,mul(c1,.8));R(tx,ty+14,tw,9,c1);R(tx,ty+14,3,9,d1);R(2,ty+17,4,6,leg);R(-3,ty+13,4,1,'#b9b4a6')}
  if(fit==='magpie'){R(tx,ty+14,tw,12,c1);R(tx,ty+14,4,13,d1);R(3,ty,1,25,mul(c1,.6));R(tx-1,ty+24,tw+1,2,d1);R(3,ty-1,5,3,mul(c1,1.5));for(const[i,j,c]of[[2,4,c2],[6,3,'#dfe6ea'],[11,5,c2],[4,8,'#dfe6ea'],[12,9,'#b8542f'],[2,12,'#dfe6ea'],[7,12,c2],[11,14,'#dfe6ea'],[3,17,c2],[8,18,'#7ab0c0'],[12,19,c2],[5,21,'#dfe6ea']]){R(tx+i,ty+j,2,(i+j)%3?2:3,c);R(tx+i,ty+j,1,1,'#fff8dc')}}
  if(fit==='cardigan'){R(3,ty,4,14,c2);R(2,ty,1,19,d1);R(2,ty+5,1,1,'#f3e6c6');R(2,ty+10,1,1,'#f3e6c6');R(tx,ty+17,tw,3,d1)}
  if(fit==='overalls'){for(let j=0;j<8;j++)R(tx+1,ty+1+j,tw-2,1,j%4===3?mul(c2,.84):c2);R(tx+2,ty,3,9,c1);R(tw+tx-5,ty,3,9,c1);R(tx+1,ty+7,tw-2,13,c1);R(tx+1,ty+7,3,13,d1);R(1,ty+9,6,4,mul(c1,1.15));R(5,ty+7,1,1,'#f0d070');R(-4+0,ty+7,1,1,'#f0d070');R(2,ty+8,1,4,'#c9d0c4')}
  if(fit==='jumpsuit'){R(3,ty,1,19,d1);R(4,ty+4,4,3,'#e8dfc8');R(tx,ty+15,tw,2,'#3a2c24');R(4,ty+15,2,2,c2)}
  if(fit==='uniform'){R(3,ty,1,16,d1);R(4,ty+3,3,3,c2);R(tx+1,ty,3,2,c2);R(4,ty-1,3,8,'#20293c');R(tx,ty+15,tw,3,'#1f1a1c');R(4,ty+15,2,3,c2);R(-4,ty+17,2,4,c2)}
  if(fit==='army'){R(tx+1,ty+2,tw-1,11,c2);R(tx+1,ty+2,3,11,mul(c2,.76));for(const q of[1,6]){R(tx+5+q,ty+8,4,5,mul(c2,1.22));R(tx+5+q,ty+8,4,1,mul(c2,.7))}R(tx,ty+15,tw,2,'#b08a4a')}
  if(fit==='courier'){R(tx,ty+11,tw,2,'#e8e2cc');R(3,ty,1,19,d1);R(4,ty,3,2,c2);R(tx,ty+17,tw,2,c2)}
  if(fit==='hoodie'){R(tx-1,ty-2,8,5,c1);R(tx-1,ty-2,8,1,h1);R(3,ty+2,1,5,'#efe6d0');R(5,ty+2,1,4,'#efe6d0');R(0,ty+11,7,5,c2);R(tx,ty+17,tw,2,c2)}
  if(fit==='leather'){R(3,ty,4,15,c2);R(1,ty,2,17,mul(c1,1.35));R(tx,ty+16,tw,2,d1);R(-3,ty+8,3,1,'#c9c0ae')}
  if(fit==='field'){R(3,ty,1,19,d1);R(4,ty+5,4,4,h1);R(4,ty+5,4,1,d1);R(tx,ty,tw,3,c2);R(tx,ty+3,5,2,mul(c2,.8));R(tx,ty+15,tw,2,'#3f2f22')}
  if(fit==='apron'){R(-2,ty+2,9+b,21,c2);R(-2,ty+2,1,21,mul(c2,.78));R(-1,ty,1,3,c2);R(6,ty,1,3,c2);R(1,ty+11,5,4,mul(c2,.88));R(tx,ty+11,6,1,c2)}
  if(fit==='waistcoat'){R(tx,ty,tw,19,c2);R(tx+2,ty+3,tw-3,15,c1);R(tx+2,ty+3,3,15,d1);R(3,ty+1,4,5,c2);R(3,ty+7,1,9,mul(c1,1.5));R(4,ty,3,2,'#201a1e')}
  if(fit==='suit'||fit==='check'){R(3,ty,5,9,'#efe8d6');R(5,ty+1,2,9,L.tie||'#a8372c');R(2,ty,1,18,d1);R(-1,ty+4,3,1,'#efe8d6');R(4,ty+12,1,1,'#e8d9a8')}
  if(fit==='vest'){R(3,ty,4,3,c2)}
  if(fit==='raider'){R(tx,ty,tw,4,'#3a3436');for(let i=0;i<4;i++)R(tx+1+i*4,ty-2,1,2,'#b9b4aa');R(3,ty+4,1,15,d1);limb(tx+2,ty+2,7,ty+15,2,'#8a7a5a');R(tx,ty+15,tw,2,'#1c1616')}
  if(skirt){for(let j=0;j<(pose==='sit'?7:15);j++){const w=tw+Math.floor(j*.55);for(let i=0;i<w;i++){const q=hash(i*3+1,j*5+90);R(tx-j*.25+i,ty+17+j,1,1,q>.86?c2:q<.05?'#f4e08a':i<4?d1:c1)}}R(tx,ty+16,tw,2,c2);R(tx,ty,5,13,'#d8b8a8');R(tw+tx-3,ty,3,13,'#d8b8a8')}
  if(L.acc==='steth'){R(1,ty,1,7,'#2c343c');R(6,ty,1,6,'#2c343c');R(2,ty+7,3,1,'#2c343c');R(3,ty+8,2,3,'#c9d4d8')}
  if(L.acc==='strap'){limb(tx+2,ty+1,7,ty+16,2,'#33343c');R(tx-3,ty+12,7,8,'#33343c');R(tx-3,ty+12,7,1,'#5a5c68')}
  if(L.acc==='badge')R(4,ty+3,3,3,'#f0c95a');
  if(L.acc==='rifle'&&pose!=='aim'){limb(-9-b,ty-9,-4,ty+17,2,'#5a3a24');limb(-10-b,ty-14,-8-b,ty-6,1,'#3a3a40')}
  // front arm
  const hand=(x,y)=>{R(x-2,y-1,4,4,sk);R(x-2,y+2,4,1,S1)};const sF=fit==='dress'?'#e6c6b6':sleeve;
  if(pose==='aim'){limb(1,ty+5,8,ty+7,5,sF);limb(8,ty+7,14,ty+4,5,sF);R(3,ty+2,17,3,'#4a3324');R(12,ty+1,18,2,'#2b2b31');R(12,ty+1,18,1,'#6b6c76');R(1,ty+3,4,5,'#5d4029');hand(15,ty+4)}
  else if(pose==='work'){const u=[0,-2,-4,-2][f&3];arm(0,ty+5,12,ty+9+u,sF);hand(13,ty+8+u)}
  else if(pose==='talk'){const u=f&2?-3:0;arm(1,ty+5,9,ty+8+u,sF);hand(10,ty+7+u)}
  else if(pose==='sit'){arm(1,ty+5,10,ty+14,sF);hand(11,ty+13)}
  else if(pose==='climb'){arm(4,ty+4,5,ty-8+(f&1?0:6),sF);hand(5,ty-10+(f&1?0:6))}
  else if(o.carry){arm(1,ty+5,8,ty+13,sF);hand(9,ty+12)}
  else{arm(1+b*.4,ty+5,2-sw+(walk?0:1),ty+18,sF);hand(2-sw+(walk?0:1),ty+19)}
  // head
  const hx=(old?1:0)+(walk?1:0),Y=ty-16,H=(x,y,w,h,c)=>R(x+hx,Y+y,w,h,c),hr=L.hr,hd=mul(hr,.72),hh=mul(hr,1.25),hs=o.mask&&L.hs!=='long'?L.hs:L.hs;
  const under=()=>{if(hs==='long'){H(-9,2,7,19,hd);H(-8,2,4,18,hr);H(-7,5,1,12,hh)}if(hs==='braid'){for(let i=0;i<5;i++){H(-10+(i>>1),8+i*4,4,4,i%2?hd:hr)}H(-8,28,3,2,'#c23b2a')}if(hs==='ponytail'){H(-11,2,4,5,hd);H(-13,4,4,12,hr);H(-12,14,3,5,hd)}if(hs==='locs'){for(let i=0;i<4;i++)H(-10+i*2,3+i%2*2,2,16-i*2,i%2?hd:hr);H(-9,0,4,4,hr)}if(hs==='bob')H(-8,1,6,13,hd);if(L.hat==='helmet'||L.hat==='x');};
  under();
  H(-3,13,6,5,S1);H(-6,1,12,13,sk);H(-5,0,10,1,sk);H(-5,14,10,1,sk);H(-6,1,2,12,mul(sk,.88));H(-5,13,9,1,S1);H(3,2,2,3,mul(sk,1.08));H(6,7,2,3,sk);H(6,9,2,1,S1); // nose
  H(-4,7,3,4,mul(sk,.86));H(-3,8,1,2,S1); // ear
  if(o.sleep)H(2,7,3,1,'#2a1c18');else{H(2,6,3,3,'#f7f0e2');H(3,6,2,3,'#2a1b18');H(1,4,4,1,L.age===2?mul(hr,.9):hd)}
  H(3,11,3,1,o.sad?'#7a3c34':'#9a4c40');if(L.age===2){H(0,10,1,2,S1);H(2,2,3,1,S1)}if(L.freck){H(1,9,1,1,'#c4704a');H(4,9,1,1,'#c4704a')}if(L.scar)H(4,3,1,5,'#e8b8a0');
  if(L.beard==='mustache'){H(2,10,5,2,hd);H(2,10,4,1,hr)}if(L.beard==='full'){H(-3,9,3,5,hd);H(-2,11,8,5,hr);H(2,10,5,2,hr);H(3,12,3,1,'#6a3028');H(-1,15,6,1,hd)}if(L.beard==='goatee'){H(2,12,4,3,hr)}if(L.beard==='stubble'){for(let i=0;i<10;i++)H(-2+i%7,11+i%3,1,1,mix(sk,hr,.45))}
  const top=()=>{H(-6,-2,11,3,hr);H(-7,0,4,7,hr);H(-5,-3,8,1,hh);H(-7,3,2,5,hd)};
  switch(hs){
    case'short':top();H(1,0,5,2,hr);H(-2,-3,5,1,hh);break;case'buzz':H(-6,-1,11,2,hr);H(-6,0,3,6,hr);H(-4,-1,6,1,hh);break;
    case'bun':case'tightbun':top();H(2,0,4,1,hr);H(-10,-3,5,5,hr);H(-11,-2,1,3,hr);H(-9,-3,2,1,hh);H(-10,2,5,1,hd);break;
    case'long':top();H(1,0,5,3,hr);H(-7,2,4,9,hr);break;case'ponytail':top();H(1,-1,5,3,hr);H(-9,1,3,3,'#c23b2a');break;case'bob':top();H(0,-1,6,4,hr);H(-7,1,4,11,hr);if(L.streak)H(-4,0,2,9,L.streak);break;
    case'braid':top();H(0,0,6,2,hr);break;case'locs':H(-6,-3,11,4,hr);for(let i=0;i<5;i++)H(-6+i*2,-3+i%2,1,5,hh);H(-7,0,4,6,hd);H(-6,1,11,1,'#d9572a');break;
    case'curls':for(const[a,q,z]of[[-7,-1,5],[-3,-4,5],[1,-3,5],[-8,3,4],[-8,7,3],[4,-1,3]]){H(a,q,z,z,hr);H(a,q,z-2,1,hh);H(a+z-1,q+z-1,1,1,hd)}break;
    case'messy':top();for(const[a,q]of[[-8,-3],[-4,-6],[0,-5],[4,-3],[-9,2]])H(a,q,3,4,hr);H(-3,-6,1,3,hh);H(1,0,5,3,hr);H(4,2,2,2,hr);break;case'undercut':H(-5,-4,11,5,hr);H(-3,-5,8,1,hh);H(3,-3,4,3,hr);H(-6,1,3,6,mix(sk,hr,.5));break;
    case'slick':H(-6,-3,11,4,hr);H(-5,-4,9,1,hh);H(3,-4,4,3,hr);H(-7,0,4,7,hd);break;case'comb':H(-6,-1,4,8,hr);H(-5,-2,10,2,hr);H(-3,-2,7,1,hh);break;case'balding':H(-7,2,4,7,hr);H(-7,2,1,5,hh);H(-3,0,3,1,mix(sk,hr,.35));break;case'bald':break}
  const hc=L.hc||'#8c4a3a',hcd=mul(hc,.72),hch=mul(hc,1.2);
  if(!o.sleep)switch(L.hat){
    case'cap':H(-7,-4,12,6,hc);H(-5,-5,8,1,hch);H(4,1,7,2,hcd);H(-7,1,12,1,hcd);H(1,-3,3,3,'#f0e6d0');break;case'flat':H(-8,-3,14,4,hc);H(-6,-4,10,1,hch);H(3,0,6,2,hcd);break;case'helmet':H(-8,-4,14,6,hc);H(-6,-5,10,1,hch);H(-8,2,16,1,hcd);break;
    case'ranger':H(-11,0,23,2,hc);H(-11,1,23,1,hcd);H(-6,-6,12,6,hc);H(-4,-7,8,1,hch);H(-6,-2,12,2,'#5a2f22');break;case'fedora':H(-9,0,19,2,hc);H(-9,1,19,1,hcd);H(-6,-5,12,5,hc);H(-3,-6,6,1,hch);H(-6,-2,12,2,'#8a2f40');break;
    case'straw':H(-13,0,27,2,hc);H(-13,1,27,1,hcd);H(-6,-6,12,6,hc);for(let i=0;i<6;i++)H(-6+i*2,-6,1,6,hch);H(-6,-2,12,2,'#c25a5a');break;case'paper':H(-7,-6,13,6,hc);H(-7,-1,13,1,hcd);H(-6,-7,9,1,'#fffdf4');H(-1,-5,3,2,'#c23b2a')}
  if(L.gl){const gc=L.gl==='square'?'#3a3030':L.gl==='big'?'#20202a':'#8a6a3a';H(0,5,6,1,gc);H(0,9,6,1,gc);H(0,5,1,5,gc);H(5,5,1,5,gc);H(-4,6,4,1,gc);H(3,6,1,1,'#fff')}
  if(L.acc==='phones'){H(-5,-3,3,8,'#2c2c32');H(-5,5,5,6,'#3a3a42');H(-4,6,3,4,'#b8503a');H(-4,-4,7,2,'#2c2c32')}
  if(fit==='raider'){H(-8,-4,14,5,'#2a2022');H(-9,0,5,14,'#2a2022');H(-7,-5,9,1,'#4a3a3c');H(-1,8,9,7,'#8a2a24');H(-1,8,9,1,'#b84438');H(2,5,4,2,'#f0e0b0');H(4,5,1,2,'#1c1212')}
  if(o.mask){H(-2,3,9,11,'#33393a');H(-2,3,9,1,'#4f595a');H(1,5,6,4,'#e2b83e');H(2,5,2,2,'#fff0b0');H(4,10,7,5,'#6a726e');H(9,10,2,5,'#454c4a');H(5,11,1,3,'#454c4a');H(-6,6,5,2,'#22282a')}
  if(o.hurt&&!o.mask){H(-6,1,12,3,'#efe6d2');H(1,1,2,2,'#c23b2a')}if(o.sick&&!o.mask){H(5,3,1,2,'#9fe0e8');H(1,9,3,1,'#d06a50')}
}
// cached, outlined and lit sprites
const SPR=new Map();let sprV=-1;const SC=mk(96,96),SX=SC.getContext('2d',{willReadFrequently:true}),SR=mk(96,96),SRX=SR.getContext('2d',{willReadFrequently:true});
function bakeSprite(ctx,W,H,l){const im=ctx.getImageData(0,0,W,H),d=im.data,out=new ImageData(W,H),o=out.data,t=TINT,q=Math.round(l*LV)/LV,m=[0,1,2].map(c=>t.shadow[c]+(t.lit[c]-t.shadow[c])*q),al=i=>d[i*4+3]>100;
  for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=y*W+x,i=k*4;let r,g,b;if(al(k)){let s=1;if(!al(k-W))s*=1.14;if(!al(k-1))s*=1.06;if(!al(k+1))s*=.84;if(!al(k+W))s*=.86;r=d[i]*s;g=d[i+1]*s;b=d[i+2]*s}else if(al(k-1)||al(k+1)||al(k-W)||al(k+W)){r=30;g=17;b=20}else continue;
    const gr=r*.3+g*.55+b*.15;o[i]=(gr+(r-gr)*t.sat)*m[0];o[i+1]=(gr+(g-gr)*t.sat)*m[1];o[i+2]=(gr+(b-gr)*t.sat)*m[2];o[i+3]=255}
  const c=mk(W,H);c.getContext('2d').putImageData(out,0,0);return c}
function drawPerson(g,x,y,L,o={}){if(sprV!==TINT.v){SPR.clear();sprV=TINT.v}const pose=o.pose||'stand',f=(o.f||0)&7,l=o.l??.95,key=lookKey(L)+pose+f+(o.dir<0?'-':'+')+(o.mask?1:0)+(o.pack?1:0)+(o.sick?1:0)+(o.hurt?1:0)+(o.carry?1:0)+l;
  let c=SPR.get(key);if(!c){SX.setTransform(1,0,0,1,0,0);SX.clearRect(0,0,96,96);if(pose==='lie'){SX.setTransform(1,0,0,1,48,84);figure(SX,L,{...o,pose:'stand',f:0,sleep:1});SRX.setTransform(1,0,0,1,0,0);SRX.clearRect(0,0,96,96);SRX.setTransform(0,-1,1,0,0,96);SRX.drawImage(SC,0,0);SRX.setTransform(1,0,0,1,0,0);c=bakeSprite(SRX,96,96,l)}
    else{SX.setTransform(o.dir<0?-1:1,0,0,1,48,84);figure(SX,L,{...o,pose,f});SX.setTransform(1,0,0,1,0,0);c=bakeSprite(SX,96,96,l)}SPR.set(key,c)}
  if(pose==='lie')g.drawImage(c,Math.round(x)-58,Math.round(y)-58);else g.drawImage(c,Math.round(x)-48,Math.round(y)-84)}
function dogFig(g,o){const c=o.c||'#7a5433',k=mul(c,.68),h=mul(c,1.2),f=o.f||0,R=(x,y,w,hh,q)=>{g.fillStyle=q;g.fillRect(Math.round(x),Math.round(y),w,hh)};
  if(o.pose==='lie'){R(-17,-9,31,9,c);R(-15,-11,24,3,c);R(-12,-11,18,1,h);R(-17,-2,31,2,k);R(8,-14,12,10,c);R(8,-15,5,8,k);R(18,-9,5,4,mul(c,.85));R(21,-9,2,2,'#1c1412');R(14,-10,3,1,'#1c1412');R(-23,-5,8,4,c);R(10,-3,12,3,h);return}
  const w=o.pose==='run'?Math.sin(f/8*Math.PI*2)*5:0;const leg=(x,s,q)=>{R(x+s*.4,-9,4,5,q);R(x+s,-5,4,5,q);R(x+s,-1,5,1,'#2a1d16')};leg(-11,-w,k);leg(7,w,k);leg(-14,w,c);leg(4,-w,c);
  R(-15,-19,26,11,c);R(-13,-20,21,1,h);R(-15,-10,26,2,k);R(6,-24,6,12,c);R(8,-29,12,11,c);R(9,-30,9,1,h);R(8,-31,4,8,k);R(18,-24,7,5,mul(c,.88));R(23,-25,3,3,'#1c1412');R(15,-26,2,2,o.mad?'#ffd24a':'#1c1412');R(-20,-25,3,8,c);R(-18,-20,4,4,c);if(o.red)R(6,-20,7,2,'#c23b2a');if(o.mad){R(18,-19,7,2,'#7a2a22');for(let i=0;i<3;i++)R(19+i*2,-19,1,1,'#f6ecd4')}}
function drawDog(g,x,y,o={}){if(sprV!==TINT.v){SPR.clear();sprV=TINT.v}const f=(o.f||0)&7,key='dog'+(o.c||'')+(o.pose||'')+f+(o.dir<0?'-':'+')+(o.mad?1:0)+(o.red?1:0);let c=SPR.get(key);if(!c){SX.setTransform(1,0,0,1,0,0);SX.clearRect(0,0,96,96);SX.setTransform(o.dir<0?-1:1,0,0,1,48,84);dogFig(SX,{...o,f});SX.setTransform(1,0,0,1,0,0);c=bakeSprite(SX,96,96,.95);SPR.set(key,c)}g.drawImage(c,Math.round(x)-48,Math.round(y)-84)}

// ---- portraits: 64 x 64 painted faces ----
const PC=new Map();
function drawPortrait(cv,p,info={}){const L=lookOf(p),k=lookKey(L)+(info.dead?'d':'')+(info.pale?'p':'')+(info.sick?'s':'')+(info.hurt?'h':'')+(info.mood||'')+(info.bg||'');cv.width=64;cv.height=64;let im=PC.get(k);if(!im){im=paintFace(L,info);PC.set(k,im)}cv.getContext('2d').putImageData(im,0,0)}
function paintFace(L,info){const W=64,im=new ImageData(W,W),d=im.data;
  const px=(x,y,c)=>{x|=0;y|=0;if(x<0||y<0||x>63||y>63)return;const q=rgb(c),i=(y*W+x)*4;d[i]=q[0];d[i+1]=q[1];d[i+2]=q[2];d[i+3]=255},R=(x,y,w,h,c)=>{for(let j=0;j<h;j++)for(let i=0;i<w;i++)px(x+i,y+j,c)};
  const KS=[.46,.6,.74,.87,1,1.12,1.24],sh=(c,l,x,y)=>mul(c,KS[clamp(Math.floor(l*6+BAYER[(y&3)*4+(x&3)]),0,6)]);
  const area=(x0,y0,x1,y1,t,f)=>{for(let y=y0;y<=y1;y++)for(let x=x0;x<=x1;x++)if(t(x,y)){const c=f(x,y);c&&px(x,y,c)}};
  const ln=(x0,y0,x1,y1,c,t=1)=>{const n=Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1);for(let i=0;i<=n;i++)R(Math.round(lerp(x0,x1,i/n)),Math.round(lerp(y0,y1,i/n)),t,t,c)};
  const sk=SKIN[L.sk],hr=L.hr,wide=L.b===1?1.5:L.b===2?-1:0,CX=32,CY=30,old=L.age===2;
  // room behind
  area(0,0,63,63,()=>1,(x,y)=>sh('#6a4630',.52-y/170-Math.abs(x-20)/150+(vnoise(x/6,y/6)-.5)*.1,x,y));
  const inE=(x,y,cx,cy,rx,ry)=>((x-cx)/rx)**2+((y-cy)/ry)**2<=1,str=(x,y)=>{const n=vnoise(x*.9,y*.22+x*.1);return .5+(n-.5)*.75-(x-26)/90-(y-14)/130};
  const hair=(t,b)=>area(0,0,63,63,t,(x,y)=>sh(hr,str(x,y)*(b?.62:1),x,y)),hs=L.hs;
  // hair behind the head
  if(hs==='long')hair((x,y)=>inE(x,y,32,28,20,22)||(y>26&&y<56&&Math.abs(x-32)<19-(y>50?(y-50):0)),1);if(hs==='bob')hair((x,y)=>y<46&&inE(x,y,32,29,19,20),1);if(hs==='curls')hair((x,y)=>{const a=Math.atan2(y-26,x-32);return Math.hypot(x-32,(y-25)*1.02)<20+Math.sin(a*9)*1.8&&y<46},1);
  if(hs==='bun')area(20,0,44,14,(x,y)=>inE(x,y,32,7,7.5,6),(x,y)=>sh(hr,.62-(x-32)/22-(y-7)/18+(vnoise(x/1.5,y/3)-.5)*.3,x,y));if(hs==='tightbun')hair((x,y)=>inE(x,y,45,11,7,6),0);if(hs==='ponytail')hair((x,y)=>inE(x,y,50,24,6,13)||inE(x,y,52,38,4,10),1);if(hs==='braid')hair((x,y)=>y>30&&y<62&&Math.abs(x-(48+Math.sin(y/2)*.8))<3.4+(y%6<2?-1:.6),0);if(hs==='locs')hair((x,y)=>y>12&&y<50&&Math.abs(x-32)<20&&((x*1.0|0)%4!==0)&&(Math.abs(x-32)>11),1);if(hs==='messy')hair((x,y)=>Math.hypot(x-32,y-26)<19+hash(x>>2,y>>2)*4&&y<40,1);
  // shoulders and clothes
  const c1=L.c1,c2=L.c2,fit=L.fit,sw=25+wide*2,shY=x=>50+Math.pow(Math.abs(x-32)/sw,2.6)*9,cloth=(x,y)=>.62-(x-32)/75-(y-50)/60+(vnoise(x/5,y/3)-.5)*.16;
  const pat=(x,y)=>{if(fit==='flannel')return(x%9<2||y%7<2)?c2:c1;if(fit==='check')return((x>>2)+(y>>2))%2?c1:mul(c1,.82);if(fit==='sweater')return y%6<3?c2:c1;if(fit==='dress')return hash(x>>1,y>>1)>.85?c2:c1;if(fit==='army')return vnoise(x/4,y/4)>.58?mul(c1,.7):vnoise(x/4,y/4)<.34?mul(c1,1.15):c1;if(fit==='waistcoat')return Math.abs(x-32)<17&&y>54?c1:c2;if(fit==='vest')return Math.abs(x-32)<18?(((x+y)%8<1||(x-y+64)%8<1)?c2:c1):c2;if(fit==='overalls')return Math.abs(Math.abs(x-32)-13)<3.5||y>60?c1:c2;return c1};
  area(0,46,63,63,(x,y)=>Math.abs(x-32)<=sw+2&&y>=shY(x),(x,y)=>sh(pat(x,y),cloth(x,y),x,y));
  // neck
  area(24,42,40,54,(x,y)=>Math.abs(x-32)<(L.b===1?8:L.b===2?6:7)-(y>50?(y-50)*-.6:0),(x,y)=>sh(sk,.42-(x-32)/40-(y<48?.16:0),x,y));
  const V=(w,h,c)=>area(20,48,44,48+h,(x,y)=>Math.abs(x-32)<w*(1-(y-48)/h),(x,y)=>sh(c,cloth(x,y),x,y));
  if(fit==='coat'){V(9,14,c2);V(6,7,sk);ln(23,49,31,63,mul(c1,.7));ln(41,49,33,63,mul(c1,.7))}if(fit==='magpie'){V(7,9,'#5a2f34');V(4,5,sk);area(10,46,54,56,(x,y)=>Math.abs(Math.abs(x-32)-(9+(y-46)*.5))<3.2,(x,y)=>sh(mul(c1,1.5),.5-(x-32)/60,x,y));for(const[x,y,c,w,q]of[[14,55,c2,3,3],[19,59,'#dfe6ea',2,4],[11,60,'#b8542f',3,2],[24,61,c2,2,2],[45,55,'#dfe6ea',2,5],[50,58,c2,3,3],[41,60,'#7ab0c0',3,2],[54,61,'#dfe6ea',2,2],[17,52,'#dfe6ea',2,2]]){R(x,y,w,q,c);px(x,y,'#ffffff')}}if(fit==='cardigan'){V(8,12,c2);V(5,5,sk);ln(24,49,32,62,mul(c1,.66));ln(40,49,32,62,mul(c1,.66))}
  if(fit==='suit'||fit==='check'){V(8,15,'#f0e9d8');area(29,51,35,63,(x,y)=>Math.abs(x-32)<(y<54?2.4:1.4+(y-54)*.2),(x,y)=>sh(L.tie,.6-(x-32)/9,x,y));ln(24,49,31,63,mul(c1,.6),2);ln(39,49,32,63,mul(c1,.6),2)}
  if(fit==='waistcoat'){V(7,8,c2);R(27,51,4,4,'#241c22');R(33,51,4,4,'#241c22');R(31,52,2,2,'#4a3a44')}if(fit==='leather'){V(8,14,c2);V(5,5,sk);ln(23,49,30,63,mul(c1,1.5),2);ln(40,49,33,63,mul(c1,1.5),2)}if(fit==='hoodie'){area(14,45,50,54,(x,y)=>inE(x,y,32,49,17,6)&&!inE(x,y,32,46,10,6),(x,y)=>sh(c1,.5-(x-32)/50,x,y));ln(28,53,27,62,'#efe6d0');ln(36,53,37,60,'#efe6d0')}
  if(fit==='courier'){ln(32,50,32,63,mul(c1,.6));R(10,58,14,2,'#ece6d0');R(40,58,14,2,'#ece6d0');area(22,46,42,51,(x,y)=>inE(x,y,32,49,10,3)&&!inE(x,y,32,46,7,4),()=>c2)}if(fit==='uniform'){V(6,6,'#d8dce0');R(30,52,4,11,'#20293c');R(9,51,9,3,c2);R(46,51,9,3,c2);R(41,56,5,5,'#f0c95a');R(42,57,3,3,'#b8862a')}if(fit==='field'){area(16,45,48,54,(x,y)=>inE(x,y,32,49,16,5)&&!inE(x,y,32,45,8,5),(x,y)=>sh(c2,.6-(x-32)/40+(vnoise(x/2,y/2)-.5)*.3,x,y));R(41,57,8,5,mul(c1,1.12));R(41,57,8,1,mul(c1,.7))}
  if(fit==='apron'){V(6,6,sk);area(20,50,44,63,(x,y)=>y>56||Math.abs(Math.abs(x-32)-9)<1.6,(x,y)=>sh(c2,cloth(x,y)+.06,x,y))}if(fit==='jumpsuit'){V(5,5,'#e8e2d2');ln(32,53,32,63,mul(c1,.6));R(38,57,9,4,'#efe6d0');R(40,59,5,1,'#8a3a30')}if(fit==='army'){V(6,6,'#4a4030');area(12,54,52,63,(x,y)=>Math.abs(x-32)<17,(x,y)=>sh(c2,cloth(x,y),x,y));R(20,58,8,5,mul(c2,1.25));R(37,58,8,5,mul(c2,1.25))}if(fit==='flannel'){V(6,7,'#e8e0ce');ln(25,48,31,55,c1,2);ln(38,48,33,55,c1,2)}if(fit==='sweater'){area(22,46,42,52,(x,y)=>inE(x,y,32,49,10,4)&&!inE(x,y,32,46,7,4),(x,y)=>sh(c1,.6,x,y))}if(fit==='vest'){V(8,9,c2);ln(25,48,31,54,mul(c2,1.15),2);ln(38,48,33,54,mul(c2,1.15),2)}if(fit==='dress'){V(8,8,sk);area(6,50,58,63,(x,y)=>Math.abs(x-32)>14&&y>=shY(x),(x,y)=>sh('#d8b8a8',cloth(x,y),x,y));for(let i=0;i<9;i++)R(26+i*1.5,55-Math.abs(i-4)*.9,1,1,'#fff6e4')}if(fit==='overalls'){R(17,57,4,4,'#f0d070');R(43,57,4,4,'#f0d070')}
  if(L.acc==='steth'){ln(22,49,25,60,'#27303a',2);ln(41,49,38,58,'#27303a',2);R(24,59,5,4,'#c9d4d8');R(25,60,2,2,'#8b989e')}if(L.acc==='strap')ln(14,50,42,63,'#33343c',3);
  // ears, face
  for(const s of[-1,1])area(12,24,52,40,(x,y)=>inE(x,y,32+s*(14.5+wide*.5),32,3,4.6),(x,y)=>sh(sk,s<0?.5:.3,x,y));
  const jaw=L.b===1?10.5:L.b===2?7.5:9,fw=y=>y<30?(14+wide*.5)*Math.pow(Math.max(0,1-((30-y)/17.5)**2.2),.5):y<40?14+wide*.5-(y-30)*.18:lerp(12.2+wide*.5,jaw*.55,Math.pow((y-40)/8,1.5));
  area(16,12,48,48,(x,y)=>Math.abs(x-31.5)<fw(y),(x,y)=>{const u=(x-31.5)/(fw(y)+.01);let l=.66-u*.24-Math.max(0,Math.abs(u)-.7)*.55-(y>42?.1+(y-42)*.02:0)+(y<22?.05:0);if(y>33&&y<39&&Math.abs(Math.abs(x-31.5)-8)<3.4)l+=L.age===0?.05:-.02;if(y>=27&&y<=32&&Math.abs(Math.abs(x-31.5)-6)<4.5)l-=.1;return sh(sk,l,x,y)});
  const cheek=mix(sk,'#d0503c',L.sk>2?.16:.24);for(const s of[-1,1])area(18,33,46,39,(x,y)=>inE(x,y,31.5+s*8,36,3.4,2.2)&&(x+y)%2===0,()=>cheek);
  const dk=mul(sk,.62),md=mul(sk,.78);
  // eyes
  const sad=info.mood==='bad',gd=info.mood==='good',ey=30;for(const s of[-1,1]){const ex=s<0?23:36;if(info.dead){ln(ex,ey+1,ex+4,ey+1,'#241714');ln(ex+1,ey+2,ex+3,ey+2,md)}else{R(ex,ey,5,3,'#f8f2e4');R(ex,ey+2,5,1,'#d9cdbd');R(ex+(s<0?2:1),ey,3,3,L.sk===4||L.sk===3?'#3a2218':['#4a6a78','#4a3322','#3a2a1c','','','#2a1c18'][L.sk]||'#4a3322');R(ex+(s<0?3:2),ey,1,2,'#120c0c');px(ex+(s<0?2:1),ey,'#ffffff');R(ex-1,ey-1,7,1,'#2a1a16');px(s<0?ex-1:ex+5,ey,'#2a1a16');if(L.sk===5)R(ex,ey-2,5,1,md);R(ex,ey+3,5,1,md)}
    if(old||L.tired||info.pale){R(ex,ey+4,5,1,mul(sk,.72));px(ex+(s<0?-1:5),ey+4,md)}
    const by=ey-5+(L.age===2?1:0),bc=old&&hs!=='balding'?mul(hr,.8):mul(hr,.7),th=['mustache','full','goatee','stubble'].includes(L.beard)||L.b===1?2:1;for(let i=0;i<7;i++){const q=s<0?i:6-i;R(ex-1+i,by+(sad?(q<3?1:q>5?0:0)-(q>4?1:0)+(q<2?1:0):q<2?1:0)+(gd&&q>1&&q<5?-1:0),1,th,bc)}}
  // nose and mouth
  ln(33,27,34,35,mul(sk,.86));R(30,36,5,1,md);R(29,37,2,1,dk);R(34,37,2,1,dk);R(31,35,2,2,mul(sk,1.12));px(35,35,md);px(35,36,dk);
  const lip=mix(sk,'#a03a34',L.sk>2?.42:.55),my=42;if(sad){R(28,my,7,1,'#5a2822');px(27,my+1,'#5a2822');px(35,my+1,'#5a2822');R(29,my+1,5,1,lip)}else if(gd){R(28,my,7,1,'#5a2822');px(27,my-1,'#5a2822');px(35,my-1,'#5a2822');R(29,my+1,5,1,lip);R(30,my+2,3,1,mul(lip,1.12))}else{R(27,my,8,1,'#5a2822');R(28,my+1,6,1,lip);R(28,my-1,6,1,mul(lip,.86))}R(30,my+4,4,1,md);
  if(L.age>=1){ln(24,37,26,41,md);ln(39,37,37,41,md)}if(old){R(25,19,14,1,md);R(27,22,10,1,md);ln(20,33,18,35,md);ln(43,33,45,35,md);ln(23,41,22,45,md);ln(40,41,41,45,md)}if(L.freck)for(const[x,y]of[[22,35],[24,37],[26,35],[37,36],[39,35],[41,37],[30,33],[33,34]])px(x,y,'#c4704a');if(L.scar){ln(40,24,43,37,mix(sk,'#f6d8cc',.6));ln(41,24,44,37,md)}
  // beards
  const beardA=(t)=>area(16,34,48,52,(x,y)=>Math.abs(x-31.5)<fw(y)+(y>44?1.5:.5)&&t(x,y),(x,y)=>sh(hr,.55+(vnoise(x*1.1,y*.4)-.5)*.8-(x-28)/70,x,y));
  if(L.beard==='full')area(16,33,48,54,(x,y)=>{const w=y<46?fw(Math.min(y,44))+1.5:12-(y-46)*1.1;return Math.abs(x-31.5)<w&&(y>45||Math.abs(x-31.5)>10-(y-34)*.35||(y>38&&y<41&&Math.abs(x-31.5)<7))&&!(y>=41&&y<=43&&Math.abs(x-31)<4)},(x,y)=>sh(hr,.55+(vnoise(x*1.1,y*.35)-.5)*.8-(x-28)/70,x,y));
  if(L.beard==='mustache')area(22,38,42,42,(x,y)=>Math.abs(x-31.5)<8-Math.max(0,y-40)*1.2&&(y>38||Math.abs(x-31.5)<5)&&!(y===41&&Math.abs(x-31.5)<2),(x,y)=>sh(hr,.6+(vnoise(x*1.3,y*.5)-.5)*.7,x,y));if(L.beard==='goatee')beardA((x,y)=>(y>43&&Math.abs(x-31.5)<5)||(y>38&&y<41&&Math.abs(x-31.5)<6)||(y>=40&&y<=44&&Math.abs(Math.abs(x-31.5)-5.5)<1));if(L.beard==='stubble')area(16,36,48,48,(x,y)=>Math.abs(x-31.5)<fw(y)&&(y>43||Math.abs(x-31.5)>8||(y>38&&y<41))&&(x*3+y*5)%4<2,()=>mix(sk,hr,.34));
  // hair in front
  const cap=(low,t)=>hair((x,y)=>inE(x,y,31.5,28,17+wide*.5,19)&&y<28&&(!inE(x,y,31.5,34,14.5+wide*.5,low)||Math.abs(x-31.5)>13.4+wide*.4)&&(!t||t(x,y)));
  switch(hs){case'short':cap(15,(x,y)=>y<25+(Math.abs(x-31.5)>13?6:0));hair((x,y)=>y>12&&y<21-(x-22)*.18&&x>21&&x<43);break;case'buzz':area(12,8,50,30,(x,y)=>inE(x,y,31.5,27,15.5+wide*.5,16.5)&&(!inE(x,y,31.5,33,13,15)),(x,y)=>(x+y)%2?mix(sk,hr,.82):hr);break;
    case'bun':cap(17);hair((x,y)=>y<22&&y>10&&Math.abs(x-31.5)<15&&y<14+Math.abs(x-31.5)*.42+3);break;case'tightbun':cap(19);hair((x,y)=>y<17&&inE(x,y,31.5,24,15,14));break;case'long':cap(15);hair((x,y)=>y>10&&y<32&&x>16&&x<48&&(y<13+Math.abs(x-27)*.75+4)&&inE(x,y,31.5,28,17,19)&&y<30);hair((x,y)=>y>26&&y<52&&(Math.abs(x-15)<3.2||Math.abs(x-48.5)<3.2));break;
    case'ponytail':cap(17);hair((x,y)=>y<20&&y>9&&Math.abs(x-31.5)<15&&y<13+Math.abs(x-36)*.35+4);R(46,16,4,5,'#c23b2a');break;case'bob':cap(14);hair((x,y)=>y>9&&y<25&&Math.abs(x-31.5)<16&&y<24-(x%5===0?1:0));hair((x,y)=>y>22&&y<44&&(Math.abs(x-15.5)<3.4||Math.abs(x-48)<3.4));if(L.streak)area(18,10,26,40,(x,y)=>Math.abs(x-(24-y*.2))<1.8&&(y<25||x<18.5),(x,y)=>sh(L.streak,.7-(y-10)/60,x,y));break;
    case'braid':cap(16);hair((x,y)=>y<22&&y>10&&y<13+Math.abs(x-28)*.5+3&&Math.abs(x-31.5)<15);break;case'locs':cap(16);hair((x,y)=>y<21&&y>4&&inE(x,y,31.5,20,17,16)&&x%4!==0);area(14,17,50,20,(x,y)=>Math.abs(x-31.5)<15.5-(y===17?1:0),(x,y)=>sh('#d9572a',.65-(x-31)/60,x,y));break;case'curls':cap(15);for(const[x,y,q]of[[18,16,5],[24,11,5],[31,9,5],[38,10,5],[45,15,5],[15,23,4],[48,23,4],[27,15,4],[36,15,4]])area(0,0,63,40,(a,b)=>Math.hypot(a-x,b-y)<q,(a,b)=>sh(hr,.62-(a-x)/q*.3-(b-y)/q*.34,a,b));break;
    case'messy':cap(14);hair((x,y)=>y>6&&y<25&&x>17&&x<46&&y<22-hash(x>>1,3)*7+Math.abs(x-30)*.12&&y>9-hash(x>>1,8)*5);break;case'undercut':area(14,14,50,32,(x,y)=>inE(x,y,31.5,28,15.5,18)&&!inE(x,y,31.5,33,13.4,17),(x,y)=>(x+y)%2?mix(sk,hr,.55):mix(sk,hr,.35));hair((x,y)=>y>6&&y<19&&x>19&&x<45&&y<18-(x-19)*.2+(hash(x>>1,4)*3)&&y>8-(x-20)*.12);break;case'slick':cap(18);hair((x,y)=>y>8&&y<18&&Math.abs(x-31.5)<14&&y<12+Math.abs(x-31.5)*.25+3);for(let i=0;i<4;i++)ln(22+i*5,11,24+i*5,17,mul(hr,1.4));break;case'comb':cap(19,(x,y)=>Math.abs(x-31.5)>11);hair((x,y)=>y>10&&y<17&&Math.abs(x-31)<13&&(y+x*.2|0)%2===0&&y<16-(x-20)*.1);break;case'balding':cap(20,(x,y)=>Math.abs(x-31.5)>11.5&&y>18);area(24,13,40,20,(x,y)=>inE(x,y,28,16,5,2.4),(x,y)=>sh(sk,.95,x,y));break}
  // hats and glasses
  const hc=L.hc,brim=(y,w,h,c)=>area(0,y,63,y+h,(x,yy)=>Math.abs(x-31.5)<w-(yy===y?2:0),(x,yy)=>sh(c,.66-(yy-y)/h*.35-(x-31)/110,x,yy)),dome=(cy,rx,ry,y1,c,n)=>area(0,0,63,y1,(x,y)=>inE(x,y,31.5,cy,rx,ry),(x,y)=>sh(c,.7-(x-31)/60-(y-cy)/70+(n?(vnoise(x*n,y*n)-.5)*.4:0),x,y));
  switch(L.hat){case'cap':dome(19,16,15,18,hc);area(12,17,52,22,(x,y)=>inE(x,y,31.5,18,18,4.5),(x,y)=>sh(hc,.42-(x-31)/90,x,y));area(26,8,37,16,(x,y)=>inE(x,y,31.5,12,5,4),()=>'#f0e6d0');R(30,10,4,4,'#c23b2a');break;case'flat':dome(17,18,9,18,hc,.5);brim(17,16,4,mul(hc,.75));break;case'helmet':dome(20,18,17,20,hc);brim(19,20,3,mul(hc,.8));break;case'ranger':dome(15,13,13,16,hc);area(20,12,44,16,()=>1,(x,y)=>sh('#5a2f22',.5-(x-31)/80,x,y));brim(16,28,5,hc);break;case'fedora':dome(14,14,12,15,hc);area(18,11,45,15,()=>1,(x,y)=>sh('#8a2f40',.55-(x-31)/80,x,y));brim(15,23,5,hc);break;case'straw':dome(14,14,12,15,hc,1.2);area(18,11,45,14,()=>1,(x,y)=>sh('#c25a5a',.6-(x-31)/80,x,y));area(0,14,63,20,(x,y)=>Math.abs(x-31.5)<31-(y-14)*.4,(x,y)=>sh((x+y)%3?hc:mul(hc,.86),.66-(y-14)/16-(x-31)/130,x,y));break;case'paper':area(16,3,47,17,(x,y)=>Math.abs(x-31.5)<13+(y-3)*.18,(x,y)=>sh(hc,.72-(x-31)/70,x,y));R(17,13,29,1,'#c9c0ac');area(27,5,36,11,(x,y)=>inE(x,y,31.5,8,4,3),()=>'#c23b2a');break}
  if(L.gl){const gc=L.gl==='square'?'#3a2e2e':L.gl==='big'?'#1f1f2a':'#a07a3a',w=L.gl==='big'?10:9,h=L.gl==='big'?9:7;for(const s of[-1,1]){const x=s<0?31-w-1:33,y=27;ln(x+1,y,x+w-1,y,gc);ln(x+1,y+h,x+w-1,y+h,gc);ln(x,y+1,x,y+h-1,gc);ln(x+w,y+1,x+w,y+h-1,gc);ln(x+2,y+h-2,x+4,y+1,mix(sk,'#ffffff',.55))}R(31,29,3,1,gc);R(17,29,3,1,gc);R(44,29,3,1,gc)}
  if(L.acc==='phones'){for(let a=0;a<30;a++){const t=Math.PI+a/29*Math.PI;R(31.5+Math.cos(t)*18.5,25+Math.sin(t)*18,2,2,'#26262e')}for(const x of[11,47])area(x,25,x+6,38,(a,b)=>inE(a,b,x+3,31.5,3.5,6.5),(a,b)=>sh('#b8503a',.6-(a-x)/16,a,b))}
  if(fit==='raider'){area(8,2,56,60,(x,y)=>inE(x,y,32,26,22,24)&&!inE(x,y,32,32,13,15),(x,y)=>sh('#33262a',.6-(x-31)/60,x,y));area(18,35,46,54,(x,y)=>Math.abs(x-31.5)<14-(y>46?(y-46)*.8:0),(x,y)=>sh('#8a2a24',.65-(x-31)/50+(vnoise(x/3,y/2)-.5)*.3,x,y))}
  if(info.hurt){area(15,15,49,22,(x,y)=>Math.abs(x-31.5)<15.5&&y>15+(x-31)*.06&&y<21+(x-31)*.06,(x,y)=>sh('#efe6d2',.75-(x-31)/70-((y%3)===0?.12:0),x,y));area(38,16,43,20,(x,y)=>inE(x,y,40.5,18.5,2.4,2),()=>'#c23b2a')}
  if(info.sick){R(45,24,2,3,'#9fe0e8');R(19,26,1,2,'#9fe0e8');for(const s of[-1,1])area(18,33,46,39,(x,y)=>inE(x,y,31.5+s*8,36,4,2.4),(x,y)=>(x+y)%2?'#d9604a':null)}
  if(info.dead||info.pale)for(let i=0;i<W*W;i++){const q=i*4,m=d[q]*.35+d[q+1]*.45+d[q+2]*.2;if(info.dead){d[q]=m*.6+16;d[q+1]=m*.63+18;d[q+2]=m*.68+24}else{d[q]=lerp(d[q],m*.95,.5);d[q+1]=lerp(d[q+1],m*1.1,.5);d[q+2]=lerp(d[q+2],m*.88,.5)}}
  return im}
