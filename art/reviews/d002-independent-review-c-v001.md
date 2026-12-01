# Independent visual review: Dasakam 2 landscape candidates

This is an independent, read-only visual review of the ten selected landscape candidates. Each verdict applies only to the exact candidate SHA-256 listed below. The review does not approve artwork or alter any approval manifest; every candidate remains unapproved.

## Evidence and method

- Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d002-review-c/expected.sha256'` against the supplied file exactly. All ten candidates and all five frozen contract files returned `OK`; there were no failed lines.
- Read the frozen final plan and contracts. Actual SHA-256 values:

  | Contract | SHA-256 |
  |---|---|
  | `art/plans/d002.json` | `707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2` |
  | `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
  | `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
  | `art/bible/characters/guruvayurappan/character.json` | `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456` |
  | `art/bible/characters/lakshmi/character.json` | `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c` |

- Read `content/daskams/d002.json` (SHA-256 `551dce72d9c46123680dcdf3339e29d90a4d4617fcaea265b593c9679eacc7ad`). Plan stanza entries begin at lines 24, 74, 119, 164, 210, 255, 301, 345, 389, and 433; their `reference_paths` begin at lines 30, 80, 125, 171, 217, 261, 307, 351, 395, and 440. The chapter stanza `n` entries are at lines 15, 32, 49, 66, 83, 100, 117, 134, 151, and 168. The character rules cited below are in Guruvayurappan `character.json` lines 19–27, Lakshmi `character.json` lines 18–27, and Bhattathiri `character.json` lines 18–29. Series palette and style are in `series.json` under `style` and `palette_contract`.
- `content/sources/d002/reference-map.json` and `content/sources/d002/photo-captions.txt` were absent from the specified `/7/narayaneeyam` worktree. `sha256sum` reported “No such file or directory” for both, so neither has an actual hash to report. The plan itself lists `intake/D002/001.jpg` through `010.jpg` in the corresponding stanza entries; I visually inspected those ten numbered photos. This direct plan mapping and the chapter stanza numbers were used. There is no plan stanza marked no-reference. Because the reference map file is absent, any mapping detail beyond the plan paths cannot be independently corroborated.
- Read `STUDIO.md` and compared style against the frozen earth-tone matte mural rules and the D001 S004/S008 landscape masters. I opened every selected candidate individually at native resolution and made focused crops only in `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/9/narayaneeyam/.review-scratch/d002-review-c/`. Crops were made with `magick ... -crop ... +repage -resize ... <absolute scratch path>`; originals were not edited. The main-figure, face, hand, foot, and scene crops were inspected at enlarged resolution. All selected files are landscape images around 16:9 (native dimensions are stated per entry).
- No readable text, captions, signatures, logos, or watermark artifacts were visible in any of the ten candidates, including the outer corners and ground/water regions.

## Findings by candidate

### S001 — v009 — 1672 × 941

- Candidate: `artifacts/d002/s001/landscape/candidate-v009.png`
- SHA-256: `2a3eaa1e59401bf2fe3ac84f9654bf677379ed09fd1935d413abb1da37c3607d`
- Finished inspecting: **2026-11-30 17:22:24 UTC**
- Anatomy: full two-armed figure; no extra, fused, or missing limbs. Both feet are fully in frame.
- Face: calm, well-formed face. The upright sandal tilak is required by the stanza plan. Both earrings read as fish forms and their placement beside the cheeks is clear.
- Hands/feet: enlarged raised palm has **5 fingers**; lowered open hand has **5 fingers**. Each visible foot has **5 toes**.
- Clothing/cast: yellow dhoti, red-orange drape, garlands, crown and restrained ochre jewelry; no inappropriate exposure or duplicate person.
- Text/signature: none visible.
- Scene/reference fidelity: full figure under the Kerala-style arch, lamps and sanctum set align with the plan. Kaustubha at the neck and the distinct chest Srivatsa are both visible; the source photo’s flute is omitted as the plan directs.
- Character/style contract: deep blue skin, crown/feather, garlands and two-arm form comply. Against the D001 matte anchors, this is the closest of the selected set to the accepted flat, matte mineral mural: subdued earth ground, drawn contours, and no conspicuous metallic reflections or cinematic depth. It is the style control for S002–S010.
- **Verdict: pass.**

### S002 — v005 — 1672 × 941

- Candidate: `artifacts/d002/s002/landscape/candidate-v005.png`
- SHA-256: `ec820e9cc30247d6f42a3a89662ef9317a78d704720b018b68479daadf80e297`
- Finished inspecting: **2026-11-30 17:22:35 UTC**
- Anatomy: the four arms are intentional and correctly correspond to the conch, discus, mace, and lotus. No malformed or duplicated person is visible. The devotee is kneeling at the lotus feet.
- Face: serene and intact; no visible unintended forehead stroke.
- Hands/feet: emblem-holding digits are partly wrapped or occluded by the objects, with no visible extra or fused digit. Both deity feet are visible; enlarged view shows **5 toes on each**. The devotee’s one visible contacting hand appears joined naturally to the arm; the rest is occluded by the feet.
- Clothing/cast: traditional dhoti and shawl; the devotee’s bare upper torso is ordinary traditional dress. No sexualized framing.
- Text/signature: none visible.
- Scene/reference fidelity: all four emblems, full figure, lotus feet and single devotee match the plan and the photo’s iconographic cues; background is appropriately not copied.
- Character/style contract: blue skin and approved youthful identity are consistent. **No, it does not read as the flat matte mineral mural.** Across the central figure (approximately x=590–1080, y=40–870), the bright gold highlights on crown, ornaments and mace, modeled cloth folds, and softly volumetric body/halo make the image read glossy and dimensional beside S001 and D001 S004/S008.
- **Verdict: needs-fix** for the full-frame style mismatch (visible throughout the focal figure, not a microscopic detail).

### S003 — v005 — 1672 × 941

- Candidate: `artifacts/d002/s003/landscape/candidate-v005.png`
- SHA-256: `2a28711b496882eb6014a434911321ef66df3298ac51d180cf60b29d62ec7224`
- Finished inspecting: **2026-11-30 17:22:45 UTC**
- Anatomy: central figure has two arms; no extra or fused limbs. Surrounding celestial devotees are miniature; their digits are too small to resolve at native size and are not defects.
- Face: central face is intact with the required upright tilak. Peripheral faces are miniature and show no visible defect at their rendered scale.
- Hands/feet: central raised palm has **5 fingers** and lower open hand has **5 fingers**; each visible foot has **5 toes**. Peripheral hand/toe details are too small to resolve and are observations only.
- Clothing/cast: traditional clothing; no duplicate person, exposed skin concern, or sexualized framing.
- Text/signature: none visible.
- Scene/reference fidelity: central Lord, three mural-like realms, flowers and awestruck devotees follow the plan. The source depicts planets, flute and animals; the candidate correctly removes them as directed and uses temples/landscape bands instead.
- Character/style contract: deep blue deity skin and iconography are consistent. **No, it does not read flat matte.** The deity and arch (approximately x=560–1110, y=30–820) use soft dimensional body/cloth shading, bright gold gleams and a glowing halo; the distant landscape recedes in atmospheric depth. These full-frame cues are noticeably glossier and more dimensional than S001 and D001 S004/S008.
- **Verdict: needs-fix** for the dominant style mismatch.

### S004 — v006 — 1672 × 941

- Candidate: `artifacts/d002/s004/landscape/candidate-v006.png`
- SHA-256: `b7a9c2fe4d7daf93514bf77dfe3f11c2cfcdcc0665186848219dfe0229966c04`
- Finished inspecting: **2026-11-30 17:22:56 UTC**
- Anatomy: both seated figures have coherent limbs and proportions; the distant devotees are small but anatomically plausible.
- Face: both primary faces are formed cleanly and Lakshmi looks toward Krishna. **Lakshmi has an undisclosed white U-shaped forehead stroke with a dark tip** (approximately x=750–770, y=190–230); her character contract specifies a small red bindi, not this vertical mark. Her skin-only 20 × 20 patch at (760,220) has median RGB **(165, 85, 26)**, R−B **139**. Despite the numeric value being within the guide, it visibly reads orange/copper rather than warm golden-brown.
- Hands/feet: Krishna’s raised palm and lowered hand each show **5 fingers**; Lakshmi’s lotus-holding hand and resting hand each show **5 fingers**. Each visible foot of both deities shows **5 toes**.
- Clothing/cast: traditional yellow dhoti, maroon/red sari and green blouse. Jewelry is ornate but not palace-like. No inappropriate exposure or duplicate person.
- Text/signature: none visible; the source photo’s watermark is absent.
- Scene/reference fidelity: the divine couple, lotus throne and outward blessing stream with devotees follow the plan. The underwater source setting is correctly replaced by the temple/celestial scene requested.
- Character/style contract: Krishna is deep blue with allowed tilak; Lakshmi’s complexion and forehead mark violate her contract. **No, the image does not read flat matte.** The couple, sari and throne (approximately x=300–1120, y=50–870) show soft 3D folds, reflective-looking gold highlights and bright halo lighting, unlike S001/D001.
- **Verdict: needs-fix** for the visible orange-reading Lakshmi skin, the undisclosed forehead mark, and the dominant style mismatch.

### S005 — v007 — 1671 × 941

- Candidate: `artifacts/d002/s005/landscape/candidate-v007.png`
- SHA-256: `627253ecd47778085e10e03f815cfa0a7c7e74d049f509c067a3f64414baaf7b`
- Finished inspecting: **2026-11-30 17:23:08 UTC**
- Anatomy: foreground singers and musicians have coherent visible limbs; no accidental duplicate person or malformed face is apparent. The central murti is miniature, so its digits/toes cannot be resolved at native size; this is an observation, not a defect.
- Face: Lakshmi’s face is cleanly formed and attentive. The enlarged crop shows a **thin vertical yellow-white forehead stroke** (approximately x=378–390, y=345–380), not the small red bindi specified by her contract. Skin-only patch at (380,395), 20 × 20, has median RGB **(171, 88, 31)**, R−B **140**; it reads as warm brown, not orange/copper.
- Hands/feet: Lakshmi’s lotus-stem hand has **5 visible fingers**, and her resting hand has **5**. The sari covers her feet; none are visible to count. Other crowd digits and the murti’s extremities are too small to resolve at native scale.
- Clothing/cast: Lakshmi wears a red/maroon sari and green blouse; devotees wear modest traditional clothing. The source crowd is simplified into a seated singing circle with Lakshmi among them and the Lord as focal murti, as planned.
- Text/signature: none visible.
- Scene/reference fidelity: the communal devotional gathering, attentive Lakshmi, central Lord, lamps, flowers and musicians align with the plan; the scene is less crowded than the source.
- Character/style contract: Lakshmi’s face mark is not disclosed. **No, it does not read flat matte.** Across the full composition (notably the murti and foreground Lakshmi, x≈220–1040, y≈60–880), bright saturated orange, reflective gold accents, modeled sari folds and deep perspective remain conspicuous against S001/D001.
- **Verdict: needs-fix** for the undisclosed forehead stroke and dominant style mismatch.

### S006 — v010 — 1670 × 942

- Candidate: `artifacts/d002/s006/landscape/candidate-v010.png`
- SHA-256: `065f33fd89de8c53649529d4d5f30ea6a375929b51fc5bc1bb497fdb920d7d75`
- Finished inspecting: **2026-11-30 17:23:19 UTC**
- Anatomy: storyteller, listeners, musicians and the Lord have coherent limbs; no fused or duplicated people. The deity is full-figure but small; its toes are too small to resolve at native size.
- Face: faces are intact and clearly joyful. **The S006 content correction is present:** the storyteller sings with an open mouth and lifted gesture; seated listeners smile, sing, or lift their hands rather than sitting in a uniformly folded-hand audience. Krishna’s upright tilak is allowed.
- Hands/feet: Krishna’s raised and lowered open hands each show **5 fingers**. The storyteller’s raised and chest-level gesturing hands each show **5 fingers**; the visible raised palms of the seated women each show **5 fingers**, and their other gesturing hands show **5 fingers**. Cymbal/drum grips are partly occluded and show no visible extra digits.
- Clothing/cast: modest Kerala-style clothing; the men’s bare upper torsos are ordinary traditional dress. No sexualized framing.
- Text/signature: none visible.
- Scene/reference fidelity: the compact mandapa gathering and active joyful singing satisfy the final plan. The reference photo is a celebratory crowd; the candidate simplifies it as planned while retaining the devotional joy.
- Character/style contract: Krishna remains blue and two-armed. **No, it does not read as the flat matte mineral style.** The high-key orange halo/mandapa and saturated gold ornaments, black uniform figure outlines and modeled limbs/folds (whole frame, especially x=760–1400, y=0–650) create a bright poster-like, dimensional look beside S001/D001.
- **Verdict: needs-fix** for the dominant style mismatch. The singing correction itself passes.

### S007 — v007 — 1672 × 941

- Candidate: `artifacts/d002/s007/landscape/candidate-v007.png`
- SHA-256: `3401bc55935c304ee9d059ab0ce9b88077ce5026da6e589df2c68d94620285fa`
- Finished inspecting: **2026-11-30 17:23:32 UTC**
- Anatomy: the small central Lord is complete, with no visible limb anomaly. People on the three routes are miniature; their digits/toes are too small to resolve and are observations only. No accidental duplicate person is visible.
- Face: no malformed face or unauthorized mark is visible at native scale; Krishna’s upright tilak is allowed.
- Hands/feet: main deity hands and feet, and the small travelers’ digits, are below reliable digit-resolution at the image’s native scale; nothing visible at that scale is wrong.
- Clothing/cast: traditional clothing and varied ages; no inappropriate exposure or sexualized framing.
- Text/signature: no labels or other text; no signature or watermark.
- Scene/reference fidelity: three routes converge on the Lord, with the flower-covered central Bhakti path shortest and most inviting; the side paths show work and contemplation. The flute and festival crowd of the source are not copied, consistent with the plan.
- Character/style contract: blue deity skin remains consistent. **No, it does not read flat matte.** The luminous orange sky and receding landscape (x=0–1672, y=0–430), warm glows, shaded garments and pronounced perspective make the complete scene more cinematic and modeled than S001/D001.
- **Verdict: needs-fix** for the dominant style mismatch.

### S008 — v008 — 1672 × 941

- Candidate: `artifacts/d002/s008/landscape/candidate-v008.png`
- SHA-256: `81aea5aa4f50c32b70eb05d4a66708c6aa64709f6941782de4c152a12a8be8c5`
- Finished inspecting: **2026-11-30 17:23:44 UTC**
- Anatomy: the Lord, worker, seated contemplative and flower-bearing devotee have coherent limbs. The dog at lower left shows a plausible four-legged stance; no extra or fused limb is visible.
- Face: faces are intact; Krishna’s upright tilak is allowed. The devotee’s face has no visible undisclosed stroke.
- Hands/feet: the Lord’s open hands each show **5 fingers** and each foot shows **5 toes**. The seated contemplative’s hand at his chin and hand on his knee each show **5 fingers**; his visible foot shows **5 toes**. The flower-bearing devotee’s hands are clasped around the lotus, with no visible digit defect.
- Clothing/cast: modest traditional clothing; no sexualized framing or duplicated person.
- Text/signature: no text, including no labels from the reference, and no watermark/signature.
- Scene/reference fidelity: the three zones for selfless work, contemplation and Bhakti are legible; the abstract light/sacred-geometry field is visible, with stars and planet-like discs. The image omits the labels in the source as directed.
- Character/style contract: deep blue Krishna is consistent. **No, it does not read flat matte.** The central cosmic panel (about x=620–1120, y=0–400) and the murti (x=1170–1660, y=20–700) use vivid star/halo glow, strong depth, softly modeled cloth and bright gold highlights; the orange/pink/blue saturation is more glossy/cinematic than S001/D001.
- **Verdict: needs-fix** for the dominant style mismatch.

### S009 — v008 — 1671 × 941

- Candidate: `artifacts/d002/s009/landscape/candidate-v008.png`
- SHA-256: `784d58b3d67106455c25fe0920c47785dd8ac5d16584bf8290a62fd92304a4a0`
- Finished inspecting: **2026-11-30 17:23:56 UTC**
- Anatomy: three distinct figures with coherent visible limbs; no malformed or duplicate person. The Lord’s two arms are intentional and complete.
- Face: the central contemplative seeker has a **clear white vertical forehead stroke** (approximately x=740–762, y=360–385). The plan describes a generic seeker and does not disclose this mark. Krishna’s upright tilak is allowed; the foreground devotee’s face is intact.
- Hands/feet: Krishna’s raised and lower open hands each show **5 fingers**, and both visible feet show **5 toes**. Other seekers’ visible grasping and chin-resting hands show no extra/fused digits; their feet are partly covered or small.
- Clothing/cast: traditional dress; ordinary bare upper torso on the ritual worker. No sexualized framing.
- Text/signature: none visible.
- Scene/reference fidelity: the three stages—ritual work, abstract reasoning maze, and a devotee holding a lotus before the Lord—are legible. The lotus at the devotee’s chest provides the planned softened-heart symbol without a literal anatomical heart; labels from the reference are absent.
- Character/style contract: Krishna’s blue skin is consistent. **No, it does not read flat matte.** The broad bright golden path, warm glowing highlights and rounded figure/clothing shading across the full image (especially x=300–1500, y=70–850) make it more luminous and dimensional than S001/D001. The seeker’s forehead mark is an additional character-contract defect.
- **Verdict: needs-fix** for the undisclosed forehead stroke and dominant style mismatch.

### S010 — v009 — 1672 × 941

- Candidate: `artifacts/d002/s010/landscape/candidate-v009.png`
- SHA-256: `3ce053bec0beaee52590132d6484cb2da352911a8875317bbd161b11f99c192c`
- Finished inspecting: **2026-11-30 17:24:08 UTC**
- Anatomy: Bhattathiri and Krishna have coherent limbs and proportions. The primary figures’ feet are fully inside the frame; no cropped extremity. Bhattathiri’s bare upper torso is ordinary traditional dress.
- Face: Bhattathiri is older, clean-shaven, with lined face, shaved scalp/small tuft and the contract’s sacred-ash stripes and central mark. His skin-only 20 × 20 patch at (350,560) has median RGB **(172, 87, 35)**, R−B **137**; in the crop it reads as warm brown, not orange/copper. Krishna’s upright tilak is allowed.
- Hands/feet: Bhattathiri’s two open hands each show **5 fingers**; both visible feet show **5 toes**. Krishna’s open hands each show **5 fingers** and both lotus feet show **5 toes**.
- Clothing/cast: cream dhoti, sacred thread, and restrained beads follow Bhattathiri’s contract; no inappropriate exposure or duplicate person.
- Text/signature: none visible.
- Scene/reference fidelity: the story-flood and narrative motifs flowing toward Krishna’s fully visible lotus feet follow the frozen plan. However, the accepted content correction is **not fully retained**: Bhattathiri sits across the water at the lower left (approximately x=45–690, y=470–940), looks upward toward Krishna’s face/torso, and gestures broadly toward the figure. His gaze does not land on the lotus feet (approximately x=1310–1450, y=655–725), and he is not depicted at the feet. The D002 intake photo at the plan-listed `010.jpg` path shows a massed temple audience rather than a story-flood; the frozen plan separately calls for the story-flood composition and names the prior S010 composition reference. With the reference-map file absent, that intake mapping discrepancy cannot be resolved here.
- Character/style contract: Bhattathiri identity, warm-brown skin, Krishna’s deep blue skin, and the Lord’s complete feet are consistent. **No, it does not read flat matte.** The bright golden story-river and halos, saturated orange ground, modeled clothing/body shadows and hard outlines across the full composition (notably x=0–1150, y=0–850) remain much more luminous and dimensional than S001/D001.
- **Verdict: needs-fix** for the missed lotus-feet gaze/action and dominant style mismatch. The image’s visible feet and Bhattathiri identity pass.

## Recommendation and captain-call inventory

Only S001 v009 passes this independent review. Regenerate S002–S010 to match the subdued flat matte mineral treatment of S001 and D001 S004/S008; correct S004’s orange-reading Lakshmi skin and undisclosed forehead mark, S005’s undisclosed Lakshmi forehead stroke, S009’s undisclosed seeker forehead stroke, and restore S010 Bhattathiri’s gaze/action at the lotus feet. Re-review each new exact version before any approval.

Captain-call inventory for this review: **empty**. The pending captain art approval remains the standing state; this review neither raises a new captain decision nor approves any candidate.
