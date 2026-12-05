# Independent visual review — Narayaneeyam dasakam 81

## Scope and method

I independently inspected the three selected landscape candidates at native resolution, then enlarged detail crops from each candidate in `.review-scratch/` inside this worktree. I inspected the mapped numbered JPG reference photos as read-only inputs. I did not inspect prior D081 review files or production-task evidence, edit any image, or change an approval manifest. This report is bound to the candidate checksums below and to the exact plan and character-contract bytes identified here. All three candidates remain unapproved; these are independent review verdicts only.

The required checksum gate was run with:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d081-review-c/expected.sha256'
```

It returned `OK` for all three candidates. Native candidate dimensions were checked with `identify`: 1670×941 (stanza 8), 1672×941 (stanza 9), and 1670×941 (stanza 10). Reference mapping is in `content/sources/d081/reference-map.json:100-141`; the caption descriptions are in `content/sources/d081/photo-captions.txt:66-99`; the chapter Sanskrit/commentary entries are in `content/daskams/d081.json:135-184`. The plan lines for the three concepts are `art/plans/d081.json:415-464`, `468-517`, and `520-570`. Relevant visual contracts include `art/bible/characters/krishna-dwaraka/character.json:11-21`, `bhagadatta-d081/character.json:11-20`, `freed-women-d081/character.json:11-20`, `elephant-d081/character.json:11-21`, `satyabhama-d081/character.json:11-21`, `indra/character.json:8-20`, `devas/character.json:8-20`, `narada/character.json:11-23`, and `palace-children-d081/character.json:11-20` (all under `art/bible/characters/`).

## Contract and source hashes

Each contract hash below is the actual SHA-256 measured from the frozen review-contract copy. The plan hash is the exact plan-byte binding used for all three verdicts.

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

Source-file hashes measured in the asset-bearing chapter checkout:

- `content/sources/d081/reference-map.json`: `9c143054673b349967808d20bb8e516b435085e65547aef2a90a0bb8ce0f5ab4`
- `content/sources/d081/photo-captions.txt`: `e5e2d505fdf6ec332e80db2278e3428c62b358330ba2532ed40b2d35f84c2a7f`

## Candidate reviews

### Stanza 8 — landscape v003

- **Candidate:** `artifacts/d081/s008/landscape/candidate-v003.png`
- **Verified SHA-256:** `caed4d6aa27fcb112ea5ce0e00c95c0703f398e4957317d748e0e93350fb66ca`
- **Inspection finished:** `2026-12-05T16:06:28Z`
- **Anatomy:** Krishna and Bhagadatta each have two attached arms; the elephant reads as one coherent animal with one trunk, two ears, four legs, and four visible tusks. No fused or duplicated person/creature or malformed limb is visible.
- **Faces:** The foreground figures and the freed women have distinct, readable faces. No malformed or duplicated face is visible.
- **Hands and feet:** Krishna’s open presenting hand and hanging hand each show five digits; his two feet show five toes apiece. Bhūdevī and Bhagadatta have joined hands rather than exposed open palms; their visible feet have five toes each. The women’s smaller digits are not individually resolvable at native size; nothing visibly wrong at that scale.
- **Clothing and cast:** Traditional clothing is modest. The cast matches the plan: Krishna, Bhūdevī in praise, newly crowned Bhagadatta, the elephant, and a small group leaving with wealth. The gold is painted ochre ornament, not a reflective effect.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including the ground, foliage, and corners.
- **Scene and reference fidelity:** The mapped `008.jpg` depicts Krishna among women leaving confinement; the candidate retains that story beat and includes the plan’s other canonical beats (Bhūdevī’s praise, Bhagadatta, one elephant, and wealth). No disclosed reference mismatch applies. The scene follows plan lines 425-448.
- **Character/deity contract:** Krishna remains blue and two-armed. Skin-only median samples were measured from native pixels with ImageMagick: Bhūdevī forearm box `(x=145,y=440,w=18,h=18)`, median RGB `(180,101,47)`, R−B `133`; Bhagadatta face box `(x=1092,y=214,w=18,h=18)`, median RGB `(176,101,46)`, R−B `130`. Both read as warm brown in the full image and remain within the stated upper tolerance. Krishna’s relevant appearance and two-arm rules are in `krishna-dwaraka/character.json:11-21`; the four-tusk elephant rule is in `elephant-d081/character.json:11-21`. The frozen `bhudevi/character.json:10-15,31` is explicitly a D013 working rule and says she appears only in a Varāha recovery scene; that unrelated scope conflicts with her explicit D081 stanza 8 role. I applied the D081 scene plan and canonical stanza for this review. No unallowed face mark is visible.
- **Verdict: pass.** No genuine full-image defect was found.

### Stanza 9 — landscape v005

- **Candidate:** `artifacts/d081/s009/landscape/candidate-v005.png`
- **Verified SHA-256:** `dc25ce861520d84b7b0012bca8d80f7a99afe3a3037001e137783f9e9f0f6771`
- **Inspection finished:** `2026-12-05T16:07:03Z`
- **Anatomy:** Krishna, Satyabhāmā, Indra, and the witness devas have naturally attached bodies. No fused or duplicated person or malformed limb is visible.
- **Faces:** Krishna, Satyabhāmā, Indra, and the devas are individually recognizable and distinct. No malformed or duplicated face is visible.
- **Hands and feet:** Krishna’s open hand and hanging hand each show five digits; both visible feet show five toes. Satyabhāmā’s hands are clasped; her two feet show five toes each. Indra’s pointing hand has one extended index finger with the remaining fingers curled; his other visible hand is an open five-digit gesture. The small devas’ digits are too small to resolve individually at native size; nothing visibly wrong at that scale.
- **Clothing and cast:** Traditional dress is modest. The bare upper torso on Indra is ordinary traditional dress. The cast includes Satyabhāmā, Indra, and distinct devas as planned.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible, including the grass, casket, and corners.
- **Scene and reference fidelity:** The mapped `009.jpg` is a celestial encounter around the Pārijāta; the candidate composes that event as a garden confrontation and includes a flowering tree and a jewelry casket for Aditi’s earrings, as required by plan lines 477-499. The roots are exposed beside the protagonists, conveying the uprooted tree. No disclosed reference mismatch applies.
- **Character/deity contract:** Krishna remains blue and two-armed. Satyabhāmā’s skin-only cheek patch at native pixels `(x=180,y=225,w=18,h=18)` has median RGB `(196,111,47)`, R−B `149`. This clean cheek patch reads orange/copper in the image and exceeds the captain limit of about 145. The Satyabhāmā contract requires visibly warm-brown skin and rejects values above about 145 (`satyabhama-d081/character.json:11-16`). **Visible defect:** the orange/copper face skin is on Satyabhāmā’s cheek, pixel region x=180–197, y=225–242; the full-image face is large and central enough for a viewer to notice. This violates the required warm-brown skin contract. No other unauthorized face mark is visible.
- **Verdict: needs-fix.** Correct Satyabhāmā’s skin color in a new candidate and request a fresh independent exact-checksum review.

### Stanza 10 — landscape v003

- **Candidate:** `artifacts/d081/s010/landscape/candidate-v003.png`
- **Verified SHA-256:** `d64dae603c8b2427b899e5bbf1a8a3c6e567d49deb1086744cb1abfc4c1146bd`
- **Inspection finished:** `2026-12-05T16:08:01Z`
- **Anatomy:** The three doorway scenes each contain a separate two-armed Krishna, queen, and children. Narada is a distinct two-armed adult in the foreground. No fused bodies, accidental duplicate within a doorway, or malformed limb is visible. Small figures’ digits and toes are not resolvable at native size; nothing visibly wrong at that scale.
- **Faces:** Narada, the queens, Krishna forms, and children have distinct faces and natural expressions. No malformed or accidental duplicate face is visible.
- **Hands and feet:** Narada’s two visible gesturing hands each show five digits. The larger Krishna figures’ visible hands and feet have natural attachment and proportions; the repeated palace figures and children are miniature at the image’s native size, where individual digits/toes cannot be counted reliably and no visible digit error appears. Narada’s lower body continues beyond the lower frame in the deliberate close foreground; no face or key extremity is cut off.
- **Clothing and cast:** Clothing is modest and traditionally styled. The multiple Krishna forms are intentional and explicitly required by the stanza; their crowns and ochre ornaments are restrained at this scale. No sexualized framing is present.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark is visible in the rooms, ground, foliage, or corners.
- **Scene and reference fidelity:** The plan maps both `010.jpg` (Pārijāta planting) and `010-2.jpg` (Nārada’s visit to multiple palace rooms). The candidate combines both canonical beats in one courtyard with the Pārijāta and three separated doorways, consistent with plan lines 528-550. The two references depict different parts of the same stanza; this disclosed split is present and the candidate follows both parts.
- **Character/deity contract:** Krishna is blue and two-armed in each manifestation. Skin-only median samples from native pixels: Narada hand `(x=320,y=570,w=22,h=22)`, RGB `(164,54,38)`, R−B `126`; a child’s face `(x=340,y=300,w=14,h=14)`, RGB `(153,51,32)`, R−B `121`; first-room queen cheek `(x=350,y=340,w=18,h=18)`, RGB `(186,101.5,45)`, R−B `141`. These read as warm brown; the queen sample is near the upper allowance but below about 145. Relevant identity constraints are in `krishna-dwaraka/character.json:11-21`, `narada/character.json:11-22`, and `palace-children-d081/character.json:11-20`. No unauthorized face mark is visible.
- **Verdict: pass.** No genuine full-image defect was found.

## Recommendation and captain-call inventory

Revise stanza 9 v005 to bring Satyabhāmā’s cheek and overall skin into the warm-brown range, then commission a fresh independent review bound to the new candidate checksum. Stanza 8 v003 and stanza 10 v003 pass this independent review. No image is approved by this report.

I inventoried the report and visual findings: there is no unresolved question requiring a captain decision. The pending art approval remains the standing state and is not a decision raised by this review. Captain-call inventory: **empty**.
