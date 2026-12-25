# D034 S009 v012 leg skin clean-up inspection (INTERIM)

- Status: INTERIM. Candidate kept for independent review; not cleared. Not an independent check.
- Reviewer: Claude Code, Firstmate repair task (producer).
- Exact source: `artifacts/d034/s009/landscape/candidate-v012.png` (canonical path; the file is in the external repair task folder, not in the repository)
- SHA-256: `1dbf6fd46e0d664a26eb45726610dec661b9bd6ccb516fe29798946ce1c8f8df`
- Base: `v011`
- Dimensions: 1672×941
- Tool: PIL pixel clean-up inside the soft leg mask; no image model, no ImageGen. Firstmate's written rules (`data/nara-fixes/review-13-plan-and-limit.md`, 24 December 2026, and `data/nara-fixes/review-16-last-round.md`, 25 December 2026, external task folder) say plain pixel copying does not count as an image-model try; the clean-up is the one ordered in `review-16-last-round.md`.
- Method: From v011, whose leg shapes are kept. Inside the leg-skin mask only (grey pixels of the area v011 repainted, x 146–300, y 469–524): the coarse cross-hatch skin was replaced by one smooth skin colour (127,110,76), the median of his own arm, hand and foot, plus gentle low-pass shading from the old leg and a fine grain (about 3 levels); then a dark brown outline (48,26,8) 2–3 px wide was redrawn along every skin edge that faces the background (this restores the standing leg's left outline), with the inner edge darkened a little; edges next to the dhoti and anklets were left as they were. At the rear knee the grey ends in the dark diagonal line against the dhoti hem, which is the one fold line (the 1.5 px line from v011 is kept and strengthened by the new edge darkening); the knee is not rounded.
- Viewing: Enlarged 6× crops of both legs, 20× of the rear knee and 14× of the standing calf, v011 and v012 side by side. Native whole-image inspection and independent checking are pending.
- Inspection time: not logged separately; the recorded 2026-12-25T01:38:00Z is the time of the final crops.
- Changed area against v011: 2343 pixels inside x 146–300, y 469–524; every pixel outside is identical to v011 (and to v004 outside the v011 repaint).

## Provisional checks

- Hands and feet: uncertain. No hand or foot was edited. Both gold anklets are unchanged; Rama's two feet, Sita's and the sage's hands and feet are identical to v011.
- Attachments and proportions: uncertain. Leg shapes are v011's; the rear leg ends under the dhoti hem at a dark diagonal fold line.
- Faces: uncertain. Not reviewed in this focused crop.
- Duplication and fusion: uncertain. No ghost or seam seen at 20×. The earlier orange edges on the standing calf and the orange band at the top of the front knee are gone from the grey region, but a few orange-brown edge pixels may remain where the leg meets the dhoti hem.
- Text artifacts: uncertain. Not checked across the whole image.
- Scene and style continuity: uncertain. Legs are now smooth skin; the rear calf measures about (123,106,72) and the standing calf about (130,113,79), against the target (127,110,76). Both are still grey, not the blue firstmate first asked for; keeping grey is firstmate's call (his arm and foot skin are the same grey). The lower edge of the rear calf has a thick dark line, 3 px at its heaviest.

## Unresolved observations

- Legs are now smooth skin; the rear calf measures about (123,106,72) and the standing calf about (130,113,79), against the target (127,110,76). Both are still grey, not the blue firstmate first asked for; keeping grey is firstmate's call (his arm and foot skin are the same grey). The lower edge of the rear calf has a thick dark line, 3 px at its heaviest.
- Independent checkers to decide whether the result is clean.
