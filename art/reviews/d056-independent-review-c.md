# D056 landscape candidate review

## Scope and method

This is an independent, checksum-bound visual review of the eight listed D056 landscape candidates. Each complete candidate was inspected at its native size and in focused enlargements for faces, hands, feet, torsos, groups, Kaliya and naga-wife anatomy, clothes, scene elements, and text/signature artifacts. Mapped numbered reference photos were opened alongside the final frozen plan, chapter content, reference map, series bible, and character contracts. Scratch enlargements were written only under this worktree's `.review-scratch/crops/`; no candidate, reference, project file, or approval manifest was edited.

Review time for all eight final verdicts: **2026-11-28T07:31:37Z**. A verdict applies only to the exact checksum listed below. All images remain **unapproved**.

## Contract and source hashes

The contract files below were read from the frozen review-contract-c copies. Expected hashes matched exactly.

| File | SHA-256 |
|---|---|
| `art/plans/d056.json` | `6fce97bb87f7a8140a82fab347194a4a0c6432507228e3662dad987e51508460` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d056-kaliya/character.json` | `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2` |
| `art/bible/characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Additional source hashes (read-only files in the asset-bearing checkout):

- `content/sources/d056/reference-map.json`: `ac99f403b5dcdce2c3666aa59dedb12dcde6784dc26185d923464b5796e32daf`
- `intake/D056/photo-captions.txt`: `002f7a485e56688cbb50e94bcc77e48cbcc7c84f96474b5fafad052cb71e3d36`

## Evidence and reference mapping

The plan's selected landscape candidate versions, scene requirements, and source-photo guidance are at [frozen `d056.json`](/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-production/review-contract-c/art/plans/d056.json): stanza 1 lines 56–93; stanza 2 lines 109–145; stanza 4 lines 214–251; stanza 5 lines 267–304; stanza 6 lines 320–357; stanza 8 lines 425–462; stanza 9 lines 477–514; stanza 10 lines 529–566. Each stanza's `reference_paths[0]` maps to its same-numbered primary photo: 001, 002, 004, 005, 006, 008, 009, and 010. The numbered mappings are independently recorded in `content/sources/d056/reference-map.json` lines 12–112, with the relevant stanza entries at lines 12, 23, 45, 56, 67, 89, 100, and 111. Canonical stanza text/commentary is in `content/daskams/d056.json` at stanza entries beginning lines 16, 33, 67, 84, 101, 135, 152, and 169; photo captions are in `intake/D056/photo-captions.txt` at headings #1–#10 (lines 5–72).

The plan-disclosed deviations are present in the source photos and were handled as directed: photo 001 has the forbidden halo/forehead mark/heavy jewelry and cinematic light, and omits devas/drums; photo 002 shows extra arms and does not make rhythmic clapping legible; photo 004 includes a flute; photo 005 depicts Krishna standing on Kaliya although the verse has him lift his feet; photo 008 has night/fire but not the sleeping gopas/refuge; photo 009 shows Krishna standing in fire rather than drinking it; photo 010 is symbolic rather than a scene match. Each candidate was judged against the canonical scene plan on the remaining areas. No selected stanza is a no-reference stanza.

Relevant character rules: the series matte mineral-paint treatment and painted ochre rather than metallic gold are at `series.json:5-6,44-52`; Krishna's blue skin, plain forehead, low band/feather, two-arm/two-leg anatomy, and no-mark rule are at `krishna-vrindavan-youth/character.json:8-14,48,54-57`; Kaliya's single connected serpent anatomy is at `d056-kaliya/character.json:11-20`; naga-wife connected tails and distinct two-arm bodies are at `d056-naga-wives/character.json:8-18`; deva warm-brown pigment and two arms are at `devas/character.json:10-19`; and varied warm Indian mural pigments and ordinary gopa clothing are at `gopas/character.json:16-27`.

## Verification commands and results

- Generated `.review-scratch/candidates.sha256` programmatically from the eight candidate path/hash pairs in the task brief and ran `sha256sum -c .review-scratch/candidates.sha256`. **All eight candidates printed `OK`**; no mismatch occurred.
- Generated `.review-scratch/contracts.sha256` programmatically from the seven expected contract hashes and ran `sha256sum -c .review-scratch/contracts.sha256`. **All seven frozen contracts printed `OK`**.
- Ran `sha256sum` on the reference map and caption file; values are recorded above.
- Ran `identify -format '%f %wx%h\n'` on the eight candidates. Actual dimensions, in stanza order, were: `1672x941`, `1672x941`, `1670x942`, `1671x941`, `1671x941`, `1670x941`, `1670x942`, `1671x941`.
- Inspected each complete candidate and mapped reference with the image viewer, then inspected native-file crops enlarged with `magick <candidate> -crop ... +repage -resize ... <absolute .review-scratch/crops output>`. Crop files were kept outside `artifacts/` and `intake/`.
- For required warm-brown figures, sampled 10×10 skin-only patches from each candidate using `magick <candidate> -crop 10x10+X+Y +repage -depth 8 rgb:-`, then computed the median of per-pixel R−B values. Coordinates below are in the original candidate pixels. The plan's `<120` guide is treated as a diagnostic alongside visual appearance, not as a substitute for judging whether the skin reads orange.

## Candidate findings

### Stanza 1 — v009 — needs-fix

- **Verified SHA-256:** `9aa4a8ac8ff23a3bdd4a0777376ac933a9139f3e982dca63a54ae76d32919ae8`  
  **Dimensions:** 1672×941. **Review time:** 2026-11-28T07:31:37Z.
- **Anatomy:** Krishna is a single, proportionate youthful figure with two attached arms and legs. Kaliya is one continuous coiled serpent with five distinct raised hoods. The four devas are separate figures, each with two attached arms; no duplicated people or detached props are visible.
- **Faces:** Krishna and the devas have recognizable, undistorted faces. No facial or torso fusion is visible.
- **Hands/feet:** Krishna's two open hands each show five fingers. At native size and in the focused foot crop, each foot shows only four distinct toe tips (image pixel regions approximately x=528–605, y=510–568 and x=940–1025, y=575–650). These are the focal figure's clearly resolved feet, not miniature digits; the missing fifth toe on each is a visible digit/anatomy defect.
- **Clothing and cast:** Dhoti and shawl are modest; the low band and upright feather are present, forehead is plain, and no tall crown or mark is added. Devas wear modest cream/ochre/maroon dress and modest crowns. A 10×10 deva skin patch at (1225,135) has median R−B **111**; the small faces read as warm brown with a copper undertone, not conspicuously orange.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or border is visible, including at the water, ground, and corners.
- **Scene and reference fidelity:** The candidate shows Krishna dancing on Kaliya, moving earrings, and a distant deva/drum group. Photo 001's disclosed forbidden halo, forehead mark, excessive jewelry, and cinematic lighting are omitted; the plan-required devas and drums are included.
- **Character/deity contract:** Krishna's matte indigo-blue skin, two-arm form, yellow dhoti, muted red-orange shawl, plain forehead, simple band, and feather comply. Serpent and deva anatomy comply. The visible four-toe feet violate the no-missing-digits plan rule (`d056.json:73-91`).
- **Verdict: needs-fix**, bound only to the checksum above, for the two clearly resolved four-toe feet.

### Stanza 2 — v006 — needs-fix

- **Verified SHA-256:** `daae8955774bca09ed9e063a0d9e572b2e1086db5ffd0247423c1eb388b01474`  
  **Dimensions:** 1672×941. **Review time:** 2026-11-28T07:31:37Z.
- **Anatomy:** Krishna has one face, two attached arms and legs, and natural proportions. Kaliya's raised and lowered hoods belong to one connected serpent body; no duplicate person or malformed creature is visible.
- **Faces:** Krishna's face is clear and undistorted.
- **Hands/feet:** Both hands meet vertically in a prayer-like pose (image pixel region approximately x=880–970, y=145–285). The pose reads as namaste rather than rhythmic clapping, so the required clap action is not legible. The front hand shows five fingers; the rear hand's fingers overlap and are not individually countable as required by the plan. Both complete feet are inside the frame; the lower foot shows five toe tips and the raised foot shows five toe tips in the focused crop.
- **Clothing and cast:** Modest yellow dhoti and red-orange shawl; no exposed skin beyond ordinary dress. The peacock feather and simple low band are present; no mark or tall crown is visible. There is no ordinary warm-brown figure in this scene to sample.
- **Text/signature artifacts:** No text, signature, logo, watermark, or border is visible.
- **Scene and reference fidelity:** Krishna steps between distinct hoods, with one foot contacting a lowered hood and the other a raised hood. Photo 002's extra arms/crown/mark are omitted. The source caption and canonical scene call for clapping in rhythm; the visible prayer pose does not deliver that required action.
- **Character/deity contract:** Krishna's form, skin, clothing, and Kaliya's connected multi-hood serpent form comply. The required clear ten-digit rhythmic clap does not (`d056.json:122-143`).
- **Verdict: needs-fix**, bound only to the checksum above, for the clearly prayer-like joined-hands pose and obscured independent finger count.

### Stanza 4 — v005 — pass

- **Verified SHA-256:** `fe5ab2a870f81ca7407d22f3d66290fd03cdcc24d67bb95181d1010229831bf4`  
  **Dimensions:** 1670×942. **Review time:** 2026-11-28T07:31:37Z.
- **Anatomy:** Three distinct naga wives have separate faces, attached arms, upper bodies, and serpent tails. Kaliya's coiled body and raised hoods remain coherent. Krishna has ordinary two-arm/two-leg anatomy. No malformed or duplicated person is visible.
- **Faces:** The wives and Krishna have clear, distinct, undistorted faces.
- **Hands/feet:** Krishna's open palm-up hand shows five fingers; the lowered relaxed hand shows four separated fingers with the thumb turned inward. The front-facing foot shows five toes; the side-facing foot shows three visible toe tips with the remaining digits naturally hidden by the angle. The wives' joined prayer hands are small but do not show an error at this scale.
- **Clothing and cast:** All figures are modestly covered; naga-wife serpent lower bodies remain attached and distinct. Krishna wears the permitted ochre-gold painted necklaces, armlets, and wrist bangles, with a low band, upright feather, and plain forehead. Wife skin patches at (400,250) and (690,245) have median R−B **126** and **119**; the faces read as natural warm brown overall, not orange.
- **Text/signature artifacts:** No text, signature, logo, watermark, or border is visible.
- **Scene and reference fidelity:** A small group of wives praise the subdued Krishna beside Kaliya; Krishna listens calmly. Photo 004's flute and unrelated landscape details are absent, as required.
- **Character/deity contract:** Krishna's identity and anatomy comply. The wives remain distinct, modest, and connected to their own tails; Kaliya is one serpent. The layered painted ornaments are consistent with the permitted painted-ochre necklace/armlet/bangle identity reference and do not read as metallic palace regalia.
- **Verdict: pass**, bound only to the checksum above.

### Stanza 5 — v004 — pass

- **Verified SHA-256:** `a9042410e0dcd016a690dc7c389a37e2bc4f3cfab94a6e154a8d3b451d677afa`  
  **Dimensions:** 1671×941. **Review time:** 2026-11-28T07:31:37Z.
- **Anatomy:** Krishna stands separately on the bank with two attached arms and legs. Kaliya's lowered hooded head connects into one serpent body; the other raised hoods are part of the same head structure. Three wives have distinct upper bodies and separate attached tails. No extra or malformed limbs are visible.
- **Faces:** Krishna, the wives, and Kaliya's visible heads are distinct and undistorted.
- **Hands/feet:** Krishna's two open hands each show five fingers. The forward foot shows five toes; the rear side-facing foot shows three toe tips, with the remaining digits naturally occluded by the angle. The wives' joined hands are small and show no visible defect.
- **Clothing and cast:** Krishna's dhoti and shawl, simple band, feather, and restrained painted ochre-gold necklace/armlets/wrist ornaments comply; forehead plain. Wives are covered in cream, maroon, and ochre wraps. Three 10×10 wife-skin patches at (1100,450), (1300,390), and (1505,390) have median R−B **111.5**, **96**, and **99.5**; the skin reads natural warm brown.
- **Text/signature artifacts:** No text, signature, logo, watermark, or border is visible.
- **Scene and reference fidelity:** Both Krishna's feet are clearly off Kaliya; the serpent bows and the wives pray beside him. This correctly follows the plan and canonical stanza despite photo 005's disclosed standing-on-Kaliya mismatch.
- **Character/deity contract:** Krishna, Kaliya, and the naga wives meet their form, clothing, and continuity contracts.
- **Verdict: pass**, bound only to the checksum above.

### Stanza 6 — v006 — needs-fix

- **Verified SHA-256:** `0a14f512ded3e1ebfea65f651572482f42f9bec63ed107fe6485ed0bcf587bf0`  
  **Dimensions:** 1671×941. **Review time:** 2026-11-28T07:31:37Z.
- **Anatomy:** Krishna has one face and two attached arms and legs. The three naga wives are distinct and attached to separate tails; Kaliya is one connected serpent with three raised hoods. No malformed or duplicated bodies are visible.
- **Faces:** Krishna, wives, and serpent heads are clear and undistorted.
- **Hands/feet:** Krishna's outstretched hand shows five fingers and the lowered hand shows five visible fingers. The front-facing foot shows five toes; the side-facing foot shows three visible toe tips, with other digits naturally obscured by its angle.
- **Clothing and cast:** Modest dhoti/shawl and modest wife wraps; no nudity or sexualized framing. Wife skin patches at (620,460) and (900,475) have median R−B **92** and **116**, and read warm brown. A white vertical forehead mark is plainly visible on Krishna at approximately x=350–375, y=214–245; this is not disclosed by the stanza plan or character contract.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or border. The forehead mark is a character ornament, not text.
- **Scene and reference fidelity:** The pointing gesture, distant island cue, and group departure follow the canonical departure scene. The source image is used as a departure cue only; the candidate does not add a Garuda confrontation. The source's forehead mark is not authorized by the plan.
- **Character/deity contract:** The blue skin, two-arm form, costume, feather, and band comply, but the visible forehead mark violates the plain-smooth-forehead/no-mark rule (`krishna-vrindavan-youth/character.json:11,48,54-57`; plan `d056.json:334-355`).
- **Verdict: needs-fix**, bound only to the checksum above, for the visible forehead mark.

### Stanza 8 — v003 — pass

- **Verified SHA-256:** `af5d290cf70d1ce4fb980170c6c8b803db4ce957d1a678d01557308419933e08`  
  **Dimensions:** 1670×941. **Review time:** 2026-11-28T07:31:37Z.
- **Anatomy:** One Krishna and three distinct adult gopas are shown. Krishna's limbs attach naturally; gopas' sleeping poses and limbs are connected. The lower-left gopa runs naturally off the mural edge, a peripheral figure. No extra limbs or duplicate people are visible.
- **Faces:** Krishna's face is calm and undistorted; sleeping gopa faces are distinct and naturally varied.
- **Hands/feet:** Krishna's ground-side open hand has five visible finger ends; the knee-side relaxed hand shows four fingers, with the thumb hidden by its turned angle. One foot is fully visible with five toes; the second is partly hidden by the dhoti and sleepers. These are ordinary overlaps, not visible digit errors. Sleeping figures' small/partly overlapped digits are not resolvable at native scale and show no visible defect.
- **Clothing and cast:** Gopas wear modest traditional wraps; an exposed male upper torso is ordinary traditional dress. Krishna's ornaments are restrained painted ochre-gold and within the accepted identity reference; no forehead mark. Three gopa skin patches at (250,745), (900,680), and (995,530) have median R−B **97**, **95.5**, and **94**; skin reads natural warm brown.
- **Text/signature artifacts:** No text, signature, logo, watermark, or border is visible, including in the fire, water, grass, or corners.
- **Scene and reference fidelity:** Deep indigo night, sleeping gopas at Krishna's feet, and a far-perimeter forest-fire line are visible. The mapped photo 008 supports night/fire but lacks the required sleepers/refuge; the candidate includes those canonical scene elements.
- **Character/deity contract:** Krishna and gopa forms, colors, clothing, and modest framing comply. The fire remains at the far edge and there are no light shafts.
- **Verdict: pass**, bound only to the checksum above.

### Stanza 9 — v007 — pass

- **Verified SHA-256:** `10fa83940c234482cfbf8e4a668d0476b1f5af0333bff85ae1a499cb72004812`  
  **Dimensions:** 1670×942. **Review time:** 2026-11-28T07:31:37Z.
- **Anatomy:** Krishna has one face, two attached arms and legs, and a natural seated posture. Three distinct awakened gopas have attached limbs and varied faces; no duplicated or fused bodies are visible.
- **Faces:** Krishna is composed, mouth open at the entering flame, without facial distortion. The gopas look alarmed and call toward him.
- **Hands/feet:** Krishna's two relaxed downturned hands show four separate fingers each; thumbs are turned out of view. His visible foot shows five toe tips; the other is hidden by the seated pose and dhoti. The gopas' raised/open hands show five fingers where resolved; the old gopa's hand near his mouth is not fully open. No malformed digits are visible.
- **Clothing and cast:** Gopas wear modest cream/olive/maroon wraps; one bare male upper torso is ordinary traditional dress. Three 10×10 gopa skin patches at (980,500), (1205,380), and (1450,425) have median R−B **117.5**, **111.5**, and **113**; they read warm brown, not orange. Krishna's skin remains deep matte indigo-blue; permitted painted ochre-gold ornaments only, plain forehead.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or border is visible.
- **Scene and reference fidelity:** A single continuous curling flame stream visibly enters Krishna's mouth, and the gopas call for help. This follows the canonical scene, correcting photo 009's disclosed standing-in-fire pose. The flame is strongly saturated orange/yellow and visually large; it remains painted and continuous with no light rays. This is an observation, not a failing defect under the stated gate.
- **Character/deity contract:** Krishna's face, blue skin, two-arm form, attire, and plain forehead comply; the gopas remain a small distinct support group.
- **Verdict: pass**, bound only to the checksum above.

### Stanza 10 — v002 — pass

- **Verified SHA-256:** `0acc98152e46b62e934115aa6f52874cc9aa75b085e429f7e261ecd37e75f84e`  
  **Dimensions:** 1671×941. **Review time:** 2026-11-28T07:31:37Z.
- **Anatomy:** One youthful Krishna and three distinct gopas are present, with natural connected limbs and varied, undistorted faces. No accidental duplicate person or malformed body is visible.
- **Faces:** Krishna listens calmly; the gopas praise him with distinct expressions.
- **Hands/feet:** Krishna's relaxed lap hand shows four fingers, with thumb obscured by its turned-down pose; the chin-side hand is curled and not an open palm. His visible foot shows five toes; the other is partly covered by the dhoti. The first gopa's open gesture shows five fingers; other gopa hands are joined in prayer or partly occluded. No visible malformed digit is present.
- **Clothing and cast:** Gopas wear modest traditional wraps, with bare male upper torsos consistent with ordinary dress. Skin-only patches at (1030,385) and (1490,420) have median R−B **100.5** and **109**; they read warm brown. Krishna has matte blue skin, yellow dhoti, red-orange shawl, low band, feather, and plain forehead. His layered ochre-gold necklace/armlets are painted and consistent with the primary identity reference; they do not read as reflective or palace-like regalia.
- **Text/signature artifacts:** No text, signature, logo, watermark, or border is visible at the ground, leaves, or corners.
- **Scene and reference fidelity:** The quiet riverbank aftermath and praise group are shown, with a small ochre flame remnant on the ground. The symbolic photo 010's flute, glowing lines, and close-up staging are omitted as required; no second Krishna or unrelated scene is added.
- **Character/deity contract:** Krishna and gopa forms, skin families, clothing, and modest framing comply.
- **Verdict: pass**, bound only to the checksum above.

## Recommendation and captain-call inventory

Revise the stanza 1 feet, stanza 2 hand action, and stanza 6 forehead mark in new candidate versions, then conduct a fresh exact-checksum review against the plan bytes. The other five reviewed candidates pass this independent review. No approval is conferred, and no approval manifest was changed.

**Captain-call inventory: empty.** This review raises no new captain decision; the pending captain art approval is the standing project state. No Lavish board is required by this scout review brief.
