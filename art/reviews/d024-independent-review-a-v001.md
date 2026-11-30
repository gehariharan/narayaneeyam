# D024 independent landscape review

**Scope:** First independent exact-checksum review of the ten selected unapproved landscape candidates. I inspected each full image at native resolution, plus focused crops of faces, torsos, hands, feet, Brahmā’s heads and arms, and the elephant. I also inspected the stanza-mapped numbered JPEG references in `intake/D024/` (including the additional photos for stanzas 4, 5, 7, and 8). Generated review crops are scratch files under the reviewer worktree’s `.review-scratch/d024-review-a/`; candidates, references, contracts, and approval manifests were not modified.

The verdicts below bind only to each candidate SHA-256 and the exact final plan and contract hashes listed here. These are independent image-specific observations, not producer observations or artwork approval. All artwork remains unapproved.

## Verification and evidence

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d024-review-a/expected.sha256'`. Every listed candidate, the reference map, photo captions, and frozen contract file returned `OK`; there were no mismatches. The candidates are all 16:9 landscape images at approximately 1671–1672 × 941 px (`identify` output). I also ran `sha256sum` directly on the frozen contracts and source-map files; actual values are below.

For skin readings, I used `magick <candidate> -crop 15x15+<x-7>+<y-7> +repage -depth 8 rgb:-` and computed the per-channel median over the 225 RGB pixels; the listed R−B is median red minus median blue. Coordinates refer to the candidate’s native pixel grid and name the center of a skin-only patch, away from outlines and clothing. “Reads brown/orange” is my visual assessment at native and enlarged crop size; the captain amendment permits values up to about 140 only while the complexion still reads warm brown. See `series-amendment-v001.json:8-13` and the bound per-stanza scene contracts.

The overall rendering follows the matte mural treatment, dark contours, and mineral palette (`series.json:4-6,34-51`). I found no readable text, caption, signature, logo, or watermark in any candidate, including corners, ground, foliage, or water. Human clothing is traditional and modest; bare male upper torsos are ordinary traditional dress. There is no high-key, pastel, glossy, or photorealistic style drift.

### Exact bytes reviewed

| File | SHA-256 |
|---|---|
| Final plan `art/plans/d024.json` | `ed29834a86aa394756629920c3ab2bea251166c046d05dda7e7dc07ff4c1e3c1` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/asuras/character.json` | `00c00f503c33706c54306461c404e467e54ffcc40266f89190e0376a7d4afded` |
| `art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/d024-hiranyakashipu/character-v001.json` | `794b880ccdec89969ac97382321346c072fedca7b9c189ae0e0d4be12f479883` |
| `art/bible/characters/d024-kayadhu/character-v001.json` | `4fa774ec7b558f131886d75de2566df8946c39781c4a45cdd56773f58dd16d58` |
| `art/bible/characters/d024-prahlada-child/character-v001.json` | `e9ab34e280758cc80b55d29e6875a63ef7e1ac10d246dca88013214d40c40fda` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d024/reference-map.json` | `fc6bd2523c874eb4c30abcc2fe1a5ff1a90376ca9fb94b76dd695342eed6448f` |
| `intake/D024/photo-captions.txt` | `3c94126bf54c425ddb2b2892d732d3320fa012dc8a009b4d9678ffc835e6548c` |

### Candidate identity and verdict index

| Dasakam stanza | Candidate | Verified SHA-256 | Verdict |
|---|---|---|---|
| 1 | `s001/landscape/candidate-v004.png` | `7aa39778ba7d01050a0b699f3dfd89e5e50eb534b35f91600334b493e8a3b957` | needs-fix |
| 2 | `s002/landscape/candidate-v005.png` | `1bedeb9ef616155f3897a2ae1e3e69d08f37176181ab634fd83d6980a108082d` | needs-fix |
| 3 | `s003/landscape/candidate-v004.png` | `18c183a382ef42dc1ff60e1bba1486321fdf2afb350515d1146f70b31937756d` | pass |
| 4 | `s004/landscape/candidate-v004.png` | `0c2f9edcaf754dd78902e23f590010b440722de5e02f115a2579a456a9fc18c3` | needs-fix |
| 5 | `s005/landscape/candidate-v003.png` | `c1b6fc0f737438da995f47d39a6119c74245bcbc530e5dbaad7473fde6805db9` | pass |
| 6 | `s006/landscape/candidate-v002.png` | `f5a6801ad9cbe3b163edfce8a78c4c21f5170544587a987d7a0ccb1606498849` | pass |
| 7 | `s007/landscape/candidate-v002.png` | `72e918b9b6da5a5bf3601ff9a87679cb95d5d09709cae0be16c096e93ae68c34` | pass |
| 8 | `s008/landscape/candidate-v002.png` | `22511b7d9cc271530679bd3b34644f22aefc0962468b78c29cf868739f0194f3` | needs-fix |
| 9 | `s009/landscape/candidate-v004.png` | `9f73fe06fea470e6edd5bf9f4ad7c7013643dfd59cdbc666abf8f3102f25aaa8` | needs-fix |
| 10 | `s010/landscape/candidate-v002.png` | `4023f1d514e21c63470143e2b479edb04a542afd9cb134b8247a9d6eef75092b` | pass |

## Image-specific findings

### Stanza 1 — candidate v004

**Reviewed:** 2026-11-30T11:23:06Z  
**Anatomy:** Hiraṇyakaśipu has one face, two attached arms, and no malformed or fused limbs. His visible relaxed hand at approximately x=125–240, y=650–745 has five visible digits; the other hand is a closed fist. Feet are outside the frame, with no visible malformed extremity.  
**Faces:** Main face and both background faces are distinct and well formed.  
**Hands/feet:** No extra or missing visible digits.  
**Clothing and cast:** Modest court dress. The image has three distinct witnesses (one behind the rail at upper center, one upper right, and the large lower-right foreground figure), while the plan calls for one or two secondary witnesses.  
**Text/signature artifacts:** None found.  
**Scene/reference fidelity:** The mapped #1 photo is a portrait of Hiraṇyakaśipu and does not depict the vow, as the plan records (`d024.json:102-120`; caption `photo-captions.txt:1-6`). Candidate Hiraṇyakaśipu is seated on the throne at x≈45–745, y≈65–940, rather than standing, and the lowered, contemplative pose does not communicate the planned solemn vow. The missing stand-and-vow action and the extra third witness are visible plan deviations.  
**Character/deity contract:** Skin reads warm brown: Hiraṇyakaśipu arm patch centered (220,450) median RGB (161,79,35), R−B 126; cheek patch centered (500,300) RGB (164,79,35), R−B 129. The teacher’s arm patch is R−B 125. No deity appears.  
**Verdict: needs-fix.** Recompose Hiraṇyakaśipu standing and visibly making the vow, with one or two secondary witnesses.

### Stanza 2 — candidate v005

**Reviewed:** 2026-11-30T11:23:16Z  
**Anatomy:** Hiraṇyakaśipu is a connected two-armed adult in a kneeling prayer pose. Brahmā’s four arms and four hands are distinct and attached; the small inset figures’ digits are too small to resolve at native size, with no visible wrong anatomy.  
**Faces:** Brahmā’s head cluster at x≈385–695, y≈20–300 shows **five distinct faces** (two left profiles, the central face, and two right profiles), not the four total in `characters/brahma/character.json:30-42`. This is a clear contract error, not an intentional extra head. Other faces are formed and distinct.  
**Hands/feet:** Hiraṇyakaśipu’s joined hands overlap in prayer, so individual digits cannot all be resolved; the visible side foot has toe grooves without a visible defect. Brahmā’s hands hold four separate attributes.  
**Clothing and cast:** Traditional clothing. The secondary sky-court inset includes Indra and devas as planned.  
**Text/signature artifacts:** None found.  
**Scene/reference fidelity:** The mapped #2 devotional reference and caption cover austerity, boon, and Indra’s displaced rule; the candidate includes all three scene cues (`d024.json:162-176`; `photo-captions.txt:8-13`).  
**Character/deity contract:** Hiraṇyakaśipu’s skin reads orange/copper. A skin-only torso patch centered at (1240,520) has median RGB (218,123,31), R−B 187, above the bound amendment’s ~140 ceiling; the head mismatch independently requires repair. Brahmā’s rose-ochre skin is consistent with his own contract.  
**Verdict: needs-fix.** Correct Brahmā to four heads total and bring Hiraṇyakaśipu’s skin back to visibly warm brown within the bound tolerance.

### Stanza 3 — candidate v004

**Reviewed:** 2026-11-30T11:23:29Z  
**Anatomy:** Hiraṇyakaśipu has one face and two attached arms; no malformed, fused, or duplicated figure.  
**Faces:** His open-mouthed roar is well formed. The tiny deep-indigo Lord is one inset form within the heart, not a second external person.  
**Hands/feet:** Both open hands have five visible digits each. Both visible feet show five toes each.  
**Clothing and cast:** Modest traditional court clothing; no extra person.  
**Text/signature artifacts:** None found.  
**Scene/reference fidelity:** The mapped #3 photo is a story-context reference; the plan controls the scene. The candidate shows the roar/search moment and the single Lord within the heart without the later return (`d024.json:220-240`; `photo-captions.txt:15-20`).  
**Character/deity contract:** Hiraṇyakaśipu skin patches: cheek centered (855,145), median RGB (115,57,29), R−B 86; abdomen centered (850,550), RGB (145,48,28), R−B 117. The visible complexion reads natural warm brown. The tiny Lord reads deep indigo, and no extra head or arm is present.  
**Verdict: pass.** The deity is deliberately miniature; its digits are not resolvable at image scale and no visible feature is wrong.

### Stanza 4 — candidate v004

**Reviewed:** 2026-11-30T11:23:41Z  
**Anatomy:** Kayādhu and Nārada have connected adult forms and two arms each; no duplicate or fused figure. Kayādhu’s foot at the bottom-left frame edge (x≈0–155, y≈865–940) is visibly clipped.  
**Faces:** Faces are formed. A clear white U-shaped forehead mark is visible on Nārada at approximately x=1145–1190, y=140–210; his contract does not disclose a forehead mark (`characters/narada/character.json:1-25`).  
**Hands/feet:** Nārada’s raised open hand shows five digits; his other hand holds the veena, with digits naturally curled around it. Kayādhu’s resting hands show five digits apiece. The clipped foot is a frame-cut key extremity.  
**Clothing and cast:** Kayādhu is modestly and respectfully clothed; pregnancy is suggested by the covered abdomen.  
**Text/signature artifacts:** None found.  
**Scene/reference fidelity:** The disclosed #4 reference deviation is present: `004.jpg` has a #4 label without descriptive prose, while `004-2.jpg` supplies the womb-teaching context (`d024.json:62-67`; captions `photo-captions.txt:22-32`). The candidate does show Kayādhu and Nārada, but the planned subtle unborn-child silhouette is absent from the covered womb at x≈260–570, y≈410–690.  
**Character/deity contract:** Kayādhu skin-only cheek patch centered (405,240) has median RGB (203,103,34), R−B 169; her forearm patch centered (300,500) is RGB (225,122,21), R−B 204. Nārada cheek and forearm patches are R−B 169 and 170. Both read orange/copper, above the bound warm-brown tolerance.  
**Verdict: needs-fix.** Correct the undisclosed mark, missing unborn-child silhouette, orange/copper skin, and Kayādhu’s clipped foot.

### Stanza 5 — candidate v003

**Reviewed:** 2026-11-30T11:23:51Z  
**Anatomy:** Hiraṇyakaśipu, Prahlāda, and both instructors have connected limbs and distinct bodies; no malformed face or duplicate.  
**Faces:** All four human faces are distinct and formed. No undisclosed forehead mark.  
**Hands/feet:** Prahlāda’s joined hands overlap naturally; both visible feet show five toes each. Hiraṇyakaśipu’s visible resting hand shows five digits, and his visible feet show five toes. Instructors’ open explanatory hands show five digits.  
**Clothing and cast:** Prahlāda sits between two distinct instructors; Hiraṇyakaśipu watches from the edge with a displeased expression. Clothing is traditional and modest.  
**Text/signature artifacts:** None found.  
**Scene/reference fidelity:** Candidate matches the #5 source context and the required scene: two instructors, devotional gesture, and Hiraṇyakaśipu watching (`d024.json:341-360`; `photo-captions.txt:34-45`).  
**Character/deity contract:** Hiraṇyakaśipu upper-arm patch centered (90,350) median RGB (139,65,26), R−B 113; Prahlāda cheek patch centered (1065,455) RGB (148,72,30), R−B 118, chest patch R−B 119. All read warm brown.  
**Verdict: pass.**

### Stanza 6 — candidate v002

**Reviewed:** 2026-11-30T11:24:02Z  
**Anatomy:** Prahlāda, Hiraṇyakaśipu, and both teachers are separate, connected figures with no malformed or fused limbs.  
**Faces:** Prahlāda is serene; the king is visibly angry; both teachers are distinct.  
**Hands/feet:** Prahlāda’s open answering hand and Hiraṇyakaśipu’s open hand each show five digits; the king’s other hand is a fist. The child’s visible foot and both king feet show five toes each.  
**Clothing and cast:** Traditional modest clothing; two teachers stand behind the exchange. No visible weapon or injury.  
**Text/signature artifacts:** None found.  
**Scene/reference fidelity:** The image reads as a single teaching-hall exchange: Hiraṇyakaśipu questions the boy while the teachers react from behind (`d024.json:402-420`; `photo-captions.txt:47-59`).  
**Character/deity contract:** Prahlāda upper-arm patch centered (170,530) median RGB (174,92,42), R−B 132, visibly warm brown. Hiraṇyakaśipu’s exposed skin reads warm brown; the selected torso coordinate was partly over his ochre ornament and is not used as a skin measurement. No forehead marks or adult ornaments appear on Prahlāda.  
**Verdict: pass.**

### Stanza 7 — candidate v002

**Reviewed:** 2026-11-30T11:24:14Z  
**Anatomy:** Prahlāda is unharmed with one face, two arms, and two legs. The elephant’s trunk, tusks, and four legs are connected and proportionate; the serpent has one head and a continuous coiled body. No duplicated creature or person.  
**Faces:** Prahlāda is peaceful; attackers remain distinct.  
**Hands/feet:** Prahlāda’s hands are joined in prayer; his visible foot has five toe outlines. Attackers’ hands are gripping tridents; their small digits are not resolved, and no wrong digit is visible.  
**Clothing and cast:** Modest traditional dress. No exposed skin beyond ordinary male upper torsos.  
**Text/signature artifacts:** None found.  
**Scene/reference fidelity:** The candidate uses a non-graphic tableau with tridents stopping short, a nearby elephant, a separate coiled serpent, and a distant cliff; it follows the plan’s safety and devotion emphasis while references `007.jpg` and `007-2.jpg`–`007-4.jpg` provide the mapped ordeal contexts (`d024.json:459-482`; reference map `reference-map.json:77-131`).  
**Character/deity contract:** Prahlāda cheek patch centered (750,515) median RGB (174,101,48), R−B 126; upper-arm patch centered (650,580), RGB (184,106,48), R−B 136. Both read warm brown.  
**Verdict: pass.**

### Stanza 8 — candidate v002

**Reviewed:** 2026-11-30T11:24:27Z  
**Anatomy:** Prahlāda and the four listening children are distinct, connected figures. Loose ropes lie beside the teacher; their small tassel-like ends are rope details, not extra hands. No fused or duplicated person.  
**Faces:** Faces are formed. Undisclosed white U-shaped forehead marks are visible on Prahlāda (around x=1030–1075, y=255–305) and the red-clothed child behind-left (around x=515–548, y=245–285). The contract does not disclose marks (`d024-prahlada-child/character-v001.json:5-9`).  
**Hands/feet:** Prahlāda’s open teaching hand shows five digits; his resting hand is natural. His folded feet are partly occluded; visible toes do not show an error. Other children are small seated figures; their digits are too small to resolve at native size.  
**Clothing and cast:** Simple modest clothing; no adult instructor is present. Bare male upper torsos are ordinary traditional dress.  
**Text/signature artifacts:** None found.  
**Scene/reference fidelity:** The teacher’s residence, Prahlāda teaching a small group, and loosened ropes beside him match the planned scene; refs `008.jpg` and `008-2.jpg` are context (`d024.json:521-545`; `photo-captions.txt:79-90`).  
**Character/deity contract:** Prahlāda cheek patch centered (1060,320) median RGB (183,102,55), R−B 128; forearm patch centered (840,415), RGB (185,103,56), R−B 129. Skin reads warm brown. The forehead marks are the defect.  
**Verdict: needs-fix.** Remove the two undisclosed forehead marks.

### Stanza 9 — candidate v004

**Reviewed:** 2026-11-30T11:24:39Z  
**Anatomy:** Hiraṇyakaśipu, Prahlāda, and the three listening children are separate, connected figures; no malformed face, duplicate person, or fused limb.  
**Faces:** Faces are well formed, with no undisclosed forehead mark.  
**Hands/feet:** Hiraṇyakaśipu’s pointing hand has five digits; his resting hand has five. Prahlāda’s two answering hands show five digits each. Both main figures’ visible feet show five toes apiece. Children’s small feet and hands are visible without a wrong digit.  
**Clothing and cast:** Traditional clothing; no inappropriate exposure.  
**Text/signature artifacts:** None found.  
**Scene/reference fidelity:** The source photo shows children in devotional praise rather than this confrontation; the plan correctly treats it as context. The candidate shows the confrontation, a few distinct children, and a quiet circular cosmos motif, with no separate deity (`d024.json:582-603`; `photo-captions.txt:92-97`).  
**Character/deity contract:** Hiraṇyakaśipu cheek patch centered (385,320) median RGB (195,109,55), R−B 140, still reads warm brown. Prahlāda cheek patch centered (1030,345) RGB (203,114,53), R−B 150; at native and enlarged size his skin reads orange/copper and exceeds the captain’s approximately 140 ceiling.  
**Verdict: needs-fix.** Redraw Prahlāda’s skin so it reads warm brown and measures within the bound tolerance.

### Stanza 10 — candidate v002

**Reviewed:** 2026-11-30T11:24:50Z  
**Anatomy:** Hiraṇyakaśipu has two attached arms; his sword hand is a closed grip around the hilt, and his other hand is a fist. Prahlāda’s limbs are connected; neither figure is duplicated.  
**Faces:** Both faces are formed. No extra forehead mark.  
**Hands/feet:** Prahlāda’s joined prayer hands show no malformed digits. The visible feet of both main figures each show five toes. The sword grip is closed and anatomically connected.  
**Clothing and cast:** Traditional modest dress. No injury.  
**Text/signature artifacts:** None found.  
**Scene/reference fidelity:** The mapped #10 photo/caption teases the later emergence, but that disclosed mismatch is intentionally resolved by following the verse and final plan. Candidate stops at the first pillar fracture, with Prahlāda watching and no emerging figure or aftermath (`d024.json:640-658`; `photo-captions.txt:99-106`; `reference-map.json:177-184`).  
**Character/deity contract:** Hiraṇyakaśipu torso skin-only patch centered (1200,410) median RGB (165,87,39), R−B 126; Prahlāda upper-arm patch centered (175,480) RGB (168,90,38), R−B 130. Both read warm brown. Hiraṇyakaśipu’s crown and painted ochre ornaments do not violate his contract.  
**Verdict: pass.**

## Recommendation and captain-call inventory

Five candidates pass (stanzas 3, 5, 6, 7, and 10). Five need repair (stanzas 1, 2, 4, 8, and 9), for the specific image-local findings above. Do not promote any candidate to approved art on the basis of this independent review; repairs require new versions and any approval remains explicit.

I find no unresolved captain decision raised by this review. The pending art approval remains the standing state and is not a decision from this review; captain-call inventory for this report is empty.
