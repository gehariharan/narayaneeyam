# D030 S006 landscape v023 producer repair report

Superseded by v024; see `art/reviews/d030-s006-landscape-v024-repair-report-v001.md`. v023 is needs-fix.

- Reviewer: no-mistakes review-fix agent, which also made this repair
- Candidate: `artifacts/d030/s006/landscape/candidate-v023.png`
- Candidate SHA-256: `403960a8b7263d0fa7188db59c034f82d4f98ebdb2f0a2d44d643d5da1211dea`
- Comparison sheet: `artifacts/d030/s006/landscape/d030-s006-v021-v022-v023-sheet.jpg`
- Working files only; v024 is the version for delivery.
- Base: v021, SHA-256 `b7a806d56588586007bd0619b20d1afdcd49f6c729fcaa0666d90d0e1b0d1103`
- Dimensions: 1672 x 941, same as v021
- Inspected: 2026-12-26T05:39:09Z, whole image at native size and the repair area at 3x and 5x
- Outcome: needs-fix

## Method

Local pixel compositing on v021. No image-model output was used for v023; v022 used two, so the total is two of the limit of four.

- Elbow: skin from v022, matched to v021's skin colour, plus some v021 forearm skin. The lower elbow outline was redrawn.
- Ground where the fifth forearm, hand and old cord were: v021 ground texture.
- Cord: redrawn below the grip as one closed loop. The strands inside the grip are v021 pixels.
- Outlines the old arm or cord had touched: the shawl edge beside the arm was redrawn, and the parasol edge behind the old cord was taken from v022.

## Measured change from v021

14,289 pixels differ, inside x 620-821, y 389-559 (inclusive); 11,518 of them differ by more than 8 levels in a channel. Every other pixel is identical to v021. No pixel changed in sampled boxes of the shawl fill, torso, water pot with pot hand, dhoti below y 565, or parasol from x 790. The shawl keeps v021's colour. The only shawl and parasol pixels touched are the short outline stretches named above.

## Observations

All counts here are producer counts.

- Brahma: four arms, holding the book, water pot, lotus and thread. The fifth forearm and hand are gone. The thread hand is v021's.
- Cord: one hanging loop, both ends held in the one upper hand. The old cord's ghost and the smudge seen in v022 are not present.
- Vamana and the two sages: two arms each, all unchanged v021 pixels. Fingers and toes were not recounted.
- Small remaining marks, visible when enlarged: slightly smoother skin at the elbow, a small notch where the redrawn elbow outline meets the forearm outline at about x 719, y 451, and a slight tone change where the redrawn cord meets the grip at about y 390.
- Remaining defect: the black outline under the thread hand's palm stops about 3-4 px short of the cord, at about x 796-799, y 390-393, and a small patch of green ground shows through. It was not retouched.

The painted nail marks on both sages' toes also remain; v024 removes them. Three v021 findings lie outside the edit and remain unresolved:

- glyph-like marks on the rug front border;
- white forehead marks on Brahma and Vamana, whose basis in the plan is unresolved;
- the two elders' near-mirrored faces, hair and poses.

## Remaining review

independent check: done separately by firstmate's checker; result reported to firstmate

The separate checker owns Brahma counts for the other book pictures. This report makes no claim about those pictures. v023 is not approved or selected.
