# D090 independent landscape candidate review

## Scope and method

I independently reviewed the 11 selected landscape candidates against the byte-frozen D090 plan, the listed series and character contracts, each stanza's mapped numbered reference photograph, and the D090 chapter content. I inspected each candidate at full native resolution, then inspected enlarged crops for faces, hands, feet, bodies, groups, and creature anatomy. I also inspected mapped reference photographs. Focused crops and skin samples were written only beneath `.review-scratch/d090-review-v2/` in the disposable worktree; no candidate or reference was edited. Numbered reference images in the worktree and the available OneDrive set were byte-identical.

Candidate SHA-256 verification was performed with `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d090-review-v2/expected.sha256`; all 11 lines reported `OK`. Frozen contract files were independently hashed and matched the expected values listed below. The full images are 1672×941 pixels, except stanza 6 at 1671×941. Review times are the actual UTC times at which I finished inspecting each individual image. Verdicts apply only to the exact candidate checksum shown.

For skin readings, I sampled the stated 24×24-pixel skin-only patch in the original candidate and computed the median per-pixel R−B value. Coordinates below are inclusive native-image pixel coordinates; scratch enlargements were used only for visual inspection. The task's guide is approximately 120, with the captain's explicit bound allowing up to about 140–145 only when the skin visibly reads warm brown. Orange/copper appearance fails regardless of a lower numeric value; a value above 145 fails. I report what is visible as well as the measurement.

## Contract and source hashes

Every frozen contract below matched the expected SHA-256 supplied for this review:

| File | SHA-256 |
|---|---|
| `art/plans/d090.json` (final frozen plan) | `8c7719ab8b84e77e63921ed19722d4505174b1bef16adced54d4c22cfbe1a412` |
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
| `art/bible/characters/krishna-vrindavan-youth/character.json` (v001) | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Source hashes: `content/sources/d090/reference-map.json` is `76fe9acb925ea981032df527ffb79c5032f26b881557d95626f89a1ca2eb217b`. The requested `content/sources/d090/photo-captions.txt` is absent. The actual caption file referenced by the chapter content is `intake/D090/photo-captions.txt`, SHA-256 `9b5b877caa19ea477ce465a1341cb653c05a2a9842297e359c9db609e4728294`.

The mapped references are `001.jpg` through `011.jpg` for stanzas 1 through 11 respectively (reference-map entries at lines 12–14, 23–25, 34–36, 45–47, 56–58, 67–69, 78–80, 89–91, 100–102, 111–113, and 122–124). Each local/OneDrive reference pair matched byte-for-byte. Reference SHA-256 values, in order, are:

| Photo | SHA-256 |
|---|---|
| `001.jpg` | `0160f15d9fe3c8d05de16919bbd6c7deb64a9d6225b355b45355861c116dcc01` |
| `002.jpg` | `35c0a0b6bac91f140fe8aac5c1543aee7e390689781d3fe02826722e331f0ec8` |
| `003.jpg` | `a2af22da5e57bb264626e49de559148e240f1bc46f16a2688afd9a7557b6d2ef` |
| `004.jpg` | `d7dfd016d1ca8e8de9666b3033096b091ecaa070e0802cadb99f7adcf2c57c38` |
| `005.jpg` | `e3b5076ff1b697c7d81cbdd8ebc81925cb7f131398a748232f8436dd489dc422` |
| `006.jpg` | `448470fcaf858fa771bc97e14e5c9304355a80d542ad74956326593ada5d2d93` |
| `007.jpg` | `79cd997a9276f37c7ce9502492865cccf46c8410eec4b8811a714a35b243acb4` |
| `008.jpg` | `abe964593b0bbe4561ede92bcf2f63cc6897201252a498da8bd34b830a6eb86a` |
| `009.jpg` | `eac9f73afe3690db44b1e975811549734e5e137a9f979b3266f947a0f0a9bb11` |
| `010.jpg` | `4f968d40ef736a793431b6e087d1ee290d22135e7f14b31c1c81d7ad98589848` |
| `011.jpg` | `5fc8b0ff4323cbf2d9c6d43ab3010fc1677b1ca920102bdf2c066282742a9983` |

## Image findings

Common checks for every candidate: I checked full-frame composition and enlarged corners, ground, grass, and water where present. I found no readable text, caption, signature, logo, or watermark. None has a separately visible border. No main face or key extremity is cut off. Clothing is ordinary traditional dress and modest; bare male upper torsos noted below are not defects. No unmentioned forehead flecks or strokes were visible. Miniature digits too small to resolve are observations, not defects. No image is approved by this report.

### Stanza 1 — landscape v005

- Candidate: `artifacts/d090/s001/landscape/candidate-v005.png`; SHA-256 `002f9c85660df2eb42d5b077a8e2813722e782eadf61219ba3282a1ccd61aac6`.
- Finished inspection: `2026-12-07T03:04:46Z`.
- Anatomy, faces, hands/feet: Three distinct central figures are coherent. Brahma has three visible faces consistent with four total heads and four attached arms; Shiva has two arms; Narayana has four. The open blessing hand shows five digits. No fused, extra, or missing limbs, malformed face, duplicate person, or visible foot defect.
- Clothing and cast: Traditional modest garments and ornaments. The cast follows the plan's three-deity supremacy image.
- Text/signature artifacts: None found.
- Scene and reference fidelity: The plan identifies the photo's Vṛka, Bhṛgu, Mohini, and Ambarisha episodes as a thematic reference and explicitly discloses a different supremacy composition. That disclosed deviation is present: this image shows the three deities without those episode vignettes or the bull; it still follows the planned devotional hierarchy (plan lines 75, 82, 84; map lines 12–14).
- Character/deity contract: **Needs-fix.** Brahma skin sample at native patch x=220–243, y=445–468 has median R−B 154 and reads copper-orange in the full image; this exceeds the captain's 145 ceiling and is visible on Brahma's face/skin. The image fails on this concrete contract defect. Other deity forms match their head and arm contracts.
- **Verdict: needs-fix.**

### Stanza 2 — landscape v006

- Candidate: `artifacts/d090/s002/landscape/candidate-v006.png`; SHA-256 `3c457ae7738da88f08bc1acccc57fc18ab8ea1e642fa02e1985f26f7c729c533`.
- Finished inspection: `2026-12-07T03:04:59Z`.
- Anatomy, faces, hands/feet: Brahma has the contracted four heads (three visible from the chosen angle) and four arms. Narayana has four arms; his open blessing hand shows five digits. Shiva is two-armed. The small icon is too small for digit-level assessment, with no visible wrong anatomy. No malformed or duplicated person.
- Clothing and cast: Traditional garments and ornaments are modest; Shiva reads ash-pale grey as contracted.
- Text/signature artifacts: None found.
- Scene and reference fidelity: The photo shows five-faced Shiva with a bull, while the plan discloses that canonical forms are not identical to the particular photo; the disclosed deviation is present. The candidate stages distinct niches with Brahma, Narayana, two-armed Shiva, a small Vaikuntha Vishnu icon, and a linga (plan lines 134, 141, 143; map lines 23–25).
- Character/deity contract: **Needs-fix.** Brahma's native skin patch x=130–153, y=500–523 has median R−B 134; it also visibly reads orange/copper in the face and body, not natural warm brown. Although the number is below 145, the visible orange/copper appearance independently fails.
- **Verdict: needs-fix.**

### Stanza 3 — landscape v003

- Candidate: `artifacts/d090/s003/landscape/candidate-v003.png`; SHA-256 `b0482f0b19ce88af7dcb0ee6616c3d4bc3b2be03586e14a84779c6e77f8bcb75`.
- Finished inspection: `2026-12-07T03:08:17Z`.
- Anatomy, faces, hands/feet: Brahma has four heads and four arms; Shiva's hands are joined; Narayana's open hands each show five digits. No anatomy, face, or duplication defect.
- Clothing and cast: Traditional clothing and coherent separate deity figures.
- Text/signature artifacts: No copied labels from the reference infographic and no other text or signature artifacts.
- Scene and reference fidelity: The reference is an infographic with tri-guṇa labels and unrelated text. The plan discloses a translation into three balanced temple niches and no labels; that deviation is present and the candidate follows the planned unlabelled connected shrine composition (plan lines 194, 201, 203; map lines 34–36).
- Character/deity contract: Brahma skin patch x=750–773, y=430–453 has median R−B 141 and visually reads warm brown. All three deity depictions conform to their contracts.
- **Verdict: pass.**

### Stanza 4 — landscape v004

- Candidate: `artifacts/d090/s004/landscape/candidate-v004.png`; SHA-256 `43a353190711f6a2354d97e0075f693a3a2290cc08afa0d218d4fe77f34e50c1`.
- Finished inspection: `2026-12-07T03:05:28Z`.
- Anatomy, faces, hands/feet: Shiva has two connected arms, one holding the trident and one relaxed; Narayana has four arms and Brahma four arms/four heads. Visible open palms show five digits; the visible feet show five toes each. No malformed or fused anatomy.
- Clothing and cast: Traditional modest dress. The bare male torso is ordinary traditional dress, not a defect.
- Text/signature artifacts: None found.
- Scene and reference fidelity: The photo is split between Shiva and flute-playing Krishna with an Om mandala. The plan discloses a unified composition instead; the candidate shows Vishnu, Shiva, and Brahma together without the split, flute, or mandala (plan lines 245, 252, 254; map lines 45–47).
- Character/deity contract: Brahma skin patch x=1250–1273, y=250–273 has median R−B 132 and reads warm brown. Deity head and arm counts match their contracts.
- **Verdict: pass.**

### Stanza 5 — landscape v005

- Candidate: `artifacts/d090/s005/landscape/candidate-v005.png`; SHA-256 `e8c3fb3aa9c279a9b32feaaf49680371277466e99d396468cf13cc65b32cc050`.
- Finished inspection: `2026-12-07T03:05:41Z`.
- Anatomy, faces, hands/feet: The adult monk has two arms; the open gesturing hand shows five digits and the exposed seated foot shows five toes. No malformed face or limb.
- Clothing and cast: Modest saffron monastic clothing. The scene contains one adult teacher and the shrine, without duplicated people.
- Text/signature artifacts: No legible text on the closed leaf bundle or elsewhere; no signature/watermark.
- Scene and reference fidelity: The photo contains a monk with a deity collage/glow. The plan explicitly simplifies this to one adult monk teaching before a Vishnu shrine with closed bundle/staff; that deviation is present (plan lines 295, 302, 304; map lines 56–58).
- Character/deity contract: **Needs-fix.** Skin patch on the monk's face x=485–508, y=300–323 has median R−B 152 and reads copper-orange in the face. It is above 145 and visibly outside the warm-brown character contract.
- **Verdict: needs-fix.**

### Stanza 6 — landscape v003

- Candidate: `artifacts/d090/s006/landscape/candidate-v003.png`; SHA-256 `8abd2ff1473d78ee5059c4175a59356290529eb10da7a9302c291951a0b0e3ae`.
- Finished inspection: `2026-12-07T03:05:54Z`.
- Anatomy, faces, hands/feet: Shankara has two arms; his open gesture hand shows five digits and one exposed foot shows five toes. Narayana has four arms and visible toes are coherent. No malformed/fused anatomy.
- Clothing and cast: Shankara's bare upper torso is ordinary traditional dress; lower garment is modest. No duplicated figures.
- Text/signature artifacts: Closed bundle has no legible script; no other artifact found.
- Scene and reference fidelity: The reference has Krishna with flute, Shankara, lotus, and Om. The plan's study scene with closed bundle, lotus, and four-armed Narayana shrine, omitting flute/Om, is present as disclosed (plan lines 345, 352, 354; map lines 67–69).
- Character/deity contract: **Needs-fix.** Shankara's skin sample x=1300–1323, y=500–523 has median R−B 169 and visibly reads orange. This is plainly above 145 and violates the warm-brown adult character contract.
- **Verdict: needs-fix.**

### Stanza 7 — landscape v002

- Candidate: `artifacts/d090/s007/landscape/candidate-v002.png`; SHA-256 `b39eebeaecbbe7da81ff495fc5e4c855c0f9e59dda0611b0beda7076226e0a9b`.
- Finished inspection: `2026-12-07T03:06:09Z`.
- Anatomy, faces, hands/feet: Brahma has four attached arms and four heads (three visible). Upper Narayana's open hand shows five digits. Two small praying attendants are coherent miniatures; their digits are too small to resolve at native size and no visible anatomy is wrong. No malformed or duplicated figure.
- Clothing and cast: Traditional dress; cast matches the planned lower triad and upper Vaikuntha Narayana.
- Text/signature artifacts: No text or watermark.
- Scene and reference fidelity: The reference is reclining cosmic Vishnu and does not show Satyaloka/contrast; the plan discloses a different two-level contrast and this candidate presents lower Satyaloka triad and higher Vaikuntha Narayana, without a Shiva abode (plan lines 396, 403, 405; map lines 78–80).
- Character/deity contract: **Needs-fix.** Brahma's skin patch x=360–383, y=650–673 has median R−B 163 and reads orange/copper across the face and torso at full view. This exceeds 145 and is a visible warm-brown contract violation.
- **Verdict: needs-fix.**

### Stanza 8 — landscape v006

- Candidate: `artifacts/d090/s008/landscape/candidate-v006.png`; SHA-256 `8c78569beea99478b393504bb0fd21fbcc8ab41e97e5bded4784634e4ebb4a74`.
- Finished inspection: `2026-12-07T03:06:25Z`.
- Anatomy, faces, hands/feet: Madhva has two arms; the open palm shows five fingers. The front-facing foot shows five toes. Digits on the turned side foot are too small to resolve at native size, with no visible wrong anatomy. No malformed or duplicate person.
- Clothing and cast: Modest traditional dress; Vishnu icon and linga are coherent small forms.
- Text/signature artifacts: Book has no legible writing; no other artifact.
- Scene and reference fidelity: The reference shows a teacher holding a Vishnu icon and no Shiva form. The planned teacher between a small linga shrine and Vishnu icon is present (plan lines 447, 454, 456; map lines 89–91).
- Character/deity contract: **Needs-fix.** Madhva's skin patch x=900–923, y=220–243 has median R−B 162 and visibly reads orange rather than warm brown.
- **Verdict: needs-fix.**

### Stanza 9 — landscape v002

- Candidate: `artifacts/d090/s009/landscape/candidate-v002.png`; SHA-256 `749283939c5c7f8865b4a4d7b5d96590af1f2438bf330155d1da166df2bbe26b`.
- Finished inspection: `2026-12-07T03:06:43Z`.
- Anatomy, faces, hands/feet: Shiva has two open palms with five digits on each. The kneeling devotee's joined hands and visible forefoot (five toes) are coherent. No malformed or duplicated human.
- Clothing and cast: Traditional dress. Deer and Nandi are ordinary scene iconography, not extra people or creature defects. Shiva's ash-pale blue-grey rendering fits the contract.
- Text/signature artifacts: None found.
- Scene and reference fidelity: The photo has a worshipper before multi-armed Shiva; the plan reduces Shiva to two arms. The candidate shows the planned two-armed Shiva, one kneeling devotee, a sage with blank bundle at the edge, and wooded hermitage (plan lines 497, 504, 506; map lines 100–102).
- Character/deity contract: Devotee skin patch x=570–593, y=500–523 has median R−B 138 and reads warm brown. Shiva's arm count and colour match contract.
- **Verdict: pass.**

### Stanza 10 — landscape v004

- Candidate: `artifacts/d090/s010/landscape/candidate-v004.png`; SHA-256 `7fd5d6814374d38a2b8830c03ea8f328b1c4c42f10c283ab9ecb8e4d62c6b2b8`.
- Finished inspection: `2026-12-07T03:06:55Z`.
- Anatomy, faces, hands/feet: The elder's resting and beard-touching hands connect naturally; no malformed face or duplicated person. The turtle has four connected legs and natural anatomy. Its tiny claws/digits are below native resolution for reliable counting and nothing visible is wrong.
- Clothing and cast: Elder's traditional clothing is modest; flowers, lotus and turtle are the planned natural/devotional objects.
- Text/signature artifacts: The reference's generic open book with script is disclosed as a source detail not to reproduce; the candidate uses three blank folios and contains no legible text or watermark (plan lines 546, 553, 555; map lines 111–113).
- Scene and reference fidelity: Elder studies beside simple blank folios, flower, lotus, and turtle, following the planned scene.
- Character/deity contract: Elder skin patch x=640–663, y=400–423 has median R−B 140 and visually reads warm brown, not orange. No deity contract issue.
- **Verdict: pass.**

### Stanza 11 — landscape v004

- Candidate: `artifacts/d090/s011/landscape/candidate-v004.png`; SHA-256 `84c38c47724d7876a164037ed0e933b825a10f67bf326d9f41a229adeae9e9a6`.
- Finished inspection: `2026-12-07T03:07:11Z`.
- Anatomy, faces, hands/feet: Bhattathiri and Krishna each have two arms. Their visible open hands show five digits each; Krishna's visible feet show five toes each. No malformed face, limb, or duplicated figure.
- Clothing and cast: Bhattathiri is older and clean-shaven with cream dhoti, beads, sacred thread, ash stripes and central forehead mark. Krishna is youthful, deep matte blue, with two arms/legs, a low band and one peacock feather. Krishna's small traditional U-shaped namam is allowed by the task's captain rule; his restrained painted ochre necklace/armlets/bangles are allowed, not excessive regalia. Dress is modest.
- Text/signature artifacts: The closed bundle is not legible; no text/signature/watermark elsewhere.
- Scene and reference fidelity: The source photo is an extreme close-up of a blue foot and crowd. The plan discloses a different devotional scene; this candidate shows Bhattathiri praying before Narayana with a closed scripture bundle rather than the close-up/crowd (plan lines 596, 603, 605; map lines 122–124).
- Character/deity contract: Bhattathiri skin patch x=250–273, y=570–593 has median R−B 143 and visually reads warm brown. Krishna's blue skin and permitted namam and restrained ochre ornaments match the applicable amended character contract.
- **Verdict: pass.**

## Recommendation and approval state

Six candidates need a new version to correct clearly orange/copper warm-brown skin: stanzas 1, 2, 5, 6, 7, and 8. The other five candidates pass this independent visual review at their exact listed checksums. No image is approved by this report; all artwork remains unapproved pending the standing human art-approval process. The review raises no captain call; my captain-call inventory is empty.
