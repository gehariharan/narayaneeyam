# Repair files made after PR 238: 32-3 v010, 34-4 v011 and v012

26 December 2026. Recorded by Claude Code (Firstmate toenail retouch task) from the repair worker's facts file `data/nara-repair-e/tries-after-pr238.md` (external task folder, written by the repair worker on 26 December 2026) and the independent check `data/nara-brahma-check/report.md` (external task folder; steps 7 and 10). The recorder did not make these files. It re-hashed each file and re-measured each changed-pixel count and bounding box (inclusive coordinates below), and looked at the edited areas at 3x and 8x at 2026-12-26T07:51:12Z. That look is a recorder's check, not a new independent check.

## Authority

Firstmate's message 180 (`data/nara-fixes/review-28-30-9-and-nails.md`, item 2) ordered the nail removal by plain pixel work and allowed, for a foot that still failed after that, "(b) ... the image model on a small toe crop, at most 2 tries, pasted back through a tight mask over the toes with everything outside byte-identical to the base". Firstmate's message 186 (26 December 2026) recorded the follow-on decisions for this work. 32-3's hands were ordered by Firstmate messages 175 and 181 (see `nara-repair-e-v003.md`).

## 32-3 Satyavrata hands: v010, independent check PASS (minor notes)

- File: `artifacts/d032/s003/landscape/candidate-v010.png`, SHA-256 `c51ac99fe435617cdf89a38180935f50b265a76ea5afa7592b5ac393898c9efc`, 1671 × 941.
- Base: v007 (SHA-256 `1bf14a55c6bab364d8ed00965fdc4e788c8e3d9f5e1ae614da7fe65f04648116`). The owner saw v005 (SHA-256 `f3b66adf006685df65bd0941bf11dc34f90fe8b9eea335192b87493f99e622a1`). v007 was a rejected file (54 stray changed pixels outside its hand crop), reused only as the pixel base for the hand redraw ordered by Firstmate's message 181; Firstmate accepted this lineage on 26 December 2026.
- Method (facts file): built-in ImageGen output 2 (2 outputs used in all for this picture), composited with a lower-hand mask, bounds x 1130-1254, y 515-579. Aim: the lower offering hand to four fingers and a thumb, with the upper hand and the rear foot untouched.
- Pixel boundary (measured): 5714 changed pixels against v007, x 1130-1250, y 515-579; 4304 inside the requested box, 1410 outside it. The rear foot (x 784-869, y 754-853) is pixel-identical to v005. Repair worker's measurement against v005, the version the owner saw: outside the hand box (x 1113-1254, y 435-581) and the toe box (x 787-826, y 827-848), v007, v010 and v011 each have 0 differing pixels. The 54 stray pixels therefore lie inside the hand box; none remain outside it.
- Independent check (26 December 2026, step 7): PASS. Both hands have a thumb and 4 separate fingers; the lower hand's missing little finger is fixed; no ghost, seam, halo or colour patch at normal size, 6x or 12x; the fish's tail fin under the new fingertip is intact. Minor notes: the upper hand is slightly paler than v005 (unchanged since v007; G +8.5, B +16 in its mean skin colour), so the two hands differ a little in saturation, seen only side by side at 7x; and 1,410 of the 5,714 changed pixels sit just outside the requested box (x 1145-1235, y 520-570), in thin strips at the wrist and outline edge on the left (x 1127-1148, y 531-572, 333 px), above the hand where the old upper outline was (x 1174-1225, y 512-523, 183 px), and along the lower edge where the new little finger's outline sits over the fish's tail fin (x 1150-1254, y 528-583, 894 px).
- v009 (SHA-256 `8548a9c5...`, from the same ImageGen output with a hand-only blend mask) is named in the facts file. It was not judged by the independent check and is not recorded here.
- 32-3's rear-foot nails were removed later in v011, on top of v010: see `d032-s003-landscape-v011-review-v001.md`.

## 34-4 Kaikeyi's toes: image-model fallback

Both pixel tries for this foot (v009, v010) failed the independent check, so fallback (b) of message 180 applied. One ImageGen output was used (try 1 of the 2 allowed). The 150 × 150 toe crop x 20-169, y 790-939 of v002 (SHA-256 `903eea469f6942af1b0206b6dd8d6a497983d1f0924f12ffeeec4c7a912c1a7c`, the version the owner saw) was given to the model. The model repainted the whole crop, so the output was not used directly: it was registered back to the crop and pasted through masks over the toes only. Both composites below come from that same output.

### v011: first composite, not used

- File: `artifacts/d034/s004/landscape/candidate-v011.png`, SHA-256 `44273a8d84268c1b8cf392acb49ec5acd7af44f44c4b3a08ce60dffffd0f40c3`, 1672 × 941.
- Method (facts file): five soft circular masks (radius 4 px, Gaussian feather 1 px). The facts file calls it an intermediate that "still has soft mask fringe beyond the unfeathered circles".
- Pixel boundary (measured): 515 changed pixels against v002, x 41-84, y 892-919; it differs from v012 in 443 pixels.
- Independent check: named only, not judged.
- Recorder: at 8x the soft fringe is visible round the toe tips, and a yellow halo patch remains under the fourth toe.
- Superseded by v012, which was composited from the same output with a tighter mask. It does not count as a separate image-model try. Do not select it.

### v012: independent check PASS (minor notes)

- File: `artifacts/d034/s004/landscape/candidate-v012.png`, SHA-256 `47ae942b051ee210062aefb086d27787a3b4a0d7fde4afee7c09817cad8ca644`, 1672 × 941.
- Method (facts file): the same output, five circular masks (radius 5.5 px, Gaussian feather 1 px, clipped to the mask support), 0 changed pixels outside the masks.
- Pixel boundary (measured): 494 changed pixels against v002, x 42-83, y 893-919. Every other pixel is byte-identical to v002.
- Independent check (26 December 2026, step 10): PASS. No ring, dot or pale patch on any of the five toes at normal size, 6x, 10x or in the contrast view. 5 toes, as in v002, and the separations and tip outlines are crisp and continuous, redrawn slightly more solid (dark pixels in the toe box 515 to 558). No seam, blur, smear or patch at the mask edge; the grain continues. Minor notes: two tiny halo remnants: a small yellow-green dab, about 6 x 4 px, at the bottom of the second toe's tip at about (54-59, 914-917), and a tiny yellow fleck, about 3 x 2 px, in the shadow under the third and fourth toes at about (70-74, 918-919); the first toe's outer edge at about (40-45, 900-906) keeps the soft brown shading it had in v002.
- Firstmate accepted v012 for showing to the owner on 26 December 2026.
- The pixel tries v009 and v010 stay rejected, as recorded; v012 supersedes them for this foot.

## Not done here

No file was made, changed or selected by this record. Faces, text and the wider scene of these pictures were not part of the checks. Nothing goes into the book until the owner has seen before and after.
