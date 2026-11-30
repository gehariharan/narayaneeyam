# D002 independent landscape review

Reviewed two selected images independently at native size and in detail crops. Both candidates and all frozen contracts passed the supplied checksum verification before inspection. I bound the findings below to the verified candidate checksums and exact frozen plan bytes. No prior D002 review records were used. This is an independent review, not artwork approval; both candidates remain unapproved.

## Evidence and inputs

The required check was run exactly as supplied:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d002-review-e/expected.sha256
```

Output: both candidate lines and all five frozen contract lines reported `OK`.

Frozen contract-file SHA-256 values actually read:

- Final plan `art/plans/d002.json`: `707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2`
- Series bible `art/bible/series.json`: `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- Bhattathiri contract `art/bible/characters/bhattathiri/character.json`: `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535`
- Guruvayurappan contract `art/bible/characters/guruvayurappan/character.json`: `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456`
- Lakshmi contract `art/bible/characters/lakshmi/character.json`: `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c`

The source checkout chapter content `content/daskams/d002.json` has SHA-256 `551dce72d9c46123680dcdf3339e29d90a4d4617fcaea265b593c9679eacc7ad`.

The requested checkout files `content/sources/d002/reference-map.json` and `content/sources/d002/photo-captions.txt` are absent at the named source checkout path; neither has an actual hash to record. A read-only `find` over the supplied Narayaneeyam worktree paths found neither file. I mapped the supplied references from the frozen plan's `reference_paths` and verified the corresponding numbered intake photos directly: stanza 2 → `intake/D002/002.jpg`, stanza 3 → `intake/D002/003.jpg`. The plan and chapter-content line references are listed per image below. The frozen plan says to use S002's reference for the four emblems and ornaments only (plan lines 85–94); it says S003's cosmic-scale source must lose its flute, extra arms, animals, literal planets and collage treatment (lines 130–146). Those stated differences are disclosed plan decisions, not unreported deviations.

Image dimensions were checked with `identify`: each candidate is 1672×941. Detail crops were generated with `magick` into `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/1/narayaneeyam/.review-scratch/d002-review-e/`; no input image was modified. I inspected each full image and crops of the face, arms/hands, feet, devotee or group, torso and frame edges. Skin medians below were computed from skin-only crop histograms using ImageMagick; the coordinates are in each original candidate's pixel space.

## Stanza 2 — landscape candidate v008

- **Verified SHA-256:** `a60dbfa8de80744f5f7b77d36362ef332294b94870d4b022d7ae33b5c63ae222`
- **Inspected and finished (UTC):** `2026-11-30T19:29:43Z`
- **Plan/content references:** frozen plan `d002.json` lines 73–115; chapter content `d002.json` lines 32–46. Plan maps the scene to `intake/D002/002.jpg` (plan line 81). The chapter stanza describes four adorned arms carrying the mace, conch, discus and lotus, and lotus feet (content lines 36–40).
- **Anatomy:** The central figure has the planned four arms, with the conch, discus, mace and lotus separated. The kneeling devotee is a single coherent figure. No fused or duplicated people or malformed body parts are visible at native size.
- **Face and forehead:** Krishna's face is coherent and serene. The forehead marking is a small U-shaped namam with its central stroke; this is allowed. The devotee's small face has no visible malformed feature or stray mark.
- **Hands and feet:** The chakra and lotus hands have five visible digits each; the conch and mace grips are partly occluded by their objects, with no visible extra, missing or fused digit. Both fully visible Krishna feet show five toes each in the enlarged foot crop. The devotee's folded hands and feet are partly overlapped by the pose and garment; no defect is visible there.
- **Clothing and cast:** Krishna wears a yellow dhoti and orange shawl. The devotee wears a cream dhoti; the bare upper back is ordinary traditional dress. The bilateral elephant and lamp motifs are decorative, not duplicate people or creatures.
- **Text/signature artifacts:** No readable text, signature or watermark was visible in the full image, corners, floor, stonework or foreground.
- **Scene and reference fidelity:** The full figure, four emblems, golden waistband, lotus feet and one devotee taking refuge at the feet are present. The supplied photo is a portrait iconographic image; the plan explicitly limits its use to the emblems and regal ornaments, and this candidate uses a new sanctum setting. The staged sanctum and added devotee follow the plan.
- **Style and character contract:** It reads as a matte mineral mural beside D002 S001 v004: opaque ochre and maroon fields, firm drawn contours, and no specular gold or cinematic depth. Surface grain and gentle facial/body modelling are visible but do not make the image glossy. Krishna reads slate/deep blue rather than gray. The restrained ochre bracelets and arm ornaments are consistent with the stanza and the ornament allowance. **Needs-fix:** the crown at approximately x=785–880, y=35–175 is a tall, stacked, jewel-dense tiered crown, conspicuously larger and more elaborate than the tasteful head ornament allowed by the character contract (frozen Guruvayurappan contract lines 20–24) and the short identity-reference ornament. A viewer sees the oversized regalia immediately above the face.
- **Skin measurement:** The generic devotee's exposed shoulder patch at x=630–646, y=700–716 has median RGB `(198, 100, 30)`, red-minus-blue `168`. It reads copper-orange in the enlarged crop. The stanza plan does not set a skin target for this unnamed devotee; I record the measurement as an observation, not as a separate contract-based defect.
- **Verdict:** **needs-fix** — the tall, tiered crown exceeds the character contract and is conspicuous in the full image.

## Stanza 3 — landscape candidate v008

- **Verified SHA-256:** `cb7a7461e0423c771d2c27050c831f844f5c19c2dab71bb6128b22eee35804aa`
- **Inspected and finished (UTC):** `2026-11-30T19:30:42Z`
- **Plan/content references:** frozen plan `d002.json` lines 118–149; chapter content `d002.json` lines 49–63. Plan maps the scene to `intake/D002/003.jpg` (plan line 126). The verse describes the Lord's beauty as surpassing the three worlds (content lines 53–57).
- **Anatomy:** Krishna has one head and the planned two arms. Both arms connect naturally to the torso. The crowd figures and bottom-band meditators remain distinct at native size; their tiny digits are too small to resolve and are not defects. No visible accidental duplicate person or malformed creature is present.
- **Face and forehead:** Krishna's face is coherent and serene. The forehead mark is a small U-shaped namam with a central stroke and is allowed. The larger crowd faces are distinct at native size; the miniature faces and their digits are not resolved enough to judge individually, with no visible defect at that scale.
- **Hands and feet:** Krishna's two open hands each show five digits in enlarged crops. Both visible feet show five toes each. **Needs-fix:** both palms (approximately x=725–775, y=260–335 and x=945–995, y=420–485) are peach/orange while the connected forearms, face and feet are blue. Skin-only palm patches measured median RGB `(222, 118, 70)`, R−B `152` and `(219, 114, 66)`, R−B `153`. At native size the warm palms visibly break the deep-blue skin specified by the Guruvayurappan contract (lines 20 and 31); this is an obvious deity-color inconsistency, not a miniature detail.
- **Clothing and cast:** Krishna wears the planned yellow dhoti and orange shawl. The upper celestial devotees, earthly worshippers and lower meditating figures are modestly dressed in traditional clothing. No exposed or sexualized framing is present.
- **Text/signature artifacts:** No readable text, signature or watermark was visible in the corners, water/ground band, foliage, temple or background.
- **Scene and reference fidelity:** The reference photo is the disclosed cosmic collage with a flute, extra arms, animals and literal planets. The plan expressly says to remove those elements (lines 130–146); the candidate does so. It instead uses the planned centered Lord, three lateral realms, lotus/aura motifs and small awestruck devotees. The flute is absent. The tripartite mural is clear and faithful to the final plan.
- **Style and character contract:** It reads as a matte mineral mural alongside D002 S001 v004: firm dark contours, opaque ochre/maroon/olive fields, no reflective gold, no soft glossy highlights and no cinematic depth. It has visible painted grain and restrained modelling but remains matte. **Needs-fix:** Krishna's crown at approximately x=775–890, y=40–160 is a tall, visibly tiered, heavily ornamented crown beyond the character contract's tasteful, non-oversized head ornament (lines 20–24). Its height and stacked jewel detail are prominent above the face. This issue is independent of the palm-color mismatch.
- **Skin measurement:** A small devotee cheek patch at x=180–190, y=450–460 has median RGB `(192, 107, 43)`, red-minus-blue `149`; it reads as warm earth-ochre at native size. The plan does not give these unnamed devotees an explicit skin target, so this is recorded for reference and is not a separate contract-based defect.
- **Verdict:** **needs-fix** — the two orange palms conflict with the required deep-blue deity skin, and the tall tiered crown exceeds the character contract.

## Recommendation and captain-call inventory

Revise each needs-fix candidate with a new version: make S002's crown a restrained head ornament; make S003's two palms match Krishna's blue skin and reduce the crown to the allowed proportion. Keep the flute removed and retain the successful five-toe correction in S002. Do not overwrite these v008 candidates or update the approval manifest. No unresolved captain decision is raised by this review; the captain-call inventory is empty. The pending captain art approval remains the standing state.
