# Producer visual review: D055 S007 landscape v004, final-plan recheck

- Reviewer role: producer; not independent.
- Reviewed at: 2026-11-28T06:12:45Z
- Candidate: `artifacts/d055/s007/landscape/candidate-v004.png`
- SHA-256: `283f3391153da912d44735028dea03c2fd3b3e4eda32a845729aeb91b900bff4`
- Native dimensions: 1672x941 (16:9)
- Result: **needs-fix**; retained as the best available lead after the authorized fresh v006 generation was more orange.

## Inspection

I inspected the whole image at native resolution and compared it with `intake/D055/007.jpg`, the caption and canonical stanza's described gopas. The supplied picture shows women under trees, while the caption and Sanskrit describe gopas and boys moving toward Yamuna; the candidate correctly follows the text and shows no women or Krishna. It contains four visually distinct men/boys, two calves, a village, a pot with motion marks, unsettled birds and the river ahead. People and calves have distinct bodies and attached limbs; no duplicated or fused human figure is apparent. The raised open gopa hand shows a thumb and four fingers. Small feet are visible in side views, with toes partly obscured by the ground and overlapping legs; exact counts are not clear for each foot. No readable text, signature, watermark, beam or shaft was found.

The remaining defect is the orange-leaning exposed skin. I rechecked skin-only sample boxes on `artifacts/d055/s007/inspection-v004-recheck-v002/skin-sample-overlay.png` and measured them directly from the exact candidate:

| Figure / patch | Box | Median RGB | R-B |
|---|---|---|---:|
| gopa 1 cheek | 340,300 12x12 | (184,106,48) | 136 |
| gopa 1 arm | 150,470 15x15 | (160,78,30) | 130 |
| gopa 2 cheek | 598,318 12x12 | (183,104,47) | 136 |
| gopa 2 chest | 565,425 15x15 | (186,107,48) | 138 |
| gopa 3 cheek | 938,266 10x10 | (183,104,48) | 135 |
| gopa 3 chest | 860,330 20x15 | (182,104,47) | 135 |
| gopa 4 cheek | 1305,318 10x10 | (184,105,47) | 137 |
| gopa 4 chest | 1180,400 20x15 | (172,97,44) | 128 |

All unshaded samples are above the plan's R-B <120 warm-brown guide. The skin reads copper-orange beside the earth. Fresh full candidate v006 was also inspected under its own report and measured R-B 153–161 in four chest patches, so it is not a better lead. The selected v004 remains unapproved and needs-fix.

Enlarged evidence: `artifacts/d055/s007/inspection-v004-recheck-v002/raised-hand.png`, `feet-group.png`, `gopa1-face.png`, and `skin-sample-overlay.png`.

## Bound sources and contracts

- Mapped photo `intake/D055/007.jpg` — SHA-256 `bb629925fdd85918eb0670eb17f56ba105ee8264d152bf7223c5019290cdd7ed`
- Reference map `content/sources/d055/reference-map.json` — SHA-256 `1cfd3ec05360a35f81b06712321eef1502db1bcdd0fa6e449179712dbac11977`
- Final plan `art/plans/d055.json` — SHA-256 `33ab9ab8d9736a1344f38c50332223ea811ca89a2d77e0a1e5214b513f174e98`
- Series bible `art/bible/series.json` — SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- Gopas contract `art/bible/characters/gopas/character.json` — SHA-256 `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0`

This is producer-only evidence and does not grant art approval.
