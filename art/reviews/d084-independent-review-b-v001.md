# D084 landscape candidate review — independent exact-checksum pass

## Scope and method

I independently inspected the full native-size landscape candidate for each selected stanza, then made enlarged crops of faces, hands/arms, feet, and all four corners. Candidate and reference inputs were not modified. All scratch crops were written under this worktree at `.review-scratch/d084-s005/` through `.review-scratch/d084-s008/`. I inspected the mapped numbered photos alongside each candidate. I did not read any existing D084 review record or producer review material, and I did not change project files or approval manifests.

The frozen plan, series bible, character contracts, and amendment were checked against the expected SHA-256 values. `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d084-review-b/expected.sha256` reported `OK` for all four candidate files. The mapped local reference photos and their OneDrive copies have identical hashes. The relevant stanza-to-photo map is in `reference-map.json` lines 56–64, 67–75, 78–86, and 89–97; the corresponding sourced stanza records are `d084.json` lines 85–99, 102–116, 119–133, and 136–150. The plan entries are `d084.json` lines 290–344, 347–401, 404–459, and 462–516.

The requested `content/sources/d084/photo-captions.txt` does not exist in the referenced worktree, so it has no hash to report. The caption source named by the map and plan, `intake/D084/photo-captions.txt`, does exist; its SHA-256 is recorded below. I used the frozen plan’s caption/reference assessments and the numbered photos. The absent requested file is an evidence limitation, not a candidate-image finding.

Skin measurements below are medians from skin-only native-pixel crops, read from ImageMagick-generated pixel text and calculated with Python’s standard library. The applied captain amendment says human skin must visibly read warm brown and values above about 140 need redraw (`series-amendment-v001.json` lines 8–13). Krishna’s blue skin is checked against the character contract’s B−R minimum of 40, and his forehead against its bare/unmarked rule (`krishna-dwaraka-adult/character-v001.json` lines 15–21). Review verdicts apply only to the exact candidate checksum shown. No verdict approves artwork.

## Contract and source hashes

| File read | Actual SHA-256 |
|---|---|
| Frozen final plan `art/plans/d084.json` | `dfc903835772bd33b700445bb1bd0c61d1f36553a14195337d99c818cd9a51d4` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/draupadi/character-v001.json` | `e46169f8ab32130aaab1329bdb1db83ef54ed6e845b69e6c37ac270f56c43202` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/radha/character-v001.json` | `21e18755185bcb0e69099f2b08d5e8c47f74b6e80aadd4e22650dcd9697534c5` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Worktree `content/sources/d084/reference-map.json` | `39f0f1f36fa9bf3aae5a96eeb79815ff2e49b8a72efcbdb712dc68303822bbae` |
| Requested worktree `content/sources/d084/photo-captions.txt` | **Absent; no hash available** |
| Existing worktree `intake/D084/photo-captions.txt` | `4f5686937ed3caf73f316f344a44ce4541146a70d88045dfdfc66e59493bd1a3` |

The selected reference-photo hashes match the map and OneDrive copies:

| Stanza | Reference | SHA-256 |
|---:|---|---|
| 5 | `intake/D084/005.jpg` | `f67da2570ae1d48a1fad3994937f50516ae5b7ec2ba3c5eef2ddaf81d80850df` |
| 6 | `intake/D084/006.jpg` | `a5068adb11bdbc0ae1fbab4fd85a988314930821132c65383b1ee1e0957ed0a6` |
| 7 | `intake/D084/007.jpg` | `8be7c963b2b329f56b000965741ad44b39dc352f860d39905451a2653bd82a6b` |
| 8 | `intake/D084/008.jpg` | `c5b74f988b1a599dd95b1effea66ef078059bc8d9b671bf7e608e2ea383b9563` |

## Image-specific findings

### Stanza 5 — landscape v003

- Candidate: `artifacts/d084/s005/landscape/candidate-v003.png`, 1670×942; verified SHA-256 `29d8188c4475f52c0717c1cedeec3b5bef879c781e0e1627672acf0ca15de5dd`.
- Finished inspecting: **2026-12-06T03:26:14Z** (`date -u`).
- **Anatomy:** Krishna and four gopikas are distinct, with attached, plausible limbs. No extra, missing, fused, duplicated, or frame-cut figure is visible.
- **Faces:** Faces are legible and not malformed. Krishna’s forehead appears bare. The women’s face features are distinct at native scale.
- **Hands/feet:** The outer gopikas’ visible prayer hands resolve to five digits per hand; the touching hands at the embrace overlap, but show no wrong digit or attachment. Krishna’s two visible feet each show five toes. The clearly visible gopika feet show five toes each; no malformed digit is visible.
- **Clothing and cast:** All four women wear opaque saris. The tender embrace is fully clothed and not sexualized. Krishna’s bare upper torso is ordinary traditional dress. No unsupported extra cast member appears.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark was found. I checked the ground, foliage/water edges, and image corners.
- **Scene/reference fidelity:** The mapped #5 photo is a glossy, crowded forest gathering around Krishna; the plan records that its caption softens the stanza’s explicit intimacy and calls for restrained devotional affection (`plans/d084.json` lines 290–344). That disclosed mismatch is present in the source. The candidate recomposes the group as a modest embrace and follows the final scene plan; it does not copy the source composition.
- **Character/deity contract:** Krishna’s blue skin patch at x=730–745, y=324–339 has median RGB **60/105/178**, B−R **118**, meeting the adult Krishna threshold. Human skin does not pass: the skin-only cheek at x=292–303, y=218–229 is median RGB **199/113/50**, R−B **149**, and visibly reads orange/copper in the full image. Additional cheek patches measure R−B **138** at x=500–511, y=194–205 and **131** at x=1170–1181, y=207–218. The first patch is above the amendment’s approximate ceiling and the orange appearance is clear at native viewing size.
- **Verdict: needs-fix.** Redraw human skin to read warm brown and bring skin-only R−B within the amendment.

### Stanza 6 — landscape v003

- Candidate: `artifacts/d084/s006/landscape/candidate-v003.png`, 1670×941; verified SHA-256 `333a5c187d3c406b0fea46fc69d327ef12e6175dd35a580bab3c5cf861ed173c`.
- Finished inspecting: **2026-12-06T03:27:44Z** (`date -u`).
- **Anatomy:** One adult Krishna and one Radha are shown. Their limbs attach naturally; no extra, fused, duplicated, or malformed limb is visible. Neither face nor key extremity is cut off.
- **Faces:** Both faces are legible and proportionate. Krishna’s forehead is bare; no undeclared facial mark is visible.
- **Hands/feet:** Krishna’s open explanatory hand shows four fingers and thumb (five); his hand over Radha’s shoulder shows five visible digits. Radha’s visible hand at her chest shows five. Krishna’s two visible feet and Radha’s two visible feet each show five toes. No digit defect is visible.
- **Clothing and cast:** Radha is fully covered; the affection is respectful and not sexualized. Krishna’s bare upper torso is ordinary traditional dress. Radha’s blue sari has dense gold borders/motifs and layered jewelry; it is more ornate than the contract’s simple village sari and simple jewelry, but it does not read as clearly palace-like regalia under this review’s defect threshold.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark was found, including in the ground and corners.
- **Scene/reference fidelity:** The #6 reference depicts Krishna and Radha with a flute and highly ornate devotional styling. The final plan says the source pair supports the reunion but does not show Krishna’s explanation or delay, and explicitly excludes flute/reference pose (`plans/d084.json` lines 347–401). That disclosed deviation is present in the source; the candidate shows the planned embrace and explanatory gesture without a flute.
- **Character/deity contract:** Krishna’s blue gesture-palm patch at x=380–395, y=292–307 measures median RGB **63/88/132**, B−R **69**, meeting contract. Radha’s cheek patch at x=840–851, y=250–261 measures **194/101/45**, R−B **149**; her forearm at x=825–840, y=428–443 measures **180/93/13**, R−B **167**. Both patches visibly read copper/orange, and the latter is well above the amendment ceiling. The adult Krishna identity and two-arm count otherwise conform.
- **Verdict: needs-fix.** Redraw Radha’s skin as visibly warm brown within the amendment range.

### Stanza 7 — landscape v003

- Candidate: `artifacts/d084/s007/landscape/candidate-v003.png`, 1670×942; verified SHA-256 `e8717902f679c0a1d20d829b40404871d136cfdf65710c8e9b9d8917eb2b0006`.
- Finished inspecting: **2026-12-06T03:30:03Z** (`date -u`).
- **Anatomy:** One adult Krishna and four distinct gopikas sit in a coherent group. No duplicated or fused figure or visibly malformed limb is present. No face or key extremity is cut off.
- **Faces:** Faces are distinct and readable. One undeclared forehead stroke is visible on the upper-right gopika at approximately x=1354–1373, y=183–198: a bright ochre/orange curved mark crosses the forehead from the hairline. It is conspicuous in the enlarged crop and remains visible at full-image size.
- **Hands/feet:** Krishna’s open teaching palm shows five digits; the visible hand on his knee shows five. The clearly resolved open gopika hands and visible main-figure feet show five digits/toes each. Other folded or overlapping hands and partly covered toes are too small or occluded to resolve; nothing visibly wrong at that scale.
- **Clothing and cast:** The gopikas are modestly and fully clothed. Krishna’s bare upper torso is ordinary traditional dress. The quiet group has no extra apparition or duplicate Krishna.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark was found on ground, water, foliage, or corners.
- **Scene/reference fidelity:** The #7 reference contains the oversized apparition-like Krishna face and flute/music props that the plan documents as absent from the Sanskrit scene. That disclosed deviation is present in the source. The candidate instead shows one Krishna teaching a quiet seated group, as required (`plans/d084.json` lines 404–459).
- **Character/deity contract:** Skin-only gopika patches measure R−B **133** (x=182–193, y=350–361), **139** (x=1055–1066, y=275–286), **141** (x=1360–1371, y=245–256), and **134** (x=1460–1471, y=405–416); forearm patches measure **135** and **129**. These read as warm brown at full size. Krishna’s blue forearm patch at x=748–763, y=360–375 is median RGB **58/110/173**, B−R **115**. Krishna’s forehead is bare. The gopika forehead stroke noted above is not disclosed by the plan or her group contract and violates the face-mark rule.
- **Verdict: needs-fix.** Remove the visible forehead stroke at x=1354–1373, y=183–198.

### Stanza 8 — landscape v003

- Candidate: `artifacts/d084/s008/landscape/candidate-v003.png`, 1670×941; verified SHA-256 `fe5b748f9809f35fdf19e42c6f3d6805c2710159e853971c7849c404a1481213`.
- Finished inspecting: **2026-12-06T03:32:06Z** (`date -u`).
- **Anatomy:** One adult Krishna and four distinct gopikas appear in a calm group. No extra or duplicated person, fused body, or malformed limb is visible. No face or key extremity is cut off.
- **Faces:** Faces are proportionate and readable. Krishna’s forehead is bare. No undeclared facial mark is visible.
- **Hands/feet:** Krishna’s visible open hand on his knee shows five digits; his other hand is at his chin and partly occluded. The visible prayer hands at upper-left and lower-right show five digits per hand. Krishna’s two visible feet each show five toes. The lower-right gopika’s two visible feet and the lower-left gopika’s visible foot each show five toes; other feet are covered by clothing. No visible digit defect.
- **Clothing and cast:** All women are fully clothed in opaque saris. No sexualized framing or unsupported character appears.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark was found, including on the ground and at the corners.
- **Scene/reference fidelity:** The #8 source is a close devotional Krishna-and-gopis portrait with a sorrowful foreground figure; the plan says it does not show the stanza’s contrast between the earlier Uddhava teaching and later contemplation, and excludes Uddhava (`plans/d084.json` lines 462–516). That disclosed mismatch is present in the source. The candidate shows one Krishna and gopikas in quiet remembrance, with no Uddhava or supernatural double, as planned.
- **Character/deity contract:** Human skin fails. The lower-left gopika cheek patch at x=250–261, y=480–491 measures median RGB **190/108/45**, R−B **145**; the nearby neck patch at x=260–271, y=520–531 measures **192/104/40**, R−B **152**. This woman’s skin visibly reads orange/copper in the full image. Other sampled cheek patches are R−B **145** (upper-left), **128** (upper-right), and **140** (lower-right). Krishna’s blue cheek patch at x=695–710, y=190–205 measures **62/103/171**, B−R **109**; his identity and bare forehead otherwise conform.
- **Verdict: needs-fix.** Redraw the orange/copper skin to read warm brown and bring skin-only R−B within the amendment.

## Recommendation and status

All four exact candidate versions need a new version before they can pass this independent review: correct the warm-brown skin in stanzas 5, 6, and 8, and remove the undeclared gopika forehead stroke in stanza 7. The candidates remain unapproved; this review does not update `art/approved/` and does not confer human art approval.

I inventoried the findings and recommendations for captain calls. **The inventory is empty**: these are actionable review findings, not a new captain decision. The pending captain art approval is the standing state and was not raised or answered by this review.

## Evidence commands

- Candidate integrity: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d084-review-b/expected.sha256'` — all four candidate entries returned `OK`.
- Contract/source integrity: `sha256sum` over the 12 frozen contract files and the mapped `reference-map.json`; all 13 actual hashes are listed above. The same command reported the requested `content/sources/d084/photo-captions.txt` missing; the existing `intake/D084/photo-captions.txt` was hashed separately.
- Reference integrity: `sha256sum` over local `intake/D084/005.jpg`–`008.jpg` and the matching OneDrive copies — the four pairs matched the mapped hashes listed above.
- Visual details: `magick <candidate> -crop <WxH+X+Y> +repage <absolute .review-scratch output>` produced the focused crops. Skin medians were calculated from `magick <candidate> -crop <WxH+X+Y> +repage -depth 8 txt:-` pixel values. Crop and sample coordinates are included in the findings.
- Source/contract line references: frozen plan stanza entries at lines 290–344, 347–401, 404–459, and 462–516; series amendment lines 8–13; Krishna contract lines 15–21; Radha contract lines 8–11; gopika group contract lines 17–28; map entries at lines 56–64, 67–75, 78–86, and 89–97; chapter stanza records at lines 85–99, 102–116, 119–133, and 136–150.
