# D075 selected landscape candidate review

Independent exact-checksum visual review. This review does **not** approve any artwork and does not change the approval manifest. Each verdict applies only to the candidate SHA-256 recorded below. No captain call was raised; the pending captain art approval is the standing state, not a decision from this review.

## Method and source binding

- Ran `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d075-review-d/expected.sha256`. All four candidate lines returned `OK`; a mismatch would have stopped review.
- Read the frozen final plan at `data/d075-production/review-contract-d/art/plans/d075.json`, series bible and amendment, and all character files listed below. Every actual contract SHA-256 matches the expected value in the task brief.
- Mapped the selected reference images through plan stanzas 1, 2, 3 and 6 and `content/sources/d075/reference-map.json`: `intake/D075/001.jpg`, `002.jpg`, `003.jpg`, and `006.jpg`. The four numbered JPEGs match their hashes in the reference map. I generated a check list from `.images[]` and ran `sha256sum -c`; all four returned `OK`. The same numbered JPEGs and caption file exist in the specified OneDrive intake.
- Reviewed every candidate individually at native resolution (1672 × 941), then made and inspected enlarged, focused crops of faces, hands/feet, bodies, animal anatomy, and scene edges. Crops are under this worktree's `.review-scratch/d075/`; no input image was modified. Findings below are per image.
- For warm-brown skin, sampled skin-only patches with ImageMagick using `magick INPUT -crop WxH+X+Y +repage -format 'Rmed=%[fx:median.r*255] Bmed=%[fx:median.b*255] R-B=%[fx:(median.r-median.b)*255]' info:`. R−B is the difference between channel medians, in 8-bit values. The listed number is paired with the visible color reading; the number alone does not decide whether skin reads brown or orange/copper.
- Source line references: selected plan entries start at lines 176, 233, 289, and 457; their photo inventory entries are at lines 55, 64, 73, and 100. Chapter Sanskrit/commentary for these stanzas are at `content/daskams/d075.json` lines 16, 33, 50, and 101. Reference-map records are at lines 14, 25, 36, and 69.

### Source file hashes

- `content/sources/d075/reference-map.json`: `0eb70781dfeae98ada6ba54894b1bea46dcaf127716fbe5cbb87d14f006381f3`.
- The specified `content/sources/d075/photo-captions.txt` does not exist in the source tree, so that path has no hash. The caption file is present at `intake/D075/photo-captions.txt` and at the matching OneDrive intake path; both copies hash to `0aa887ec015d3937572e11792b970b47f13c01ab735704f06af3fc4db794fda8`, matching the plan's caption-text hash.

### Frozen contract SHA-256 values read

| Frozen file | SHA-256 |
|---|---|
| `art/plans/d075.json` | `387bb9cadd0dc277280ded32b65681b550a5d2f05e17bb7b53617984e8941bf4` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/d075-chanoora/character.json` | `995d1d5552270ce7d9da235826dc80390e22053d2aab43975511c9b24002c120` |
| `art/bible/characters/d075-mushtika/character.json` | `84ea9e293f5623f4613294237f314ea9a15c789f2bf66c36f06b80fe578b947e` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/kuvalayapida/character.json` | `d4a64b51bb346ace041b55ad852e7a7223d0473d5085c05c5e47f18b3758ff35` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/characters/ugrasena/character.json` | `715d8a8b6722d40f91e0706d3e710ca0196d7bd6a8027486f474eafa9e738cd2` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |

## Candidate findings

### Stanza 1 — v007

- Candidate: `artifacts/d075/s001/landscape/candidate-v007.png`
- Verified SHA-256: `a47f62101f3555be5472b175a2310ad36267904996fe923ff670a6f4758e0d70`
- Inspection completed: `2026-12-04T11:05:05Z`
- Anatomy: Krishna, Balarama, and the elephant each have attached, coherent anatomy. Kuvalayapida reads as one elephant with one head, one trunk, two tusks, four legs, and natural feet. No duplicated or fused person is visible.
- Faces: Krishna is youthful and clear; Balarama and the small balcony figure are distinct. Krishna's forehead is bare. No malformed face is visible.
- Hands/feet: Both brothers' hands are closed fists; no extra digits are visible. The forward-facing feet show five toe tips each; toe separation on the side-on feet is obscured at native size by their angle, with no visible toe defect.
- Clothing and cast: Dress is modest and traditional. Krishna has a yellow dhoti, muted red-orange shawl, low band with one feather, and restrained painted ochre-gold jewelry. Balarama's prominent skin patch at `(x=215,y=425,w=70,h=70)` measured median R−B **146**; at full size it reads copper-orange rather than natural warm light-brown and exceeds the captain limit of about 145. His blue cloth is worn as the upper wrap and the cream cloth as the dhoti, reversing the Balarama contract's blue dhoti and cream/muted red-orange upper cloth.
- Text/signature artifacts: None visible in the sky, ground, corners, or architectural fields.
- Scene/reference fidelity: The wide gateway, blocked entrance, brothers, elephant, and distant Kamsa match the stanza 1 plan. Photo `001.jpg` supplies context; the candidate recomposes the confrontation and does not copy its mounted mahout/goad.
- Character/deity contract: Krishna's blue skin, hair, feather, bare forehead, and restrained ornaments fit v002 and the amendment. Balarama's copper-orange reading and reversed cloth placement visibly depart from his youth contract.
- Verdict: **needs-fix**. Full image shows Balarama's skin reading copper-orange (measured R−B 146) and the prominent blue/cream garment placement conflicts with the bound clothing contract.

### Stanza 2 — v009

- Candidate: `artifacts/d075/s002/landscape/candidate-v009.png`
- Verified SHA-256: `3f97aff2424c822a45901a3fd88aed94892cb3a2c0835836631df17a88b50821`
- Inspection completed: `2026-12-04T11:05:09Z`
- Anatomy: Krishna is shown emerging beneath one coherent elephant. Its head, trunk, two tusks, four legs, and feet are distinct. Krishna has two attached arms and two legs; no fused limb or duplicated person is visible.
- Faces: Krishna's face is clear and smiling; the forehead mark is a small U-shaped namam allowed by the bound v002 contract. The nearby gopa has a natural face.
- Hands/feet: Krishna's two open ground-bracing hands show five digits each. His forward foot shows five toes; the tucked foot shows four distinct toes at native size, with no visible malformed toe. Elephant feet are broad and natural.
- Clothing and cast: Krishna's dhoti, shawl, feather, and restrained painted ornaments fit the character contract. Ordinary traditional dress and the gopa's bare upper torso are not defects. A skin-only patch on the foreground gopa at `(x=90,y=540,w=60,h=60)` measured median R−B **170**; the full-size figure reads orange/copper, above the stated 145 ceiling.
- Text/signature artifacts: None visible, including the ground, sky, or corners.
- Scene/reference fidelity: The image shows Krishna under the elephant as it swings its trunk and Krishna emerges smiling, as planned. It omits the reference photo's mahout and goad, as required. Photo `002.jpg` is broadly consistent context.
- Character/deity contract: Krishna's indigo-blue skin, curls, low band, single feather, and U-shaped mark fit the current bound contract. The foreground gopa's orange/copper skin fails the human warm-brown rule.
- Verdict: **needs-fix**. The prominent foreground gopa at the left reads orange/copper and measures R−B 170 in the cited skin patch, visibly above the allowed range.

### Stanza 3 — v008

- Candidate: `artifacts/d075/s003/landscape/candidate-v008.png`
- Verified SHA-256: `375186c03bc10851d3103599923d9fa72ddfff1d81f71aec20fb3aa7c2f839b4`
- Inspection completed: `2026-12-04T11:05:13Z`
- Anatomy: Krishna has two attached arms and legs; the elephant remains one upright, living animal with one head, trunk, one remaining tusk, and four weight-bearing legs. No duplicate person, malformed face, or fused body is visible.
- Faces: Krishna and both cowherd friends have distinct, legible faces. Krishna wears a small traditional U-shaped mark, allowed by v002.
- Hands/feet: Krishna grips the tusk with both hands; no extra digits are visible. His forward foot shows five toe tips and the side-on foot shows four visible toe divisions. The gesturing gopa's open hand shows four fingers plus one thumb. The friends' feet are ordinary at the scale shown.
- Clothing and cast: Krishna's yellow dhoti, muted red-orange shawl, low feather band, and restrained painted ochre-gold jewelry fit the contract. The friends wear modest traditional wraps; their bare upper torsos are ordinary traditional dress. A skin-only gopa patch at `(x=1300,y=410,w=60,h=60)` measured median R−B **143** and still reads warm brown, within the captain's conditional limit.
- Text/signature artifacts: None visible in the foliage, ground, sky, or corners.
- Scene/reference fidelity: The candidate shows one uprooted tusk with pearls and an upright, living elephant, matching the plan and canonical stanza. The disclosed reference mismatch is present: photo/caption `003.jpg` shows a dead elephant, while the Sanskrit says the tusk is removed while the animal is alive. The candidate follows the canonical scene; other aspects of the image were judged independently.
- Character/deity contract: Krishna's indigo skin, curls, feather, permitted U-shaped mark, and restrained ornaments fit the current contract. The elephant is alive and anatomically coherent as required.
- Verdict: **pass**.

### Stanza 6 — v006

- Candidate: `artifacts/d075/s006/landscape/candidate-v006.png`
- Verified SHA-256: `32e40bddb6a3e5469756e19ee448e42400206f8611964a5ccfaacd6e5590c7f9`
- Inspection completed: `2026-12-04T11:05:16Z`
- Anatomy: Two distinct wrestling pairs are visible. Krishna faces Chanoora on the left and Balarama faces Mushtika on the right, as required. Limbs connect through the grapples; no extra or missing arm/leg, fused body, duplicate person, or malformed face is visible. Contact is athletic and non-injurious.
- Faces: Krishna, Balarama, and both adult wrestlers have separate, recognizable faces. Krishna's small U-shaped forehead mark is permitted.
- Hands/feet: The visible shoulder-gripping hand shows four fingers and a thumb; other hands are in closed grappling positions, with no visible digit error. Krishna's two feet show five toes apiece. Balarama's forward foot shows five; his rear foot is side-on with toes partly occluded. The wrestlers' larger visible feet show ordinary toe counts; toes on the small side-on feet are not resolved at native size and show no visible error.
- Clothing and cast: Bare male upper torsos and simple traditional wrestling wraps are modest. Chanoora's wrap is muted plum rather than the maroon/rust suggested by his character sheet; it remains ordinary traditional wrestling cloth, and I did not see a clear viewer-noticeable defect from this palette variance. Chanoora and Mushtika are separate warm-brown wrestlers with ordinary proportions. Chanoora's skin-only patch at `(x=320,y=370,w=60,h=60)` measured median R−B **106** and visibly reads warm brown. Krishna has the expected youthful blue skin, yellow dhoti, muted red-orange shawl, low band, and restrained ornaments.
- Text/signature artifacts: None visible in the arena floor, curtains, crowd, or corners.
- Scene/reference fidelity: The two pairings and opening wrestling exchanges match the plan and Sanskrit. Photo `006.jpg` shows the same wrestling subject; the candidate independently composes it and keeps the action dignified.
- Character/deity contract: Krishna's blue skin and allowed forehead mark comply. Chanoora and Mushtika are separate warm-brown wrestlers; no malformed anatomy or prohibited injury detail is present.
- Verdict: **pass**.

## Recommendation and approval state

Regenerate or revise only the needs-fix candidates, then bind a fresh review to each new exact checksum. Stanza 3 v008 and stanza 6 v006 pass this independent review at their stated hashes. **All four artworks remain unapproved.** No captain decision is requested; the captain-call inventory is empty.
