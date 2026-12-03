import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import test from 'node:test';
import { computeMediaDelta, DELTA_UPLOAD_STRATEGY } from '../review-site/scripts/media-delta.mjs';

const asset = bytes => ({
  bytes: Buffer.byteLength(bytes),
  sha256: createHash('sha256').update(bytes).digest('hex')
});

test('uploads a new key and skips an unchanged key', () => {
  const current = { 'media/new.webp': asset('new'), 'media/same.webp': asset('same') };
  const previous = { 'media/same.webp': asset('same') };
  assert.deepEqual(computeMediaDelta(current, previous, { media_upload_strategy: DELTA_UPLOAD_STRATEGY }), ['media/new.webp']);
});

test('uploads changed bytes even when the key and byte length are unchanged', () => {
  const current = { 'media/same-key.webp': asset('new') };
  const previous = { 'media/same-key.webp': asset('old') };
  assert.deepEqual(computeMediaDelta(current, previous, { media_upload_strategy: DELTA_UPLOAD_STRATEGY }), ['media/same-key.webp']);
});

test('uploads every key when there is no prior bundle', () => {
  const current = { 'media/a.webp': asset('a'), 'media/b.webp': asset('b') };
  assert.deepEqual(computeMediaDelta(current), Object.keys(current));
});

test('uploads every key when the baseline has no delta strategy marker', () => {
  const current = { 'media/a.webp': asset('a'), 'media/b.webp': asset('b') };
  const legacy = { 'media/a.webp': asset('a') };
  assert.deepEqual(computeMediaDelta(current, legacy, {}), Object.keys(current));
});
