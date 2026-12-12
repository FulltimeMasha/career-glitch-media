import { chromium } from 'playwright';import fs from 'fs';import path from 'path';
const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+path.resolve('scene.html'));await p.evaluate(()=>window.ready);
for(const v of ['A','B']){const d=await p.evaluate(v=>{window._coverB=(v=='B');window.renderCover();return document.getElementById('c').toDataURL('image/jpeg',0.92).split(',')[1];},v);
 fs.writeFileSync(`out/Shorts cover ${v} - Can Your Eyes Catch Me.jpg`,Buffer.from(d,'base64'));}
await b.close();
