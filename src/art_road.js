// ===================== THE STREET ABOVE (supply runs). Game units are half a pixel-art pixel pair: SW x SH units, drawn at 2x =====================
const SW=1080,SH=320,SG=200,K2=2;
const PROPS={
  crate:(g,x,y)=>obj(g,x-18,y-30,36,31,p=>{p.r(x-17,y-28,34,28,'#94643c');for(let j=0;j<4;j++)p.r(x-17,y-28+j*7,34,1,'#5f3d24');p.r(x-17,y-28,4,28,'#a97a4c');p.r(x+13,y-28,4,28,'#a97a4c');p.line(x-13,y-25,x+13,y-3,'#a97a4c',3);p.r(x-6,y-18,12,6,'#d8c9a4')},{tex:'wood',shadow:0}),
  bin:(g,x,y)=>obj(g,x-22,y-38,44,39,p=>{p.r(x-19,y-31,38,29,'#52704d');p.r(x-21,y-34,42,5,'#7a9a70');p.line(x-20,y-35,x+18,y-38,'#66875f',3);for(let i=0;i<5;i++)p.r(x-15+i*7,y-28,2,24,'#3c5638');p.r(x-19,y-3,6,3,'#241c1a');p.r(x+13,y-3,6,3,'#241c1a');p.r(x-6,y-20,12,7,'#d8c9a4');p.r(x+6,y-37,9,4,'#c9bfa8')},{tex:'rust',shadow:0}),
  cart:(g,x,y)=>obj(g,x-18,y-32,38,33,p=>{for(let i=0;i<7;i++)p.line(x-14+i*4,y-24,x-11+i*3.4,y-9,'#a3adb0');for(const j of[-24,-19,-14,-9])p.line(x-14,y+j,x+13,y+j,'#8b979b');p.line(x+13,y-24,x+18,y-31,'#c23b2a',2);p.line(x-10,y-8,x+10,y-5,'#8b979b',2);p.disc(x-8,y-2,2,'#2a2424');p.disc(x+9,y-2,2,'#2a2424');p.r(x-8,y-20,8,10,'#b8432f');p.r(x+2,y-17,7,7,'#d9b25a')},{tex:'metal',shadow:0}),
  barrel:(g,x,y)=>obj(g,x-12,y-34,25,35,p=>{p.r(x-11,y-32,22,32,'#4a6f86');p.r(x-11,y-32,5,32,'#6c93aa');for(const j of[-30,-20,-10])p.r(x-12,y+j,24,2,'#2f4a5c');p.r(x-3,y-27,8,7,'#e0b83a')},{tex:'rust',shadow:0}),
};
function paintStreet(site,phase,seed){
  const R=mulberry(seed),info=SITES[site],W=SW*2,H=SH*2,G=SG*2,sky=mk(W,G+16);skyPaint(sky.getContext('2d'),W,G+16,phase,{seed});
  const c=mk(W,H),g=c.getContext('2d',{willReadFrequently:true}),p=pen(g);
  const img=g.createImageData(W,H);soil(img,W,H,()=>G+8,1700);g.putImageData(img,0,0);
  for(let i=0;i<120;i++){const r=2+R()*5;p.ball(R()*W,G+40+R()*(H-G-50),r*1.3,r,'#8a5a3c',{n:3})}
  for(let y=0;y<16;y++)for(let x=0;x<W;x++){const n=vnoise(x/9,y/2)*.6+vnoise(x/3,y)*.4;p.r(x,G+y,1,1,info.under&&y<5?(y===0?'#e0c050':'#b89a38'):y===0?'#9a9086':y<3?'#6d655e':n>.62?'#5a544f':n<.36?'#3c3836':'#4a4542')}
  if(!info.under)for(let x=16;x<W;x+=56)for(let i=0;i<26;i++)if(R()<.82)p.r(x+i,G+8,1,2,'#c0a050');for(let i=0;i<40;i++){let a=R()*W,b=G+3;for(let k=0;k<14;k++){p.r(a,b,1,1,'#2c2827');a+=R()*4-1;b+=R()*1.6}}
  if(info.under){for(let y=0;y<G;y++)for(let x=0;x<W;x++){const n=vnoise(x/40,y/34),n2=vnoise(x/5,y/5),bx=x+((y/12|0)%2)*11,mort=y%12===0||bx%22===0;let q=y<70?'#2b2830':y<84?'#4a4650':y>G-60?'#4d6a68':'#a8a698';if(y>=84&&mort)q=mul(q,.74);if(n>.68&&y>84)q=mul(q,.8);if(vnoise(x/16,y/70)>.76&&y>84)q=mix(q,'#7a5a40',.45);if(HT[((y/12&255)<<8)|((bx/22|0)&255)]>.965&&y>84&&!mort)q='#6b625a';p.r(x,y,1,1,n2>.7?mul(q,1.05):q)}
    for(let x=60;x<W;x+=240){obj(g,x-20,60,40,G-58,q=>{q.r(x-14,64,28,G-64,'#6f7f86');for(let j=80;j<G;j+=16){q.r(x-10,j,3,3,'#3f4a50');q.r(x+7,j,3,3,'#3f4a50')}q.r(x-20,64,40,14,'#5a686e')},{tex:'rust',shadow:8});obj(g,x+90,84,64,10,q=>{q.r(x+90,86,64,6,'#f4f0d8')},{shadow:0});const v=(x/240|0)%3;obj(g,x+92,150,62,84,q=>{q.r(x+92,150,62,84,'#3a3430');q.r(x+96,154,54,76,['#c9643f','#3f7d94','#d9b25a'][v]);q.ball(x+123,184,16,18,['#f0c79c','#e8e0cc','#8a4a3a'][v],{n:4});q.r(x+100,212,46,5,'#f4ead0');q.r(x+104,221,38,3,'#f4ead0')},{shadow:4})}}
  const spots=[],pal=['#8a5e4c','#7a6b60','#93694c','#6a7672','#905a48'];let x=132,main=false,k=0;
  while(x<SW-90){const mainHere=!main&&x>470,w=mainHere?150:58+R()*34|0,h=mainHere?78:44+R()*30|0,door=Math.round(x+w*(mainHere?.5:.3+R()*.4));
    if(info.under){const d=door*2;obj(g,d-24,G-88,48,90,q=>{q.r(d-22,G-86,44,86,'#4a5256');q.r(d-18,G-82,36,82,'#7a3a34');q.r(d-14,G-76,28,30,'#8f4a42');q.r(d-14,G-40,28,32,'#8f4a42');q.r(d+9,G-44,4,8,'#d9c9a0')},{tex:'metal',shadow:4});if(mainHere){const tw=textW(info.sign,4);obj(g,d-tw/2-12,G-150,tw+24,40,q=>{q.r(d-tw/2-12,G-148,tw+20,36,'#22222a');q.r(d-tw/2-9,G-145,tw+14,30,info.sc);pixText(q.g,info.sign,d-tw/2,G-140,'#f6ead0',4)},{shadow:4})}}
    else ruinHouse(g,x*2,G+2,w*2,h*2,{seed:seed+k*13,c:pal[(k+seed)%5],door:door*2,sign:mainHere?info.sign:null,sc:info.sc,big:mainHere});spots.push({x:door,kind:'door',n:mainHere?4:1+(R()*2|0),t:1.6});
    if(mainHere){main=true;for(const[dx,t]of[[24,'crate'],[w-24,site==='pump'||site==='garage'?'barrel':'cart']]){PROPS[t](g,(x+dx)*2,G+1);spots.push({x:x+dx,kind:'crate',n:2,t:1.2})}}
    x+=w+8;const gap=46+R()*44|0,m=x+gap/2|0,q=R();
    if(q<.34&&!info.under){wreckCar(g,m*2-33,G+4,['#8a4030','#456470','#8a7840'][R()*3|0]);spots.push({x:m,kind:'car',n:1+(R()*2|0),t:.9})}
    else if(q<.62){const t=['bin','cart','barrel'][R()*3|0];PROPS[t](g,m*2,G+1);spots.push({x:m,kind:'bin',n:1+(R()*2|0),t:.8})}
    else if(info.under){}
    else if(q<.8)deadTree(p,m*2,G+3,72+R()*36,'#2c1d18',k);
    else obj(g,m*2-6,G-90,34,92,q2=>{q2.r(m*2-2,G-86,5,88,'#43433f');q2.r(m*2-2,G-86,22,4,'#43433f');q2.r(m*2+13,G-84,12,6,'#77776c');q2.r(m*2+15,G-79,8,2,'#d8c890');q2.r(m*2-4,G-6,9,7,'#55554e')},{tex:'metal',shadow:0});
    x+=gap;k++}
  // hatch and shelter sign
  p.r(78,G-2,44,124,'#2a2321');obj(g,62,G-8,78,16,q=>{q.r(64,G-6,72,12,'#7a7269')},{tex:'stone',shadow:0});p.r(78,G-2,44,10,'#2a2321');obj(g,86,G-6,28,130,q=>{q.r(88,G-4,4,126,'#b98f4c');q.r(108,G-4,4,126,'#a07c42');for(let y=G+4;y<G+120;y+=10)q.r(90,y,20,3,'#cfa862')},{tex:'metal',shadow:2});
  obj(g,126,G-58,14,60,q=>{q.r(130,G-56,8,54,'#9a4430');q.r(136,G-40,5,20,'#5a2920')},{tex:'rust',shadow:0});
  obj(g,6,G-80,54,84,q=>{q.r(30,G-40,4,44,'#5a5a54');q.r(10,G-78,46,38,'#1c1512');q.r(12,G-76,42,34,'#e0a92e');q.disc(33,G-59,13,'#1c1512');for(let a=0;a<3;a++){const t=-Math.PI/2+a*2.094;for(let r=4;r<12;r++)for(let u=-.5;u<=.5;u+=.05)q.r(33+Math.cos(t+u)*r,G-59+Math.sin(t+u)*r,1,1,'#e0a92e')}q.disc(33,G-59,2,'#e0a92e')},{tex:'rust',shadow:0});
  if(phase===2&&!info.under)snowPass(g,W,G+12,6);
  const amb=new Uint8Array(W*H);for(let y=0;y<H;y++)amb.fill((info.under?(y<=G+14?.62:.4):y<=G+14?1:.7-clamp((y-G)/240,0,1)*.25)*200,y*W,(y+1)*W);
  const f=mk(W,H),fg=f.getContext('2d',{willReadFrequently:true});fg.drawImage(sky,0,0);fg.drawImage(c,0,0);const im=fg.getImageData(0,0,W,H),out=new ImageData(W,H);gradeRows(im.data,out.data,{amb},W,0,H,TINT);fg.putImageData(out,0,0);
  return{img:f,spots}}

// ===================== THE ROAD: a walking scene with layers that scroll at different speeds =====================
const RW=1200,RH=500,RG=400,TW=2400;let roadC=null,roadKey='';
// kinds of country: 0 suburbs, 1 dead forest, 2 farmland, 3 green valley
function roadLayers(phase,kind){const key=phase+'/'+kind+'/'+Math.round(TINT.m*8);if(key===roadKey)return roadC;roadKey=key;const R=mulberry(300+kind*17),green=kind===3,L=[];
  const layer=(h,fn,opaque)=>{const c=mk(TW,h),g=c.getContext('2d',{willReadFrequently:true});fn(g,pen(g));const im=g.getImageData(0,0,TW,h),out=new ImageData(TW,h),amb=new Uint8Array(TW*h).fill(200);gradeRows(im.data,out.data,{amb},TW,0,h,TINT);g.putImageData(out,0,0);return c};
  const s=SKIES[phase],hill=(g,p,base,amp,c,c2,f,seed)=>{for(let x=0;x<TW;x++){const a=x/TW*Math.PI*2,h=base+(Math.sin(a*f+seed)*.5+Math.sin(a*(f*2+1)+seed*3)*.3+Math.sin(a*(f*5+2)+seed)*.12)*amp+vnoise(x/11,seed)*5;for(let y=RG-h|0;y<RG+4;y++){const n=vnoise(x/14,y/6+seed*9);p.r(x,y,1,1,y-(RG-h)<2?mul(c,1.22):n>.6?c2:c)}}};
  L.push(layer(RG+4,(g,p)=>{const im=mk(TW/2,RG);skyPaint(im.getContext('2d'),TW/2,RG,phase,{seed:kind*31+5,plain:kind>1});g.drawImage(im,0,0);g.save();g.translate(TW,0);g.scale(-1,1);g.drawImage(im,0,0);g.restore();if(kind){for(let y=RG-150;y<RG;y++)for(let x=0;x<TW;x++){}}if(kind)hill(g,p,96,46,mix(s[2],s[3],.35),mix(s[2],s[3],.2),3,2)}));
  const far=green?'#7d9a62':mix(s[1],'#6a5a48',.4),mid=green?'#6a8a48':mix(s[1],'#5a4434',.5);
  L.push(layer(RG+6,(g,p)=>{hill(g,p,44,26,far,mul(far,.88),2,1);if(green)for(let i=0;i<70;i++){const x=R()*TW,y=RG-44-R()*8;p.ball(x,y,8+R()*8,8+R()*7,'#5d8a44',{n:3})}else for(let i=0;i<22;i++)deadTree(p,60+R()*(TW-120),RG-34+R()*12,34+R()*26,mul(far,.6),i)}));
  L.push(layer(RG+8,(g,p)=>{hill(g,p,14,10,mid,mul(mid,.86),3,4);let x=60;while(x<TW-220){const q=R();
    if(kind===0){if(q<.55){const w=90+R()*70|0;ruinHouse(g,x,RG+2,w,60+R()*60|0,{seed:x,c:['#8a5e4c','#7a6b60','#93694c'][R()*3|0]});x+=w+40}else if(q<.8){wreckCar(g,x,RG+3,['#8a4030','#456470'][R()*2|0]);x+=120}else{deadTree(p,x+30,RG+3,80,'#2c1d18',x);x+=80}}
    else if(kind===1){deadTree(p,x+20,RG+4,90+R()*70,'#2c1d18',x);if(q<.3)deadTree(p,x+56,RG+4,60+R()*30,'#3a281f',x+3);x+=46+R()*60}
    else if(kind===2){if(q<.2){obj(g,x,RG-96,120,100,q2=>{for(let i=0;i<110;i++){const t=Math.abs(i-55)*.62;q2.r(x+4+i,RG-90+t,1,90-t,'#94402f')}for(let i=0;i<110;i+=8)q2.r(x+4+i,RG-56,1,58,'#6d2c20');for(let i=0;i<116;i++)q2.r(x+1+i,RG-94+Math.abs(i-58)*.62,1,5,'#5a4a44');q2.r(x+42,RG-44,34,46,'#3a1e18');q2.line(x+42,RG-44,x+76,RG,'#c9b99a',3);q2.line(x+76,RG-44,x+42,RG,'#c9b99a',3)},{tex:'wood',shadow:0});x+=170}else if(q<.34){obj(g,x,RG-110,44,114,q2=>{q2.r(x+4,RG-92,36,96,'#9aa3a2');q2.ball(x+22,RG-92,18,16,'#b8c0bf');for(let j=0;j<8;j++)q2.r(x+4,RG-84+j*11,36,1,'#6d7675')},{tex:'metal',shadow:0});x+=80}else{for(let i=0;i<9;i++){obj(g,x+i*16,RG-22,18,24,q2=>{q2.r(x+i*16+2,RG-20,4,22,'#7d5836');q2.r(x+i*16,RG-16,18,3,'#8a6440');q2.r(x+i*16,RG-8,18,3,'#8a6440')},{tex:'wood',shadow:0})}x+=180}}
    else{if(q<.5){p.r(x+16,RG-34,6,38,'#6a4a30');p.ball(x+19,RG-48,24,22,'#6f9a48',{n:4});p.ball(x+8,RG-38,14,12,'#5f8a40',{n:3});x+=60+R()*40}else{for(let i=0;i<26;i++){const a=x+R()*90;p.r(a,RG-10-R()*6,1,14,'#7da052');p.r(a-1,RG-14-R()*4,3,3,['#f0d060','#e8a0a0','#f4efe2'][R()*3|0])}x+=100}}}
    if(phase===2&&!green)snowPass(g,TW,RG+8,5)}));
  L.push(layer(RH-RG+30,(g,p)=>{const img=g.createImageData(TW,RH-RG+30);soil(img,TW,RH-RG+30,()=>30,0);g.putImageData(img,0,0);for(let i=0;i<90;i++){const r=2+R()*6;p.ball(R()*TW,66+R()*150,r*1.3,r,'#8a5a3c',{n:3})}
    for(let y=0;y<18;y++)for(let x=0;x<TW;x++){const n=vnoise(x/10,y/2.4)*.6+vnoise(x/3,y)*.4;p.r(x,26+y,1,1,green?(y<4?(n>.5?'#8fb05a':'#76984a'):n>.55?'#a5865a':'#8a6c46'):y<2?'#a08e78':n>.6?'#7d6c5a':n<.38?'#5a4c40':'#6b5c4d')}
    for(let x=0;x<TW;x+=1){const q=hash(x,41);if(q>.9){const h=3+hash(x,42)*9;p.r(x,28-h,1,h,green?'#8fb85a':phase===2?'#b8b0a4':'#8a6c4a')}if(q<.012)p.ball(x,27,5,4,'#8a7a6a',{n:2})}
    if(phase===2&&!green)snowPass(g,TW,50,5)}));
  return roadC=L}
function drawRoad(g,scroll,phase,kind){const L=roadLayers(phase,kind),sp=[.03,.16,.42,1],ys=[0,0,0,RG-26];L.forEach((c,i)=>{const o=((scroll*sp[i])%TW+TW)%TW;for(let x=-o;x<RW;x+=TW)g.drawImage(c,Math.round(x),ys[i])})}
function handcart(g,x,y,f){const T=h=>tone(h,.95),R=(a,b,w,h,c)=>{g.fillStyle=T(c);g.fillRect(Math.round(x+a),Math.round(y+b),w,h)};
  R(-34,-30,54,16,'#7d5836');R(-34,-30,54,2,'#a87a4c');R(-34,-22,54,1,'#5a3c24');for(let i=0;i<5;i++)R(-34+i*13,-30,2,16,'#5a3c24');R(18,-24,22,3,'#8a6440');R(-30,-42,16,12,'#b89a6a');R(-30,-42,16,2,'#d8bc8a');R(-12,-39,12,9,'#5e7a5a');R(2,-45,13,15,'#8a4a3a');R(2,-45,13,2,'#b06a54');R(-20,-47,10,5,'#c9c0ae');
  for(let a=0;a<44;a++){const t=a/44*Math.PI*2;R(-9+Math.cos(t)*12,-12+Math.sin(t)*12,2,2,'#3a2a20')}for(let s=0;s<4;s++){const t=f+s*Math.PI/4;for(let r=-11;r<=11;r+=1)R(-9+Math.cos(t)*r,-12+Math.sin(t)*r,1,1,'#8a6440')}R(-11,-14,4,4,'#c9a262')}

// ===================== THE MAP =====================
const MW=760,MH=470;let mapC=null;
const RIVER=[[760,34],[690,60],[650,120],[628,190],[560,248],[500,332],[420,350],[330,356],[250,372],[150,372],[60,392],[0,396]];
const pathAt=(pts,t)=>{let L=0;const seg=[];for(let i=1;i<pts.length;i++){const d=Math.hypot(pts[i][0]-pts[i-1][0],pts[i][1]-pts[i-1][1]);seg.push(d);L+=d}let d=clamp(t,0,1)*L;for(let i=0;i<seg.length;i++){if(d<=seg[i]||i===seg.length-1){const u=seg[i]?d/seg[i]:0;return[lerp(pts[i][0],pts[i+1][0],u),lerp(pts[i][1],pts[i+1][1],u)]}d-=seg[i]}};
const smooth=pts=>{let p=pts;for(let k=0;k<3;k++){const o=[p[0]];for(let i=0;i<p.length-1;i++){const[a,b]=[p[i],p[i+1]];o.push([a[0]*.75+b[0]*.25,a[1]*.75+b[1]*.25],[a[0]*.25+b[0]*.75,a[1]*.25+b[1]*.75])}o.push(p[p.length-1]);p=o}return p};
function paintMap(){if(mapC)return mapC;const c=mk(MW,MH),g=c.getContext('2d'),p=pen(g),im=g.createImageData(MW,MH),d=im.data,R=mulberry(88),riv=smooth(RIVER);
  const near=(x,y,pts)=>{let m=1e9;for(let i=1;i<pts.length;i++){const[a,b]=pts[i-1],[u,v]=pts[i],dx=u-a,dy=v-b,t=clamp(((x-a)*dx+(y-b)*dy)/(dx*dx+dy*dy||1),0,1),q=Math.hypot(x-a-dx*t,y-b-dy*t);if(q<m)m=q}return m};
  for(let y=0;y<MH;y++)for(let x=0;x<MW;x++){const n=vnoise(x/70,y/60)*.55+vnoise(x/24,y/22)*.3+vnoise(x/7,y/7)*.15,cr=Math.hypot(x-478,(y-146)*1.12),south=clamp((y-300)/120,0,1)*clamp((420-x)/260,0,1);let c=n>.62?'#b79a68':n>.5?'#a98c5c':n>.4?'#94814f':'#7f7447';
    if(south>.05)c=mix(c,n>.5?'#8fa85a':'#75944a',south*.9);if(vnoise(x/30+9,y/26)>.64&&cr>100)c=mix(c,'#5f6a3c',.6);if(cr<96+n*22)c=mix(c,'#5a4038',clamp((118-cr)/70,0,.9));if(cr<34)c=cr<9?'#1f1512':cr<14?'#d9642a':cr<22?'#7a3a22':'#3a2620';
    let m=.95+HT[((y&255)<<8)|(x&255)]*.1;const h2=vnoise(x/16,y/14)-vnoise((x+3)/16,(y+3)/14);m*=1+h2*.9;const e=Math.min(x,y,MW-1-x,MH-1-y);if(e<14)m*=.82+e/80;const i=(y*MW+x)*4,q=rgb(c);d[i]=Math.min(255,q[0]*m);d[i+1]=Math.min(255,q[1]*m);d[i+2]=Math.min(255,q[2]*m);d[i+3]=255}
  g.putImageData(im,0,0);
  // river and reservoir
  for(let t=0;t<=1;t+=.0006){const[x,y]=pathAt(riv,t),w=3+t*4;p.disc(x,y+1,w/2+1.4|0,'#4a5a4a')}for(let t=0;t<=1;t+=.0006){const[x,y]=pathAt(riv,t),w=3+t*4;p.disc(x,y,w/2|0,'#3f7f94')}for(let t=0;t<=1;t+=.004)if(R()<.5){const[x,y]=pathAt(riv,t);p.r(x,y,3,1,'#8fc6ce')}
  p.ball(668,70,40,20,'#3f7f94',{n:9,ks:[.8,.88,.94,1,1.06,1.14]});
  // roads
  const road=(pts,w)=>{const s=smooth(pts);for(const[o,c]of[[w+2,'#6a563a'],[w,'#dcc896']])for(let t=0;t<=1;t+=.0011){const[x,y]=pathAt(s,t);p.r(x-o/2,y-o/2,o,o,c)}};
  road([[0,206],[120,214],[262,206],[330,250],[420,286],[520,300],[640,330],[760,350]],3);road([[330,250],[356,300],[404,350],[380,392],[300,398],[200,412],[90,430],[0,440]],2);road([[262,206],[238,160],[215,128],[160,60],[150,0]],2);road([[330,250],[230,298],[150,330],[60,340],[0,330]],2);road([[470,290],[540,236],[580,170],[612,112],[640,40],[650,0]],2);road([[330,250],[400,200],[452,170]],2);
  // mountains, trees, houses
  const mtn=(x,y,s)=>{for(let j=0;j<s;j++){const w=j*.95;for(let i=-w;i<=w;i++){const l=i<-w*.1+Math.sin(j*.7)*2;p.r(x+i,y-s+j,1,1,j<s*.26?(l?'#f2efe6':'#b8bcc0'):l?'#a58a68':'#6d5844')}}p.r(x-s*.95,y,s*1.9,1,'#5a4838')};
  for(const[x,y,s]of[[196,112,30],[226,98,24],[170,126,20],[246,124,16],[60,80,26],[92,64,32],[128,84,20],[706,150,24],[734,166,30],[688,180,16],[590,60,20],[560,44,26],[528,60,18],[30,110,18],[716,420,26],[742,436,18],[684,436,16]])mtn(x,y,s);
  for(let i=0;i<360;i++){const x=20+R()*(MW-40),y=20+R()*(MH-40),cr=Math.hypot(x-478,y-146);if(cr<70||near(x,y,riv)<10||vnoise(x/30+9,y/26)<.56)continue;const gn=y>330&&x<360,k=cr<130?'#4a3428':gn?'#4f7a38':'#5d6636';p.r(x,y-1,1,4,'#4a3424');p.ball(x,y-4,3.4,4,k,{n:2})}
  const house=(x,y,c,w=8)=>{p.r(x,y-6,w,6,'#e2d4b4');p.r(x+w-2,y-6,2,6,'#b5a688');for(let j=0;j<4;j++)p.r(x-1+j,y-7-j,w+2-j*2,1,c);p.r(x+2,y-3,2,3,'#3a2a22')};
  for(const[x,y]of[[338,232],[350,240],[312,240],[322,232],[300,254],[360,252],[346,262]])house(x,y,'#8a4a34');for(const[x,y]of[[424,276],[436,280],[414,270]])house(x,y,'#6a5a4a');for(const[x,y]of[[296,392],[308,390]])house(x,y,'#7a5a3a');
  for(let i=0;i<46;i++){const a=R()*6.283,r=26+R()*48;p.r(478+Math.cos(a)*r,146+Math.sin(a)*r*.86,3+R()*4,4+R()*7,R()<.5?'#2f2320':'#4a3630')}
  // places
  obj(g,200,86,30,46,q=>{q.line(215,88,206,128,'#c23b2a',2);q.line(215,88,224,128,'#c23b2a',2);for(let j=0;j<6;j++)q.line(214-j*1.6,94+j*6,216+j*1.6,94+j*6,'#e8dcc0');q.r(214,82,2,8,'#c23b2a')},{shadow:3});
  obj(g,130,306,48,28,q=>{for(let i=0;i<24;i++)q.r(134+i,312+Math.abs(i-12)*.6,1,18-Math.abs(i-12)*.6,'#a03a2a');q.r(142,320,8,10,'#e8dcc0');q.r(162,308,9,22,'#c9d0c4');q.ball(166,308,4.5,4,'#9aa3a2')},{shadow:3});for(let i=0;i<5;i++)p.r(124,336+i*3,40,1,'#6a7a3a');
  obj(g,500,276,42,28,q=>{q.r(502,282,38,20,'#e8e4d6');q.r(502,282,38,3,'#fffdf2');for(let i=0;i<5;i++){q.r(505+i*7,287,4,4,'#5a7a86');q.r(505+i*7,294,4,4,'#5a7a86')}q.r(516,274,10,10,'#e8e4d6');q.r(520,275,2,8,'#c23b2a');q.r(517,278,8,2,'#c23b2a')},{shadow:3});
  obj(g,590,82,48,34,q=>{for(let i=0;i<40;i++)q.r(594+i,90+Math.sin(i/40*3.14)*-4,1,22+Math.sin(i/40*3.14)*4,i%8===0?'#8b8780':'#c9c4b8');for(const x of[602,612,622])q.r(x,98,3,14,'#6fb0c4')},{shadow:3});
  for(let i=0;i<30;i++){const x=18+R()*66,y=404+R()*44;p.ball(x,y-4,5,5,R()<.5?'#5f9a44':'#78b04e',{n:2})}
  // paper: folds, border, compass
  for(const x of[190,380,570])for(let y=0;y<MH;y++){p.r(x,y,1,1,'#00000026');p.r(x+1,y,1,1,'#ffffff1c')}for(let x=0;x<MW;x++){p.r(x,235,1,1,'#00000026');p.r(x,236,1,1,'#ffffff1c')}
  for(let a=0;a<6.283;a+=.02)if(R()<.8)p.r(676+Math.cos(a)*26,264+Math.sin(a)*25,2,1,'#5a341c40');
  p.r(0,0,MW,6,'#e8d8b0');p.r(0,MH-6,MW,6,'#e8d8b0');p.r(0,0,6,MH,'#e8d8b0');p.r(MW-6,0,6,MH,'#e8d8b0');for(let i=0;i<MW;i+=24){p.r(i,0,12,5,'#4a3426');p.r(i,MH-5,12,5,'#4a3426')}for(let i=0;i<MH;i+=24){p.r(0,i,5,12,'#4a3426');p.r(MW-5,i,5,12,'#4a3426')}
  for(let j=0;j<16;j++){p.r(44-j*.3,28+j,1+j*.6,1,j<16?'#c23b2a':'#fff');p.r(44-(16-j)*.3,44+j,1+(16-j)*.6,1,'#f0e6cc')}pixText(g,'N',41,17,'#2a1c16',2);
  return mapC=c}
