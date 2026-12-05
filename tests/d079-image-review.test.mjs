import assert from 'node:assert/strict';
import fs from 'node:fs/promises';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { sha256, validateApprovalCandidate } from '../review-site/image-review.mjs';

test('D079 S008 v004 fails strict approval for unresolved defects', async t => {
  const root = fileURLToPath(new URL('..', import.meta.url));
  const registryPath = path.join(root, 'art/reviews/visual-reviews.json');
  const batchPath = path.join(root, 'art/batches/d079-comparison-v001.json');
  const batch = JSON.parse(await fs.readFile(batchPath, 'utf8'));
  const matte = batch.rows.find(row => row.n === 8).matte;
  assert.equal(matte.version, 'v004');

  const registry = JSON.parse(await fs.readFile(registryPath, 'utf8'));
  const review = registry.reviews.find(item => item.chapter === 79 && item.sloka === 8
    && item.role === 'matte' && item.file === matte.file && item.version === matte.version && item.sha256 === matte.sha256);
  assert.ok(review, 'The selected candidate has an exact registry record');

  const bytes = Buffer.from('Fixture bytes for the D079 S008 v004 review');
  const candidate = { chapter: 79, sloka: 8, file: matte.file, version: matte.version, sha256: sha256(bytes) };
  review.sha256 = candidate.sha256;
  const candidatePath = path.join(root, candidate.file);
  const readFile = fs.readFile;
  t.mock.method(fs, 'readFile', async (file, options) => {
    if (file === registryPath) return JSON.stringify(registry);
    if (file === candidatePath) return bytes;
    return readFile(file, options);
  });

  await assert.rejects(validateApprovalCandidate(root, candidate), /Unresolved defects or uncertainty: 79\/8\/matte\/v004/);
});
