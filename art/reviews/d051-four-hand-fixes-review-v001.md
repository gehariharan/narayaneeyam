# D051 four local pixel fixes — review v001

Recorded 2026-12-27 from the retouch log, independent checker report, and recount C. This is a records-only follow-up. It does not select art or grant approval.

## D051 S004 v020, from v019

- Candidate: `artifacts/d051/s004/landscape/candidate-v020.png`; SHA-256 `3eb020b8e0a1f1d98ca2e5c632cfdef2c8ef1b397c87f44a4666ca93a8a4738c`; 1672 × 941.
- Reviewer note: repair the python mouth lining and clean the lip scales in both reported places, upper and lower; the other open concern is the path tone edge.
- Producer: plain pixel retouch, no image-model output. Restored the mouth lining and removed the speckled residue on the upper lip only. Zero-threshold diff from v019: 2,863 changed pixels, confined to `(963,513)-(1549,649)`: mouth `(963-994,513-545)` and upper lip scales `(1470-1549,560-649)`. The lower lip was not touched.
- Independent check: PASS. Mouth colour/grain and scale outlines are continuous; no seam or tint at 8×. Only those two places changed. Two scale edges are slightly faint at 6×, not visible at 1×. On the lip, this check looked only at the upper place.
- Recount: five humans (Krishna and four boys), two calves, one python head. Visible front/back-view feet have five toes; side views show three with the remainder occluded, except boy 4's front foot, raised on the python's lip at `(1375-1410,650-690)`, which shows one toe tip with the rest hidden. The repaired mouth and upper lip do not change anatomy; on the lip, the recount also looked only at the upper place. Hands: raised boy hand has four visible digits, thumb hidden. Calves each have four legs. No lettering or border reported.
- Outcome: needs-fix. The mouth lining and the upper lip are fixed. The lower lip remains open: speckled brown and grey residue near `(1150-1240,795-830)` is unchanged from v019. A hand retouch of the lower lip follows separately.
- Open: lower-lip scale residue; path tone edge; composition departure with calves outside the mouth.
- Producer/check evidence: `/home/gehariharan/firstmate-nara/data/nara-vol4-pixel/report.md` (51-4 v020), `/home/gehariharan/firstmate-nara/data/nara-brahma-check/report.md` (step 68), and `/home/gehariharan/firstmate-nara/data/nara-vol4-recount-c/report.md` (message 019).

## D051 S007 v021, from v020

- Candidate: `artifacts/d051/s007/landscape/candidate-v021.png`; SHA-256 `285bd3781452248b4adbb3f028fec3eb657a1369397e2395a447e34b0abd03b8`; 1672 × 941.
- Reviewer note: restore the sage's robe strip.
- Producer: hand-painted local pixel retouch, no image-model output. Filled the flat strip and kept the adjacent dhoti edge. Zero-threshold diff from v020: 2,181 changed pixels, `(280,654)-(302,774)`.
- Independent check: PASS. Yellow strip is gone; the strip is now the brown-tan of the sage's robe and runs down into his leg and foot. No other picture area changed. The paint is slightly flatter than nearby robes and a thin stray stroke remains by the olive dhoti; neither is visible at 1×.
- Recount: fourteen humans (Krishna, four boys, three sages, Brahma with three visible faces/four represented heads and four arms, five cloud figures); two cows and one python. Sage still has one leg. All eight boys' feet were counted: front views show five toes; side views show two or three with the rest hidden. Krishna has five toes on each foot. Hands, sages, Brahma and cloud figures are unchanged. No lettering or border reported.
- Observed result for the owner (recount C): the robe colour is gone from this place, so the sage's leg runs bare to the bag with no robe hem. A short dark stroke remains at `(284-292,668-690)`, next to the green dhoti's edge.
- Open: Krishna's dhoti tone seam; forehead mark; plan departures for headband, rays and Krishna not alone. The robe-strip finding is closed by v021.
- Producer/check evidence: `/home/gehariharan/firstmate-nara/data/nara-vol4-pixel/report.md` (51-7 v021), `/home/gehariharan/firstmate-nara/data/nara-brahma-check/report.md` (step 68), and `/home/gehariharan/firstmate-nara/data/nara-vol4-recount-c/report.md` (message 019).

## D051 S008 v012, from v011

- Candidate: `artifacts/d051/s008/landscape/candidate-v012.png`; SHA-256 `4e44a3262db943a08f5943eedf0d4a1f9a64b39f6d2592ead267fc814708868f`; 1672 × 941.
- Reviewer note: even the orange patch on the red-dhoti boy's lower hand; preserve the rest of the image.
- Producer: plain pixel retouch, no image-model output. Evened the hand tone. Zero-threshold diff from v011: 1,401 changed pixels, `(1455,801)-(1513,864)`. Outlines, bangle and robe are untouched.
- Independent check: PASS with notes. The hand and wrist read as one even tone, with fingers and lines intact and no seam at 8×. The hand is R-B 143-144, just above the limit of about 140, against 131-133 on the forearm. A small light-orange spot by the bangle near `(1525,800)` is unchanged, outside the repaired area; neither is visible at 1×. No other area changed.
- Recount: fourteen figures (Krishna, Balarama, seven other boys, four cloud figures and Brahma); about 22 cattle/calves. The repaired hand shows four fingers, thumb hidden. Feet counted include Krishna, fair boy, green boy, red-dhoti boy, lying boy, orange-dhoti boy and pink-cloth boy. Front-view feet show five toes; the lying boy's side-view foot shows two tips with the rest hidden; pink-cloth boy's toes are hidden. No lettering or border reported.
- Outcome: needs-fix. The recount itself is CLEAN.
- Open: remaining hand/skin patches elsewhere, the residual hand tone and bangle spot noted above, dhoti smudges, partly covered feet, Balarama, Brahma's faces and Brahma's arms. The two-tone lower-hand patch is fixed; these other findings remain open.
- Producer/check evidence: `/home/gehariharan/firstmate-nara/data/nara-vol4-pixel/report.md` (51-8 v012), `/home/gehariharan/firstmate-nara/data/nara-brahma-check/report.md` (step 68), and `/home/gehariharan/firstmate-nara/data/nara-vol4-recount-c/report.md` (message 019).

## D051 S009 v010, from v009

- Candidate: `artifacts/d051/s009/landscape/candidate-v010.png`; SHA-256 `50117528b524164442dc65cc01bd23bc35fb1c288d229c54091bb9576ce22eb5`; 1672 × 941.
- Reviewer note: repair the green-dhoti boy's front foot to five toes. Recount C corrects its earlier v009 count: two dividing lines meant three toes, which was missed.
- Producer: plain pixel retouch, no image-model output. Replaced the two toe lines with four, preserving the foot outline. Zero-threshold diff from v009: 154 changed pixels, `(462,894)-(484,906)`.
- Independent check: PASS. The front foot now has four toe lines/five toes; line colour and shape match the picture. A tiny orange speck beside one line and thin/short new lines are only noted at 8×. No other area changed.
- Recount: eleven figures (Krishna, five boys, Brahma, Shiva and three other cloud figures). Green-dhoti boy's repaired front foot has five toes and his second foot has five; left boy five; Krishna five on each; right boy's front foot five. The red-cloth boy's two feet show three and two toe tips, and the right boy's tucked foot shows the sole and two tips (the earlier v009 inspection counted three; the foot was not changed); the rest is under cloth or shin. These three partly hidden feet remain borderline for owner review. The earlier v009 recount's missed front foot is recorded as a fault. No lettering or border reported.
- Open: partly hidden feet, Brahma's arms, Shiva plan departure, cow smudges. The green-boy three-toe fault is corrected by v010. Plan departures and borderline hidden toes remain open.
- Producer/check evidence: `/home/gehariharan/firstmate-nara/data/nara-vol4-pixel/report.md` (51-9 v010), `/home/gehariharan/firstmate-nara/data/nara-brahma-check/report.md` (step 68), and `/home/gehariharan/firstmate-nara/data/nara-vol4-recount-c/report.md` (message 019).

No candidate is selected for the book or site. The current open findings are carried in `visual-reviews.json`; all plan departures remain open for the owner.
