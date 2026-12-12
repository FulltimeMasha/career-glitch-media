import { chromium } from 'playwright';
import { spawn } from 'child_process';
import path from 'path';
const args = Object.fromEntries(process.argv.slice(2).map(a => a.replace(/^--/, '').split('=')));
const FPS = 30, DUR = parseFloat(args.dur || '60');
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto('file://' + path.resolve(args.page||'scene.html'));
await page.evaluate(() => window.ready);
if (args.sheet) {
  const ts = args.sheet.split(',').map(Number);
  for (const t of ts) {
    await page.evaluate(t => window.renderFrame(t), t);
    const b64 = await page.evaluate(() => document.getElementById('c').toDataURL('image/jpeg', 0.85).split(',')[1]);
    const fs = await import('fs');
    fs.mkdirSync('sheet', { recursive: true });
    fs.writeFileSync(`sheet/t${t.toFixed(2)}.jpg`, Buffer.from(b64, 'base64'));
  }
  await browser.close(); process.exit(0);
}
const out = args.out || 'video_noaudio.mp4';
const ff = spawn('ffmpeg', ['-y', '-f', 'image2pipe', '-framerate', String(FPS), '-c:v', 'mjpeg', '-i', '-', '-c:v', 'libx264', '-preset', 'veryfast', '-crf', '18', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'ignore', 'inherit'] });
const N = Math.round(DUR * FPS);
const t0 = Date.now();
for (let i = 0; i < N; i++) {
  const b64 = await page.evaluate(t => { window.renderFrame(t); return document.getElementById('c').toDataURL('image/jpeg', 0.93).split(',')[1]; }, i / FPS);
  if (!ff.stdin.write(Buffer.from(b64, 'base64'))) await new Promise(r => ff.stdin.once('drain', r));
  if (i % 150 === 0) console.log(`frame ${i}/${N} ${((Date.now() - t0) / 1000).toFixed(0)}s`);
}
ff.stdin.end();
await new Promise(r => ff.on('close', r));
await browser.close();
console.log('done', out);
