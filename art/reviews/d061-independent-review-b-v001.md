# D061 independent landscape review

## Scope and method

I independently inspected the two selected full-resolution candidates and their mapped reference photos, against the byte-frozen final plan, series rules, amendment, and listed character contracts. This is an exact-checksum review only. Both images remain unapproved; this review does not approve art.

The supplied expected list was checked with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d061-review-b/expected.sha256'
```

Both listed candidate entries returned `OK`. I also ran `identify` on each candidate; each is a native 1672×941 PNG. I opened each full image and its mapped photo at full view, then created and inspected enlargement crops under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/.review-scratch/d061-review-b/`. Crop outputs were `s001-upper.png`, `s001-feet.png`, `s006-women.png`, `s006-krishna.png`, `s006-husbands.png`, `s006-hands.png`, and `s006-feet.png`; no input was modified.

Reference mapping: the final plan maps stanza 1 to `intake/D061/001.jpg` and discloses that its photo adds Balarama and cattle (plan `d061.json:86-96`); stanza 6 maps to `intake/D061/006.jpg`, whose caption aligns (plan `d061.json:357-367`). The source map independently lists those primary images and their hashes (`reference-map.json:12-20, 67-75`). The chapter source records stanza 1 and 6 content and caption anchors (`d061.json:16-25, 101-109`); the preserved intake captions identify #1 and #6 (`photo-captions.txt:1-6, 36-40`). The stanza 1 photo's extra Balarama and cattle are a disclosed deviation, not required by the canonical plan; the candidate omits both. Photo 006 is a broad scene reference; the plan says the number of photo dishes is not canonical.

The requested `content/sources/d061/photo-captions.txt` file is absent in the inspected source checkout. The corresponding preserved file is `intake/D061/photo-captions.txt` and is hashed below. Both intake and OneDrive copies of photos 001/006 and the caption file were present and byte-identical by SHA-256.

## Frozen contract SHA-256 values

All eight actual hashes below match the expected values in the task brief. The plan hash binds both verdicts to its exact bytes.

| Contract file | Actual SHA-256 |
|---|---|
| `data/d061-production/review-contract-a/art/plans/d061.json` | `164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948` |
| `data/d061-production/review-contract-a/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `data/d061-production/review-contract-a/art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `data/d061-production/review-contract-a/art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `data/d061-production/review-contract-a/art/bible/characters/d057-vraja-boys/character.json` | `88a827c1f5cd95b8fe2435edf1e5c458d27f30e96b18dbe681c086ee6b40b07d` |
| `data/d061-production/review-contract-a/art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `data/d061-production/review-contract-a/art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `data/d061-production/review-contract-a/art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |

Other source hashes checked:

- `content/sources/d061/reference-map.json`: `02bf4967fc469af5409987b3f2da10317cd73381a851baa6a260f5c8d9f942bd`
- Requested `content/sources/d061/photo-captions.txt`: absent, so no hash exists at that path.
- Present `intake/D061/photo-captions.txt`: `0ed82c212a77ecedba58340efddf8c5eb77b01358c84875f3dc09614934c04ae`
- `intake/D061/001.jpg`: `4f17bd48eb3bb37a766ecde4771bb48f72d5b0038ed3e393b990b36905902572`
- `intake/D061/006.jpg`: `b00c784be4bbea4a05b164b41f7d96f0ea25c9dba8321d1cdb0c10695e37dbbe`

## Candidate: stanza 1, landscape v003

- Candidate: `artifacts/d061/s001/landscape/candidate-v003.png`
- SHA-256: `fe389ef85773b97e1f950629836d2db21867d99f8c6aee5d7d533e16009bb565`
- Review time: **2026-12-03 02:04:33 UTC**
- Mapped reference: `intake/D061/001.jpg` (same hash as the OneDrive copy)
- Exact plan binding: `d061.json` SHA-256 `164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948`; stanza 1 scene/skin/character rules at `d061.json:68-96`.

**Anatomy:** Three distinct boys and one Krishna have connected limbs and ordinary proportions. I see no fused, detached, extra, or duplicated people or limbs. The walking poses read clearly.

**Faces:** Faces are distinct and intact at native size; no visible malformed face. Krishna has one youthful face. The forehead mark reads as a small U-shaped namam permitted by the bound `character-v002.json`; the low band and single upright peacock feather match the contract.

**Hands and feet:** I counted five digits on the clearly open gesture hands of the third boy and Krishna, and five on the relaxed hanging hands visible in the crop; the strap-gripping hands are closed. All eight visible feet (four figures, two each) show five separated toe marks. No visible digit defect.

**Clothing and cast:** The boys' wraps/dhotis and Krishna's yellow dhoti and muted red-orange shawl are modest and consistent with the plan. The boys' bare upper torsos are ordinary traditional dress. Cast and action fit the stanza.

**Text/signature artifacts:** No readable text, signature, logo, watermark, or border artifact is visible, including in corners and ground/foliage detail.

**Scene and reference fidelity:** Forest path, woodland, and open pasture are present. The mapped photo depicts Krishna, Balarama, cattle, and cowherds; the plan explicitly says Balarama and cattle are contextual caption/photo additions. This candidate correctly omits them while retaining the forest journey. Its matte mural treatment fits the series.

**Character/deity contract:** Krishna is deep matte blue, has one face, two arms, and two legs, and wears the contracted low gold band, single peacock feather, yellow dhoti, and shawl. Boys are distinct and child-proportioned. However, human skin visibly reads orange/copper rather than warm brown, corroborated by skin-only 12×12 px median samples in the original 1672×941 image (coordinates measured from upper-left): boy 1 arm/torso at `(110,375)` = RGB `(200,111,40)`, R−B **160**; boy 3 torso at `(570,365)` = RGB `(190,106,41)`, R−B **149**. Both exceed the plan's ~145 defect boundary and the amendment's ~140 approximate accepted ceiling. Boy 2 torso `(395,350)` measures R−B **113**. The two failing patches correspond to conspicuously orange-brown exposed skin in the full view.

**Verdict: NEEDS-FIX.** Repaint the human skin so the figures visibly read warm brown and skin-only patch medians stay within the bound tolerance. The exact cited defect regions are the skin patches `(110,375)-(121,386)` and `(570,365)-(581,376)`; their orange cast is also noticeable across the figures at full view.

## Candidate: stanza 6, landscape v004

- Candidate: `artifacts/d061/s006/landscape/candidate-v004.png`
- SHA-256: `bcfb2356204a2b6017ec0b0c314cdaa58bddfdd03a5416ba690930dc9577ac4c`
- Review time: **2026-12-03 02:04:33 UTC**
- Mapped reference: `intake/D061/006.jpg` (same hash as the OneDrive copy)
- Exact plan binding: `d061.json` SHA-256 `164573d77c2c2f7d0bd9d658cce8e92261cd6d185d734b390418de3a2e09c948`; stanza 6 scene/skin/character rules at `d061.json:332-367`.

**Anatomy:** Five distinct wives and two distinct household men are visible. Limbs connect naturally; no fused or duplicated people, extra limbs, or malformed faces are apparent. Cows in the background have coherent visible anatomy.

**Faces:** Women's and men's faces are distinct and intact in the enlarged group crop. Krishna has one youthful face. His forehead mark appears small and traditionally U-shaped, which the bound character v002 permits.

**Hands and feet:** Krishna's two visible hands each show five digits. The men's visible gesturing/reaching hands each show five. Each wife's visible bowl-supporting/gripping hands has a normal five-digit silhouette where resolved; some thumbs/fingertips are partly occluded by the covered dishes, with no visibly wrong digit. Krishna's two fully visible feet each show five toes; the men's visible feet show five toes each. Several women's feet and some toes are small or partly hidden by hems at native size, so those details are not resolvable; no visible toe defect. This is an observation under the miniature/scale rule, not a reason for uncertainty.

**Clothing and cast:** The wives wear fully modest village saris with restrained jewelry; dishes are covered. The two men wear ordinary dhotis and upper cloths. Their bare upper torsos are traditional dress. The men remain by the household edge and reach toward the women without force; the women move with covered dishes. No sexualized framing or exposed skin beyond ordinary dress.

**Text/signature artifacts:** No readable text, signature, logo, watermark, or border artifact is visible, including in the ground, foliage, and corners.

**Scene and reference fidelity:** The candidate shows the mapped photo's broad women-with-offerings-to-Krishna context and follows the canonical stanza/plan with women hurrying, food, and men at the household edge. The plan notes that the photo's number of dishes is not canonical; the candidate's covered dishes do not conflict. The forest-path setting and calm devotional mural treatment fit.

**Character/deity contract:** Krishna's deep matte indigo-blue skin, youthful proportions, two arms, two legs, yellow dhoti, muted red-orange shawl, single low band, and one upright feather fit. His forehead mark is the allowed small U-shaped namam. The women's and men's exposed skin reads orange/copper rather than warm brown in the full image. Skin-only median samples from the original image (coordinates from upper-left): wife 1 forearm at `(370,435)` = RGB `(207,120,48)`, R−B **159** (8×8 px patch); wife 5 forearm at `(950,465)` = RGB `(213,125,55)`, R−B **158** (12×12 px patch). These exceed the plan's ~145 defect boundary and the amendment's ~140 approximate accepted ceiling. Husband samples `(90,390)` and `(180,400)` measure R−B **143** and **136.5** respectively; the wives' two measured patches are the decisive defects, and the broad visible skin hue also reads copper-orange.

**Verdict: NEEDS-FIX.** Repaint the human skin so it visibly reads warm brown within the bound tolerance. Exact defect patches are wife 1's forearm `(370,435)-(377,442)` and wife 5's forearm `(950,465)-(961,476)`; both the numeric samples and the obvious orange/copper cast are visible on enlargement and in the full composition.

## Recommendation and captain-call inventory

Revise both candidates for the specific skin-color defect above, then obtain a fresh exact-checksum independent review of each revised image. No captain choice is raised by this review; both images remain unapproved and the standing pending captain art approval remains pending. After inventorying the report, my captain-call inventory is empty.

## Evidence commands and output

Commands used included the expected-list `sha256sum -c` above; direct `sha256sum` of the eight frozen contracts, source map, intake captions, both reference photos, and both candidate files; `identify` on both candidate PNGs; `convert ... -crop ... -resize ... <absolute scratch path>` for the listed detail crops; and line-numbered reads of the final plan, source map, chapter content, and preserved caption text. The expected-list output was `OK` for both selected candidates. All eight contract hashes matched the task's expected values. The candidate hashes reported above were rechecked after inspection and remain the exact reviewed bytes.
