// ===================== ART: everything is drawn pixel by pixel in code =====================
const clamp=(v,a,b)=>v<a?a:v>b?b:v, lerp=(a,b,t)=>a+(b-a)*t;
function mulberry(seed){return()=>{seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
const hash=(x,y)=>{let h=Math.imul(x|0,374761393)+Math.imul(y|0,668265263)|0;h=Math.imul(h^h>>>13,1274126177);return((h^h>>>16)>>>0)/4294967296};
const HT=new Float32Array(65536);for(let i=0;i<65536;i++)HT[i]=hash(i&255,i>>8);
function vnoise(x,y){const xi=Math.floor(x),yi=Math.floor(y),f=x-xi,g=y-yi,u=f*f*(3-2*f),v=g*g*(3-2*g),a=(yi&255)<<8,b=(yi+1&255)<<8,c=xi&255,d=xi+1&255;
  const p=HT[a|c],q=HT[a|d],r=HT[b|c],s=HT[b|d];return p+(q-p)*u+((r+(s-r)*u)-(p+(q-p)*u))*v}
const RGBC=new Map();
const rgb=h=>{let c=RGBC.get(h);if(!c){c=[parseInt(h.slice(1,3),16),parseInt(h.slice(3,5),16),parseInt(h.slice(5,7),16)];RGBC.set(h,c)}return c};
const MULC=new Map();
const mul=(h,k)=>{const key=h+k;let c=MULC.get(key);if(!c){c='#'+rgb(h).map(v=>clamp(Math.round(v*k+(k>1?(k-1)*14:0)),0,255).toString(16).padStart(2,'0')).join('');MULC.set(key,c)}return c};
const mix=(a,b,t)=>{const p=rgb(a),q=rgb(b);return'#'+p.map((v,i)=>Math.round(lerp(v,q[i],t)).toString(16).padStart(2,'0')).join('')};
const mk=(w,h)=>{const c=document.createElement('canvas');c.width=w;c.height=h;return c};
const BAYER=[0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5].map(v=>(v+.5)/16);
const PHASES=['Fallout','The ash','Long winter','The thaw'];
const SKIES=[
  ['#220b12','#4a1418','#8a2a1a','#d35c28','#f8b454'],
  ['#1f1a1b','#3b302c','#62503f','#8f7552','#bd9e70'],
  ['#131927','#27354b','#4a5f78','#7f96a8','#bccbd1'],
  ['#264361','#4a7a90','#8db3a6','#dfd3a0','#fbe4ae'],
];
// ---- drawing helpers ----
function pen(g){return{g,
  r(x,y,w,h,c){g.fillStyle=c;g.fillRect(Math.round(x),Math.round(y),Math.round(w),Math.round(h))},
  disc(x,y,r,c){g.fillStyle=c;for(let j=-r;j<=r;j++){const w=Math.floor(Math.sqrt(r*r-j*j+r*.6));g.fillRect(Math.round(x-w),Math.round(y+j),w*2+1,1)}},
  oval(x,y,rx,ry,c){g.fillStyle=c;for(let j=-Math.floor(ry);j<=ry;j++){const w=Math.floor(rx*Math.sqrt(Math.max(0,1-j*j/(ry*ry+.01))));g.fillRect(Math.round(x-w),Math.round(y+j),w*2+1,1)}},
  line(x0,y0,x1,y1,c,t=1){g.fillStyle=c;const n=Math.ceil(Math.max(Math.abs(x1-x0),Math.abs(y1-y0),1)),o=(t-1)/2;for(let i=0;i<=n;i++)g.fillRect(Math.round(lerp(x0,x1,i/n)-o),Math.round(lerp(y0,y1,i/n)-o),t,t)},
  map(x,y,rows,pal){for(let j=0;j<rows.length;j++)for(let i=0;i<rows[j].length;i++){const c=pal[rows[j][i]];if(c){g.fillStyle=c;g.fillRect(x+i,y+j,1,1)}}},
  // a rounded, shaded lump: light from the upper left, dithered between tones
  ball(cx,cy,rx,ry,c,o={}){const ks=o.ks||[.5,.68,.84,1,1.16,1.32];for(let y=Math.floor(cy-ry);y<=cy+ry;y++)for(let x=Math.floor(cx-rx);x<=cx+rx;x++){const nx=(x+.5-cx)/rx,ny=(y+.5-cy)/ry,d=nx*nx+ny*ny;if(d>1||(o.if&&!o.if(x,y)))continue;const l=.55-nx*.32-ny*.42-(d>.72?.12:0)+(o.n?(vnoise(x/o.n,y/o.n+7)-.5)*.5:0);g.fillStyle=mul(c,ks[clamp(Math.floor(l*(ks.length-1)+BAYER[(y&3)*4+(x&3)]),0,ks.length-1)]);g.fillRect(x,y,1,1)}},
}}
// draw one object on its own, then give it lit edges, texture and a cast shadow
const TMP=mk(8,8),TG=TMP.getContext('2d',{willReadFrequently:true});
const TEX={wood:(x,y)=>1+(vnoise(x/13,y*1.3)-.5)*.34,metal:(x,y)=>1+(vnoise(x/3,y/9)-.5)*.13,cloth:(x,y)=>1+((x+y)%3===0?-.06:.02)+(vnoise(x/5,y/5)-.5)*.12,rust:(x,y)=>1+(vnoise(x/4,y/4)-.5)*.4,stone:(x,y)=>1+(vnoise(x/3,y/3)-.5)*.26+(HT[((y&255)<<8)|(x&255)]>.93?-.13:0)};
function obj(g,x,y,w,h,fn,o={}){x|=0;y|=0;w=Math.ceil(w);h=Math.ceil(h);const m=3,W=w+m*2,H=h+m*2;if(TMP.width<W||TMP.height<H){TMP.width=Math.max(TMP.width,W);TMP.height=Math.max(TMP.height,H)}
  TG.setTransform(1,0,0,1,0,0);TG.clearRect(0,0,TMP.width,TMP.height);TG.setTransform(1,0,0,1,m-x,m-y);fn(pen(TG));TG.setTransform(1,0,0,1,0,0);
  const im=TG.getImageData(0,0,W,H),d=im.data,al=new Uint8Array(W*H),tx=o.tex&&TEX[o.tex],e=o.edge??1;for(let i=0;i<W*H;i++)al[i]=d[i*4+3]>60?1:0;
  for(let j=1;j<H-1;j++)for(let i=1;i<W-1;i++){const k=j*W+i;if(!al[k])continue;let m2=tx?tx(i+x,j+y):1;if(!al[k-W])m2*=1+.26*e;else if(!al[k+W])m2*=1-.3*e;if(!al[k-1])m2*=1+.13*e;else if(!al[k+1])m2*=1-.2*e;const q=k*4;d[q]=Math.min(255,d[q]*m2);d[q+1]=Math.min(255,d[q+1]*m2);d[q+2]=Math.min(255,d[q+2]*m2);d[q+3]=255}
  if(o.shadow!==0){const s=o.shadow||4,sh=TG.createImageData(W,H);for(let i=0;i<W*H;i++)if(al[i])sh.data[i*4+3]=74;TG.putImageData(sh,0,0);g.drawImage(TMP,0,0,W,H,x-m+s,y-m+s*.6,W,H)}
  TG.clearRect(0,0,W,H);TG.putImageData(im,0,0);g.drawImage(TMP,0,0,W,H,x-m,y-m,W,H)}
const GLYPH={A:['010','101','111','101','101'],B:['110','101','110','101','110'],C:['011','100','100','100','011'],D:['110','101','101','101','110'],E:['111','100','110','100','111'],F:['111','100','110','100','100'],G:['011','100','101','101','011'],H:['101','101','111','101','101'],I:['111','010','010','010','111'],J:['001','001','001','101','010'],K:['101','101','110','101','101'],L:['100','100','100','100','111'],M:['10001','11011','10101','10001','10001'],N:['110','101','101','101','101'],O:['010','101','101','101','010'],P:['110','101','110','100','100'],Q:['010','101','101','110','011'],R:['110','101','110','101','101'],S:['011','100','010','001','110'],T:['111','010','010','010','010'],U:['101','101','101','101','111'],V:['101','101','101','101','010'],W:['10001','10001','10101','11011','10001'],X:['101','101','010','101','101'],Y:['101','101','010','010','010'],Z:['111','001','010','100','111'],' ':['000','000','000','000','000'],'9':['111','101','111','001','111'],'2':['110','001','010','100','111'],'3':['110','001','010','001','110'],'4':['101','101','111','001','001'],'5':['111','100','110','001','110'],'6':['011','100','111','101','111'],'7':['111','001','010','010','010']};
function pixText(g,s,x,y,c,k=1){g.fillStyle=c;for(const ch of s){const m=GLYPH[ch]||GLYPH[' '];m.forEach((row,j)=>{for(let i=0;i<row.length;i++)if(row[i]==='1')g.fillRect(x+i*k,y+j*k,k,k)});x+=(m[0].length+1)*k}}
const textW=(s,k)=>[...s].reduce((a,ch)=>a+((GLYPH[ch]||GLYPH[' '])[0].length+1)*k,0);

// ---- mood and light: the whole picture warms or chills with how the group is doing ----
let TINT={lit:[1,1,1],shadow:[0,0,0],sat:1,cache:new Map(),v:0};let tintV=0;
function moodTint(m,power){const L=(a,b)=>a.map((v,i)=>lerp(v,b[i],m));
  return{m,power,shadow:L([.10,.14,.24],[.32,.20,.17]),lit:L([.60,.76,.90],[1.2,1.03,.81]),sat:lerp(.42,1.08,m),cache:new Map(),v:++tintV}}
const LV=14;
function gradeRows(s,o,maps,W,y0,y1,t){ // s,o: Uint8 pixel arrays; maps hold light 0..255 (200 = full)
  const{amb,lamp,emi}=maps,sh=t.shadow,li=t.lit,sat=t.sat,pw=t.power/200,T=new Float32Array((LV*2+2)*3);for(let i=0;i<LV*2+2;i++)for(let c=0;c<3;c++)T[i*3+c]=sh[c]+(li[c]-sh[c])*i/LV;
  for(let y=y0,k=y0*W;y<y1;y++)for(let x=0;x<W;x++,k++){const i=k*4;if(!s[i+3]){o[i+3]=0;continue}
    let l=amb[k]/200+(lamp?lamp[k]*pw:0);if(emi){const e=emi[k]/200;if(e>l)l=e}
    const q=((l*LV+BAYER[(y&3)*4+(x&3)])|0)*3,r=s[i],g=s[i+1],b=s[i+2],gr=r*.3+g*.55+b*.15;
    o[i]=(gr+(r-gr)*sat)*T[q];o[i+1]=(gr+(g-gr)*sat)*T[q+1];o[i+2]=(gr+(b-gr)*sat)*T[q+2];o[i+3]=255}
}
function tone(hex,l=.92){const key=hex+l;let v=TINT.cache.get(key);if(v)return v;const[r,g,b]=rgb(hex),gr=r*.3+g*.55+b*.15,t=TINT,f=(c,i)=>clamp((gr+(c-gr)*t.sat)*(t.shadow[i]+(t.lit[i]-t.shadow[i])*l),0,255)|0;v=`rgb(${f(r,0)},${f(g,1)},${f(b,2)})`;t.cache.set(key,v);return v}

// ---- the ground: coloured layers with grain, cracks and stones ----
const STRATA=[[0,'#5a3a26','#4a2f1e','#6c482f'],[30,'#8c4a28','#7a3e22','#a25b32'],[124,'#b57138','#a2622d','#cb8c4b'],[160,'#7b422e','#6a3727','#8f523a'],[300,'#61403f','#533535','#764f4b'],[440,'#4c394f','#403045','#5f4a62'],[600,'#33314c','#2a2842','#434160']].map(([y,...c])=>[y,...c.map(rgb)]);
function soil(img,W,H,ground,x0=0){const d=img.data;
  for(let x=0;x<W;x++){const wx=x+x0,wob=vnoise(wx/92,3)*28+vnoise(wx/30,9)*10+vnoise(wx/7,21)*3-20,gy=ground(x);
    for(let y=Math.max(0,gy);y<H;y++){const dep=y-gy,q=HT[((y*7&255)<<8)|(wx*3&255)],dd=dep+wob+q*7-3;let k=0;while(k<6&&dd>STRATA[k+1][0])k++;
      const n=vnoise(wx/18+k*20,y/6.5)*.68+vnoise(wx/5,y/2.4+k*9)*.32;let c=STRATA[k][n>.62?3:n<.36?2:1],m=q>.985?1.3:q<.022?.66:.97+q*.06;
      if(k===5&&vnoise(wx/9,y/44)>.76)m*=1.14;if(k===2&&((y+(wob|0))%9<2))m*=.88;if(k===3&&vnoise(wx/40,y/3)>.74)m*=.84;
      const cr=Math.abs(vnoise(wx/26,y/26+50)-.5);if(cr<.006&&k>3)m*=.82; // hairline cracks
      const i=(y*W+x)*4;d[i]=Math.min(255,c[0]*m);d[i+1]=Math.min(255,c[1]*m);d[i+2]=Math.min(255,c[2]*m);d[i+3]=255}}
}
function skyPaint(g,W,H,phase,opt={}){
  const cols=SKIES[phase].map(rgb),img=g.createImageData(W,H),d=img.data;
  for(let y=0;y<H;y++)for(let x=0;x<W;x++){
    const cl=vnoise(x/130,y/17+phase*7)*.6+vnoise(x/46,y/8+phase*3)*.28+vnoise(x/14,y/4)*.12;let t=clamp(y/H*4+(cl-.5)*1.7,0,3.999);
    const st=Math.floor(t*4+BAYER[(y&3)*4+(x&3)])/4,k=clamp(Math.floor(st),0,3),f=st-k,a=cols[k],b=cols[Math.min(4,k+1)],i=(y*W+x)*4,hi=cl>.66&&y<H*.8?1.09:1;
    d[i]=Math.min(255,lerp(a[0],b[0],f)*hi);d[i+1]=Math.min(255,lerp(a[1],b[1],f)*hi);d[i+2]=Math.min(255,lerp(a[2],b[2],f)*hi);d[i+3]=255}
  if(opt.cloud){ // the mushroom cloud, lit from inside
    const cx=opt.cloud,by=H-12,C=[[0,-184,42],[-46,-170,30],[46,-170,30],[-78,-158,20],[78,-158,20],[-22,-204,28],[26,-202,26],[0,-124,18],[-26,-116,14],[26,-116,14],[-60,-184,18],[62,-186,17]],PL=['#3c1012','#6b221a','#a83a1c','#dd6726','#f79a3a','#ffc868','#fff0bc'].map(rgb);
    for(let y=0;y<H;y++)for(let x=Math.max(0,cx-140);x<Math.min(W,cx+140);x++){const n=vnoise(x/11,y/11)*.6+vnoise(x/5,y/5)*.4,n2=vnoise(x/4.5+40,y/4.5)*.6+vnoise(x/2,y/2)*.4;let best=0,sh=0;
      for(const[a,b,r]of C){const dx=x-cx-a,dy=y-by-b,R0=r*(.86+n*.34),dd=(dx*dx+dy*dy)/(R0*R0);if(dd<1){const z=Math.sqrt(1-dd)*r+r*.2;if(z>best){best=z;sh=.42-dx/R0*.2-dy/R0*.3}}}
      const sy=y-by,hw=16+Math.pow(clamp((sy+120)/120,0,1),3)*34+n*9;if(sy>-150&&sy<8&&Math.abs(x-cx)<hw){const z=12*(1-Math.abs(x-cx)/hw)+6;if(z>best){best=z;sh=.62-Math.abs(x-cx)/hw*.45-(x-cx)/hw*.12+(vnoise(x/4,y/16)-.5)*.3}}
      if(!best)continue;sh+=(n2-.5)*.5+(1-Math.abs(x-cx)/120)*.2;const v=clamp(sh,0,.999)*6+BAYER[(y&3)*4+(x&3)],c=PL[clamp(v|0,0,6)],i=(y*W+x)*4;d[i]=c[0];d[i+1]=c[1];d[i+2]=c[2]}
  }
  g.putImageData(img,0,0);
  const p=pen(g),R=mulberry(77+phase+(opt.seed||0));
  if(phase===3){p.disc(W*.72,H*.6,26,'#ffeec0');p.disc(W*.72,H*.6,20,'#fff4d2');p.disc(W*.72,H*.6,14,'#fffbe8')}
  if(phase===1){p.disc(W*.3,H*.4,15,'#c9a274');p.disc(W*.3-2,H*.4-2,12,'#d6b384')}
  if(opt.plain)return;
  // three layers of broken skyline
  const LY=phase===2?['#6b7f94','#4d6076','#33435a']:phase===3?['#93aea6','#6c8f86','#4c6b64']:phase===1?['#806852','#614d3e','#43352d']:['#96361f','#6a2219','#421518'];
  [[34,84,0,.6],[22,66,40,.8],[10,40,90,1]].forEach(([h0,h1,dx,det],li)=>{const c=LY[li],hi=mul(c,1.13),lo=mul(c,.82),lit=phase===0?'#ffb650':mul(c,1.4);let x=-20+dx%13;
    while(x<W){const w=16+R()*36|0,h=h0+R()*(h1-h0)|0,y=H-h;p.r(x,y,w,h,c);p.r(x,y,2,h,hi);p.r(x+w-3,y,3,h,lo);
      let k=0;while(k<w){const s=3+R()*7|0,u=R()*13|0;p.r(x+k,y-u,Math.min(s,w-k),u+1,c);p.r(x+k,y-u,1,u,hi);k+=s}
      const q=R();if(q<.16){p.r(x+w/2,y-26,1,26,c);p.r(x+w/2-4,y-19,9,1,c);p.r(x+w/2-3,y-13,7,1,c)}else if(q<.24&&li<2){p.line(x+4,y,x+4,y-30,c,2);p.line(x-14,y-28,x+34,y-28,c,2);p.line(x+4,y-36,x+30,y-28,c);p.line(x-12,y-28,x-12,y-14,c)}else if(q<.31&&li===1){p.oval(x+w/2,y-14,9,7,c);p.r(x+w/2-6,y-10,1,11,c);p.r(x+w/2+5,y-10,1,11,c)}
      for(let wy=y+7;wy<H-5;wy+=8)for(let wx=x+4;wx<x+w-5;wx+=7)if(R()<.42*det)p.r(wx,wy,3,4,R()<(phase===0?.16:.03)?lit:lo);
      if(R()<.4){const hx=x+R()*w,hy=y+R()*h*.6;p.disc(hx,hy,4+R()*5|0,li<2?LY[li-1]||SKIES[phase][3]:LY[1])}
      x+=w+(R()*12|0)}});
}
function snowPass(g,W,H,depth){const im=g.getImageData(0,0,W,H),d=im.data;
  for(let x=0;x<W;x++){let prev=0;for(let y=0;y<H-1;y++){const a=d[(y*W+x)*4+3];if(a>200&&prev<50){const t=depth+(vnoise(x/5,y/40)*4|0);for(let k=0;k<t&&y+k<H;k++){const i=((y+k)*W+x)*4;if(d[i+3]<200)break;const s=k===0?1:k>=t-2?.78:.93;d[i]=228*s;d[i+1]=237*s;d[i+2]=243*s}}prev=a}}
  g.putImageData(im,0,0)}
// ---- small icons ----
const ICONS={
  food:['..kkkkkk..','.kllllllk.','.kwwwwwwk.','.krrrrrrk.','.krwwrrrk.','.krwwrrrk.','.krrrrrrk.','.kwwwwwwk.','.kllllllk.','..kkkkkk..'],
  water:['....kk....','...kbbk...','...kbbk...','..kbbbbk..','.kbwbbbbk.','.kbwbbbbk.','.kbbbbbbk.','.kbbbbBBk.','..kBBBBk..','...kkkk...'],
  meds:['..kkkkkk..','..k....k..','kkkkkkkkkk','kwwwrrwwwk','kwwwrrwwwk','kwrrrrrrwk','kwrrrrrrwk','kwwwrrwwwk','kwwwrrwwwk','kkkkkkkkkk'],
  ammo:['..kk..kk..','.kookkook.','.kookkook.','.kyykkyyk.','.kyykkyyk.','.kyykkyyk.','.kyykkyyk.','.kyykkyyk.','.kYYkkYYk.','.kkkkkkkk.'],
  parts:['...k..k...','.kkgkkgkk.','.kggggggk.','kkgGkkGgkk','.kgk..kgk.','.kgk..kgk.','kkgGkkGgkk','.kggggggk.','.kkgkkgkk.','...k..k...'],
  air:['..kkkkkk..','.kaaaaaak.','kakkaakkak','kaaakkaaak','kaakwwkaak','kaakwwkaak','kaaakkaaak','kakkaakkak','.kaaaaaak.','..kkkkkk..'],
  power:['.....kkk..','....kyyk..','...kyyk...','..kyyk....','.kyyyykk..','.kkkyyyyk.','....kyyk..','...kyyk...','..kyyk....','..kkk.....'],
  door:['.kkkkkkkk.','.kssssssk.','.kskkkksk.','.kssssssk.','.kssssyyk.','.kssssyyk.','.kssssssk.','.kskkkksk.','.kssssssk.','.kkkkkkkk.'],
  heart:['..........','.kkk..kkk.','krrrkkrrrk','krwrrrrrrk','krrrrrrrrk','.krrrrrrk.','..krrrrk..','...krrk...','....kk....','..........'],
  feud:['..........','.kkk..kkk.','kggkw.kggk','kggwk.kggk','kgggkwkggk','.kggwkggk.','..kgkwgk..','...kwkk...','....kk....','..........'],
  hour:['kkkkkkkkkk','.kssssssk.','..kwwwwk..','...kyyk...','....kk....','....kk....','...kwyk...','..kyyyyk..','.kssssssk.','kkkkkkkkkk'],
};
const IPAL={k:'#1d1310',l:'#c9d0c4',w:'#fff3d8',r:'#d0452f',b:'#58b0c4',B:'#357f98',o:'#c98a4a',y:'#f0bb3c',Y:'#b8862a',g:'#b9bdb4',G:'#7d827c',a:'#8fb5a4',s:'#b98a5a'};
// double-size icons with their corners rounded off and a little shading
const iconURL=k=>{const m=ICONS[k],c=mk(20,20),g=c.getContext('2d'),at=(i,j)=>(m[j]&&m[j][i]&&m[j][i]!=='.')?m[j][i]:null;
  for(let j=0;j<10;j++)for(let i=0;i<10;i++){const o=at(i,j);for(const[a,b]of[[0,0],[1,0],[0,1],[1,1]]){const h=at(i+(a?1:-1),j),v=at(i,j+(b?1:-1));let q=o;if(h===v&&h!==o&&at(i-(a?1:-1),j)!==h&&at(i,j-(b?1:-1))!==v)q=h;if(!q)continue;let col=IPAL[q];if(q!=='k'){if(a===0&&b===0&&(at(i-1,j)==='k'||at(i,j-1)==='k'))col=mul(col,1.18);if(a===1&&b===1&&(at(i+1,j)==='k'||at(i,j+1)==='k'))col=mul(col,.8)}g.fillStyle=col;g.fillRect(i*2+a,j*2+b,1,1)}}return c.toDataURL()};
