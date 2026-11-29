# Independent visual review — Dasakam 51, stanza 6

Reviewed one landscape candidate at native resolution and in focused scratch crops. The candidate and source references were read-only. Crops and enlargements were written only beneath `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/1/narayaneeyam/.review-scratch/d051-s006-v019/`; no art, source, or approval files were changed. No artwork approval is conferred. **Captain-call inventory: empty**; the pending captain art approval remains the standing state and this review raises no captain decision.

## Integrity and review basis

At `2026-11-28T21:27:09Z`, `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d051-review-i/expected.sha256'` returned `OK` for every listed file (candidate, reference map, captions, frozen plan, series bible, and all listed character contracts/amendment). The candidate was separately hashed again after inspection; it remains `54831b938da6ef916bad563d67637368df2b1b0d5b9bf0ca88266c628f72fa02`. The exact plan hash is recorded below and is the frozen plan reviewed here.

| Read-only contract or mapping file | SHA-256 |
|---|---|
| Frozen `art/plans/d051.json` | `da4f1ee31e99156c8638f1774f74bd83213a8cb39942b77235c57ea4d2d855ca` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| Frozen `art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| Frozen `art/bible/characters/d051-aghasura/character.json` | `82803d614431d3ee0abba43124e81f4ed030fc3b0881a55847339a33eb8b9f0f` |
| Frozen `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Frozen `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Frozen `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| Frozen `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Frozen `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d051/reference-map.json` | `930f31bc3a4fc017156ee92c63e938a011a26adb27bc516c5ae1660e9f0ad282` |
| `intake/D051/photo-captions.txt` | `24ecea4d23018284ead9c6b22d0c209a8354dda99513d21ca681efba1236ab82` |

The plan maps stanza 6 to `intake/D051/006.jpg` and says the photo is contextual only. The reference-map entry records its disclosed partial alignment: the photo shows Krishna at the giant snake mouth but does not clearly show throat constriction or safe herd emergence. That disclosed gap is present in the photo. The candidate was judged against the full plan and character contracts, not copied from the photo. Source evidence: frozen plan `art/plans/d051.json:257-283`; reference-map entry `content/sources/d051/reference-map.json:78-88`; stanza content `content/daskams/d051.json:68-75`.

Commands and inspection: verified the supplied list with `sha256sum -c` (all `OK`); recorded actual frozen-file hashes with `sha256sum`; checked candidate/reference dimensions with `identify` (candidate 1672×941, reference 1073×1333); inspected both complete images and candidate detail crops with `magick` and the image viewer. Focus crops included Krishna’s face, both hands, both feet, the serpent neck, and the cowherd group. Skin-only patch medians were computed mechanically from 24×24 RGB patches extracted from the candidate; coordinates below are source-image pixels, origin top-left. I also inspected the plan stanza and source stanza JSON and compared relevant contract text. No producer review or prior review record was consulted.

## Candidate review

**Candidate:** `artifacts/d051/s006/landscape/candidate-v019.png`  
**Stanza/version:** Dasakam 51, stanza 6, landscape v019  
**Review time:** 2026-11-28T21:27:09Z  
**Verified SHA-256:** `54831b938da6ef916bad563d67637368df2b1b0d5b9bf0ca88266c628f72fa02`

- **Anatomy:** Krishna has one face, two attached arms and two legs; the boys and calves read as separate, connected figures. The serpent has one coherent head and connected body, with a cracked neck area. No duplicated person, fused body, extra limb, malformed creature anatomy, or frame-cut face/extremity is visible. The small hand/foot details were inspected enlarged: Krishna’s viewer-right open hand shows four fingers plus thumb (5); the viewer-left hand has four fingers discernible while the mouth lining overlaps the thumb side. The left foot shows five toes; four toe tips are clearly distinguishable on the viewer-right foot where the toes overlap in the painting. No visible limb or digit is malformed.
- **Faces:** Krishna’s youthful face is coherent. The four cowherd boys have distinct, readable faces; no malformed or repeated face is apparent.
- **Hands/feet:** In addition to the counts above, the boys’ visible gestures and running limbs appear connected and plausible at the inspected scale. Their smaller toes and some finger separations are less distinct than Krishna’s; there is no visible wrong digit at that scale.
- **Clothing and cast:** Krishna wears a yellow dhoti and muted red-orange shoulder cloth, with a low band and one upright peacock feather. The boys wear modest traditional wraps; their bare male upper torsos are ordinary traditional dress. The depicted cast is one Krishna, four boys, two calves, and one serpent. No exposed or sexualized framing is visible.
- **Text/signature artifacts:** No readable text, caption, signature, logo, watermark, or border is visible. I checked the corners, grass, snake, and ground at full size and in crops.
- **Scene and reference fidelity:** The composition shows Krishna filling the serpent’s mouth/throat space, a visibly cracked neck, and boys and calves emerging safely from the open mouth. It conveys the planned release without gore. The reference photo’s disclosed mismatch/omission is present: it lacks clear throat constriction and safe emergence; the candidate supplies those required scene elements. The image remains a contextual re-composition rather than a copy of the photo.
- **Character/deity contract:** Krishna’s matte blue skin, youthful face, two-arm form, clothing, and simple feather band match the stanza plan. However, a small amber vertical streak is visible at approximately source pixels x458–470, y240–257 on his forehead. It is a single straight fleck, not a bare forehead or a clearly U-shaped namam; the bound v002 contract allows only a bare forehead or small traditional U-shaped mark (plan `d051.json:282`; character contract `character-v002.json:11,48`). This is a visible undisclosed character mark and is a genuine defect. The cowherd-boy contract requires warm medium-brown skin that reads brown rather than orange (`characters/d046-cowherd-boys/character.json:13`). Skin-only 24×24 patches gave these median R−B values: boy 1 upper torso at (885,565), **143.5**; boy 3 upper torso at (1285,585), **146**; boy 4 upper torso at (1515,580), **144**. The skin reads orange/copper in the enlarged group crop rather than warm brown, and one measured patch exceeds the captain’s approximately 140–145 ceiling. This is an additional genuine contract defect. The amendment’s appearance and measurement rules are at `series-amendment-v001.json:8-13`.

**Verdict: needs-fix.** The verdict is bound only to the exact candidate SHA-256 above. The forehead streak is visible on Krishna’s face and violates the explicitly permitted forehead forms; the orange/copper cast of the boys’ skin also violates their warm-brown contract. A corrected candidate should remove the streak and render the boys’ skin as visibly warm brown, then receive a new exact-checksum review. This is a review finding only; the artwork remains unapproved.
