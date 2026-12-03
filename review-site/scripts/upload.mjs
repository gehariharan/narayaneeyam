import { validateBundle } from '../image-review.mjs';
import { validateAwaiting } from '../awaiting.mjs';
import { computeMediaDelta, supportsMediaDelta } from './media-delta.mjs';
import fs from 'node:fs/promises';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
const run=promisify(execFile);
const root=path.resolve(import.meta.dirname,'../..');
await validateBundle(root, path.join(root,'artifacts/review-site'));
await validateAwaiting(root, path.join(root,'artifacts/review-site'));
const data=JSON.parse(await fs.readFile(path.join(root,'artifacts/review-site/data.json')));
const deltaArg=process.argv.find(a=>a.startsWith('--delta-from='));
let deltaKeys=null;
if(deltaArg){
 const baselineRoot=path.resolve(root,deltaArg.slice('--delta-from='.length));
 const previous=JSON.parse(await fs.readFile(path.join(baselineRoot,'data.json'),'utf8'));
 deltaKeys=new Set(computeMediaDelta(data.assets,previous.assets||{},previous));
 const baselineMode=supportsMediaDelta(previous)?'delta-aware baseline':'baseline lacks delta marker; uploading every asset';
 console.log(`Media delta: ${deltaKeys.size} of ${Object.keys(data.assets).length} assets need upload (${baselineMode}).`);
}
const chapterArg=process.argv.find(a=>a.startsWith('--daskam='));
const chapterId=chapterArg?Number(chapterArg.split('=')[1]):null;
const awaiting=data.awaiting||[];
if(chapterArg&&(!Number.isInteger(chapterId)||![...data.chapters,...awaiting].some(c=>c.id===chapterId)))throw new Error('Unknown daskam');
// --awaiting uploads the reference-photo derivatives of every dasakam awaiting painting.
const awaitingKeys=process.argv.includes('--awaiting')?new Set(awaiting.flatMap(c=>c.rows.flatMap(r=>r.images.map(i=>i.key)))):null;
const prefix=chapterId?`media/d${String(chapterId).padStart(3,'0')}-`:null;
const queue=Object.keys(data.assets).filter(key=>!deltaKeys||deltaKeys.has(key)).filter(key=>!prefix||key.startsWith(prefix)).filter(key=>!awaitingKeys||awaitingKeys.has(key)).filter(key=>!process.argv.includes('--d001-detailed') || /^media\/d001-s\d{3}-glossy-/.test(key));const total=queue.length;let complete=0;
const pause=ms=>new Promise(resolve=>setTimeout(resolve,ms));
await Promise.all(Array.from({length:4},async()=>{
 while(queue.length){const key=queue.shift();
  for(let attempt=1;;attempt++){
   try{
    await run('wrangler',['r2','object','put',`narayaneeyam/${key}`,'--file',path.join(root,'artifacts/review-site',key),'--content-type','image/webp','--cache-control','public, max-age=31536000, immutable','--remote'],{maxBuffer:1024*1024});
    break;
   }catch(error){
    if(attempt>=5)throw error;
    console.warn(`R2 upload retry ${attempt}/4: ${key}`);
    await pause(attempt*2000);
   }
  }
  console.log(`Uploaded ${++complete}/${total}: ${key}`);
 }
}));
