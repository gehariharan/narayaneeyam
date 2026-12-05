# Independent D081 landscape review

## Scope and method

I independently inspected the four selected landscape candidates at full native resolution (1672×941 for S001, S002 and S004; 1670×941 for S003), then inspected focused crops of faces, hands, feet, crowded groups, and the stanza 4 manifestations. I compared each image to its plan entry and mapped numbered reference photo(s). All crops and pixel samples were written under this worktree's `.review-scratch/`; candidate and reference inputs were read-only. No approval manifest or image was changed.

The candidate checksum gate was run exactly as supplied:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d081-review-a/expected.sha256
/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/artifacts/d081/s001/landscape/candidate-v004.png: OK
/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/artifacts/d081/s002/landscape/candidate-v004.png: OK
/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/artifacts/d081/s003/landscape/candidate-v003.png: OK
/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/artifacts/d081/s004/landscape/candidate-v004.png: OK
```

I ran `sha256sum` with absolute paths for the frozen plan, series bible, all 20 listed character contracts, `reference-map.json` and `photo-captions.txt`; the resulting values are listed below. All frozen contract hashes match the brief. `identify` confirmed the candidate pixel dimensions above. I measured skin-only crops with ImageMagick `-crop ... -depth 8 rgb:` and computed per-channel medians from those RGB pixels; R−B is the red-channel median minus the blue-channel median. The reported visual color read is from the full image and enlarged crop, not from the number alone.

The exact additional source-hash command was `sha256sum` applied to the absolute paths reconstructed from the tables below: contract paths are relative to `/home/gehariharan/firstmate-narayaneeyam-mate/data/d081-production/review-contract-a/`, and source paths are relative to `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/`. Candidate dimensions were read with `identify` on the four absolute candidate paths shown in the checksum output. Focused crops were made with `magick <absolute candidate path> -crop WxH+X+Y +repage -resize N% <absolute .review-scratch output path>`; skin sample crops used the same source coordinates with `-depth 8 rgb:<absolute .review-scratch raw path>`. The scratch directory was created at `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/11/narayaneeyam/.review-scratch`, outside `artifacts/` and `intake/`.

Source mapping was checked in `content/sources/d081/reference-map.json:12-64` and caption anchors in `content/sources/d081/photo-captions.txt:1-39`; canonical stanza text is in `content/daskams/d081.json:16-75`. The frozen plan defines each scene and candidate checksum at `art/plans/d081.json:55-258`. Relevant shared style rules are in frozen `art/bible/series.json:5-6`; the relevant character contracts specify appearance, skin and anatomy at their `character.json:11-19` lines. The stanza 3 map intentionally has two photos for distinct episodes: `003.jpg` for Kālindī and `003-2.jpg` for Mitravindā (`reference-map.json:34-52`, `plans/d081.json:158-207`). Both are present in the candidate's river-and-assembly composition as directed. No selected plan entry discloses a no-reference stanza.

The numbered JPEG references in local `intake/D081/` and the corresponding OneDrive directory were checksum-identical for all five inspected files (001, 002, 003, 003-2 and 004). The images themselves were inspected from the local intake directory. Reference hashes agree with `reference-map.json`.

## Frozen contract SHA-256 values

All values below are the actual hashes measured during this review. They match the task's expected values.

| Contract file | SHA-256 |
| --- | --- |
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

Additional source-file hashes:

| Source file | SHA-256 |
| --- | --- |
| `content/sources/d081/reference-map.json` | `9c143054673b349967808d20bb8e516b435085e65547aef2a90a0bb8ce0f5ab4` |
| `content/sources/d081/photo-captions.txt` | `e5e2d505fdf6ec332e80db2278e3428c62b358330ba2532ed40b2d35f84c2a7f` |

## Candidate findings

### Stanza 1 — `d081-s001`, landscape v004

- **Exact candidate SHA-256:** `1dfcf66caea53d9574978ebf8013cc2ab8c55a7bf60d993ffabdd1cb9cac7eb8`
- **Inspection finished:** `2026-12-05T16:07:35Z` (UTC)
- **Anatomy:** Krishna, Satyabhāmā, the welcoming guests and the distant builders have connected, proportionate limbs. No malformed or fused body or accidental duplicate is visible.
- **Faces:** Main faces are distinct and readable. Krishna has no disallowed forehead stroke. No malformed facial feature is visible.
- **Hands and feet:** Krishna's open hand has five visible digits. His two visible feet each show five toes. Satyabhāmā's clasped hands overlap naturally; each of her two visible feet shows five toes. The group figures' smallest digits are too small to resolve at native size and show no visible error.
- **Clothing and cast:** Satyabhāmā is modestly dressed. Krishna's bare upper torso is ordinary traditional male dress. Painted ochre jewelry is restrained; no excessive regalia is visible. The guests remain distinct.
- **Text and signature artifacts:** No readable text, signature, logo or watermark is visible, including at the ground, flowers and corners.
- **Scene and reference fidelity:** The courtyard arrival, welcoming party and builders match the stanza 1 plan (`plans/d081.json:55-102`). The mapped `001.jpg` is a damaged framed court painting with a broadly fitting royal-wedding context; the candidate appropriately recomposes it and depicts Satyabhāmā and Indraprastha construction as the canonical scene requires (`reference-map.json:12-20`; `photo-captions.txt:1-8`).
- **Character/deity contract:** Krishna reads deep indigo-blue, with two arms and restrained ochre ornaments. Satyabhāmā's cheek patch at x=420–439, y=300–319 has median RGB `(202,109,39)`, R−B `163`; her face and exposed arm read orange/copper in the full image. This exceeds the allowed skin ceiling and is a visible contract defect. The warm-brown requirement is in the character contract (`satyabhama-d081/character.json:11-16`).
- **Verdict: needs-fix.** Correct Satyabhāmā's orange/copper skin before reconsideration.

### Stanza 2 — `d081-s002`, landscape v004

- **Exact candidate SHA-256:** `e60fd670672cd9c2186efaab3d7e32d89d7c4ccf4aa389fbb71aac496a152c9b`
- **Inspection finished:** `2026-12-05T16:10:39Z` (UTC)
- **Anatomy:** The five people are distinct. Krishna and Balarāma have two attached arms each; the distant chariot passengers and horses are connected and proportionate at their depicted scale. No duplicated or fused person is visible.
- **Faces:** Krishna and Balarāma have readable, distinct faces. A thin pale vertical streak is visible on Krishna's forehead at approximately x=535–541, y=162–176. It is neither bare skin nor the contract's small U-shaped namam, so it is a visible contract defect. No other malformed face is visible.
- **Hands and feet:** Krishna's gesturing open hand shows five digits; his other hand rests naturally on Balarāma's shoulder. Balarāma's hands are closed fists. The two visible feet of Krishna, Balarāma and Satyabhāmā show five toes each. Subhadrā and Arjuna are small figures in the distant chariot; their digits are not resolvable at native size and no visible error appears.
- **Clothing and cast:** The sari and ascetic disguise are modest and distinguish Subhadrā from Arjuna. Krishna's and Balarāma's bare upper torsos are ordinary traditional male dress. The crown, peacock feather and painted ochre ornaments remain restrained.
- **Text and signature artifacts:** No text, signature, logo or watermark is visible, including on the courtyard ground or in the corners.
- **Scene and reference fidelity:** The foreground calming conversation and distant departing chariot match the plan (`plans/d081.json:105-155`). `002.jpg` broadly shows the counselling and departure context; the candidate follows the canonical cast and composition guidance (`reference-map.json:23-31`; `photo-captions.txt:9-16`).
- **Character/deity contract:** Krishna's skin is deep indigo-blue. The forbidden forehead streak conflicts with `krishna-dwaraka/character.json:11-19`. Balarāma's skin-only torso patch at x=845–868, y=340–363 has median RGB `(180,94,37)`, R−B `143`; his exposed torso reads copper/orange, not warm brown. Satyabhāmā's face patch at x=230–249, y=255–274 has median RGB `(186,100,42)`, R−B `144`, and reads warm brown at the allowed upper boundary. Balarāma's skin contract requires visibly warm brown (`balarama-d081/character.json:11-16`).
- **Verdict: needs-fix.** Remove the pale forehead streak and correct Balarāma's copper/orange skin.

### Stanza 3 — `d081-s003`, landscape v003

- **Exact candidate SHA-256:** `e4f66985de7dd2c87d02f0214e17bb26d36644c987a27e3803e6b04a4c28c794`
- **Inspection finished:** `2026-12-05T16:12:15Z` (UTC)
- **Anatomy:** One Krishna leads Mitravindā away from distinct assembled kings; their arms and legs are connected, with no fused or duplicated person. No malformed body is visible.
- **Faces:** Krishna, Mitravindā and the foreground king have distinct, readable faces. Krishna has no disallowed forehead mark. No malformed facial feature is visible.
- **Hands and feet:** Krishna's open hand shows five digits and his two visible feet show five toes each. Mitravindā's exposed foot shows four separable toes; the little-toe area is covered by her sari hem, and no malformed toe is visible. Her other foot is covered. The smallest digits in the king group are not resolvable at native size and show no visible error.
- **Clothing and cast:** Mitravindā's sari is modest. The kings remain separate figures; ordinary bare male torsos are traditional dress. No sexualized framing or excessive ornament is visible.
- **Text and signature artifacts:** No text, signature, logo or watermark is visible on the riverbank, ground, foliage or corners.
- **Scene and reference fidelity:** The scene follows the plan: Mitravindā is the central action, with the Yamunā as a quiet cue to the earlier Kālindī episode (`plans/d081.json:158-207`). The two mapped photos show separate events, and the candidate carries the river setting without adding a second Krishna (`reference-map.json:34-52`; `photo-captions.txt:17-31`).
- **Character/deity contract:** Krishna reads deep indigo-blue and has two arms. Mitravindā's skin-only cheek patch at x=700–713, y=305–318 has median RGB `(181,101,42)`, R−B `139.5`. Although the numeric value is within the high end of the stated tolerance, her face and the other exposed human skin read orange/copper in the full image. That fails the requirement that warm-brown skin visibly read brown (`mitravinda-d081/character.json:11-16`).
- **Verdict: needs-fix.** Correct Mitravindā's orange/copper skin.

### Stanza 4 — `d081-s004`, landscape v004

- **Exact candidate SHA-256:** `ba82d3e34584349f59814234f192f586dc4951b8e6d709a4009b87c52c3e5998`
- **Inspection finished:** `2026-12-05T16:09:00Z` (UTC)
- **Anatomy:** Seven separate, complete Krishna forms each face one distinct bull. Each form visibly has two attached arms and two attached legs. The bulls have coherent four-legged bodies; no fused or malformed person or animal is visible. At native size, each figure's toes and small digits are too small to resolve reliably; this is an observation only, with no visible digit error.
- **Faces:** All seven Krishna faces are distinct and readable at the image's scale. Focused crops show bare foreheads; no extra forehead strokes or flecks are visible. No malformed face is visible.
- **Hands and feet:** Each Krishna form uses both hands to handle its bull; there is no visible open hand with countable digits. The small feet are visible and connected, but toes cannot be resolved at native size under the miniature rule. Satyā's joined prayer hands show no visible defect.
- **Clothing and cast:** Krishna's matte blue skin, yellow garments and modest painted ochre ornaments fit the character contract. Satyā wears a modest sari. No sexualized framing or palace-like excess is visible.
- **Text and signature artifacts:** No text, signature, logo or watermark is visible on the arena floor, bulls, foliage or corners.
- **Scene and reference fidelity:** The seven forms and seven bulls fulfill the plan and the mapped reference's central action, with separate bodies rather than mechanically duplicated framing (`plans/d081.json:210-258`; `reference-map.json:56-64`; `photo-captions.txt:33-39`).
- **Character/deity contract:** The seven Krishna manifestations are the stanza's required exception to the one-Krishna rule; each remains two-armed and deep indigo-blue. Satyā's skin-only cheek patch at x=128–147, y=415–434 has median RGB `(207,117,42)`, R−B `165`; her face reads orange/copper and exceeds the approximately 145 ceiling in the Nagnajiti character contract (`nagnajiti-d081/character.json:11-16`).
- **Verdict: needs-fix.** Correct Satyā's orange/copper skin.

## Recommendation and captain-call inventory

All four exact versions need a new candidate after the listed visible corrections. The scene composition, anatomy, modest dress, and lack of text/signature artifacts otherwise pass the inspected areas. Keep every candidate unapproved; this review confers no artwork approval. No unresolved captain decision was discovered by this review. The pending art-approval state is the existing standing state, not a new call raised here; captain-call inventory is empty.
