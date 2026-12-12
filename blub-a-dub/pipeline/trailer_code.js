// ===== TRAILER =====
const V0=0.2; // voice offset
function ring(cx,cy,r,frac,col){x.lineCap='round';x.strokeStyle='rgba(255,255,255,0.45)';x.lineWidth=16;x.beginPath();x.arc(cx,cy,r,0,TAU);x.stroke();x.strokeStyle=col;x.beginPath();x.arc(cx,cy,r,-PI/2,-PI/2+TAU*cl(frac,0,1));x.stroke();}
function label(s,t,t0,t1,bg='#FFFFFF',fg=INK){pill(s,540,300,58,win(t,t0,t1,0.15),bg,fg);}
function check(cx,cy,r,a,col='#FF6FA5'){if(a<=0)return;x.save();x.translate(cx,cy);x.scale(back(a),back(a));x.fillStyle=col;x.beginPath();x.arc(0,0,r,0,TAU);x.fill();x.strokeStyle='#fff';x.lineWidth=r*0.22;x.lineCap='round';x.lineJoin='round';x.beginPath();x.moveTo(-r*0.4,0);x.lineTo(-r*0.1,r*0.32);x.lineTo(r*0.45,-r*0.3);x.stroke();x.restore();}
function letters(wd,cx,cy,size,t,cols,t0){x.font=`700 ${size}px Fred`;const tw=x.measureText(wd).width;for(let k=0;k<wd.length;k++){const u=(t-t0-k*0.04)/0.35;if(u<=0)continue;const pre=x.measureText(wd.slice(0,k)).width,cw=x.measureText(wd[k]).width;const c2=cx-tw/2+pre+cw/2;const sc=back(u);x.save();x.translate(c2,cy+Math.sin(t*6+k*0.9)*8);x.scale(sc,sc);txt(wd[k],0,0,size,cols[k%cols.length],'#3A2240',0.18);x.restore();}}
const W4={happy:true,bounce:false,wave:false,closed:false};
function squad(t,y,s,jump,tg){const j=k=>jump?-Math.abs(Math.sin(t*5.5+k*0.6))*60:0;const tgt=tg||{x:540,y:y-300};
  drawOsmi(t,190,y+j(0),1.35*s,tgt,W4);drawTurtle(t,420,y+60+j(1),1.4*s,tgt,W4);drawCrab(t,850,y+40+j(3),1.35*s,tgt,W4);drawBulya(t,{x:640,y:y-120+j(2)},2.0*s,0,{happy:true,wave:jump});}
function cam(t,cuts){let z=1;cuts.forEach(c=>{const u=t-c;if(u>0&&u<0.35)z+=0.07*(1-u/0.35);});x.setTransform(z,0,0,z,W/2*(1-z),H/2*(1-z));}
const CUTS=[2.9,8.1,11.0,13.2,15.2,18.6,20.5,29.0,32.4];
function renderTrailer(t){
  window._noTalk=true;x.setTransform(1,0,0,1,0,0);
  if(t>=11.0&&t<13.2){ // SCREEN RESET: reuse eye game footage
    renderOld(18.3+(t-11.0)*1.25);x.setTransform(1,0,0,1,0,0);
    background(t);x.save();x.beginPath();x.rect(0,230,W,H-230);x.clip();renderOld(18.3+(t-11.0)*1.25);x.restore();
    x.setTransform(1,0,0,1,0,0);
    label('Screen Reset  ·  tired eyes',t,11.0,13.2,'#FFDB5C');ring(540,470,52,(t-11.0)/2.2,'#FF6FA5');
  } else {
  cam(t,CUTS);background(t);
  if(t<2.9){ // HOOK
    squad(t,1250,1.15,true);x.setTransform(1,0,0,1,0,0);
    letters('OFF THE',540,380,150,t,['#FFFFFF'],0);letters('COUCH!',540,540,190,t,['#FFDB5C'],0.1);
    pill('screen time that gets kids moving',540,690,44,1,'#FF6FA5','#fff');
  } else if(t<8.1){ // MEET
    squad(t,1250,1.15,t>4.0&&t<5.0||t>6.9,{x:540,y:500});x.setTransform(1,0,0,1,0,0);
    letters('Blub-a-Dub!',540,470,170,t,['#FFDB5C','#FFFFFF','#FF8FB2','#FFFFFF'],3.25);
    pill('3-minute play breaks · kids 3–6',540,640,46,cl((t-4.3)/0.3,0,1),'#FFFFFF');
    pill('with Bulya & Friends',540,740,46,cl((t-6.8)/0.3,0,1),'#FFDB5C');
  } else if(t<11.0){ // MORNING
    const u=(t-8.1)/2.9;const g=x.createLinearGradient(0,0,0,1100);g.addColorStop(0,`rgba(255,170,120,${0.55})`);g.addColorStop(1,'rgba(255,220,150,0)');x.fillStyle=g;x.fillRect(0,0,W,1100);
    x.fillStyle='#FFD21F';x.beginPath();x.arc(820,900-u*380,90,0,TAU);x.fill();x.fillStyle='rgba(255,240,160,0.35)';x.beginPath();x.arc(820,900-u*380,140,0,TAU);x.fill();
    const st=Math.max(0,Math.sin((t-8.1)*3.2));const s=2.6;
    x.save();x.translate(540,900);x.scale(1,1+st*0.15);x.translate(-540,-900);drawBulya(t,{x:540,y:900-st*40},s,0,{happy:true,wave:true});x.restore();
    drawOsmi(t,220,1300,1.5,{x:540,y:600},{...W4,wave:true});drawCrab(t,860,1330,1.5,{x:540,y:600},{...W4,wave:true});
    x.setTransform(1,0,0,1,0,0);label('Morning Routine  ·  wake up',t,8.1,11.0,'#FFFFFF');
    const n=Math.min(3,Math.floor((t-8.6)/0.7)+1);if(t>8.6)bigCount(String(n),860,520,8.6+(n-1)*0.7,t,170,'#FFDB5C');
  } else if(t<15.2){ // BRAIN BREAK
    const j=Math.abs(Math.sin((t-13.2)*PI*2.0));drawOsmi(t,540,1080-j*160,2.6,{x:540,y:500},{...W4,wave:true});
    drawCrab(t,860,1360,1.4,{x:540,y:900},W4);drawTurtle(t,220,1390,1.4,{x:540,y:900},W4);
    x.setTransform(1,0,0,1,0,0);label('Brain Break  ·  count & jump',t,13.2,15.2,'#FF8FB2','#fff');
    const n=Math.floor((t-13.2)/0.5)+1;bigCount(String(Math.min(n,4)),540,520,13.2+(Math.min(n,4)-1)*0.5,t,200,'#FFFFFF');
    [0,1,2].forEach(i=>{x.fillStyle=i==0?'#FF6FA5':'rgba(255,255,255,0.6)';x.beginPath();x.arc(480+i*60,690,14,0,TAU);x.fill();});
    txt('Round 1 of 3',540,745,40,'#fff','#3A2240',0.18,'center',600);
  } else if(t<18.6){ // WIGGLE
    const sh=Math.sin(t*22)*0.12;x.save();x.translate(540,1000);x.rotate(sh);x.translate(-540,-1000);drawCrab(t,540,1000,2.7,{x:540,y:600},{...W4,wave:true,happy:t>17.8});x.restore();
    const ca=win(t,16.3,18.0,0.2);if(ca>0){x.globalAlpha=ca;x.fillStyle='#9AA8C4';[[480,560,60],[540,530,75],[610,560,60]].forEach(c=>{x.beginPath();x.arc(c[0],c[1],c[2],0,TAU);x.fill();});x.fillStyle='#9AA8C4';x.fillRect(450,560,190,55);x.strokeStyle='#4DA3FF';x.lineWidth=7;x.lineCap='round';for(let i=0;i<5;i++){const yy=640+((t*400+i*60)%110);x.beginPath();x.moveTo(470+i*38,yy);x.lineTo(464+i*38,yy+22);x.stroke();}x.globalAlpha=1;}
    if(t>17.9){const u=(t-17.9)/0.6;x.globalAlpha=cl(u,0,1);x.fillStyle='#FFD21F';x.beginPath();x.arc(540,560,70*back(u),0,TAU);x.fill();x.globalAlpha=1;burst(540,560,17.9,t,'#FFDB5C');}
    drawOsmi(t,200,1330,1.4,{x:540,y:900},{...W4,bounce:true});drawTurtle(t,860,1390,1.4,{x:540,y:900},{...W4,bounce:true});
    x.setTransform(1,0,0,1,0,0);label('Wiggle Time  ·  shake it out',t,15.2,18.6,'#FFDB5C');
  } else if(t<20.5){ // BEDTIME
    const br=0.5-0.5*Math.cos((t-18.6)*PI*1.1);drawTurtle(t,520,1050,2.8+br*0.35,{x:540,y:700},{...W4,closed:true});
    x.setTransform(1,0,0,1,0,0);x.fillStyle='rgba(24,22,70,0.62)';x.fillRect(0,0,W,H);
    const r=rng(5);for(let i=0;i<26;i++)star(r()*W,240+r()*1150,6+r()*8,`rgba(255,240,170,${0.4+0.4*Math.sin(t*2+i)})`,i);
    x.fillStyle='#FFF1A8';x.beginPath();x.arc(820,520,58,0,TAU);x.fill();x.fillStyle='rgba(24,22,70,1)';x.beginPath();x.arc(848,502,52,0,TAU);x.fill();
    label('Bedtime Calm Down',t,18.6,20.5,'#B79BF0','#fff');txt(br>0.5?'breathe in…':'breathe out…',540,640,70,'#FFF1A8',null);
  } else if(t<29.0){ // HOW IT WORKS
    x.setTransform(1,0,0,1,0,0);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#FFE3EE');g.addColorStop(1,'#FFF6C8');x.fillStyle=g;x.fillRect(0,0,W,H);
    txt('How it works',540,300,90,'#3A2240',null);
    const rows=[['Morning Routine','#FFDB5C'],['Screen Reset','#8FD8FF'],['Brain Break','#FF8FB2'],['Wiggle Time','#A8E6A0'],['Bedtime Calm Down','#C8B2F5']];
    rows.forEach((rw,i)=>{const a=cl((t-20.6-i*0.12)/0.3,0,1);if(a<=0)return;const y=440+i*120;const hl=t>21.8&&i==0;x.save();x.globalAlpha=a;x.translate(540,y);const sc=hl?1+0.05*Math.sin(t*8):1;x.scale(sc,sc);
      rr(-400,-48,800,96,48);x.fillStyle=hl?rw[1]:'#FFFFFF';x.fill();x.strokeStyle=rw[1];x.lineWidth=6;x.stroke();
      x.fillStyle=rw[1];x.beginPath();x.arc(-340,0,26,0,TAU);x.fill();txt(rw[0],-290,2,46,'#3A2240',null,0,'left',600);x.restore();});
    // tap
    if(t>21.8&&t<23.6){const u=(t-21.8)/0.4;x.fillStyle='rgba(58,34,64,0.25)';x.beginPath();x.arc(840,440,40+20*Math.sin(t*10),0,TAU);x.fill();}
    if(t>23.7){const u=(t-23.7)/0.4;x.save();x.translate(540,1070);x.scale(back(u)*0.9,back(u)*0.9);x.fillStyle='#FF3B4A';rr(-110,-75,220,150,40);x.fill();x.fillStyle='#fff';x.beginPath();x.moveTo(-28,-40);x.lineTo(44,0);x.lineTo(-28,40);x.closePath();x.fill();x.restore();}
    [[25.3,'moves'],[26.1,'counts'],[26.6,'breathes']].forEach((m,i)=>{const a=cl((t-m[0])/0.3,0,1)*cl((27.9-t)/0.3,0,1);if(a<=0)return;const cx=270+i*270;x.save();x.globalAlpha=a;check(cx,1230,34,a);txt(m[1],cx,1295,46,'#3A2240',null,0,'center',600);x.restore();});
    if(t>27.8){squad(t,1450,0.85,true,{x:540,y:1100});x.setTransform(1,0,0,1,0,0);pill('Now go play!',540,1210,50,cl((t-27.9)/0.3,0,1),'#FF6FA5','#fff');}
  } else if(t<32.4){ // UNDER 1 HOUR
    const fr=cl((t-29.2)/2.2,0,1);x.setTransform(1,0,0,1,0,0);
    const segs=['#FFDB5C','#8FD8FF','#FF8FB2','#A8E6A0','#C8B2F5'];const per=[7,3,5,7,8];let acc=0;
    x.lineWidth=60;x.lineCap='butt';x.strokeStyle='rgba(255,255,255,0.5)';x.beginPath();x.arc(540,760,260,0,TAU);x.stroke();
    per.forEach((p,i)=>{const a0=acc/60,a1=(acc+p)/60;acc+=p;const vis=cl((fr*30/60-a0)/(a1-a0),0,1);if(vis<=0)return;x.strokeStyle=segs[i];x.beginPath();x.arc(540,760,260,-PI/2+TAU*a0,-PI/2+TAU*(a0+(a1-a0)*vis));x.stroke();});
    txt('under',540,700,70,'#fff','#3A2240',0.18);txt('1 hour',540,800,110,'#FFDB5C','#3A2240',0.18);
    pill('a whole day of play breaks',540,1140,50,1,'#FFFFFF');
    squad(t,1420,0.8,false,{x:540,y:760});
  } else { // END CARD
    x.setTransform(1,0,0,1,0,0);const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#BFF1FF');g.addColorStop(1,'#4DB6E8');x.fillStyle=g;x.fillRect(0,0,W,H);
    const r=rng(21);for(let i=0;i<30;i++){const by=(r()*H-t*60*(0.5+r()))%H;bubble(r()*W,by<0?by+H:by,6+r()*12,0.7);}
    letters('Blub-a-Dub!',540,450,170,t,['#FFDB5C','#FFFFFF','#FF8FB2','#FFFFFF'],32.4);
    pill('with Bulya & Friends',540,610,48,cl((t-32.7)/0.3,0,1),'#FFDB5C');
    if(t>32.6){const u=(t-32.6)/0.4;const pulse=1+0.04*Math.sin(t*7);x.save();x.translate(540,790);x.scale(back(u)*pulse,back(u)*pulse);x.fillStyle='#FF0033';rr(-230,-62,460,124,62);x.fill();txt('SUBSCRIBE',0,4,62,'#fff',null);x.restore();}
    txt('new play break every day',540,920,46,'#fff','#3A2240',0.18,'center',600);
    squad(t,1330,1.0,true,{x:540,y:790});
  }
  }
  x.setTransform(1,0,0,1,0,0);
  CUTS.forEach(c=>{const u=(t-c+0.12)/0.3;if(u>0&&u<1){x.fillStyle=`rgba(255,255,255,${0.55*(1-Math.abs(u*2-1))})`;x.fillRect(0,0,W,H);}});
}
const WARP=[[0.16, 0.16], [2.8, 2.88], [4.16, 4.24], [6.64, 6.8], [8.0, 8.16], [10.0, 10.24], [10.8, 10.88], [13.08, 13.28], [15.0, 15.24], [16.24, 16.56], [17.68, 18.0], [18.56, 18.846], [20.448, 20.613], [21.6, 21.68], [23.6, 23.64], [25.12, 25.04], [25.88, 25.8], [26.4, 26.32], [28.16, 28.4], [28.86, 29.02], [30.4, 30.56], [32.571, 32.32], [33.76, 33.76]];function warp(t){const v=t-0.2;if(v<=WARP[0][1])return t;for(let i=0;i<WARP.length-1;i++){const a=WARP[i],b=WARP[i+1];if(v<=b[1]){const u=(v-a[1])/(b[1]-a[1]);return a[0]+(b[0]-a[0])*u+0.2;}}return t;}
window.renderFrame=t=>renderTrailer(warp(t));
