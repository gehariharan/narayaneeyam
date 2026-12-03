# D068 independent landscape candidate review

## Scope and method

I independently inspected the ten selected landscape candidates at their native dimensions, then inspected enlarged detail crops for faces, hand contacts, feet, and the crowded scenes. The original candidates and reference photos were read-only. Every crop was written under the disposable worktree scratch path `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/2/narayaneeyam/.review-scratch/d068-review/`; no candidate, source photo, contract, or approval manifest was edited. No generated image was created. This is an independent visual review, not art approval.

The required mechanical candidate check was run exactly against the supplied list:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d068-review-b/expected.sha256
```

All ten lines returned `OK`. The frozen final plan and six frozen contract files matched their expected hashes. The reference map and photo-caption record hashes below are the actual hashes read for this review. Reference mappings were checked against the final plan and `content/sources/d068/reference-map.json`; canonical scenes were checked against `content/daskams/d068.json`.

The frozen plan's scene briefs and reference guidance are at `art/plans/d068.json` lines 36–565 (stanza entries begin at lines 36, 91, 146, 201, 256, 311, 366, 421, 476, and 531). The map assigns stanzas 1–7 to `001.jpg`–`007.jpg`, stanza 8 to `010.jpg`, stanza 9 to `009.jpg`, and stanza 10 to `010-2.jpg` (`reference-map.json` lines 12–114). All ten mapped photos were present and individually inspected; no selected stanza is a no-reference stanza. The chapter content stanza entries are at `content/daskams/d068.json` lines 16–170.

Skin measurements below are medians of per-pixel R−B over skin-only 8×8 pixel patches, sampled from the candidate PNGs with ImageMagick raw RGB output and calculated with Python's standard-library median. Coordinates are patch top-left pixels in the candidate's native frame. Krishna's blue measurements are median B−R from separate skin-only patches. The task's captain rule permits human R−B up to about 140–145 only when it still visibly reads warm brown; I applied that rule as written. Values above about 145 or skin that visibly reads orange/copper fail. Krishna's small U-shaped namam is allowed under the bound character-v002 contract.

The frozen source hashes are:

| File | SHA-256 |
| --- | --- |
| `art/plans/d068.json` (frozen final plan) | `9f3bd9b046dafcbf3726dd573434073f258e6f928a935d347c5233f63640f7a4` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `content/sources/d068/reference-map.json` | `b4b90e9ad7853ace7ab6674ad0fe8ace655123d3a2a339ac841bd396606b7ed9` |
| `content/sources/d068/photo-captions.txt` | `258070fec3edac248e34b861a61f452a72eeed3c69d25a65116fca7b210b7388` |

Contract context: the series calls for matte temple-mural treatment and no text or watermark (`series.json` lines 4–6); the gopika sheet requires adult, distinct women in warm-brown tones and modest village saris (`gopikas/character.json` lines 17–28); young Krishna has deep matte blue skin, a yellow dhoti, muted red-orange shawl, low gold band with one upright feather, ordinary two-arm/two-leg anatomy, and a bare or small U-shaped forehead mark (`character-v002.json` lines 8–14 and 70); the skin amendment says warm brown and defines the R−B measure (`series-amendment-v001.json` lines 8–13). The base Krishna sheet is also bound and hashed; the current v002 sheet and the explicit task-level allowance govern the optional small U-shaped namam (`character.json` lines 11, 48–50; `character-v002.json` lines 11–12).

## Candidate findings

### Stanza 1 — v004

- Candidate: `artifacts/d068/s001/landscape/candidate-v004.png`; SHA-256 `5fd7bf6e2dba89915edd893273a4cf8269fd7fb1f0c05ad3758593c0096c8e29`; inspected to completion at **2026-12-03T07:43:36Z** (`date -u`). Native size 1671×941.
- Anatomy: one youthful Krishna and four distinct gopikas; no duplicate person, fused body, malformed face, or detached limb. The enlarged central crop shows connected shoulders and arms.
- Faces: readable and individually differentiated; the gopikas look quietly joyful and Krishna is calm.
- Hands/feet: Krishna's two visible open hands each show five digits; both visible feet show five toes. The gopikas' joined prayer hands overlap naturally; visible toes on their grounded feet are distinct, with no extra or missing digit visible.
- Clothing and cast: gopikas wear modest village saris. Krishna's bare upper torso is ordinary traditional dress. His low band and single feather are within contract.
- Text/signature artifacts: none seen in the image, ground, foliage, or corners.
- Scene and reference fidelity: the mapped `001.jpg` shows Krishna playing a flute; the plan explicitly says stanza 68-1 requires his sudden appearance and stillness, so the candidate correctly omits the flute and depicts the assembled group (`d068.json` lines 42–70; source map lines 12–14). This disclosed scene deviation is present; the candidate follows the stanza plan.
- Character/deity contract: gopika skin patches at (174,195) and (375,210) measured R−B **117** and **108**; both read warm brown. Krishna patch at (790,330) measured B−R **110**. His forehead is bare; colors and ornaments comply.
- **Verdict: pass.**

### Stanza 2 — v004

- Candidate: `artifacts/d068/s002/landscape/candidate-v004.png`; SHA-256 `3c4376bdae6bd3326df7c46587435b3c33183ce969a933d0d31c05be45caab74`; inspected to completion at **2026-12-03T07:43:43Z**. Native size 1672×941.
- Anatomy: the two figures remain separate and upright; the contact between Krishna's hand and the gopika's two hands is connected and readable. No malformed or duplicated face or limb.
- Faces: both faces are intact and softly expressive; no visible distortion.
- Hands/feet: Krishna's open hand over the blouse shows five fingers. The gopika's two enclosing hands show five digits each where visible; contact hides some thumb edges naturally. Feet are outside this upper-body composition.
- Clothing and cast: the hand rests over a fully clothed blouse, as the plan requires; no exposed chest or sexualized framing. Krishna's ordinary bare torso and restrained ornaments comply.
- Text/signature artifacts: none seen, including in the river and corners.
- Scene and reference fidelity: mapped `002.jpg` is a close Krishna–gopika scene; candidate shows the planned tender hand-over-clothed-chest gesture (`d068.json` lines 97–125; source map lines 23–25).
- Character/deity contract: gopika patch at (1100,280) measured R−B **120**, visibly warm brown; Krishna patch at (520,435) measured B−R **98**. His forehead mark is a small U-shaped namam with a central accent, not an unrelated stroke; low band and feather are correct.
- **Verdict: pass.**

### Stanza 3 — v003

- Candidate: `artifacts/d068/s003/landscape/candidate-v003.png`; SHA-256 `2cf31c9e61231c32c1364f48961c38cc1697edb0faa38d95c1db4deec403e743`; inspected to completion at **2026-12-03T07:43:51Z**. Native size 1672×941.
- Anatomy: Krishna's one arm lies over the gopika's shoulders and neck; the hanging hand remains attached. Both bodies are distinct, with no fusion, duplication, or malformed face.
- Faces: both expressions are legible and natural; the gopika is joyful.
- Hands/feet: the hanging hand shows four fingers and its thumb is occluded by the arm/torso contact; no extra digit is visible. The gopika's two contact hands show four fingers each with thumbs partly occluded. Feet are outside the crop.
- Clothing and cast: adult gopika in a modest sari and blouse; Krishna's dhoti, shawl, and restrained ornaments comply.
- Text/signature artifacts: none seen in foliage, water, ground, or corners.
- Scene and reference fidelity: mapped `003.jpg` shows Krishna's arm around a gopika; the candidate follows the planned shoulder/neck contact while keeping both bodies separate (`d068.json` lines 152–180; source map lines 34–36).
- Character/deity contract: gopika patch at (970,300) measured R−B **139**; it still visibly reads warm brown. Krishna patch at (650,420) measured B−R **85**. His forehead mark is small and U-shaped; identity and palette comply.
- **Verdict: pass.**

### Stanza 4 — v003

- Candidate: `artifacts/d068/s004/landscape/candidate-v003.png`; SHA-256 `8592fee1bcab650e8310b7ee56f81a99e032dfbfb417f4c56dd993b4aa16f1ed`; inspected to completion at **2026-12-03T07:43:58Z**. Native size 1671×941.
- Anatomy: Krishna and the gopika are separate, seated figures. The offered leaf and supporting hands connect naturally; no malformed face or limb.
- Faces: calm and intact; the close gaze does not distort either face.
- Hands/feet: the leaf-holding/supporting hands and Krishna's resting hand show five digits where visible; feet are outside the composition. No extra or fused digits seen.
- Clothing and cast: the gopika wears a modest blouse and sari, avoiding the more revealing source-photo dress. Krishna's bare torso is traditional dress; simple band, feather, and painted ochre ornaments are allowed.
- Text/signature artifacts: none seen.
- Scene and reference fidelity: mapped `004.jpg` depicts an intimate betel exchange with a more ornate crown and bare midriff; the candidate shows the planned betel leaf exchange in modest dress and a simpler Krishna identity (`d068.json` lines 207–235; source map lines 45–47).
- Character/deity contract: gopika patch at (1065,260) measured R−B **136**, and reads brown rather than orange; Krishna patch at (640,430) measured B−R **114**. Forehead namam is a small U; headwear is the required low band and one feather.
- **Verdict: pass.**

### Stanza 5 — v003

- Candidate: `artifacts/d068/s005/landscape/candidate-v003.png`; SHA-256 `1ea0bc513bf12fe93e0639be9b5357b2e32c37bc90ba87f39de270b1e65e548e`; inspected to completion at **2026-12-03T07:44:06Z**. Native size 1671×941.
- Anatomy: two distinct figures with connected arms and hands; no extra or missing limb, malformed face, or duplicated person.
- Faces: the gopika's tearful, upset expression is clear. A red forehead dot with a separate dark fleck below it is visible on her face, approximately x=1135–1145, y=280–308. The plan and character contract do not disclose either mark; at this close focal scale the marks are visible to a full-image viewer.
- Hands/feet: Krishna's two open palms and the gopika's raised open hand each show five digits. Her other hand is held against her chest with overlapping fingers; no anomalous digit is visible. Feet are outside the frame.
- Clothing and cast: one adult gopika in a modest sari and blouse; no eroticized framing. Krishna's simple attire and ornaments comply.
- Text/signature artifacts: none seen in image, ground, foliage, water, or corners.
- Scene and reference fidelity: mapped `005.jpg` shows a flute-playing Krishna with a gopika; the candidate follows the plan and canonical tearful-question scene rather than repeating the flute action (`d068.json` lines 262–290; source map lines 56–58; content stanza at `d068.json` line 84).
- Character/deity contract: gopika skin patch at (1185,330) measured R−B **113**, visibly warm brown. Krishna patch at (440,450) measured B−R **83**. Krishna's small U-shaped namam is allowed. The undisclosed gopika forehead marks are the defect.
- **Verdict: needs-fix.** Remove the red dot and dark forehead fleck from the gopika.

### Stanza 6 — v004

- Candidate: `artifacts/d068/s006/landscape/candidate-v004.png`; SHA-256 `f21d2cdfbbc0ae582e5a2afb9d44883b3638e2a9e467e2f7835d7b4a244390b1`; inspected to completion at **2026-12-03T07:44:14Z**. Native size 1672×941.
- Anatomy: Krishna sits cross-legged on the cloth seat, with three gopikas holding its edges. Limbs and fabric contacts remain distinct; no fused or duplicated person or malformed face.
- Faces: all four faces are clear and individually readable.
- Hands/feet: Krishna's two resting hands show five fingers each and both visible feet show five toes each. The gopikas' hands gripping the drape are closed contacts, with no visible extra digit. No gopika feet are exposed.
- Clothing and cast: modest village saris with restrained jewelry; Krishna wears the planned dhoti and shawl. Ordinary bare male torso; no sexualized framing.
- Text/signature artifacts: none seen, including at the river and corners.
- Scene and reference fidelity: mapped `006.jpg` shows a seated Krishna surrounded by gopikas at a riverbank; candidate makes their saffron cloth into his seat, matching the planned scene (`d068.json` lines 317–345; source map lines 67–69).
- Character/deity contract: three skin-only gopika patches at (500,200), (405,365), and (1260,285) measured R−B **136.5**, **141**, and **138**. They remain visibly brown under the task-level 140–145 allowance. Krishna patch at (800,370) measured B−R **108**. His forehead mark is a small U-shaped namam; band and feather comply.
- **Verdict: pass.**

### Stanza 7 — v003

- Candidate: `artifacts/d068/s007/landscape/candidate-v003.png`; SHA-256 `3115ce7a4995aef4ef29a12ad990d2cb7250e608d8d14d9bc9fcf881c6e42990`; inspected to completion at **2026-12-03T07:44:21Z**. Native size 1671×941.
- Anatomy: Krishna and three gopikas sit in a clear conversational group. No duplicate, fused, malformed, or detached figure part.
- Faces: distinct, readable, and directed toward the exchange.
- Hands/feet: the gopika's speaking palm and Krishna's visible hands show five digits each; the visible Krishna foot shows five toes. Other folded hands and the second foot are naturally obscured by pose and cloth. No digit defect seen.
- Clothing and cast: adult women in modest village saris; Krishna's ordinary bare torso and restrained attire are compliant.
- Text/signature artifacts: none seen.
- Scene and reference fidelity: mapped `007.jpg` shows tearful gopikas; the candidate includes Krishna in the discussion and shows a speaking gesture, consistent with the stanza's question and the plan (`d068.json` lines 372–400; source map lines 78–80).
- Character/deity contract: gopika patch at (820,250) measured R−B **128**, visibly warm brown. Krishna patch at (280,370) measured B−R **118**. Krishna's forehead is bare; no crown, extra limb, or duplicate Krishna.
- **Verdict: pass.**

### Stanza 8 — v003

- Candidate: `artifacts/d068/s008/landscape/candidate-v003.png`; SHA-256 `09e2fbdf2147f140e4e2b903d6c5b13de15261fecad37fc5901f0a4c4df18277`; inspected to completion at **2026-12-03T07:44:28Z**. Native size 1671×941.
- Anatomy: one Krishna and six distinct listening gopikas. The left-edge peripheral figure runs naturally off the frame; no face or key extremity is cut off. No accidental duplication, fusion, or malformed body.
- Faces: readable and varied; the tearful listener's cheek streak reads as a tear, not a stray forehead mark.
- Hands/feet: Krishna's two open hands show five digits each and both visible feet show five toes. Larger gopika gestures show five digits where open; some prayer/contact fingers overlap naturally. Tiny group digits are not individually resolvable at native scale and show no visible error.
- Clothing and cast: modest saris and village jewelry; Krishna's dhoti, shawl, low band, and feather comply.
- Text/signature artifacts: none seen in foliage, ground, water, or corners.
- Scene and reference fidelity: the disclosed naming/caption deviation is present: `010.jpg` was initially indexed/described as stanza 10, while the read-back caption maps it to stanza 8 and is truncated after an ellipsis. The final plan and map direct `010.jpg` to stanza 8; the candidate depicts Krishna reassuring listeners, as required (`d068.json` lines 427–455; source map lines 89–99; `photo-captions.txt` lines 1–6). The candidate follows the corrected mapping.
- Character/deity contract: gopika patch at (850,250) measured R−B **130**, visibly warm brown. Krishna patch at (500,360) measured B−R **125**. Krishna's forehead is bare; no unapproved mark or regalia.
- **Verdict: pass.**

### Stanza 9 — v004

- Candidate: `artifacts/d068/s009/landscape/candidate-v004.png`; SHA-256 `b631244e22761dd2786cfac938385dd6393ee6cf2c90008656b8671c8a63202d`; inspected to completion at **2026-12-03T07:44:35Z**. Native size 1672×941.
- Anatomy: one Krishna with three seated gopikas; bodies, hands, and feet remain separate. No malformed or duplicated person.
- Faces: facial features are intact. The two sampled gopika face patches visibly read orange/copper rather than warm brown.
- Hands/feet: Krishna's open hand shows five fingers; both feet show five toes each. The gopikas' visible grounded feet show five toes; their hands rest or clasp naturally. No anatomy issue found.
- Clothing and cast: modest saris and ordinary Krishna dress; no sexualized framing or exposed skin beyond ordinary male attire.
- Text/signature artifacts: none seen, including at water, ground, and corners.
- Scene and reference fidelity: mapped `009.jpg` shows a large moonlit dancing group, while the stanza 9 plan explicitly says “no dance yet.” The candidate shows Krishna addressing three listeners beside the moonlit Yamuna and correctly follows stanza 9 rather than importing the reference's dance (`d068.json` lines 482–510; source map lines 101–103; canonical content stanza at line 153).
- Character/deity contract: gopika skin-only patches at (240,325) and (1090,305) measured R−B **149** and **164.5**; both exceed the task ceiling and visibly read orange/copper. Krishna patch at (650,450) measured B−R **57.5**, still indigo-blue. His forehead namam is small and U-shaped; no other mark or regalia issue. The orange/copper skin is a full-image-visible contract defect.
- **Verdict: needs-fix.** Correct the gopika skin so it reads warm brown and the skin-only R−B median is within the stated limit.

### Stanza 10 — v004

- Candidate: `artifacts/d068/s010/landscape/candidate-v004.png`; SHA-256 `2fe460efd2430710491b3135cf14b8fca03f55696b5a89c78838409c89b9a637`; inspected to completion at **2026-12-03T07:44:42Z**. Native size 1672×941.
- Anatomy: one physical Krishna and six distinct gopikas dance in a readable ring. Linked arms connect at hands; no duplicated Krishna, fused body, malformed face, or missing limb is visible.
- Faces: figures are recognizable and distinct. Their small scale limits resolution of fine facial detail but no visible malformed feature appears.
- Hands/feet: the linked hands are not open palms; their small fingers are below reliable count at native scale, with no visible wrong connection. Krishna's grounded foot shows five toes; digits on the lifted foot and peripheral dancers are too small to resolve at native scale, an observation only. No visible anatomy error.
- Clothing and cast: modest village dance dress, without eroticized posing. Krishna's simple band and single feather comply; no palace-like crown.
- Text/signature artifacts: no text, signature, or watermark appears on the ground, water, or corners.
- Scene and reference fidelity: `010-2.jpg` is the actual second #10 photo and shows the Rasa dance; the older `010.jpg` is the corrected stanza 8 reference. The source photo includes multiple Krishna forms, while the plan requires one physical youthful Krishna; this candidate shows one and follows that scene contract (`d068.json` lines 537–565; source map lines 112–123).
- Character/deity contract: skin-only gopika patches at (475,180), (1170,150), and (985,455) measured R−B **160**, **154**, and **160.5**. They visibly read orange/copper and all exceed the task ceiling. Krishna patch at (820,150) measured B−R **105**; his small U-shaped namam, youthful face, blue skin, dhoti, shawl, low band, and single feather comply. The orange/copper gopika skin is a full-image-visible defect.
- **Verdict: needs-fix.** Recolor the gopikas to visibly warm brown and bring skin-only R−B medians within the stated limit.

## Summary and recommendation

| Stanza | Version | Verdict | Main finding |
| --- | --- | --- | --- |
| 1 | v004 | pass | Correctly omits the reference photo's flute action. |
| 2 | v004 | pass | Modest, clear hand-over-clothed-chest scene. |
| 3 | v003 | pass | Connected arm-around-shoulders gesture, no visible defect. |
| 4 | v003 | pass | Modest betel-leaf exchange; ordinary anatomy. |
| 5 | v003 | needs-fix | Undisclosed red forehead dot and dark fleck on focal gopika. |
| 6 | v004 | pass | Group and cloth-seat scene match; measured skin reads brown. |
| 7 | v003 | pass | Conversation scene and faces are clear. |
| 8 | v003 | pass | Corrected `010.jpg` → stanza 8 mapping is applied. |
| 9 | v004 | needs-fix | Gopika skin patches R−B 149 and 164.5; orange/copper. |
| 10 | v004 | needs-fix | Gopika skin patches R−B 154–160.5; orange/copper. |

Recommend a new candidate version for stanza 5 with the undisclosed forehead marks removed, and new candidate versions for stanzas 9 and 10 with compliant warm-brown skin. These are independent exact-checksum review findings only: no artwork is approved, no `art/approved/d068.json` entry was changed, and the pending captain art approval remains the standing state. The review raised no unresolved captain choice; captain-call inventory is empty.
