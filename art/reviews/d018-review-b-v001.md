# D018 landscape candidate review B

Independent visual review of the ten selected landscape candidates against the byte-frozen plan, the bound series and character contracts, the chapter content, and the reference photos mapped by the plan. Each original was opened individually at native 1672×941 resolution. Focus crops were made only under this worktree’s `.review-scratch/` directory; candidate, reference, and approval files were not modified. The verdicts below are checksum-bound review findings only. They do not approve any artwork or change the pending art-approval state.

## Evidence and binding

The supplied list was checked exactly as required:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d018-review-b/expected.sha256
```

All 10 candidate lines, both chapter-source lines, and all 15 frozen-contract lines returned `OK`; there were no mismatches. `magick identify` reported 1672×941 for each candidate.

### Frozen contract hashes actually read

| File | SHA-256 |
|---|---|
| `data/d018-production/review-contract-b/art/plans/d018.json` | `a1882047b967a91f9e526514bb5532e4d9cbb6dd57d0be5fcd1908b7f03da083` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d018-anga/character.json` | `10a2bc4d26c9af2a6856b50c44d6443151f5cc60f676bf5d3615d753d8a3b13a` |
| `art/bible/characters/d018-calf/character.json` | `01ca28bc11448e8fe930995fde638e4a98cb37237a4b12d8b71fd8a6c413f177` |
| `art/bible/characters/d018-prithu/character.json` | `89052553ccb0069708da9192bfbb906c386496c83d041b5b9b6fbc4b863236d7` |
| `art/bible/characters/d018-prithu-son/character.json` | `8ebffe15069a1acd927eb41ac40e305c6e3fbb22b6abbb289eaf4b4bb9593aee` |
| `art/bible/characters/d018-prithvi-cow/character.json` | `bc0f07043c0441c660bdf856862fc6ae3e05924c6e62e2fdabc59547d0aeafeb` |
| `art/bible/characters/d018-sacrificial-horse/character.json` | `b88a8ad557e18b5e3fa1e31b0fe2812df0cb62e775c888987499de30ee7ed60e` |
| `art/bible/characters/d018-venan/character.json` | `586cfefe9379b9b945067a4fbf0ab82416a9df654d6e40d80a7a45604ea32366` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/sanatkumara/character.json` | `5ed32bc1fbab4599d13c1a54d58309c5a99b2b7cc8297fa9fbe933707e6e9966` |

Chapter-source hashes: `content/sources/d018/reference-map.json` is `b208358a15d3d637e49cc13bb01040dea6729f65b5ca3332df06c4dab864f0d6`; `intake/D018/photo-captions.txt` is `fbe3f6eeda5c825caa4e25c6a29921fbafe65516fcb55d67d6294ab3b2f874a2`. The reference-map hashes for all mapped local photos matched the bytes on disk. All 14 numbered/extra photos also exist in the named OneDrive intake directory and their SHA-256 values match the local copies.

Mapping and contract anchors read: final plan `d018.json` lines 31–42 (chapter mapping and source references), 269–303 (caption/canonical discrepancies), and stanza entries at lines 314, 374, 436, 498, 568, 637, 701, 772, 845, and 909. The source map states there are no unmapped photos (`unmapped: []`); the final plan records no caption-number mismatch, gap, or no-reference stanza. Disclosed caption/canonical differences apply to stanzas 1, 2, 3, 5, 6, and 10 (plan lines 269–303); those differences are present in the source captions and were judged using the canonical plan directions. There is no additional undisclosed mismatch or no-reference case.

Inspection commands/evidence: `magick identify` checked all ten native dimensions; `magick ... -crop ... +repage -resize ... <absolute .review-scratch path>` created enlarged views for S004/S005/S006 feet and S010 foreheads/hands, plus focused hand/face views for S001–S009. All crop output paths were under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/.review-scratch/`, outside `artifacts/` and `intake/`. Skin medians below were computed from 21×21 or 25×25 skin-only pixel patches using ImageMagick raw RGB output and Python median; coordinates are native-image x,y and values are median R−B. Final review entries were recorded at `2026-11-29T09:55:15Z` (UTC).

## Per-candidate findings

### Stanza 1 — `candidate-v005.png`

- **Checksum:** `2fd5afdb2a2e03948c501e9eba6f2ce163e8e369a945154554569406bdc727ce`
- **UTC review time:** 2026-11-29T09:55:15Z
- **Anatomy / faces:** Aṅga and child Vena remain distinct, naturally connected figures with recognizable faces. No duplicate person, fused body, or extra/missing limb is visible.
- **Hands / feet:** Child’s open reaching hand resolves to five digits in the enlarged crop. Aṅga’s grasping/relaxed hands are connected. The resolved bare feet show five toes each; no visible toe error.
- **Clothing / cast:** Aṅga’s simple royal cloth and Vena’s child’s clothing are modest. Only the planned father and child appear; no exposed skin beyond ordinary dress.
- **Text / signature artifacts:** None visible in the full image, corners, foliage, ground, or waterless background.
- **Scene / reference fidelity:** Court-to-forest departure is clear and follows the plan. The mapped photo 001 is a seated king image rather than this departure moment; the final plan’s canonical scene direction controls. The disclosed stanza-1 caption addition of Suneetha is not illustrated.
- **Character contract / skin:** Aṅga reads as warm brown; skin-only patch at (925,455) has median R−B **129**. Both figures fit the one-face/two-arm contracts.
- **Verdict: PASS.**

### Stanza 2 — `candidate-v002.png`

- **Checksum:** `3e9cbad2a4edc5e4c7c316e24f85ea57dcee8aca165eb042db82022943b3c5db`
- **UTC review time:** 2026-11-29T09:55:15Z
- **Anatomy / faces:** Vena and the assembled citizens/sages are distinct, with no visible fused or duplicated person or malformed face. No extra limb is apparent.
- **Hands / feet:** Vena’s raised open gesture resolves to five digits; his other hand is closed against the chest. Sage prayer/gesture hands are connected. Vena’s seated feet and the small group’s toes are too small/partly obscured to resolve individually at native scale; nothing visible is wrong.
- **Clothing / cast:** Bare male upper torso is ordinary traditional dress. The modestly crowned Vena, citizens, and sages are within the scene cast; no sexualized framing.
- **Text / signature artifacts:** No readable writing, signature, or watermark, including on covered vessels, ground, and corners.
- **Scene / reference fidelity:** Vena sits before the small group and unused covered vessels; the image reads as the planned boast/stopped-rites scene and is consistent with photo 002’s enthroned ruler/group. The disclosed caption’s explicit denial statement is not shown as text or otherwise asserted.
- **Character contract / skin:** Vena’s cheek patch at (1330,140) has median R−B **125** and reads warm brown. One face and two arms are visible.
- **Verdict: PASS.**

### Stanza 3 — `candidate-v003.png`

- **Checksum:** `b4831fefac728f926ffb244df468c1db645f8468adf00420c0ee011512d6eef9`
- **UTC review time:** 2026-11-29T09:55:15Z
- **Anatomy / faces:** Vena recoils as the sages confront him. Faces and limb attachments are coherent; the central fire and small ember shapes do not merge into a body or suggest graphic burning.
- **Hands / feet:** Vena’s two open hands each resolve to five digits in the enlarged crop. The sages’ pointing and prayer hands connect naturally. Main figures’ visible feet have no apparent malformed toes; toes on rear/partly covered figures are small observations only.
- **Clothing / cast:** Traditional cloth is modest; no unexpected cast member or exposed skin beyond ordinary dress.
- **Text / signature artifacts:** None visible on the ground, palace, foliage, or image edges.
- **Scene / reference fidelity:** One Vena, one small sacrificial fire, and a symbolic ember motif follow the plan and photo 003 context. The disclosed caption’s sages-emitted flame is not depicted.
- **Character contract / skin:** Vena cheek patch at (1350,360) has median R−B **124** and reads warm brown. His ordinary one-face/two-arm form is intact.
- **Verdict: PASS.**

### Stanza 4 — `candidate-v004.png`

- **Checksum:** `80d54bfa05bc47a551df3f835ac84e5324c9e43ac3e90c712d5b6bee25b58de0`
- **UTC review time:** 2026-11-29T09:55:15Z
- **Anatomy / faces:** Vena’s covered, still body and the living young Pṛthu emerging from the arm are distinct; sages’ hands remain attached. No wound, gore, malformed face, or duplicate person is visible.
- **Hands / feet:** Pṛthu’s two open offering hands resolve to five digits each. In the enlarged lower-body crop, Vena’s prominent exposed foot has five clearly separated toes; other visible toes are attached and not malformed. The sage group’s small/overlapping feet do not present a visible defect.
- **Clothing / cast:** Vena is covered and still, as planned. Bare upper torsos on sages are ordinary traditional dress. The scene contains the planned sages, Vena, and Pṛthu.
- **Text / signature artifacts:** None visible in the mat, ground, river, foliage, or corners.
- **Scene / reference fidelity:** The solemn arm-birth scene follows the canonical plan and mapped photo 004; the second mapped image 004-2 is also consistent with the scene context. No violent churning detail is shown.
- **Character contract / skin:** Pṛthu skin-only patch at (1025,215) has median R−B **126**, reading warm brown. Pṛthu has one face/two arms; sages remain ordinary two-arm figures.
- **Verdict: PASS.**

### Stanza 5 — `candidate-v002.png`

- **Checksum:** `de29277b107949fedccf8c9bf3fc7128cfd8f8062e9f105ee4aea629b289c75b`
- **UTC review time:** 2026-11-29T09:55:15Z
- **Anatomy / faces:** Pṛthu and the Earth-cow are distinct, coherent figures. The cow has one head, two horns, four attached legs, and one tail; no injury or duplicate body is visible.
- **Hands / feet:** Pṛthu’s bow-gripping hands are connected. Both visible feet resolve to five toes in the enlarged crop; no digit defect remains in those feet.
- **Clothing / cast:** Pṛthu’s bare upper torso and dhoti are ordinary traditional dress; the single cow is safe and unstruck.
- **Text / signature artifacts:** None visible in sky, dry ground, tree, or corners.
- **Scene / reference fidelity:** The dry landscape and fleeing cow fit the stanza and mapped photos 005/005-2. The plan’s disclosed caption/canonical mismatch (caption says arrow attack) is present in the source; the candidate contains no arrow in flight or weapon contact. However, the bow’s native-pixel arc/handle region approximately **(430,375)–(700,650)** rises diagonally toward the cow rather than reading as lowered and angled away. At full-image scale this reads as a threat directed at the animal, contrary to the plan’s explicit safe, non-threatening composition.
- **Character contract / skin:** A Pṛthu skin-only patch at (365,330) has median R−B **135**; in the full image and enlarged face/torso detail, the skin reads copper-orange rather than natural warm brown. This fails the captain’s visual rule even though the numeric value is below 145. Crown and ornaments are painted ochre, without metallic shine.
- **Verdict: NEEDS-FIX.** The bow direction and visibly copper-orange skin are both viewer-noticeable plan/contract defects.

### Stanza 6 — `candidate-v002.png`

- **Checksum:** `4ba3adbf04ba12c6ba2b253fce1227e5587de035f2e634c7426009bec95014b8`
- **UTC review time:** 2026-11-29T09:55:15Z
- **Anatomy / faces:** Pṛthu, the cow, calf, and receiving figures are distinct. The cow has a coherent head and body with four connected legs and one tail; the calf has one bovine head and four visible/attached legs. No fused or duplicated creature is apparent.
- **Hands / feet:** Pṛthu’s gesture hand and hand touching the cow remain attached; the visible gesture has five digits. His clearest exposed foot resolves to five toes in the enlarged crop; the other is partly overlapped by the calf/garment. Small recipient hands and toes are too small to resolve individually and show no visible error.
- **Clothing / cast:** Modest traditional clothing; devas are a small distinct receiving group. No exposed skin beyond customary bare male torsos.
- **Text / signature artifacts:** No writing on vessels or artifacts, no signature/watermark in grass, ground, water, or corners.
- **Scene / reference fidelity:** The cow freely yields grain/fruit into a vessel beside the calf, with recipients and green growth, matching the canonical stanza and photo 006 context. The disclosed caption’s prosperity detail is present as restrained vegetation/yield, not a contradictory claim.
- **Character contract / skin:** Pṛthu patch at (280,300) has median R−B **123**, warm brown. The cow/calf remain cream; devas are warm-brown and do not appear as a different-colored human group.
- **Verdict: PASS.**

### Stanza 7 — `candidate-v003.png`

- **Checksum:** `6c060811a4d64d4cf2b9f1cbb279183dcbb2548dfc56d4fc1d477d2a1436a84c`
- **UTC review time:** 2026-11-29T09:55:15Z
- **Anatomy / faces:** The prince, disguised Indra, Pṛthu, and one white horse remain distinct. The horse shows one equine head, four connected legs, and one tail; no duplicate horse or extra leg is visible.
- **Hands / feet:** The prince’s raised open palm and Indra’s raised palm each resolve to five digits. Their other hands hold the cloth/lead naturally. Large visible human feet have five toes; small background Pṛthu toes are not individually resolvable and show no visible defect. Horse hooves are appropriate, not missing digits.
- **Clothing / cast:** Disguised Indra and the prince wear modest traditional cloth; Pṛthu is a background witness. No sexualized framing or unplanned figure.
- **Text / signature artifacts:** No readable text, signature, or watermark on the pavilion, foliage, ground, or corners.
- **Scene / reference fidelity:** The nonviolent standoff and single recovered horse fit photo 007/007-2 and the plan; the sacrifice pavilion remains in the background.
- **Character contract / skin:** Prince patch at (530,370) has median R−B **122**; Indra patch at (1390,420) has median R−B **125**. Both read warm brown, and Indra remains visually distinct from blue Vishnu.
- **Verdict: PASS.**

### Stanza 8 — `candidate-v003.png`

- **Checksum:** `2586270bae41a0b5ec1f4b6000f8149427447e381af3961db3dcda29f356ce5c`
- **UTC review time:** 2026-11-29T09:55:15Z
- **Anatomy / faces:** Brahma has three distinct front-visible faces and four total heads, with exactly four attached arms/hands. Vishnu has one head and four attached arms. Pṛthu, Indra, horse, and sages are distinct; the horse has four legs. No fused or duplicated person/creature is visible.
- **Hands / feet:** Brahma’s four hands remain separate and hold the intended attributes/open gesture; Vishnu’s four hands are distinct and hold their attributes. The visible open palm has five digits. Main human hands/feet are attached; small background feet/toes are too small to resolve and show no visible error.
- **Clothing / cast:** Deity and sage clothing is modest temple attire with matte ochre ornaments; no metallic shine or inappropriate exposure. The cast follows the plan.
- **Text / signature artifacts:** No readable manuscript marks, signature, or watermark in the pavilion, ground, foliage, or corners.
- **Scene / reference fidelity:** Brahma intervenes between Pṛthu and Indra with the horse behind; Vishnu manifests separately. This follows the plan and photos 008/008-2.
- **Character/deity contract:** Vishnu’s skin is matte deep blue, distinct from the warm-brown humans; Pṛthu’s patch at (250,300) has median R−B **120** and reads warm brown. A pale vertical oval/streak is visible at the center of Brahma’s forehead, approximately native coordinate **(807,160)**. Brahma’s contract and this stanza plan do not disclose a forehead mark; it is visible at full-image scale and is a contract defect.
- **Verdict: NEEDS-FIX.** Remove the undisclosed pale forehead mark.

### Stanza 9 — `candidate-v004.png`

- **Checksum:** `b73ee1c0b7b9a9acf4b3d22882848eff7db33c15029baa48ed92dc692e03d5e2`
- **UTC review time:** 2026-11-29T09:55:15Z
- **Anatomy / faces:** Pṛthu, the three youthful sages, and Vishnu are distinct. Vishnu has one face and four attached arms/hands; no extra or fused limb is visible.
- **Hands / feet:** Pṛthu’s joined hands are attached with five digits on each. Vishnu’s four attribute-holding hands are connected; the visible finger contours are consistent with grips. Small seated/deity toes are too small to count individually, with no visible toe error.
- **Clothing / cast:** Pṛthu’s bare upper torso is ordinary traditional dress. The sages and Vishnu are appropriately clothed; no unplanned cast member or sexualized framing.
- **Text / signature artifacts:** None visible on the river, rocks, foliage, or edges.
- **Scene / reference fidelity:** The Ganga-side devotional encounter and sages fit photo 009 and the plan’s unified devotional scene, though the sages read more as arriving witnesses than a large teaching assembly. This is a mild composition observation, not a defect.
- **Character/deity contract / skin:** Pṛthu face patch at (700,380) has median R−B **142** and visibly reads warm brown, within the captain’s 140–145 visual allowance. Vishnu remains distinctly blue and matte. A narrow pale vertical streak is visible on Vishnu’s forehead, approximately native coordinate **(1198,155)**; it is not U-shaped and is not disclosed by the plan/contract.
- **Verdict: NEEDS-FIX.** Remove the undisclosed non-U forehead streak.

### Stanza 10 — `candidate-v004.png`

- **Checksum:** `869c3667491400c8b2705ae8a57eab2321ef46763127111e629549573b61ba57`
- **UTC review time:** 2026-11-29T09:55:15Z
- **Anatomy / faces:** Aged Pṛthu and the single devotional image of Vishnu are distinct, with no duplicate Pṛthu or literal fusion. Both faces are recognizable; Vishnu’s four arms remain attached and distinct.
- **Hands / feet:** Vishnu’s attribute-holding hands are distinct. Pṛthu’s lap hands overlap at approximately **(430,650)–(610,735)**; the enlarged crop shows unclear finger boundaries that could represent a fused/ill-formed hand, although the full-image view reads as hands resting together. This remains a visible ambiguity, not a clearance. Crossed feet are connected; clearly visible toe groups are five where resolved.
- **Clothing / cast:** Pṛthu’s bare torso is ordinary traditional dress. The modest forest setting and single devotional figure follow the plan.
- **Text / signature artifacts:** None visible in water, ground, foliage, or corners.
- **Scene / reference fidelity:** The separate Vishnu image in a forest grove follows the canonical plan and photo 010 context; there is no literal merger. The disclosed caption/canonical interpretation difference is present in the source and correctly not rendered as bodily fusion.
- **Character/deity contract / skin:** Pṛthu patch at (460,285) has median R−B **115**, reads warm brown. Vishnu remains distinct deep blue. Pale non-U vertical marks remain: one on Vishnu at approximately **(1288,125)** and one on Pṛthu at approximately **(489,225)**. Neither is disclosed by the plan/contract; both are visible on enlarged forehead views.
- **Verdict: NEEDS-FIX.** Remove both undisclosed forehead marks. The overlapping lap-hand detail also warrants correction or a clearer new composition because the digit boundaries remain ambiguous on close inspection.

## Review outcome and inventory

Verdicts for the exact hashes above: **6 pass, 4 needs-fix, 0 uncertain**. Needs-fix candidates are S005 (bow direction and copper-orange skin), S008 (Brahma forehead mark), S009 (Vishnu forehead streak), and S010 (two forehead marks and ambiguous lap hands). S004, S005, and S006 targeted foot edits were inspected enlarged; the edited visible foot in each resolves to five toes. S010’s forehead was inspected from headband through brow; the pale marks remain.

No unresolved captain choice was discovered by this review; defects and their recommended corrections are actionable review findings, not a captain decision. Empty captain-call inventory attested for this review. Artwork remains unapproved, and the standing pending approval is unchanged.
