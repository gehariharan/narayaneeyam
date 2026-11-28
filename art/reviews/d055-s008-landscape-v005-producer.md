# Producer visual review: D055 S008 landscape v005

- Reviewer role: producer; not independent.
- Reviewed at: 2026-11-28T06:07:20Z
- Candidate: `artifacts/d055/s008/landscape/candidate-v005.png`
- SHA-256: `8272174bd6711e0ebccdd67e7df79cd2668df6a267c7a1b7a8a31008e66676eb`
- Native dimensions: 1672x941 (16:9)
- Result: **needs-fix**; proposed lead pending independent exact-checksum review.

## Inspection

I viewed the native-resolution candidate and enlarged Krishna's forehead and both hands, the gopa group and hands, and Kaliya's connected heads and coils. The mapped photo `intake/D055/008.jpg` shows the later dance and a woman; the caption and Sanskrit describe Krishna's release from Kaliya. The image follows the plan's release scene, with no dance or woman. One youthful Krishna stands in the water with four distinct gopas on the bank, and Kaliya's hood fan connects into one continuous body. No duplicate Krishna, detached snake head, readable text, signature, watermark, beam or shaft was found. Krishna's hands are fully visible and each shows one thumb plus four fingers, with deep blue color matching the arms. His feet are submerged or covered by the dhoti and are not visible to count. Some small gopa fingers in the folded, fist and hand-to-head poses do not separate clearly at this scale; I found no definite extra digit or malformed limb.

The selected image fixes the previous brown-hand defect, but two issues remain:

1. Four checked gopa skin-only patches remain orange-leaning. Their positions were checked on `skin-sample-overlay.png`.

   | Figure / patch | Box | Median RGB | R-B |
   |---|---|---|---:|
   | turbaned gopa, shoulder | 159,239 12x12 | (184,102,47) | 137 |
   | young gopa, cheek | 324,244 12x12 | (184,101,45) | 139 |
   | moustached gopa, cheek | 454,214 12x12 | (179,99,44) | 135 |
   | kneeling gopa, upper arm | 245,515 12x12 | (185,102,43) | 142 |

   All exceed the plan's R-B <120 guide. The exposed skin reads orange beside the earth, so the candidate does not pass the warm-brown contract.

2. A pale diagonal forehead stroke remains, descending from the band onto Krishna's forehead at approximately x880–900, y230–265. It is clearly visible in `forehead-5x.png` and violates the shared bare-forehead contract. This is held for the pending captain call; I did not attempt another edit.

For the blue-skin check, skin-only medians were sampled on enlarged crops: Krishna's left palm (554,624 12x12) is RGB (48,72,92), R-B -44, adjacent forearm (619,544) R-B -36; right palm (1164,634) is RGB (79,110,179), R-B -100, adjacent forearm (1084,534) R-B -77. Both palms remain deep blue, with B-R at least 44. The candidate has one connected, youthful Krishna and distinct gopas; no extra limbs or fused people are apparent.

Enlarged native-resolution detail views are under `artifacts/d055/s008/inspection-v005/`, including `krishna-face-forehead.png`, each hand at 5x, `gopas.png`, `gopa-hands-2x.png`, `kaliya.png`, and the checked sample-box overlay.

## Bound inputs and contracts

- Prompt `artifacts/d055/s008/prompts/landscape-v005.md` — SHA-256 `0343e9e540b05d32a7d2259ab5da5233ce45208e102eaeb99bb051f25520aea0`
- Reference arguments `artifacts/d055/s008/landscape/reference-arguments-v005.json` — SHA-256 `54e1ac96f7c93feacfbf6ef8a3752b935cc26b7de074e6bb2636c3e585a61018`
- Native-return metadata `artifacts/d055/s008/landscape/candidate-meta-v005.json` — SHA-256 `a11a64f83ea0559c5a8239a37156015c2bf958a00f8e2f9aa11137dbf4c94876`
- Mapped photo `intake/D055/008.jpg` — SHA-256 `4f6d85f36fd60655ed0c61ffda331105ec4f52808b5eab1320d36506eaf7bf34`
- Reference map `content/sources/d055/reference-map.json` — SHA-256 `1cfd3ec05360a35f81b06712321eef1502db1bcdd0fa6e449179712dbac11977`
- Final plan `art/plans/d055.json` — SHA-256 `33ab9ab8d9736a1344f38c50332223ea811ca89a2d77e0a1e5214b513f174e98`
- Series bible `art/bible/series.json` — SHA-256 `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- Krishna contract `art/bible/characters/krishna-vrindavan-youth/character.json` — SHA-256 `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d`
- Kaliya contract `art/bible/characters/kaliya/character.json` — SHA-256 `53e4ef84c76bb42484ce7ee3d8df72acfead8d81ca6773a8fc0085be1b4dfd71`
- Gopas contract `art/bible/characters/gopas/character.json` — SHA-256 `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0`

This is producer-only evidence. No art approval is given or implied.
