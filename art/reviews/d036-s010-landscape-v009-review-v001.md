# D036 S010 v009 visual inspection (INTERIM)

- Source: `artifacts/d036/s010/landscape/candidate-v009.png` (canonical path; the file is in the external repair task folder at `data/nara-fixes/out/d036/s010/candidate-v009.png`)
- SHA-256: `8aaeeb5522ccf24c6d4a91d8d68d9449b99df1f9a1589cd66d5c081c7955558c`
- Dimensions: 1672 × 941
- Reviewer: Claude Code, Firstmate toenail retouch task (producer). Interim; the independent check of 26 December 2026 is recorded below; owner review remains open.
- Tool: Plain pixel retouch: PIL and numpy only, no image model, no ImageGen, no Nano Banana. Ordered by firstmate's message 180 (`data/nara-fixes/review-28-30-9-and-nails.md`, item 2 (a), external task folder).
- Method: plain pixel retouch. Each nail mark (its light fill and its own thin rim) was masked with a small ellipse on a 6x view, grown only onto rim-coloured pixels, and the toe outline and the dark separations between toes were kept out of the mask (their dark core pixels are excluded, so they are byte-identical to the base). Each mask pixel was filled with a pixel copied from unmarked skin of the same toe, further up the toe along its length, so the paper grain continues; where one offset could not fit inside a narrow toe, each pixel took the nearest clean copy along the toe's direction. A smooth colour offset (largest in the middle, zero at the edge) matched the copy to the toe's own skin around the nail. The edge is feathered 1 px (a 50/50 ring). Nothing was blurred, smeared or filled with a flat colour.
- Base: `v007`, the version the owner saw (`data/nara-fixes/out/d036/s010/candidate-v007.png`, SHA-256 `b889c79c29216d99a23c730f030e3281ba26f92673830ad742845af194acc067`).
- Foot: Parasurama, foot behind him (four nails; the little toe has none).
- Tries: 1 of the 2 allowed; this is the only saved candidate for this foot. Before saving, mask and source settings were adjusted on unsaved working renders in the external work folder (`data/nara-nails/work/`); none of those renders was saved as a candidate. The exact settings (`data/nara-nails/work/final_3610_v009.json`) regenerate this file byte for byte.
- Pixel boundary: 350 changed pixels, all inside the toe masks, within x 243-289, y 856-873. Every other pixel is byte-identical to v007 (measured).
- Viewing: the foot at normal size, and the toes at 6x, 8x to 20x, base and new side by side; sheet `data/nara-fixes/sheets/toenails-retouch.jpg` (external). Whole-image native inspection is pending.
- Inspection time: 2026-12-26T06:36:53Z.
- Outcome: uncertain overall: the toes passed the independent check; the full visual rubric and the owner's approval are still open.
- 32-3 rear foot: deferred to a follow-up task; see the 34-10 v007 report (`art/reviews/d034-s010-landscape-v007-review-v001.md`).

## Independent check (26 December 2026)

- Result: PASS. Minor note: "a soft mottled patch on toes 3-4, about x 262-285, y 858-872".
- The check judged the soft mottled patch on toes 3-4 (about x 262-285, y 858-872) a minor note, not a fault.
- Firstmate was told of the pass and of that patch on 26 December 2026, and ordered no further try. The candidate goes to the owner, who may still ask for one.
- Scope: the retouched toes only. Faces, text and the wider scene were not part of this check.

## Toe by toe (producer)

- Toe with the leftmost nail (about x 243-251, y 856-864): the bright highlight and its darker cuticle line are gone, copied 1 px left and 15 px up; the tip reads as one rounded skin shape.
- Next toe (about x 251-259, y 861-869): nail gone. Filled in two halves (left half copied 6 px right and 8 px up, right half 4 px right and 8 px up) because the toe is narrower above the tip than at it; no seam shows at 18x.
- Third toe (about x 261-270, y 862-872): nail and highlight gone, copied 6 px right and 18 px up along the slanted toe.
- Big toe (about x 275-289, y 862-873): nail ring and highlight gone. Filled in two halves (3 px right and 11 px up; 4 px left and 11 px up); at 18x no seam and no rim show.
- The little toe (left, about x 237-245) had no nail and is unchanged.

## Checks made (producer)

- No nail shape, patch, blur or ghost rim was seen at normal size or at 6x, and none at the closer views except as listed below.
- Toe outlines and the dark separations between toes: their dark core pixels were outside every mask and are byte-identical to the base.
- No pixel inside the masks is darker than the toe's own outline edge (no black patch).
- Colour: each patch's mean colour was compared with the base skin around it, and the grain (pixel minus its 3×3 median) inside each patch was compared with clean skin near it; they are of the same order, which is not the case for a blurred fill.

## Marks that remain

- Independent checker's minor note: a soft mottled patch on toes 3-4, about x 262-285, y 858-872.
- The third toe's tip is a little brighter than the base's tip shading at 12x; no nail shape.
- At 18x a faint lighter band may be seen across the big toe where the top of the nail rim was.

No hand, arm or face was edited; no count is changed by this edit. Earlier findings on v007 outside the toes stay as recorded for that version.

## Final

Candidate for this foot: v009, pending the owner. It passed the independent check of 26 December 2026, and firstmate ordered no further try. Nothing is replaced in the book until the owner has seen before and after.
