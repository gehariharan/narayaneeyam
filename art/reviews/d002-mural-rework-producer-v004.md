# D002 mural rework producer closeout — final S002/S003 touch-ups

**Inspected:** 2026-11-30 (UTC). **Status:** comparison-board handoff only; these images remain unapproved. No further generation or independent review round is authorized for these two touch-ups.

## Frozen inputs and versions

- Final plan SHA-256: `707f58c173ce367e8fee424b2dbf54d24d03fb01d9e39eebb73acfbd367040d2` (unchanged).
- Final comparison batch: `art/batches/d002-comparison-v011.json`; SHA-256 `00dee296ea2b239fe9fec47b6366c3f83ee8524773f12493dcf62d5febc6a05f`.
- S002 v009: `artifacts/d002/s002/landscape/candidate-v009.png`; 1671×941; SHA-256 `e4f93b0316dca6dbda007956d2d0452989426b31f0a43276823c714db05fb284`.
- S003 v009: `artifacts/d002/s003/landscape/candidate-v009.png`; 1672×941; SHA-256 `e2f6f8815f0a46709b837f7ce0acdfd5c2f693e114e53c8bc7fe293d8f9a7127`.
- Both are new localized built-in Codex ImageGen touch-ups based on the exact v008 selections. Versioned prompts, ordered references, native return metadata, and full generated outputs are retained beside each candidate. Warm-brown skin reference was first in each ordered reference list.

## S002 v009

The only requested edit was Krishna’s crown. The enlarged source crop is `artifacts/d002/s002/landscape/audit-crown-v009.png` (source crop x=720–960, y=65–295, enlarged 3×). The crown structure, excluding the peacock feather, is approximately 53 px high (x≈780–884, y≈100–153); hairline-to-chin face height is approximately 72 px (y≈147–219), or about **0.74× face height**, down from Review F’s 98/69 px (1.42×) on v008. The full-frame scene still contains the four arms and distinct conch, discus, lotus and mace; the separate Kaustubha/Srivatsa emblems, fish-shaped earrings, kneeling devotee, sanctum and composition remain visible. The enlarged foot crop `audit-feet-detail-v009.png` shows five toe marks on each fully visible foot. Hands hold the emblems; the closed/object grips obscure some individual digits, and no extra or malformed digit is apparent. Krishna’s blue skin and small traditional U-shaped namam remain; the namam is allowed under the captain’s standing rule.

**Remaining labelled contract difference:** the crown is substantially shorter, but it is still a jeweled ornamental band rather than the shared youth character contract’s “one simple low gold band with one upright peacock feather.” No more touch-up or review is available under the instruction. The kneeling devotee shoulder remains the already reported orange/copper-looking observation (Review F sample RGB `(198,100,30)`, R−B `168`), which that review explicitly did not classify as a separate contract defect.

Measurements, using the same Sharp 512-px-width / Rec.709 / HSV method as the recheck: mean luminance **97.1**, median **92**, mean saturation **84.1%**, high-key share **0.00%**. The v001 original measures 89.9 / 87 / 76.1% / 0.01%; current live v006 measures 114.7 / 109 / 86.8% / 1.67%.

## S003 v009

The edit reduced Krishna’s crown and recolored only both palms to match his deep blue skin. The enlarged source crop is `artifacts/d002/s003/landscape/audit-crown-v009.png` (source crop x=720–960, y=65–295, enlarged 3×). The crown structure excluding the feather is approximately 53 px high (x≈785–881, y≈98–151); hairline-to-chin face height is approximately 73 px (y≈147–220), or about **0.73× face height**, down from Review F’s 93/69 px (1.35×) on v008. The crown is still more ornamented than the shared character contract’s simple low band; this is labelled, and no further edit/review is authorized.

The upper-right celestial figure remains flute-free. `audit-open-hands-v009.png` shows five digits (thumb plus four fingers) on each of Krishna’s open hands; `audit-feet-detail-v009.png` shows five toe marks on each visible foot. Palm-only patches sampled from the exact v009 image measure median RGB `(76,83,88)` at x=720–744, y=285–307 and `(75,87,114)` at x=965–989, y=455–478. Adjacent blue forearm samples are `(83,92,106)` at x=710–734, y=350–372 and `(86,90,99)` at x=948–972, y=398–419. Both palms now read as blue with the arm; the former peach/orange mismatch is no longer visible in these patches. The small U-shaped namam is allowed under the captain’s standing rule.

Measurements: mean luminance **101.3**, median **98**, mean saturation **72.3%**, high-key share **0.00%**. The v001 original measures 101.2 / 96 / 58.2% / 0.00%; current live v006 measures 115.6 / 111 / 76.4% / 3.37%.

## Review record and captain comparison

Review D passed S002 and S003 for matte-mural style on v007 while finding the four-toe S002 foot and the S003 upper-right flute. Review E confirmed the v008 toe/flute fixes and matte-mural style, but found both tall crowns and the two orange-looking S003 palms. Review F independently confirmed the two v008 crown failures and documented the S003 palm residual; those exact v008 findings and checksums are copied in `art/reviews/d002-independent-review-f-v001.md`. Review F’s separate broad style re-review was outside its crown-only scope and is not used as a verdict for this set. The final v009 touch-ups did not receive another independent review, as instructed.

There is a separate unresolved set-style difference: Review C judged S002–S010 not flat/matte enough, while Review D later passed the style criterion for its reworked exact candidates (Review E also passed matte style on v008 S002/S003). The captain must judge the originals, live selections and final candidates side by side on the Lavish board. Nothing in this producer closeout or comparison batch changes `art/approved/` or the live pictures.
