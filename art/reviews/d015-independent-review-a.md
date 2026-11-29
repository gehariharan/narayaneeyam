# D015 independent landscape candidate review

Review completed: 2026-11-29 07:36 UTC. This is an independent exact-checksum visual review of the ten selected landscape candidates against the frozen plan, character contracts, and mapped reference photos. Each candidate was opened individually at native resolution, followed by focused crops saved only under this worktree's `.review-scratch/`. Candidate files and reference photos were read-only. No artwork was approved and no approval manifest was changed.

## Integrity and review basis

The mandatory command `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d015-review-a/expected.sha256` reported `OK` for all ten candidates, the source reference map, the photo captions, the frozen plan, and all seven frozen character/series contract files. It reported no failures. The exact plan bytes reviewed have SHA-256 `6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e`.

Actual hashes of the frozen contract files read:

- `art/plans/d015.json`: `6dc6ec478a1e067315034e1b87638e03a756002e06e42163441be8d28348108e`
- `art/bible/series.json`: `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- `art/bible/characters/bhattathiri/character.json`: `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535`
- `art/bible/characters/d015-devahuti/character.json`: `ddc44a4c9e56fe4624e154bf3ac461831573f271e8ab8b90d1ab76bd12311e4a`
- `art/bible/characters/d015-kapila/character.json`: `df7f1452ecf1f01568033bc97ec65581c1a439767176ec603a479f601363d64f`
- `art/bible/characters/d027-vishnu/character.json`: `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24`
- `art/bible/characters/garuda/character.json`: `574f6ce4c4488129b475bf6967dd8e0219e16bb213a27212f4fd35d446755035`
- `art/bible/characters/guruvayurappan/character.json`: `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456`
- `art/bible/characters/sages/character.json`: `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c`

Read-only source-file hashes:

- `content/sources/d015/reference-map.json`: `bbc53ab4ae5fe0523a7184cccfbf7d9610358c36d1e55935487ee239b171cbc4`
- `intake/D015/photo-captions.txt`: `925ee4b2284be313714f15860c0fd25cfca7ed395334fdd2487abc355fed086d`

I reviewed `content/daskams/d015.json`, `content/sources/d015/reference-map.json`, `intake/D015/photo-captions.txt`, the ten plan entries, `STUDIO.md`, and the frozen contracts listed above. The ten plan stanza entries begin at `art/plans/d015.json:37,83,129,176,223,270,316,362,409,456`; the reference map stanza records are at `content/sources/d015/reference-map.json:12-128` (individual stanza/photo rows).

Reference photos 001–006, 009 and 010 are present in both local intake and the stated OneDrive intake folder. I hashed both copies of each; all paired hashes match. The disclosed photo deviations were present: photo 004 is the eight-limbs-of-yoga image, not Vishnu on Garuda; photo 006 is a broad life/death collage mapped across stanzas 6–8; photo 009 is a Kapila/Devahuti teaching cover rather than the departure/liberation scene; photo 010 is a Kapila portrait, not Bhattathiri praying to Guruvayurappan. Those deviations were treated as reference context and each image was judged against its canonical scene plan. Photo 001 is a labelled guna tree, 002 a text Sankhya chart, 003 a low-resolution Purusha/Prakriti graphic, and 005 a list of nine bhakti modes; generated imagery was checked for wordless scene fidelity.

For skin measurements, I sampled 9×9 pixel skin-only patches from the original candidate with ImageMagick, exported RGB bytes, and calculated per-channel medians with Python's standard library. The reported R−B is the median red minus median blue. Where a value is within the numeric allowance, I also judged whether the patch reads visibly warm brown; a low value does not excuse skin that reads orange. Enlarged crops were generated with explicit outputs under `.review-scratch/`, never over an input. Every image was checked for faces, anatomy, visible hands and feet, clothing/cast, scene adherence, and text/signature artifacts. Tiny secondary figures whose digits cannot resolve at native size are noted as such, not treated as defects.

## Image findings

### Stanza 1 — v004

- **Candidate / binding:** `artifacts/d015/s001/landscape/candidate-v004.png`, 1672×941; SHA-256 `bfe0e33aed6bba5da334f2006cc3bd97d6b25104dbca87343da50efb6fe3837a`; reviewed 2026-11-29T07:36:00Z.
- **Anatomy:** Kapila and Devahuti each read as one connected adult body, with no fused or duplicate figure. Kapila's seated limbs and arms connect naturally.
- **Faces:** Both faces are distinct and legible; no malformed features.
- **Hands/feet:** Kapila's open teaching hand shows one thumb and four fingers; his resting hand is connected and has no visible digit anomaly. Devahuti's joined hands overlap in a normal prayer pose. No feet are exposed in the seated composition.
- **Clothing and cast:** Devahuti's cream/maroon sari is modest. Kapila's bare upper torso is ordinary traditional dress. Skin-only patch at `(1344,344)` has median RGB `(178,99,48)`, R−B `130`; despite the in-range number, Devahuti's cheek reads orange/copper in the full image and enlarged face crop, contrary to her warm-brown contract.
- **Text/signature artifacts:** No readable text, signature, watermark, or logo. No artifacts seen in corners, ground, or water.
- **Scene/reference fidelity:** The rooted guna symbol and path communicate attachment/release wordlessly; the labelled photo 001 is only thematic context. Composition otherwise matches the plan.
- **Character/deity contract:** Kapila is deep blue and visually distinct from Devahuti. Devahuti's orange/copper skin is a genuine contract defect, visible at native size (face around x1280–1425, y245–395).
- **Verdict: needs-fix.**

### Stanza 2 — v004

- **Candidate / binding:** `artifacts/d015/s002/landscape/candidate-v004.png`, 1672×941; SHA-256 `9f7b579d5887f606886500d96fbd8b31b13243fb6013477d3a3436592f496b13`; reviewed 2026-11-29T07:36:00Z.
- **Anatomy:** Kapila and Devahuti are separate, connected seated adults. No extra, fused, or missing limbs are visible.
- **Faces:** Faces are legible and not malformed.
- **Hands/feet:** Kapila's open explaining hand has a thumb and four fingers; his other hand rests on his knee. Devahuti's visible lap hand has no apparent digit defect. Feet are covered or hidden.
- **Clothing and cast:** Clothing is modest and traditionally draped; Kapila's bare torso is ordinary. Devahuti skin patch `(170,415)` median RGB `(204,112,43)`, R−B `161`; her face is plainly orange rather than warm brown, exceeding the 145 ceiling. The defect is conspicuous on her face at roughly x95–215, y360–460.
- **Text/signature artifacts:** No readable labels or letters, no signature/watermark/logo. The sensory motifs are pictures, not readable text.
- **Scene/reference fidelity:** Wordless layers, elemental motifs, and the distinct still consciousness fit the scene. The source photo 002 is a text chart; the candidate does not copy its labels.
- **Character/deity contract:** Kapila is muted blue. Devahuti's numeric and visual skin failure is the only observed contract defect.
- **Verdict: needs-fix.**

### Stanza 3 — v004

- **Candidate / binding:** `artifacts/d015/s003/landscape/candidate-v004.png`, 1672×941; SHA-256 `60a0332aaaf3ce7f218e0c2839fe15ac60f48bd59d04c0f5ccb33639b9ce6801`; reviewed 2026-11-29T07:36:00Z.
- **Anatomy:** Kapila, one Devahuti, and the small divine figure remain distinct and connected; there is no duplicate Devahuti. No malformed limbs are visible.
- **Faces:** The main faces are legible. No visible facial distortion.
- **Hands/feet:** Kapila's open teaching hand shows five digits. Devahuti's lap hands overlap naturally. The small deity's raised and lowered open hands each show a thumb and four fingers. The deity's feet and the smaller extremities are too small to resolve toes at native pixel size; nothing visibly wrong at that scale.
- **Clothing and cast:** Modest cloth; bare male upper torso is ordinary dress. Devahuti patch `(890,340)` median RGB `(198,116,51)`, R−B `147`, above the ceiling; the enlarged cheek reads orange/copper. The defect is at her face around x850–970, y280–390.
- **Text/signature artifacts:** No text, signature, watermark, or logo.
- **Scene/reference fidelity:** The distinct still presence, loosening color-fields, teaching, and devotional focus convey the planned flow. Photo 003 is only a low-resolution thematic graphic and its labels are not copied.
- **Character/deity contract:** Guruvayurappan is deep blue; Kapila is muted indigo-blue. Devahuti fails the skin contract. The small divine figure's ochre-gold jewelry and peacock-feather crown are legible at full size and consistent with the permitted Krishna identity styling; no separate ornament defect was visible here.
- **Verdict: needs-fix.**

### Stanza 4 — v004

- **Candidate / binding:** `artifacts/d015/s004/landscape/candidate-v004.png`, 1672×941; SHA-256 `530f718d9fb5218c4fd87f899018a897b5c452b0f41560b9fc5488e7d1228858`; reviewed 2026-11-29T07:36:00Z.
- **Anatomy:** Vishnu has one face, two legs, and four connected arms; Garuda has one head, two wings, and two legs. Rider and mount remain separate. Vishnu's attributes are held in the intended hands. No extra limbs or fused bodies.
- **Faces:** Faces are legible, proportionate, and not malformed.
- **Hands/feet:** Focus crops show five digits on each of Vishnu's four attribute-holding hands. Each Vishnu foot has five visible toes. Garuda's two feet have coherent bird talons. Devahuti's prayer hands overlap; no malformed digit is visible, though the joined thumbs are not independently separable.
- **Clothing and cast:** Devahuti is modestly clothed; her skin-only cheek patch `(275,370)` median RGB `(190,109,47)`, R−B `143`, but reads orange/copper in the native image and crop. Her face around x200–340, y310–440 is a visible skin-contract failure. Vishnu's bare upper torso is ordinary divine dress in this scene. His tall, heavily tiered crown and dense regalia at roughly x930–1110, y5–170 exceed the D027 Vishnu contract's restrained crown/ornament treatment.
- **Text/signature artifacts:** No readable text, signature, watermark, or logo.
- **Scene/reference fidelity:** The canonical meditation vision is depicted correctly. The disclosed mismatch in photo 004 is present: the reference discusses yoga limbs and does not show this Vishnu/Garuda vision. The candidate follows the Sanskrit-led plan rather than that photo.
- **Character/deity contract:** Vishnu's one face/four arms and deep blue skin are correct; Garuda's anatomy is coherent. Vishnu also has an undisclosed white/red forehead tilak at about `(1030,115–140)`. The only explicit forehead-mark allowance in this review is the small traditional U-shaped mark on young Krishna; this Vishnu mark is not disclosed by this scene or the frozen character contract. Devahuti's orange skin, the oversized/tall tiered crown, and the forehead mark are visible defects.
- **Verdict: needs-fix.**

### Stanza 5 — v003

- **Candidate / binding:** `artifacts/d015/s005/landscape/candidate-v003.png`, 1670×941; SHA-256 `ba418b044289095405e31ae080b3c882079f3883737dfe9cacd66129dea470ff`; reviewed 2026-11-29T07:36:00Z.
- **Anatomy:** Kapila, Devahuti, three singers, and the divine figure are distinct. The singer group is not duplicated or fused.
- **Faces:** Main faces are clear and undistorted. Singers' faces are small but coherent.
- **Hands/feet:** Kapila's open gesture and Krishna's raised and lower open hands each show one thumb and four fingers. Both Krishna feet show five toes. Singer hand digits are too small to resolve at native size; there is no visible wrong digit at that scale.
- **Clothing and cast:** Devahuti patch `(150,430)` median RGB `(142,80,30)`, R−B `112`; sampled skin reads warm brown. The sages' bare upper torsos are ordinary traditional dress; Devahuti's sari is modest. Krishna's tall tiered crown at roughly x1430–1530, y10–145 is visibly beyond the permitted simple/tasteful head ornament; this is a reportable contract issue.
- **Text/signature artifacts:** No readable text, music notation, signature, watermark, or logo.
- **Scene/reference fidelity:** The teaching, singing group, continuous river, and devotional destination fit the stanza. Photo 005's list of nine modes is treated as context and not copied.
- **Character/deity contract:** Krishna's skin is deep blue and the ochre-gold necklaces/armlets are restrained painted ornaments. The tall tiered crown, visible in the full image and enlarged deity crop, is the defect; the rest of the cast and color treatment are coherent.
- **Verdict: needs-fix.**

### Stanza 6 — v004

- **Candidate / binding:** `artifacts/d015/s006/landscape/candidate-v004.png`, 1672×941; SHA-256 `b2ee96cbb4df4db5414fdecde7efcbf933f0fc34f27583927c0793f2e299431c`; reviewed 2026-11-29T07:36:00Z.
- **Anatomy:** Exactly three human figures appear: Kapila, Devahuti, and one householder. All are distinct and connected, with no extra or fused limbs.
- **Faces:** Each face is coherent and readable.
- **Hands/feet:** Kapila's open teaching hand shows one thumb and four fingers. The householder's hand on his head and hand on his knee are attached and show no visible extra digits. His visible foot in the lower-right crop has five toes. Other feet are covered or hidden.
- **Clothing and cast:** Modest garments; the householder's bare torso is ordinary traditional dress. Devahuti patch `(745,315)` median RGB `(183,101,46)`, R−B `137`, reads warm brown. The other visible human skin also reads brown.
- **Text/signature artifacts:** No readable text, signature, watermark, or logo.
- **Scene/reference fidelity:** The quiet hermitage, household goods, burdened householder, restrained dark path, and open devotional route fit stanza 6. The disclosed photo 006 collage is only a partial thematic match; the candidate does not copy it.
- **Character/deity contract:** Kapila's skin is indigo-blue; Devahuti and the householder read warm brown. No contract violation observed. The focused householder-foot crop confirms the localized toe repair: five toes are visible, without a cut-off foot.
- **Verdict: pass.**

### Stanza 7 — v004

- **Candidate / binding:** `artifacts/d015/s007/landscape/candidate-v004.png`, 1671×941; SHA-256 `479d64031726483d271c00197107b6018365bef3a76b24413a8e77e1e4c62bf5`; reviewed 2026-11-29T07:36:00Z.
- **Anatomy:** Kapila and Devahuti are intact; the lotus, newborn, playing child, and young-adult vignette read as successive stages, not duplicate same-age figures. No fused stage or malformed body is visible.
- **Faces:** Main faces are clear. Small vignette faces are naturally simplified at their scale.
- **Hands/feet:** Kapila's open teaching hand shows five digits. Devahuti's visible foot at the lower-left edge is fully inside the frame and has five visible toes. Other vignette digits are too small to resolve at native size, with no visible defect.
- **Clothing and cast:** All figures are modestly clothed. Devahuti patch `(145,385)` median RGB `(197,108,53)`, R−B `144`; it reads warm brown in the enlarged face crop, within the stated allowance. Vignette skin also reads brown.
- **Text/signature artifacts:** No captions, signatures, watermarks, logos, or readable lettering. Small rug ornament is decorative, not text.
- **Scene/reference fidelity:** The lotus-like beginning, wrapped newborn, child at play, and young adult with worldly household distraction make a clear non-graphic sequence. The disclosed photo 006 is a broad life-cycle collage and only partial context; the candidate follows stanza 7.
- **Character/deity contract:** Kapila's blue skin and Devahuti's warm-brown skin fit their contracts. No defect observed.
- **Verdict: pass.**

### Stanza 8 — v003

- **Candidate / binding:** `artifacts/d015/s008/landscape/candidate-v003.png`, 1670×941; SHA-256 `bff34bcda31df56c64f577c6cd6e732aea5d8b71ef8de77f83868db5bf80e6f2`; reviewed 2026-11-29T07:36:00Z.
- **Anatomy:** Kapila, Devahuti, one kneeling worshipper, and the deity are distinct and connected; no fused or duplicate figure is visible.
- **Faces:** Main faces are clear. The kneeling figure and deity are small but coherent.
- **Hands/feet:** Kapila's open gesture has a thumb and four fingers; the deity's raised open hand also shows five digits. The kneeler's joined hands and small feet are too small to resolve fully at native size; nothing visibly wrong at that scale.
- **Clothing and cast:** Devahuti patch `(155,420)` median RGB `(188,102,50)`, R−B `138`, reads warm brown. Devahuti and the male worshipper wear modest traditional garments; bare male upper torso is ordinary dress.
- **Text/signature artifacts:** No text, captions, signature, watermark, or logo.
- **Scene/reference fidelity:** Photo 006's life/death collage is the disclosed broad but non-specific reference. The candidate shows ritual worship and a devotional destination, but the required contrast is not visually present: the full central route field (about x500–1400, y200–830) reads as one continuous route toward the shrine. It lacks a second distinct path that rises to a celestial resting place and visibly curls back to earthly life. That missing outcome is apparent at full size, not just in detail.
- **Character/deity contract:** Kapila and the deity are deep blue; sampled human skin reads warm brown. Krishna's tall tiered crown at approximately x1435–1520, y45–150 is reportable under the crown rule; it is visibly stacked rather than a restrained small head ornament.
- **Verdict: needs-fix.**

### Stanza 9 — v003

- **Candidate / binding:** `artifacts/d015/s009/landscape/candidate-v003.png`, 1671×941; SHA-256 `0b31b8021fb857775d816d14ec3d2636d16ca69078882e70ee0372abf2ffcfdb`; reviewed 2026-11-29T07:36:00Z.
- **Anatomy:** Devahuti, Kapila, and two separate sages are connected and distinct; there are no fused ascetics or duplicate Kapila.
- **Faces:** Main faces are undistorted. Sage faces are small but distinct.
- **Hands/feet:** Kapila's open departing hand shows one thumb and four fingers. Devahuti's joined lap hands show no visible anomaly. Her exposed feet and Kapila's visible feet are fully within frame; the enlarged main-foot views show five toes on each visible foot. Sage digits are too small to resolve at native size.
- **Clothing and cast:** Clothing is modest; sages' bare upper torsos are ordinary traditional dress. Devahuti patch `(355,425)` median RGB `(202,120,54)`, R−B `148`, above the 145 ceiling; her cheek reads orange/copper. A red bindi is visible on Devahuti's forehead at about `(360,340)`, not disclosed by her frozen character contract or this scene plan. Both are genuine defects, visible in the full face around x300–410, y320–450.
- **Text/signature artifacts:** No readable cover text, signature, watermark, or logo appears in the generated mural.
- **Scene/reference fidelity:** Devahuti meditates in the foreground while Kapila and two ascetics depart along the upper-right path, matching the plan. The disclosed mismatch is present in photo 009: it shows the teaching rather than departure/liberation. The candidate follows the stanza.
- **Character/deity contract:** Kapila is deep indigo-blue; Devahuti's measured and visual skin tone and the undisclosed forehead mark fail her contract. No other issue observed.
- **Verdict: needs-fix.**

### Stanza 10 — v003

- **Candidate / binding:** `artifacts/d015/s010/landscape/candidate-v003.png`, 1672×941; SHA-256 `88b793d4b0776d18e3389357100c4107669732d352fa64e5611a54457145af01`; reviewed 2026-11-29T07:36:00Z.
- **Anatomy:** Bhattathiri and the two-armed Guruvayurappan are coherent, separate figures. Limbs are attached; no duplicate or malformed anatomy.
- **Faces:** Faces are clear and proportionate. The vertical pale streak called out for revision is absent. However, a separate pale-gold fleck remains immediately below the bottom of Krishna's U-shaped namam, about x1137–1152, y118–130; it is visible in the enlarged forehead crop and is outside the permitted U mark.
- **Hands/feet:** Krishna's raised and lower open hands each show one thumb and four fingers. Both Krishna feet show five toes. Bhattathiri's joined hands are a normal prayer pose, and his one visible bare foot has five toes. Nothing is cropped.
- **Clothing and cast:** Bhattathiri's cream dhoti, sacred thread, age lines, and ash markings are present; his bare upper torso is ordinary traditional dress. His skin patch `(390,500)` median RGB `(156,72,24)`, R−B `132`, reads warm brown. Krishna's deep blue skin and yellow dhoti/red-orange shawl fit the plan.
- **Text/signature artifacts:** No readable text, signature, watermark, or logo.
- **Scene/reference fidelity:** The temple prayer scene shows Bhattathiri before Guruvayurappan with lamp and flowers. The disclosed mismatch in photo 010 is present: it is a Kapila portrait and was excluded from the ordered references; the candidate follows the canonical prayer stanza and contains no Kapila.
- **Character/deity contract:** The Krishna forehead fleck is an undisclosed mark. His crown at approximately x1080–1210, y0–135 is a tall, tiered crown rather than the contract's tasteful restrained head ornament; this is also reportable under the explicit crown rule. The face mark and tall crown are visible in the full composition and close crop.
- **Verdict: needs-fix.**

## Results and recommendation

Verdicts are bound only to the exact candidate checksums above and the exact frozen plan/contract hashes above. Eight images need-fix (stanzas 1–5 and 8–10); two pass (stanzas 6 and 7). No image is uncertain. Main confirmed issues are orange/copper or over-limit human skin in stanzas 1–4 and 9; undisclosed forehead marks and/or unrestrained tall tiered crowns in stanzas 4, 5, 8–10; and the missing second ritual-outcome path in stanza 8. The targeted foot repairs in stanzas 4, 5, and 6 are present: all reviewed main-figure feet in those regions show five toes. The pale vertical streak in stanza 10 is absent, but a separate small fleck remains below the U mark.

No unresolved captain choice was discovered by this review. The pending captain art approval remains the standing state and is not a decision raised here. Empty captain-call inventory attested separately through the required completion command. All candidates remain unapproved.
