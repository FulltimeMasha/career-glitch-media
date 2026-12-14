// node epcovers.mjs <id> <slug> <fmt>  -> ../covers/<id>-<slug>.jpg (short) or -a.jpg/-b.jpg (long)
import { chromium } from 'playwright';import fs from 'fs';import path from 'path';
const [id,slug,fmt]=process.argv.slice(2);
const b=await chromium.launch();const p=await b.newPage();
await p.goto('file://'+path.resolve(`ep-${id}-cover.html`));await p.evaluate(()=>window.ready);
const shot=async(fn,arg)=>Buffer.from(await p.evaluate(([fn,arg])=>{window[fn](arg);return document.getElementById('c').toDataURL('image/jpeg',0.92).split(',')[1];},[fn,arg]),'base64');
if(fmt=='short'){fs.writeFileSync(`../covers/${id}-${slug}.jpg`,await shot('renderEpCover'));}
else{fs.writeFileSync(`../covers/${id}-${slug}-a.jpg`,await shot('renderEpThumb',1));fs.writeFileSync(`../covers/${id}-${slug}-b.jpg`,await shot('renderEpThumb',2));
 fs.writeFileSync(`../covers/${id}-${slug}-vertical.jpg`,await shot('renderEpCover'));}
await b.close();
