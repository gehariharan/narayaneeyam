import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { renderChapter, renderIndex, renderReplies, replyDate, stanzaState, fixMessage, REPLY_LABELS } from '../review-site/views.mjs';
import { readReplies, validateReplies, replyFix, replyViews } from '../review-site/replies.mjs';
import { emptyLog, rowFix } from '../review-site/feedback-log.mjs';
import { validateSelections } from '../review-site/image-review.mjs';
import { loadSelections } from '../review-site/selections.mjs';

// Replies under reviewer comments: our reply is site data keyed by the comment id; the comment
// itself (name, date, words) is read on the live site from D1, read only, and only on its own stanza.
const ID = n => `0000000${n}-0000-4000-8000-00000000000${n}`;
const painting = (n, version) => ({ role: 'matte', key: `media/d001-s00${n}-matte-${version}.webp`, version });
const chapter = {
  id: 1, revision: 'rev-replies', title: 'Dasakam 1', description: 'Fixture', representative: 'media/d001-s001-matte-v002.webp',
  rows: [
    { n: 1, commentary: 'One', images: [painting(1, 'v002')], fix: { notes: [ID(1)], kind: 'image', version: 'v002', previous: { key: 'media/d001-s001-previous-v001.webp', version: 'v001' } },
      replies: [{ id: ID(1), state: 'fixed', kind: 'image', at: '2026-12-26', reply: 'Redrawn: the hand now has five fingers.', before: { key: 'media/d001-s001-previous-v001.webp', version: 'v001' }, after: { key: 'media/d001-s001-matte-v002.webp', version: 'v002' } }] },
    { n: 2, commentary: 'Two', images: [painting(2, 'v001')], fix: { notes: [ID(2)], kind: 'text', version: 'v001' },
      replies: [{ id: ID(2), state: 'fixed', kind: 'text', at: '2026-12-26', reply: 'Done: the text now reads HIS.' }, { id: ID(3), state: 'open', at: '2026-12-26', reply: 'Not done yet.' }] },
    { n: 3, commentary: 'Three', images: [painting(3, 'v001')], replies: [{ id: ID(4), state: 'answered', at: '2026-12-26', reply: 'No change: the commentary names him so.' }] },
  ],
};
const dataset = { revision: 'whole', assets: {}, chapters: [chapter] };
const source = (await fs.readFile(new URL('../review-site/worker.mjs', import.meta.url), 'utf8'))
  .replace("import data from '../artifacts/review-site/data.json';", `const data=${JSON.stringify(dataset)};`)
  .replace("from './views.mjs'", `from '${new URL('../review-site/views.mjs', import.meta.url).href}'`);
const worker = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
const migration = name => fs.readFile(new URL(`../review-site/migrations/${name}`, import.meta.url), 'utf8');
async function fixtureDb() {
  const db = new DatabaseSync(':memory:');
  for (const name of ['0001_feedback.sql', '0002_feedback_all_dasakams.sql', '0003_feedback_decisions.sql', '0004_signoffs.sql']) db.exec(await migration(name));
  const add = (id, daskam, sloka, decision, message, at) => db.prepare("INSERT INTO feedback(id,created_at,daskam,sloka,target,category,message,reviewer_name,revision,image_versions,status,decision) VALUES(?,?,?,?,'generated','other',?,'Fixture Reviewer','rev','[]','open',?)").run(id, at, daskam, sloka, message, decision);
  add(ID(1), 1, 1, 'redraw', 'Fixture: the hand has four fingers.', '2026-12-20T10:00:00.000Z');
  add(ID(2), 1, 2, 'text-issue', 'Fixture: his should read HIS.', '2026-12-20T10:01:00.000Z');
  add(ID(3), 1, 2, 'small-edit', 'Fixture: a second request.', '2026-12-20T10:02:00.000Z');
  // A row whose id is a reply's but on another stanza (and one on another dasakam) is never shown for it.
  add(ID(4), 1, 9, 'text-issue', 'Fixture: on another stanza.', '2026-12-20T10:03:00.000Z');
  return db;
}
const makeEnv = db => ({
  DB: { prepare: sql => { if (!/^\s*SELECT/i.test(sql)) throw new Error(`write attempted: ${sql}`); const statement = db.prepare(sql); return { all: async () => ({ results: statement.all() }), bind: (...args) => ({ all: async () => ({ results: statement.all(...args) }) }) }; } },
});
const ORIGIN = 'https://gehariharan.com';

test('reply dates read the same on every device', () => {
  assert.equal(replyDate('2026-12-26'), '26 Dec 2026');
  assert.equal(replyDate('2026-13-01'), '');
  assert.deepEqual(REPLY_LABELS, { fixed: 'Fixed, please check', answered: 'Answered, no change', open: 'Still open' });
});

test('the replies file is checked: one reply per comment id, a known state, plain text, pictures only for a redrawn painting', () => {
  const ok = { id: ID(1), daskam: 1, stanza: 1, state: 'fixed', kind: 'image', at: '2026-12-26', reply: 'Redrawn.', before: { version: 'v001', file: 'artifacts/x.png', sha256: 'a'.repeat(64) }, after: { version: 'v002' } };
  const doc = replies => ({ schema_version: 1, replies });
  assert.doesNotThrow(() => validateReplies(doc([ok])));
  assert.throws(() => validateReplies(doc([ok, ok])), /Two replies to one comment/);
  assert.throws(() => validateReplies(doc([{ ...ok, id: 'n1' }])), /comment id/);
  assert.throws(() => validateReplies(doc([{ ...ok, state: 'closed' }])), /Unknown reply state/);
  assert.throws(() => validateReplies(doc([{ ...ok, state: 'approved' }])), /Unknown reply state/);
  assert.throws(() => validateReplies(doc([{ ...ok, reply: 'Redrawn \u2014 done.' }])), /em dash/);
  assert.throws(() => validateReplies(doc([{ ...ok, before: undefined }])), /earlier painting/);
  assert.throws(() => validateReplies(doc([{ ...ok, after: { version: 'v001' } }])), /new version/);
  const { kind, ...open } = ok;
  assert.throws(() => validateReplies(doc([{ ...open, state: 'open' }])), /Only a redrawn painting's reply shows pictures/);
  assert.throws(() => validateReplies(doc([{ ...ok, state: 'open' }])), /Only a fixed reply has a kind/);
  assert.throws(() => validateReplies(doc([{ ...ok, kind: undefined, before: undefined, after: undefined }])), /painting or the text/);
  const text = { ...open, kind: 'text', shown: 'v002', before: undefined, after: undefined };
  assert.doesNotThrow(() => validateReplies(doc([text])));
  assert.throws(() => validateReplies(doc([{ ...text, shown: undefined }])), /version shown/);
  assert.throws(() => validateReplies(doc([{ ...text, shown: '2' }])), /version shown/);
  assert.throws(() => validateReplies(doc([{ ...ok, shown: 'v002' }])), /version shown/);
  assert.doesNotThrow(() => validateReplies(doc([{ ...ok, after: { version: 'v002', file: 'artifacts/y.png', sha256: 'b'.repeat(64) } }])));
  assert.throws(() => validateReplies(doc([{ ...ok, after: { version: 'v002', file: 'artifacts/y.png' } }])), /file and checksum/);
  assert.throws(() => validateReplies(doc([{ ...ok, after: { version: 'v002', sha256: 'b'.repeat(64) } }])), /file and checksum/);
  assert.deepEqual(replyFix([ok, { ...open, id: ID(3), state: 'open', before: undefined, after: undefined }], { version: 'v002' }, emptyLog(1), null, 'D001 S001').notes, [ID(1)], 'only fixed replies count as the fix');
});

const pin = (version, digit) => ({ version, file: `artifacts/d001/s001/landscape/candidate-${version}.png`, sha256: digit.repeat(64) });
const imageReply = (n, before, after) => ({ id: ID(n), daskam: 1, stanza: 1, state: 'fixed', kind: 'image', at: '2026-12-26', reply: `Redrawn as ${after.version}.`, before, after });

test('a second round on one sloka: each reply keeps its own pictures, and only the latest fix counts', async () => {
  const a = imageReply(1, pin('v003', '3'), pin('v005', '5')), b = imageReply(2, pin('v005', '5'), { version: 'v006' });
  const matte = { version: 'v006', key: 'media/d001-s001-matte-v006.webp' };
  const painting = async item => ({ key: `media/d001-s001-previous-${item.version}.webp`, version: item.version });
  validateReplies({ schema_version: 1, replies: [a, b] });
  for (const replies of [[a, b], [b, a]]) {
    const fix = replyFix(replies, matte, emptyLog(1), null, 'D001 S001');
    assert.deepEqual(fix.notes, [ID(2)]);
    assert.equal(fix.previous.version, 'v005');
    assert.equal(stanzaState(fix, { id: ID(1), decision: 'redraw' }), 'redraw', 'the replaced fix does not answer for the painting shown now');
    assert.equal(stanzaState(fix, { id: ID(2), decision: 'redraw' }), 'fixed');
    const row = { n: 1, commentary: 'One', images: [{ role: 'matte', ...matte }], fix: { ...fix, previous: await painting(fix.previous) }, replies: await replyViews(replies, matte, 'D001 S001', painting) };
    const html = renderChapter({ ...chapter, rows: [row] }, chapter.revision, '/narayaneeyam/', true, [chapter]);
    const threadOf = id => html.split('data-thread="').find(part => part.startsWith(id)).split('</article>')[0];
    const pictures = id => [...threadOf(id).matchAll(/<a data-zoom href="([^"]+)".*?<figcaption>([^<]+)</g)].map(m => [m[1], m[2]]);
    assert.deepEqual(pictures(ID(1)), [['/narayaneeyam/media/d001-s001-previous-v003.webp', 'Before (v003)'], ['/narayaneeyam/media/d001-s001-previous-v005.webp', 'After (v005), since replaced']]);
    assert.deepEqual(pictures(ID(2)), [['/narayaneeyam/media/d001-s001-previous-v005.webp', 'Before (v005)'], ['/narayaneeyam/media/d001-s001-matte-v006.webp', 'After (v006)']]);
    assert.ok(html.includes('data-show-before="Show before (v005)"'));
  }
  // The older reply alone: its pictures stay, and the new painting is not shown as a fix.
  assert.equal(replyFix([a], matte, emptyLog(1), null, 'D001 S001'), null);
  // A fixed version that is neither shown nor pinned stops the build.
  const unpinned = { ...a, after: { version: 'v005' } };
  assert.throws(() => replyFix([unpinned], matte, emptyLog(1), null, 'D001 S001'), /the card shows v006/);
  await assert.rejects(replyViews([unpinned], matte, 'D001 S001', painting), /the card shows v006/);
});

test('the toggle uses the most recent earlier painting among the work list and the replies', () => {
  const note = (id, at, before) => ({ kind: 'note', id, stanza: 1, status: 'open', at, images: [{ role: 'matte', ...before }] });
  const matte = { version: 'v006', answers_notes: ['b'] };
  const fixWith = (listed, replied) => {
    const log = { ...emptyLog(1), entries: [note('b', '2026-12-25T10:00:00.000Z', listed)] };
    return replyFix([imageReply(1, replied, { version: 'v006' })], matte, log, rowFix(log, 1, 1, matte), 'D001 S001');
  };
  assert.deepEqual(fixWith(pin('v005', '5'), pin('v003', '3')).previous, pin('v005', '5'));
  assert.deepEqual(fixWith(pin('v003', '3'), pin('v005', '5')).previous, pin('v005', '5'));
  assert.deepEqual(fixWith(pin('v005', '5'), pin('v003', '3')).notes, ['b', ID(1)]);
});

test('a fix the reviewer already confirmed does not come back as "Fixed, re-check"', () => {
  const text = { id: ID(1), daskam: 1, stanza: 1, state: 'fixed', kind: 'text', shown: 'v002', at: '2026-12-26', reply: 'Done.' };
  const image = imageReply(2, pin('v001', '1'), { version: 'v002' });
  const log = { ...emptyLog(1), entries: [ID(1), ID(2)].flatMap(id => [
    { kind: 'note', id, stanza: 1, status: 'open', at: '2026-12-20T10:00:00.000Z' },
    { kind: 'status', note: id, status: 'fixed', fix: 'text' },
  ]) };
  const matte = { version: 'v002' };
  assert.deepEqual(replyFix([text, image], matte, log, rowFix(log, 1, 1, matte), 'D001 S001').notes, [ID(1), ID(2)]);
  log.entries.push({ kind: 'status', note: ID(1), status: 'confirmed' }, { kind: 'status', note: ID(2), status: 'confirmed' });
  const fix = replyFix([text, image], matte, log, rowFix(log, 1, 1, matte), 'D001 S001');
  assert.equal(fix, null);
  assert.equal(stanzaState(fix, null), 'none');
});

test('an accepted text fix does not come back when a new painting is selected later, and its reply stays', async () => {
  const db = await fixtureDb();
  const reply = { id: ID(2), daskam: 1, stanza: 2, state: 'fixed', kind: 'text', shown: 'v001', at: '2026-12-26', reply: 'Done: the text now reads HIS.' };
  validateReplies({ schema_version: 1, replies: [reply] });
  const page = async version => {
    const shown = painting(2, version);
    const row = { n: 2, commentary: 'Two', images: [shown], replies: await replyViews([reply], shown, 'D001 S002') };
    const fix = replyFix([reply], shown, emptyLog(1), rowFix(emptyLog(1), 1, 2, shown), 'D001 S002');
    return { ...chapter, rows: [fix ? { ...row, fix } : row] };
  };
  const stateOf = async shownChapter => {
    const body = await (await worker.decisions(new Request(`${ORIGIN}/narayaneeyam/api/decisions?daskam=1`), makeEnv(db), { ...dataset, chapters: [shownChapter] })).json();
    return stanzaState(shownChapter.rows[0].fix, body.decisions.find(d => d.sloka === 2));
  };
  const first = await page('v001');
  assert.equal(await stateOf(first), 'fixed');
  db.prepare("INSERT INTO feedback(id,created_at,daskam,sloka,target,category,message,reviewer_name,revision,image_versions,status,decision) VALUES(?,?,1,2,'generated','other','','Fixture Reviewer','rev',?,'open','approve')").run(ID(8), '2026-12-27T10:00:00.000Z', JSON.stringify(first.rows[0].images.map(({ role, key, version }) => ({ role, key, version }))));
  assert.equal(await stateOf(first), 'approve');
  const next = await page('v002');
  assert.equal(await stateOf(next), 'none');
  const html = renderChapter(next, next.revision, '/narayaneeyam/', true, [next]);
  assert.ok(html.includes(`data-thread="${ID(2)}"`) && html.includes('Done: the text now reads HIS.'));
});

test('a card points to our reply only when a reply there answers the fix it shows', () => {
  const fix = { notes: [ID(2)], kind: 'image', version: 'v006' };
  assert.equal(fixMessage(fix, [ID(1), ID(2)], false), 'Redrawn as v006. See our reply below, then approve or ask again.');
  assert.equal(fixMessage(fix, [ID(1)], false), 'Redrawn as v006. Toggle before/after, then approve or ask again.');
  assert.equal(fixMessage({ ...fix, kind: 'text' }, [ID(1)], false), 'Text corrected. Re-read it, then approve or ask again.');
});

test('the project replies file names each comment once and carries no reviewer words', async () => {
  const root = new URL('..', import.meta.url).pathname;
  const { replies } = await readReplies(root);
  assert.ok(replies.length > 0);
  const text = await fs.readFile(path.join(root, 'art/feedback/replies.json'), 'utf8');
  for (const field of ['reviewer', 'reviewer_name', 'message', 'note', 'comment']) assert.ok(!text.includes(`"${field}"`), `replies.json must not carry ${field}`);
  // A redrawn painting's reply names the exact earlier painting a selection batch recorded.
  const batches = await loadSelections(root);
  const all = (await Promise.all((await fs.readdir(path.join(root, 'art/batches'))).filter(f => f.endsWith('.json')).map(async f => JSON.parse(await fs.readFile(path.join(root, 'art/batches', f), 'utf8')))));
  for (const r of replies.filter(r => r.kind === 'image')) {
    const recorded = all.filter(b => b.daskam_id === r.daskam).flatMap(b => (b.rows || []).filter(row => row.n === r.stanza).flatMap(row => [row.matte, ...(row.alternates || [])]));
    const isRecorded = item => recorded.some(m => m?.file === item.file && m.sha256 === item.sha256 && m.version === item.version);
    assert.ok(isRecorded(r.before), `earlier painting not recorded for ${r.id}`);
    const selected = batches.find(b => b.daskam_id === r.daskam).rows.find(row => row.n === r.stanza).matte;
    assert.ok(selected.version === r.after.version || isRecorded(r.after), `reply ${r.id} says fixed as ${r.after.version}, but ${selected.version} is selected`);
  }
});

test('a card shows each comment slot with our reply, its date and state, and small before/after pictures', () => {
  const html = renderChapter(chapter, chapter.revision, '/narayaneeyam/', true, [chapter]);
  assert.equal((html.match(/data-thread="/g) || []).length, 4);
  assert.equal((html.match(/<strong>Our reply<\/strong> · 26 Dec 2026/g) || []).length, 4);
  assert.ok(html.includes('<span class="chip" data-state="fixed">Fixed, please check</span>'));
  assert.ok(html.includes('<span class="chip" data-state="open">Still open</span>'));
  assert.ok(html.includes('<span class="chip" data-state="answered">Answered, no change</span>'));
  assert.ok(html.includes('<a data-zoom href="/narayaneeyam/media/d001-s001-previous-v001.webp"><img class="thumb"'));
  assert.ok(html.includes('<figcaption>Before (v001)</figcaption>') && html.includes('<figcaption>After (v002)</figcaption>'));
  assert.equal((html.match(/class="thumb"/g) || []).length, 2, 'only the redrawn painting has pictures');
  assert.ok(html.includes('href="/narayaneeyam/replies?d=1"'));
  // The page carries no comment words: the live site fills them in from the database.
  assert.ok(!html.includes('Fixture:'));
  assert.ok(html.includes('<p class="said" data-said>Loading…</p>'));
  const preview = renderChapter(chapter, chapter.revision, './', false, [chapter]);
  assert.ok(preview.includes('The comment shows on the live review site.'));
  assert.ok(preview.includes('href="./replies.html?d=1"'));
});

test('the preview replies page lists every reply, says so, and has filters by dasakam and state, and links each to its sloka', () => {
  const html = renderReplies(dataset, '/narayaneeyam/', true, []);
  assert.ok(html.includes('<p class="summary">4 comments · 2 fixed, please check · 1 answered, no change · 1 still open · 0 no reply yet</p>'));
  assert.ok(html.includes('<select name="d"><option value="">All</option><option value="1">1</option></select>'));
  for (const label of ['Fixed, please check (2)', 'Answered, no change (1)', 'Still open (1)']) assert.ok(html.includes(label));
  assert.equal((html.match(/<li class="thread"/g) || []).length, 4);
  assert.ok(html.includes(`<li class="thread" data-thread="${ID(3)}" data-state="open" data-daskam="1"><p class="where"><a href="/narayaneeyam/d001#s002">Dasakam 1 · Sloka 2</a></p>`));
  assert.ok(html.includes('data-comments="/narayaneeyam/api/replies"'));
  assert.ok(!html.includes('Fixture:'));
  const preview = renderReplies(dataset, './', false);
  assert.ok(!preview.includes('data-comments') && preview.includes('href="./d001.html#s002"'));
  assert.ok(preview.includes('4 comments with our reply · ') && preview.includes('This preview shows only the comments we have replied to.'));
  assert.ok(!preview.includes('No reply yet'));
  assert.ok(renderIndex(dataset, '/narayaneeyam/', true).includes('<a href="/narayaneeyam/replies">Comments and our replies</a></p>'));
  assert.ok(!renderIndex({ ...dataset, chapters: [{ ...chapter, rows: chapter.rows.map(({ replies, ...row }) => row) }] }).includes('Comments and our replies'));
});

test('the card API returns each reply\'s comment exactly as stored, only on its own stanza, and writes nothing', async () => {
  const db = await fixtureDb();
  const before = JSON.stringify(db.prepare('SELECT * FROM feedback ORDER BY id').all());
  const body = await (await worker.decisions(new Request(`${ORIGIN}/narayaneeyam/api/decisions?daskam=1`), makeEnv(db), dataset)).json();
  assert.deepEqual(Object.keys(body.comments).sort(), [ID(1), ID(2), ID(3)]);
  assert.deepEqual(body.comments[ID(1)], { id: ID(1), sloka: 1, decision: 'redraw', reviewer: 'Fixture Reviewer', note: 'Fixture: the hand has four fingers.', at: '2026-12-20T10:00:00.000Z' });
  assert.equal(body.comments[ID(4)], undefined, 'a row on another stanza is not this reply\'s comment');
  assert.equal(JSON.stringify(db.prepare('SELECT * FROM feedback ORDER BY id').all()), before);
});

test('the replies API reads every reply\'s comment by id, checks its dasakam and stanza, and writes nothing', async () => {
  const db = await fixtureDb();
  db.prepare("UPDATE feedback SET daskam=2 WHERE id=?").run(ID(3));
  const before = JSON.stringify(db.prepare('SELECT * FROM feedback ORDER BY id').all());
  const response = await worker.replyComments(new Request(`${ORIGIN}/narayaneeyam/api/replies`), makeEnv(db), dataset);
  assert.equal(response.status, 200);
  assert.equal(response.headers.get('cache-control'), 'no-store');
  const { comments } = await response.json();
  assert.deepEqual(Object.keys(comments).sort(), [ID(1), ID(2)], 'rows on another dasakam or stanza are left out');
  assert.equal(comments[ID(2)].note, 'Fixture: his should read HIS.');
  assert.equal(JSON.stringify(db.prepare('SELECT * FROM feedback ORDER BY id').all()), before);
  assert.equal((await worker.replyComments(new Request(`${ORIGIN}/narayaneeyam/api/replies`, { method: 'POST' }), makeEnv(db), dataset)).status, 405);
  assert.equal((await worker.replyComments(new Request(`${ORIGIN}/narayaneeyam/api/replies`, { headers: { 'sec-fetch-site': 'cross-site' } }), makeEnv(db), dataset)).status, 403);
});

test('the live replies page lists every reviewer comment on a bundled stanza and counts them all', async () => {
  const db = await fixtureDb();
  const add = (id, daskam, sloka, decision, message) => db.prepare("INSERT INTO feedback(id,created_at,daskam,sloka,target,category,message,reviewer_name,revision,image_versions,status,decision) VALUES(?,'2026-12-21T10:00:00.000Z',?,?,'generated','other',?,'Fixture Reviewer','rev','[]','open',?)").run(id, daskam, sloka, message, decision);
  add(ID(5), 1, 3, 'redraw', 'Fixture: <b>not answered</b> yet.');
  add(ID(6), 1, 1, 'note', 'Fixture: an old note.');
  add(ID(7), 1, 1, 'approve', '');
  add(ID(8), 2, 1, 'redraw', 'Fixture: on a dasakam not in the bundle.');
  const before = JSON.stringify(db.prepare('SELECT * FROM feedback ORDER BY id').all());
  const cookie = `narayaneeyam_unlock=${await worker.unlockToken('fixture passphrase', Math.floor(Date.now() / 1000) + 3600)}`;
  const get = (route, env) => worker.default.fetch(new Request(`${ORIGIN}${route}`, { headers: { cookie } }), { NARAYANEEYAM_PASSPHRASE: 'fixture passphrase', ...env });
  const html = await (await get('/narayaneeyam/replies', makeEnv(db))).text();
  const listed = [...html.matchAll(/<li class="thread" data-thread="([^"]+)" data-state="([^"]+)"/g)].map(m => [m[1], m[2]]);
  assert.deepEqual(listed, [[ID(1), 'fixed'], [ID(6), 'none'], [ID(2), 'fixed'], [ID(3), 'open'], [ID(4), 'answered'], [ID(5), 'none']]);
  assert.ok(html.includes('6 comments · 2 fixed, please check · 1 answered, no change · 1 still open · 2 no reply yet</p>'));
  assert.ok(html.includes('data-state-filter="none" aria-pressed="false">No reply yet (2)</button>'));
  const unanswered = html.split(`data-thread="${ID(5)}"`)[1].split('</li>')[0];
  assert.ok(unanswered.includes('<span class="chip">No reply yet</span>') && !unanswered.includes('Our reply'));
  assert.ok(!html.includes('Fixture:'), 'the words come from the API');
  const { comments } = await (await get('/narayaneeyam/api/replies', makeEnv(db))).json();
  assert.deepEqual(Object.keys(comments).sort(), [ID(1), ID(2), ID(3), ID(5), ID(6)]);
  assert.equal(comments[ID(5)].note, 'Fixture: <b>not answered</b> yet.');
  assert.equal(JSON.stringify(db.prepare('SELECT * FROM feedback ORDER BY id').all()), before);
  const down = await get('/narayaneeyam/replies', { DB: { prepare: () => { throw new Error('unavailable'); } } });
  assert.equal(down.status, 200);
  const partial = await down.text();
  assert.ok(partial.includes('4 comments with our reply · ') && partial.includes('Comments with no reply yet could not be loaded.'));
});

test('the replies page and its API stay behind the passphrase lock', async () => {
  const env = { NARAYANEEYAM_PASSPHRASE: 'fixture passphrase', ...makeEnv(await fixtureDb()) };
  for (const route of ['/narayaneeyam/replies', '/narayaneeyam/api/replies']) {
    const response = await worker.default.fetch(new Request(`${ORIGIN}${route}`), env);
    assert.equal(response.status, 401, route);
    const text = await response.text();
    assert.ok(!text.includes('data-thread') && !text.includes('Fixture'), route);
  }
  const cookie = `narayaneeyam_unlock=${await worker.unlockToken('fixture passphrase', Math.floor(Date.now() / 1000) + 3600)}`;
  const page = await worker.default.fetch(new Request(`${ORIGIN}/narayaneeyam/replies`, { headers: { cookie } }), env);
  assert.equal(page.status, 200);
  assert.ok((await page.text()).includes('<h1>Comments and replies</h1>'));
});

test('a recorded commentary-only correction keeps a review bound to the content it inspected, and nothing more', async () => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'narayaneeyam-content-correction-'));
  try {
    const content = { schema_version: 1, id: 7, stanzas: [{ n: 1, commentary_en: 'Bhagwan himself came.' }, { n: 2, commentary_en: 'Unchanged.' }] };
    const write = async (file, value) => { await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true }); await fs.writeFile(path.join(root, file), typeof value === 'string' ? value : JSON.stringify(value, null, 2) + '\n'); };
    const sha = text => createHash('sha256').update(text).digest('hex');
    const reviewed = JSON.stringify(content, null, 2) + '\n';
    const corrected = structuredClone(content); corrected.stanzas[0].commentary_en = 'Bhagwan HIMSELF came.';
    const correctedText = JSON.stringify(corrected, null, 2) + '\n';
    await write('content/daskams/d007.json', correctedText);
    await write('art/reviews/book-wording-on-site-20261226.json', { schema_version: 1, files: [{ path: 'content/daskams/d007.json', before_sha256: sha(reviewed), after_sha256: sha(correctedText), field: 'commentary_en', stanzas: [{ n: 1, before: 'Bhagwan himself came.' }] }] });
    const { contentBindingMatches } = await import('../review-site/image-review.mjs');
    const binding = { path: 'content/daskams/d007.json', sha256: sha(reviewed) };
    assert.equal(await contentBindingMatches(root, binding, sha(correctedText)), true);
    // Any other change to the file, even in an unlisted stanza, breaks the binding.
    const more = structuredClone(corrected); more.stanzas[1].commentary_en = 'Changed too.';
    const moreText = JSON.stringify(more, null, 2) + '\n';
    await write('content/daskams/d007.json', moreText);
    assert.equal(await contentBindingMatches(root, binding, sha(moreText)), false);
    // A binding to some other earlier version is not covered.
    assert.equal(await contentBindingMatches(root, { ...binding, sha256: 'b'.repeat(64) }, sha(correctedText)), false);
    // Only content files can be corrected this way.
    assert.equal(await contentBindingMatches(root, { path: 'art/plans/d007.json', sha256: sha(reviewed) }, sha(correctedText)), false);
  } finally { await fs.rm(root, { recursive: true, force: true }); }
});

test('the D034, D053 and D056 reviews stay bound to their content through the recorded commentary corrections', async () => {
  const root = new URL('..', import.meta.url).pathname;
  const record = JSON.parse(await fs.readFile(path.join(root, 'art/reviews/book-wording-on-site-20261226.json'), 'utf8'));
  assert.deepEqual(record.files.map(f => f.path), ['content/daskams/d034.json', 'content/daskams/d053.json', 'content/daskams/d056.json']);
  for (const file of record.files) {
    const current = createHash('sha256').update(await fs.readFile(path.join(root, file.path))).digest('hex');
    assert.equal(file.after_sha256, current);
  }
  await assert.doesNotReject(validateSelections(root, await loadSelections(root)));
});
