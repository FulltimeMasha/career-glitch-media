// ===== Blub-a-Dub! ENGLISH LESSON engine (append after scene.html + episode.js; needs window.EP) =====
// Seg kinds: hook, story, word, yourturn, chant, count, game, answer, checklist, praise, reward, nowgo.
// Each seg: {k,t0,t1,p0 (pause start),ev:[t],word,obj,cap,items,choices,ans,num,host}
const L=window.EP;
const SAFE={l:35,r:980,t:220,b:1470};
const WCOL={red:'#FF3B3B',blue:'#3D7BFF',yellow:'#FFD21F'};
function wordCol(w){return WCOL[w]||'#FFFFFF';}
function firstK(k){return L.segs.find(s=>s.k==k);}
function learnedAt(t){const seen=new Set();L.segs.forEach(s=>{if(s.k=='word'&&s.ev&&s.ev.length&&t>=s.ev[0])seen.add(s.word);});return seen;}
function fracLearned(t){const n=(L.words||[]).length||1;return learnedAt(t).size/n;}
function evIdx(sg,t){let i=-1;(sg.ev||[]).forEach((e,k)=>{if(t>=e)i=k;});return i;}

// ---------- objects ----------
function face2(cx,cy,r,mood,t){ // kawaii face on any object
  const bl=mood=='sleepy'?1:blinkAt(t,cx*0.01);
  eye(cx-r*0.32,cy-r*0.05,r*0.16,0,0,bl,mood=='sleepy');eye(cx+r*0.32,cy-r*0.05,r*0.16,0,0,bl,mood=='sleepy');
  blush(cx-r*0.55,cy+r*0.18,r*0.13,r*0.08,0.5);blush(cx+r*0.55,cy+r*0.18,r*0.13,r*0.08,0.5);
  x.strokeStyle=INK;x.lineWidth=Math.max(3,r*0.06);x.lineCap='round';x.beginPath();
  if(mood=='sad')x.arc(cx,cy+r*0.42,r*0.16,1.15*PI,1.85*PI);else if(mood=='sleepy'){x.ellipse(cx,cy+r*0.3,r*0.07,r*0.09,0,0,TAU);}else x.arc(cx,cy+r*0.16,r*0.16,0.15*PI,0.85*PI);x.stroke();}
function starShape(cx,cy,r,ir,n,rot){x.beginPath();for(let i=0;i<n*2;i++){const rr2=i%2?ir:r,a=rot-PI/2+i*PI/n;x.lineTo(cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2);}x.closePath();}
function outline(w){x.strokeStyle=INK;x.lineWidth=w;x.lineJoin='round';x.stroke();}
function hand(cx,cy,R,t,wave){x.save();x.translate(cx,cy);x.rotate(wave?Math.sin(t*6)*0.25:0);const s=R/200;x.scale(s,s);
  x.fillStyle='#FFD3B0';
  [[-75,-150,46,150],[-20,-185,46,180],[35,-175,46,170],[88,-130,42,130]].forEach(f=>{rr(f[0]-f[2]/2,f[1],f[2],f[3]+60,f[2]/2);x.fill();outline(8);});
  x.save();x.translate(-110,10);x.rotate(-0.7);rr(-24,-90,48,120,24);x.fill();outline(8);x.restore();
  rr(-110,-40,220,190,80);x.fill();outline(8);
  x.fillStyle='#FFD3B0';rr(-102,-30,204,60,30);x.fill();
  blush(-40,70,20,12,0.5);blush(40,70,20,12,0.5);x.restore();}
function animal(kind,cx,cy,R,t){const s=R/200;x.save();x.translate(cx,cy+Math.sin(t*2.2)*6);x.scale(s,s);
  if(kind=='dog'){x.fillStyle='#8A5A3C';[[-1],[1]].forEach(([d])=>{x.save();x.translate(d*150,-40);x.rotate(d*(0.25+Math.sin(t*3)*0.08));x.beginPath();x.ellipse(0,60,55,110,0,0,TAU);x.fill();outline(8);x.restore();});
    x.fillStyle='#C98C5E';x.beginPath();x.arc(0,0,165,0,TAU);x.fill();outline(9);x.fillStyle='#F2D2B0';x.beginPath();x.ellipse(0,70,95,72,0,0,TAU);x.fill();
    x.fillStyle=INK;x.beginPath();x.ellipse(0,38,30,22,0,0,TAU);x.fill();face2(0,-20,150,'happy',t);x.fillStyle='#FF6F8E';x.beginPath();x.ellipse(0,110,22,28,0,0,PI);x.fill();}
  if(kind=='cat'){x.fillStyle='#FFB25C';[[-1],[1]].forEach(([d])=>{x.beginPath();x.moveTo(d*60,-130);x.lineTo(d*150,-210);x.lineTo(d*160,-70);x.closePath();x.fill();outline(8);});
    x.beginPath();x.arc(0,0,165,0,TAU);x.fill();outline(9);x.fillStyle='#FF9A3C';[[-60,-130],[0,-150],[60,-130]].forEach(p=>{x.beginPath();x.ellipse(p[0],p[1]+15,12,28,0,0,TAU);x.fill();});
    face2(0,-10,150,'happy',t);x.fillStyle='#FF6F8E';x.beginPath();x.moveTo(-14,22);x.lineTo(14,22);x.lineTo(0,38);x.closePath();x.fill();
    x.strokeStyle=INK;x.lineWidth=5;[-1,1].forEach(d=>{[0,20].forEach(o=>{x.beginPath();x.moveTo(d*70,40+o);x.lineTo(d*175,25+o*1.6);x.stroke();});});}
  if(kind=='cow'){x.fillStyle='#F5E6C8';[[-1],[1]].forEach(([d])=>{x.beginPath();x.moveTo(d*80,-130);x.quadraticCurveTo(d*140,-230,d*95,-250);x.quadraticCurveTo(d*120,-190,d*40,-140);x.fill();outline(7);});
    x.fillStyle='#FFFFFF';[[-1],[1]].forEach(([d])=>{x.save();x.translate(d*175,-60);x.rotate(d*0.4);x.beginPath();x.ellipse(0,0,60,32,0,0,TAU);x.fill();outline(7);x.restore();});
    x.beginPath();x.ellipse(0,-10,160,170,0,0,TAU);x.fill();outline(9);x.fillStyle=INK;x.beginPath();x.ellipse(-80,-90,45,38,0.4,0,TAU);x.fill();x.beginPath();x.ellipse(95,20,32,40,-0.3,0,TAU);x.fill();
    x.fillStyle='#FFB3C7';x.beginPath();x.ellipse(0,95,120,78,0,0,TAU);x.fill();outline(8);x.fillStyle='#C9527A';x.beginPath();x.ellipse(-40,95,14,18,0,0,TAU);x.fill();x.beginPath();x.ellipse(40,95,14,18,0,0,TAU);x.fill();
    eye(-55,-30,26,0,0,blinkAt(t,1.3));eye(55,-30,26,0,0,blinkAt(t,1.3));}
  x.restore();}
function fish(cx,cy,R,col,t,dir){const s=R/200;x.save();x.translate(cx+Math.sin(t*1.6)*8,cy+Math.sin(t*2.1)*8);x.scale(s*(dir||1),s);
  x.fillStyle=col;x.beginPath();x.moveTo(150,0);x.lineTo(250,-90);x.lineTo(250,90);x.closePath();x.fill();outline(9);
  x.beginPath();x.ellipse(0,0,180,130,0,0,TAU);x.fill();outline(9);x.fillStyle='rgba(255,255,255,0.35)';x.beginPath();x.ellipse(-30,-60,90,30,-0.2,0,TAU);x.fill();
  eye(-90,-20,34,-0.5,0,blinkAt(t,cx*0.003));blush(-60,40,22,12,0.5);x.strokeStyle=INK;x.lineWidth=8;x.lineCap='round';x.beginPath();x.arc(-130,30,22,0.2*PI,0.8*PI);x.stroke();x.restore();}
function starfishOne(cx,cy,r,t,k,hl){x.save();x.translate(cx,cy);x.rotate(Math.sin(t*1.5+k)*0.12);x.fillStyle=hl?'#FF9A3C':'#FFB25C';starShape(0,0,r,r*0.5,5,0);x.fill();outline(Math.max(3,r*0.07));
  x.fillStyle='rgba(255,255,255,0.5)';[[0,-r*0.55],[-r*0.5,-r*0.12],[r*0.5,-r*0.12],[-r*0.3,r*0.45],[r*0.3,r*0.45]].forEach(p=>{x.beginPath();x.arc(p[0],p[1],r*0.06,0,TAU);x.fill();});
  face2(0,r*0.05,r*0.55,'happy',t+k);x.restore();}
function starfishN(n,cx,cy,R,t,hlUpTo,showNums){const pos=[];const rows=n<=3?[n]:(n==4?[2,2]:[3,2]);const r=n==1?R*0.75:(n<=3?R*0.42:R*0.36);
  rows.forEach((c,ri)=>{for(let j=0;j<c;j++){pos.push([cx+(j-(c-1)/2)*r*2.15,cy+(ri-(rows.length-1)/2)*r*2.05]);}});
  pos.forEach((p,k)=>{const hl=hlUpTo!=null&&k<=hlUpTo;const pop=hl&&k==hlUpTo?1.12:1;starfishOne(p[0],p[1],r*pop,t,k,hl);if(showNums&&hl){txt(String(k+1),p[0],p[1]-r*1.05,r*0.6,'#FFFFFF',INK,0.2);}});}
function digit(n,cx,cy,R,t){const cols=['#FF6FA5','#5DB8F5','#FFB020','#7ED957','#B57BFF'];x.fillStyle=cols[(n-1)%5];x.beginPath();x.arc(cx,cy,R*0.8,0,TAU);x.fill();outline(R*0.05);txt(String(n),cx,cy+R*0.06,R*1.1,'#FFFFFF',INK,0.14);}
function bubbleBig(cx,cy,R,t,big){const r=big?R*(0.95+0.04*Math.sin(t*3)):R*0.28;x.save();x.fillStyle='rgba(150,215,250,0.45)';x.strokeStyle='#4DA3E8';x.lineWidth=Math.max(5,r*0.06);x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill();x.stroke();
  const g=x.createLinearGradient(cx-r,cy-r,cx+r,cy+r);g.addColorStop(0,'rgba(255,143,178,0.35)');g.addColorStop(0.5,'rgba(255,255,255,0)');g.addColorStop(1,'rgba(93,184,245,0.35)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill();
  x.fillStyle='#fff';x.beginPath();x.ellipse(cx-r*0.4,cy-r*0.45,r*0.22,r*0.12,-0.7,0,TAU);x.fill();face2(cx,cy+r*0.1,r*0.45,'happy',t);x.restore();}
function arrowObj(dir,cx,cy,R,t){const up=dir=='up';const s=up?-1:1;x.save();x.globalAlpha=0.9;x.fillStyle=up?'#7ED957':'#FF8F5C';x.beginPath();x.moveTo(cx-R*0.22,cy-s*R*0.75);x.lineTo(cx+R*0.22,cy-s*R*0.75);x.lineTo(cx+R*0.22,cy+s*R*0.15);x.lineTo(cx+R*0.5,cy+s*R*0.15);x.lineTo(cx,cy+s*R*0.85);x.lineTo(cx-R*0.5,cy+s*R*0.15);x.lineTo(cx-R*0.22,cy+s*R*0.15);x.closePath();x.fill();outline(R*0.04);x.restore();
  const u=(t*0.45)%1;const y0=cy-s*R*0.7,y1=cy+s*R*0.7;const yy=lerp(y0,y1,ease(u));
  if(up)bubbleBig(cx+R*0.62,yy,R*0.6,t,false);else{x.save();x.translate(cx+R*0.62,yy);x.rotate(u*2);shell(0,0,R/70,'#FFB8CF');x.restore();}}
function weather(kind,cx,cy,R,t){
  if(kind=='sunny'){sunShape(cx,cy,R*0.6,t);return;}
  const cs=R/160;const cy2=cy-R*0.2;
  if(kind=='rainy'){x.strokeStyle='#3D7BFF';x.lineWidth=R*0.06;x.lineCap='round';for(let i=0;i<7;i++){const yy=cy2+R*0.25+((t*R*1.6+i*R*0.27)%(R*0.9));const xx=cx-R*0.6+i*R*0.2;x.beginPath();x.moveTo(xx,yy);x.lineTo(xx-R*0.04,yy+R*0.13);x.stroke();}}
  if(kind=='snowy'){for(let i=0;i<8;i++){const yy=cy2+R*0.3+((t*R*0.5+i*R*0.31)%(R*0.85));const xx=cx-R*0.65+i*R*0.19+Math.sin(t*2+i)*R*0.05;x.save();x.translate(xx,yy);x.rotate(t+i);x.strokeStyle='#6FA8E0';x.lineWidth=R*0.03;x.lineCap='round';for(let a=0;a<6;a++){x.rotate(PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(R*0.07,0);x.stroke();}x.restore();}}
  cloudShape(cx,cy2,cs,kind=='snowy'?'#B9CDE6':'#A9B8D0');x.save();x.translate(cx,cy2);face2(0,0,R*0.42,kind=='rainy'?'happy':'happy',t);x.restore();}
function cookie(cx,cy,R,t){x.fillStyle='#E2A35E';x.beginPath();x.arc(cx,cy,R*0.75,0,TAU);x.fill();outline(R*0.04);x.fillStyle='#6B3E26';[[-0.35,-0.3],[0.3,-0.4],[0.05,0.05],[-0.4,0.3],[0.4,0.25],[0,0.5]].forEach(p=>{x.beginPath();x.arc(cx+p[0]*R,cy+p[1]*R,R*0.08,0,TAU);x.fill();});face2(cx,cy,R*0.45,'happy',t);}
function heart(cx,cy,R,t){const p=1+0.06*Math.sin(t*5);x.save();x.translate(cx,cy);x.scale(p,p);shapeDraw('heart',0,0,R*0.8,'#FF4B6B');x.restore();face2(cx,cy-R*0.05,R*0.4,'happy',t);}
function apple(cx,cy,R,t){x.fillStyle='#7A4A2A';rr(cx-R*0.05,cy-R*0.85,R*0.1,R*0.3,R*0.05);x.fill();x.fillStyle='#4CC36A';x.beginPath();x.ellipse(cx+R*0.2,cy-R*0.72,R*0.22,R*0.1,-0.5,0,TAU);x.fill();
  x.fillStyle=rg(cx,cy,R*0.78,[[0,'#FF7A7A'],[0.6,'#FF3B3B'],[1,'#D81F2C']]);x.beginPath();x.moveTo(cx,cy-R*0.5);x.bezierCurveTo(cx+R*0.9,cy-R*0.9,cx+R*0.95,cy+R*0.55,cx,cy+R*0.75);x.bezierCurveTo(cx-R*0.95,cy+R*0.55,cx-R*0.9,cy-R*0.9,cx,cy-R*0.5);x.fill();outline(R*0.04);face2(cx,cy+R*0.05,R*0.5,'happy',t);}
function ball(cx,cy,R,t){x.save();x.translate(cx,cy+Math.abs(Math.sin(t*3))*-R*0.08);x.fillStyle=rg(0,0,R*0.72,[[0,'#8FB5FF'],[0.6,'#3D7BFF'],[1,'#2457C9']]);x.beginPath();x.arc(0,0,R*0.72,0,TAU);x.fill();outline(R*0.04);
  x.strokeStyle='#FFFFFF';x.lineWidth=R*0.07;x.beginPath();x.arc(0,0,R*0.72,-0.2*PI,0.2*PI);x.stroke();x.beginPath();x.arc(0,0,R*0.72,0.8*PI,1.2*PI);x.stroke();face2(0,0,R*0.45,'happy',t);x.restore();}
function bigStar(cx,cy,R,t){x.save();x.translate(cx,cy);x.rotate(Math.sin(t*1.5)*0.08);x.fillStyle=rg(0,0,R*0.8,[[0,'#FFF3A0'],[0.6,'#FFD21F'],[1,'#F2B400']]);starShape(0,0,R*0.85,R*0.42,5,0);x.fill();outline(R*0.04);face2(0,R*0.05,R*0.4,'happy',t);x.restore();}
function banana(cx,cy,R,t){x.save();x.translate(cx,cy);x.rotate(-0.3+Math.sin(t*2)*0.05);x.fillStyle='#FFE14D';x.beginPath();x.moveTo(-R*0.85,-R*0.25);x.quadraticCurveTo(0,R*1.25,R*0.85,-R*0.35);x.quadraticCurveTo(0,R*0.15,-R*0.85,-R*0.25);x.fill();outline(R*0.04);
  x.fillStyle='#7A5A2A';x.beginPath();x.arc(R*0.85,-R*0.36,R*0.05,0,TAU);x.fill();x.beginPath();x.arc(-R*0.85,-R*0.26,R*0.05,0,TAU);x.fill();face2(0,R*0.38,R*0.3,'happy',t);x.restore();}
function carrot(cx,cy,R,t){x.save();x.translate(cx,cy);x.rotate(0.5);x.fillStyle='#4CC36A';[-1,0,1].forEach(d=>{x.beginPath();x.ellipse(d*R*0.12,-R*0.78,R*0.07,R*0.22,d*0.4,0,TAU);x.fill();});
  x.fillStyle='#FF8F2B';x.beginPath();x.moveTo(-R*0.42,-R*0.55);x.quadraticCurveTo(0,-R*0.75,R*0.42,-R*0.55);x.quadraticCurveTo(R*0.2,R*0.4,0,R*0.9);x.quadraticCurveTo(-R*0.2,R*0.4,-R*0.42,-R*0.55);x.closePath();x.fill();outline(R*0.04);x.strokeStyle='rgba(160,70,0,0.6)';x.lineWidth=R*0.025;[[-0.2,-0.2],[0.1,0.15],[-0.08,0.45]].forEach(p=>{x.beginPath();x.moveTo(p[0]*R,p[1]*R);x.lineTo(p[0]*R+R*0.14,p[1]*R+R*0.02);x.stroke();});x.restore();face2(cx-R*0.05,cy-R*0.05,R*0.32,'happy',t);}
function bread(cx,cy,R,t){x.fillStyle='#D9954A';x.beginPath();x.moveTo(cx-R*0.7,cy+R*0.6);x.lineTo(cx-R*0.7,cy-R*0.15);x.bezierCurveTo(cx-R*0.95,cy-R*0.85,cx+R*0.95,cy-R*0.85,cx+R*0.7,cy-R*0.15);x.lineTo(cx+R*0.7,cy+R*0.6);x.closePath();x.fill();outline(R*0.04);
  x.fillStyle='#FCE7C2';x.beginPath();x.moveTo(cx-R*0.58,cy+R*0.5);x.lineTo(cx-R*0.58,cy-R*0.12);x.bezierCurveTo(cx-R*0.78,cy-R*0.7,cx+R*0.78,cy-R*0.7,cx+R*0.58,cy-R*0.12);x.lineTo(cx+R*0.58,cy+R*0.5);x.closePath();x.fill();face2(cx,cy,R*0.42,'happy',t);}
function bigFace(part,cx,cy,R,t,mood){const m=mood||'happy';x.fillStyle=m=='sad'?'#B8D4FF':(m=='sleepy'?'#E3D4FF':'#FFD98A');x.beginPath();x.arc(cx,cy,R*0.8,0,TAU);x.fill();outline(R*0.04);
  const bl=m=='sleepy'?1:blinkAt(t,0.3);eye(cx-R*0.28,cy-R*0.12,R*0.13,0,0,bl,m=='sleepy');eye(cx+R*0.28,cy-R*0.12,R*0.13,0,0,bl,m=='sleepy');
  x.fillStyle='#FF9E7A';x.beginPath();x.ellipse(cx,cy+R*0.1,R*0.09,R*0.07,0,0,TAU);x.fill();blush(cx-R*0.48,cy+R*0.18,R*0.1,R*0.06,0.55);blush(cx+R*0.48,cy+R*0.18,R*0.1,R*0.06,0.55);
  x.strokeStyle=INK;x.lineWidth=R*0.045;x.lineCap='round';x.beginPath();
  if(m=='sad'){x.arc(cx,cy+R*0.5,R*0.17,1.15*PI,1.85*PI);x.stroke();x.fillStyle='#5DB8F5';const ty=cy+R*0.05+((t*0.6)%1)*R*0.2;x.beginPath();x.ellipse(cx+R*0.3,ty,R*0.04,R*0.06,0,0,TAU);x.fill();}
  else if(m=='sleepy'){x.ellipse(cx,cy+R*0.38,R*0.07,R*0.1,0,0,TAU);x.stroke();zzz(t,cx+R*0.5,cy-R*0.35,R/110);}
  else{x.arc(cx,cy+R*0.28,R*0.22,0.15*PI,0.85*PI);x.stroke();}
  if(part=='eyes'||part=='nose'){const p=0.5+0.5*Math.sin(t*6);x.strokeStyle=`rgba(255,111,165,${0.6+0.4*p})`;x.lineWidth=R*0.04;x.setLineDash([R*0.06,R*0.05]);x.beginPath();
    if(part=='eyes'){x.ellipse(cx,cy-R*0.12,R*0.52,R*0.24,0,0,TAU);}else x.arc(cx,cy+R*0.1,R*0.18,0,TAU);x.stroke();x.setLineDash([]);
    const ay=part=='eyes'?cy-R*0.45:cy-R*0.15;arrowHead(cx+R*0.95,ay+Math.sin(t*5)*8,PI+0.4,R*0.12,'#FF6FA5');}}
function palette(cx,cy,R,t){x.fillStyle='#F5DEB3';x.beginPath();x.ellipse(cx,cy,R*0.9,R*0.7,-0.2,0,TAU);x.fill();outline(R*0.04);x.fillStyle='rgba(58,34,64,0.25)';x.beginPath();x.arc(cx+R*0.45,cy+R*0.25,R*0.13,0,TAU);x.fill();
  [['#FF3B3B',-0.5,-0.3],['#3D7BFF',0,-0.45],['#FFD21F',0.45,-0.25],['#7ED957',-0.55,0.2]].forEach(c=>{x.fillStyle=c[0];x.beginPath();x.arc(cx+c[1]*R,cy+c[2]*R,R*0.15,0,TAU);x.fill();});}
function obj(name,cx,cy,R,t,opt){opt=opt||{};const [k,a]=String(name).split(':');x.save();
  switch(k){
    case 'apple':apple(cx,cy,R,t);break;case 'ball':ball(cx,cy,R,t);break;case 'star':bigStar(cx,cy,R,t);break;case 'palette':palette(cx,cy,R,t);break;
    case 'dog':case 'cat':case 'cow':animal(k,cx,cy,R*0.95,t);break;
    case 'hand':hand(cx,cy+R*0.15,R*0.95,t,true);break;case 'cookie':cookie(cx,cy,R,t);break;case 'heart':heart(cx,cy,R,t);break;
    case 'face':if(['happy','sad','sleepy'].includes(a))bigFace(null,cx,cy,R,t,a);else bigFace(a,cx,cy,R,t,'happy');break;
    case 'banana':banana(cx,cy,R,t);break;case 'carrot':carrot(cx,cy,R,t);break;case 'bread':bread(cx,cy,R,t);break;
    case 'starfish':starfishN(+a,cx,cy,R,t,opt.hl,opt.nums);break;case 'digit':digit(+a,cx,cy,R,t);break;
    case 'bubble':bubbleBig(cx,cy,R*0.8,t,a=='big');break;
    case 'fish':if(a=='pair'){fish(cx-R*0.3,cy-R*0.1,R*0.6,'#5DB8F5',t,1);fish(cx+R*0.62,cy+R*0.35,R*0.2,'#FF8F5C',t,1);}else fish(cx,cy,a=='big'?R*0.8:R*0.25,a=='big'?'#5DB8F5':'#FF8F5C',t,1);break;
    case 'arrow':if(a=='both'){arrowObj('up',cx-R*0.45,cy,R*0.6,t);arrowObj('down',cx+R*0.35,cy,R*0.6,t);}else arrowObj(a,cx-R*0.15,cy,R*0.95,t);break;
    case 'weather':weather(a,cx,cy,R,t);break;
  }x.restore();}

// ---------- UI pieces ----------
function card(cx,cy,w,h,a,col){if(a<=0)return;x.save();x.globalAlpha=a;x.fillStyle='rgba(58,34,64,0.18)';rr(cx-w/2+6,cy-h/2+12,w,h,60);x.fill();x.fillStyle=col||'rgba(255,255,255,0.92)';rr(cx-w/2,cy-h/2,w,h,60);x.fill();x.strokeStyle='#FFDB5C';x.lineWidth=10;rr(cx-w/2,cy-h/2,w,h,60);x.stroke();x.restore();}
function bigWord(w,cx,cy,t,t0,size,col){if(!w)return;const u=t0!=null?(t-t0):1;if(u<0)return;size=fitSize(w,size,900);const sc=t0!=null?back(cl(u/0.4,0,1)):1;x.save();x.translate(cx,cy);x.scale(sc,sc);txt(w,0,0,size,col||'#FFFFFF',INK,0.16);x.restore();}
function wordChips(t){const ws=L.words||[];if(!ws.length)return;const ln=learnedAt(t);const sz=ws.length>4?30:36;x.font=`700 ${sz}px Fred`;const pads=ws.map(w=>x.measureText(w).width+sz*1.2);const gap=14;let tw=pads.reduce((a,b)=>a+b,0)+gap*(ws.length-1);
  const sc=tw>900?900/tw:1;x.save();x.translate(540,288);x.scale(sc,sc);let xx=-tw/2;
  ws.forEach((w,i)=>{const pw=pads[i];const on=ln.has(w);x.fillStyle=on?'#FF6FA5':'rgba(255,255,255,0.75)';rr(xx,-sz*0.85,pw,sz*1.7,sz*0.85);x.fill();txt(on?w:'?',xx+pw/2,2,sz,on?'#FFFFFF':'#9AA8B8',null);xx+=pw+gap;});x.restore();}
function earIcon(cx,cy,r,t){x.save();x.translate(cx,cy);const p=1+0.08*Math.sin(t*8);x.scale(p,p);x.fillStyle='#FF6FA5';x.beginPath();x.arc(0,0,r,0,TAU);x.fill();
  // mic
  x.fillStyle='#FFFFFF';rr(-r*0.22,-r*0.55,r*0.44,r*0.7,r*0.22);x.fill();x.strokeStyle='#FFFFFF';x.lineWidth=r*0.1;x.lineCap='round';x.beginPath();x.arc(0,-r*0.05,r*0.38,0.1*PI,0.9*PI);x.stroke();x.beginPath();x.moveTo(0,r*0.33);x.lineTo(0,r*0.55);x.stroke();
  for(let k=1;k<=2;k++){x.globalAlpha=0.5+0.5*Math.sin(t*8-k);x.beginPath();x.arc(0,-r*0.1,r*(0.55+k*0.22),-0.35*PI,-0.05*PI);x.stroke();x.beginPath();x.arc(0,-r*0.1,r*(0.55+k*0.22),-0.95*PI,-0.65*PI);x.stroke();}x.restore();}
function notes(t,a){x.save();x.globalAlpha=a;const r=rng(8);for(let i=0;i<8;i++){const ph=r();const u=((t*0.35+ph)%1);const nx=90+r()*900,ny=1150-u*800;x.globalAlpha=a*Math.sin(u*PI);x.fillStyle=['#FF6FA5','#FFDB5C','#FFFFFF','#5DB8F5'][i%4];x.beginPath();x.ellipse(nx,ny,16,12,-0.4,0,TAU);x.fill();x.fillRect(nx+11,ny-58,6,58);x.fillRect(nx+11,ny-58,26,8);}x.restore();}

// ---------- characters ----------
const MINI={bulya:1.35,osmi:1.15,crab:1.15,turtle:1.4};
function host(sg){return sg.host||L.host;}
function drawCast(t,mode,sg){const h=host(sg);const others=ALL.filter(n=>n!=h);const k=sg.k;
  const happy=['praise','reward','answer','checklist'].includes(k);
  if(mode=='stage'){const hp={x:540,y:k=='hook'?1090:930};const tg={x:540,y:600};
    others.forEach((nm,j)=>{const sl=SLOTS[j];const sx=sl[0],sy=sl[1]-(nm=='bulya'?60:0);const FP=happy?{dy:-Math.abs(Math.sin((t-sg.t0)*6+j))*30}:{};drawChar(nm,t,sx,sy,FSC[nm],tg,{happy,bounce:false},FP,false);});
    const P=(happy||k=='hook')?{dy:-Math.abs(Math.sin((t-sg.t0)*5))*40}:{rot:Math.sin(t*1.3)*0.04};
    drawChar(h,t,hp.x,hp.y,HSC[h]*(k=='hook'?1.05:1),{x:540,y:1500},{happy:happy||k=='hook',wave:k=='hook'||k=='reward',bounce:false},P,true);}
  else{ // lesson mode: host small bottom-left, one friend bottom-right
    const tg={x:540,y:700};const fr=others[0];
    const FP=happy?{dy:-Math.abs(Math.sin((t-sg.t0)*6))*24}:{};
    drawChar(fr,t,905,1405-(fr=='bulya'?30:0),MINI[fr]*0.85,tg,{happy,bounce:false},FP,false);
    const P=happy?{dy:-Math.abs(Math.sin((t-sg.t0)*5))*30}:{rot:Math.sin(t*1.6)*0.05,dy:Math.sin(t*2)*6};
    drawChar(h,t,165,1360-(h=='bulya'?20:0),MINI[h],tg,{happy:true,wave:k=='yourturn'&&t>=(sg.p0||1e9),bounce:false},P,true);}}

// ---------- frame ----------
function renderLesson(t){
  const si=segIdx(t),sg=L.segs[si],k=sg.k;x.setTransform(1,0,0,1,0,0);
  let zoom=1+0.004*Math.sin(t*TAU*0.4);if(k=='hook')zoom+=0.08*(1-ease(t/3));
  x.setTransform(zoom,0,0,zoom,W/2*(1-zoom),H/2*(1-zoom));
  background(t);
  if(L.fix=='gray'){const g=1-fracLearned(t);if(g>0.01){x.save();x.globalCompositeOperation='saturation';x.fillStyle=`rgba(128,128,128,${g})`;x.fillRect(0,0,W,H);x.restore();}}
  const stage=['hook','story','reward','praise'].includes(k);
  if(k!='nowgo')drawCast(t,stage?'stage':'lesson',sg);
  x.setTransform(1,0,0,1,0,0);
  const A=win(t,sg.t0,sg.t1,0.25);
  // ---- per kind ----
  if(k=='hook'){letters(L.title[0].replace(/ /g,'  '),540,380,150,t,['#FFFFFF'],0);letters(L.title[1].replace(/ /g,'  '),540,540,fitSize(L.title[1]+'  ',150,940),t,['#FFDB5C'],0.12);
    const ob=L.hookObj;x.save();const u=cl(t/0.5,0,1);obj(ob,790,820,170*back(u),t);x.restore();pill(L.hookPill,540,690,42,cl((t-0.3)/0.3,0,1),'#FF6FA5','#fff');}
  if(k=='story'){capBox(sg.cap,1215,A);if(sg.obj){card(540,560,520,360,A);x.save();x.globalAlpha=A;obj(sg.obj,540,560,150,t);x.restore();}else if(L.fix=='gray'){pill('?',540,560,90,A,'#FFFFFF');}}
  if(k=='word'||k=='yourturn'||k=='count'){
    card(540,690,760,600,A);x.save();x.globalAlpha=A;
    const ei=evIdx(sg,t);
    if(k=='count')obj(sg.obj,540,690,250,t,{hl:ei,nums:true});else obj(sg.obj,540,690,250,t);x.restore();
    if(sg.num&&k!='count'){x.save();x.globalAlpha=A;digit(sg.num,830,450,95,t);x.restore();}
    const col=wordCol(sg.word);
    if(k=='word'){const e0=(sg.ev||[])[0];if(e0!=null&&t>=e0){const pul=(sg.ev[1]!=null&&t>=sg.ev[1])?1+0.08*Math.max(0,1-(t-sg.ev[1])/0.4):1;x.save();x.translate(540,1120);x.scale(pul,pul);bigWord(sg.word,0,0,t,e0,170,col);x.restore();burst(540,1120,e0,t,'#FFDB5C');}
      else bigWord('…',540,1120,t,null,120,'#FFFFFF');
      pill(sg.cap,540,1290,40,A,'#FFFFFF');}
    if(k=='yourturn'){const p0=sg.p0||sg.t1;pill(sg.cap||'Your turn! Say it:',540,410,46,A,'#FFDB5C');bigWord(sg.word,540,1120,t,null,170,col);
      if(t>=p0-0.1){const u=cl((t-p0)/(sg.t1-p0-0.2),0,1);x.save();x.globalAlpha=A;ring(540,1290,62,1-u,'#FF6FA5');earIcon(540,1290,44,t);x.restore();
        txt('Say it!',540,1385,48,'#FFFFFF',INK,0.18);}}
    if(k=='count'){const ei2=evIdx(sg,t);if(ei2>=0)bigWord(String(ei2+1),540,1120,t,sg.ev[ei2],190,'#FFDB5C');pill('Count with me!',540,410,46,A,'#FFDB5C');}
  }
  if(k=='chant'){x.save();x.globalAlpha=A;const it=sg.items||[];const n=it.length;const ei=evIdx(sg,t);pill("Let's sing!",540,380,52,1,'#FF6FA5','#fff');notes(t,A);
    it.forEach((p,i)=>{const cols=n<=3?n:2;const rr2=n<=3?0:Math.floor(i/2);const ci=n<=3?i:i%2;const cw=n<=3?300:400;const cx=540+(ci-(cols-1)/2)*cw;const cy=n<=3?760:620+rr2*420;
      const act=i==ei;const sc=act?1.15+0.05*Math.sin(t*8):0.9;x.save();x.translate(cx,cy);x.scale(sc,sc);card(0,0,n<=3?270:360,n<=3?380:380,1,act?'#FFF6C8':'rgba(255,255,255,0.85)');obj(p[1],0,-40,n<=3?100:115,t);
      txt(sg.nums?p[0]:p[0],0,n<=3?120:130,fitSize(p[0],60,n<=3?240:320),act?wordCol(p[0])=='#FFFFFF'?'#FF6FA5':wordCol(p[0]):INK,act?INK:null,0.12);x.restore();});
    x.restore();if(ei>=0)burst(540,n<=3?760:820,sg.ev[ei],t,'#FFDB5C');}
  if(k=='game'||k=='answer'){x.save();x.globalAlpha=A;const ch=sg.choices||[];const n=ch.length;const p0=sg.p0||sg.t1;
    if(k=='game')pill('Quick game!',540,360,46,1,'#FFDB5C');
    capBox(sg.cap||firstQ(si),470,1,'#FFFFFF',INK,52);
    const e0=(sg.ev||[])[0];const rev=k=='answer'&&e0!=null&&t>=e0-0.15;
    ch.forEach((c,i)=>{const cw=n==1?600:(n==2?430:310);const cx=540+(i-(n-1)/2)*cw;const cy=820;const isA=i==sg.ans;
      let sc=1,al=1;if(rev){if(isA)sc=1+0.15*back(cl((t-e0+0.15)/0.4,0,1));else al=0.35;}
      x.save();x.globalAlpha=A*al;x.translate(cx,cy);x.scale(sc,sc);card(0,0,cw-30,n==1?560:420,1,rev&&isA?'#EFFFF0':'rgba(255,255,255,0.9)');obj(c,0,0,n==1?230:(n==2?160:120),t);x.restore();
      if(rev&&isA){check(cx+cw/2-60,cy-170,46,cl((t-e0)/0.3,0,1),'#3CC46A');burst(cx,cy,e0,t,'#7ED957');}});
    if(k=='game'&&t>=p0-0.1){const u=cl((t-p0)/(sg.t1-p0-0.2),0,1);ring(540,1170,70,1-u,'#FF6FA5');txt('?',540,1175,90,'#FFFFFF',INK,0.18);txt('Think… and say it!',540,1300,46,'#FFFFFF',INK,0.18);}
    if(rev)bigWord(sg.word,540,1170,t,e0,150,wordCol(sg.word));x.restore();}
  if(k=='checklist'){const items=sg.items||[];const a=win(t,sg.t0,sg.t1+0.4,0.3);if(a>0){const rh=items.length>4?118:140;const h=150+items.length*rh;x.save();x.globalAlpha=a;x.translate(540,360+h/2);
    x.fillStyle='rgba(58,34,64,0.2)';rr(-436,-h/2+10,880,h,50);x.fill();x.fillStyle='#FFFFFF';rr(-440,-h/2,880,h,50);x.fill();txt("Let's say them all!",0,-h/2+64,52,'#FF6FA5',null);
    items.forEach((it,i)=>{const y=-h/2+150+i*rh+rh/2-50;const ct=(sg.ev||[])[i];const ca=ct!=null?cl((t-ct)/0.3,0,1):0;x.fillStyle=ca>0?'#FFF1F6':'#F3F7FB';rr(-400,y-rh*0.42,800,rh*0.84,rh*0.42);x.fill();
      x.save();obj(it[1],-320,y,rh*0.32,t);x.restore();const wc=wordCol(it[0]);txt(it[0],-220,y+2,fitSize(it[0],ca>0?66:56,420),wc=='#FFFFFF'?INK:wc,wc=='#FFFFFF'?null:INK,0.1,'left',700);check(320,y,34,ca,'#3CC46A');});x.restore();}}
  if(k=='praise'){burst(540,560,sg.t0,t,'#FFDB5C');x.save();x.globalAlpha=A;star(540,500,70*back((t-sg.t0)/0.4),'#FFDB5C',Math.sin(t*3)*0.2);x.restore();capBox(sg.cap,650,A,'#FFDB5C',INK,56);}
  if(k=='reward'){stickerBadge(t,sg.t0,540,560);pill('You did it!',540,320,60,cl((t-sg.t0)/0.3,0,1),'#FF6FA5','#fff');capBox(sg.cap,1215,A,'#FFFFFF',INK,42);burst(540,560,sg.t0,t,'#FF8FB2');}
  if(k=='nowgo'){const u=t-sg.t0;const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#FFE3EE');g.addColorStop(1,'#FFF6C8');x.fillStyle=g;x.fillRect(0,0,W,H);
    const r=rng(21);for(let i=0;i<30;i++){const bx=r()*W,by=(r()*H-t*40*(0.5+r()))%H;bubble(bx,by<0?by+H:by,6+r()*12,0.6);}
    letters('Now go…',540,400,150,t,['#FF6FA5'],sg.t0);capBox(sg.cap,590,cl(u/0.4,0,1),'#FFFFFF',INK,50);
    const lastWord=(L.words||[]).length?firstK('word'):null;if(L.cover&&L.cover.obj){x.save();obj(L.cover.obj,540,890,150*back(cl((u-0.2)/0.5,0,1)),t);x.restore();}
    const bp={x:540+Math.sin(t*1.5)*40,y:1110+Math.sin(t*2.4)*12};const wm2={bounce:true,happy:true,wave:true};
    drawOsmi(t,190,1300,1.15,bp,wm2);drawTurtle(t,420,1345,1.25,bp,wm2);drawCrab(t,890,1310,1.15,bp,wm2);window._noTalk=true;drawBulya(t,{x:665,y:1290+Math.sin(t*2.4)*10},1.45,0,{wave:true,happy:true});window._noTalk=false;
    txt('Bye-bye!',540,1440,66,'#3A2240',null,0.15,'center',700);}
  if(!['hook','nowgo','reward'].includes(k))wordChips(t);
  // gentle transitions
  const s1=L.segs[1];bubbleWipe(t,s1.t0-0.45);const ck=firstK('checklist');if(ck)bubbleWipe(t,ck.t0-0.45);const ng=firstK('nowgo');if(ng)bubbleWipe(t,ng.t0-0.45);
}
function firstQ(si){for(let i=si;i>=0;i--)if(L.segs[i].k=='game')return L.segs[i].cap;return '';}
window.renderFrame=renderLesson;

// ---------- covers: one big object + one word ----------
function renderEpCover(){blinkAt=()=>0;setSize(1080,1920);const t=2.05;background(t);
  x.fillStyle='rgba(255,255,255,0.35)';x.beginPath();x.arc(540,820,380,0,TAU);x.fill();
  obj(L.cover.obj,540,830,330,t);sparkle(170,560,34,'#FFDB5C');sparkle(900,1080,28,'#fff');sparkle(920,560,22,'#FFDB5C');
  const w=L.cover.word;const col=wordCol(w.toLowerCase().replace(/[^a-z]/g,''));txt(w,540,330,fitSize(w,230,900),col=='#FFFFFF'?'#FFDB5C':col,'#3A2240',0.17);
  pill('Learn English with Bulya',540,1330,50,1,'#FF6FA5','#fff');}
function renderEpThumb(v){blinkAt=()=>0;setSize(1280,720);waterBg(1280,720,0,640);const t=2.05;
  if(v==1){x.fillStyle='rgba(255,255,255,0.35)';x.beginPath();x.arc(900,370,300,0,TAU);x.fill();obj(L.cover.obj,900,380,270,t);
    drawChar(L.host,1.234,250,560,L.host=='bulya'?1.6:1.3,{x:900,y:380},{happy:true,wave:true},{},false);x.setTransform(1,0,0,1,0,0);
    txt(L.thumb[0],330,150,fitSize(L.thumb[0],130,560),'#FFFFFF','#3A2240',0.18);txt(L.thumb[1],330,300,fitSize(L.thumb[1],130,580),'#FFDB5C','#3A2240',0.18);}
  else{const tg={x:640,y:380};x.fillStyle='rgba(255,255,255,0.3)';x.beginPath();x.arc(300,400,250,0,TAU);x.fill();obj(L.coverB||L.cover.obj,300,410,215,t);drawChar(L.host,1.234,1110,520,L.host=='bulya'?1.6:1.3,tg,{happy:true,wave:true},{},false);x.setTransform(1,0,0,1,0,0);
    sparkle(600,620,26,'#FFDB5C');txt(L.thumbB[0],820,170,fitSize(L.thumbB[0],140,620),'#FFFFFF','#3A2240',0.18);txt(L.thumbB[1],820,320,fitSize(L.thumbB[1],120,640),'#FFDB5C','#3A2240',0.18);}}
window.renderEpCover=renderEpCover;window.renderEpThumb=renderEpThumb;
