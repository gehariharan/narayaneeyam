# Independent visual review — Dasakam 91

## Scope and method

I independently reviewed the three exact landscape candidates below at their native 1670×941 resolution, then examined enlarged crops of the principal faces, hands, feet, bodies, scene groups, and edge areas. Source candidates and references were read-only. All crops and enlargements were written under this worktree's `.review-scratch/d091-review-b/`; no candidate or master was changed. I did not inspect prior review records or reports. These are independent review findings, not an artwork approval; all three candidates remain unapproved.

Contract hashes were read with `sha256sum` on the seven frozen contract paths listed below and matched their expected values. `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d091-review-b/expected.sha256'` returned `OK` for all three candidate paths. The actual candidate hashes below therefore match the expected checksums. `identify` reported 1670×941 pixels for each candidate. The focused views were created with `magick <read-only-input> -crop ... <absolute-path-under-worktree>`, and skin measurements were taken from skin-only pixel patches with ImageMagick text pixel output and the median of per-pixel R−B values. The described visual findings come from inspecting the full image and those crops, not from names or checksums alone.

## Contract and reference evidence

All seven frozen contract files matched their expected SHA-256 values when hashed:

| File | SHA-256 |
|---|---|
| `data/d091-production/review-contract-b/art/plans/d091.json` | `0b88fde72df85fcb24fedab9662b67256605d5c5f520e722ce5b21dea1cce918` |
| `data/d091-production/review-contract-b/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `data/d091-production/review-contract-b/art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `data/d091-production/review-contract-b/art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `data/d091-production/review-contract-b/art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `data/d091-production/review-contract-b/art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `data/d091-production/review-contract-b/art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

The actual SHA-256 of `content/sources/d091/reference-map.json` is `aa618c635e7e630a67ce46ccc6b5f8bb151790ac537bd27f341c8a49545fbe7b`. The requested `content/sources/d091/photo-captions.txt` does not exist in this checkout. The stanza plan points to `intake/D091/photo-captions.txt`; that file exists both in the checkout and OneDrive and both copies hash to `a76705553edbe6098d318fdd03326e1ed334e5bbcf92581e995d741132ebd589`. I used the plan's caption anchors and these identical intake copies; the missing `content/sources` path is recorded here rather than silently substituting it.

Reference mapping and source lines: `art/plans/d091.json` rows for stanzas 5, 6, and 7 begin at lines 237, 286, and 335; `content/sources/d091/reference-map.json` maps them to `intake/D091/005.jpg`, `006.jpg`, and `007.jpg` at lines 56–58, 67–69, and 78–80. Their chapter content begins at `content/daskams/d091.json` lines 84, 101, and 118. Reference photo SHA-256 values are respectively `5c9e6a6bbabafa8e055ed52a751c7d66a2ddd5aac819a09b5488c518202d11fa`, `01b4d6464fa382904abbeb0992769560701738796d970a119f6c5ec2bacb64a0`, and `60574ea86bd7181f711b29ca4b8501ff483e767fe14fd1a79ae7fcef257cf91b`.

The bound amendment requires human skin to read warm brown and accepts skin-only median R−B values up to about 140 when that appearance remains warm brown (`series-amendment-v001.json`, lines 8–12). Krishna's bound v002 contract requires youthful deep matte blue skin, ordinary two-arm/two-leg anatomy, yellow dhoti, muted red-orange shawl, a low band and one upright feather, with a bare forehead or small U-shaped namam permitted (`character-v002.json`, lines 7–13 and 48). Bhattathiri's clean-shaven older identity, ash stripes and central mark, warm-brown skin, tuft, cream dhoti, sacred thread, and restrained beads are specified in `bhattathiri/character.json`, lines 15–23.

## Candidate reviews

### Stanza 5 — landscape candidate v003

- **Candidate and checksum:** `artifacts/d091/s005/landscape/candidate-v003.png` — `7ba84b5ad3abd3cba6f9728495c966a11e0a4c743585e2d5660885b2d416634d` (verified `OK`).
- **Inspection finished:** `2026-12-06T22:06:01Z` (`date -u`).
- **Anatomy:** Bhattathiri's raised-arm dance pose and extended opposite arm remain connected and proportionate; no fused or duplicated people. His two visible feet each show five toes. Krishna has two attached arms and legs; both visible feet show five toes. The visible relaxed hands are coherent at native size.
- **Faces:** Bhattathiri's older clean-shaven face, tuft, ash stripes and central mark are legible and intact. Krishna's youthful face is calm and undistorted. The gathered devotees are distinct, with no accidental duplicate faces.
- **Hands and feet:** Bhattathiri's raised and extended open hands each show five digits. Krishna's visible relaxed hands show five digits each. The toe counts are five on each of the four visible feet of the two main figures; no malformed or fused digits are apparent.
- **Clothing and cast:** Modest traditional garments throughout. Bhattathiri's bare upper torso and the other traditionally dressed male devotees are ordinary dress. Krishna wears yellow and muted red-orange with the simple low band/feather; no disallowed elaborate ornament.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark is visible, including on the ground and corners.
- **Scene and reference fidelity:** The continuous courtyard gathering shows singing, clapping and dancing, with Bhattathiri ecstatic and Krishna standing without an instrument, as stanza 5 requires (plan lines 237–285). The mapped photo 005 shows Krishna among a larger singing/dancing village crowd, a close thematic match as the plan says. The candidate recomposes it as the specified mural scene instead of copying its flute-playing pose.
- **Character/deity contract:** Bhattathiri's sampled torso patch at candidate pixels `(680,360)` size `24×24` has median R−B **115** and reads warm brown. Krishna reads deep matte blue, with the allowed small U-shaped forehead mark, low band, and one feather; no extra face, arms, or legs.
- **Verdict: pass.** No full-image-noticeable defect found.

### Stanza 6 — landscape candidate v003

- **Candidate and checksum:** `artifacts/d091/s006/landscape/candidate-v003.png` — `7fe87a5b49809c2b8c2a12084d20b2bf93af1fa59948619b0ebd3131717de867` (verified `OK`).
- **Inspection finished:** `2026-12-06T22:03:39Z` (`date -u`).
- **Anatomy:** The seated Bhattathiri and Krishna have connected, coherent limbs and ordinary proportions. The deer, bird, and fish are recognizable and have no visible malformed anatomy. The two ordinary people remain distinct; the rightmost person's foot naturally meets the mural edge. No fused or duplicated bodies.
- **Faces:** Krishna's youthful face and Bhattathiri's older clean-shaven face are legible and consistent with their contracts. The two ordinary people have distinct faces and gestures.
- **Hands and feet:** Krishna's open presenting hand shows five digits; the resting hand has four visible fingers while its thumb is obscured by the pose, with no visible digit defect. His one visible foot shows five toes. Bhattathiri's joined prayer hands overlap naturally; his feet are covered by his seated dhoti. The ordinary figures' visible open gestures and feet appear connected and proportionate.
- **Clothing and cast:** Traditional modest dhotis and shoulder cloths. The ordinary men's bare upper torsos are traditional dress, not exposed skin beyond ordinary clothing. Krishna's blue/yellow/red-orange palette and restrained low band/feather comply.
- **Text/signature artifacts:** No text, signature, logo, or watermark is visible on the mural, river, ground, or corners.
- **Scene and reference fidelity:** The plan expressly discloses that photo 006 is a five-panel elemental tableau that omits birds, fish, animals, people, friends and enemies and should be used only for elemental context (plan lines 286–334). That mismatch is present in the reference. The candidate follows the final scene brief with a single continuous landscape and includes earth, stream, wind, fire, open sky, bird, fish, deer, Bhattathiri, and two people showing greeting/aversion; Krishna appears once as the central devotional focus. The disclosed reference deviation does not appear as a candidate defect.
- **Character/deity contract:** Bhattathiri's torso patch at `(425,450)` size `24×24` has median R−B **92** and reads warm brown. Additional skin-only patches on the greeting and turning people at `(1300,300)` and `(1500,300)`, each `24×24`, measure **124** and **130**; both read as warm brown in the image. Krishna reads deep matte blue and has the allowed U-shaped namam, simple low band and one feather.
- **Verdict: pass.** No full-image-noticeable defect found.

### Stanza 7 — landscape candidate v004

- **Candidate and checksum:** `artifacts/d091/s007/landscape/candidate-v004.png` — `05159da2951cc236b9f6a2faf13f33716bac44845ba19fc68c85e20e59d9e7c7` (verified `OK`).
- **Inspection finished:** `2026-12-06T22:04:15Z` (`date -u`).
- **Anatomy:** Krishna is a single youthful figure with two attached arms and legs. His two feet are fully shown on the lotus; both have five toes. Bhattathiri's seated limbs and overlapping hands are connected; no visible fused or missing limb. Faces and bodies are not duplicated.
- **Faces:** Bhattathiri's closed-eyed meditation face remains legible, clean-shaven and consistent with his age and identity. Krishna's youthful face is undistorted. Bhattathiri's forehead ash stripes and central mark match his contract; Krishna's mark is a small U shape allowed by v002.
- **Hands and feet:** Krishna's open hand shows four fingers plus thumb (five digits); four fingers are visible on the resting hand, with its thumb obscured by the pose. His two feet show five toes apiece in enlarged views. Bhattathiri's hands rest together in meditation without a visible digit defect; his feet are covered by his seated dhoti.
- **Clothing and cast:** The two figures wear modest traditional clothing; Krishna's yellow dhoti, muted red-orange shawl and simple low band/feather comply. The small traditional ornaments are restrained. No eroticized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including on foliage, water, ground, and corners.
- **Scene and reference fidelity:** Plan lines 335–383 and canonical content stanza 7 call for unshaken meditation at Krishna's feet and moonlike cooling from the toenails. The candidate shows this relationship, the low lotus seat, pale nail highlights, and a calm night landscape without rays. The plan discloses that photo 007 is a modern scholar/science image with Krishna's radiant face and does not show the canonical feet/nail-moon scene; this mismatch is present in the reference. The candidate follows the final plan rather than copying that scene.
- **Character/deity contract:** Bhattathiri's torso skin-only patch at `(435,540)` size `24×24` has median R−B **111** and reads warm brown. Krishna is deep matte blue and otherwise matches the youthful character contract.
- **Verdict: pass.** No full-image-noticeable defect found.

## Recommendation and captain-call inventory

Recommend retaining all three candidates as **independently reviewed pass** for their exact checksums; this review does not approve or select artwork. No unresolved captain decision was raised by these findings. Captain-call inventory for this review is empty; the standing pending art approval remains unchanged and is not a decision raised by this review.
