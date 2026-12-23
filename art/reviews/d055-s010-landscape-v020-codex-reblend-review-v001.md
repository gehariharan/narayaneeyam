# D055 S010 landscape v020-codex-reblend visual review v001

- Reviewer: Codex (Firstmate-managed crewmate session)
- Inspected: 2026-12-23T06:07:27Z, at native resolution and at 5x close-ups, compared side by side with v011 and the previous blend v018
- Outcome: needs-fix (the halo repair passes; the sage and deva skin defect inherited from v011 is unresolved)
- Original (captain-selected; needs-fix, never cleared): `artifacts/d055/s010/landscape/candidate-v011.png`, SHA-256 `c243add38038aac9386b578e034462d4699998f6c64b193808d5b9d6918a681c`, 1672 x 941
- Codex full output (existing generation 2, unchanged): `artifacts/d055/s010/landscape/candidate-v018-codex.png`, SHA-256 `2511075df0d5ec28b5dede8bc34410030907cff1f610436e2bd12e4fa76f4c6c`
- Previous blend (superseded, not overwritten): `candidate-v018-codex-blended.png`, SHA-256 `97f6a9b82c4b838cfde40edc1b8b643eaea8e03710a1c6e71ca46b285c7680d2`
- Candidate: `artifacts/d055/s010/landscape/candidate-v020-codex-reblend.png`, SHA-256 `c1df9e7a7f6b03cc401c7f3b1393ed0c6c0020022ddef39cbc004d14ff7d5838`, 1672 x 941
- Tool: Codex ImageGen output (existing generation, no new attempt) + local masked blend (Python/PIL). Codex generation count for this image stays 2. No paid key, image API or credit purchase.

## Method and mask geometry

Only the existing Codex full output was re-masked and re-blended onto the untouched v011. Nothing was generated. v018's mask was a wide soft blob that mixed two different renderings of the bank and leaves into rounded halos. The new mask is a tight closed curve hugging Bhattathiri's silhouette: the silhouette is the connected region where v011 and the Codex output differ strongly; the curve is then placed 3 to 43 px outside it by dynamic programming over 360 rays from (190, 760), minimising the v011/Codex difference so the edge follows leaf edges, path edges and flat ground rather than a circle. Feather: Gaussian sigma 1.6 px.

Protected zones (cost 5000 in the seam search, then forced to mask 0 after feathering): boys' feet boxes x=101..147, y<=574; x=164..189, y<=569; x=190..262, y<=575; x=262..441, y<=598; white-blossom plants and stalks at upper left x=0..108, y=480..650; blossoms and upper stalks right of the figure x=262..348, y=655..722. The head top outline lies about 3 px below the feet soles at one point, so the boxes follow the sole outlines exactly and the mask reaches within 1 px of them.

## Measurements (full frame, 1672 x 941)

- Pixels outside the nonzero mask: 1,502,708; changed among them: **0**; maximum absolute difference there: **0**. Every pixel outside the soft edge is byte-identical to v011.
- Total changed pixels 68,428, bounding box x=44..384, y=564..935 (v018 reached x=0 and y=519 because its feather ran to the image edges).
- Changed pixels over the five cowherd boys' feet and the white-blossom stalks (every protected box above): **0**.

## What was inspected

- Halo over the leaves above the right-hand rock (about x=295..335, y=790..870): gone. Leaves and the rock outline read as one continuous painting.
- Faint halo on the bank just below the boys' feet at upper left (about x=120..200, y=575..600): gone, including the ghost of the head outline and the pale forehead-mark stripes that v018 left in the path. A leftover sliver of head outline found in a first attempt (my protected box was 4 px too low) was fixed before this version.
- Bhattathiri, his hands, robe and lower foot are fully removed; no outline fragment remains. Remaining figures and the river are unchanged.
- The bank, path and plants fill the space in the same mural style. No text, signature, logo or watermark.

## Inherited finding: witness skin (needs-fix)

The sages and devas are pixel-identical to v011, so v011's unresolved orange-leaning skin is still present. The skin was not re-judged or re-measured here; these are v011's recorded results:

- Producer review `art/reviews/d055-s010-landscape-v011-producer.md` is needs-fix: two of three sage samples have R-B 155 and 177, and both deva samples have R-B 162 and 158. `art/bible/series-amendment-v001.json` says anything above about 140 needs a redraw.
- Independent Review I, recorded in `art/batches/d055-comparison-v016.json`, is needs-fix for witness skin.
- Captain decision `d055-s10-final-call` accepts this skin as a disclosed residual for the exact v011 file only. It does not clear the finding and does not cover v020. Whether it carries over to v020 is the captain's call and remains open.

Limits: boys, Krishna, Kaliya, sages and devas are pixel-identical to v011 (measured above) and were not re-judged here. v011 has no clearance for v020 to inherit. This review does not approve the art; no approval manifest was touched.
