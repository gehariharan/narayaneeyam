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
import { statusOf } from './feedback-log.mjs';
import { REPLY_STATES, REPLY_LABELS, replyDate } from './views.mjs';

export { REPLY_STATES, REPLY_LABELS, replyDate };
export const repliesPath = root => path.join(root, 'art/feedback/replies.json');
const ID = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/;
const VERSION = /^v\d{3}$/;
const pinned = item => typeof item.file === 'string' && /^[a-f0-9]{64}$/.test(item.sha256 || '');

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
    if (r.kind === 'text' ? !VERSION.test(r.shown || '') : r.shown !== undefined) throw new Error(`A text fix's reply, and only that, names the painting version shown when it was written: ${where}`);
    const pictured = r.before !== undefined || r.after !== undefined;
    if (r.kind === 'image') {
      if (!r.before || !VERSION.test(r.before.version || '') || !pinned(r.before)) throw new Error(`A redrawn painting's reply names the earlier painting by file and checksum: ${where}`);
      if (!r.after || !VERSION.test(r.after.version || '') || r.after.version === r.before.version) throw new Error(`A redrawn painting's reply names the new version: ${where}`);
      if ((r.after.file !== undefined || r.after.sha256 !== undefined) && !pinned(r.after)) throw new Error(`A replaced painting is named by file and checksum: ${where}`);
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

// A later painting has replaced the one an image reply was fixed with. Such a reply keeps its own
// pictures, so its fixed painting must be pinned by file and checksum.
function isReplaced(r, matte, where) {
  if (r.kind !== 'image' || r.after.version === matte.version) return false;
  if (!r.after.file) throw new Error(`Reply ${r.id} says ${where} is fixed as ${r.after.version}, but the card shows ${matte.version}; a replaced painting needs its file and checksum`);
  return true;
}

// The fix a stanza's card shows: the work list's own (rowFix) plus the fixed replies that are about
// the painting shown now and that the reviewer has not confirmed: an image reply fixed with it, or a
// text reply written while it was shown. The before/after toggle uses the most recent earlier
// painting among them.
export function replyFix(replies, matte, log, workFix, where) {
  const current = r => (r.kind === 'text' ? r.shown === matte.version : !isReplaced(r, matte, where));
  const fixed = replies.filter(r => r.state === 'fixed' && current(r) && statusOf(log, r.id) !== 'confirmed');
  if (!fixed.length) return workFix;
  const images = fixed.filter(r => r.kind === 'image');
  const previous = [workFix?.previous, ...images.map(r => r.before)].filter(Boolean)
    .reduce((latest, item) => (!latest || item.version > latest.version ? item : latest), null);
  return {
    notes: [...new Set([...(workFix?.notes || []), ...fixed.map(r => r.id)])],
    kind: images.length ? 'image' : workFix?.kind || 'text',
    version: matte.version,
    previous,
  };
}

// The replies as the card and the replies page show them. `painting` checks a pinned painting's
// checksum and returns its picture; `shown` is the picture on the card.
export async function replyViews(replies, shown, where, painting) {
  const views = [];
  for (const r of replies) {
    const view = { id: r.id, state: r.state, ...(r.kind ? { kind: r.kind } : {}), at: r.at, reply: r.reply };
    if (r.kind === 'image') {
      const replaced = isReplaced(r, shown, where);
      view.before = await painting(r.before);
      view.after = replaced ? { ...await painting(r.after), replaced: true } : { key: shown.key, version: shown.version };
    }
    views.push(view);
  }
  return views;
}
