# D075 independent landscape candidate review

## Scope and method

I independently reviewed the four selected, unapproved landscape candidates against the byte-frozen D075 plan, its bound series amendment and character contracts, the chapter source and the numbered reference photo mapped to each stanza. Each candidate was opened separately at native resolution (1672 × 941 px), then inspected in enlarged scratch crops. The candidate and reference inputs were read-only. Crops were written only to `.review-scratch/d075/` inside this worktree. No project file or approval manifest was changed.

The exact-checksum gate passed. Command run:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d075-review-a/expected.sha256'
```

Output: all four listed candidates reported `OK`. The findings and verdicts below apply only to those exact checksums and the frozen plan hash recorded here.

For each candidate I inspected the full image and close views of the faces, bodies, hands/feet, elephant and busy areas, plus the image ground and corners for lettering or signature artifacts. Scratch views are in `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/.review-scratch/d075/`. Skin medians were measured from the stated skin-only pixel rectangles with ImageMagick `magick <candidate> -crop WxH+X+Y +repage -format '%[fx:round(median.r*255)],%[fx:round(median.g*255)],%[fx:round(median.b*255)]' info:`; R−B is calculated from those returned medians. `identify -format '%f %wx%h'` confirmed the native dimensions.

## Frozen contract and source hashes

All listed contract SHA-256 values match the expected hashes supplied in the brief. These are the exact byte sets used for this review.

| Frozen file | SHA-256 |
|---|---|
| `art/plans/d075.json` | `387bb9cadd0dc277280ded32b65681b550a5d2f05e17bb7b53617984e8941bf4` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/d075-chanoora/character.json` | `995d1d5552270ce7d9da235826dc80390e22053d2aab43975511c9b24002c120` |
| `art/bible/characters/d075-mushtika/character.json` | `84ea9e293f5623f4613294237f314ea9a15c789f2bf66c36f06b80fe578b947e` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/kuvalayapida/character.json` | `d4a64b51bb346ace041b55ad852e7a7223d0473d5085c05c5e47f18b3758ff35` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/characters/ugrasena/character.json` | `715d8a8b6722d40f91e0706d3e710ca0196d7bd6a8027486f474eafa9e738cd2` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Additional source hashes:

- `content/sources/d075/reference-map.json`: `0eb70781dfeae98ada6ba54894b1bea46dcaf127716fbe5cbb87d14f006381f3`
- Requested `content/sources/d075/photo-captions.txt`: absent, so no hash exists at that path. The actual caption source referenced by the plan and chapter content, `intake/D075/photo-captions.txt`, exists and hashes to `0aa887ec015d3937572e11792b970b47f13c01ab735704f06af3fc4db794fda8`.

The frozen plan binds the series amendment and Krishna v002 sheet at lines 27, 41–45, and 47–49; its skin rule is at line 27. Stanza scene briefs and reference assessments are at plan lines 177–222 (S001), 234–278 (S002), 290–334 (S003), and 346–390 (S004). The source map identifies the numbered photo/caption pairs at `content/sources/d075/reference-map.json:1–25`; the chapter binds its commentary to caption keys at `content/daskams/d075.json:21,38,55,72`. The elephant contract requires restrained harness/no excessive gold, one natural elephant and four legs at `art/bible/characters/kuvalayapida/character.json:13–24`. Krishna’s skin, clothing, forehead, identity band and ordinary two-arm anatomy are set at `art/bible/characters/krishna-vrindavan-youth/character-v002.json:5–14,46–60`; Balarama’s warm-brown skin and clothing are at `art/bible/characters/d072-balarama-vraja-youth/character.json:15–26`; the amended human skin tolerance is at `art/bible/series-amendment-v001.json:8–14`.

Reference mapping used: stanza 1 ↔ `intake/D075/001.jpg`; stanza 2 ↔ `002.jpg`; stanza 3 ↔ `003.jpg`; stanza 4 ↔ `004.jpg`. These mappings are explicit in the frozen plan entries and reference map. The D075 plan discloses that photo #3 depicts a dead elephant although the Sanskrit requires tusk removal while it is alive; it directs a living elephant (plan lines 290–310). That disclosed mismatch is present in the reference, and I judged the candidate on the remaining requirements. The numbered #1, #2, and #4 scenes broadly align with their mapped captions; each candidate was judged against the recomposed planned scene.

## Candidate findings

### Stanza 1 — v005

- **Candidate:** `artifacts/d075/s001/landscape/candidate-v005.png`
- **Verified SHA-256:** `5713af7513b43bf28967790c5c6cbb91819c4a0d477185aea76b9bcfed129f14`
- **Inspection finished (UTC):** `2026-12-04T09:53:46Z`
- **Anatomy:** Krishna and Balarama have distinct, attached two-arm/two-leg bodies. Kuvalayapida reads as one elephant with one head and trunk, two tusks and four legs. No duplicated or fused people. One visible main-figure anatomy defect: Krishna’s forward foot at approximately x=585–725, y=820–910 has a smooth pointed outline without toe separation; in the enlarged crop it reads as a single shoe-like wedge instead of a bare foot with ordinary toes. This is visible on the full figure and is a genuine anatomy defect.
- **Faces:** Krishna, Balarama and distant Kamsa have legible, distinct faces; no malformed or duplicated face. Krishna’s forehead is bare. Kamsa is a small secondary figure.
- **Hands/feet:** Both main characters’ hands are closed fists, so no open-hand digit count applies. Balarama’s two visible feet and Krishna’s other visible foot show five toes each. Krishna’s foot identified above has no individually visible toes. The nearby spectator hands/feet are secondary and small; no visible error at native scale.
- **Clothing and cast:** Krishna’s low band and single feather, yellow dhoti and muted red-orange shawl match the bound youth contract; Balarama’s blue/cream clothing and warm-brown skin fit his contract. Bare upper torsos are ordinary traditional dress. The elephant’s large ornamental head cloth and decorated red-and-gold covering (approximately x=1000–1510, y=150–650) read as an elaborate caparison rather than the restrained arena harness allowed by its contract; this is a conspicuous contract deviation.
- **Text/signature artifacts:** No readable text, signature, logo or watermark is visible, including on the ground and corners.
- **Scene/reference fidelity:** The gateway confrontation, Krishna and Balarama together, one elephant at the threshold, Kamsa on a distant balcony and secondary spectators follow the stanza 1 plan. The mapped #1 reference depicts the same broad arena entrance/elephant confrontation; the candidate recomposes it.
- **Character/deity contract:** Sampled Balarama skin-only patch at x=330–420, y=450–515: median RGB (182,106,105), R−B **77**; it visibly reads warm brown. Krishna sampled blue patch at x=500–525, y=490–525: RGB (72,109,169), B−R **97**, consistent with deep blue. Krishna has no disallowed forehead mark. The elephant covering exceeds the restrained-harness contract noted above.
- **Verdict: needs-fix.** Redraw Krishna’s forward foot with visible ordinary toes and simplify Kuvalayapida’s x=1000–1510, y=150–650 caparison to a restrained harness.

### Stanza 2 — v007

- **Candidate:** `artifacts/d075/s002/landscape/candidate-v007.png`
- **Verified SHA-256:** `c161313b14511239d9ef8216ce0853073dc016044b70e20b79c787d095f9452d`
- **Inspection finished (UTC):** `2026-12-04T09:53:49Z`
- **Anatomy:** Krishna has two attached arms and legs, and the elephant remains one coherent animal with four distinct legs, two tusks, one trunk and a natural face. The foreground gopa is distinct and normally proportioned. No fused or duplicated bodies or malformed faces.
- **Faces:** Krishna’s expression and face are legible; the small U-shaped forehead namam is allowed. The foreground gopa’s face is well formed. Gallery spectators are small and distinct at native scale.
- **Hands/feet:** Krishna’s two open hands each show one thumb and four fingers (five digits); his grounded foot shows five toes. The smaller rear foot’s toe separation is too small to resolve at native size, with no visible wrong digit. The foreground gopa’s hands are clenched, not open. No visible limb error.
- **Clothing and cast:** Krishna’s yellow dhoti, muted red-orange shawl, low feather band and restrained ochre-gold necklace/armlets/bangles are permitted. The foreground gopa’s modest traditional dress is fine. The elephant’s broad floral brocade blanket with gold fringe and head jewelry, plus multiple gold ankle bands (approximately x=350–1310, y=80–900), are conspicuous and exceed the elephant contract’s “restrained arena harness only; no invented armor or excessive gold” rule.
- **Text/signature artifacts:** No readable text, signature, logo or watermark is visible on the ground, mural, or corners.
- **Scene/reference fidelity:** The image shows Krishna moving beneath the elephant with its trunk swinging past; the elephant is alive. No mahout or goad is included, as required by the scene brief. It follows the broad attack moment in mapped photo #2 while avoiding the source’s rider, crop and pose.
- **Character/deity contract:** Skin-only foreground-gopa patch at x=105–150, y=420–475 has median RGB (225,128,56), R−B **169**. It reads orange/copper in the enlarged view, not warm brown, and exceeds the contract ceiling. Krishna’s small U-shaped mark and youthful indigo-blue identity are consistent. The elephant’s ornate accessories exceed contract as described above.
- **Verdict: needs-fix.** The foreground gopa’s orange skin at x=105–150, y=420–475 is plainly visible and above the allowed threshold. Simplify the elephant’s ornate blanket, head jewelry and ankle bands at x=350–1310, y=80–900.

### Stanza 3 — v006

- **Candidate:** `artifacts/d075/s003/landscape/candidate-v006.png`
- **Verified SHA-256:** `7ca8811b29b2d92a000f884f8e7d52f981911a8ab355158b235bca39af2cf2c4`
- **Inspection finished (UTC):** `2026-12-04T09:53:52Z`
- **Anatomy:** Krishna has ordinary two-arm/two-leg anatomy and holds a single tusk. The elephant has one head and trunk, four distinct legs and one remaining tusk; its open eye and upright stance read clearly alive. The two cowherd friends are distinct and normally proportioned. No duplicate or malformed face/body.
- **Faces:** Krishna and both friends have legible faces with no visible malformed features. Krishna’s forehead mark is a small traditional U, allowed.
- **Hands/feet:** Krishna’s hands grip the tusk; four fingers are individually visible on each grip and the thumbs are occluded by the tusk, with no visible extra or fused digit. His two visible feet each show five toes. One friend’s gesturing open hand shows five digits; the other visible hand is a grip on his cloth. The friends’ feet fall at the lower mural edge and are not fully shown.
- **Clothing and cast:** Krishna’s band/feather, yellow dhoti, shawl and restrained ochre-gold ornaments fit the bound contract. The friends wear simple traditional dhotis and shawls; their bare upper torsos are ordinary dress. The elephant’s large red floral blanket with gold floral border (approximately x=35–690, y=190–660) is an elaborate caparison, beyond the restrained harness allowed by the elephant contract.
- **Text/signature artifacts:** No readable text, signature, logo or watermark is visible in the ground, foliage or corners.
- **Scene/reference fidelity:** The elephant is visibly alive, so the plan’s disclosed #3-reference discrepancy (reference photo shows it dead; Sanskrit says the tusk is removed while alive) is correctly handled. Krishna holds the removed tusk beside it, and two friends watch. However, the tusk’s blunt cut base against Krishna’s torso (approximately x=1080–1125, y=420–470) has no visible root or pearls. The plan expressly requires the root and a few pearls; this required detail is absent at full image size.
- **Character/deity contract:** Sampled gopa skin-only patch at x=1320–1365, y=370–425: median RGB (176,101,47), R−B **129**, visibly warm brown. Krishna’s sampled blue patch at x=980–1005, y=360–395: RGB (80,105,144), B−R **64**. The elephant is alive and anatomically coherent, but its blanket exceeds the restrained-harness rule.
- **Verdict: needs-fix.** Add the visible tusk root and several pearls at the cut base (x=1080–1125, y=420–470), and reduce the elephant covering at x=35–690, y=190–660 to a restrained arena harness.

### Stanza 4 — v005

- **Candidate:** `artifacts/d075/s004/landscape/candidate-v005.png`
- **Verified SHA-256:** `25f6995dfd394046bed31243ed85678522cd21ade5ec4d3d7d892eccf6a03745`
- **Inspection finished (UTC):** `2026-12-04T09:53:55Z`
- **Anatomy:** Krishna and Balarama have ordinary attached two-arm/two-leg anatomy. Krishna carries one tusk securely across his shoulder. Their faces are well formed. The surrounding worshippers are distinct and naturally scaled; partial side figures run off the mural edge naturally. No duplicated/fused bodies or clipped main face/extremity.
- **Faces:** Krishna, Balarama and the worshippers’ visible faces have no malformed features. Krishna’s forehead is bare. Some crowd faces are small; no visible error at native size.
- **Hands/feet:** The main figures’ hands are gripping or hanging at their sides, not open. Their visible feet show five toes on each foot. Prayer hands among the crowd are pressed together; no open-hand count applies. Tiny distant crowd digits are not resolvable at native scale and show no visible error.
- **Clothing and cast:** Krishna’s costume and simple feather band comply. Balarama’s blue upper cloth and cream dhoti, warm-brown skin and bare upper torso fit his contract and ordinary traditional dress. Worshippers’ varied traditional clothing is modest. No excessive ornament or sexualised framing.
- **Text/signature artifacts:** No readable text, signature, logo or watermark is visible, including along the ground and all corners.
- **Scene/reference fidelity:** Krishna enters with the tusk on his shoulder beside Balarama, and the admiring crowd responds as planned. Mapped photo #4 depicts the same broad tusk-carrying entry; the candidate recomposes it. No disclosed mismatch applies to this stanza.
- **Character/deity contract:** Sampled Balarama skin-only patch at x=455–500, y=275–330: median RGB (189,100,44), R−B **145**. It reads warm brown; this is at the captain’s approximate upper tolerance, which passes only when the image visibly reads brown. Krishna’s sampled blue patch at x=800–825, y=400–435: RGB (68,75,120), B−R **52**. Krishna’s bare forehead, youth identity and costume comply.
- **Verdict: pass.** No visible defect meeting the review gate was found. This is an independent visual pass only; the art remains unapproved.

## Recommendation and captain-call inventory

Regenerate S001, S002 and S003 to address the image-specific defects above, preserving their exact prior versions. S004 may remain the passing comparison candidate. Do not update `art/approved/d075.json`: all art remains unapproved pending the normal explicit approval process.

Captain-call inventory is empty. The standing pending art approval is not a decision raised by this review; findings and redraw recommendations require no captain choice. No artwork is approved by these verdicts.
