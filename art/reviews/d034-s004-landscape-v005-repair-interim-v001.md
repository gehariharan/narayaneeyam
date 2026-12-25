# D034 S004 v005 hand and foot repair inspection (INTERIM)

- Status: INTERIM, needs-fix. Failed the independent check; not cleared. v002 stays the retained base.
- Independent check: FAIL: the foot's lower outline dissolves from the arch to the heel into a soft shadow, with a faint dark smudge under the arch, and the ankle area is a different tone from the foot. It confirms that the haze under the arch and heel and the brown ghost by the toes are gone. It counts four toes on this foot in v005, v002 and original-v001. That is the checker's reading. For v002 it conflicts with review-16 item 3 ("has five toes and a natural foot") and with the enlarged `candidate-v002.png`, which shows five toes with nails; the four-toe shape applies to original-v001, v004 and v005. Source: checker nara-recheck-book-2, 25 December 2026, `data/nara-recheck-book-2/report.md` in the external task folder, SHA-256 `a5579f85ff9b7084cdb075e7a76a20e5fee1ee651cfacbe36d1491d50a6075c1`.
- Reviewer: Claude Code, Firstmate repair task (producer). This is not an independent check.
- Exact source: `artifacts/d034/s004/landscape/candidate-v005.png` (canonical path; the file is in the external repair task folder, not in the repository)
- SHA-256: `2f8366b9ebd6a4e0e9a41568b0d5d2a29120c493c5b88c820d2e5e754fdfc7c7`
- Base: `v004` (retained base in the book stays v002)
- Dimensions: 1672×941
- Tool: PIL pixel clean-up inside soft masks; no image model, no ImageGen. Firstmate's written rule (`data/nara-fixes/review-13-plan-and-limit.md`, 24 December 2026, external task folder) says: "Plain pixel copying from the original or an earlier version does not count." It does not mention clean-up. This clean-up is authorised by `data/nara-fixes/review-14-cleanups.md`, item 3, in the same folder: "Your list of plain clean-ups is agreed", which names "34-4 haze".
- Method: (1) dark-outline repaint along the underside of the foot at x 98–138, y 888–915, where olive-tinted transition pixels sat between the skin and the floor; (2) the faint brown ghost left of the toes (x 36–52, y 893–910) replaced by the original-v001 floor pixels at the same place. A first try that blended original floor pixels over the whole underside was rejected (ridge ghosts); an outline repaint that reached the anklet outline was rejected (dotted anklet outline).
- Viewing: Enlarged 8× to 12× crops of the underside and of the toe edge, v004 beside v005. Native whole-image inspection by the producer is pending.
- Inspection time: not logged separately. The recorded 2026-12-24T23:49:45Z is set between the file's write time (23:49:15Z) and the commit (23:51:10Z).
- Changed area against v004: 430 pixels inside x 35–137, y 889–910; every pixel outside is identical.

## Provisional checks

- Hands and feet: uncertain. The foot is unchanged: four main toe shapes, the original's drawing. A small split shape near the third toe is clearly visible at 10×, as it is in original-v001. The v002 record counts five toes on this foot, which conflicts with the original drawing. The independent check's four-toe reading of v004 stands. No other hand or foot was recounted.
- Attachments and proportions: needs-fix. The contour is unchanged except for the underside line. The independent check found that the lower outline dissolves from the arch to the heel.
- Faces: uncertain. Not reviewed in this focused crop.
- Duplication and fusion: uncertain. The brown ghost left of the toes is gone at 12×. No new ghost was seen. The small split shape near the third toe remains.
- Text artifacts: uncertain. Not checked across the whole image.
- Scene and style continuity: needs-fix. The independent check found a faint dark smudge under the arch and an ankle area of a different tone from the foot. The olive-green streak under the arch is much weaker and now reads as dark outline, but a faint olive trace is still visible at 10× near x 112, y 899. The haze is reduced, not fully removed.

## Unresolved observations

- A small split shape near the third toe is clearly visible at 10×, as it is in original-v001. The v002 record counts five toes on this foot, which conflicts with the original drawing.
- A faint olive trace remains under the arch at 10×. The independent check reads the haze as gone.
- The lower outline dissolves from the arch to the heel, with a faint dark smudge under the arch, and the ankle area is a different tone from the foot (independent check).
