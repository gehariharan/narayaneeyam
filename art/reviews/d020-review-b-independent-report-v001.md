# D020 independent visual review B

**Scope.** I independently reviewed the five distinct landscape candidate-v005 images named by the steering correction: S001, S002, S004, S005 and S007. Each file was checked individually at its 1671/1672 × 941 native resolution, then revisited in crops made with ImageMagick into my task worktree's `.review-scratch/d020-review-b/` directory. I compared each image with the frozen final plan, the applicable character and series contracts, its mapped reference photo(s), and the caption/source map. This is exact-checksum review evidence only; it does not approve artwork or alter the approval manifest.

**Integrity and binding.** I ran `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d020-review-b/expected.sha256`; every line returned `OK` (the list contains duplicate candidate lines, and the supplied correction directed review of the five unique images). I separately ran `sha256sum` on the frozen contracts and the two source-map files. All frozen contract hashes equal their brief's expected values. This evidence is bound to plan bytes `52744e444ae4cf1debd0e8f10e85cc0751b12996e382d1445c208b13988bbc41`.

| Read-only contract/source file | Actual SHA-256 |
|---|---|
| `data/d020-production/review-contract-b/art/plans/d020.json` (final plan) | `52744e444ae4cf1debd0e8f10e85cc0751b12996e382d1445c208b13988bbc41` |
| `data/d020-production/review-contract-b/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `.../characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `.../characters/d020-bharata/character.json` | `3fed617b1316ab10cb0d527f7b9ad2ea55e7b4a17aa53ac4e970d4abdd786b89` |
| `.../characters/d020-jayanti/character.json` | `b74589a0aa79ffcb2c94e856064bfc5d19cb5e2e2033a8d3d2836d3d984a5267` |
| `.../characters/d020-merudevi/character.json` | `da3e8efeb0c9108b52a567197035a6d9d22306f9b27542b5b7d3d0e5a77359ab` |
| `.../characters/d020-nabhi/character.json` | `69ef7df0974cb9f103271a7600d82c3d34046c0131e8347983e4f67493f09f5e` |
| `.../characters/d020-rishabha/character.json` | `aaba5abd885044afa45f517802f93b25100f95e07b1a7483fe057dfb51489e4f` |
| `.../characters/d020-rishabha-sons/character.json` | `770ed4f28ff0d5142d27d9d584a2d18dbc67c50a04d92b24b1f4807abce576be` |
| `.../characters/d020-villagers/character.json` | `29c4b100d237617006802b7bed6ceac82d74cf0eb9fcc0d7b2fa2ce7e960a774` |
| `.../characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `.../characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| `.../characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `content/sources/d020/reference-map.json` | `ff091edf2621057d0d7b810622de6522b2b064a35f5de487ba6a49a83f989e21` |
| `intake/D020/photo-captions.txt` | `b3d9349d52101be9b6a8a2d269aad85aeb959499fa9f7ac3aa48950a18db8603` |

The reference map connects S001→`001.jpg` (lines 12–20), S002→`002.jpg` (23–32), S004→`004.jpg` (56–64), S005→`005.jpg` (67–75), and S007→`007.jpg` plus contextual `007-2.jpg`/`007-3.jpg` (99–130) in `content/sources/d020/reference-map.json`. The map says the photos are contextual and Sanskrit controls interpretation (lines 4–5). Relevant plan entries are S001 lines 61–77, S002 79–97, S004 115–131, S005 133–151, and S007 160–180 in the frozen plan. The character contract for Rishabha explicitly requires a two-armed deep-indigo form, no peacock feather/Krishna markers, and a bare forehead (frozen `d020-rishabha/character.json`, lines 8–23). I did not read any prior review report or review record.

**Visual review method and evidence.** I used `identify` to record native dimensions, `view_image` to inspect each full image separately, and `magick ... -crop ...` with absolute output paths under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/.review-scratch/d020-review-b/` for face, hand, foot and terrain detail. For skin, I computed per-channel medians from 15×15 skin-only crops by reading raw RGB bytes from ImageMagick into Python's standard-library `statistics.median`; coordinates below are in each candidate's native pixel space. Scratch crops are review aids, not altered candidates.

## S001 — stanza 1, landscape candidate-v005

**Candidate SHA-256:** `7d6a2d2d67fdf93a06b18007deabb22056cc3cb32f4b420517eeb7224aeb69ec`  
**Reviewed:** `2026-11-29T16:11:47Z`  
**Plan/reference:** `001.jpg` is the contextual yajna photo. The plan asks for Nabhi, a restrained altar, two or three distinct sages and a quiet four-armed Vishnu presence; it expressly forbids a peacock feather. The supplied photo is a crowded, ornate yajna scene, which the candidate does not copy.

- **Anatomy:** Vishnu has one face and four attached arms, the contract's intended iconography. Nabhi and the three sages have connected, plausible bodies; no fused or duplicated people. No main feet are exposed for digit counting.
- **Faces:** Faces are distinct and readable at native scale. No malformed face.
- **Hands/feet:** Nabhi's offering hand holds the ladle; his other visible hand rests on his knee with five visible digits. Vishnu's four hands remain attached to the four arms and hold their attributes. No open Vishnu palm or exposed feet. No visible digit defect.
- **Clothing and cast:** Traditional, modest ritual clothing. The altar, king and sages are present. The cast is distinct, though Vishnu is much larger and more prominent than the plan's quiet presence suggests.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark found in the sky, foliage, ground or corners.
- **Scene and reference fidelity:** The yajna is clear and the source's extra iconography/crowded staging is omitted. The candidate's altar and ritual focus fit the stanza.
- **Character/deity contract:** The feather fault from review A is fixed: the Vishnu figure at approximately x=850–1370, y=20–570 has a restrained crown and no peacock feather. Skin-only crop x=380–394, y=535–549 (Nabhi's upper arm) measured median RGB **(204, 111, 50)**, R−B **154**. This is above the plan/captain cap and visibly reads orange/copper rather than natural warm brown. This is a genuine new defect in this review.
- **Verdict: needs-fix.** The skin defect is visible across the foreground human cast and exceeds the stated maximum; it is not within the S002/S007 captain-accepted residual exception.

## S002 — stanza 2, landscape candidate-v005

**Candidate SHA-256:** `d46d3f7e4bade4478c0e41c28b8c277e080eb2a4831776589b39caeb863e0ea3`  
**Reviewed:** `2026-11-29T16:11:47Z`  
**Plan/reference:** `002.jpg` is the mapped fire-apparition photo; its crowding, Garuda and beams are disclosed as additions to omit. This candidate shows the royal couple at the altar, two sages and one contained four-armed Vishnu apparition.

- **Anatomy:** Vishnu has exactly four attached arms; no duplicate deity. The couple and sages have ordinary connected anatomy. No malformed or fused bodies.
- **Faces:** The couple and sages have distinct, readable faces. Vishnu's face is well formed. The exposed forehead under Vishnu's crown is bare; Merudevi's forehead beneath her headband is also unmarked.
- **Hands/feet:** Vishnu's blessing hand has five digits; his other hands are attached and hold the disc, conch and mace. Merudevi's joined prayer hands show five digits on each hand. The couple's remaining hands are close together in prayer. Their legs/feet are covered by seated poses; no visible foot defect.
- **Clothing and cast:** Merudevi wears a modest sari and restrained ornaments; Nabhi and the sages wear ordinary traditional wraps. The cast matches the planned couple, two sages and one deity.
- **Text/signature artifacts:** No readable text or signature, logo or watermark found, including altar, vegetation, ground and corners.
- **Scene and reference fidelity:** The promise at the altar is legible. The candidate omits the photo's extra crowd, Garuda and beams, following the plan and canonical scene.
- **Character/deity contract:** Merudevi cheek crop x=275–289, y=409–423 measured median RGB **(179, 103, 50)**, R−B **129**; it reads as warm brown, within the plan's range. Vishnu is deep indigo with a restrained crown and no Krishna marker or uncontracted forehead stroke. The review-A skin/forehead concerns are fixed; no new defect appeared.
- **Verdict: pass.**

## S004 — stanza 4, landscape candidate-v005

**Candidate SHA-256:** `bbd57b99eed4a395015fdd688793d80cbbba5a936eae945cce14b2f693e3b5a7`  
**Reviewed:** `2026-11-29T16:11:47Z`  
**Plan/reference:** The mapped `004.jpg` is a stone pair, and the plan explicitly discloses the caption's misattribution: canonical Sanskrit has Nabhi and Merudevi, not Rishabha, retiring after handing the kingdom to Rishabha. That disclosed reference deviation is present. The candidate is a blue deity walking beside three young followers; it shows neither the handover nor the parents' retirement.

- **Anatomy:** The blue figure is two-armed, with both legs connected. The three followers have plausible connected limbs; no duplicate or fused person. Both deity feet are plainly formed with five toes each in the native foot crop (approx. x=700–1070, y=770–900). Thus the review-A main-foot fault is fixed.
- **Faces:** Faces are legible and not malformed. The blue figure's profile is youthful.
- **Hands/feet:** The blue figure's outward open hand has five visible digits; the other hand is relaxed with five visible fingers. Each exposed foot has five clearly drawn toes. No anatomy/digit correction is needed.
- **Clothing and cast:** The deity wears yellow and red clothing with a peacock feather, unlike the restrained royal Rishabha contract. The scene omits Nabhi and Merudevi entirely.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark found in the path, foliage, water or corners.
- **Scene and reference fidelity:** This is not the planned continuous handover-and-retirement scene. The required staff/seat transfer and the two departing parents are absent. It also does not reflect the mapped photo's stone-pair context beyond depicting a walk in a wooded scene.
- **Character/deity contract:** The figure at x≈780–1200, y≈45–900 is styled as Krishna: a clearly visible peacock feather at x≈800–900, y≈45–120 and yellow/red Vrindavan-like costume. Rishabha's character contract explicitly prohibits those markers. His forehead is partly covered by the band and no separate forehead mark is discernible. A skin-only human crop x=283–297, y=276–290 measured RGB median **(169, 102, 55)**, R−B **114**; that patch reads warm brown. The contract fault is the identity marker and wrong scene, not the repaired toes.
- **Verdict: needs-fix.** The absent handover/retirement and conspicuous Krishna feather/costume are immediately visible contract and scene failures despite the repaired feet.

## S005 — stanza 5, landscape candidate-v005

**Candidate SHA-256:** `b3015974c35af430a9cba9605c85552bd545bafecd77cff2e35816fc4d362169`  
**Reviewed:** `2026-11-29T16:11:47Z`  
**Plan/reference:** `005.jpg` maps to Indra's withheld-rain episode. The candidate shows dry land transitioning to rain and revived crops, with Indra over the storm edge and Rishabha below.

- **Anatomy:** Indra has two attached arms; Airavata has a coherent elephant head and trunk with two tusks in the enlarged crop; cloud cover obscures part of the body without creating a malformed silhouette. Rishabha has one face, two attached arms and two legs. The praying people at lower left are distinct. No extra, missing or fused limbs.
- **Faces:** Indra and Rishabha's faces are clear at the image's scale; no malformed face. Rishabha's forehead is bare.
- **Hands/feet:** Rishabha's open outstretched hand has five digits. His forward-facing foot has five clearly formed toes in the enlarged crop (approx. x=1370–1490, y=820–900). The other foot is viewed nearly side-on; two toe tips are visible and the rest are naturally occluded by that angle, with no wrong digit visible. Indra's visible hand is closed, not a defective open hand.
- **Clothing and cast:** Traditional dhoti, shawl and restrained painted-ochre ornaments; bare male upper torso is ordinary traditional dress. The additional small prayer group is secondary and does not obscure the scene.
- **Text/signature artifacts:** No text, signature, watermark or logo found in clouds, fields, water, ground or corners. No lightning or rays.
- **Scene and reference fidelity:** The drought-to-beneficial-rain transition is legible. The deep-blue storm sky is not purple, and steady rain rather than lightning is shown. The review-A main-foot fault is fixed; no new defect appeared.
- **Character/deity contract:** Indra cheek crop x=296–310, y=89–103 measured median RGB **(185, 111, 58)**, R−B **127** and visibly reads warm brown. Rishabha is deep matte indigo and has no forehead mark, feather or extra arms.
- **Verdict: pass.**

## S007 — stanza 7, landscape candidate-v005

**Candidate SHA-256:** `8c4a7ee6f9f21907637ce58c4cfcab3e27ab4745bbb7e58833174634ed4a62ce`  
**Reviewed:** `2026-11-29T16:11:47Z`  
**Plan/reference:** `007.jpg` is primary; `007-2.jpg` is the disclosed text-labeled map and `007-3.jpg` a loose group cue. Candidate contains no map, labels or numbers. It arranges Bharata, ascetics, regional rulers and Brahmins as separate groups, per the canonical stanza and plan.

- **Anatomy:** The visible people have connected, ordinary seated anatomy. Heads, torsos and arms are separate; no duplicated faces or fused bodies. The denser Brahmin group is still legible at native size; tiny covered digits are not treated as defects.
- **Faces:** Bharata and the group members have varied faces and hair, with no malformed or repeated face. Bharata's forehead is clear beneath the headband, without a mark or streak; no such stray mark appears on the other visible faces.
- **Hands/feet:** Bharata's open gesture has five digits; his hand on the seat has five visible fingers. The ascetic's raised mudra and the Brahmin elder's raised pointing hand each show five digits. Other visible hands are seated/partly covered and anatomically coherent. Feet are covered by crossed seated poses; no visible foot defect.
- **Clothing and cast:** Bharata is a warm-brown young king; the ascetics, regional rulers and Brahmins are distinguishable by dress and grouping. Traditional clothing is modest. The throne is more ornate than the plan's “modest royal seat,” but this is a scene-staging observation, not a character defect under this review's gate.
- **Text/signature artifacts:** No readable lettering, labels, number, caption, signature, logo or watermark found in the sky, river, ground or corners.
- **Scene and reference fidelity:** The three roles are visually separated; the source map reference and its lettering are not reproduced. The photo's disclosed ruler-lineup mismatch is not copied. No required group is missing.
- **Character/deity contract:** Bharata skin-only crop x=119–133, y=404–418 measured RGB median **(215, 129, 66)**, R−B **149**; a second skin-only crop on a son, x=924–938, y=477–491, measured **(217, 127, 60)**, R−B **157**. These exceed the ordinary numeric cap and read orange/copper in close view. The task's specific standing captain rule expressly auto-accepts the S007 skin residual for this review while requiring it be reported; it is therefore recorded as a residual, not an unresolved defect. The forehead fault is fixed: no stroke, fleck or streak is visible. No other new defect appeared.
- **Verdict: pass under the stated S007 captain-accepted residual exception.** The measured skin values remain recorded above and this verdict does not confer artwork approval.

## Summary and recommendation

- **Pass:** S002, S005, S007 (S007 only under the explicit captain-accepted skin-residual exception stated for this review).
- **Needs-fix:** S001 (warm-brown skin reads orange/copper; R−B 154) and S004 (wrong stanza scene, absent handover/retirement, prohibited Rishabha-as-Krishna feather/costume). S004 and S005's repaired feet both pass close inspection with five clear toes on their main forward-facing foot; S004's second foot also shows five.
- Review-A corrections: S001 peacock feather removed; S004/S005 repaired feet pass; S002 skin and forehead pass; S007 forehead is clear, while its skin residual remains and is captain-accepted as directed.
- **Captain-call inventory:** empty. The standing pending art approval is unchanged and is not a decision raised by this review. No candidate is approved.

## Reproducibility notes

Commands run included:

```sh
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d020-review-b/expected.sha256
sha256sum <each frozen contract path> <reference-map.json> <photo-captions.txt>
identify <each candidate-v005.png>
magick <candidate> -crop <region> +repage <absolute path under .review-scratch/d020-review-b/>
```

The checksum command returned `OK` for all listed lines. `identify` reported S001/S002/S005/S007 as 1672×941 PNG and S004 as 1671×941 PNG. The candidate hash in each image section is the exact hash to which that verdict applies.
