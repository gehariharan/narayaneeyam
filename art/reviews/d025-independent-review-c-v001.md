# Dasakam 25 independent visual review — review C

## Scope and method

I independently inspected the three selected landscape candidates at native resolution and in enlarged crops. Candidate files and references were read only. Enlarged crops were written under this worktree’s `.review-scratch/d025-c/`; no image masters, candidates, project files, or approval manifests were changed. These are independent exact-checksum reviews. No artwork is approved by this report.

I verified the task-provided checksum list with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d025-review-c/expected.sha256'
```

Every listed line returned `OK`: all three candidates, the reference map and captions, and all frozen contract files. I recorded candidate dimensions using `identify -format '%f %wx%h\\n' ...`: S006 1671×941, S008 1670×942, S010 1672×941. Focus crops were made with ImageMagick `convert ... -crop ... +repage -resize ...` to absolute output paths under `.review-scratch/d025-c/`. Skin medians below were calculated from the listed skin-only pixel rectangles using ImageMagick pixel output and Python’s standard-library median; coordinates are x,y,width,height in the original candidate. I reviewed each complete native-size composition as well as the crops.

The reference map assigns S006 to `intake/D025/006.jpg`, S008 to `008.jpg`, and S010 to `010.jpg` plus `010-2.jpg` (map lines 100–108, 122–130, 144–163). Captions are preserved in `intake/D025/photo-captions.txt`; the plan maps those references and explicitly records the S008 combat-scene mismatch and the S006/S010 context-only guidance (frozen plan lines 273–306, 367–403, 464–501). S008’s mapped photo is combat rather than distant devas praising Narasimha. S010’s second photo labels itself “only picture” and appends a separate chant. These disclosed deviations are present; the artwork was judged against the canonical plan in every other area. For S006, the photo depicts the lap-at-threshold episode with more graphic blood than the plan permits; the candidate uses the planned restrained symbolic red mark.

## Contract bytes and source hashes

Actual SHA-256 values of the frozen contract files read (each equals its task-expected value):

- `art/plans/d025.json` — `8c1a7e2410fc79e650d20006fdc3b1d4eedce9424e9a39cf63dd5384809f560b`
- `art/bible/series.json` — `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa`
- `art/bible/characters/brahma/character.json` — `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389`
- `art/bible/characters/devas/character.json` — `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138`
- `art/bible/characters/indra/character.json` — `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195`
- `art/bible/characters/shiva/character.json` — `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f`
- `art/bible/characters/d025-asura-host/character-v001.json` — `34d79d6aeabcd05e87c3e94c0dcfed660e158425de4401053e7a847e49fd15bf`
- `art/bible/characters/hiranyakashipu/character-v001.json` — `2a0083141bef47681d7136e085f6d57dfa552d91b8c1a2d23d7f7637d4e6d7c1`
- `art/bible/characters/narasimha/character-v001.json` — `2cbaa391e2ef1bd352d940c0be7ef6301202cf01f719b9aea19ef5088e59d99a`
- `art/bible/characters/prahlada-child/character-v001.json` — `014eee46cf162cdcd320c48a4f51a512025bce4a4277e745dca36fb5a69a9031`

Read-only source hashes: `content/sources/d025/reference-map.json` — `a7fecda77bcc4cee920091abfb95dd57c2e2563051f90650bbf9dbb7d151b26b`; `intake/D025/photo-captions.txt` — `85b5f72d32709e1fa133a522eaab8de7165c27dcff1a5fa38a2a801073f8b899`.

Contract anchors: the series describes matte mineral mural treatment and prohibits text/watermarks (series lines 5–6, 51–55) and calls for full-bleed treatment (lines 20–24). Narasimha’s ordinary two-arm anatomy, warm-brown skin, restrained ornaments, and 145 hard ceiling are in the character file lines 8–20. Brahma’s four total heads, three frontal faces, modest crown, restrained ornaments, four arms/attributes are in the character file lines 22–38. The three scene-specific plan entries are at frozen plan lines 273–315 (S006), 367–412 (S008), and 464–510 (S010). Canonical stanza records are in `content/daskams/d025.json` lines 101–115, 135–149, and 169–183.

## Candidate reviews

### S006 — v007 landscape

- Candidate: `artifacts/d025/s006/landscape/candidate-v007.png`
- SHA-256: `1892620648f43e363005a878d1be3fcee1498b97c0af106346a95bf6ca940ade`
- Finished inspection: **2026-11-30 16:41:37 UTC**
- **Anatomy:** Narasimha has one leonine head, one torso, two attached arms and two legs. Hiranyakashipu is a separate connected adult body across Narasimha’s thighs. No duplicated person or malformed face is visible.
- **Faces:** Both faces are legible and proportionate. The scene has no extra crowned child; the prior extra-Prahlada content fault is absent.
- **Hands/feet:** The extended open hand at the right of the scene shows one thumb and four fingers. Narasimha’s visible feet show five toes each; Hiranyakashipu’s visible foot shows five toe shapes. The chest-contact and shoulder-grip hands are in a grasping pose and remain attached; no obvious digit error at native size.
- **Clothing and cast:** The two-figure cast matches the plan. Both wear traditional waist cloth/drapery; the bare male torso is ordinary traditional dress. The small red mark on Hiranyakashipu’s draped chest is symbolic pigment, not exposed anatomy or flowing blood.
- **Text/signature artifacts:** None seen in the corners, architectural ground, or sky; no text, signature, logo, or watermark.
- **Scene and reference fidelity:** Twilight threshold, seated Narasimha, Hiranyakashipu across his thighs, and restrained chest mark match the plan. The mapped photo is the disclosed more graphic version of the same lap-at-threshold episode; the candidate correctly avoids its gore and framing.
- **Character/deity contract:** The figure count and iconography conform, but skin fails. Skin-only median patches: Narasimha chest at `(820,360,50,30)` = RGB `(188,89,27)`, R−B **161**; Hiranyakashipu arm/torso at `(1160,440,25,25)` = RGB `(174,106,69)`, R−B **105**. Narasimha is visibly orange/copper and exceeds 145. Hiranyakashipu also reads copper-orange in the full image despite his measured patch value being under 145; the visual brown requirement therefore fails too. No other character-contract defect is visible.
- **Verdict: needs-fix.** The orange/copper skin is plainly visible on Narasimha’s large exposed torso/arms (center, approximately x=600–1040, y=260–470) and on Hiranyakashipu’s exposed body (approximately x=1000–1360, y=280–570), so a viewer would notice it.

### S008 — v006 landscape

- Candidate: `artifacts/d025/s008/landscape/candidate-v006.png`
- SHA-256: `f9c068e3ccb3fa79aa1a798c8055bb42e372e98441409071ab8bbb8552fa54ae`
- Finished inspection: **2026-11-30 16:41:45 UTC**
- **Anatomy:** Narasimha has one lion face, one connected humanlike body, two attached arms, and two legs. The two devas at the far right are distinct witnesses. Brahma’s four arms are visibly separate and attached; his smaller hands are too small to resolve finger details at native size, which is not a defect.
- **Faces:** Narasimha’s face is coherent. Shiva has one face. Brahma has three distinct frontal faces and the fourth head faces away/behind, matching the four-head contract; the previous extra-head issue is absent. No duplicated witness or malformed face is visible.
- **Hands/feet:** Narasimha’s raised open hand shows four fingers and a thumb. His planted foot shows five toes. The other foot is oblique and small; its toe count is not resolvable at native size, not a defect. His other hand is a closed fist. Witness hand digits are too small to resolve.
- **Clothing and cast:** Narasimha wears a simple maroon/ochre waist cloth, one restrained painted-ochre necklace/pendant and arm/wrist bands; no tall crown or palace-like ornament is present. Shiva, Brahma, Indra, and two separate devas form the planned distant witness group. Their small traditional garments and crowns are in scale.
- **Text/signature artifacts:** None visible, including floor and corners.
- **Scene and reference fidelity:** The assembly hall has Narasimha centered with a broad clear space and the named witnesses praising him at a distance, as planned. The S008 reference photo is the disclosed combat mismatch and serves only as iconographic context; the image follows the scene plan instead.
- **Character/deity contract:** Brahma’s head count and arms conform; his small stepped ochre crowns and limited painted ornaments read modest at this scale. Narasimha’s torso skin patch `(790,385,35,30)` = RGB `(186,104,51)`, R−B **135**, and reads warm brown. Indra’s exposed upper-arm skin patch `(1435,365,18,20)` = RGB `(238,141,71)`, R−B **167** and visibly reads orange/copper. Indra fails the warm-brown ceiling. No character-contract problem is apparent for Shiva’s muted blue-grey skin or Brahma’s rose-ochre skin.
- **Verdict: needs-fix.** Indra’s orange skin is visible on the right-side witness group, particularly his exposed arm/face (roughly x=1420–1480, y=285–430); it exceeds the contract ceiling and reads copper-orange. Narasimha’s skin passes this review.

### S010 — v008 landscape

- Candidate: `artifacts/d025/s010/landscape/candidate-v008.png`
- SHA-256: `349eca1027fee5b3d47dfe90e4d93cd101ceba8b5e74dac60899c8c03de779bc`
- Finished inspection: **2026-11-30 16:41:53 UTC**
- **Anatomy:** Narasimha has one lion face, a connected torso, two attached arms and two legs. Prahlada is a distinct child with child proportions. Shiva and Indra are distinct figures. Brahma’s four arms are separate; small witness digits are too small to resolve at native size and do not show a visible defect.
- **Faces:** Narasimha and Prahlada have coherent faces. Brahma shows three distinct frontal faces with the fourth turned away behind them, matching the four-head contract; the prior five-head content fault is absent. Shiva has one face. No duplicated person or malformed face is visible.
- **Hands/feet:** Narasimha’s two relaxed hands on his knees show four hanging fingers each; thumbs are tucked/occluded by the palm-down pose. His two visible feet show five toe shapes each. Prahlada’s hands rest on his lap; at native size, individual digits are small and not reliably resolvable, not a defect. His feet are partly occluded by the seated pose and too small for a reliable toe count.
- **Clothing and cast:** Prahlada wears a simple cream wrap without a crown or elaborate ornaments. Narasimha wears plain cream/ochre drapery without a crown or jewelry. Brahma’s three visible faces have small ochre crowns, not oversized; his ornaments are limited painted sacred necklace/arm bands and do not read as palace regalia. Indra and Shiva retain their expected distinct iconography.
- **Text/signature artifacts:** No readable text, chant, signature, logo, or watermark is present on the scene, foliage, water, ground, or corners.
- **Scene and reference fidelity:** The quiet seated sanctuary tableau, child, distant devas, and small herb bowl match the closing-prayer plan. The two mapped photos are devotional context only; the second’s appended chant and additional Vishnu form are not copied. The candidate stays text-free.
- **Character/deity contract:** Correct cast, four-headed Brahma depiction, and restrained crowns/ornaments. Skin-only medians: Narasimha torso `(650,445,35,22)` = RGB `(201,110,53)`, R−B **148**; Prahlada torso `(250,420,30,35)` = RGB `(200,104,40)`, R−B **160**; Indra face `(1160,290,20,22)` = RGB `(195,105,41)`, R−B **154**. All three visibly read orange/copper; Narasimha and Indra exceed 145, and all violate the visible warm-brown requirement. Brahma’s rose-ochre skin is intentionally different under his contract; Shiva’s blue-grey skin is intentional.
- **Verdict: needs-fix.** Orange/copper skin is conspicuous on Narasimha’s large central torso (about x=390–900, y=300–540), Prahlada at left (about x=160–360, y=330–620), and Indra at right (about x=1120–1240, y=250–430). Each is visible at full size; Narasimha and Indra also exceed the 145 ceiling.

## Recommendation and approval state

Revise the three candidates’ warm-brown skin while preserving their present scene and corrected content. S006, S008, and S010 each receive **needs-fix**; none is a pass or uncertain. These recommendations are bound only to the exact candidate SHA-256 values above. The artwork remains unapproved pending the standing captain art-approval step. This review raises no new captain decision; my captain-call inventory for this review is empty.
