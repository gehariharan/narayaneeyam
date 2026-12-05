# Independent D075 landscape candidate review

## Scope and method

I independently reviewed three selected candidate files at native size (each is 1672×941) and in focused crops I made under `.review-scratch/`. I compared each separately with its stanza in the frozen production plan, the listed character/series contracts, its mapped numbered intake photo, and the chapter stanza. I did not read earlier review records. I did not edit candidates, masters, project files, or approval manifests. All three remain unapproved; this review does not confer artwork approval.

The frozen plan maps stanza 5 to `intake/D075/005.jpg`, stanza 6 to `006.jpg`, and stanza 7 to `007.jpg`; its assessments and caption anchors are at `art/plans/d075.json:401-417`, `:457-474`, and `:514-532`. The chapter stanza records and commentary provenance are at `content/daskams/d075.json:84-89`, `:101-106`, and `:118-123`. The reference map confirms the same numbered mapping at `content/sources/d075/reference-map.json:56-82`. The local and OneDrive copies of all three numbered photos have matching SHA-256 values, shown below. The captions identify the corresponding numbered scenes at `intake/D075/photo-captions.txt:29-47`.

The requested `content/sources/d075/photo-captions.txt` path does not exist. The source caption file is at the plan- and reference-map-specified `intake/D075/photo-captions.txt`; its actual hash is recorded below. The map and caption hashes bind this report to the files I read.

## Checksum and source evidence

Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d075-review-b/expected.sha256'`. All three candidate lines returned `OK`; there were no failed lines. The contract hashes were computed from the exact frozen files with Python `hashlib.sha256`, and every actual hash matches the task's expected value. Candidate files were also hashed independently in that same read-only inventory.

| Candidate | SHA-256 | Native dimensions | Mapped photo SHA-256 (local and OneDrive) |
|---|---|---:|---|
| `artifacts/d075/s005/landscape/candidate-v003.png` | `b88b9b1478d2bc24a296240395e5b0495371f7d64db5abcb64fbf410390639cf` | 1672×941 | `319b91745a6e8bd20d8805189cba9ad7e20981e32791937d6a4e1b7d3bef1460` |
| `artifacts/d075/s006/landscape/candidate-v005.png` | `6d2e6f8c6db53bcb99d956c2a84179f56058ad4b31fbaf28f9f75dca3dfbcf2c` | 1672×941 | `3df5ad413d81325b437e336068bbd80283ae3889f58502119e0448b7d2866fa0` |
| `artifacts/d075/s007/landscape/candidate-v005.png` | `38ce08a2fe9beebc68a366c48b41281c50c415915bb23653ef2f0634ded9f11f` | 1672×941 | `48ae363e7201cdc670fa0caba2fded7f426408ebfb16875a03ed9032cec01ed2` |

Source hashes:

- `content/sources/d075/reference-map.json`: `0eb70781dfeae98ada6ba54894b1bea46dcaf127716fbe5cbb87d14f006381f3`
- Requested `content/sources/d075/photo-captions.txt`: absent.
- Read `intake/D075/photo-captions.txt`: `0aa887ec015d3937572e11792b970b47f13c01ab735704f06af3fc4db794fda8`

### Frozen contract file hashes actually read

Root: `/home/gehariharan/firstmate-narayaneeyam-mate/data/d075-production/review-contract-b/`

| Contract file | Actual SHA-256 |
|---|---|
| `art/plans/d075.json` | `387bb9cadd0dc277280ded32b65681b550a5d2f05e17bb7b53617984e8941bf4` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` |
| `art/bible/characters/d075-chanoora/character.json` | `995d1d5552270ce7d9da235826dc80390e22053d2aab43975511c9b24002c120` |
| `art/bible/characters/d075-mushtika/character.json` | `84ea9e293f5623f4613294237f314ea9a15c789f2bf66c36f06b80fe578b947e` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/kuvalayapida/character.json` | `d4a64b51bb346ace041b55ad852e7a7223d0473d5085c05c5e47f18b3758ff35` |
| `art/bible/characters/uddhava/character.json` | `97924a85d0def63e4b0de7d0ee8e6573269324a3796e6faed859b3fd25560ab9` |
| `art/bible/characters/ugrasena/character.json` | `715d8a8b6722d40f91e0706d3e710ca0196d7bd6a8027486f474eafa9e738cd2` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

## Image-specific findings

### Stanza 5 — v003

- **Inspection finished (UTC):** `2026-12-04T09:46:34Z`
- **Verdict:** **needs-fix**
- **Anatomy:** At native size and in the left/right crowd, all people are distinct. Krishna has one face, two attached arms and two legs. No extra, missing, fused or duplicated body parts or malformed faces are visible.
- **Faces, hands and feet:** Krishna’s relaxed left and right hands each show five digits; both visible feet show five toes. The devotees’ joined prayer hands are legible at native size with no visible digit defect. No crowd feet are prominent enough to count; no miniature-detail defect is inferred.
- **Clothing and cast:** The scene has Krishna, gopa/arena visitors and a woman in ordinary traditional draping. Bare male upper torsos are ordinary dress. No sexualised framing or exposed skin beyond ordinary dress.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark is visible. I checked the ground, foliage, and corners.
- **Scene and reference fidelity:** Photo `005.jpg` is the mapped #5 close-up of Krishna; the plan explicitly treats it as contextual rather than a literal group layout. The candidate follows the canonical crowd recognizing Krishna and joyfully recalling his deeds. The reference depiction is not copied as the scene.
- **Character/deity contract:** Krishna reads as a youthful deep-blue cowherd with curly hair, yellow dhoti, red-orange shawl, one low band and one upright peacock feather; no tall crown or disallowed forehead mark is visible. A skin-only cheek patch at candidate pixels `x=478..501, y=326..345` has median `R−B = 151` (R median 191.5, B median 41). The humans’ skin visibly reads copper/orange rather than warm brown, and 151 exceeds the captain’s ~140–145 ceiling. This is the defect: the orange-brown skin is prominent across the crowd, including the central and right-side faces and torsos, and is visible in the full image.

### Stanza 6 — v005

- **Inspection finished (UTC):** `2026-12-04T09:47:56Z`
- **Verdict:** **needs-fix**
- **Anatomy:** The two wrestling pairs are separately legible: Chanoora with Krishna on the left, Mushtika with Balarama on the right. No malformed face, duplicated person, or clear extra/fused limb is visible in the native image or pair crops. Their overlapping grappling arms remain attributable to the correct bodies.
- **Faces, hands and feet:** Krishna’s visible open hand has five digits; the other prominent hands are gripping or clasping, with no visible extra/missing digit. Krishna’s two feet and the fully visible main-wrestler feet show five toes each where individually resolved. Balarama’s right foot reaches the right frame edge and is cut at approximately `x=1658..1671, y=785..825`; its outer contour/toes are truncated, so a complete count is impossible. This is the defect: the rightmost main figure’s foot is visibly clipped by the frame. Spectator digits are too small for useful toe/finger counting and are not treated as defects.
- **Clothing and cast:** Traditional modest wrestling cloth and ordinary bare male torsos. Kamsa’s crown belongs to Kamsa, not Krishna. No sexualised framing.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark is visible; floor and corners are clear.
- **Scene and reference fidelity:** Photo `006.jpg` shows the wrestling. Candidate pairings agree with the plan and stanza; the arena and audience are coherent and independently composed.
- **Character/deity contract:** Krishna is deep matte blue with the youthful cowherd clothing and low feather band; his small pale forehead mark reads as a traditional U-shaped mark, which is allowed. Balarama is distinct from Krishna and wears blue-hued cloth; the wrestlers have distinct muted wrestling cloth. A skin-only patch on Chanoora’s shoulder at `x=340..374, y=250..284` has median `R−B = 129`; it reads warm brown. No skin-color failure was observed. The frame-edge foot crop remains a needs-fix even though the rest of the scene passes these checks.

### Stanza 7 — v005

- **Inspection finished (UTC):** `2026-12-04T09:51:10Z`
- **Verdict:** **needs-fix**
- **Anatomy:** Krishna, the fallen wrestler, Balarama and the airborne wrestler are visually distinct, with connected limbs and no clear extra/missing/fused limb, duplicate person or malformed face. The fallen wrestler has no graphic injury or blood.
- **Faces, hands and feet:** The fallen wrestler’s two open hands each show five digits; the airborne wrestler’s raised and extended open hands each show five digits; Krishna’s open hand on the fallen wrestler shows five. The visible large-figure feet are connected and proportionate; the flying/background wrestlers are too small for reliable toe counts at native size, an observation only.
- **Clothing and cast:** Ordinary traditional wrestling cloth and bare male torsos. Krishna’s painted ochre necklace, armlets, earrings and wrist ornaments stay within the allowed ornament family; his headwear is one low band and one feather, not a tiered crown. No exposed skin beyond ordinary dress.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark is visible; I checked ground and image edges.
- **Scene and reference fidelity:** Photo `007.jpg` and its #7 caption show the defeats and fleeing wrestlers; the candidate uses a matte mural style and includes fleeing wrestlers. However, the plan requires Krishna bringing Chanoora down while Balarama stands over defeated Mushtika (`art/plans/d075.json:514-532`). In the candidate region `x≈850..1530, y≈150..700`, Balarama is still gripping and throwing an airborne wrestler; he is not standing over a defeated Mushtika. The separate wrestler on the ground is the one Krishna attends to. The required completed Balarama/Mushtika defeat is absent, a clear scene-plan omission.
- **Character/deity contract:** Krishna reads as deep blue, youthful, and in the established yellow/red-orange clothing with the low feather band; no disallowed forehead mark is visible. A skin-only patch on Balarama’s upper arm at `x=1060..1089, y=320..349` has median `R−B = 165` (R median 227, B median 62). Human skin visibly reads orange/copper, and 165 exceeds the ~140–145 ceiling. This color defect is prominent across the large Balarama and wrestler skin areas in the full image.

## Measurement and scratch evidence

Skin measurements were made on RGB pixel data exported from the unmodified candidate with ImageMagick `magick <candidate> -crop <WxH+X+Y> +repage -depth 8 RGB:-`; Python computed the median of per-pixel red-minus-blue values. Patch coordinates and values are recorded in each image section. The focused crops and samples are under the absolute worktree path `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/.review-scratch/`, including `s005-left-crowd.png`, `s005-krishna.png`, `s005-right-crowd.png`, `s005-face.png`, `s005-reference.png`; `s006-left-pair.png`, `s006-right-pair.png`, `s006-right-edge-foot.png`, `s006-krishna-face.png`, `s006-reference.png`; and `s007-balarama-air-wrestler.png`, `s007-fallen-chanoora.png`, `s007-krishna-face.png`, `s007-reference.png`. All crops were written to scratch; source images were not modified.

Commands/evidence: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d075-review-b/expected.sha256'` returned three `OK` lines; `magick identify` returned `1672x941` for each candidate; Python `hashlib.sha256` recorded the frozen-contract and reference-map hashes above; `sha256sum` on the OneDrive mapped photos matched the local photos exactly. Full native images and the listed focused crops were visually inspected separately, and `date -u` was run immediately after each image review to record the three distinct finish times above.

## Recommendation and captain-call inventory

Request new versions for all three selected candidates: correct stanza 5 and 7 human skin so it visibly reads warm brown and stays within the bound R−B ceiling; recompose stanza 6 with the complete Balarama foot inside the frame; and make stanza 7 show Balarama standing over defeated Mushtika as the plan specifies. Keep the current files and every artwork unapproved.

Captain-call inventory raised by this review: **empty**. The existing pending art-approval state is standing state, not a decision raised by this review.
