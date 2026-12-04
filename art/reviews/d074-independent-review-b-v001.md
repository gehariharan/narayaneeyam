# D074 independent landscape candidate review

## Scope and method

I independently inspected the five exact candidate files below at full native resolution and in focused enlarged crops. Scratch crops were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/2/narayaneeyam/.review-scratch/d074-review-b/`; inputs were not edited. Each candidate's finish time below is the UTC time read with `date -u` immediately after finishing that image's full and detail inspection.

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d074-review-b/expected.sha256'`; all five candidate lines reported `OK`. I separately hashed each frozen contract file and the chapter reference map. Human skin patch measurements are the median of per-pixel (R−B) values from the stated native-image rectangle, obtained by `magick <candidate> -crop WxH+X+Y +repage -depth 8 txt:-` and a small Python calculation over those pixels. The contract distinguishes numeric values from appearance: warm brown is required, values up to about 140–145 pass only when the skin still reads warm brown, and orange/copper fails regardless of number (plan lines 24–25; series amendment lines 8–13).

### Frozen contract SHA-256 values

All values below match the expected hashes supplied for this review.

| Contract file | SHA-256 |
|---|---|
| `art/plans/d074.json` (frozen final plan) | `db5b9ba5a57340c81a6e8d5c280d111916e061c14fd0308166eda86f582f408c` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/d057-shridama/character.json` | `8c4d72f474416f0f440d4c6b40384ba59430bc77ee535f486d063a7d40093963` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/kubja-mathura-woman/character-v001.json` | `21eb1960f2c303a10682b1f104d6423121ced800c6d36edde5670ee56e50f727` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` (legacy/plain-forehead copy) | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The applicable young-Krishna binding is the v002 character file and the series amendment listed above; the older plain-forehead file was hash-checked as requested but does not override those bindings (plan stanza bindings around lines 422–474; v002 lines 8–15 and 47–50).

### Reference provenance

`content/sources/d074/reference-map.json` SHA-256: `6000502ab70b3f2316a0a7f96c8faae40b4fa01df4ee5a4620badd8fd75a40b4`.

`content/sources/d074/photo-captions.txt` was absent at the specified path (`sha256sum` returned “No such file or directory”), so it has no hash to report. The OneDrive D074 intake directory was also absent; the worktree's numbered photos were present and inspected. Actual numbered-photo hashes matched the `reference-map.json` entries:

| Stanza | Photo | SHA-256 |
|---|---|---|
| 6 | `intake/D074/006.jpg` | `2417ffeb7e066c613ea900320513a983df674db856f9ec000350155f33b31433` |
| 7 | `intake/D074/007.jpg` | `5eaaeb4d516d4f33a53bd5cb921bdcece73b11adf4aad81f1efc5be0acc0de2e` |
| 8 | `intake/D074/008.jpg` | `a725927a79b2c18412f16e8e4417bd85ea368d70b3df36192ee4fcd8c9ef0a7f` |
| 9 | `intake/D074/009.jpg` | `6dac8579526bf41e6c0d769193a2b251f94fcdaf0a1d895f11ceba853b4e9250` |
| 10 | `intake/D074/010.jpg` | `2153ea37d6d6eea34f1dcf7af7098dd6932c708803a28576162648dda1aea545` |

Mapping and factual discrepancy notes are in `reference-map.json` lines 67–118 and plan stanza records at lines 422–681. The #7 photo depicts Krishna dancing with gopis and does not match the stanza; the #8 photo is a reclining Krishna scene rather than the bow hall; the #10 photo shows Krishna reclining with a woman, unlike the stanza's garden return with Shridama. Those disclosed mismatches are present. The candidates follow the canonical plan in each case; no mismatch itself is charged as a defect. The #6 photo shows a formal city welcome and large crowd, broadly supporting the public welcome. The #9 photo depicts bow-breaking, broadly matching the scene.

## Candidate findings

### Stanza 6 — `candidate-v004.png`

- **Candidate:** `artifacts/d074/s006/landscape/candidate-v004.png` (1671×941)
- **Verified SHA-256:** `e4c7e403e68fd5b10c222077ffce196f1ce20321c577e86198ea4450b47a7c6f`
- **Inspection finished:** `2026-12-04T00:15:43Z`
- **Anatomy:** Krishna is one youthful two-armed figure with connected limbs. The visible open hands each show one thumb and four fingers; both feet show five toes. The folded hands of the small Bhattathiri foreground figure are connected. Some distant citizens are too small for digit detail; nothing visible at that scale is malformed.
- **Faces:** Krishna, the foreground poet and nearby citizens have readable, distinct faces; Bhattathiri has the required older, clean-shaven appearance and ash marks. No duplicated person or malformed face is visible.
- **Hands/feet:** Krishna's two open hands and two feet were inspected enlarged; five digits per hand and five toes per foot are visible. No malformed extremity is visible on the foreground poet.
- **Clothing and cast:** Ordinary traditional dress, including male bare upper torsos, is modest. Bhattathiri's cream dhoti, sacred marks and restrained beads match his contract. One Krishna, distinct townspeople, offerings and a separate poet vignette are present.
- **Text/signature artifacts:** No readable text, captions, signature, logo or watermark in the sky, architecture, ground or corners.
- **Scene and reference fidelity:** Flowers and betel leaves are offered with joined palms on a Mathura road; the reference's city gathering is contextually aligned. The image retains the poet's regret as a separate foreground witness rather than miscasting him into Krishna's historical crowd.
- **Character/deity contract:** Krishna's deep matte indigo-blue skin, yellow dhoti, muted red-orange shawl, low band and single upright feather are consistent; the small U-shaped forehead mark is allowed by v002. Skin-only median R−B: citizen torso patch at `(100,300,30,30)` = **130**; Bhattathiri torso patch at `(1400,620,30,30)` = **142**. Both read warm brown, and the latter is within the captain's allowed range when appearance remains brown. No disallowed ornament is visible.
- **Verdict: pass.**

### Stanza 7 — `candidate-v005.png`

- **Candidate:** `artifacts/d074/s007/landscape/candidate-v005.png` (1670×941)
- **Verified SHA-256:** `87e12668554a3e79075f7167b616f99d91540e0d2b20004d06cc38483ee69e76`
- **Inspection finished:** `2026-12-04T00:15:46Z`
- **Anatomy:** Krishna has one connected, two-armed body. Both visible hanging hands show five digits and both feet show five toes. Kubja and Devaki have ordinary connected anatomy. Distant figures are too small for digit resolution and show no visible error.
- **Faces:** Krishna, Kubja and Devaki have distinct, legible faces. Devaki's small bindi is contract-consistent. No duplicated figure or malformed face is visible.
- **Hands/feet:** Krishna's two hands and feet were enlarged and counted at five digits each. Kubja and Devaki's hands are joined in prayer, with no visible malformed digits.
- **Clothing and cast:** Kubja is modestly clothed; Devaki wears the covered muted-maroon sari and blouse specified by her contract. No breast or fluid is exposed. There is no dancing, gopi group or duplicate Krishna.
- **Text/signature artifacts:** No readable text, signature, logo or watermark in architecture, ground, vegetation or corners.
- **Scene and reference fidelity:** Candidate shows Kubja watching Krishna proceed through the fort gate, with Devaki recognizing his arrival in the prison chamber. The mapped #7 reference instead depicts Krishna dancing with gopis; that disclosed mismatch is present in the source photo, and the candidate correctly follows stanza 7.
- **Character/deity contract:** Krishna's blue skin, youth, yellow dhoti, red-orange shawl and low band/feather are consistent; his small U-shaped namam is allowed. Warm-brown skin-only median R−B: Kubja cheek `(270,330,20,20)` = **150**; Devaki cheek `(1525,330,20,20)` = **149**. Both patches visibly read orange/copper and exceed the bound plan's about-145 upper limit.
- **Verdict: needs-fix.** At native coordinates, Kubja's cheek at approximately `(270,330)` and Devaki's cheek at approximately `(1525,330)` visibly read orange/copper; measured medians are 150 and 149. A viewer can see the overly orange skin on both prominent faces. Revise human skin toward warm brown.

### Stanza 8 — `candidate-v003.png`

- **Candidate:** `artifacts/d074/s008/landscape/candidate-v003.png` (1672×941)
- **Verified SHA-256:** `fc2ea99014f7d0bc0a548665aa03538941ed6dec764c19a5919acace69a75dff`
- **Inspection finished:** `2026-12-04T00:15:49Z`
- **Anatomy:** One Krishna has two connected arms and two legs; one hand grips the bow and one grips the string at separate points. The grips are distinct, with no extra arm or duplicate body. Guards are separate people with ordinary limbs. The visible Krishna foot shows five toes; the other foot is partly obscured by the pose and shows no visible error.
- **Faces:** Krishna's face is coherent and youthful. Guard faces are distinct enough at their size, with no malformed or duplicated person visible.
- **Hands/feet:** Krishna's gripping hands are not open palms; the visible finger shapes are attached and do not show an extra digit. Five toes resolve on the visible foot. No visible hand or foot defect.
- **Clothing and cast:** Krishna's traditional dhoti and shawl are modest; guards are clothed in ordinary period garments. The bow is flower-adorned and oversized but plausible for the scene; no exposed skin beyond ordinary male dress.
- **Text/signature artifacts:** No text, caption, signature, logo, watermark or sound lettering in the hall, floor or corners.
- **Scene and reference fidelity:** Candidate depicts the canonical bow-hall action, with the flowered bow being strung and breaking while guards stand aside. The mapped #8 reference is a reclining Krishna composition; that disclosed discrepancy is present and not copied.
- **Character/deity contract:** Krishna's matte indigo-blue skin, yellow dhoti, red-orange shawl and low band with one feather comply; the small U-shaped forehead mark is allowed. Guard skin-only median R−B at `(85,420,30,30)` = **120**, visibly warm brown and within range. No disallowed crown or forehead mark is visible.
- **Verdict: pass.**

### Stanza 9 — `candidate-v004.png`

- **Candidate:** `artifacts/d074/s009/landscape/candidate-v004.png` (1672×941)
- **Verified SHA-256:** `ce898e90d19c503c7502f89ea18389508d497c664a4d239dec697478c57df3c5`
- **Inspection finished:** `2026-12-04T00:15:52Z`
- **Anatomy:** Krishna is one connected two-armed figure. His two open hands each show a thumb and four fingers; both feet show five toes. Kamsa and the recoiling guards have ordinary connected limbs. Each clearly visible open palm on the foreground guards resolves to five digits; no fused or duplicate guard is visible.
- **Faces:** Krishna, Kamsa and guards have distinct coherent faces. Kamsa's fearful expression reads clearly and is not monstrous.
- **Hands/feet:** Krishna's open hands and feet were enlarged and counted at five digits each. The guards' visible open palms show five digits; Kamsa's hands grip the throne arms, with no visible malformed digits.
- **Clothing and cast:** Traditional garments are modest and no injury is graphic. However, Kamsa's tiered, jewel-heavy crown and multiple conspicuous necklaces at `(1180–1370, 10–270)` read as elaborate palace regalia rather than the restrained crown/headwear and painted non-metallic ornament allowed by his contract (Kamsa contract lines 15–20). This is plainly visible in the full image.
- **Text/signature artifacts:** No text, signature, logo or watermark. The wavy marks around Kamsa read as visual trembling cues, not text or sound lettering.
- **Scene and reference fidelity:** Two broken bow sections are clearly separated on the floor; guards recoil, and Kamsa visibly trembles on the throne. The #9 photo also depicts bow-breaking; candidate uses a distinct, less crowded mural composition.
- **Character/deity contract:** Krishna's blue skin and identity details conform; the small forehead namam is allowed. Guard torso skin-only median R−B at `(710,390,30,30)` = **139**, still visibly warm brown. Kamsa torso patch at `(1240,200,30,30)` = **157**, visibly copper-orange and above the bound plan's approximately-145 ceiling. His over-elaborate crown and necklaces also exceed the restrained Kamsa contract. Revise Kamsa's skin and reduce his regalia.
- **Verdict: needs-fix.** The measured Kamsa skin patch at `(1240,200)` is above the limit and reads copper; the clearly visible crown and layered necklaces exceed his character contract. These are full-image-visible defects.

### Stanza 10 — `candidate-v005.png`

- **Candidate:** `artifacts/d074/s010/landscape/candidate-v005.png` (1671×941)
- **Verified SHA-256:** `3f8b12b94ced460d9671330c190ef08d34d9bbbe8a17b5560a5175cecd489543`
- **Inspection finished:** `2026-12-04T00:15:55Z`
- **Anatomy:** Krishna and Shridama are distinct, connected two-armed figures with ordinary youthful proportions. Shridama's lap hands overlap and obscure some digit boundaries, but at native size they do not read as an extra limb or fused person. One visible Shridama foot at `(120–215,830–875)` shows **four toes**; the second foot shows five. The four-toed foot is sufficiently large and legible at native size to be a visible digit error.
- **Faces:** Krishna and Shridama have distinct, coherent faces; no duplicate person or malformed face is visible.
- **Hands/feet:** Krishna's hand at his face is posed normally; the resting hand has attached visible digits. Shridama's overlapping resting hands are not open hands. The enlarged native foot crop shows four toes rather than five on the foot at `(120–215,830–875)`; the other foot resolves to five toes. Krishna's visible toes are unobstructed on one foot and partly overlapped on the other, with no visible anomaly.
- **Clothing and cast:** Both wear modest traditional clothing; Krishna's youthful shawl and dhoti and Shridama's muted village garment are contract-consistent. No Radha is present, as required by the plan.
- **Text/signature artifacts:** No text, caption, signature, logo or watermark in the sky, ground, foliage or corners.
- **Scene and reference fidelity:** Evening Mathura garden, city in the distance, Krishna confiding in Shridama and resting; the vacant flower suggests absence without depicting Radha. The #10 source photo shows Krishna reclining with a woman; that disclosed mismatch is present in the reference, while this candidate follows the stanza.
- **Character/deity contract:** Krishna's deep matte indigo-blue skin, yellow dhoti, muted red-orange shawl, low band and single feather conform. His small U-shaped namam is allowed; the restrained painted gold ear and wrist ornaments are within contract. Shridama skin-only median R−B at `(245,420,30,30)` = **129**, and it visibly reads natural warm brown.
- **Verdict: needs-fix.** The clearly visible Shridama foot at `(120–215,830–875)` has four toes. A viewer can notice the missing fifth toe at native resolution. Revise that foot.

## Recommendation and review status

Request revisions for stanzas 7, 9 and 10 for the specific defects cited above. Stanzas 6 and 8 pass this independent visual review. These are checksum-bound review findings only; they do not approve any artwork. All candidates remain unapproved. The pending captain art approval is the standing state; this review raises no new captain call.

## Evidence and file references

- Candidate hash check command and result: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d074-review-b/expected.sha256'` — all five lines `OK`.
- Contract hashes: `sha256sum` on each frozen file listed in the table above; all matched supplied expected hashes.
- Relevant plan: `/home/gehariharan/firstmate-narayaneeyam-mate/data/d074-production/review-contract-b/art/plans/d074.json`, skin/reference rules lines 24–25 and selected stanza entries lines 422, 474, 527, 578 and 630.
- Series appearance/text rules: frozen `art/bible/series.json`, lines 5–6, 21–23 and 52–60. Human skin amendment: frozen `art/bible/series-amendment-v001.json`, lines 8–13.
- Selected character rules: frozen Bhattathiri contract lines 17–25; Shridama lines 16–24; Devaki lines 14–27; Kubja lines 14–32; Kamsa lines 9–20; young Krishna v002 lines 8–15 and 47–62.
- Chapter mapping and source photos: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/content/sources/d074/reference-map.json`, SHA above, entries lines 67–118. Canonical stanza wording and commentary: `content/daskams/d074.json`, stanza entries lines 103–177.
- Detail views used included faces, hands and feet, bow grips, clothing/cast, ground and image corners. Crops remain in the worktree scratch directory named in the method; no crop was written under `artifacts/` or `intake/`.
- No project file or approval manifest was changed. No artwork approval was given.
