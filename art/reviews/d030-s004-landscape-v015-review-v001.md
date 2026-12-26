# D030 S004 v015 visual inspection (INTERIM)

- Source: `artifacts/d030/s004/landscape/candidate-v015.png` (canonical path; the file is in the external repair task folder at `data/nara-fixes/out/d030/s004/candidate-v015.png`)
- SHA-256: `e3e44c85cff0a553009f3d444705287cb81651a7975406ee4f04413da2b7b235`
- Dimensions: 1672 × 941 (same as the base)
- Reviewer: Claude Code, Firstmate toenail retouch task (producer). Interim; not an independent check; owner review remains open.
- Tool: plain pixel retouch, no image model (PIL, numpy and scipy only). Ordered by firstmate's message 180 (`data/nara-fixes/review-28-30-9-and-nails.md`, item 2 (a), external task folder).
- Method: big toes: the masks were enlarged to take in the whole ring and its soft outer edge (front 135 px, rear 146 px). The fill was copied from the same toe further up it, plus a smooth membrane colour correction solved from the clean skin around, so the patch meets the skin exactly. Small toes: the same edit as v014.
- Base: `v012`, the version the owner saw (`data/nara-fixes/out/d030/s004/candidate-v012.png`, SHA-256 `c1f514ee4f31fa0b37615f1f4d72a7170c8b24b0f6c9c795414392ca49c9b620`).
- Foot: Kashyapa, both feet (nails on all visible toes).
- Tries: 2 of the 2 allowed. Started again from v012, not from the rejected try 1 (v014). The exact settings (`data/nara-nails/work/final_3004_v015.json`, external) regenerate this file byte for byte.
- Pixel boundary: 574 changed pixels, all inside the masks, within x 1537-1638, y 843-883. Every other pixel is byte-identical to v012. No outline or separation pixel changed (0 locked pixels changed), and no new dark pixel was created.
- Viewing: normal size, 6x and 10x, and at 3x contrast. Sheet `data/nara-fixes/sheets/toenails-retouch.jpg` (external). The independent check is pending.
- Inspection time: 2026-12-26T07:06:24Z. This is the time of a re-inspection by the no-mistakes test-phase agent (Claude Code; not the independent check), which matched the source SHA-256 and opened the whole image at native size and the edited foot at 6x and 12x. The producer's own inspection time was not recorded: the earlier value, 07:20:00Z, was later than the commit that added it, so it was withdrawn.
- Outcome: uncertain (producer only; independent check pending).
- 32-3 rear foot: deferred to a follow-up task; see the 34-10 v007 report (`art/reviews/d034-s010-landscape-v007-review-v001.md`).

## Toe by toe

- Front foot big toe: nail ring gone, copied 15 px left and 12 px up. The tip is a little lighter in the middle, as the base skin there is.
- Rear foot big toe: nail ring gone, copied 12 px left and 10 px up.
- Small toes (front foot toes 2-5; rear foot toes 2-3): pixel-identical to v014's small-toe result, which passed the independent check.

## Checks made

- No ring arc and no dark dot was seen at any of these views.
- Ghost-ring measurement: where the ring was is now within 1.5 lightness units of the rest of the patch on the rear big toe and within 3.0 on the front big toe. In v014 the rear ring was 5.0 units darker than the rest of the patch, which was the ghost the checker saw.
- Outlines and separations: 0 locked pixels changed.

## Marks that remain

- The producer recorded none beyond the skin's own faint diamond pattern. The re-inspection did see two at 6x and 12x: a faint greyish disc on the rear big toe where the nail was, and a lighter patch on the front big toe. Neither is noticeable at normal size. Whether they are acceptable is still to be decided; the independent checker should look at both.

No hand, arm or face was edited; no count is changed by this edit. Earlier findings on v012 outside the toes stay as recorded for that version.

## Final

Producer's pick for this foot: v015. An independent check is still pending and nothing is replaced in the book until the owner has seen before and after.
