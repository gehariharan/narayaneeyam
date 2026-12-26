# Nara repair E version ledger

Superseded on 26 December 2026 by `nara-repair-e-v003.md`. In particular, D032 S003 v008 failed its independent hand check and its pixel-difference claims are withdrawn. The text below is kept as history.

This ledger records edits and rejected attempts from the repair E session.

## Candidate records

D030 S005 candidate v023 is a plain-pixel recolor from original v019, with zero image-model outputs. The bindi center is (415, 171) in the 1672 by 941 image. It changes 15 pixels, all within x=414..416, y=169..173; no other pixel differs from original v019.

D032 S003 candidate v008 is the final hands edit from candidate v005, using one ImageGen output. At 4x close view, both offering hands show separate fingers and clear thumbs. The rear-foot region x=760..900, y=730..870 is copied exactly from v005, with zero changed pixels. The whole-image diff from v005 is 11839 pixels within the hand edit mask, x=1113..1254, y=435..581.

## Rejected candidates

D032 S002 v004 and v005 used ImageGen outputs 2 and 3 of 4. Both retained pale nail-like marks. Pixel versions v006 and v007 were rejected because the nail cleanup left blurred skin patches. Total ImageGen outputs for this picture: 3 of 4.

D030 S004 v013 was a pixel-only nail removal attempt. Six-times inspection showed artifacts and nails remained. Total ImageGen outputs: 0.

D032 S003 v006 was the first hands and rear-foot composite. Its rear-foot edit was removed in v008. v007 restored the foot exactly but retained 54 stray changed pixels outside the hand crop, so v007 was rejected. The final v008 was rebuilt with a hand-only mask. Total ImageGen outputs: 1.

D034 S004 v008 was a pixel-only nail and halo cleanup attempt. Close inspection showed dark patches at the toe tips. Total ImageGen outputs: 0.

D034 S010 v005 and v006 were pixel-only nail cleanup attempts. v005 introduced black blend patches; v006 retained nail outlines. Total ImageGen outputs: 0.

D036 S010 v008 was a pixel-only nail cleanup attempt. Six-times inspection showed residual nail marks. Total ImageGen outputs: 0.

D032 S002, D030 S004, D034 S004, D034 S010 and D036 S010 remain not repaired.
