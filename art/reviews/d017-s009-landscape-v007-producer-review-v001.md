# D017 S009 producer visual review — v007

- Reviewer: D017 producer (same worker as generation)
- Inspected at: 2026-11-29T09:30:08Z
- Outcome: **pass**
- Candidate: `artifacts/d017/s009/landscape/candidate-v007.png`
- Candidate SHA-256: `d867a73f66b25d7b770905c499bbe6226b74fe16be4a94d3b4ed5c49dfef8176`
- Dimensions: 1672x941 px; PNG
- Reference: `intake/D017/009.jpg` SHA-256 `7a47f97280bcbc0fe5b4d88fb3ed922736206b63877c40b45d30f7cd2c587f08`
- Plan SHA-256: `923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807`
- Method: opened the candidate individually at native resolution and inspected focused face, hands and feet crops; compared the caption-mapped reference and exact scene contracts. Skin-only medians were calculated from nine 20x20 patches using ImageMagick pixel output and Python's standard-library median calculation.
- Focused detail: `artifacts/d017/s009/landscape/review-crops-v004/`.

## Contracts checked

- `art/bible/series.json` SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- `art/plans/d017.json` SHA-256 `923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807`
- `art/bible/characters/d017/scene-contracts.json` SHA-256 `2a1d08e83cb97b2ab3c890a99ea075888ddeb8caa282db62b8bb273c76bbd878`

## Findings

The peaceful city-gate welcome follows canonical S009. The mapped reference 009.jpg depicts a mounted warrior; that disclosed caption/source mismatch is not copied, and this candidate contains no warrior or horse. Dhruva, Uttanapada and Suniti appear once with clear faces and connected bodies. Their clothing fits the contracts. Dhruva's joined hands and Uttanapada's two open welcoming hands show no malformed digits; the enlarged visible feet have five toes on forward feet and naturally occluded profile toes. The distant retreating king reads as the secondary retirement cue, not a duplicate foreground king. No readable text, signature, logo or watermark is visible.

Skin-only patch median RGB and R−B values, sampled at the same named-character regions used in independent review C: Dhruva face (660,320) (174,107,54), R−B 120; arm (640,410) (175,104,51), R−B 124; leg (628,825) (177,106,51), R−B 126. Uttanapada face (1042,280) (179,108,54), R−B 125; forearm (1035,485) (177,105,51), R−B 126; second arm (1070,520) (178,104,50), R−B 128. Suniti face (385,235) (177,105,52), R−B 125; hand (425,315) (175,104,51), R−B 124; forearm (410,350) (180,106,51), R−B 129. Each sampled skin-only patch is within the directed 110–130 target and the enlarged/native views read warm brown rather than orange or copper.

This is a **producer review**, not an independent review or art approval. Independent exact-checksum review is pending. The image is unapproved.
