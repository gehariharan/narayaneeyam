# D071 independent visual review — review contract E

## Scope and method

I independently reviewed landscape candidates for dasakam 71, stanzas 3, 6, and 7. I inspected each complete image at native resolution and inspected focused enlargements of faces, limbs, hands, feet, group anatomy, ground/water, and image corners. Crop and enlargement files were written only under this worktree's `.review-scratch/`; no candidate, reference, plan, contract, content, or approval file was changed. This review does not approve any artwork.

Candidate SHA verification used the supplied checksum file exactly:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d071-review-e/expected.sha256
...
artifacts/d071/s003/landscape/candidate-v004.png: OK
artifacts/d071/s006/landscape/candidate-v005.png: OK
artifacts/d071/s007/landscape/candidate-v005.png: OK
```

The frozen final plan's actual SHA-256 is `e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1`; it matches the expected value and binds every verdict below. All actual contract hashes listed next match their expected values. The report therefore binds to these exact plan and contract bytes.

## Frozen contract hashes

| File read | Actual SHA-256 |
|---|---|
| `art/plans/d071.json` (frozen final plan) | `e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| `art/bible/characters/d071-keshi-horse/character-v001.json` | `e39856c41ec499d16586bff4b6a8a5308d4fb11b21a58e812b152a2a38490197` |
| `art/bible/characters/d071-vyomasura/character-v001.json` | `2e8455d9be6b3ff5928454b373a674a7bdfe6d8b1cc898b39202217709766b88` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The mutable source map was read and hashed separately: `content/sources/d071/reference-map.json` SHA-256 `a82e35e9835e515c0b28aef06f08d70ace5e45da0d7f847b5b3fbe4ed7052197`. The requested `content/sources/d071/photo-captions.txt` does not exist, so it has no hash. The preserved caption file at `intake/D071/photo-captions.txt` exists and has SHA-256 `3cde047bad68b5fd6ea57d7981f7ec232ad1d98d878e671deba16d906e4f2ab0`; the map itself names that intake file as its caption source.

Reference photo hashes from both the local intake and the specified OneDrive intake match the map entries:

| Stanza | Reference | SHA-256 (local and OneDrive) |
|---|---|---|
| 3 | `intake/D071/003.jpg` | `995f070bfc5eeef052717a56e4f4c4cf02a683ce448389618239e29006c2fbaa` |
| 6 | `intake/D071/006.jpg` | `40a11d33994a4af119209edf267da3cab8be6ab41ee16c263fb6e94cc5071b57` |
| 7 | `intake/D071/007.jpg` | `cc09dc349dfd172aa05f63a408f644cd48b55c95a4547f49a74edbd859eb47e4` |

The map links these numbered photos to the same-numbered stanzas (`reference-map.json` lines 34–40, 67–73, 78–84). The plan's scene requirements and disclosed source limitations are at `d071.json` lines 134–155, 263–284, and 306–327. Canonical chapter text and commentary for these stanzas are in `content/daskams/d071.json` lines 50–55, 101–106, and 118–123.

Review method evidence: `identify` reported the candidate dimensions as S003 1672×941, S006 1672×941, and S007 1671×941. Native images and focused crops were opened visually; examples of scratch crops include `s003-krishna-upper.png`, `s003-krishna-lower.png`, `s003-horse.png`, `s003-ground.png`, `s006-devas.png`, `s006-krishna.png`, `s006-feet.png`, `s006-water-ground.png`, `s007-narada.png`, `s007-krishna.png`, and `s007-bottom.png`. All are under this worktree's `.review-scratch/`. Human-skin medians below were computed from 12×12 pixel skin-only patches in the original candidate files, using ImageMagick pixel enumeration and channel medians (RGB); coordinates are in original-image pixels.

## Candidate findings

### Stanza 3 — `candidate-v004.png`

- **Verified candidate SHA-256:** `51bc086a2012910207188ae3676725466845a9abc2b0027e54d24429c87d374a`
- **Inspection finished:** `2026-12-03T14:12:50Z` (UTC, captured with `date -u` after this image's inspection)
- **Anatomy:** Krishna has one face, two attached arms and two legs. Keśī has one recognizable horse head and four attached legs; no duplicate body, fused human-horse form, detached limb, or visible malformed anatomy. The hoof reaches Krishna's chest in a clear, non-graphic strike. Neither figure is cut off by the frame.
- **Faces:** Krishna's face is youthful and coherent; Keśī's open mouth is an ordinary fierce expression, not grotesque. No duplicated person or malformed face is visible.
- **Hands and feet:** Krishna's raised open hand has five visible fingers; his lower open hand has five. Both visible feet have five distinct toes each. No digit error is visible.
- **Clothing and cast:** Krishna's bare upper torso, yellow dhoti, and muted red-orange wrap are ordinary traditional dress. The only figures are Krishna and Keśī, as planned; no exposed or sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found in the full image or enlarged ground, water, and lower edge/corner inspection.
- **Scene and reference fidelity:** The mapped source `003.jpg` shows a rearing horse facing Krishna; as the plan states, the source does not make the chest-kick contact clear (`d071.json` line 147). That disclosed source limitation is present. This candidate follows the canonical stanza and plan by making the hoof-to-chest contact clear (`d071.json` lines 151–155); it does not reproduce the ambiguous source contact.
- **Character/deity contract:** Krishna is deep matte blue with ordinary two-arm youth anatomy, the low band and single peacock feather. His small U-shaped forehead mark is allowed by the bound Krishna contract (`character-v002.json` lines 8–13). No human warm-brown sample applies to this all-blue-human/horse scene. Keśī's silhouette and four legs are coherent with the horse contract.
- **Verdict: PASS.** No reportable defect found at full-image scale or in the focused crops.

### Stanza 6 — `candidate-v005.png`

- **Verified candidate SHA-256:** `abbb81dfddddb59fecb09c135cb4c13fe26a3bcc0966a6a905433118b133bb88`
- **Inspection finished:** `2026-12-03T14:15:43Z` (UTC, captured with `date -u` after the final focused inspection of this image)
- **Anatomy:** Krishna and all three devas have distinct, connected bodies with ordinary two-arm anatomy. No fused or duplicated figures, malformed face, or cut-off key extremity is visible. The distant fallen-horse silhouette is a small background element; its small limbs are not resolvable at this image scale and show no visible error.
- **Faces:** Krishna's face is coherent and youthful. The three deva faces are distinct and readable; no malformed or duplicated face is visible.
- **Hands and feet:** Krishna's two open hands each show five fingers. His two visible feet each show five toes. The devas' joined praise hands are not open hands; their visible feet show natural separated toes, with no visible digit error.
- **Clothing and cast:** Krishna's bare upper torso, dhoti, and wrap are ordinary traditional dress. Three distinct devas wear modest cream/ochre/maroon garments and crowns. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found in the full image or enlarged ground, river, and corners.
- **Scene and reference fidelity:** The mapped `006.jpg` is a Govardhana-lifting scene. The plan explicitly discloses this mismatch and says not to depict Govardhana (`d071.json` line 276); the mismatch is present in the reference. The candidate follows the final stanza plan: three devas praise Krishna, no hill or lifting, and a small quiet fallen-horse silhouette sits far in the background, as allowed (`d071.json` lines 280–284).
- **Character/deity contract:** Krishna has deep matte blue skin, youthful two-arm anatomy, one low band and one upright feather; the small U-shaped namam is allowed. Two deva skin-only cheek patches measured RGB median (176,103,51), R−B 125 at (174,238), and (182,107,54), R−B 128 at (595,230). They visibly read warm brown and are within the captain's warm-brown allowance. The central deva's skin-only cheek patch measured RGB median (158,106,69), R−B 89 at (352,230). His face and exposed body visibly read pale beige/peach, distinctly lighter than the other devas and not warm brown as required by the plan and deva contract (`d071.json` lines 280–281; `devas/character.json` lines 10–13). This is a full-image-noticeable color mismatch, not a numeric-threshold issue.
- **Verdict: NEEDS-FIX.** The central deva (center figure, original-image face approximately x=330–400, y=150–270; exposed torso/arms below) is visibly pale instead of warm brown. Re-render that figure's exposed skin as warm brown; other reviewed areas pass.

### Stanza 7 — `candidate-v005.png`

- **Verified candidate SHA-256:** `5f9aea6e0d07bfea6fc65a8927625626e9474f97f70ac503be1010704e460f07`
- **Inspection finished:** `2026-12-03T14:13:57Z` (UTC, captured with `date -u` after this image's inspection)
- **Anatomy:** Nārada and Krishna are separate figures with ordinary connected two-arm bodies. Neither has a duplicate, fused limb, malformed face, or key extremity cut off. The veena does not merge with either figure.
- **Faces:** Both faces are coherent. Krishna reads as a youthful attentive cowherd; Nārada is a distinct mature sage. No duplicated person or malformed face is visible.
- **Hands and feet:** Krishna's open hand has five visible fingers. His resting lap hand shows four fingers; the thumb is naturally turned away/obscured by the pose, with no visible digit defect. His visible foot has five toes. Nārada's joined praise hands show a natural prayer gesture; his visible foot has five toes. Other feet are concealed by their seated poses and clothing.
- **Clothing and cast:** Krishna's bare upper torso and yellow dhoti with red-orange wrap are ordinary traditional dress. Nārada's cream ascetic clothing and restrained bead necklace are consistent with a sage; the veena is present at rest beside him. No exposed or sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark found in the full image or enlarged ground, lower edge, and corners.
- **Scene and reference fidelity:** The mapped `007.jpg` depicts Nārada before a radiant four-armed cosmic form, which the plan explicitly identifies as a context mismatch (`d071.json` line 319); this disclosed mismatch is present in the source. The candidate instead shows the planned quiet meeting of Nārada and youthful Krishna and contains no extra divine form, crown, halo, rays, or beams (`d071.json` lines 323–327).
- **Character/deity contract:** Krishna's skin is deep matte blue; his small U-shaped namam, low band, and single feather are allowed (`character-v002.json` lines 8–13). Nārada's skin-only cheek patch measured RGB median (182,101,43), R−B 139 at (459,272); an upper-arm patch measured (181,98,41), R−B 140 at (348,423). Although these values are near the permitted upper range, his exposed skin visibly reads copper/orange rather than warm brown in the full image, failing the captain's appearance condition. Also, a conspicuous pale U-shaped forehead stroke is visible on Nārada at approximately original-image x=450–476, y=211–246. The plan and Nārada contract specify no forehead mark (`d071.json` lines 323–327; `narada/character.json` lines 17–22); the captain's rule treats an undisclosed human/deity forehead mark as a defect. Krishna's separate permitted U-shaped mark is not a defect.
- **Verdict: NEEDS-FIX.** Two visible defects: Nārada's copper/orange skin (measured R−B 139–140 and visibly not brown) and the undisclosed forehead mark in the stated pixel region. Redraw Nārada with warm-brown skin and a clean, unmarked forehead. Other reviewed areas pass.

## Recommendation and captain-call inventory

Keep all three works unapproved. Request new candidate versions for stanza 6 with all three devas' exposed skin warm brown, and stanza 7 with Nārada's skin visibly warm brown and forehead unmarked. Stanza 3 passes this exact candidate checksum. No approval or master update is inferred or made.

Captain-call inventory for this review: **empty**. These are actionable review findings, not unresolved captain choices. The already-pending human art approval remains the standing state; this review raises no approval decision. No other review records or producer notes were consulted.

## Review evidence commands

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d071-review-e/expected.sha256'` — all three candidate lines `OK`.
- `sha256sum` over the twelve frozen contract files and the source map/caption paths — actual values are recorded above; every contract value matches its supplied expected hash. The source-side caption path returned “No such file or directory”; the intake-caption path was hashed separately.
- `identify -format '%f %wx%h\n'` over the three candidates and mapped local reference photos — native dimensions recorded above and in the inspection notes.
- `sha256sum` over local and OneDrive `003.jpg`, `006.jpg`, and `007.jpg` — each pair had identical SHA-256 values as listed above.
- ImageMagick `convert ... -crop ... +repage <absolute .review-scratch path>` created only scratch enlargements/crops; `functions.view_image` was used to inspect the full candidates, references, and focused crops. Skin-only RGB median sampling used ImageMagick `txt:-` pixel enumeration parsed from 12×12 patches; the original candidate files were not modified.
- `date -u '+%Y-%m-%dT%H:%M:%SZ'` was run separately after each image's inspection; the individual timestamps appear above.
