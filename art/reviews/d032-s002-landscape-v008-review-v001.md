# D032 S002 v008 visual inspection (INTERIM)

- Source: `artifacts/d032/s002/landscape/candidate-v008.png` (canonical path; the file is in the external repair task folder at `data/nara-fixes/out/d032/s002/candidate-v008.png`)
- SHA-256: `15e4dbcc7854fa2d510f7167f66a01fc162a8184db9275106593d400de022099`
- Dimensions: 1671 × 941
- Reviewer: Claude Code, Firstmate toenail retouch task (producer). Interim; not an independent check; owner review remains open.
- Tool: Plain pixel retouch: PIL and numpy only, no image model, no ImageGen, no Nano Banana. Ordered by firstmate's message 180 (`data/nara-fixes/review-28-30-9-and-nails.md`, item 2 (a), external task folder).
- Method: plain pixel retouch. Each nail mark (its light fill and its own thin rim) was masked with a small ellipse on a 6x view, grown only onto rim-coloured pixels, and the toe outline and the dark separations between toes were kept out of the mask (their dark core pixels are excluded, so they are byte-identical to the base). Each mask pixel was filled with a pixel copied from unmarked skin of the same toe, further up the toe along its length, so the paper grain continues; where one offset could not fit inside a narrow toe, each pixel took the nearest clean copy along the toe's direction. A smooth colour offset (largest in the middle, zero at the edge) matched the copy to the toe's own skin around the nail. The edge is feathered 1 px (a 50/50 ring). Nothing was blurred, smeared or filled with a flat colour.
- Base: `v002`, the version the owner saw (`data/nara-fixes/out/d032/s002/candidate-v002.png`, SHA-256 `a04ad77cd0a674c91ba651f30a8609799cb440f5b7925b26dcf940124f916369`).
- Foot: the sage, both feet (nails on all visible toes).
- Tries: 1 of the 2 allowed; this is the only saved candidate for this foot. Before saving, mask and source settings were adjusted on unsaved working renders in the external work folder (`data/nara-nails/work/`); none of those renders was saved as a candidate. The exact settings (`data/nara-nails/work/final_3202_v008.json`) regenerate this file byte for byte.
- Pixel boundary: 668 changed pixels, all inside the toe masks, within x 76-163, y 813-893. Every other pixel is byte-identical to v002 (measured).
- Viewing: the foot at normal size, and the toes at 6x, 8x to 20x, base and new side by side; sheet `data/nara-fixes/sheets/toenails-retouch.jpg` (external). Whole-image native inspection and the independent check are pending.
- Inspection time: 2026-12-26T06:36:53Z.
- Outcome: uncertain (producer only; independent check pending).

## Toe by toe

- Rear (upper) foot, top small toe (about x 84-92, y 813-821): pale nail gone, copied 9 px right and 6 px up along the toe.
- Rear foot, next toe (about x 78-88, y 826-834): darker nail oval gone, copied 15 px right and 6 px up.
- Rear foot, next toe (about x 76-84, y 838-844): light nail spot gone, copied 10 px right and 4 px up.
- Rear foot big toe (about x 82-95, y 847-859): the pale teardrop nail and its rim gone, filled per pixel from the same toe 6-12 px right and 2-5 px up; at 14x no ghost and no dark stroke.
- Front (lower) foot big toe (about x 105-119, y 856-869): nail oval and rim gone, copied 12 px right and 6 px up.
- Front foot toes 2-4 (about x 114-122 y 871-881, x 129-139 y 881-889, x 151-163 y 885-893): nails and light spots gone, copied 8-18 px right and 5-10 px up along each toe.

## Checks made

- No nail shape, patch, blur or ghost rim was seen at normal size or at 6x, and none at the closer views except as listed below.
- Toe outlines and the dark separations between toes: their dark core pixels were outside every mask and are byte-identical to the base.
- No pixel inside the masks is darker than the toe's own outline edge (no black patch); in 34-4 only the glow replaced by background is dark, by design.
- Colour: each patch's mean colour was compared with the base skin around it, and the grain (pixel minus its 3×3 median) inside each patch was compared with clean skin near it; they are of the same order, which is not the case for a blurred fill.

## Marks that remain

- None seen at normal size, 6x or 14x beyond the skin's own grain.

No hand, arm or face was edited; no count is changed by this edit. Earlier findings on v002 outside the toes stay as recorded for that version.

## Final

Producer's pick for this foot: v008. An independent check is still pending and nothing is replaced in the book until the owner has seen before and after.
