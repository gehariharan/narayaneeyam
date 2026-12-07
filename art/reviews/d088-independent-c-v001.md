# Independent visual review — D088 landscapes

## Scope and method

I independently inspected the four task-selected landscape candidates against the frozen D088 plan, series bible, the applicable character contracts, the canonical D088 chapter content, and each plan-mapped numbered reference photo. This is exact-checksum review evidence only. It is not producer observation, does not approve any artwork, and did not change `art/approved/` or any project file. All four reviewed candidates remain unapproved.

The required `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d088-review-c/expected.sha256` check returned `OK` for all four candidate files. All frozen contract hashes below also matched their expected values. The plan’s own landscape `candidate_version` fields name v002 for stanza 9, v002 for stanza 10, v003 for stanza 11, and v001 for stanza 12; this task explicitly selected the later v005, v002, v006 and v004 files reviewed here. I evaluated those named versions as the same stanza concepts against the exact frozen plan bytes.

I opened each complete candidate at its native 1671/1672 × 941 resolution and inspected enlarged crops made with `magick -crop` into `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/20/narayaneeyam/.review-scratch/`. Crops and enlargements are scratch derivatives only; originals remained read-only. I used `identify` for dimensions and a short Python/ ImageMagick RGB sampling script for the reported skin-patch medians. Medians are of per-pixel R−B values from 24×24 pixel skin patches, omitting the darkest contour/shadow pixels. Coordinates below use the native candidate image with origin at top-left. I also inspected candidate faces, torsos, every visible main-character open/gesturing hand and foot, crowded groups, lower ground, vegetation, water and corners for anatomy and artifacts. For miniatures, I record unresolved digits only where they are too small at native size; I did not treat that as a defect.

Commands used included the exact checksum command above, `identify -format '%f %wx%h\\n' …`, `magick <candidate> -crop … +repage <absolute scratch path>`, and `date -u '+%Y-%m-%dT%H:%M:%SZ'` after each image’s inspection. No tests were run because this was a read-only visual review.

## Exact evidence binding

### Frozen plan and character-contract SHA-256

Every value is the actual SHA-256 of the file read; all matched the task’s expected hash.

| Contract file | SHA-256 |
| --- | --- |
| `art/plans/d088.json` (final frozen plan) | `a064b508dc324ff97c3a77d1183f7e64fc05cc6cb57b9a94d45b9d27f6f9141a` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/arjuna-d088/character-v001.json` | `3bbe01dfdcc5fceeb434d567724bd515e0c03195bb732988efbae7a0d60117ae` |
| `art/bible/characters/bahulaswa-d088/character-v001.json` | `ca03398d6a8b84812a37568802ffe2b524ecadcf217aecfaab34fd4689ac6459` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d031-mahabali/character.json` | `e334bbe06ab91249be71bfe5ed494b5b7dff837a32b30fe5391a29796854dfc9` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/krishna-dwaraka/character.json` | `000d85d0f0bfacb4efd61619ed70b7b8e0727740ca6230475ef7ccaee9f1f6cd` |
| `art/bible/characters/mahalakshmi/character.json` | `e88a9b8105d433fa2ef7668fc56bb4f39766e0493fcc42318c11ca192c98f999` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/shrutadeva-d088/character-v001.json` | `a8eb5941a2389f9144602cef524f46c2b31b76c64e77f45c64f22db3057e91a8` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

The bound base series rule is matte mineral mural color, deep indigo reserved for deity skin, no text/watermarks/signatures, and no extra fingers or distorted hands (`series.json`, lines 2–30). Krishna’s Dwaraka contract specifies deep indigo skin, two attached arms, restrained ochre crown/ornaments, yellow matte cloth, and only bare forehead or a small U-shaped namam (`krishna-dwaraka/character.json`, lines 11–19). The human warm-brown rule and the chapter-specific Arjuna proportions are in `arjuna-d088/character-v001.json`, lines 9–14. Relevant scene-specific character details include Narada’s mature, clearly male sage depiction and two arms (`narada/character.json`, lines 17–25), Vasudeva’s mature appearance (`vasudeva/character.json`, lines 13–29), Uddhava’s adult male form (`uddhava/character.json`, lines 8–22), Yadava distinctness (`yadavas/character-v001.json`, lines 1–4), Brahmin group appearance (`brahmins/character.json`, lines 17–26), and Bhattathiri’s clean-shaven older identity and ash markings (`bhattathiri/character.json`, lines 14–30).

### Source and reference hashes

- `content/sources/d088/reference-map.json`: `53420008bf2858f9f5385ca15f27e08065cab396265502ff4f4dd4284216cc6e`.
- The requested `content/sources/d088/photo-captions.txt` does not exist in the inspected source worktree; it therefore has no hash there. The referenced intake copy `intake/D088/photo-captions.txt` and the OneDrive copy both hash to `aa0b1bc07f724d0c53f36c3f8b75c50e621dd8ac0789e9ca87ba4b902c6d3ab9`. The reference map points to that intake caption source at lines 8–9, and chapter records cite it for the stanza commentary (for example `content/daskams/d088.json`, lines 157, 174, 191 and 208). I did not infer or rely on absent source-copy contents.
- All four mapped repo reference photos matched the SHA-256 recorded in the map. The corresponding OneDrive numbered JPGs were present and had identical hashes to the repo copies.

| Stanza | Reference photo and SHA-256 | Mapping assessment in `reference-map.json` / frozen plan |
| --- | --- | --- |
| 9 | `intake/D088/009.jpg` — `67b80cdba01bfa966729cf8259d7a66a1fba9d3a559c059f7ad9f41b3a47ffef` | Close narrative match; plan lines 458–483 say the reference shows the Brahmin, Krishna and Arjuna, while the canonical verse adds the sons’ return. |
| 10 | `intake/D088/010.jpg` — `8f37d5c6140717e35d004e0ddb87606b95130bf0de6bcb4557b117f756fd9a99` | Disclosed symbolic-only match: oversized lotus feet support the motif but do not show the community/sacrifice scene; plan lines 507–532 requires a new community composition. This deviation is present in the source and was judged accordingly. |
| 11 | `intake/D088/011.jpg` — `57d99b705af11b7f6a989087a79f20ec23ea1471d0d959f8e524f7a726c286b5` | Disclosed partial mismatch: the photo’s seated musician/Krishna image does not show either required teaching pair; plan lines 557–582 says to recompose both pairs. This deviation is present in the source and was judged accordingly. |
| 12 | `intake/D088/012.jpg` — `b4c0f6304eb8b00ebf8505834e9f61c5f263e4b48472ae5c8d1f1766fc5324ed` | Disclosed partial thematic match: the source shows Krishna but not the named relationships or Bhattathiri’s prayer; plan lines 606–629 requires a new devotional tableau. This deviation is present in the source and was judged accordingly. |

## Image-specific reviews

### Stanza 9 — landscape candidate v005

- **Inspection finished:** `2026-12-06T20:53:21Z`.
- **Candidate:** `artifacts/d088/s009/landscape/candidate-v005.png`, 1672 × 941.
- **Verified SHA-256:** `f8e28725955589c8f18322c508b0cabc346f4753fa65b5a0a17b16e52f651ebb`.
- **Anatomy:** Krishna is one two-armed figure. Arjuna, the father and the six restored sons remain separate with attached, proportionate bodies. I saw no malformed or duplicated face, fused adult or missing limb. The sons’ small feet and joined hands are too small for reliable digit-by-digit resolution at native size; nothing visibly wrong at that scale.
- **Faces:** Krishna, Arjuna, the Brahmin and sons have coherent faces. Krishna’s small U-shaped namam is allowed. The father has three white horizontal forehead strokes at approximately x=207–239, y=143–164; the Brahmin contract does not disclose a forehead mark, so this is a visible undeclared face mark.
- **Hands and feet:** Krishna’s two gesturing hands each show five digits; both feet show five toes. Arjuna’s relaxed hand and bow hand show five digits apiece, and his visible feet show five toes apiece. The crowded sons’ digits remain miniature observations, not defects.
- **Clothing and cast:** The dhotis, upper cloths, sacred thread and bare male torsos are ordinary traditional dress. The father and six sons are present; Krishna’s ochre ornaments are restrained. No exposed skin beyond ordinary dress or sexualized framing.
- **Text/signature artifacts:** I found no readable text, signature, logo or watermark in the sky, foliage, ground or corners.
- **Scene and reference fidelity:** The composition follows frozen plan lines 465–483: Krishna between Arjuna and the Brahmin family, with the sons visibly returned. The task-mapped source reference’s central triad is retained and the extra canonical scene content is added.
- **Character/deity contract and skin:** Krishna reads deep indigo, has two arms and the allowed U-shaped namam. A 24×24 skin-only patch on the Brahmin’s forehead at (170,145) has median R−B **183**; it reads orange/copper, well above the approximately 145 ceiling and not warm brown. This is a genuine visible contract failure.
- **Verdict: needs-fix.** The copper/orange human skin is plainly visible across the figures, and the Brahmin’s undeclared forehead stripes are visible at the stated region.

### Stanza 10 — landscape candidate v002

- **Inspection finished:** `2026-12-06T20:49:26Z`.
- **Candidate:** `artifacts/d088/s010/landscape/candidate-v002.png`, 1671 × 941.
- **Verified SHA-256:** `4bc8b34a018321b375b9a068dc92e43d1bf2e5ec6f8195bc5285d073ddd97770`.
- **Anatomy:** Krishna is a single two-armed figure; the musician, devotees and ritual group are distinct and have no visible fused or duplicated bodies. Krishna’s two hands each show five digits and both feet show five toes. The foreground devotee’s joined hands show five digits on each hand. Other small ritual-group digits are too small to resolve, with no visible error.
- **Faces:** The faces are coherent. Krishna’s small U-shaped namam is allowed. Three white U-shaped forehead marks on the seated Brahmin priests are visible in the native image, inside approximately x=1315–1560, y=280–335. Neither the D088 plan nor the Brahmin group contract discloses these marks; they are reportable forehead strokes.
- **Hands and feet:** Main Krishna hand/foot counts are five digits on each hand and five toes per foot. The foreground devotee’s joined hands show five digits per hand; the small figures’ digits are unresolved at native size and look unobjectionable.
- **Clothing and cast:** Traditional clothing is modest; bare male torsos are ordinary dress. Krishna’s yellow cloth, orange sash and painted ochre ornaments stay within the adult deity depiction. The Yadava gathering, small celebration/music vignette and Brahmin sacrifice are present.
- **Text/signature artifacts:** No readable text, signature, logo or watermark was found in the image, water, foliage, ground or corners.
- **Scene and reference fidelity:** The image follows plan lines 514–532. It replaces the reference’s giant jeweled feet with a human-scale communal composition; the lotus is a modest ground motif, and the ritual is present. The disclosed symbolic-only reference mismatch is present and was judged by the plan.
- **Character/deity contract and skin:** Krishna reads deep indigo, two-armed, and wears the allowed U mark. Two 24×24 human skin patches at (390,250) and (1120,490) measure median R−B **133** and **124.5**; in the full image they read as warm brown within the allowed range. The priests’ forehead marks remain the defect.
- **Verdict: needs-fix.** The three undeclared priest forehead marks are visible at native resolution and are not part of the plan or their contract.

### Stanza 11 — landscape candidate v006

- **Inspection finished:** `2026-12-06T20:54:45Z`.
- **Candidate:** `artifacts/d088/s011/landscape/candidate-v006.png`, 1671 × 941.
- **Verified SHA-256:** `300b06965dd95e3f36c9865efcd32f4c480881ca42f85941df2c3849241c6353`.
- **Anatomy:** Narada, Vasudeva, Krishna and Uddhava form two distinct teaching pairs. Narada and Krishna have two attached arms each; I saw no fusions, malformed faces, duplicates or missing limbs. Krishna’s feet are covered by his seated pose; no cut-off extremity is visible. Uddhava’s lower limbs are mostly under his clothing. Small digits are not resolved, with no visible error.
- **Faces:** Narada is visibly mature and masculine, with a beard and tied/matted hair; Vasudeva is a separate bearded adult; Uddhava is an attentive adult. Krishna’s U-shaped namam is allowed. No malformed or duplicated face or other visible undeclared facial mark.
- **Hands and feet:** Narada’s open teaching hand shows five digits; his hand resting at his knee shows five. Krishna’s gesturing hand and hand on his knee each show five digits. Uddhava’s joined hands each show five. Feet are hidden by the seated poses or dhotis rather than cut off.
- **Clothing and cast:** All wear modest traditional cloth. Narada’s veena rests beside him and does not obscure his hand. The two teaching pairs are clearly separated; a small distant mountain path suggests Uddhava’s eventual journey. No exposed skin beyond ordinary dress.
- **Text/signature artifacts:** No readable text, abstract writing, signature, logo or watermark in the sky, ground, vegetation or corners.
- **Scene and reference fidelity:** The candidate follows plan lines 564–582: Narada instructs Vasudeva, Krishna instructs Uddhava, and Badari is suggested by the path. The reference depicts a seated musician and Krishna image, not the two teaching pairs; the disclosed mismatch is present, and the candidate correctly recomposes the canonical scene.
- **Character/deity contract and skin:** Krishna reads deep indigo and has two arms. A 24×24 skin patch on Vasudeva’s cheek at (620,380) measures median R−B **178**. It reads orange/copper, above the approximately 145 ceiling. Narada and Uddhava visibly share the same orange/copper cast.
- **Verdict: needs-fix.** The copper/orange skin is obvious across all three warm-brown human figures and violates the contract.

### Stanza 12 — landscape candidate v004

- **Inspection finished:** `2026-12-06T20:53:27Z`.
- **Candidate:** `artifacts/d088/s012/landscape/candidate-v004.png`, 1672 × 941.
- **Verified SHA-256:** `c50aaab57780a8a0114a0e2ba77ec9f570ca79e4e46c0ce127ae25149f7a2ff1`.
- **Anatomy:** Krishna is one two-armed figure. The friendship group, mother and child, other devotees and Bhattathiri are distinct, with no visible fused or duplicated bodies or malformed faces. Krishna’s two open hands each show five digits and his feet each show five toes. Bhattathiri’s joined hands show five digits per hand. Digits on the smaller surrounding figures are too small to resolve at native size; nothing visibly wrong at that scale.
- **Faces:** Faces are coherent. Krishna’s U-shaped namam is allowed; Bhattathiri is clean-shaven with his small tuft and ash stripes visible on his upper arm while he prostrates. A separate white U-shaped forehead stroke is visible on the upper human devotee at approximately x=1215–1233, y=116–138; the plan and Yadava contract do not disclose that mark.
- **Hands and feet:** Main Krishna hands/feet have five digits/toes as above; Bhattathiri’s joined palms show five digits each. Other group digits are miniature observations, not defects.
- **Clothing and cast:** Traditional clothing is modest. The central Krishna wears painted ochre ornaments and a short crown band, not palace-like tiered regalia. The tableau includes an embracing friendship group, a mother and child, several devotees, and Bhattathiri prostrating toward Krishna. No sexualized framing.
- **Text/signature artifacts:** No text, label, signature, logo or watermark was found in sky, water, vegetation, ground or corners; no halo shafts or beams.
- **Scene and reference fidelity:** The image follows plan lines 613–629: Krishna is central, distinct relationship groups fill the lower field, and Bhattathiri offers a humble prayer. The reference’s radiant solo Krishna does not show these relationships or the poet; the plan-disclosed thematic mismatch is present, and the candidate supplies the planned tableau.
- **Character/deity contract and skin:** Krishna reads deep indigo and his small U mark is allowed. Skin-only 24×24 patches at (285,200) on a devotee’s cheek and (1220,680) on Bhattathiri’s upper arm measure median R−B **149** and **165**. Both read copper/orange; one exceeds the approximately 145 ceiling and the other is at/above it, contrary to the visible warm-brown requirement. The separate devotee forehead mark is also undeclared.
- **Verdict: needs-fix.** Warm-brown skin renders copper/orange, and the upper devotee has an undisclosed forehead mark.

## Recommendation and inventory

Revise the human skin tones in stanzas 9, 11 and 12 to visibly warm brown and bring measured skin-only medians below the approximately 145 ceiling; remove the explicitly undeclared Brahmin/devotee forehead strokes in stanzas 9, 10 and 12. Retain the scene compositions where they match the frozen plan, including the disclosed reference deviations. Each verdict applies only to the candidate SHA-256 stated above. No artwork approval is inferred or conferred.

Captain-call inventory for this review: **empty**. The pending captain art approval is the standing project state and is not a decision raised by this independent review. No new human choice is required to record these visual findings.

Completion gate run: `FM_HOME='/home/gehariharan/firstmate-narayaneeyam-mate' bash '/home/gehariharan/firstmate-narayaneeyam-mate/bin/fm-captain-hold.sh' complete 'd088-review-c' --none` returned `complete: d088-review-c captain-call inventory reviewed`.
