# Independent visual review: Narayaneeyam dasakam 81

## Scope and method

I independently reviewed the three requested landscape candidates at native resolution, then inspected enlarged crops of their faces, limbs, hands and feet, crowded cast, creature anatomy, ground and image edges. Crops and enlargements were written only to `.review-scratch/` in this worktree. I checked the candidates against the byte-frozen final plan and character contracts, the mapped numbered intake photos, the chapter content, and the reference map/captions. I did not read or rely on earlier review reports or producer notes. No project file, candidate, master, or approval manifest was changed.

The command `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d081-review-b/expected.sha256'` returned `OK` for all three selected candidates. A programmatic SHA-256 comparison against the expected values in the brief returned `OK` for all 23 frozen contract files below. `magick identify` reported dimensions of 1672×941 (s005), 1670×941 (s006), and 1670×941 (s007). Skin measurements below are medians of R−B over the stated skin-only pixel boxes in the original candidate files, read as 8-bit RGB; I also judged their visible color at full-image scale.

### Frozen contract SHA-256 values

All paths below are under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d081-production/review-contract-b/`.

| Contract file | SHA-256 |
|---|---|
| `art/plans/d081.json` | `5945aa259f79ce6d3b910bf6cdf064d48337eb33595f6a03b74e3577dcb7d267` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/arjuna-d081/character.json` | `c94aeb0b7f15ac2fbfefe7e45a9afe936fbc3c6629d9d34bca9484dec0a2037c` |
| `art/bible/characters/balarama-d081/character.json` | `418a9dc3ce43ce19eec4e8d4b0242a2a44d1874bd9591d2fe8701d0c89d87ad9` |
| `art/bible/characters/bhagadatta-d081/character.json` | `7cd169f26aec410ae49db1b6f065a4720c3346c2678c34daa3c161c2489e7d9a` |
| `art/bible/characters/bhudevi/character.json` | `8fba662e0bf6f7257c4b09e3efd6d75a78fa242728f66fa5e39a73562dad04bf` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/elephant-d081/character.json` | `0a5c7c05796880606c7c1c11e180801277e9b5dca29a1678dbb95aa7eaeee9a5` |
| `art/bible/characters/freed-women-d081/character.json` | `fa262ce33c3bb7f75c7c4faab6ef1e4ef8f9dca201f2d0b5b37b0516ea1221ca` |
| `art/bible/characters/garuda/character.json` | `574f6ce4c4488129b475bf6967dd8e0219e16bb213a27212f4fd35d446755035` |
| `art/bible/characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| `art/bible/characters/kalindi-d081/character.json` | `ba6ae75e0ea9a5c844c8d70a9ca588f210cdcddb2782d2ee7c02c070e2b696d8` |
| `art/bible/characters/krishna-dwaraka/character.json` | `000d85d0f0bfacb4efd61619ed70b7b8e0727740ca6230475ef7ccaee9f1f6cd` |
| `art/bible/characters/lakshmana-d081/character.json` | `a8257342db603545a98f8351ad3c69cdf0ba48b8ff9827a8e1f7bbca10c58f1c` |
| `art/bible/characters/mitravinda-d081/character.json` | `7b246e309f492e7cbe9a7392eb61c11743d4a4a32bb812aceccc86e14e57ca19` |
| `art/bible/characters/mura-d081/character.json` | `b4a3647748b585625b5a3b3c2f204c1fa28748d3a4b3d9c96e318a45e355f85d` |
| `art/bible/characters/nagnajiti-d081/character.json` | `cda8631ca776b277ab47d472eeb8f35bdf8c09768234e216a6c900a1d77bf2a4` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/narakasura-d081/character.json` | `03cccb5da78d25788fe116f05ea911d8a472ef55aa723b11e2f0decf19f0eedf` |
| `art/bible/characters/palace-children-d081/character.json` | `74af571dc4d7201e38415b2568c8a15631bf7e186c76e7045234dc50ad23a786` |
| `art/bible/characters/satyabhama-d081/character.json` | `d43db597543ee8d8b27761db448b060d4c9add8310f472e3b181a46fc4f9f60b` |
| `art/bible/characters/subhadra-d081/character.json` | `09d278341c941c6bf828029115a67f08f69f7a4646d66e0330a1bf9f72b3566c` |

### Source-map file hashes

| File | SHA-256 |
|---|---|
| `content/sources/d081/reference-map.json` | `9c143054673b349967808d20bb8e516b435085e65547aef2a90a0bb8ce0f5ab4` |
| `content/sources/d081/photo-captions.txt` | `e5e2d505fdf6ec332e80db2278e3428c62b358330ba2532ed40b2d35f84c2a7f` |

## Candidate findings

### Dasakam 81, stanza 5 — landscape v003

- **Candidate:** `artifacts/d081/s005/landscape/candidate-v003.png`
- **Verified SHA-256:** `f79851c263541e4cf5ca366f1abf274514a649b767bcd58bc1846a8a468a4c5b`
- **Inspection finished:** `2026-12-05T16:04:43Z`
- **Anatomy:** Krishna's two arms connect naturally through the bow pose; the audience figures are distinct rather than duplicated. His visible feet each show five toes. Indra's visible stepping foot shows five toes. No malformed, fused, or missing main-figure limbs; small audience digits are too small to resolve at native size and are not defects.
- **Faces:** Krishna, Lakṣmaṇā, Indra, and the witnesses have legible, distinct faces. No facial mark or expression artifact is visible.
- **Hands/feet:** Krishna's bow grip and drawing hand are coherent; Lakṣmaṇā's joined hands form a readable namaste, though individual digits are too small to resolve. Indra's open gesture shows five digits. The counted toes are as noted above.
- **Clothing and cast:** Lakṣmaṇā is modestly dressed; Krishna and Indra wear traditional clothing. The small witness group is distinct. The bright ochre ornaments remain painted rather than reflective.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark appears, including in the pool, ground, or corners.
- **Scene/reference fidelity:** Plan entry `art/plans/d081.json:260-310` and content stanza `content/daskams/d081.json:84-98` call for the fish-target svayaṃvara plus Indra's secondary arrival. The mapped primary reference is `intake/D081/005.jpg` (`reference-map.json:67-74`; caption block `photo-captions.txt`, “005.jpg” / `#5`). The fish above its reflection, Krishna aiming, Lakṣmaṇā and witnesses, and Indra at the edge are all present. No disclosed reference mismatch applies to stanza 5.
- **Character/deity contract:** Krishna reads deep indigo-blue, with two arms and no visible extra forehead mark. Skin-only samples read warm brown: Lakṣmaṇā cheek box `(315,260,10,10)`, median R−B **118**; witness cheek `(190,220,10,10)`, **128**; Indra arm `(1510,455,20,20)`, **129**. The measured colors also look brown at native size, not orange/copper.
- **Verdict: PASS.**

### Dasakam 81, stanza 6 — landscape v003

- **Candidate:** `artifacts/d081/s006/landscape/candidate-v003.png`
- **Verified SHA-256:** `0496b715c6a78dd87d1ae318e8dd2f67a566e48d02eef8760f8ee3e080186e8b`
- **Inspection finished:** `2026-12-05T16:04:52Z`
- **Anatomy:** Krishna has the contract's two attached arms; Satyabhāmā sits supported at his lap. Their bodies remain separate and attached. Garuḍa has a coherent bird body and two attached wings. No visible malformed, fused, duplicated, or missing main-figure limb.
- **Faces:** Krishna and Satyabhāmā have distinct, legible faces. No stray facial stroke or malformed face is visible.
- **Hands/feet:** The visible resting hands each show five digits. Krishna's visible foot and Satyabhāmā's visible foot each show five toe forms in the enlarged crop. No visible digit error.
- **Clothing and cast:** Satyabhāmā wears a modest sari; the pair's ochre ornaments are matte painted. There are no duplicate riders or extra arms.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible on Garuḍa, fortress, ground, or corners.
- **Scene/reference fidelity:** Plan entry `art/plans/d081.json:311-361` and content stanza `content/daskams/d081.json:101-115` call for Krishna riding Garuḍa with Satyabhāmā at his lap toward the breaking fortress. The mapped photo is `intake/D081/006.jpg` (`reference-map.json:78-85`; caption block `photo-captions.txt`, “006.jpg” / `#6`). The photo's added four arms, halos, gloss, and watermark-like marks are the plan's disclosed deviations; they are present in the reference and absent from this candidate. Candidate flight, riders, Garuḍa, and fortress breach align with the plan.
- **Character/deity contract:** Krishna reads indigo-blue, with two arms and no visible non-contract forehead mark; Garuḍa's eagle head and paired wings are coherent. Satyabhāmā's skin-only upper-arm box `(570,420,20,20)` has median R−B **133** and visibly reads warm brown, not orange/copper.
- **Verdict: PASS.**

### Dasakam 81, stanza 7 — landscape v003

- **Candidate:** `artifacts/d081/s007/landscape/candidate-v003.png`
- **Verified SHA-256:** `0464e610976a63a16ad475f6816a93bb5c837dbc3c62ff866c262ff88d97c3ca`
- **Inspection finished:** `2026-12-05T16:05:33Z`
- **Anatomy:** Krishna has two attached arms and two coherent feet; his visible open hand shows five digits, and each visible foot shows five toes. Mura has one torso, exactly two attached arms, five distinct heads, and coherent legs/feet; his extended open hand shows five digits. The elephant has one trunk, two ears, four visible tusks, and four attached legs. Narakāsura has one head and two arms; both visible open hands show five digits. No visible fused or duplicated person/creature or malformed limb. Small/partly occluded extremities remain observations only where their digits cannot resolve.
- **Faces:** Krishna and Narakāsura have distinct, coherent faces. Mura's five faces are separate and attached as the contract requires; none appears fused or malformed.
- **Hands/feet:** Counted open-hand digits and visible foot digits are stated above. No visible extra/missing digits or malformed feet. Mura and Narakāsura extremities remain attached to their bodies.
- **Clothing and cast:** Traditional battle clothing and armor cover the figures modestly. The cast separates Krishna, Mura, Narakāsura, and the elephant; the fallen Narakāsura is non-graphic.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark appears in foliage, ground, fortress, or corners.
- **Scene/reference fidelity:** Plan entry `art/plans/d081.json:362-414` and content stanza `content/daskams/d081.json:118-132` specify five-headed Mura, Narakāsura, and four-tusked elephants. The mapped photo is `intake/D081/007.jpg` (`reference-map.json:89-96`; caption block `photo-captions.txt`, “007.jpg” / `#7`). Its generic battle aftermath lacking Mura and four-tusked elephants is the plan's disclosed reference deviation; it is present in the photo, and this candidate supplies the canonical details. Krishna, forest/battle setting, four-tusked elephant, and defeated Narakāsura make the combined scene legible.
- **Character/deity contract:** Krishna reads indigo-blue with two arms and no visible non-contract forehead mark. Skin-only sample medians: Mura cheek box `(650,165,16,16)`, R−B **111**; Narakāsura arm `(1510,690,20,20)`, **109**. Both read warm brown at native size, not orange/copper. Mura's five heads and the elephant's four tusks match their scene-specific contracts.
- **Verdict: PASS.**

## Recommendation and approval state

All three exact-checksum candidates pass this independent review. No visual defect or unresolved captain choice was found. Keep every artwork item unapproved; this review is evidence only and does not confer art approval. I attest an empty captain-call inventory for this review. No artwork approval or candidate/master update was made.

## Evidence commands and file references

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d081-review-b/expected.sha256'` — three candidate entries returned `OK`.
- Programmatic SHA-256 comparison of the 23 frozen contracts against the brief's expected values — all returned `OK`; values are recorded above.
- `magick identify -format '%f %wx%h\n' <three candidate paths>` — dimensions recorded above.
- `magick` created enlarged scratch crops under this worktree's `.review-scratch/`; examples include `s005-detail-1.png`, `s006-detail-1.png`, `s007-mura-face.png`, `s007-elephant-detail.png`, and `s007-narakasura-lower-right.png`. These are scratch inspection aids only.
- Plan scene and version/checksum bindings: frozen `art/plans/d081.json:260-414`. Relevant character rules: frozen `art/bible/characters/krishna-dwaraka/character.json:11-20`, `mura-d081/character.json:11-20`, and `elephant-d081/character.json:11-21`; other named-character contracts listed and checksum-verified above.
- Chapter source scenes: `content/daskams/d081.json:84-132`. Reference photo mappings: `content/sources/d081/reference-map.json:67-96`; mapped captions: `content/sources/d081/photo-captions.txt`, blocks `005.jpg`, `006.jpg`, and `007.jpg`.
