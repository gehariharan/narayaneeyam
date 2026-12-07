# Independent visual review: D093 S003 landscape candidate v007

## Scope and method

I independently reviewed the full native image and focused scratch crops for face/upper body, clasped hands, feet, and the vessel/air cue. Candidate and reference remained read-only. Crops were written under this worktree's `.review-scratch/d093-s003-v007/`; no art or approval files were changed. This is an independent exact-checksum review, not producer observation or artwork approval.

The plan maps stanza 3 to `intake/D093/003.jpg` (`art/plans/d093.json:164–173`; `reference-map.json:38–46`). The reference is a collage of Krishna scenes rather than earth, air, and sky teachers; that mismatch is disclosed by the plan, and the candidate was judged against the canonical scene and all other contracts. The local intake reference and its OneDrive mirror have the same SHA-256: `ce570bf4ce2f0fc5f1e6770321ddfd2d5398d0e93255c764d9470cd73ab6375e`.

## Contract and source hashes

All six frozen contract files matched their expected SHA-256 values:

| File | SHA-256 |
|---|---|
| Frozen final plan `art/plans/d093.json` | `e9936f5af256773da8ba6c65ac6f67ac76c7ecbeff874e3a3db906186c1b7500` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen Bhattathiri `character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| Frozen D027 Vishnu `character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| Frozen D093 child `character-v001.json` | `3ccffe09603816aacbd5319246c37b25edfd458260b8327b40d38207a828d357` |
| Frozen D093 Pingala `character-v001.json` | `3776753b593e180009bc926dcc25cdf28de1ab9838b98028d4746e39c2c541bc` |
| Source `content/sources/d093/reference-map.json` | `b9ee5f9b88e22835064783af6949abd97512ae5b6695da13f8bde538f3d5983b` |
| Source `content/sources/d093/photo-captions.txt` | `872f842af0e812f6f76d0982ef848e4abb393ad4c1b42d7676f7b2138d1189e6` |

## Candidate review

- **Stanza / version:** D093 S003, landscape candidate v007
- **Candidate:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/20/narayaneeyam/artifacts/d093/s003/landscape/candidate-v007.png`
- **Verified SHA-256:** `fb522cd7961020ef621f2b1848ec5dd35b48976bce33d0c93ad06ca76dec418c`
- **Native dimensions:** 1670 × 942
- **Inspection finished:** `2026-12-07T05:25:00Z` (UTC, obtained with `date -u` at completion of this image's inspection)
- **Anatomy:** One mature figure with one face, two connected arms, and two legs. No malformed or duplicated person, fused body, or visible limb-proportion error. Both feet are fully visible within the frame.
- **Faces:** The face is coherent and clean-shaven, with lined features and a calm upward gaze. Horizontal sacred-ash stripes and the central forehead marking are consistent with Bhattathiri's contract (`character.json:18`). No other visible face or ambiguous facial mark.
- **Hands/feet:** The two hands are clasped together; the upper hand shows four fingers and a thumb, while the lower hand has four visible fingers and its thumb is occluded by the overlap. No extra or visibly fused digits. Each visible foot has five toes. No face or key extremity is cut off.
- **Clothing and cast:** The figure wears a modest warm-cream dhoti, sacred thread, and restrained prayer beads, consistent with `character.json:22–23`. The bare upper torso is ordinary traditional male dress and is an observation, not a defect. No other person or deity appears; the scene correctly centers Bhattathiri.
- **Text/signature artifacts:** No readable text, caption, signature, logo, or watermark found, including the sky, ground, river, and corners. No decorative outer frame.
- **Scene and reference fidelity:** Earth is visible under the figure's feet, the open sky is expansive, and the pot's visible surface is level and still. The earlier breeze/air fault is fixed: several detached leaves visibly travel across the open sky from the tree, a clear non-text cue for moving air. The still-water lesson remains in the undisturbed water vessel. A separate river has stylized flow lines. The stanza-3 reference mismatch (Krishna collage rather than the planned nature teachers) is present as disclosed; the candidate follows the plan's canonical earth/air/sky scene instead. The scene is coherent and has safe margins. The broad color fields carry a pronounced repeated embossed/cross-hatch texture; this is a visible departure from the series' flat matte mineral-field direction (`series.json:5–6, 64`), though it does not affect scene legibility.
- **Character/deity contract:** Bhattathiri's age, clean-shaven face, ash markings, small hair tuft, cream dhoti, sacred thread, and beads are recognizable and consistent. Skin fails the warm-brown requirement: skin-only patch medians measured from the original at face cheek `(x485–514, y165–180)` are RGB `(174, 85, 28)`, R−B `146`; upper torso `(x445–479, y300–329)` is RGB `(175, 85, 27)`, R−B `148`. Both exceed the captain rule's 145 ceiling, and the skin visibly reads orange/copper rather than natural warm brown. This is conspicuous on the full figure, not merely a sampling anomaly. No deity is present, so no deity anatomy or color contract applies.
- **Verdict: needs-fix.** The orange/copper skin is a genuine, full-image-noticeable contract defect (Bhattathiri figure face and torso; plan `d093.json:158–160`, character contract `character.json:19`). The air cue repair passes; it does not offset the skin defect. Findings apply only to this exact candidate checksum. It remains unapproved.

## Evidence commands and outputs

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d093-review-v3/expected.sha256'` → selected candidate `.../candidate-v007.png: OK`.
- `sha256sum <six frozen contract paths>` → every actual hash listed above matched the expected value in the brief.
- `sha256sum <reference-map.json> <photo-captions.txt>` → actual hashes listed above.
- `sha256sum <local intake/D093/003.jpg> <OneDrive intake/D093/003.jpg>` → identical reference hash listed above.
- `identify <candidate-v007.png>` → `PNG 1670x942`.
- `magick <candidate> -crop ...` wrote focused crops only under this worktree's `.review-scratch/d093-s003-v007/`; these and the full original were visually inspected. Skin patch medians were measured from `magick ... -crop ... -depth 8 txt:-` pixel output using Python's standard-library `statistics.median` (the four RGB channel medians and coordinate boxes are recorded above).
- Plan and contract line references in findings: frozen final plan `d093.json:141–173`; Bhattathiri `character.json:17–23`; series `series.json:5–6, 51–64`; reference mapping `reference-map.json:38–46`.

## Recommendation and approval state

Revise the skin color to visibly natural warm brown, then obtain a fresh exact-checksum independent review. The leaves provide a clear breeze cue while the vessel remains still. No captain decision is raised by this review; pending captain art approval remains the standing state. The candidate and all artwork remain unapproved. Captain-call inventory for this review: empty.
