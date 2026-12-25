# D028 S007 follow-up review and local repair

- Reviewer: Codex (visual inspection)
- Inspected at: 2026-12-24T23:02:00Z
- Repair base: `artifacts/d028/s007/landscape/v002/candidate-v011.png`, SHA-256 `def2718b455e91a5f4ab443875c054b5c040815439d99fd600e00d5d8d6d7a9c`
- Last local repair in this report: `artifacts/d028/s007/landscape/v002/candidate-v018.png`, SHA-256 `086c49c2cd6b3d78270ad980a9c2d558000ced383a24ffe246f6133921c12035`, 1672x941.
- Method: small sea-color patch for the reported ghost fingertip near `(905,560)`, with a soft circular mask. Difference bbox `(900,555)-(911,566)`, 106 changed pixels, zero changed pixels outside the feather bounds. No image model was used for v014-v018.

## Review

Vishnu and Lakshmi are each visible with one head. Vishnu has four attached arms and four hands; Lakshmi has two attached arms and two hands. The repaired target is the tiny pale ghost tip on Vishnu's lower hand; the v018 patch did not repair it cleanly. The later v019 inspection (`d028-s007-v019-pixel-repair-review-v001.md`) found a ghost fifth fingertip, a doubled outline and a smudge on this hand in v018. v018 changed only 106 pixels inside (900,555)-(911,566) of v011, so the doubled outline and smudge across the hand are inherited from v011, not made by that patch. The same defects are carried into v014-v017, which belong to the same patch series and were not recounted separately. Other finger tips are too small or overlapped to count conclusively. Legs are visible: Vishnu has two and Lakshmi has two feet; toe counts are uncertain at this image scale. No tusks or serpents appear. The garland scene, clothing, colors and framing remain unchanged outside the 12x12 patch area. No lettering, signature, logo, watermark or border is visible.

Recorded image-model outputs for this picture: v003 and v007. v004 is missing, and v005, v006 and v008-v013 have no review record, so the true total cannot be established and the four-try limit cannot be checked. Pixel-only v014-v018 do not count. v014-v017 show conspicuous dark/square blend artifacts and are needs-fix. v018 shows no square patch edge but is also needs-fix for the hand defects above. v019 is a rejected try because the hand copied from v007 has six digits. No clean local result exists yet; the planned next step is v020 = v018 with hand B copied from original v002 through a soft mask, a later pixel job that is not part of this change. All these candidates remain unapproved.
