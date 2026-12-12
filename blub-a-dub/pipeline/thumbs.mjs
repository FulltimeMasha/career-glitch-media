import { chromium } from 'playwright';import fs from 'fs';import path from 'path';
const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+path.resolve('scene.html'));await p.evaluate(()=>window.ready);
for(const v of [1,2]){const d=await p.evaluate(v=>{window.renderThumb(v);return document.getElementById('c').toDataURL('image/jpeg',0.92).split(',')[1];},v);
 fs.writeFileSync(`out/Thumbnail ${v==1?'A':'B'} - Can Your Eyes Catch Me.jpg`,Buffer.from(d,'base64'));}
await b.close();
