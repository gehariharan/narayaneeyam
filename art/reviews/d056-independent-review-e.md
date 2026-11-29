# D056 landscape candidate review

Independent visual review of the ten selected landscape candidates, each bound to its exact candidate checksum and to the frozen plan and character contract bytes listed below. The candidate verdicts are image-specific and are not approvals. All artwork remains unapproved.

## Method and evidence

- Reviewed every selected image individually at its native dimensions, then reviewed focused crops of faces, hands, feet, bodies, groups, serpent anatomy and the stanza-specific action. Crops were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/1/narayaneeyam/.review-scratch/`; each crop command used an explicit output path there. No input image was changed.
- Inspected the numbered references `intake/D056/001.jpg` through `010.jpg`, the caption file, and the chapter content. Mapped the numbered images by stanza through `content/sources/d056/reference-map.json` and the matching plan entries. Plan and content references: frozen plan `/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-production/review-contract-e/art/plans/d056.json:56-555` (entries begin at lines 56, 109, 161, 214, 267, 320, 373, 425, 477, 529; scene requirements at lines 73, 125, 178, 231, 284, 337, 389, 441, 493, 545), plan continuity/reference mapping at lines 23-24, and reference map `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/content/sources/d056/reference-map.json:14-113`. Source captions are in `intake/D056/photo-captions.txt`.
- The plan-disclosed source-photo deviations are present: #1 has the noted halo/mark/jewellery/light differences and omits the devas/drums; #2 shows extra arms and lacks a clear clap; #4 includes the noted unrelated flute; #5 depicts Krishna standing on Kaliya; #7 is a screenshot with no usable scene picture; #8 shows night/fire but not the sleeping gopas/refuge; #9 shows fire without clear drinking or awakened cries; #10 is a symbolic flute close-up. The mapped #3 and #6 images provide the wives-surrender and departure contexts. As directed, each candidate was judged against the canonical plan as well as the reference, including where a mismatch was disclosed.
- Exact source-photo deviations are context only: canonical stanza and plan control. For stanza 7, I did not copy or rely on text visible in the screenshot reference.
- Verification command: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-review-e/expected.sha256'`. Every listed candidate, reference map, caption file and frozen contract file returned `OK`; no mismatch occurred. Contract hashes were also read directly with `sha256sum` and are recorded below.
- Native candidate dimensions were read with `magick identify`. Skin sampling used `magick <candidate> -crop <WxH+X+Y> +repage -depth 8 RGB:-` and a Python median over per-pixel `R-B` values in the named skin-only patch. The plan amendment at `art/bible/series-amendment-v001.json:8-13` and the Captain clarification bind warm-brown appearance, with readings to about 140-145 accepted only when the patch still looks warm brown. All reported patches below visibly read as natural warm brown; none reads orange.
- Per-candidate UTC visual review times are recorded in each entry below. Each verdict holds only for the listed SHA-256.

## Contract hashes read

| Frozen/read-only file | SHA-256 |
|---|---|
| `art/plans/d056.json` (final frozen plan) | `a9019066aea9a7a81836772079b0b1c2d040be377485a24e350d88d40fc2c53b` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d056-kaliya/character.json` | `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2` |
| `art/bible/characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d056/reference-map.json` | `ac99f403b5dcdce2c3666aa59dedb12dcde6784dc26185d923464b5796e32daf` |
| `intake/D056/photo-captions.txt` | `002f7a485e56688cbb50e94bcc77e48cbcc7c84f96474b5fafad052cb71e3d36` |

The series/skin/identity rules are in the frozen `series.json` and character files above; the chapter-specific Krishna forehead/skin/anatomy rules are in `character-v002.json:8-13,48-54`, the one-body/multiple-hood Kaliya contract is in `d056-kaliya/character.json:11-15`, the naga-wife body/tail and group contract is in `d056-naga-wives/character.json:11-15`, and the small two-armed deva and gopa cast rules are in their respective frozen files.

## Candidate findings

### Stanza 1 — v010

- **Checksum / native size:** `06654c0fe8d275275e93742b3da72b09510c9910707ba545603885af13f45cc7`; 1672×941.
- **Independent visual review time (UTC):** `2026-11-28T11:32:42Z`.
- **Anatomy:** Krishna has one face, two attached arms and two legs. Kaliya reads as one continuous coiled serpent with five separate visible raised hoods. No fused or duplicated bodies are visible.
- **Faces:** Krishna’s face is intact and youthful. Deva faces are tiny; their facial detail is not resolvable at this image scale and shows no visible defect.
- **Hands / feet:** Krishna’s two open hands each show five digits. Both feet are fully visible with five toes each. Deva digits are too small to resolve at native scale; observation only.
- **Clothing / cast:** Yellow dhoti, muted red-orange shawl, low band and single feather are present; bare male torso is ordinary traditional dress. Four distant devas wear modest clothing and small crowns and visibly hold drums. Sampled deva skin patch `(1182,88)`, 16×16 px: median R-B **121**; visually warm brown.
- **Text / signature artifacts:** No readable text, signature, watermark or logo found, including the visible river and corners.
- **Scene / reference fidelity:** The dance, swinging earrings, drums and distant devas are present. The source photo’s disclosed halo and cinematic light are absent. The plan-disclosed #1 mismatch is present in the reference, while the candidate follows the plan’s canonical scene additions.
- **Character / deity contract:** Krishna reads blue, not human-brown; his forehead has a single pale diagonal stroke at approximately **x819–833, y90–104**. It is visibly a straight diagonal line, not a small U-shaped namam. The allowed forehead contract is bare or clearly U-shaped, so this is a visible contract defect.
- **Verdict: needs-fix.** The pale diagonal forehead mark is visible on the full figure and does not meet the permitted U-shaped mark.

### Stanza 2 — v006

- **Checksum / native size:** `daae8955774bca09ed9e063a0d9e572b2e1086db5ffd0247423c1eb388b01474`; 1672×941.
- **Independent visual review time (UTC):** `2026-11-28T11:32:45Z`.
- **Anatomy:** Krishna’s two arms and legs attach normally; Kaliya’s separate hoods belong to one connected serpent. No malformed face or extra limb is visible.
- **Faces:** Krishna’s face is intact and youthful.
- **Hands / feet:** Both hands show five fingers apiece and meet palm-to-palm. Both complete feet are in frame; I count five toes on each, including the foot pressing the raised hood (the foot/hood overlap is around x990–1118, y485–570). The joined hands at approximately **x877–936, y160–270** read unmistakably as a prayer/anjali pose, not a rhythmic clap.
- **Clothing / cast:** Yellow dhoti, muted red-orange shawl, low band, single feather and restrained painted ochre-gold necklace, armlets and bangles. No human warm-brown skin patch is applicable; the visible principal figure is Krishna.
- **Text / signature artifacts:** None visible.
- **Scene / reference fidelity:** The #2 reference’s extra arms are omitted, and the image has the required dance-on-hoods context. However, the planned rhythmic clapping is not depicted: the palms are held vertically together in prayer. The difference is clear at full-image size.
- **Character / deity contract:** Krishna reads matte blue, with two-arm/two-leg anatomy and no unpermitted forehead mark or crown.
- **Verdict: needs-fix.** The required rhythmic clap is replaced by a clearly different prayer gesture; this is a missing required action, not a small-scale ambiguity.

### Stanza 3 — v011

- **Checksum / native size:** `cb80eeee78cdeac6d5c70f02cea410ae57d4b516cdd6ebba59848be376502c61`; 1672×941.
- **Independent visual review time (UTC):** `2026-11-28T11:33:05Z`.
- **Anatomy:** Krishna stands on the hoods with attached arms and legs. Kaliya’s lowered multiple hoods remain attached to one coherent body. Three naga wives have distinct upper bodies and visibly attached individual tails; no duplicated faces, fused torsos or extra limbs are visible.
- **Faces:** Krishna and the three wives have intact distinct faces.
- **Hands / feet:** Krishna’s two open hands each show five digits; both feet show five toes each. The wives’ joined hands are small but clean at native scale; individual digits are not large enough to resolve reliably, which is not a defect.
- **Clothing / cast:** The wives wear modest wraps and painted ornaments. Sampled wife skin patch `(365,350)`, 18×18 px: median R-B **113**; visually warm brown, not orange. Krishna’s bare upper torso is ordinary male traditional dress.
- **Text / signature artifacts:** None visible in the water, shoreline, corners or foliage.
- **Scene / reference fidelity:** Surrendering wives and lowered hoods are clear; the river is dark blue with visible red-ochre streaks. The tint is more conspicuous than the word “subtle” in the plan but remains a river accent, with no gore or visible wounds. The #3 source is contextual and the candidate preserves the canonical surrender scene.
- **Character / deity contract:** Krishna is blue with a bare forehead and simple band/feather; the naga wives are natural warm brown with connected tails. No contract-level defect observed.
- **Verdict: pass.**

### Stanza 4 — v005

- **Checksum / native size:** `fe5ab2a870f81ca7407d22f3d66290fd03cdcc24d67bb95181d1010229831bf4`; 1670×942.
- **Independent visual review time (UTC):** `2026-11-28T11:33:07Z`.
- **Anatomy:** Krishna has two attached arms and legs. Three distinct naga wives each have one face, two arms and a continuous tail attached to the torso; Kaliya remains one subdued serpent. No fused bodies or extra limbs are visible.
- **Faces:** Krishna and each wife have clear, separate faces.
- **Hands / feet:** Krishna’s visible gesturing hand has five digits and his relaxed hand is attached with a natural outline; both feet show five toes. The wives’ joined hands are visible but too small for a dependable digit count at native size; no malformed digit is visible.
- **Clothing / cast:** Modest cream, red and olive wraps. Sampled wife skin patch `(355,370)`, 18×18 px: median R-B **119**; visually warm brown. Krishna’s necklace, armlets, bangles and earrings are painted ochre and restrained compared with the primary identity reference; not palace-like regalia.
- **Text / signature artifacts:** None visible.
- **Scene / reference fidelity:** Wives praise Krishna beside the subdued serpent; the source #4 flute is omitted as the plan requires. Krishna listens calmly.
- **Character / deity contract:** Krishna’s low band and one feather are present; forehead is bare; skin is blue. Wives’ forms and colors comply.
- **Verdict: pass.**

### Stanza 5 — v004

- **Checksum / native size:** `a9042410e0dcd016a690dc7c389a37e2bc4f3cfab94a6e154a8d3b451d677afa`; 1671×941.
- **Independent visual review time (UTC):** `2026-11-28T11:33:08Z`.
- **Anatomy:** Krishna stands on the bank with two attached arms and legs; both feet are clear of Kaliya. The bowed multi-hood serpent reads as one connected body. No duplicated or malformed figure is visible.
- **Faces:** Krishna and the visible serpent heads are intact.
- **Hands / feet:** Krishna’s two visible hands each have five digits; both feet are fully visible with five toes each.
- **Clothing / cast:** Krishna wears the prescribed yellow dhoti, muted red-orange shawl, simple low band and one feather. No warm-brown human patch is present because no human figure other than blue-skinned Krishna appears. **No naga wives are visible anywhere in the frame.**
- **Text / signature artifacts:** None visible.
- **Scene / reference fidelity:** The #5 source’s standing-on-Kaliya pose is correctly not copied: Krishna’s feet are lifted and the serpent bows. But the plan requires Kaliya’s praying wives beside him, and the full scene contains only Krishna and Kaliya; the required wife group is absent throughout the frame (notably the open water/scene area around the serpent at x500–1450, y300–850).
- **Character / deity contract:** Krishna’s blue skin and youthful form comply. Kaliya has one continuous body with multiple hoods.
- **Verdict: needs-fix.** The required praying naga wives are missing from the scene.

### Stanza 6 — v007

- **Checksum / native size:** `5d09e0415deb59a31ea7d0cca71b426d8021086768496cbeb6aeca96f5dd358e`; 1672×941.
- **Independent visual review time (UTC):** `2026-11-28T11:33:24Z`.
- **Anatomy:** Krishna’s limbs attach normally. Kaliya has three visible heads/hoods on one continuous body; the small group of three wives has separate torsos and tails attached to its own serpent bodies. No duplicated or fused figure is visible.
- **Faces:** Krishna, serpent heads and wives have distinct, intact faces; wife faces are small but readable.
- **Hands / feet:** Krishna’s extended open hand shows five digits; the lowered hand is attached. Both feet show five toes. The wives’ prayer hands are miniature at native size; digits are too small to resolve, with no visible defect.
- **Clothing / cast:** Wives are modestly dressed. Sampled wife skin patch `(610,470)`, 18×18 px: median R-B **128**; visually warm brown, not orange. Bare male upper torso is ordinary traditional dress.
- **Text / signature artifacts:** None visible.
- **Scene / reference fidelity:** Krishna gestures toward the distant island as the serpent family departs together. This follows the mapped #6 departure cue and does not invent a Garuda encounter.
- **Character / deity contract:** Krishna has blue skin, low band and single feather. Kaliya and the wives follow their one-body/attached-tail contracts.
- **Verdict: pass.**

### Stanza 7 — v003

- **Checksum / native size:** `53ae37e9083fb69f92960336aa6aadc5e70dd50c66a8511672b19429df90c1b9`; 1670×941.
- **Independent visual review time (UTC):** `2026-11-28T11:33:26Z`.
- **Anatomy:** Krishna embraces a gopa; his visible arms and both legs connect naturally. The small group of distinct gopas has ordinary two-arm anatomy; no repeated or fused person is visible. Cropped peripheral limbs at the mural edge belong to supporting figures and run naturally off the edge.
- **Faces:** Krishna and gopa faces are distinct. Tear streaks on the gopas read as tears, not stray text or marks.
- **Hands / feet:** Krishna’s visible hand contact is partly occluded by the embrace; no malformed digit is visible. Both Krishna feet show five toes. Visible open gopa gestures have natural five-digit silhouettes; smaller group details are not a defect.
- **Clothing / cast:** Muted traditional cowherd dress, with bare male upper torsos. Sampled gopa skin patch `(375,360)`, 18×18 px: median R-B **100**; visually warm brown, not orange. Krishna’s painted ochre necklace/armlets/bangles remain within the primary-reference ornament range.
- **Text / signature artifacts:** The unusable #7 reference is a screenshot with text; the candidate contains no text, interface elements, signature, logo or watermark.
- **Scene / reference fidelity:** At dusk, Krishna is reunited with the tearfully joyful gopas. The screenshot/image mismatch disclosed in the plan is present; the caption and canonical scene, rather than the screenshot text or blurred inset, are followed.
- **Character / deity contract:** Krishna’s one low band and feather, blue skin and youthful proportions comply; no forehead mark is visible.
- **Verdict: pass.**

### Stanza 8 — v003

- **Checksum / native size:** `af5d290cf70d1ce4fb980170c6c8b803db4ce957d1a678d01557308419933e08`; 1670×941.
- **Independent visual review time (UTC):** `2026-11-28T11:33:29Z`.
- **Anatomy:** Krishna sits with connected arms and legs; the visible foot is complete. Three sleeping gopas have coherent bodies and no visible extra or fused limbs. A peripheral sleeper continues off the lower-left mural edge naturally.
- **Faces:** Krishna’s calm face and the sleeping gopas’ faces are intact.
- **Hands / feet:** Krishna’s visible foot shows five toes. One sleeping gopa holds/rests against Krishna’s foot; the other sleeping figures’ visible hands and feet show no obvious anomaly. Small digits at the sleepers’ scale are observations, not defects.
- **Clothing / cast:** Gopas wear modest wraps/dhotis. Sampled gopa skin patch `(890,530)`, 18×18 px: median R-B **84**; visually warm brown, not orange. Krishna’s ornaments are painted ochre and within the primary-reference style.
- **Text / signature artifacts:** None visible in the fire line, grass, water, corners or clothing.
- **Scene / reference fidelity:** Deep indigo night, sleeping cowherds, refuge at Krishna’s feet and a narrow fire line around the far perimeter are all present. The #8 source’s disclosed omission of sleepers/refuge is corrected by the candidate. Fire stays peripheral and has no rays or shafts.
- **Character / deity contract:** Krishna is blue and youthful with a bare forehead; gopas appear as distinct people in traditional dress.
- **Verdict: pass.**

### Stanza 9 — v007

- **Checksum / native size:** `10fa83940c234482cfbf8e4a668d0476b1f5af0333b3ff85ae1a499cb72004812`; 1670×942.
- **Independent visual review time (UTC):** `2026-11-28T11:33:30Z`.
- **Anatomy:** Krishna has one face, two attached arms and a seated two-leg pose; no duplicated limbs or body fusion is visible. The three awakened gopas are separate and naturally formed.
- **Faces:** Krishna’s open mouth is intentional for the fire-drinking action and remains a single intact face. Gopa faces are distinct, with natural alarm expressions.
- **Hands / feet:** Krishna’s visible foot shows five toes. The foreground gopa’s two open hands each show five digits; the senior gopa’s raised hand is partly against his face, so not all digits are exposed. Joined hands on the right show no visible malformed digits.
- **Clothing / cast:** Gopas wear traditional muted wraps; bare male upper torsos are ordinary dress. Sampled gopa skin patch `(1005,450)`, 18×18 px: median R-B **111**; visually warm brown, not orange. Krishna’s layered ochre necklace and armlets resemble the allowed painted ornament in the primary reference; no forehead mark.
- **Text / signature artifacts:** None visible in the flames, ground, foliage, corners or clothing.
- **Scene / reference fidelity:** A single continuous fire stream enters Krishna’s open mouth and the awakened gopas call to him, addressing the #9 reference’s disclosed incomplete standing-in-fire action. However, the fire spreads across most of the upper frame (approximately **x570–1669, y0–490**) in very bright saturated red-orange and yellow. It reads as a dominant glowing mass, not the plan’s restrained painted ochre flames. This is conspicuous at full-image size and violates the scene-specific palette direction.
- **Character / deity contract:** Krishna’s blue skin and youthful anatomy comply; no extra head or limbs. The defect is the scene fire treatment, not Krishna’s color.
- **Verdict: needs-fix.** The broad, highly saturated fire is visibly outside the restrained-ochre scene contract.

### Stanza 10 — v002

- **Checksum / native size:** `0acc98152e46b62e934115aa6f52874cc9aa75b085e429f7e261ecd37e75f84e`; 1671×941.
- **Independent visual review time (UTC):** `2026-11-28T11:33:32Z`.
- **Anatomy:** Krishna is a single seated youthful figure with two attached arms and legs. The gopas are a small group of distinct people; no fused or duplicate body is visible.
- **Faces:** Krishna and the praising gopas have intact, distinct faces.
- **Hands / feet:** Krishna’s visible hands each show five digits; both visible feet show five toes. One open gopa hand has five digits; prayer hands are joined and show no obvious malformed digit.
- **Clothing / cast:** Traditional muted gopa dress, with ordinary bare male torsos. Sampled gopa skin patch `(825,365)`, 18×18 px: median R-B **74**; visually warm brown, not orange. Krishna’s painted ochre layered necklace, armlets and wrist ornaments are within the primary-reference range; no tall crown or forehead mark.
- **Text / signature artifacts:** None visible in the ground remnant, foliage, corners, clothing or water.
- **Scene / reference fidelity:** The #10 symbolic flute close-up and glowing lines are omitted. The candidate shows quiet aftermath and gopa praise, with a small ochre-brown ground remnant for the wordplay; no second Krishna or unrelated scene is present.
- **Character / deity contract:** Krishna’s deep blue skin, single band/feather and youthful anatomy comply. Gopa skin reads warm brown.
- **Verdict: pass.**

## Recommendation and inventory

Keep all ten candidates unapproved. Only stanzas 3, 4, 6, 7, 8 and 10 pass this independent exact-checksum review. Correct and submit new versions for stanzas 1, 2, 5 and 9; then obtain a fresh independent review bound to their new checksums and the plan/character bytes in force. This report does not update `art/approved/d056.json` and does not confer artwork approval.

Captain-call inventory raised by this review: **empty**. The already pending captain art approval remains the standing state and is not a call raised by this review.
