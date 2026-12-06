# D083 landscape candidate review

## Scope and method

This is an independent, read-only visual review of four candidate files. Each was opened at native size (1,672×941 pixels for s001, s002 and s004; 1,671×941 for s003), then inspected in enlarged crops of faces, hands, feet, bodies, groups and image edges. All scratch crops were written under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch/d083-review-a/`; no source image, candidate, project file or approval manifest was changed.

I ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d083-review-a/expected.sha256'`. All four candidate lines returned `OK`; the exact candidate checksums and the frozen contract checksums are listed below. Skin medians were computed from skin-only RGB pixel crops using ImageMagick raw RGB output and Python medians; regions are specified in each finding. Plan and reference mappings were read from the frozen plan, chapter source and reference map. Plan line citations below refer to the frozen final plan; image coordinates are native pixels from the upper-left origin.

## Contract file checksums

Every listed contract file matched its expected SHA-256. These are the actual hashes of the bytes read.

| Contract file | SHA-256 |
|---|---|
| `art/plans/d083.json` (final frozen plan) | `2fabaf65ba16a46a2c56594bc617e73e677ecfa312b76bf37366ff046890b004` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/balarama-dwaraka-adult/character-v001.json` | `bb1fab29c4bb31b38bd906b9775eed5522cf734f30c47d20e2782625ff99c25a` |
| `art/bible/characters/d083-krtya/character-v001.json` | `6e9e7c499ba0c36c95a0b754e1b5a47e0c199cbcaf3ad99694c46bd5a8c06f8d` |
| `art/bible/characters/d083-royal-groups/character-v001.json` | `ddb8869d57d25cb0ae657780dbed9642d6db8f186f3bdb233606fafa7d388300` |
| `art/bible/characters/dvividha/character-v001.json` | `b258b32becc25a8012d42f17a5f163d11a8a787a89e3709c8f901d1ef0acfe0d` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/paundraka/character-v001.json` | `c63a412b68a09bf7e93bb368a1a8bb5a9ced42c1ffe01a87cd4ee54cfc2a9a96` |
| `art/bible/characters/sudakshina/character-v001.json` | `472a79ab3dc01a88f8eef075fca73207605008ef9758a1763f17b34ac759f504` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

Supporting source hashes: `content/sources/d083/reference-map.json` = `7e7cbc67db841335b186afabd78edc5f3bb34b2825e3408220425ba80737348f`; the captions file at its mapped location `intake/D083/photo-captions.txt` = `65325a6e0d99ced62ec68018fe8eb4f9c53d680584472b39037e1b7b8373555e`. The specifically requested `content/sources/d083/photo-captions.txt` does not exist in the source checkout. The reference map itself names `intake/D083/photo-captions.txt` as the caption source, and that file was read. The mapped reference photos `001.jpg` through `004.jpg` match the SHA-256 values recorded for them in the reference map.

## Image findings

### Stanza 1 — landscape v004

- **Candidate:** `artifacts/d083/s001/landscape/candidate-v004.png`
- **SHA-256:** `fe3e43aa610a5967b704190dd13f9155a3d0b8a88df721c15fa71cdee421b99a`
- **Finished inspecting:** `2026-12-06T01:56:24Z` (from `date -u` immediately after this image's review)
- **Anatomy:** Balarama has one head, attached arms and legs, and coherent proportions. His two plough-gripping hands show five digits each; both visible feet show five toes. The visible open Gopika hand shows five digits. No fused or duplicated figures are apparent.
- **Faces:** Balarama and the three foreground Gopikas have distinct, coherent faces. The distant court figures are small, but no visible face duplication or malformed feature is apparent.
- **Hands/feet:** Main-figure digits are legible and count correctly as noted above. Tiny distant figures are too small for reliable digit resolution; at that scale I see no visible defect.
- **Clothing and cast:** Modest village saris and traditional dhoti/shoulder cloth. Balarama's bare upper torso is ordinary traditional dress. His painted ochre ornaments are restrained. Gopikas are distinct and the court messenger is separate from them.
- **Text/signature artifacts:** The messenger carries a blank rolled scroll; no readable writing, signature or watermark is visible. I checked the river, ground, foliage and corners; no text-like artifact is apparent.
- **Scene and reference fidelity:** The foreground shows Balarama drawing the curved Yamuna with the plough and Gopikas on the bank. The distant architectural inset shows a messenger departing a separate court toward Krishna's city. Reference `intake/D083/001.jpg` depicts Balarama, Gopikas and Yamuna but omits the messenger; that mismatch is explicitly disclosed in the plan at `art/plans/d083.json:55-105` and is present. This image adds the planned secondary messenger scene and does not imply Pauṇḍraka is at Gokula.
- **Character/deity contract:** Skin-only patch on Balarama's torso at `(680,310)`, size `24×24`, median RGB `(209,122,44)`, median red-minus-blue **165**. It visibly reads orange/copper and exceeds the plan's brown range. This is a genuine skin-color defect (`art/plans/d083.json:75-81`; Balarama contract `character-v001.json:15-21`).
- **Verdict: needs-fix.** The orange/copper Balarama skin is visible across the torso and limbs and fails the warm-brown contract.

### Stanza 2 — landscape v004

- **Candidate:** `artifacts/d083/s002/landscape/candidate-v004.png`
- **SHA-256:** `bd7aa0d2149197e4ae28d7f29962ea50a0f24b82e544c533ba6792a9ed2133a9`
- **Finished inspecting:** `2026-12-06T01:56:31Z` (from `date -u` immediately after this image's review)
- **Anatomy:** Krishna is a single adult figure with attached arms and legs. The messenger is separate and proportional; no fused or duplicated people are visible. Krishna's relaxed visible hands and the messenger's extended open hand are coherent; the messenger's open hand has one thumb and four fingers. The visible feet of both main figures show five toes each.
- **Faces:** Krishna is composed; the messenger and laughing courtiers have distinct expressions and visible facial features. No malformed or duplicated faces are visible.
- **Hands/feet:** Digit checks on Krishna's visible hands and feet show five fingers/toes; messenger's open hand and both feet show five. Group members' smaller fingers are not all resolvable at native size, with no visible error at that scale.
- **Clothing and cast:** Adult Krishna's traditional yellow dhoti and upper cloth, low circlet and feather are consistent with the Dwaraka adult contract. The messenger and small court wear modest matte dress. The visible jewelry is painted ochre, not reflective.
- **Text/signature artifacts:** The messenger's scroll is blank. I found no readable text, signature or watermark in the court, flooring, garden or corners.
- **Scene and reference fidelity:** The messenger presents the claim before Krishna while courtiers laugh and Krishna remains calm, matching the scene plan. Reference `intake/D083/002.jpg` is a small court image that broadly matches the challenge; this candidate preserves the event and uses the reference only for context (`art/plans/d083.json:106-151`).
- **Character/deity contract:** Krishna is deep matte indigo. Skin-only patch `(245,350)`, `24×24`, median RGB `(66,99,174)`, gives blue-minus-red **108**, above the adult contract minimum of 40. The messenger upper-arm patch `(1390,320)`, `24×24`, median RGB `(253,206,142)`, gives red-minus-blue **111** and reads warm brown. However, an orange diagonal forehead streak is visible on Krishna at native pixels approximately `x=337–347, y=153–169`. The adult Krishna contract explicitly requires a bare, unmarked forehead (`art/bible/characters/krishna-dwaraka-adult/character-v001.json:15-27`); this mark is not disclosed by the plan (`art/plans/d083.json:123-132`).
- **Verdict: needs-fix.** The visible forehead streak violates the bare-forehead contract.

### Stanza 3 — landscape v005

- **Candidate:** `artifacts/d083/s003/landscape/candidate-v005.png`
- **SHA-256:** `dc5c2ef689af4c654311b9261606bab1de5daef59950c463e742519fe978dc99`
- **Finished inspecting:** `2026-12-06T01:56:34Z` (from `date -u` immediately after this image's review)
- **Anatomy:** Krishna and Pauṇḍraka each have one head, two attached arms and legs. Krishna's open presenting hand and Pauṇḍraka's raised hand at the false discus each show one thumb plus four fingers. Main visible feet show five toes each. The Yadava group is distinct; no extra or fused limbs or duplicate bodies are apparent.
- **Faces:** Krishna is distinct from Pauṇḍraka. Pauṇḍraka has an ordinary moustached human face and is not rendered as a second Krishna. The foreground faces are coherent; small rear soldiers are too small for detailed facial judgment and show no visible defect at that scale.
- **Hands/feet:** Main open hands and visible feet were enlarged; digits are countable and correct. Small soldiers' digits are not resolvable at native size, with no visible error.
- **Clothing and cast:** Krishna wears matte Dwaraka dress and modest painted ochre jewelry. Pauṇḍraka's yellow garment, makara earrings, false emblems and chest burn mark fit the false-Vāsudeva scene; his dress is modest. The Yadava attendants remain a small, distinct group.
- **Text/signature artifacts:** No readable text, signature or watermark is visible; checked the ground, foliage, costume and corners.
- **Scene and reference fidelity:** Krishna approaches with a small Yadava group as Pauṇḍraka stands before his court in counterfeit emblems, as required by `art/plans/d083.json:154-200`. Reference `intake/D083/003.jpg` shows the imitation scene, but its Krishna-like face and color are explicitly nonbinding. The candidate keeps the two figures distinct and Pauṇḍraka brown rather than blue.
- **Character/deity contract:** Krishna skin-only patch `(545,300)`, `24×24`, median RGB `(72,95,140)`, gives blue-minus-red **68**, satisfying the adult Krishna minimum. Pauṇḍraka torso patch `(1200,360)`, `24×24`, median RGB `(222,121,43)`, gives red-minus-blue **179** and visibly reads orange/copper; the contract requires visibly brown skin and targets red-minus-blue 110–130 (`art/bible/characters/paundraka/character-v001.json:11-17`; plan `art/plans/d083.json:172-180`). In addition, an orange diagonal forehead streak is visible on Krishna at approximately `x=648–660, y=140–157`, contrary to the bare-forehead contract (`krishna-dwaraka-adult/character-v001.json:18-27`). The star-shaped chest mark on Pauṇḍraka is the planned healed burn, not an extra mark.
- **Verdict: needs-fix.** Pauṇḍraka's orange/copper skin and Krishna's visible forehead streak are both contract defects.

### Stanza 4 — landscape v004

- **Candidate:** `artifacts/d083/s004/landscape/candidate-v004.png`
- **SHA-256:** `c731e29a04cc2ecedb31b9965e90f7002cbc33eadf705359f7ad7df675034c85`
- **Finished inspecting:** `2026-12-06T01:56:38Z` (from `date -u` immediately after this image's review)
- **Anatomy:** Krishna and Pauṇḍraka have coherent single faces and attached arms and legs. Krishna's two open hands and Pauṇḍraka's open throwing hand each show one thumb plus four fingers. Their visible feet show five toes each. Retreating soldiers are small, distinct figures; no visible fused or duplicated body is apparent.
- **Faces:** Krishna is recognizable and Pauṇḍraka is a distinct moustached mortal king. No malformed or duplicated main face is visible.
- **Hands/feet:** Main hands and feet were enlarged and their digits count as five each. The fleeing figures are too small for digit counts at native size; no visible defect at that scale.
- **Clothing and cast:** Traditional matte dhoti and shoulder cloth; Pauṇḍraka's exposed upper torso is ordinary traditional male dress. His ochre crown and jewelry fit his false-king role. Army clothing is modest and muted.
- **Text/signature artifacts:** No readable text, signature or watermark is visible. I checked the open ground, city, foliage and corners.
- **Scene and reference fidelity:** The two separated warriors, distinct iron disc and bright-edged chakra, Kāśī marker and retreating army make the battle legible and bloodless. Reference `intake/D083/004.jpg` depicts a more violent chariot scene; the candidate follows the disclosed bloodless adaptation (`art/plans/d083.json:203-257`). However, the required plan action says Krishna's chakra reaches Pauṇḍraka's shield or crown (`art/plans/d083.json:215-220`). In this image the bright chakra remains isolated in midair around native pixels `x=630–805, y=235–315`, far to the left of Pauṇḍraka's crown/shield area; the dark iron disc is also still in flight. No contact with the shield or crown is shown, so this required action is missing.
- **Character/deity contract:** Krishna skin-only patch `(245,410)`, `24×24`, median RGB `(53.5,69.5,112)`, gives blue-minus-red **58.5**, meeting the adult contract. Pauṇḍraka arm patch `(1320,330)`, `24×24`, median RGB `(195,111,47)`, gives red-minus-blue **148**, above the captain limit of about 145, and the skin visibly reads orange/copper rather than natural warm brown. An unallowed pale streak crosses Krishna's forehead at approximately `x=340–348, y=220–235`; the adult contract requires it bare (`krishna-dwaraka-adult/character-v001.json:18-27`).
- **Verdict: needs-fix.** Pauṇḍraka's orange/copper skin, Krishna's forehead streak and the absent chakra-to-shield/crown action each independently require correction.

## Recommendation and approval state

Do not advance any of these four exact candidate files as visually cleared. Each is **needs-fix**, bound only to the checksum listed above. The review does not confer artwork approval and does not update `art/approved/`; all artwork remains unapproved. The standing pending captain art approval is not a new question raised by this review. Independent captain-call inventory for this review: **empty**.
