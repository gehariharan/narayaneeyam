# D055 S010 landscape candidate v019 — visual review v001

- Reviewer: Claude (Opus 5.6), automated test-step visual inspection; not the producer, not a human review and not art approval
- Inspected at: 2026-12-23T05:58:28Z
- Candidate: `artifacts/d055/s010/landscape/candidate-v019.png`, SHA-256 `71f06ec19bc1a9d2ed1a4c7c5f65c6908f98811619b8b429850441ac4f4237df`, 1672×941
- Provenance: byte-identical copy (`cmp` and SHA-256) of `artifacts/d055/s010/landscape/candidate-agy-v002.png`, made by Antigravity (`agy` 1.6.3) with Nano Banana 3. The copy exists only to give it the standard `candidate-vVVV.png` name; the agy files are preserved.
- Original: `artifacts/d055/s010/landscape/candidate-v011.png`, SHA-256 `c243add38038aac9386b578e034462d4699998f6c64b193808d5b9d6918a681c`, 1672×941
- Earlier producer report: `d055-s010-landscape-agy-v002-producer-review-v001.md`
- Outcome: **needs-fix** for the sage and deva skin inherited from v011 (amended 2026-12-23 in the review fix round; originally needs-human-review for the other findings, which still need a decision)

## Views opened

Original and candidate full frames at native size; 2× before/after of the lower-left corner (`550×441+0+500`); 4× candidate corner (`420×401+0+540`); 10× before/after of the former head area (`150×75+90+555`); a 10× amplified difference image.

## Observations

- **Requested fix:** Bhattathiri is gone. No face, hand, foot, body or clothing remains; plants, stones and earth fill the space.
- **Faint outline:** a thin brown arc remains in the pink earth below the cowherds' feet, about x 130–185, y 573–583. It follows the top of the old head outline in v011. It is faint at native size and clear when enlarged. The producer report says there was no ghosting; this inspection disagrees.
- **Infill:** the bushes where the head and shoulders were are softer and less outlined than the surrounding plants. No hard blend edge was seen.
- **Remaining figures:** Krishna, five cowherds, four sages, five devas and the seven-hooded Kaliya look unchanged. The feather begins at y=560, above the bottoms of the gopas' feet. The soft feather crosses the lower part of the two leftmost visible gopa feet (y 560 and below): 278 changed pixels inside the first foot's outline (largest channel difference 22) and 349 inside the second's (largest 13). The other six visible gopa feet have no changed pixels. No visible change to their toes or outlines was found when enlarged.

## Measured difference from v011

- 94,605 of 1,573,352 pixels differ (6.013%); 1,478,747 are identical in all three 8-bit channels. Largest channel difference: 244.
- All differences lie within x 29–400, y 560–940; every pixel outside that rectangle is identical. The producer's 98,159 figure is the mask footprint, not the count of changed pixels.

## Gopa feet and nearby blossoms: measured overlap

Added 2026-12-23 in the review fix round by comparing the exact v011 file (SHA-256 `c243add3…a681c`) with agy-v002/v019 (SHA-256 `71f06ec1…237df`), all three 8-bit RGB channels. Boxes are inclusive `x0-x1, y0-y1`. Eight gopa feet are visible, numbered from the left; all reach below y=560.

| Foot | Box | Changed pixels in box | Largest channel difference |
| --- | --- | --- | --- |
| 1 | 106-145, 540-573 | 354 of 1,360 | 22 |
| 2 | 168-218, 540-573 | 510 of 1,734 | 133 |
| 3 | 207-255, 540-573 | 114 of 1,666 | 9 |
| 4 | 279-330, 540-570 | 0 | 0 |
| 5 | 328-359, 540-584 | 0 | 0 |
| 6 | 356-398, 560-600 | 0 | 0 |
| 7 | 405-453, 540-582 | 0 | 0 |
| 8 | 479-533, 540-577 | 0 | 0 |

The boxes include ground. Inside hand-traced foot outlines (approximate at the edge):

- Foot 1: 278 changed pixels, largest difference 22.
- Foot 2: 349 changed pixels, largest difference 13. The 133 in its box is the removed head outline at (168,573), not the foot.
- Foot 3: 0 changed pixels. The changes in its box are at the left edge, x 207-224, beside foot 2.

The changes on feet 1 and 2 all lie at y 560 or below, inside the soft edge. The toes and outlines look the same when enlarged, but these two feet are not identical to v011.

The feather also reaches some neighbouring blossoms. Changed pixels per blossom box: 331 of 437 near (241,613), largest 22; 146 of 990 near (276,697), largest 5; 421 of 1,085 near (85,655), largest 36; 174 of 899 near (29,825), largest 7; 437 of 440 near (54,816), largest 41.

## Findings

1. `D055-S010-V019-HEAD-OUTLINE` (low severity, high confidence, needs-human-review): decide whether the faint arc is acceptable, or remove it in a new version.
2. `D055-S010-AGY-V002-INHERITED-RESIDUAL` (medium severity, high confidence, open): The sages and devas are pixel-identical to v011 and keep its unresolved orange-leaning skin. The v011 producer review (needs-fix) measured sage R-B 155 and 177 and deva R-B 162 and 158; the series amendment requires a redraw above about 140. Independent Review I is also needs-fix for witness skin. Captain decision `d055-s10-final-call` accepts this residual for the exact v011 file only; whether it carries over to v019 is open for the captain. Redraw the sage and deva skin in warm brown within the series-amendment range as a new version, unless the captain separately decides on the v019 residual.
3. `D055-S010-AGY-V002-FROZEN-PLAN-OVERRIDE` (carried forward): the frozen plan still asks for Bhattathiri, while this edit removes him as directed.
4. `D055-S010-V019-FEATHER-ON-FEET` (low severity, high confidence, needs-human-review): decide whether the small soft-edge changes on two gopa feet are acceptable, or tighten the mask in a new version.

## Limitations

The unchanged figures were viewed in the full frame but not re-inspected hand by hand. Skin colour was not re-measured; the values above are v011's recorded results. The current Codex version (v020) was not compared here.
