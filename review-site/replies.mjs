// The studio's replies to reviewer comments, art/feedback/replies.json: one reply per comment,
// matched by the comment's id in the feedback database. The file keeps only our side: the
// reply, its date and state, and for a redrawn painting the version the comment was made on.
// The comment itself (name, date, text) stays in the database; the live site reads it there
// by id, behind the lock. A reply never closes or approves a reviewer's comment: that stays
// the reviewer's decision on the card.
//
// state  fixed     the fix is in this build ("Fixed, please check"); kind is image or text
//        answered  no change, and the reply gives the reason ("Answered, no change")
//        open      still to do ("Still open"); no picture of an unshown repair goes with it
import fs from 'node:fs/promises';
import path from 'node:path';
import { REPLY_STATES, REPLY_LABELS, replyDate } from './views.mjs';

export { REPLY_STATES, REPLY_LABELS, replyDate };
export const repliesPath = root => path.join(root, 'art/feedback/replies.json');
const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const VERSION = /^v\d{3}$/;

export function validateReplies(doc) {
  if (!doc || doc.schema_version !== 1 || !Array.isArray(doc.replies)) throw new Error('Invalid replies file');
  const seen = new Set();
  for (const r of doc.replies) {
    const where = `reply ${r?.id}`;
    if (!r || typeof r.id !== 'string' || !ID.test(r.id)) throw new Error(`Reply needs a comment id: ${where}`);
    if (seen.has(r.id)) throw new Error(`Two replies to one comment: ${where}`);
    seen.add(r.id);
    if (!Number.isInteger(r.daskam) || r.daskam < 1 || r.daskam > 100 || !Number.isInteger(r.stanza) || r.stanza < 1) throw new Error(`Reply needs its dasakam and stanza: ${where}`);
    if (!REPLY_STATES.includes(r.state)) throw new Error(`Unknown reply state ${r.state}: ${where}`);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(r.at || '') || !replyDate(r.at)) throw new Error(`Reply needs a date: ${where}`);
    if (typeof r.reply !== 'string' || r.reply.trim().length < 3 || r.reply.length > 600 || r.reply.includes('\u2014')) throw new Error(`Reply text must be 3 to 600 characters, without an em dash: ${where}`);
    if (r.state === 'fixed' && !['image', 'text'].includes(r.kind)) throw new Error(`A fixed reply says whether the painting or the text changed: ${where}`);
    if (r.state !== 'fixed' && r.kind !== undefined) throw new Error(`Only a fixed reply has a kind: ${where}`);
    const pictured = r.before !== undefined || r.after !== undefined;
    if (r.kind === 'image') {
      if (!r.before || !VERSION.test(r.before.version || '') || typeof r.before.file !== 'string' || !/^[a-f0-9]{64}$/.test(r.before.sha256 || '')) throw new Error(`A redrawn painting's reply names the earlier painting by file and checksum: ${where}`);
      if (!r.after || !VERSION.test(r.after.version || '') || r.after.version === r.before.version) throw new Error(`A redrawn painting's reply names the new version: ${where}`);
    } else if (pictured) throw new Error(`Only a redrawn painting's reply shows pictures: ${where}`);
  }
  return doc;
}

export async function readReplies(root) {
  let text;
  try { text = await fs.readFile(repliesPath(root), 'utf8'); }
  catch (error) { if (error.code === 'ENOENT') return { schema_version: 1, replies: [] }; throw error; }
  return validateReplies(JSON.parse(text));
}

export const repliesFor = (doc, daskam, stanza) => doc.replies.filter(r => r.daskam === daskam && r.stanza === stanza);

// The reply ids a stanza's card shows as fixed, added to the notes its fix answers; and the
// earlier painting for the before/after toggle, which every image reply on one stanza must share.
export function replyFix(replies, where) {
  const fixed = replies.filter(r => r.state === 'fixed');
  const images = fixed.filter(r => r.kind === 'image');
  const earlier = new Set(images.map(r => JSON.stringify(r.before)));
  if (earlier.size > 1) throw new Error(`Image replies on one stanza name different earlier paintings: ${where}`);
  return { notes: fixed.map(r => r.id), before: images[0]?.before || null, after: images[0]?.after || null };
}
