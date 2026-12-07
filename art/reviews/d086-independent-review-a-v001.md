# D086 independent landscape candidate review

## Scope and method

I independently inspected landscape candidates S001 v003, S002 v004, S003 v003, and S004 v003. Each image was opened individually at native resolution and inspected in focused crops for faces, torsos, hands, feet, scene details, corners, grass, and water. Crops and scratch images were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/d086-review-a/`; inputs remained read-only. The worktree image tools were `identify` and `magick -crop`; the original candidates were not altered.

The mandatory command `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d086-review-a/expected.sha256'` reported all four candidates `OK`. Candidate verdicts below bind only to those exact SHA-256 values. I compared the scenes with the frozen final plan and its bound character contracts. Plan stanza refs: [d086.json] at lines 41–55 (S001), 58–72 (S002), 75–89 (S003), and 92–106 (S004). The chapter stanza text is in `content/daskams/d086.json` lines 16–32, 33–49, 50–66, and 67–83. The source reference mapping is in `content/sources/d086/reference-map.json` lines 12–53; the corresponding captions are `intake/D086/photo-captions.txt` lines 1–28.

All four numbered reference photos were visually inspected and their SHA-256 values match the corresponding entries in `reference-map.json`:

- S001 / `intake/D086/001.jpg`: `c9c0302014c4ec0304322a3651a7d42695a83a111eac69dc355cc402d0479696`
- S002 / `intake/D086/002.jpg`: `b273d54c1a9a349ae91a6c02300a428ce2dbd5344223c9806c34e41b09d4c247`
- S003 / `intake/D086/003.jpg`: `a484dc7688b87a55b87018bb840be58b8a7ab228fcc74cc3b63e1c7f28f0597e`
- S004 / `intake/D086/004.jpg`: `fbd428e5229bc0fe9d72ccc6d7a84b0ee186f17a6975d885d1227db2eb923dab`

The frozen plan explicitly discloses the S001 caption/photo mismatch, and that mismatch is visibly present: photo 001 is a generic chariot battle, with no identifiable Salva, Saubha, Pradyumna, or Dvaraka. I therefore used it only as a disclosed comparison photo, not as story guidance. Photos 002 and 003 broadly match their mapped episode topics; photo 004 is a collage of the two S004 episodes, both of which are present in the image.

Hash-path note: the brief’s requested `content/sources/d086/photo-captions.txt` does not exist in the review checkout. The source map points to `intake/D086/photo-captions.txt`, which is present and was used; its SHA-256 is `797afbf2b27f22ba6116bf85b3e27ecf7e6b7a360df2cd1d802d42b439d504b32d`. The actual map hash is `c2449abf6db0fbacb54f90b22cedde44e4ca8a25e39da73e763d211d996fb38b`.

Skin measurements use ImageMagick channel medians from the stated skin-only patch in the native candidate, with coordinates in pixels from the top-left. I also judged the displayed color directly; the numeric value does not replace the visual judgment.

## Frozen contract SHA-256 values

Every frozen contract below was hashed from the exact review-contract-a copy. Each actual SHA-256 matches the expected value in the brief.

| Frozen contract file | Actual SHA-256 |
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

## Candidate findings

### Stanza 1 — landscape v003

- Candidate: `artifacts/d086/s001/landscape/candidate-v003.png` (1672 × 941), SHA-256 `11fbcf6b27773d99e2333e5fe6e7047df13f5f5f5307411a4f6ca0520623317c`.
- Finished inspection: `2026-12-06T08:05:31Z`.
- Anatomy: Pradyumna and the distinct defenders have connected, proportionate limbs. I saw no fused or duplicated bodies or malformed faces. Pradyumna’s one clearly visible planted foot at the lower edge has five toe marks; his other foot is covered by the dhoti. The defenders’ small digits are too small to resolve at native size and show no visible error.
- Faces: Pradyumna, Salva, and the defenders have legible, distinct faces; no extra face or accidental duplicate is visible.
- Hands and feet: Pradyumna’s hands are occupied gripping bow/string; no open main-figure palm is exposed for a digit count. No fused or extra fingers are visible in the close view. His visible foot has five toes as noted above.
- Clothing and cast: Traditional, modest warrior clothing covers the figures. Ochre ornaments read as painted ornament, not reflective metal or palace regalia. The small airborne Salva is a single figure; defenders are distinct.
- Text/signature artifacts: No readable text, signature, watermark, or corner/ground/water artifact was visible.
- Scene/reference fidelity: The airborne Saubha, Dvaraka wall, and near-plane defenders match the broad 16:9 plan (plan lines 49–52). The disclosed mismatch in photo 001 is present; the candidate correctly follows the plan rather than the unrelated chariot photo.
- Character/deity contract and skin: Pradyumna reads as warm brown. Skin-only patch at `(260,420)`, 15 × 15 px: median RGB `(157,89,47)`, R−B `110`. No deity is depicted.
- Verdict: **pass**. This is an independent visual pass only; it does not approve the art.

### Stanza 2 — landscape v004

- Candidate: `artifacts/d086/s002/landscape/candidate-v004.png` (1672 × 941), SHA-256 `fe2b0ccc16c8c0bfc437976407f82aeb30d5f249dd51cbd92bd99abecb599754`.
- Finished inspection: `2026-12-06T08:07:42Z`.
- Anatomy: Krishna, Balarama, Salva, and the fallen warriors have attached, ordinary limbs and distinct bodies. No fused or duplicated person or malformed face is visible. Vasudeva is a faint illusory figure behind Salva, not shown injured or dead.
- Faces: The principal faces are distinct and readable. Krishna remains composed; the false Vasudeva does not create a second Krishna.
- Hands and feet: Krishna’s hands remain connected to the bow/string and show no extra or malformed digits in the hand crop. His nearer foot shows five toe marks; his side-pointing foot is foreshortened, with two toe tips separated and the remaining toes overlapping at this scale. Balarama’s visible foot has five toe marks. The smaller fallen figures’ digits are too small to resolve and are not defects.
- Clothing and cast: All figures are modestly dressed; Balarama’s bare upper torso is ordinary traditional male dress. The broad tableau includes Krishna, Balarama, Salva, and the translucent false Vasudeva as required.
- Text/signature artifacts: No readable text, signature, watermark, or corner/ground artifact was visible.
- Scene/reference fidelity: The plan’s face-off is present: Krishna’s bow is connected to his hand, Salva threatens it with the mace, Balarama stands beside Krishna, Dvaraka is behind them, and the false Vasudeva remains translucent (plan lines 66–69). The small source photo is a colorful aerial clash and broadly aligns; its vivid palette was not used as guidance.
- Character/deity contract and skin: Krishna is deep indigo-blue, but a white U-shaped forehead tilak is visible at approximately `(548–576, 211–241)` px. The adult Dwaraka Krishna contract requires a bare, unmarked forehead (`krishna-dwaraka-adult/character-v001.json:19`), and the stanza plan repeats that requirement. Balarama’s skin reads orange/copper rather than warm light brown: skin-only patch at `(190,300)`, 24 × 24 px, median RGB `(197,103,38)`, R−B `159`; this exceeds the stated 140–145 ceiling and contradicts “visibly brown and never orange” (`balarama-dwaraka-adult/character-v001.json:15`).
- Verdict: **needs-fix**. Both visible contract defects are in the full-size image: remove the forehead mark and correct Balarama’s skin color.

### Stanza 3 — landscape v003

- Candidate: `artifacts/d086/s003/landscape/candidate-v003.png` (1672 × 941), SHA-256 `eba50dfe28d69768173e147f5e315c6c07cceb8537c70d6330a3753054558b99`.
- Finished inspection: `2026-12-06T08:07:49Z`.
- Anatomy: Krishna’s two arms connect to the mace, while Salva and Dantavakra remain distinct. No duplicated Krishna, fused bodies, malformed face, or extra limb is visible. Salva’s two open hands each show five digits; Dantavakra’s open hand on the ground shows five digits. Krishna’s prominent foot shows five toe marks; the other foot and the smaller airborne Salva’s toes are foreshortened or too small to resolve and show no visible error.
- Faces: Krishna is composed; Salva is one identifiable figure; Dantavakra has the peaceful devotional expression specified by the plan.
- Hands and feet: Main visible open hands have five digits each as counted above. Krishna’s hands are closed around the mace and have no visible malformed digits. No exposed extremity is visibly cut off by the frame.
- Clothing and cast: Traditional, modest warrior dress. The two opponents are distinct; no gore or severed body parts.
- Text/signature artifacts: No readable text, signature, watermark, or corner/ground/water artifact was visible.
- Scene/reference fidelity: Saubha is broken and descending toward the sea; Krishna’s mace encounter with Dantavakra occupies the linked foreground, matching the two moments and continuous horizon in the plan (lines 83–86). Photo 003 broadly matches the Krishna/discus episode. A conspicuous pale curved streak from the discus crosses the upper-right sky toward Salva, approximately `(1020–1400, 100–190)` px. It reads as an emitted light trail/beam in the full image, despite the plan’s explicit no-rays/no-beams rule (line 86); remove the streak while retaining the flat discus action.
- Character/deity contract and skin: Krishna reads as deep indigo-blue. Dantavakra reads as warm brown. Skin-only patch at `(830,625)`, 16 × 16 px: median RGB `(161,87,42)`, R−B `119`.
- Verdict: **needs-fix**. The visible discus trail violates the scene plan’s no-beams requirement.

### Stanza 4 — landscape v003

- Candidate: `artifacts/d086/s004/landscape/candidate-v003.png` (1670 × 941), SHA-256 `f987061c9725ab4821cfa04ff6c47cef7758226703b2d4ddc1dbc780938bb884`.
- Finished inspection: `2026-12-06T08:08:36Z`.
- Anatomy: Draupadi, Krishna, and the sages have connected anatomy and distinct faces. The assembly and forest portrayals of Krishna/Draupadi are the two intentionally linked moments, not accidental duplicate people. I saw no malformed or fused figure.
- Faces: Faces are legible and not duplicated within either moment. Draupadi’s cheek streak reads as a tear; Krishna’s forehead is bare.
- Hands and feet: Krishna’s two open hands show five digits each; his two visible feet show five toe marks each. Draupadi’s hands are joined in prayer, with the fingers naturally overlapped; no malformed digit is visible. Her feet are covered by the sari. Small sages’ digits are too small to resolve at native size and show no visible error.
- Clothing and cast: Draupadi remains fully and modestly clothed; the cloth is opaque and continuous from the assembly into the forest scene. The sages are individually distinguishable and traditionally clothed. No assault, nudity, or sexualized framing is depicted.
- Text/signature artifacts: No readable text, signature, watermark, or corner/ground artifact was visible.
- Scene/reference fidelity: Both photo 004 topics are present, recomposed as one mural with the unbroken maroon cloth motif rather than copying the source collage. Krishna shares food with the satisfied sages; no glow or beam is used (plan lines 100–103).
- Character/deity contract and skin: Krishna is deep indigo-blue, with no forehead mark. Draupadi reads as warm brown. Skin-only cheek patch at `(398,390)`, 8 × 8 px: median RGB `(165,84,35)`, R−B `130`; it reads brown in the full scene, not orange/copper.
- Verdict: **pass**. This is an independent visual pass only; it does not approve the art.

## Recommendation and approval state

Revise S002 to remove Krishna’s forehead mark and give Balarama visibly warm-brown skin within the permitted range. Revise S003 to remove the discus light trail. Reinspect each revised exact checksum. S001 and S004 pass this review as listed above. None of the four artworks is approved by this review, and no approval manifest was changed.

Captain-call inventory for this review: **empty**. The standing pending captain art approval remains pending; this independent review does not raise or infer an approval decision.

## Evidence commands and output

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d086-review-a/expected.sha256'` — all four selected candidate lines reported `OK`.
- `sha256sum <18 frozen plan/series/character paths>` — all 18 actual hashes listed above match their expected values.
- `sha256sum content/sources/d086/reference-map.json` — `c2449abf6db0fbacb54f90b22cedde44e4ca8a25e39da73e763d211d996fb38b`.
- `sha256sum content/sources/d086/photo-captions.txt` — `ENOENT`; `sha256sum intake/D086/photo-captions.txt` — `797afbf2b27f22ba6116bf85b3e27ecf7e6b7a360df2cd1d802d42b439d504b32d`.
- `sha256sum intake/D086/{001,002,003,004}.jpg` — all four hashes match the map, as listed above.
- `identify` confirmed native candidate sizes 1672 × 941, 1672 × 941, 1672 × 941, and 1670 × 941 respectively.
- Each candidate and each numbered reference photo was opened separately with `view_image`; focused `magick -crop` inspection outputs are retained under the scratch directory named in the method section. Skin medians were measured with `magick -crop ... -format '%[fx:median.r*255],%[fx:median.g*255],%[fx:median.b*255]' info:` and R−B computed from the reported medians.
