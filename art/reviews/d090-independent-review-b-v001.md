# D090 independent landscape review

## Scope and method

I independently reviewed the four assigned landscape candidates at native resolution (all are 1672 × 941 PNGs) and inspected focused, enlarged crops for faces, hands, feet, torsos, and the stanza 7 group. Candidate and reference files were read only. All scratch crops are under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/d090-review-b/`; no candidate, reference, or approval manifest was changed.

The prescribed candidate checksum command was `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d090-review-b/expected.sha256'`. It returned `OK` for each of the four candidates. I confirmed dimensions with `identify -format '%f %wx%h\n'`. I inspected original images with the image viewer and used `magick ... -crop ... -resize ... <absolute scratch path>` for focused views. Skin medians were calculated from skin-only pixel patches by taking each pixel's R−B and reporting the median; the exact candidate coordinates and results are listed below. The crop paths identify the enlarged evidence views.

The final frozen plan hash and every frozen contract hash matched the expected values in the task brief. The plan binds `content/sources/d090/reference-map.json`, whose SHA-256 is `76fe9acb925ea981032df527ffb79c5032f26b881557d95626f89a1ca2eb217b` (plan lines 48–49; map stanza/photo entries lines 56–91). Stanza content is at `content/daskams/d090.json` lines 84–145. The map and captions assign 005.jpg to stanza 5, 006.jpg to stanza 6, 007.jpg to stanza 7, and 008.jpg to stanza 8; captions are also at `intake/D090/photo-captions.txt` lines 28–56.

The requested path `content/sources/d090/photo-captions.txt` does not exist in this worktree. The mapped caption file is `intake/D090/photo-captions.txt`, matching the reference map's `caption_source` at line 8, and its actual SHA-256 is `9b5b877caa19ea477ce465a1341cb653c05a2a9842297e359c9db609e4728294`.

## Hashes of contract files actually read

| Contract file | SHA-256 |
|---|---|
| `art/plans/d090.json` frozen final plan | `8c7719ab8b84e77e63921ed19722d4505174b1bef16adced54d4c22cfbe1a412` |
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

The controlling skin amendment says warm-brown appearance and accepts up to about R−B 140 only while skin still reads warm brown (`series-amendment-v001.json` lines 5–14). The stanza plans also reject orange/copper appearance and values above about 145 (plan lines 304–309, 354–359, 405–410, 456–461). The current Guruvayurappan contract calls for deep blue skin rather than gray (`guruvayurappan/character.json` lines 19–20); Adi Shankaracharya and Mādhava Ācārya contracts specify warm-brown skin and ordinary human anatomy (`d090-adishankaracharya/character-v001.json` lines 13–23; `d090-madhvacharya/character-v001.json` lines 13–23). The D090 Ācārya sheets do not authorize forehead marks. The candidate mark rule applied here is the task's captain rule: any face mark not disclosed by that image's plan or bound character contract is a defect; the exception for a small U-shaped namam applies only to young Vrindavan Krishna.

## Candidate reviews

### Stanza 5 — `candidate-v004.png`

- **Review finished:** 2026-12-06T22:08:49Z
- **Candidate SHA-256:** `5ce83b7a1901f25ec7a2cde077307420d05fbff8370864a8b2238f219dd4a894` (verified `OK` by the prescribed checksum list)
- **Anatomy:** One adult monk and one separate two-armed Vishnu shrine figure; no malformed or duplicated person, fusion, or disconnected limb seen. The monk's open hand is connected and proportionate. The exposed monk foot is connected and has five visible toes.
- **Faces:** The monk's face is legible and not malformed. His forehead has three white horizontal stripes and a small red fleck/dot, roughly x=500–542, y=238–276 in the candidate. Neither the plan nor the bound D090 Shankaracharya sheet discloses these marks. The dot is visible at full size and is a defect under the mark rule.
- **Hands/feet:** Enlarged crop `s005-monk-detail.png` shows five digits on the monk's open palm-up hand (approximately x=730–835, y=415–485); the hand gripping the staff is closed. Five toes are visible on the monk's exposed foot (approximately x=535–700, y=765–805). The shrine figure is small; its feet are visible but toe details are too small to resolve reliably at native size, an observation only.
- **Clothing and cast:** The single monk wears modest ochre monastic cloth and beads; a bare upper torso is ordinary traditional dress. The deity has the required blue skin and yellow/red-orange garments. No sexualised framing.
- **Text/signature artifacts:** None seen. I checked the ground, foliage, and image edges for text, signatures, logos, and watermarks.
- **Scene and reference fidelity:** The source mismatch disclosed at plan lines 295–296 is present: photo 005 is a monk with a surrounding deity collage and glowing ring, while the candidate shows one Vishnu shrine, the monk, and a closed palm-leaf bundle. The candidate follows the plan's cast and devotional teaching context; the disclosed photo deviation does not excuse other defects.
- **Character/deity contract:** The required warm-brown monk skin reads copper/orange. Skin-only patch x=505–534, y=305–334 has RGB channel medians 172, 87, 23 and median R−B **148**. This exceeds the captain's approximately 140–145 allowance and is visibly orange/copper. The unlisted forehead marks above are a separate defect. Vishnu's small orange forehead stroke is also visible in the shrine crop (`s005-deity-detail.png`) and is not disclosed by this stanza plan or the bound Guruvayurappan sheet.
- **Verdict: needs-fix.** A viewer can see the monk's undisclosed forehead marks and copper-orange skin in the full composition; both require correction.

### Stanza 6 — `candidate-v001.png`

- **Review finished:** 2026-12-06T22:08:57Z
- **Candidate SHA-256:** `3ba1a111d8811b62f0b95d900d1db5413e1bdb0ce1dffbff58a6dea411458477` (verified `OK` by the prescribed checksum list)
- **Anatomy:** The Shankaracharya is a single connected adult figure. The shrine deity has four distinct attached arms as required by plan lines 348–352; no extra arm or duplicated person seen. The main figures' faces are not malformed.
- **Faces:** The monk's forehead shows horizontal white stripes and a small pale fleck between the marks and brow, approximately x=1340–1410, y=280–365. The plan and bound D090 Shankaracharya contract do not disclose these marks. The deity also has a visible vertical white forehead mark in `s006-vishnu-detail.png`, which is not disclosed by the stanza plan or bound Guruvayurappan sheet.
- **Hands/feet:** The monk's open gesture hand and the deity's open blessing hand each show five digits in the enlarged views; the other hands hold attributes or the book bundle. The monk's lower legs/feet are covered by the seated robe. One deity foot is visible, but its toes are miniature and too small to resolve at native size; observation only.
- **Clothing and cast:** The monk wears modest saffron/ochre cloth and beads; his bare upper torso is ordinary traditional dress. The Narayana figure's four-arm iconography and matte blue/yellow/orange clothing read clearly. No sexualised framing.
- **Text/signature artifacts:** None seen in the image, background, and corners. The central allegorical panel is blank; no readable Om or other text, signature, logo, or watermark.
- **Scene and reference fidelity:** The photo mismatch disclosed at plan lines 345–346 is present: 006.jpg combines flute-playing Krishna, an Acharya, lotus, and Om, whereas the candidate retains the teacher, lotus, and Narayana shrine without a flute or readable Om. The candidate does add a large decorative central split panel, despite the plan's instruction to omit decorative split panels (line 345). The required teacher, closed bundle, lotus, and four-armed Narayana are present.
- **Character/deity contract:** Monk skin patch x=1380–1399, y=400–419 has RGB medians 218, 116, 41 and median R−B **177**. It visibly reads orange/copper and exceeds the bound allowance. The undisclosed monk and deity forehead marks are separate visible defects.
- **Verdict: needs-fix.** The orange/copper skin and unlisted forehead marks are full-image-visible defects. The split panel also conflicts with the plan.

### Stanza 7 — `candidate-v001.png`

- **Review finished:** 2026-12-06T22:07:30Z
- **Candidate SHA-256:** `959632396ab3eb966dd0222aa647512edc0de0c1ee32be789f029135df53aabe` (verified `OK` by the prescribed checksum list)
- **Anatomy:** The upper and lower Narayana depictions are distinct realm illustrations, not accidental duplicate people. Brahma shows three visible faces, consistent with the contract's three front-visible faces, and four separate attached arms; no fused or malformed figure seen. The smaller group digits and most miniature feet cannot be resolved at native image size, observation only, not a defect.
- **Faces:** Main faces are legible at the image's full size. The upper and lower blue Narayana figures each have a small amber vertical forehead stroke, roughly x=830–850, y=115–145 and x=830–850, y=550–580. The plan and bound Guruvayurappan character sheet do not disclose those marks. This is not the young Vrindavan Krishna exception. The marks are visible in the full mural and are defects.
- **Hands/feet:** The large upper Narayana's two exposed hands each show five digits. Brahma's four hands are distinct and attached; they hold attributes, and individual digits are too small to resolve at native size. Remaining deities are miniatures; toe and limb details too small to resolve are observations only.
- **Clothing and cast:** Trimūrti colors correspond to the contracts: blue Narayana, rose-ochre Brahma, and ash-pale Shiva. The two kneeling attendants wear modest traditional clothing. A skin-only patch on the left attendant's upper arm at x=470–489, y=285–304 has RGB medians 190, 104, 18 and median R−B **159**; it reads orange/copper, not warm brown, and exceeds the bound skin limit.
- **Text/signature artifacts:** No text, signature, logo, or watermark seen in the cosmic background, architecture, ground, or corners.
- **Scene and reference fidelity:** The disclosed source mismatch at plan lines 396–397 is present: 007.jpg depicts reclining Vishnu in a galaxy and omits the threefold Satyaloka and contrast with Shiva's abode. The candidate shows a higher Narayana realm above the Trimūrti niches and no separate Shiva abode, as planned. The broad architectural tiers are part of the composition, not a separate outer border.
- **Character/deity contract:** Blue Narayana remains visibly blue; Brahma's four-arm/four-head contract is respected. The attendants' warm-brown skin patch fails as above, and the unlisted forehead marks on both Narayana depictions are independent defects.
- **Verdict: needs-fix.** Orange/copper attendant skin and the two visible, undisclosed forehead strokes are genuine full-image-visible defects.

### Stanza 8 — `candidate-v004.png`

- **Review finished:** 2026-12-06T22:09:05Z
- **Candidate SHA-256:** `6d4fe2db8b88549303f39bba48c00af141f03baa27425e0bf9c9b56d14d7e234` (verified `OK` by the prescribed checksum list)
- **Anatomy:** Mādhava Ācārya is one connected adult figure; the Vishnu icon is distinct. The main teacher's open hand at approximately x=1005–1165, y=380–470 has only **four digits total**: a thumb and three fingers. The absent fourth finger is clearly visible in the enlarged `s008-open-hand.png` crop and noticeable at native size; this is a genuine digit defect. The other hand grips the palm-leaf bundle. One exposed foot has five toes; the other is covered by the seated pose.
- **Faces:** The teacher's face is legible, not malformed, and has an obvious white U-shaped forehead mark at approximately x=640–675, y=180–220. Neither the plan nor the bound Mādhava Ācārya sheet discloses a forehead mark; the mark is a defect. The small Vishnu icon is not independently malformed.
- **Hands/feet:** Digit count on the teacher's open palm is four total (thumb plus three fingers). His closed hand is gripping the bundle. Vishnu's two open hands each show five digits in the close view; its feet are small icon details and not a defect.
- **Clothing and cast:** Simple cream/ochre traditional cloth and sacred beads; bare upper torso is ordinary male traditional dress. The warm-brown teacher skin reads orange/copper. Skin-only patch x=630–649, y=300–319 has RGB medians 203, 108, 45 and median R−B **158**, beyond the bound limit. No sexualised framing.
- **Text/signature artifacts:** None seen; no readable writing on the bundle, and no signature, logo, or watermark on ground or corners.
- **Scene and reference fidelity:** The reference mismatch disclosed at plan lines 447–448 is present: 008.jpg is a seated teacher holding a Vishnu icon and does not establish a historical likeness. The candidate includes the teacher, Vishnu icon, and Shiva shrine. However, the plan says Mādhava stands between the shrine and icon (lines 450–454); the candidate clearly seats him. This is a direct, visible scene-plan deviation. The reference's seated pose does not override the final plan.
- **Character/deity contract:** The teacher's measured warm-brown skin fails the bound allowance; his forehead mark is undisclosed by the provisional character contract. The deity icon is appropriately blue.
- **Verdict: needs-fix.** The four-digit open hand, orange/copper skin, and unlisted forehead mark are visible defects; the seated pose also conflicts with the required standing scene.

## Recommendation and approval state

Regenerate each needs-fix candidate as a new version, correcting the image-specific defects above, and request a fresh exact-checksum independent review before any approval. This review is bound only to the four checksums listed here. It does not approve any art or change `art/approved/`; every candidate remains unapproved.

I inventoried the findings and raised no unresolved question that belongs to the captain. The pending captain art approval remains the standing state, not a decision raised by this review. Captain-call inventory for this review: **empty**.
