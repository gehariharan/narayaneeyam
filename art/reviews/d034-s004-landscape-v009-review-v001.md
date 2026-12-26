# D034 S004 v009 visual inspection (INTERIM)

- Source: `artifacts/d034/s004/landscape/candidate-v009.png` (canonical path; the file is in the external repair task folder at `data/nara-fixes/out/d034/s004/candidate-v009.png`)
- SHA-256: `0eb0fa33f9761c55dc811fe6dccb15278006565d1e3dd0e5348d61e1af1208c2`
- Dimensions: 1672 × 941
- Reviewer: Claude Code, Firstmate toenail retouch task (producer). Interim; not an independent check; owner review remains open.
- Tool: Plain pixel retouch: PIL and numpy only, no image model, no ImageGen, no Nano Banana. Ordered by firstmate's message 180 (`data/nara-fixes/review-28-30-9-and-nails.md`, item 2 (a), external task folder).
- Method: plain pixel retouch. Each nail mark (its light fill and its own thin rim) was masked with a small ellipse on a 6x view, grown only onto rim-coloured pixels, and the toe outline and the dark separations between toes were kept out of the mask (their dark core pixels are excluded, so they are byte-identical to the base). Each mask pixel was filled with a pixel copied from unmarked skin of the same toe, further up the toe along its length, so the paper grain continues; where one offset could not fit inside a narrow toe, each pixel took the nearest clean copy along the toe's direction. A smooth colour offset (largest in the middle, zero at the edge) matched the copy to the toe's own skin around the nail. The edge is feathered 1 px (a 50/50 ring). Nothing was blurred, smeared or filled with a flat colour.
- Base: `v002`, the version the owner saw (`data/nara-fixes/out/d034/s004/candidate-v002.png`, SHA-256 `903eea469f6942af1b0206b6dd8d6a497983d1f0924f12ffeeec4c7a912c1a7c`).
- Foot: Kaikeyi, small nails on five toes plus the faint yellowish halo at the toe tips.
- Tries: 1 of the 2 allowed; this is the only saved candidate for this foot. Before saving, mask and source settings were adjusted on unsaved working renders in the external work folder (`data/nara-nails/work/`); none of those renders was saved as a candidate. The exact settings (`data/nara-nails/work/final_3404_v009_stage1.json`, `data/nara-nails/work/final_3404_v009_stage2.json`) regenerate this file byte for byte.
- Pixel boundary: 339 changed pixels, all inside the toe masks, within x 40-81, y 896-919. Every other pixel is byte-identical to v002 (measured).
- Viewing: the foot at normal size, and the toes at 6x, 8x to 20x, base and new side by side; sheet `data/nara-fixes/sheets/toenails-retouch.jpg` (external). Whole-image native inspection and the independent check are pending.
- Inspection time: 2026-12-26T06:36:53Z.
- Outcome: uncertain (producer only; independent check pending).

## Toe by toe

- Big toe: the grey nail oval at the tip (about x 42-49, y 897-902) is gone, filled per pixel from the same toe's skin 3-9 px right and 2-5 px up along it. The faded, see-through tip below the nail (about x 41-51, y 898-905) was recoloured to the toe's own skin colour, keeping each pixel's own grain and lifting its lightness 60% of the way to the nearby skin; the faint dark rim round the tip (pixels darker than lightness 78) was left alone.
- Toe 2 (about x 50-55, y 905-910): nail gone, copied per pixel 3-6 px right and 3-6 px up along the toe.
- Toe 3 (about x 55-60, y 908-912): nail gone, same method.
- Toe 4 (about x 63-68, y 910-914): nail gone, same method.
- Toe 5 (about x 73-78, y 910-914): nail gone, same method.
- Halo: the yellowish band inside the bottom of toes 2-5 (about x 49-80, y 910-916) was recoloured to the toe's own skin colour at the same lightness plus 25% toward the skin, keeping grain; darker separation pixels (lightness under 95) were not touched. The olive glow outside the toe outline under toe 4 (about x 65-78, y 916-919) was replaced with background copied from 5 px below, so the toe now ends against the dark ground like its neighbours.

## Checks made

- No nail shape, patch, blur or ghost rim was seen at normal size or at 6x, and none at the closer views except as listed below.
- Toe outlines and the dark separations between toes: their dark core pixels were outside every mask and are byte-identical to the base.
- No pixel inside the masks is darker than the toe's own outline edge (no black patch); in 34-4 only the glow replaced by background is dark, by design.
- Colour: each patch's mean colour was compared with the base skin around it, and the grain (pixel minus its 3×3 median) inside each patch was compared with clean skin near it; they are of the same order, which is not the case for a blurred fill.

## Marks that remain

- The big toe tip has no dark outline at its very end, as in the base (the base tip was see-through); it now ends in skin colour against the dark background.
- Under toe 4 there was no drawn outline in the base, only the glow; with the glow gone the toe ends straight against the dark ground.
- At 8x the junction of the big toe and toe 2 (about x 45-52, y 903-908) is still a little muddier brown than the toe skin.

No hand, arm or face was edited; no count is changed by this edit. Earlier findings on v002 outside the toes stay as recorded for that version.

## Final

Producer's pick for this foot: v009. An independent check is still pending and nothing is replaced in the book until the owner has seen before and after.
