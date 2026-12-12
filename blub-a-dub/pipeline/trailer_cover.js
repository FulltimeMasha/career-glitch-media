function logoWord(wd,cx,cy,size){x.font=`700 ${size}px Fred`;const tw=x.measureText(wd).width;const cols=['#FFDB5C','#FFFFFF','#FF8FB2','#FFFFFF'];
  for(let k=0;k<wd.length;k++){const pre=x.measureText(wd.slice(0,k)).width,cw=x.measureText(wd[k]).width;txt(wd[k],cx-tw/2+pre+cw/2,cy+Math.sin(k*1.1)*size*0.08,size,cols[k%4],'#3A2240',0.17);}}
function sparkle(cx,cy,r,c){x.save();x.translate(cx,cy);x.fillStyle=c;x.beginPath();for(let i=0;i<8;i++){const a=i*PI/4,rr2=i%2?r*0.35:r;x.lineTo(Math.cos(a)*rr2,Math.sin(a)*rr2);}x.fill();x.restore();}
function motionLines(cx,cy,w){x.save();x.strokeStyle='rgba(255,255,255,0.8)';x.lineCap='round';x.lineWidth=w*0.12;for(let i=-1;i<=1;i++){x.beginPath();x.moveTo(cx-w*0.6,cy+i*w*0.5);x.lineTo(cx+w*0.6,cy+i*w*0.5-w*0.15);x.stroke();}x.restore();}
function renderTrailerThumb(v){setSize(1280,720);waterBg(1280,720,0,600);
  const wm={closed:false,happy:true,bounce:true,wave:true};const t=0.45;
  if(v==1){
    // squad jumping on the right
    const tg={x:860,y:330};
    drawTurtle(t,1150,560,1.05,tg,wm);drawCrab(t,700,575,1.05,tg,wm);drawOsmi(t,1120,240,1.0,tg,wm);
    drawBulya(t,{x:900,y:330},2.8,0,{happy:true,wave:true});x.setTransform(1,0,0,1,0,0);
    motionLines(560,330,60);sparkle(1220,90,26,'#FFDB5C');sparkle(640,120,20,'#fff');
    txt('OFF THE',300,170,110,'#FFFFFF','#3A2240',0.2);txt('COUCH!',300,300,140,'#FFDB5C','#3A2240',0.2);
    pill('3-min play breaks',300,440,50,1,'#FF6FA5','#fff');pill('kids 3–6',300,540,42,1,'#FFFFFF');
  }else{
    const tg={x:640,y:280};
    drawCrab(t,230,560,1.25,tg,wm);drawTurtle(t,1060,555,1.3,tg,wm);drawOsmi(t,1120,200,1.0,tg,wm);
    drawBulya(t,{x:640,y:470},2.4,0,{happy:true,wave:true});x.setTransform(1,0,0,1,0,0);
    sparkle(160,110,24,'#FFDB5C');sparkle(930,90,18,'#fff');
    txt('MEET',640,95,70,'#FFFFFF','#3A2240',0.2);logoWord('Blub-a-Dub!',640,215,150);
    pill('screen time that gets kids moving',640,335,40,1,'#FF6FA5','#fff');
  }}
function renderTrailerCover(){setSize(1080,1920);waterBg(1080,1920,0,1560);
  const wm={closed:false,happy:true,bounce:true,wave:true};const t=0.45,tg={x:540,y:1000};
  drawTurtle(t,830,1500,1.6,tg,wm);drawCrab(t,250,1510,1.6,tg,wm);drawOsmi(t,860,830,1.4,tg,wm);
  drawBulya(t,{x:470,y:1040},3.6,0,{happy:true,wave:true});x.setTransform(1,0,0,1,0,0);
  sparkle(170,760,30,'#FFDB5C');sparkle(930,1250,24,'#fff');
  txt('OFF THE',540,320,140,'#FFFFFF','#3A2240',0.2);txt('COUCH!',540,480,170,'#FFDB5C','#3A2240',0.2);
  pill('3-min play breaks · kids 3–6',540,630,48,1,'#FF6FA5','#fff');
  logoWord('Blub-a-Dub!',540,1680,0);}
window.renderTrailerThumb=renderTrailerThumb;window.renderTrailerCover=renderTrailerCover;
