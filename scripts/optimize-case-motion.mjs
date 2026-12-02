import { spawn } from 'node:child_process';
import { copyFile, mkdir, rename, stat } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { dirname, join } from 'node:path';

// Run with FFMPEG_BIN=/path/to/ffmpeg when ffmpeg is not on PATH.
// Sources stay outside public and are excluded from the Vercel upload.
const root = process.cwd();
const ffmpeg = process.env.FFMPEG_BIN || (existsSync(join(root, 'node_modules/ffmpeg-static/ffmpeg'))
  ? join(root, 'node_modules/ffmpeg-static/ffmpeg') : 'ffmpeg');
const media = [
  "cases/Roo's Ruckus/Roo's Ruckus.mov",
  'cases/Spearthrone/Spearthrone.mov',
  'cases/keno/KENO.mov',
  'cases/xy-ecosystem/1 XYGO - WEB3 Lottery/5.mp4',
  'cases/mars-last-stand/video/mars-gameplay-showcase.mp4',
  'cases/mars-last-stand/video/mars-hive-tyrant-boss.mp4',
  'cases/mars-last-stand/video/mars-blackout-protocol.mp4',
  'cases/mars-last-stand/video/mars-blackout-boss.mp4',
  'cases/mars-last-stand/video/mars-environment-destruction.mp4',
  'cases/aihive/1.gif', 'cases/aihive/4.gif', 'cases/aihive/5.gif',
  'cases/aihive/6.gif', 'cases/aihive/7.gif', 'cases/aihive/12.gif',
  'cases/dispatch-center/11.gif',
  'cases/ineed/Release Version/7.gif', 'cases/ineed/Release Version/14.gif',
  'cases/nexwave/9.gif',
];
function run(args) {
  return new Promise((resolve, reject) => {
    const child = spawn(ffmpeg, args, { stdio: ['ignore', 'ignore', 'pipe'] });
    let error = '';
    child.stderr.on('data', (chunk) => { error += chunk; });
    child.on('error', reject);
    child.on('close', (code) => code === 0 ? resolve() : reject(new Error(error.slice(-1000))));
  });
}
let inputBytes = 0, outputBytes = 0;
for (const relative of media) {
  const original = join(root, 'assets/case-originals', relative);
  const publicFile = join(root, 'public', relative);
  if (!existsSync(original)) {
    await mkdir(dirname(original), { recursive: true });
    await rename(publicFile, original);
  }
  const gif = relative.endsWith('.gif');
  const target = join(root, 'public', gif ? relative.replace(/\.gif$/, '.webp') : relative.replace(/\.mov$/, '.mp4'));
  const candidate = target + '.optimizing';
  const args = gif
    ? ['-hide_banner','-loglevel','error','-y','-i',original,'-vf','fps=15,scale=min(1200\\,iw):-2','-c:v','libwebp_anim','-quality','88','-compression_level','4','-loop','0','-an','-f','webp',candidate]
    : ['-hide_banner','-loglevel','error','-y','-i',original,'-vf','fps=30,scale=min(1920\\,iw):-2','-map','0:v:0','-map','0:a?','-c:v','libx264','-preset','medium','-crf','24','-pix_fmt','yuv420p','-c:a','aac','-b:a','128k','-movflags','+faststart','-f','mp4',candidate];
  await run(args);
  const before = (await stat(original)).size;
  const after = (await stat(candidate)).size;
  if (!gif && after >= before) {
    await copyFile(original, target);
    await (await import('node:fs/promises')).unlink(candidate);
  } else {
    await rename(candidate, target);
  }
  const served = (await stat(target)).size;
  inputBytes += before;
  outputBytes += served;
  console.log(`${relative}: ${(before / 1048576).toFixed(2)} → ${(served / 1048576).toFixed(2)} MB`);
}
console.log(`Total: ${(inputBytes / 1048576).toFixed(1)} → ${(outputBytes / 1048576).toFixed(1)} MB`);
