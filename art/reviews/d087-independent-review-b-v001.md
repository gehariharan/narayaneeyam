# D087 selected landscape candidate review

## Scope and method

I independently inspected the three selected v004 landscape candidates against the frozen D087 plan, its bound series and character contracts, the chapter text, and the mapped reference photos. I viewed each full 1672 × 941 candidate and inspected enlarged detail crops made from the read-only originals. All scratch crops were written under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/19/narayaneeyam/.review-scratch/`; no candidate, reference, plan, contract, or approval file was changed.

The provided candidate checksum file was checked verbatim:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d087-review-b/expected.sha256
artifacts/d087/s005/landscape/candidate-v004.png: OK
artifacts/d087/s006/landscape/candidate-v004.png: OK
artifacts/d087/s007/landscape/candidate-v004.png: OK
```

The files are each 1672 × 941 (`identify -format '%f %wx%h\\n'`). I used `magick` with explicit output paths only beneath `.review-scratch/` for detail crops and `view_image` on the full images, references, and crops. Skin measurements below are medians of pixelwise R−B differences in the stated skin-only patches, sampled from the native candidate bytes. Review times were read separately with `date -u` when inspection of each image was complete.

## Contract and source byte checks

The ten frozen contract files were hashed from the exact paths below and compared programmatically to the expected SHA-256 values in the task brief. All matched; these are the actual hashes of the files read:

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d087.json` | `88dee24d9fd6c2166ceda220ae5234a548ab001e45a8d6cfdf260c7518f50160` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d087-kuchela-wife/character-v001.json` | `6948bc4de2b039804a621b2634a3d564c78b7fc9a8c28d084ef56001030acc91` |
| `art/bible/characters/d087-kuchela/character-v001.json` | `4acb5d09246e14ce365700dda3045eed1b92ffa7df3b292d71bf966afcd39f7d` |
| `art/bible/characters/d087-wife-friends/character-v001.json` | `f815ec3e0de10175fd065cc58d4295dbc64bae4d3bdb0cbb368ab2adf990d09f` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/rukmini/character-v001.json` | `eb54e518a1bfe9becd38ee6d4ed53c011960f52efd8b8c5d6d1d355c3ecb1315` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The plan bytes reviewed are bound by hash `88dee24d…f50160`. The plan maps stanzas 5, 6, and 7 to `intake/D087/005.jpg`, `006.jpg`, and `007.jpg` respectively (`art/plans/d087.json`: stanza 5 at lines 263–310, stanza 6 at 312–359, stanza 7 at 361–407). The reference map records those same paths and their hashes (`content/sources/d087/reference-map.json`: lines 56–64, 67–75, and 78–86); each local photo’s SHA-256 matched the map, and each corresponding OneDrive photo was byte-identical to local intake.

Source hashes:

- `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/content/sources/d087/reference-map.json`: `c871b42fc57aeb5d4466567e73a6239bad64b4d2007449a464c449bf21851612`.
- The requested `content/sources/d087/photo-captions.txt` does not exist in that checkout. The captions used by the plan are at `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/intake/D087/photo-captions.txt` (also present at the same OneDrive intake path), SHA-256 `2afa02da9455f280733c2b2564d3895202260bda9b0d9541100a5eace9579af4`.

Relevant contract references: series style, no-border/full-bleed rule, and global text/signature prohibitions are in `art/bible/series.json` lines 3–14, 20–27, and 48–61. The captain skin amendment sets approximately 140 as the upper R−B guide only when skin still reads warm brown (`series-amendment-v001.json` lines 8–16). Kuchela’s skin and digit rules are in his contract lines 13–15. Adult Krishna’s indigo, bare-forehead, and anatomy rules are in `krishna-dwaraka-adult/character-v001.json` lines 15–21. Young Krishna’s deep-blue skin and optional small U-shaped mark are in `krishna-vrindavan-youth/character-v002.json` lines 8–13. The plan documents the stanza 7 reference mismatch at lines 36–43 and requires a quiet departure at lines 361–400. The canonical stanza records are `content/daskams/d087.json` lines 84–99, 101–116, and 118–133.

## Candidate reviews

### Stanza 5 — `artifacts/d087/s005/landscape/candidate-v004.png`

- **Exact candidate SHA-256:** `0317a0dfd54b3ea115c319bd44ee1b98c71bc404e8c370acd8ec09ef4e335317`
- **Inspection finished:** `2026-12-06T08:06:00Z`
- **Anatomy:** The main seated pair have connected, ordinary adult anatomy; the memory vignette is a planned separate flashback, not an accidental duplicate. No fused bodies or malformed face is visible. The vignette’s hands are too small to resolve digits at native scale; that is an observation, with no visible error.
- **Faces:** The main faces are intact and proportionate. The rain-and-firewood vignette has two distinct pupil figures. The figure representing youthful Krishna in that vignette is brown-skinned rather than the contracted deep matte blue.
- **Hands and feet:** The main handclasp reads as attached hands without an extra hand or visibly malformed digits. Kuchela’s two visible feet each show five toes; Krishna’s visible front foot shows five. Krishna’s other foot is visibly sliced by the bottom frame at approximately x=810–895, y=934–940; the clipped blue toe/foot area is a key extremity cut off by the image boundary. Rukmini’s hand grips the fan handle rather than being open.
- **Clothing and cast:** Traditional modest clothing; Kuchela’s bare upper torso is ordinary traditional dress. Rukmini fans him as planned. Krishna’s painted ochre ornaments and low feathered band do not read as a tall crown or excessive palace regalia.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found, including at the corners and ground/background details.
- **Scene and reference fidelity:** The image maps to photo 005, whose caption describes the handclasp, fanning, and shared forest memory. The candidate depicts that moment and the planned memory vignette.
- **Character/deity contract:** Skin-only patch at Kuchela’s arm `(x=475,y=500,w=24,h=24)` measures median R−B **136** (median RGB 180, 97.5, 44); Rukmini’s face patch `(235,145,18,18)` measures **139** (median RGB 186, 103, 46). Despite being near/below the numeric guide, both read orange/copper in the full image and enlarged crops, rather than natural warm brown. In the flashback at approximately x=1360–1610, y=80–280, youthful Krishna is rendered brown instead of deep matte blue. These are visible character-contract deviations.
- **Verdict: needs-fix.** The clipped Krishna foot at the bottom edge, orange/copper human skin, and brown-skinned youthful Krishna in the planned memory are visible defects for this exact checksum.

### Stanza 6 — `artifacts/d087/s006/landscape/candidate-v004.png`

- **Exact candidate SHA-256:** `e2f03156df7da9cc3173aea808bb28cd3f7eb9a59a90596eb658042f7406b8a6`
- **Inspection finished:** `2026-12-06T08:06:05Z`
- **Anatomy:** The three bodies and limbs are connected, with no duplicated person or malformed face. Rukmini’s hand resting across Krishna’s wrist shows only **three distinct fingertips**; the close, central hand at approximately x=910–1030, y=555–665 has no fourth finger or thumb contour. This is a visible digit defect in the main action.
- **Faces:** Faces are otherwise clear and proportionate. Krishna has a white vertical forehead stroke at approximately x=809–817, y=185–198, forbidden by the adult Krishna contract. Rukmini has an undisclosed dark forehead dot at approximately x=1247–1254, y=201–209.
- **Hands and feet:** Kuchela’s open rice hand and hand supporting the rice bundle each show five digits; Krishna’s rice-holding hand shows five. Rukmini’s wrist-resting hand has the three-fingertip defect above. Feet are not depicted in this close seated composition, so none are visible to count.
- **Clothing and cast:** All three are modestly and traditionally dressed. Kuchela’s bare upper torso is ordinary traditional dress. The scene has the planned three characters and no accidental duplicate.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found, including in the corners and background.
- **Scene and reference fidelity:** Photo 006’s caption and the canonical stanza both describe the flattened-rice offering and Rukmini restraining Krishna. The candidate shows one handful being eaten and Rukmini stopping his hand; no second eating action is depicted.
- **Character/deity contract:** Kuchela’s skin-only rice-palm patch `(445,525,20,20)` measures median R−B **162** (median RGB 201, 112, 39); Rukmini’s skin-only arm patch `(1220,535,24,24)` measures **158** (median RGB 192, 105, 32). Both visibly read orange and exceed the bound human-skin tolerance. Krishna’s skin is matte blue, but his forehead stroke violates the adult contract.
- **Verdict: needs-fix.** The three-fingertip hand, two undisclosed forehead marks, and orange skin are visible defects for this exact checksum.

### Stanza 7 — `artifacts/d087/s007/landscape/candidate-v004.png`

- **Exact candidate SHA-256:** `968ff85ea8f818db0bdc134841730a1cb0490d92ab194b4f7c3de634a6d2f9e5`
- **Inspection finished:** `2026-12-06T08:06:10Z`
- **Anatomy:** Kuchela and Krishna have connected, ordinary adult proportions; no extra/missing limb, malformed face, or duplicated person is visible. Neither face nor foot is cut by the frame.
- **Faces:** Both faces are intact and clearly readable. Krishna’s forehead appears bare; no disallowed mark is visible.
- **Hands and feet:** Krishna’s joined hands show five digits on each hand. Kuchela’s hanging open hand shows four fingers and a thumb; his bundle-holding hand is closed. Krishna’s two visible feet each show five toes. Kuchela’s leading foot shows five toes; his foreshortened trailing foot is small and toe separations are not resolvable at native size, with no visible error.
- **Clothing and cast:** Kuchela’s simple clothing and rice bundle remain consistent with his departure; Krishna’s attire is modest, matte, and uses a low band with one peacock feather. No excessive regalia is visible.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found, including in the corners, road, water, or foliage.
- **Scene and reference fidelity:** The plan records that the mapped photo 007 itself depicts Krishna washing Kuchela’s feet, contrary to its caption and stanza (plan lines 36–43). That disclosed reference deviation is present. The candidate correctly follows the canonical departure scene instead: Krishna bids farewell at the gate while Kuchela walks away alone with the same simple bundle and without wealth.
- **Character/deity contract:** Kuchela’s skin-only arm patch `(1280,430,24,24)` measures median R−B **113** (median RGB 157, 102, 37) and reads as natural warm brown. Krishna is deep matte blue, with no visible forehead mark. Palette, clothing, and proportions comply with the reviewed contracts.
- **Verdict: pass.** The photo’s disclosed content mismatch is present, and the candidate follows the plan’s canonical-scene requirement. No other defect was visible for this exact checksum.

## Recommendation and approval state

Regenerate stanza 5 and stanza 6 as new versions addressing the cited defects; preserve these v004 files unchanged. Stanza 7 v004 passes this independent exact-checksum review. All three artworks remain **unapproved**: this report is review evidence only and does not change `art/approved/` or confer human art approval.

I found no unresolved question for the captain in this review. The empty captain-call inventory is attested separately through the required completion command.
