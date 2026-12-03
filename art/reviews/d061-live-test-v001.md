# D061 comparison live test — v001

Reviewer: Codex test-phase agent, 2026-12-03 UTC.
Tested commit: `6fc8c31f677f414ee449a785945e7ed04bb25b38`.

The initial `node review-site/scripts/build.mjs` invocation reproduced the earlier
setup failure: exit 1, `ENOENT intake/D001/001.jpg`. The isolated worktree lacked
ignored image inputs. No product code change was needed. Only missing build
inputs were copied from the captain-authorized worker path using
`cp -a --reflink=always --no-clobber`; all 1,835 recovered files were checked
against repository selection, feedback-image, or reference-map SHA-256 records.
No recovered asset was staged.

All ten exact D061 selected PNGs were opened individually with `view_image`,
at their native 1672 × 941 dimensions. Native pixel close views covered S002's
background priests, S005's doorway figures, S007's shoulder attachment,
S008's clasped hands, and S009's distant husbands. Observations, exact source
paths, full candidate and reference hashes, and inspection limits are recorded in:

`/home/gehariharan/.no-mistakes/evidence/01M8WYA6RE3BN6P5A06ZDVZBAV/d061-live/native-inspection.json`

The planned scenes are present: forest journey; hungry boys directed to priests;
ignored messengers at the fire; disappointed return; request to the households;
women bringing food; Krishna's arm over his friend's shoulder; restrained wife's
inward meditation; blessing and return instruction; elders' praise. The figures
remain distinct, with connected visible limbs, varied faces, matte mural rendering,
and no observed readable text, signature, logo, or watermark in the candidates.
Cloth-covered limbs, distant fingers and overlapping prayer/gripping hands cannot
all be independently counted; the evidence records these visibility limits.

This is publication smoke-test evidence, not a replacement clearance review.
Existing captain-accepted skin/forehead residuals on S001, S003, S005, S006 and
S008 remain accepted and disclosed. This report neither clears those findings
nor grants art approval; existing exact-checksum independent reviews remain
unchanged.

After recovery, the same focused builder exited 0: 74 painted chapters, 763
painted rows, 26 awaiting chapters and 1,838 review derivatives. Its built-in
selection, bundle and awaiting-chapter consumers completed successfully. The
resulting dataset revision is `1080fbeba205f09e`.

The real generated `d061.html` was served locally and opened in Chrome at
1440 × 1100. All ten stanza rows loaded their painting and reference image
(20/20 decoded images); all ten painting zoom dialogs opened and closed, each
loading the 1672 × 941 derivative. There was no horizontal overflow. Opening
Studio details exposed the unapproved chapter notice and the five accepted
residual disclosures. Top, final-row, full-page and S007 zoom screenshots were
captured; the top, final-row and zoom captures were visually inspected.

The evidence directory contains `manifest.json`, `native-inspection.json`,
`browser-rows.log`, `browser-zoom.log`, `build.log`, screenshots and close views,
a complete local `bundle/` snapshot, and the twenty exact D061 `originals/`.
The manifest binds this tested commit, dataset revision, screenshot/log hashes,
and all twenty original-to-WebP provenance/hash pairs. The selected test-3
scenario now passes; this does not claim a full-suite or final-art-clearance pass.
No linter, formatter, deployment, PR or CI phase was run.

Recovered worktree inputs, temporary inspection scripts/crops and local build
outputs were removed after preserving evidence. Existing dependency preparation
and the earlier test assertion fix were retained.
