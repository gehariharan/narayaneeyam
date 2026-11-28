# D051 landscape independent visual review

**Review completed:** 2026-11-26T22:39:07Z (UTC)  
**Scope:** five selected landscape candidates, stanzas 6–10. Each verdict below applies only to its listed candidate SHA-256. The frozen plan hash was checked before inspection and is recorded here to bind all five findings to those exact plan bytes. This is an independent review; it does not approve any artwork. No candidate, source, plan, bible, or approval manifest was changed.

## Method and evidence

- Read `STUDIO.md`, the frozen D051 plan and all six frozen character contracts listed below; read the D051 content, reference map and photo captions. The source mapping is plan `reference_paths` plus chapter stanzas 51-6 through 51-10; the matching numbered photos and OneDrive copies were verified against the expected checksums.
- Generated `.review-scratch/hash-check.txt` programmatically from the task’s expected values and paths, then ran `sha256sum -c` on that file. Every listed candidate, reference, contract, `reference-map.json` and `photo-captions.txt` returned `OK`. The five OneDrive photo copies also matched their local expected SHA-256 values.
- Opened each candidate separately at its full 1672×941 native size and each reference separately. Created and inspected focused, 150% enlarged crops only under `.review-scratch/crops/` using ImageMagick `magick -crop ... -resize 150%`; no input image was edited. Native candidate inputs are in the production worktree’s `artifacts/d051/sNNN/landscape/`; the references are `intake/D051/006.jpg` through `010.jpg`.
- Skin patch values below are per-channel medians measured with ImageMagick `-statistic median 1x1` over 30×30 pixel patches selected from skin interiors. R−B is red median minus blue median. The project guide is approximately <120 for warm-brown skin; a value alone was not treated as a defect where the skin still reads naturally brown/ochre at full size.
- Relevant plan lines: stanza 6 `art/plans/d051.json:257-286`, stanza 7 `:301-329`, stanza 8 `:344-372`, stanza 9 `:389-417`, stanza 10 `:433-461`. Content text and stanza IDs are in `content/daskams/d051.json:68-116`; source mapping and reference descriptions are `content/sources/d051/reference-map.json` entries 6–10. Character rules cited below are in the frozen files and line references listed under contract hashes.

## Exact contract and source hashes read

| File | SHA-256 |
|---|---|
| Frozen final plan `art/plans/d051.json` | `6f4407e9b26f8a27cf6727bbe5c7172c73838ae86de524481bbaa0c2acae9796` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Brahma character contract | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| D046 cowherd boys character contract | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| D051 Aghasura character contract | `82803d614431d3ee0abba43124e81f4ed030fc3b0881a55847339a33eb8b9f0f` |
| Devas character contract | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Krishna Vrindavan youth character contract | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Sages character contract | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `content/sources/d051/reference-map.json` | `930f31bc3a4fc017156ee92c63e938a011a26adb27bc516c5ae1660e9f0ad282` |
| `intake/D051/photo-captions.txt` | `24ecea4d23018284ead9c6b22d0c209a8354dda99513d21ca681efba1236ab82` |

## Candidate findings

### Stanza 6 — `candidate-v003.png`

**Candidate SHA-256:** `c06a0f086574939ccfbf7d419ed8737e15d542fce390b2ff8abed0efb84e87eb`  
**Reference:** `intake/D051/006.jpg`, SHA-256 `00831f67bdb1a61af004d937be630ea09f5364b588f46e6842b3b46d095655f6`. Reference-map entry 6 says the photo shows Krishna engaging the mouth but not the throat constriction or safe emergence; that disclosed partial mismatch is present.  
**Review time:** 2026-11-26T22:39:07Z.

- **Anatomy:** One continuous giant python is shown with one coherent head, open mouth, body and tail. Krishna, the four boys, and the two calves have connected visible limbs and ordinary proportions. No duplicate or fused person/creature is visible.
- **Faces:** Krishna and the boys have distinct, coherent faces. No malformed face is visible.
- **Hands/feet:** Krishna’s two extended hands each show five distinct digits (four fingers and a thumb); both exposed feet show five toes. The boys’ hanging hands and stepping feet remain connected and visibly ordinary; no extra or fused digit is apparent at native size.
- **Clothing and cast:** Krishna has a yellow dhoti, muted red-orange shawl, low band and one upright feather, with a plain forehead. Boys wear modest wraps; bare upper torsos are ordinary traditional dress. Two calves accompany the four distinct boys. No exposed or sexualized depiction.
- **Text/signature artifacts:** No readable text, caption, logo, signature or watermark seen in the corners, grass, mouth or ground.
- **Scene and reference fidelity:** The scene includes the open mouth and herd outside, but misses the required throat event. In the full frame, Krishna is ordinary human scale inside the open mouth (roughly x=130–575, y=250–760 of 1672×941); the serpent’s head/mouth is open and not visibly straining, and no broken/collapsed neck or throat expansion appears. This is the central stanza action, required by plan lines 271–276 and content commentary at `content/daskams/d051.json:72`. The source photo’s disclosed incompleteness does not explain the candidate’s omission; the plan explicitly requires the throat action.
- **Character/deity contract:** Krishna’s clothing and two-arm iconography follow the contract (`krishna-vrindavan-youth/character.json:6-16`). His skin reads muted slate blue rather than the specified deep indigo; a 30×30 torso patch at (325,450) measured median RGB (76,86,90), R−B = −14. The hue remains recognizably blue, so I did not count this alone as a clear wrong-colour defect. A skin-only patch on the first boy at (900,560) measured median RGB (161,95,30), R−B = 131; despite the high warm-palette value, the boy reads as warm brown/earth ochre at full size, not plainly orange. Aghasura’s single-head python form follows its character contract (`d051-aghasura/character.json:11-19`).

**Verdict: needs-fix.** The required expanded-throat/choking action is visibly absent; this is noticeable in the full image and is not a miniature-detail issue.

### Stanza 7 — `candidate-v004.png`

**Candidate SHA-256:** `5f3f199f6908ae38333faf36a191e7479f0c9ec7ffe49927a49ba1e1b959b0c2`  
**Reference:** `intake/D051/007.jpg`, SHA-256 `2c6a142b884857b1be5c2a825060efc6e06914f462c2058785a72f4130bbf012`. The disclosed mismatch is present: the photo shows a seated child under a serpent hood, while this candidate depicts the planned sky/light scene.  
**Review time:** 2026-11-26T22:39:07Z.

- **Anatomy:** Krishna has one connected two-arm, two-leg body. Three distinct dancing gods each show two attached arms and legs; their floating poses remain coherent. No duplicated bodies, fused limbs or wrong proportions visible.
- **Faces:** Krishna and the three gods have distinct, coherent faces. Eyes, mouths and beards are well formed at the crop scale.
- **Hands/feet:** Krishna’s two raised/open hands show five digits each; both exposed feet show five toes each. Each of the three dancing gods has two visible open hands with five digits per hand and two visible feet with five toes per foot. No fused or extra digit apparent.
- **Clothing and cast:** Krishna’s yellow dhoti, red-orange shawl, low headband, upright peacock feather and bare forehead match the contract. The three male devas wear modest wraps and headbands. Their bare torsos are ordinary traditional dress.
- **Text/signature artifacts:** No text, signature, watermark, logo or stray mark visible at corners, foliage or ground.
- **Scene and reference fidelity:** Krishna stands under a soft glow with three gods dancing/singing above, as planned. The glow is contained, with no distinct rays or shafts. The reference’s serpent-hood staging is absent, as required. The glowing presence around Krishna communicates the merging light without adding an unrelated scene element.
- **Character/deity contract:** Krishna reads deep matte blue in the arm patch sampled at (605,575), median RGB (143,172,211), R−B = −68; no forehead mark or tall crown. Deva skin patches at (340,220) and (800,235) measured R−B = 131 and 116, respectively; the visible skin reads as warm brown/ochre, not plainly orange. Clothes, crowns and anatomy remain within the generic deva contract (`devas/character.json:8-18`).

**Verdict: pass.**

### Stanza 8 — `candidate-v003.png`

**Candidate SHA-256:** `999296662fef5f19902a06af462aa22ef476fb6bd3160b99b7c3ef62fc2e1a9d`  
**Reference:** `intake/D051/008.jpg`, SHA-256 `020cfb69c9f9c93ce795ca9489ac0fe6a91264d72e49445335ec95a16d35092b`. The disclosed deviation is present: the photo is a crowded meal scene with figures reading as women and no clearly identifiable Brahma or gods. Candidate omits Balarama and uses boys, Brahma and devas per the canonical plan.  
**Review time:** 2026-11-26T22:39:07Z.

- **Anatomy:** Krishna sits with three distinct boys. Their visible arms, legs, hands and feet are connected and coherent. Brahma has three visible faces around the central head and four distinct, attached arms; no duplicated facial features or extra limb is visible. Two generic devas stand behind. No fused or duplicated person.
- **Faces:** Krishna, boys, Brahma’s three visible faces and both devas have distinct, formed features. Brahma’s intentional three visible heads are correct for the front view; his fourth head is behind and unseen.
- **Hands/feet:** Krishna’s food-holding hand and hand resting on his knee each show five digits; both feet show five toes. Brahma’s four hands each hold a separate attribute (lotus, scripture, beads, water pot); the grips are small but no missing/fused digit is visibly wrong. Boys’ visible hands and bare feet show ordinary separated digits at this image size; no wrong visible digit.
- **Clothing and cast:** Krishna wears the expected yellow dhoti and red-orange shawl, low band and upright feather, with plain forehead. Boys wear modest cream/olive/maroon wraps. Brahma has sacred thread, cream/saffron drape and dhoti; the bare upper torso is ordinary traditional dress. Devas wear cream/ochre and muted wraps with modest crowns. No exposed or sexualized depiction.
- **Text/signature artifacts:** Brahma’s palm-leaf scripture has only small non-readable lines; no readable writing, captions, signature, watermark or logo appears elsewhere, including ground and corners.
- **Scene and reference fidelity:** One Krishna shares a simple leaf meal with the boys; Brahma and two devas watch from behind. No Balarama is present. This follows the canonical stanza and the plan rather than copying the photo’s crowded/woman-present composition.
- **Character/deity contract:** Krishna’s sampled skin patch at (1060,515) had median RGB (50,66,111), R−B = −61, consistent with deep matte blue. Boys’ patch at (630,535) had RGB (172,90,44), R−B = 128; it reads warm medium-brown/ochre rather than orange at full scale. Brahma’s torso patch at (740,240) had RGB (178,95,54), R−B = 124 and reads the specified muted rose-ochre. Deva skin patches at (350,180) and (1250,180) measured R−B = 128 and 128; both read naturally warm brown/ochre at full size. The head/arm count, four attributes and restrained dress match `brahma/character.json:20-45`; the generic devas follow `devas/character.json:8-18`.

**Verdict: pass.**

### Stanza 9 — `candidate-v004.png`

**Candidate SHA-256:** `f7c8828ca5e4fbf7c7af2dc96c6f74eacd3b9fed374e18c19a460849dc8c68f3`  
**Reference:** `intake/D051/009.jpg`, SHA-256 `2780de9acb83f5c97cfe33066ebd5f0304483b5fdaccab5f0c279bc75bb60da3`. The disclosed mismatch is present: the source has women and repeated-looking Krishna figures and lacks clearly readable plan props/boys. Candidate has one Krishna, boys, a morsel, flute/horn and praising devas.  
**Review time:** 2026-11-26T22:39:07Z.

- **Anatomy:** Krishna has one connected two-arm, two-leg body. Three boys sit with natural connected limbs; two distinct devas sit behind. No extra, fused or duplicated body or limb.
- **Faces:** Krishna and all five other figures have distinct, well-formed faces. Boys’ laughing expressions remain legible and coherent.
- **Hands/feet:** Krishna’s open raised hand shows five digits; his morsel-holding hand has five visible digits around the food. His crossed legs end in two feet, each with five toes. Boys’ hands resting on knees and exposed feet show separated digits; no malformed hand or foot is visible. Devas’ joined hands are coherent.
- **Clothing and cast:** Krishna has the contract’s yellow dhoti, muted red-orange shawl, low band, one upright feather and bare forehead. The boys wear simple modest wraps. The two background devas wear modest robes and head ornaments. Bare male torsos are ordinary traditional dress.
- **Text/signature artifacts:** No text, signature, watermark, logo or stray artifact in the corners, grass or food leaf.
- **Scene and reference fidelity:** Krishna holds a single rice morsel and gestures to the boys; flute and small horn are tucked at his waist, with gods watching above. The reference’s repeated Krishna/women composition is not copied. The candidate includes the required named scene elements.
- **Character/deity contract:** Krishna’s patch at (720,490) measured median RGB (63,80,109), R−B = −46 and reads deep matte blue. Cowherd skin at (300,525) measured (156,103,59), R−B = 97 and reads warm brown. Deva patches measured R−B = 86 and 92; both read natural warm brown. No deity anatomy issue or extravagant regalia is visible; the two small background head ornaments remain modest in scale and are not palace-like.

**Verdict: pass.**

### Stanza 10 — `candidate-v003.png`

**Candidate SHA-256:** `b74c5f020a50413bb5469d5d62131ab823abc5fbb3c35d4ecf2ecc2972b4105c`  
**Reference:** `intake/D051/010.jpg`, SHA-256 `7157d29a40cc23b18f79937d318a54696bac7532beca3e2418d8858ff8982a58`. The disclosed deviation is present: the photo broadly shows a meal but has women and does not distinguish praising gods or the sacrifice comparison. The candidate uses boys and gods and adds the optional unoccupied altar.
**Review time:** 2026-11-26T22:39:07Z.

- **Anatomy:** Krishna and three boys have connected, coherent bodies and ordinary proportions. The two seated devas have attached arms and legs, and distinct faces. No extra, fused or duplicated person/limb is visible.
- **Faces:** Krishna, boys and devas have well-formed, distinct faces. No duplicate boy or accidental repeated Krishna.
- **Hands/feet:** Krishna’s resting hand shows five distinct fingers; his offering hand is partly occluded by the morsel and recipient’s mouth, with no wrong digit visible. His exposed foot shows five toes; the other is tucked by the seated pose. The boys’ visible hands and feet have ordinary separated digits. The two devas’ joined palms are coherent.
- **Clothing and cast:** Krishna’s clothing, feather, low band and bare forehead fit the character contract. Boys’ clothing is modest; bare upper torsos are ordinary traditional dress. The upper-plane figures are distinct adult devas in robes. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, watermark, logo or incidental mark on the food, water, ground or corners.
- **Scene and reference fidelity:** The meal fills the lower scene, the devas praise from above, and a small empty altar at upper right supplies the plan’s optional sacrificial comparison. The reference’s woman-present crowd is not repeated.
- **Character/deity contract:** Krishna’s patch at (720,535) measured median RGB (109,123,142), R−B = −33; it reads muted blue/slate blue rather than a different skin family. Cowherd skin at (290,520) measured (208,133,75), R−B = 133; it reads warm brown with ochre warmth, not plainly orange. The two deva patches at (605,145) and (1110,145) measured R−B = 132 and 100. Their skin reads warm brown/ochre. **Visible contract defect:** both devas have high, multi-tiered peaked gold crowns (left approximately x=535–620, y=10–100; right x=1065–1155, y=10–100 in the native 1672×941 frame). These are substantially more elaborate and taller than the `devas/character.json:13` “modest crowns”; the repeated crown silhouettes attract notice in the upper scene and read as palace-style regalia. The plan names devas but supplies no exception for this ornament.

**Verdict: needs-fix.** The oversized tiered regalia is visible at full size and exceeds the deva contract.

## Summary and recommendation

- **Pass:** stanza 7 v004, stanza 8 v003, stanza 9 v004.
- **Needs-fix:** stanza 6 v003 (missing required throat-expansion/choking action); stanza 10 v003 (deva crowns exceed modest-crown contract).
- **Uncertain:** none. No ambiguity visible at native size required an uncertain verdict.
- Keep all five images unapproved. The two needs-fix findings identify clear, local reasons for revision; no captain decision is raised by this review. The standing art-approval call remains pending and is not counted as a new review decision.

## Reproduction commands and outcomes

The checksum list was generated programmatically from the brief’s expected digests and candidate/reference/contract paths, saved only at `.review-scratch/hash-check.txt`, then checked with:

```sh
sha256sum -c .review-scratch/hash-check.txt
```

All 20 entries (five candidates, five local references, eight frozen contract files and two local reference metadata files) returned `OK`. The five same-number OneDrive references were individually checked with `sha256sum`; all matched their expected local photo hashes. Candidate dimensions were read with ImageMagick `identify`; all five were 1672×941. Focus crops were generated with ImageMagick `magick` and stored only under `.review-scratch/crops/`.

No software tests were run; this deliverable is a read-only visual review. The required empty captain-call inventory attestation is performed separately with the task-authorized `fm-captain-hold.sh complete ... --none` command after this report was written and checked.
