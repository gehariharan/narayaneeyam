import { test } from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import os from 'node:os';
import path from 'node:path';
import { execFile } from 'node:child_process';
import { promisify } from 'node:util';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';
import { validateSelections, validateApprovalCandidate, validateBundle, reviewFor, reviewChecks, sha256, ownerApprovedLabel, ownerApprovedPictures } from '../review-site/image-review.mjs';
import { loadSelections, selectedImages, selectionFiles } from '../review-site/selections.mjs';
import { renderChapter } from '../review-site/views.mjs';

async function fixture(t) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'narayaneeyam-image-review-'));
  t.after(() => fs.rm(root, { recursive: true, force: true }));
  const write = async (file, data) => {
    await fs.mkdir(path.dirname(path.join(root, file)), { recursive: true });
    await fs.writeFile(path.join(root, file), typeof data === 'string' ? data : JSON.stringify(data));
  };
  const bytes = Buffer.from('fixture raster bytes');
  const image = { chapter: 1, sloka: 1, role: 'matte', version: 'v002', file: 'artifacts/d001/s001/landscape/candidate-v002.png', sha256: sha256(bytes) };
  await fs.mkdir(path.dirname(path.join(root, image.file)), { recursive: true });
  await fs.writeFile(path.join(root, image.file), bytes);
  const row = { n: 1, matte: image, alternates: [] };
  const batch = { daskam_id: 1, rows: [row] };
  await write('art/reviews/historical-selection.json', { schema_version: 1, images: [] });
  await write('art/reviews/audit-index.json', { schema_version: 1, images: [], findings: [] });
  const contracts = [];
  for (const [file, data] of [
    ['art/plans/d001.json', { stanzas: [{ n: 1, characters: ['brahma'], scene_brief: 'Brahma with exactly four attached arms and three visible faces.' }] }],
    ['art/bible/series.json', { style: 'matte' }],
    ['art/bible/characters/brahma/character.json', { arms: 4, heads: 4, visible_faces: 3 }]
  ]) {
    await write(file, data);
    contracts.push({ path: file, sha256: sha256(await fs.readFile(path.join(root, file))) });
  }
  await write('art/reviews/fixture-report.md', 'Synthetic inspection evidence for validator tests only. No actual visual pass is claimed.');
  const review = { ...image, reviewer: 'fixture-reviewer', inspected_at: '2026-01-01T00:00:00Z', method: 'individual-native-resolution', outcome: 'pass', findings: [], anatomy_basis: 'Brahma has four distinct attached arms under the scene and character contract; this intentional deity form is not an ordinary human extra-limb defect.', contracts, evidence: [{ path: 'art/reviews/fixture-report.md', sha256: sha256(await fs.readFile(path.join(root, 'art/reviews/fixture-report.md'))) }], checks: Object.fromEntries(reviewChecks.map(check => [check, { status: 'pass', observations: `Synthetic ${check} observation; validator does not inspect pixels.` }])) };
  const save = reviews => write('art/reviews/visual-reviews.json', { schema_version: 1, reviews });
  await save([review]);
  // Populate the same batch files the actual publication consumer loads.
  for (const [i, file] of selectionFiles.entries()) await write(`art/batches/${file}`, i === 0 ? batch : { daskam_id: i + 2, rows: [] });
  const directory = path.join(root, 'bundle');
  const key = 'media/d001-s001-matte-test.webp';
  const derivative = 'synthetic WebP bytes';
  const validation = await validateSelections(root, [batch]);
  const state = reviewFor(validation, image);
  const data = { chapters: [{ id: 1, title: 'Dasakam 1', rows: [{ n: 1, images: [{ role: 'matte', version: image.version, key, inspectionStatus: state.status, inspectionLabel: state.label }] }] }], assets: { [key]: { sha256: sha256(derivative) } } };
  const provenance = [{ source: image.file, sourceHash: image.sha256, key }];
  const bundle = async () => {
    await write('bundle/data.json', data);
    await write('bundle/asset-provenance.json', provenance);
    await write(`bundle/${key}`, derivative);
  };
  await bundle();
  return { root, directory, write, image, row, batch, review, save, data, provenance, bundle, key };
}

// The intake photos are git-ignored; their digests are committed in the reference mural batch.
async function committedReferenceSha(root, file) {
  const batch = JSON.parse(await fs.readFile(path.join(root, 'art/batches/reference-murals-v001.json'), 'utf8'));
  const found = new Set();
  (function walk(node) {
    if (!node || typeof node !== 'object') return;
    if (node.path === file && node.sha256) found.add(node.sha256);
    Object.values(node).forEach(walk);
  })(batch);
  assert.equal(found.size, 1, `one committed digest for ${file}`);
  return [...found][0];
}

// Candidate renders are git-ignored; the exact-version review records commit their digests.
async function committedMatteSha(root, matte) {
  const { reviews } = JSON.parse(await fs.readFile(path.join(root, 'art/reviews/visual-reviews.json'), 'utf8'));
  const found = new Set(reviews.filter(item => item.file === matte.file && item.version === matte.version).map(item => item.sha256));
  assert.equal(found.size, 1, `one committed review digest for ${matte.file}`);
  return [...found][0];
}

test('valid evidence permits the selected version with documented deity anatomy', async t => {
  const f = await fixture(t);
  assert.equal((await validateBundle(f.root, f.directory)).images.length, 1);
  const html = renderChapter(f.data.chapters[0], 'fixture');
  assert.ok(html.includes('Visually inspected candidate'));
  assert.ok(html.includes('not art approval'));
});
test('a plan binds versioned series and character amendments to exact review hashes', async t => {
  const f = await fixture(t);
  const seriesRef = 'art/bible/series-amendment-v001.json';
  const characterRef = 'art/bible/characters/brahma/character-v002.json';
  const plan = JSON.parse(await fs.readFile(path.join(f.root, 'art/plans/d001.json'), 'utf8'));
  plan.series_bible_ref = seriesRef;
  plan.character_bible_bindings = { brahma: characterRef };
  await f.write('art/plans/d001.json', plan);
  await f.write(seriesRef, { id: 'series-amendment-v001', human_skin_tolerance: { accepted_up_to_approx: 140 } });
  await f.write(characterRef, { id: 'brahma', heads: 4, arms: 4, visible_faces: 3 });
  const contracts = f.review.contracts.filter(binding => binding.path !== 'art/plans/d001.json');
  for (const file of ['art/plans/d001.json', seriesRef, characterRef]) {
    contracts.push({ path: file, sha256: sha256(await fs.readFile(path.join(f.root, file))) });
  }
  await f.save([{ ...f.review, contracts }]);
  assert.equal((await validateBundle(f.root, f.directory)).images.length, 1);
  await f.write(seriesRef, { id: 'series-amendment-v001', human_skin_tolerance: { accepted_up_to_approx: 141 } });
  await assert.rejects(validateBundle(f.root, f.directory), /stale contract/);
});
test('missing review, reviewer, report, or rubric observation blocks publication', async t => {
  for (const mutate of [r => [], r => [{ ...r, reviewer: '' }], r => [{ ...r, evidence: [] }], r => [{ ...r, checks: { ...r.checks, faces: { status: 'pass', observations: '' } } }]]) {
    const f = await fixture(t);
    await f.save(mutate(f.review));
    await assert.rejects(validateBundle(f.root, f.directory), /Missing|Incomplete/);
  }
});
test('every selected alternate needs independent evidence, and cannot vanish from the bundle', async t => {
  const f = await fixture(t);
  const alternate = { ...f.image, role: 'alternate', version: 'v001', sha256: sha256('earlier bytes') };
  f.row.alternates.push(alternate);
  await f.write(`art/batches/${selectionFiles[0]}`, f.batch);
  await assert.rejects(validateBundle(f.root, f.directory), /Missing or stale visual inspection/);
  await f.save([f.review, { ...f.review, ...alternate }]);
  await assert.rejects(validateBundle(f.root, f.directory), /omits selected images or visible alternates/);
});
test('a stanza without a selected lead blocks publication', async t => {
  const f = await fixture(t);
  f.batch.rows.push({ n: 2, alternates: [] });
  await f.write(`art/batches/${selectionFiles[0]}`, f.batch);
  await assert.rejects(validateBundle(f.root, f.directory), /Invalid selected image: 1\/2\/matte/);
});
test('changing selected bytes or version invalidates prior review; stale bundle hashes fail', async t => {
  const f = await fixture(t);
  f.image.sha256 = sha256('revised bytes');
  await f.write(`art/batches/${selectionFiles[0]}`, f.batch);
  await assert.rejects(validateBundle(f.root, f.directory), /Missing or stale visual inspection/);
  f.image.sha256 = f.review.sha256;
  f.image.version = 'v003';
  await f.write(`art/batches/${selectionFiles[0]}`, f.batch);
  await assert.rejects(validateBundle(f.root, f.directory), /Missing or stale visual inspection/);
  f.image.version = f.review.version;
  await f.write(`art/batches/${selectionFiles[0]}`, f.batch);
  f.provenance[0].sourceHash = sha256('wrong source');
  await f.bundle();
  await assert.rejects(validateBundle(f.root, f.directory), /Stale bundled source/);
  f.provenance[0].sourceHash = f.image.sha256;
  await f.bundle();
  await f.write(`bundle/${f.key}`, 'changed derivative');
  await assert.rejects(validateBundle(f.root, f.directory), /Stale bundled derivative/);
});
test('defects and uncertainty block even a contradictory claimed pass', async t => {
  for (const outcome of ['needs-fix', 'uncertain', 'needs-human-review', 'pass']) {
    const f = await fixture(t);
    await f.save([{ ...f.review, outcome, findings: [{ id: 'F1', severity: 'low', status: 'uncertain', observed: 'Hand occluded; cannot verify attachment.' }] }]);
    await assert.rejects(validateBundle(f.root, f.directory), /Unresolved defects or uncertainty/);
  }
});
test('contract and report edits make evidence stale', async t => {
  const f = await fixture(t);
  await f.write('art/bible/characters/brahma/character.json', { arms: 4, clarification: 'changed contract' });
  await assert.rejects(validateBundle(f.root, f.directory), /stale contract/);
  const g = await fixture(t);
  await g.write('art/reviews/fixture-report.md', 'Changed inspection record');
  await assert.rejects(validateBundle(g.root, g.directory), /Stale inspection report/);
});
test('unchanged historical selections remain review material; revised hashes and new roles cannot inherit exemption', async t => {
  const f = await fixture(t);
  await f.write('art/reviews/historical-selection.json', { schema_version: 1, images: [f.image] });
  await f.save([]);
  const validation = await validateSelections(f.root, [f.batch]);
  const state = reviewFor(validation, f.image);
  assert.equal(state.status, 'historical');
  f.data.chapters[0].rows[0].images[0].inspectionStatus = state.status;
  f.data.chapters[0].rows[0].images[0].inspectionLabel = state.label;
  await f.bundle();
  await validateBundle(f.root, f.directory);
  assert.ok(renderChapter(f.data.chapters[0], 'fixture').includes('Historical review material'));
  f.image.sha256 = sha256('revised historical image');
  await assert.rejects(validateSelections(f.root, [f.batch]), /Missing or stale/);
  f.image.sha256 = f.review.sha256;
  f.row.alternates.push({ ...f.image, role: 'alternate' });
  await assert.rejects(validateSelections(f.root, [f.batch]), /Missing or stale/);
});
test('extra bundled selections and false clearance labels cannot pass the consumer', async t => {
  const f = await fixture(t);
  const image = f.data.chapters[0].rows[0].images[0];
  image.inspectionLabel = 'Approved';
  await f.bundle();
  await assert.rejects(validateBundle(f.root, f.directory), /bundled review label/);
  const g = await fixture(t);
  g.data.chapters[0].rows[0].images.push({ ...g.data.chapters[0].rows[0].images[0], version: 'unreviewed' });
  await g.bundle();
  await assert.rejects(validateBundle(g.root, g.directory), /Unexpected\/duplicate/);
});

test('bundled chapter notices must preserve the selected D074 exception disclosure', async t => {
  const f = await fixture(t);
  const disclosure = 'Stanza 10: the reference photo is shown for comparison only; it was not used as a generation input because it does not match the stanza.';
  const notice = `Unapproved comparison material. ${disclosure}`;
  f.batch.review_notice = notice;
  await f.write(`art/batches/${selectionFiles[0]}`, f.batch);
  f.data.chapters[0].reviewNotice = notice;
  await f.bundle();
  await validateBundle(f.root, f.directory);

  for (const staleNotice of ['Unapproved comparison material.', '', undefined]) {
    f.data.chapters[0].reviewNotice = staleNotice;
    await f.bundle();
    await assert.rejects(validateBundle(f.root, f.directory), /Missing\/stale bundled chapter notice: 1/);
  }
});

test('strict final clearance never exempts historical images', async t => {
  const f = await fixture(t);
  await f.write('art/reviews/historical-selection.json', { schema_version: 1, images: [f.image] });
  await f.save([]);
  await validateSelections(f.root, [f.batch]);
  await assert.rejects(validateSelections(f.root, [f.batch], { final: true }), /Missing or stale/);
  for (const outcome of ['needs-fix', 'uncertain', 'needs-human-review']) {
    await f.save([{ ...f.review, outcome }]);
    await assert.rejects(validateSelections(f.root, [f.batch], { final: true }), /Unresolved/);
  }
  await f.save([f.review]);
  assert.equal(reviewFor(await validateSelections(f.root, [f.batch], { final: true }), f.image).status, 'inspected');
  await fs.writeFile(path.join(f.root, f.image.file), 'revised historical bytes');
  await assert.rejects(validateSelections(f.root, [f.batch], { final: true }), /Selection checksum mismatch/);
  f.image.sha256 = sha256('revised historical bytes');
  await assert.rejects(validateSelections(f.root, [f.batch], { final: true }), /Missing or stale/);
});

test('art approval consumes strict clearance before writing a master or changing approval', async t => {
  const f = await fixture(t);
  const bytes = await sharp({ create: { width: 64, height: 36, channels: 3, background: '#b46c0c' } }).png().toBuffer();
  await fs.mkdir(path.dirname(path.join(f.root, f.image.file)), { recursive: true });
  await fs.writeFile(path.join(f.root, f.image.file), bytes);
  f.image.sha256 = f.review.sha256 = sha256(bytes);
  await f.write('art/reviews/historical-selection.json', { schema_version: 1, images: [f.image] });
  const original = { daskam_id: 1, stanzas: [{ n: 1, landscape: { status: 'planned' } }] };
  await f.write('art/approved/d001.json', original);
  await f.save([]);
  const run = promisify(execFile);
  const script = fileURLToPath(new URL('../scripts/approve-art.mjs', import.meta.url));
  const approve = () => run(process.execPath, [script, '--daskam=1', '--sloka=1', '--orientation=landscape', `--file=${f.image.file}`], { cwd: f.root });
  await assert.rejects(approve(), /Missing or stale visual inspection/);
  assert.deepEqual(JSON.parse(await fs.readFile(path.join(f.root, 'art/approved/d001.json'), 'utf8')), original);
  await assert.rejects(fs.access(path.join(f.root, 'artifacts/d001/s001/landscape/master-v001.png')));
  await f.save([f.review]);
  await approve();
  const approved = JSON.parse(await fs.readFile(path.join(f.root, 'art/approved/d001.json'), 'utf8'));
  assert.equal(approved.stanzas[0].landscape.status, 'approved');
  assert.equal(approved.stanzas[0].landscape.sha256, f.image.sha256);
  // The old review cannot authorize changed source bytes, even with the same filename/version.
  await fs.writeFile(path.join(f.root, f.image.file), await sharp(bytes).negate().png().toBuffer());
  await assert.rejects(approve(), /Missing or stale visual inspection/);
  await assert.rejects(fs.access(path.join(f.root, 'artifacts/d001/s001/landscape/master-v002.png')));
});

test('historical labels disclose the exact-version audit outcome and findings, or read as unreviewed', async t => {
  const f = await fixture(t);
  await f.write('art/reviews/historical-selection.json', { schema_version: 1, images: [f.image] });
  await f.save([]);
  const audit = { chapter: 1, sloka: 1, role: 'lead', version: f.image.version, sha256: f.image.sha256, outcome: 'needs-fix', finding_ids: ['F1'] };
  const finding = { id: 'F1', category: 'character-anatomy-contract', observed: 'Brahma shows only two visible arms. Further detail.' };
  await f.write('art/reviews/audit-index.json', { schema_version: 1, images: [audit], findings: [finding] });
  const state = reviewFor(await validateSelections(f.root, [f.batch]), f.image);
  assert.equal(state.status, 'historical');
  assert.match(state.label, /not cleared for final publication.*outcome for this exact version: needs-fix\. Findings: character-anatomy-contract: Brahma shows only two visible arms\.$/);
  const image = f.data.chapters[0].rows[0].images[0];
  await f.bundle();
  await assert.rejects(validateBundle(f.root, f.directory), /bundled review label/);
  Object.assign(image, { inspectionStatus: state.status, inspectionLabel: state.label });
  await f.bundle();
  await validateBundle(f.root, f.directory);
  assert.ok(renderChapter(f.data.chapters[0], 'fixture').includes('needs-fix. Findings: character-anatomy-contract: Brahma shows only two visible arms.'));
  for (const stale of [{ sha256: sha256('other bytes') }, { version: 'v001' }, { role: 'alternate' }]) {
    await f.write('art/reviews/audit-index.json', { schema_version: 1, images: [{ ...audit, ...stale }], findings: [finding] });
    assert.match(reviewFor(await validateSelections(f.root, [f.batch]), f.image).label, /Unreviewed: no commissioned visual audit/);
  }
  await f.write('art/reviews/audit-index.json', { schema_version: 1, images: [audit], findings: [] });
  await assert.rejects(validateSelections(f.root, [f.batch]), /Unknown audit finding F1/);
  await f.write('art/reviews/audit-index.json', { schema_version: 1, images: [audit], findings: [finding] });
  await assert.rejects(validateSelections(f.root, [f.batch], { final: true }), /Missing or stale/);
});

test('repository historical labels match the preserved audits', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const validation = await validateSelections(root, batches);
  const label = (chapter, sloka, role = 'matte') => reviewFor(validation, selectedImages(batches).find(image => image.chapter === chapter && image.sloka === sloka && image.role === role)).label;
  const frozen = JSON.parse(await fs.readFile(path.join(root, 'art/reviews/historical-selection.json'), 'utf8'));
  assert.match(label(5, 7), /needs-fix\. Findings: composition-style:/);
  const oldLabel = async (chapter, sloka) => {
    const image = frozen.images.find(item => item.chapter === chapter && item.sloka === sloka && item.role === 'matte');
    assert.ok(image, `missing frozen historical selection ${chapter}/${sloka}`);
    const oldValidation = await validateSelections(root, [{ daskam_id: chapter, rows: [{ n: sloka, matte: image }] }]);
    return reviewFor(oldValidation, { ...image, role: 'matte' }).label;
  };
  assert.match(await oldLabel(4, 12), /needs-fix\. Findings: character-anatomy-contract:/);
  assert.match(await oldLabel(3, 1), /uncertain\. Findings: possible-same-person-duplication:/);
  assert.match(label(1, 1), /Captain-accepted residual per decision content-touchup-standing-rule-20261129/);
  assert.match(label(1, 3), /outcome for this exact version: pass\.$/);
  assert.match(label(38, 1), /Unreviewed/);
  assert.match(label(96, 1), /Unreviewed/);
  const labels = [...validation.results.values()].map(item => item.reviewLabel ?? item.label);
  assert.equal(labels.filter(text => /Unreviewed/.test(text)).length, 20);
  assert.ok(labels.every(text => text.includes('not cleared for final publication') || text.includes('not art approval')));
  const historicalLabels = [...validation.results.values()].filter(item => item.status === 'historical');
  assert.ok(historicalLabels.every(item => (item.reviewLabel ?? item.label).includes('not cleared for final publication')));
  assert.equal(historicalLabels.length, 344);
  assert.equal(labels.length - historicalLabels.length, 698);
  const d093 = selectedImages(batches).filter(image => image.chapter === 93).map(image => ({ image, review: reviewFor(validation, image) }));
  assert.equal(d093.length, 10);
  assert.deepEqual(d093.filter(item => item.review.status === 'historical').map(item => item.image.sloka), [3, 6, 7, 9, 10]);
  assert.deepEqual(d093.filter(item => item.review.status === 'inspected').map(item => item.image.sloka), [1, 2, 4, 5, 8]);
  assert.ok(d093.every(item => item.review.label.includes(item.review.status === 'historical' ? 'Captain-accepted residual' : 'not art approval')));
  const d092 = selectedImages(batches).filter(image => image.chapter === 92).map(image => ({ image, review: reviewFor(validation, image) }));
  assert.equal(d092.length, 10);
  assert.deepEqual(d092.filter(item => item.review.status === 'historical').map(item => item.image.sloka), [1, 3, 4, 6, 7, 9, 10]);
  assert.deepEqual(d092.filter(item => item.review.status === 'inspected').map(item => item.image.sloka), [2, 5, 8]);
  assert.ok(d092.every(item => item.review.label.includes(item.review.status === 'historical' ? 'Captain-accepted residual' : 'not art approval')));
  const d090 = selectedImages(batches).filter(image => image.chapter === 90).map(image => ({ image, review: reviewFor(validation, image) }));
  assert.equal(d090.length, 11);
  assert.deepEqual(d090.filter(item => item.review.status === 'historical').map(item => item.image.sloka), [1, 2, 5, 6, 7, 8, 11]);
  assert.deepEqual(d090.filter(item => item.review.status === 'inspected').map(item => item.image.sloka), [3, 4, 9, 10]);
  assert.ok(d090.every(item => item.review.label.includes(item.review.status === 'historical' ? 'Captain-accepted residual' : 'not art approval')));
  const d075 = selectedImages(batches).filter(image => image.chapter === 75).map(image => ({ image, review: reviewFor(validation, image) }));
  assert.equal(d075.length, 10);
  assert.deepEqual(d075.filter(item => item.review.status === 'historical').map(item => item.image.sloka), [1, 2, 3, 4, 5, 7, 9, 10]);
  assert.deepEqual(d075.filter(item => item.review.status === 'inspected').map(item => item.image.sloka), [6, 8]);
  assert.ok(d075.every(item => item.review.label.includes(item.review.status === 'historical' ? 'Captain-accepted residual' : 'not art approval')));
  const d071 = selectedImages(batches).filter(image => image.chapter === 71).map(image => ({ image, review: reviewFor(validation, image) }));
  assert.deepEqual(d071.map(item => [item.image.sloka, item.image.version]), [[1, 'v002'], [2, 'v002'], [3, 'v004'], [4, 'v005'], [5, 'v001'], [6, 'v005'], [7, 'v007'], [8, 'v006'], [9, 'v004'], [10, 'v002']]);
  assert.deepEqual(d071.filter(item => item.review.status === 'historical').map(item => item.image.sloka), [4, 6, 9]);
  assert.ok(d071.every(item => item.review.label.includes(item.review.status === 'historical' ? 'Captain-accepted residual' : 'not art approval')));
  const d001 = selectedImages(batches).filter(image => image.chapter === 1).map(image => ({ image, review: reviewFor(validation, image) }));
  assert.deepEqual(d001.filter(item => [1, 2, 5, 6].includes(item.image.sloka)).map(item => [item.image.sloka, item.image.version]), [[1, 'v005'], [2, 'v007'], [5, 'v007'], [6, 'v005']]);
  assert.ok(d001.filter(item => [1, 2, 5, 6].includes(item.image.sloka)).every(item => item.review.status === 'historical' && /Captain-accepted residual/.test(item.review.label)));
  const d002 = selectedImages(batches).filter(image => image.chapter === 2).map(image => ({ image, review: reviewFor(validation, image) }));
  assert.equal(d002.length, 10);
  assert.deepEqual(d002.filter(item => item.review.status === 'historical').map(item => item.image.sloka), [2, 3, 4, 5, 6, 9, 10]);
  assert.ok(d002.filter(item => item.review.status === 'historical').every(item => /Captain-accepted residual per decision/.test(item.review.label)));
  assert.ok(d002.filter(item => item.review.status !== 'historical').every(item => item.review.status === 'inspected' && item.review.label.includes('not art approval')));
  const d097 = selectedImages(batches).filter(image => image.chapter === 97).map(image => reviewFor(validation, image));
  assert.equal(d097.length, 10);
  assert.ok(d097.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d039 = selectedImages(batches).filter(image => image.chapter === 39).map(image => reviewFor(validation, image));
  assert.equal(d039.length, 10);
  assert.ok(d039.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d037 = selectedImages(batches).filter(image => image.chapter === 37).map(image => reviewFor(validation, image));
  assert.equal(d037.length, 10);
  assert.ok(d037.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d009 = selectedImages(batches).filter(image => image.chapter === 9).map(image => reviewFor(validation, image));
  assert.equal(d009.length, 10);
  assert.ok(d009.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d010 = selectedImages(batches).filter(image => image.chapter === 10).map(image => reviewFor(validation, image));
  assert.equal(d010.length, 10);
  assert.ok(d010.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d011 = selectedImages(batches).filter(image => image.chapter === 11).map(image => reviewFor(validation, image));
  assert.equal(d011.length, 10);
  assert.ok(d011.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d013 = selectedImages(batches).filter(image => image.chapter === 13).map(image => reviewFor(validation, image));
  assert.equal(d013.length, 10);
  assert.ok(d013.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d031 = selectedImages(batches).filter(image => image.chapter === 31).map(image => reviewFor(validation, image));
  assert.equal(d031.length, 10);
  assert.ok(d031.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d034 = selectedImages(batches).filter(image => image.chapter === 34).map(image => reviewFor(validation, image));
  assert.equal(d034.length, 10);
  // 26 Dec 2026 owner approvals: S003, S005, S007 and S009 (picture board) and S004 and S010 (final nine) are exact-checksum residual labels; the rest stay inspected.
  assert.deepEqual(selectedImages(batches).filter(image => image.chapter === 34).filter(image => reviewFor(validation, image).status === 'historical').map(image => image.sloka), [3, 4, 5, 7, 9, 10]);
  assert.ok(d034.every(item => item.label.includes('not art approval') || item.label === ownerApprovedLabel || item.label.includes('owner-picture-board-approval-20261226') || item.label.includes('owner-final-nine-approval-20261226')));
  const d040 = selectedImages(batches).filter(image => image.chapter === 40).map(image => reviewFor(validation, image));
  assert.equal(d040.length, 10);
  assert.ok(d040.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d042 = selectedImages(batches).filter(image => image.chapter === 42).map(image => reviewFor(validation, image));
  assert.equal(d042.length, 11);
  assert.ok(d042.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d048 = selectedImages(batches).filter(image => image.chapter === 48).map(image => reviewFor(validation, image));
  assert.equal(d048.length, 10);
  assert.ok(d048.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d043 = selectedImages(batches).filter(image => image.chapter === 43).map(image => reviewFor(validation, image));
  assert.equal(d043.length, 10);
  assert.ok(d043.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
  const d044 = selectedImages(batches).filter(image => image.chapter === 44).map(image => reviewFor(validation, image));
  assert.equal(d044.length, 10);
  assert.ok(d044.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
});

test('D030 publication exception is limited to the exact S006 selection of batch v018 and never clears approval', async t => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  // The owner's final-nine approval of 26 Dec 2026 replaces S006 v015 in batch v019, so the exception no longer applies live.
  assert.ok(!batches.some(item => item.selectionFile === 'd030-comparison-v018.json'));
  const live = batches.find(item => item.selectionFile === 'd030-comparison-v019.json');
  assert.ok(live && !live.publication_exceptions);
  assert.equal(selectedImages([live]).find(item => item.sloka === 6 && item.role === 'matte').version, 'v024');
  const batch = { ...JSON.parse(await fs.readFile(path.join(root, 'art/batches/d030-comparison-v018.json'), 'utf8')), selectionFile: 'd030-comparison-v018.json' };
  assert.ok(batch);
  const image = selectedImages([batch]).find(item => item.chapter === 30 && item.sloka === 6 && item.role === 'matte');
  const state = reviewFor(await validateSelections(root, [batch]), image);
  assert.equal(image.version, 'v015');
  assert.equal(image.sha256, '9f3e440d7869d3f001a0b1e3305890f7c245b76177e5adc5e2733b2d2bf83038');
  assert.equal(state.status, 'historical');
  assert.match(state.label, /Captain-directed D030 S009-only revision retains the exact live S006 v015 candidate/);
  assert.match(state.label, /central crown inset and plaque/);
  assert.match(state.label, /d030-s006-leave-as-is-s009-priority/);
  // Final approval reads the exact candidate bytes. Originals are git-ignored, so when they are
  // absent, bind the persisted needs-fix review to disposable bytes in an isolated root.
  const hasOriginal = await fs.access(path.join(root, image.file)).then(() => true, () => false);
  let approvalRoot = root, approvalImage = image;
  if (!hasOriginal) {
    approvalRoot = await fs.mkdtemp(path.join(os.tmpdir(), 'narayaneeyam-d030-approval-'));
    t.after(() => fs.rm(approvalRoot, { recursive: true, force: true }));
    const bytes = Buffer.from('disposable D030 S006 v015 stand-in bytes');
    approvalImage = { ...image, sha256: sha256(bytes) };
    const records = JSON.parse(await fs.readFile(path.join(root, 'art/reviews/visual-reviews.json'), 'utf8'));
    const matching = records.reviews.filter(review => ['chapter', 'sloka', 'file', 'version', 'sha256'].every(key => review[key] === image[key]));
    assert.ok(matching.length);
    for (const review of matching) review.sha256 = approvalImage.sha256;
    await fs.mkdir(path.join(approvalRoot, 'art/reviews'), { recursive: true });
    await fs.mkdir(path.dirname(path.join(approvalRoot, image.file)), { recursive: true });
    await fs.writeFile(path.join(approvalRoot, image.file), bytes);
    await fs.writeFile(path.join(approvalRoot, 'art/reviews/visual-reviews.json'), JSON.stringify(records));
    for (const file of ['art/reviews/historical-selection.json', 'art/reviews/audit-index.json']) await fs.copyFile(path.join(root, file), path.join(approvalRoot, file));
  }
  await assert.rejects(validateApprovalCandidate(approvalRoot, approvalImage), /Unresolved defects or uncertainty: 30\/6\/matte\/v015/);

  const changed = structuredClone(batch);
  changed.rows.find(row => row.n === 6).matte.sha256 = '0'.repeat(64);
  await assert.rejects(validateSelections(root, [changed]), /Missing or stale visual inspection: 30\/6\/matte\/v015/);

  const changedRevision = structuredClone(batch);
  changedRevision.rows.find(row => row.n === 9).matte.sha256 = '0'.repeat(64);
  await assert.rejects(validateSelections(root, [changedRevision]), /Unresolved defects or uncertainty: 30\/6\/matte\/v015/);
});

const captainAcceptedResidualFixtures = [
  { chapter: 1, sloka: 1, version: 'v005', file: 'artifacts/d001/s001/landscape/candidate-v005.png', sha256: '3e70521cb8441478b5c226dec3dfdfaacc9306df1ade5ad1b404cb4f72dcb9c7', plan_sha256: '70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'At full-image scale, bright polished gold architecture and glossy idol modelling remain more saturated, finely textured and metallic-looking than the required matte D001 S004/S008 painted-ochre mural treatment' },
  { chapter: 1, sloka: 2, version: 'v007', file: 'artifacts/d001/s002/landscape/candidate-v007.png', sha256: '072859d99a740d048bbae47a0906b79f2104ccd02a8fb9293dd7e9e8b65cdecc', plan_sha256: '70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'Reflective glossy gold and high-contrast shrine/deity modelling still depart from the matte D001 mural style; the left devotee’s skin reads orange/copper at R−B 158' },
  { chapter: 1, sloka: 5, version: 'v007', file: 'artifacts/d001/s005/landscape/candidate-v007.png', sha256: '4a2c8d2024781c2da3168b96a84c22b41936a8420b3f0c05d07d439860aaf516', plan_sha256: '70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'Bright specular gold on the halo and ornaments with a highly detailed glossy finish remains outside the matte D001 S004/S008 painted-ochre mural treatment' },
  { chapter: 1, sloka: 6, version: 'v005', file: 'artifacts/d001/s006/landscape/candidate-v005.png', sha256: '7023ba9df7544cfe58497f5f315e4e8a25b602445370dfee8d3e286b030b2f23', plan_sha256: '70a04915f1f57843b8d6730eff2360c7a723055d30e758f702813eeeaa1e39c9', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'The seated devotee’s skin reads copper-orange at R−B 161, and saturated finely modelled shrine gold remains glossy/specular rather than the required matte D001 temple-mural ochre' },
  { chapter: 2, sloka: 2, version: 'v009', file: 'artifacts/d002/s002/landscape/candidate-v009.png', sha256: 'e4f93b0316dca6dbda007956d2d0452989426b31f0a43276823c714db05fb284', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'After crown reduction the crown remains a jeweled ornamental form, about 53/72 px (0.74× face height), rather than the shared youthful-Krishna contract’s one simple low gold band.' },
  { chapter: 2, sloka: 3, version: 'v009', file: 'artifacts/d002/s003/landscape/candidate-v009.png', sha256: 'e2f6f8815f0a46709b837f7ce0acdfd5c2f693e114e53c8bc7fe293d8f9a7127', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'After crown reduction the crown remains more ornate than the shared one-simple-low-band contract (about 53/73 px, 0.73× face height); the corrected blue palms retain slight shade variation from adjacent forearms (palm medians RGB (76,83,88) and (75,87,114), forearms (83,92,106) and (86,90,99)).' },
  { chapter: 2, sloka: 4, version: 'v008', file: 'artifacts/d002/s004/landscape/candidate-v008.png', sha256: 'eae9a608e5436640d6d2c72ef677bcbf709875e265639b76e1cd7b89f81b780f', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Lakshmi cheek remains orange-reading, median RGB (213,119,34), R−B 179.' },
  { chapter: 2, sloka: 5, version: 'v009', file: 'artifacts/d002/s005/landscape/candidate-v009.png', sha256: 'deea7db651af5cb0feabc188346ccca52d9178b0333060a4c3e2108175832ad7', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Lakshmi cheek remains orange-reading, median RGB (211,122,46), R−B 165.' },
  { chapter: 2, sloka: 6, version: 'v012', file: 'artifacts/d002/s006/landscape/candidate-v012.png', sha256: 'b679525067bbf04c7af76afbf060529c544e3b264756be62c9caf635a192d5d3', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Singer face skin patch remains orange-reading, median RGB (198,105,36), R−B 162.' },
  { chapter: 2, sloka: 9, version: 'v010', file: 'artifacts/d002/s009/landscape/candidate-v010.png', sha256: 'd72cb69af5d43449bf1466e8737112a3911b459f5e47d7a378629a8e1c41ab16', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Seeker chest skin patch remains orange-reading, median RGB (194,96,31), R−B 163.' },
  { chapter: 2, sloka: 10, version: 'v012', file: 'artifacts/d002/s010/landscape/candidate-v012.png', sha256: '7ff2f4e24db6a1c5b9ac5834fdd54641b65706df5a83ce23da05fa1deb413cc8', plan_sha256: '707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'Bhattathiri torso remains orange/copper-reading, median RGB (191,96,28), R−B 163.' },
  { chapter: 17, sloka: 8, version: 'v005', file: 'artifacts/d017/s008/landscape/candidate-v005.png', sha256: '231ae188ee83e0c686e9189830765d7238aa4028b3c1f2fd59098b3a9fcdd16c', plan_sha256: '923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'a pale vertical stroke on Narayana\'s forehead' },
  { chapter: 18, sloka: 9, version: 'v004', file: 'artifacts/d018/s009/landscape/candidate-v004.png', sha256: 'b73ee1c0b7b9a9acf4b3d22882848eff7db33c15029baa48ed92dc692e03d5e2', plan_sha256: 'a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083', decision_id: 'skin-forehead-standing-rule-20261129', flaw: 'a pale vertical streak on Vishnu\'s forehead' },
  { chapter: 18, sloka: 10, version: 'v004', file: 'artifacts/d018/s010/landscape/candidate-v004.png', sha256: '869c3667491400c8b2705ae8a57eab2321ef46763127111e629549573b61ba57', plan_sha256: 'a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083', decision_id: 'skin-forehead-standing-rule-20261129', flaw: "a pale-gold vertical stroke on Prthu's forehead" },
  { chapter: 19, sloka: 5, version: 'v006', file: 'artifacts/d019/s005/landscape/candidate-v006.png', sha256: '53689dcc0801e023037926b510f7b606e71fbace56ebb3f39c8e756b4b028997', plan_sha256: '63ec5ff0632705851f044f19bef91717fce0a480a706a8c69cb6f3de992643e7', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'Narada\'s open teaching hand shows three fingers and a thumb; skin reads warm' },
  { chapter: 19, sloka: 9, version: 'v005', file: 'artifacts/d019/s009/landscape/candidate-v005.png', sha256: '0217f14179acd513b6a0ede6d6e0db51a3d916533f320e4c32a459bbcf459d47', plan_sha256: '63ec5ff0632705851f044f19bef91717fce0a480a706a8c69cb6f3de992643e7', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'the fire burns on open ground apart from the obstructing trees; Marisha\'s skin reads orange' },
  { chapter: 20, sloka: 4, version: 'v006', file: 'artifacts/d020/s004/landscape/candidate-v006.png', sha256: 'f08a51b85fc7801e172e6da922da52056a3e24182be5022065d687fc9d48915e', plan_sha256: '52744e444ae4cf1debd0e8f10e85cc0751b12996e382d1445c208b13988bbc41', decision_id: 'content-touchup-standing-rule-20261129', flaw: 'Nabhi and Merudevi\'s departure toward the hermitage is not clearly shown; skin reads orange' },
  { chapter: 54, sloka: 7, version: 'v018', file: 'artifacts/d054/s007/landscape/candidate-v018.png', sha256: '6d9fe65bf87e8404910d1011fcaa10b5ba5887fde6aac37740ac240d85969fad', plan_sha256: '49261fbee4c5e4b24a46a0f505e733c79ae576cf30897ac51ffb43aedbb74eac', decision_id: 'forehead-marks-call', flaw: 'faint non-U forehead stroke on Krishna' },
  { chapter: 53, sloka: 3, version: 'v020', file: 'artifacts/d053/s003/landscape/candidate-v020.png', sha256: 'cee07c4d6c1c6e571addd70e4b2458f0b48d56a29568e61a4215e0c18cb8f929', plan_sha256: '1876e55287312db942041d77948ce3f470f1267f7e1a4b10e512739f7a9f5a7f', decision_id: 'forehead-marks-call', flaw: 'faint U mark on a companion cowherd boy' },
  { chapter: 56, sloka: 2, version: 'v012', file: 'artifacts/d056/s002/landscape/candidate-v012.png', sha256: '34e81e135b1dd5ef5aba72ba28e98fa012aaf1962bd77d421280c382997d2037', plan_sha256: 'a9019066aea9a7a81836772079b0b1c2d040be377485a24e350d88d40fc2c53b', decision_id: 'd056-s2-call', flaw: 'clap shown with a gap between the palms' },
  { chapter: 51, sloka: 6, version: 'v016', file: 'artifacts/d051/s006/landscape/candidate-v016.png', sha256: 'e81aa739eb8f117a3fd350e5b5bab391a016a2f3555ce00e9362bdf0ce41a84b', plan_sha256: 'da4f1ee31e99156c8638f1774f74bd83213a8cb39942b77235c57ea4d2d855ca', decision_id: 'd051-s6-call', flaw: 'small ochre forehead stroke on Krishna' },
  { chapter: 55, sloka: 3, version: 'v005', file: 'artifacts/d055/s003/landscape/candidate-v005.png', sha256: 'a2ebc835f4f223baf228956a89477c2926c91326da2589c6fa6248664e828c3e', plan_sha256: '61c0235c3c25944e5dc0d9c3234b9c8b9010ed61b42b8cfbb17f00f57c634176', decision_id: 'd055-final-call', flaw: 'side-view foot, fifth toe not visible' },
  { chapter: 52, sloka: 3, version: 'v006', file: 'artifacts/d052/s003/landscape/candidate-v006.png', sha256: '0664a92e3d2bf21392563a03dd9881ec5866af023a4d7bdae596929a243f75fc', plan_sha256: '0dc978e70d589b58a5c52e4f82cd5524ce147bd8c280b1370d62b577c66552a0', decision_id: 'd052-final-call', flaw: 'faint forehead mark on Krishna' },
  { chapter: 52, sloka: 7, version: 'v004', file: 'artifacts/d052/s007/landscape/candidate-v004.png', sha256: 'fe77f96f800dd833645043af00a5ae1ee3cf6c4a7015a0e4fd7751d347c929b1', plan_sha256: '0dc978e70d589b58a5c52e4f82cd5524ce147bd8c280b1370d62b577c66552a0', decision_id: 'd052-final-call', flaw: 'richer ornament on the divine form' },
  { chapter: 52, sloka: 1, version: 'v017', file: 'artifacts/d052/s001/landscape/candidate-v017.png', sha256: '45d8b96419bac085120aeb0f2fdd2331fd2727f68e139d409e4489298f0aa763', plan_sha256: '0dc978e70d589b58a5c52e4f82cd5524ce147bd8c280b1370d62b577c66552a0', decision_id: 'd052-s001-call', flaw: 'Brahma skin tone too orange for his rose-ochre contract' },
  { chapter: 53, sloka: 10, version: 'v013', file: 'artifacts/d053/s010/landscape/candidate-v013.png', sha256: 'ad79c45f307de44af872cc661a4243bce5cb1e4ef009bd7a84a83cbc8580e90c', plan_sha256: '1876e55287312db942041d77948ce3f470f1267f7e1a4b10e512739f7a9f5a7f', decision_id: 'd053-s10-last-call', flaw: 'four-toed feet on Balarama and Krishna, warm-orange skin' },
  { chapter: 55, sloka: 10, version: 'v011', file: 'artifacts/d055/s010/landscape/candidate-v011.png', sha256: 'c243add38038aac9386b578e034462d4699998f6c64b193808d5b9d6918a681c', plan_sha256: '61c0235c3c25944e5dc0d9c3234b9c8b9010ed61b42b8cfbb17f00f57c634176', decision_id: 'd055-s10-final-call', flaw: "witnesses' (sage, deva) skin reads orange-leaning above the warm-brown guide" }
];

function residualBatch(residual) {
  return {
    daskam_id: residual.chapter,
    plan_sha256: residual.plan_sha256,
    rows: [{ n: residual.sloka, matte: { role: 'matte', file: residual.file, version: residual.version, sha256: residual.sha256 }, alternates: [] }]
  };
}

test('exact captain-accepted residual bindings publish as labelled historical material', async t => {
  for (const residual of captainAcceptedResidualFixtures) {
    const f = await fixture(t);
    const batch = residualBatch(residual);
    const image = { ...batch.rows[0].matte, chapter: residual.chapter, sloka: residual.sloka };
    await f.save([]);
    const state = reviewFor(await validateSelections(f.root, [batch]), image);
    assert.equal(state.status, 'historical');
    assert.match(state.label, /not cleared for final publication/);
    assert.match(state.label, new RegExp(`Captain-accepted residual per decision ${residual.decision_id.replaceAll('-', '\\-')}`));
    assert.ok(state.label.includes(residual.flaw));
    assert.doesNotMatch(state.label, /clean pass|visually inspected candidate/i);

    if (residual.chapter === 2 || residual.chapter === 52 && residual.sloka === 1 || residual.chapter === 53 && residual.sloka === 10 || residual.chapter === 19 || residual.chapter === 20) {
      f.data.chapters[0].id = residual.chapter;
      f.data.chapters[0].rows[0].n = residual.sloka;
      Object.assign(f.data.chapters[0].rows[0].images[0], {
        version: residual.version,
        inspectionStatus: state.status,
        inspectionLabel: state.label
      });
      f.provenance[0].source = residual.file;
      f.provenance[0].sourceHash = residual.sha256;
      for (const [i, file] of selectionFiles.entries()) {
        await f.write(`art/batches/${file}`, i === 0 ? batch : { daskam_id: i + 2, rows: [] });
      }
      await f.bundle();
      const published = await validateBundle(f.root, f.directory);
      assert.equal(reviewFor(published, image).label, state.label);
    }
  }
});

test('a one-field residual mismatch returns to strict independent review checks', async t => {
  const acceptedFixtures = captainAcceptedResidualFixtures.filter(item => [1, 2, 17, 18, 19, 20, 52, 53, 55].includes(item.chapter));
  for (const accepted of acceptedFixtures) {
    for (const field of ['sha256', 'version', 'plan_sha256', 'chapter', 'sloka', 'file']) {
      const f = await fixture(t);
      const batch = residualBatch(accepted);
      const image = batch.rows[0].matte;
      if (field === 'sha256') image.sha256 = '0'.repeat(64);
      if (field === 'version') image.version = 'v019';
      if (field === 'plan_sha256') batch.plan_sha256 = '1'.repeat(64);
      if (field === 'chapter') batch.daskam_id = 999;
      if (field === 'sloka') batch.rows[0].n = accepted.sloka === 8 ? 7 : 8;
      if (field === 'file') image.file = 'artifacts/d054/s007/landscape/candidate-v019.png';
      await f.save([]);
      await assert.rejects(validateSelections(f.root, [batch]), /Missing or stale visual inspection/ , `${accepted.chapter}/${accepted.sloka} ${field}`);
    }
  }
});

test('D031 selection binds its eleven mapped sources and ten inspected native candidate versions to the plan and cast contracts', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const batch = batches.find(item => item.selectionFile === 'd031-comparison-v001.json');
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d031.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d031.json'), 'utf8'));
  const map = JSON.parse(await fs.readFile(path.join(root, 'content/sources/d031/reference-map.json'), 'utf8'));
  assert.ok(batch);
  assert.equal(batch.daskam_id, 31);
  assert.equal(batch.review_status, 'needs-review');
  assert.equal(batch.rows.length, 10);
  const validation = await validateSelections(root, [batch]);
  for (const selected of batch.rows) {
    const stanza = content.stanzas.find(item => item.n === selected.n);
    const scene = plan.stanzas.find(item => item.n === selected.n);
    const mapped = map.stanzas[String(selected.n)];
    assert.ok(stanza && scene && mapped);
    assert.equal(selected.concept_id, scene.concept_id);
    assert.equal(selected.scene, scene.alt);
    assert.deepEqual(selected.references.map(item => [item.file, item.sha256]), mapped.references.map(item => [item.path, item.sha256]));
    assert.deepEqual(selected.references.map(item => item.file), scene.reference_paths);
    assert.equal(selected.matte.file, `artifacts/d031/s${String(selected.n).padStart(3, '0')}/landscape/candidate-${selected.matte.version}.png`);
    assert.deepEqual(selected.alternates, []);
    assert.equal(stanza.review_status, 'needs-review');
    for (const character of scene.characters) await fs.access(path.join(root, 'art/bible/characters', character, 'character.json'));
    const review = reviewFor(validation, { ...selected.matte, chapter: 31, sloka: selected.n, role: 'matte' });
    assert.equal(review.status, 'inspected');
  }
  assert.deepEqual(batch.rows.find(row => row.n === 9).references.map(item => item.file), ['intake/D031/009.jpg', 'intake/D031/010.jpg']);
  assert.notEqual(batch.rows.find(row => row.n === 7).matte.version, 'v003');
});

test('D040 selection binds its ten source and native candidate versions to the plan and visible cast contracts', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const batch = batches.find(item => item.selectionFile === 'd040-comparison-v001.json');
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d040.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d040.json'), 'utf8'));
  const map = JSON.parse(await fs.readFile(path.join(root, 'content/sources/d040/reference-map.json'), 'utf8'));
  assert.ok(batch);
  assert.equal(batch.daskam_id, 40);
  assert.equal(batch.review_status, 'needs-review');
  assert.equal(batch.rows.length, 10);
  const validation = await validateSelections(root, [batch]);
  for (const selected of batch.rows) {
    const stanza = content.stanzas.find(item => item.n === selected.n);
    const scene = plan.stanzas.find(item => item.n === selected.n);
    const mapped = map.images.find(item => item.stanza === selected.n);
    assert.ok(stanza && scene && mapped);
    assert.equal(selected.concept_id, scene.concept_id);
    assert.equal(selected.scene, scene.alt);
    assert.equal(selected.reference.file, `intake/D040/${String(selected.n).padStart(3, '0')}.jpg`);
    assert.equal(selected.reference.file, mapped.path);
    assert.equal(selected.reference.sha256, mapped.sha256);
    assert.equal(selected.matte.file, scene.orientations.landscape.candidate_path);
    assert.equal(selected.matte.version, scene.orientations.landscape.candidate_version);
    assert.equal(selected.matte.sha256, scene.orientations.landscape.candidate_sha256);
    assert.equal(selected.matte.dimensions_px, scene.orientations.landscape.native_dimensions);
    assert.deepEqual(selected.alternates, []);
    assert.equal(stanza.review_status, 'needs-review');
    for (const character of scene.characters) await fs.access(path.join(root, 'art/bible/characters', character, 'character.json'));
    const review = reviewFor(validation, { ...selected.matte, chapter: 40, sloka: selected.n, role: 'matte' });
    assert.equal(review.status, 'inspected');
  }
});

test('D029 selection pins ten source and native candidates with exact passing review evidence', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const batch = batches.find(item => item.selectionFile === 'd029-comparison-v003.json');
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d029.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d029.json'), 'utf8'));
  assert.ok(batch);
  assert.equal(batch.daskam_id, 29);
  assert.equal(batch.review_status, 'needs-review');
  assert.equal(batch.rows.length, 10);
  for (const selected of batch.rows) {
    const stanza = content.stanzas.find(item => item.n === selected.n);
    const scene = plan.stanzas.find(item => item.n === selected.n);
    assert.ok(stanza && scene);
    assert.equal(selected.concept_id, scene.concept_id);
    assert.ok(scene.reference_paths.includes(selected.reference.file));
    assert.equal(selected.reference.sha256, await committedReferenceSha(root, selected.reference.file));
    const version = { 1: 'v003', 2: 'v002', 3: 'v004', 4: 'v003', 5: 'v003', 6: 'v002', 7: 'v004', 8: 'v002', 9: 'v003', 10: 'v003' }[selected.n];
    assert.equal(selected.matte.file, `artifacts/d029/s${String(selected.n).padStart(3, '0')}/landscape/candidate-${version}.png`);
    assert.equal(selected.matte.version, version);
    assert.equal(selected.matte.sha256, await committedMatteSha(root, selected.matte));
    assert.deepEqual(selected.alternates, []);
  }
  const validation = await validateSelections(root, [batch]);
  const states = selectedImages([batch]).map(image => reviewFor(validation, image));
  assert.equal(states.length, 10);
  assert.ok(states.every(item => item.status === 'inspected' && item.label.includes('not art approval')));
});

test('D030 S009 revision pins the middle-ground gesture to its updated plan without changing other selections', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const prior = JSON.parse(await fs.readFile(path.join(root, 'art/batches/d030-comparison-v013.json'), 'utf8'));
  const current = batches.find(item => item.selectionFile === 'd030-comparison-v019.json');
  const planBytes = await fs.readFile(path.join(root, 'art/plans/d030.json'));
  const plan = JSON.parse(planBytes);
  const reviewFile = JSON.parse(await fs.readFile(path.join(root, 'art/reviews/visual-reviews.json'), 'utf8'));
  const captainDecisions = JSON.parse(await fs.readFile(path.join(root, 'art/reviews/d030-captain-decisions.json'), 'utf8'));
  assert.ok(prior && current);
  assert.equal(current.daskam_id, 30);
  assert.equal(current.review_status, 'needs-review');
  assert.equal(current.rows.length, 10);
  assert.equal(current.plan_sha256, sha256(planBytes));
  assert.equal(current.rows[8].n, 9);
  assert.equal(current.rows[8].scene, plan.stanzas[8].alt);
  assert.equal(current.rows[8].matte.file, 'artifacts/d030/s009/landscape/candidate-v014.png');
  assert.equal(current.rows[8].matte.version, 'v014');
  assert.match(current.rows[8].candidate_status, /vessel-hand patch.*R−B 119/);
  // S006 v015 is replaced, so the S006 publication exception of batch v018 is gone.
  assert.equal(current.publication_exceptions, undefined);
  // Rows replaced by the owner's 26 Dec 2026 picture-board and final-nine approvals; every other row is unchanged from v013.
  const ownerApproved = new Map([[1, 'v007'], [3, 'v017'], [4, 'v015'], [5, 'v023'], [6, 'v024'], [7, 'v019'], [8, 'v009'], [10, 'v009']]);
  for (const [n, version] of ownerApproved) assert.equal(current.rows.find(item => item.n === n).matte.version, version);
  for (const row of current.rows.filter(item => item.n !== 9 && !ownerApproved.has(item.n))) {
    const before = prior.rows.find(item => item.n === row.n);
    assert.deepEqual({ ...row, candidate_status: undefined }, { ...before, candidate_status: undefined });
  }
  assert.equal(captainDecisions.decisions[0].words, '2 keep current picture');
  assert.equal(captainDecisions.decisions[0].sloka, 6);
  assert.equal(captainDecisions.decisions[0].review_outcome, 'needs-fix');
  assert.equal(captainDecisions.decisions[0].art_approval, false);
  const active = captainDecisions.decisions.filter(item => item.status === 'active');
  assert.equal(active.length, 1);
  assert.equal(active[0].words, 's6 ask was should we have brahma or not hte not a fix on the emblem, i suggest we leave s006 as is for now and fix the s009 as priority ..');
  assert.equal(active[0].sloka, 6);
  assert.equal(active[0].selected_version, 'v015');
  assert.equal(active[0].art_approval, false);
  assert.equal(captainDecisions.decisions[0].status, 'superseded');
  assert.equal(captainDecisions.decisions[0].superseded_by_decision, active[0].id);
  const residualLabelled = new Set([1, 3, 4, 5, 6, 7, 8]);
  for (const row of current.rows.filter(item => !residualLabelled.has(item.n))) {
    const review = reviewFile.reviews.find(item => item.chapter === 30 && item.sloka === row.n && item.file === row.matte.file && item.version === row.matte.version && item.sha256 === row.matte.sha256);
    assert.ok(review, `fresh exact-checksum review for S${String(row.n).padStart(3, '0')}`);
    assert.ok(review.contracts.some(item => item.path === 'art/plans/d030.json' && item.sha256 === current.plan_sha256));
    if (row.n === 6) {
      assert.equal(review.outcome, 'needs-fix');
      assert.match(review.findings[0].observed, /central crown band/);
      assert.match(review.findings[0].repair, /2 keep current picture/);
    } else {
      assert.equal(review.outcome, 'pass');
      assert.deepEqual(review.findings, []);
    }
  }
});

test('D043 selection binds its ten source and native candidate versions', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const batch = batches.find(item => item.selectionFile === 'd043-comparison-v001.json');
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d043.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d043.json'), 'utf8'));
  assert.ok(batch);
  assert.equal(batch.daskam_id, 43);
  assert.equal(batch.review_status, 'needs-review');
  assert.equal(batch.rows.length, 10);
  for (const selected of batch.rows) {
    const stanza = content.stanzas.find(item => item.n === selected.n);
    const scene = plan.stanzas.find(item => item.n === selected.n);
    assert.ok(stanza && scene);
    assert.equal(selected.concept_id, scene.concept_id);
    assert.equal(selected.scene, scene.alt);
    assert.equal(selected.reference.file, `intake/D043/${String(selected.n).padStart(3, '0')}.jpg`);
    assert.equal(selected.matte.file, scene.orientations.landscape.candidate_path);
    assert.equal(selected.matte.version, scene.orientations.landscape.candidate_version);
    assert.equal(selected.matte.sha256, scene.orientations.landscape.candidate_sha256);
    assert.deepEqual(selected.alternates, []);
    assert.equal(stanza.review_status, 'needs-review');
  }
});

test('D028 selection binds the ten mapped scenes, all five stanza 2 references, and the selected repair versions', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batch = (await loadSelections(root)).find(item => item.daskam_id === 28);
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d028.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d028.json'), 'utf8'));
  const map = JSON.parse(await fs.readFile(path.join(root, 'content/sources/d028/reference-map.json'), 'utf8'));
  assert.ok(batch);
  assert.equal(batch.review_status, 'needs-review');
  assert.equal(batch.candidate_status, 'Unapproved; independent exact-checksum review is recorded.');
  assert.deepEqual(batch.rows.map(row => row.n), Array.from({ length: 10 }, (_, index) => index + 1));
  for (const selected of batch.rows) {
    const stanza = content.stanzas.find(item => item.n === selected.n);
    const scene = plan.stanzas.find(item => item.n === selected.n);
    const mapped = map.images.find(item => item.stanza === selected.n);
    assert.ok(stanza && scene && mapped);
    assert.equal(selected.concept_id, scene.concept_id);
    assert.equal(selected.scene, scene.alt);
    assert.equal(selected.matte.file, scene.orientations.landscape.candidate_path);
    assert.equal(selected.matte.version, scene.orientations.landscape.candidate_version);
    assert.equal(selected.matte.sha256, scene.orientations.landscape.candidate_sha256);
    const references = selected.references ?? [selected.reference];
    assert.deepEqual(references.map(item => [item.file, item.sha256]), mapped.references.map(item => [item.path, item.sha256]));
    assert.equal(stanza.commentary_source, mapped.caption_entry);
    assert.deepEqual(selected.alternates, []);
  }
  assert.equal(batch.rows.find(row => row.n === 1).matte.version, 'v003');
  assert.equal(batch.rows.find(row => row.n === 2).references.length, 5);
  assert.equal(batch.rows.find(row => row.n === 3).matte.version, 'v003');
  assert.equal(batch.rows.find(row => row.n === 4).matte.version, 'v002');
  assert.equal(batch.rows.find(row => row.n === 10).matte.version, 'v002');
});

test('D048 selection binds ten mapped source and native landscape versions', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batch = (await loadSelections(root)).find(item => item.selectionFile === 'd048-comparison-v005.json');
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d048.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d048.json'), 'utf8'));
  assert.ok(batch);
  assert.equal(batch.daskam_id, 48);
  assert.equal(batch.review_status, 'needs-review');
  assert.equal(batch.rows.length, 10);
  for (const selected of batch.rows) {
    const stanza = content.stanzas.find(item => item.n === selected.n);
    const scene = plan.stanzas.find(item => item.n === selected.n);
    assert.ok(stanza && scene);
    assert.equal(stanza.commentary_source, `intake/D048/photo-captions.txt#${selected.n}`);
    assert.equal(selected.concept_id, scene.concept_id);
    assert.equal(selected.scene, scene.alt);
    assert.equal(selected.reference.file, `intake/D048/${String(selected.n).padStart(3, '0')}.jpg`);
    assert.equal(selected.reference.sha256, await committedReferenceSha(root, selected.reference.file));
    assert.equal(selected.matte.file, scene.orientations.landscape.candidate_path);
    assert.equal(selected.matte.version, scene.orientations.landscape.candidate_version);
    assert.equal(selected.matte.sha256, scene.orientations.landscape.candidate_sha256);
    assert.equal(selected.matte.sha256, await committedMatteSha(root, selected.matte));
    assert.deepEqual(selected.alternates, []);
    assert.equal(stanza.review_status, 'needs-review');
  }
  assert.match(plan.stanzas.find(item => item.n === 8).orientations.landscape.candidate_status, /disclosed deviation present:.*four separate toe tips, one short of five/);
});

test('D014 selection binds ten source/candidate pairs and renders as a landscape review chapter', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batch = (await loadSelections(root)).find(item => item.selectionFile === 'd014-comparison-v001.json');
  const validation = await validateSelections(root, [batch]);
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d014.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d014.json'), 'utf8'));
  assert.equal(batch.review_status, 'needs-review');
  assert.equal(batch.rows.length, 10);
  const rows = [];
  for (const selected of batch.rows) {
    const stanza = content.stanzas.find(item => item.n === selected.n);
    assert.ok(stanza);
    assert.equal(selected.reference.sha256, await committedReferenceSha(root, selected.reference.file));
    assert.equal(selected.matte.sha256, await committedMatteSha(root, selected.matte));
    assert.deepEqual(selected.alternates, []);
    const review = reviewFor(validation, { ...selected.matte, chapter: 14, sloka: selected.n, role: 'matte' });
    assert.equal(review.status, 'inspected');
    assert.ok(review.label.includes('not art approval'));
    rows.push({
      n: selected.n,
      title: plan.stanzas.find(item => item.n === selected.n).alt,
      commentary: stanza.commentary_en,
      images: [
        { role: 'reference', label: 'reference', displayLabel: 'Original reference', key: `media/d014-s${selected.n}-reference.webp` },
        { role: 'matte', label: 'matte', displayLabel: `Landscape candidate ${selected.matte.version}`, version: selected.matte.version, key: `media/d014-s${selected.n}-matte.webp`, inspectionStatus: review.status, inspectionLabel: review.label }
      ]
    });
  }
  const html = renderChapter({ id: 14, title: content.title, reviewNotice: batch.review_notice, rows }, 'fixture');
  assert.equal((html.match(/class="sloka"/g) || []).length, 10);
  assert.equal((html.match(/<figure[ >]/g) || []).length, 20);
  assert.ok(html.includes('Landscape candidate v003'));
  assert.ok(html.includes('not art approval'));
  assert.ok(!html.includes('<select'));
});

test('D033 selection binds its ten source and native candidate versions to the stanza plan and accepted source map', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batch = (await loadSelections(root)).find(item => item.selectionFile === 'd033-comparison-v001.json');
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d033.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d033.json'), 'utf8'));
  const map = JSON.parse(await fs.readFile(path.join(root, 'content/sources/d033/reference-map.json'), 'utf8'));
  assert.ok(batch);
  assert.equal(batch.daskam_id, 33);
  assert.equal(batch.review_status, 'needs-review');
  assert.equal(batch.rows.length, 10);
  assert.equal(batch.source_mapping_sha256, sha256(await fs.readFile(path.join(root, 'content/sources/d033/reference-map.json'))));
  assert.equal(map.stanzas.length, 10);
  assert.deepEqual(map.stanzas.map(item => item.reference), Array.from({ length: 9 }, (_, i) => `intake/D033/${String(i + 1).padStart(3, '0')}.jpg`).concat('intake/D033/011.jpg'));
  assert.equal(map.preserved_duplicate_captioned_source[0].file, 'intake/D033/010.jpg');
  assert.equal(map.unmapped_extras.length, 6);
  for (const selected of batch.rows) {
    const stanza = content.stanzas.find(item => item.n === selected.n);
    const scene = plan.stanzas.find(item => item.n === selected.n);
    const mapped = map.stanzas.find(item => item.n === selected.n);
    assert.ok(stanza && scene && mapped);
    assert.equal(selected.concept_id, scene.concept_id);
    assert.equal(selected.scene, scene.alt);
    assert.equal(selected.reference.file, mapped.reference);
    assert.equal(selected.reference.sha256, mapped.sha256);
    assert.equal(selected.reference.sha256, await committedReferenceSha(root, selected.reference.file));
    assert.equal(selected.matte.file, scene.orientations.landscape.candidate_path);
    assert.equal(selected.matte.version, scene.orientations.landscape.candidate_version);
    assert.equal(selected.matte.sha256, scene.orientations.landscape.candidate_sha256);
    assert.equal(selected.matte.sha256, await committedMatteSha(root, selected.matte));
    assert.equal(selected.matte.dimensions_px, scene.orientations.landscape.native_dimensions);
    assert.deepEqual(selected.alternates, []);
    assert.equal(stanza.review_status, 'needs-review');
  }
});

test('D067 comparison binds ten source photos, captions, native landscape selections and retained versions', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batch = (await loadSelections(root)).find(item => item.selectionFile === 'd067-comparison-v001.json');
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d067.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d067.json'), 'utf8'));
  const map = JSON.parse(await fs.readFile(path.join(root, 'content/sources/d067/reference-map.json'), 'utf8'));
  assert.ok(batch);
  assert.equal(batch.daskam_id, 67);
  assert.equal(batch.review_status, 'needs-review');
  assert.equal(batch.rows.length, 10);
  assert.equal(map.images.length, 10);
  assert.equal(map.unmapped_extras.length, 2);
  assert.deepEqual(map.images.map(item => item.path), Array.from({ length: 10 }, (_, i) => `intake/D067/${String(i + 1).padStart(3, '0')}.jpg`));
  assert.deepEqual(batch.candidate_history.length, 28);
  assert.deepEqual(batch.rows.map(row => row.matte.version), [
    'v004', 'v003', 'v002', 'v002', 'v002', 'v003', 'v001', 'v003', 'v003', 'v002',
  ]);
  assert.deepEqual(
    batch.candidate_history.filter(item => item.disposition === 'producer-needs-fix-not-selected').map(item => `${item.stanza}:${item.version}`).sort(),
    ['1:v003', '3:v004', '10:v003'].sort(),
  );
  assert.equal(batch.candidate_history.find(item => item.stanza === 3 && item.version === 'v003')?.disposition, 'independent-needs-fix-not-selected');
  assert.equal(batch.candidate_history.find(item => item.stanza === 3 && item.version === 'v002')?.disposition, 'selected');
  for (const selected of batch.rows) {
    const stanza = content.stanzas.find(item => item.n === selected.n);
    const scene = plan.stanzas.find(item => item.n === selected.n);
    const mapped = map.images.find(item => item.stanza === selected.n);
    const orientation = scene.orientations.landscape;
    assert.ok(stanza && scene && mapped);
    assert.equal(stanza.review_status, 'needs-review');
    assert.ok(stanza.sanskrit && stanza.stanza_roman);
    assert.equal(selected.concept_id, scene.concept_id);
    assert.equal(selected.scene, scene.alt);
    assert.equal(selected.reference.file, mapped.path);
    assert.equal(selected.reference.sha256, mapped.sha256);
    assert.equal(selected.reference.sha256, await committedReferenceSha(root, selected.reference.file));
    assert.equal(selected.matte.version, orientation.selected_candidate_version);
    assert.equal(selected.matte.sha256, orientation.selected_candidate_sha256);
    assert.equal(selected.matte.sha256, await committedMatteSha(root, selected.matte));
    assert.equal(orientation.aspect_ratio, '16:9');
    assert.equal(scene.orientations.portrait.status, 'paused');
    assert.deepEqual(selected.alternates, []);
  }
});

test('D063 comparison binds ten numbered captions, frozen native landscapes, and final exact visual reviews', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const batch = batches.find(item => item.daskam_id === 63);
  assert.equal(batch?.selectionFile, 'd063-comparison-v008.json');
  assert.ok(batch.review_notice.toLowerCase().includes('unapproved'));
  assert.equal(batch?.rows.length, 10);
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d063.json'), 'utf8'));
  assert.deepEqual(content.stanzas.map(stanza => stanza.commentary_source), Array.from({ length: 10 }, (_, index) => `intake/D063/photo-captions.txt#${index + 1}`));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d063.json'), 'utf8'));
  const reviews = JSON.parse(await fs.readFile(path.join(root, 'art/reviews/visual-reviews.json'), 'utf8')).reviews;
  const validation = await validateSelections(root, [batch]);
  for (const row of batch.rows) {
    const scene = plan.stanzas.find(stanza => stanza.n === row.n);
    assert.equal(row.reference.file, `intake/D063/${String(row.n).padStart(3, '0')}.jpg`);
    assert.equal(row.matte.version, scene.orientations.landscape.candidate_version);
    assert.equal(row.matte.sha256, scene.orientations.landscape.candidate_sha256);
    const review = reviews.find(item => item.chapter === 63 && item.sloka === row.n && item.role === 'matte');
    assert.equal(review?.file, row.matte.file);
    assert.equal(review?.version, row.matte.version);
    assert.equal(review?.sha256, row.matte.sha256);
    assert.equal(review?.outcome, 'pass');
    assert.equal(review?.findings.length, 0);
    const state = reviewFor(validation, { ...row.matte, chapter: 63, sloka: row.n, role: 'matte' });
    assert.equal(state.status, 'inspected');
    assert.match(state.label, /not art approval/);
  }
});

test('D093 comparison pins one mapped native landscape per canonical stanza', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const batch = batches.find(item => item.daskam_id === 93);
  assert.equal(batch?.selectionFile, 'd093-comparison-v004.json');
  assert.equal(batch?.plan_sha256, 'e9936f5af256773da8ba6c65ac6f67ac76c7ecbeff874e3a3db906186c1b7500');
  assert.equal(batch?.rows.length, 10);
  assert.match(batch.review_notice, /unapproved/i);
  assert.match(batch.review_notice, /publishing this comparison is not art approval/i);
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d093.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d093.json'), 'utf8'));
  const map = JSON.parse(await fs.readFile(path.join(root, 'content/sources/d093/reference-map.json'), 'utf8'));
  const inventory = JSON.parse(await fs.readFile(path.join(root, batch.candidate_versions), 'utf8'));
  assert.equal(batch.candidate_versions, 'art/batches/d093-candidate-versions-v004.json');
  assert.deepEqual(batch.rows.map(row => row.n), content.stanzas.map(stanza => stanza.n));
  for (const row of batch.rows) {
    const scene = plan.stanzas.find(stanza => stanza.n === row.n);
    const source = map.images.find(image => image.stanza === row.n && image.role === 'primary');
    assert.equal(row.reference.file, source.path);
    assert.equal(row.reference.sha256, source.sha256);
    assert.equal(row.reference.displayLabel, 'Original reference');
    assert.equal(row.matte.label, `Landscape candidate ${row.matte.version}`);
    assert.equal(row.matte.displayLabel, `Landscape candidate ${row.matte.version}`);
    const [width, height] = row.matte.dimensions_px.split('x').map(Number);
    assert.ok(Math.abs(width / height - 16 / 9) < 0.005);
    assert.ok(scene);
    const selected = inventory.candidate_versions.filter(item => item.stanza === row.n && item.selected);
    assert.equal(selected.length, 1);
    assert.equal(selected[0].version, row.matte.version);
    assert.equal(selected[0].sha256, row.matte.sha256);
    assert.deepEqual(selected[0].independent_review, row.independent_review);
    assert.equal(row.independent_review.candidate_sha256, row.matte.sha256);
    assert.equal(row.independent_review.plan_sha256, batch.plan_sha256);
    const skinForehead = [3, 9, 10].includes(row.n);
    const planBindingGap = [6, 7].includes(row.n);
    assert.equal(row.independent_review.outcome, skinForehead ? 'needs-fix' : 'pass');
    assert.equal(row.residual_decision_id, skinForehead ? 'skin-forehead-standing-rule-20261129' : planBindingGap ? 'plan-binding-gap-d093-s006-s007-20261207' : undefined);
  }
});

test('D092 comparison pins one mapped native landscape per canonical stanza', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const batch = batches.find(item => item.daskam_id === 92);
  assert.equal(batch?.selectionFile, 'd092-comparison-v003.json');
  assert.equal(batch?.plan_sha256, '735aeca16959eeb89e2825f51fe28c88bf19223ae23598687faeb93a870bd14d');
  assert.equal(batch?.rows.length, 10);
  assert.match(batch.review_notice, /unapproved/i);
  assert.match(batch.review_notice, /publishing this comparison is not art approval/i);
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d092.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d092.json'), 'utf8'));
  const map = JSON.parse(await fs.readFile(path.join(root, 'content/sources/d092/reference-map.json'), 'utf8'));
  const inventory = JSON.parse(await fs.readFile(path.join(root, 'art/batches/d092-candidate-versions-v003.json'), 'utf8'));
  assert.deepEqual(batch.rows.map(row => row.n), content.stanzas.map(stanza => stanza.n));
  for (const row of batch.rows) {
    const scene = plan.stanzas.find(stanza => stanza.n === row.n);
    const source = map.images.find(image => image.stanza === row.n && image.role === 'primary');
    assert.equal(row.reference.file, source.path);
    assert.equal(row.reference.sha256, source.sha256);
    assert.equal(row.reference.displayLabel, 'Original reference');
    assert.equal(row.matte.label, `Landscape candidate ${row.matte.version}`);
    assert.equal(row.matte.displayLabel, `Landscape candidate ${row.matte.version}`);
    const [width, height] = row.matte.dimensions_px.split('x').map(Number);
    assert.ok(Math.abs(width / height - 16 / 9) < 0.005);
    assert.ok(scene);
    const selected = inventory.candidate_versions.filter(item => item.stanza === row.n && item.selected_for_comparison);
    assert.equal(selected.length, 1);
    assert.equal(selected[0].version, row.matte.version);
    assert.equal(selected[0].sha256, row.matte.sha256);
    const residual = [1, 3, 4, 6, 7, 9, 10].includes(row.n);
    const reviewName = [8, 10].includes(row.n) ? 'C' : 'v2';
    const status = row.n === 10 ? "pass; captain-accepted skin residual (R-B 143 above the amendment's ~140 limit)" : residual ? 'needs-fix (skin only); captain-accepted residual' : 'pass';
    assert.equal(row.independent_review_status, `independent exact-checksum review ${reviewName}: ${status}`);
    assert.equal(row.residual_decision_id, residual ? 'skin-forehead-standing-rule-20261129' : undefined);
    if (residual) assert.equal(row.standing_rule_acceptance.sha256, row.matte.sha256);
  }
});

test('D090 comparison pins one mapped native landscape per canonical stanza', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const batch = batches.find(item => item.daskam_id === 90);
  assert.equal(batch?.selectionFile, 'd090-comparison-v003.json');
  assert.equal(batch?.plan_sha256, '8c7719ab8b84e77e63921ed19722d4505174b1bef16adced54d4c22cfbe1a412');
  assert.equal(batch?.rows.length, 11);
  assert.match(batch.review_notice, /unapproved/i);
  assert.match(batch.review_notice, /publishing is not art approval/i);
  const content = JSON.parse(await fs.readFile(path.join(root, 'content/daskams/d090.json'), 'utf8'));
  const plan = JSON.parse(await fs.readFile(path.join(root, 'art/plans/d090.json'), 'utf8'));
  const map = JSON.parse(await fs.readFile(path.join(root, 'content/sources/d090/reference-map.json'), 'utf8'));
  const inventory = JSON.parse(await fs.readFile(path.join(root, 'art/batches/d090-candidate-versions-v002.json'), 'utf8'));
  assert.deepEqual(batch.rows.map(row => row.n), content.stanzas.map(stanza => stanza.n));
  for (const row of batch.rows) {
    const scene = plan.stanzas.find(stanza => stanza.n === row.n);
    const source = map.images.find(image => image.stanza === row.n && image.role === 'primary');
    assert.equal(row.reference.file, source.path);
    assert.equal(row.reference.sha256, source.sha256);
    assert.equal(row.matte.label, `Landscape candidate ${row.matte.version}`);
    assert.equal(row.matte.displayLabel, `Landscape candidate ${row.matte.version}`);
    const [width, height] = row.matte.dimensions_px.split('x').map(Number);
    assert.ok(Math.abs(width / height - 16 / 9) < 0.005);
    assert.ok(scene.orientations.landscape.candidate_path);
    const selected = inventory.candidate_versions.filter(item => item.stanza === row.n && item.selected_for_comparison);
    assert.equal(selected.length, 1);
    assert.equal(selected[0].version, row.matte.version);
    assert.equal(selected[0].sha256, row.matte.sha256);
    const residual = [1, 2, 5, 6, 7, 8].includes(row.n);
    assert.equal(row.independent_review_status, residual ? 'independent exact-checksum review v2: needs-fix (skin only); captain-accepted residual' : 'independent exact-checksum review v2: pass');
    assert.equal(row.residual_decision_id, residual ? 'skin-forehead-standing-rule-20261129' : row.n === 11 ? 'plan-binding-gap-d090-s011-20261207' : undefined);
    if (residual || row.n === 11) assert.equal(row.standing_rule_acceptance.sha256, row.matte.sha256);
  }
});

test('release union with main retains expected review dataset counts including D026, D060 and other production chapters', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const rowCount = batches.reduce((count, batch) => count + batch.rows.length, 0);
  const mediaInputCount = batches.reduce((count, batch) => count + batch.rows.reduce((sum, row) => sum + (row.references || [row.reference]).length + 1 + (row.alternates || []).length, 0), 0);
  const d029 = batches.find(batch => batch.daskam_id === 29);
  const d027 = batches.find(batch => batch.daskam_id === 27);
  assert.equal(d027?.rows.length, 11);
  assert.equal(d029?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 23)?.rows.length, 11);
  assert.equal(batches.find(batch => batch.daskam_id === 18)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 37)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 39)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 46)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 49)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 52)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 53)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 56)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 59)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 63)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 64)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 65)?.rows.length, 9);
  assert.equal(batches.find(batch => batch.daskam_id === 68)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 70)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 71)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 72)?.rows.length, 12);
  assert.equal(batches.find(batch => batch.daskam_id === 73)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 75)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 94)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 95)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 99)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 97)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 50)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 55)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 98)?.rows.length, 11);
  assert.equal(batches.find(batch => batch.daskam_id === 61)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 76)?.rows.length, 11);
  assert.equal(batches.find(batch => batch.daskam_id === 77)?.rows.length, 12);
  assert.equal(batches.find(batch => batch.daskam_id === 78)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 79)?.rows.length, 12);
  assert.equal(batches.find(batch => batch.daskam_id === 80)?.rows.length, 11);
  assert.equal(batches.find(batch => batch.daskam_id === 83)?.rows.length, 10);
  assert.equal(batches.find(batch => batch.daskam_id === 84)?.rows.length, 11);
  assert.equal(batches.find(batch => batch.daskam_id === 85)?.rows.length, 11);
  assert.equal(batches.find(batch => batch.daskam_id === 87)?.rows.length, 10);
  // D087 adds ten stanzas, each with one reference and one selected matte.
  assert.equal(batches.find(batch => batch.daskam_id === 86)?.rows.length, 11);
  // D086 adds eleven stanzas, each with one reference and one selected matte.
  assert.equal(batches.find(batch => batch.daskam_id === 89)?.rows.length, 10);
  // D089 adds ten stanzas, each with one reference and one selected matte.
  assert.equal(batches.find(batch => batch.daskam_id === 88)?.rows.length, 12);
  // D088 adds twelve stanzas, each with one reference and one selected matte.
  assert.equal(batches.find(batch => batch.daskam_id === 91)?.rows.length, 10);
  // D091 adds ten stanzas, each with one reference and one selected matte; three are captain-accepted residual labels.
  assert.equal(batches.find(batch => batch.daskam_id === 90)?.rows.length, 11);
  // D090 adds eleven stanzas, each with one reference and one selected matte; seven are captain-accepted residual labels.
  assert.equal(batches.find(batch => batch.daskam_id === 92)?.rows.length, 10);
  // D092 adds ten stanzas, each with one reference and one selected matte; seven are captain-accepted residual labels.
  assert.equal(batches.find(batch => batch.daskam_id === 93)?.rows.length, 10);
  // D093 adds ten stanzas, each with one reference and one selected matte; five are captain-accepted residual labels.
  assert.equal(batches.length, 100);
  assert.equal(rowCount, 1036);
  assert.equal(mediaInputCount, 2111);
  assert.equal(selectedImages(batches).length, 1042);
  assert.deepEqual(new Set(batches.map(batch => batch.daskam_id)), new Set([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100]));
});

test('art approval accepts a passing exact review recorded for a visible alternate, and any failing exact review blocks', async t => {
  const f = await fixture(t);
  const bytes = await sharp({ create: { width: 64, height: 36, channels: 3, background: '#b46c0c' } }).png().toBuffer();
  await fs.writeFile(path.join(f.root, f.image.file), bytes);
  f.image.sha256 = f.review.sha256 = sha256(bytes);
  await f.write('art/approved/d001.json', { daskam_id: 1, stanzas: [{ n: 1, landscape: { status: 'planned' } }] });
  const alternate = { ...f.review, role: 'alternate' };
  const run = promisify(execFile);
  const script = fileURLToPath(new URL('../scripts/approve-art.mjs', import.meta.url));
  const approve = () => run(process.execPath, [script, '--daskam=1', '--sloka=1', '--orientation=landscape', `--file=${f.image.file}`], { cwd: f.root });
  await f.save([{ ...alternate, outcome: 'needs-fix' }]);
  await assert.rejects(approve(), /Unresolved defects or uncertainty/);
  await f.save([f.review, { ...alternate, outcome: 'uncertain' }]);
  await assert.rejects(approve(), /Unresolved defects or uncertainty/);
  await f.save([{ ...alternate, version: 'v001' }]);
  await assert.rejects(approve(), /Missing or stale visual inspection/);
  await f.save([alternate]);
  await approve();
  const approved = JSON.parse(await fs.readFile(path.join(f.root, 'art/approved/d001.json'), 'utf8'));
  assert.equal(approved.stanzas[0].landscape.status, 'approved');
  assert.equal(approved.stanzas[0].landscape.sha256, sha256(bytes));
});


test('D076 S003 emits the sampling correction while retaining its unapproved residual', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batch = (await loadSelections(root)).find(item => item.daskam_id === 76);
  const row = batch.rows.find(item => item.n === 3);
  const validation = await validateSelections(root, [{ ...batch, rows: [row] }]);
  const state = reviewFor(validation, validation.images[0]);
  assert.equal(state.status, 'historical');
  assert.match(state.label, /not cleared for final publication/);
  assert.match(state.label, /point \(1270,330\) as chariot structure, not Uddhava skin; its R−B 161 reading is invalid as a skin measurement/);
  assert.match(state.label, /gopika upper-arm skin-only patch at x=112–127,y=322–337 has median RGB \(191,103,44\), R−B 147, and remains visibly orange\/copper/);
  assert.match(state.label, /original independent report and needs-fix verdict remain unchanged/);
  assert.ok(row.candidate_status.startsWith(state.label.split(': ').slice(1).join(': ')));
  assert.equal(row.independent_review.outcome, 'needs-fix');
  assert.equal(sha256(await fs.readFile(path.join(root, row.independent_review.report))), row.independent_review.report_sha256);
  assert.equal(batch.artwork_approval, 'not-approved');
  const inventory = JSON.parse(await fs.readFile(path.join(root, 'art/batches/d076-candidate-versions-v004.json'), 'utf8'));
  const selected = inventory.candidate_versions.find(item => item.stanza === 3 && item.version === row.matte.version);
  assert.equal(selected.accepted_residual.flaw, state.label.split(': ').slice(1).join(': '));
});

test('D082 comparison bundle discloses the eight exact captain-accepted residuals', async t => {
  const f = await fixture(t);
  await f.save([]);
  const residuals = [
    [1,"artifacts/d082/s001/landscape/candidate-v006.png", "v006", "e7dc93a0f90ba3be6ebd8e205bface1f8e0fff63beb0950418f6e8830ae42e15", "Independent v2 review measured Balarama skin-only patch median R−B 167 and found orange/copper skin; no undisclosed forehead mark or toe-count defect was found"],
    [2,"artifacts/d082/s002/landscape/candidate-v005.png", "v005", "f66903c2c2331d770f44f1830e1091d9bc6f8ae863eaa65ae308194bb7748a87", "Uṣā skin reads copper/orange despite measured R−B 128, and an undisclosed ochre forehead bindi is visible"],
    [3,"artifacts/d082/s003/landscape/candidate-v004.png", "v004", "80d1536f368b579f20e38ce09875d8810f1a41a2c456136a2dfc2833d81598f9", "Uṣā has an undisclosed large ochre teardrop/vertical forehead mark"],
    [4,"artifacts/d082/s004/landscape/candidate-v005.png", "v005", "4eb95d72c1d95fa2d6de6147fc586554d623ccb42bd43cfab338f1f73981c44d", "Krishna’s skin reads medium cobalt/bright blue instead of deep matte indigo-blue; measured B−R is 99"],
    [5,"artifacts/d082/s005/landscape/candidate-v006.png", "v006", "9f04c2d93524ad097304965cd362125ed284f4411f50242eb0e41949a2c8361f", "Independent tie-break found warm-human skin reads orange/copper; four skin-only sample R−B values 185, 59, 187 and 190 are recorded in its report. Eight attached arms and both feet fully in frame pass"],
    [6,"artifacts/d082/s006/landscape/candidate-v005.png", "v005", "f43d57b9ee8821ff577a3d50a63c1501fc2713125264daa55abd4326c6b155b6", "Kumbhāṇḍa cheek R−B 156.5 and Skanda cheek 149.5 read orange/copper; Balarama cheek 116 and Pradyumna cheek 92.5 read warm brown"],
    [7,"artifacts/d082/s007/landscape/candidate-v001.png", "v001", "fc1eb6bf696db02cd26767c7e258333b177058e2bce6ceaa10dbf0da5fef9cd7", "Undisclosed forehead markings remain on Krishna, the standing indigo fever, and the kneeling Śaiva fever"],
    [10,"artifacts/d082/s010/landscape/candidate-v004.png", "v004", "ed3cac0f99d899e91ff483d1fa5611e9c1354320794e0868aabe81b77054d9f5", "Undisclosed forehead marks are visible on adult Krishna and three audience Brahmins"],
  ];
  const batch = {
    daskam_id: 82,
    plan_sha256: '6c48d53d6cf55e6273557c4687db1ed531a2a634f075e2033d714414f3ba72ef',
    rows: residuals.map(([n, file, version, sha256]) => ({ n, matte: { file, version, sha256 } }))
  };
  await f.write(`art/batches/${selectionFiles[0]}`, batch);

  const validation = await validateSelections(f.root);
  const derivative = await sharp({
    create: { width: 640, height: 360, channels: 3, background: '#d7c8ae' }
  }).webp().toBuffer();
  const rows = [];
  const provenance = [];
  const assets = {};
  for (const image of validation.images) {
    const { sloka, file, version, sha256: sourceHash } = image;
    const flaw = residuals.find(([n]) => n === sloka)[4];
    const review = reviewFor(validation, image);
    assert.equal(review.status, 'historical');
    assert.equal(review.label, `Historical review material — not cleared for final publication. Captain-accepted residual per decision skin-forehead-standing-rule-20261129: ${flaw}.`);
    const key = `media/d082-s${String(sloka).padStart(3, '0')}-matte-fixture.webp`;
    rows.push({ n: sloka, images: [{ role: 'matte', version, key, inspectionStatus: review.status, inspectionLabel: review.label }] });
    provenance.push({ key, source: file, sourceHash });
    assets[key] = { sha256: sha256(derivative) };
    await fs.writeFile(path.join(f.directory, key), derivative);
  }

  const chapter = { id: 82, title: 'Dasakam 82', rows };
  await f.write('bundle/data.json', { chapters: [chapter], assets });
  await f.write('bundle/asset-provenance.json', provenance);
  const published = await validateBundle(f.root, f.directory);
  assert.deepEqual(published.images.map(image => image.sloka), [1, 2, 3, 4, 5, 6, 7, 10]);

  const html = renderChapter(chapter, 'fixture', './', false);
  assert.equal(html.split('Captain-accepted residual per decision skin-forehead-standing-rule-20261129').length - 1, 8);

  for (const [index, original] of batch.rows.entries()) {
    const changed = structuredClone(batch);
    changed.rows[index].matte.sha256 = '0'.repeat(64);
    await f.write(`art/batches/${selectionFiles[0]}`, changed);
    await assert.rejects(validateBundle(f.root, f.directory), new RegExp(`Missing or stale visual inspection: 82/${original.n}/matte/${original.matte.version}`));
  }
  await f.write(`art/batches/${selectionFiles[0]}`, { ...batch, plan_sha256: '0'.repeat(64) });
  await assert.rejects(validateBundle(f.root, f.directory), /Missing or stale visual inspection: 82\/1\/matte\/v006/);

  await f.write(`art/batches/${selectionFiles[0]}`, batch);
  rows[0].images[0].inspectionStatus = 'pass';
  rows[0].images[0].inspectionLabel = 'Visually inspected candidate — not art approval.';
  await f.write('bundle/data.json', { chapters: [chapter], assets });
  await assert.rejects(validateBundle(f.root, f.directory), /Missing\/stale bundled review label: 82\/1\/matte\/v006/);
});

test('owner picture-board approval of 26 Dec 2026 selects the 31 still-selected final book pictures with exact checksums and honest review labels', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const validation = await validateSelections(root, batches);
  const images = selectedImages(batches);
  const approved = [
  [25, 5, 'v005', 'faae8d886352823bb521585a50cd7f59f239d441fd5c1beada383049acbb3ad0', 'needs-human-review'],
  [25, 6, 'v016', '7dd80258088c6e7739a62b6b1b15c07ed8fe312d5dfba4b637a766794fe614aa', 'needs-human-review'],
  [25, 7, 'v010', '8e032098a3f33a90f6ddd58d17fa17e16f50c2fe03cd13ae0c110e03818846d5', 'needs-human-review'],
  [25, 8, 'v015', '60eadcd8ac895c6a8dd8e943998909ed6e39992035a67ba2e47a82b8ebf7e422', 'uncertain'],
  [25, 9, 'v006', '13d6fab4900850bb4be841cc1590845a860ab2ee7c4fd3216a7850c0580af1c7', 'needs-human-review'],
  [25, 10, 'v011', '7439a4bc26d57866b751971a193aa1d68ec3b67f2cdac6e701e7355abd0d9f78', 'no-record'],
  [27, 1, 'v009', '253e7fb6176af15907fa6497955810de298b81ca70672e34ac6f15772692198e', 'uncertain'],
  [27, 5, 'v008', '77f6c72b6438973448259cedda903ee081e4e36648abeea9977a8cfc0c2360dd', 'uncertain'],
  [30, 1, 'v007', 'bfaf147d4e989da1387a8b3be26fb5169556d53b068784b9891b8fd17919b5a3', 'needs-human-review'],
  [30, 3, 'v017', '09177ecd29a9ef0e561488cda004c4deb020f51343cefebe262876436639f622', 'no-record'],
  [30, 7, 'v019', 'bb310f8a1a4c982cdd4a5aa55dabec4d90763f884ed806dc1951e37922428933', 'needs-human-review'],
  [30, 8, 'v009', 'f7ec0534170ddf7647cc5d327f07d9475f567c32a17fca76cd85ee8ace40aeae', 'needs-human-review'],
  [30, 10, 'v009', '0c2900d056300fb7c1888d931bc075b7e7fb6e2c3d35c5fc82ce96cb35a359e5', 'pass'],
  [32, 1, 'v007', 'f8236761109366a0815963a2817dfe87e98d5e853a4c42430f518a565db20b72', 'no-record'],
  [32, 4, 'v003', '0b42de7e37df1605573d12347a0f0bd84004579143a9f1e64b6de0e6eb0c466a', 'no-record'],
  [32, 5, 'v008', '133ae5e3edc543164557b16c3fff2cf2c6f51e4b853559fe391caa4b02e73c4c', 'no-record'],
  [32, 6, 'v006', 'a77dfdf74ebe41eb98df20435aaf4b997f5d64f630712021c2883435d8c983ef', 'no-record'],
  [32, 7, 'v006', 'b42c77c592625efdd7e58f2d2f436ab45a086b28aa6130e89c58e4c69f9f8cc7', 'no-record'],
  [32, 8, 'v006', '5dd78b94458de5a3bdc8f8c648d3c7ab578be9d525a1172995eb74671cc5e08d', 'no-record'],
  [32, 9, 'v006', 'f74252f7110b4df97e095dfde526568775c1bb9c07f609c113714a6dbac9c4c2', 'no-record'],
  [32, 10, 'v015', '6238919329259b4f91d4348852437a490c7413d203dd2972010fb8a179b8ba1c', 'no-record'],
  [34, 3, 'v005', 'fd64298c26002283003ab520c26977fd5ca4997442b547591d7861cc992430f2', 'needs-human-review'],
  [34, 5, 'v002', '92ea7a3876608c330ef3d288b13559d3814a34f5da0e9b087819603374b728fb', 'needs-human-review'],
  [34, 7, 'v003', 'b9e33a932a58afe1b6a074ad65f711109065f4344a3f6cbe8c776983e5d61315', 'needs-human-review'],
  [34, 9, 'v011', 'd38b02ec12d0da23b5a0778f18b073e5cfc61b3e2a3acfa7f6512241535be447', 'needs-fix'],
  [57, 1, 'v007', 'bd8bbf206dbf7360717fc77c6f6f1d1fa468283f63557c5d9f765652c5ea3b1c', 'pass-blocked'],
  [57, 2, 'v004', 'd779be69dd7e90599e356bd6ba0e27181e99d8dfa7aec531b4ae61c2140c7d8c', 'pass'],
  [57, 4, 'v005', '2e62c4a44850f83faa67763cb29458680674b66ea59e324e0be7d62a256b5d0f', 'pass'],
  [57, 7, 'v004', 'ef5f843be569c8e03687b3eba1705dce2b4969d25f95396c1241a9f711263118', 'needs-human-review'],
  [57, 9, 'v004', '6491b9a7318f801f25e583810ac9133fb9ed3971a2b60f48ea07c7e71088afe0', 'pass'],
  [57, 11, 'v007', '386526778683a5ea11c529d985190db795ec9049dca15c45219b0e1e89cd88f3', 'no-record']
  ];
  assert.equal(approved.length, 31);
  for (const [chapter, sloka, version, sha, state] of approved) {
    const image = images.find(item => item.chapter === chapter && item.sloka === sloka && item.role === 'matte');
    assert.ok(image, `${chapter}-${sloka}`);
    assert.equal(image.version, version);
    assert.equal(image.sha256, sha);
    assert.equal(image.file, `artifacts/d${String(chapter).padStart(3, '0')}/s${String(sloka).padStart(3, '0')}/landscape/candidate-${version}.png`);
    const result = reviewFor(validation, image);
    assert.equal(result.label, ownerApprovedLabel);
    if (state === 'pass') {
      assert.equal(result.status, 'inspected');
    } else {
      assert.equal(result.status, 'historical');
      assert.match(result.reviewLabel, /Captain-accepted residual per decision owner-picture-board-approval-20261226: /);
      assert.ok(result.reviewLabel.includes('not cleared for final publication'));
    }
  }
  for (const [chapter, sloka, faults] of [
    [30, 3, [/conspicuous seams or background fragments/, /d030-fix-review-v001\.md/]],
    [32, 8, [/hands are muddy and merge with the armlet and gold blob/, /nara-repair-b-interim-v001\.md/]],
    [32, 10, [/merged fingers/, /occluded rather than joined/, /nara-repair-b-interim-v001\.md/, /d032-s010-v024-repair-rejected-v001\.md/]],
    [34, 3, [/drawing hand shows only four clear digits/, /nara-repair-b-interim-v001\.md/]]
  ]) {
    const image = images.find(item => item.chapter === chapter && item.sloka === sloka && item.role === 'matte');
    for (const fault of faults) assert.match(reviewFor(validation, image).reviewLabel, fault);
  }
  // The nine pictures this approval left open are not among the 31 still-selected pictures; the owner's final-nine approval selects them (next test).
  for (const [chapter, sloka] of [[30, 4], [30, 5], [30, 6], [32, 2], [32, 3], [34, 4], [34, 10], [36, 10], [27, 8]]) {
    assert.ok(images.some(item => item.chapter === chapter && item.sloka === sloka && item.role === 'matte'), `${chapter}-${sloka}`);
    assert.ok(!approved.some(item => item[0] === chapter && item[1] === sloka));
  }
});

test('owner final-nine approval of 26 Dec 2026 selects the last nine book pictures with exact checksums and honest review labels', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const validation = await validateSelections(root, batches);
  const images = selectedImages(batches);
  const { reviews } = JSON.parse(await fs.readFile(path.join(root, 'art/reviews/visual-reviews.json'), 'utf8'));
  const chosen = [
    [27, 8, 'v030', '98b0be285accba65a4933a4b7bc82372ba77c2d876af86a48b21f853bca52dcd', 'pass-rubric-open'],
    [30, 4, 'v015', 'e3e44c85cff0a553009f3d444705287cb81651a7975406ee4f04413da2b7b235', 'uncertain'],
    [30, 5, 'v023', '3876872256b5ab52fe3ab9035b3ec7dbdba8270e806188c081d8e3a315919dcd', 'pass-focused'],
    [30, 6, 'v024', '9021782c8c36cec8b29819758fd277d238fb577a6eaa2d0a57f2c105c3064646', 'needs-human-review'],
    [32, 2, 'v008', '15e4dbcc7854fa2d510f7167f66a01fc162a8184db9275106593d400de022099', 'uncertain'],
    [32, 3, 'v011', '744d143b1619cf5b507ee7f75ba389998e04038aeba27f5e29f4c5f1caf159fc', 'uncertain'],
    [34, 4, 'v012', '47ae942b051ee210062aefb086d27787a3b4a0d7fde4afee7c09817cad8ca644', 'uncertain'],
    [34, 10, 'v004', 'cf8658dbc2bc5602197394b08937c9a2df725da9210f6aa524239b70a04028f1', 'uncertain'],
    [36, 10, 'v007', 'b889c79c29216d99a23c730f030e3281ba26f92673830ad742845af194acc067', 'pass']
  ];
  for (const [chapter, sloka, version, sha, state] of chosen) {
    const image = images.find(item => item.chapter === chapter && item.sloka === sloka && item.role === 'matte');
    assert.ok(image, `${chapter}-${sloka}`);
    assert.equal(image.version, version);
    assert.equal(image.sha256, sha);
    assert.equal(image.file, `artifacts/d${String(chapter).padStart(3, '0')}/s${String(sloka).padStart(3, '0')}/landscape/candidate-${version}.png`);
    const record = reviews.find(item => item.chapter === chapter && item.sloka === sloka && item.role === 'matte' && item.sha256 === sha);
    assert.ok(record, `review record for ${chapter}-${sloka}`);
    assert.equal(record.outcome, state.startsWith('pass') ? 'pass' : state);
    const result = reviewFor(validation, image);
    assert.equal(result.label, ownerApprovedLabel);
    if (state === 'pass') {
      assert.equal(result.status, 'inspected');
    } else {
      assert.equal(result.status, 'historical');
      assert.match(result.reviewLabel, /Captain-accepted residual per decision owner-final-nine-approval-20261226: /);
      assert.ok(result.reviewLabel.includes('not cleared for final publication'));
    }
  }
  // 30-5 v023 passed only a focused check of the repaired area, which the label discloses.
  assert.match(reviewFor(validation, images.find(item => item.chapter === 30 && item.sloka === 5 && item.role === 'matte')).reviewLabel, /focused check of the repaired area only/);
  // 27-8 v030 has no open finding: the owner's pick or the independent Step 13 check resolved each one.
  const v030 = reviews.find(item => item.chapter === 27 && item.sloka === 8 && item.version === 'v030');
  assert.equal(v030.findings.find(item => item.id === 'D027-S008-v030-VISHNU-PRESENCE').status, 'resolved');
  assert.match(v030.findings.find(item => item.id === 'D027-S008-v030-VISHNU-PRESENCE').repair, /'Use B'/);
  const label278 = reviewFor(validation, images.find(item => item.chapter === 27 && item.sloka === 8 && item.role === 'matte')).reviewLabel;
  for (const [id, basis] of [['SNAKE-TRACE', /'Use B'/], ['TURTLE-LEG', /'Use B'/], ['ASURA-COUNT', /'Use B'/], ['DRY-SHELL', /Step 13.*PASS \(with minor notes\)/], ['INDEPENDENT-CHECK', /Step 13.*PASS \(with minor notes\)/]]) {
    const finding = v030.findings.find(item => item.id === `D027-S008-v030-${id}`);
    assert.equal(finding.status, 'resolved', id);
    assert.match(finding.repair, basis, id);
  }
  assert.ok(v030.findings.every(item => ['resolved', 'pass'].includes(item.status)));
  // The label reports the pass and names no finding as open, but discloses that the full rubric was not re-done.
  assert.doesNotMatch(label278, /D027-S008-v030-|needs-fix|unresolved/);
  assert.match(label278, /review outcome is now pass/);
  assert.match(label278, /rubric checks remain as recorded and were not re-done/);
  assert.notEqual(v030.checks.attachment_proportions.status, 'pass');
  // The later toenail retouches 34-10 v007 and 36-10 v009 passed the independent check but were not chosen.
  for (const [chapter, sloka, version] of [[34, 10, 'v007'], [36, 10, 'v009']]) {
    assert.ok(reviews.some(item => item.chapter === chapter && item.sloka === sloka && item.version === version));
    assert.ok(!images.some(item => item.chapter === chapter && item.sloka === sloka && item.version === version));
  }
  // 27-7 and 27-10 were changed by the owner's tortoise selection of 27 Dec 2026 (next tests).
  for (const [sloka, version] of [[7, 'v011'], [10, 'v015']]) assert.equal(images.find(item => item.chapter === 27 && item.sloka === sloka && item.role === 'matte').version, version);
});

test('owner tortoise selection of 27 Dec 2026 replaces 27-7 v007 and 27-10 v012 with v011 and v015, with exact checksums and honest review labels', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const batches = await loadSelections(root);
  const validation = await validateSelections(root, batches);
  const images = selectedImages(batches);
  const { reviews } = JSON.parse(await fs.readFile(path.join(root, 'art/reviews/visual-reviews.json'), 'utf8'));
  const chosen = [
    [7, 'v011', 'cf43bdf3ff460740c9781622add0d8d0be56c0349c5142e15825f3d1a6178fc3', ['D027-S007-v011-VISHNU-PRESENCE', 'D027-S007-v011-LIMITS', 'D027-S007-v011-GRAIN-REPEAT']],
    [10, 'v015', '5334f636a1172268828af3cbe6fd07482196211729bb84079ffe3bff5b4f30b8', ['D027-S010-v015-VISHNU-PRESENCE', 'D027-S010-v015-LIMITS']]
  ];
  for (const [sloka, version, sha, open] of chosen) {
    const image = images.find(item => item.chapter === 27 && item.sloka === sloka && item.role === 'matte');
    assert.equal(image.version, version);
    assert.equal(image.sha256, sha);
    assert.equal(image.file, `artifacts/d027/s${String(sloka).padStart(3, '0')}/landscape/candidate-${version}.png`);
    const record = reviews.find(item => item.chapter === 27 && item.sloka === sloka && item.role === 'matte' && item.sha256 === sha);
    assert.ok(record, `review record for 27-${sloka}`);
    assert.equal(record.outcome, 'needs-human-review');
    const result = reviewFor(validation, image);
    assert.equal(result.label, ownerApprovedLabel);
    assert.equal(result.status, 'historical');
    assert.match(result.reviewLabel, /Captain-accepted residual per decision owner-tortoise-pictures-20261227: /);
    for (const id of open) assert.ok(result.reviewLabel.includes(id), id);
    assert.ok(result.reviewLabel.includes('not cleared for final publication'));
    assert.match(batches.find(batch => batch.daskam_id === 27).rows.find(row => row.n === sloka).candidate_status, /owner-tortoise-pictures-20261227/);
  }
  // The replaced pictures are no longer selected and no longer carry the owner label.
  for (const [sloka, version] of [[7, 'v007'], [10, 'v012']]) assert.ok(!images.some(item => item.chapter === 27 && item.sloka === sloka && item.version === version));
});

test('the 42 owner-approved pictures, and only they, read "Approved by the owner" at their exact approved checksum', async () => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  // The list in code is exactly the three approval records' tables.
  const fromRecords = [];
  for (const record of ['owner-picture-board-approval-20261226', 'owner-final-nine-approval-20261226', 'owner-tortoise-pictures-20261227']) {
    const text = await fs.readFile(path.join(root, `art/reviews/${record}.md`), 'utf8');
    for (const m of text.matchAll(/^\| (\d{3}) \| (\d+) \| (v\d{3})[^|]*\| [^|]*\| `([a-f0-9]{64})` \|/gm)) fromRecords.push({ chapter: Number(m[1]), sloka: Number(m[2]), version: m[3], sha256: m[4], record });
  }
  assert.equal(fromRecords.length, 42);
  assert.deepEqual(ownerApprovedPictures, fromRecords);
  const batches = await loadSelections(root);
  const validation = await validateSelections(root, batches);
  const images = selectedImages(batches);
  const owned = images.filter(image => reviewFor(validation, image).label === ownerApprovedLabel);
  assert.equal(owned.length, 42);
  for (const item of ownerApprovedPictures) {
    const image = owned.find(image => image.chapter === item.chapter && image.sloka === item.sloka);
    assert.ok(image, `${item.chapter}-${item.sloka}`);
    assert.deepEqual([image.role, image.version, image.sha256], ['matte', item.version, item.sha256]);
    // Each one's batch still names its latest review in the candidate status shown under Studio details.
    const row = batches.find(batch => batch.daskam_id === item.chapter).rows.find(row => row.n === item.sloka);
    assert.match(row.candidate_status, /owner|Owner/);
  }
  // Every other picture keeps its label.
  for (const image of images.filter(image => !owned.includes(image))) assert.notEqual(reviewFor(validation, image).label, ownerApprovedLabel);
});

test('a changed checksum, version or role loses the owner label even with its own passing review', async t => {
  const f = await fixture(t);
  const approved = ownerApprovedPictures[0], { chapter, sloka } = approved;
  const planPath = `art/plans/d${String(chapter).padStart(3, '0')}.json`;
  await f.write(planPath, { stanzas: [{ n: sloka, characters: ['brahma'] }] });
  const contracts = [...f.review.contracts.filter(item => item.path !== 'art/plans/d001.json'), { path: planPath, sha256: sha256(await fs.readFile(path.join(f.root, planPath))) }];
  const picture = { file: 'artifacts/fixture/approved.png', version: approved.version, sha256: approved.sha256 };
  const label = async (matte, alternates = []) => {
    const batch = { daskam_id: chapter, rows: [{ n: sloka, matte, alternates }] };
    const images = selectedImages([batch]);
    await f.save(images.map(image => ({ ...f.review, ...image, contracts })));
    const validation = await validateSelections(f.root, [batch]);
    return images.map(image => reviewFor(validation, image).label);
  };
  const [reviewed] = await label({ ...picture, sha256: sha256('other bytes') });
  assert.match(reviewed, /^Visually inspected candidate/);
  assert.deepEqual(await label(picture), [ownerApprovedLabel]);
  assert.deepEqual(await label({ ...picture, version: 'v999' }), [reviewed]);
  assert.deepEqual(await label({ ...picture, version: 'v999', sha256: sha256('other bytes') }, [picture]), [reviewed, reviewed]);
});
