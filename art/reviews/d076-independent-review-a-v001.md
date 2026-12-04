# Independent visual review — Dasakam 76, landscape candidates

## Scope and method

I independently reviewed the four selected landscape files against the frozen scene plan, the listed character and series contracts, the mapped intake photos, and the stanza source descriptions. This is a visual review only. It does not approve artwork or change any approval manifest; all four files remain unapproved.

The frozen plan bytes read for all scene comparisons have SHA-256 `bf5c51e212cb1acdec29d37a06b416ea8896bf75ad0d16ef72bf5bc518797617`. Each image finding below is bound to that plan hash and to the candidate's verified SHA-256. I opened every full candidate at native resolution, then enlarged my own face, torso, hands, feet and crowded-scene crops under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/13/narayaneeyam/.review-scratch/`. I also inspected the mapped numbered photo for each stanza. Stanza 3's chariot team received a separate enlarged anatomy view.

The supplied candidate checksum list was checked exactly as instructed:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d076-review-a/expected.sha256
candidate-v003.png: OK
candidate-v002.png: OK
candidate-v007.png: OK
candidate-v002.png: OK
```

`identify` reported the candidates as 1671×941, 1671×941, 1672×941, and 1672×941 pixels respectively, all sRGB. The corresponding source-photo hashes for local intake photos 001–004 equal the hashes of the same four OneDrive photos byte for byte.

## Frozen contracts actually read

All nine actual hashes below match the expected values in the brief. The frozen plan hash is repeated here because it binds every image review.

| File | SHA-256 |
|---|---|
| `art/plans/d076.json` | `bf5c51e212cb1acdec29d37a06b416ea8896bf75ad0d16ef72bf5bc518797617` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama/character.json` | `8a02d67fd36a52f70d1a1a37cc6c91e65bfd87aa32105fa424d641bd6024d6c9` |
| `art/bible/characters/d067-radha/character.json` | `b3a0003ed8c1c1977b393ef7c7abe5f010acff254f9395a889231935570f35d6` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Source evidence hashes:

- `content/sources/d076/reference-map.json`: `c7ead10f81865d3819797f977152d1b8107248a1c49799f47cf8710821c29814`.
- The requested `content/sources/d076/photo-captions.txt` does not exist at that path, so no hash is available for it. The mapped caption file named by both the plan and reference map, `intake/D076/photo-captions.txt`, exists and hashes to `aba593ee6d489536eb5261bcd7ce73bac82f9c4ba64a02c1aef2c28786eda7f6`.

Useful file/line anchors for the review are `art/plans/d076.json:183–380` (stanzas 1–4), `content/sources/d076/reference-map.json:12–79` (photos 001–004 and their mapping assessments), and `content/daskams/d076.json` stanza entries 1–4. Skin targets and the photo-mismatch summary are in `art/plans/d076.json:22–24`; Krishna's life-stage and forehead rules are in `art/bible/characters/krishna-vrindavan-youth/character-v002.json:6–16,54–65`; the warm-brown amendment is in `art/bible/series-amendment-v001.json:8–14`; the gopika face, clothing and continuity rules are in `art/bible/characters/gopikas/character.json:17–27`; and Uddhava's depiction is in `art/bible/characters/uddhava/character.json:9–21`.

## Candidate findings

### Stanza 1 — v003

- **Candidate and binding:** `artifacts/d076/s001/landscape/candidate-v003.png`; SHA-256 `32ce4449f236524111293842fdaf23b92e4e93e25e012b29a7fb7196ff3b17ef`; 1671×941. Inspection finished **2026-12-04T11:19:54Z**.
- **Anatomy:** Krishna, Balarama, and the revived young man have connected limbs and distinct bodies. No extra, fused, detached, or duplicated person is visible. Krishna's conch is held by his two attached arms.
- **Faces:** The three faces are distinct and facial proportions read cleanly. **Needs-fix:** a pale slanted stroke is visible on Krishna's forehead at approximately x=904–925, y=128–148 in the native image. It is neither a bare forehead nor a small U-shaped namam. **Needs-fix:** the revived young man has three bright horizontal forehead strokes at approximately x=247–296, y=257–282. The stanza plan and character contracts do not disclose either mark; both are visible in the enlarged face crops.
- **Hands and feet:** The relaxed hand at Balarama's side shows five digits; his staff-gripping hand and Krishna's conch-gripping hands are closed/partly occluded, with no visible malformed digits. The revived man's hands are together. All six exposed feet show five toes each in the enlarged crop. No digit anomaly is visible.
- **Clothing and cast:** Krishna wears the expected yellow dhoti, muted red-orange shawl, curly dark hair, low gold band and single upright feather. His painted ochre-gold jewelry remains in the allowed necklace/armlet/bangle range. The other two figures wear ordinary traditional dress; the bare male torsos are ordinary dress, not sexualized framing.
- **Text/signature artifacts:** No readable text, caption, signature, logo, watermark, or accidental mark is visible in the image, ground, or corners.
- **Scene and reference fidelity:** The scene includes Krishna sounding Panchajanya, Balarama walking beside him, and the revived young man safely walking with them toward Mathura. Photo 001 shows the study with Sandipani and omits the return and rescued son; this is the disclosed partial contextual reference, and the candidate follows the canonical planned return scene.
- **Character/deity contract:** Krishna's deep matte blue skin and two-arm, one-face form fit the bound Krishna contract. Skin-only 24×24 patch at (500,285) on Balarama: median RGB (165,95,45), R−B **120**. Skin-only 18×18 patch at (250,300) on the revived man's cheek: median RGB (166,97,44), R−B **122**. Both read as warm brown, not orange. Balarama's frozen character file describes a provisional toddler depiction specifically for the D044 naming scenes (`balarama/character.json:15–23`); that life-stage note is not applicable to this D076 return-after-studies scene.
- **Verdict: needs-fix.** Remove the undisclosed Krishna forehead stroke and the revived man's three forehead strokes. Artwork remains unapproved.

### Stanza 2 — v002

- **Candidate and binding:** `artifacts/d076/s002/landscape/candidate-v002.png`; SHA-256 `dafe8d2c5c226ef37fea20246ed6bf54a8079ad2afc453a8505be29c68031764`; 1671×941. Inspection finished **2026-12-04T11:20:00Z**.
- **Anatomy:** Krishna sits with two attached arms and legs; Uddhava kneels opposite with two connected arms and legs. No fused or duplicate person, detached limb, or proportion defect is visible.
- **Faces:** Both faces are distinct and normally formed. Krishna's forehead mark is a small traditional U-shaped namam and is allowed by the frozen contract. Uddhava has no undisclosed face or forehead mark.
- **Hands and feet:** Krishna's open outstretched hand shows five digits and his relaxed hand on his knee shows five. Uddhava's two relaxed hands each show five digits. Krishna's one visible foot shows five toes; Uddhava's one visible foot shows five toes; his other foot is covered/occluded. No visible count or attachment error.
- **Clothing and cast:** Krishna wears the required yellow dhoti and muted red-orange shawl. The painted ochre-gold necklace, armlets, and bangles are restrained mural ornaments within the stated allowance. Uddhava wears simple cream and muted maroon clothing; the bare upper torso is ordinary traditional dress. Both figures are modestly presented.
- **Text/signature artifacts:** No text, caption, signature, logo, watermark, or stray artifact is visible, including on the floor and corners.
- **Scene and reference fidelity:** The image shows Krishna compassionately entrusting Uddhava with the message through a calm palm gesture and Uddhava's attentive posture. Photo 002 is a courtly Krishna-and-male-companion conversation and lacks the gopikas; that is the disclosed contextual limitation, and the candidate follows the canonical planned scene.
- **Character/deity contract:** Krishna's matte deep indigo-blue appearance, clothing, single face, two arms, low band/feather, and allowed namam fit the contract. Skin-only 24×24 patch at (1190,440) on Uddhava's chest: median RGB (173,96,45), R−B **128**; it visibly reads warm brown.
- **Verdict: pass.** This is a visual-review pass for this exact checksum only, not artwork approval.

### Stanza 3 — v007

- **Candidate and binding:** `artifacts/d076/s003/landscape/candidate-v007.png`; SHA-256 `f1c057b9a42c8da441d59dc8ef7fbfd5edbefea09922cea6a22940b1cd732880`; 1672×941. Inspection finished **2026-12-04T11:20:03Z**.
- **Plan binding note:** The frozen plan's stanza 3 landscape slot still names `candidate-v004.png` and SHA-256 `0f852ce1c4affdcd2b76b76811efcd24b47a5c5e2df66071a870960991244963` (`art/plans/d076.json:317–320`). This review is bound to the frozen plan bytes listed above and to the requested v007 checksum, but v007 is not the version/path recorded in that slot. Reconcile the selection metadata before treating v007 as the plan's selected candidate.
- **Anatomy:** Four gopikas and Uddhava have distinct, connected bodies and normal two-arm/two-leg silhouettes. In the enlarged chariot crop, the two horned white bovines each have a coherent head, body and four legs; no malformed or fused creature is visible. The chariot is naturally cropped at the right mural edge.
- **Faces:** The five human faces are distinct and cleanly formed. No duplicated person or undisclosed forehead mark is visible.
- **Hands and feet:** The two open gestures from the blue-sari gopika and Uddhava each show five digits. The other visible hands are occupied in carrying a pot, clasped, or relaxed, with no visible malformed digit. Uddhava's two feet each show five toes. Some gopika feet and their toes are too small to resolve at native size; no visible error at that scale.
- **Clothing and cast:** Gopikas wear modest village saris and restrained jewelry. Uddhava's cream dhoti and muted maroon shoulder cloth fit his contract; his bare upper torso is ordinary traditional dress. No sexualized framing.
- **Text/signature artifacts:** No readable writing, caption, signature, logo, watermark, or accidental mark is visible on the ground, water, chariot, or corners.
- **Scene and reference fidelity:** The candidate shows a jeweled chariot, Uddhava, and gopikas gathering after household work, as the stanza plan requires. Photo 003 is a chariot welcome scene but does not clearly identify Uddhava; that disclosed limitation is present. The candidate uses horned bovines where photo 003 shows white horses; the plan does not specify draft-animal species, and the candidate's animals have no visible anatomy defect.
- **Character/deity contract:** Skin-only 24×24 patch at (1270,330) on Uddhava's upper arm: median RGB (205,122,44), R−B **161**. This exceeds the plan/amendment limit and visibly reads orange/copper rather than warm brown. A skin-only 18×18 patch at (550,260) on a gopika's cheek is median RGB (185,100,45), R−B **140**, at the approximate accepted ceiling and still reads warm brown.
- **Verdict: needs-fix.** Repaint Uddhava's orange/copper skin to warm brown. Align the selected v007 path/checksum with the plan before treating it as the selected version. Artwork remains unapproved.

### Stanza 4 — v002

- **Candidate and binding:** `artifacts/d076/s004/landscape/candidate-v002.png`; SHA-256 `fb240f16331fd98a7ea21200d3a784deda17fcfd211e65693225c7d3a6619a1c`; 1672×941. Inspection finished **2026-12-04T11:20:13Z**.
- **Anatomy:** Uddhava and four gopikas have attached limbs and distinct bodies. No extra, fused, duplicated, or malformed person is visible.
- **Faces:** The tearful expressions are clear and the tears are disclosed by the scene plan. **Needs-fix:** all four gopika faces show a small red forehead dot/bindi (approximately at x=274,y=119; x=508,y=137; x=376,y=328; and x=663,y=382). The plan and gopika contract do not disclose these marks; they are visible in the native image and enlarged face crop.
- **Hands and feet:** Uddhava's open extended palm shows five digits; his hand over his chest is not open and shows no malformed digit. The kneeling green-sari gopika's two open hands each show five digits. The other women hold a hand near the face or have hands together. Uddhava's two visible feet and the kneeling gopika's visible foot each show five toes. No digit anomaly is visible.
- **Clothing and cast:** The gopikas are adult, modestly dressed in village saris with restrained jewelry. Uddhava's cream and muted maroon clothes subtly echo Krishna's colors as planned. His bare upper torso is ordinary traditional dress, not a defect.
- **Text/signature artifacts:** No text, signature, logo, watermark, or accidental mark is visible in the plants, ground, water, or corners.
- **Scene and reference fidelity:** The gopikas face Uddhava, whose clothing subtly echoes Krishna's; their tearful expressions communicate the choked speech in the plan. Photo 004 physically depicts blue Krishna among women and a separate Radha-like figure, not Uddhava dressed like Krishna. This disclosed scene mismatch is present in the source photo; the candidate follows the Sanskrit-led scene plan rather than reproducing that mismatch.
- **Character/deity contract:** Skin-only 24×24 patch at (1240,330) on Uddhava's chest: median RGB (141,49,40), R−B **101**; skin-only 18×18 cheek patch at (225,165) on a gopika: median RGB (172,98,44), R−B **128**. Both read as warm brown. Krishna is not physically present, consistent with the plan.
- **Verdict: needs-fix.** Remove the four undisclosed forehead dots. Artwork remains unapproved.

## Recommendation and captain-call inventory

Repair the forehead marks in stanza 1, correct Uddhava's skin tone in stanza 3 and align its selected version metadata, and remove the gopika forehead dots in stanza 4. Stanza 2 passes this visual review for its exact checksum. Re-review every revised file against its new exact checksum and the final plan before any approval action. Do not update `art/approved/` based on this report.

My captain-call inventory for this review is empty. The standing pending captain art approval is unchanged and is not a decision raised by this review.

## Evidence commands and key output

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d076-review-a/expected.sha256'` — all four candidate lines returned `OK`.
- `sha256sum` over the nine frozen contract paths — each returned the exact SHA-256 listed above.
- `sha256sum` over `content/sources/d076/reference-map.json` and the available intake caption file — returned the source hashes listed above; the requested `content/sources/d076/photo-captions.txt` path returned “No such file or directory.”
- `identify -format '%f %wx%h %[colorspace]\n'` over the four candidates — confirmed the pixel dimensions and sRGB mode listed above.
- `magick <candidate> -crop ... +repage -resize ... <absolute path under .review-scratch/>` — made read-only face, figure, torso, hands, feet, and chariot-detail views. No input image was modified.
- A Python standard-library median calculation over skin-only RGB pixel patches from the candidate files produced the RGB medians and R−B values reported under each stanza.
- `date -u '+%Y-%m-%dT%H:%M:%SZ'` was run separately at the completion of each image inspection; all four image-specific timestamps above are distinct.
