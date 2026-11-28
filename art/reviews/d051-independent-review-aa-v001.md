# Dasakam 51 landscape candidate review

## Scope and method

This is an independent, read-only visual review of the five selected landscape candidates for dasakam 51, stanzas 1–5. Each verdict is bound to the exact candidate SHA-256 below and to the frozen final plan and character contract bytes listed under **Contract hashes**. The artwork remains unapproved; this report does not grant approval.

I generated a checksum list programmatically from the task brief in `.review-scratch/d051-review-aa/hash-checks.sha256` and ran `sha256sum -c` on it before inspection. All five candidates, all five local reference photos, all eight frozen contract files, `reference-map.json`, and `photo-captions.txt` returned `OK`. I also hashed the five present OneDrive reference copies; each hash matched its local intake counterpart. Candidate dimensions were each 1672×941 pixels. I viewed each complete candidate and its mapped reference at native resolution, then enlarged candidate crops from read-only originals into `.review-scratch/d051-review-aa/` for faces, anatomy, hands, feet, group separation, and creature form. Scratch crops include `s001-left-cast.png`, `s001-right-cast.png`, `s002-left-sages.png`, `s002-right-sage.png`, `s003-boys-krishna.png`, `s003-python-head.png`, `s004-boys-entry.png`, `s004-krishna.png`, `s005-boys-calves.png`, `s005-krishna.png`, and `s005-bottom-foot-check.png`. Skin medians were calculated from 32×32 skin-only patches extracted with ImageMagick and a short Python script; coordinates and values are recorded per candidate.

The source-to-scene mapping is explicit in the final plan and the reference map: plan entries 1–5 are at `art/plans/d051.json:38-77`, `81-121`, `125-165`, `169-209`, and `213-253`; mapping notes are at `content/sources/d051/reference-map.json:13-20`, `26-33`, `39-46`, `52-59`, and `65-72`; caption anchors are in `intake/D051/photo-captions.txt:1-33`. The map and plan disclose the contextual/reference mismatches described below. For stanzas 2 and 4 those deviations are visibly present in the photos; the candidate is judged against the canonical scene plan in all other respects.

Commands used for mechanical checks and inspection included the programmatic Python writer for the checksum list, `sha256sum -c <scratch>/hash-checks.sha256`, `sha256sum` on the present OneDrive reference copies and contract/source files, `identify -format '%f %wx%h\\n'` on candidates and local photos, and ImageMagick `convert <read-only-input> -crop <geometry> +repage -resize <scale> <absolute-scratch-output>` for focused views. No candidate, reference, project file, or approval manifest was modified.

## Contract hashes

These are the actual hashes of the frozen files read for this review; each matched the task’s expected value.

| Contract file | SHA-256 |
|---|---|
| `art/plans/d051.json` (frozen final plan) | `6f4407e9b26f8a27cf6727bbe5c7172c73838ae86de524481bbaa0c2acae9796` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| `art/bible/characters/d051-aghasura/character.json` | `82803d614431d3ee0abba43124e81f4ed030fc3b0881a55847339a33eb8b9f0f` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |

The actual hashes of the additional source files also matched their expected values: `content/sources/d051/reference-map.json` — `930f31bc3a4fc017156ee92c63e938a011a26adb27bc516c5ae1660e9f0ad282`; `intake/D051/photo-captions.txt` — `24ecea4d23018284ead9c6b22d0c209a8354dda99513d21ca681efba1236ab82`.

## Candidate findings

### Stanza 1 — `candidate-v005.png`

- **Review time:** 2026-11-26T22:36:02Z
- **Verified candidate SHA-256:** `8d7708e1308c76997bddc0e927f1b8699305e1564d2ce82b06a6334161f694dc`
- **Anatomy:** Krishna and the four foreground cowherd boys have connected, plausible youthful proportions. The cattle and calves have coherent bodies and legs; no fused or duplicated person or animal is visible. No key figure is cut off.
- **Faces:** Krishna and the boys have distinct, intact faces and natural expressions. No malformed or repeated face is apparent.
- **Hands/feet:** Enlarged left and right cast crops show five digits on each fully open boy hand and on Krishna’s visible open hand. Krishna’s basket-side hand is partly occluded by the handle and is not an open, countable hand. The visible feet of the foreground boys and both of Krishna’s feet show five toes apiece; no extra or fused digits are visible.
- **Clothing and cast:** The four boys wear simple dhotis and food bundles; their bare upper torsos are ordinary traditional male dress. Krishna has yellow dhoti, muted red-orange shawl, youthful appearance, one feather and deep matte blue skin. The broad herd and food are present.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or border is visible, including in the ground and corners.
- **Scene and reference fidelity:** The mapped photo is broadly a pasture departure but does not clearly show carried food or establish the early hour (`reference-map.json:19-20`). That disclosed limitation is present in the photo. The candidate shows a forest path, warm light, food baskets and a calf herd, following the planned departure rather than copying the photo’s palace-like background.
- **Character/deity contract:** Krishna reads as a youthful, two-armed blue Vrindavan cowherd with plain forehead, yellow dhoti, muted red-orange shawl, and one upright feather; human skin reads as warm brown. A skin-only 32×32 patch on a boy’s upper torso at native coordinates `(195,400)` had median RGB `(210,131,69)` and median R−B `119`; it reads as natural warm tan/brown, not orange. The thin low band is not clearly discernible at this image scale, but no contradictory headwear or forehead mark is visible.
- **Verdict: pass.**

### Stanza 2 — `candidate-v002.png`

- **Review time:** 2026-11-26T22:36:02Z
- **Verified candidate SHA-256:** `ad8daedf7db4580f5845e6427be7c2ed00cec7850b9480835ccb791df0e23f6f`
- **Anatomy:** Three distinct sages are shown with connected bodies and ordinary limb proportions; Krishna is intact in the background. The herd is anatomically coherent. No duplicated or fused person or animal is visible.
- **Faces:** The sages have distinct elderly faces, beards/topknots and expressions. Krishna’s small background face is intact; no face is visibly malformed.
- **Hands/feet:** The enlarged crops show five digits on the clearly open, cupped palms of the foreground sage and on the open hands of the other sages; the hand placed at the forehead is partly occluded, with no visible digit error. The exposed sage feet show five toes on each visible foot. Krishna’s background hands and feet are too small to resolve digits at native size; nothing visible at that scale is wrong.
- **Clothing and cast:** The sages wear cream/ochre ascetic wraps and simple bead strands. Bare upper torsos are ordinary traditional male dress. Krishna and cattle remain behind them as planned. There is no sexualized framing.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or border is visible, including along the path and corners.
- **Scene and reference fidelity:** The mapped photo shows Krishna and cattle but omits the sages and their dust-gathering/applying action (`reference-map.json:32-33`). That disclosed omission is present in the reference; the candidate supplies the canonical scene, with sages at the path, footprints, dust gathered in cupped hands and dust applied at a sage’s forehead.
- **Character/deity contract:** The sages’ exposed skin visibly reads orange/ochre rather than natural warm brown. In the right sage’s exposed forearm patch at native coordinates `(1230,430)`, a 32×32 skin-only sample had median RGB `(206,127,51)` and median R−B `150`, above the warm-brown guide of about 120. The same orange cast is visible on the foreground sage’s shoulder and arm in the full image and enlarged crop; a viewer sees orange skin. Krishna remains deep matte blue and two-armed, with no mark on his forehead; no extra deity anatomy is present. Series texture is more painterly and modeled than flat fields, but this is an observation rather than a separate fail finding under the stated visual gate.
- **Verdict: needs-fix.** The visible orange skin on the sages is a contract-level defect.

### Stanza 3 — `candidate-v003.png`

- **Review time:** 2026-11-26T22:36:02Z
- **Verified candidate SHA-256:** `c5769c3846ad1aa3d43942c47ece535889e36b39b7eaf76d0d38552bc40a6aaa`
- **Anatomy:** Four boys and Krishna stand separately before one enormous continuous python. Human limbs attach normally; the snake has one head and one coherent body/tail with connected grounded coils. No duplicate people or separate snake head/body is visible.
- **Faces:** The boys’ faces are distinct and intact. Krishna’s face is youthful and intact. The serpent has one coherent, menacing head; the paired nostril shapes are not extra eyes or a second face.
- **Hands/feet:** In the enlarged group crop, each visible open hand on the boys and both open hands of Krishna show five digits. The visible bare feet of the boys and Krishna each show five toes; no fused or extra digits are apparent.
- **Clothing and cast:** The boys wear simple muted dhotis; their bare upper torsos are ordinary traditional male dress. The herd is visible behind them. Krishna wears yellow and muted red-orange, with one upright feather; no sexualized framing or exposed skin beyond ordinary dress is present.
- **Text/signature artifacts:** No text, signature, logo, watermark, or border is visible, including on the grass, path, rocks and corners.
- **Scene and reference fidelity:** The mapped photo suggests serpent scale but does not distinguish Krishna or clearly show the blocked path (`reference-map.json:45-46`). That limitation is present in the photo; the candidate clarifies the single serpent blocking the forest route, with Krishna, boys and cattle paused before its mouth.
- **Character/deity contract:** Krishna has deep matte blue skin, one face, two arms and two legs; the Python is matte ochre/brown/olive and reads as a serpent rather than a literal hill or cave. A skin-only boy torso patch at native `(245,590)`, 32×32, measured median RGB `(213,144,85)` and median R−B `127`. Although slightly above the guide of about 120, the boys read visually as natural warm tan/brown rather than orange at full-image size. No extra or contradictory ornament is apparent.
- **Verdict: pass.**

### Stanza 4 — `candidate-v004.png`

- **Review time:** 2026-11-26T22:36:02Z
- **Verified candidate SHA-256:** `f73cf7bbc231afc4d605a42375b3ddf1732f4bcf8701bc44be337732a94c3671`
- **Anatomy:** Four distinct boys approach and enter the one serpent’s enormous open mouth. Their bodies and legs are connected and proportions are plausible. A single continuous serpent body, head, and open jaw form the cave-like entrance. Krishna is visible farther back. No duplicated or malformed figure is apparent.
- **Faces:** Each boy has a distinct intact face; Krishna’s distant face is very small but has no visible error. The serpent’s eye and jaw belong to one coherent head.
- **Hands/feet:** The enlarged entry crop shows five digits on each resolvable open boy hand and five toes on each visible foot. Krishna’s extremities are miniature at native image size and too small for reliable digit counting; no visible defect at that scale. No hand or foot is cut off by the frame.
- **Clothing and cast:** The boys wear simple dhotis and bare upper torsos, consistent with ordinary traditional male dress. Krishna has yellow dhoti, muted red-orange shawl and one feather. The plan’s calves are present only in the distant herd at the far left, not with the boys entering.
- **Text/signature artifacts:** The photo includes the readable word “AGHASURA” and tiny unclear figures (`reference-map.json:58-59`); that disclosed reference deviation is present. The candidate correctly omits all readable text and has no signature, logo, watermark, or border.
- **Scene and reference fidelity:** The giant open mouth reads clearly as a cave entrance and Krishna is visibly farther back, as required. However, the candidate omits calves from the entry threshold: the threshold area at native image coordinates approximately `x=850–1450, y=450–800` contains only boys, while the visible cattle remain far at left around `x=40–320, y=475–700`. The plan explicitly requires boys and calves at the threshold entering (`art/plans/d051.json:183-188`); this missing herd element is conspicuous in the full image.
- **Character/deity contract:** Krishna is a youthful blue two-armed figure, without a visible forehead mark or extra ornament. A skin-only boy torso patch at native `(435,560)`, 32×32, measured median RGB `(202,141,95)` and median R−B `105`; the boys read naturally warm brown, not orange. The serpent’s earth ochre, dark brown and olive scales are matte and coherent.
- **Verdict: needs-fix.** The plan-required calves are absent from the serpent entrance, in the specified threshold region.

### Stanza 5 — `candidate-v003.png`

- **Review time:** 2026-11-26T22:36:02Z
- **Verified candidate SHA-256:** `14b783645cc8a7da311ab21822848fa9898bdaa7553d349783176fb285c0ad16`
- **Anatomy:** Four distinct boys and three calves are inside one coherent serpent mouth; Krishna deliberately steps into the entrance toward them. Limbs and bodies are connected and proportionate. The serpent remains one continuous python with a single coherent head/body. No duplicated person or malformed creature is visible.
- **Faces:** The boys’ faces are intact and individually distinguishable; Krishna’s profile is intact. Calf faces and bodies are coherent. No malformed or duplicated face is visible.
- **Hands/feet:** Krishna’s two visible open hands show five digits each. The boys’ visible open hands show five digits where unobscured; resting or overlapping fingers are not misformed. Enlarged crops show five toes on the visible exposed feet of the boys and five toes on each of Krishna’s visible feet, including the trailing foot checked against the bottom edge. No extremity is cut off by the frame.
- **Clothing and cast:** The boys wear modest simple wraps/dhotis; bare upper torsos are ordinary traditional male dress. Several boys have visible sweat beads, which convey the planned heat without gore or sexualized framing. Krishna has yellow dhoti, muted red-orange shawl, simple low band and one upright feather.
- **Text/signature artifacts:** No text, signature, logo, watermark, or border is visible in the mouth, ground, foliage, or corners.
- **Scene and reference fidelity:** The mapped photo is a lead-up pose with Krishna outside; the trapped, heated herd and his entry are omitted (`reference-map.json:71-72`). The candidate depicts the omitted plan action: sweating boys and calves deeper inside the mouth with Krishna entering to help.
- **Character/deity contract:** Krishna has a youthful profile, deep matte blue skin, two arms and two legs, plain forehead, low band and one feather. A skin-only boy torso patch at native `(320,560)`, 32×32, measured median RGB `(160,101,47.5)` and median R−B `112`; the boys read natural warm brown, not orange. The serpent uses matte earth ochre, dark brown and muted olive. No extra deity anatomy or unauthorized ornament is visible.
- **Verdict: pass.**

## Recommendation and inventory

The exact-checksum review verdicts are: stanza 1 pass; stanza 2 needs-fix for visibly orange sage skin; stanza 3 pass; stanza 4 needs-fix for the missing calves at the entry threshold; stanza 5 pass. Revisions, if made, need new candidate versions and fresh exact-checksum visual reviews. This independent review does not approve any artwork or change `art/approved/d051.json`.

Captain-call inventory for this review: **empty**. The pending captain art approval is the standing state and is not a decision raised by this review. No unresolved choice is created by these findings.
