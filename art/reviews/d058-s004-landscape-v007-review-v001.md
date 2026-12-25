# D058 S004 v007 visual inspection (INTERIM)

- Source: `artifacts/d058/s004/landscape/candidate-v007.png`
- SHA-256: `f45eb2aa7fc315412ef94936a520d3701e80f40a254bfbaaafc1eb36e2ee6d63`
- Dimensions: 1672 × 941
- Reviewer: Claude Code, Firstmate repair task (producer). Interim; not an independent check; owner review remains open.
- Tool: PIL pixel clean-up inside soft masks; no image model, no ImageGen. Firstmate's rule in `data/nara-fixes/review-13-plan-and-limit.md` (24 December 2026, external task folder) is that plain pixel copying does not count as an image-model try; this clean-up was ordered by firstmate's steering message of 25 December 2026 (data/nara-fixes/review-17-finals.md).
- Edit: (1) The rectangular smoke patch and its orange flame wedge at about x 559-596, y 135-170 were replaced: the wedge was covered with smoke taken 17 px to the left, the tone of an irregular soft-edged area (about x 544-614, y 122-182) was matched to the smoke around it, the remaining rectangle edge was softened with smoke taken 32 px to the right, and a small orange speck at about x 552-558, y 128-137 was covered with smoke from 16 px to the right. (2) The forearm joint at about x 787-813, y 292-412 was blended: the tone step across x 800 was spread over 26 px (x 787-813) row by row, with dark outlines left alone, so the outline runs as one line. Mouth and stream were not touched.
- Base: `v006`
- Pixel boundary: 4,590 changed pixels in two areas only: x 546-617, y 117-186 (2,439 pixels) and x 787-813, y 292-412 (2,151 pixels). Every other pixel is identical to v006.
- Viewing: Enlarged 4× to 12× crops of the smoke area and the forearm joint, v006 and v007 side by side. Whole-image native inspection and independent checking are pending.
- Inspection time: not logged separately; the recorded 2026-12-25T02:09:30Z is set after the file's write time and before the commit.
- Outcome: needs-fix.

## Counts

No hand or foot was edited in v007 and no new count was made; the two earlier v006 counts are stated here side by side and neither is treated as cleared. Second re-check for v006 (`data/nara-recheck-book-2/report.md`, section B2, external task folder): Krishna 2 arms, near hand thumb and four fingers, far hand open with small digits, feet five toes; four gopas: one with both hands on his head, one praying, one kneeling praying, one hugging a calf with one arm visible; three cows or calves with four legs where visible. It gives no toe count for the gopas and says their hands were not compared digit by digit. Committed v006 review (`art/reviews/d058-s004-landscape-v006-review-v001.md`): Krishna has 2 visible feet; the front kneeling gopa has 1 visible foot with four clear toes and an uncertain fifth; other gopa feet are occluded; joined hands obscure some finger boundaries. The gopa toe and joined-finger counts stay open and uncertain.

## Marks that remain

Small marks that remain from this round: (a) at 12× a faint vertical tone line may still be seen in the hair just above the forearm at about x 799-800, y 295-330; (b) the new smoke patch is slightly softer than the scale texture around it.

Unresolved findings carried forward from the base review, each with its original severity:

- `d058-s004-v007-top-edge-seam` (medium, needs-fix): Carried forward from v006; outside the areas edited in v007. A hard horizontal seam runs along the top edge of the v005 edit box, at about x 711-750, y 120: the smoke tone jumps and the outlines of both flame tongues step sideways. v004 is continuous there. The seam is in v005, v006 and v007.
- `d058-s004-v007-bark-step` (low, needs-fix): Carried forward from v006; outside the areas edited in v007. On the right edge of the v005 edit box, the tree bark also steps at about x 800, y 181-202, above the area v006 retouched. v004 is continuous there. The step is in v005, v006 and v007.
- `d058-s004-v007-front-gopa-toes-uncertain` (low, uncertain): Carried forward from v006; outside the areas edited in v007. The front kneeling gopa has one visible foot with four clear toes; a fifth toe is obscured or cannot be confirmed. Other gopa feet are occluded.
- `d058-s004-v007-joined-fingers-uncertain` (low, uncertain): Carried forward from v006; outside the areas edited in v007. Several gopa hands are joined or overlapped, preventing reliable individual finger counts.
- `d058-s004-v007-plan-conflict-fire` (medium, open): Carried forward from v006; outside the areas edited in v007. Bound plan asks for fire beyond a clear safe gap and for Krishna to face the gopas and cows with calm reassurance. In v006 and v007 flames still surround the group with no clear safe gap, and Krishna's face is turned away from them toward the fire. The fire-drinking action is not stated in the plan scene or the stanza commentary, which says they took shelter in Him; it follows the mapped reference photo and the condition set by Firstmate review.
- `d058-s004-v007-skin-tone` (medium, open): Carried forward from v006; outside the areas edited in v007. First recorded against v004. Point samples of gopa skin read R-B 172, 167 and 146. The first two exceed the plan's accepted limit of about 145; 146 is at the limit, not a clear breach.
- `d058-s004-v007-foot-patch` (low, uncertain): Carried forward from v006; outside the areas edited in v007. First recorded against v004. A small skin-coloured patch behind the front kneeling gopa's foot, between maroon cloth and calf at x 1155-1182, y 778-797, is unidentified. The maroon shape at x 1140-1182, y 785-823 reads as cloth, not a confirmed second foot.

## Final

Final for 58-4, by the producer's judgment under firstmate's rule (never v004): v007, the cleaner of v005 and v007. v005 keeps the ghost feather and the arm seam; v007 has neither. The top-edge seam and the bark step are in both. An independent check is still pending and nothing is replaced in the book until the owner has seen before and after.
