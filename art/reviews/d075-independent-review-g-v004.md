# Independent visual review — Daskam 75

This is an independent, read-only visual review of the two assigned landscape candidates. I reviewed the exact candidate files individually at native resolution, then made and inspected focused scratch crops for faces, hands, feet, torsos, and the arena group. Crop and enlargement files are only in this worktree's `.review-scratch/`; no candidate, source, contract, project file, approval manifest, or image was changed. Neither verdict is artwork approval.

## Checksum binding and review inputs

The supplied list was checked with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d075-review-g/expected.sha256'
```

Both lines passed (`OK`): S001 v008 `a4aca1b9d2bd621df6c652134d610b708566937e11aa7ce1c68f7e6963e28ca9`; S007 v007 `8410492d288b122fa024584899ab6ed813728d039d195c89ce600104abb58c71`.

The actual SHA-256 values of every frozen contract file read are recorded below. They match the expected values in the task brief. The exact plan bytes reviewed have SHA-256 `387bb9cadd0dc277280ded32b65681b550a5d2f05e17bb7b53617984e8941bf4`. Both plan entries map the numbered reference photo to the same numbered stanza: S001 → `intake/D075/001.jpg`; S007 → `intake/D075/007.jpg`. The map file hash is `0eb70781dfeae98ada6ba54894b1bea46dcaf127716fbe5cbb87d14f006381f3`. The worktree's `content/sources/d075/photo-captions.txt` does not exist; I read the mirrored file at `/home/gehariharan/OneDrive/Pictures/Narayaneeyam Studio/intake/D075/photo-captions.txt`, whose hash is `0aa887ec015d3937572e11792b970b47f13c01ab735704f06af3fc4db794fda8`. The numbered references in the worktree and OneDrive copies hash identically: `001.jpg` `50a3b030cff9b9c6d0674eafb1968272db3f63e9dbc567b23147c07d58546d6b`; `007.jpg` `48ae363e7201cdc670fa0caba2fded7f426408ebfb16875a03ed9032cec01ed2`.

The plan entries call for the arena entrance with living Kuvalayapida and Kamsa in the raised gallery (S001), and for Krishna bringing Chanoora down, Balarama over Mushtika, and wrestlers fleeing (S007). Both supplied images depict those planned moments. The mapped #1 and #7 captions broadly agree with the respective scenes; no disclosed stanza/reference mismatch applies to these two. The canonical chapter source is `content/daskams/d075.json`. The exact plan's landscape candidate fields still name v005 for both stanzas; the assigned review targets here are the separately identified v008 and v007 candidates, reviewed against the plan bytes above.

Commands/evidence used: `sha256sum -c` on the supplied list; `sha256sum` on the candidate, frozen contract, reference-map, caption, and numbered reference files; `cat`/`jq` on the plan, chapter source, reference map, series bible, amendment, and applicable character sheets; `magick identify` and `magick -crop ... -resize ...` to inspect native-size details in `.review-scratch/`; and `magick ... -depth 8 txt:-` parsed with Python standard-library `statistics.median` to calculate skin-only channel medians. The inspected full images were 1672×941 pixels (S001) and 1671×941 pixels (S007).

### Frozen contract hashes

| Contract file | SHA-256 |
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

## S001 — candidate v008 landscape

- **Candidate:** `artifacts/d075/s001/landscape/candidate-v008.png`
- **Verified SHA-256:** `a4aca1b9d2bd621df6c652134d610b708566937e11aa7ce1c68f7e6963e28ca9`
- **Finished inspecting (UTC):** `2026-12-04T11:58:47Z`
- **Anatomy:** Krishna and Balarama each read as one youthful human with one head, two attached arms, and two legs. The elephant reads as one coherent animal with one head/trunk, two tusks, and four legs. No visible duplicate or fused figure. The full elephant remains in frame.
- **Faces:** Krishna and Balarama have legible, distinct faces. Krishna has the small traditional U-shaped namam allowed by the bound v002 character contract. No malformed face or undisclosed face mark observed.
- **Hands/feet:** Both brothers' hands are closed fists, so individual digits are not clearly exposed for counting. Four visible feet (two per brother) each show five toe marks in the close views. No visible extra or fused digit.
- **Clothing and cast:** Traditional modest dhotis and shoulder cloths; bare male upper torsos are ordinary traditional dress. Kamsa is present as a small gallery figure. No sexualized framing or problematic cast duplication.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or border observed in the sky, ground, plants, arena, or corners.
- **Scene/reference fidelity:** Matches the planned arena gateway confrontation: one agitated living elephant blocks the entrance, the brothers stand together, and Kamsa watches from the raised gallery. The mapped #1 photo and caption support this scene; the composition is independently arranged.
- **Character/deity contract:** Krishna's deep matte blue skin, yellow dhoti, muted red-orange shawl, curls, low band and upright feather are consistent with the bound character sheet. Balarama's skin fails the warm-brown rule both visually and numerically. Three skin-only patches on Balarama produce median RGB / R−B: chest box `(238,420,28,28)` `(207,122,62)` / **145**; upper arm `(150,455,24,24)` `(211,126,64)` / **147**; face `(244,318,20,20)` `(211,125,64)` / **147**. These patches are skin interiors, not clothing or contour. In the full image he reads as orange/copper rather than natural warm brown; the values also exceed the plan's roughly 140 target (and two exceed 145). This is a viewer-noticeable contract failure.
- **Verdict: needs-fix.** Redraw Balarama's skin to visibly read as warm brown.

## S007 — candidate v007 landscape

- **Candidate:** `artifacts/d075/s007/landscape/candidate-v007.png`
- **Verified SHA-256:** `8410492d288b122fa024584899ab6ed813728d039d195c89ce600104abb58c71`
- **Finished inspecting (UTC):** `2026-12-04T12:01:12Z`
- **Anatomy:** The planned pairs and poses are legible: Krishna brings Chanoora down, Balarama stands over Mushtika, and three small wrestlers flee. Both wrestlers remain clothed in ordinary wrestling garments; no graphic injury, blood, or accidental duplicate is visible. A clear digit defect is described below.
- **Faces:** Krishna and Balarama have legible faces; both fallen wrestlers have distinct, readable faces. No malformed face or accidental duplication observed. Krishna's U-shaped forehead mark is permitted under the bound v002 contract.
- **Hands/feet:** The hand at the lower right belongs to **Mushtika**, connected to his arm from the shoulder on the right side of the image. It is distinct from **Chanoora's** separate open hand at the lower left. In the focused crop of the Mushtika hand (source region approximately x=1330–1430, y=770–825), four fingers are visible and there is no visible thumb. The hand rests on the floor and is large/clear enough that the missing thumb is a noticeable anatomy defect; do not count Chanoora's hand as Mushtika's. Balarama's two visible hands show five digits each; his two feet show five toes each. Krishna's two visible feet show five toes each. Chanoora's separate floor hand shows five digits, and his two visible feet show five toes each. Mushtika's two visible feet show five toes each. Tiny fleeing background figures are too small for digit resolution, an observation only.
- **Clothing and cast:** Krishna wears traditional dhoti and shawl with painted ochre ornaments; the necklace, armlets, wrist ornaments, and low feather band are not palace-like regalia. The bare upper torsos and simple garments on the wrestlers and Balarama are ordinary traditional dress. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or border observed in the mural, floor, or corners.
- **Scene/reference fidelity:** The full arena scene follows the plan and the mapped #7 photo/caption: the two defeats are shown without graphic injury and wrestlers flee in the background. The reference assessment asks for less crowded overlap than the photo; the candidate's central figures remain separable and the action is readable.
- **Character/deity contract:** Krishna's indigo skin, allowed small U-shaped namam, youthful face, low feather band and matte ochre ornament are consistent with the bound contract. Warm-human skin is required for the wrestlers and Balarama. Balarama reads orange/copper; skin-only median RGB / R−B is chest box `(1125,245,28,28)` `(213,125,65)` / **148**, and upper arm `(1030,300,24,24)` `(212,124,64)` / **148**. These both exceed the roughly 140 target and visibly read orange/copper, rather than warm brown. Chanoora `(790,760,28,28)` measures `(188,105,50)` / **138**; Mushtika `(1360,700,28,28)` measures `(179,98,45)` / **134** and both read brown. Balarama's skin is therefore a second clear contract failure in this candidate.
- **Verdict: needs-fix.** Redraw Balarama's skin to read as warm brown and correct Mushtika's visible floor hand to show a thumb and four fingers.

## Recommendation and inventory

Both candidates are unapproved and need revision before they can pass this review. The S001 defect is Balarama's orange/copper skin; the S007 defects are Balarama's orange/copper skin and Mushtika's missing visible thumb. I found no unresolved choice requiring a captain decision, so the review's captain-call inventory is empty. The pending captain art approval remains the standing state; this independent review neither raises a new captain call nor approves art.
