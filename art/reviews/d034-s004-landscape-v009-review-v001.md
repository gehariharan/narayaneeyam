# D034 S004 v009 visual inspection (INTERIM)

- Source: `artifacts/d034/s004/landscape/candidate-v009.png` (canonical path; the file is in the external repair task folder at `data/nara-fixes/out/d034/s004/candidate-v009.png`)
- SHA-256: `0eb0fa33f9761c55dc811fe6dccb15278006565d1e3dd0e5348d61e1af1208c2`
- Dimensions: 1672 × 941
- Reviewer: Claude Code, Firstmate toenail retouch task (producer). Interim; the independent check of 26 December 2026 is recorded below; owner review remains open.
- Tool: Plain pixel retouch: PIL and numpy only, no image model, no ImageGen, no Nano Banana. Ordered by firstmate's message 180 (`data/nara-fixes/review-28-30-9-and-nails.md`, item 2 (a), external task folder). The halo clean-up was also ordered: firstmate's order of 26 December 2026, relaying the owner's "same issue here in toe in this position nails will not be visible": "Remove the nails on her foot by the same plain pixel work as 34-10 and 36-10, and clean the faint yellowish halo at the toe tips in the same version. Everything else unchanged."
- Method: plain pixel retouch with four edits: (1) nails removed on five toes; (2) the big toe's faded tip recoloured, with its lightness lifted 60% toward the skin; (3) the yellowish band inside toes 2-5 recoloured, with its lightness lifted 25% toward the skin; (4) the olive glow outside the toe 4 outline (about x 65-78, y 915-920) replaced with background copied from 5 px below, which changed toe 4's lower edge. Nails: each nail mark was masked with a small ellipse on a 6x view and filled with pixels copied from unmarked skin of the same toe, with a smooth colour offset and a 1 px feathered ring. The tip and the band were recoloured in place, not copied. The glow was filled from the background, not from the toe.
- Base: `v002`, the version the owner saw (`data/nara-fixes/out/d034/s004/candidate-v002.png`, SHA-256 `903eea469f6942af1b0206b6dd8d6a497983d1f0924f12ffeeec4c7a912c1a7c`).
- Foot: Kaikeyi, small nails on five toes plus the faint yellowish halo at the toe tips.
- Tries: 1 of the 2 allowed; try 2 is v010, started again from v002. Before saving, mask and source settings were adjusted on unsaved working renders in the external work folder (`data/nara-nails/work/`); none of those renders was saved as a candidate. The exact settings (`data/nara-nails/work/final_3404_v009_stage1.json`, `data/nara-nails/work/final_3404_v009_stage2.json`) regenerate this file byte for byte.
- Pixel boundary: 339 changed pixels, all inside the edit masks, which also cover the big-toe tip, the band inside toes 2-5 and the glow outside the toe 4 outline, within x 40-81, y 896-919. Every other pixel is byte-identical to v002 (measured).
- Viewing: the foot at normal size, and the toes at 6x, 8x to 20x, base and new side by side; sheet `data/nara-fixes/sheets/toenails-retouch.jpg` (external). Whole-image native inspection is pending.
- Inspection time: 2026-12-26T06:36:53Z.
- Outcome: needs-fix (REJECTED: failed the independent check; replaced by try 2, v010).
- 32-3 rear foot: deferred to a follow-up task; see the 34-10 v007 report (`art/reviews/d034-s010-landscape-v007-review-v001.md`).

## Independent check (26 December 2026)

- Result: FAIL: the toe-tip outlines are ragged and softened (about x 40-80, y 896-919), and there is a dull smear where the halo was (about x 62-80, y 914-920).

## Toe by toe (producer)

- Big toe: the grey nail oval at the tip (about x 42-49, y 897-902) is gone, filled per pixel from the same toe's skin 3-9 px right and 2-5 px up along it. The faded, see-through tip below the nail (about x 41-51, y 898-905) was recoloured to the toe's own skin colour, keeping each pixel's own grain and lifting its lightness 60% of the way to the nearby skin; the faint dark rim round the tip (pixels darker than lightness 78) was left alone.
- Toe 2 (about x 50-55, y 905-910): nail gone, copied per pixel 3-6 px right and 3-6 px up along the toe.
- Toe 3 (about x 55-60, y 908-912): nail gone, same method.
- Toe 4 (about x 63-68, y 910-914): nail gone, same method.
- Toe 5 (about x 73-78, y 910-914): nail gone, same method.
- Halo: the yellowish band inside the bottom of toes 2-5 (about x 49-80, y 910-916) was recoloured to the toe's own skin colour at the same lightness plus 25% toward the skin, keeping grain; darker separation pixels (lightness under 95) were not touched. The olive glow outside the toe outline under toe 4 (about x 65-78, y 915-920) was replaced with background copied from 5 px below. This changed toe 4's lower edge.

## Checks made (producer)

- The producer saw no nail shape at normal size or at 6x. The independent check overrules the producer's view that the edges were clean.
- Toe edges: the retouch changed them. Toe 4's lower edge was replaced, and the independent check found the toe-tip outlines ragged and softened.
- The glow area under toe 4 is dark because it was replaced with background.
- Colour: the producer compared the patch colour and grain with nearby skin and found them of the same order; the independent check still found a dull smear where the halo was.

## Marks that remain

- Independent check: the toe-tip outlines are ragged and softened (about x 40-80, y 896-919), and there is a dull smear where the halo was (about x 62-80, y 914-920).
- The big toe tip has no dark outline at its very end, as in the base (the base tip was see-through); it now ends in skin colour against the dark background.
- Under toe 4 there was no drawn outline in the base, only the glow; with the glow gone the toe ends straight against the dark ground.
- At 8x the junction of the big toe and toe 2 (about x 45-52, y 903-908) is still a little muddier brown than the toe skin.

No hand, arm or face was edited; no count is changed by this edit. Earlier findings on v002 outside the toes stay as recorded for that version.

## Final

REJECTED. v009 is not a pick. Try 2 is v010 (`art/reviews/d034-s004-landscape-v010-review-v001.md`), started again from v002.
