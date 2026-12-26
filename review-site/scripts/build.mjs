import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import sharp from 'sharp';
import { loadSelections } from '../selections.mjs';
import { validateSelections, reviewFor, validateBundle } from '../image-review.mjs';
import { renderIndex, renderChapter, renderReplies, chapterSlug, isExcludedReference } from '../views.mjs';
import { readLog, rowFix } from '../feedback-log.mjs';
import { readReplies, repliesFor, replyFix, replyViews } from '../replies.mjs';
import { vettedCommentary, commentaryGaps, chapterRevision, contentDasakams, awaitingIds, awaitingChapter, validateAwaiting } from '../awaiting.mjs';
import { reviewTitle } from '../titles.mjs';

const root = path.resolve(import.meta.dirname, '../..');
const dest = path.join(root, 'artifacts/review-site');
await fs.mkdir(path.join(dest, 'media'), { recursive: true });
const assets = {};
const provenance = [];
const made = new Map();
async function asset(source, label) {
  // The same file under the same label (an earlier painting a fix and a reply both show) is made once.
  const once = JSON.stringify([source, label]);
  if (made.has(once)) return made.get(once);
  const data = await fs.readFile(path.join(root, source));
  const sourceHash = crypto.createHash('sha256').update(data).digest('hex');
  const bytes = await sharp(data).rotate().resize({ width: 1672, withoutEnlargement: true }).webp({ quality: 90 }).toBuffer();
  const hash = crypto.createHash('sha256').update(bytes).digest('hex');
  const key = `media/${label}-${hash.slice(0, 16)}.webp`;
  await fs.writeFile(path.join(dest, key), bytes);
  assets[key] = { type: 'image/webp', bytes: bytes.length, sha256: hash };
  provenance.push({ source, sourceHash, key });
  made.set(once, key);
  return key;
}
const chapters = [];
const batches = await loadSelections(root);
const validation = await validateSelections(root, batches);
// The studio's replies to reviewer comments (art/feedback/replies.json), matched by comment id.
const replyDoc = await readReplies(root);
const usedReplies = new Set();
for (const importedSelection of batches) {
  const id = importedSelection.daskam_id;
  const d = chapterSlug(id);
  const content=JSON.parse(await fs.readFile(path.join(root, `content/daskams/${d}.json`)));
  const plan=JSON.parse(await fs.readFile(path.join(root, `art/plans/${d}.json`)));
  const stanzaGaps=await commentaryGaps(root,id);
  const chapter={id,title:`Dasakam ${id}`,description:content.description||importedSelection.description||'',reviewNotice:importedSelection.review_notice||'',rows:[]};
  // The studio's review work list (art/feedback/dNNN.json): notes a new painting or a text fix answers.
  const log=await readLog(root,id);
  for(const stanza of content.stanzas.filter(s=>importedSelection.rows.some(r=>r.n===s.n))){
    const n=stanza.n,s=String(n).padStart(3,'0');
    const selected=importedSelection.rows.find(r=>r.n===n);
    if(!selected)throw new Error(`Missing ${d} selection ${n}`);
    const images=[];
    const references=selected.references||[selected.reference];
    for(const [role,item] of [...references.map(reference=>['reference',reference]),['matte',selected.matte]]){
      const actualHash=crypto.createHash('sha256').update(await fs.readFile(path.join(root,item.file))).digest('hex');
      if(actualHash!==item.sha256)throw new Error(`Selection checksum mismatch for ${d} S${s} ${role}`);
      const mediaLabel=id===5?`${d}-s${s}-${role}-${item.version||'selected'}`:role==='reference'&&references.length>1?`${d}-s${s}-${role}-${item.version}`:`${d}-s${s}-${role}`;
      const review = role === 'reference' ? null : reviewFor(validation, { ...item, chapter:id, sloka:n, role });
      images.push({role,label:role,displayLabel:item.displayLabel,version:item.version,key:await asset(item.file,mediaLabel), ...(review ? {inspectionStatus:review.status,inspectionLabel:review.label} : {}), ...(role === 'reference' && isExcludedReference(item) ? {excluded:true} : {})});
    }
    for(const item of selected.alternates||[]){
      const actualHash=crypto.createHash('sha256').update(await fs.readFile(path.join(root,item.file))).digest('hex');
      if(actualHash!==item.sha256)throw new Error(`Selection checksum mismatch for ${d} S${s} alternate ${item.version||''}`);
      const review = reviewFor(validation, { ...item, chapter:id, sloka:n, role:'alternate' });
      images.push({inspectionStatus:review.status,inspectionLabel:review.label,role:'alternate',label:item.label||'Alternate candidate',displayLabel:item.displayLabel||item.label,version:item.version,key:await asset(item.file,`${d}-s${s}-alternate-${item.version||'candidate'}`)});
    }
    // A fix shows on the card as "Fixed, re-check"; a redrawn painting also carries the earlier
    // painting the note was about, so the reviewer can toggle before/after.
    const where=`${d} S${s}`,matte=selected.matte;
    const painting=async item=>{
      const actualHash=crypto.createHash('sha256').update(await fs.readFile(path.join(root,item.file))).digest('hex');
      if(actualHash!==item.sha256)throw new Error(`Checksum mismatch for the earlier painting of ${where} ${item.version}`);
      return {key:await asset(item.file,`${d}-s${s}-previous-${item.version}`),version:item.version};
    };
    // Replies to this stanza's comments. A fixed reply on a redrawn painting names the version shown
    // now, or pins the replaced painting it was fixed with and no longer counts as this card's fix.
    const stanzaReplies=repliesFor(replyDoc,id,n);
    const answered=replyFix(stanzaReplies,matte,log,rowFix(log,id,n,matte),where);
    let fix;
    if(answered){
      fix={notes:answered.notes,kind:answered.kind,version:answered.version};
      if(answered.previous)fix.previous=await painting(answered.previous);
    }
    let replies;
    if(stanzaReplies.length){
      replies=await replyViews(stanzaReplies,{key:images.find(i=>i.role==='matte').key,version:matte.version},where,painting);
      for(const r of stanzaReplies)usedReplies.add(r.id);
    }
    const gap=stanzaGaps[String(n)];
    chapter.rows.push({n,title:selected.title||reviewTitle(stanza,plan.stanzas.find(x=>x.n===n).alt),...(selected.candidate_status?{candidateStatus:selected.candidate_status}:{}),commentary:vettedCommentary(stanza,id,gap),...(gap?.commentary==='missing'?{commentaryPending:true}:{}),commentarySource:stanza.commentary_source,sanskrit:stanza.sanskrit||'',transliteration:stanza.stanza_roman||'',editorialStatus:stanza.review_status||'needs-review',images,...(fix?{fix}:{}),...(replies?{replies}:{})});
  }
  chapter.representative=(id === 2 ? chapter.rows[0] : (chapter.rows[2]||chapter.rows[0])).images.find(image=>image.role==='matte').key;
  // Feedback is checked against this dasakam's own revision, so republishing one chapter leaves open forms on the others valid.
  chapter.revision=chapterRevision(chapter);
  chapters.push(chapter);
}
chapters.sort((a, b) => a.id - b.id);
const unused=replyDoc.replies.filter(r=>!usedReplies.has(r.id));
if(unused.length)throw new Error(`Replies to stanzas this build does not show: ${unused.map(r=>`D${r.daskam} S${r.stanza} ${r.id}`).join(', ')}`);
// Dasakams with content but no selected batch yet: awaiting-painting cards (see awaiting.mjs).
const awaiting = [];
for (const id of awaitingIds(await contentDasakams(root), batches)) awaiting.push(await awaitingChapter(root, id, { asset }));
const dataset = { revision: crypto.createHash('sha256').update(JSON.stringify([chapters, awaiting])).digest('hex').slice(0, 16), media_upload_strategy: 'delta-v1', chapters, awaiting, assets };
await fs.writeFile(path.join(dest, 'data.json'), JSON.stringify(dataset));
await fs.writeFile(path.join(dest, 'asset-provenance.json'), JSON.stringify(provenance, null, 2));
await fs.writeFile(path.join(dest, 'index.html'), renderIndex(dataset, './', false));
await fs.writeFile(path.join(dest, 'replies.html'), renderReplies(dataset, './', false));
const pages = [...chapters, ...awaiting].sort((a, b) => a.id - b.id);
for (const chapter of pages) await fs.writeFile(path.join(dest, `${chapterSlug(chapter.id)}.html`), renderChapter(chapter, chapter.revision, './', false, pages));
await validateBundle(root, dest);
await validateAwaiting(root, dest, { batches });
console.log(`Built ${chapters.length} chapters, ${chapters.reduce((n,c)=>n+c.rows.length,0)} rows, ${awaiting.length} awaiting painting (${awaiting.reduce((n,c)=>n+c.rows.length,0)} rows) and ${Object.keys(assets).length} distinct review images.`);
