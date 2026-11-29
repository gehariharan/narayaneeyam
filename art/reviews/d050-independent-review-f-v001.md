# Dasakam 50 (D050) independent landscape candidate review

## Scope, method, and recommendation

I independently reviewed the ten selected landscape candidates against the byte-frozen final plan, the listed series and character contracts, the chapter content, and the mapped reference photos. I viewed each 1672×941 candidate at native resolution and examined enlarged crops of faces, hands, feet, torsos, calves, Bakasura, and crowded groups. Scratch crops are under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/2/narayaneeyam/.review-scratch/d050-review-f/`; source images and references were not modified.

The frozen plan is `art/plans/d050.json`, stanza entries at lines 34, 87, 136, 187, 238, 289, 340, 393, 446, and 495. The chapter’s reference map records photos for stanzas 1–4 and 6–9 (map entries at lines 6, 18, 30, 42, 54, 66, 78, and 95) and explicitly lists stanzas 5 and 10 as no-reference at line 108. The corresponding local photos are in `intake/D050/`; the same mapped photo files are present in the OneDrive intake, and their SHA-256 values match the local copies. The plans for S005 and S010 disclose that there is no stanza-mapped photo or caption; those images were judged against their plan, canonical Sanskrit, and character contracts. S010’s plan also intentionally omits cattle and additional adults. S009’s plan specifies no companions or cattle despite those appearing in its photo caption; the image was judged against that stated plan.

I generated SHA-256 checklists programmatically from the brief’s expected values and ran `sha256sum -c` on both candidate and contract checklists. Every listed line returned `OK`; the actual values are recorded below. I also ran `identify` on every selected candidate; all are 1672×941 PNGs. For warm-brown cast skin, I sampled 36×36 pixel interior patches and calculated the median of per-pixel R−B; RGB channel medians are also recorded. The plan’s “below about 120” is treated as a visual guide alongside the required judgement whether the skin reads as natural warm brown or orange.

**Recommendation:** revise S001, S007, S008, and S010 for the visible issues identified below. S002–S006 and S009 pass this independent review. These are checksum-bound review findings only: no candidate is approved, and no approval manifest was changed.

## Contract and source checksums

All expected contract hashes matched mechanically with `sha256sum -c`:

| File read | Actual SHA-256 |
|---|---|
| `/home/gehariharan/firstmate-narayaneeyam-mate/data/d050-production/review-contract-x/art/plans/d050.json` | `c22feded10dcdd2a0d432e38a478b6a1fb1b721c9e604ae3052f63977b6f20f1` |
| `/home/gehariharan/firstmate-narayaneeyam-mate/data/d050-production/review-contract-x/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `.../art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| `.../art/bible/characters/d050-bakasura/character.json` | `71d51fcaea9a8a81733ce533e21a42e52daac5f8eb5dab1007def5950178bd42` |
| `.../art/bible/characters/d050-vatsasura/character.json` | `e71775bf42e95156f8338b2f1e31b76a690d1e0be944f35922202a75b3ff61d7` |
| `.../art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `.../art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `.../art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `.../art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `.../art/bible/characters/nandagopan/character.json` | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` |
| `.../art/bible/characters/yashoda/character.json` | `4184ee9aaad05fe1ecb5e2cf392ed82c88cba7ae20bb51b6527ddb6ea8601d1d` |

The abbreviated character paths above are within `/home/gehariharan/firstmate-narayaneeyam-mate/data/d050-production/review-contract-x/art/bible/characters/`.

Additional source hashes from the candidate worktree:

- `content/sources/d050/reference-map.json`: `77fed3e8c4d53249d2cd416a52d0dac97e574d420d0b37f09be72f69d93ffd6d`
- `intake/D050/photo-captions.txt`: `5660eb4e4c87350f5f040e98e8e3beaacce1e1f343556f155e2053d7241cc5d5`

## Per-candidate findings

### Stanza 1 — v021

- Candidate: `artifacts/d050/s001/landscape/candidate-v021.png` (1672×941)
- SHA-256: `ba5dd5a2f406cfaeaaffa11f652cbd9cc9c3533d98fdb7cd092452e54f1f08b0`
- Review time: `2026-11-28T07:37:07Z`
- Anatomy: Krishna, Balarama, boys, and calves are distinct and connected. The visible calves have coherent four-leg anatomy; no duplicate human is apparent.
- Faces: Faces are legible at the displayed scale; no malformed or duplicated face found.
- Hands/feet: The visible open hand on the right-side boy has four fingers and one thumb. Balarama’s hand on the calf is open with four fingers and one thumb. Krishna’s flute and staff grips are closed. Krishna’s two visible feet show five toes each; the other clearly visible human feet show five toes each.
- Clothing and cast: Krishna is a youthful blue cowherd with flute, staff, yellow dhoti, muted red-orange shawl, low band, and one feather. Balarama is a distinct light-brown youth in blue/cream clothing. The group and calves fit the scene; no horn is present. Dress is modest.
- Text/signature artifacts: None seen in the sky, ground, foliage, water, or corners.
- Scene/reference fidelity: The broad departure with Balarama, children, and calves follows photo 001’s story while recomposing its crowded cattle/building scene. **Defect:** the plan entry at line 34 says “Do not add water”; a conspicuous blue river occupies approximately x=1190–1671, y=220–455. It is visible at full-image size and directly contradicts the scene instruction.
- Character/deity contract: The forehead is plain, crown is a simple low band with one feather, and Krishna’s blue skin reads as deep matte blue. A 36×36 skin-only patch at x=140–175, y=300–335 on a boy’s face has RGB channel medians 201, 116, 52 and median R−B 148. **Defect:** the sampled face and the other boys’ exposed skin visibly read as orange/copper, rather than natural warm brown required by the plan and cowherd-boys contract.
- **Verdict: needs-fix.** The river and orange-reading skin are full-frame-visible issues.

### Stanza 2 — v010

- Candidate: `artifacts/d050/s002/landscape/candidate-v010.png` (1672×941)
- SHA-256: `0d639f379ddcbe86d63d5f72d1e625cf33199bed141a6a9afe97f660f890f695`
- Review time: `2026-11-28T07:37:07Z`
- Anatomy: One youthful Krishna with connected limbs and ordinary proportions. No duplicate people or animals.
- Faces: Face is clear and natural at native size; no malformed features.
- Hands/feet: The open right hand shows four fingers and one thumb. Both grounded feet are fully visible and show five toes apiece.
- Clothing and cast: Yellow dhoti, muted red-orange shawl, long dark hair, low band and upright feather; no other cast members or unsupported animals/buildings. Modest dress.
- Text/signature artifacts: None seen, including along the riverbank and corners.
- Scene/reference fidelity: Krishna is grounded among flourishing trees, creepers, water, hills, earth, and fields. The candidate follows the plan’s direction to use only the broad flourishing-landscape cue from photo 002; it omits that source’s halo, ornate staging, birds, butterflies, and monuments.
- Character/deity contract: Smooth unmarked forehead, no tall crown, deep matte blue skin, and no disallowed ornament. Feet touch the ground naturally without a pedestal.
- **Verdict: pass.**

### Stanza 3 — v010

- Candidate: `artifacts/d050/s003/landscape/candidate-v010.png` (1672×941)
- SHA-256: `3f6179d5cb93d7048dddfa12e23bd7f0d12227c5de99cfd106c1577a588b7e0d`
- Review time: `2026-11-28T07:37:07Z`
- Anatomy: Krishna’s two arms and legs connect naturally; his hands hold the flute. The suspicious calf has one coherent body, four attached legs, two ears, one face, and one tail. No extra or fused limbs.
- Faces: Krishna’s face is legible and youthful. The demon calf has one face and the restrained unusual gaze called for by its contract; no duplication.
- Hands/feet: The flute-holding hands are closed, with no visible digit error. Both visible Krishna feet show five toes each.
- Clothing and cast: Krishna’s established dhoti, shawl, low band, and single feather are present. No human companions; the ordinary calves are separate from the suspicious calf. Modest clothing.
- Text/signature artifacts: None seen in sky, water, meadow, or corners.
- Scene/reference fidelity: The left-foreground flute-playing Krishna, separated suspicious calf, grazing calves, Yamuna, and distant Govardhana align with plan line 136 and the story cue in photo 003. It is independently recomposed from the reference.
- Character/deity contract: Krishna has a plain forehead and deep matte blue skin; Vatsasura remains a recognizable calf with muted markings and no grotesque anatomy.
- **Verdict: pass.**

### Stanza 4 — v012

- Candidate: `artifacts/d050/s004/landscape/candidate-v012.png` (1672×941)
- SHA-256: `4e47c265892b1ca6f83f18459671c4008ef4d6ad967d98ee71896944a52f85cb`
- Review time: `2026-11-28T07:37:07Z`
- Anatomy: Krishna has two connected arms gripping the calf’s hind legs and two natural legs. The calf has one head/body, four legs, and one tail. No extra limbs or duplicate creature.
- Faces: Krishna’s face is intact; the calf’s turned face remains recognizable and non-graphic.
- Hands/feet: Both gripping hands are closed around the calf’s legs and show no visible extra digits. Krishna’s two feet are visible, each with five toes.
- Clothing and cast: Krishna is alone, clothed in the established yellow dhoti and muted red-orange shawl. No exposed skin beyond ordinary traditional dress.
- Text/signature artifacts: None seen on the tree, earth, river, or corners.
- Scene/reference fidelity: The strong diagonal swing toward one large tree follows the plan at line 187 and the mapped story in photo 004. No blood or gore.
- Character/deity contract: Plain forehead, low feather band, deep matte blue skin; Vatsasura’s calf anatomy is coherent. Ordinary ochre ornament only.
- **Verdict: pass.**

### Stanza 5 — v025

- Candidate: `artifacts/d050/s005/landscape/candidate-v025.png` (1672×941)
- SHA-256: `4d0b1002632277e3d815ec5135ac802f2f28da94e4e0f66f4dfc5651db4e5600`
- Review time: `2026-11-28T07:37:07Z`
- Anatomy: Krishna is naturally proportioned. The fallen calf is one coherent creature with four attached legs and one tail; no detached or duplicated limb.
- Faces: Krishna’s face is intact; the calf’s closed-eyed fallen face is legible and not grotesque.
- Hands/feet: Krishna’s outstretched hand and lowered open hand each show four fingers and one thumb. Both feet show five toes each.
- Clothing and cast: Krishna is the sole human figure in modest traditional dress. No devas or additional people appear, as the plan requires.
- Text/signature artifacts: None seen in the petals, tree, grass, earth, river, or corners.
- Scene/reference fidelity: No stanza-specific reference photo or caption is mapped (plan line 238 and reference map line 108). The fallen demon calf, damaged tree, and falling flowers visibly communicate the planned aftermath; no extra people are added.
- Character/deity contract: Krishna’s forehead is plain and his skin is deep matte blue. Vatsasura remains a calf, and the scene is non-graphic.
- **Verdict: pass.**

### Stanza 6 — v013

- Candidate: `artifacts/d050/s006/landscape/candidate-v013.png` (1672×941)
- SHA-256: `5ba2f76498c9f5c2dc1cc0c98d03acb29536ee359016bc8c7c826ff09f62337f`
- Review time: `2026-11-28T07:37:19Z`
- Anatomy: Krishna and three boys have connected, ordinary two-arm/two-leg anatomy. The figures are distinct with no fusion or accidental duplication.
- Faces: Krishna and each boy have separate, legible faces and expressions. No malformed features.
- Hands/feet: Krishna’s raised open hand shows four fingers and one thumb. The boys’ hands at chin/chest and cupped to ask are not open-palm poses; no visible digit defect. Krishna’s two feet and the boys’ clearly visible feet each show five toes.
- Clothing and cast: Krishna and a small group of distinct boys only; no gopikas, adults, or returned demon. Bare male upper torsos are ordinary traditional dress. The boys’ skin-only patch at x=480–515, y=405–440 has RGB medians 172, 100, 48 and median R−B 123; despite being just above the plan’s approximate guide, the color reads as natural warm brown in the full image, not orange.
- Text/signature artifacts: None seen in foliage, petals, river, ground, or corners.
- Scene/reference fidelity: The boys look up at falling flowers and Krishna gestures toward the tree, matching plan line 289 and the mapped story cue in photo 006.
- Character/deity contract: Krishna’s forehead is plain; established blue skin and costume are maintained. The boys are visually distinct children with modest village wraps.
- **Verdict: pass.**

### Stanza 7 — v014

- Candidate: `artifacts/d050/s007/landscape/candidate-v014.png` (1672×941)
- SHA-256: `a5fb3eebe4e0d0c4150a1a68da8c34ae21002882be6245db71e700e668646138`
- Review time: `2026-11-28T07:37:19Z`
- Anatomy: Krishna and the boys are connected and distinct. Bakasura has one head and beak, two wings, two attached legs, and one body; its legs and toes are bird anatomy, not extra human limbs.
- Faces: Human faces are legible, without malformed or duplicated people. The crane has one coherent head and eye.
- Hands/feet: The rear boy’s pointing open hand shows four fingers and one thumb. Krishna’s hands are cupped at the water, not open; no visible hand defect. Krishna’s feet show five toes each. The boys’ feet and digits are smaller; no error is visible at native scale.
- Clothing and cast: Krishna and three companions are present at the river under intense sun; no cattle or other animals. Traditional modest wraps. A 36×36 skin-only patch on a boy at x=270–305, y=405–440 has RGB medians 179, 101, 46 and median R−B 132. **Defect:** the boys’ exposed skin reads orange/terracotta in the full composition and enlarged crop rather than the clearly brown skin required by the boys’ contract.
- Text/signature artifacts: None seen in river, ground, sky, or corners.
- Scene/reference fidelity: The pre-attack moment beside the Yamuna and one immense crane with wings in motion follows plan line 340 and photo 007. The beak is closed; no attack is shown.
- Character/deity contract: Bakasura’s cream/ochre/charcoal colors and two-wing crane form are coherent. Krishna’s forehead and blue skin comply. The brown-skin requirement for the boys is not met visually.
- **Verdict: needs-fix.** The orange-reading boys’ skin is visible across the group; the sampled patch is at the right-center human figure’s exposed arm/torso.

### Stanza 8 — v019

- Candidate: `artifacts/d050/s008/landscape/candidate-v019.png` (1672×941)
- SHA-256: `720a35a48e4b6b30c8341c730ede96b3cacb03f626f56efc6c63f22ab151a75f`
- Review time: `2026-11-28T07:37:19Z`
- Anatomy: Krishna’s two arms connect to his body and hold the two beak halves. Bakasura has one body, one head, one beak split into two halves as allowed during defeat, two wings, and two legs. No extra beak, head, wing, or limb.
- Faces: Krishna’s face is intact. The crane has one recognizable head; the boys are separate and not duplicated.
- Hands/feet: Krishna’s gripping hands are closed and show no visible digit error. The boys’ visible gesturing open hand shows four fingers and one thumb. Krishna’s two feet show five toes each; small companion feet show no visible error at native scale.
- Clothing and cast: Krishna and a small group of cowherd boys only. No gore or exposed skin beyond ordinary traditional dress. A 36×36 skin-only patch on a boy at x=350–385, y=440–475 has RGB medians 180, 103, 47 and median R−B 133. **Defect:** the boys’ exposed skin reads orange/terracotta in the full image and enlarged crop, not natural warm brown.
- Text/signature artifacts: None seen on bird, ground, water, vegetation, or corners.
- Scene/reference fidelity: The candidate shows Krishna free and unharmed, gripping the separated beak halves, with companions secondary. It follows plan line 393 and the story in both mapped photos 008 and 008-2; it omits the reference’s literal swallowing/fire depiction and has no gore.
- Character/deity contract: The beak split is explicitly allowed for this moment. Bakasura’s muted cream/ochre/charcoal bird form and Krishna’s plain forehead/blue skin comply. The boys’ skin color does not.
- **Verdict: needs-fix.** Orange-reading skin appears on the group; the sampled patch is on the rightmost boy’s exposed upper arm.

### Stanza 9 — v018

- Candidate: `artifacts/d050/s009/landscape/candidate-v018.png` (1672×941)
- SHA-256: `9c2b3fe913b2ac895cb1202ab8d79c6f58dce018754ffc4331afb56b40f99a3a`
- Review time: `2026-11-28T07:37:19Z`
- Anatomy: Krishna has ordinary connected two-arm/two-leg anatomy. The small distant crane remains one intact bird; its miniature toes and feather details are too small to resolve, with no visible error at native size.
- Faces: Krishna’s face is intact and legible. No other people are present or duplicated.
- Hands/feet: Krishna’s open gesturing hand has four fingers and one thumb; both visible feet show five toes each.
- Clothing and cast: Krishna alone, as the plan specifies. Traditional modest clothing, no unsupported cattle, companions, devas, or named figures.
- Text/signature artifacts: None seen in petals, path, river, sky, or corners.
- Scene/reference fidelity: The plan at line 446 directs a calm homeward path, flower shower, and small distant defeated crane. The candidate shows those elements. The reference caption mentions cowherd boys and cattle, but the plan explicitly excludes them and the candidate follows that plan.
- Character/deity contract: Plain forehead, low band with one feather, deep matte blue skin, and restrained painted ochre ornament only.
- **Verdict: pass.**

### Stanza 10 — v014

- Candidate: `artifacts/d050/s010/landscape/candidate-v014.png` (1672×941)
- SHA-256: `de98f1f9448b112cac0444e84bd0984dba8fe3512851a92aa3e666a8a4a3f35c`
- Review time: `2026-11-28T07:37:19Z`
- Anatomy: Krishna and three distinct gopikas have connected limbs and ordinary proportions. No fused or duplicated person.
- Faces: The four faces are legible and distinct. No malformed face.
- Hands/feet: The leading gopika’s open welcoming hand shows four fingers and one thumb. Krishna’s flute-holding hands and the second gopika’s joined palms are closed gestures; no digit anomaly is visible. Krishna’s two feet and the clearly visible gopika feet show five toes each.
- Clothing and cast: Krishna with flute and a small group of modestly dressed gopikas at a Vraja home; no animals or additional adults. Jewelry is restrained painted ochre. A 36×36 skin-only patch on the left gopika’s face at x=220–255, y=300–335 has RGB medians 210, 118, 49 and median R−B 162. **Defect:** the women’s exposed skin visibly reads orange rather than warm brown required by the group contract.
- Text/signature artifacts: None seen on the house, ground, foliage, or corners.
- Scene/reference fidelity: No stanza-specific photo or caption is mapped (plan line 495; map line 108). The image follows the plan’s no-reference composition: Krishna plays flute near the Vraja home as gopikas approach joyfully; no cattle or other animals.
- Character/deity contract: Krishna’s forehead is plain, with one low band and feather; his skin is deep matte blue. The gopikas are distinct, but their sampled skin color reads orange rather than the contract’s warm-brown mineral pigment.
- **Verdict: needs-fix.** The orange-reading skin covers the approaching group and is visible at full-image size.

## Captain-call inventory and approval state

This independent review raises no unresolved captain choice. The pending captain art approval is the standing approval state and is not a decision created by this review. No image is approved by this report; `art/approved/d050.json` was not read or modified.
