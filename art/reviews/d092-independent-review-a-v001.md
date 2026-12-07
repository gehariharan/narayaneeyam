# D092 landscape candidate review

## Scope and method

I independently reviewed four landscape candidates against the frozen D092 plan and character/series contracts. I opened each full image at its supplied native resolution, then inspected enlarged crops saved only under `.review-scratch/d092-review-a/` in this worktree. I also viewed each mapped intake reference. Skin-only patch medians were measured from the source PNG pixels with ImageMagick channel medians; coordinates below are native-image pixel coordinates. The reference map and captions are source evidence, not review criteria that override the Sanskrit or plan.

No candidate or reference file was edited. No approval manifest was changed. All art remains unapproved; this report records visual review only. These verdicts apply only to the exact candidate checksums below.

## Integrity evidence

Ran:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d092-review-a/expected.sha256'
```

All four supplied candidate lines reported `OK`:

- `artifacts/d092/s001/landscape/candidate-v004.png`: `3b4b11992fc6a2bf28e1c144a1f92ff9f2c4916894b945f5b75997e8765764e7`
- `artifacts/d092/s002/landscape/candidate-v004.png`: `30c0d30523f046c8cad0f42bf1b09e78aa9f946e1c3e303e9c3e3d690b0e10d9`
- `artifacts/d092/s003/landscape/candidate-v004.png`: `f4c7e88bc81957062fec05dd882ca370d97f0d54c147d1d1b823168cdb67f0bb`
- `artifacts/d092/s004/landscape/candidate-v005.png`: `2468303c7e18472c4e242233cf19781d5a31ce3214e22b55560976e440512a14`

I ran `sha256sum` on every frozen contract file before inspection. Each actual hash matched its expected hash:

| Frozen file | SHA-256 |
|---|---|
| `data/d092-production/review-contract-a/art/plans/d092.json` | `735aeca16959eeb89e2825f51fe28c88bf19223ae23598687faeb93a870bd14d` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/d092-kali-personification/character.json` | `fe2e4938557cba3e0d60a3c3f61d4f45f518eb139a7da5fbe31ad24f66023e7f` |
| `art/bible/characters/d092-parikshit/character.json` | `8a022ca39403f02c5714c2951d76551029e59979609a1599f0197472dba76037` |
| `art/bible/characters/d092-unnamed-worshippers/character.json` | `ee0cc7ff3de3e75396c412b4b3ba33ee8458f33c218512765711f469a9182373` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

Read-only source file hashes:

- `content/sources/d092/reference-map.json`: `a0597e4432c6bb2178621286f80519446ee511d970e36fe20fa58523ebef19f3`
- `content/sources/d092/photo-captions.txt`: `26a79dda3f79d0d8cd34fbbebefcab95fb09a06d831c0fcb4a562292964587bf`

The plan maps stanzas 1–4 to `intake/D092/001.jpg`–`004.jpg` respectively (plan lines 41–47, 84–90, 128–134, 171–177). Those numbered photos exist in both the worktree intake and the specified OneDrive intake. The plan treats them as story-context references; for stanza 3 it says the caption aligns broadly and canonical wording controls (line 134), while stanza 4's caption aligns with ridicule of devotees (line 177). The stanza 3 reference is a multi-panel devotional collage rather than the planned ritual courtyard; I followed the plan's broad-context guidance. No disclosed stanza 1–4 mismatch or no-reference exception applies.

Native dimensions verified with `identify`: stanza 1 `1672x941`, stanza 2 `1670x942`, stanza 3 `1670x942`, stanza 4 `1672x941`. Focused crops were made with `magick ... -crop ...` and explicit absolute output paths under `.review-scratch/d092-review-a/`; source candidate and reference bytes remained unchanged.

## Findings by candidate

### Stanza 1 — landscape candidate v004

- **Verified SHA-256:** `3b4b11992fc6a2bf28e1c144a1f92ff9f2c4916894b945f5b75997e8765764e7`
- **Finished inspection (UTC):** `2026-12-07T03:20:18Z` (full image plus Bhattathiri, Vishnu, feet, and reference crops)
- **Anatomy:** The kneeling Bhattathiri is one connected older figure. The shrine contains one mature Vishnu icon with one face and four attached arms: discus, conch, raised blessing hand, and mace. No extra, fused, or duplicated body is visible.
- **Faces:** Bhattathiri is clean-shaven, lined, and has the small hair tuft and ash markings. Vishnu's face is coherent and serene. No malformed face is visible.
- **Hands/feet:** Bhattathiri's joined hands are coherent; one visible foot shows five toes. Vishnu's raised open palm shows five digits. His other hands hold attributes; no visible digit defect. The remaining covered foot and grasping fingers are not exposed for a count.
- **Clothing and cast:** Cream dhoti, sacred thread, and restrained prayer beads are consistent with Bhattathiri's contract. The deity's bare torso is ordinary iconography. No sexualised framing or extra cast member.
- **Text/signature artifacts:** Checked the full image, ground, and corners; no readable text, signature, logo, or watermark.
- **Scene/reference fidelity:** Quiet shrine-courtyard worship, joined hands, modest flowers and ritual vessels, and a four-armed shrine icon fit the stanza plan. Reference photo 001 shows a devotee before a standing Krishna-like form and is context only; the candidate does not copy its framing or peacock-feather headwear.
- **Character/deity contract:** Bhattathiri skin-only patch at native `(470,365)` size `25x20` has median RGB `(176,102,46)`, R-B `130`; visually it reads warm brown. Vishnu reads deep muted indigo-blue and has no peacock feather. **Needs-fix:** the icon's crown at approximately `x=1100–1240, y=60–245` is conspicuously high and tiered, with multiple heavy bright ochre-gold necklaces, large armlets, belt and earrings across `x=970–1405, y=190–580`. This reads as elaborate metallic/palace regalia, not the D027 contract's restrained crown and sacred ornament (character file lines 16–20); the scene plan also excludes metallic gold (plan line 57). A full-image viewer would notice the prominent regalia.
- **Verdict: needs-fix.** Redraw the Vishnu ornament/crown to the restrained matte ochre treatment required by the plan and character contract.

### Stanza 2 — landscape candidate v004

- **Verified SHA-256:** `30c0d30523f046c8cad0f42bf1b09e78aa9f946e1c3e303e9c3e3d690b0e10d9`
- **Finished inspection (UTC):** `2026-12-07T03:15:36Z` (full image plus Bhattathiri, icon, both offering hands, and reference crops)
- **Anatomy:** One seated Bhattathiri and one coherent clay icon; the icon has one face and exactly four attached arms. No duplicated or fused people or malformed limbs are visible.
- **Faces:** Both faces are coherent. Bhattathiri is clean-shaven with the older lined face, tuft, and ash markings.
- **Hands/feet:** The flower hand shows a thumb and four fingers arranged around the flower; the paste bowl is supported by a coherent hand with four visible fingers and the thumb obscured by the bowl. The icon's raised palm shows five digits; attribute-gripping digits are small but show no visible error. Bhattathiri's folded lower limbs are mostly under the dhoti; digits are not resolvable at native scale and no visible error is present.
- **Clothing and cast:** Simple cream traditional dhoti, sacred thread, and beads; bare male upper torso is ordinary traditional dress. No exposed skin beyond that, sexualised framing, or extra figure.
- **Text/signature artifacts:** Full image, floor, and corners show no readable text, signature, logo, or watermark.
- **Scene/reference fidelity:** A small unpainted clay Vishnu image, one affordable flower, a small bowl of paste, and modest altar offerings match the plan (lines 94–103). Reference photo 002 is a devotional offering still life; the candidate retains the context without its lavish presentation.
- **Character/deity contract:** Skin-only cheek patch at native `(485,250)` size `20x20` has median RGB `(178,87,30)`, R-B `148`. It visibly reads orange/copper rather than warm brown and is above the bound amendment's approximate ceiling of 140 (amendment lines 9–13; plan line 101). The clay icon's orange-brown color is appropriate to unpainted clay and is not counted as human skin. **Needs-fix:** the Bhattathiri face/torso skin hue is a full-figure visible defect; redraw to natural warm brown.
- **Verdict: needs-fix.**

### Stanza 3 — landscape candidate v004

- **Verified SHA-256:** `f4c7e88bc81957062fec05dd882ca370d97f0d54c147d1d1b823168cdb67f0bb`
- **Finished inspection (UTC):** `2026-12-07T03:17:26Z` (full image plus officiant group, shrine symbol, Bhattathiri, feet, and reference crops)
- **Anatomy:** Three distinct officiants and one separate Bhattathiri are visible. The bodies and limbs connect normally; no duplicate or fused person is visible. The small group is not distorted or caricatured.
- **Faces:** All visible faces are coherent and clean-shaven where visible; Bhattathiri has the correct older, clean-shaven identity and ash marks. No malformed face is visible.
- **Hands/feet:** Bhattathiri's joined prayer hands are coherent. His visible foot shows five toes; the other is covered by his folded posture. The officiant holding the ladle has a coherent grip; prayer hands are small but no visible digit error. At native scale, tiny supporting digits are not resolvable and are not defects.
- **Clothing and cast:** Traditional cream and muted garments; bare male upper torsos are ordinary traditional dress. All people are distinct and modestly dressed.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark in the full mural or its corners. The shrine's U-shaped sacred mark is ordinary iconography, not text.
- **Scene/reference fidelity:** The fire altar, three officiants, nonfigurative shrine symbol, and praying Bhattathiri fit the plan's components (lines 137–146). The shrine symbol has no anthropomorphic deity. The reference photo 003 is a multi-panel devotional collage; the plan says the caption aligns only broadly and canonical stanza wording controls (line 134), so literal photo elements were not expected. **Needs-fix:** at `x≈20–330, y≈360–810`, two officiants have joined hands and the third calmly tends the fire; none visibly turns away from or ignores the shrine as the planned proud officiant should (plan line 138). The group reads as reverent ritual worship, so the planned contrast with pride is absent to a full-image viewer.
- **Character/deity contract:** Skin-only patch on an officiant at native `(1090,405)` size `20x20` has median RGB `(159,89,41)`, R-B `118`, and reads warm brown. Bhattathiri also reads warm brown. No deity or person has an uncontracted mark or ornament.
- **Verdict: needs-fix.** Revise one officiant's posture/attention so the required contrast is legible without caricature.

### Stanza 4 — landscape candidate v005

- **Verified SHA-256:** `2468303c7e18472c4e242233cf19781d5a31ce3214e22b55560976e440512a14`
- **Finished inspection (UTC):** `2026-12-07T03:18:04Z` (full image plus face/hand, feet-to-edge, bystanders, and reference crops)
- **Anatomy:** Bhattathiri and both distant bystanders are distinct, normally proportioned people with connected limbs. No duplicate or fused figure is visible. The bystanders are small; their digits are too small to resolve at native size, which is an observation rather than a defect.
- **Faces:** Bhattathiri's face is coherent, clean-shaven, and lined; he has the small tuft and horizontal ash stripes with a central forehead mark as disclosed by his character contract (lines 18–23). The two small bystander faces look coherent at their scale.
- **Hands/feet:** The open hand extended toward the river shows five digits. The hand over the chest shows four fingers; its thumb is overlapped by the palm/body angle. The right-facing foot shows five toes; the left-facing foot has three toe tips visible and the remaining toes are clipped/obscured at the image edge. **Needs-fix:** the main seated figure's toe outlines at the lower edge, approximately `x=455–565, y=920–940` in the `1672x941` image, run into and are cut by the bottom canvas edge. Both feet therefore lack the required visible bottom margin (plan lines 182–184, 197). This is a clearly visible framing defect, not merely a peripheral limb naturally leaving the mural edge.
- **Clothing and cast:** Traditional cream dhoti, sacred thread, beads, and bare male torso are within ordinary traditional dress. Two understated bystanders stand separately at far right, one gesturing and one with arms folded. No sexualised framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark in the mural, water, ground, or corners.
- **Scene/reference fidelity:** The seated devotee is beside a simple lamp-and-tulasi shrine; two dismissive bystanders form the requested contrast. Reference photo 004 includes devotional image/text, but the candidate follows the plan and contains no lettering. The river and setting support the landscape composition.
- **Character/deity contract:** Skin-only patch at native `(650,190)` size `20x20` has median RGB `(175,98,48)`, R-B `127`, and reads natural warm brown. No deity is depicted. Forehead marks match the Bhattathiri contract.
- **Verdict: needs-fix.** Recompose or extend framing so both folded feet and a visible bottom margin remain inside the image.

## Recommendation and captain-call inventory

All four exact-checksum candidates need revision for the individual reasons stated above. No finding here requires a captain product choice; this review does not change the standing pending art-approval state or approve any artwork. Captain-call inventory raised by this review: **empty**.

## Reproduction commands and limits

The integrity commands were `sha256sum -c` on the supplied expected list and `sha256sum` on the eight frozen contracts plus the two source files. Visual evidence was obtained by opening the four native PNGs and mapped JPGs, with enlarged crops produced using `magick` to absolute paths under this worktree's `.review-scratch/d092-review-a/`. Skin medians were measured with `magick <candidate> -crop <skin-only-patch> +repage -separate -format '%[fx:median*255] ' info:`; R-B is red median minus blue median. `identify` supplied native dimensions. No software tests were run because this was a read-only visual review.
