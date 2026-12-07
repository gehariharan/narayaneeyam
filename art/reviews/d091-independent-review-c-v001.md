# Dasakam 91 independent image review

## Scope and method

I independently inspected the three selected landscape candidates at native resolution and in enlarged detail crops stored only under this worktree's `.review-scratch/d091-review-c/`. I compared them with the frozen final plan and character/series contracts, the chapter stanza content, and the mapped primary reference photos. The reference-map disclosures for the collage at stanza 8, silhouette at stanza 9, and text infographic at stanza 10 are present; each candidate is judged against the remaining plan requirements as well.

The supplied checksum list was checked with `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d091-review-c/expected.sha256'`; all three candidate lines returned `OK`. I read the seven frozen contract files below; every actual hash matches the expected hash in the task brief. I also hashed the source reference map and photos. The local source path `content/sources/d091/photo-captions.txt` does not exist in the input checkout, so it has no actual SHA-256 to report. The plan's stanza-specific caption anchors and text hashes remain available in the frozen plan. The numbered photos in the OneDrive intake have the same SHA-256 values as the worktree copies.

Image dimensions were read with `magick identify`. Detail crops were made with ImageMagick using explicit output paths under `.review-scratch/d091-review-c/`. For skin measurements, I extracted skin-only 20×20 pixel patches from the original candidate using `magick ... -crop ... -depth 8 txt:-` and computed the median of each pixel's R−B channel difference in Python. The amendment accepts values up to about 140 only when the skin still reads warm brown; above about 140 needs a redraw (frozen `series-amendment-v001.json:8-13`).

## Contract and source hashes

| File | Actual SHA-256 |
|---|---|
| Frozen final plan `art/plans/d091.json` | `0b88fde72df85fcb24fedab9662b67256605d5c5f520e722ce5b21dea1cce918` |
| Frozen series bible `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen Bhattathiri contract `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| Frozen youthful Krishna v002 contract `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Frozen sages contract `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| Frozen series amendment `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Frozen legacy youthful Krishna contract `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Source map `content/sources/d091/reference-map.json` | `aa618c635e7e630a67ce46ccc6b5f8bb151790ac537bd27f341c8a49545fbe7b` |
| `content/sources/d091/photo-captions.txt` | **Absent**; no hash available |

Mapped reference photo hashes (worktree copy; OneDrive copy matched each hash):

| Stanza | Photo | SHA-256 |
|---|---|---|
| 8 | `intake/D091/008.jpg` | `6c98e0b337c9fa01f2ffed019aaa647c5bd79b647f8555d394dad277d30b8857` |
| 9 | `intake/D091/009.jpg` | `5f7b99d98594c9e2e200e27e6c7a52013671a36d60681a9e3029b0b09fcb1ff7` |
| 10 | `intake/D091/010.jpg` | `c0aa9845856733c016b5b33b453d79c0364cc03d697898c31086e230c7991b6b` |

The map assigns photos 008, 009 and 010 to stanzas 8, 9 and 10 respectively (`content/sources/d091/reference-map.json:89-111`). The chapter stanza entries are `content/daskams/d091.json:135-177`. Relevant plan entries are stanza 8 at `art/plans/d091.json:384-426`, stanza 9 at `:433-475`, and stanza 10 at `:483-525`. The specific reference disclosures and scene briefs are at `:397-409`, `:447-459`, and `:497-509` respectively. Bhattathiri's warm medium-brown skin contract is at `art/bible/characters/bhattathiri/character.json:17-24`; Krishna's blue skin, permitted small U-shaped mark, simple crown, and ordinary two-arm/two-leg anatomy are at `art/bible/characters/krishna-vrindavan-youth/character-v002.json:7-13`; the sages' ordinary two-arm anatomy and warm-brown pigment are at `art/bible/characters/sages/character.json:7-14`.

## Candidate: stanza 8, landscape v004

- **Candidate:** `artifacts/d091/s008/landscape/candidate-v004.png` (1672×941)
- **Verified SHA-256:** `41958253f61cd6d5a256a4179a6c3fb302f5a024a04c66f2d9a767687e76d9fb`
- **Inspection finished:** `2026-12-06T22:12:49Z`
- **Anatomy:** The full scene and enlarged people show connected, proportionate arms and legs. No malformed or duplicated people are visible. The shrine Krishna's extremities are too small to resolve at native image size; this is only an observation. The visible seated figures' feet show five toes apiece; no visible foot is cut off by the frame.
- **Faces:** Bhattathiri's clean-shaven face, tuft, ash stripes and central mark are legible. The friend, confused villager and distant angry figure have distinct faces and expressions. No malformed or duplicated face is visible.
- **Hands and feet:** The flower-offering hand, the friend's shoulder-touch gesture, and the villager's open gesture each show five visible digits. The seated friend has two visible feet with five toes each; the villager's visible foot and Bhattathiri's visible lower foot each show five toes. No extra, fused or missing visible digits are apparent.
- **Clothing and cast:** Simple cream and muted traditional wraps are present. Bare male upper torsos are ordinary traditional dress. The scene contains Bhattathiri, a listening friend, a kindly addressed villager and a distant arms-crossed figure; no sexualized framing or inappropriate exposure is visible.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark is visible. I checked the vegetation, ground, water and corners at detail scale.
- **Scene and reference fidelity:** The mapped reference is the disclosed four-panel devotional collage. That mismatch is present; the candidate appropriately uses a single coherent courtyard/shrine scene and does not reproduce the collage. It shows the flowers, social gestures and distant disengaged figure specified by the plan. However, the niche at approximately **x=80–275, y=170–630** shows a full-height, freestanding flute-playing Krishna figure. It reads as a second physical Krishna/idol rather than the small painted Krishna image the scene brief specifies (`art/plans/d091.json:405-409`).
- **Character/deity contract:** Krishna's blue coloring, youthful face, single low band with upright feather and small U-shaped mark fit the bound contract; the restrained ornaments are acceptable. The measured Bhattathiri cheek patch at **x=520–539, y=340–359** has median **R−B = 174**. It visibly reads orange/copper, and the measurement is above the amendment's redraw ceiling. The central friend's shoulder patch at **x=900–919, y=460–479** is **R−B = 145**; it is warm brown at the threshold, but does not offset Bhattathiri's clear violation.
- **Verdict: needs-fix.** The orange/copper skin on the prominent Bhattathiri face is visible at full-image scale and fails the bound palette rule. The shrine figure also violates the planned distinction between a painted shrine image and a second physical Krishna.

## Candidate: stanza 9, landscape v002

- **Candidate:** `artifacts/d091/s009/landscape/candidate-v002.png` (1671×941)
- **Verified SHA-256:** `334d876e0cca15b3ce94a1580548dd3fe972f927f6f9fe96c0812b20b66e5af7`
- **Inspection finished:** `2026-12-06T22:14:03Z`
- **Anatomy:** Krishna has one face, two attached arms, two legs and ordinary proportions. Bhattathiri and the seated sages have connected, proportionate anatomy; no duplicate or fused person is visible. Krishna's feet each show five toes. Tiny distant figures' digits are below reliable resolution and are not defects.
- **Faces:** Krishna's face is calm and youthful. Bhattathiri is clean-shaven with the expected tuft and ash; the separate elderly siddha-yogi is bearded. The other seated sages have distinct faces. No malformed face is visible.
- **Hands and feet:** Krishna's open, outward-facing palm shows five digits; the lowered hand has no visible digit anomaly. The siddha-yogi's open gesture shows five digits. Bhattathiri's joined hands have no visible fusion or digit defect. Krishna's two visible feet show five toes each; no other main figure's foot is exposed clearly enough for a meaningful toe count.
- **Clothing and cast:** Krishna wears yellow and muted red-orange cloth with a simple low band and one feather. Human figures wear ordinary cream, saffron and orange traditional wraps; the bare male torsos are ordinary dress. The additional seated sages remain distinct and are not accidental duplicates. No sexualized framing or inappropriate exposure is visible.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark appears, including in the river, foliage, ground and corners.
- **Scene and reference fidelity:** Photo 009 is the disclosed silhouette walking through a web toward a bright opening; its lack of a Lord, feet, devotee and siddha-yogi is disclosed in the plan, and that reference mismatch is present. The candidate follows the stanza plan by showing Bhattathiri kneeling at Krishna's feet, a speaking elderly siddha-yogi, tangled branches and river forms. It adds a small seated group of distinct sages; they do not obscure the required encounter.
- **Character/deity contract:** Krishna's blue skin, youthful features, simple band/feather and small U-shaped forehead mark fit the bound v002 contract. The skin-only Bhattathiri cheek patch at **x=570–589, y=440–459** has median **R−B = 146.5**; a second torso patch at **x=555–574, y=570–589** is **R−B = 150**. The face and torso read copper/orange, and both measurements exceed the amendment's approximately 140 ceiling. Sages' shoulder patch at **x=170–189, y=530–549** is **R−B = 144**, also near the limit, but the decisive clear failure is the principal Bhattathiri figure.
- **Verdict: needs-fix.** The central Bhattathiri's copper/orange skin is noticeable in the face and torso and exceeds the bound tolerance; the exact measured regions are given above.

## Candidate: stanza 10, landscape v003

- **Candidate:** `artifacts/d091/s010/landscape/candidate-v003.png` (1670×941)
- **Verified SHA-256:** `c7e15b6ed9442a603913a8aac7fac27e441be7d747e4a55a72ab3fb82272d517`
- **Inspection finished:** `2026-12-06T22:14:07Z`
- **Anatomy:** Bhattathiri and the acharya have connected, proportionate anatomy. The visible feet each show five toes; no visible extremity is cut off. The distant suffering figures and the small Krishna shrine image are miniature elements whose digits are too small to resolve at native size; no visible defect at that scale.
- **Faces:** Bhattathiri is clean-shaven with the expected tuft and ash markings. The acharya is clearly a separate older, bearded teacher. The miniature Krishna face is distinct at the visible scale. No malformed or duplicated faces are apparent.
- **Hands and feet:** The acharya's extended palm-up hand shows five digits; his resting hand is relaxed and has no visible anomaly. Bhattathiri's joined hands show no fusion or extra digits. His two visible feet each show five toes.
- **Clothing and cast:** Cream Kerala cloth, sacred threads and restrained beads are consistent with the scene. Bhattathiri's folded cream leg support is visible and dignified. Bare upper torsos are ordinary traditional dress. The small group of suffering people stays in the background; no sexualized framing or inappropriate exposure is visible.
- **Text/signature artifacts:** The candidate contains no readable lettering, caption, signature, logo or watermark. No mark-like artifact is visible in the ground, water, foliage or corners.
- **Scene and reference fidelity:** Photo 010 is the disclosed English-text guru-grace infographic; that mismatch is present. The candidate removes the lettering and depicts a Kerala hermitage, teacher, listening Bhattathiri, small Krishna shrine image, folded leg support and distant people as required. The shrine Krishna is a small painted/iconic image, not a second full physical figure.
- **Character/deity contract:** The main human skin reads warm brown. A skin-only patch on the acharya's upper arm at **x=650–669, y=560–579** measures median **R−B = 137.5**; a skin-only Bhattathiri cheek patch at **x=1090–1109, y=390–409** measures **R−B = 144**. The latter is near the captain's accepted upper range but still reads warm brown rather than orange/copper. The small Krishna shrine image is deep blue with a simple band and feather; its optional forehead mark is too small to characterize beyond the visible small U-like mark. No elaborate regalia is visible.
- **Verdict: pass.** No full-image-noticeable defect meeting the review gate was visible. This is a visual-review pass only for the verified checksum; it does not approve the artwork.

## Recommendation and inventory

Revise stanza 8 v004 to correct the prominent orange/copper skin and depict only the planned small painted Krishna shrine image. Revise stanza 9 v002 to bring the prominent human skin into the warm-brown range. Stanza 10 v003 passes this independent visual review at its verified checksum. All three candidates remain unapproved; this report grants no art approval.

I found no unresolved question for the captain in this review. The standing pending captain art approval is unchanged and is not a decision raised by this review. My captain-call inventory for this review is empty.
