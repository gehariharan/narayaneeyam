# D052 landscape leads: independent exact-checksum visual review (review A)

Reviewer: crewmate task `d052-review-a`. This is an independent read-only visual review. It is **not** artwork approval. All ten images remain **unapproved**, and nothing here grants or implies captain art approval.

Review window (UTC): 2026-11-27T22:31:22Z (hash verification) to 2026-11-27T22:47:21Z (final hash re-verification). Per-image inspection times below come from the filesystem mtimes of the crops I made for that image.

## Summary

| Stanza | Version | SHA-256 (verified) | Verdict |
|---|---|---|---|
| 1 | v011 | `f61514012450d6528a6c9ef322131faa958de2091ad6f334f22e5a1187e015dd` | **pass** (the plan's disclosed deviations are present) |
| 2 | v002 | `cd88f130767f7e1082717cee96497995d82779a2b2e2970626155013cf315374` | **pass** |
| 3 | v003 | `1416440354844cfe9d639ade335caa4e4a25988f282ab224bbe0a8862dbb0d6c` | **pass** (the plan's disclosed deviations are present) |
| 4 | v005 | `203537fc740638413c8852fb084fdb3c2c5ece29b0a7129040f7c063fa92340f` | **needs-fix** |
| 5 | v003 | `3877576ba175951d8ecec7a6475929cc910ad133db3b163c720144b4f4218f60` | **pass** (the plan's disclosed deviations are present) |
| 6 | v005 | `f729347b8245366318fdd9bd25b53026448bf4a830b639a936d842efd0ea6190` | **pass** |
| 7 | v003 | `7e6ca29e7ed8fa1bfbbae4c9697253e14e3233bc4df534b7c4ff3614bca911f9` | **pass** (the plan's disclosed deviations are present) |
| 8 | v003 | `3d6bcc87ba5129f4a8fde3b30ee9a6d56f7a2c0ad4f8880290943dd23f0e8bae` | **needs-fix** |
| 9 | v002 | `e8b9f32d3b963abec0dce7c3e20135f90356e315811d4071c8a9407c4569fd1a` | **needs-fix** |
| 10 | v005 | `67f5b6ee655512e415e8dcc98afecf817596822a5956179ca739b03e9906bfb4` | **needs-fix** |

Each verdict applies only to the exact checksum shown.

**Binding caveat. The plan does not name the reviewed versions for stanzas 4, 6 and 10.** The frozen plan (`1e5220…1c54`) names **v003** as the candidate for stanzas 4, 6 and 10 (`fc59d2843dcf…`, `8401c5fc919f…`, `80943feee84c…`). The brief told me to review **v005** for those stanzas (`203537fc…`, `f729347b…`, `67f5b6ee…`). I reviewed the v005 files the brief named, against that plan's scene brief and contracts for those stanzas. However, the plan bytes in force do not select these three checksums. The producer status notes in the plan for those stanzas describe v003, not the images reviewed here, so I treated nothing in them as a disclosure for v005. Before this review can count toward a selection, the plan must be updated to bind the v005 checksums, or the reviewed versions must be changed. Stanzas 1–3, 5 and 7–9 match the plan's named version and checksum exactly.

## Method and evidence

### Hash verification (mechanical, not retyped)

I generated both check lists programmatically from the launch-brief record, `/home/gehariharan/firstmate-narayaneeyam-mate/state/operational-inbox/1795818666-62f95e575b5c225d.msg`, using `grep` and `sed`. They are:

- `.review-scratch/hashes-images.txt`: 10 candidates and 10 references.
- `.review-scratch/hashes-contract.txt`: 12 contract files.

`sha256sum -c` passed on all 32 entries at 22:31Z and again at 22:47Z. There were no mismatches.

### Contract files actually read (actual SHA-256; every one equals the brief's expected value)

| File (frozen copy under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d052-production/review-contract-a/art/`) | SHA-256 |
|---|---|
| `plans/d052.json` (FINAL plan) | `1e5220509ba78c57d79aded81cdecda6e8c60ff38a77536668a8545d2f081c54` |
| `bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `bible/characters/vraja-boys/character.json` | `70cedf227d0ad65abc880fa42062a4aa38e8d2f9e08f21d14fee619e5914ee53` |
| `bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `bible/characters/vraja-cattle/character.json` | `38422f6861aaca040d43d24a0c89b8413893b80bf4a077c2906c89012f291361` |
| `bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `bible/characters/lakshmi/character.json` | `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c` |
| `bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |

Other files read under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/` (read-only):

| File | SHA-256 |
|---|---|
| `content/sources/d052/reference-map.json` | `0d18bf6b7219d9e2a77071eb4732ac051cb5ad0445ccde9b9304078af8b15220` |
| `intake/D052/photo-captions.txt` | `4c8bce6fb21a14901a80009ed95e7054d1d0310c0aa286791a39463740561b91` |
| `content/daskams/d052.json` (chapter content; stanza→caption mapping) | `7988cf6ad11c0ddc7e541bcfcbb569ed8f8497870fa495a89ea34bb76192f501` |
| `artifacts/characters/brahma/character-sheet-candidate-v003.png` (the Brahma contract's `approved_reference.path`, viewed for forehead-mark iconography) | `8c320e04717f0552b6f223413b9c277a72c6543c63ff0525e0eef63815d93b3e` |
| `artifacts/characters/lakshmi/character-sheet-approved-v001.png` (the Lakshmi contract's `approved_reference.path`) | `14b3faddb5718baf92167a4ca121f016686cf9d6c4e365721f51dde367868c4d` |

### Reference mapping

`content/daskams/d052.json` sets `commentary_source = intake/D052/photo-captions.txt#N` for stanza N. Together with `reference-map.json` (`mapped_stanzas` 1–10, `missing_stanzas` [], `second_pictures` []) and each plan row's `reference_paths[0]`, this maps photo `NNN.jpg` to stanza N for N = 1–10. There are no missing photos and no second pictures. `nostanza-01.jpg` and `nostanza-02.jpg` are text pages and correctly unmapped. The OneDrive copies of `001.jpg`–`010.jpg` at `/home/gehariharan/OneDrive/Pictures/Narayaneeyam Studio/intake/D052/` are byte-identical to the intake copies (sha256 compared per file).

### Inspection procedure

- I viewed each candidate at full frame and its reference photo.
- I cropped detail views with ImageMagick through a guard script, `.review-scratch/scripts/crop.sh`. It refuses any output path under `artifacts/` or `intake/` and writes only to `.review-scratch/out/` in this worktree. No input file was modified, and `mogrify` was not used.
- For every image I cropped: faces, every visible open hand and foot of main figures (digits counted at 4–10×), deity heads and arms, crowded groups, every animal's legs and heads, and all four corners plus the ground for text or signatures.
- I sampled skin with `.review-scratch/scripts/sample.py`, which reports per-patch median R, G, B and R−B / B−R. I verified each patch by drawing its rectangle on a crop (`mark.sh`). Patches that landed on hair, cloth or jewellery were discarded and re-placed, and only skin-only patches are reported.
- No text, signature, logo or watermark artifact was found in any of the ten images (all corners, grass, ground, water and sky checked).

### Not read (per brief)

I did not read `artifacts/d052/reviews`, any existing review record or report, `visual-reviews.json`, producer status or evidence files, or other reports under `data/`. The plan's own `candidate_status` strings are producer notes inside the frozen plan. I read them only after forming my own findings, and used them solely to identify "disclosed deviations". They are not independent evidence and are not reproduced as such.

### Plan-internal inconsistency noted

`continuity.balarama_contract` points to `art/bible/characters/balarama/character.json`, the shared toddler-stage contract. `continuity.balarama_identity` and `character_bible_refs` instead specify `d072-balarama-vraja-youth` and say not to use the toddler contract. Only the d072 contract was supplied, and stanza 6 was judged against it.

---

## Stanza 1 — v011 — `f61514012450d6528a6c9ef322131faa958de2091ad6f334f22e5a1187e015dd`

Inspected 2026-11-27T22:32:12Z–22:39:04Z UTC (28 crops). 1671×941. Reference: `intake/D052/001.jpg` (Brahma on a white swan in flight).

- **Anatomy:**
  - Krishna has ordinary youthful proportions with two arms and two legs.
  - Brahma has four arms in standard paired iconography. The upper and lower arms branch at each shoulder with armlets and are all visibly attached (crop 1110,110 460×280).
  - The swan has one head, two trailing legs and a near and a far wing.
  - All cattle have one head each. Leg counts are consistent with occlusion: three calves are partly behind the maya veil by design, and the left cow's front legs are behind the calf.
- **Faces:**
  - Krishna has calm almond eyes and a youthful face.
  - Brahma shows three faces from the front (central plus two profiles) under three crowns, consistent with "four heads, three visible".
- **Hands and feet:**
  - Krishna's hands, palms open and hanging: thumb + 4 fingers on each (crops at 200,540 and 430,540).
  - Krishna's near foot: 5 toes.
  - Krishna's far foot (≈380–460, 860–910): I count five toe ends, with the 4th and 5th slim and tightly packed. The plan's disclosed note on this foot is consistent with what is visible.
  - Brahma's lotus and rosary hands: thumb + 4 wrapped fingers each.
  - Brahma's book hand: four fingers visible under the book, thumb hidden behind it.
  - Brahma's pot hand: a closed fist around the handle. **Disclosed deviation present:** the attribute grips obscure some Brahma digits. Nothing visible is malformed.
- **Clothing and cast:**
  - Krishna wears a yellow dhoti and red-orange shawl, with a bare torso, necklaces, earring, armlets and bangles.
  - Brahma wears cream and saffron robes with the sacred thread and a bare upper torso (ordinary traditional dress).
  - Cast: one Krishna, one Brahma, the swan, three cows and four or more calves, all distinct. No duplicates.
- **Text/signature artifacts:** none.
- **Scene and reference fidelity:**
  - Brahma rides the swan at right, at the pasture edge.
  - Krishna stands still at left-middle with both hands visible and no instrument.
  - Calves dissolve into a curved opaque veil across the lower centre, showing the beginning of the test.
  - The swan echoes the reference (white body, red beak and legs) without copying its composition.
  - All faces, Brahma's four hands and Krishna's hands and feet are inside the frame.
- **Character/deity contract:**
  - **Disclosed deviation present:** Krishna's forehead has two isolated pale flecks, about 2×2 px each, at ≈(375,247) and (386,238). They are not visible at full-frame viewing. Otherwise the forehead is uninterrupted blue.
  - Krishna has one low gold band and one upright feather.
  - Krishna's skin: forehead B−R 88 (deep indigo).
  - Brahma's skin: cheek R−B 119 and 121, chest 125, arm 124. This sits at the guide and reads as warm tan rose-ochre, not orange.
  - Brahma's central face has a thin pale vertical forehead stroke. The approved Brahma reference sheet (`8c320e04…`) carries forehead marks on all faces, so I treat this as part of the contracted identity and record it as an observation.
- **Verdict: pass.** No undisclosed defect is visible.

## Stanza 2 — v002 — `cd88f130767f7e1082717cee96497995d82779a2b2e2970626155013cf315374`

Inspected 22:34:04Z–22:34:34Z UTC (15 crops; corner and skin checks in the same window). 1672×941. Reference: `intake/D052/002.jpg` (Brahma on the swan above, boys hidden in a cave below right).

- **Anatomy:**
  - Krishna has ordinary youthful proportions and two arms.
  - Four cows are each distinct, with natural legs. The middle cow's tail emerges from behind Krishna's shawl.
  - The three small cave boys sit naturally; they are miniatures.
- **Faces:**
  - Krishna has a clean profile three-quarter face.
  - The cave boys are miniatures with faces about 10 px. Nothing visible at that scale is wrong.
- **Hands and feet:**
  - Rice hand: four fingers curl around the half-eaten rice ball, thumb hidden behind it (natural grip).
  - Extended hand: thumb + 4.
  - Krishna's feet: 5 toes each.
- **Clothing and cast:**
  - Krishna wears a yellow dhoti and red-orange shawl.
  - The boys wear simple cream, maroon and olive cloth.
  - Cast: one Krishna; no duplicates.
- **Text/signature artifacts:** none.
- **Scene and reference fidelity:**
  - Krishna turns, holding a bitten rice ball, and gestures toward the forest edge.
  - The cows low with open mouths and no calves are present (the calves are "absent").
  - The cave with three hidden boys sits far right as context, and no one is shown bound or trapped.
  - Brahma is not shown; the plan's character list for stanza 2 does not include him.
  - The composition is independent of the reference.
- **Character/deity contract:**
  - Krishna: cheek B−R 77, chest 79. One plain band and feather.
  - Forehead plain: a single faint grey speck of about 2 px at ≈(582,162) is part of the surface texture and not readable as a mark.
  - Cave boys: R−B 81–83, natural warm brown.
- **Observation:** this image carries a strong fine brush/stipple surface texture that is heavier than stanza 1's (see `series.json` "no texture overlay used as a substitute for flat mural drawing"). It is a style point, not a defect under the review standard.
- **Verdict: pass.**

## Stanza 3 — v003 — `1416440354844cfe9d639ade335caa4e4a25988f282ab224bbe0a8862dbb0d6c`

Inspected 22:34:47Z–22:39:04Z UTC (29 crops). 1672×941. Reference: `intake/D052/003.jpg` (glossy assembly of multiple divine forms with a central child Krishna).

- **Anatomy:**
  - One Krishna and three distinct gopa boys walking. Each has two arms and two legs with natural stride.
  - Two calves, each with four legs and one head.
- **Faces:** four distinct faces (Krishna and three boys), with no cloning.
- **Hands and feet:**
  - Krishna's extended hand: thumb + 4.
  - Krishna's flute hand: four fingers curled on the flute. **Disclosed deviation present:** the thumb is partly obscured by the grip.
  - Boys' visible hands: thumb + 4 on each of four hands checked (crops at 290,550; 770,320; 990,540; 1050,530).
  - Krishna's front foot: 5 toes.
  - Krishna's rear foot (heel raised, ≈400–480, 820–870): four toe ends are clearly divided and a fifth is plausible but compressed. **Disclosed deviation present.**
  - Boys' front feet: 5 toes each. Rear feet are foreshortened and natural.
- **Clothing and cast:**
  - The boys wear short cream, olive and maroon village dhotis, with bare torsos (ordinary).
  - Krishna wears a yellow dhoti and red-orange shawl.
- **Text/signature artifacts:** none.
- **Scene and reference fidelity:**
  - Late-afternoon sun and a village path toward Vraja.
  - Boys and calves in muted cloth echo Krishna's play, with one singular blue Krishna in the foreground.
  - The composition is not copied from the reference.
  - Krishna carries a flute. The plan's no-instrument rule is stanza-1-specific, so this is an observation only.
- **Character/deity contract:**
  - Krishna: forehead B−R 81, cheek 74, chest 79.
  - Boys: R−B 114–124 (chest 120/123/114, cheek 124/120/119). This straddles the guide and reads as natural warm copper-brown, not orange.
  - Observation: an isolated warm-tan speck of about 2×2 px (peak RGB 169,147,133 on blue around 80,106,155) sits above the right brow at ≈(546,155). It is pigment-fleck sized, not tilak-shaped, and not noticeable at full-frame viewing. The plan does not mention it, and I note it for producer attention.
- **Verdict: pass.**

## Stanza 4 — v005 — `203537fc740638413c8852fb084fdb3c2c5ece29b0a7129040f7c063fa92340f`

Inspected 22:36:11Z–22:37:23Z UTC (26 crops). 1672×941. Reference: `intake/D052/004.jpg` (Gopikas and cows receiving the boys and calves).

The plan names v003 for this stanza, not this checksum (see caveat above). None of the plan's v003 notes is treated as a disclosure for this image.

- **Anatomy:**
  - Two kneeling mothers, three boys and one Krishna, each with two attached arms.
  - Cattle: three cows and three calves. The centre calf's head is naturally hidden behind boy 2, and the leg counts are consistent with occlusion.
- **Faces:** all distinct and well formed.
- **Hands and feet:**
  - Krishna's two open hands: thumb + 4 each.
  - Left mother's hand: thumb + 4.
  - Right mother's two hands: thumb + 4 each.
  - Boy 1's hand on the calf: four fingers.
  - Boy 2's raised hand: thumb + 4. His lower hand: four fingers and thumb.
  - Boy 3's two hands: thumb + 4 each.
  - Krishna's near foot: 5 toes. His far foot: big toe plus four tightly packed small toes.
  - The left mother's tucked foot at the extreme lower-left corner shows four toes, the fifth occluded by the angle (observation).
  - Faint pale tan arc across Krishna's right palm at ≈(1053–1063, 477–495) (observation).
- **Clothing and cast:** village saris with blouses, modest; boys in short dhotis.
- **Text/signature artifacts:** none.
- **Scene and reference fidelity:**
  - Forest-edge reunion at sunset, with mothers welcoming boys and cows nuzzling calves; it matches the caption and verse.
  - Krishna appears noticeably younger and more child-like (about 5 head-heights) than in stanzas 1–3. That is still not infant-like, but it is a continuity drift (observation).
  - A soft yellow glow surrounds the peacock feather (observation).
- **Character/deity contract — defects:**
  1. **Undisclosed forehead mark on Krishna.** A tilak-shaped mark sits at ≈x 941–947, y 320–337, mid-forehead: a short vertical pale stroke over a teardrop outline. The pixel dump shows R rising to about 131 against a skin base of about 100. The mark is clearly shaped at 2× and faintly visible at 1× on the focal figure in the centre of the frame. The Krishna contract requires a "plain, smooth forehead with no mark", and the plan repeats "plain bare forehead". A viewer looking at the central figure's face would see the faint namam shape.
  2. **Saturated orange cattle against the cattle contract.**
     - The large centre cow (≈430–840, 205–470) has coat RGB 231,140,44, R−B 187.
     - The centre calf (≈585–715, 555–800) has coat RGB 244,145,34, R−B 209.
     - `vraja-cattle` lists "no saturated orange coat" under `never`, and the plan applies "Follow each named character contract" to every stanza.
     - At full frame these read as bright saffron-orange animals, clearly unlike the cream and tan cattle elsewhere. For comparison, stanza 2's tan cow measures 202,127,60 and stanza 3's brown calf 165,98,45.
- **Skin:**
  - Krishna forehead B−R 66.
  - Mothers' cheeks R−B 119, boys 119–121. This is at the guide and reads as natural warm brown.
- **Verdict: needs-fix** (forehead mark; orange cattle).

## Stanza 5 — v003 — `3877576ba175951d8ecec7a6475929cc910ad133db3b163c720144b4f4218f60`

Inspected 22:37:47Z–22:39:04Z UTC (19 crops). 1672×941. Reference: `intake/D052/005.jpg` (mothers and cows embracing child forms).

- **Anatomy:**
  - The kneeling mother embraces Krishna. Her near arm reaches his shoulder and her far hand appears over his shoulder from behind his back.
  - **Disclosed deviation present:** Krishna's second hand is hidden by the embrace. His right arm passes behind her forearm.
  - The cow and calf each have one head, four legs and a tail. The calf's two ears are stacked behind its head.
- **Faces:** the mother and Krishna share mutual gaze; both are well formed.
- **Hands and feet:**
  - Krishna's hanging hand: thumb + 4, confirmed at 9× (crop 808,580).
  - The mother's two hands on Krishna's shoulder: the back hand shows four fingers with the thumb hidden; the front hand shows thumb + four, with the ring fingertip tucked under the back hand's fingers. **Disclosed deviation present:** the fingertips overlap his shoulder.
  - Krishna's near foot: 5 toes. His far foot: big toe plus four small toes, the outer ones indistinct. This is consistent with the plan's disclosed note.
  - The mother's two tucked feet: 5 toes each.
- **Clothing and cast:** sari with blouse and a small midriff gap (ordinary traditional dress); one Krishna.
- **Text/signature artifacts:** none.
- **Scene and reference fidelity:** an intimate mother–child embrace beside a cow nuzzling its calf, in a quiet pastoral setting, with a single Krishna. This fits the plan and the caption's affection theme.
- **Character/deity contract:**
  - Krishna's skin is a lighter slate blue. Forehead B−R 45, cheek 36–42, chest 42, leg 44. This sits at the plan's 40 threshold and reads blue but greyer and paler than stanzas 1–3 (observation).
  - Forehead: one isolated pale speck of about 2×2 px (RGB 152,145,146) between the brows at ≈(1108–1110, 170–171). It is pigment-fleck sized and not noticeable at full frame (observation).
  - Mother: neck and jaw R−B 118–119, foot 115. Natural warm brown.
- **Verdict: pass.**

## Stanza 6 — v005 — `f729347b8245366318fdd9bd25b53026448bf4a830b639a936d842efd0ea6190`

Inspected 22:39:20Z–22:40:39Z UTC (31 crops). 1672×941. Reference: `intake/D052/006.jpg` (procession of Krishna, Balarama and boys with cattle and watching women).

The plan names v003 for this stanza, not this checksum (see caveat above).

- **Anatomy:**
  - Balarama stands in a thinking pose: his right forearm rises to his chin with the elbow resting on his left forearm folded across his body. Both arms are traced to their shoulders and attached (crop 110,220).
  - Krishna's hands are clasped.
  - Boys: boy 1 crouches hugging a calf, boy 2 has his arms raised, boy 3 kneels with one hand under the calf's chin and the far arm around behind its head.
  - The mid-distance mother, cow and calf are all well formed.
- **Faces:** all distinct, no duplicates.
- **Hands and feet:**
  - Krishna's clasped top hand: thumb + 4.
  - Boy 1's hand: thumb + 4 (8×). Boy 2's raised hands: thumb + 4 each. Boy 3's two hands: correct.
  - Feet: Balarama 5 + 5. Krishna near foot 5, far foot four to five with the outer toes compressed. Boy 1 front 5. Boy 2 front 5 (10×). Boy 3 5.
- **Clothing and cast:**
  - Balarama wears a blue dhoti and cream upper cloth, with modest earring, armlets and bangles.
  - The boys wear simple cloth. The mother wears a sari and veil.
  - Balarama's navel is drawn as a small dark four-point mark at ≈(245,430). It is stylised anatomy, not an ornament (observation).
- **Text/signature artifacts:** none.
- **Scene and reference fidelity:**
  - Balarama pauses and observes, with a distinct warm-brown elder brother in blue.
  - Krishna is singular and serene beside him.
  - One mother and cow welcome a calf in the middle distance.
  - The boys and calves show unusual joy. This matches the plan; the composition is independent of the reference.
- **Character/deity contract:**
  - Krishna's forehead is plain (checked at 8×). Cheek B−R 81, chest 85.
  - Balarama: R−B 101–103, warm light-brown, two arms, no crown.
  - Boys: 102–104. Mother: 106. All natural warm brown.
- **Verdict: pass.**

## Stanza 7 — v003 — `7e6ca29e7ed8fa1bfbbae4c9697253e14e3233bc4df534b7c4ff3614bca911f9`

Inspected 22:41:05Z–22:41:59Z UTC (32 crops). 1672×941. Reference: `intake/D052/007.jpg` (Brahma on the swan above a gathering of cowherds with Krishna).

- **Anatomy:**
  - One four-armed Narayana stands. All four arms are attached in paired shoulder branches with double armlets.
  - Brahma sits on a lotus with four attached arms.
  - Four distinct seated boys.
  - Three cows and two calves, with leg counts consistent with occlusion. **Disclosed deviation present:** some distant cattle legs overlap.
- **Faces:**
  - Narayana is serene with closed eyes.
  - Brahma shows three faces, the central one open-mouthed in bewilderment.
  - The boys gaze upward.
- **Hands and feet:**
  - Narayana holds discus (index raised), conch, lotus (palm up, thumb + 4) and mace (four fingers around the shaft).
  - Brahma holds lotus, palm-leaf book (four fingers visible, thumb behind), rosary and pot (fingers curled).
  - **Disclosed deviation present:** attribute grips obscure some exact counts. Nothing visible is malformed.
  - Narayana's feet: 5 + 5.
  - Brahma's feet: 5 + 5. They hang side by side below his crossed shins on the lotus, which reads as crossed ankles (observation).
- **Clothing and cast:** cream and ochre dhoti with maroon drape; boys in simple cloth; one Narayana, no cloned deity.
- **Text/signature artifacts:** none.
- **Scene and reference fidelity:** a year-end forest vision. One readable four-armed Narayana among the boys and calves, with Brahma watching in bewilderment. Narratively young Krishna does not appear, so no extra arms are transferred.
- **Character/deity contract:**
  - Narayana: B−R 44–48, a dark muted rain-cloud blue.
  - Narayana carries an ochre oval forehead ornament and a peacock feather in his crown. The `d027-vishnu` contract asks for identity "consistent with approved Guruvayurappan identity cues", where both are ordinary iconography. The plan's "restrained ochre ornaments" covers the ornament. Recorded as observation; the captain may prefer a feather-free Narayana to keep him distinct from narrative Krishna.
  - A flat golden halo disc sits behind him. It has no rays.
  - Brahma: R−B 110–115.
  - Boys: 104–115, natural warm brown.
  - The cows wear thin ochre neck bands at ≈(255–265,575) and (820,560). `vraja-cattle` lists "no … jewelry"; these read as plain rope collars (observation).
- **Verdict: pass.**

## Stanza 8 — v003 — `3d6bcc87ba5129f4a8fde3b30ee9a6d56f7a2c0ad4f8880290943dd23f0e8bae`

Inspected 22:42:15Z–22:46:55Z UTC (22 crops). 1672×941. Reference: `intake/D052/008.jpg` (reclining Narayana on Shesha, Lakshmi at his feet, Brahma on a lotus above).

- **Anatomy:**
  - Narayana reclines with four attached arms: conch upper-left, lotus lower-left, discus raised right, mace lower-right.
  - Shesha has seven connected crowned hoods (an odd number) and one continuous ivory couch with a deep-blue scale band.
  - Lakshmi has two arms. Brahma has four. Three distinct sages pray with folded hands.
- **Defect:**
  - **Narayana's far leg ends with no foot.** Both legs are wrapped in cream pleated cloth, and each ends in a gold-bordered ankle cuff.
  - The near cuff ends in the blue foot that Lakshmi holds (≈970–1080, 690–750; five toes counted).
  - The far (upper) cuff ends at ≈(905–995, 630–700) in a pointed cream cloth tip. No foot emerges, and none is plausibly hidden: the space beyond that cuff shows water background.
  - Lakshmi tending Narayana's feet is the scene's focal action, and at 2× and at full frame a viewer sees two legs but one foot.
- **Faces:** Narayana, Lakshmi, Brahma's three faces and the three sages are all well formed and distinct.
- **Hands and feet:**
  - Lakshmi's lotus hand: thumb + 4. Her hand on the foot: four fingers on top.
  - **Disclosed deviation present:** some deity-hand digits are hidden by attributes (conch, discus and mace grips).
  - Sages' anjali hands are fine.
  - Observation: a pale grey squiggle runs across the knuckles of Narayana's mace hand at ≈(650–680, 620–630). It reads as a ring line or scratch.
- **Clothing and cast:** Lakshmi wears a deep red sari with gold border and a green blouse (contract). The sages wear cream and saffron ascetic cloth. Modest.
- **Text/signature artifacts:** none.
- **Scene and reference fidelity:** one Narayana on a single continuous Shesha, Lakshmi at his feet, Brahma on a lotus above, and the sages, which the reference lacks. It is close in arrangement to the reference but re-drawn in matte mural style.
- **Character/deity contract:**
  - Narayana: B−R 48–51.
  - Lakshmi: cheek R−B 123, warm golden-brown per contract. She has a golden halo. Her forehead namam with red dot matches the approved Lakshmi sheet (`14b3fadd…`).
  - Brahma: face 102, chest 120.
  - Sages: 100–129.
  - Narayana carries a white-and-red urdhva-pundra forehead mark, ordinary Vishnu iconography (observation).
  - The hoods show small forked tongues, not fangs, and calm eyes (observation).
  - The discus is drawn as an eye-like oval (observation).
- **Verdict: needs-fix** (missing far foot).

## Stanza 9 — v002 — `e8b9f32d3b963abec0dce7c3e20135f90356e315811d4071c8a9407c4569fd1a`

Inspected 22:43:53Z–22:46:49Z UTC (19 crops). 1672×941. Reference: `intake/D052/009.jpg` (pastoral meal with Krishna, Balarama and cowherds).

- **Anatomy:**
  - Brahma sits on a lotus with four attached arms. The lotus and pot forearms emerge from behind the rosary and book arms (standard).
  - Krishna sits on a rock with two arms and two legs.
- **Faces:** Brahma shows three faces and looks bewildered upward. Krishna is serene.
- **Hands and feet:**
  - Krishna's raised abhaya hand: thumb + 4.
  - Krishna's rice hand: thumb visible, fingers cupped under the bitten rice ball. A small cream lobed food fragment sits beside it at ≈(1205–1240, 500–520), reading as rice or curd (observation).
  - Krishna's feet: near 5, rear four to five (foreshortened).
  - **Disclosed deviation present:** Brahma's lotus, bead, scripture and pot grips partly obscure finger separation. Nothing visible is malformed.
- **Clothing and cast:** one Krishna and one Brahma. The receding lotus echoes are motifs, not cloned bodies.
- **Text/signature artifacts:** none.
- **Scene and reference fidelity:** Brahma is bewildered before translucent lotus echoes that resolve toward one youthful Krishna holding half-eaten rice. A soft glow sits behind Krishna's head, with no beams. This matches the plan; the composition is independent of the reference.
- **Character/deity contract — defect:**
  - **Brahma's skin reads salmon-orange.** Skin-only patches on the central face, side faces and body:
    - central cheek R−B 141 (RGB 210,115,67)
    - central forehead 151
    - left side-face cheek 130, temple 138
    - right side-face 141 and 126
    - shoulder 146
    - chest under the beads 145
  - Patches overlapping beard or eyebrow were discarded.
  - This compares with Brahma at 110–125 in stanzas 1, 7, 8 and 10.
  - A side-by-side crop (`.review-scratch/out/cmp-brahma.png`) shows the stanza 9 Brahma visibly more orange than the others.
  - The contract asks for "warm muted rose-ochre", and the plan says "not saturated orange; target skin-only cheek red-minus-blue below 120".
  - The region is the whole Brahma figure, ≈(80–690, 190–940). A viewer would see orange rather than muted rose-ochre.
  - The plan's producer note records a lower Brahma cheek value. My verified skin-only patches do not reproduce it.
- **Krishna skin:** B−R 40–47 (lighter slate blue, at threshold; observation). Forehead plain.
- **Verdict: needs-fix** (Brahma reads orange).

## Stanza 10 — v005 — `67f5b6ee655512e415e8dcc98afecf817596822a5956179ca739b03e9906bfb4`

Inspected 22:45:01Z–22:46:17Z UTC (29 crops). 1672×941. Reference: `intake/D052/010.jpg` (Brahma kneeling in prayer before Krishna).

The plan names v003 for this stanza, not this checksum (see caveat above).

- **Anatomy:**
  - Krishna and three boys walk with natural strides.
  - Two cows and two calves, each with one head and four legs.
  - Brahma kneels at the far upper right.
- **Faces:** all distinct. Brahma shows three faces with eyes lowered.
- **Hands and feet:**
  - Krishna's raised hand: thumb + 4. His lower hand: thumb + 4.
  - Boys' hands: open hand thumb + 4; grips on staff and stick correct.
  - Feet: Krishna 5 + rear four (foreshortened). Boys' front feet 5 each. Rear feet are side views.
- **Clothing and cast:** the boys wear modest gold necklaces and earrings with simple dhotis (observation; not royal).
- **Text/signature artifacts:** none.
- **Scene and reference fidelity:** a joyful homeward walk with boys and calves toward the village huts, with Brahma at the far edge as a subdued witness. This matches the plan.
- **Character/deity contract — defects:**
  1. **Undisclosed forehead mark on Krishna.** A faint pale V/U namam of two pale strokes with an ochre dot at its base sits at ≈x 444–456, y 197–216. Pixel dump: strokes R about 110–120 against a skin base of about 75; dot RGB about 154,133,93. It is clearly a tilak shape at 2× and faintly visible at 1× on the lead figure. The contract requires a plain forehead.
  2. **Brahma shows only three arms/hands.**
     - Visible: the rosary hand (upper left), one lower-left hand holding **both** the palm-leaf book and the water pot's handle, and the lotus hand (right).
     - No fourth arm or hand is visible anywhere (crop 1250,20 380×330 at 2.5×).
     - The plan requires "Brahma bows with four heads and four attached arms". The Brahma contract requires four distinct, visibly attached arms, each attribute in one distinct hand.
     - Region ≈(1265–1600, 40–340).
  3. **Saturated orange cattle.** The right cow (≈1230–1630, 360–790) has coat RGB 236,143,54, R−B 182, and its calf (≈1210–1500, 545–840) 235,140,52, R−B 181. This conflicts with the `vraja-cattle` "no saturated orange coat" rule, and at full frame they read saffron-orange.
- **Skin:**
  - Krishna: cheek B−R 85.
  - Boys: R−B 116–126, at or just above the guide; reads warm brown, not orange.
  - Brahma: R−B 126–137, warm tan-peach at this small scale and noticeably less orange than stanza 9 (observation).
- **Verdict: needs-fix** (forehead mark; Brahma arm count; orange cattle).

---

## Recommendations

1. **Plan binding (stanzas 4, 6, 10):** update the plan to name v005 and its checksums for these stanzas, or review the versions the plan names. The stanza 6 v005 pass here can only bind once the plan selects that checksum.
2. **Regenerate or revise** stanzas 4, 8, 9 and 10 for the cited defects:
   - Stanza 4: remove the forehead namam; recolour the centre cow and calf to cream, warm white, muted tan or brown.
   - Stanza 8: show the far foot, or redraw so that only one leg is present.
   - Stanza 9: bring Brahma's skin to muted rose-ochre, R−B below 120.
   - Stanza 10: remove the forehead namam, give Brahma four distinct attached arms each holding one attribute, and de-saturate the orange cow and calf.
3. **Producer attention, not failures here:**
   - Isolated 2 px forehead specks on Krishna in stanzas 1 (disclosed), 3 and 5.
   - Heavy surface texture in stanzas 2, 3, 4 and 10.
   - Krishna's younger look in stanza 4.
   - Krishna at the B−R 40 threshold in stanzas 5 and 9.
   - The peacock feather on Narayana in stanza 7.
4. No source changes are needed from this task, and nothing should ship from it.

## Scratch artifacts

All crops, enlargements, marked sample maps and scripts are in `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/8/narayaneeyam/.review-scratch/` (disposable worktree). No file under `artifacts/`, `intake/`, `content/` or any approval manifest was written, and no image was generated or edited.

## Captain-call inventory

Empty. This review raises no new captain decision. The pending captain art approval for D052 is the standing state, not a decision raised here. All artwork stays unapproved.
