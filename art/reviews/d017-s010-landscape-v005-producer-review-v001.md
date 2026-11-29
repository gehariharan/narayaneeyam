# D017 S010 producer visual review — v005

- Reviewer: D017 producer (same worker as generation)
- Inspected at: 2026-11-29T06:43:20Z
- Outcome: **needs-fix**
- Candidate: `artifacts/d017/s010/landscape/candidate-v005.png`
- Candidate SHA-256: `408f765aeb4f1796855abbdd04b0b71c11c63399be28774247e04c429c24ce44`
- Dimensions: 1672x941 px; PNG
- References: `intake/D017/010.jpg` SHA-256 `e4818f5b97eef4944201ab966330f53e57690028c85edf76c95dd0c3e0b0b862`; `intake/D017/010-2.jpg` SHA-256 `4d2c7d10f6c4db66992f34423ed3b763ca31210dd9fcd463c1f3b098213d3e78`
- Plan SHA-256: `923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807`
- Independent review report SHA-256: `7df947da65ea1fdc871c1b7601e1f988fbb61df50f61fe95a9e6ff85a3b07b88`
- Method: opened the candidate individually at native resolution and inspected focused crops of Dhruva/Kubera, Kubera's forehead, open hands, Yaksha grips, feet, and skin-only patches. Compared the scene with both caption-mapped photographs.
- Focused detail: `artifacts/d017/s010/landscape/review-crops-v003/`

## Contracts checked

- Series bible SHA-256: `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- D017 scene contracts SHA-256: `2a1d08e83cb97b2ab3c890a99ea075888ddeb8caa282db62b8bb273c76bbd878`
- Frozen plan SHA-256: `923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807`
- D049 warm-brown reference SHA-256: `0085b476c49f53a1285b58c3ac2aa40cc5f592a32e94c75c3b9d13d403fe1474`

## Findings

The composition shows Dhruva and Kubera in a calm exchange, with two separate Yakshas holding lowered maces; it does not repeat the elephant battle in 010.jpg or the seated treasure image in 010-2.jpg. The main faces and limbs are distinct, with no visible duplicate or fused person. Dhruva's two open hands and Kubera's visible blessing/request hands show five digits at the enlarged crop. The Yaksha grip hands overlap around their mace shafts, so every digit is not fully resolvable. Feet remain inside the frame; the enlarged ground crop shows five toe forms on Dhruva and Kubera, while the distant Yaksha toes are small. No readable text, signature, logo, rays, or watermark is visible.

Skin-only patch medians were taken from 31x31 pixel patches using a spatial median filter; coordinates are pixel centers in the 1672x941 image:

| Figure | Center (x,y) | Median RGB | R−B |
|---|---:|---:|---:|
| Dhruva, exposed upper arm | (330,340) | (202,110,41) | 161 |
| Kubera, exposed chest | (1000,290) | (220,122,39) | 181 |
| Yaksha at left of pair | (1362,258) | (151,116,45) | 106 |
| Yaksha at right of pair | (1546,250) | (195,111,47) | 148 |

The full image and enlarged skin crops read Dhruva and Kubera as orange/copper, and the right Yaksha patch exceeds the captain's 145 upper limit. Kubera has a visible white vertical stroke on his forehead; no such mark is allowed for him. These are defects. The image remains **unapproved** and is not a selected comparison candidate.

This is a **producer review**, not an independent review or art approval. The allowed post-review fresh generation for this stanza has been used; further repair requires Firstmate direction.
