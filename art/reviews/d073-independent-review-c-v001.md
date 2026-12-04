# D073 independent landscape candidate review

**Review status:** independent, checksum-bound visual review. Each verdict applies only to the candidate SHA-256 listed below. None of these results approves artwork or changes the approval manifest. Images remain unapproved.

## Method and evidence

I reviewed each full 1672 × 941 candidate at native resolution, then inspected enlarged, individually cropped faces, hands, feet, torsos, animal anatomy, the divine figure and scene details. Crops and scratch views were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/2/narayaneeyam/.review-scratch/d073/`; no candidate, reference, source content, plan, contract, or approval file was edited. I separately opened the numbered reference image mapped to each stanza. All numbered OneDrive photos 001–010 were present; the selected OneDrive references had the same SHA-256 values as the local intake copies.

Checksum verification command: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d073-review-c/expected.sha256'`. Output: all five candidate lines `OK`. Dimensions were checked with `identify -format '%f %wx%h\n'`; all candidates measured 1672 × 941.

The frozen plan at `art/plans/d073.json` binds `series-amendment-v001.json` and Krishna `character-v002.json` (`series_bible_ref` and `character_bible_bindings`, plan lines 7–10). I used the amendment's warm-brown appearance test, the captain's explicit 140–145 conditional allowance, the plan's orange/copper rejection (lines 28–36, 225–242, 273–285, 320–338, 416–434, 463–481), and the specified deity anatomy. In each listed skin patch I computed per-channel medians from the candidate's RGB pixels and report median R−B. Patch coordinates below are in source-image pixels, origin at the upper-left; each patch is skin-only. A result in the numeric range is not by itself a pass where the visible skin reads orange/copper.

Reference mapping is supported by `content/sources/d073/reference-map.json` lines 5, 45–47, 56–58, 67–69, 89–91 and 100–102; the matching photo-caption sections are `photo-captions.txt` lines 34–73. The plan records the disclosed #4, #6 and #9 deviations at lines 37, 225–242, 320–338 and 463–481. Those deviations are present in the source photographs; each candidate was judged against its own canonical scene brief as well.

The working-session scratch crops were made with `magick <candidate> -crop <geometry> +repage -resize <scale> <absolute .review-scratch output>`. Skin medians were calculated by exporting cropped RGB pixels with `magick ... -depth 8 txt:-` and taking the median independently for R, G and B. No crop or enlargement was written under `artifacts/` or `intake/`.

## Contract and source hashes

Every frozen contract file below matched its task-supplied expected SHA-256 when checked with `sha256sum` and was read for this review. The plan bytes identified here are the exact bytes bound to every verdict.

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d073.json` | `e24dbdb9b33b8edf07ed6486802896919a11d03ba1e3a0e49126f66260b76916` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/d072-akrura/character.json` | `87842eebf4afd622f33f2002063e478737b79627ecdf5daab7003ce57f638e16` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/nandagopan/character.json` | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` (unbound baseline also supplied for review) | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The actual hashes of the two source-mapping files were:

- `content/sources/d073/reference-map.json`: `eb05f910dd0b67223fd7bc4df606c12c202504c52a1bb6f16347e7f29e1539df`
- `content/sources/d073/photo-captions.txt`: `2dd98a4d65de461179a986d5aa06116b8bfac150da836717081674e41af87069`

The five mapped local and OneDrive photo pairs were byte-identical: #4 `4ea42c441dd0c36827c5453ca879d86b329d6ebb7a031d0e116af218cd23a84f`; #5 `72991221956fe92e49a7b384f3db8520d02b0730c5fbf35967b7572c6a530905`; #6 `84d7b2955eb3bdd699fe187d949f7e6c4662a542340b03b9860ea96d165a7403`; #8 `0b3393c3f32dd32c21ca832a34d58b6b738d3631b6389968507c94d65f6bb577`; #9 `57285b5a85a26eb003a4b075dd425a3a47e618b3007e3223fd8c22dbaab84cea`.

## Image-specific findings

### Stanza 4 — landscape candidate v006

- **Candidate:** `artifacts/d073/s004/landscape/candidate-v006.png`
- **SHA-256:** `736709922a7b37b3baa2be0c30e207b1f3bb6b062c2718bb066211cc6f7aa023`
- **Inspection finished (UTC, from `date -u`):** `2026-12-04T01:58:13.154733260Z`
- **Anatomy:** Four distinct seated Gopikas and one messenger; no duplicate, fused or detached body, and no face or key extremity is cut off. The messenger's outstretched hand shows five digits; the two visible bare feet show five toes apiece. The women's hands are mostly folded or resting; their fingers overlap naturally and show no visible defect. Smaller covered feet are too small to resolve, which is not a defect.
- **Faces:** Five distinct, natural faces with calm, attentive expressions; no malformed features.
- **Hands and feet:** No extra or missing digits visible. The messenger's open hand and feet are large enough to inspect; see counts above. No visible Gopika hand or foot defect.
- **Clothing and cast:** The women wear modest muted saris and restrained jewelry. The messenger's bare upper torso with a cream dhoti and yellow shoulder cloth is ordinary traditional male dress. He is the only male figure; no physical Krishna appears, as required.
- **Text/signature artifacts:** No readable text, signature, logo or watermark; checked the river, grass, ground and corners.
- **Scene and reference fidelity:** The image shows one messenger gently addressing four listening Gopikas, matching the planned message scene. The mapped reference #4 instead shows Krishna physically consoling a woman; that disclosed mismatch is present in the reference and is not copied into the candidate. The candidate follows the plan's exclusion of physical Krishna.
- **Character contract and skin:** The messenger's torso patch at source `x=1320–1369, y=410–459` measured median RGB `(185,109,44)`, **R−B = 141**. In the enlarged crop and full view his exposed skin reads orange/copper rather than natural warm brown. This is a visible contract failure on the main speaker (plan lines 28–36 and 230; Akrura and group skin contracts are also specified at the plan's lines 29 and 230). The women also read orange, but I did not use a hair-contaminated face sample as measurement evidence.
- **Verdict: needs-fix.** Redraw the messenger's skin to read naturally warm brown. The visible orange/copper exposed torso and arm at the measured patch are noticeable across a large area of the full image.

### Stanza 5 — landscape candidate v005

- **Candidate:** `artifacts/d073/s005/landscape/candidate-v005.png`
- **SHA-256:** `4fe5d8807984ba6b89d00ab3ddf9a808bb4c72770299fa3295832061d894ab95`
- **Inspection finished (UTC, from `date -u`):** `2026-12-04T01:58:16.405730674Z`
- **Anatomy:** Krishna, Balarama and Akrura are three distinct riders with attached bodies. Two horses, the reins, complete chariot bed and both wheels are visible; the horses' four legs each remain connected and naturally proportioned despite overlap. No fused or duplicated person or creature is visible.
- **Faces:** The three riders and five Gopikas have distinct, readable faces; no malformed face. Krishna's face reads youthful and blue.
- **Hands and feet:** Krishna's open left hand shows five digits; his relaxed right hand shows four separated fingers, with the thumb occluded by its angle. Balarama's two resting hands each show four separated fingers; their thumbs are turned or occluded. Akrura's two reins-holding hands show no malformed digits. Krishna and Balarama each have two visible feet with five toes on each. No visible digit defect.
- **Clothing and cast:** Krishna wears the yellow dhoti, muted red-orange shawl, low band and one feather. His small forehead mark is a traditional U shape and is allowed by the bound v002 contract and captain decision; the painted ochre necklace/arm and wrist ornaments are restrained and allowed. Balarama is distinct, light-brown and blue-clad; Akrura is a mature, simply dressed driver. The five women are separate and modestly dressed; the nearest reaches toward the departing chariot but does not touch or grasp it.
- **Text/signature artifacts:** No readable text, signature, logo or watermark in foliage, road, wheel or corners.
- **Scene and reference fidelity:** The departure, Krishna's backward glance and the women watching broadly match photo #5 and the canonical brief. The source photo's crowding and woman gripping the chariot are absent. The candidate has no missing required scene element.
- **Character contract and skin:** Balarama's upper-arm patch at `x=575–624, y=390–439` measured median RGB `(210,127,63)`, **R−B = 147**. A Gopika's face patch at `x=125–154, y=420–449` measured median RGB `(212,127,40)`, **R−B = 172**. Both areas read orange/copper in the enlarged crops and full image; the Gopika patch is conspicuously orange and both exceed the captain's conditional upper tolerance. Akrura's sampled upper arm (`x=1040–1089, y=380–429`) measured **R−B = 119** and reads warm brown. Krishna's blue skin remains within the distinct blue character contract. The bound Balarama, Gopika and palette rules are in plan lines 28–36 and 278–285.
- **Verdict: needs-fix.** Redraw the human skin. The orange/copper color is visible on Balarama's exposed arm and the foreground Gopika's face; the face patch is a high-contrast, viewer-noticeable deviation.

### Stanza 6 — landscape candidate v005

- **Candidate:** `artifacts/d073/s006/landscape/candidate-v005.png`
- **SHA-256:** `a05b0e04bde05c700a252b8503533b7299c9d18124322fc8d5482c729f4f4b66`
- **Inspection finished (UTC, from `date -u`):** `2026-12-04T01:58:19.511657170Z`
- **Anatomy:** One Krishna and distinct small Gopa figures occupy separate chariots. The two lead horses have four connected legs apiece; no malformed animal anatomy or fused figures is visible. Krishna has ordinary two-arm anatomy and his hands remain attached at the reins. The distant Gopa digits are too small to resolve at native size; this is an observation, not a defect. Krishna's feet are covered by the seated pose.
- **Faces:** Krishna's face is clear and youthful; the distant Gopas have no visible malformed faces at native size.
- **Hands and feet:** No visible digit defect on Krishna or the clearly depicted animals. Distant Gopa digits are not resolvable at image scale and are not counted as defects.
- **Clothing and cast:** Krishna has the prescribed indigo-blue skin, yellow dhoti, red-orange shawl, low band and feather. The forehead mark is visibly U-shaped and allowed. A few Gopas ride in two distinct following carts. No physical Gopikas are added.
- **Text/signature artifacts:** No readable text, signature, logo or watermark; checked water, road, vegetation and corners.
- **Scene and reference fidelity:** The candidate shows the Yamuna at right, a forest road, Krishna's chariot, two following Gopa carts and a subdued deer among two trees. The empty winding path suggests the Gopikas' inward following. Reference #6 shows a crowded departure and physically reaching women, omitting the carts, grieving forest and river arrival; that disclosed mismatch is present in the source photo. The candidate instead depicts the planned arrival scene.
- **Character/deity contract:** Krishna remains a single blue youth with two arms; Gopas are small, separate, warm-brown figures. A 14 × 14 pixel patch on a distant Gopa face at `x=445–458, y=360–373` measured median RGB `(88.5,52,15)`, **R−B = 73.5**. At native size this small figure reads dark warm brown, not orange/copper; the patch is too small for finer color nuance. Krishna's blue identity is clear. No four-armed form or second Krishna appears.
- **Verdict: pass.** I found no visible defect meeting the needs-fix threshold. The small figures' unresolved digits are a scale observation only. This is a visual-review result, not artwork approval.

### Stanza 8 — landscape candidate v004

- **Candidate:** `artifacts/d073/s008/landscape/candidate-v004.png`
- **SHA-256:** `42a4d6d60ae2262b1f9cdea3bde768d7520b05af8a92b20dfcb8f3b2abbbcc3e`
- **Inspection finished (UTC, from `date -u`):** `2026-12-04T01:58:24.116392481Z`
- **Anatomy:** One Narayana face and exactly four attached arms are visible. The hands hold the discus, conch, mace and lotus; each hand has a natural attachment and no apparent extra or missing finger. Adishesha forms one continuous couch and a symmetrical seven-hood canopy. The one visible foot has five separated toes. Akrura's arms and joined hands are attached. Small witness figures are distinct; their digits are too small to resolve and are not a defect.
- **Faces:** Narayana's face is serene and proportionate; Akrura's face is distinct and adult. Witness faces are small but not visibly malformed.
- **Hands and feet:** Four deity hands are individually visible around their attributes with no malformed digit shape. Akrura's joined hands show no visible digit defect. The visible Narayana foot shows five toes. Small witnesses' hands are miniature details and not individually countable at native scale.
- **Clothing and cast:** Narayana is a separate deep-blue divine form, not narrative Krishna. The small witnesses wear traditional dress and modest crowns; Akrura is at the river edge in a muted shawl and dhoti. The cast matches the scene contract.
- **Text/signature artifacts:** No readable text, signature, logo or watermark in the river, coils, ground or corners.
- **Scene and reference fidelity:** Akrura watches from the near bank as one Narayana reclines on Adishesha, with a small witness group. The mapped #8 photo broadly matches the vision but is a two-panel image with a chariot scene; that collage is absent from the candidate, which follows the single-scene plan.
- **Character/deity contract and skin:** Narayana has the correct distinct four-arm form and blue skin; the pale serpent body is continuous. Akrura's upper-arm skin patch at `x=185–234, y=640–689` measured median RGB `(184,102,37)`, **R−B = 147**. It visibly reads orange/copper, and is above the captain's conditional tolerance. This is a clear color deviation on the foreground devotee (plan lines 29, 31, 36, 416–434).
- **Verdict: needs-fix.** Redraw Akrura's visible exposed arm and skin to read warm brown. Its large, saturated orange/copper patch is apparent at full-image size.

### Stanza 9 — landscape candidate v006

- **Candidate:** `artifacts/d073/s009/landscape/candidate-v006.png`
- **SHA-256:** `a8fba77a867ed6b56d446bd26e84e6194f0e3238c47bcdc2c6d34d37e08b12e7`
- **Inspection finished (UTC, from `date -u`):** `2026-12-04T01:58:28.055023615Z`
- **Anatomy:** One Krishna sits on the chariot and one Akrura approaches; there is no Narayana, Shesha, duplicate Krishna or extra figure. Both have attached limbs and natural proportions. Krishna's two hands rest separately on the seat and thigh; four fingers are visibly separated on each, with thumbs partly hidden by the poses. His two visible feet each show five toes. Akrura's joined hands show no malformed digits; both visible feet show five toes apiece. Goosebumps on his arm are subtle painted dots, not extra marks or limbs.
- **Faces:** Both faces are distinct and natural. Krishna's expression and turn toward Akrura read as gentle attention; Akrura looks absorbed and joyful.
- **Hands and feet:** No visible extra or missing digits. The joined prayer hands and both feet of Akrura are clear in the enlargement; Krishna's hand and foot counts are stated above.
- **Clothing and cast:** Krishna has the prescribed single feather, low band, yellow dhoti and muted red-orange shawl. His forehead mark is a small traditional U shape allowed by the bound v002 contract. Akrura is mature and simply dressed. The chariot is highly ornamented but uses flat painted ochre with no metallic reflection; its decor does not obscure the two-person action.
- **Text/signature artifacts:** No readable text, signature, logo or watermark; checked the river, ground, foliage and corners.
- **Scene and reference fidelity:** The candidate shows Akrura returned from the Yamuna in reverent joy beside the single Krishna on the chariot, with empty water behind them. Reference #9 repeats the Shesha/Narayana scene and does not show the planned aftermath; that disclosed mismatch is present in the source photo. The candidate correctly follows the canonical aftermath rather than repeating the reference image.
- **Character contract and skin:** Krishna's blue skin and permitted U-shaped forehead mark conform. Akrura's exposed upper-arm patch at `x=365–414, y=400–449` measured median RGB `(215,117,52)`, **R−B = 163**. It reads orange/copper, above the conditional limit, across a large exposed arm; his face and other exposed skin have the same orange cast. This fails the mature warm-brown Akrura contract (plan lines 29, 36, 463–481).
- **Verdict: needs-fix.** Redraw Akrura's skin to read warm brown. The orange/copper arm is large and prominent beside the blue Krishna, so viewers would notice it immediately.

## Recommendation and captain-call inventory

Regenerate S004 v006, S005 v005, S008 v004 and S009 v006 to correct the measured, visible orange/copper human skin. S006 v005 passes this independent visual review at its exact checksum. Re-review any replacement against its new checksum and the same frozen plan and contracts. Do not treat any result here as approval; all five images remain unapproved.

I found **no unresolved captain decision raised by this review**. The pending captain art approval is the standing project state, not a decision this review raises. Captain-call inventory for this report is empty.
