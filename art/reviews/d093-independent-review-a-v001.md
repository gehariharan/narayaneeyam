# D093 landscape candidate review

## Scope and method

Independent read-only visual review of the four candidates selected by the task brief. Each candidate was opened at full native resolution, then inspected in separately cropped full-resolution detail views under `.review-scratch/d093-review-a/` in the `/15/narayaneeyam` worktree. Crops were made with ImageMagick `magick input -crop ... +repage output`; inputs remained unchanged. I inspected faces, visible limbs and digits, clothing, ground/water and image corners for artifacts. Skin measurements below are medians from 40×40 skin-only patches: ImageMagick separated RGB channels; values are rounded to 8-bit levels, and R−B is the red-minus-blue median.

The exact candidate checksum list was checked with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d093-review-a/expected.sha256'
```

All four lines returned `OK`. `identify` reported 1672×941 (stanzas 1, 2, 4) and 1670×942 (stanza 3). Contract checksums below were measured with `sha256sum`; each matched its supplied expected value. Skin patches were measured with `magick <candidate> -crop 40x40+<x>+<y> +repage -separate -format '%[fx:median] ' info:`; the normalized channel outputs were converted to rounded 8-bit RGB values for reporting. The plan scene briefs and reference mappings were read directly. References map one-to-one by caption-numbered filename: `001.jpg` to stanza 1, `002.jpg` to stanza 2, `003.jpg` to stanza 3 and `004.jpg` to stanza 4 (reference-map lines 12–15, 23–26, 38–41 and 49–52). Both the worktree intake photos and same-numbered OneDrive photos were present. `sha256sum` showed that each OneDrive reference photo has the same checksum as its worktree counterpart (the four hashes listed in reference-map lines 15, 26, 41 and 52).

### Contract and source hashes

| File | SHA-256 |
|---|---|
| Frozen final plan `data/d093-production/review-contract-a/art/plans/d093.json` | `e9936f5af256773da8ba6c65ac6f67ac76c7ecbeff874e3a3db906186c1b7500` |
| Frozen series bible `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| Frozen `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| Frozen `art/bible/characters/d093-child/character-v001.json` | `3ccffe09603816aacbd5319246c37b25edfd458260b8327b40d38207a828d357` |
| Frozen `art/bible/characters/d093-pingala/character-v001.json` | `3776753b593e180009bc926dcc25cdf28de1ab9838b98028d4746e39c2c541bc` |
| `content/sources/d093/reference-map.json` | `b9ee5f9b88e22835064783af6949abd97512ae5b6695da13f8bde538f3d5983b` |
| `content/sources/d093/photo-captions.txt` | `872f842af0e812f6f76d0982ef848e4abb393ad4c1b42d7676f7b2138d1189e6` |

The applicable character rules are the older, clean-shaven, warm-medium-brown Bhattathiri with horizontal ash stripes and central forehead mark (Bhattathiri contract lines 16–23), and one deep-muted-indigo Narayana with four attached arms in these scenes and restrained crown/ornament (D027 contract lines 13–25). The series requires matte mural rendering, no readable text/signature/watermark and ochre rather than metallic gold (series bible, `style.description`, lines 4–6 and `global_avoid`, lines 28–39). Child and Pingala contracts were hash-checked and recorded but neither character is in these four plan entries.

The frozen plan's landscape metadata still names `candidate-v001` for each of these stanzas (plan lines 73–80, 124–131, 174–181 and 224–231). The task explicitly selected v005/v003/v004/v002; I reviewed those exact files and applied the frozen plan's scene and character rules. The mismatch is noted so the review is not mistaken for approval of plan metadata.

## Image findings

### Stanza 1 — `candidate-v005.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/20/narayaneeyam/artifacts/d093/s001/landscape/candidate-v005.png`
- **SHA-256:** `c9b5679f5842d0f81a86add3c7a1d13ff1dcaa721897beb26f819c6a2ded1745`
- **Finished inspection (UTC):** `2026-12-07T03:26:59Z`
- **Anatomy:** Bhattathiri has one coherent body; Narayana has one head and exactly four attached arms. No fused or duplicated people.
- **Faces:** Both faces are legible and proportionate. Bhattathiri's ash stripes and central mark match his contract. Narayana has a small vertical forehead mark at approximately x=1186–1205, y=94–114. The D027 contract does not disclose a forehead mark; this is a visible, unauthorized mark.
- **Hands/feet:** Bhattathiri's joined prayer hands show five digits on each; his visible foot shows five toes. Narayana's open lower hand shows five fingers and both visible feet show five toes. The attribute hands are occupied by their objects and show no visible malformed digits.
- **Clothing and cast:** Modest cream dhoti, sacred thread and beads; bare male upper torso is ordinary traditional dress. No other cast.
- **Text/signature artifacts:** None seen at full size or in the inspected corners, ground and foliage.
- **Scene/reference fidelity:** The hermitage, household objects and seated devotee facing Vishnu follow the plan. The mapped photo `001.jpg` depicts a seated worshipper seeing Vishnu with radiant rays; the plan explicitly treats it as a broad devotional match and excludes its rays/photorealism (plan lines 63–72; caption file lines 1–6). The candidate's matte scene is consistent with that disclosed interpretation.
- **Character/deity contract:** Four-arm count and muted indigo skin fit D027. Bhattathiri's skin patch at x=280, y=520 (40×40) measured median RGB 163, 83, 27; R−B=136. Although the number is below the plan's numeric guide, the face and torso visibly read orange/copper rather than natural warm brown. This is a genuine visible contract defect. The Narayana forehead mark above is also not disclosed by the D027 contract.
- **Verdict: needs-fix.** The orange/copper skin and unauthorized forehead mark are visible defects.

### Stanza 2 — `candidate-v003.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/20/narayaneeyam/artifacts/d093/s002/landscape/candidate-v003.png`
- **SHA-256:** `608fe1ca2e3ba0253f3cf86c9686f23d2dd4673d511f1fed30e5ff68f33f0f4a`
- **Finished inspection (UTC):** `2026-12-07T03:27:02Z`
- **Anatomy:** One Bhattathiri sits beside one Narayana. The forked paths do not create a duplicate person. Narayana has one head and exactly four attached arms.
- **Faces:** Both faces are well formed. Bhattathiri's three ash stripes and central mark are contract-consistent. Narayana has a clear vertical U-shaped forehead mark at approximately x=1000–1018, y=125–150. It is not disclosed in the D027 contract and is a visible defect.
- **Hands/feet:** Bhattathiri's hand at his chest shows five fingers; his other hand rests on his knee with five visible fingers; one foot shows five toes. Narayana's open lower hand shows five fingers; both feet show five toes. No extra, fused or missing visible digits.
- **Clothing and cast:** Modest dhoti and deity garments; no sexualized framing or extra people.
- **Text/signature artifacts:** None seen, including the visible path, foliage and corners.
- **Scene/reference fidelity:** Bhattathiri looks toward Narayana with one hand at his heart, and two paths convey the choice in one scene, matching the plan (lines 96–123). The mapped photo `002.jpg` is a generic collage of teachers and animals, not this stanza's self-discernment; that mismatch is expressly disclosed in the plan (lines 114–123; caption file lines 8–13). The candidate follows the canonical scene rather than copying the collage.
- **Character/deity contract:** Bhattathiri's 40×40 patch at x=255, y=520 measured median RGB 169, 88, 36; R−B=133 and visibly reads warm brown. Narayana's indigo skin and four-arm anatomy fit D027. The unauthorized U-shaped mark on Narayana's forehead is the defect.
- **Verdict: needs-fix.** The undisclosed forehead mark is visible in the deity's face crop.

### Stanza 3 — `candidate-v004.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/20/narayaneeyam/artifacts/d093/s003/landscape/candidate-v004.png`
- **SHA-256:** `6f88bab5872a15d02c5fb0b86d08504d228a6e5f5d13048a3f6aa89724e5bc21`
- **Finished inspection (UTC):** `2026-12-07T03:27:05Z`
- **Anatomy:** One standing Bhattathiri with connected limbs; no duplicate figure or malformed face.
- **Faces:** The lined, clean-shaven face and forehead ash markings match Bhattathiri's contract.
- **Hands/feet:** His hands overlap in a resting clasp; no fused limb is visible. Both feet are visible; five toes are distinguishable on each. No open hand is shown.
- **Clothing and cast:** Cream dhoti and sacred thread; bare upper torso is ordinary traditional dress. No other cast.
- **Text/signature artifacts:** None seen in the full image, sky, ground, water or corners.
- **Scene/reference fidelity:** The standing figure, earth/trees, clear water and open sky form one landscape consistent with the plan (lines 146–173). The mapped photo `003.jpg` is a split collage of Krishna scenes and does not show earth, air and sky as teachers; the plan explicitly discloses this mismatch and gives the canonical nature-teaching scene priority (lines 163–173; caption file lines 15–20). That deviation is present; the candidate follows the canonical scene.
- **Character/deity contract:** A 40×40 skin-only torso patch at x=430, y=285 measured median RGB 182, 93, 40; R−B=142. The exposed skin visibly reads orange/copper, not warm brown. The value is below 145, but the captain's rule also requires it to look warm brown; it does not. This is a genuine visible contract defect.
- **Verdict: needs-fix.** The orange/copper skin is readily visible across the face, torso, arms and legs.

### Stanza 4 — `candidate-v002.png`

- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/20/narayaneeyam/artifacts/d093/s004/landscape/candidate-v002.png`
- **SHA-256:** `a7191bbd8a89dfc8a4db15a491af13765c542e33c87cc1ad50635bf972ebc593`
- **Finished inspection (UTC):** `2026-12-07T03:27:07Z`
- **Anatomy:** Bhattathiri is one coherent seated figure. The animal forms and small teaching group are distinct at full-image scale; no visibly malformed or duplicate figure. Miniature digits in the small background group are below useful resolution and are recorded as an observation, not a defect.
- **Faces:** Bhattathiri's face is proportionate, clean-shaven and carries the contracted ash markings. Small background faces are too small for digit-level assessment but show no visible face defect at native resolution.
- **Hands/feet:** Bhattathiri's hand resting on his knee shows five fingers; the other hand is curled at his chin, with no visible malformed digit. His feet are covered/not visible. Miniature background hands/feet are too small to resolve and are not treated as defects.
- **Clothing and cast:** Bhattathiri's dhoti and upper torso are modest traditional dress. The additional seated people and animals remain small elements within the grove scene; no exposed skin beyond ordinary dress or sexualized framing.
- **Text/signature artifacts:** None seen, including stream, ground, foliage and corners.
- **Scene/reference fidelity:** The single grove tableau contains stream, small fire, repeated trees and a waxing-to-waning moon arc, matching the plan's required elements (lines 196–223). The mapped photo `004.jpg` is a Krishna collage and does not show these metaphors; the plan discloses that mismatch and prioritizes the stanza's canonical scene (lines 214–223; caption file lines 22–27). The disclosed deviation is present, and the candidate follows the planned scene.
- **Character/deity contract:** Bhattathiri's 40×40 skin-only patch at x=180, y=490 measured median RGB 160, 83, 31; R−B=129, and the skin reads naturally warm brown. Clothing, ash marks and hair tuft are consistent with his contract. No deity appears.
- **Verdict: pass.** No visible defect meeting the review gate was found.

## Recommendation and approval state

Request revised candidates for stanzas 1–3 addressing the image-specific findings above; retain stanza 4 as a visual pass for this exact checksum. This is an independent review only. No candidate is approved, no approval manifest was touched, and all artwork remains unapproved.

The review raised no captain decision. The pending captain art approval remains the standing state and is not a decision raised by this review. My captain-call inventory for this review is empty.
