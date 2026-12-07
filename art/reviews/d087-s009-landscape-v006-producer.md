# Producer visual review: D087 S009 landscape v006

- Reviewer: producer
- Reviewed at: 2026-12-06T12:43:09Z
- Candidate: `artifacts/d087/s009/landscape/candidate-v006.png`
- SHA-256: `d4a65bc7f9b1c9e52c388e8ae534d62f693c15cf57a8660f54d3f999b9626517`
- Native dimensions: 1672x941
- Result: **needs-fix; content touch-up addressed**
- Producer report only; not an independent or managed review.

## Bound inputs

- Frozen plan `art/plans/d087.json` — SHA-256 `88dee24d9fd6c2166ceda220ae5234a548ab001e45a8d6cfdf260c7518f50160`
- Mapped reference `intake/D087/009.jpg` — SHA-256 `f45c8040b84624802d3154c8066fbf6fe2533c4a329a1ebd24c97a2dd85ce6f7`
- Source-map SHA-256 `c871b42fc57aeb5d4466567e73a6239bad64b4d2007449a464c449bf21851612`
- Submitted prompt `artifacts/d087/s009/prompts/landscape-v007.md` — SHA-256 `bbf4165d043da9bf5d2dd9185410319476a38c461b6d580b106d33f8b4c41853`
- ImageGen arguments `artifacts/d087/s009/prompts/imagegen-arguments-v007.json` — SHA-256 `e1fc9ee6dbd6d284d23247dda639f47a67b3c476ef46d9cce586566618de7f6c`
- Native return record `artifacts/d087/s009/prompts/native-return-v007.json` — SHA-256 `5d115c24ae47b397ca0159a8b12ef0da1e59e303a039cb4bf71c029031edd1fc`; dimensional correction recorded separately in `native-return-v007-amendment-v001.json`.

## Image-specific observations

Inspected the complete candidate at native 1672×941 resolution and enlarged face, hand, foot, and Kuchela-head detail crops. The final hair/beard touch-up replaces Kuchela's full curly hair and visible beard/stubble with a shaved scalp, one rear tuft, and a clean-shaven face. The tuft is confined behind the scalp; no full-head curls, moustache, beard, or stubble remain. His face shape and expression are coherent. The palace scene, five-person cast, figures' poses, sari designs, ornaments, border, and scene framing remain intact in the full frame. The four women have visibly distinct faces and hair arrangements; no forehead dot or stroke is visible on them. No duplicate/fused person, malformed face, or missing/extra limb is visible. The visible open hands show four fingers and a thumb; visible feet are uncropped with five toes each. No readable text, signature, logo, or watermark is present.

Skin-only median measurements from native-image patches: Kuchela arm `(275,335,24,24)` RGB `(201,112,38)`, R−B **163**; wife cheek `(1010,205,18,18)` RGB `(223,127,51)`, R−B **172**; red-sari friend's cheek `(675,195,18,18)` RGB `(228,130,49)`, R−B **179**; blue-sari friend's cheek `(1202,190,12,12)` RGB `(222,122,42)`, R−B **180**; cream-sari friend's cheek `(1402,190,12,12)` RGB `(224,126,47)`, R−B **177**. All five figures' visible skin still reads orange/copper rather than warm brown, and each sampled R−B exceeds the captain's approximate 145 ceiling. These skin flaws remain for standing-rule acceptance.

**Residual:** Orange/copper skin remains on all five human figures: Kuchela R−B 163; wife 172; red-sari friend 179; blue-sari friend 180; cream-sari friend 177. The prior curly-hair/beard content fault is corrected by this touch-up.

This is producer evidence only. The candidate remains unapproved; this record does not confer art approval.
