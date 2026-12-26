# D032 S003 v011 visual inspection (INTERIM)

- Source: `artifacts/d032/s003/landscape/candidate-v011.png` (canonical path; the file is in the external repair task folder at `data/nara-fixes/out/d032/s003/candidate-v011.png`)
- SHA-256: `744d143b1619cf5b507ee7f75ba389998e04038aeba27f5e29f4c5f1caf159fc`
- Dimensions: 1671 × 941
- Reviewer: Claude Code, Firstmate toenail retouch task (producer). Interim; the independent check of 26 December 2026 is recorded below; owner review remains open.
- Tool: Plain pixel retouch: PIL, numpy and scipy only, no image model, no ImageGen, no Nano Banana. Ordered by firstmate's message 180 (`data/nara-fixes/review-28-30-9-and-nails.md`, item 2 (a), external task folder); 32-3 was deferred from the first toenail run until its hands were fixed.
- Method: plain pixel retouch. Each nail mark (the dark dots on the four small toes and the ring on the big toe) was masked with a small ellipse on a 12x view, limited to pixels lighter than the outlines. The toe outlines and the dark separations between toes (connected dark lines of at least 40 pixels) were kept out of the mask, so they are byte-identical to the base. Each mask pixel was filled with a pixel copied from unmarked skin of the same toe, a few pixels away, so the paper grain continues. A smooth colour offset (zero at the mask edge) matched the copy to the clean skin around the mark. Nothing was blurred, smeared or filled with a flat colour.
- Base: `v010` (`data/nara-fixes/out/d032/s003/candidate-v010.png`, SHA-256 `c51ac99fe435617cdf89a38180935f50b265a76ea5afa7592b5ac393898c9efc`), the version with the corrected hands. The rear foot of v010 (x 784-869, y 754-853) is pixel-identical to `v005` (SHA-256 `f3b66adf006685df65bd0941bf11dc34f90fe8b9eea335192b87493f99e622a1`), the version the owner saw (measured). v010 was itself built on v007. v007 was a rejected file (54 stray changed pixels outside its hand crop), reused only as the pixel base for the hand redraw ordered by Firstmate's message 181; Firstmate accepted this lineage on 26 December 2026. Repair worker's measurement against v005, the version the owner saw: outside the hand box (x 1113-1254, y 435-581) and the toe box (x 787-826, y 827-848), v007, v010 and v011 each have 0 differing pixels. The 54 stray pixels therefore lie inside the hand box; none remain outside it.
- Foot: Satyavrata's rear foot (toes pointing down; nails on all five toes).
- Tries: 1 of the 2 allowed; this is the only saved candidate for this foot. Before saving, mask and source settings were adjusted on unsaved working renders in the external work folder (`data/nara-nails/work/`); none of those renders was saved as a candidate. The exact settings (`data/nara-nails/work/final_3203_v011.json`) regenerate this file byte for byte.
- Pixel boundary: 90 changed pixels, all inside the toe masks, within x 787-826, y 827-848. Every other pixel, including both hands, is byte-identical to v010 (measured).
- Viewing: the whole picture at half size, the foot at normal size and 4x, and the toes at 6x and 12x, base and new side by side; sheet `data/nara-fixes/sheets/toenails-retouch.jpg` (external).
- Inspection time: 2026-12-26T07:46:40Z.
- Outcome: uncertain overall: the toes passed the independent check; the full visual rubric and the owner's approval are still open.

## Independent check (26 December 2026)

- Result: PASS with minor notes: at 14x three very faint traces of the old marks: a pale smudge on the outer small toe at about (788,829), a faint "c"-shaped trace on the second toe at about (795,838), and a faint warm speck near the tips of the third and fourth toes at about (803-808,843-847); they do not read as nails at normal size or at 6x.
- The checker also confirmed 0 changed pixels in the hands area (byte-identical to v010), 5 toes and unchanged separations.
- The checker noted a crescent-shaped mark with a lighter disc on the upper foot at about (822-836, 770-784). It is identical in v010 and v011, reads as an ankle bone rather than a nail, and was not counted as a fault. This retouch left it alone.
- Scope: the retouched toes and the hands. Faces, text and the wider scene were not part of this check.

## Toe by toe (producer)

- Outer (first) small toe, about x 787-790, y 827-835: two dark dots, one above the other, gone. Each pixel was copied from the same toe's skin a few pixels up or to the side; the toe's left outline is unchanged.
- Second toe, about x 793-796, y 837-841: the dark dot and the faint mark above it gone, copied from the same toe a few pixels up.
- Third toe, about x 800-803, y 842-845: the dark red dot gone, copied from the same toe a few pixels up.
- Fourth toe, about x 806-810, y 845-848: the dark red dot gone, copied from the same toe a few pixels up and to the side.
- Big toe, about x 820-826, y 839-845: the nail ring and its light centre gone, copied from the same toe 4-6 px to the left. The toe is now one plain rounded toe.

## Checks made (producer)

- No nail shape, patch, blur or ghost rim was seen at normal size or at 6x.
- Toe outlines and the dark separations between toes are byte-identical to the base. The only dark base pixels that changed are the 8 darkest pixels of the dots themselves.
- No new dark pixel was created: the darkest changed pixel now has lightness 128, against 140-170 for the toe skin.
- Grain: the copied pixels carry the skin's own pixel-to-pixel variation; the fill is not flat.

## Marks that remain

- Independent checker's minor notes: at 14x three very faint traces of the old marks: a pale smudge on the outer small toe at about (788,829), a faint "c"-shaped trace on the second toe at about (795,838), and a faint warm speck near the tips of the third and fourth toes at about (803-808,843-847); they do not read as nails at normal size or at 6x.
- Producer: at 6x faint olive specks may still show near the old dots on the first and second toes, close to the toes' own shading by the outline.

No hand, arm or face was edited; no count is changed by this edit. v010's own record is the 32-3 hands repair (`nara-repair-e-tries-after-pr238-v001.md`): independent check PASS with minor notes, namely that the upper hand is slightly paler than v005 and that 1,410 changed pixels sit just outside the requested box. Nothing outside the hand box and the toe box differs from v005.

## Final

Producer's pick for this foot: v011. It passed the independent check of 26 December 2026. Nothing is replaced in the book until the owner has seen before and after.
