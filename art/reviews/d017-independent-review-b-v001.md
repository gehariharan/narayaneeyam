# D017 independent visual review

**Review time:** 2026-11-29 07:07:04 UTC  
**Scope:** Independent read-only review of the two selected landscape candidates at their exact checksums, against the frozen final plan and character/scene contracts. The images remain unapproved; this review does not update an approval manifest.

## Verification and evidence basis

Ran the brief-supplied checksum list exactly as provided:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d017-review-b/expected.sha256'
```

Every listed candidate, frozen contract, source map, and captions entry reported `OK`. No mismatch was found. Contract hashes recorded from the files read:

| Contract file | SHA-256 |
|---|---|
| `data/d017-production/review-contract-b/art/plans/d017.json` (frozen final plan) | `923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/garuda/character.json` | `574f6ce4c4488129b475bf6967dd8e0219e16bb213a27212f4fd35d446755035` |
| `art/bible/characters/guruvayurappan/character.json` | `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/d017/scene-contracts.json` | `2a1d08e83cb97b2ab3c890a99ea075888ddeb8caa282db62b8bb273c76bbd878` |

Source mapping and captions read from the `/16/narayaneeyam` source tree have these actual hashes:

- `content/sources/d017/reference-map.json`: `1203bac865fa7e08721c4b7f5f717d6283b486941d609364425d0205966d3a21`
- `content/sources/d017/photo-captions.txt`: `6623651a0700bc1f0f07e8692715a602b612e96da1dd8b5a2f3b1bccf1c888af`

The primary reference mapping is stanza 3 → `intake/D017/003.jpg` and stanza 4 → `intake/D017/004.jpg`. The plan lists those references and their scene guidance at frozen plan lines 126–140 and 157–171. The source map records the matching caption-numbered images at `reference-map.json` lines 36–51; the chapter content has stanzas 3 and 4 at `content/daskams/d017.json` lines 50–72, and their captions appear at `photo-captions.txt` lines 18–32. I inspected both reference photos and both candidates at full native resolution.

The series style and artifact rules are at frozen `series.json` lines 5–6 and 51–64. The D017 Dhruva/Suniti contracts are at `scene-contracts.json` lines 6–11 and 19–23; Narada’s contract is at `narada/character.json` lines 16–28. Garuda, Guruvayurappan, and devas contracts were also read and hash-checked; none of those characters is present in either selected scene, so their character-specific rules are not operative here.

The plan's landscape rows at frozen `d017.json` lines 145–149 (S003) and 176–180 (S004) name v003 paths, while the task selected the exact v004 files reviewed here. I reviewed v004 against the exact frozen plan bytes above; the plan's scene requirements and reference mappings are clear and apply to this review. This version-path discrepancy is recorded for traceability and does not alter either visual verdict.

Native image dimensions were checked with `identify`: S003 is 1672×941; S004 is 1671×941. I made enlarged, focused crops with `magick` into `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/.review-scratch/`. Inputs were not modified. Relevant crops included S003 feet (source region x=175–474, y=680–939), S003 faces and hands (x=350–669, y=250–549 and x=650–1409, y=100–499), S004 feet (x=940–1319, y=590–939), and S004 faces/hands (x=370–1069, y=180–619). Skin-only patch medians were computed from RGB pixels read from the original images using `magick` raw RGB output and Python's `statistics.median`; coordinates and values are reported below.

## S003 landscape candidate v004

- **Candidate:** `artifacts/d017/s003/landscape/candidate-v004.png`
- **Verified SHA-256:** `418b9f53807b090f63f04f7dfca566f31218e9d6549424549021417ada3ccf82`
- **Plan binding:** frozen plan SHA-256 `923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807`; S003 scene requirements at plan lines 120–150; Dhruva and Suniti continuity at scene-contract lines 6–11 and 19–23.
- **Anatomy:** One mother and one child, each with a coherent, attached body; no duplicate people, fused bodies, malformed faces, or detached/extra limbs seen. Their proportions are readable and age-appropriate for Dhruva.
- **Faces:** Both faces are intact and within frame. Dhruva's tear and distressed expression are legible; Suniti looks tender and composed. No unintended forehead stroke, fleck, or streak was visible on either face.
- **Hands/feet:** Focused crops show Suniti's shoulder-supporting hand and directing hand, and Dhruva's hand against her chest. I count five digits on each visible hand. Dhruva's two visible feet and Suniti's visible foot each show five toes. No malformed or fused digits are visible. The faces, hands, and extremities have safe margins.
- **Clothing and cast:** Cast is limited to mother and son, as required. Suniti wears a modest sari and blouse; Dhruva wears a child dhoti. Dhruva's bare upper torso is ordinary traditional dress. No sexualized framing or excessive ornament is present.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark was seen. I checked the ground, foliage, and image corners in the full view and crops.
- **Scene and reference fidelity:** The caption-mapped photo 003.jpg depicts the mother and child consoling embrace. The candidate retains that core relationship and adds the stanza-specific consoling gesture and instruction toward refuge. It is an intimate palace/garden threshold scene and does not show a physical deity, consistent with the plan. No disclosed reference mismatch applies.
- **Character/deity contract:** Skin-only median RGB at Dhruva torso patch (x=550–629, y=520–589) is `(168, 88, 43)`, R−B **125**; Suniti arm patch (x=1120–1189, y=325–389) is `(174, 95, 50)`, R−B **124**. Both read as warm brown, not orange/copper. Suniti's restrained painted ochre earrings/bangles are consistent with the scene contract. No deity is depicted.
- **Verdict: PASS.** This verdict applies only to the candidate SHA-256 above and the frozen plan hash recorded here.

## S004 landscape candidate v004

- **Candidate:** `artifacts/d017/s004/landscape/candidate-v004.png`
- **Verified SHA-256:** `b7cd8f30838ffe43778375a437caf5061ff21c1140e59f0feefe23a7425e4460`
- **Plan binding:** frozen plan SHA-256 `923c086d3a6c360d2da1bad2ab0a4bfb86243e6e476d8d93a60a8e9bcad09807`; S004 scene requirements at plan lines 153–180; Dhruva and Narada continuity at scene-contract lines 6–11 and Narada contract lines 16–28.
- **Anatomy:** One child and one mature sage, each with coherent, attached body structure; no duplicate sage, fused figure, malformed face, extra/missing limb, or detached hand was seen. Dhruva's proportions read as a young child; Narada reads as an adult.
- **Faces:** Both faces are intact and fully within frame, with calm, attentive expressions. No unintended forehead stroke, fleck, or streak was visible on either face.
- **Hands/feet:** Enlarged crops show Narada's open teaching hand with five digits; Dhruva's joined hands read as a natural namaste, with five digits on each hand and no fused or extra visible digit. Narada's veena-gripping hand is closed around the instrument and is not an open-hand pose; no defect is visible there. Dhruva's two visible feet and Narada's two visible feet each show five toes in the enlarged lower-frame crops. No toe defect is visible.
- **Clothing and cast:** The cast is limited to Dhruva and Narada, with a small veena that does not obscure the conversation. Their cream and saffron/ochre garments are simple and modest. Both bare male upper torsos are ordinary traditional dress. No sexualized framing or palace-like regalia is present.
- **Text/signature artifacts:** No readable mantra or other text, caption, signature, logo, or watermark was seen. I inspected the full frame, ground, foliage, and corners.
- **Scene and reference fidelity:** Reference 004.jpg depicts a child meeting a sage on a forest path. The candidate preserves that meeting and places them facing one another in a grove clearing with forest-path and water/temple-grove context; framing is independently composed. The veena is quiet and leaves the teaching hand clear. It does not put legible mantra letters in the art. No disclosed reference mismatch applies.
- **Character/deity contract:** Dhruva torso skin-only patch (x=500–569, y=375–444) has median RGB `(181, 102, 43)`, R−B **138**. Narada forearm skin-only patch (x=845–879, y=315–339) has median RGB `(183, 103, 43)`, R−B **140**. Both are within the captain's ≤140–145 allowance and read as warm brown in the image, not orange/copper. The coloring is warm and near the upper side of the allowed range, but does not cross it. Narada has exactly two attached arms; no deity is depicted.
- **Verdict: PASS.** This verdict applies only to the candidate SHA-256 above and the frozen plan hash recorded here.

## Recommendation and inventory

Both selected landscape candidates pass this independent review for their exact checksums. Keep them unapproved until the separate human art-approval step; no approval manifest was changed. The standing captain art-approval state remains pending and this review raises no captain decision. **Captain-call inventory for this review: empty.**
