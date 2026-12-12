// ===== HORIZONTAL 16:9 WRAPPER =====
(function(){
 const SW=1920,SH=1080,S=0.83,OX=(SW/S-1080)/2,OY=-200;
 cv.width=SW;cv.height=SH;
 const base=new DOMMatrix().scale(S,S).translate(OX,OY);
 const origST=x.setTransform.bind(x);
 x.setTransform=function(a,b,c,d,e,f){if(a instanceof DOMMatrix)return origST(base.multiply(a));origST(base.multiply(new DOMMatrix([a,b,c,d,e,f])));};
 const origFR=x.fillRect.bind(x);
 x.fillRect=function(a,b,c,d){if(a<=0&&b<=0&&c>=W&&d>=H)return origFR(-OX-50,-OY-H,W+2*OX+100,3*H);if(a<=0&&c>=W)return origFR(-OX-50,b,W+2*OX+100,d);return origFR(a,b,c,d);};
 const origBG=background;
 function hbg(t){origST(1,0,0,1,0,0);const g=x.createLinearGradient(0,0,0,SH);g.addColorStop(0,'#9BE6FA');g.addColorStop(0.6,'#4DB6E8');g.addColorStop(1,'#2F8FD0');x.fillStyle=g;origFR(0,0,SW,SH);
  x.save();x.globalCompositeOperation='lighter';for(let i=0;i<7;i++){const rx=SW*(0.05+i*0.15);x.fillStyle=`rgba(255,255,230,${0.07+0.04*Math.sin(t*0.8+i)})`;x.beginPath();x.moveTo(rx,-10);x.lineTo(rx+110,-10);x.lineTo(rx-200,SH);x.lineTo(rx-330,SH);x.closePath();x.fill();}x.restore();
  const r=rng(77);for(let i=0;i<70;i++){const bx=r()*SW,sp=30+r()*70,ph=r()*1400,s=3+r()*10;const y=SH+40-((t*sp+ph)%(SH+120));bubble(bx+Math.sin(t*1.2+ph)*10,y,s,0.75);}
  x.fillStyle='#F7E3B5';x.beginPath();x.moveTo(0,985);x.quadraticCurveTo(500,950,960,975);x.quadraticCurveTo(1450,1000,SW,960);x.lineTo(SW,SH);x.lineTo(0,SH);x.fill();
  x.fillStyle='#F2D59C';x.beginPath();x.moveTo(0,1030);x.quadraticCurveTo(700,1005,1300,1030);x.lineTo(SW,1020);x.lineTo(SW,SH);x.lineTo(0,SH);x.fill();
  [[60,420,'#2FA866'],[110,320,'#5ED690'],[1860,440,'#2FA866'],[1810,300,'#5ED690'],[300,260,'#5ED690'],[1620,280,'#2FA866']].forEach((w,i)=>{x.strokeStyle=w[2];x.lineWidth=16;x.lineCap='round';x.beginPath();x.moveTo(w[0],1000);for(let k=1;k<=5;k++)x.lineTo(w[0]+Math.sin(t*1.4+i+k*0.8)*16*k/5,1000-w[1]*k/5);x.stroke();});
 }
 background=function(t){};
 const prev=window.renderFrame;
 window.renderFrame=function(t){hbg(t);x.setTransform(1,0,0,1,0,0);prev(t);};
})();
