# D028 S007 v019 pixel repair review

- Reviewer: Claude (visual inspection of enlarged crops)
- Inspected at: 2026-12-24T23:30:00Z
- Repair base: `artifacts/d028/s007/landscape/v002/candidate-v018.png`, SHA-256 `086c49c2cd6b3d78270ad980a9c2d558000ced383a24ffe246f6133921c12035`; hand B source: `candidate-v007.png`, SHA-256 `63240d557e312dd21bb0d374c55f2425795453f72262170a5189fcab2b7de778`.
- Result: `artifacts/d028/s007/landscape/v002/candidate-v019.png`, SHA-256 `139df8ee0338315c31dff7dc6b4436c7b4bff57f094ed24ac6e0082939c6f6e0`, 1672x941.
- Method: plain pixel work, no image model. v018 had the malformed left-of-centre lower hand (hand A, about x 571-697, y 482-608) repaired, but its other lower hand (hand B, about x 802-925, y 481-610) shows a ghost fifth fingertip, a doubled outline and a smudge. v018 changed only 106 pixels inside (900,555)-(911,566) of v011, so the doubled outline and smudge across the hand are inherited from v011, not made by that patch. The two inspections disagree about the original fault on hand A: this one read it as thumbless, while `d028-contract-followup-review-v001.md` and the v007 record describe a doubled thumb plus four fingers. That disagreement is not settled here. The box (790,478)-(930,616) of v007 was copied over v018; v007 and v018 are pixel-identical everywhere between the two boxes' edges, so no blend was needed. Hand B copied from v007 has six digits, a thumb plus five fingers, so v019 is a rejected try.
- Measured difference against v018: 6,587 pixels, all inside x 802-918, y 487-605. Hand B is pixel-identical to v007 and hand A is pixel-identical to v018.

## Review

Hand A shows a thumb and four fingers with a clean outline. Hand B has a single outline without v018's ghost tip or smudge, but firstmate's enlarged recount shows a thumb plus five fingers, six digits in all, exactly as in v007. The original v002 has a thumb and four fingers on that hand. v019 is rejected for this reason.

The earlier independent check wrongly called v007's hand B clean. The six-digit count in `d028-contract-followup-review-v001.md` is correct. The planned next step is v020 = v018 with hand B copied from original v002 through a soft mask, a later pixel job that is not part of this change.

Vishnu has one head and four attached arms: two raised (chakra and conch) and two lower hands; Lakshmi has one head and two arms. Vishnu's two feet and Lakshmi's two feet are visible; toe counts are uncertain at this scale. No tusks or serpents. No lettering, signature, logo, watermark or border.

Recorded image-model outputs for this picture: v003 and v007. v004 is missing, and v005, v006 and v008-v013 have no review record, so the true total cannot be established and the four-try limit cannot be checked. v014-v019 are pixel edits and do not count. Candidate v019 is needs-fix and unapproved.
