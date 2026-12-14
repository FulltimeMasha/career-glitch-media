// ===== Blub-a-Dub! generic episode engine (append after scene.html script; needs window.EP) =====
// EP = {id, fmt, host, theme, prop, dur, title:[l1,l2], hookPill, sticker:[a,b], blocks:N, wake:{}, env:[...30fps], segs:[{k,t0,t1,cap,move,n,of,label,easy,color,ev:[t],evt:[s],items,lines,vis,host,block,amp}]}
const E=window.EP;
talk=function(t){if(window._noTalk)return 0;const v=E.env[Math.round(t*30)]||0;return cl(v,0,1);};
const SLOTS=[[205,1335],[505,1420],[842,1390]];
const HSC={bulya:2.7,osmi:2.3,crab:2.4,turtle:2.4};
const FSC={bulya:1.7,osmi:1.5,crab:1.45,turtle:1.55};
const ALL=['bulya','osmi','crab','turtle'];
const HOSTP={x:540,y:900};
const ROUNDS=E.segs.filter(s=>s.k=='round');
const NR=Math.max(1,...ROUNDS.map(s=>s.n||1));
function segIdx(t){let i=0;while(i<E.segs.length-1&&t>=E.segs[i+1].t0)i++;return i;}
function firstSeg(k){return E.segs.find(s=>s.k==k);}
function demoEv(sg){const a=[];for(let u=sg.t0+0.8;u<sg.t1-0.4;u+=1.6)a.push(u);return a;}
function evs(sg){return (sg.ev&&sg.ev.length)?sg.ev:(sg.k=='demo'?demoEv(sg):[]);}
function repState(sg,t){const ev=evs(sg);let i=-1;for(let k=0;k<ev.length;k++)if(t>=ev[k])i=k;let ph=0;
  if(i>=0){const nx=i+1<ev.length?ev[i+1]:ev[i]+(ev.length>1?(ev[ev.length-1]-ev[0])/(ev.length-1):1.4);ph=cl((t-ev[i])/Math.max(0.3,nx-ev[i]),0,1);}
  return{i,ph,n:ev.length,ev};}
function roundFrac(sg,t){if(t<sg.t0)return 0;if(t>=sg.t1)return 1;const ev=sg.ev||[];if(!ev.length)return cl((t-sg.t0)/(sg.t1-sg.t0),0,1);let c=0;ev.forEach(e=>{if(t>=e)c++;});return c/ev.length;}
function progress(t){if(!ROUNDS.length)return 0;let s=0;ROUNDS.forEach(r=>s+=roundFrac(r,t));return s/ROUNDS.length;}
function roundsBy(n){return ROUNDS.filter(r=>r.n==n);}
function nFrac(n,t){const rs=roundsBy(n);if(!rs.length)return 0;let s=0;rs.forEach(r=>s+=roundFrac(r,t));return s/rs.length;}

// ---------- poses ----------
function pose(move,rs,t,amp){const ph=rs.ph,i=Math.max(0,rs.i),on=rs.i>=0;const s=on?Math.sin(ph*PI):0;
  switch(move){
    case 'reach':return{sy:1+0.24*s*amp,sx:1-0.06*s*amp,dy:-36*s*amp};
    case 'sidebend':return{rot:(i%2?1:-1)*0.4*s*amp};
    case 'jump':{const land=on&&(ph<0.1||ph>0.92)?0.1:0;return{dy:-150*s*amp,sy:1+0.06*s-land,sx:1+land*0.6};}
    case 'starjump':return{dy:-130*s*amp,sx:1+0.22*s*amp};
    case 'clap':return{dy:-22*s*amp,sx:1-0.07*s,clap:on&&ph<0.35};
    case 'squat':return{sy:1-0.28*s*amp,sx:1+0.13*s*amp};
    case 'spin':return{rot:on?TAU*ease(ph):0,dy:-26*s*amp};
    case 'shake':return on?{rot:Math.sin(t*30)*0.15*amp,dx:Math.sin(t*30)*12*amp}:{};
    case 'stomp':return{dy:-55*Math.abs(s)*amp,rot:(i%2?1:-1)*0.12*s*amp,sx:1+(on&&ph<0.12?0.08:0)};
    case 'dance':return{rot:Math.sin(t*7)*0.22*amp,dy:-Math.abs(Math.sin(t*7))*45*amp};
    case 'crabwalk':{const pos=on?((i%2?1:-1)*(ease(ph)*2-1)):0;return{dx:pos*130*amp,dy:-Math.abs(Math.sin(t*10))*14*amp};}
    case 'balance':return on?{rot:Math.sin(t*1.7)*0.13*amp,dy:-24*amp,sx:0.96}:{};
    case 'armcircle':return{rot:Math.sin(ph*TAU)*0.22*amp,dy:-Math.abs(Math.sin(ph*TAU))*16};
    case 'wave':return{rot:Math.sin(ph*TAU)*0.2*amp,dx:Math.sin(ph*TAU)*40*amp};
    case 'melt':return{sy:1-0.45*s*amp,sx:1+0.28*s*amp};
    case 'freeze':{const fz=on&&(t-rs.ev[rs.i])<1.7;return fz?{freeze:true}:{rot:Math.sin(t*8)*0.2*amp,dy:-Math.abs(Math.sin(t*8))*40*amp};}
    case 'breathe':{const b=on?Math.sin(ph*PI):0;return{sx:1+0.12*b*amp,sy:1+0.12*b*amp,breath:ph};}
    case 'hug':return{sx:1-0.1*s*amp,sy:1+0.05*s*amp};
    case 'blink':return{blink:on&&(t-rs.ev[rs.i])<0.35};
    case 'close':return{closed:true};
  }return{};}
const EYEMOVES=['eyes-lr','eyes-ud','eyes-circle','far-near'];
function eyeTarget(move,i){if(move=='eyes-lr')return{x:i%2==0?215:865,y:880,s:1};if(move=='eyes-ud')return{x:540,y:i%2==0?560:1130,s:1};if(move=='far-near')return{x:540,y:860,s:i%2==0?0.35:1};return{x:540,y:880,s:1};}
function eyePos(move,rs,t){if(move=='eyes-circle'){if(rs.i<0)return{x:540,y:880-300,s:1};const an=-PI/2+TAU*(rs.i+ease(rs.ph));return{x:540+Math.cos(an)*320,y:880+Math.sin(an)*300,s:1};}
  if(rs.i<0)return{x:540,y:880,s:1};const a=rs.i>0?eyeTarget(move,rs.i-1):{x:540,y:880,s:1},b=eyeTarget(move,rs.i);const u=ease((t-rs.ev[rs.i])/0.7);return{x:lerp(a.x,b.x,u),y:lerp(a.y,b.y,u),s:lerp(a.s,b.s,u)};}

// ---------- characters ----------
function mouthOverlay(nm,t,m){if(m<0.12)return;x.fillStyle='#B0124A';
  if(nm=='osmi'){x.beginPath();x.ellipse(0,25,5+m*2,3+m*7,0,0,TAU);x.fill();}
  else if(nm=='crab'){x.fillStyle='#9C1B3A';x.beginPath();x.ellipse(0,10,8+m*2,3+m*8,0,0,TAU);x.fill();}
  else if(nm=='turtle'){const hx=58+Math.sin(t*1.5)*3,hy=-18;x.beginPath();x.ellipse(hx,hy+10,4+m*1.5,2+m*5,0,0,TAU);x.fill();}}
function zzz(t,px,py,s){for(let k=0;k<3;k++){const u=((t*0.6+k/3)%1);x.save();x.globalAlpha=Math.sin(u*PI);txt('z',px+30*s+u*40*s+k*6,py-50*s-u*70*s,(20+k*8)*s*0.9,'#FFFFFF',INK,0.15);x.restore();}}
function drawChar(nm,t,px,py,s,tgt,mood,P,talking){P=P||{};const dx=P.dx||0,dy=P.dy||0,rot=P.rot||0,sx=P.sx||1,sy=P.sy||1;
  const pivY=py+45*s;x.save();x.translate(px+dx,pivY+dy);x.rotate(rot);x.scale(sx,sy);x.translate(-px,-pivY);
  window._noTalk=!talking;const m={...mood};if(P.closed||P.blink)m.closed=true;
  if(nm=='bulya')drawBulya(t,{x:px,y:py},s,P.dir||0,m);
  else if(nm=='osmi')drawOsmi(t,px,py,s,tgt,m);else if(nm=='crab')drawCrab(t,px,py,s,tgt,m);else drawTurtle(t,px,py,s,tgt,m);
  if(talking&&nm!='bulya'){x.save();x.translate(px,py+(m.bounce?0:0));x.scale(s,s);mouthOverlay(nm,t,talk(t));x.restore();}
  window._noTalk=false;
  if(P.clap){x.save();x.globalAlpha=0.9;star(px,py-95*s,22*s*0.5+10,'#FFDB5C',t*4);x.restore();}
  if(P.freeze){x.save();x.globalAlpha=0.35;x.fillStyle='#E6F7FF';x.beginPath();x.ellipse(px,py+10*s,72*s,70*s,0,0,TAU);x.fill();x.restore();}
  x.restore();}
function asleep(nm,t){return E.wake&&E.wake[nm]!=null&&t<E.wake[nm];}

// ---------- props ----------
function cloudShape(cx,cy,sc,col){x.fillStyle=col;[[-50,10,50],[0,-14,64],[56,8,48],[0,22,48]].forEach(c=>{x.beginPath();x.arc(cx+c[0]*sc,cy+c[1]*sc,c[2]*sc,0,TAU);x.fill();});}
function sunShape(cx,cy,r,t){x.save();x.translate(cx,cy);x.rotate(t*0.4);x.fillStyle='rgba(255,226,90,0.55)';for(let i=0;i<12;i++){x.rotate(TAU/12);x.beginPath();x.moveTo(r*1.05,-10);x.lineTo(r*1.5,0);x.lineTo(r*1.05,10);x.fill();}x.restore();
  x.fillStyle='rgba(255,240,160,0.4)';x.beginPath();x.arc(cx,cy,r*1.25,0,TAU);x.fill();x.fillStyle=rg(cx,cy,r,[[0,'#FFF6B0'],[0.6,'#FFD21F'],[1,'#FFB020']]);x.beginPath();x.arc(cx,cy,r,0,TAU);x.fill();
  eye(cx-r*0.3,cy-r*0.05,r*0.14,0,0,blinkAt(t,0.5));eye(cx+r*0.3,cy-r*0.05,r*0.14,0,0,blinkAt(t,0.5));x.strokeStyle=INK;x.lineWidth=r*0.07;x.lineCap='round';x.beginPath();x.arc(cx,cy+r*0.22,r*0.2,0.15*PI,0.85*PI);x.stroke();}
function shell(cx,cy,sc,col){x.save();x.translate(cx,cy);x.scale(sc,sc);x.fillStyle=col;x.beginPath();x.moveTo(0,22);x.lineTo(-30,-6);x.quadraticCurveTo(0,-40,30,-6);x.closePath();x.fill();x.strokeStyle='rgba(255,255,255,0.7)';x.lineWidth=3;for(let k=-2;k<=2;k++){x.beginPath();x.moveTo(0,20);x.lineTo(k*11,-20+Math.abs(k)*5);x.stroke();}x.restore();}
function shapeDraw(kind,cx,cy,r,col){x.fillStyle=col;x.strokeStyle=INK;x.lineWidth=r*0.08;x.lineJoin='round';x.beginPath();
  if(kind=='circle')x.arc(cx,cy,r,0,TAU);else if(kind=='square')x.rect(cx-r*0.85,cy-r*0.85,r*1.7,r*1.7);
  else if(kind=='triangle'){x.moveTo(cx,cy-r);x.lineTo(cx+r*0.95,cy+r*0.7);x.lineTo(cx-r*0.95,cy+r*0.7);x.closePath();}
  else if(kind=='star'){for(let i=0;i<10;i++){const rr2=i%2?r*0.45:r,a=-PI/2+i*PI/5;x.lineTo(cx+Math.cos(a)*rr2,cy+Math.sin(a)*rr2);}x.closePath();}
  else if(kind=='heart'){x.moveTo(cx,cy+r*0.8);x.bezierCurveTo(cx-r*1.4,cy-r*0.1,cx-r*0.6,cy-r*1.1,cx,cy-r*0.4);x.bezierCurveTo(cx+r*0.6,cy-r*1.1,cx+r*1.4,cy-r*0.1,cx,cy+r*0.8);}
  x.fill();x.stroke();}
const SHAPES=['circle','square','triangle','star','heart'],SHCOL=['#FF6FA5','#5DB8F5','#FFDB5C','#FFB020','#FF4B6B'];
function propBack(t,p){const pr=E.prop;
  if(pr=='sun'){const cy=lerp(820,560,ease(cl(p*1.15,0,1)));sunShape(190,cy,80,t);const ca=1-ease(cl((p-0.55)/0.45,0,1));if(ca>0){x.save();x.globalAlpha=ca;cloudShape(200-((1-ca)*160),760,1.3,'#B9C4D8');eye(170,760,9,0,0,1,true);eye(225,760,9,0,0,1,true);x.restore();}}
  if(pr=='cloud'){const sa=ease(cl((p-0.6)/0.25,0,1));if(sa>0){x.save();x.globalAlpha=sa;sunShape(860,600,70*sa+10,t);x.restore();}
    const ca=1-sa;if(ca>0){x.save();x.globalAlpha=ca;const sc=lerp(1.1,0.7,p);cloudShape(860,600,sc,'#8E99B3');x.strokeStyle='#4DA3FF';x.lineWidth=7;x.lineCap='round';for(let i=0;i<5;i++){const yy=650+((t*380+i*53)%120);x.beginPath();x.moveTo(800+i*30,yy);x.lineTo(794+i*30,yy+20);x.stroke();}x.restore();}}
  if(pr=='coral'){const cols=['#FF4B4B','#4D7CFF','#FFD21F'];[[110,1500],[975,1500],[300,1560]].forEach((c,k)=>{const f=ease(cl(nFrac(k+1,t)*1.2,0,1));const col=f>0?cols[k]:'#A9B0BC';x.save();x.globalAlpha=1;x.strokeStyle=f>0?col:'#A9B0BC';x.lineWidth=18;x.lineCap='round';const h=240;x.beginPath();x.moveTo(c[0],c[1]);x.lineTo(c[0],c[1]-h);x.moveTo(c[0],c[1]-h*0.45);x.quadraticCurveTo(c[0]-50,c[1]-h*0.6,c[0]-55,c[1]-h*0.95);x.moveTo(c[0],c[1]-h*0.6);x.quadraticCurveTo(c[0]+50,c[1]-h*0.75,c[0]+55,c[1]-h*1.05);x.stroke();
    x.fillStyle=x.strokeStyle;[[0,-h],[-55,-h*0.95],[55,-h*1.05]].forEach(q=>{x.beginPath();x.arc(c[0]+q[0],c[1]+q[1],16,0,TAU);x.fill();});
    if(f>0&&f<1){burst(c[0],c[1]-h*0.6,t-f*0.7,t,col);}x.restore();});}
  if(pr=='shells'){const r1=roundsBy(1)[0];const n=r1?Math.round(roundFrac(r1,t)*10):0;const cols=['#FFB8CF','#FFE14D','#FFC3A3','#B8E2FF','#C8B2F5'];for(let k=0;k<10;k++){const sx=95+k*99,sy=1610+(k%2)*28;if(k<n){const age=t-(r1.ev[k]||0);const sc=age<0.4?back(age/0.4):1;shell(sx,sy,1.05*sc,cols[k%5]);}else{x.save();x.globalAlpha=0.35;x.strokeStyle='#fff';x.setLineDash([6,8]);x.lineWidth=3;x.beginPath();x.arc(sx,sy,22,0,TAU);x.stroke();x.restore();}}}
  if(pr=='party'){for(let k=1;k<=NR;k++){const f=nFrac(k,t);if(f<=0)continue;const a=ease(cl(f*3,0,1));const bx=k%2?120+((k-1)/2)*0:960,by=480+(k-1)*170;const bob=Math.sin(t*2+k)*12;x.save();x.globalAlpha=a;x.strokeStyle='rgba(255,255,255,0.8)';x.lineWidth=3;x.beginPath();x.moveTo(bx,by+bob+60);x.lineTo(bx+Math.sin(t+k)*8,by+bob+170);x.stroke();shapeDraw(SHAPES[(k-1)%5],bx,by+bob,52*a,SHCOL[(k-1)%5]);x.restore();}
    const r=rng(31);for(let i=0;i<34;i++){const cx2=r()*W,sp=60+r()*80,ph2=r()*2000;const cy2=((t*sp+ph2)%(H+100))-50;x.save();x.translate(cx2+Math.sin(t*2+i)*20,cy2);x.rotate(t*2+i);x.fillStyle=SHCOL[i%5];x.globalAlpha=0.75;x.fillRect(-7,-4,14,8);x.restore();}}
  if(pr=='snow'||E.snow){const r=rng(17);for(let i=0;i<60;i++){const cx2=r()*W,sp=50+r()*70,ph2=r()*3000,sz=6+r()*12;const cy2=((t*sp+ph2)%(H+100))-50;x.save();x.translate(cx2+Math.sin(t*1.3+i)*26,cy2);x.rotate(t*0.6+i);x.strokeStyle='rgba(255,255,255,0.9)';x.lineWidth=2.5;x.lineCap='round';for(let a=0;a<6;a++){x.rotate(PI/3);x.beginPath();x.moveTo(0,0);x.lineTo(sz,0);x.moveTo(sz*0.6,0);x.lineTo(sz*0.8,sz*0.2);x.stroke();}x.restore();}}
}
function propFront(t,p){const pr=E.prop;
  if(pr=='fog'){const a=1-ease(cl(p*1.05,0,1));if(a>0){x.fillStyle=`rgba(235,245,255,${0.42*a})`;x.fillRect(0,0,W,H);const r=rng(23);for(let i=0;i<16;i++){const bx=(r()*W+t*(10+r()*25))%(W+400)-200,by=300+r()*1200,rad=140+r()*160;x.fillStyle=`rgba(255,255,255,${0.32*a})`;x.beginPath();x.ellipse(bx,by,rad*1.5,rad*0.7,0,0,TAU);x.fill();}}}
  if(E.theme=='morning'){const a=(1-ease(cl(p*1.1,0,1)))*0.42;if(a>0.01){x.fillStyle=`rgba(30,36,96,${a})`;x.fillRect(0,0,W,H);}}
  if(E.theme=='night'){const a=0.38+0.25*p;x.fillStyle=`rgba(20,18,64,${a})`;x.fillRect(0,0,W,H);const r=rng(5);for(let i=0;i<30;i++){const ph=r()*6;star(r()*W,240+r()*1150,5+r()*8,`rgba(255,240,170,${0.35+0.35*Math.sin(t*1.6+ph)})`,ph);}
    x.fillStyle='#FFF1A8';x.beginPath();x.arc(860,560,56,0,TAU);x.fill();x.fillStyle=`rgba(40,38,96,1)`;x.beginPath();x.arc(886,542,50,0,TAU);x.fill();}
}

// ---------- UI ----------
function fitSize(s,size,maxW,weight=700){x.font=`${weight} ${size}px Fred`;const w=x.measureText(s).width;return w>maxW?size*maxW/w:size;}
function wrap(s,size,maxW){x.font=`700 ${size}px Fred`;const ws=s.split(' ');const lines=[];let cur='';ws.forEach(w=>{const tr=cur?cur+' '+w:w;if(x.measureText(tr).width>maxW&&cur){lines.push(cur);cur=w;}else cur=tr;});if(cur)lines.push(cur);return lines;}
function capBox(s,cy,a,bg='#FFFFFF',fg=INK,size=48){if(!s||a<=0)return;let lines=wrap(s,size,840);if(lines.length>2){size=40;lines=wrap(s,size,860);}const lh=size*1.22;const h=lines.length*lh+size*0.9;x.font=`700 ${size}px Fred`;const w=Math.min(920,Math.max(...lines.map(l=>x.measureText(l).width))+size*1.4);
  x.save();x.globalAlpha=a;x.translate(540,cy);const sc=0.8+0.2*back(a);x.scale(sc,sc);x.fillStyle='rgba(58,34,64,0.2)';rr(-w/2+4,-h/2+8,w,h,Math.min(h/2,46));x.fill();x.fillStyle=bg;rr(-w/2,-h/2,w,h,Math.min(h/2,46));x.fill();
  lines.forEach((l,i)=>txt(l,0,-h/2+size*0.45+lh*(i+0.5)+2,size,fg));x.restore();}
function ring(cx,cy,r,frac,col){x.lineCap='round';x.strokeStyle='rgba(255,255,255,0.55)';x.lineWidth=16;x.beginPath();x.arc(cx,cy,r,0,TAU);x.stroke();x.strokeStyle=col;x.beginPath();x.arc(cx,cy,r,-PI/2,-PI/2+TAU*cl(frac,0,1));x.stroke();}
function check(cx,cy,r,a,col='#FF6FA5'){if(a<=0)return;x.save();x.translate(cx,cy);x.scale(back(a),back(a));x.fillStyle=col;x.beginPath();x.arc(0,0,r,0,TAU);x.fill();x.strokeStyle='#fff';x.lineWidth=r*0.22;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(-r*0.4,0);x.lineTo(-r*0.1,r*0.32);x.lineTo(r*0.45,-r*0.3);x.stroke();x.restore();}
function letters(wd,cx,cy,size,t,cols,t0){size=fitSize(wd,size,940);x.font=`700 ${size}px Fred`;const tw=x.measureText(wd).width;for(let k=0;k<wd.length;k++){const u=(t-t0-k*0.04)/0.35;if(u<=0)continue;const pre=x.measureText(wd.slice(0,k)).width,cw=x.measureText(wd[k]).width;const c2=cx-tw/2+pre+cw/2;const sc=back(u);x.save();x.translate(c2,cy+Math.sin(t*6+k*0.9)*8);x.scale(sc,sc);txt(wd[k],0,0,size,cols[k%cols.length],'#3A2240',0.18);x.restore();}}
function trackerE(t,blk){const nb=E.blocks;const sp=nb>6?96:104;const w=nb*sp+30;const y=272;x.save();rr(540-w/2,y-44,w,88,44);x.fillStyle='rgba(255,255,255,0.88)';x.fill();
  for(let k=0;k<nb;k++){const cx=540-w/2+15+sp/2+k*sp;const done=blk>k,act=blk==k;const pulse=act?1+0.1*Math.sin(t*8):1;x.save();x.translate(cx,y);x.scale(pulse,pulse);
    x.fillStyle=done?'#FF6FA5':(act?'#FFDB5C':'#E7EEF6');x.beginPath();x.arc(0,0,33,0,TAU);x.fill();
    if(done){x.strokeStyle='#fff';x.lineWidth=7;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(-12,1);x.lineTo(-3,10);x.lineTo(13,-9);x.stroke();}
    else if(k==0){x.fillStyle=act?INK:'#9AA8B8';x.beginPath();x.ellipse(0,0,15,11,0,0,TAU);x.fill();x.beginPath();x.moveTo(12,0);x.lineTo(24,-9);x.lineTo(24,9);x.fill();}
    else if(k==nb-1)star(0,0,22,act?INK:'#9AA8B8',0);else txt(String(k),0,2,38,act?INK:'#9AA8B8',null);
    x.restore();}x.restore();}
function roundHud(sg,t,rs){const a=win(t,sg.t0,sg.t1,0.25);if(a<=0)return;x.save();x.globalAlpha=a;
  pill(`Round ${sg.n} of ${sg.of}`,540,385,44,1,sg.color||'#FFFFFF',sg.color?'#FFFFFF':INK);
  for(let k=0;k<sg.of;k++){x.fillStyle=k<sg.n-1?'#FF6FA5':(k==sg.n-1?'#FFDB5C':'rgba(255,255,255,0.7)');x.beginPath();x.arc(540-(sg.of-1)*22+k*44,452,13,0,TAU);x.fill();}
  // timer ring
  const ev=sg.ev||[];const tA=ev.length?ev[0]-0.5:sg.t0,tB=sg.t1;const fr=1-cl((t-tA)/(tB-tA),0,1);x.save();ring(905,420,52,fr,'#FF6FA5');x.restore();
  txt(String(Math.max(0,Math.ceil(fr*(tB-tA)))),905,423,40,'#FFFFFF',INK,0.18);
  // rep counter
  if(!sg.nocount){x.fillStyle='rgba(255,255,255,0.9)';x.beginPath();x.arc(175,420,60,0,TAU);x.fill();txt(String(Math.max(0,rs.i+1)),175,410,58,INK,null);txt(`of ${ev.length}`,175,452,24,'#7A6A80',null,0,'center',600);}
  x.restore();}
function lessonCard(sg,t){const a=win(t,sg.t0,sg.t1,0.3);if(a<=0)return;x.save();x.globalAlpha=a;x.translate(540,650);const sc=0.85+0.15*back(a);x.scale(sc,sc);
  const h=sg.vis?560:420;x.fillStyle='rgba(58,34,64,0.2)';rr(-446,-h/2+10,900,h,50);x.fill();x.fillStyle='#FFFFFF';rr(-450,-h/2,900,h,50);x.fill();
  x.strokeStyle='#FFDB5C';x.lineWidth=10;rr(-450,-h/2,900,h,50);x.stroke();
  txt('Did you know?',0,-h/2+60,46,'#FF6FA5',null);
  const L=sg.lines||[];L.forEach((l,i)=>{const sz=fitSize(l,i==0?72:58,820);txt(l,0,-h/2+150+i*92,sz,i==0?INK:'#4A6FD0',null);});
  const vy=-h/2+150+L.length*92+40;const v=sg.vis||'';
  if(v=='days'){const D=['Mon','Tue','Wed','Thu','Fri','Sat','Sun'];D.forEach((d,i)=>{const cx=-372+i*124;const hl=i==(sg.today||0);x.fillStyle=hl?'#FF6FA5':'#E7F4FF';rr(cx-56,vy-34,112,68,34);x.fill();txt(d,cx,vy+2,34,hl?'#fff':INK,null);});}
  if(v=='numbers'){for(let i=1;i<=10;i++){const cx=-405+(i-1)*90;const u=(t-sg.t0-0.4-i*0.35);const sc2=u>0?back(cl(u/0.3,0,1)):0.0001;x.save();x.translate(cx,vy);x.scale(sc2,sc2);x.fillStyle=SHCOL[i%5];x.beginPath();x.arc(0,0,38,0,TAU);x.fill();txt(String(i),0,3,44,'#fff',INK,0.12);x.restore();}}
  if(v=='colors'){[['#FF4B4B','red'],['#4D7CFF','blue'],['#FFD21F','yellow']].forEach((c,i)=>{const cx=-280+i*280;x.fillStyle=c[0];x.beginPath();x.arc(cx,vy+10,52,0,TAU);x.fill();txt(c[1],cx,vy+90,38,INK,null);});}
  if(v.startsWith('shape:')){const k=v.slice(6);shapeDraw(k,0,vy+40,80,SHCOL[SHAPES.indexOf(k)%5]||'#FF6FA5');}
  if(v=='feelings'){const g=(t-sg.t0)%4<2;x.fillStyle='#8E99B3';x.beginPath();x.arc(-160,vy+30,62,0,TAU);x.fill();x.fillStyle='#FFD21F';x.beginPath();x.arc(160,vy+30,62,0,TAU);x.fill();
    [[-160,1],[160,0]].forEach(f=>{eye(f[0]-20,vy+18,10,0,0,0);eye(f[0]+20,vy+18,10,0,0,0);x.strokeStyle=INK;x.lineWidth=6;x.lineCap='round';x.beginPath();if(f[1])x.arc(f[0],vy+70,18,1.15*PI,1.85*PI);else x.arc(f[0],vy+44,18,0.15*PI,0.85*PI);x.stroke();});
    txt('grumpy',-160,vy+125,36,INK,null);txt('happy',160,vy+125,36,INK,null);arrowHead(0,vy+30,0,26,'#FF6FA5');}
  if(v=='fisheyes'){x.save();x.translate(0,vy+30);x.fillStyle='#FFDB5C';x.beginPath();x.ellipse(0,0,110,70,0,0,TAU);x.fill();eye(-60,-10,20,-1,0,0);eye(60,-10,20,1,0,0);x.restore();x.save();x.setLineDash([6,12]);x.strokeStyle='#5DB8F5';x.lineWidth=5;[[-1],[1]].forEach(s=>{x.beginPath();x.moveTo(s*90,vy+20);x.lineTo(s*330,vy-50);x.moveTo(s*90,vy+20);x.lineTo(s*330,vy+90);x.stroke();});x.restore();}
  if(v=='ice'){x.fillStyle='#4DB6E8';rr(-260,vy,520,110,20);x.fill();const bob=Math.sin(t*2)*6;x.fillStyle='#E6F7FF';rr(-70,vy-30+bob,140,90,14);x.fill();x.strokeStyle='#9FD8F5';x.lineWidth=4;rr(-70,vy-30+bob,140,90,14);x.stroke();}
  if(v=='turtle'){x.save();drawTurtle(t,0,vy+40,1.6,{x:0,y:vy},{closed:true});x.restore();}
  if(v=='waves'){x.strokeStyle='#4D9CFF';x.lineWidth=12;x.lineCap='round';for(let r2=0;r2<2;r2++){x.beginPath();for(let k=0;k<=40;k++){const xx=-380+k*19;const yy=vy+r2*50+Math.sin(k*0.5+t*3)*(r2?10:28);k?x.lineTo(xx,yy):x.moveTo(xx,yy);}x.stroke();}}
  x.restore();}
function checklist(sg,t){const a=win(t,sg.t0,sg.t1+0.4,0.3);if(a<=0)return;const items=sg.items||[];const h=150+items.length*104;x.save();x.globalAlpha=a;x.translate(540,380+h/2);
  x.fillStyle='rgba(58,34,64,0.2)';rr(-436,-h/2+10,880,h,50);x.fill();x.fillStyle='#FFFFFF';rr(-440,-h/2,880,h,50);x.fill();
  txt('Did we do it all?',0,-h/2+64,54,'#FF6FA5',null);
  items.forEach((it,i)=>{const y=-h/2+150+i*104;const ct=(sg.ev||[])[i];const ca=ct!=null?cl((t-ct)/0.3,0,1):0;
    x.fillStyle=ca>0?'#FFF1F6':'#F3F7FB';rr(-400,y-42,800,84,42);x.fill();x.strokeStyle='#C9D3DE';x.lineWidth=4;x.beginPath();x.arc(-345,y,30,0,TAU);x.stroke();check(-345,y,32,ca);
    txt(it,-290,y+2,fitSize(it,46,640),INK,null,0,'left',700);});x.restore();}
function stickerBadge(t,t0,cx,cy,big){const u=t-t0;const sc=back(u/0.45)*(big||1);x.save();x.translate(cx,cy);x.scale(sc,sc);x.rotate(Math.sin(t*3)*0.05);star(0,0,175,'#FFDB5C',0);star(0,0,140,'#FFE98A',0);
  const s=E.sticker||['SUPER','KID!'];txt(s[0],0,-22,fitSize(s[0],64,200),'#fff',INK,0.2);txt(s[1],0,46,fitSize(s[1],64,230),'#FF6FA5',INK,0.2);x.restore();
  const r=rng(3);for(let i=0;i<12;i++){const a2=r()*TAU,d=190+u*100*r();star(cx+Math.cos(a2)*d,cy+Math.sin(a2)*d,10+r()*10,`rgba(255,${200+r()*55|0},120,${1-cl(u/4,0,1)})`,u*3);}}

// ---------- frame ----------
function renderEp(t){
  const si=segIdx(t),sg=E.segs[si],k=sg.k;x.setTransform(1,0,0,1,0,0);
  let zoom=1+0.005*Math.sin(t*TAU*0.5);E.segs.forEach(s=>{if(s.k=='round'||s.k=='praise'||s.k=='reward'){const u=t-s.t0;if(u>0&&u<0.45)zoom+=0.045*(1-u/0.45)*Math.sin(u/0.45*PI+0.6);}});
  if(k=='hook')zoom+=0.1*(1-ease(t/3));
  x.setTransform(zoom,0,0,zoom,W/2*(1-zoom),H/2*(1-zoom));
  const ending=k=='nowgo';const p=progress(t);
  background(t);propBack(t,p);
  // who is where
  const host=sg.host||E.host;const others=ALL.filter(n=>n!=host);
  const mv=(k=='round'||k=='demo'||k=='rest'&&sg.move)?sg.move:(k=='hook'?E.hookMove:null);
  let rs=mv?repState(sg,t):{i:-1,ph:0,n:0,ev:[]};
  if(k=='hook'){const ev=[];for(let u=0.3;u<3.2;u+=0.75)ev.push(u);rs=repState({ev},t);}
  const happy=['praise','reward','recap','checklist'].includes(k);
  const isEye=mv&&EYEMOVES.includes(mv);
  let hp={x:HOSTP.x,y:HOSTP.y,s:HSC[host]};let P={};
  if(isEye&&host=='bulya'){const q=eyePos(mv,rs,t);hp={x:q.x,y:q.y,s:HSC.bulya*q.s};const a=eyePos(mv,repState(sg,t-0.05),t-0.05);P.dir=(q.x-a.x)*4;}
  else if(mv)P=pose(mv,rs,t,1);
  if(k=='hook'){hp.s*=1.25;hp.y=1000;}
  if(k=='praise'||k=='reward'){P={dy:-Math.abs(Math.sin((t-sg.t0)*6))*60};}
  if(!isEye&&host=='bulya'&&!P.dir)P.dir=0;
  const tgt={x:hp.x,y:hp.y};
  const sleepy=E.theme=='night'&&p>0.9;
  const fm={closed:sleepy,happy:happy,bounce:happy,wave:k=='nowgo'||k=='reward'};
  if(!ending){
    // bubble trail for moving Bulya
    if(isEye&&host=='bulya'){for(let i=1;i<=6;i++){const q=eyePos(mv,repState(sg,t-i*0.06),t-i*0.06);bubble(q.x+Math.sin(i*2.1+t*3)*10,q.y+Math.cos(i*1.7)*10,10-i,1-i/7);}}
    others.forEach((nm,j)=>{const sl=SLOTS[j];const sx=sl[0],sy=sl[1]-(nm=='bulya'?60:0);const zz=asleep(nm,t);
      let FP=(mv&&!isEye&&!zz)?pose(mv,rs,t,0.6):{};if(mv=='blink'||mv=='close')FP=pose(mv,rs,t,1);
      if(happy&&!zz)FP={dy:-Math.abs(Math.sin((t-sg.t0)*6+j))*30};
      drawChar(nm,t,sx,sy,FSC[nm],zz?{x:sx,y:sy+100}:tgt,{...fm,closed:fm.closed||zz,bounce:false},FP,false);if(zz)zzz(t,sx,sy,FSC[nm]);});
    const hz=asleep(host,t);
    drawChar(host,t,hp.x,hp.y,hp.s,{x:540,y:1500},{closed:hz||(sleepy&&k!='hook'),happy:happy||k=='hook',wave:k=='hook'||k=='reward',fast:isEye,bounce:false},P,true);
  }
  x.setTransform(1,0,0,1,0,0);
  propFront(t,p);
  // ---- HUD ----
  if(k=='hook'){letters(E.title[0],540,400,170,t,['#FFFFFF'],0);letters(E.title[1],540,580,190,t,['#FFDB5C'],0.12);pill(E.hookPill,540,735,44,cl(t/0.3,0,1),'#FF6FA5','#fff');}
  const blk=sg.block;const trA=E.segs.findIndex(s=>s.k=='reward');
  if(k!='hook'&&k!='nowgo'&&k!='reward'&&k!='recap')trackerE(t,blk);
  if(['story','safety','demo','praise2'].includes(k)||(k=='lesson'&&false))capBox(sg.cap,1215,win(t,sg.t0,sg.t1,0.25));
  if(k=='demo'){pill('Watch me first!',540,420,56,win(t,sg.t0,sg.t1,0.25),'#FFDB5C');if(mv&&EYEMOVES.includes(mv))pill('Head still · eyes only!',540,520,40,win(t,sg.t0,sg.t1,0.25),'#FFFFFF');}
  if(k=='countdown'){capBox(sg.cap||'Get ready!',1215,win(t,sg.t0,sg.t1,0.2));(sg.ev||[]).forEach((e,i)=>{const s=(sg.evt||[])[i]||'';bigCount(s,540,600,e,t,s.length>2?170:240,s.length>2?'#FF8FB2':'#FFDB5C');if(i==sg.ev.length-1)burst(540,600,e,t,'#FFDB5C');});}
  if(k=='round'){roundHud(sg,t,rs);const cpx=mv=='eyes-ud'?830:540,cpy=(mv=='eyes-ud'||mv=='eyes-circle')?880:620;(sg.ev||[]).forEach((e,i)=>{const s=(sg.evt||[])[i]||'';let sz=s.length>2?Math.min(150,fitSize(s,150,700)):230;if(mv=='eyes-ud')sz=Math.min(sz,fitSize(s,110,260));bigCount(s,cpx,cpy,e,t,sz,i%2?'#FFFFFF':'#FFDB5C');});
    if(!isEye){const ea=sg.easy&&rs.i>=2&&rs.i<=4?1:0;capBox(ea?sg.easy:sg.label,1215,win(t,sg.t0,sg.t1,0.25),ea?'#FFDB5C':'#FFFFFF');}
    else if(mv=='far-near'&&rs.i>=0)pill(rs.i%2==0?'FAR…':'NEAR!',540,1215,56,1,'#FFFFFF');}
  if(k=='rest'){const a=win(t,sg.t0,sg.t1,0.35);x.fillStyle=`rgba(24,22,70,${0.55*a})`;x.fillRect(0,0,W,H);if(a>0){x.save();x.globalAlpha=a;ring(540,640,120,1-cl((t-sg.t0)/(sg.t1-sg.t0),0,1),'#FFF1A8');const br=0.5-0.5*Math.cos((t-sg.t0)*TAU/4);txt(sg.ev&&sg.ev.length?'eyes closed':(br>0.5?'breathe in…':'breathe out…'),540,640,sg.ev&&sg.ev.length?48:52,'#FFF1A8',null);
      pill(sg.cap||'Rest… breathe',540,440,56,1,'#FFFFFF');x.restore();}
    (sg.ev||[]).forEach((e,i)=>bigCount((sg.evt||[])[i]||'',540,900,e,t,220,'#FFF1A8'));}
  if(k=='praise'){const a=win(t,sg.t0,sg.t1,0.2);burst(540,560,sg.t0,t,'#FFDB5C');if(a>0){x.save();x.globalAlpha=a;star(540,520,70*back((t-sg.t0)/0.4),'#FFDB5C',Math.sin(t*3)*0.2);x.restore();}capBox(sg.cap,650,a,'#FFDB5C',INK,56);}
  if(k=='lesson')lessonCard(sg,t);
  if(k=='checklist')checklist(sg,t);
  if(k=='reward'||k=='recap'){const r0=firstSeg('reward');stickerBadge(t,r0.t0,540,600);pill('You did it!',540,330,60,cl((t-r0.t0)/0.3,0,1),'#FF6FA5','#fff');if(k=='recap')capBox(sg.cap,1215,win(t,sg.t0,sg.t1,0.25),'#FFFFFF',INK,40);burst(540,600,r0.t0,t,'#FF8FB2');}
  if(ending){const u=t-sg.t0;const night=E.theme=='night';
    const g=x.createLinearGradient(0,0,0,H);if(night){g.addColorStop(0,'#2A2A6E');g.addColorStop(1,'#4B3C8C');}else{g.addColorStop(0,'#FFE3EE');g.addColorStop(1,'#FFF6C8');}x.fillStyle=g;x.fillRect(0,0,W,H);
    const r=rng(21);for(let i=0;i<30;i++){const bx=r()*W,by=(r()*H-t*40*(0.5+r()))%H;if(night)star(bx,by<0?by+H:by,5+r()*7,'rgba(255,240,170,0.7)',i);else bubble(bx,by<0?by+H:by,6+r()*12,0.6);}
    if(night){x.fillStyle='#FFF1A8';x.beginPath();x.arc(820,430,60,0,TAU);x.fill();x.fillStyle='#2E2C72';x.beginPath();x.arc(848,410,54,0,TAU);x.fill();}
    letters('Now go…',540,420,150,t,[night?'#FFF1A8':'#FF6FA5'],sg.t0);capBox(sg.cap,610,cl(u/0.4,0,1),night?'#FFF1A8':'#FFFFFF',INK,52);
    stickerBadge(t,sg.t0+0.2,540,880,0.6);
    const bp={x:540+Math.sin(t*1.5)*40,y:1110+Math.sin(t*2.4)*12};const wm2={bounce:!night,happy:true,wave:!night,closed:night&&u>3};
    drawOsmi(t,230,1290,1.3,bp,wm2);drawTurtle(t,530,1340,1.4,bp,wm2);drawCrab(t,860,1310,1.3,bp,wm2);window._noTalk=true;drawBulya(t,bp,2.1*back(u/0.6),0,{wave:!night,happy:true,closed:night&&u>3});window._noTalk=false;
    txt(night?'Goodnight!':'See you tomorrow!',540,1440,66,night?'#FFF1A8':'#3A2240',night?INK:null,0.15,'center',700);
    if(night){const fa=cl((t-(E.dur-3.2))/2.6,0,1);if(fa>0){x.fillStyle=`rgba(0,0,0,${fa})`;x.fillRect(0,0,W,H);}}}
  // transitions
  const s1=E.segs[1];bubbleWipe(t,s1.t0-0.45);const ck=firstSeg('checklist');if(ck)bubbleWipe(t,ck.t0-0.45);const ng=firstSeg('nowgo');if(ng)bubbleWipe(t,ng.t0-0.45);
  E.segs.forEach(s=>{if(s.swap)bubbleWipe(t,s.t0-0.45);});
}
window.renderFrame=renderEp;

// ---------- covers ----------
function coverScene(w,h,t,hx,hy,hs,fr){const wm={closed:false,happy:true,bounce:false,wave:true};const tg={x:hx,y:hy};
  fr.forEach((f,i)=>drawChar(f[0],t,f[1],f[2],f[3],tg,wm,{},false));drawChar(E.host,t,hx,hy,hs,{x:hx,y:hy+200},{happy:true,wave:true},{},false);x.setTransform(1,0,0,1,0,0);}
function sparkle(cx,cy,r,c){x.save();x.translate(cx,cy);x.fillStyle=c;x.beginPath();for(let i=0;i<8;i++){const a=i*PI/4,rr2=i%2?r*0.35:r;x.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2);}x.fill();x.restore();}
function renderEpCover(){setSize(1080,1920);const t=2.2;background(t);propBack(t,0.5);
  const others=ALL.filter(n=>n!=E.host);coverScene(1080,1920,1.234,540,1010,HSC[E.host]*1.45,others.map((n,j)=>[n,SLOTS[j][0],SLOTS[j][1]-(n=='bulya'?60:0),FSC[n]*1.05]));
  if(E.theme=='night'){x.fillStyle='rgba(20,18,64,0.35)';x.fillRect(0,0,W,H);}
  sparkle(150,820,30,'#FFDB5C');sparkle(940,1180,24,'#fff');sparkle(900,760,20,'#FFDB5C');
  txt(E.title[0],540,340,fitSize(E.title[0],150,920),'#FFFFFF','#3A2240',0.2);txt(E.title[1],540,500,fitSize(E.title[1],170,920),'#FFDB5C','#3A2240',0.2);
  pill(E.coverPill||E.hookPill,540,650,48,1,'#FF6FA5','#fff');}
function renderEpThumb(v){setSize(1280,720);waterBg(1280,720,0,640);const t=1.234;const wm={closed:false,happy:true,bounce:false,wave:true};
  const others=ALL.filter(n=>n!=E.host);
  if(v==1){const tg={x:900,y:360};drawChar(others[0],t,1170,600,1.05,tg,wm,{},false);drawChar(others[1],t,690,610,1.0,tg,wm,{},false);drawChar(others[2],t,1160,200,0.95,tg,wm,{},false);drawChar(E.host,t,900,370,E.host=='bulya'?3.3:2.6,{x:900,y:600},{happy:true,wave:true},{},false);x.setTransform(1,0,0,1,0,0);
    if(E.theme=='night'){x.fillStyle='rgba(20,18,64,0.4)';x.fillRect(0,0,1280,720);}
    txt(E.thumb[0],300,170,fitSize(E.thumb[0],110,540),'#FFFFFF','#3A2240',0.2);txt(E.thumb[1],300,300,fitSize(E.thumb[1],140,560),'#FFDB5C','#3A2240',0.2);pill(E.thumbPill,300,440,46,1,'#FF6FA5','#fff');pill('kids 3–6',300,535,40,1,'#FFFFFF');}
  else{const tg={x:640,y:300};drawChar(others[0],t,220,560,1.2,tg,wm,{},false);drawChar(others[1],t,1060,560,1.25,tg,wm,{},false);drawChar(others[2],t,1130,200,0.95,tg,wm,{},false);drawChar(E.host,t,640,470,E.host=='bulya'?2.6:2.1,{x:640,y:700},{happy:true,wave:true},{},false);x.setTransform(1,0,0,1,0,0);
    if(E.theme=='night'){x.fillStyle='rgba(20,18,64,0.4)';x.fillRect(0,0,1280,720);}
    sparkle(160,110,24,'#FFDB5C');sparkle(930,90,18,'#fff');
    txt(E.thumbB[0],640,95,fitSize(E.thumbB[0],86,1100),'#FFFFFF','#3A2240',0.2);txt(E.thumbB[1],640,215,fitSize(E.thumbB[1],120,1150),'#FFDB5C','#3A2240',0.2);pill(E.thumbPill,640,330,40,1,'#FF6FA5','#fff');}}
window.renderEpCover=renderEpCover;window.renderEpThumb=renderEpThumb;
