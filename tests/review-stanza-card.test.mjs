import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import { renderChapter, renderIndex, renderReplies, isExcludedReference, visibleText } from '../review-site/views.mjs';
import { loadSelections } from '../review-site/selections.mjs';
import { validateSelections, reviewFor } from '../review-site/image-review.mjs';
import { readReplies, repliesFor, replyViews } from '../review-site/replies.mjs';
import { reviewTitle } from '../review-site/titles.mjs';

// Two small chapters stand in for the ignored release bundle.
const image = (role, n, extra = {}) => ({ role, label: role, version: role === 'reference' ? 'source' : 'v002', key: `media/d001-s00${n}-${role}-${extra.tag || 'a'}.webp`, ...extra });
const d1 = {
  id: 1, revision: 'd001-rev-a', title: 'Dasakam 1', description: 'Fixture one', representative: 'media/d001-s001-matte-a.webp',
  reviewNotice: 'Unapproved candidates. Checksum 0123abcd in art/reviews/d001-review-v002.md.',
  rows: [
    {
      n: 1, title: 'Bhagavan in Vaikuntha', commentary: 'Fixture commentary one', commentarySource: 'intake/D001/photo-captions.txt#1',
      translation: '', sanskrit: 'सान्द्रानन्दावबोधात्मकम्', transliteration: 'sāndrānandāvabōdhātmakam',
      images: [
        image('reference', 1, { displayLabel: 'Original reference' }),
        image('matte', 1, { displayLabel: 'Landscape candidate v002', inspectionStatus: 'inspected', inspectionLabel: 'Visually inspected candidate — not art approval.' }),
        image('alternate', 1, { tag: 'b', displayLabel: 'Landscape candidate v001', inspectionStatus: 'inspected', inspectionLabel: 'Visually inspected candidate — not art approval.' }),
      ],
    },
    {
      n: 2, title: 'Wrong-scene photo', commentary: 'Fixture commentary two', commentarySource: 'intake/D001/photo-captions.txt#2',
      translation: 'Fixture translation two', sanskrit: '', transliteration: '  ',
      images: [
        image('reference', 2, { displayLabel: 'Mismatched context photo (excluded from scene derivation)', excluded: true }),
        image('matte', 2, { displayLabel: 'Landscape candidate v002', inspectionStatus: 'inspected', inspectionLabel: 'Visually inspected candidate — not art approval.' }),
      ],
    },
  ],
};
const d2 = structuredClone(d1);
Object.assign(d2, { id: 2, revision: 'd002-rev-a', title: 'Dasakam 2', reviewNotice: '' });

const sectionOf = (html, n) => html.slice(html.indexOf(`id="s00${n}"`), html.indexOf('</section>', html.indexOf(`id="s00${n}"`)));
const at = (html, needle) => { const i = html.indexOf(needle); assert.ok(i >= 0, `missing ${needle}`); return i; };

test('each stanza card runs painting, alternates, reference, commentary, then the stanza', () => {
  const card = sectionOf(renderChapter(d1), 1);
  const order = [
    'src="/narayaneeyam/media/d001-s001-matte-a.webp"',
    'src="/narayaneeyam/media/d001-s001-alternate-b.webp"',
    'src="/narayaneeyam/media/d001-s001-reference-a.webp"',
    '<span class="label">Commentary</span>',
    'Fixture commentary one',
    '<span class="label">Sloka</span>',
    'सान्द्रानन्दावबोधात्मकम्',
    'sāndrānandāvabōdhātmakam',
    'data-decision="approve"',
    '<summary>Studio details</summary>',
  ].map(needle => at(card, needle));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.ok(card.includes('<figcaption>Painting</figcaption>'));
  assert.ok(card.includes('<figcaption>Alternate painting</figcaption>'));
  assert.ok(card.includes('<figcaption>Reference photo</figcaption>'));
  // The painting opens full size; there is no "Meaning" label and no translation line.
  assert.ok(card.includes('<a data-zoom href="/narayaneeyam/media/d001-s001-matte-a.webp">'));
  assert.ok(!/meaning<\/span>|>Meaning</i.test(card));
  assert.ok(!card.includes('>Translation<'));
  assert.ok(!card.includes('text-missing'));
});

test('a translation is never shown on the card, even when one exists', () => {
  const card = sectionOf(renderChapter(d1), 2);
  assert.ok(at(card, '<span class="label">Commentary</span>') < at(card, '<span class="label">Sloka</span>'));
  assert.ok(!card.includes('Fixture translation two'));
  assert.ok(!/>Translation</i.test(card));
});

test('missing Sanskrit or transliteration shows a small text-missing note', () => {
  const card = sectionOf(renderChapter(d1), 2);
  assert.ok(card.includes('<p class="text-missing">Sanskrit text missing</p>'));
  assert.ok(card.includes('<p class="text-missing">Transliteration missing</p>'));
  assert.ok(!card.includes('class="sanskrit"'));
  assert.ok(!sectionOf(renderChapter(d1), 1).includes('text-missing'));
});

test('a reference the batch excluded as the wrong scene is not shown to the reviewer', () => {
  const html = renderChapter(d1);
  const card = sectionOf(html, 2);
  assert.ok(!card.includes('src="/narayaneeyam/media/d001-s002-reference-a.webp"'));
  assert.ok(!card.includes('<figure class="reference">'));
  assert.ok(card.includes('src="/narayaneeyam/media/d001-s002-matte-a.webp"'));
  assert.ok(isExcludedReference({ displayLabel: 'Mismatched context photo (excluded from scene derivation)' }));
  assert.ok(isExcludedReference({ label: 'Mismatched context photo (excluded from scene derivation; canonical scene controls)' }));
  assert.ok(!isExcludedReference({ displayLabel: 'Original reference', label: 'Original reference (caption/photo mismatch; canonical scene controls)' }));
  assert.ok(!isExcludedReference({ displayLabel: 'Broad context reference (environment only)' }));
});

test('studio jargon is folded into collapsed Studio details', () => {
  const html = renderChapter(d1);
  const visible = html.replace(/<details class="studio[^"]*">[\s\S]*?<\/details>/g, '');
  for (const jargon of ['Landscape candidate', 'not art approval', 'Checksum 0123abcd', 'art/reviews/', 'photo-captions.txt', 'media/d001-s001-matte-a.webp</code>']) {
    assert.ok(html.includes(jargon), `studio details keep ${jargon}`);
    assert.ok(!visible.includes(jargon), `${jargon} is visible outside Studio details`);
  }
  assert.ok(!/<details class="studio[^"]*" open/.test(html));
  assert.ok(!html.includes('class="review-notice"') || html.indexOf('class="review-notice"') > html.indexOf('<summary>Studio details</summary>'));
  assert.ok(!renderChapter(d2).includes('class="studio chapter-studio"'));
});

test('the decision note form carries the dasakam revision', () => {
  const card = sectionOf(renderChapter(d1, undefined, '/narayaneeyam/', true, [d1, d2]), 1);
  assert.ok(card.includes('<form data-feedback action="/narayaneeyam/api/feedback" hidden><input type="hidden" name="daskam" value="1"><input type="hidden" name="sloka" value="1"><input type="hidden" name="revision" value="d001-rev-a"><input type="hidden" name="decision" value="">'));
  assert.ok(!card.includes('name="name"'));
  assert.ok(!sectionOf(renderChapter(d1, undefined, './', false), 1).includes('data-feedback'));
});

test('the page keeps a phone-width layout', () => {
  const html = renderChapter(d1);
  assert.ok(html.includes('<meta name="viewport" content="width=device-width,initial-scale=1">'));
  assert.match(html, /@media\(max-width:650px\)\{[^}]*\}[^@]*\.references figure\{width:100%\}/);
});

test('on a desktop the painting sits beside the reference, commentary, stanza and review controls', () => {
  const card = sectionOf(renderChapter(d1, undefined, '/narayaneeyam/', true, [d1, d2]), 1);
  const art = card.slice(at(card, '<div class="card-art">'), at(card, '<div class="card-side">'));
  const side = card.slice(at(card, '<div class="card-side">'));
  // Left: the painting and its alternates only.
  assert.ok(art.includes('src="/narayaneeyam/media/d001-s001-matte-a.webp"'));
  assert.ok(art.includes('src="/narayaneeyam/media/d001-s001-alternate-b.webp"'));
  for (const elsewhere of ['class="reference"', 'Commentary', 'Sloka', 'data-decide', 'Studio details']) assert.ok(!art.includes(elsewhere), `${elsewhere} stays out of the painting column`);
  // Right: reference, commentary, stanza, decisions, then studio details, in that order.
  const order = ['src="/narayaneeyam/media/d001-s001-reference-a.webp"', '<span class="label">Commentary</span>', '<span class="label">Sloka</span>', 'data-decision="approve"', '<form data-feedback', '<summary>Studio details</summary>'].map(needle => at(side, needle));
  assert.deepEqual(order, [...order].sort((a, b) => a - b));
  assert.ok(side.includes('<a data-zoom href="/narayaneeyam/media/d001-s001-reference-a.webp">'));
  // A redrawn painting keeps its before/after toggle with the painting.
  const fixed = structuredClone(d1);
  fixed.rows[0].fix = { kind: 'image', version: 'v003', notes: [], previous: { key: 'media/d001-s001-matte-old.webp', version: 'v002' } };
  const fixedCard = sectionOf(renderChapter(fixed), 1);
  assert.ok(at(fixedCard, 'data-compare') < at(fixedCard, '<div class="card-side">'));
  assert.ok(at(fixedCard, 'src="/narayaneeyam/media/d001-s001-matte-old.webp"') < at(fixedCard, '<div class="card-side">'));
});

// Load the review Worker with these chapters in place of the ignored release bundle.
const dataset = { revision: 'whole-dataset', assets: {}, chapters: [d1, d2] };
const source = (await fs.readFile(new URL('../review-site/worker.mjs', import.meta.url), 'utf8'))
  .replace("import data from '../artifacts/review-site/data.json';", `const data=${JSON.stringify(dataset)};`)
  .replace("from './views.mjs'", `from '${new URL('../review-site/views.mjs', import.meta.url).href}'`);
const { feedback } = await import('data:text/javascript;base64,' + Buffer.from(source).toString('base64'));
function makeEnv() {
  const writes = [];
  return { writes, DECISION_LIMIT: { limit: async () => ({ success: true }) }, DB: { prepare: sql => ({ bind: (...args) => ({ run: async () => { writes.push({ sql, args }); } }) }) } };
}
const submit = (body, env, data = dataset) => feedback(new Request('https://gehariharan.com/narayaneeyam/api/feedback', {
  method: 'POST', headers: { 'content-type': 'application/json', origin: 'https://gehariharan.com' },
  body: JSON.stringify({ sloka: 1, decision: 'redraw', reviewer: 'Fixture reviewer', message: 'Check the hand.', website: '', ...body }),
}), env, data);

test('feedback is accepted against its own dasakam revision and stores it', async () => {
  const env = makeEnv();
  assert.equal((await submit({ daskam: 1, revision: 'd001-rev-a' }, env)).status, 201);
  assert.equal((await submit({ daskam: 2, revision: 'd002-rev-a' }, env)).status, 201);
  assert.deepEqual(env.writes.map(w => w.args[7]), ['d001-rev-a', 'd002-rev-a']);
});

test('feedback with another dasakam revision, the dataset revision or a stale one is rejected', async () => {
  const env = makeEnv();
  for (const revision of ['d002-rev-a', 'whole-dataset', 'd001-rev-old', undefined]) {
    const response = await submit({ daskam: 1, revision }, env);
    assert.equal(response.status, 409);
    assert.equal((await response.json()).error, 'This review page has changed. Reload it before submitting.');
  }
  assert.equal(env.writes.length, 0);
});

test('republishing one dasakam leaves open forms on the others valid', async () => {
  const republished = structuredClone(dataset);
  republished.revision = 'whole-dataset-2';
  republished.chapters[1].revision = 'd002-rev-b';
  const env = makeEnv();
  assert.equal((await submit({ daskam: 1, revision: 'd001-rev-a' }, env, republished)).status, 201);
  assert.equal((await submit({ daskam: 2, revision: 'd002-rev-a' }, env, republished)).status, 409);
  assert.equal((await submit({ daskam: 2, revision: 'd002-rev-b' }, env, republished)).status, 201);
});

test('a chapter without its own revision accepts no feedback', async () => {
  const legacy = structuredClone(dataset);
  delete legacy.chapters[0].revision;
  const env = makeEnv();
  assert.equal((await submit({ daskam: 1 }, env, legacy)).status, 409);
  assert.equal((await submit({ daskam: 1, revision: 'whole-dataset' }, env, legacy)).status, 409);
  assert.equal(env.writes.length, 0);
});

// What a visitor can read or hear: the text between tags, the spoken or hovered attributes, and the
// client script's messages. The script's own names (stanzaState, byStanza) are code, not text.
function readable(html) {
  const script = html.match(/<script>([\s\S]*?)<\/script>/)[1].replace(/stanzaState|byStanza/g, '');
  const markup = html.replace(/<(style|script)>[\s\S]*?<\/\1>/g, '');
  const attributes = [...markup.matchAll(/ (?:alt|title|aria-label|placeholder|data-show-before|data-show-after)="([^"]*)"/g)].map(m => m[1]);
  return [markup.replace(/<[^>]*>/g, '\n'), ...attributes, script].join('\n');
}

// The site's chapters from the project's own selections, content, plans and replies. The pictures
// are not in the repository, so each media key is a stand-in.
async function projectData(root) {
  const json = async file => JSON.parse(await fs.readFile(new URL(file, root), 'utf8'));
  const dir = root.pathname;
  const batches = await loadSelections(dir);
  const validation = await validateSelections(dir, batches);
  const replyDoc = await readReplies(dir);
  const chapters = [];
  for (const batch of batches) {
    const id = batch.daskam_id, d = `d${String(id).padStart(3, '0')}`;
    const content = await json(`content/daskams/${d}.json`), plan = await json(`art/plans/${d}.json`);
    const rows = [];
    for (const row of batch.rows) {
      const stanza = content.stanzas.find(x => x.n === row.n);
      const picture = (role, item) => ({ role, label: item.label || role, displayLabel: item.displayLabel || (role === 'alternate' ? item.label : undefined), version: item.version, key: 'media/stand-in.webp', inspectionLabel: role === 'reference' ? undefined : reviewFor(validation, { ...item, chapter: id, sloka: row.n, role })?.label });
      const images = [...(row.references || [row.reference]).map(item => picture('reference', item)), picture('matte', row.matte), ...(row.alternates || []).map(item => picture('alternate', item))];
      const replies = await replyViews(repliesFor(replyDoc, id, row.n), { key: 'media/stand-in.webp', version: row.matte.version }, `${d} S${row.n}`, async item => ({ key: 'media/stand-in.webp', version: item.version }));
      rows.push({ n: row.n, title: row.title || reviewTitle(stanza, plan.stanzas.find(x => x.n === row.n).alt), candidateStatus: row.candidate_status, commentary: stanza.commentary_en || '', commentarySource: stanza.commentary_source, sanskrit: stanza.sanskrit || '', transliteration: stanza.stanza_roman || '', images, replies });
    }
    chapters.push({ id, title: `Dasakam ${id}`, revision: d, reviewNotice: batch.review_notice || '', rows });
  }
  const decisionIds = new Set([...validation.results.values()].flatMap(({ label }) => [...label.matchAll(/ per decision ([\w-]+):/g)].map(m => m[1])).filter(id => /stanza/i.test(id)));
  return { chapters, decisionIds };
}

test('no page of the project shows the word "stanza" to a visitor, except inside a cited decision id', async () => {
  const data = await projectData(new URL('../', import.meta.url));
  const pages = data.chapters;
  assert.ok(pages.length > 0);
  const citedDecisionIds = [...data.decisionIds].sort();
  assert.deepEqual(citedDecisionIds, ['d016-orange-stanzas-call', 'd017-orange-stanzas-call']);
  const withoutCitedIds = text => citedDecisionIds.reduce((rest, id) => rest.replaceAll(`per decision ${id}:`, ''), text);
  for (const live of [true, false]) {
    const base = live ? '/narayaneeyam/' : './';
    const html = [
      ['index', renderIndex(data, base, live)],
      ['replies', renderReplies(data, base, live)],
      ...pages.map(chapter => [chapter.title, renderChapter(chapter, chapter.revision, base, live, pages)]),
    ];
    for (const id of citedDecisionIds) assert.ok(html.some(([, page]) => readable(page).includes(`per decision ${id}:`)), `${id} is not shown as recorded`);
    for (const [name, page] of html) assert.deepEqual(withoutCitedIds(readable(page)).match(/.{0,60}stanza.{0,40}/gi), null, `${name} shows "stanza"`);
  }
});

test('repository text says sloka on the page, in the case it was written, and leaves identifiers alone', () => {
  assert.equal(visibleText('A stanza, Stanza 2, STANZA; stanzas, Stanzas, STANZAS'), 'A sloka, Sloka 2, SLOKA; slokas, Slokas, SLOKAS');
  assert.equal(visibleText('the next stanza’s photo & nostanza pictures'), 'the next sloka’s photo &amp; nosloka pictures');
  assert.equal(visibleText("stanza's"), 'sloka&#39;s');
  assert.equal(visibleText('stanza_gaps'), 'stanza_gaps');
  assert.equal(visibleText('stanza-mapped, multi-stanza, stanza-4'), 'sloka-mapped, multi-sloka, sloka-4');
  assert.equal(visibleText('Stanza 1 per decision d017-orange-stanzas-call: this stanza'), 'Sloka 1 per decision d017-orange-stanzas-call: this sloka');
  assert.equal(visibleText(undefined), '');

  const chapter = structuredClone(d1);
  chapter.reviewNotice = 'Stanzas 1 and 2 are mapped.';
  const [row] = chapter.rows;
  Object.assign(row, {
    title: reviewTitle({}, 'Dasakam 21 stanza 1: canonical form and worship'), candidateStatus: 'Held for this stanza.', commentary: 'This stanza praises Him.',
    commentarySource: 'content/stanza/one.txt', replies: [{ id: 'stanza-reply', state: 'open', at: '2026-12-26', reply: 'The stanza stays open.' }],
  });
  row.images[0].displayLabel = 'Also shows next stanza’s Vishnudutas';
  row.images[1].inspectionLabel = 'Inspected against the stanza';
  const html = renderChapter(chapter);
  for (const shown of ['<h2>Sloka 001 · Dasakam 21 sloka 1: canonical form and worship', 'Slokas 1 and 2 are mapped.', 'Held for this sloka.', 'This sloka praises Him.', 'The sloka stays open.', 'Also shows next sloka’s Vishnudutas', 'Inspected against the sloka']) assert.ok(html.includes(shown), `missing ${shown}`);
  assert.ok(html.includes('data-thread="stanza-reply"') && html.includes('<code>content/stanza/one.txt</code>'));
});
