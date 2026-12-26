import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { createHash } from 'node:crypto';
import { DatabaseSync } from 'node:sqlite';
import { renderChapter, renderIndex, renderReplies, replyDate, REPLY_LABELS } from '../review-site/views.mjs';
import { readReplies, validateReplies, replyFix } from '../review-site/replies.mjs';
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
  const other = { ...ok, id: ID(2), before: { ...ok.before, version: 'v003' } };
  assert.throws(() => replyFix([ok, other], 'D001 S001'), /different earlier paintings/);
  assert.deepEqual(replyFix([ok, { ...open, id: ID(3), state: 'open', before: undefined, after: undefined }], 'D001 S001').notes, [ID(1)], 'only fixed replies count as the fix');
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
    assert.ok(recorded.some(m => m?.file === r.before.file && m.sha256 === r.before.sha256 && m.version === r.before.version), `earlier painting not recorded for ${r.id}`);
    const selected = batches.find(b => b.daskam_id === r.daskam).rows.find(row => row.n === r.stanza).matte;
    assert.equal(selected.version, r.after.version, `reply ${r.id} says fixed as ${r.after.version}, but ${selected.version} is selected`);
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

test('the replies page lists every reply, with filters by dasakam and state, and links each to its sloka', () => {
  const html = renderReplies(dataset, '/narayaneeyam/', true);
  assert.ok(html.includes('<p class="summary">4 comments · 2 fixed, please check · 1 answered, no change · 1 still open</p>'));
  assert.ok(html.includes('<select name="d"><option value="">All</option><option value="1">1</option></select>'));
  for (const label of ['Fixed, please check (2)', 'Answered, no change (1)', 'Still open (1)']) assert.ok(html.includes(label));
  assert.equal((html.match(/<li class="thread"/g) || []).length, 4);
  assert.ok(html.includes(`<li class="thread" data-thread="${ID(3)}" data-state="open" data-daskam="1"><p class="where"><a href="/narayaneeyam/d001#s002">Dasakam 1 · Sloka 2</a></p>`));
  assert.ok(html.includes('data-comments="/narayaneeyam/api/replies"'));
  assert.ok(!html.includes('Fixture:'));
  const preview = renderReplies(dataset, './', false);
  assert.ok(!preview.includes('data-comments') && preview.includes('href="./d001.html#s002"'));
  assert.ok(renderIndex(dataset, '/narayaneeyam/', true).includes('<a href="/narayaneeyam/replies">Comments and our replies</a> (4)'));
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

test('the D034 reviews stay bound to its content through the recorded book wording', async () => {
  const root = new URL('..', import.meta.url).pathname;
  const record = JSON.parse(await fs.readFile(path.join(root, 'art/reviews/book-wording-on-site-20261226.json'), 'utf8'));
  assert.deepEqual(record.files.map(f => f.path), ['content/daskams/d034.json']);
  const current = createHash('sha256').update(await fs.readFile(path.join(root, 'content/daskams/d034.json'))).digest('hex');
  assert.equal(record.files[0].after_sha256, current);
  await assert.doesNotReject(validateSelections(root, await loadSelections(root)));
});
