# D019 independent landscape review

## Scope and result

I independently reviewed the ten selected landscape candidates at native resolution and in enlarged detail crops during 2026-11-29 14:45–14:59 UTC. I compared the images with the frozen final plan, the listed character and scene contracts, canonical D019 stanza text, and every mapped numbered reference photo (including 003-2.jpg and 009-2.jpg). I also checked the corresponding OneDrive reference set; all 12 numbered JPGs have the same SHA-256 as the worktree copies.

The verdicts below are exact-checksum findings, not artwork approvals. S001–S004 pass this review. S005–S010 need fixes for the image-specific reasons below. Every candidate remains unapproved.

## Verification and evidence

Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d019-review-a/expected.sha256'`. All 23 lines reported `OK`: ten selected candidate files, the plan, series bible and nine character/scene contract files, plus the reference-map and caption inputs. No mismatch occurred. The actual contract and source hashes read are:

| File | SHA-256 |
|---|---|
| frozen `art/plans/d019.json` | `63ec5ff0632705851f044f19bef91717fce0a480a706a8c69cb6f3de992643e7` |
| frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| frozen `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| frozen `art/bible/characters/d019-marisha/character.json` | `0ee93eecababb07269b086584f5d3acaa03c948d65396f9edde4f9237aa379b8` |
| frozen `art/bible/characters/d019-prachetas/character.json` | `a5bd17b767536c2752222fe31152177ae169f96faa4de909e8351192d7ac6d86` |
| frozen `art/bible/characters/d019-royal-family/character.json` | `ae951651f312282fe5d9df3b43f959db06564e1dc909a429fd743f22304df4e3` |
| frozen `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| frozen `art/bible/characters/garuda/character.json` | `574f6ce4c4488129b475bf6967dd8e0219e16bb213a27212f4fd35d446755035` |
| frozen `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| frozen `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| frozen `art/bible/characters/d027/scene-contracts.json` | `d2783b2dac71cd777a732cfca5d9ea1e1f06729b9468ee90345c0d98efc52fa4` |
| `content/sources/d019/reference-map.json` | `c32e6dd09ccb4c16973ae8882ee130d2dd64c1f86e4444883dc804a09e1ebae7` |
| `intake/D019/photo-captions.txt` | `5d0c0f9295be24025f45a0c9c84b858b5408251ef57b9fc1b4e984c7b8464a11` |

Candidate digests verified by the supplied `sha256sum -c` list:

| Stanza | Version | SHA-256 |
|---:|---:|---|
| 1 | v002 | `e26a4f5a6c562368a9a7e313a1f839cbcab8d07a817f4559e81a28b2ca8cc8f2` |
| 2 | v002 | `162d5b99b9513f69687fd6d5ef00344cdfdd0be48e60a6346e0324aa8b691847` |
| 3 | v002 | `cfa9995a069bb211e7cf0140f8c126103b1dbe5addbe2ecdc19b056a7098d760` |
| 4 | v001 | `779b0f4437e6d39fe4dbc1818cb9023a9a69d44108023e0ffc36cb5a07672201` |
| 5 | v004 | `cb85f6d3b19a64a2355a7368d2640946439a09f3476ae3f28548bc76a7e919fc` |
| 6 | v004 | `b90b7a74d301df7233e7d4d38156489a23a44cb88f2d6f707827d7f61d143213` |
| 7 | v004 | `eb3f73100a10f231a723ac123e17cf004417683cdf3a34269c3757d613ba5e13` |
| 8 | v004 | `1cdfbafddcad902bca85bed3e2405662405fc56e0c41220b2a2b66954f0f2fc6` |
| 9 | v004 | `e3dbfe9264da4819fbe7f8704c49a0d985dd2235e383ffbd07160c68b9eafb3e` |
| 10 | v004 | `fed17655080329b455f2797a5443711ca24a43d3271247c79b2c89a5f7166ff3` |

The frozen plan's scene briefs and exact candidate bindings are at `art/plans/d019.json` lines 49–572; stanza starts are lines 49, 102, 154, 208, 260, 314, 368, 422, 476 and 531, with candidate hash bindings at lines 90, 142, 196, 248, 302, 356, 410, 464, 519 and 572 respectively. The plan maps references 001–010 to S001–S010 and extra 003-2 and 009-2 to S003 and S009 (`art/plans/d019.json:33–34`; `content/sources/d019/reference-map.json`). Canonical stanza records are in `content/daskams/d019.json:16–185`. The series palette and no-text/no-texture guidance are in `art/bible/series.json`; figure rules are in the corresponding frozen character JSON files listed above.

For visual inspection I opened each full candidate and its mapped photo individually, then created enlarged crops with `magick` into the worktree-only `.review-scratch/` directory. Input images were not edited. Skin readings below are median R-minus-B values from manually selected 11×11 skin-only patches at native-image coordinates (origin at top left), computed separately for red and blue channels with ImageMagick. Measurements are rounded to the nearest integer. Values above 145 fail the stated skin limit; values near that range were additionally judged by visible hue. Fine digits on tiny, distant figures are described as unresolved where their native pixel size does not support a reliable count; this is not treated as a defect.

## Candidate findings

### S001 — v002 — reviewed 2026-11-29T14:59:39Z — pass

- **Anatomy:** Pracheenabarhis and Shatadruti are ordinary-proportioned and connected; ten wrapped infants are distinct in two rows. The king’s feet are mostly covered by his seated pose and cradle, so the concealed toes are not countable. No malformed or duplicated person is visible.
- **Faces:** The royal parents’ faces are legible and distinct. No malformed features or unexplained face marks are visible.
- **Hands/feet:** The king’s open presenting hand shows a thumb and four fingers (five digits); his resting hand has no visible digit error. Shatadruti’s joined hands are partly overlapped at this scale; no defect is visible. The infants are too small for toe counting and nothing visible is wrong.
- **Clothing and cast:** Modest royal garments and restrained painted ornament; the king’s bare upper torso is ordinary traditional dress. Parents and ten newborns communicate the birth scene; background attendants do not obscure them.
- **Text/signature artifacts:** None seen in the ground, foliage, corners or other areas.
- **Scene and reference fidelity:** Quiet lineage/family scene with ten infants, matching the plan and broad family context in photo 001. Recomposition correctly avoids copying the source’s unrelated divine tableau.
- **Character/deity contract:** Sampled king skin patch at `(320,420)` has median R−B **130**, and reads warm brown. No deity appears.

### S002 — v002 — reviewed 2026-11-29T14:59:39Z — pass

- **Anatomy:** Ten distinct adult brothers form a procession. Limbs connect naturally; no malformed or accidentally repeated body is apparent.
- **Faces:** Faces are legible at native size with varied directions and expressions; no malformed face or unplanned forehead mark is visible.
- **Hands/feet:** The leader’s extended hand has five visible digits. The joined hands of the other brothers are small and overlap; individual digit tips are not reliably countable at the figure scale, with no visible error. On the enlarged feet crop, the clear exposed feet show five toes each; partially overlapped feet remain observations only.
- **Clothing and cast:** Ascetic dhotis are modest. The ten brothers are shown rather than copying the four-person subset in photo 002.
- **Text/signature artifacts:** None seen, including along the shore and corners.
- **Scene and reference fidelity:** The western ocean, adjacent lake and arrival/procession are clear; this follows stanza 2 and the plan’s instruction to show the canonical group. The candidate is a faithful verse-led re-composition of photo 002.
- **Character/deity contract:** Skin-only patch at `(735,480)` has median R−B **128** and reads warm brown. No deity appears.

### S003 — v002 — reviewed 2026-11-29T14:59:39Z — pass

- **Anatomy:** Shiva has one head and two attached arms. The ten Prachetas sit as a distinct group; limbs are connected and no fused people are visible.
- **Faces:** Faces remain distinct. Shiva’s three horizontal ash marks are disclosed by his character contract; no other unexplained marks are visible.
- **Hands/feet:** Shiva’s teaching palm shows a thumb and four fingers (five). His other hand rests naturally. The foreground brothers’ visible toes resolve as five on the clear feet; further feet are hidden by crossed legs or too small for a reliable count, with no visible defect.
- **Clothing and cast:** Shiva’s cool blue-grey skin and ascetic clothing match his contract; devotees wear modest cream/ochre cloth. No bull or musicians have been added.
- **Text/signature artifacts:** None seen in the shoreline, foliage or corners.
- **Scene and reference fidelity:** Shiva teaches at the lake with a calm open gesture. This fits photo 003’s Shiva-and-brothers scene and does not import the extra celestial ensemble from 003-2, consistent with the plan.
- **Character/deity contract:** A Prachetas skin-only patch at `(1000,500)` has median R−B **123** and reads warm brown. Shiva reads muted blue-grey, not a different deity palette.

### S004 — v001 — reviewed 2026-11-29T14:59:39Z — pass

- **Anatomy:** Ten distinct meditating brothers are immersed at varied depths; visible torsos and arms connect naturally. Water and robes obscure many lower legs and feet.
- **Faces:** Faces are calm and intact, with no unexplained marks.
- **Hands/feet:** Joined prayer hands are visible but too small for every digit to resolve at native scale. In the enlarged lower crop, the clearly exposed foreground foot has five toes; other submerged or covered feet cannot be counted reliably. No visible anatomy defect.
- **Clothing and cast:** Traditional modest ascetic cloth; no exposed skin beyond ordinary dress.
- **Text/signature artifacts:** None seen in water, ground, foliage or corners.
- **Scene and reference fidelity:** The brothers chant in the lake, matching stanza 4 and photo 004’s underwater penance. The new image omits the reference’s decorative border as the plan requires.
- **Character/deity contract:** Skin-only patch at `(430,520)` has median R−B **140**; the sampled skin reads brown, not orange or copper, and remains below the 145 ceiling.

### S005 — v004 — reviewed 2026-11-29T14:59:39Z — needs-fix

- **Anatomy:** The king, Narada and the ten seated brothers have connected, ordinary limbs. No malformed or fused body is visible.
- **Faces:** Faces are readable. Narada has a clear white U-shaped forehead mark at approximately native pixels `x=530–550, y=160–190`; the Narada contract and scene brief do not disclose a forehead mark. This is visible at full view and in the close crop.
- **Hands/feet:** Narada’s open teaching hand has five digits; the king’s joined hands show no visible malformed digits. Enlarged lower crop shows five toes on the king’s clear foot and five on Narada’s clear foot. Seated Prachetas’ lower extremities are partly covered; unresolved digits are not defects.
- **Clothing and cast:** Clothing is modest; the king’s bare upper torso is ordinary traditional dress. Narada and the father are present, but the ten Prachetas dominate the foreground and Narada gestures toward them. The father stands separately at far left with joined hands. The image reads as Narada teaching the brothers rather than the planned intimate Narada–father teaching scene, a clear composition/content mismatch.
- **Text/signature artifacts:** No text or signature artifacts seen. The small altar flame is part of the scene, not a text artifact.
- **Scene and reference fidelity:** Photo 005 is a crowded group image that does not clearly identify the named roles, as the plan notes. The candidate uses the canonical figures but does not stage the required father as Narada’s clear recipient. That required interaction is not legible in the current composition.
- **Character/deity contract:** Skin reads orange/copper and exceeds the limit. Skin-only patches: king `(200,380)` R−B **171**; Narada `(460,350)` R−B **164**.

### S006 — v004 — reviewed 2026-11-29T14:59:39Z — needs-fix

- **Anatomy:** Vishnu’s eight arm shafts are present, but the two upper arms/hands run out through the top frame edge (approximately `x=1160–1500, y=0–65`). This visibly cuts off required hands and prevents the planned fully separated, fully shown eight-arm depiction. Garuda’s body remains continuous with two attached wings and two legs. Ten brothers remain a distinct group.
- **Faces:** Vishnu’s face is partly pressed against the top crop; it is not malformed. Prachetas’ faces remain distinct. No other visible facial defect.
- **Hands/feet:** Lower Vishnu hands show five digits on the open blessing palm; attribute-holding fingers are small but show no visible defect. The upper hands cannot be counted because they are cropped. On the enlarged group-foot crop, visible Prachetas feet have five toes where resolved; other group digits are too small/overlapped to resolve. Garuda’s visible claws are bird toes, not human feet.
- **Clothing and cast:** Modest cream/ochre ascetic garments. Vishnu is deep blue; Garuda is ochre feathered and anatomically continuous.
- **Text/signature artifacts:** None seen in sky, water, shore or corners.
- **Scene and reference fidelity:** The Garuda-borne divine arrival over the lake matches stanza 6 and photo 006. Framing violates the brief’s explicit instruction to keep all eight arms and hands comfortably inside the frame.
- **Character/deity contract:** A Prachetas skin patch at `(390,480)` has median R−B **149**, above the 145 limit; it reads copper-orange. Vishnu’s muted indigo-blue is distinct and appropriate.

### S007 — v004 — reviewed 2026-11-29T14:59:39Z — needs-fix

- **Anatomy:** Vishnu has eight separately attached arms, Garuda has one continuous bird body and two wings, and ten Prachetas stand distinctly. No malformed or fused person is visible.
- **Faces:** Vishnu has an undisclosed yellow U-shaped forehead stroke at approximately `x=1225–1250, y=170–195`. The D019 plan and Vishnu contract do not disclose a forehead mark; the allowed U-shaped namam exception in the review rule is for young Krishna. Other faces are legible and intact.
- **Hands/feet:** Vishnu’s open blessing hand shows five digits; other attribute hands are small but have no visible digit error. Brothers’ joined hands are not all individually countable at native figure size; nothing wrong is visible. Clear standing feet show five toes; more distant toes are fine-scale observations.
- **Clothing and cast:** Ascetic brothers are modestly dressed. Vishnu’s blue skin and Garuda’s ochre feather fields fit their character palettes.
- **Text/signature artifacts:** None seen in the water, ground, foliage or corners.
- **Scene and reference fidelity:** Vishnu on Garuda offers boons to the reverent brothers, as planned and consistent with photo 007. The brothers receive rather than demand a boon.
- **Character/deity contract:** Skin-only Prachetas patch at `(250,500)` has median R−B **134** and visibly reads warm brown.

### S008 — v004 — reviewed 2026-11-29T14:59:39Z — needs-fix

- **Anatomy:** Vishnu’s eight arms are separately attached. Marisha has ordinary human limbs, with branches kept outside her body. Ten brothers remain distinct. No fused or malformed figure is visible.
- **Faces:** Vishnu has an undisclosed yellow U-shaped forehead mark, approximately `x=1080–1110, y=145–175`. Other faces are intact; no duplicate woman is visible.
- **Hands/feet:** Vishnu’s open lower hand shows five digits. Marisha’s joined hands are visible; no malformed digits. Her visible feet show five toes; Vishnu’s feet show five toes on the clearly exposed foot. The brothers’ overlapping kneeling feet are too small or covered for universal digit counts, with no visible error.
- **Clothing and cast:** Marisha is an adult in a modest muted-green sari, respectfully placed in a leafy bower. The ten brothers are modestly clothed. No branches emerge from Marisha.
- **Text/signature artifacts:** None seen in the ground, water, foliage or corners.
- **Scene and reference fidelity:** Vishnu’s prediction, the brothers and the daughter of the trees are presented as a prophetic scene, not a completed wedding, matching the plan and the later-marriage reference context in photo 008.
- **Character/deity contract:** Prachetas skin patch `(220,650)` has median R−B **136**; Marisha patch `(1470,390)` is **138**. Both read warm brown. **A visible repeating mottled/etched texture covers the Prachetas’ exposed skin** (clearest on the foreground torsos around `x=40–780, y=500–760`). It reads as a repeating surface artifact rather than natural skin or simple mural contouring, and is noticeable in the full image and enlarged crop.

### S009 — v004 — reviewed 2026-11-29T14:59:39Z — needs-fix

- **Anatomy:** Ten Prachetas are present. Brahma shows three distinct front faces (with the fourth head turned away) and four attached arms; no extra or fused limbs are visible. Marisha and Narada have connected ordinary anatomy.
- **Faces:** Narada has an undisclosed white U-shaped forehead mark at approximately `x=1380–1415, y=230–255`. The Narada contract does not disclose a mark; the young-Krishna exception does not apply. Other faces are legible.
- **Hands/feet:** Brahma’s raised palm has five digits; his other attribute hands remain distinct. Marisha’s joined hands and Narada’s visible hand show no malformed digits. Clear foreground feet show five toes; more distant feet are too small for all digits to resolve.
- **Clothing and cast:** Modest traditional clothing; Marisha is a secondary peaceful presence. Narada with veena is an extra cast member not specified for S009. No sexualized framing or abnormal exposure.
- **Text/signature artifacts:** None seen among trees, ground or corners.
- **Scene and reference fidelity:** The image shows no flame or controlled fire against the obstructing trees. It instead presents Brahma with the brothers in a grove and adds Narada. This contradicts the required interruption focal scene and photo 009’s forest-fire/Brahma intervention; the missing fire is not merely an alternate depiction. Extra photo 009-2 shows the later marriage, but does not justify the added Narada or omission of the fire.
- **Character/deity contract:** Prachetas skin-only patch `(110,390)` has median R−B **155**; Narada patch `(1450,400)` is **149**. Both read orange/copper and exceed 145. Brahma’s rose-ochre skin remains distinct from the brown human cast.

### S010 — v004 — reviewed 2026-11-29T14:59:39Z — needs-fix

- **Anatomy:** The ten brothers, Narada and sleeping infant are connected and ordinary-proportioned; no malformed or fused person is visible.
- **Faces:** Narada has a clear white U-shaped forehead mark from approximately `x=1390–1420, y=200–235`. This is Narada, not young Krishna; the mark is not disclosed by the plan or Narada contract. Other faces, including the sleeping infant, are intact.
- **Hands/feet:** Narada’s open teaching hand shows a thumb and four fingers (five); his other hand grips the veena naturally. The brothers’ joined hands are small but show no visible digit error. Enlarged lower crop shows five toes on Narada’s exposed foot; infant digits are too small to resolve at native size and show no visible error.
- **Clothing and cast:** Modest ascetic clothes; newborn is traditionally swaddled. No inappropriate exposure.
- **Text/signature artifacts:** No readable writing, captions or signature artifacts in the sacrifice ground, foliage or corners.
- **Scene and reference fidelity:** Narada teaches the ten brothers on a sacrificial ground, with a sleeping Daksha and altar. This is consistent with stanza 10 and the plan’s explicit verse-led alternative to photo 010’s cosmic collage.
- **Character/deity contract:** Skin-only patches: Prachetas `(205,410)` R−B **154**; infant Daksha `(1070,690)` **162**; Narada neck `(1350,470)` **135**. The Prachetas and infant patches exceed 145 and visibly read orange/copper; the measured Narada neck patch reads warm brown. The image therefore fails the required warm-brown palette even though that sampled Narada patch passes.

## Recommendation and captain-call inventory

Regenerate or revise the needs-fix candidates against the exact findings above, keeping each new candidate versioned and unapproved. In particular: restore S005’s father–Narada teaching focus and remove its undisclosed Narada mark; recompose S006 so all eight attached hands fit within frame and bring human skin below the limit; remove the undisclosed divine/sage forehead marks in S007–S010; remove S008’s repeating skin texture; restore S009’s controlled tree-fire interruption without Narada; and correct the measured orange/copper skin patches in S005, S006, S009 and S010.

Captain-call inventory is empty. The standing art approval remains pending; this independent review did not raise a new decision and does not approve any image.
