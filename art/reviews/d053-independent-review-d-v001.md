# D053 independent visual review

## Scope and method

I independently reviewed the ten selected landscape candidates against the frozen D053 plan, the applicable character contracts, the numbered reference photo mapped to each stanza, and the canonical chapter content. Each candidate was opened full-frame at its native 1672×941 resolution and inspected separately. I also created enlarged crops of faces, hands, feet, creatures, and all four image corners under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/.review-scratch/`; the candidate and intake files were not edited. Corner crops and broader ground/water areas showed no readable text, signature, logo, or watermark artifacts.

The review is bound to each exact candidate SHA-256 below and to the exact frozen plan and character bytes listed below. Skin measurements use native 7×7 skin-only patches. Coordinates are `(x,y)` from the upper-left of the 1672×941 candidate; the sampled patch covers `x..x+6, y..y+6`. `R-B` means the median red channel minus median blue channel. For Krishna, `B-R` is the median blue minus red. The plan’s warm-brown guide is R-B below about 120, and its Krishna guide is B-R at least 40. The review time recorded for each image is the actual UTC time at which its checksum-bound review record was finalized: 2026-11-28T07:06:48Z.

The first generated checksum list had one transcription error for stanza 5. Firstmate’s inbox clarification corrected the expected digest; the corrected list was checked with `sha256sum -c` and all ten candidates returned `OK`. The actual stanza 5 digest equals the brief’s `…c1e305…` value. No producer review statement was used as evidence. No approval manifest was read or changed, and no artwork is approved by this review.

## Hash evidence

Candidate checksums were checked with `sha256sum -c .review-scratch/candidate-checksums-fixed.txt`; all ten were `OK`. `magick identify` reported 1672×941 for every selected image.

| Stanza | Version | Candidate SHA-256 | Review UTC | Verdict |
|---:|:---:|:---|:---|:---|
| 1 | v008 | `0d7f69c16492c4535fb437dc1ab6eaa794a5d131a3a21f9b7ce759c477429352` | 2026-11-28T07:06:48Z | pass |
| 2 | v007 | `2b5a6dafee9e549d4df162aa8e098f705ce1f16e182e2973fe9ce4fa052d5554` | 2026-11-28T07:06:48Z | pass |
| 3 | v014 | `2c7c75b5ebc815659d6fe6cc32f8030b143854c75f2e1c0892ee1a810ba02710` | 2026-11-28T07:06:48Z | needs-fix |
| 4 | v014 | `efa558802dd4e930207431a19bfafcb83f63dab915739bee6bcfee939717545e` | 2026-11-28T07:06:48Z | needs-fix |
| 5 | v008 | `4146eea06fdc1fbcb1cd3374371ad3cb307eb06c1e305929236e1d0d96c1360a` | 2026-11-28T07:06:48Z | pass |
| 6 | v005 | `4ac647df42451a948831b35db41d372e7ba8a9020a1363621b558afa542b4cb0` | 2026-11-28T07:06:48Z | pass |
| 7 | v008 | `f33007af03a110007197ce9ecf1ed554b2313e2b7386a204b6ada2bd8d393060` | 2026-11-28T07:06:48Z | needs-fix |
| 8 | v010 | `4d53d7b7b3fc3fb94f1551d185d42243346b0ef6821d642aee6322690ae88939` | 2026-11-28T07:06:48Z | needs-fix |
| 9 | v007 | `4bdf80a0959aa37929d11297b3638ee9216f884b129225aa99ab87378dccdb74` | 2026-11-28T07:06:48Z | pass |
| 10 | v006 | `0781b2fed09461b0dc632c158836bfe91cd97ba86aa21f58ce530b58e7a063c2` | 2026-11-28T07:06:48Z | needs-fix |

The frozen contract list was checked with `sha256sum -c .review-scratch/contract-checksums.txt`; all nine entries were `OK` (the actual hashes therefore equal these expected hashes):

| Contract file | Actual SHA-256 |
|:---|:---|
| `data/d053-production/review-contract-d/art/plans/d053.json` | `e3fa602d2d5d4fc84cb86eb4abd68ffc7602804a0e90fbfa2be36a4c2244f62a` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| `art/bible/characters/d053-dhenuka-donkey/character.json` | `21eb7925151668262e2aac970ad0c4bc2d5e1161127f7d88b50ff6267bb15dcd` |
| `art/bible/characters/d064-varuna/character.json` | `86d8c71fa5d46c86863d527f756c53fa998512ce1ec15ef82ee73b5e720f7e3e` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Additional read-only inputs:

- `content/sources/d053/reference-map.json`: SHA-256 `62dca12b4c4117787da7fa4cc4053f2a7d0e22eaa1245296bc0be0f651ffbec8`.
- `intake/D053/photo-captions.txt`: SHA-256 `5f4e10aadfa8c615092fb6ae1a6177724c233d638f1dc325ccf0cfc1499167e0`.
- The ten numbered reference-photo hashes in the map were checked via a programmatically generated `sha256sum -c .review-scratch/reference-checksums.txt`; all ten were `OK`. The same ten numbered files exist in the specified OneDrive intake directory and compare byte-identically with the local copies.

Useful line references in the frozen plan are `d053.json:39,91,145,202,259,316,372,427,484,538` for stanza entries 1–10, and `d053.json:24-34` for continuity and skin contracts. Character contract anchors include Krishna `character.json:8-13,46-60`, Balarama `character.json:16-27`, and Varuna `character.json:8-16`. Reference mapping and disclosed deviations are in `reference-map.json:10-95`; the chapter’s canonical Sanskrit/roman stanza records are in `content/daskams/d053.json:37-116`.

## Image-specific findings

### Stanza 1 — v008 — pass

- **Anatomy:** Krishna’s visible proportions are ordinary; the cows and calf have coherent bodies and legs. The foreground cows conceal the lower body as planned.
- **Faces:** Krishna has one calm, youthful face; no malformed or duplicate person is visible.
- **Hands/feet:** His visible open hand at roughly `(900,300)` has one thumb and four fingers. No human feet are shown, as required.
- **Clothing and cast:** Yellow dhoti, muted red-orange shawl, low band and one feather; bare forehead. Bare upper torso is ordinary traditional male dress. Cattle and one calf are distinct.
- **Text/signature artifacts:** None seen in the full frame, corner crops, or ground/foliage.
- **Scene/reference fidelity:** The pasture, gesturing Krishna, adult herd, and calf convey the plan. Mapped photo `intake/D053/001.jpg` supplies cattle context; its flute pose is not copied, consistent with the plan.
- **Character contract:** Krishna’s 7×7 face patch at `(460,260)` has median RGB `(69,85,121)`, B-R `52`; deep indigo requirement is met. Headwear and plain forehead match.

### Stanza 2 — v007 — pass

- **Anatomy:** Krishna’s chest-up body is coherent; cattle conceal his lower body. The visible cows and calf are anatomically coherent.
- **Faces:** One distinct Krishna face, no duplicate human.
- **Hands/feet:** The guiding open hand has one thumb and four fingers; no feet are shown, as planned.
- **Clothing and cast:** Krishna is the only person; his yellow dhoti, red-orange shawl, low band, feather, and bare forehead match the contract.
- **Text/signature artifacts:** None seen, including the image corners.
- **Scene/reference fidelity:** Herd, calf, fertile field, and stream follow the plan. Photo `intake/D053/002.jpg` contains many extra figures; the candidate correctly follows the plan’s sole-human rule rather than that crowded cast.
- **Character contract:** Krishna’s 7×7 face patch at `(600,315)` has median RGB `(58,75,112)`, B-R `54`; no face/body color split or forehead mark is visible.

### Stanza 3 — v014 — needs-fix

- **Anatomy:** Krishna and Balarama have ordinary two-arm proportions; two distinct companions are present. Lower legs and feet are hidden by grass. The raised companion hand and Krishna’s outward gesture each show a thumb plus four fingers; Krishna’s chest-side hand is partly overlapped but shows no malformed digit.
- **Faces:** The four faces are distinct and readable; no duplicate or malformed person is visible.
- **Hands/feet:** No feet are shown. The visible open hands have five digits each (thumb plus four fingers).
- **Clothing and cast:** Krishna has the low band and single feather; Balarama has a blue dhoti and cream wrap; both boys wear simple wraps. Clothing is modest.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark in full-frame, ground, or corner inspection.
- **Scene/reference fidelity:** The brothers and companions enter a tall Tāla grove, as planned. Photo `intake/D053/003.jpg` is used as story/cast context; the candidate does not copy its unrelated deer, birds, river, or rendering.
- **Character/deity contract — defect:** Krishna has a conspicuous bright white diagonal streak on the bare forehead, native region approximately `x=772–805, y=315–355`. It is clearly visible in the full image and reads as an unapproved forehead mark/highlight against the hard plain-forehead rule. Warm-brown skin also reads orange: 7×7 medians are upper boy `(205,355)` RGB `(192,107,42)`, R-B `150`; lower boy `(300,475)` RGB `(181,101,42)`, R-B `139`; Balarama `(520,350)` RGB `(201,120,53)`, R-B `148`. These broad exposed face tones visibly read as orange rather than natural warm brown.
- **Krishna color:** Face patch `(790,370)` median RGB `(69,99,157)`, B-R `88`; the blue skin itself meets its color guide.

### Stanza 4 — v014 — needs-fix

- **Anatomy:** Balarama’s grip and arm look connected. Dhenuka is one complete donkey-form creature with a single head and tail and four visible legs; no human feet are shown.
- **Faces:** Balarama and Krishna each have one intact, distinct face; no duplicate people.
- **Hands/feet:** Balarama’s visible trunk grip resolves as a thumb plus four curled fingers. No human feet appear. Dhenuka’s four hooves/legs are visible.
- **Clothing and cast:** Balarama’s blue dhoti and cream wrap, and Krishna’s yellow dhoti and red-orange shawl, are modest and distinct. Krishna’s forehead is bare; band and feather are correct.
- **Text/signature artifacts:** None seen at full frame, corners, or ground.
- **Scene/reference fidelity:** Balarama shakes a palm, fruits fall, one donkey-form Dhenuka stands below, and Krishna watches. This matches photo `intake/D053/004.jpg` story context and the plan.
- **Character contract — defect:** Krishna’s right arm runs into and is cut by the right frame edge, approximately `x=1660–1671, y=545–810`. Krishna is a named scene figure, and the crop visibly truncates the arm rather than keeping this key extremity inside the plan’s safe margin.
- **Skin measurements:** Balarama’s face patch `(155,365)` is median RGB `(165,97,44)`, R-B `121`, just above the guide; at full-frame size it reads as warm brown, not saturated orange. Krishna patch `(1485,460)` is `(83,94,157)`, B-R `74`.

### Stanza 5 — v008 — pass

- **Anatomy:** Balarama’s two arms are attached and proportionate; the airborne Dhenuka has a coherent donkey body, one tail, and four legs. No gore or injury is visible.
- **Faces:** Balarama and Krishna each have one clear face; neither is duplicated or malformed.
- **Hands/feet:** Balarama’s two open hands each show a thumb plus four fingers. Krishna’s thoughtful folded-arm pose has no visible open hand requiring a count. No human feet are shown.
- **Clothing and cast:** Balarama’s warm-brown skin, blue dhoti and cream wrap distinguish him from indigo Krishna; Krishna’s plain forehead, low band and feather are correct. Traditional bare upper torso is not a defect.
- **Text/signature artifacts:** None seen in frame or corners.
- **Scene/reference fidelity:** Balarama is the clear actor throwing the single donkey asura; Krishna watches from a distance. The disclosed caption interpretation differs from the canonical action; the candidate follows the canonical stanza and plan. Photo `intake/D053/005.jpg` provides scene context only.
- **Character contract:** Balarama patch `(205,420)` is median RGB `(173,102,45)`, R-B `128`; despite being above the approximate guide, the full-frame skin reads as warm brown rather than saturated orange. Krishna patch `(1410,430)` is `(56,70,138)`, B-R `82`.

### Stanza 6 — v005 — pass

- **Anatomy:** Both airborne jackals are separate quadrupeds with one head, two ears, four bent legs/paws and a tail each. The curled jackal’s tucked pose is unusual but remains legible and does not show a fused or missing limb. Krishna and Balarama have ordinary two-arm proportions.
- **Faces:** Both brothers and both jackals have distinct intact faces; no duplicate person or creature.
- **Hands/feet:** Balarama’s raised open hand and Krishna’s raised open hand each show one thumb plus four fingers. Human feet are outside the frame.
- **Clothing and cast:** Balarama is brown with blue cloth; Krishna is indigo with yellow dhoti and orange shawl. Krishna’s forehead is plain and headwear is limited to the low band and feather.
- **Text/signature artifacts:** None in the frame, corners, or foliage/ground.
- **Scene/reference fidelity:** Exactly two jackals fly separately among the Tāla palms, consistent with the plan and the mapped photo `intake/D053/006.jpg` story context.
- **Character contract:** Balarama patch `(280,440)` is median RGB `(169,91,42)`, R-B `127`; the full-frame tone reads as deep warm brown rather than saturated orange. Krishna patch `(1430,475)` is `(60,69,147)`, B-R `87`.

### Stanza 7 — v008 — needs-fix

- **Anatomy:** Krishna has ordinary two-arm anatomy; the seated Varuna has one face and exactly two attached arms. His legs and feet are covered by clothing. Two distinct jackals are present; one lies at the lower-left edge with its tail running off-frame, a peripheral edge observation rather than an anatomy defect.
- **Faces:** Krishna’s face is intact. Varuna’s expression reads as alarmed/concerned; no duplicate face.
- **Hands/feet:** Krishna’s open hand shows a thumb plus four fingers. Varuna’s chin hand is bent and partly occluded; his lap hand shows four fingers with the thumb obscured by the drape. No feet are visible.
- **Clothing and cast:** Varuna wears cream and muted blue-green drapery; no unsupported weapon or extra deity arm. However, the contract calls for dark hair beneath a simple painted crown, and the full visible head area around `x=1250–1400, y=35–220` shows only tied hair with no crown.
- **Text/signature artifacts:** No text, signature, watermark, or logo. The lower blue water and image corners were inspected closely.
- **Scene/reference fidelity:** The split grove/water court and two jackals follow the plan. The mapped photo `intake/D053/007.jpg` depicts an iconographic many-armed Varuna; the plan and Varuna contract require a two-armed figure, which the candidate follows. The disclosed caption’s Jambuka-name interpretation differs from the canonical stanza; the candidate makes no text claim about the name.
- **Character/deity contract — defects:** Varuna lacks the required simple crown. Also, his face patch `(1350,175)` has median RGB `(186,104,41)`, R-B `145`; his full-frame exposed face reads saturated orange, not the restrained warm mural skin required. Krishna patch `(252,315)` is `(55,81,141)`, B-R `86`.

### Stanza 8 — v010 — needs-fix

- **Anatomy:** Krishna, Balarama, two boys, and two devas are separate figures with coherent limbs and bodies. Foreground foliage hides the human feet as planned.
- **Faces:** The two boys, two devas, Krishna, and Balarama have distinct faces; no fused or duplicated people. Devas’ small crowns are restrained and consistent with their contract.
- **Hands/feet:** Krishna’s fruit-holding hand shows a thumb plus four fingers; his chest-side hand also shows five. The right boy’s open hand shows a thumb plus four fingers. The devas’ folded hands are coherent. No human feet are shown.
- **Clothing and cast:** Traditional wraps are modest; Balarama is distinct in cream/blue cloth; the devas are in modest light garments and small crowns. Krishna’s bare forehead and low band/feather are correct.
- **Text/signature artifacts:** None seen in the full frame, corners, foliage, or lower ground.
- **Scene/reference fidelity:** Krishna eats a ripe fruit with Balarama and exactly two boys, with two praising devas in the upper background. This follows the plan; the mapped `intake/D053/008.jpg` shows a much larger crowd, which the plan explicitly excludes.
- **Character contract — defect:** Warm-brown skin reads orange across the cast: Balarama patch `(450,315)` RGB `(177,105,45)`, R-B `132`; left boy `(270,500)` RGB `(204,120,53)`, R-B `151`; right boy `(1450,430)` RGB `(189,110,46)`, R-B `143`; left deva `(1270,130)` RGB `(215,130,53)`, R-B `162`; right deva `(1480,145)` RGB `(216,135,63)`, R-B `153`. The bright orange faces are conspicuous at full-frame scale. Krishna’s face patch `(850,290)` is `(89,109,156)`, B-R `67`, within the indigo guide.

### Stanza 9 — v007 — pass

- **Anatomy:** Krishna and four distinct boys walk with baskets and fruit clusters. Basket-to-hand contact is visible. No fused bodies or malformed limbs. Krishna’s two visible feet each show five toes; the boys’ visible feet also resolve as five toes where shown.
- **Faces:** Five distinct intact faces; no clone or malformed face.
- **Hands/feet:** Krishna’s basket-supporting hands are attached with no visible digit error; no open hand is displayed. Krishna’s left and right feet each show five toes in enlarged crops; the boys’ visible feet are similarly coherent.
- **Clothing and cast:** Simple dhotis and wraps; bare male torsos are ordinary traditional dress. Krishna has his low band, feather, bare forehead, yellow dhoti, and muted shawl.
- **Text/signature artifacts:** None seen, including corners and the path/ground.
- **Scene/reference fidelity:** Dusk path, distant homes, carried large fruit, and restrained honey drips follow the canonical stanza and plan. The disclosed deviation is present: mapped photo `intake/D053/009.jpg` depicts Krishna among cattle, while stanza 9 calls for the boys carrying fruit home. The candidate correctly follows the canonical fruit procession rather than the mismatched painting.
- **Character contract:** Four boy skin patches have R-B `125` at `(370,435)`, `129` at `(585,460)`, `129` at `(1045,435)`, and `130` at `(1270,455)`. These are above the approximate guide, but their full-frame dusk tone reads as warm brown rather than saturated orange. Krishna’s face patch `(800,405)` has B-R `124`.

### Stanza 10 — v006 — needs-fix

- **Anatomy:** The brothers, two boys, and adult residents have ordinary proportions; no fused bodies or extra limbs. Krishna and Balarama jointly hold the fruit bowl. No human feet are in frame.
- **Faces:** The visible faces are distinct and intact. No duplicate person.
- **Hands/feet:** The raised adult greeting hand has a thumb plus four fingers. Balarama’s hand on Krishna’s shoulder shows four visible fingers; the thumb is occluded by the shoulder/hair. Krishna’s bowl-supporting hand shows a thumb plus four fingers. No human feet are visible.
- **Clothing and cast:** Simple village cloth; bare male upper torsos are ordinary traditional dress. The adult gopas and boys are distinct; no Bhattathiri figure is added. Krishna’s forehead and low band/feather meet the contract.
- **Text/signature artifacts:** None seen at full frame, corners, or wall/ground.
- **Scene/reference fidelity:** The threshold welcome and shared fruits follow the plan and canonical stanza. The disclosed deviation is present: mapped photo `intake/D053/010.jpg` depicts a mother offering butter indoors, while the #10 caption and canonical stanza describe the brothers welcomed home and fruit shared. The candidate follows the latter and does not add the butter scene.
- **Character contract — defect:** Exposed warm-brown skin reads saturated orange at full-frame size: left adult patch `(220,340)` RGB `(179,95,40)`, R-B `139`; small boy `(370,480)` RGB `(180,98,45)`, R-B `135`; Balarama `(610,300)` RGB `(168,92,40)`, R-B `128`; right boy `(1190,370)` RGB `(165,84,35)`, R-B `130`; right adult `(1425,380)` RGB `(181,98,42)`, R-B `139`. This orange treatment is visible across the foreground people, rather than being a single shaded patch. Krishna’s sample `(855,330)` is RGB `(53,93,188)`, B-R `135`, meeting the blue guide.

## Recommendation and disposition

Create new candidate versions for stanzas 3, 4, 7, 8, and 10 to address the cited, visible defects, then obtain fresh exact-checksum independent reviews. Preserve these candidates unchanged. Stanzas 1, 2, 5, 6, and 9 pass only for the exact checksums listed above. This report does not approve any image; the pending captain art approval remains the standing state. This review raised no captain call; my captain-call inventory is empty.
