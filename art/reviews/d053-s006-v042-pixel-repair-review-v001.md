# D053 S006 v042 pixel repair review

- Reviewer: Claude (visual inspection of enlarged crops)
- Inspected at: 2026-12-25T01:30:50Z
- Repair base: `artifacts/d053/s006/landscape/candidate-v041.png`, SHA-256 `985b72bd59f09e82f39bb666c70d0d6a7486d170ab62d0aab1886d7b87db21cc`, 1672x941.
- Result: `artifacts/d053/s006/landscape/candidate-v042.png`, SHA-256 `c9ab72ae000ca63fdb30f7af3d44ca588b1bf834c9e0c5d23381f74adb9c7808`, 1672x941.
- Method: plain pixel work, no image model. The far-right lower jackal of v041 (upside down, no visible tail, three paws) was removed and its place filled with sky built from the same picture's clean sky (smooth base plus 32 px texture patches, Hann-blended). A copy of the complete top-right running jackal was cut out, mirrored left to right, scaled to 0.70 and turned 160 degrees so it tumbles head-down, and placed there.
- Measured difference against v041: 18,079 pixels, all inside x 1260-1441, y 207-368.

## Review

At 6x the new jackal has one head with an open frightened mouth and one eye, one attached tail, and four legs each ending in a paw: two upper legs and two lower legs. It does not touch the other jackals. The sky around it carries the paper grain and the faint scroll pattern. The first version of this report said that it was clear of the palm leaves and did not read as a twin of the running jackal; the independent check found otherwise on both. A thin pale rim from the cut-out is visible around its outline at 6x.

Jackals in v042 (5): top-left, complete; top-right running, complete; far-right lower (new), complete; middle-left upside down and lower-left on its back are unchanged from v041, and their leg counts stay open (see Firstmate's recount in the v041 report). Krishna and Balarama each have one head and two attached arms; their raised hands were not changed. No tusks or serpents. No lettering, signature or border.

Plan change pending: firstmate decided to change sloka 6 in d053.json to more, frightened jackals (five). It is held because the site still selects v005 (two jackals), whose pass is bound to the current plan hash 1876e552..., also pinned in art/batches/d053-comparison-v015.json:274 and in the D053 S003 and S010 accepted exceptions (review-site/image-review.mjs:80, :89). The plan moves together with the selection of a passing new sloka 6 picture. Five jackals is that pending plan change; the bound plan d053.json still says two.

Recorded image-model outputs for this picture: six (v006, v008, v020, v021, v022 and v023). Six is over the four-try limit; a separate four-try allowance for small crop repairs is recorded in d053-contract-followup-review-v001.md, and v020-v023 used it. v007 and v009-v015 have no generation entries in the retained logs, and v024-v038 have no review record, so the true total may be higher. v039-v042 are pixel edits and do not count. Candidate v042 is needs-fix and unapproved. v042 is rejected: one independent checker failed it because the new jackal is a twin of the running one, its muzzle touches a palm frond, and a pale cut rim shows around it (`/home/gehariharan/firstmate-nara/data/nara-recheck-book-2/report.md`, batch 3). Firstmate's final choice is v041, and work on this picture stops (`data/nara-fixes/review-18-last-decisions.md`, 2026-12-25 02:02Z). v008 was Firstmate's earlier accepted candidate; the review site still selects v005, and nothing is replaced until the owner decides.
