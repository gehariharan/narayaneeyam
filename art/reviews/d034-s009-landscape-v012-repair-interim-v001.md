# D034 S009 v012 leg skin clean-up inspection (INTERIM)

- Status: INTERIM, needs-fix. Not cleared; v011 is the fallback, although it failed the independent check. This is not an independent check.
- Reviewer: Claude Code, Firstmate repair task (producer).
- Exact source: `artifacts/d034/s009/landscape/candidate-v012.png` (canonical path; the file is in the external repair task folder, not in the repository)
- SHA-256: `1dbf6fd46e0d664a26eb45726610dec661b9bd6ccb516fe29798946ce1c8f8df`
- Base: `v011`
- Dimensions: 1672×941
- Tool: PIL pixel clean-up inside the soft leg mask; no image model, no ImageGen. Firstmate's written rule for counting (`data/nara-fixes/review-13-plan-and-limit.md`, 24 December 2026, external task folder) says: "Plain pixel copying from the original or an earlier version does not count." It does not mention clean-up. This clean-up was ordered by `data/nara-fixes/review-16-last-round.md`, item 4, 25 December 2026, in the same folder: "Replace the scratchy skin on both lower legs with smooth skin taken from his own arm or foot, keep the dark outlines, and at the rear knee let the leg go under the dhoti with one dark fold line, no rounded end."
- Method: From v011, whose leg shapes are kept. Inside the leg-skin mask only (grey pixels of the area v011 repainted, x 146–300, y 469–524): the coarse cross-hatch skin was replaced by one smooth skin colour (127,110,76), the median of his own arm, hand and foot, plus gentle low-pass shading from the old leg and a fine grain (about 3 levels); then a dark brown outline (48,26,8) 2–3 px wide was redrawn along every skin edge that faces the background (this restores the standing leg's left outline), with the inner edge darkened a little. The edge drawing also put a dark bar just above the standing leg's anklet. At the rear knee the 1.5 px line from v011 was kept and darkened, but the rounded end was not removed (see below).
- Viewing: Enlarged 6× crops of both legs, 20× of the rear knee and 14× of the standing calf, v011 and v012 side by side. The review round compared the exact v011 and v012 files, enlarged and by pixel, and found the faults below. Native whole-image inspection and independent checking are pending.
- Inspection time: not logged separately. The recorded 2026-12-25T01:34:30Z is set between the file's write time (01:33:51Z) and the commit (01:35:00Z).
- Changed area against v011: 2343 pixels inside x 146–300, y 469–524; every pixel outside is identical to v011 (and to v004 outside the v011 repaint).

## Provisional checks

- Hands and feet: uncertain. No hand or foot was edited or recounted; Rama's two feet and Sita's and the sage's hands and feet are identical to v011. The new dark bar above the standing anklet is recorded under scene and style.
- Attachments and proportions: needs-fix. The rear leg still ends in a rounded grey lobe over the yellow dhoti, not under it at one dark fold line as ordered, and a new dark notch sits below the lobe near x 181, y 502.
- Faces: uncertain. Not reviewed in this focused crop.
- Duplication and fusion: needs-fix. The orange band at the top of the front knee is unchanged from v011 (for example (288,470) is (231,134,12) and (292,470) is (217,133,27) in both).
- Text artifacts: uncertain. Not checked across the whole image.
- Scene and style continuity: needs-fix. A new dark bar was drawn across the standing leg just above the anklet (for example (275,520): (133,101,57) became (55,32,12)). The redrawn outlines are visibly jagged and thicker than v011's, 3 px at the heaviest under the rear calf. The leg skin is now smooth; the rear calf measures about (123,106,72) and the standing calf about (130,113,79), against the target (127,110,76). Both legs are still grey, not the blue firstmate first asked for; whether grey is acceptable is firstmate's call.

## Unresolved observations

- The rear leg still ends in a rounded grey lobe over the yellow dhoti, not under it at one dark fold line as ordered, and a new dark notch sits below the lobe near x 181, y 502.
- The orange band at the top of the front knee is unchanged from v011 (for example (288,470) is (231,134,12) and (292,470) is (217,133,27) in both).
- A new dark bar was drawn across the standing leg just above the anklet (for example (275,520): (133,101,57) became (55,32,12)).
- The redrawn outlines are visibly jagged and thicker than v011's, 3 px at the heaviest under the rear calf.
- The leg skin is now smooth; the rear calf measures about (123,106,72) and the standing calf about (130,113,79), against the target (127,110,76). Both legs are still grey, not the blue firstmate first asked for; whether grey is acceptable is firstmate's call.
- Review-16 item 4 says "If not clean, use v011, which is still better than v004." v012 is not clean, so v011 is the fallback. v011 failed the independent check (second re-check, `data/nara-recheck-book-2/report.md`), but firstmate still names it as the fallback over v004. The book base stays v004; nothing is replaced in the book until the owner has seen before and after.
