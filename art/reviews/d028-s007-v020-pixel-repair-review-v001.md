# D028 S007 v020 pixel repair review

- Reviewer: Claude (visual inspection of enlarged crops)
- Inspected at: 2026-12-25T01:30:50Z
- Repair base: `artifacts/d028/s007/landscape/v002/candidate-v018.png`, SHA-256 `086c49c2cd6b3d78270ad980a9c2d558000ced383a24ffe246f6133921c12035`; hand B source: the original `original-v002.png` (picture version v002), 1672x941.
- Result: `artifacts/d028/s007/landscape/v002/candidate-v020.png`, SHA-256 `d232eb92081d040ba98015ee917f7b05789b935ad4e4b64e8bf1c1e5c2a6e3f1`, 1672x941.
- Method: plain pixel work, no image model. Hand A (the lower hand at the viewer's left) is kept from v018. Hand B (the lower hand at the viewer's right) was copied from the original v002 into v018 through a soft mask: a box x 796-924, y 484-610 blurred with a 3 px Gaussian, so the join fades over about 6 px. The first try, v019, copied hand B from v007 and was rejected because that hand has six digits.
- Measured difference against v018: 12,127 pixels, all inside x 802-929, y 478-605.

## Review

At 4x, hand A shows a thumb and four fingers with a clean outline. Hand B shows a thumb and four fingers with a single clean outline, no ghost tip and no smudge; it matches the original v002, which has a thumb and four fingers. Both hands were counted at 4x on the same crop.

Vishnu has one head and four attached arms; Lakshmi has one head and two arms. Both pairs of feet are visible but the toes are too small to count conclusively. No tusks or serpents. No lettering, signature, logo, watermark or border.

Recorded image-model outputs for this picture: v003 and v007. v004 is missing, and v005, v006 and v008-v013 have no review record, so the true total cannot be established and the four-try limit cannot be checked. v014-v020 are pixel edits and do not count. One independent checker passed v020 (`/home/gehariharan/firstmate-nara/data/nara-recheck-book-2/report.md`, batch 3), counting a thumb and four fingers on both hands and five toes on each foot, with Lakshmi's near foot partly hidden. v020 is Firstmate's final choice for D028 S007 (`data/nara-fixes/review-18-last-decisions.md`, 2026-12-25 02:02Z). It is not art approval: v007 was Firstmate's earlier accepted candidate; the review site still selects the original picture (`artifacts/d028/s007/landscape/v002/candidate.png`), and nothing is replaced until the owner decides. v007's hand B has a thumb and five fingers (six digits). v019 stays on record as a rejected try.
