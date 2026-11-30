# D002 post-review localized repair producer inspection v003

- Reviewer: Codex producer inspection
- Inspected at UTC: 2026-11-30T19:12:45Z
- Method: individually viewed both full native PNGs and enlarged exact detail crops; skin patch medians are 20×20 native PNG pixels.
- Final batch: `art/batches/d002-comparison-v009.json`
- Plan SHA-256: `707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2`
- These candidates remain unapproved; the other eight selections remain unchanged from Review D.

## S002 — v008

- File: `artifacts/d002/s002/landscape/candidate-v008.png`
- SHA-256: `a60dbfa8de80744f5f7b77d36362ef332294b94870d4b022d7ae33b5c63ae222`; 1672×941.
- Metrics: mean luminance 96.1; median 91; HSV saturation 79.8%; high-key share 0%.
- Repaired finding: enlarged crop `artifacts/d002/s002/landscape/audit-foot-count-v008.png` shows five distinct toe marks on Krishna's screen-right foot; the screen-left foot also shows five. Both feet are fully visible.
- Other content: Four arms, conch, discus, mace, lotus, devotee and temple setting remain. The deity's attribute-holding fingers are partly occluded by the emblems; no extra or malformed finger is visible in the crop. The face and U-shaped namam remain coherent; no text or watermark is present.
- Skin sample: worshipper shoulder patch at (630,720), median RGB (201,104,32), R−B 169; this remains orange-reading under the standing skin rule. This is a skin-only residual after a localized repair, not a reason for further changes in this attempt.
- Producer verdict: repaired toe defect appears corrected; exact-checksum independent re-review requested. Candidate remains unapproved.

## S003 — v008

- File: `artifacts/d002/s003/landscape/candidate-v008.png`
- SHA-256: `cb7a7461e0423c771d2c27050c831f844f5c19c2dab71bb6128b22eee35804aa`; 1672×941.
- Metrics: mean luminance 101.9; median 98; HSV saturation 70.1%; high-key share 0%.
- Repaired finding: enlarged crop `artifacts/d002/s003/landscape/audit-upper-right-v008.png` shows the upper-right celestial figure with joined hands and no flute or other instrument. The figure remains in the upper-right realm.
- Other content: The central two-armed Guruvayurappan, three realms, other celestial and earthly figures, architecture and palette remain. Enlarged central crop shows five fingers on each open hand and five toes on each visible foot. Tiny peripheral digits are too small for reliable counts. The upper-left veena player is unchanged; that instrument is not the reported flute. No readable text or watermark is visible.
- Producer verdict: reported flute appears removed; exact-checksum independent re-review requested. Candidate remains unapproved.

## Comparison context

The edits preserve the original D002 tonal target: S002 v008 mean luminance is 96.1 versus 89.9 for original v001 and 114.7 for live v006; S003 v008 is 101.9 versus 101.2 original and 115.6 live. High-key share is 0% for both repaired candidates. Measurements use the same 512px Sharp resize, Rec.709 luminance, HSV saturation and Y≥220 high-key method recorded with batch v009.

## Unapproved status

No live selection or approval manifest changed. Review D passed the other eight exact selections. Only S002 v008 and S003 v008 are included in the next independent review request.
