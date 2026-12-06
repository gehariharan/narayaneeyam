# D083 independent landscape candidate review

## Scope and method

I independently inspected three read-only landscape candidates at native resolution and enlarged detail crops: stanza 8 v002 (1672×941), stanza 9 v003 (1672×941), and stanza 10 v006 (1671×941). I used the final plan bytes now in force, the frozen series and character contracts listed below, the chapter text, the reference map, the numbered source photographs, and their captions. The plan in the working checkout has the same SHA-256 as the frozen final plan.

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d083-review-c/expected.sha256'`; all three candidate lines returned `OK`. I also mechanically hashed the frozen contract files and the source/reference files. Full images were inspected individually with the image viewer; close crops were made with ImageMagick `convert ... -crop ... +repage -resize ... <absolute output path>` into `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/13/narayaneeyam/.review-scratch/`. That scratch path is outside both `artifacts/` and `intake/`. No candidate, reference, project file, or approval manifest was changed.

Reference mapping is explicit in `art/plans/d083.json` lines 398–445, 447–492, and 494 onward, and in `content/sources/d083/reference-map.json` lines 89–120: stanzas 8, 9, and 10 map to `intake/D083/008.jpg`, `009.jpg`, and `010.jpg` respectively. The mapped photos and their OneDrive copies have matching hashes. Captions for these photos are in `intake/D083/photo-captions.txt` lines 52–70; the requested `content/sources/d083/photo-captions.txt` does not exist. The intake caption file and its OneDrive copy hash identically. The plan itself discloses the reference limitations: stanza 8's photo shows only the burning city; stanza 9's photo shows the monkey fight and is context only; stanza 10's photo shows the city-lifting action but omits Sāmba and the Kaurava group. Those disclosed deviations are present. Each candidate is judged against the full plan regardless.

Skin measurements below are medians from skin-only RGB patches on the original PNGs, sampled with ImageMagick `convert ... -format '%[fx:median.r] %[fx:median.g] %[fx:median.b]' info:`. R−B is computed from those channel medians. The bound amendment permits readings up to about 140 when skin still visibly reads warm brown; a visibly orange/copper appearance fails regardless of the numeric value.

## Contract and source hashes

All frozen contract hashes matched their expected values. These are the actual SHA-256 values of the files read:

| Contract file | SHA-256 |
|---|---|
| `art/plans/d083.json` (frozen final plan) | `2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama-dwaraka-adult/character-v001.json` | `bb1fab29c4bb31b38bd906b9775eed5522cf734f30c47d20e2782625ff99c25a` |
| `art/bible/characters/d083-krtya/character-v001.json` | `6e9e7c499ba0c36c95a0b754e1b5a47e0c199cbcaf3ad99694c46bd5a8c06f8d` |
| `art/bible/characters/d083-royal-groups/character-v001.json` | `ddb8869d57d25cb0ae657780dbed9642d6db8f186f3bdb233606fafa7d388300` |
| `art/bible/characters/dvividha/character-v001.json` | `b258b32becc25a8012d42f17a5f163d11a8a787a89e3709c8f901d1ef0acfe0d` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/paundraka/character-v001.json` | `c63a412b68a09bf7e93bb368a1a8bb5a9ced42c1ffe01a87cd4ee54cfc2a9a96` |
| `art/bible/characters/sudakshina/character-v001.json` | `472a79ab3dc01a88f8eef075fca73207605008ef9758a1763f17b34ac759f504` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

Source hashes: working `art/plans/d083.json` is `2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004`; `content/sources/d083/reference-map.json` is `7e7cbc67db841335b186afabd78edc5f3bb34b2825e3408220425ba80737348f`; `content/sources/d083/photo-captions.txt` is absent. `intake/D083/photo-captions.txt` and the OneDrive caption copy are both `65325a6e0d99ced62ec68018fe8eb4f9c53d680584472b39037e1b7b8373555e`.

| Reference | SHA-256 (intake and matching OneDrive copy) |
|---|---|
| `intake/D083/008.jpg` | `362db2ead09af0afa7f738120a4ddf97fada3fd58a803665621e91696296b311` |
| `intake/D083/009.jpg` | `b5ada693baa442dfc506576207c81d79217db245d088bfb024c54e678ddbaccd` |
| `intake/D083/010.jpg` | `ca854a31ddc254cba3d77c7ca7596722c0203d7badd5ffbb075e9101ee9ede25` |

## Candidate findings

### Stanza 8 — `candidate-v002.png`

- **Exact candidate SHA-256:** `9ceb06bd8c7cc322f74a00e077be651cf081dd3b927073add225115908ec9908`
- **Inspection finished:** `2026-12-06T01:55:04.556429946Z` (`date -u`)
- **Anatomy:** Kṛtyā is one humanoid figure with one head, connected torso, two arms and two oversized attached feet. Sudakṣiṇa is a separate, normally proportioned figure. No fused or duplicate people are visible.
- **Faces:** Both faces are legible and distinct. Kṛtyā has one pair of eyes and one mouth; neither face is malformed. No undisclosed forehead mark is visible.
- **Hands/feet:** At native-scale enlarged crops, each of Kṛtyā's two open hands and Sudakṣiṇa's two open hands shows one thumb plus four fingers. Kṛtyā's two large feet each show five toe outlines. Sudakṣiṇa's small feet do not resolve individual toes at the source pixel size; nothing visible there is malformed.
- **Clothing and cast:** Sudakṣiṇa's bare upper torso is ordinary male traditional dress, with a cream shoulder cloth and lower wrap. Kṛtyā's maroon and ochre drape is modest. The bright matte burnt-ochre figure/flame palette fits the Kṛtyā fire-apparition contract and is not treated as human brown skin.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including the corners and ground.
- **Scene/reference fidelity:** The candidate shows Kṛtyā turned toward recoiling Sudakṣiṇa, a simple opaque chakra above the skyline, and the burning city. The #8 reference is only a burning-city image and omits both figures; this disclosed deviation is present. The candidate supplies the plan's missing figures without adding gore, burning bodies, a second spirit, or a beam.
- **Character/deity contract:** Sudakṣiṇa skin-only patch medians: face at `(1370,365)`, RGB `(170,84,31)`, R−B `139`; chest at `(1370,465)`, RGB `(172,83,29)`, R−B `143`. Both patches still read as warm brown rather than orange/copper at full-image and crop size, so they fall within the captain's amended approximate 140–145 allowance. Kṛtyā's ochre is consistent with the fire-being's burnt-ochre palette. No Krishna is required in this scene.
- **Verdict: PASS.** This verdict applies only to the exact candidate checksum above. No artwork approval is conferred.

### Stanza 9 — `candidate-v003.png`

- **Exact candidate SHA-256:** `e5f9d6812186331dd074318e869c89374433fce3ec3dbff7c081bee8e39749fe`
- **Inspection finished:** `2026-12-06T01:56:20.359312542Z` (`date -u`)
- **Anatomy:** Balarāma has two attached arms and legs. Dvividha is a single coherent monkey warrior with two arms, two legs, and one attached tail; his fall reads clearly. No duplicated or fused fighter is visible.
- **Faces:** Both faces are intact and distinct. **Needs-fix region:** Dvividha's exposed muzzle/face at approximately `(1320,335)–(1380,375)` is visibly orange/copper rather than matte brown. A skin-only patch at `(1330,350)`, 15×15 pixels, measures median RGB `(220,127,58)`, R−B `162`, above the bound tolerance; the orange appearance is also plainly visible in the enlarged face crop. This is noticeable at ordinary viewing size.
- **Hands/feet:** Dvividha's raised open hand and extended open hand each show one thumb plus four fingers. His visible feet each show five toes. Balarāma's two visible feet each show five toes. His hands close naturally around the plough; no digit error is visible.
- **Clothing and cast:** Balarāma wears a pale dhoti and blue-green shoulder cloth. His painted ochre ornaments are matte, with no tall crown or excessive regalia. Dvividha wears a simple waist cloth and no crown or armor. No inappropriate exposure or sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including the corners and rocky ground.
- **Scene/reference fidelity:** One decisive plough strike near the city edge is shown, with Dvividha falling backward. The #9 reference depicts the monkey fight and is consistent with the central action; its separate Rāma-era and Naraka context is correctly not added. The city detail is present.
- **Character/deity contract:** Balarāma cheek patch at `(396,160)`, 15×15, measures median RGB `(159,84,39)`, R−B `120`; arm patch at `(280,320)`, 25×25, measures `(144,76,9)`, R−B `135`. These read warm brown and pass the amended allowance. Dvividha's muzzle violates the contract's matte-brown fur/warm-brown skin rule. Balarāma is the only deity shown; no Krishna is required.
- **Verdict: NEEDS-FIX.** Redraw Dvividha's face/muzzle to read matte brown. The finding is bound only to this candidate checksum.

### Stanza 10 — `candidate-v006.png`

- **Exact candidate SHA-256:** `78d412ccaa4ae1b62d3000b4ecfa6153a19ed0165b32c9b9926679db820a7f51`
- **Inspection finished:** `2026-12-06T01:56:25.808445082Z` (`date -u`)
- **Anatomy:** Balarāma's two arms and legs connect normally, and he grips the plough with both hands. The visible limbs of the five-person gate group are coherent; faces are distinct, with no duplicated or fused person.
- **Faces:** Balarāma's face is intact and unmarked. The five gate-group faces remain individually countable. No malformed face is visible.
- **Hands/feet:** Balarāma's two plough-gripping hands are coherent. The visible open hand in the gate group has one thumb plus four fingers. Balarāma's two visible feet each show five toes.
- **Clothing and cast:** Balarāma's bare upper torso is ordinary male traditional dress; his cream dhoti and blue-green cloth are modest. The gate group wears traditional court clothing. **Needs-fix region:** the gate cluster, approximately `(0,205)–(390,620)`, contains five crowned Kaurava figures but no distinct Sāmba being released from a simple restraint. This required character/action is absent, not merely too small to resolve; a viewer can see the omission in the full image.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including the corners, foreground, and river.
- **Scene/reference fidelity:** The city tilts toward the river, buildings remain intact, the river and banks are clear, and Balarāma's plough anchors the scene. The #10 reference shows the city-lifting action but omits Sāmba and the Kaurava gate scene; this disclosed deviation is present. The candidate follows the city action but does not add the required released Sāmba. Krishna and the Yādava army are correctly absent.
- **Character/deity contract:** Balarāma skin reads unmistakably orange/copper and exceeds the amended limit in skin-only patches: chest `(535,430)`, 25×25, median RGB `(219,126,15)`, R−B `204`; upper arm `(425,410)`, 25×25, `(198,110,5)`, R−B `193`; forearm `(750,515)`, 25×25, `(214,118,45)`, R−B `169`. The torso and arms visibly read orange at full image size, so this fails irrespective of the exact threshold. The palette and clothing otherwise align with the adult Balarāma contract.
- **Verdict: NEEDS-FIX.** Repaint Balarāma's skin to visibly warm brown and add the distinct Sāmba release at the gate. Each finding is bound only to this candidate checksum.

## Recommendation and approval state

The review verdicts are one pass (stanza 8) and two needs-fix (stanzas 9 and 10). Keep all three artworks unapproved; this report is independent review evidence, not artwork approval. The only recommendations are concrete redraws for the cited image defects; the review raises no unresolved captain choice. Captain-call inventory for this review is empty. No Lavish board was created because this task explicitly accepts a text report.
