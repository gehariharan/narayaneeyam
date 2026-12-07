# Independent visual review: D087 landscape candidates

## Scope and method

I independently inspected the three selected landscape candidates at native size, then enlarged focused crops for faces, hands, feet, and the small shrine figure. I compared each image with its stanza in the frozen D087 plan, its numbered reference photo, and the bound character and series contracts. I did not read prior review records. The candidates and references were read-only; crops and enlargements were written only beneath this worktree's `.review-scratch/d087-review-c/` directory. This review is bound to the exact candidate checksums below and the exact plan and contract bytes whose hashes are recorded here.

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-review-c/expected.sha256'`; all three candidate entries returned `OK`. I ran `sha256sum -c` on `.review-scratch/d087-review-c/contracts.expected.sha256`; all ten frozen contract entries returned `OK`. `identify` reported candidate dimensions of 1672×941 (s008), 1672×941 (s009), and 1670×941 (s010). For focused inspection, I used ImageMagick `magick -crop ... +repage <absolute scratch path>`; all outputs remained under `.review-scratch/d087-review-c/`. Skin values were measured mechanically from the stated image rectangles by taking the median per-pixel R−B difference from ImageMagick's 8-bit RGB output. The visual brown/orange judgment is my direct inspection of those same enlarged image regions.

## Contract and source hashes

The actual hashes below match the expected hashes in the supplied contract list. The final frozen plan hash is the binding plan identity for all three reviews.

| Read-only file | SHA-256 |
|---|---|
| `data/d087-production/review-contract-c/art/plans/d087.json` (final plan) | `88dee24d9fd6c2166ceda220ae5234a548ab001e45a8d6cfdf260c7518f50160` |
| `data/d087-production/review-contract-c/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `data/d087-production/review-contract-c/art/bible/characters/d087-kuchela-wife/character-v001.json` | `6948bc4de2b039804a621b2634a3d564c78b7fc9a8c28d084ef56001030acc91` |
| `data/d087-production/review-contract-c/art/bible/characters/d087-kuchela/character-v001.json` | `4acb5d09246e14ce365700dda3045eed1b92ffa7df3b292d71bf966afcd39f7d` |
| `data/d087-production/review-contract-c/art/bible/characters/d087-wife-friends/character-v001.json` | `f815ec3e0de10175fd065cc58d4295dbc64bae4d3bdb0cbb368ab2adf990d09f` |
| `data/d087-production/review-contract-c/art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `data/d087-production/review-contract-c/art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `data/d087-production/review-contract-c/art/bible/characters/rukmini/character-v001.json` | `eb54e518a1bfe9becd38ee6d4ed53c011960f52efd8b8c5d6d1d355c3ecb1315` |
| `data/d087-production/review-contract-c/art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `data/d087-production/review-contract-c/art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `15/narayaneeyam/content/sources/d087/reference-map.json` | `c871b42fc57aeb5d4466567e73a6239bad64b4d2007449a464c449bf21851612` |
| `15/narayaneeyam/intake/D087/photo-captions.txt` (caption file used by the plan) | `2afa02da9455f280733c2b2564d3895202260bda9b0d9541100a5eace9579af4` |

The brief named `content/sources/d087/photo-captions.txt` for the caption hash, but that path does not exist in the source worktree. The caption file actually present and referenced by the plan and reference map is `intake/D087/photo-captions.txt`; its hash is recorded above. The plan maps s008, s009, and s010 to `intake/D087/008.jpg`, `009.jpg`, and `010.jpg` respectively (`art/plans/d087.json#/stanzas/7..9`; `content/sources/d087/reference-map.json#/images/7..9`). The plan discloses that s009's portrait reference omits the wife-with-friends detail, and that s010's photo depicts an embrace inconsistent with both its caption and canonical stanza. Those disclosed deviations are present in the supplied photos; the candidates were judged against the canonical scene briefs.

## Candidate reviews

### Stanza 8 — landscape candidate v004

- **Candidate:** `artifacts/d087/s008/landscape/candidate-v004.png`
- **SHA-256:** `b36462218105638e4d292eb546183e8795d159f3bc84f926e86a693a8077f6ba` — verified `OK` by the supplied checksum list.
- **Inspection finished:** `2026-12-06T07:58:14 UTC` (`date -u`).
- **Binding plan scene:** `art/plans/d087.json#/stanzas/7` (`concept_id: d087-s008`): one foreground Kuchela, a recollection vignette with Krishna, and the gradually noticed jeweled mansion.

| Area | Findings |
|---|---|
| Anatomy | One foreground Kuchela and one Krishna in the thought/recollection vignette; no accidental duplicate physical person, fused body, or malformed face is visible. Main Kuchela has two attached arms and legs. Both visible feet show five distinct toes each. |
| Faces | Kuchela's face is coherent and contemplative. Krishna's face in the vignette is coherent; the vignette is a memory, not an extra present-time Krishna. No malformed or duplicated face. |
| Hands and feet | Kuchela's chin-touching hand and bag-gripping hand are partly curled/occluded, not open hands with countable digits; no visible digit defect. Krishna's vignette has one visible open hand with four fingers and a thumb. Krishna's feet are hidden by the memory-cloud composition; no visible extremity defect. |
| Clothing and cast | Kuchela wears simple cream cloth and carries a plain shoulder bag; his bare upper torso is ordinary traditional male dress. Krishna wears a muted red-orange wrap and a low circlet with a single upright peacock feather. No sexualized framing or exposed skin beyond ordinary dress. |
| Text/signature artifacts | No readable text, signature, logo, or watermark is visible, including along the ground, foliage, and frame edges. |
| Scene and reference fidelity | The image depicts Kuchela walking home in thought, a Krishna recollection, and the poor-home-to-jeweled-mansion transition. The supplied s008 photo is a palace-only reference; the plan says its caption aligns and the image is contextual. The candidate adds the required canonical figures and transition. |
| Character/deity contract | Krishna has deep matte blue skin, one face, two arms, the required feathered low band, and no visible forehead mark. Kuchela's torso skin patch at source pixels `x=497..534, y=432..459` has median RGB `(191,109,47)` and median R−B `143`. In the full image and crop this reads orange/copper rather than warm brown; the measured value is also at the upper edge of the captain's allowance. This is a visible skin-palette defect. |

**Verdict: needs-fix.** Redraw the human skin to read as warm brown; the observed copper-orange torso patch is at `(497,432)–(534,460)` in the 1672×941 candidate and is readily visible at full-image scale.

### Stanza 9 — landscape candidate v004

- **Candidate:** `artifacts/d087/s009/landscape/candidate-v004.png`
- **SHA-256:** `7c7911504c165fadbca0d1677685c092b1d1bd00f4b1b3b8742f2b0ad2af2986` — verified `OK` by the supplied checksum list.
- **Inspection finished:** `2026-12-06T07:59:04 UTC` (`date -u`).
- **Binding plan scene:** `art/plans/d087.json#/stanzas/8` (`concept_id: d087-s009`): Kuchela enters the transformed home and sees his jeweled wife among two or three distinct friends.

| Area | Findings |
|---|---|
| Anatomy | Kuchela, his wife, and three friends are present with connected limbs. Kuchela's and the women's feet are fully in frame. No fused bodies or malformed faces. The three friends form a near-duplicate group: their faces, dark hair/bun arrangement, and jasmine placement are effectively repeated, with sari colors and gestures doing most of the separating. The repeated identities are noticeable in the full image and conflict with the requirement for visibly different faces and hair arrangements. |
| Faces | Faces are individually formed, but the three friends at approximately `x=1000..1515, y=150..270` repeat the same face and hair design. A black forehead dot with a short ochre stroke is visible on the green-sari friend around `x=1015..1025, y=180..192`; this forehead mark is not disclosed by the plan or friend character contract. |
| Hands and feet | The open gesturing hands of the green- and blue-sari friends each show four fingers and a thumb. The other visible hands are clasped, overlapped in the greeting, or held against the body; no malformed digit is visible. The two feet of Kuchela, the wife, and each of the three friends show five toe marks apiece; no foot is cut off. |
| Clothing and cast | Kuchela's simple cream dhoti and shoulder cloth and the women's modest saris are appropriate. The wife's restrained painted ochre jewelry and the friends' jewelry suit the prosperous-home scene. No sexualized framing. The cast includes the required wife and three friends. |
| Text/signature artifacts | No readable text, signature, logo, or watermark is visible, including floor and corners. |
| Scene and reference fidelity | The candidate shows Kuchela at the threshold facing his newly prosperous wife, with friends inside. The mapped `009.jpg` is a portrait of a couple walking in a palace and does not clearly show friends; that reference omission is explicitly disclosed in `art/plans/d087.json#/stanzas/8` and is present. The candidate correctly supplies the canonical wife-with-friends detail. |
| Character/deity contract | Skin-only patches read orange/copper. Kuchela's upper-arm patch at `x=330..359, y=340..374` has median RGB `(194,103,39)` and median R−B `155`; the wife's cheek patch at `x=570..586, y=214..228` has median RGB `(206,114,45)` and median R−B `161`. Both exceed the stated ceiling and visibly read copper-orange. The friends do not have sufficiently distinct face/hair designs as required by their contract. |

**Verdict: needs-fix.** Repaint the human skin as warm brown, redraw the three friends with distinct faces and hair arrangements, and remove the undisclosed forehead mark (green-sari friend, approximately `(1015,180)–(1025,192)`). The repeated friend faces/hair and orange skin are visible in the full image; these are not miniature-scale ambiguities.

### Stanza 10 — landscape candidate v004

- **Candidate:** `artifacts/d087/s010/landscape/candidate-v004.png`
- **SHA-256:** `751af0e51736c9bf0d52d077433c6edcd243fd59844d67d59a473a5cfb7adeea` — verified `OK` by the supplied checksum list.
- **Inspection finished:** `2026-12-06T07:58:20 UTC` (`date -u`).
- **Binding plan scene:** `art/plans/d087.json#/stanzas/9` (`concept_id: d087-s010`): Kuchela in a jeweled hall in quiet devotion before a static, unlettered Krishna shrine image; no physical embrace or second Kuchela.

| Area | Findings |
|---|---|
| Anatomy | One mature Kuchela sits in prayer; no second physical Kuchela or fused person is present. His visible limbs connect naturally. His two feet are visible with five toes each. The small shrine Krishna has one face, two arms, and two legs; his small digits and toes are below reliable resolution at the figure's pixel size, which is an observation, not a defect. |
| Faces | Kuchela's face is coherent and serene. The shrine icon's face is recognizable and proportionate at native scale. A distinct small dark forehead fleck is visible on the Krishna icon around source pixels `x=1398..1415, y=270..284`; the adult Krishna contract requires a bare, unmarked forehead, and the plan does not disclose this mark. |
| Hands and feet | Kuchela's palms are joined in prayer, not open; no visible digit error. The icon has a raised blessing hand, but individual digits are too small to resolve at its native pixel size; no visible error at that scale. Kuchela's feet are visible, uncropped, with five toes each. |
| Clothing and cast | Kuchela's cream dhoti and plain shoulder cloth are modest; his bare upper torso is ordinary traditional dress. The shrine Krishna wears a yellow dhoti and orange wrap with restrained painted ochre ornaments. The shrine is a static icon, as the scene brief requires, rather than a second physical person. |
| Text/signature artifacts | No readable text, signature, logo, or watermark is visible. The shrine contains no lettering. |
| Scene and reference fidelity | The candidate shows a quiet devotional ending in a jeweled hall, with a small Krishna shrine and open garden doorway; it does not depict the embrace in `010.jpg`. The final plan and reference audit disclose that the photo depicts an embrace inconsistent with the caption and canonical stanza; this mismatch is present in the reference and the candidate follows the verse-led plan. |
| Character/deity contract | Kuchela skin at cheek patch `x=538..555, y=278..293` has median RGB `(186.5,102.5,38)` and median R−B `149`; his upper-arm patch `x=445..472, y=420..451` has median RGB `(190,104,40)` and median R−B `149`. Both patches visibly read orange/copper and exceed the captain's approximate 140–145 allowance. The shrine Krishna is deep matte blue with the correct two-arm iconography, but has the undisclosed forehead fleck described above. |

**Verdict: needs-fix.** Redraw Kuchela's visible skin to read warm brown and remove the shrine icon's forehead fleck at approximately `(1398,270)–(1415,284)`. Both issues are visible in enlarged detail; the skin palette is apparent at full-image scale. The shrine icon's small digits are not a defect because they cannot be resolved at native size.

## Recommendation and approval state

All three exact candidate versions need revisions for the cited visible defects. Keep these versions and references unchanged; create new candidate versions, then obtain a fresh exact-checksum review against the then-current plan and contracts. This independent review does not approve any artwork and does not change an approval manifest. Captain-call inventory for this review is empty: the pending art approval remains the standing state, and this report raises no separate captain decision.

## Evidence commands

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d087-review-c/expected.sha256'` — all three candidate lines `OK`.
- `sha256sum -c '<worktree>/.review-scratch/d087-review-c/contracts.expected.sha256'` — all ten frozen plan/contract lines `OK`.
- `sha256sum <reference-map.json> <intake/D087/photo-captions.txt>` — hashes recorded above; the requested source-path caption file was absent.
- `identify <candidate-v004.png>` — dimensions recorded above.
- `magick <candidate-v004.png> -crop '<width>x<height>+<x>+<y>' +repage <absolute .review-scratch output>` — native-resolution detail crops; enlarged shrine and friend-face views used point interpolation and were also stored only under `.review-scratch/d087-review-c/`.
- `date -u '+%Y-%m-%dT%H:%M:%S UTC'` — separate completion times recorded for each candidate.
