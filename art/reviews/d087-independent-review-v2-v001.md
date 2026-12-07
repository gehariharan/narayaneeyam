# Independent visual review: selected D087 landscape candidates

## Scope, binding, and method

I independently reviewed the eight selected landscape candidates at native 1672×941 resolution, then inspected focused native-resolution crops of faces, hands, feet, and the S001 home vignette. I compared them with the exact frozen production plan, the bound series/character contracts, canonical stanza context, and mapped numbered reference photos. I also read the earlier D087 reviews A, B, and C only for their stanza-specific repair flags, then judged these exact versions afresh. All candidate checksums below are the checksums that bind each verdict; these reviews do not approve the artwork.

The supplied candidate list passed `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-review-v2/expected.sha256'` with all eight entries `OK`. Contract hashes below were computed directly with `sha256sum`; all matched the expected values in the assignment. Candidate dimensions were read with `identify`. Focused crops were made with `magick <absolute candidate path> -crop '<WxH+X+Y>' +repage <absolute path under /home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/.review-scratch/d087-review-v2/>`. No candidate, reference, or project file was modified. Skin measurements use the per-channel median RGB over the listed skin-only rectangle, with R−B calculated from those medians. I judged brown versus orange from the same crop and full frame.

Reference mapping follows the plan entries and `content/sources/d087/reference-map.json` (stanzas 1–7 and 9 map to `intake/D087/001.jpg` through `007.jpg`, and `009.jpg`; see map stanza records at lines 12–78 and 100). The OneDrive numbered references were present and byte-identical to the corresponding local photos for all eight selected stanzas. The plan records two relevant deviations: photo 007 depicts foot washing although canonical stanza 7 is Kuchela's departure (plan lines 31–43), and photo 009 does not clearly show the canonical wife-with-friends detail (lines 48–52). Both disclosed deviations are present in those photos; candidates were judged against the canonical plan. There is no disclosed reference mismatch for the other reviewed stanzas.

The requested `content/sources/d087/photo-captions.txt` path does not exist. The plan and reference map point instead to `intake/D087/photo-captions.txt`; that present file has SHA-256 `2afa02da9455f280733c2b2564d3895202260bda9b0d9541100a5eace9579af4`. The reference map hash is `c871b42fc57aeb5d4466567e73a6239bad64b4d2007449a464c449bf21851612`.

## Frozen contract and source hashes

| Read-only file | SHA-256 |
|---|---|
| Final frozen plan, `art/plans/d087.json` | `88dee24d9fd6c2166ceda220ae5234a548ab001e45a8d6cfdf260c7518f50160` |
| Series bible, `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Kuchela wife, `art/bible/characters/d087-kuchela-wife/character-v001.json` | `6948bc4de2b039804a621b2634a3d564c78b7fc9a8c28d084ef56001030acc91` |
| Kuchela, `art/bible/characters/d087-kuchela/character-v001.json` | `4acb5d09246e14ce365700dda3045eed1b92ffa7df3b292d71bf966afcd39f7d` |
| Wife's friends, `art/bible/characters/d087-wife-friends/character-v001.json` | `f815ec3e0de10175fd065cc58d4295dbc64bae4d3bdb0cbb368ab2adf990d09f` |
| Adult Dvārakā Krishna, `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| Youthful Krishna v002, `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Rukmini, `art/bible/characters/rukmini/character-v001.json` | `eb54e518a1bfe9becd38ee6d4ed53c011960f52efd8b8c5d6d1d355c3ecb1315` |
| Series amendment v001, `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Youthful Krishna base character, `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Source reference map, `content/sources/d087/reference-map.json` | `c871b42fc57aeb5d4466567e73a6239bad64b4d2007449a464c449bf21851612` |
| Source caption file at requested source path | **Absent**; see actual intake caption hash above |

The main contract checks applied here are: warm-brown skin that remains visibly brown (Kuchela character contract, lines 10–17; plan palette/scene constraints, e.g. lines 95–100, 147–152, 193–198, 240–245, 288–294, 337–343, 385–390, 478–483); adult Krishna's deep matte blue, one low circlet/feather, restrained ochre-gold jewelry, and bare forehead (adult character contract, lines 14–27); youthful Krishna's deep indigo and low feathered band with a small U-shaped namam allowed by the task's captain rule; and two or three distinct wife-friends in S009 (plan lines 469–477; friends contract). Bare male upper torsos in ordinary traditional dress are observations, not defects.

## Candidate findings

### Stanza 1 — landscape v005

- Candidate: `artifacts/d087/s001/landscape/candidate-v005.png` (1672×941)
- Reference: `intake/D087/001.jpg` (reference-map hash `cefbe66deed4d9b0222b2bfbb061180cfceb3f4439200be69b89ed0e9dfedbf6`)
- Verified candidate SHA-256: `31167ef3ae9591ed331831d6eec159d87a93e41d187d0ffd7e8754dcc7deed47`
- Finished inspecting: **2026-12-06T12:33:54Z** (`date -u`)
- **Anatomy:** The foreground pupils, teacher, and vignette couple have connected, readable bodies. No duplicate person, fused figure, malformed face, or extra/missing limb is visible. The teacher's open hand shows four fingers and a thumb. Kuchela's and Krishna's visible feet show five toes each; the teacher's two visible feet also show five each. The two small rear pupils' digits are not reliably resolvable at native size, with no visible error.
- **Faces:** The foreground Kuchela and youthful Krishna have coherent, distinct faces. Krishna's small U-shaped forehead mark is allowed for this youthful character. The teacher has three clear white horizontal forehead strokes at approximately `(135,220)–(190,255)`; this mark is not disclosed in the plan or contract and is visible in the full image. The vignette figures' faces are coherent.
- **Hands/feet:** No malformed digit is visible on the foreground writing/supporting hands. The teacher's open hand is 4 fingers + thumb. Visible feet are uncropped and have five toes each; miniature rear-pupil digits are too small to resolve and are an observation only.
- **Clothing/cast:** The students, teacher, and home vignette are modestly dressed; bare upper torsos are ordinary traditional dress. The previously flagged home-devotion vignette is now present, with a praying adult and wife. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including the palm-leaf boards, ground, foliage, and corners.
- **Scene/reference fidelity:** Photo 001 depicts the ashram-study context and the candidate follows the plan's student-study scene. The previously missing adult-household vignette is repaired. The image's teaching arrangement and transition remain legible.
- **Character/deity contract:** Foreground Kuchela skin patch `(490,470,24,24)` has median RGB `(173,95,38)`, R−B **135**, and reads as warm brown. The teacher's skin-only forearm patch `(190,380,24,24)` is `(217,120,42)`, R−B **175**, visibly orange/copper and above the stated ceiling. Krishna is deep matte blue, with the allowed U-shaped namam and restrained low feathered band.
- **Verdict: needs-fix.** The teacher's orange skin and undisclosed three-stroke forehead mark are clearly visible in a prominent figure.

### Stanza 2 — landscape v005

- Candidate: `artifacts/d087/s002/landscape/candidate-v005.png` (1672×941)
- Reference: `intake/D087/002.jpg` (reference-map hash `c5125937b2d344c3072da214eceb09159bf3e52e45ec8108b1d3717055ae7006`)
- Verified candidate SHA-256: `424e282e21fb87d4b896bfa56c66b04f928ea1781569a29f0f39cb0b5bbdea27`
- Finished inspecting: **2026-12-06T12:34:02Z** (`date -u`)
- **Anatomy:** Kuchela and his wife are distinct, connected and normally proportioned. No duplicate, fusion, malformed face, or limb-count error is visible. The wife's raised open hand shows four fingers and a thumb. Kuchela's single exposed foot and both of the wife's exposed feet show five toes each; none is cut off.
- **Faces:** Both faces are coherent and proportionate. The three undisclosed horizontal forehead strokes flagged on v004 are absent on this v005.
- **Hands/feet:** The wife's raised hand is 4 fingers + thumb. Their lower joined hands show no extra or fused digit. Visible feet are uncropped; Kuchela's visible foot and the wife's two feet have five toes apiece.
- **Clothing/cast:** The couple wear modest traditional clothing; the plain beads and sari are appropriate to the poor household. No erotic framing or extra cast member.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible in the hut, vessels, mat, floor, or corners.
- **Scene/reference fidelity:** The candidate follows photo 002 and the plan's tender conversation in a sparse home. No disclosed reference mismatch applies.
- **Character/deity contract:** Kuchela arm patch `(420,400,24,24)` measures median RGB `(189,98,33)`, R−B **156**; his skin reads orange/copper. Wife cheek patch `(980,185,18,18)` measures `(199,106,35)`, R−B **164**, and likewise reads orange/copper. Both visibly exceed the warm-brown contract. No deity is present.
- **Verdict: needs-fix.** The previous forehead-stroke issue is corrected, but both main characters' orange skin is prominent across face and limbs.

### Stanza 3 — landscape v005

- Candidate: `artifacts/d087/s003/landscape/candidate-v005.png` (1672×941)
- Reference: `intake/D087/003.jpg` (reference-map hash `63a90f975f8d2f08c0934914de3836da9863696bc7c76f0d4c7f2b3bca4f19ed`)
- Verified candidate SHA-256: `c01dd2ae6951808f1316faeee4255edb28adc2a56988a7de5f280d2fb8f573ca`
- Finished inspecting: **2026-12-06T12:32:41Z** (`date -u`)
- **Anatomy:** Kuchela is a single connected adult figure with natural proportions. No malformed face or extra/missing limb is visible. His open hand has four fingers and a thumb. The rear foot shows five toes; the side-on forward foot has three separated toe contours, while the remaining toes are occluded by the natural angle, with no visible malformation.
- **Faces:** Kuchela's face is intact; no undisclosed forehead stroke is visible.
- **Hands/feet:** The open hand is 4 fingers + thumb; his bundle-holding hand is curled around the cloth without a visible digit error. The rear foot shows five toes. The side-on forward foot shows three separated toe contours, with the others naturally occluded; this is an observation, not a defect.
- **Clothing/cast:** Simple worn cloth is modest; the tied cloth-corner rice offering at the waist replaces the separate chest pouch flagged on v004. No added companion or sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible in sky, grass, path, water, architecture, or corners.
- **Scene/reference fidelity:** The poor village, path, and distant Dvārakā align with photo 003 and the plan. The previously flagged separate chest pouch is corrected: the rice is tied at Kuchela's waist into his cloth corner, as the stanza requires.
- **Character/deity contract:** Skin-only torso patch `(575,245,24,24)` measures median RGB `(191.5,105,29)`, R−B **162.5**, and visibly reads orange/copper. No deity is present.
- **Verdict: needs-fix.** The bundle placement is corrected, but Kuchela's large exposed skin areas still read orange/copper and exceed the contract.

### Stanza 4 — landscape v005

- Candidate: `artifacts/d087/s004/landscape/candidate-v005.png` (1672×941)
- Reference: `intake/D087/004.jpg` (reference-map hash `e95fa9edef1d56c727e0949cb9b47f8575ffc3e5fbb64e9cf66194f800d3bb75`)
- Verified candidate SHA-256: `29ee1654a89a0d2970ab84c1a5cde10a23e7df8c0d049b0680458f06600f5cec`
- Finished inspecting: **2026-12-06T12:32:45Z** (`date -u`)
- **Anatomy:** Kuchela and adult Krishna have connected, ordinary proportions; Krishna has one face, two arms and two legs. No duplicated/fused figure or malformed face. Krishna's two open hands each show four fingers and a thumb. Both figures' visible feet show five toes each.
- **Faces:** Faces are coherent. The orange forehead streak on Krishna flagged for v004 is absent; his forehead is bare.
- **Hands/feet:** Krishna's two open welcoming hands each show 4 fingers + thumb. Kuchela's joined hands have no visible anomaly. Four visible feet are uncropped with five toes each.
- **Clothing/cast:** Both figures are modestly dressed. Krishna's low circlet, single upright peacock feather, and restrained painted ochre necklace/armlets fit the adult contract; the previous excess-regalia flag is corrected. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible in the palace, rug, water, plants, or corners.
- **Scene/reference fidelity:** Krishna welcoming Kuchela at the Dvārakā guest chamber matches the mapped photo 004 and the scene plan. No disclosed reference mismatch applies.
- **Character/deity contract:** Kuchela arm patch `(420,300,24,24)` is median RGB `(195,95,27)`, R−B **168**, visibly orange/copper. Krishna is matte deep blue and unmarked; his crown and ornament now remain restrained.
- **Verdict: needs-fix.** The forehead and ornament repairs are successful, but Kuchela's skin remains conspicuously orange/copper and above the warm-brown allowance.

### Stanza 5 — landscape v005

- Candidate: `artifacts/d087/s005/landscape/candidate-v005.png` (1672×941)
- Reference: `intake/D087/005.jpg` (reference-map hash `6c1ec028d7757bf6ea9f61c84934791b438de446069c5f917af4e5161d1a82dc`)
- Verified candidate SHA-256: `f3b428764d1a590296c48e8c371f88c3b0047f744036e25128be9d56e47b1fcd`
- Finished inspecting: **2026-12-06T12:34:09Z** (`date -u`)
- **Anatomy:** Kuchela, Krishna, and Rukmini are distinct and connected; no malformed or duplicated person is visible. The seated handclasp and fan grip do not show a visible extra/fused digit. Krishna's two visible feet are fully in frame with five toes each; no key extremity is cut off.
- **Faces:** Faces are intact. Kuchela has three prominent white horizontal strokes on his forehead at approximately `(535,190)–(615,245)`; the plan and Kuchela contract do not disclose this mark. Rukmini has an undisclosed narrow vertical forehead stroke around `(220,175)–(255,205)`. These are visible in focused face crops. The clipped-foot defect from v004 is fixed. The rain-memory Krishna is now deep blue rather than brown.
- **Hands/feet:** No malformed digit is visible in the clasped hands or fan grip. Rukmini's resting open hand shows four fingers and a thumb. Krishna's visible feet each show five toes and are no longer clipped by the frame. Kuchela's feet are covered/occluded by his seated drape.
- **Clothing/cast:** Modest traditional clothing; Kuchela's bare upper torso is ordinary dress. Rukmini fans him, and the memory vignette depicts the shared storm scene. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark appears in the ground, furnishings, vignette, or corners.
- **Scene/reference fidelity:** Photo 005 and stanza 87-5 align with the handclasp, fanning, and forest-memory scene. Both previously flagged issues (clipped Krishna foot and brown-skinned memory Krishna) are corrected.
- **Character/deity contract:** Kuchela cheek patch `(560,240,14,14)` measures median RGB `(233.5,143,67.5)`, R−B **166**, visibly orange/copper. Rukmini cheek patch `(240,225,14,14)` is `(239,135.5,45)`, R−B **194**, also visibly orange/copper. Krishna in the main scene and memory is deep matte blue; his low feathered band is appropriate.
- **Verdict: needs-fix.** The foot and blue-memory repairs pass, but both human skin colors and the two undisclosed forehead marks are viewer-visible defects.

### Stanza 6 — landscape v005

- Candidate: `artifacts/d087/s006/landscape/candidate-v005.png` (1672×941)
- Reference: `intake/D087/006.jpg` (reference-map hash `8fa4dd82b5145395d9305adb98ee72f92a6414ba51e9f41769f1a35f74e00e9f`)
- Verified candidate SHA-256: `ab64106b42547735405fd5df328952165745b8f622549ef4b783ea82b669051e`
- Finished inspecting: **2026-12-06T12:22:23Z** (`date -u`)
- **Anatomy:** The three seated figures have connected, normally proportioned bodies; no duplicate, fusion, or malformed face is visible. The former three-fingertip defect on Rukmini's restraining hand is corrected: the hand shows four fingers and a thumb. Kuchela's open rice-offering hand shows four fingers and a thumb; his other hand holds the bundle. No feet are visible in this seated crop, so there are no toes to count.
- **Faces:** Krishna's deep-blue face is coherent, but a small pale vertical forehead fleck/stroke remains at approximately `(817,197)–(825,213)`; adult Krishna's contract requires a bare forehead. Rukmini has a small dark forehead dot/stroke at approximately `(1255,165)–(1270,180)`, undisclosed by her plan/contract. Kuchela's face is coherent.
- **Hands/feet:** Kuchela's open offering hand and Rukmini's wrist-resting open hand each show 4 fingers + thumb. Krishna's rice-holding hand is curled, with no visible malformed digit. Feet are not depicted.
- **Clothing/cast:** All three wear modest traditional clothes. Kuchela's bare upper torso is ordinary traditional dress. Krishna's low band, feather, and painted ochre ornaments stay within the allowed restrained style. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible in the seat, backdrop, or corners.
- **Scene/reference fidelity:** The rice offering, one handful eaten, and Rukmini restraining Krishna follow photo 006 and canonical stanza 87-6. No disclosed reference mismatch applies.
- **Character/deity contract:** Kuchela cheek patch `(390,230,14,14)` is median RGB `(204,111,36)`, R−B **168**, orange/copper. Rukmini cheek patch `(1255,220,14,14)` is `(177,89,21)`, R−B **156**, orange/copper. Krishna's skin patch `(865,365,24,24)` has B−R **61**, meeting the deep-blue minimum, though the forehead mark fails the adult contract.
- **Verdict: needs-fix.** The hand repair is successful, but orange human skin and the two undisclosed forehead marks remain visible defects.

### Stanza 7 — landscape v004

- Candidate: `artifacts/d087/s007/landscape/candidate-v004.png` (1672×941)
- Reference: `intake/D087/007.jpg` (reference-map hash `fa456baeacb1e6e39bd51ea37c51ebfe3e57994e9210720b4c908c9c34de01df`)
- Verified candidate SHA-256: `968ff85ea8f818db0bdc134841730a1cb0490d92ab194b4f7c3de634a6d2f9e5`
- Finished inspecting: **2026-12-06T12:34:17Z** (`date -u`)
- **Anatomy:** Kuchela and Krishna have connected, ordinary adult proportions, with no extra/missing limb, duplicate, malformed face, or cut-off key extremity. Krishna's joined hands are regular. Kuchela's open hanging hand shows four fingers and a thumb. Krishna's two visible feet and Kuchela's leading foot each show five toes. Kuchela's trailing foot is small and foreshortened; its individual toe separations are below reliable native resolution, with no visible error.
- **Faces:** Both faces are intact. Krishna's forehead is bare.
- **Hands/feet:** The open hand has 4 fingers + thumb. Visible feet are uncropped; countable toes are five per foot. The small trailing foot's toe detail cannot be resolved and is an observation only.
- **Clothing/cast:** Kuchela's plain clothes and small rice bundle fit the departure; Krishna's low circlet/feather and painted ochre ornament are restrained. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible in corners, road, water, or foliage.
- **Scene/reference fidelity:** The disclosed photo deviation is present: photo 007 depicts Krishna washing Kuchela's feet rather than the canonical departure. The candidate follows the plan and stanza, showing Krishna bidding farewell at the gate as Kuchela leaves without wealth.
- **Character/deity contract:** Kuchela's skin-only arm patch `(1280,430,24,24)` measures median RGB `(157,102,37)`, R−B **120**, and visibly reads as natural warm brown. Krishna is deep matte blue and unmarked; his modest ornament and proportions comply. This is a **PASS on the disputed skin-color question**.
- **Verdict: pass.** Skin reads warm brown, the disclosed reference mismatch is present and handled as required, and no other genuine full-frame defect is visible. The miniature/foreshortened trailing-foot digits remain an observation, not uncertainty.

### Stanza 9 — landscape v005

- Candidate: `artifacts/d087/s009/landscape/candidate-v005.png` (1672×941)
- Reference: `intake/D087/009.jpg` (reference-map hash `f45c8040b84624802d3154c8066fbf6fe2533c4a329a1ebd24c97a2dd85ce6f7`)
- Verified candidate SHA-256: `fa5f7c1ee5546488bba6ae2438883a2e1f58240731575a47031c7cf5bc83918f`
- Finished inspecting: **2026-12-06T12:34:24Z** (`date -u`)
- **Anatomy:** Kuchela, his wife, and three friends are distinct, with connected limbs and no malformed or duplicated bodies. The friends' faces and hair arrangements are visibly different; the near-duplicate friend concern from v004 is corrected. Kuchela's open hanging hand shows four fingers and a thumb. The red-sari friend's open hand and the blue-sari friend's two gesturing open hands each show four fingers and a thumb. The other women's hands are clasped or closed. Every visible foot of Kuchela, his wife, and the three friends is in frame and shows five toes; no foot is cut off.
- **Faces:** Faces are individually formed. The previously flagged forehead dot/stroke is absent. Kuchela's head at approximately `(245,155)–(350,265)` has a full mass of curly hair and visible beard/stubble; the bound Kuchela character contract requires a shaved head with a small traditional tuft. This obvious hairstyle mismatch is visible at full-image scale.
- **Hands/feet:** All open hands listed above show 4 fingers + thumb; all visible feet show five distinct toes apiece. No digit defect is visible.
- **Clothing/cast:** The wife is accompanied by three distinct friends, satisfying the plan's wife-plus-two-or-three-friends cast. Clothing is modest; the wife's prosperity and jewelry are shown without sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible in the floor, furnishings, garden, or corners.
- **Scene/reference fidelity:** The disclosed photo deviation is present: mapped photo 009 shows a couple walking through a palace and does not clearly show the wife surrounded by friends. The candidate supplies the canonical wife-with-friends scene and Kuchela's amazed entrance. The friends are now differentiated, unlike v004.
- **Character/deity contract:** Kuchela arm patch `(275,335,24,24)` is median RGB `(195,108,39)`, R−B **156**, visibly orange/copper. The red-sari friend's cheek patch `(680,225,18,18)` is `(220,124,47)`, R−B **173**; the green-sari friend's cheek patch `(1000,225,18,18)` is `(213,122,45)`, R−B **168**. Both read orange/copper. No deity is present.
- **Verdict: needs-fix.** The friend distinction and forehead-mark repairs are successful, but multiple human figures still read orange/copper, and Kuchela's full curly hair/beard conflicts visibly with his shaved-head character contract.

## Recommendation and approval state

Create new candidate versions for S001, S002, S003, S004, S005, S006, and S009 to address the exact defects above. S007 v004 passes this exact-checksum independent review, including the skin-color tiebreak. Preserve every reviewed version. All artwork remains **unapproved**; this report does not alter `art/approved/` or confer human approval. I found no unresolved captain decision in this review; the pending art approval remains the standing state and is not a decision raised here. The captain-call inventory for this review is empty.

## Evidence commands

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-review-v2/expected.sha256'` — all eight candidate entries `OK`.
- Frozen plan/contract hash command: `sha256sum '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-production/review-contract-v2/art/plans/d087.json' '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-production/review-contract-v2/art/bible/series.json' '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-production/review-contract-v2/art/bible/characters/d087-kuchela-wife/character-v001.json' '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-production/review-contract-v2/art/bible/characters/d087-kuchela/character-v001.json' '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-production/review-contract-v2/art/bible/characters/d087-wife-friends/character-v001.json' '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-production/review-contract-v2/art/bible/characters/krishna-dwaraka-adult/character-v001.json' '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-production/review-contract-v2/art/bible/characters/krishna-vrindavan-youth/character-v002.json' '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-production/review-contract-v2/art/bible/characters/rukmini/character-v001.json' '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-production/review-contract-v2/art/bible/series-amendment-v001.json' '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-production/review-contract-v2/art/bible/characters/krishna-vrindavan-youth/character.json' '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/content/sources/d087/reference-map.json' '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/content/sources/d087/photo-captions.txt'` — ten frozen contract hashes matched expectations; the reference map hash is recorded and the final source-caption path returned `No such file or directory`.
- `sha256sum '/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/intake/D087/photo-captions.txt'` — actual intake caption hash recorded above.
- `identify` was run on each of the eight absolute candidate paths listed under Candidate findings; all returned 1672×941.
- `python3` with `magick ... -crop ... -depth 8 txt:-` and standard-library median calculation — per-image skin-only RGB and R−B values recorded above.
- `python3` SHA-256 comparison of local intake and OneDrive `001.jpg`–`007.jpg`, `009.jpg` — each pair byte-identical.
- `date -u '+%Y-%m-%dT%H:%M:%SZ'` — run separately at the end of inspection for each candidate; each time above is distinct.
- Crop outputs were confined to `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/.review-scratch/d087-review-v2/`.
