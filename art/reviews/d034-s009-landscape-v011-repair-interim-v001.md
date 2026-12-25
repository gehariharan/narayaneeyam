# D034 S009 v011 hand and foot repair inspection (INTERIM)

- Status: INTERIM, needs-fix. Failed the independent check; not cleared. v004 stays the retained base.
- Independent check: FAIL: the rear knee still shows the seam, a rounded grey patch with a visible edge cut into the yellow dhoti; both repainted legs have a coarse cross-hatch texture unlike the smooth skin of the feet and arms; the standing leg's outline is thin and almost missing on its left side. It confirms that the orange streak on the standing leg and the orange blur at the rear knee are gone and that the outlines are dark brown. Source: checker nara-recheck-book-2, 25 December 2026, `data/nara-recheck-book-2/report.md` in the external task folder, SHA-256 `a5579f85ff9b7084cdb075e7a76a20e5fee1ee651cfacbe36d1491d50a6075c1`.
- Reviewer: Claude Code, Firstmate repair task (producer). This is not an independent check.
- Exact source: `artifacts/d034/s009/landscape/candidate-v011.png` (canonical path; the file is in the external repair task folder, not in the repository)
- SHA-256: `d38b02ec12d0da23b5a0778f18b073e5cfc61b3e2a3acfa7f6512241535be447`
- Base: `v010` (retained base in the book stays v004)
- Dimensions: 1672×941
- Tool: PIL pixel copy from original-v002, with the copied outline and edge pixels recoloured; no image model, no ImageGen. Firstmate's written rule (`data/nara-fixes/review-13-plan-and-limit.md`, 24 December 2026, external task folder) says: "Plain pixel copying from the original or an earlier version does not count." It does not mention clean-up. This clean-up is authorised by `data/nara-fixes/review-14-cleanups.md`, item 3, in the same folder: "Your list of plain clean-ups is agreed", which names "34-9 outlines in dark brown and the knee seam".
- Method: the same two leg polygons as v010, rebuilt from the original: each orange pixel is mapped between the figure's dark brown outline colour (62,36,10) and the warm grey skin (127,110,78) by its original brightness, so that edge pixels become brown-to-grey instead of orange; some orange remains (see below). A 1.5 px dark ink line was added along the rear-knee join.
- Colour: Firstmate asked for both legs one even blue; v011 keeps them warm grey, while the original's lower legs are yellow-orange. Whether grey is acceptable is firstmate's call; pending. The target was the grey of the feet and the rest of his skin (127,110,78). The two legs are not one even grey: the standing calf measures about (122,103,70) and the rear calf about (110,92,62), visibly darker than the target (127,110,78). The rear calf was about (119,102,71) in v010, so v011 moved it further from the target.
- Viewing: Enlarged 8× crops of the standing leg and of the rear knee, original / v010 / v011 side by side, and a 6× crop of both legs, by the producer; 16× to 18× crops of both legs beside v010 in the review round, which found the faults below. Native whole-image inspection by the producer is pending.
- Inspection time: not logged separately. The recorded 2026-12-24T23:50:45Z is set between the file's write time (23:50:30Z) and the commit (23:51:10Z).
- Changed area against v010: 2105 pixels inside x 145–299, y 469–522; every pixel outside is identical (also identical to v004 outside that box).

## Provisional checks

- Hands and feet: uncertain. No hand or foot was edited or recounted. Both gold anklets are unchanged.
- Attachments and proportions: needs-fix. The underside of the rear calf has no distinct dark line for most of its length; the grey runs softly into the dark background. The rear knee has a dark ink line where the grey meets the dhoti. Whole-image attachments were not checked.
- Faces: uncertain. Not reviewed in this focused crop.
- Duplication and fusion: needs-fix. A thin orange-brown edge remains down the lower left side of the standing calf (for example x 267–268, y 505: (90,52,10) and (128,98,55)) and just above its anklet. An orange band remains between the hem line and the grey at the top of the front knee.
- Text artifacts: uncertain. Not checked across the whole image.
- Scene and style continuity: needs-fix. Firstmate asked for both legs one even blue; v011 keeps them warm grey, while the original's lower legs are yellow-orange. Whether grey is acceptable is firstmate's call; pending. The two legs are not one even grey: the standing calf measures about (122,103,70) and the rear calf about (110,92,62), visibly darker than the target (127,110,78). The rear calf was about (119,102,71) in v010, so v011 moved it further from the target. The upper edge of the rear calf shows light diagonal striping. The leg skin shows a slightly coarser grain than the feet. The rear-knee ink line is a drawn line, not the original's own line.

## Unresolved observations

- A thin orange-brown edge remains down the lower left side of the standing calf (for example x 267–268, y 505: (90,52,10) and (128,98,55)) and just above its anklet. An orange band remains between the hem line and the grey at the top of the front knee.
- The two legs are not one even grey: the standing calf measures about (122,103,70) and the rear calf about (110,92,62), visibly darker than the target (127,110,78). The rear calf was about (119,102,71) in v010, so v011 moved it further from the target.
- The underside of the rear calf has no distinct dark line for most of its length; the grey runs softly into the dark background.
- The upper edge of the rear calf shows light diagonal striping.
- Whether grey is acceptable instead of blue is firstmate's call.
- The rear-knee seam, the coarse cross-hatch skin and the standing leg's thin left outline failed the independent check.
