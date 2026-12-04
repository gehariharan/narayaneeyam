# D074 independent landscape candidate review

## Scope and method

I independently reviewed the five selected D074 landscape candidates at their original pixel dimensions and against the final frozen plan, the bound character and scene contracts, the chapter stanza content, and each mapped numbered reference photo. I opened each whole candidate, made focused enlargements plus separate four-corner crops for every candidate in the scratch directory `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/1/narayaneeyam/.review-scratch/d074-review-c/`, and inspected those crops. Scratch images were made with `magick INPUT -crop ... +repage -resize ... ABSOLUTE_OUTPUT`; none were written under `artifacts/` or `intake/`. I measured skin-only RGB patches from the original candidate pixels by cropping each selected 20×20 patch with ImageMagick, exporting 8-bit `RGB:-`, and calculating the median of each pixel's R−B value in Python. Coordinates below are `x,y,width,height` in the original image.

Candidate identity was checked with `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d074-review-c/expected.sha256`; all five lines reported `OK`. The exact plan file hash listed below binds every verdict to those plan bytes. I did not inspect existing review records or producer review notes. I made no project-file changes and did not update an approval manifest. All five candidates remain unapproved; a review pass is not artwork approval.

The reference photos are caption-numbered and mapped one-to-one for these stanzas: `reference-map.json` lines 14, 58, 80, 102, and 113 map stanzas 1, 5, 7, 9, and 10 to `001.jpg`, `005.jpg`, `007.jpg`, `009.jpg`, and `010.jpg`. I inspected those five photos. The plan explicitly discloses that photo #1 shows a formal city welcome rather than the garden meal (plan line 178), photo #7 shows dancing with gopis rather than stanza 7 (line 488), and photo #10 shows Krishna reclining with a woman rather than Shridama and Radha's absence (line 643). Each disclosed deviation is present in its reference photo. The candidates follow the canonical scene plans in these cases. Photo #5's collage and arrow are also disclosed (line 383); the candidate uses one clear encounter. Photo #9 depicts the bow episode and broadly supports the planned event (line 591).

## Hash evidence

All frozen contract hashes below are actual SHA-256 values measured from the exact files read. Paths in the table are relative to /home/gehariharan/firstmate-narayaneeyam-mate/data/d074-production/review-contract-c/. Each matched the expected value in the brief.

| Frozen contract file | SHA-256 |
|---|---|
| `art/plans/d074.json` | `db5b9ba5a57340c81a6e8d5c280d111916e061c14fd0308166eda86f582f408c` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `art/bible/characters/d057-shridama/character.json` | `8c4d72f474416f0f440d4c6b40384ba59430bc77ee535f486d063a7d40093963` |
| `art/bible/characters/devaki/character.json` | `bec219a76ee6e61b859a8232e6951090c35ac83ecca1471d00b40e607c064dd6` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/kubja-mathura-woman/character-v001.json` | `21eb1960f2c303a10682b1f104d6423121ced800c6d36edde5670ee56e50f727` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

`content/sources/d074/reference-map.json` SHA-256: `6000502ab70b3f2316a0a7f96c8faae40b4fa01df4ee5a4620badd8fd75a40b4`.

The requested `content/sources/d074/photo-captions.txt` does not exist in the review checkout; `sha256sum` returned “No such file or directory.” The source map and stanza content were available and used for the reference mapping and scene context. This missing file is recorded as a provenance limitation; it does not change the explicit photo-to-stanza mappings in the supplied plan and map.

The relevant frozen contract sets the human-skin condition at series amendment lines 8–14. Per the captain rule in the task brief, a skin-only patch up to about R−B 140–145 passes only when it visibly reads warm brown; skin that reads orange/copper fails regardless, and values above about 145 fail. Young Krishna is deep matte blue, youthful, with ordinary two-arm anatomy and a low band plus one upright peacock feather; the small U-shaped forehead mark is allowed by character-v002 lines 8–12 and 48. The older `character.json` has a different forehead rule, but the plan binds character-v002 and the listed amendment; I applied those current bound rules.

## Image findings

### Stanza 1 — landscape v007

- **Inspection finished:** `2026-12-04T01:23:47Z` (`date -u`)
- **Candidate:** `artifacts/d074/s001/landscape/candidate-v007.png` — 1672×941
- **Verified SHA-256:** `01ead955e5d3b62a877334f799128e26e53615a9ba66e3ad86c992ea1df61b7b`
- **Anatomy:** One youthful Krishna and three distinct companions; no duplicate or fused people. Bodies and limb connections read naturally.
- **Faces, hands, and feet:** Faces are legible. The gesturing companion's open hand shows one thumb and four fingers. Krishna's two feet each show five toes; visible companion toes resolve normally. Eating and plate-holding hands are posed naturally; no wrong digit is visible.
- **Clothing and cast:** Muted shawls and dhotis are modest. The companions' bare upper torsos are ordinary traditional dress. The small distant waiting crowd is distinct at mural scale.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark in the frame or enlarged lower corner/ground crop.
- **Scene and reference fidelity:** The garden meal, companions, gate, and distant waiting people satisfy the chosen instant in plan stanza 1 (lines 165–202). The disclosed #1 reference mismatch is present: the photo shows a formal city welcome, not a garden meal. The candidate follows the canonical garden-meal plan rather than copying that procession.
- **Character/deity contract:** Krishna is a single youthful deep-blue figure, in the yellow dhoti and muted red-orange shawl, with a low band, one feather, and a small U-shaped namam. His skin and clothing pass. Human companions fail the warm-brown skin rule: original-pixel patch `(132,485,20,20)` on a companion's exposed upper arm has median R−B **149.5**; patch `(1355,510,20,20)` on another companion's exposed arm is **147**. The enlarged patches and full frame visibly read orange/copper rather than warm brown; these exceed the permitted ceiling.
- **Verdict: needs-fix.** Redraw the companions' skin toward visibly warm brown and below the stated ceiling. This is noticeable across the foreground figures, not an imperceptible texture variation.

### Stanza 5 — landscape v006

- **Inspection finished:** `2026-12-04T01:23:53Z` (`date -u`)
- **Candidate:** `artifacts/d074/s005/landscape/candidate-v006.png` — 1670×942
- **Verified SHA-256:** `e489e7a7b57940978621febd491cfc7c2e07156cfc013eeda878b865117c3de5`
- **Anatomy:** One Krishna and one Kubja in a single moment; no duplicated before/after figure, detached limb, or malformed body. Kubja's posture is gently lifted rather than grotesquely distorted.
- **Faces, hands, and feet:** Both faces are clear. Kubja's tray-holding hand shows a natural five-digit grip. Krishna's chin-lifting hand is partly occluded by Kubja's jaw; three separate finger contours are visible, while the remaining digits are obscured by the jaw. The visible hand silhouette is cupped and has no malformed contour. Krishna's two feet each show five toes. No wrong digit is visible.
- **Clothing and cast:** Kubja is fully clothed in a muted sari and blouse. Krishna's bare upper torso is ordinary traditional dress. His restrained band and feather are within contract; there is no palace-like regalia.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark; enlarged corner and ground crops show only painted vegetation and ground.
- **Scene and reference fidelity:** One sandal-paste offering tray, one intimate encounter, and the gentle chin lift satisfy plan stanza 5 (lines 370–415). The mapped photo's disclosed two-panel collage and bright arrow are present in the photo; the candidate contains neither and depicts one dignified instant.
- **Character/deity contract:** Krishna's skin is deep blue; his small U-shaped namam, low band, and one upright feather are allowed under the bound v002 contract. Kubja's skin reads warm brown. Skin-only medians: Kubja forearm patch `(610,490,20,20)` R−B **129**; face patch `(700,260,20,20)` R−B **145**. The face is at the top of the task's approximately 140–145 tolerance and still visibly reads warm brown rather than orange/copper; no patch measured above 145.
- **Verdict: pass.** This is an independent visual-review pass for this checksum only; it does not approve the artwork.

### Stanza 7 — landscape v006

- **Inspection finished:** `2026-12-04T01:24:00Z` (`date -u`)
- **Candidate:** `artifacts/d074/s007/landscape/candidate-v006.png` — 1672×941
- **Verified SHA-256:** `fddbe777659324823341d7b18a9ca9af8596860fbe2b38a63431350c2e31d16e`
- **Anatomy:** One Krishna walks toward the fort gate; Kubja watches from the near street and Devaki appears separately within the prison chamber. These are distinct characters in separate scene spaces, not duplicate Krishnas. Limb attachment and proportions read normally.
- **Faces, hands, and feet:** Faces are legible at the enlarged views. Krishna's two relaxed open hands each show one thumb and four fingers; his two walking feet each show five toes. Kubja and Devaki hold joined prayer hands; their individual digits overlap, with no visible malformed contour. Kubja's visible feet each show five toes. No wrong digit is visible.
- **Clothing and cast:** Kubja is clothed in a modest cream and olive sari; Devaki is fully covered in the required muted maroon sari. No breast or fluid is exposed. Krishna's yellow dhoti and red-orange shawl are within contract.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark in the full frame or enlarged corner crop.
- **Scene and reference fidelity:** The gate entry, watching Kubja, and joyful Devaki inside the prison align with plan stanza 7 (lines 474–526) and canonical stanza content at `d074.json` line 120. The disclosed #7 photo mismatch is present: it depicts Krishna dancing with gopis. This candidate instead follows the stanza plan; that deviation is not a candidate defect.
- **Character/deity contract:** Krishna's blue skin, two-arm form, low band, single feather, and small U-shaped mark comply. Kubja's arm patch `(192,495,20,20)` measures R−B **136** and reads warm brown. Devaki's face patch `(1490,310,20,20)` measures R−B **153**; the enlarged face and full image read orange/copper, above the stated ceiling.
- **Verdict: needs-fix.** Redraw Devaki's skin. The orange face is a clearly visible contract mismatch in the prison inset.

### Stanza 9 — landscape v008

- **Inspection finished:** `2026-12-04T01:24:07Z` (`date -u`)
- **Candidate:** `artifacts/d074/s009/landscape/candidate-v008.png` — 1672×941
- **Verified SHA-256:** `0cede8aa2ac7ec0404b0ed1ebe2d8f666808e611f171b94d07a31a1eb2b480b3`
- **Anatomy:** One Krishna, two recoiling guards, and one Kamsa. The two broken bow sections are clearly separate. Bodies and limb connections read naturally; no duplicates, fused limbs, malformed faces, or graphic injuries are visible.
- **Faces, hands, and feet:** Krishna's extended hand shows one thumb and four fingers; his hanging hand shows the same. The guards' raised and bracing open hands show one thumb and four fingers apiece; the ground-braced hand also resolves to five digits. Visible Krishna and guard feet show five toes each. Kamsa's smaller digits are too small to count reliably at this frame scale, and nothing visibly wrong appears there.
- **Clothing and cast:** Guards wear ordinary modest dhotis and wraps; their bare upper torsos are traditional dress. Kamsa has restrained maroon and ochre royal clothing. No sexualized or exposed-groin framing.
- **Text/signature artifacts:** The wavy marks around Kamsa are pictorial tremble marks, not text. No readable text, signature, logo, or watermark; the enlarged lower corner contains only the guard's limb, ground, and painted flowers.
- **Scene and reference fidelity:** The bow hall, two fragments, recoiling guards, and visibly trembling Kamsa follow plan stanza 9 (lines 578–625). Mapped photo #9 depicts the same bow destruction broadly; the candidate does not copy its glossy style or crowded overlap.
- **Character/deity contract:** Krishna is youthful deep blue with two arms and permitted band, feather, and U-shaped namam. Skin-only patches: guard chest `(780,390,20,20)` R−B **143**; guard arm `(1420,540,20,20)` **145**; Kamsa chest `(1350,155,20,20)` **154**. The enlarged guards and king read saturated orange/copper, not warm brown; Kamsa is also above the numeric ceiling. The human cast does not meet the bound warm-brown contract.
- **Verdict: needs-fix.** Correct the orange/copper skin across the guards and Kamsa. Kamsa's chest patch alone is an above-ceiling measurement and the color mismatch is visible in the full frame.

### Stanza 10 — landscape v007

- **Inspection finished:** `2026-12-04T01:24:14Z` (`date -u`)
- **Candidate:** `artifacts/d074/s010/landscape/candidate-v007.png` — 1672×941
- **Verified SHA-256:** `c60fcc6ee704548063979af3a9184de5bd52f4f075a4e726bfeed87be14ee584`
- **Anatomy:** One Krishna reclines beside one distinct Shridama; no Radha is physically present and there are no duplicate people or fused bodies. Seated/reclining limbs remain connected and proportionate.
- **Faces, hands, and feet:** Both faces are clear and distinct. Krishna's outward open hand shows one thumb and four fingers; his cheek-resting hand's visible digits are naturally bent. Shridama's two relaxed hands each show four fingers with the thumb partly tucked against the knee; neither has a malformed contour. Krishna's two feet each show five toes in the focused crop, including the overlapping rear foot; Shridama's two visible feet each show five toes. No wrong digit is visible.
- **Clothing and cast:** Both wear modest village cloth; Shridama has muted olive and cream. Krishna's bare upper torso is ordinary traditional dress. The band, single feather, and small U-shaped namam are allowed.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark. The enlarged lower corner has small loose painted flecks among the grass; they do not form a letter, signature, or mark.
- **Scene and reference fidelity:** The evening sky, garden path, Krishna sharing his sorrow with Shridama and resting, and Radha's absence satisfy plan stanza 10 (lines 630–678) and stanza content at `d074.json` line 171. The disclosed #10 photo mismatch is present: it shows Krishna reclining with a woman. The candidate follows the plan and does not include her.
- **Character/deity contract:** Krishna's deep blue skin and permitted identity markers comply. Shridama's cheek patch `(270,320,20,20)` measures R−B **153** and reads orange/copper in the enlarged face and full image. A shaded forearm patch `(140,520,20,20)` is **121.5**, but that lower value does not offset the visible above-ceiling cheek patch.
- **Verdict: needs-fix.** Redraw Shridama's skin to read warm brown and stay below the allowed ceiling; his face is a visible mismatch.

## Evidence commands and completion

Commands run and evidence:

- sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d074-review-c/expected.sha256 — each of the five candidate lines returned OK.
- sha256sum was run on the eleven exact frozen contract paths listed in the table, plus the absolute reference-map.json and requested photo-captions.txt paths. Its output is represented by the hashes above; all eleven contract files matched, the map hash is recorded, and the captions path returned “No such file or directory.”
- identify -format '%f %wx%h\n' was run on the five exact candidate paths in the Candidate bullets; it reported 1672×941 for stanzas 1, 7, 9, and 10, and 1670×942 for stanza 5.
- Example focused crop command: magick /home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/artifacts/d074/s001/landscape/candidate-v007.png -crop 700x700+100+220 +repage -resize 1400x1400 /home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/1/narayaneeyam/.review-scratch/d074-review-c/s001-detail-1.png. I ran focused crops and separate four-corner crops for every candidate.
- Skin measurement example: magick on the stanza 1 candidate with -crop 20x20+132+485 +repage -depth 8 RGB:- exported the original-pixel bytes. Python calculated the median of per-pixel R−B differences for each exact 20×20 patch; coordinates and values are given image by image.

Plan line references are to the frozen art/plans/d074.json; source line references are to content/sources/d074/reference-map.json and content/daskams/d074.json.

**Recommendation:** revise the warm-brown skin in stanzas 1, 7 (Devaki), 9 (guards and Kamsa), and 10 (Shridama), then review any new version against its own checksum. Stanza 5 passes this independent review. No artwork is approved by this report.

**Captain-call inventory:** empty. The pending captain art approval is the standing state and this review raises no new decision. I attested the empty inventory with the task-authorized completion command after completing this report.
