# Independent visual review — Narayaneeyam dasakam 58

**Review result:** all ten selected landscape candidates pass the independent visual gate for their exact checksums below. This is visual review evidence only; no image is approved and no approval manifest was changed. No new captain call was raised. The pending art approval remains the standing state.

## Scope and method

I independently reviewed the ten selected candidates listed below at full native resolution, then opened focused face/body/hand/foot crops from each candidate. I also opened the mapped numbered intake photo for each stanza and checked scene fidelity against the frozen final plan, series bible, bound gopa and Krishna contracts, and the plan-bound series amendment. Focus crops and pixel samples were written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/1/narayaneeyam/.review-scratch/d058-review-c/`; the candidate and photo inputs were read only.

Candidate dimensions are 1672×941 except S007 v004 and S010 v003, which are 1670×941. The photos 001.jpg–010.jpg in the review worktree and the matching OneDrive `intake/D058/` set were byte-identical (`cmp -s` for each numbered pair). All six source-photo deviations disclosed by the plan (S005–S010) are present; each candidate was judged against its planned canonical scene on all other areas. S001 follows the plan's noted choice to show the cows wandering and omit the caption's Pralamba action. The reference map has ten mapped photos and no unmapped or missing stanza (`reference-map.json:12-124`).

The requested caption path `intake/D058/photo-captions.txt` does not exist in the review worktree. The dated intake caption `/intake/D058/photo-captions-2026-11-27.txt` and normalized source `/content/sources/d058/photo-captions.txt` are byte-identical; each has SHA-256 `ef05344d1cebcc39ca4dfa344000576257af106bf9ae72c64ff5149a5fd9131c`.

## Hashes of reviewed contracts and source mapping

All actual hashes below match the expected hashes in the task brief.

| File read | SHA-256 |
|---|---|
| Frozen final plan `data/d058-production/review-contract-c/art/plans/d058.json` | `f92fecbca169993df1f44132f90ce902ef25743ce7a6296d6cc2bda4994bcb64` |
| Frozen base series bible `.../art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen gopa character contract `.../art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| Frozen Krishna base character contract `.../art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Frozen bound Krishna v002 character contract `.../art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Frozen bound series amendment `.../art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| Review-worktree `content/sources/d058/reference-map.json` | `49754e97d189fef635f66b0e17896c1a77a94b541bf9d1f3c7bfadfb7d4643b8` |
| Dated intake caption `intake/D058/photo-captions-2026-11-27.txt` (same bytes as normalized source caption) | `ef05344d1cebcc39ca4dfa344000576257af106bf9ae72c64ff5149a5fd9131c` |

Relevant file references: frozen plan stanza entries start at lines 94, 151, 203, 260, 317, 374, 431, 488, 545 and 601; its source-photo audit and six deviations are at lines 45–88, with the amendment and Krishna binding at lines 657–658. The base series style/palette and no-text/signature rules are at `series.json:4-55`; gopa skin, clothing and no-duplication rules are at `gopas/character.json:15-27`; Krishna blue skin, anatomy, forehead/headwear and allowed optional U-shaped namam are at `character-v002.json:6-13,48-58`; human skin tolerance is at `series-amendment-v001.json:8-14`. Numbered photo mappings are in `reference-map.json:12-111`; captions are at `photo-captions-2026-11-27.txt:1-68`; the canonical stanza entries are `content/daskams/d058.json:16-169`.

## Review evidence and findings by candidate

Each timestamp is the UTC time of the final full-frame reinspection for that candidate. The checksum identifies the only image covered by that verdict.

### S001 — v003

- **Candidate:** `artifacts/d058/s001/landscape/candidate-v003.png`; SHA-256 `e0fc6fc80a1cba3cd2ea93d134203f998cda848b03009e966d1dd5e9111cc89d`; 1672×941.
- **Review time:** 2026-11-28T20:16:52Z.
- **Anatomy / faces:** Krishna has one youthful face and two attached arms and legs. Four gopas are distinct, with readable faces and connected running poses. The distant cattle are separately shaped; no fusion, malformed face or accidental duplicate is visible.
- **Hands / feet:** Krishna’s two visible hands each show five digits; both visible feet show five toes. The two prominent open gopa hands each show five digits. The peripheral runner’s leg continues naturally off the left frame edge; no key face or extremity is cut off.
- **Clothing / cast:** Muted traditional dhotis and shawls; the bare male torsos are ordinary traditional dress. Krishna wears yellow dhoti, red-orange shawl, a low band and one upright feather. Painted ochre ornaments are restrained. A skin-only gopa torso patch at `(990,350)..(1010,370)` has median RGB 162/102/56 and median per-pixel R−B **106**; it reads warm brown, not orange.
- **Text / signature artifacts:** No readable text, signature, logo or watermark in the grass, ground, corners or elsewhere.
- **Scene / reference fidelity:** The play group and cattle drifting deeper into wooded grass match the planned Aishika scene. Photo 001’s caption mentions Pralamba, but the plan explicitly follows the cow-wandering action; this candidate does so.
- **Character / deity contract:** Matte indigo-blue Krishna, single feather, plain forehead, ordinary proportions; gopa skin and clothing read within contract.
- **Verdict: pass.**

### S002 — v001

- **Candidate:** `artifacts/d058/s002/landscape/candidate-v001.png`; SHA-256 `02e7d70dfa63c8fb01234c03f894499f1a33295448c97ef0ed026a6a86aff0eb`; 1672×941.
- **Review time:** 2026-11-28T20:16:58Z.
- **Anatomy / faces:** Cattle remain distinct and naturally proportioned; visible head, body, leg and tail attachments are coherent. Resting poses overlap naturally without fused animals. The smallest hooves are too small to count reliably at their own pixel size and show no visible error.
- **Hands / feet:** No human figures, hands or feet are present. No animal limb defect is visible.
- **Clothing / cast:** The planned thirsty herd is the only cast; Krishna is absent as required.
- **Text / signature artifacts:** No readable text, signature, logo or watermark; the source photo’s watermark is not reproduced.
- **Scene / reference fidelity:** The still herd, dry ground and thin tree shade fit the planned heat and separation scene. The bright sunlit source photo is treated as scene context, not copied literally.
- **Character / deity contract:** No deity appears; the ordinary cattle remain within the plan.
- **Verdict: pass.**

### S003 — v004

- **Candidate:** `artifacts/d058/s003/landscape/candidate-v004.png`; SHA-256 `4697e59e1a410138ef23c286780e9f78beb5400a2f75e3fff0bfd674d8204af2`; 1672×941.
- **Review time:** 2026-11-28T20:17:05Z.
- **Anatomy / faces:** Krishna, three distinct gopas and the cattle have connected, proportionate anatomy. Faces are distinct and intact; no duplicates or fused bodies.
- **Hands / feet:** Krishna’s open hand and lowered hand each show five digits; both feet show five toes. The gopa’s open gesture hand shows five digits. Smaller closed or relaxed hands remain connected and show no visible defect.
- **Clothing / cast:** Simple cowherd wraps and Krishna’s prescribed yellow dhoti and red-orange shawl; no exposed skin beyond ordinary dress. Skin-only gopa torso patch `(270,320)..(290,340)` has median RGB 152/88/43 and median per-pixel R−B **108**; it reads warm brown, not orange.
- **Text / signature artifacts:** None visible, including in the grass, ground and corners.
- **Scene / reference fidelity:** The lost herd stands in tall Munja grass and small separated fire fronts have just appeared along the outer tree line. No bodies are burned and the fires do not touch the group, as planned.
- **Character / deity contract:** Krishna is matte indigo-blue with one low band/feather, plain forehead and two arms/two legs; gopa cast and pigments fit the contracts.
- **Verdict: pass.**

### S004 — v003

- **Candidate:** `artifacts/d058/s004/landscape/candidate-v003.png`; SHA-256 `d2f70af151ca7724aae7efe5d87b1dbf64e8776f3b31be2991128aa6f7f12a7a`; 1672×941.
- **Review time:** 2026-11-28T20:17:12Z.
- **Anatomy / faces:** Krishna, the surrounding gopas and cattle are separate, attached figures with intact faces. Krishna’s seated arms and legs connect naturally; no injuries or malformed bodies are depicted.
- **Hands / feet:** Krishna’s open hand shows five digits; his resting hand is attached with no extra or fused digits. The fully exposed foot shows five toes; the other foot is partly obscured by the dhoti and has no visible toe anomaly. The gopa’s raised open palm shows five digits.
- **Clothing / cast:** Simple wraps, ordinary bare male torsos and a small cattle group; nothing sexualized. Skin-only gopa cheek patch `(1190,360)..(1210,380)` has median RGB 177/100/47 and median per-pixel R−B **130**; it visibly reads warm brown rather than orange.
- **Text / signature artifacts:** None in the flames, river, ground or corners.
- **Scene / reference fidelity:** Gopas and cattle gather closely around calm Krishna; fire is visible across a wide safe gap beyond the riverbank. No one is touched or injured by it. This follows the plan’s safe-refuge scene.
- **Character / deity contract:** Krishna remains one-faced, two-armed and matte indigo-blue, with low band/feather and bare forehead; no unallowed mark or regalia.
- **Verdict: pass.**

### S005 — v004

- **Candidate:** `artifacts/d058/s005/landscape/candidate-v004.png`; SHA-256 `c8bc5940c82ca9a791ddda12b73bb2d3fcd6f65a40df77c876170f971abf2a1d`; 1672×941.
- **Review time:** 2026-11-28T20:17:19Z.
- **Anatomy / faces:** One Krishna and four separate gopas sit beneath the banyan. Their closed eyes are intentional, not malformed; no duplicated youth, fused bodies or distorted faces appear.
- **Hands / feet:** Krishna’s open address hand shows five digits and his visible resting hand is attached without extra digits. His exposed foot shows five toe tips. Gopa feet and resting hands show no visible defect.
- **Clothing / cast:** Traditional muted cowherd wraps; bare male torsos are ordinary dress. Skin-only gopa torso patch `(660,390)..(680,410)` has median RGB 171/101/49 and median per-pixel R−B **122**; it reads warm brown, not orange.
- **Text / signature artifacts:** None visible around the banyan, water, ground or corners.
- **Scene / reference fidelity:** The disclosed S005 photo deviation is present: source photo 005 contains two similar central youths, while the verse and plan require one Krishna. This candidate shows one Krishna with the returned group under the banyan, the earlier fire absent, and the gopas closing their eyes.
- **Character / deity contract:** Krishna has one face, two arms, one low band and feather, and a bare forehead; clothing and proportions fit.
- **Verdict: pass.**

### S006 — v003

- **Candidate:** `artifacts/d058/s006/landscape/candidate-v003.png`; SHA-256 `f9708b23fbe039569a763ffb2b43c7818dff1b4dc76b16e06af3ac07bae46d23`; 1672×941.
- **Review time:** 2026-11-28T20:17:26Z.
- **Anatomy / faces:** Krishna and three distinct gopas have intact faces and connected seated poses. The calf is a single naturally formed animal. No duplicate people or fused limbs are visible.
- **Hands / feet:** Krishna’s open gesture hand and resting hand each show five digits; his visible foot shows five toes. The gopa’s open praise gesture shows five digits; folded and resting hands are connected. Smaller toes remain legible enough to show no visible error.
- **Clothing / cast:** Muted cowherd cloth and ordinary bare male torsos; the calf is the only animal. Skin-only gopa torso patch `(450,300)..(470,320)` has median RGB 172/100/43 and median per-pixel R−B **128**; it reads warm brown, not orange.
- **Text / signature artifacts:** None in the blossoms, ground or corners.
- **Scene / reference fidelity:** The gopas praise Krishna among visible Pāṭala flowers. The disclosed source-photo deviation is present: photo 006 adds flute-playing and a deer; neither is copied into this planned summer sport scene.
- **Character / deity contract:** Krishna’s blue skin, one face, two arms/two legs, yellow dhoti, red-orange shawl, low band and single feather fit. His smile is restrained.
- **Verdict: pass.**

### S007 — v004

- **Candidate:** `artifacts/d058/s007/landscape/candidate-v004.png`; SHA-256 `0325a172739304c9260f18dfe7b1ab124f093e3d549eb097d8c926e4fa704150`; 1670×941.
- **Review time:** 2026-11-28T20:17:34Z.
- **Anatomy / faces:** Krishna alone rests beside the river; the youthful face, bent arms and seated legs are intact and connected. No additional figure or malformed feature appears.
- **Hands / feet:** One hand is tucked beside the head and partly occluded; the other rests on the raised knee with four separated visible fingers and no visible fused digit. The foreground foot shows five toes. The rear foot overlaps it and only two toe tips are exposed; the overlap explains the hidden digits and shows no malformed foot.
- **Clothing / cast:** Yellow dhoti and red-orange shawl remain in ordinary traditional dress. Ochre bead necklaces and armlets are painted ornaments and are less elaborate than the captain-liked D066 primary identity reference; the headwear is a low band with one feather, not a tiered crown. Forehead is bare.
- **Text / signature artifacts:** None in the river, cracked ground or corners.
- **Scene / reference fidelity:** The disclosed source-photo deviation is present: photo 007 shows Shiva and a liṅga, whereas this image depicts Krishna resting beside the Yamuna in summer with parched ground. No literal chakra, heat beam or glow has been added.
- **Character / deity contract:** Matte indigo-blue skin, one face, two arms and two legs; plain forehead, single feather and allowed painted ochre ornament. No warm-brown human sample applies because Krishna is the only person.
- **Verdict: pass.**

### S008 — v003

- **Candidate:** `artifacts/d058/s008/landscape/candidate-v003.png`; SHA-256 `62c528a4037f555995571e4da447403787bec3b412299d0d376519b7e57e2d1a`; 1672×941.
- **Review time:** 2026-11-28T20:17:41Z.
- **Anatomy / faces:** Krishna, three distinct gopas and the cattle are separately formed inside the cave; faces and body connections remain intact. No duplicate person or fused figure is visible.
- **Hands / feet:** Krishna’s open hand and resting hand each show five digits; his visible foot shows five toes. Gopa hands and visible feet are connected and show no discernible digit error.
- **Clothing / cast:** Muted cowherd clothing and ordinary bare male torsos. Skin-only gopa torso patch `(930,470)..(950,490)` has median RGB 169/94/40 and median per-pixel R−B **129**; it reads warm brown, not orange.
- **Text / signature artifacts:** None in the cave, rain, ground, water or corners.
- **Scene / reference fidelity:** The disclosed source-photo deviation is present: photo 008 shows Govardhana being lifted, but this candidate shows cave shelter with the gopas and cattle, rain outside and one natural yellow lightning shape, as required.
- **Character / deity contract:** Krishna’s deep matte blue skin, single low band/feather, plain forehead and ordinary two-arm/two-leg anatomy fit; no hill-lifting pose.
- **Verdict: pass.**

### S009 — v004

- **Candidate:** `artifacts/d058/s009/landscape/candidate-v004.png`; SHA-256 `79da4fcbd2e3e0c9abb91af774f832c1be6db1e19f4a295572bbe6511b4b7d90`; 1672×941.
- **Review time:** 2026-11-28T20:17:48Z.
- **Anatomy / faces:** Krishna is a single seated figure with intact face and attached arms and legs. The peacocks are separate, recognizable birds with ordinary body and leg arrangement; Govardhana remains landscape, not a second figure.
- **Hands / feet:** Both resting hands show five separated digits; both feet show five toes. No fused or extra digit is visible.
- **Clothing / cast:** Yellow dhoti and muted red-orange shawl. The small traditional U-shaped forehead mark is allowed by the bound v002 contract. The low beaded band and one feather do not form a tall tiered crown; ochre necklaces/armlets are painted rather than metallic and remain within the allowed reference-level ornament.
- **Text / signature artifacts:** No text-like sound marks, signature or watermark among the flowers, cave, ground or corners.
- **Scene / reference fidelity:** The disclosed source-photo deviation is present: photo 009 adds flute-playing and a deer and lacks the planned cave. The candidate shows Krishna in the cave with peacocks and blossoms falling to his feet, following the plan.
- **Character / deity contract:** Deep matte blue, one face, two arms and two legs, low band with single feather, and small U-shaped namam all fit. No warm-brown human sample applies because Krishna is the only person.
- **Verdict: pass.**

### S010 — v003

- **Candidate:** `artifacts/d058/s010/landscape/candidate-v003.png`; SHA-256 `bcfc865881e20d9f0a161315bf2bff0518f2f79d1f1e0047bc12872906c9c1b5`; 1670×941.
- **Review time:** 2026-11-28T20:17:55Z.
- **Anatomy / faces:** Krishna and the visible cows have coherent bodies and attachments; cow heads and legs remain naturally proportioned. The partially visible edge cow continues naturally off-frame and is peripheral. Krishna’s face and body are not cut off.
- **Hands / feet:** Krishna’s open hand and lowered hand each show five digits; both visible feet show five toes. No extra, missing or fused digit is visible.
- **Clothing / cast:** Traditional yellow dhoti and red-orange shawl; low band, single feather and restrained ochre-painted ornaments. Forehead is bare. No additional human figure is included.
- **Text / signature artifacts:** None in the stream, grass, ground, sky or corners.
- **Scene / reference fidelity:** The disclosed S010 deviation is present: the caption says spring while Sanskrit śarad means autumn. This candidate uses amber autumn leaves, fresh grazing grass and a clear stream, in line with the plan and canonical stanza; it does not depict the prayer’s speaker.
- **Character / deity contract:** Krishna’s deep matte blue skin and ordinary two-arm/two-leg youthful form fit; no unallowed forehead mark or regalia. No warm-brown human sample applies because Krishna is the only person.
- **Verdict: pass.**

## Commands and evidence

- `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d058-review-c/expected.sha256'` — every candidate, reference map and frozen contract line reported `OK`.
- `sha256sum <the six frozen contract paths> <reference-map.json> <dated photo captions>` — recorded values above; all contract values equal the expected hashes.
- `identify -format '%f %wx%h\n' <the ten candidates>` — dimensions listed above.
- `for n in 001 ... 010; do cmp -s <review-worktree intake photo> <OneDrive intake photo>; done` — no differences reported for any pair.
- `magick <candidate> -crop ... <absolute .review-scratch output>` followed by individual full-frame and focused-crop inspection — input candidates unchanged; detailed crops are in the scratch directory named above.
- Skin samples: `magick <candidate> -crop 20x20+X+Y -depth 8 RGB:<scratch-file>` and a Python standard-library byte/median calculation. Per-image sample window and median RGB and R−B appear above. All six human-skin samples fall between 106 and 130 R−B and visually read warm brown, not orange.
- `find '/home/gehariharan/firstmate-narayaneeyam-mate/state/d058-review-c.inbox' -maxdepth 1 -name '*.msg' 2>/dev/null | sort -V` — empty at start and natural checkpoint.

## Recommendation and captain-call inventory

All ten exact candidate versions pass this independent visual review and may proceed to the next human art-approval step. No artwork approval is inferred, and the pending captain art approval remains unchanged. The full report and review surface contain no unresolved choice for the captain; the empty inventory is zero.

The required empty-inventory attestation completed successfully: `FM_HOME='/home/gehariharan/firstmate-narayaneeyam-mate' bash '/home/gehariharan/firstmate-narayaneeyam-mate/bin/fm-captain-hold.sh' complete 'd058-review-c' --none` returned `complete: d058-review-c captain-call inventory reviewed`.
