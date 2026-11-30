# D019 landscape independent review B

## Scope and method

I independently reviewed landscape candidates S005 v005, S006 v005, S008 v005, and S009 v005 against their full-resolution files (1672×941), enlarged detail crops made only under `.review-scratch/` in this worktree, mapped reference photos, and the frozen final plan and character/scene contracts. I did not read prior review reports, producer review files, or approval records. No source image or reference was modified. No artwork approval is granted or inferred; all candidates remain unapproved.

The map assigns S005→`intake/D019/005.jpg`, S006→`006.jpg`, S008→`008.jpg`, and S009→both `009.jpg` and `009-2.jpg` (`reference-map.json:67,78,100,111,122`). Captions and the plan establish the corresponding contextual scenes (`photo-captions.txt` sections `005.jpg`, `006.jpg`, `008.jpg`, `009.jpg`, `009-2.jpg`; plan stanza entries at `art/plans/d019.json:260,314,422,476`). Canonical source meaning and plan briefs govern interpretation. The OneDrive copies of all five mapped photos were present and had the same SHA-256 values as the worktree intake copies.

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d019-review-b/expected.sha256'`; every listed candidate, reference map, caption file, and frozen contract returned `OK`. I used `identify` to confirm each candidate is 1672×941. For skin readings, I sampled skin-only 11×11 pixel patches in ImageMagick and calculated the channel medians; the reported R−B is median R minus median B. Focus crops were generated with `convert` to explicit absolute paths under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/8/narayaneeyam/.review-scratch/` only.

The following were the actual SHA-256 values of the contract files read; all match the expected values in the task brief:

| Contract file | SHA-256 |
|---|---|
| `art/plans/d019.json` (frozen final plan) | `63ec5ff0632705851f044f19bef91717fce0a480a706a8c69cb6f3de992643e7` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d019-marisha/character.json` | `0ee93eecababb07269b086584f5d3acaa03c948d65396f9edde4f9237aa379b8` |
| `art/bible/characters/d019-prachetas/character.json` | `a5bd17b767536c2752222fe31152177ae169f96faa4de909e8351192d7ac6d86` |
| `art/bible/characters/d019-royal-family/character.json` | `ae951651f312282fe5d9df3b43f959db06564e1dc909a429fd743f22304df4e3` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/garuda/character.json` | `574f6ce4c4488129b475bf6967dd8e0219e16bb213a27212f4fd35d446755035` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `art/bible/characters/d027/scene-contracts.json` | `d2783b2dac71cd777a732cfca5d9ea1e1f06729b9468ee90345c0d98efc52fa4` |

The read-only source file hashes were `content/sources/d019/reference-map.json` = `c32e6dd09ccb4c16973ae8882ee130d2dd64c1f86e4444883dc804a09e1ebae7` and `intake/D019/photo-captions.txt` = `5d0c0f9295be24025f45a0c9c84b858b5408251ef57b9fc1b4e984c7b8464a11`.

## S005 v005 — reviewed 2026-11-29T15:52:27Z

Candidate: `artifacts/d019/s005/landscape/candidate-v005.png`  
SHA-256: `4362e58720af20a6cb0bbf0392be4a8354a7d8f26d9aa4a871bf4fa09b928998` (verified).

- **Anatomy:** The father and Narada each have one proportionate head, connected arms and legs, and distinct faces. The ten-brother group is distinct, with five visible behind and five seated in front. No duplicate or fused people.
- **Faces:** Both focal faces are legible and intact; no malformed features. The father has no visible forehead stroke. Narada has a narrow pale U-shaped forehead mark (around x842–860, y148–164); it is not disclosed by the S005 plan or Narada contract. This is a reported forehead residual auto-accepted under the standing captain rule.
- **Hands/feet:** Narada’s open teaching hand at approximately x610–684, y236–273 has **three extended fingers plus a thumb (four digits total)**; the fourth finger is absent. This is plainly visible in the full scene and enlarged crop and is a genuine hand-digit defect. The father’s hands are joined in prayer. Each of the four visible main-figure feet (two father, two Narada) shows five toes; no toe defect found.
- **Clothing and cast:** Both men are modestly clothed in traditional garments. The father’s crown and jewelry read as royal dress; no exposed skin beyond the ordinary bare male upper torso. The group wears simple wraps.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark in the candidate. I checked the ground and corners.
- **Scene and reference fidelity:** The father–Narada teaching focus is clear and is fixed: Narada faces the seated father and gestures while holding the veena; the Prachetas remain a secondary distant group. This follows the plan’s canonical father/Narada sequence rather than the source photo’s less specific sage gathering (plan `:274–277`; caption anchor `photo-captions.txt` section `005.jpg`).
- **Character/deity contract and skin:** The sampled skin patches visibly read orange/copper and exceed the captain’s numeric threshold: father at (300,430), RGB median [209,119,40], R−B **169**; Narada at (750,390), [226,128,37], **189**; Prachetas at (1190,445), [203,116,38], **165**. These are reported skin residuals auto-accepted under the standing captain rule. Skin is not warm brown at those sampled sites.
- **Verdict: needs-fix.** The teaching focus repair is successful, but the missing fourth finger on Narada’s open hand remains a visible defect at the cited region.

## S006 v005 — reviewed 2026-11-29T15:52:27Z

Candidate: `artifacts/d019/s006/landscape/candidate-v005.png`  
SHA-256: `bfc9fcdb607bf128912eb16848e27947a7018db41d495c48b2e85952678441aa` (verified).

- **Anatomy:** Vishnu has exactly eight attached, separated arms and one head. Garuda has one continuous bird body, one hooked-beak head, two connected wings, two legs, and both joined hands fully inside the frame. The brothers form a distinct ten-person group (five standing and five kneeling). No malformed faces, extra arms, duplicated people, or fused bodies.
- **Faces:** Vishnu and Garuda’s faces are intact. Vishnu has a small ochre U-shaped forehead mark (approximately x1240–1252, y164–187), not stated in the plan or character contract. Reported as a forehead residual auto-accepted under the standing captain rule.
- **Hands/feet:** Garuda’s overlapping joined prayer hands read as natural namaste occlusion, not as a malformed or fused hand; both wrists and arms connect normally and both hands are in frame. Vishnu’s open blessing palm shows four fingers and a thumb. Garuda’s two visible feet have three forward talons each; no extra or disconnected claw is visible. The brothers’ digits are too small to resolve reliably at their depicted scale; nothing visible at that scale is wrong.
- **Clothing and cast:** Traditional modest dress; Garuda’s ochre ornaments are restrained. Bare male torsos are ordinary traditional dress.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark, including in the water, ground, or corners.
- **Scene and reference fidelity:** The eight-armed arrival on Garuda before the ten Prachetas matches S006 and reference photo `006.jpg` (plan `:314–358`; map `reference-map.json:78`). Both repaired hands are fully framed; the central prayer-hand overlap is visually normal.
- **Character/deity contract and skin:** Vishnu reads as matte deep indigo-blue; Garuda as a single warm-brown/ochre feathered bird. The Prachetas patch at (150,510) has RGB median [195,107,44], R−B **151**, reads orange/copper rather than warm brown, and exceeds the numeric limit. This skin residual is auto-accepted under the standing captain rule and is still reported.
- **Verdict: pass.** The review-A hand-framing issue is fixed; the joined-hand overlap is natural. No other non-auto-accepted defect was seen.

## S008 v005 — reviewed 2026-11-29T15:52:27Z

Candidate: `artifacts/d019/s008/landscape/candidate-v005.png`  
SHA-256: `ef055290b9d52b6429a77e006452e79c64f6ee627e03bfa1c27bd9a364583f63` (verified).

- **Anatomy:** Vishnu has exactly eight distinct attached arms. The ten brothers are distinct (five standing and five kneeling); Marisha is one adult woman with connected arms and legs. No fused bodies, extra limbs, or malformed faces.
- **Faces:** Faces are intact. Vishnu’s small ochre U-shaped forehead mark is visible; it is not disclosed by the S008 plan or Vishnu contract and is recorded as a forehead residual auto-accepted under the standing captain rule. Marisha has no visible face mark.
- **Hands/feet:** Vishnu’s visible open palms each show four fingers plus a thumb. Marisha’s two visible feet each show five toes; Vishnu’s two visible feet each show five toes. Prachetas’ hands and feet are tiny at this scale; no visible digit error.
- **Clothing and cast:** Modest cream/ochre garments and Marisha’s muted green sari with restrained painted ornaments. Bare male torsos are ordinary traditional dress; no sexualized framing or branches emerging from Marisha.
- **Text/signature artifacts:** No readable text, captions, signature, logo, or watermark; checked background, ground, and corners.
- **Scene and reference fidelity:** The prophecy remains a future promise: Vishnu addresses the brothers, with Marisha as a distinct adult presence in a leafy bower, not a completed wedding. This follows plan `:422–466` and reference photo `008.jpg` (`reference-map.json:100`). **The review-A mottled-skin fault is not fixed:** enlarged view shows irregular, repeated flecked/mottled patches across the exposed back-row torsos and upper arms (approximately x50–750, y275–480). The uneven, pebbled skin surface remains visible in the full image and conflicts with the matte flat-color/no-texture-overlay contract. This is the only non-auto-accepted defect found.
- **Character/deity contract and skin:** Vishnu reads as deep muted indigo-blue, not a different deity palette. Prachetas patch (400,350): RGB median [250,196,109], R−B **141**; Marisha cheek patch (1530,280): [196,107,51], **145**. Both read as warm brown at the sampled sites and are within the stated upper guide. No orange/copper appearance at these measured patches.
- **Verdict: needs-fix.** The repeating irregular skin texture is still visibly present on the specified exposed areas.

## S009 v005 — reviewed 2026-11-29T15:52:27Z

Candidate: `artifacts/d019/s009/landscape/candidate-v005.png`  
SHA-256: `0217f14179acd513b6a0ede6d6e0db51a3d916533f320e4c32a459bbcf459d47` (verified).

- **Anatomy:** Counted ten distinct Prachetas (five standing and five kneeling). Brahma has four heads total (three frontal faces and a rear-facing fourth) and four distinct attached arms/hands. Marisha is one adult woman with ordinary proportions. No duplicate Narada, malformed faces, fused people, or extra limbs.
- **Faces:** Faces are intact. Brahma visibly has three short pale horizontal forehead strokes (approximately x1000–1030, y189–206), not disclosed in the Brahma contract or S009 plan. This is recorded as a forehead residual auto-accepted under the standing captain rule. Marisha has no visible forehead mark.
- **Hands/feet:** Brahma’s raised open stop palm shows four fingers and a thumb. Marisha’s joined hands are naturally occluded. Prachetas’ visible feet show five toes where individually resolvable; the smallest toes are observations at mural scale, with no visible defect. Brahma’s and Marisha’s visible feet each show five toes. No malformed hands or feet.
- **Clothing and cast:** Modest traditional garments; bare male torsos are ordinary traditional dress. Marisha is seated calmly at the side, with no sexualized framing or attached branches.
- **Text/signature artifacts:** No readable text, signature, caption, logo, or watermark. Brahma’s open scripture bears only nonlegible painted line marks, not readable writing; no artifact found in the ground, foliage, or corners.
- **Scene and reference fidelity:** The review-A scene fault is **not fixed**. The fire is visibly burning a radiating pile of loose sticks on open ground at approximately x690–820, y630–790; it is separated from the obstructing tree groups by clear ground/plant spacing, and no trunk or standing tree is visibly being burned. Brahma is between the brothers and grove and raises a stopping palm, but the plan requires controlled fire *against dense obstructing trees* (plan `:476–505`). Thus the required tree-fire relationship is missing despite the fire and intervention being present. Reference photo `009.jpg` shows forest fire; `009-2.jpg` supplies the later Marisha context (map `:111,122`). The current image also introduces a peaceful Marisha presence as a secondary element, but the fire remains a campfire-like stick pile rather than fire against the obstructing grove. No extra Narada is present; the planned count of ten Prachetas is correct.
- **Character/deity contract and skin:** Brahma’s measured patch at (1000,470) is RGB median [176,139,36], R−B **140**, visually consistent with his rose-ochre contract. Prachetas at (160,350): [195,116,44], **151**, visibly orange/copper and above the limit; this skin residual is auto-accepted under the standing captain rule. Marisha’s exposed arm at (1450,560): [227,162,88], **139**, visually warm brown. No deity palette mismatch.
- **Verdict: needs-fix.** The controlled fire is still on open-ground kindling, separate from the obstructing trees, contrary to the required focal action.

## Recommendation and captain-call inventory

Revise S005’s Narada hand, S008’s exposed-skin surface, and S009’s fire placement/relationship to the obstructing trees, then obtain new independent exact-checksum reviews for those new candidates. S006 is visually clear under this review’s standard. None of these findings raises a product or approval choice for the captain; the pending captain art approval remains the standing state, not a decision this review raises. My captain-call inventory is empty. No artwork is approved by this report.

## Evidence commands

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d019-review-b/expected.sha256'` — all entries `OK`.
- `sha256sum <all frozen contract paths and source map/caption paths>` — recorded exact values above; each contract matched its expected digest.
- `identify <each candidate path>` — each reported `PNG 1672x941`.
- `convert <candidate> -crop <region> +repage -resize <enlargement> <absolute .review-scratch output>` — used for hands, feet, torsos, faces, skin texture, fire, trees, and ground; input paths were read-only.
- `jq` on the frozen plan and chapter content, and `cat` on the map and captions, were used to resolve stanza scenes and reference mapping; plan anchors are listed with each image.
- Review time recorded for the independent visual inspection: `2026-11-29T15:52:27Z`.
