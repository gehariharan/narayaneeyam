import assert from 'node:assert/strict';
import test from 'node:test';
import { renderChapter } from '../review-site/views.mjs';
import { reviewTitle } from '../review-site/titles.mjs';

test('an editorial review title overrides the plan title in the visible sloka heading', () => {
  const title = reviewTitle(
    { review_title: '  Krishna in the ocean of bliss  ' },
    'Daskam 1 — Sloka 4',
  );
  const row = { n: 4, title, images: [], commentary: '', sanskrit: '', transliteration: '' };
  const html = renderChapter({ id: 1, title: 'Dasakam 1', rows: [row] }, 'revision', '/', false);

  assert.ok(html.includes('<h2>Sloka 004 · Krishna in the ocean of bliss'));
  assert.equal(reviewTitle({}, 'Sri Krishna at Guruvayur'), 'Sri Krishna at Guruvayur');
  assert.equal(reviewTitle({ review_title: '   ' }, 'Sri Krishna at Guruvayur'), 'Sri Krishna at Guruvayur');
  assert.equal(reviewTitle({}, undefined), '');
});
