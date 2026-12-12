import { chromium } from 'playwright';import fs from 'fs';import path from 'path';
const b=await chromium.launch();const p=await b.newPage({viewport:{width:1080,height:1920}});
await p.goto('file://'+path.resolve('scene.html'));await p.evaluate(()=>window.ready);
for(const [fn,name] of [['renderCover','cover'],['renderBanner','banner'],['renderAvatar','avatar']]){
 const d=await p.evaluate(f=>{window[f]();return document.getElementById('c').toDataURL('image/png').split(',')[1];},fn);
 fs.writeFileSync(`out/${name}.png`,Buffer.from(d,'base64'));}
await b.close();
