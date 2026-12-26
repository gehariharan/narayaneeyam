# Nara repair E corrected record

26 December 2026. This report corrects and supersedes `nara-repair-e-v001.md` and `nara-repair-e-v002.md`, which are kept as history. It is a correction of the written record only: the image files were not available when it was written, so no picture was reopened, re-hashed or measured again.

All producer inspections below were focused crops of the repaired spot. Faces, text, the wider scene and other hands and feet were not reviewed unless a line says so. No version was approved, selected or added to the book.

## Orders and dates

| Pictures | Authority |
| --- | --- |
| 30-5 bindi; 32-2 and 30-4 feet | Owner's picture-board notes, relayed in the original repair E order |
| 32-3 hands | Firstmate message 175, 26 December 2026 |
| 34-10 nails, 36-10 nails, 32-3 rear-foot nails | Firstmate message 176, 26 December 2026 |
| 34-4 nails and halo | Firstmate message 177, 26 December 2026 |
| 32-3 lower hand, to four fingers and a thumb | Firstmate message 181, 26 December 2026 |

Firstmate decision, 26 December 2026: the remaining tries for 32-2 and 30-4 are deliberately unused, because nail-only pixel retouch was reassigned to another worker. 32-2 used 3 of 4 ImageGen outputs; 30-4 used none. Both pictures remain not repaired in this record.

## 30-5 Aditi bindi: v023, independent check pending

- Plain pixel recolour of original-v019; no image model.
- The measured centre of the old bindi is (415, 171) in the 1672x941 image. The owner's note gave about (417, 171), an estimate 2 pixels further right. The recolour follows the measured mark, not the estimate.
- 15 pixels changed, all within x=414..416, y=169..173, which is centred on (415, 171). The producer's full-image comparison with original-v019 found no other change.
- The colour asked for is the maroon of v022, recorded as RGB (70,12,13) in `d030-fix-review-v001.md`. The producer did not record the RGB value of v023, so the colour match is not shown by this record. The independent check must measure it.

## 32-3 Satyavrata hands: v008 needs fix

- The independent check found that the lower hand has three fingers and a thumb: one finger is missing. This replaces the earlier producer statement that both hands were clear.
- Firstmate message 181 authorizes correcting the lower hand to four fingers and a thumb. That correction is not part of this record.
- v007 and v008 are recorded with the same SHA-256, `1bf14a55c6bab364d8ed00965fdc4e788c8e3d9f5e1ae614da7fe65f04648116`. Identical files cannot differ in stray pixels, so either one hash is wrong or v008 is a copy of v007. This is unresolved. Both files must be hashed again.
- Until then, the earlier v008 claims are withdrawn: the hand-only mask, the 11839-pixel difference confined to the hands, and the unchanged rear foot.
- The rear-foot nails were not repaired. The only rear-foot edit was in v006, which was rejected.
- ImageGen outputs used: 1.

## Rejected versions

| Picture | Version | Producer finding in the focused crop |
| --- | --- | --- |
| 32-2 | v004, v005 | ImageGen outputs 2 and 3 of 4. Pale nail-like marks remained on the feet. |
| 32-2 | v006, v007 | Pixel nail cleanup left blurred skin patches. |
| 30-4 | v013 | Pixel nail cleanup left artifacts, and nails remained at six times enlargement. |
| 32-3 | v006 | The hand and foot composite contained unintended rear-foot changes. |
| 32-3 | v007 | 54 stray changed pixels remained outside the hand crop. Its hash conflict with v008 is described above. |
| 34-4 | v008 | Pixel cleanup left dark patches at the toe tips, and the halo cleanup was incomplete. |
| 34-10 | v005 | Pixel nail cleanup introduced black blend patches. |
| 34-10 | v006 | Nail outlines remained. |
| 36-10 | v008 | Nail marks remained at six times enlargement. |

32-2, 30-4, 32-3, 34-4, 34-10 and 36-10 remain not repaired. Rejected files are retained and must not be selected.
