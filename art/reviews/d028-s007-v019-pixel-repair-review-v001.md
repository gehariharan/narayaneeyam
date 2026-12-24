# D028 S007 v019 pixel repair review

- Reviewer: Claude (visual inspection of enlarged crops)
- Inspected at: 2026-12-25T00:10:00Z
- Repair base: `artifacts/d028/s007/landscape/v002/candidate-v018.png`, SHA-256 `086c49c2cd6b3d78270ad980a9c2d558000ced383a24ffe246f6133921c12035`; hand B source: `candidate-v007.png`, SHA-256 `63240d557e312dd21bb0d374c55f2425795453f72262170a5189fcab2b7de778`.
- Result: `artifacts/d028/s007/landscape/v002/candidate-v019.png`, SHA-256 `139df8ee0338315c31dff7dc6b4436c7b4bff57f094ed24ac6e0082939c6f6e0`, 1672x941.
- Method: plain pixel work, no image model. v018 had the thumbless left-of-centre lower hand (hand A, about x 571-697, y 482-608) repaired, but its other lower hand (hand B, about x 802-925, y 481-610) got a ghost fifth fingertip, a doubled outline and a smudge. The box (790,478)-(930,616) of v007 was copied over v018; v007 and v018 are pixel-identical everywhere between the two boxes' edges, so no blend was needed.
- Measured difference against v018: 6,587 pixels, all inside x 802-918, y 487-605. Hand B is pixel-identical to v007 and hand A is pixel-identical to v018.

## Review

At 4x and 5x, hand A shows a thumb and four fingers with a clean outline. Hand B shows a thumb and four fingers with a single clean outline, no ghost tip and no smudge, as in v007.

Vishnu has one head and four attached arms: two raised (chakra and conch) and two lower hands; Lakshmi has one head and two arms. Vishnu's two feet and Lakshmi's two feet are visible; toe counts are uncertain at this scale. No tusks or serpents. No lettering, signature, logo, watermark or border.

Image-model outputs for this picture: v003 and v007 (two). v014-v019 are pixel edits and do not count. Candidate v019 remains unapproved.
