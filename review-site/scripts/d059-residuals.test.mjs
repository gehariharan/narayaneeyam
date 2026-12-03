import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import test from 'node:test';
import { validateSelections, reviewFor, sha256 } from '../image-review.mjs';

const project = fileURLToPath(new URL('../../', import.meta.url));
const batch = JSON.parse(await fs.readFile(path.join(project, 'art/batches/d059-comparison-v002.json')));
const residuals = new Map([
  [1, 'Right gopika forearm reads copper-orange (R−B 188)'],
  [2, 'Foreground gopika forearm reads copper-orange (R−B 162)'],
  [5, 'Left apsara has a forehead streak'],
  [7, 'Apsara arm reads copper-orange (R−B 192) and two non-U forehead marks remain'],
  [10, 'Bhattathiri cheek/arm reads copper-orange (R−B 153/154) and vignette gopika cheeks read copper-orange (R−B 186–194)']
]);

test('D059 publishes exact accepted residuals as historical and passing reviews as inspected', async () => {
  assert.equal(batch.plan_sha256, sha256(await fs.readFile(path.join(project, 'art/plans/d059.json'))));
  const validation = await validateSelections(project, [batch]);
  assert.equal(validation.images.length, 10);
  for (const image of validation.images) {
    const review = reviewFor(validation, image);
    assert.equal(review.status, residuals.has(image.sloka) ? 'historical' : 'inspected');
    if (residuals.has(image.sloka)) {
      assert.equal(review.label, `Historical review material — not cleared for final publication. Captain-accepted residual per decision skin-forehead-standing-rule-20261129: ${residuals.get(image.sloka)}.`);
    } else {
      assert.ok(review.label.toLowerCase().includes('not art approval'));
    }
  }
});

test('D059 residual exceptions reject changed identity, display role, or plan', async () => {
  const root = await fs.mkdtemp(path.join(project, '.d059-residual-test-'));
  try {
    await fs.mkdir(path.join(root, 'art/reviews'), { recursive: true });
    for (const [file, value] of [
      ['historical-selection.json', { schema_version: 1, images: [] }],
      ['visual-reviews.json', { schema_version: 1, reviews: [] }],
      ['audit-index.json', { schema_version: 1, images: [], findings: [] }]
    ]) await fs.writeFile(path.join(root, 'art/reviews', file), JSON.stringify(value));
    for (const row of batch.rows.filter(row => residuals.has(row.n))) {
      const fixture = { ...batch, rows: [structuredClone(row)] };
      const exact = await validateSelections(root, [fixture]);
      assert.equal(reviewFor(exact, exact.images[0]).status, 'historical');
      for (const field of ['daskam_id', 'n', 'file', 'version', 'sha256', 'plan_sha256', 'role']) {
        const mismatch = structuredClone(fixture);
        if (field === 'daskam_id') mismatch.daskam_id = 101;
        else if (field === 'n') mismatch.rows[0].n = 11;
        else if (field === 'plan_sha256') mismatch.plan_sha256 = '0'.repeat(64);
        else if (field === 'role') mismatch.rows[0].alternates = [{ ...row.matte }];
        else mismatch.rows[0].matte[field] = field === 'sha256' ? '0'.repeat(64) : `other-${row.matte[field]}`;
        await assert.rejects(validateSelections(root, [mismatch]), /Missing or stale visual inspection/);
      }
    }
  } finally {
    await fs.rm(root, { recursive: true, force: true });
  }
});
