# D030 S004 v014 visual inspection (INTERIM)

- Source: `artifacts/d030/s004/landscape/candidate-v014.png` (canonical path; the file is in the external repair task folder at `data/nara-fixes/out/d030/s004/candidate-v014.png`)
- SHA-256: `850e539d9a8f87acc9e55bd334dfe652b25ef06291cf49bc754eadf7455ec939`
- Dimensions: 1672 × 941
- Reviewer: Claude Code, Firstmate toenail retouch task (producer). Interim; the independent check of 26 December 2026 is recorded below; owner review remains open.
- Tool: Plain pixel retouch: PIL and numpy only, no image model, no ImageGen, no Nano Banana. Ordered by firstmate's message 180 (`data/nara-fixes/review-28-30-9-and-nails.md`, item 2 (a), external task folder).
- Method: plain pixel retouch. Each nail mark (its light fill and its own thin rim) was masked with a small ellipse on a 6x view, grown only onto rim-coloured pixels, and the toe outline and the dark separations between toes were kept out of the mask (their dark core pixels are excluded, so they are byte-identical to the base). Each mask pixel was filled with a pixel copied from unmarked skin of the same toe, further up the toe along its length, so the paper grain continues; where one offset could not fit inside a narrow toe, each pixel took the nearest clean copy along the toe's direction. A smooth colour offset (largest in the middle, zero at the edge) matched the copy to the toe's own skin around the nail. The edge is feathered 1 px (a 50/50 ring). Nothing was blurred, smeared or filled with a flat colour.
- Base: `v012`, the version the owner saw (`data/nara-fixes/out/d030/s004/candidate-v012.png`, SHA-256 `c1f514ee4f31fa0b37615f1f4d72a7170c8b24b0f6c9c795414392ca49c9b620`).
- Foot: Kashyapa, both feet (nails on all visible toes).
- Tries: 1 of the 2 allowed; try 2 is v015, started again from v012. Before saving, mask and source settings were adjusted on unsaved working renders in the external work folder (`data/nara-nails/work/`); none of those renders was saved as a candidate. The exact settings (`data/nara-nails/work/final_3004_v014.json`) regenerate this file byte for byte.
- Pixel boundary: 566 changed pixels, all inside the toe masks, within x 1537-1638, y 843-883. Every other pixel is byte-identical to v012 (measured).
- Viewing: the foot at normal size, and the toes at 6x, 8x to 20x, base and new side by side; sheet `data/nara-fixes/sheets/toenails-retouch.jpg` (external). Whole-image native inspection is pending.
- Inspection time: 2026-12-26T06:36:53Z.
- Outcome: needs-fix (REJECTED: failed the independent check; replaced by try 2, v015).
- 32-3 rear foot: deferred to a follow-up task; see the 34-10 v007 report (`art/reviews/d034-s010-landscape-v007-review-v001.md`).

## Independent check (26 December 2026)

- Result: FAIL: a faint ghost ring is left on BOTH big toes. The small-toe nails were fine.
- Place: the checker gave about x 1545-1562, y 860-872 and x 1612-1632, y 846-858. The producer measured the two former rings at about x 1583-1599, y 855-869 (front foot) and x 1606-1624, y 848-861 (rear foot).

## Toe by toe (producer)

- Front foot big toe: the nail ring (about x 1585-1597, y 857-867) was covered with skin copied 14 px left and 11 px up from the same toe; the independent check found a faint ghost ring left.
- Front foot toes 2-5: the light ovals and rims (about x 1574-1582, 1563-1570, 1550-1558, 1537-1545 at y 869-883) are gone, each copied from the same toe 4-14 px left and 6-15 px up, the offset chosen so the area round the nail matches. The light edge that runs beside each separation in the base is still there.
- Rear foot big toe: the nail ring (about x 1607-1622, y 848-860) was covered with skin copied 13 px left and 9 px up; the independent check found a faint ghost ring left.
- Rear foot toe 2 (about x 1625-1632, y 850-856) and toe 3 (about x 1633-1638, y 843-850): bright spots and rims gone, copied 4-5 px left and 5-6 px up; the separation between them (x 1632-1634) and the toe-tip outline at y 851-852 are unchanged.
- No other rear toe showed a nail mark.

## Checks made (producer)

- The producer saw no nail shape, patch, blur or ghost rim at normal size or at 6x. The independent check overrules this for both big toes.
- Toe outlines and the dark separations between toes: their dark core pixels were outside every mask and are byte-identical to the base.
- No pixel inside the masks is darker than the toe's own outline edge (no black patch).
- Colour: each patch's mean colour was compared with the base skin around it, and the grain (pixel minus its 3×3 median) inside each patch was compared with clean skin near it; they are of the same order, which is not the case for a blurred fill.

## Marks that remain

- A faint ghost ring on both big toes (independent check).
- The faint diamond pattern in the skin continues through the copied areas; in the front big toe it is slightly more visible than around it at 10x.

No hand, arm or face was edited; no count is changed by this edit. Earlier findings on v012 outside the toes stay as recorded for that version.

## Final

REJECTED. v014 is not a pick. Try 2 is v015 (`art/reviews/d030-s004-landscape-v015-review-v001.md`), started again from v012.
