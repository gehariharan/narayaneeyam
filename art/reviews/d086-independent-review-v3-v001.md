# D086 independent landscape review

## Scope and method

I independently reviewed landscape candidates s002 v007 and s011 v005 against the byte-frozen plan, series and character contracts, the stanza text, the mapped numbered reference photos, and the standing residual manifest explicitly identified for this pass. I inspected each full PNG at its native 1672 × 941 pixels, then reviewed enlarged face, body, hand, foot, and edge crops made from the original into `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/.review-scratch/d086-review-v3/`. The originals were read only. I did not change project files or approval manifests, and this review does not approve either artwork.

Commands and evidence:

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d086-review-v3/expected.sha256'` returned `OK` for both candidates.
- `identify` reported both candidates as PNG, 1672 × 941.
- Focus crops were created with ImageMagick `convert … -crop … +repage -resize … <absolute .review-scratch path>`; no crop or scratch output was written under `artifacts/` or `intake/`.
- The exact review inputs and pertinent source locations are listed below. The frozen plan entries are [d086.json stanza 2](/home/gehariharan/firstmate-narayaneeyam-mate/data/d086-production/review-contract-v3/art/plans/d086.json:58) and [stanza 11](/home/gehariharan/firstmate-narayaneeyam-mate/data/d086-production/review-contract-v3/art/plans/d086.json:211). The source map entries are [reference-map.json stanza 2](/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/content/sources/d086/reference-map.json:23) and [stanza 11](/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/content/sources/d086/reference-map.json:122). The canonical stanza entries are [d086.json stanza 2](/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/content/daskams/d086.json:33) and [stanza 11](/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/content/daskams/d086.json:192).
- `content/sources/d086/photo-captions.txt` does not exist in the supplied task worktree, so it has no hash to report. The source map points to `intake/D086/photo-captions.txt`; that file exists and hashes to `797afbf2b27f22ba6116bf85b3e27ae58be701239fd1d802d42b439d504b32d0`. Its stanza 2 and 11 caption headers are at lines 10 and 81. The `reference-map.json` SHA-256 is `c2449abf6db0fbacb54f90b22cedde44e4ca8a25e39da73e763d211d996fb38b`.
- The mapped photos are `intake/D086/002.jpg` (SHA-256 `b273d54c1a9a349ae91a6c02300a428ce2dbd5344223c9806c34e41b09d4c247`) and `intake/D086/011.jpg` (SHA-256 `e3f0b41fb46f3a6afb181ef7cff8877ec3b43d511a50d49286f2e8aa69bd9470`). Both hashes match the map entries and the corresponding files present in the OneDrive intake directory.
- The plan maps photo 002 to stanza 2 and says it broadly aligns with Krishna and Salva; it maps photo 011 to stanza 11 and describes the Bhishma arrow-bed scene as a clear match. I saw those same subjects in the photos. Sanskrit stanza text controls the scene details.

## Frozen contract SHA-256 values

Every actual hash below matches the expected value in the task brief. These are the exact frozen files read for the review.

| Contract file | SHA-256 |
|---|---|
| `art/plans/d086.json` | `5584d5d78b9d12c35479e9442cc22054918aa47a7b3ba399f43b65fe07346f1a` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama-dwaraka-adult/character-v001.json` | `bb1fab29c4bb31b38bd906b9775eed5522cf734f30c47d20e2782625ff99c25a` |
| `art/bible/characters/d086-arjuna/character.json` | `903765ce95f814519da2b886a48f1de9a40f5b20133b7cc6fc866e0bb5c85256` |
| `art/bible/characters/d086-bhishma/character.json` | `f194044365c96a417830ddcba1d8c37142c1f064f65a73ab18dca54f89d0cf3a` |
| `art/bible/characters/d086-dantavakra/character.json` | `17c14caac0664611de33866ccb59ade1d9aaf53c958fd8568abfac77c6bc3503` |
| `art/bible/characters/d086-draupadi/character.json` | `b0a1b6049c8970d942eff28736bc1bbad02465f1ac39437c217c0d92dd4f6438` |
| `art/bible/characters/d086-kurukshetra-heroes/character.json` | `207772ebb9eaef80afd81dfb05b4b6c2ed3c2ac5004e9c27f05f130d3655d753` |
| `art/bible/characters/d086-parikshit-fetus/character.json` | `f4079f2a3b401621944e1091fa79511857acd4de294a46d001ae0f0798d54e4b` |
| `art/bible/characters/d086-pradyumna/character.json` | `6bb810cf80958212ea019add123326f480c3f3bf376cfd09025dae910488768e` |
| `art/bible/characters/d086-salva/character.json` | `5f19084b48d1cb253479232862cf3d869f2e6e7668da794ff073f65174d30fd1` |
| `art/bible/characters/d086-uttara/character.json` | `5655424533882bd1d40d76faf0aa248dfbe44a4680192ec479656c6b38ba0c0c` |
| `art/bible/characters/d086-vishvarupa/character.json` | `e94289660b9be2448baa9c69e40f8b4fc4417cd01d7a1df36ab662ae008180d0` |
| `art/bible/characters/durvasa/character.json` | `46a15b14b1d07e086dbccc499330837ef7e7a67dbc9f55588c91edd8676c77ab` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

The residual manifest cited by the task is `/home/gehariharan/firstmate-narayaneeyam-mate/data/d086-production/d086-final-residual-manifest-v003.json`. Its stanza 2 entry accurately describes Salva's orange/copper forearm and the short pale vertical mark on adult Krishna. Its stanza 11 entry accurately describes orange/copper skin on Bhishma, Yudhishthira, and three foreground sages. Those are standing-rule accepted observations for this review; I make no repair recommendation for them.

## Candidate: stanza 2, landscape v007

- **Candidate SHA-256:** `045d3995db97036717975bb194d4c9aaa39435c2ecc98201377cbb4af3fd6857` (verified by the supplied `sha256sum -c` list).
- **Inspection finished:** `2026-12-06T17:04:14Z`, read from `date -u` immediately after completing this image's inspection.
- **Anatomy:** Krishna, Balarama, Salva, and the faint Vasudeva apparition each have distinct, attached bodies; no extra or fused limbs, malformed face, or accidental duplicate person is visible. Krishna's bow is attached to his grip, and Salva's mace is held in both hands and threatens the bow. The apparition is behind Salva and visibly illusory; Vasudeva is not shown injured or killed, and Krishna's expression remains composed.
- **Faces:** The enlarged face crops show coherent, distinct faces. Salva's and the apparition's U-shaped forehead marks are visible. Krishna has the short pale vertical forehead mark disclosed in the residual manifest; it is visible and accurately described there. The standing rule accepts these reported marks for this review.
- **Hands and feet:** The visible open hands have five digits each where separable; weapon-gripping hands retain attached, distinct fingers. All toes on the open main-figure feet are visibly separated and countable, five per foot at this scale. Salva's lower-right ankle and foot—the prior frame-edge concern—are now completely inside the image, with ground visible around the foot and a clear margin to the right and lower frame. Krishna's and Balarama's feet are also fully inside the frame.
- **Clothing and cast:** All figures are clothed in ordinary traditional dress; Balarama's bare upper torso is ordinary traditional attire. No exposed or sexualised framing. The cast follows the plan, including Balarama and the weak/fallen Yadava forces.
- **Text/signature artifacts:** None seen. I checked the sky, patterned ground, vegetation, and image corners; no readable text, signature, logo, or watermark is visible.
- **Scene and reference fidelity:** The broken battlefield, Dvaraka wall, face-off between Krishna and Salva, and small translucent Vasudeva illusion follow the stanza 2 plan. Photo 002 is a small colorful aerial clash and broadly matches the Krishna–Salva subject; I used its scene topic, not its vivid palette. No disclosed reference mismatch applies.
- **Character/deity contract:** Krishna reads as deep matte indigo-blue; one adult Krishna is present, with two arms, a low restrained headband/circlet and peacock feather. Balarama is distinct, and Salva is a warm-brown adult king. Skin patches measured directly from the original PNG by channel medians: Balarama chest at `(175,425)` 30×30 px, median RGB `(237.5,148,91)`, R−B `146.5`; Salva forearm at `(1110,370)` 30×30 px, median RGB `(196,101,39)`, R−B `157`; illusory Vasudeva face at `(1355,205)` 25×25 px, median RGB `(206,140,95)`, R−B `111`. Balarama and Salva visibly read orange/copper in these patches; Salva's measured value closely confirms the disclosed forearm finding. This is noted under the accepted standing rule, with no repair recommendation. Krishna cheek blue patch at `(462,277)` 25×25 px measured median RGB `(63,37,33)`, R−B `30`; it reads blue in the image.
- **Verdict: PASS.** The previous lower-right foot cutoff is corrected. No other visible defect meeting the stated needs-fix threshold was found. This verdict is only for the exact candidate checksum above. The artwork remains unapproved.

## Candidate: stanza 11, landscape v005

- **Candidate SHA-256:** `bd39389a84e9c6a335af81d34b062d487a7bcb672ea0e230eb281a8495e82d24` (verified by the supplied `sha256sum -c` list).
- **Inspection finished:** `2026-12-06T17:08:59Z`, read from `date -u` after completing the native and focused-crop inspection of this image.
- **Anatomy:** Bhishma is supported by arrows beneath his body; no arrow pierces his face. His raised and resting arms attach naturally. Krishna stands with two attached arms and two legs; Yudhishthira kneels distinctly, with no visible fused or duplicated figures. No malformed faces or creature anatomy are present. The foreground sages and background ritual figures are small; no visible anatomy is wrong at their native size.
- **Faces:** Bhishma's long white hair and beard, Krishna's calm adult face, and Yudhishthira's distinct face are legible and consistent with their roles. No unapproved face mark is visible on Krishna; his forehead appears bare in the face crop. The orange/copper skin description for Bhishma, Yudhishthira and three foreground sages in the residual manifest is accurate by visual inspection.
- **Hands and feet:** Krishna's two relaxed hands show five digits each. His nearer foot shows five separated toe tips; the rear/profile foot shows three separated toe tips at the visible angle, with the others overlapped by perspective. Both feet are fully inside the frame. The earlier Krishna-foot cutoff is corrected. Bhishma's raised open hand shows five fingers; Yudhishthira's joined hands are correctly posed in prayer, with the digits overlapping naturally. Yudhishthira's two visible feet each show five toes. No visible digit anomaly is present.
- **Clothing and cast:** Bhishma's pale garments cover his body modestly; the bare upper torsos on some sages are ordinary traditional dress. No exposed or sexualised framing. The foreground teaching group and sages follow the plan.
- **Text/signature artifacts:** None seen. I checked image corners, foliage, ground, and water; no readable text, signature, logo, or watermark is visible.
- **Scene and reference fidelity:** The foreground presents Bhishma on the arrow bed, gazing toward Krishna while Yudhishthira kneels nearby. The sages, three ritual horses, coastal road/chariot and distant Dvaraka suggest the planned later events without a second Krishna. Photo 011 depicts Bhishma on the arrow bed with Krishna nearby and clearly matches the stanza topic; the candidate recomposes it in the matte mural treatment.
- **Character/deity contract:** Krishna is deep indigo-blue, in traditional dress, with a bare forehead and no second Krishna. Bhishma is a dignified white-haired elder. Direct skin-only samples from the original PNG: Bhishma face at `(520,415)` 20×20 px, median RGB `(171,100.5,35)`, R−B `136`; Bhishma forearm at `(650,635)` 30×25 px, median RGB `(204,117,46)`, R−B `158`; Yudhishthira cheek at `(1080,365)` 25×20 px, median RGB `(216,123,3)`, R−B `213`; Krishna cheek at `(302,205)` 25×25 px, median RGB `(68,111,186)`, R−B `−118`. Three sampled foreground-sage cheek patches measured R−B `168`, `155.5`, and `164`. The warm human skin reads orange/copper, accurately matching the residual manifest's stated accepted deviation; no repair recommendation is made. Krishna reads blue.
- **Verdict: PASS.** Krishna's previously cut-off foot is now fully within the frame. No other visible defect meeting the stated needs-fix threshold was found. This verdict is only for the exact candidate checksum above. The artwork remains unapproved.

## Recommendation and captain-call inventory

No repair is recommended for either reviewed checksum. Keep both images unapproved pending the separate human art-approval process. The accepted orange/copper skin and disclosed forehead mark are recorded as observations, not independent approval. I found no unresolved question requiring a captain decision; my captain-call inventory is empty.
