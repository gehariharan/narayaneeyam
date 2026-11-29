# D053 landscape independent visual review

## Scope and method

I independently reviewed the ten selected landscape candidates, each at native resolution and in a focused detail crop, against the exact frozen D053 plan and its bound character contracts. I also inspected the mapped numbered reference photographs `001.jpg` through `010.jpg`, the corresponding caption text and canonical chapter scenes. Numbered references and candidates were read-only. Temporary detail crops were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/.review-scratch/d053/`.

The expected list was verified exactly as supplied with `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d053-review-e/expected.sha256'`; every listed candidate, contract, reference-map and caption checksum returned `OK`. I also generated the numbered-reference check list from `reference-map.json` with `jq` and checked it using `sha256sum -c`; all ten local references returned `OK`. The OneDrive numbered-reference set was present and all ten copies returned `OK` against the map's expected hashes.

Candidates were opened individually with `view_image` at their native `identify` dimensions (all approximately 1672 × 941). Detail views were made with ImageMagick `convert -crop` to explicit absolute paths under the scratch directory, then opened individually. Skin medians below are mechanically measured median `(R-B)` across 400 pixels in a 20 × 20 skin-only patch of the listed candidate at native coordinates (origin at top left). I checked visible hand digits and feet at enlarged native crops. The small flying jackals and distant figures in stanza 8 are noted at their actual image scale; no unresolved ambiguity was treated as a pass.

Commands used included:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d053-review-e/expected.sha256'`
- `sha256sum <frozen plan and contract files> <reference-map.json> <photo-captions.txt>`
- `jq -r '.references[] | "\\(.sha256)  <reference-root>/\\(.path)"' reference-map.json | sha256sum -c`
- `identify -format '%f %wx%h %[channels]\\n' <candidate files>`
- `convert <candidate> -crop <native region> +repage <absolute scratch output>` and `view_image` on each full candidate and detail view.

No approval manifest or project file was changed. No artwork approval is inferred or granted by this review.

## Exact-byte review context

Every expected hash below matched the bytes actually read. The frozen plan and the bound versioned character sheet are the review basis; the selected artwork remains unapproved.

| File read | Actual SHA-256 |
|---|---|
| `review-contract-e/art/plans/d053.json` (final plan) | `1876e55287312db942041d77948ce3f470f1267f7e1a4b10e512739f7a9f5a7f` |
| `review-contract-e/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `review-contract-e/art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| `review-contract-e/art/bible/characters/d053-dhenuka-donkey/character.json` | `21eb7925151668262e2aac970ad0c4bc2d5e1161127f7d88b50ff6267bb15dcd` |
| `review-contract-e/art/bible/characters/d064-varuna/character.json` | `86d8c71fa5d46c86863d527f756c53fa998512ce1ec15ef82ee73b5e720f7e3e` |
| `review-contract-e/art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `review-contract-e/art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `review-contract-e/art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `review-contract-e/art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `review-contract-e/art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `review-contract-e/art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d053/reference-map.json` | `40effcd372ff53ac80bf80b5b392e44d40b2193981152aa7f6f29d69e8b9ac88` |
| `intake/D053/photo-captions.txt` | `5f4e10aadfa8c615092fb6ae1a6177724c233d638f1dc325ccf0cfc1499167e0` |
| Read-only canonical `content/daskams/d053.json` | `ddfb86b710b0ef59a167649505704607b70477a94ccd9f4f157b5dea22186195` |

Relevant plan anchors are the stanza scene briefs at `art/plans/d053.json:39-558`, including skin/digit criteria at line 34, S4 waist-up framing at line 216, S6 hand/jackal anatomy at line 329, S7 Varuna scene at line 385, S8 cast/composition at line 442, and S10 required welcome at lines 548-554. Relevant character anchors include series style at `art/bible/series.json:4-6`, Krishna v002 visual bible at `characters/krishna-vrindavan-youth/character-v002.json:6-14`, Balarama at `characters/d072-balarama-vraja-youth/character.json:13-22`, Varuna at `characters/d064-varuna/character.json:7-16`, Dhenuka at `characters/d053-dhenuka-donkey/character.json:11-20`, boys at `characters/d046-cowherd-boys/character.json:10-25`, gopas at `characters/gopas/character.json:15-31`, and devas at `characters/devas/character.json:12-20`.

The mapped reference SHA-256 values are recorded in `content/sources/d053/reference-map.json:12-123`; local and present OneDrive copies all matched. Mapped context: stanzas 1–4, 6 and 8 correspond to their numbered caption scenes; stanza 5's caption interpretation is explicitly superseded by the canonical actor (Balarama); stanza 7's caption interpretation of the Jambuka name differs from the canonical stanza; stanza 9's numbered painting shows cattle while its caption and stanza describe fruit carried home; stanza 10's numbered painting shows a mother offering butter indoors while the caption and stanza describe a village welcome and sweet fruit. These disclosed differences are judged below without silently changing the source.

## Candidate findings

Review completion time for each independent exact-version check: **2026-11-28T11:55:55Z**. Each verdict applies only to the exact checksum shown.

### Stanza 1 — v008

- **Candidate:** `artifacts/d053/s001/landscape/candidate-v008.png`
- **SHA-256:** `0d7f69c16492c4535fb437dc1ab6eaa794a5d131a3a21f9b7ce759c477429352`
- **Anatomy:** One youthful Krishna with two attached arms. The five cattle/calf forms are distinct and coherent; his lower body is concealed as the plan requires.
- **Faces:** Krishna has one calm, intact face; no duplicated or malformed face is visible.
- **Hands/feet:** The single gesturing open hand at approximately `(920, 355)` shows one thumb and four fingers. No feet are shown, matching the scene plan.
- **Clothing and cast:** Yellow dhoti, muted red-orange shawl, low band and one peacock feather; no other human figure. Several cows and a calf are present.
- **Text/signature artifacts:** None visible in the corners, foliage, grass or ground.
- **Scene/reference fidelity:** The #1 reference is Krishna with cattle and a calf. This candidate follows the herding transition and re-composes the scene rather than copying the reference's flute pose or glossy finish.
- **Character/deity contract:** Krishna reads as youthful, deep matte blue and bare-foreheaded, with ordinary anatomy and restrained ornaments. No warm-brown human is present to sample.
- **Verdict: pass.**

### Stanza 2 — v007

- **Candidate:** `artifacts/d053/s002/landscape/candidate-v007.png`
- **SHA-256:** `2b5a6dafee9e549d4df162aa8e098f705ce1f16e182e2973fe9ce4fa052d5554`
- **Anatomy:** One human figure, Krishna, with two attached arms; herd anatomy is coherent. His lower body is concealed by cattle.
- **Faces:** One intact Krishna face; no duplicate or malformed face.
- **Hands/feet:** The open guiding hand around `(1090, 440)` has one thumb and four fingers. No feet are shown, as required.
- **Clothing and cast:** Krishna's yellow dhoti and red-orange shawl are partly visible; the herd includes adult cows and a calf. No other person or deity appears.
- **Text/signature artifacts:** None visible, including in the river, ground and corners.
- **Scene/reference fidelity:** The #2 reference is a crowded divine/cattle scene. The plan discloses that this image supplies cattle context only and calls for Krishna as the sole human. The candidate observes that direction and includes a stream and fertile pasture.
- **Character/deity contract:** Krishna is deep matte blue with dark curls, a simple band and one feather; forehead is bare. No warm-brown human is present to sample.
- **Verdict: pass.**

### Stanza 3 — v017

- **Candidate:** `artifacts/d053/s003/landscape/candidate-v017.png`
- **SHA-256:** `dad66f4621df60cc9993285c6be82a11a9fad833bfd2c4a1d4defd64fa2a4f72`
- **Anatomy:** Krishna, the warm-brown elder youth and three other companions have attached limbs and ordinary silhouettes. Lower legs and feet disappear naturally behind foreground grass. No duplicated body is visible.
- **Faces:** Krishna and four companions have distinct, intact faces; the elder youth is readable by his blue-toned dhoti and light upper cloth.
- **Hands/feet:** The open hands at approximately `(1040, 565)` (Krishna) and `(1330, 360)` (right-side companion) each show a thumb plus four fingers. The other visible hands are closed at the chest or strap. No feet are shown under the grass.
- **Clothing and cast:** Modest cowherd wraps; the blue-dhoti youth is distinct from blue-skinned Krishna. Small group is consistent with the forest-entry scene.
- **Text/signature artifacts:** None visible in the grass, path, foliage or corners.
- **Scene/reference fidelity:** The #3 reference shows Krishna and Balarama at a forest edge. This candidate depicts the brothers and a few companions entering the tāla grove, as planned.
- **Character/deity contract:** The warm-brown youth reads copper-orange in the full image. A 20 × 20 skin-only cheek patch at `(515,335)` measures median **R-B = 155**, above the captain's 145 ceiling; another skin patch at `(400,500)` measures **157**. The prominent orange/copper appearance fails independently of the numeric overage. Krishna remains deep blue with one face and the permitted low band/feather.
- **Verdict: needs-fix.** The orange/copper skin is visible on the prominent youth at approximately `(430,270)-(610,560)` and would be noticed at full-image size; the plan and character contract require warm brown.

### Stanza 4 — v016

- **Candidate:** `artifacts/d053/s004/landscape/candidate-v016.png`
- **SHA-256:** `8421f989ea818d772e706a9f8eb56d6a49a28dabd1eec8d8498510734b7e0a78`
- **Anatomy:** Balarama grips the palm and the single donkey-form Dhenuka is coherent with four visible legs and one tail. Krishna has two attached arms; his lower garment extends below the waist, but no legs or feet are visible.
- **Faces:** Balarama, Krishna and Dhenuka each have one intact face/head; no duplicate or malformed face.
- **Hands/feet:** Balarama's visible tree grip has a thumb and four fingers around the trunk. No human feet are visible, as required by the plan. Krishna’s yellow dhoti is partly outside the lower frame, but no leg, foot or other key extremity is cut off.
- **Clothing and cast:** Balarama wears simple blue-toned lower cloth and light upper cloth; Krishna wears yellow and red-orange. One donkey only; no gore.
- **Text/signature artifacts:** None visible on the ground, falling fruit, foliage or corners.
- **Scene/reference fidelity:** The #4 photo shows palm shaking, falling fruit and the donkey. The candidate has that full scene and a clear falling-fruit arc.
- **Character/deity contract:** A Balarama skin-only 20 × 20 patch at `(210,290)` measures median **R-B = 137** and reads warm brown. Krishna is deep blue with the single feather and simple band.
- **Verdict: pass.** The human legs and feet remain outside the frame as required; the lower edge crosses only the dhoti fabric, not a visible key extremity.

### Stanza 5 — v008

- **Candidate:** `artifacts/d053/s005/landscape/candidate-v008.png`
- **SHA-256:** `4146eea06fdc1fbcb1cd3374371ad3cb307eb06c1e305929236e1d0d96c1360a`
- **Anatomy:** Balarama's two arms connect to the torso and end in separate open hands. The single airborne donkey has a coherent body, four legs and one tail; no graphic injury. Krishna has two attached arms.
- **Faces:** Balarama, Krishna and donkey have intact, single faces/heads; no duplicate.
- **Hands/feet:** Both visible open Balarama hands show one thumb and four fingers each. Krishna's folded hands are partly occluded in his thoughtful pose. No feet are visible at this torso-height framing.
- **Clothing and cast:** Balarama is a warm-brown youth in light cloth and blue lower wrap; Krishna is blue-skinned in yellow and red-orange. Only the two brothers and one donkey appear.
- **Text/signature artifacts:** None visible in the palms, ground or corners.
- **Scene/reference fidelity:** The #5 reference depicts Dhenuka thrown and the plan's canonical reading places Balarama as actor; this candidate clearly shows Balarama throwing while Krishna watches. The caption's devotional cow-protection interpretation is preserved as commentary, not staged in place of the canonical action.
- **Character/deity contract:** Balarama's skin-only 20 × 20 cheek patch at `(250,430)` measures median **R-B = 128** and reads warm brown. Krishna's skin, simple band and feather fit v002; no disallowed forehead mark or palace-like ornament.
- **Verdict: pass.**

### Stanza 6 — v005

- **Candidate:** `artifacts/d053/s006/landscape/candidate-v005.png`
- **SHA-256:** `4ac647df42451a948831b35db41d372e7ba8a9020a1363621b558afa542b4cb0`
- **Anatomy:** Krishna and Balarama each have two attached arms; exactly two separate jackals are present. Each reads as a quadruped with one head, ears and tail, with no human-like or fused limbs. Small feet on the airborne jackals are visible but too small for reliable toe counts at native size; nothing visibly wrong at that scale.
- **Faces:** Both brothers and both jackals have distinct intact faces/heads; no duplicated person or creature.
- **Hands/feet:** Each brother's raised open hand (Balarama near `(470,390)`, Krishna near `(1100,390)`) shows one thumb and four fingers. Human legs and feet are out of frame as required.
- **Clothing and cast:** Balarama reads warm-brown and wears light cloth over blue lower cloth; Krishna is blue, yellow and red-orange. No extra people or animals.
- **Text/signature artifacts:** None visible in canopy, ground, palm trunks or corners.
- **Scene/reference fidelity:** The #6 reference shows brothers throwing jackal attendants among palms; the candidate shows exactly two jackals arcing separately like fruits.
- **Character/deity contract:** Balarama's skin-only 20 × 20 chest patch at `(310,580)` measures median **R-B = 125** and reads warm brown. Krishna's youthful blue identity and permitted headband/feather hold.
- **Verdict: pass.**

### Stanza 7 — v012

- **Candidate:** `artifacts/d053/s007/landscape/candidate-v012.png`
- **SHA-256:** `407b30b7ebde5ece90465c029ff2d5ed1190017c55008eeeedcf169d21496a6f`
- **Anatomy:** Krishna has two attached arms; Varuna has one face, two arms and natural adult proportions. Two complete separate jackals are on the grove side. Varuna's lower legs and feet are covered by his garments.
- **Faces:** Krishna and Varuna each have one intact face; Varuna's worried expression is clear. Both jackal heads are distinct and intact.
- **Hands/feet:** Krishna's open hand at approximately `(535,425)` shows one thumb and four fingers. Varuna's chin and knee hands are bent/resting, with no malformed digit visible; his feet are covered. No other human feet appear.
- **Clothing and cast:** Varuna has modest cream and blue-green court clothing and a simple band, without weapon, crocodile throne or extra attendants. Krishna wears the expected cowherd clothes.
- **Text/signature artifacts:** None visible in water, court, ground or corners.
- **Scene/reference fidelity:** The numbered reference depicts a more elaborate multi-armed Varuna on a mount; the plan expressly calls for the restrained two-armed water court, which the candidate follows. The plan/map also discloses the caption's Jambuka-name interpretation difference; the scene depicts Varuna alarmed by the jackal homonym without asserting that the name is unknown.
- **Character/deity contract:** Varuna's 20 × 20 face patch at `(1330,180)` measures median **R-B = 127** and reads warm brown. Krishna is deep matte blue with ordinary anatomy; no unapproved deity attributes appear.
- **Verdict: pass.**

### Stanza 8 — v011

- **Candidate:** `artifacts/d053/s008/landscape/candidate-v011.png`
- **SHA-256:** `a1708a23860766674039b1deacf3dd5bde56cab72432d24868c06f36cf73c342`
- **Anatomy:** Krishna, Balarama, exactly two cowherd boys and exactly two devas are distinct. All visible arms attach naturally; foreground foliage hides legs and feet as planned. No fused or duplicate people.
- **Faces:** Krishna laughs while eating; all four foreground faces are distinct and intact. The two distant adult devas have separate faces.
- **Hands/feet:** Krishna's open hand on his chest shows one thumb and four fingers; his fruit-holding hand shows three fingers and a thumb, with its fourth finger naturally occluded by the fruit. The right-side boy's open presenting hand has a thumb and four fingers. The other child's cheek-resting hand is partially occluded; no wrong digits are visible. Devas' folded hands are not open hands. No feet are shown.
- **Clothing and cast:** Balarama is warm-brown and distinct in simple light cloth; two boys wear modest wraps. The two devas wear modest painted crowns and cream/ochre/maroon dress, with two arms each. Krishna's ornaments remain a simple band and feather.
- **Text/signature artifacts:** None visible in palm fruit, foliage or corners.
- **Scene/reference fidelity:** The #8 reference contains a much larger gathering; the plan specifies two boys and two witnessing devas, and the candidate uses that reduced cast while showing Krishna eating a ripe tāla fruit.
- **Character/deity contract:** Balarama's 20 × 20 torso patch at `(410,470)` measures median **R-B = 123**; a boy's skin-only patch at `(1260,500)` measures **R-B = 135**. Both read warm brown. Krishna remains deep blue; devas have two arms and no elaborate regalia.
- **Verdict: pass.**

### Stanza 9 — v007

- **Candidate:** `artifacts/d053/s009/landscape/candidate-v007.png`
- **SHA-256:** `4bdf80a0959aa37929d11297b3638ee9216f884b129225aa99ab87378dccdb74`
- **Anatomy:** Krishna and four distinct boys walk home. Basket/fruit loads contact their hands and no body is fused or duplicated. All five figures have coherent limbs and proportions.
- **Faces:** Five separate intact faces; the boys' hair and expressions vary, with no duplicated face.
- **Hands/feet:** Hands are carrying baskets or securing fruit rather than open; contacts are visibly joined. All ten visible feet show five toe marks at the focused lower crop; both Krishna feet are individually clear with five toes each. No foot is cut by the frame.
- **Clothing and cast:** Krishna wears yellow and muted red-orange; boys wear modest village wraps. No unrequested adult or deity appears.
- **Text/signature artifacts:** None visible in the dusk sky, ground, vegetation, houses or corners.
- **Scene/reference fidelity:** Disclosed mismatch is present: photo `009.jpg` depicts Krishna among cattle, while the caption and canonical stanza describe fruit carried home. The candidate follows the plan's fruit procession with honey-like drips and village homes, not the mismatched cattle painting.
- **Character/deity contract:** A skin-only 20 × 20 cheek patch on the left fruit carrier at `(345,465)` measures median **R-B = 130** and reads warm brown. Krishna is deep matte blue with a simple band/feather and ordinary anatomy.
- **Verdict: pass.**

### Stanza 10 — v008

- **Candidate:** `artifacts/d053/s010/landscape/candidate-v008.png`
- **SHA-256:** `b473b933da4a9fc1ac9683cd90f91f3f551c67240625e68db7d1287211473bce`
- **Anatomy:** Krishna and three youths have attached arms and legs; no malformed or fused bodies. The far-left peripheral youth naturally runs partly off the mural edge. No obvious digit or toe defect is visible.
- **Faces:** Krishna and the three companions have distinct intact faces. No duplicated face.
- **Hands/feet:** Krishna's open guiding hand at approximately `(1130,400)` shows one thumb and four fingers; the right-side youth's open greeting hand around `(690,310)` shows a thumb and four fingers. Krishna's two visible feet each show five toes. The other youths' visible feet show natural toe marks; the far-left peripheral foot is clipped by the edge, consistent with the peripheral-edge rule.
- **Clothing and cast:** Clothing is modest and traditional; exposed male torsos are ordinary dress. The companions all read as youths; none is clearly the required Balarama in the blue-toned dhoti and light or muted red-orange upper cloth. No adult gopas are present.
- **Text/signature artifacts:** None visible in the river, path, foliage or corners.
- **Scene/reference fidelity:** Disclosed reference mismatch is present: photo `010.jpg` depicts an indoor mother offering butter; the candidate does not add that scene. But the required welcome tableau is incomplete: the visible cast at approximately `(0,120)-(740,850)` is Krishna and three youths only, with no adult residents; no tāla fruit or fruit offering appears anywhere in the frame. The river and grove do not supply the planned village-threshold welcome.
- **Character/deity contract:** A 20 × 20 skin-only torso patch on the central-left youth at `(300,300)` measures median **R-B = 125** and reads warm brown. Krishna remains deep blue with a single band/feather. The planned adult gopa cast and a distinct Balarama are missing.
- **Verdict: needs-fix.** The absence of adult residents, a distinct Balarama and any sweet fruit is conspicuous at full-image size and omits required scene elements; the image reads as a forest/river walk.

## Summary and recommendation

- **Pass:** stanzas 1, 2, 4, 5, 6, 7, 8 and 9.
- **Needs-fix:** stanza 3 (warm-brown youth reads copper-orange; measured R-B 155 and 157), stanza 10 (required adult welcome, distinct Balarama and fruit sharing are absent).
- **Uncertain:** none. The tiny jackal feet in stanza 6 are too small for toe-level resolution at native image size; that is an observation, not an inferred defect.

Recommend producing new versioned candidates for stanzas 3, 4 and 10 and reviewing those exact bytes. Preserve these versions and keep every candidate unapproved until explicit user approval updates the approval manifest. This independent review raises no new captain decision; the standing pending art approval remains the only approval state. **Captain-call inventory for this review: empty.**
