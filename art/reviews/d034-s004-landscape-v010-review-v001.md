# D034 S004 v010 visual inspection (REJECTED)

- Source: `artifacts/d034/s004/landscape/candidate-v010.png` (canonical path; the file is in the external repair task folder at `data/nara-fixes/out/d034/s004/candidate-v010.png`)
- SHA-256: `3340ab4ce7e38a0b9b49ca74cb536bc75e3c2c00f70b971e2f98acfcf08b633f`
- Dimensions: 1672 × 941 (same as the base)
- Reviewer: Claude Code, Firstmate toenail retouch task (producer). The independent check of 26 December 2026 is recorded below: FAIL.
- Tool: plain pixel retouch, no image model (PIL, numpy and scipy only). Ordered by firstmate's message 180 (`data/nara-fixes/review-28-30-9-and-nails.md`, item 2 (a), external task folder). The halo clean-up was also ordered: firstmate's order of 26 December 2026, relaying the owner's "same issue here in toe in this position nails will not be visible": "Remove the nails on her foot by the same plain pixel work as 34-10 and 36-10, and clean the faint yellowish halo at the toe tips in the same version. Everything else unchanged."
- Method: each nail (light fill and its rim) was masked with a small ellipse. Each mask pixel was copied from unmarked skin of the same toe (big toe: the faded tip skin 4-5 px below; toes 2-5: 2-5 px right and 2-5 px up along the toe). Then a smooth colour correction was added, solved only from the clean skin pixels around the mask (a Laplace membrane; it equals zero change at the mask edge), so the patch meets the surrounding skin exactly. No blur, smear, flat fill or feather ring was used. The halo was a separate tint-only edit, described below.
- Base: `v002`, the version the owner saw (`data/nara-fixes/out/d034/s004/candidate-v002.png`, SHA-256 `903eea469f6942af1b0206b6dd8d6a497983d1f0924f12ffeeec4c7a912c1a7c`).
- Foot: Kaikeyi, small nails on five toes plus the faint yellowish halo at the toe tips.
- Tries: 2 of the 2 allowed. Started again from v002, not from the rejected try 1 (v009). The exact settings (`data/nara-nails/work/final_3404_v010.json`, external) regenerate this file byte for byte.
- Pixel boundary: 145 changed pixels, all inside the masks, within x 42-79, y 897-916. Every other pixel is byte-identical to v002. Nothing at y 917 or below changed, and no pixel in x 61-82, y 915 and below changed, so toe 4's outer edge and the dark ground beyond it are exactly as in v002.
- Viewing: normal size, 6x, 12x and 20x beside v002. Sheet `data/nara-fixes/sheets/toenails-retouch.jpg` (external).
- Inspection time: 2026-12-26T07:14:24Z. The producer re-inspected this exact file (SHA-256 above) at normal size and 6x, and read the UTC time from the host clock right after. Seen: the big toe has a faded, mottled tip, and there are small dark flecks near the toe 2/3 separation. The producer's earlier inspection was at about 2026-12-26T06:51:52Z, as the producer's saved inspection views show. Separately, the no-mistakes test-phase agent (Claude Code; not the independent check) re-inspected the file at 2026-12-26T07:06:22Z: it matched the source SHA-256 and opened the whole image at native size and the edited foot at 6x and 12x. An earlier placeholder time in this record was later than the commit that added it, so it was withdrawn.
- Outcome: needs-fix. REJECTED and superseded by d034/s004 v012.
- Independent check (26 December 2026): FAIL: "only the first toe changed, and the nail rings on toes 2-5 and the yellow halo remain".
- 32-3 rear foot: deferred to a follow-up task; see the 34-10 v007 report (`art/reviews/d034-s010-landscape-v007-review-v001.md`).

## Toe by toe (producer's own account; the independent check disagrees)

- Big toe: the light nail oval and its rim are gone; the tip stays faded and see-through, as in v002.
- Toe 2: nail gone; the tip is slightly duller than the middle of the toe.
- Toes 3, 4 and 5: nails and rims gone; the separations end exactly as in v002.
- Halo: the yellowish band at the bottom of toes 2-3 (16 pixels, x 54-63, y 914-916) had only its yellow tint changed, to the toe-edge colour fitted on clean edges of the same foot. Each pixel keeps its exact lightness and its own colour grain, so no edge moved or softened. Under toes 4-5 the pixels inside the toes were not yellow by measurement and were left alone. The olive glow below toe 4's outline was left unchanged.

## Checks made

- The producer saw no nail shape or ring at these sizes. The independent check did not agree: it found nail rings on toes 2-5.
- Outlines: the four separations between the toes were traced and locked pixel by pixel (123 pixels, none changed). Every pixel darker than lightness 75 is unchanged except six inside the big-toe nail, which are that nail's own dark rim (x 43-49, y 898-902), not the toe outline.
- The dark end of the toe 2/3 separation at about (53-56, 910-912) is the separation itself and is unchanged.

## Marks that remain

- The big-toe tip is still see-through, as in v002.
- The faint olive glow under toe 4 remains, left unchanged by order.
- Toe 2's tip is slightly dull.
- Independent check: the nail rings on toes 2-5 and the yellow halo remain.
- Test-step observation at 6x and 12x: a mottled grey-brown band across the big toe where the nail was, and small dark flecks on toe 3.

No hand, arm or face was edited; no count is changed by this edit. Earlier findings on v002 outside the toes stay as recorded for that version.

## Final

Do not use v010. Both pixel tries for this foot (v009 and v010) are used and both were rejected, so this foot was not repaired by pixels.

Superseded by d034/s004 v012. A different worker made v012 under firstmate's fallback (b): the image model on a toe crop, pasted back through a tight mask. v012 passed the independent check, and its own records follow separately.
