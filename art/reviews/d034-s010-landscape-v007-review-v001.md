# D034 S010 v007 visual inspection (INTERIM)

- Source: `artifacts/d034/s010/landscape/candidate-v007.png` (canonical path; the file is in the external repair task folder at `data/nara-fixes/out/d034/s010/candidate-v007.png`)
- SHA-256: `875fb893513a55378b269ade10739d8861ecc40adb37eb8f41c6bb4b1c70a87b`
- Dimensions: 1672 × 941
- Reviewer: Claude Code, Firstmate toenail retouch task (producer). Interim; the independent check of 26 December 2026 is recorded below; owner review remains open.
- Tool: Plain pixel retouch: PIL and numpy only, no image model, no ImageGen, no Nano Banana. Ordered by firstmate's message 180 (`data/nara-fixes/review-28-30-9-and-nails.md`, item 2 (a), external task folder).
- Method: plain pixel retouch. Each nail mark (its light fill and its own thin rim) was masked with a small ellipse on a 6x view, grown only onto rim-coloured pixels, and the toe outline and the dark separations between toes were kept out of the mask (their dark core pixels are excluded, so they are byte-identical to the base). Each mask pixel was filled with a pixel copied from unmarked skin of the same toe, further up the toe along its length, so the paper grain continues; where one offset could not fit inside a narrow toe, each pixel took the nearest clean copy along the toe's direction. A smooth colour offset (largest in the middle, zero at the edge) matched the copy to the toe's own skin around the nail. The edge is feathered 1 px (a 50/50 ring). Nothing was blurred, smeared or filled with a flat colour.
- Base: `v004`, the version the owner saw (`data/nara-fixes/out/d034/s010/candidate-v004.png`, SHA-256 `cf8658dbc2bc5602197394b08937c9a2df725da9210f6aa524239b70a04028f1`).
- Foot: Rama, foot behind him (five toes).
- Tries: 1 of the 2 allowed; this is the only saved candidate for this foot. Before saving, mask and source settings were adjusted on unsaved working renders in the external work folder (`data/nara-nails/work/`); none of those renders was saved as a candidate. The exact settings (`data/nara-nails/work/final_3410_v007.json`) regenerate this file byte for byte.
- Pixel boundary: 505 changed pixels, all inside the toe masks, within x 122-190, y 841-860. Every other pixel is byte-identical to v004 (measured).
- Viewing: the foot at normal size, and the toes at 6x, 8x to 20x, base and new side by side; sheet `data/nara-fixes/sheets/toenails-retouch.jpg` (external). Whole-image native inspection is pending.
- Inspection time: 2026-12-26T06:36:53Z.
- Outcome: uncertain overall: the toes passed the independent check; the full visual rubric and the owner's approval are still open.
- 32-3 rear foot: deliberately deferred, not missing. The 32-3 hands version failed its independent check (the lower hand had 3 fingers), so the hands were fixed first. Firstmate has since named the new 32-3 base: `d032/s003` `candidate-v010`, the hands version that passed its independent check. The rear foot will be retouched on v010 after this pull request is green, and its records go in a separate follow-up run.

## Independent check (26 December 2026)

- Result: PASS. No notes.
- Scope: the retouched toes only. Faces, text and the wider scene were not part of this check.

## Toe by toe (producer)

- Big toe: the nail oval (dark rim and light fill, about x 172-190, y 843-854) is gone; filled from the same toe's skin 15 px left and 21 px up. The toe's right outline and its tip outline are unchanged. At 12x the middle of the toe is very slightly lighter where the copied skin's grain is lighter; no oval edge shows.
- Toe 2 (next to the big toe): the nail (about x 158-168, y 850-859) is gone, copied 2 px left and 10 px up along the toe, so the separation beside it lines up; the separation to the big toe keeps its width.
- Toe 3: the nail (about x 145-154, y 851-860) is gone, copied 1 px left and 14 px up.
- Toe 4: the nail (about x 133-141, y 851-859) is gone, copied 1 px left and 12 px up.
- Toe 5 (little toe): the nail (about x 122-129, y 848-855) is gone, copied 8 px up. Its tip keeps the darker shading toward the outline.

## Checks made (producer)

- No nail shape, patch, blur or ghost rim was seen at normal size or at 6x, and none at the closer views except as listed below.
- Toe outlines and the dark separations between toes: their dark core pixels were outside every mask and are byte-identical to the base.
- No pixel inside the masks is darker than the toe's own outline edge (no black patch).
- Colour: each patch's mean colour was compared with the base skin around it, and the grain (pixel minus its 3×3 median) inside each patch was compared with clean skin near it; they are of the same order, which is not the case for a blurred fill.

## Marks that remain

- At 12x the big toe is a touch lighter in the middle than in the base (copied grain); not visible at normal size or 6x.

No hand, arm or face was edited; no count is changed by this edit. Earlier findings on v004 outside the toes stay as recorded for that version.

## Final

Producer's pick for this foot: v007. It passed the independent check of 26 December 2026. Nothing is replaced in the book until the owner has seen before and after.
