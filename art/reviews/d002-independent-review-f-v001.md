# D002 independent crown and style re-review

**Reviewer:** independent visual review. **Status:** review evidence only; all artwork remains unapproved. Nothing here updates `art/approved/d002.json`. The pending captain art approval remains the standing state; this review raises no captain call.

## Scope and integrity

I independently reviewed S002 v008 and S003 v008 against the byte-frozen final plan and character/series contracts, including the requested crown tiebreak. I also re-reviewed the latest landscape candidates S002–S010 for the matte-style correction, comparing each full image at native resolution with D002 S001 v004. I checked the accepted S006 joyful-singing correction, S004–S006 toe corrections, and S010 Bhattathiri-at-the-lotus-feet correction; enlarged S010 hands and feet to count digits. Skin and forehead residuals are recorded below as requested and remain auto-accepted under the standing captain rule.

The exact supplied checksum file was checked without modification:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d002-review-f/expected.sha256
```

Output: both specified candidates and all five frozen contract files reported `OK`. Actual contract hashes read:

- Final frozen plan `data/d002-production/review-contract-f/art/plans/d002.json`: `707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2`
- Series bible: `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- Bhattathiri: `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535`
- Guruvayurappan: `84376d4a9007d9ce191f243989719e121bdc026c9453ae1d8fd347d0387f4456`
- Lakshmi: `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c`

The requested `content/sources/d002/reference-map.json` and `photo-captions.txt` are absent at the supplied `/7/narayaneeyam/content/sources/d002/` paths; `sha256sum` reports “No such file or directory,” so there are no actual hashes to report. I mapped S002 to `intake/D002/002.jpg` and S003 to `intake/D002/003.jpg` from the final plan's `reference_paths` (plan lines 80–85 and 125–130) and checked the chapter text (content lines 32–40 and 49–57). The local and OneDrive photo bytes match: 002.jpg `108ba8f58a71c2dd13187ac3377a36c1f96d63d158dbea4e053f5e69a853d242`; 003.jpg `2ab75a344ae5570e0c188d01506c2a8cf0001afac5116080d211d9a859d463f7`. Thus the direct plan-to-photo mapping is supported; the separately named map/captions files could not be checked.

I used `identify` for native dimensions and `sha256sum` for each latest S002–S010 candidate. Enlarged crops were created with ImageMagick under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/1/narayaneeyam/.review-scratch/d002-review-f/`; every output path was inside that scratch directory, and no input image was altered. The skin medians below were calculated channel-by-channel from pixel values in `magick -crop ... txt:-` output using Python's standard-library median. S001 v004, used only as the style anchor, is 1672×941 and SHA-256 `aed207a78c7487dcca24d0397be050d0c004e3cfaaa1be94879ab94732dd9f1c`.

## S002 — landscape v008

- **Candidate SHA-256:** `a60dbfa8de80744f5f7b77d36362ef332294b94870d4b022d7ae33b5c63ae222`
- **Dimensions:** 1672×941
- **Finished inspecting (UTC):** `2026-11-30T19:52:01Z`
- **Anatomy:** The central figure has the planned four connected arms. Conch, discus, mace and lotus are distinct; the single kneeling devotee is a coherent figure. No malformed or duplicated person is visible. The devotee is miniature and its small digits are not a visible defect.
- **Face / forehead:** Krishna's face is coherent and serene. The small U-shaped namam is allowed. Krishna reads slate/deep blue; no additional forehead stroke is visible.
- **Hands / feet:** Emblem-holding hands are occupied/closed, so there is no main open hand to count independently. Both fully visible Krishna feet show five toes each in the enlarged view. No cut-off extremity.
- **Clothing / cast:** Yellow dhoti and red-orange shawl; one traditionally dressed devotee. No sexualized framing or unusual exposure.
- **Text / signature artifacts:** None visible in the full image, floor, water or corners.
- **Scene / reference fidelity:** Plan reference 002 is a close, photorealistic four-armed icon; the plan limits it to emblems and regalia and requires a new mural setting. The candidate follows that disclosed departure, showing the four emblems, sanctum and one devotee at the feet. Required scene elements are present.
- **Skin:** The unnamed devotee's skin-only shoulder patch at x=630–645, y=700–715 has median RGB `(198,100,30)`, R−B `168`, and reads orange/copper. No warm-brown target is stated for this unnamed devotee; this is recorded, not a separate contract failure. Krishna's visible skin reads blue.
- **Crown tiebreak — needs-fix:** The enlarged source crop was x=735–929, y=35–269. The crown itself spans approximately x=785–885, y=54–152: about 98 px high. The face from hairline to chin is approximately y=160–229: about 69 px high. Crown height is about **1.4× the face height**. It has a stacked, tiered finial and jeweled layers above the diadem; that tall tiered silhouette is conspicuous above the face and exceeds the contract's “tasteful, not oversized” crown rule and the explicit tall-tiered-crown restriction.
- **Style re-review — no:** The full image has strong soft modelling on Krishna's face, limbs, silk and gold ornaments, visible relief-like texture across the stonework, and a deep staged sanctum. Bright gold edges read metallic against S001 v004's broad flat ochre fields and shallow, firm-lined space. It does not read as the required flat matte mineral mural.
- **Verdict:** **needs-fix** (crown and style). This verdict is bound to the SHA-256 above.

## S003 — landscape v008

- **Candidate SHA-256:** `cb7a7461e0423c771d2c27050c831f844f5c19c2dab71bb6128b22eee35804aa`
- **Dimensions:** 1672×941
- **Finished inspecting (UTC):** `2026-11-30T19:52:49Z`
- **Anatomy:** Krishna has one head and the planned two arms; both connect naturally. The surrounding devotees remain distinct. Miniature figures' digits are too small to resolve and show no visible error.
- **Face / forehead:** Krishna's face is coherent. The small U-shaped namam is allowed. No stray forehead mark is visible.
- **Hands / feet:** Each open hand shows five digits in the enlarged view; both visible feet show five toes each.
- **Clothing / cast:** Yellow dhoti and orange shawl; surrounding devotees wear modest traditional dress. No sexualized framing.
- **Text / signature artifacts:** No readable text, signature or watermark visible in corners, vegetation, ground or water.
- **Scene / reference fidelity:** Photo 003 is the disclosed cosmic collage with flute, extra arms, animals and literal planets. The final plan explicitly removes these. The candidate omits them and uses a central Lord, layered mural realms and small devotees, as required.
- **Skin / forehead:** Krishna's face, torso and legs read blue. The two open palms remain visibly pink-orange against his blue arms. Skin-only 15×15 patches at x=745–759, y=300–314 and x=955–969, y=438–452 have medians `(221,114,66)` and `(222,118,67)`, both R−B `155`. This is the known S003 palm-color residual; it remains auto-accepted under the standing captain rule. It does not change the separate crown/style results here.
- **Crown tiebreak — needs-fix:** Enlarged source crop x=735–929, y=35–249. The crown spans approximately x=780–884, y=55–148, about 93 px high; the face from hairline to chin is approximately y=155–224, about 69 px. Crown height is about **1.35× the face height**. Its stacked finial and jeweled tiers form a tall, elaborate crown plainly visible in the full image. This exceeds the character contract's tasteful, not oversized crown rule and the explicit tall-tiered-crown restriction.
- **Style re-review — no:** The image uses shaded skin and cloth, high-relief gold architecture and jewelry, fine all-over surface texture and a deep, staged three-realm scene. Those soft 3D transitions and metallic-looking gold differ visibly from S001 v004's flat fields and shallow mural space.
- **Verdict:** **needs-fix** (crown and style; the palm-color residual is separately recorded as auto-accepted). This verdict is bound to the SHA-256 above.

## Matte-style re-review — latest landscapes S002–S010

The series contract calls for firm dark contours, broad matte mineral fields, shallow decorative space, restrained facial modelling and ochre-painted gold without metallic reflections (`series.json:5–6`; D002 style correction in `STUDIO.md:149–161`). These judgements are about the style criterion only except for the named carry-over checks below. Each image was seen individually at native size; the detail crops were inspected where noted. All time values are that image's own completed inspection time in UTC.

| Stanza / version | SHA-256 | Finished inspecting (UTC) | Flat matte mural style beside S001 v004? | Image-specific basis and named carry-over check |
|---|---|---|---|---|
| S002 v008 | `a60dbfa8de80744f5f7b77d36362ef332294b94870d4b022d7ae33b5c63ae222` | `2026-11-30T19:52:01Z` | **No** | Relief-like temple stone, modeled silk/skin, metallic-looking gold and staged depth dominate. Crown: needs-fix as detailed above. |
| S003 v008 | `cb7a7461e0423c771d2c27050c831f844f5c19c2dab71bb6128b22eee35804aa` | `2026-11-30T19:52:49Z` | **No** | Textured raised gold framing, soft 3D shading and a staged layered space remain. Crown: needs-fix as detailed above. |
| S004 v008 | `eae9a608e5436640d6d2c72ef677bcbf709875e265639b76e1cd7b89f81b780f` | `2026-11-30T19:46:46Z` | **No** | The arch, throne and ornaments have relief-like gold and modeled shadows; the couple and landscape recede into a deep setting. Enlarged feet crop: Krishna and Lakshmi each have five visible toes on each fully visible foot; the accepted five-toe correction remains. Lakshmi's expected bindi is present. Her cheek patch x=735–746, y=197–208 measures median `(200,110,31)`, R−B `169`; it reads orange, recorded as an auto-accepted skin residual. |
| S005 v009 | `deea7db651af5cb0feabc188346ccca52d9178b0333060a4c3e2108175832ad7` | `2026-11-30T19:46:51Z` | **No** | Broad outlines and opaque colors are present, but textured skin/cloth, embossed gold details and the receding mandapa remain more modeled than S001 v004. The enlarged small-murti feet crop shows five toe marks on each foot; the accepted correction remains. Lakshmi's small red bindi is present. Her cheek patch x=385–396, y=435–446 measures median `(196,117,34)`, R−B `162`; it reads orange and remains an auto-accepted skin residual. |
| S006 v012 | `b679525067bbf04c7af76afbf060529c544e3b264756be62c9caf635a192d5d3` | `2026-11-30T19:46:56Z` | **No** | Opaque colors and drawn contours remain, but tree/shrine relief, shaded figures and layered depth are still more 3D than the S001 anchor. **Joyful singing fix remains:** the storyteller and listeners have open singing mouths, smiles and raised/gesturing hands; this is clear in the full image and crop. Enlarged miniature feet crop shows five toes on each foot; the accepted correction remains. Krishna's U-shaped namam is present. |
| S007 v011 | `d34855d46c4ff1fba64d94bedefc2cb1517f0ab4ea9c485c8e1f1e3028d35c30` | `2026-11-30T19:48:46Z` | **No** | Firm outlines are present, but the central receding path, distant sanctuary, textured foliage and softly modelled figures create pronounced depth and surface relief. Krishna's small U-shaped namam is present; skin reads deep blue. |
| S008 v010 | `1ab9c32721faba9d169505835d4c7d549eb20492b80af7c82d071f5e35d61359` | `2026-11-30T19:48:51Z` | **No** | The stairway and mountain vista have a strong vanishing depth; figures, cloth and gold-framed sanctum are softly modelled and textured. Krishna's U-shaped namam is present; skin reads deep blue. |
| S009 v010 | `d72cb69af5d43449bf1466e8737112a3911b459f5e47d7a378629a8e1c41ab16` | `2026-11-30T19:48:58Z` | **No** | Figures and vegetation are shaded and textured, while the temple and symbolic path recede in depth; gold ornament edges have a raised, bright treatment absent from S001 v004. Krishna's U-shaped namam is present; skin reads deep blue. |
| S010 v012 | `7ff2f4e24db6a1c5b9ac5834fdd54641b65706df5a83ce23da05fa1deb413cc8` | `2026-11-30T19:47:11Z` | **No** | Compared with S001 v004, water, cloth, faces and Bhattathiri's torso retain soft volume shading and textured surface; the story bands recede in depth. The accepted content fix remains: Bhattathiri kneels directly at Krishna's visible lotus feet, gaze and cupped gesture directed toward them. Enlarged crops: Bhattathiri's two hands each show five digits; his visible foot shows five toes; Krishna's two open hands each show five digits and both feet show five toes. Krishna's small U-shaped namam and Bhattathiri's contracted horizontal ash stripes and central forehead mark are present. Bhattathiri skin-only torso patch x=925–944, y=715–734 measures median `(191,96,28)`, R−B `163`, and reads orange/copper; recorded as an auto-accepted skin residual. |

## Recommendation and inventory

The crown tiebreak is **needs-fix for S002 v008 and S003 v008**: both show tall tiered crowns roughly 1.35–1.4 times their face heights, inconsistent with the restrained identity contract. The S002–S010 latest landscapes do **not** yet read as the requested flat matte mineral mural next to S001 v004; each retains visible soft modelling, relief-like detail or scenic depth as specified above. Regenerate with broad opaque mineral fields, firm contours, shallow decorative space and ochre paint without metallic reflections. Keep the successful S006 joyful-singing correction, S004–S006 toe corrections, and S010 Bhattathiri-at-the-lotus-feet correction. Preserve the existing S003 palm-color and warm-brown skin findings as auto-accepted residuals under the captain rule. Keep all artwork unapproved.

**Captain-call inventory:** empty. No new captain decision is raised; pending captain art approval is the standing state.
