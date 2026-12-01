# D025 independent landscape review

## Scope and method

I independently inspected the ten specifically selected landscape candidates at native resolution and in focused face, anatomy, hand/foot, and detail crops saved only under this worktree at `.review-scratch/d025-review-d/`. I compared each image with the final scene plan and its mapped numbered JPG reference photos, and checked anatomy, digit counts, clothing, cast, palette/skin, image edges, and text/signature artifacts. I did not read prior review reports or producer review notes. These are checksum-bound review findings only; no art is approved.

The supplied mechanical check was run unchanged:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d025-review-d/expected.sha256
```

Result: all 22 listed candidate, source-map, caption, and frozen-contract entries reported `OK`. The candidate native dimensions were measured with `identify -format '%f %wx%h\\n'`; all are approximately 16:9 (1672x941 except S006 1671x941 and S008 1670x942). Detail crops were made with ImageMagick `magick ... -crop ... +repage <absolute-worktree-scratch-path>` and inspected separately. Skin medians below were computed from skin-only RGB crop bytes using `magick -crop ... -depth 8 RGB:<scratch-file>` and Python `statistics.median(R-B)`; patch coordinates use the candidate’s native pixel grid and no source image was edited.

Reference mapping followed the final plan and `content/sources/d025/reference-map.json`; captions were checked in `intake/D025/photo-captions.txt`, and canonical stanza context was checked in `content/daskams/d025.json` (stanzas begin at lines 16, 33, 50, 67, 84, 101, 118, 135, 152, and 169). The local and OneDrive numbered JPG sets contain the same 14 names and each corresponding file has identical SHA-256 bytes. The plan’s explicit mismatch guidance is present and followed: S001’s primary photo depicts a manifested Narasimha although stanza 1 requires him unseen; S002’s extra photo is a generic multi-armed icon although stanza 2 requires one head and two arms. Other disclosed reference differences followed by these images include S004’s controlled eight-arm rendering, S005’s related but different combat placement, S006/S007’s more graphic photos, S008’s combat photo, and S010’s appended chant/additional Vishnu form. The final plan directs canonical stanza content to govern these cases.

The selected files are the exact versions named in the task. The frozen plan’s own `orientations.landscape.candidate_version` metadata is v002/v002/v003/v003/v002/v005/v002/v004/v002/v003 for S001–S010, so it does not name the task-selected later files for S003, S004, S006–S010. I reviewed the task-selected candidate bytes against the frozen plan’s scene contracts; this report does not silently revise that metadata.

Plan and source line references below use the frozen plan at `data/d025-production/review-contract-d/art/plans/d025.json` and the worktree source map/captions. Relevant plan entries begin at lines 47 (S001), 94 (S002), 141 (S003), 186 (S004), 233 (S005), 279 (S006), 326 (S007), 373 (S008), 423 (S009), and 470 (S010). Its consolidated reference mapping is line 26. Source caption headings are at `intake/D025/photo-captions.txt` lines 1, 10, 17, 24, 31, 38, 45, 52, 59, 66, 73, 80, 84, and 92. The source map records stanza/photo assignments in `content/sources/d025/reference-map.json` (`images[]`; its actual SHA-256 is recorded below).

## Contract and source hashes actually read

| File | Actual SHA-256 |
|---|---|
| Final frozen plan `art/plans/d025.json` | `3990440c027bec4bc261fe7dd504c7b4340bb1acded670dd62fe7c47a18f6651` |
| Series bible `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Brahma `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| Devas `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Indra `art/bible/characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| Shiva `art/bible/characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| D025 asura host `art/bible/characters/d025-asura-host/character-v001.json` | `34d79d6aeabcd05e87c3e94c0dcfed660e158425de4401053e7a847e49fd15bf` |
| Hiranyakashipu `art/bible/characters/hiranyakashipu/character-v001.json` | `2a0083141bef47681d7136e085f6d57dfa552d91b8c1a2d23d7f7637d4e6d7c1` |
| Narasimha `art/bible/characters/narasimha/character-v001.json` | `2cbaa391e2ef1bd352d940c0be7ef6301202cf01f719b9aea19ef5088e59d99a` |
| Prahlada child `art/bible/characters/prahlada-child/character-v001.json` | `014eee46cf162cdcd320c48a4f51a512025bce4a4277e745dca36fb5a69a9031` |
| `content/sources/d025/reference-map.json` | `a7fecda77bcc4cee920091abfb95dd57c2e2563051f90650bbf9dbb7d151b26b` |
| `intake/D025/photo-captions.txt` | `85b5f72d32709e1fa133a522eaab8de7165c27dcff1a5fa38a2a801073f8b899` |

Each frozen contract hash equals the expected hash in the task. The source map and caption hashes above are their actual hashes.

## Candidate findings

### S001 — landscape v002

- Candidate: `artifacts/d025/s001/landscape/candidate-v002.png`; SHA-256 `bfad0c8602a0f27508ae081ce38ab9ee92a18767727b130b2867daf68f37caf0`.
- Finished inspection: **2026-12-01 00:37:17 UTC**.
- Anatomy: Hiranyakashipu has one connected adult body with two arms and two legs; no extra, fused, detached, or duplicated figure is visible. His stance and pillar contact read clearly.
- Faces: King’s face is coherent and startled. Brahma is a tiny, distant three-face frontal depiction; the fourth head is not visible from the front as the Brahma contract directs. No visible malformed or duplicated face.
- Hands/feet: King’s raised open hand shows thumb plus four fingers (5); his pillar hand is closed. Left foot shows five toes; the far/profile foot’s digits are too small to resolve at native size and show no visible error. Brahma’s small digits are not resolvable at native size.
- Clothing and cast: Traditional maroon/ochre dress; ordinary bare male torso. King’s crown at about x210–315, y105–260 is conspicuously tall and tiered rather than the Hiranyakashipu contract’s modest crown. This is a visible ornament deviation.
- Text/signature artifacts: None visible in the corners, floor, or mural field.
- Scene and reference fidelity: Meets the stanza 1 plan: the king strikes the cracked pillar, sound rings and unsettles the distant Brahma, and Narasimha remains unseen. This correctly follows the plan’s disclosed mismatch for photo 001.jpg, whose primary image shows manifested Narasimha; photo 001-2.jpg is the generic confrontation reference only. Both are caption-mapped to stanza 1.
- Character/deity contract: King’s 24x24 skin patch at (500,300) has median R-B **130** and visibly reads warm brown. Brahma’s distant rose-ochre appearance is consistent with his separate contract. The crown exceeds the king’s modest-crown direction.
- **Verdict: needs-fix** — the tall tiered crown is a clear contract-visible defect at the king’s head (x210–315, y105–260).

### S002 — landscape v002

- Candidate: `artifacts/d025/s002/landscape/candidate-v002.png`; SHA-256 `0b24162e31532ff91422629da90819aaf59c84e2b55dbfa43fef0cf1175281aa`.
- Finished inspection: **2026-12-01 00:37:24 UTC**.
- Anatomy: Narasimha has one lion face, one torso, two attached arms and two legs. Hiranyakashipu has two attached arms and legs; no fused or duplicated bodies. Both figures are fully framed.
- Faces: Narasimha’s face is legible. A small ochre forehead fleck is visible on Hiranyakashipu beneath the crown, approximately x218–226, y296–304; the plan and king contract disclose no forehead mark. This is visible in the focused face crop and is an unapproved mark.
- Hands/feet: Narasimha’s raised open hand shows thumb plus four fingers (5); the other open hand also shows five. Hiranyakashipu’s two open hands each show five digits. Both figures’ visible feet show five toes each.
- Clothing and cast: Both wear traditional clothing. Narasimha’s high tiered crown at approximately x900–1050, y55–165 is conspicuous against the Narasimha sheet’s simple waist cloth and restrained ornaments; the king’s crown is also tall and tiered rather than modest.
- Text/signature artifacts: None visible.
- Scene and reference fidelity: The primary 002.jpg depicts emergence and is relevant. The extra 002-2.jpg is the disclosed generic multi-armed icon; the candidate correctly follows the plan’s single-head/two-arm emergence instead of copying it.
- Character/deity contract: Narasimha’s skin patch at (1040,420) has median R-B **121**; Hiranyakashipu’s at (210,380) has **125**. Both read warm brown. The forehead fleck and tall tiered headwear conflict with the bound character/scene contract.
- **Verdict: needs-fix** — the forehead fleck on Hiranyakashipu (x218–226, y296–304) is an undisclosed facial mark; the tall tiered crowns are also visibly outside the restrained character direction.

### S003 — landscape v005

- Candidate: `artifacts/d025/s003/landscape/candidate-v005.png`; SHA-256 `8d4a8b541947ddd59143dd2d84f11ae79f96dffc3687cb33405c1b2a76a3002c`.
- Finished inspection: **2026-12-01 00:31:42 UTC**.
- Anatomy: Close portrait shows one head and an upper torso; hands and feet are not in frame. No duplicated or fused anatomy.
- Faces: Single leonine face is coherent; two prominent fangs, long tongue, wide mouth, and alert eyes are legible. No malformed facial features.
- Hands/feet: None shown, so no digit counts apply.
- Clothing and cast: One shoulder drape and bare upper torso, ordinary traditional depiction. No additional cast.
- Text/signature artifacts: None visible, including corners and foliage.
- Scene and reference fidelity: Matches the stanza 3 face-and-mane subject in photo 003.jpg while keeping the plan’s single-face portrait and not copying the reference’s extra attributes.
- Character/deity contract: A 24x24 skin-only patch at (800,790) gives median R-B **177**. The face/upper body visibly reads copper-orange, above the 145 ceiling and unlike the required warm-brown Narasimha skin.
- **Verdict: needs-fix** — orange/copper skin across the face and upper torso is prominent in the full image; measured patch R-B 177.

### S004 — landscape v005

- Candidate: `artifacts/d025/s004/landscape/candidate-v005.png`; SHA-256 `2be0b1cef747d83740d2e372c495880aa8d49276c3ea1881803d445ffe739b7d`.
- Finished inspection: **2026-12-01 00:31:51 UTC**.
- Anatomy: One torso and face with exactly eight arms, four on each side; each arm attaches distinctly at the shoulder in the ordered fan. No fused arms or duplicate face.
- Faces: Single coherent leonine face with an open roar and paired large fangs.
- Hands/feet: All eight visible open hands show five digits each (thumb plus four fingers); the claw-like nails are the planned iconography. Lower body/feet are outside the planned waist-up composition.
- Clothing and cast: Simple maroon/ochre waist cloth and restrained bangles; no extra figures.
- Text/signature artifacts: None visible.
- Scene and reference fidelity: The eight-arm fan accurately follows the plan’s controlled evocation of the verse’s hundred arms. The two mapped photos show many-armed depictions; photo 004-2.jpg has a watermark, which is not copied.
- Character/deity contract: 24x24 skin-only patch at (820,620) has median R-B **119**, visibly warm brown. Eight attached arms and one face match the stanza 4 exception in Narasimha’s contract.
- **Verdict: pass**.

### S005 — landscape v002

- Candidate: `artifacts/d025/s005/landscape/candidate-v002.png`; SHA-256 `c45b0fe1517b421bd159bab089e6d5b057c323ba7eb068a0f30435dc40a64567`.
- Finished inspection: **2026-12-01 00:37:32 UTC**.
- Anatomy: Both adult bodies have connected limbs and natural action poses; no fused/duplicated person. The raised sword arm reaches the top edge, where the king’s sword-gripping hand is visibly cut off at approximately x975–1010, y0–35. A key extremity is clipped by the frame.
- Faces: Both faces are legible and coherent; Narasimha is leonine, the king is human.
- Hands/feet: The visible gripping hands are closed/occluded, so individual digits are not exposed for reliable count. All four visible feet show five toes each. The sword-gripping hand is the clipped extremity noted above.
- Clothing and cast: Traditional waist cloth and painted ochre ornaments. Narasimha’s crown at approximately x380–555, y35–170 and Hiranyakashipu’s crown at approximately x965–1095, y70–225 are tall, tiered regalia rather than the restrained Narasimha ornaments and modest king crown specified by their contracts.
- Text/signature artifacts: No text, signature, or watermark visible.
- Scene and reference fidelity: Shows the palace threshold, the two-armed catch, sword and shield, and nearby mace required by the plan. Photo 005.jpg shows a related combat with different weapon/arm placement; this candidate follows the stanza plan.
- Character/deity contract: Narasimha 24x24 skin patch at (500,420) has median R-B **128**; Hiranyakashipu patch at (1060,370) has **126**. Both read warm brown.
- **Verdict: needs-fix** — the sword-gripping hand is clipped by the top frame (x975–1010, y0–35), a visible key-extremity defect; both tall tiered crowns also exceed the restrained contract direction.

### S006 — landscape v007

- Candidate: `artifacts/d025/s006/landscape/candidate-v007.png`; SHA-256 `1892620648f43e363005a878d1be3fcee1498b97c0af106346a95bf6ca940ade`.
- Finished inspection: **2026-12-01 00:32:21 UTC**.
- Anatomy: Narasimha has two attached arms and two legs; Hiranyakashipu is held across the thighs with connected limbs. No fused or duplicate bodies. Feet remain inside frame.
- Faces: Both faces are coherent; Narasimha’s leonine face is fierce as planned.
- Hands/feet: Narasimha’s chest-claw hand and shoulder-gripping hand each visibly have five digits; the king’s extended open hand shows five. The four visible feet each show five toes.
- Clothing and cast: Both figures remain clothed in traditional garments; the small red mark is on the king’s chest cloth, consistent with the restrained symbolic plan. No other figures.
- Text/signature artifacts: None visible.
- Scene and reference fidelity: Correct threshold-at-twilight lap composition and restrained symbolic red mark. The mapped photo 006.jpg is more graphic; the candidate follows the plan’s disclosed restraint.
- Character/deity contract: Skin-only 24x24 patches give median R-B **177** for Narasimha at (790,345) and **191** for Hiranyakashipu at (1070,430). Both are visibly orange/copper and exceed the 145 ceiling.
- **Verdict: needs-fix** — both principal figures’ exposed skin reads orange/copper; measured patches are 177 and 191.

### S007 — landscape v003

- Candidate: `artifacts/d025/s007/landscape/candidate-v003.png`; SHA-256 `5cb4a7ced344f4456989090848f101979586cb6237ec6c56a499e02d149a7133`.
- Finished inspection: **2026-12-01 00:32:32 UTC**.
- Anatomy: Narasimha has a connected two-arm, two-leg body. Distant Asuras are distinct rather than cloned or fused. Small fallen/retreating figures are separated and non-graphic.
- Faces: Narasimha’s face is coherent. Distant warrior faces are small but show no visible malformed or repeated features.
- Hands/feet: Narasimha’s hands are closed fists; digits are not exposed. His frontal foot shows five toes; profile-foot digits are too small to resolve at native size and show no visible error. Tiny distant Asura digits are unresolvable and are only an observation.
- Clothing and cast: Narasimha’s restrained red pigment marks are on the cloth; the separated Asura host wears maroon/ochre. No exposed injury.
- Text/signature artifacts: None visible.
- Scene and reference fidelity: Rises after the duel over a turbulent sea and tilted hills; no eating or graphic gore. The mapped photo 007.jpg is a highly graphic many-armed battle scene; the candidate follows the plan’s explicit non-graphic aftermath instead.
- Character/deity contract: 24x24 patch at (550,330) has median R-B **144**. Skin reads natural warm brown at full size and remains within the captain’s stated 140–145 allowance. The two-arm mode and distant Asura host match their contracts.
- **Verdict: pass**.

### S008 — landscape v006

- Candidate: `artifacts/d025/s008/landscape/candidate-v006.png`; SHA-256 `f9c068e3ccb3fa79aa1a798c8055bb42e372e98441409071ab8bbb8552fa54ae`.
- Finished inspection: **2026-12-01 00:37:41 UTC**.
- Anatomy: Narasimha has one face, one torso, two attached arms and two legs. Named devas are separate figures; Brahma shows the three frontal faces allowed by his four-head contract. No fused or duplicated bodies are visible.
- Faces: Main face is legible and coherent. Small deva faces are miniature details; no visible malformed face. Shiva’s face and blue-grey skin are distinct.
- Hands/feet: Narasimha’s raised open hand shows five digits; lower hand is a closed fist. Both feet show five toes. Distant deva hands/feet are too small for digit resolution at native size, with no visible defect.
- Clothing and cast: Shiva, four-faced Brahma, Indra and two distinct deva witnesses stand apart at a distance and praise Narasimha. Shiva is muted blue-grey; Brahma’s cream/saffron robes and modest crowns follow his contract.
- Text/signature artifacts: None visible.
- Scene and reference fidelity: This is the planned assembly/praise scene. Photo 008.jpg depicts combat rather than distant praise; plan line 385 discloses this and directs the candidate to follow the canonical scene and cast.
- Character/deity contract: Narasimha 24x24 patch at (810,360) has median R-B **136**, warm brown. Indra’s 16x16 face patch at (1494,342) has **135**. A visible generic deva witness face patch at (1545,350) has **153**; this is over the 145 human-skin ceiling, and its ochre-orange cast is visible in the full group. The rest of the group appears distinct and in the contracted roles.
- **Verdict: needs-fix** — the visible generic deva witness at roughly x1545, y350 has orange-ochre skin above the stated ceiling (16x16 median R-B 153), despite the warm-brown deva contract.

### S009 — landscape v005

- Candidate: `artifacts/d025/s009/landscape/candidate-v005.png`; SHA-256 `4f5f81a53b9cc16ba0c8dd8e8e96a5f5a0ccc9223ed8eea2a17b1a6c793ad6fe`.
- Finished inspection: **2026-12-01 00:32:55 UTC**.
- Anatomy: Child Prahlada and Narasimha have connected, natural two-arm/two-leg bodies; no duplicate figure or fused limbs.
- Faces: Child’s face and Narasimha’s softened lion face are coherent. No undisclosed forehead mark is visible.
- Hands/feet: Narasimha’s hand on the child’s head and the hanging open hand each show five digits. The child’s hands are joined in prayer, not open. All four visible feet show five toes.
- Clothing and cast: Prahlada reads as a child with short dark hair, cream dhoti, no crown and minimal ornament. Narasimha wears a simple waist cloth and restrained ochre ornaments. Ordinary bare male torso is not a defect.
- Text/signature artifacts: None visible.
- Scene and reference fidelity: Prahlada bows and Narasimha gently blesses him, matching both the plan and photo 009.jpg’s story context. The candidate uses the canonical two-arm form rather than the reference’s many-armed throne icon.
- Character/deity contract: 24x24 skin-only patches give median R-B **101** for Narasimha at (1040,270) and **107** for Prahlada at (490,480). Both visibly read warm brown and are below the hard ceiling; no color defect.
- **Verdict: pass**.

### S010 — landscape v008

- Candidate: `artifacts/d025/s010/landscape/candidate-v008.png`; SHA-256 `349eca1027fee5b3d47dfe90e4d93cd101ceba8b5e74dac60899c8c03de779bc`.
- Finished inspection: **2026-12-01 00:37:49 UTC**.
- Anatomy: Narasimha is seated with one face, two connected arms and two legs. Child Prahlada is distinct and child-proportioned. Indra, Shiva and Brahma are distinct figures; Brahma shows three frontal faces and four attached arms, as contracted. No fused or duplicated bodies.
- Faces: Main and child faces are coherent; no undisclosed forehead mark is visible. Shiva is distinctly blue-grey.
- Hands/feet: Narasimha’s two relaxed open hands each show five digits; his two feet show five toes. Prahlada’s resting hands are small, with no visible digit defect; his two feet show five toes. Distant deva digits are too small to resolve and show no visible error.
- Clothing and cast: Prahlada is a young boy with short dark hair, cream dhoti, no crown and minimal ornament. Narasimha wears simple cloth and restrained ornaments. Healing-herb bowl is discreetly included; the three named distant devas are present. No extra Vishnu form or added chant text appears.
- Text/signature artifacts: None visible in the water, ground, corners, or scene.
- Scene and reference fidelity: Quiet closing invocation follows the plan and differs appropriately from the action of stanza 9. It does not copy the extra Vishnu form or appended chant disclosed for photo 010-2.jpg.
- Character/deity contract: 24x24 skin-only patches give median R-B **151** for Narasimha at (660,380) and **163** for Prahlada at (240,430); a 16x16 Indra face patch at (1145,305) gives **150**. These exposed humanlike skins read orange/copper and exceed the 145 ceiling. Shiva’s blue-grey and Brahma’s rose-ochre are distinct and consistent.
- **Verdict: needs-fix** — Narasimha, Prahlada and Indra all have visibly orange/copper skin; their measured medians are 151, 163 and 150.

## Recommendation and captain-call inventory

Request new versions for the seven needs-fix candidates (S001, S002, S003, S005, S006, S008, S010), addressing only the listed visible defects and preserving the current unapproved state. S004, S007 and S009 pass this independent visual review for their exact listed checksums. No candidate receives artwork approval from this report.

Captain-call inventory raised by this review: **empty**. The standing pending captain art approval is not a new decision raised by this review. All ten selected images remain unapproved.
