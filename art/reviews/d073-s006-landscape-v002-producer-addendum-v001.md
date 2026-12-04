# Producer review addendum: D073 S006 landscape v002

- Reviewer: producer
- Reviewed at: 2026-12-03T16:38:45-08:00
- Candidate: `artifacts/d073/s006/landscape/candidate-v002.png`
- SHA-256: `987b56260bbe3417306c0892633c619e07df6c7c8ce600a875dedfe549713639`
- Result: **needs-fix**; this supersedes the earlier producer pass for v002 after a missed skin-tone check.
- Focused crop: `artifacts/d073/reviews/crops/s006-v002-gopa-carts-face-detail-3x.png` — SHA-256 `3fe69956919d591effd08f560a057a52be78a26631e090f6a459763c59138c3c`
- Final plan `art/plans/d073.json` — SHA-256 `e24dbdb9b33b8edf07ed6486802896919a11d03ba1e3a0e49126f66260b76916`

Skin-only 11×11 medians on the three visible Gopa faces are RGB (181,96,33), (201,109,40), and (169,91,13), R-B 148, 161 and 156. These orange/copper values exceed the 145 ceiling. Version v003 localized the same skin issue but still measured R-B 140, 148 and 148. It was followed by one fresh generation, v004, which is the current selected candidate and has a separate producer report.

This addendum records a correction to the prior producer finding; it does not confer art approval.
