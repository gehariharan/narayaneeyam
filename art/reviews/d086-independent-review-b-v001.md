# Independent visual review: Dasakam 86 landscape candidates

Review gate: four selected candidates were inspected independently against the exact frozen plan and character/series contracts listed below. The plan and every frozen contract hash matched the values in the brief. Candidate verdicts apply only to the stated candidate SHA-256 and these plan bytes. All images remain unapproved; this review does not confer artwork approval.

## Method and provenance

- Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d086-review-b/expected.sha256'` exactly as supplied. All four candidate entries returned `OK`.
- Ran `sha256sum` on the frozen plan, series bible, all listed frozen character files, the in-tree reference map, and the caption file. All frozen contract hashes equal the expected values below. The expected `content/sources/d086/photo-captions.txt` path does not exist in the supplied review checkout; the plan's permitted intake copy exists at `intake/D086/photo-captions.txt` and its actual hash is recorded below.
- Checked the plan's stanza mapping against `content/sources/d086/reference-map.json` and `content/daskams/d086.json`. The numbered local references for stanzas 5–8 match the map's SHA-256 entries. The numbered OneDrive set is present and its SHA-256 values for 001.jpg–011.jpg match the local intake set. No disclosed caption/photo mismatch or no-reference deviation applies to stanzas 5–8. Stanzas 5 and 6 use their mapped universal-form references as episode/content context; stanza 7's photo depicts the same Krishna/Bhishma episode; stanza 8's three-scene collage is used according to the plan's Karna-arrow focal action and distant elephant cue.
- Inspected each complete candidate at native resolution, then made enlarged face/hand/foot/detail crops with ImageMagick into `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/.review-scratch/d086-review-b/`. Inputs were not edited. Native sizes: s005 1670×941; s006 1671×941; s007 1671×941; s008 1670×942.
- Commands used included `sha256sum -c`, `sha256sum`, `magick identify`, and `magick <candidate> -crop ... <absolute scratch path>`. Human-skin medians below were measured from skin-only 24×24 pixel crops with ImageMagick pixel export and Python medians; coordinates refer to the candidate's native pixel grid. `date -u '+%Y-%m-%dT%H:%M:%SZ'` was run separately after completing each image review.
- No existing review record, producer review, report, status/evidence file, or other chapter review report was read.

## Hashes bound to this review

### Frozen contract bytes actually read

| File | SHA-256 |
|---|---|
| `data/d086-production/review-contract-b/art/plans/d086.json` | `5584d5d78b9d12c35479e9442cc22054918aa47a7b3ba399f43b65fe07346f1a` |
| `data/d086-production/review-contract-b/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `.../characters/balarama-dwaraka-adult/character-v001.json` | `bb1fab29c4bb31b38bd906b9775eed5522cf734f30c47d20e2782625ff99c25a` |
| `.../characters/d086-arjuna/character.json` | `903765ce95f814519da2b886a48f1de9a40f5b20133b7cc6fc866e0bb5c85256` |
| `.../characters/d086-bhishma/character.json` | `f194044365c96a417830ddcba1d8c37142c1f064f65a73ab18dca54f89d0cf3a` |
| `.../characters/d086-dantavakra/character.json` | `17c14caac0664611de33866ccb59ade1d9aaf53c958fd8568abfac77c6bc3503` |
| `.../characters/d086-draupadi/character.json` | `b0a1b6049c8970d942eff28736bc1bbad02465f1ac39437c217c0d92dd4f6438` |
| `.../characters/d086-kurukshetra-heroes/character.json` | `207772ebb9eaef80afd81dfb05b4b6c2ed3c2ac5004e9c27f05f130d3655d753` |
| `.../characters/d086-parikshit-fetus/character.json` | `f4079f2a3b401621944e1091fa79511857acd4de294a46d001ae0f0798d54e4b` |
| `.../characters/d086-pradyumna/character.json` | `6bb810cf80958212ea019add123326f480c3f3bf376cfd09025dae910488768e` |
| `.../characters/d086-salva/character.json` | `5f19084b48d1cb253479232862cf3d869f2e6e7668da794ff073f65174d30fd1` |
| `.../characters/d086-uttara/character.json` | `5655424533882bd1d40d76faf0aa248dfbe44a4680192ec479656c6b38ba0c0c` |
| `.../characters/d086-vishvarupa/character.json` | `e94289660b9be2448baa9c69e40f8b4fc4417cd01d7a1df36ab662ae008180d0` |
| `.../characters/durvasa/character.json` | `46a15b14b1d07e086dbccc499330837ef7e7a67dbc9f55588c91edd8676c77ab` |
| `.../characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `.../characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `.../characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `.../characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |

The abbreviated `.../characters/` prefix in this table is `/home/gehariharan/firstmate-narayaneeyam-mate/data/d086-production/review-contract-b/art/bible/characters/`.

### Reference and caption provenance

| File | SHA-256 / result |
|---|---|
| `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/content/sources/d086/reference-map.json` | `c2449abf6db0fbacb54f90b22cedde44e4ca8a25e39da73e763d211d996fb38b` |
| `.../content/sources/d086/photo-captions.txt` | Missing at this path |
| `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/14/narayaneeyam/intake/D086/photo-captions.txt` | `797afbf2b27f22ba6116bf85b3e27ae58be701239fd1d802d42b439d504b32d0` |

### Selected candidates

| Dasakam stanza | Candidate version | SHA-256 verified by supplied list |
|---|---|---|
| 5 | `candidate-v003.png` | `de03b1b2cd5e0319a2a23322e7027b64b4e7aa32e99016f89dc83e6f2709a665` |
| 6 | `candidate-v002.png` | `aafee8e6383f4c8a68fd9ad8e448176fed432e97355eb8febaf7fefdc228d7bc` |
| 7 | `candidate-v002.png` | `402db01df104de8ce60c4960e4e43b332ecbdb1a70138520f85282c4e1cca79f` |
| 8 | `candidate-v003.png` | `6568f4378d1783082716233ce3f00f9a9d028e2c75841c2273662d3c2b2b16d4` |

## Image-by-image findings

### Stanza 5 — `d086-s005`, landscape `candidate-v003.png`

**Inspection finished:** `2026-12-06T08:01:09Z` UTC. **Bound candidate SHA-256:** `de03b1b2cd5e0319a2a23322e7027b64b4e7aa32e99016f89dc83e6f2709a665`.

- **Anatomy:** The central universal-form Krishna has one face and four attached arms. There is no duplicated body, fused witness, or obvious proportion defect. The lower open hand visibly has four fingers plus thumb; the left foot has five visible toes. The other foot is turned side-on, with one toe visible and the remaining toes overlapped by the view.
- **Faces:** Krishna's face is coherent and the forehead is bare. The witnesses' faces are distinct; no obvious malformed or duplicated face at native size.
- **Hands/feet:** No visible digit defect on Krishna's open hand or front-facing foot. Object-holding hands are partly closed around their attributes.
- **Clothing and cast:** Witnesses are clothed; the seated bare male upper torso is ordinary traditional dress. Human skin sample: native crop `(1400,442)`–`(1424,466)`, median RGB `(137,104,21)`, R−B `116`; it reads as warm brown. Krishna reads deep indigo-blue. The central figure's several oversized necklaces and large medallions at approximately `x=665–930, y=190–445` exceed the restrained ochre ornament in the Vishvarupa/adult Krishna contracts.
- **Text/signature artifacts:** None visible, including corners, ground, or mural field.
- **Scene and reference fidelity:** The mapped photo 005 is a many-faced universal form and is only broad episode/scale guidance; the plan correctly calls for a single-face four-arm figure. The candidate has the assembly, witnesses, and recoiling seated Kuru figure. However, the cosmic worlds and small figures occupy a large separate scalloped field behind/around Krishna (`x≈320–1170, y≈0–590`) rather than remaining within one body silhouette as required. The decorative gold architectural frame and columns run around all four edges (`x=0–1669, y=0–940`); a viewer sees it as a separate outer border, contrary to the full-bleed series rule.
- **Character/deity contract:** Four arms are intentional and correctly attached; one face and bare forehead are correct. The cosmic field outside the body's silhouette and excess necklace/regalia density conflict with the stanza plan/character contract. The outer border conflicts with the series bible.
- **Verdict: `needs-fix`.** Clear, full-frame border, separate cosmic field, and over-dense central jewelry are visible at native size; the border alone is an image-level defect.

Plan reference: frozen plan stanza 5, lines 109–123; series full-bleed rule at `series.json:20–21`; Vishvarupa contract `character.json:6–7`; adult Krishna ornament contract `character-v001.json:20–21`. Reference map stanza 5: `reference-map.json:56–65`.

### Stanza 6 — `d086-s006`, landscape `candidate-v002.png`

**Inspection finished:** `2026-12-06T08:01:36Z` UTC. **Bound candidate SHA-256:** `aafee8e6383f4c8a68fd9ad8e448176fed432e97355eb8febaf7fefdc228d7bc`.

- **Anatomy:** Krishna is one coherent four-armed figure with one face and attached arms. Arjuna has one face and two attached arms; no extra, fused, or duplicated limb is visible. The miniature witnesses and cosmic forms are too small for digit counting, but nothing visibly wrong at that scale. No Krishna feet are visible to count.
- **Faces:** Krishna's forehead is bare; both principal faces are coherent and distinct. No malformed or duplicate face is visible.
- **Hands/feet:** Krishna's open lower hand has four fingers plus thumb. The other hands hold the attributes/reins; Arjuna's hand-under-chin pose is partly occluded and shows no visible digit defect. No main open foot is visible.
- **Clothing and cast:** Arjuna is fully and modestly clothed. Human skin sample on Arjuna's cheek: native crop `(415,345)`–`(439,369)`, median RGB `(164,87,37)`, R−B `127`; it reads warm brown rather than orange. Krishna reads deep indigo-blue. Ochre jewelry is matte.
- **Text/signature artifacts:** None visible in the sky, chariot, or corners.
- **Scene and reference fidelity:** The mapped photo 006 is a crowded cosmic-form portrait; the plan explicitly asks for a quiet chariot and simplified universal form. The candidate shows troubled Arjuna, a bow beside him rather than aimed at Krishna, one four-armed Krishna, and restrained cosmic vignettes. It follows the planned scene and the reference's episode without copying the photo's many heads/arms. No disclosed mismatch or no-reference deviation applies.
- **Character/deity contract:** One face, four arms, bare forehead, indigo skin, and warm-brown Arjuna meet the relevant contracts. No clear contract-level defect is visible.
- **Verdict: `pass`.**

Plan reference: frozen plan stanza 6, lines 126–140; Vishvarupa contract `character.json:6–7`; Arjuna contract `character.json:6–7`; adult Krishna contract `character-v001.json:15–23`. Reference map stanza 6: `reference-map.json:67–76`.

### Stanza 7 — `d086-s007`, landscape `candidate-v002.png`

**Inspection finished:** `2026-12-06T08:02:12Z` UTC. **Bound candidate SHA-256:** `402db01df104de8ce60c4960e4e43b332ecbdb1a70138520f85282c4e1cca79f`.

- **Anatomy:** Krishna's body and arms are attached and proportionate. Both clearly visible Krishna feet at the bottom of the image have four separated toes each, rather than five: left foot approximately `x=315–390, y=835–880`; right foot approximately `x=875–1000, y=855–905`. The missing fifth toe is visible at enlarged scale and both feet are large enough to resolve; this is a main-figure digit defect, not a miniature observation. Bhishma's two arms and joined hands are attached; the distant soldiers are too small for digit counting and show no discernible defect.
- **Faces:** Krishna, Bhishma, and the small fatigued Arjuna have distinct coherent faces. Krishna's forehead is bare. Bhishma's gaze is toward Krishna.
- **Hands/feet:** Krishna's held-disc hand is partly occluded by the flat discus, with no extra digit visible. Bhishma's joined hands are cleanly shaped. The two four-toed Krishna feet are the needs-fix finding.
- **Clothing and cast:** Traditional clothing and Bhishma's modest battle armor are appropriate. Human skin sample on Bhishma's cheek: native crop `(1350,310)`–`(1374,334)`, median RGB `(161,85,32)`, R−B `129`; it reads warm brown. Krishna is deep indigo-blue.
- **Text/signature artifacts:** None visible in the full image, sky, ground, or corners.
- **Scene and reference fidelity:** Reference 007 depicts Krishna advancing with the discus toward Bhishma and matches the planned episode. The candidate shows the held flat ochre discus without fire or emitted light, kneeling Bhishma with joined hands, and tired Arjuna near the chariot. No disclosed mismatch or no-reference deviation applies.
- **Character/deity contract:** Bare forehead, indigo skin, two-arm adult Krishna, and warm-brown human skin comply. The two four-toed feet violate the explicit no-extra/missing-digit anatomy requirement.
- **Verdict: `needs-fix`.** The two feet are in the foreground and their four separated toes are apparent in detail; this is an actual main-character digit error.

Plan reference: frozen plan stanza 7, lines 143–157; adult Krishna contract `character-v001.json:15–23`; Bhishma contract `character.json:6–7`; series digit rule `series.json:56–57`. Reference map stanza 7: `reference-map.json:78–87`.

### Stanza 8 — `d086-s008`, landscape `candidate-v003.png`

**Inspection finished:** `2026-12-06T08:02:39Z` UTC. **Bound candidate SHA-256:** `6568f4378d1783082716233ce3f00f9a9d028e2c75841c2273662d3c2b2b16d4`.

- **Anatomy:** Krishna has one coherent body and two attached arms; Arjuna has one face and two attached arms. Krishna's open hand bracing the chariot at approximately `x=945–1090, y=795–850` shows four fingers plus thumb. His visible left foot shows five toes; the other foot is covered by the dhoti. Arjuna's hand resting across his chest at approximately `x=1210–1285, y=430–480` has only three resolved fingers plus thumb (four digits total), with no fifth finger. The enlarged hand is large enough to resolve and is a genuine digit defect. No duplicated person or malformed animal is visible; the distant elephant is small but coherent.
- **Faces:** Krishna's and Arjuna's faces are coherent and distinct; no forehead mark is visible on Krishna or Arjuna. The small army figures are too small for fine facial inspection and show no visible defect at native scale.
- **Hands/feet:** Krishna's planted hand and visible foot have five digits each as counted above. Arjuna's chest hand has only four digits in total; bow-gripping hand has no visible extra digit. This is the needs-fix finding.
- **Clothing and cast:** Traditional dress is modest; no exposed skin beyond ordinary male upper-body dress. Arjuna's highly patterned cuirass and elaborate tiered crown/helmet (`x≈1110–1390, y≈95–610`) exceed the Arjuna contract's restrained attire/modest armor. Human skin sample on Arjuna's cheek: native crop `(1240,245)`–`(1264,269)`, median RGB `(174,96,44)`, R−B `130`; despite its ochre surroundings, it reads as warm brown, not orange/copper. Krishna reads deep indigo-blue.
- **Text/signature artifacts:** None visible in the sky, ground, chariot, or corners.
- **Scene and reference fidelity:** Reference 008 is a three-scene collage. The candidate follows the plan's choice of the Karna serpent-arrow/crown moment as the central action and uses a distant elephant cue; the missile passes over Arjuna and no body strike or gore is shown. The chariot is the horizontal anchor and Krishna's protective intervention is legible. No disclosed mismatch or no-reference deviation applies.
- **Character/deity contract:** Krishna's bare forehead, blue skin, and two-arm anatomy comply. Arjuna's face/skin read correctly, but the four-digit hand violates the no-extra/missing-digit rule; his ornate cuirass/headgear exceed the restrained clothing/modest armor contract.
- **Verdict: `needs-fix`.** The four-digit hand is visible at the cited native-pixel region and the principal warrior's armor/headgear visibly exceed the contract.

Plan reference: frozen plan stanza 8, lines 160–174; Arjuna contract `character.json:6–7`; adult Krishna contract `character-v001.json:15–23`; series digit/text rules `series.json:51–58`. Reference map stanza 8: `reference-map.json:89–98`.

## Recommendation and captain-call inventory

Keep all four candidates unapproved. Request new versions for stanzas 5, 7, and 8 that correct the cited issues; stanza 6 passes this independent review for its exact checksum. No unresolved product choice or captain decision was created by these findings. **Captain-call inventory: empty.**
