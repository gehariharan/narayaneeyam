# D019 independent candidate review — review C

**Review time:** 2026-11-29T19:46:52Z (UTC).  
**Scope:** Independent read-only visual review of landscape candidate v006 for dasakam 19 stanzas 5, 8, and 9. These verdicts bind to the exact candidate checksums below and the exact frozen plan and contract bytes hashed below. No approval is conferred; all reviewed artwork remains unapproved.

## What I did and evidence basis

- Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d019-review-c/expected.sha256'`; every candidate, required source file, and frozen contract line reported `OK`. No mismatch was reported.
- Recomputed and recorded the contract and source hashes below. `identify -format '%f %wx%h\\n'` reported all three candidates at 1672×941; reference dimensions were 005.jpg 1600×1118, 008.jpg 1600×1118, 009.jpg 300×202, and 009-2.jpg 1080×1445.
- Inspected each complete candidate at native resolution, then made enlarged detail crops with ImageMagick `magick ... -crop ... +repage -resize ...` under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/d019-review-c/`. The scratch path is outside `artifacts/` and `intake/`; source images were not edited.
- For skin checks, exported 11×11 skin-only patches as ImageMagick pixel text and used Python `statistics.median` for each RGB channel. R−B is the red-channel median minus the blue-channel median. Coordinates below are native candidate pixel centers.
- Plan scene and mapping evidence: frozen plan S005 lines 260–289, S008 lines 422–451, S009 lines 476–506; source map mapping basis lines 4–9 and image entries S005 lines 67–75, S008 lines 99–108, S009 lines 111–128; chapter stanza text S005 lines 84–93, S008 lines 135–144, S009 lines 152–161. The plan itself describes the #5 caption/verse discrepancy (line 274), S008 prophecy framing (lines 436–444), and both S009 references plus the controlled-tree-fire composition (lines 491–499).
- Character evidence: Prachetas anatomy and warm-brown skin contract at `d019-prachetas/character.json` lines 14–25; Marisha contract at `d019-marisha/character.json` lines 14–24; Narada contract at `narada/character.json` lines 17–21; Brahma’s four-head/four-arm contract at `brahma/character.json` lines 20–38; Vishnu identity contract in `d027-vishnu/character.json` lines 20–35. The plan overrides the general Vishnu arm count for S008: exactly eight attached arms (S008 plan lines 440–451). Series style/text restrictions are in `art/bible/series.json`.

## Exact file hashes read

| File | SHA-256 |
|---|---|
| Frozen final plan `data/d019-production/review-contract-c/art/plans/d019.json` | `63ec5ff0632705851f044f19bef91717fce0a480a706a8c69cb6f3de992643e7` |
| Frozen series bible `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen Brahma character `.../characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| Frozen Marisha character `.../characters/d019-marisha/character.json` | `0ee93eecababb07269b086584f5d3acaa03c948d65396f9edde4f9237aa379b8` |
| Frozen Prachetas character `.../characters/d019-prachetas/character.json` | `a5bd17b767536c2752222fe31152177ae169f96faa4de909e8351192d7ac6d86` |
| Frozen royal-family character `.../characters/d019-royal-family/character.json` | `ae951651f312282fe5d9df3b43f959db06564e1dc909a429fd743f22304df4e3` |
| Frozen Vishnu character `.../characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| Frozen Garuda character `.../characters/garuda/character.json` | `574f6ce4c4488129b475bf6967dd8e0219e16bb213a27212f4fd35d446755035` |
| Frozen Narada character `.../characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| Frozen Shiva character `.../characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| Frozen D027 scene contracts `.../characters/d027/scene-contracts.json` | `d2783b2dac71cd777a732cfca5d9ea1e1f06729b9468ee90345c0d98efc52fa4` |
| Current `content/sources/d019/reference-map.json` | `c32e6dd09ccb4c16973ae8882ee130d2dd64c1f86e4444883dc804a09e1ebae7` |
| Current `intake/D019/photo-captions.txt` | `5d0c0f9295be24025f45a0c9c84b858b5408251ef57b9fc1b4e984c7b8464a11` |

## Candidate findings

### S005 — candidate v006

**Image:** `artifacts/d019/s005/landscape/candidate-v006.png`  
**Verified SHA-256:** `53689dcc0801e023037926b510f7b606e71fbace56ebb3f39c8e756b4b028997`  
**Reference:** `intake/D019/005.jpg`, mapped by plan S005 lines 267–274 and source-map record for stanza 5. The caption’s “Venan” naming and compressed sequence differ from the canonical verse as the plan discloses. That discrepancy is present in the supplied source caption; the candidate follows the plan’s father/Narada teaching scene. This is not a candidate defect.

- **Anatomy:** Narada and Pracheenabarhis are separate, ordinarily proportioned figures; no fused or duplicated person is visible. The ten Prachetas appear as a distinct five-plus-five background group. The visible defect is Narada’s open teaching hand at native pixels approximately x606–743, y248–309: the enlarged crop shows **three fingers plus a thumb (four digits total)**, with a fourth finger absent. This is large and high-contrast enough to notice at full view and is a needs-fix defect.
- **Faces:** The foreground faces are coherent and distinct. I see no malformed or duplicated face. Narada has a pale U-shaped forehead mark in the enlarged face crop; it is recorded as an observed residual and treated as auto-accepted under the standing captain rule for forehead residuals.
- **Hands/feet:** Narada’s teaching hand count is the defect above. Pracheenabarhis’ joined hands overlap naturally; no obvious fused or detached hand. On the visible main-figure feet, the king’s two feet show five toes each; Narada’s front-facing foot shows five. His oblique foot has four distinct toe tips with the far side overlapped by the angle; I cannot establish a missing fifth toe from this view. The ten smaller seated figures’ hands/feet are not individually resolved enough to count, which is an observation rather than a defect.
- **Clothing and cast:** Royal clothing on the father and simple ascetic clothing on Narada and the brothers are modest and appropriate. Narada’s veena is present and does not obscure the teaching pose. The bare upper torso is ordinary traditional dress. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible in the candidate, including the lower ground and corners.
- **Scene/reference fidelity:** The candidate shows Narada visiting and teaching the father, with a subtle hermitage setting and the Prachetas as a background motif. It follows the canonical plan rather than copying ambiguous named roles from photo #5.
- **Character/deity contract and skin:** Narada’s two arms are attached; the father and ten brothers have ordinary human forms. The sample 11×11 medians were: Pracheenabarhis at (370,515), RGB [219,122,44], R−B **175**; Narada at (975,400), RGB [209,114,39], R−B **170**. Both figures visibly read copper-orange rather than warm brown. These skin-tone residuals are auto-accepted by the standing captain rule and do not add a separate verdict reason. The white U-shaped mark on Narada is likewise recorded above as an auto-accepted forehead residual.
- **Verdict: needs-fix.** The three-fingers-plus-thumb teaching hand is a clear missing-digit defect. The previously reported hand fault is **not fixed** in v006.

### S008 — candidate v006

**Image:** `artifacts/d019/s008/landscape/candidate-v006.png`  
**Verified SHA-256:** `b989bffa040c0fc7815a848b763b56eeec5f2b934e26020863e2976226614ee8`  
**Reference:** `intake/D019/008.jpg`, mapped by plan S008 lines 429–436 and source-map record for stanza 8.

- **Anatomy:** Vishnu has exactly eight visibly attached arms as required by the S008 plan, and no arm is detached or doubled. Marisha and the Prachetas have ordinary connected anatomy; no fused bodies or accidental duplicates. The ten brothers remain clearly counted as five plus five in the narrative and vision groups.
- **Faces:** Vishnu, Marisha, and the brothers have distinct, legible faces. I see no malformed face. No unauthorized pale forehead streak is visible on Vishnu or Marisha in the enlarged face crops.
- **Hands/feet:** Vishnu’s two open palms each show **four fingers and one thumb (five digits)**. Marisha’s joined prayer hands show no visible malformed digit. Vishnu’s two visible feet and Marisha’s two visible feet each show **five toes** in the enlarged crop. The smaller brothers’ hands and feet are too small or covered by their seated poses to resolve all digits; no visible error at that scale.
- **Clothing and cast:** The Prachetas wear simple dhotis; Marisha is an adult woman in a modest muted-green sari. Her limbs remain human; no branches emerge from her body. Vishnu’s indigo-blue skin, cream clothing, painted ochre ornaments, and iconographic attributes read as the expected deity. No sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible in the candidate, including the ground and corners.
- **Scene/reference fidelity:** The candidate shows Vishnu’s prediction, not a completed marriage, and includes Marisha as a distinct adult presence in foliage. The supplied photo’s marriage/future details are context; the image follows the plan’s prophecy framing.
- **Character/deity contract and skin:** Vishnu’s skin is deep muted indigo-blue and matches the deity contract. The Prachetas skin-only sample at (115,365) had channel medians [192,109,50], R−B **142**, and reads warm brown. Marisha’s face sample at (1504,284) had medians [209,115,55], R−B **154**; it reads orange/copper. This skin residual is auto-accepted under the standing captain rule. Her face otherwise appears calm and adult.
- **Localized recheck:** The prior v005 concern was a repeating mottled texture over the brothers’ backs. In the native image and enlarged crop of the group torsos (approximately x20–870, y220–680), the backs now show smooth, continuous painted skin shading; **the repeating mottled texture fault is fixed**. No new visible skin-surface defect appeared.
- **Verdict: pass.** The reported back-texture concern is cleared, and I found no other non-auto-accepted defect.

### S009 — candidate v006

**Image:** `artifacts/d019/s009/landscape/candidate-v006.png`  
**Verified SHA-256:** `ecd94747565fcc23a32af6904e97e5c948ec636af691c6ab328222d3159d7404`  
**References:** `intake/D019/009.jpg` and `intake/D019/009-2.jpg`, mapped by plan S009 lines 483–491 and source-map records for stanza 9.

- **Anatomy:** The Prachetas appear as ten distinct figures, five standing and five gathered at the firewood. Marisha is a separate seated figure. Brahma shows the contracted four heads (three front-facing faces and a rear-facing head), but has **five visibly attached arms**: the outstretched calming arm, the lower arm with beads, the upper lotus arm, a separate hand supporting scripture, and the lower hand holding the pot. These five separate arm/hand paths are visible around the torso at approximately x780–1220, y210–575. The D019 Brahma contract requires exactly four arms/hands (frozen character file lines 29, 33–38). The extra fifth arm is a clear, viewer-noticeable anatomy defect and needs a fix.
- **Faces:** Brahma’s faces are distinct, with the rear head turned away; the brothers and Marisha are recognizable and not duplicated. White horizontal forehead strokes are visible on Brahma’s three front-facing faces; this is recorded as a forehead residual and auto-accepted under the standing captain rule.
- **Hands/feet:** Brahma’s raised calming palm shows **four fingers and one thumb (five digits)**. His hands holding the beads, scripture, lotus, and pot are individually attached; the extra hand is counted in the anatomy defect above. Marisha’s prayer hands are joined; the brothers’ hands hold firewood or remain joined, with no visible open-hand defect. Brahma’s two feet each show **five toes**. Marisha’s visible foot shows five toes; the rest of her lower legs/feet are partly concealed by her seated pose. The Prachetas’ small or overlapped feet at the lower edge are too small to resolve every toe; no visible defect at that scale.
- **Clothing and cast:** The brothers wear modest traditional dhotis; Marisha wears a modest muted-green and cream sari. Brahma’s cream/saffron clothing and rose-ochre skin match his character palette. No exposed skin beyond ordinary traditional dress and no sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible in the candidate, including the ground and corners.
- **Scene/reference fidelity:** The prior v005 scene fault is **fixed**. The small controlled fire now burns in a wood pile directly against the base of the central obstructing tree (around x690–810, y535–700), rather than on open ground apart from the trees. The central tree group and the distinct grove on the right are visible. Brahma is positioned between the Prachetas and the trees, raising a calming hand. Marisha appears only as a peaceful secondary cue, consistent with the secondary later-marriage reference. **No Narada appears.**
- **Character/deity contract and skin:** Brahma’s measured rose-ochre skin-only sample at (1000,330) had medians [220,125,74], R−B **146**, and reads as rose-ochre, matching the Brahma-specific contract rather than a warm-brown human skin requirement. Prachetas sample at (190,325) had medians [195,110,43], R−B **152**, and reads copper-orange; this skin residual is auto-accepted under the standing captain rule. Marisha sample at (1480,545) had medians [252,192,118], R−B **134**. Her visible skin reads warm brown/peach. The forehead strokes noted above are likewise auto-accepted residuals.
- **Verdict: needs-fix.** The earlier open-ground fire fault is **fixed** and Narada is absent, but Brahma’s fifth attached arm is a new, clear contract violation.

## Recommendation and captain-call inventory

Create new candidate versions for S005 and S009 to correct the missing Narada finger and Brahma’s fifth arm, respectively, then obtain a fresh exact-checksum review. S008 v006 passes this independent review. Do not mark any candidate approved or update an approval manifest based on this report.

I attest that this review raises **zero new captain calls**. The pending captain art approval remains the existing standing state and is not a decision raised by this review.
