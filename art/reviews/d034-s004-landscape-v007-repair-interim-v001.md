# D034 S004 v007 foot clean-up inspection (INTERIM)

- Status: INTERIM, needs-fix. Not cleared; the book stays on v002. Not an independent check.
- Reviewer: Claude Code, Firstmate repair task (producer).
- Exact source: `artifacts/d034/s004/landscape/candidate-v007.png` (canonical path; the file is in the external repair task folder, not in the repository)
- SHA-256: `60ee780cfa295b141b9375eca56da2ca21ba836f1afe3f5f78d16a2b945cdccd`
- Base: `v002`
- Dimensions: 1672×941
- Tool: PIL pixel clean-up inside a soft mask; no image model, no ImageGen. Firstmate's written rule for counting (`data/nara-fixes/review-13-plan-and-limit.md`, 24 December 2026, external task folder) says: "Plain pixel copying from the original or an earlier version does not count." It does not mention clean-up. This clean-up was ordered by `data/nara-fixes/review-16-last-round.md`, item 3, 25 December 2026, in the same folder: "By plain pixel work, clean the carpet around the toe tips and draw a continuous dark brown outline there, as wide as the one along the heel."
- Method: From v002 (not v005, whose foot is the original's four-toe shape; v002 has five toes with nails). (1) The smeared brown-olive pixels around the toe tips (x 28–99, y 880–926) were replaced by carpet texture taken from the plain carpet at x 2–26; (2) the toe-tip skin was brought toward the foot's own orange (240,142,34) at 65 per cent strength, keeping the toe grooves; (3) a dark brown outline (62,24,8) about 3 px wide was drawn round the toe tips, tapering out at x 96 where the heel outline already exists. A draft `candidate-v006.png` made earlier from v005 was abandoned when firstmate changed the plan; it is not recorded or used. An earlier unsaved attempt took replacement carpet from lower in the picture and pulled in orange; rejected. The result does not match the aim: the carpet fill and new outline cut into the big toe and erased parts of the sole outline and the cushion outline (see below).
- Viewing: Enlarged 12× crops of the toe tips and 8× crops of the whole foot, v002 and v007 and the original side by side. The review round enlarged v002 and v007 side by side at 9× to 12× and found the faults below. Native whole-image inspection and independent checking are pending.
- Inspection time: not logged separately. The recorded 2026-12-25T01:34:30Z is set between the file's write time (01:32:43Z) and the commit (01:35:00Z).
- Changed area against v002: 2265 pixels inside x 28–99, y 879–926; every pixel outside is identical to v002.

## Provisional checks

- Hands and feet: needs-fix. The front of the big toe was cut off: its tip moved from about x 41 to x 47, and carpet and outline now cover toe skin (for example (46,898): (199,98,36) became (66,25,9)). Most of the big toe's nail is gone. Four toe grooves remain. Other hands and feet were not recounted; Kaikeyi's other foot is hidden under the sari and Dasharatha's hands and feet are identical to v002.
- Attachments and proportions: needs-fix. The foot's contour changed: the big toe is shorter than in v002. The sole outline is missing from about x 90 to x 99, where a carpet-coloured patch breaks the edge (for example (94,912): (38,9,3) became (118,46,26)).
- Faces: uncertain. Not reviewed in this focused crop.
- Duplication and fusion: needs-fix. The brown smear around the toe tips is mostly gone, but a dark shadow remnant remains below the toes.
- Text artifacts: uncertain. Not checked across the whole image.
- Scene and style continuity: needs-fix. Outside the foot, the dark lower outline of the cushion above it was erased and replaced by carpet (for example (58,882): (80,24,7) became (127,45,26)). The new outline is visibly jagged and is not continuous with the heel's. The toe-tip skin is slightly flatter than v002's.

## Unresolved observations

- The front of the big toe was cut off: its tip moved from about x 41 to x 47, and carpet and outline now cover toe skin (for example (46,898): (199,98,36) became (66,25,9)). Most of the big toe's nail is gone.
- The sole outline is missing from about x 90 to x 99, where a carpet-coloured patch breaks the edge (for example (94,912): (38,9,3) became (118,46,26)).
- Outside the foot, the dark lower outline of the cushion above it was erased and replaced by carpet (for example (58,882): (80,24,7) became (127,45,26)).
- The new outline is visibly jagged, and a dark shadow remnant remains below the toes.
- Review-16 item 3 says "If not clean, keep v002." v007 is not clean, so the book stays on v002.
