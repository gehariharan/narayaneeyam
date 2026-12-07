# D090 independent landscape candidate review

## Scope and method

I independently reviewed the four requested D090 landscape candidates, each at full native resolution (1672 × 941) and with focused crops made from the read-only candidate files. Crops are scratch files under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/.review-scratch/d090-review-a/`; no candidate, reference, plan, contract, approval file, or other project file was changed. Each verdict below applies only to the exact candidate SHA-256 shown. None of the images is approved by this review.

The supplied checksum gate was run exactly as instructed:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d090-review-a/expected.sha256
```

All four candidate lines returned `OK`. The candidates are 1672 × 941 PNGs; `identify` reported those dimensions. I also visually opened each full candidate and each mapped reference photo, then inspected focused face, body, hand/foot, and edge crops. The detail crops were generated with ImageMagick `convert ... -crop ... +repage <absolute-output>`; every output was checked to resolve under the scratch directory, outside `artifacts/` and `intake/`.

## Contract and source hashes

Actual SHA-256 values of the frozen contracts read for this review:

| Contract file | SHA-256 |
|---|---|
| `art/plans/d090.json` (frozen final plan) | `8c7719ab8b84e77e63921ed19722d4505174b1bef16adced54d4c22cfbe1a412` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d090-adishankaracharya/character-v001.json` | `feb4bed8db258c8770539296deb85e49565a7c3b60a3083b3afb64508942629f` |
| `art/bible/characters/d090-madhvacharya/character-v001.json` | `e495bf7a4c6d5def749911e13c9e4749fc7c39a4367a4b0d515ff617e713d4c9` |
| `art/bible/characters/guruvayurappan/character.json` | `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/shiva-d029/character.json` | `9e87b3de6832e1a62d6d8608635d56af0b72a08a03edcd531529c0b35a22de11` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Every hash above matches the expected value in the task brief. The plan binds the series amendment and `krishna-vrindavan-youth/character-v002.json`; those exact frozen bytes were used. The selected scenes depict Narayana/Guruvayurappan rather than youthful Vraja Krishna, so the Krishna-specific forehead and ornament rules were not applied as identity rules to Narayana.

Additional source hashes:

| Source | SHA-256 / status |
|---|---|
| `content/sources/d090/reference-map.json` | `76fe9acb925ea981032df527ffb79c5032f26b881557d95626f89a1ca2eb217b` |
| requested `content/sources/d090/photo-captions.txt` | absent at that path |
| available `intake/D090/photo-captions.txt` | `9b5b877caa19ea477ce465a1341cb653c05a2a9842297e359c9db609e4728294` |

The chapter JSON points commentary to `intake/D090/photo-captions.txt`; its stanza captions match the numbered image mapping. I therefore used the available intake captions and report the requested source-path discrepancy without treating it as image evidence.

Relevant contract locations: the frozen plan stanza entries begin at lines 62, 122, 181, and 232. The scene compositions and reference guidance are at plan lines 75–84, 134–143, 194–203, and 245–254. Series frame continuity and palette constraints are in `series.json` lines 20–48; global text/signature and anatomy exclusions are lines 51–62. The amendment’s human-skin rule is in `series-amendment-v001.json` lines 8–13. Brahma’s four-head, four-arm and rose-ochre contract is in `characters/brahma/character.json` lines 22–36; Shiva’s ash-pale blue-grey skin and two-arm body are in `characters/shiva-d029/character.json` lines 8–10; Narayana’s deep blue skin and finger/frame constraints are in `characters/guruvayurappan/character.json` lines 19–35. The reference-map entries for stanzas 1–4 are at `reference-map.json` lines 12, 23, 34, and 45; the corresponding sourced chapter stanzas begin at `content/daskams/d090.json` lines 16, 33, 50, and 67.

No warm-brown human character appears in these four scenes, so the human-skin R−B acceptance measurement does not apply and no warm-brown skin-only median is reported. The depicted deity palettes are assessed against their contracts: Narayana is required to read deep blue, Shiva ash-pale blue-grey, and Brahma warm muted rose-ochre. No readable letters, signature, logo, or watermark are visible in the candidates. Linear marks on palm-leaf props are not readable text.

## Candidate findings

Coordinates below refer to the original 1672 × 941 candidate, origin at top left; coordinate boxes are approximate native-pixel regions around visible findings. Each image’s own observations and verdict are recorded independently.

### Stanza 1 — landscape v004

- **Candidate:** `artifacts/d090/s001/landscape/candidate-v004.png`
- **Verified SHA-256:** `009125cf39bc345196917727947f7ffefb6a3b77f34bd75bd281a8339d53241b`
- **Finished inspecting (UTC):** `2026-12-06T22:04:15Z`
- **Anatomy:** Three separated figures are fully inside frame. Narayana has four attached arms; Brahma shows three distinct faces from the front, consistent with the four-head contract’s three visible faces, and four distinct arms; Shiva has two attached arms. No fused or duplicated bodies, malformed faces, detached anatomy, or cut-off key extremity is visible.
- **Faces:** Features are legible and proportionate. A conspicuous orange vertical forehead mark on Narayana at approximately `(830,160)–(850,196)`, a small vertical mark on Brahma’s central forehead around `(261,231)–(278,259)`, and a vertical brown mark on Shiva above the ash stripes around `(1385,252)–(1404,273)` are not disclosed by this stanza or the bound character contracts. These are visible strokes, not image uncertainty.
- **Hands/feet:** Narayana’s open blessing palm at approximately `(682,239)–(745,350)` has five digits, but is pale pink against his otherwise deep-blue arms and body. This limb-color discontinuity is visible at full size and conflicts with the deep-blue deity contract. The one exposed Narayana foot has five toes. Brahma’s four hands hold separate attributes; Shiva’s hands rest together in his lap. No extra, missing, or fused digits are visible on the other readable hands.
- **Clothing and cast:** Clothing is modest traditional dhoti, shawl, and ascetic dress. Shiva’s bare upper torso is ordinary traditional dress. No unplanned person or creature appears. Painted ochre jewelry is matte; it does not read as metallic shine.
- **Text/signature artifacts:** None seen. The book has short non-readable strokes only; no signature, logo, or watermark is visible, including corners and the ground.
- **Scene and reference fidelity:** Reference `intake/D090/001.jpg` is mapped to stanza 1 by the plan and reference map. The plan explicitly discloses that the photo shows Vishnu, Brahma, Shiva, and a bull while caption/verse name different narrative episodes; it is a thematic supremacy reference, not an exact scene match. The candidate correctly keeps only the three planned divine figures and does not copy the reference’s bull or light effects. The heavy temple cornice and lotus platform reach the image edges; the full-bleed/no separate decorative outer border target (series lines 20–24) is not met cleanly.
- **Character/deity contract:** Deep-blue Narayana is interrupted by the pink blessing palm noted above. Shiva reads ash-pale blue-grey with crescent and two arms. Brahma’s visible head/arm count is correct and his skin reads warm reddish ochre, somewhat more saturated than the contract’s “warm muted rose-ochre”; no warm-brown human-skin measurement is applicable.
- **Verdict: NEEDS-FIX.** A viewer notices the pale-pink blessing palm on the otherwise blue Narayana at `(682,239)–(745,350)`; the uncontracted forehead strokes are also visible. The image remains unapproved.

### Stanza 2 — landscape v005

- **Candidate:** `artifacts/d090/s002/landscape/candidate-v005.png`
- **Verified SHA-256:** `8ba7413ef19cca27b5bd91062efbd42cbf6b25c4541074ce9c827283f40bcb09`
- **Finished inspecting (UTC):** `2026-12-06T22:04:22Z`
- **Anatomy:** The principal niche figures are distinct and connected. Brahma has three front-visible faces and four arms; Narayana has four arms; Shiva has two arms and joined hands in meditation. No duplicated or fused person, malformed face, or cropped key extremity is visible. The small Vaikuntha icon is too small for digits/toes to resolve at this image’s own pixel size; that is an observation, not a defect.
- **Faces:** Main faces are proportionate and readable. Narayana has a vertical orange forehead mark around `(520,255)–(540,281)`, Brahma a central vertical mark around `(177,316)–(198,343)`, and Shiva a small vertical mark above his ash stripes around `(860,323)–(881,348)`. These are not disclosed by the plan or bound character contracts.
- **Hands/feet:** Narayana’s open blessing palm at approximately `(442,342)–(491,406)` has five digits but reads pale pink against his blue body and arms, an obvious color discontinuity from the deep-blue contract. Brahma’s four hands hold distinct attributes; Shiva’s hands are together. The miniature icon’s digits are unresolved at native scale, with no visible wrong detail. No feet are exposed on the seated principal figures.
- **Clothing and cast:** Modest traditional clothing and ascetic dress; Shiva’s bare upper torso is ordinary traditional dress. The five representations remain separate: Brahma, Vishnu/Narayana, Shiva, the small Vaikuntha Vishnu icon, and one linga. The icon’s diminutive size is consistent with its symbolic role, not a visible defect.
- **Text/signature artifacts:** No readable writing, signature, logo, or watermark. The manuscript has only short unreadable lines.
- **Scene and reference fidelity:** Reference `intake/D090/002.jpg` maps to stanza 2. The plan discloses that it depicts one five-faced Shiva and does not distinguish the five canonical aspects; this candidate follows the corrected plan with five separate aspects rather than copying the single five-headed body. A prominent leafy/floral perimeter and bottom ornamental rail form a decorative outer frame, contrary to the series full-bleed frame target (series lines 20–24).
- **Character/deity contract:** Brahma’s head and arm anatomy, Shiva’s two-arm form and colors, and the five-aspect structure are coherent. Narayana’s pink palm is visibly inconsistent with his deep-blue skin. Brahma reads reddish orange, more saturated than the “warm muted rose-ochre” character contract. No warm-brown human-skin measurement applies.
- **Verdict: NEEDS-FIX.** The pale-pink blessing palm on the otherwise blue Narayana at `(442,342)–(491,406)` is plainly visible at full size; uncontracted facial marks are visible as well. The image remains unapproved.

### Stanza 3 — landscape v002

- **Candidate:** `artifacts/d090/s003/landscape/candidate-v002.png`
- **Verified SHA-256:** `1297d2a06d8893b99c4e687b26002337936f7052e9fb884a837b4c10d6db6e6c`
- **Finished inspecting (UTC):** `2026-12-06T22:04:29Z`
- **Anatomy:** Vishnu/Narayana has four connected arms; Brahma has three distinct front-visible faces and four connected arms; Shiva has two connected arms. Their bodies remain separate and fully in frame. No malformed face, duplicate, fused body, missing or detached limb is visible.
- **Faces:** Main faces are calm and legible. Narayana has a short vertical forehead stroke around `(303,231)–(319,258)`, Brahma a vertical mark around `(829,249)–(848,275)`, and Shiva a brown vertical stroke above the ash lines around `(1361,263)–(1382,289)`; the plan and bound character contracts do not disclose these marks.
- **Hands/feet:** Narayana’s open blessing palm around `(204,446)–(258,542)` shows five digits and is pale pink against his blue body. His lower viewer-right open hand around `(473,514)–(542,611)` shows five digits but is lavender-purple rather than the same deep blue; both visible hand-color changes are full-size mismatches to the deity contract. Brahma’s four hands carry separate props; Shiva’s hands rest together. The seated garments obscure feet, so no toe count applies.
- **Clothing and cast:** The three planned deities are present in balanced temple niches. Brahma’s bare upper torso and Shiva’s bare torso with tiger-pattern cloth are ordinary traditional dress. No extra person or creature is present.
- **Text/signature artifacts:** None seen; no labels, readable text, signature, logo, or watermark. Ground and corners contain only painted texture and motifs.
- **Scene and reference fidelity:** Reference `intake/D090/003.jpg` maps to stanza 3. The plan discloses that it is a labeled tri-guṇa infographic with unrelated text, and directs removal of labels and panel layout. The candidate has no infographic text and presents the three contrasting forms as planned. The lush floral outer edge and broad lotus/ornamental lower band visibly act as a decorative frame, contrary to the no-separate-border series target.
- **Character/deity contract:** Correct three-deity cast, four-faced Brahma (three frontal faces shown), four Brahma arms, two Shiva arms, and deep-blue Narayana body. Narayana’s two conspicuously pink/lavender hands are separate palette defects. Brahma skin reads saturated orange-red rather than muted rose-ochre. No warm-brown human-skin measurement applies.
- **Verdict: NEEDS-FIX.** The two mismatched Narayana hands at `(204,446)–(258,542)` and `(473,514)–(542,611)` are visible against the blue arms and torso; uncontracted forehead marks are also visible. The image remains unapproved.

### Stanza 4 — landscape v003

- **Candidate:** `artifacts/d090/s004/landscape/candidate-v003.png`
- **Verified SHA-256:** `aecb923dd5b6c3b08d34dc384fd55db88361a7ca62b267fa9887eac254984f69`
- **Finished inspecting (UTC):** `2026-12-06T22:04:35Z`
- **Anatomy:** Narayana has four attached arms and two visible feet; Shiva has two attached arms and two feet; Brahma has four arms and three front-visible faces. The figures are separate and complete. No fused or duplicated bodies, malformed faces, or detached limbs are visible.
- **Faces:** All main faces read clearly. Narayana has a prominent vertical orange forehead mark around `(822,104)–(845,157)`, Shiva a small vertical mark above the ash stripes around `(465,191)–(487,221)`, and Brahma a central vertical mark around `(1272,198)–(1292,227)`. The marks are not disclosed in the plan or bound character contracts.
- **Hands/feet:** Narayana’s open blessing palm at approximately `(719,274)–(777,383)` has five digits but is pale pink against his blue body. His lower open hand at approximately `(965,450)–(1025,529)` has five digits and is similarly light pink/lavender. Shiva’s lowered open hand has five visible digits. Narayana’s two exposed feet and Shiva’s two exposed feet each show five toes; no extra or fused toes are visible.
- **Clothing and cast:** Modest traditional dhoti, shawl, ascetic cloth, beads, and Brahma’s robes. Shiva’s bare torso is ordinary traditional dress. The image shows a unified scene with central Vishnu, Shiva, and Brahma; there is no split-screen or flute-playing Krishna. No additional human or creature appears.
- **Text/signature artifacts:** None seen, including corners and ground; no readable text, signature, logo, or watermark. Palm-leaf marks are non-readable.
- **Scene and reference fidelity:** Reference `intake/D090/004.jpg` maps to stanza 4. The plan discloses that it is a split Shiva/Krishna image with an Om mandala and directs a unified Trinity scene without the flute-playing Krishna scene; the candidate follows that correction. Carved architectural rails and a thick ornamental bottom edge reach the frame and read as a decorative border, contrary to series lines 20–24.
- **Character/deity contract:** Deep-blue Narayana body, ash-pale blue-grey Shiva, and Brahma with expected heads/arms are recognizable. Narayana’s two pale pink/lavender hands conflict visibly with his deep-blue skin contract. Brahma skin appears strongly orange-red rather than muted rose-ochre. No warm-brown human-skin measurement applies.
- **Verdict: NEEDS-FIX.** The two hand-color discontinuities at `(719,274)–(777,383)` and `(965,450)–(1025,529)` are readily noticed at full size; the facial marks are additional visible contract deviations. The image remains unapproved.

## Recommendation and captain-call inventory

Regenerate each needs-fix candidate as a new version, preserving these originals, with Narayana’s exposed palms matching his deep-blue skin, with only forehead marks explicitly authorized by the bound contracts, and with the series’ full-bleed frame treatment. Keep the disclosed reference mismatches in the review notes; they are not candidate defects when the plan expressly says how to depart from the reference.

Independent visual review found **no new unresolved captain decision**. The pending captain art approval remains the standing state; this review does not grant approval. Captain-call inventory for this review is empty.
