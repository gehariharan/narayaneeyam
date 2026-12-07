# Dasakam 91 landscape candidate review v2

Independent visual review against the frozen final plan, the bound character contracts, and the mapped numbered reference photos. This is checksum-bound review evidence only; it does not approve any artwork. All reviewed art remains unapproved.

## Scope, inputs, and method

Reviewed these six exact candidates from the read-only task worktree `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/19/narayaneeyam/`: S001 v006, S002 v005, S003 v006, S004 v005, S008 v005, and S009 v003. I viewed each full image at its native pixel dimensions, then examined focused crops of faces, hands, feet, bodies, and the crowded areas. Crop/enlargement outputs were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/.review-scratch/d091-review-v2/`; originals were not edited.

Commands/evidence:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d091-review-v2/expected.sha256'` returned `OK` for all six candidates. No candidate hash mismatch.
- `sha256sum` was run on each frozen contract and on the reference map and caption file; actual hashes are recorded below.
- `identify -format '%w %h'` recorded each full candidate's native dimensions. `magick <candidate> -crop <region> +repage <absolute scratch output>` created focused review crops; no in-place image operations were used.
- Skin measurements were computed from ImageMagick 8-bit RGB pixels with a short Python standard-library parser. Each listed patch is a skin-only region in the original candidate, using zero-based `x,y,width,height`; reported value is the median per-pixel `R-B` difference. I compared the numeric result with how the patch reads in the enlarged image.
- Reference photos were opened from `intake/D091/001.jpg`, `002.jpg`, `003.jpg`, `004.jpg`, `008.jpg`, and `009.jpg`, as mapped by the stanza entries in the plan and `content/sources/d091/reference-map.json`.

The requested `content/sources/d091/photo-captions.txt` does not exist in the task worktree. The captions file is present at `intake/D091/photo-captions.txt`; its actual hash is recorded below. The reference assessment and caption keys were also read from the frozen plan. The plan explicitly describes the reference deviations for S001, S002, S003, S004, S008, and S009; those deviations are present in the photos, and each candidate was judged on the other requirements too.

### Actual SHA-256 values of files read

| File | SHA-256 |
|---|---|
| Frozen final plan `data/d091-production/review-contract-v2/art/plans/d091.json` | `0b88fde72df85fcb24fedab9662b67256605d5c5f520e722ce5b21dea1cce918` |
| Frozen series bible `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen Bhattathiri contract `.../characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| Frozen Krishna v002 contract `.../characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Frozen sages contract `.../characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| Frozen series skin amendment `.../art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Frozen legacy Krishna contract `.../characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `content/sources/d091/reference-map.json` | `aa618c635e7e630a67ce46ccc6b5f8bb151790ac537bd27f341c8a49545fbe7b` |
| Present captions file `intake/D091/photo-captions.txt` | `a76705553edbe6098d318fdd03326e1ed334e5bbcf92581e995d741132ebd589` |

The plan's selected stanza entries are at lines 41 (S001), 90 (S002), 139 (S003), 188 (S004), 384 (S008), and 433 (S009). The corresponding mapped photo paths are at `content/sources/d091/reference-map.json` lines 14, 25, 36, 47, 91, and 102. The bound Krishna v002 forehead, crown, costume, and anatomy rules are at its lines 8–15 and 53–60. Bhattathiri's face, warm-brown skin, hair, and dress contract is at `characters/bhattathiri/character.json` lines 14–29. The skin amendment is at `series-amendment-v001.json` lines 8–14; it supersedes older numeric ceilings for this bound plan. Under the task's captain rules, skin above about 145 fails, and values up to about 140–145 pass only if the image still visibly reads as warm brown. The sages contract describes their appearance and anatomy at `characters/sages/character.json` lines 4–20; it does not disclose forehead marks.

## Candidate findings

### S001 v006 — pass

- **Inspection finished:** 2026-12-07T02:58:14Z.
- **Candidate:** `artifacts/d091/s001/landscape/candidate-v006.png`; 1670 × 941 px; verified SHA-256 `0117fec5bf796672864d1860875bd65b99143751fa898709cf400257e15c647f`.
- **Anatomy:** Bhattathiri and Krishna each have one face, two attached arms, and two legs with coherent proportions. No malformed or duplicated person or creature is visible.
- **Faces:** Both faces are legible and undistorted. Bhattathiri's closed eyes and ash/central mark match his contract. Krishna's mark is a small U-shaped namam and is allowed by the bound v002 contract and captain rule.
- **Hands/feet:** Krishna's raised open hand shows four fingers and a thumb (5 digits); his lowered hand's visible fingers are attached. Both Krishna feet show five toes each. Bhattathiri's lowered open hand shows five digits; his bead-holding hand is curled around the beads, not a visible open palm. His two visible feet each show five toes. No visible digit error.
- **Clothing and cast:** Krishna's yellow dhoti, muted red-orange shawl, low band and single feather are within contract; restrained ornaments are permitted. Bhattathiri has the cream dhoti, sacred thread and beads. Bare male torso is ordinary traditional dress. No exposed or sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including in the ground, foliage, and corners.
- **Scene/reference fidelity:** Photo 001 shows a woman worshipping Krishna's feet; the plan limits it to that central worship relationship and calls for Bhattathiri and the forest path instead. That disclosed difference is present. The candidate shows Bhattathiri walking steadily with closed eyes and prayer beads toward seated Krishna, with the winding path and bare feet visible; it follows the plan's composed devotional reading.
- **Character/deity contract and skin:** Krishna reads as deep matte blue, with youthful proportions and the required low band/one feather. Bhattathiri's skin reads orange/copper, not warm brown. Skin-only patch at original `(330,300,36,36)` has median `R-B = 151`; the value exceeds the captain's upper tolerance and the hue is visibly orange. This is a genuine, full-image-visible contract defect. No other character-contract defect found.
- **Verdict: needs-fix.** The orange/copper skin affects the prominent foreground torso and is apparent at full image size; the patch is not a tiny or ambiguous detail.

### S002 v005 — pass

- **Inspection finished:** 2026-12-07T02:47:09Z.
- **Candidate:** `artifacts/d091/s002/landscape/candidate-v005.png`; 1670 × 942 px; verified SHA-256 `326e36a8af7d53f70b93528fce75d9351a6b8cfa616fa09bab50f48b62019b02`.
- **Anatomy:** Bhattathiri, Krishna, and the two distant figures have coherent, connected anatomy. No duplicate or malformed person or creature is visible. The distant people's details are miniature and not resolvable at native scale; nothing visible there is wrong.
- **Faces:** Bhattathiri and Krishna have clear, proportionate faces. Bhattathiri's ash and central mark are contract details; Krishna's small U-shaped namam is allowed.
- **Hands/feet:** Bhattathiri's joined hands show five digits on each hand. Krishna's open receiving hand shows four fingers and thumb (5); his other visible hand has five attached fingers. Both Krishna feet show five toes each. The two distant figures' digits are too small to resolve, which is not a defect under the miniature rule.
- **Clothing and cast:** Krishna's yellow dhoti, red-orange shawl and low band/feather fit. Bhattathiri's cream dhoti, sacred thread and beads fit. Two anonymous people are distant on an ordinary path without caste markers or a hierarchy tableau. Bare male torso is ordinary traditional dress.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible on the courtyard, path, basket, or corners.
- **Scene/reference fidelity:** Photo 002 shows a person immersed in water before a radiant Krishna. The plan discloses that this only supports devotion/surrender and requires a quiet daily-life offering. That difference is present; the candidate shows joined hands, work basket, Krishna receiving the offering, and two distant ordinary people as planned.
- **Character/deity contract and skin:** Krishna reads as deep matte blue; his ornaments are restrained and his forehead mark is a small U. Bhattathiri reads as warm brown. Skin-only patch `(305,445,36,36)` has median `R-B = 137`; it remains visibly warm brown and is within the captain's allowed upper range. No other contract defect found.
- **Verdict: pass.**

### S003 v006 — pass

- **Inspection finished:** 2026-12-07T02:47:23Z.
- **Candidate:** `artifacts/d091/s003/landscape/candidate-v006.png`; 1670 × 941 px; verified SHA-256 `e9f5dc1d92adba338c7ad1fd03c647ab3a4092d4188bb7b2675b46bcd94c1b24`.
- **Anatomy:** Bhattathiri and Krishna have coherent, attached anatomy and proportionate faces/bodies. No malformed or duplicated person or creature is visible.
- **Faces:** Both faces are legible. Bhattathiri's ash and central mark are disclosed; Krishna's small U-shaped mark is permitted.
- **Hands/feet:** Bhattathiri's joined hands show five digits per hand. Krishna's open, upward-facing hand shows four fingers and a thumb (5); the other visible hand has five attached fingers. Krishna's feet show five toes each. Bhattathiri's crossed/partly covered feet are small in the image; the few visible toe shapes are too small to count reliably, and none visibly malformed.
- **Clothing and cast:** Krishna's contract clothing, low band and single feather are present. Bhattathiri's cream dhoti, sacred thread and modest beads are present. Bare male torso is ordinary traditional dress. No additional cast or exposed/sexualized framing.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible in the mural, water, ground, or corners.
- **Scene/reference fidelity:** Photo 003 depicts a radiant flute-playing Krishna over a meditating figure in a cosmic cloudscape. The frozen plan explicitly rejects those rays/clouds and instead uses duality/Maya imagery. That deviation is present. The candidate depicts prayer before Krishna, reflective forms in the pool, and a dark winding bank without rays or a second Krishna; the repeated lotus/pot reflections remain objects/reflections, not duplicate people or deities.
- **Character/deity contract and skin:** Krishna reads deep matte blue and has a low band with one upright feather. Bhattathiri reads warm brown. Skin-only patch `(150,480,36,36)` has median `R-B = 145`; it is at the stated edge but still reads as warm brown in the enlarged torso/face, so it passes under the captain's explicit 140–145 appearance-conditioned rule. No other contract defect found.
- **Verdict: pass.**

### S004 v005 — needs-fix

- **Inspection finished:** 2026-12-07T02:53:34Z.
- **Candidate:** `artifacts/d091/s004/landscape/candidate-v005.png`; 1670 × 942 px; verified SHA-256 `ea58e7517523ed91f46b5ea45c222cae94847e0ea84ad53b4911f5142b436065`.
- **Anatomy:** Five people are distinct and connected; no fused or duplicated bodies, malformed faces, or animal anatomy is visible. The small Krishna shrine figure is a miniature, not a second physical Krishna.
- **Faces:** Faces are legible and proportionate. Bhattathiri's forehead ash/central mark are disclosed. Three other devotees have clearly visible horizontal white ash marks on their foreheads that the scene plan and character contracts do not disclose: the bun-haired devotee behind Bhattathiri (native image approx. x=245–290, y=270–295), the speaking bearded elder (approx. x=1090–1135, y=275–300), and the far-right devotee (approx. x=1450–1495, y=355–385). These bright forehead strokes are readily visible at full size and violate the instruction that an undisclosed human-face mark is a defect.
- **Hands/feet:** The speaker's raised open hand shows four fingers plus thumb (5), and his resting hand shows five fingers. The far-right devotee's joined hands visibly have five digits per hand. Other visible hands are either folded/partly occluded or too small for reliable digit counts; no visible malformed digit. Cross-legged feet are partly covered by dhotis; visible toes are small but show no wrong anatomy.
- **Clothing and cast:** Bhattathiri is clean-shaven with a small tuft, sacred thread, cream dhoti and restrained beads. Other men wear ordinary ascetic/dhoti clothing; bare male torsos are traditional dress, not a defect. The elder speaker and a few listeners are appropriate to the scene. No exposed/sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo or watermark is visible in foliage, ground, shrine, or corners.
- **Scene/reference fidelity:** Photo 004 shows Krishna amid many devotees in a temple-town setting; the plan discloses this broad thematic fit and requires a smaller listening exchange. The candidate follows that scene with Bhattathiri listening beneath a broad tree and a small Krishna shrine image. The shrine is more architecturally ornate than the requested simple image, a minor fidelity observation rather than the verdict defect.
- **Character/deity contract and skin:** Krishna's small shrine depiction is too small for detailed facial/ornament inspection but shows blue skin, yellow/red-orange costume and one feather; no non-U mark is resolvable. Skin-only Bhattathiri patch `(525,460,36,36)` has median `R-B = 116` and reads warm brown. The prominent foreground Krishna depiction has no visible anatomy or head/arm contract violation.
- **Verdict: needs-fix.** The three undisclosed, high-contrast forehead markings are specifically visible in the regions above; a viewer would notice them in the full image.

### S008 v005 — pass

- **Inspection finished:** 2026-12-07T02:51:48Z.
- **Candidate:** `artifacts/d091/s008/landscape/candidate-v005.png`; 1671 × 941 px; verified SHA-256 `d707e44f312611b1470895dcf046f18721d86a38cecf0eb417d515b5cb97263f`.
- **Anatomy:** Bhattathiri and the two nearby men have distinct connected bodies and ordinary proportions. No malformed or duplicated human/creature is visible. The distant standing man is a distinct figure, not a duplicate.
- **Faces:** Foreground faces are legible and not malformed. Bhattathiri's ash and central mark are disclosed. No additional face mark is visible on the two nearby men. The small Krishna shrine painting is a devotional image, not another physical Krishna; its face is too small for fine facial detail, with no visible contract violation.
- **Hands/feet:** Bhattathiri's flower-offering hand shows five digits; his other hand is occluded by the side-on pose. The center friend's knee-resting hand shows five digits; his hand on the villager's shoulder shows five fingers. The villager's open hand shows four fingers and thumb (5); his raised hand touches his hair and its digits are partly hidden. On the center friend, both visible feet show five toes each. The villager's visible foot shows five toes; Bhattathiri's partially exposed foot and the distant man's feet are small, with digits not all resolvable at image scale and no visible defect.
- **Clothing and cast:** Krishna is depicted only within the shrine painting; Bhattathiri's cream dhoti, sacred thread and beads fit. The other men wear ordinary dhoti/shoulder-cloth dress; bare male torsos are traditional dress. The villager receives a friendly gesture; the distant arms-crossed figure remains apart. No exposed/sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo or watermark is visible in the carved shrine, river, ground, vegetation, or corners.
- **Scene/reference fidelity:** Photo 008 is a four-scene devotional collage; the plan discloses that it is context only and requires one recomposed scene. That deviation is present. The candidate is one continuous scene with flower offering, a listening devotee, a kind gesture to a confused villager, a distant unengaged figure, and Krishna shown as a shrine painting. The shrine carvings are more elaborate than the plan's word “simple,” but the action and cast match and the architectural detail is not a character-regalia defect.
- **Character/deity contract and skin:** Skin-only Bhattathiri patch `(505,410,36,36)` has median `R-B = 95` and visibly reads as warm brown. The small painted Krishna uses deep blue and a low band/one feather; detail is miniature. No elaborate crown, disallowed forehead mark, or excessive Krishna ornament is visible.
- **Verdict: pass.**

### S009 v003 — needs-fix

- **Inspection finished:** 2026-12-07T02:55:12Z.
- **Candidate:** `artifacts/d091/s009/landscape/candidate-v003.png`; 1670 × 941 px; verified SHA-256 `f05b80e6ffc82f0a0831db63b021f7f54be81f3dbbfd470b1adc954abb8ef405`.
- **Anatomy:** Krishna, Bhattathiri, the foreground siddha-yogi, and the seated sages have recognizable, connected anatomy. No malformed or duplicated person/creature is visible. The smaller background people are too small for finger/toe inspection; nothing visible there is wrong.
- **Faces:** Krishna's forehead mark is clearly a modest U-shaped namam and is allowed. Bhattathiri's ash/central mark is disclosed. The elderly siddha-yogi at left has prominent horizontal white forehead stripes (native image approx. x=210–255, y=350–385); the white-haired seated sage at right has similar stripes (approx. x=1400–1450, y=435–470). Those marks are not disclosed by the scene plan or the sages contract. They are visible in the full image and enlarged heads crop, so they are defects under the captain's mark rule.
- **Hands/feet:** Krishna's open hand extended toward Bhattathiri shows four fingers and thumb (5), and his hanging hand's visible digits are attached; both feet show five toes each. Bhattathiri's joined hands show five digits per hand; his kneeling feet are partly covered and no malformed toes are visible. The elderly yogi's raised open hand shows four fingers plus thumb (5); the hand resting on his knee has five visible fingers. Seated sages' hands/feet are partly overlapped and small; no wrong visible digits.
- **Clothing and cast:** Krishna wears a yellow dhoti, red-orange shawl, simple low band and one feather; proportions are youthful and ordinary. Bhattathiri wears his cream dhoti, sacred thread and beads. The yogi and seated sages wear ordinary cream/saffron ascetic cloth; their bare male torsos are traditional dress. The plan asks for one elderly siddha-yogi; that figure is present. Additional seated sages and small background people are an extra cast observation, not malformed duplicates. No exposed/sexualized framing.
- **Text/signature artifacts:** No text, signature, logo or watermark is visible in the river, branches, ground, or corners. No light shaft is present.
- **Scene/reference fidelity:** Photo 009 is a silhouette walking through a web toward a bright opening, with no Lord, feet, devotee or yogi. This disclosed deviation is present. The candidate recomposes as tangled branches and winding river forms, with Krishna central, Bhattathiri kneeling at his feet, and the speaking yogi beside him. The additional seated audience is not required but does not obscure the planned focal scene.
- **Character/deity contract and skin:** Krishna reads as deep matte blue and has the required low band and single upright feather. His forehead mark is U-shaped and permitted. Bhattathiri skin-only patch `(625,505,20,20)` has median `R-B = 137` and visibly reads warm brown. No other crown, clothing, or anatomy defect found. The undeclared marks on the yogi and white-haired sage remain the verdict defect.
- **Verdict: needs-fix.** The two uncontracted horizontal forehead marks are high-contrast and visible in the full image at the regions above.

## Summary and approval state

| Stanza/version | Verified SHA-256 (prefix) | Verdict | Finding |
|---|---|---|---|
| S001 v006 | `0117fec5bf79…` | needs-fix | Warm skin patch R-B 151; visibly orange/copper and above allowed maximum. |
| S002 v005 | `326e36a8af7d…` | pass | No visible defect; brown skin patch R-B 137 reads warm brown. |
| S003 v006 | `e9f5dc1d92ad…` | pass | No visible defect; patch R-B 145 still reads warm brown under captain's appearance-conditioned tolerance. |
| S004 v005 | `ea58e7517523…` | needs-fix | Three undisclosed forehead ash marks on other devotees. |
| S008 v005 | `d707e44f3126…` | pass | No visible defect; coherent single scene and warm-brown skin. |
| S009 v003 | `f05b80e6ffc8…` | needs-fix | Undisclosed forehead ash marks on the elderly yogi and a seated sage. |

No artwork approval is granted or implied. **Captain-call inventory for this review: empty.** The pending captain art approval is the standing state; these independent findings raise no separate captain decision.
