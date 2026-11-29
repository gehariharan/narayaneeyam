# Independent visual review — Dasakam 51 landscape candidates

Review status: complete. This is an independent exact-checksum review of the ten selected landscape candidates against the frozen final plan and character contracts. The review does not approve artwork; every candidate remains unapproved. The four `needs-fix` findings below are tied to their stated candidate checksums.

## Method and evidence

- I generated `.review-scratch/d051-review-e/expected-from-launch-brief.sha256` by extracting expected path/hash pairs from `/home/gehariharan/firstmate-narayaneeyam-mate/data/d051-review-e/launch-brief.md` with Python, without manually entering hash values. `sha256sum -c` reported **OK for all 30 entries**: 10 candidates, 10 reference photos, the final plan, series bible, six character contracts, reference map, and photo captions.
- I opened each candidate and each mapped numbered reference individually at native resolution. Candidate dimensions were 1670–1672 × 941–942 pixels. Focused crops and enlargements were made only under this worktree's `.review-scratch/d051-review-e/` directory. No candidate, reference, or master was modified.
- `content/sources/d051/reference-map.json` maps stanza N to `intake/D051/00N.jpg` by caption number (lines 13–132); `content/daskams/d051.json` contains the canonical numbered stanza text and caption-source anchors (lines 20–113). The corresponding plan entries name the same paths and scene guidance (`art/plans/d051.json`, stanza entries at lines 38–452). The plan's disclosed reference omissions and mismatches are noted in the relevant findings below. The ten OneDrive numbered photos have the same SHA-256 values as the local references.
- Focused detail crops inspected include `s001-people.png`, `s001-feet-2x.png`, `s002-people.png`, `s003-people.png`, `s004-entry.png`, `s004-serpent-head-2x.png`, `s005-people.png`, `s005-interior-2x.png`, `s005-krishna-hands-2x.png`, `s006-people.png`, `s006-calves-2x.png`, `s007-devas.png`, `s008-brahma.png`, `s008-meal-hands-2x.png`, `s009-people.png`, and `s010-people.png` / `s010-feeding-2x.png`. All are scratch derivatives, not review inputs or masters.
- For warm-brown cast checks, I sampled skin-only pixel patches from each candidate, converted them to raw RGB in scratch, and calculated channel medians with Python's `statistics.median`. The guide is R−B below about 120; each image finding gives the measured value and whether the full-size image reads warm brown or orange. Tiny/background digits that do not resolve at native size are treated as observations under the miniature rule, not as defects. On fully visible, resolvable open hands and feet of the principal figures, I counted the digits/toes; no digit-count defect was visible except where called out.
- The commands used included Python extraction from the launch brief, `sha256sum -c`, `sha256sum`, `identify -format '%f %wx%h'`, `magick ... -crop ...` for scratch-only details, and `view_image` for individual native-size inputs and crops. The checksum list and crops are retained in `.review-scratch/d051-review-e/`.

## Exact contract hashes read

| Contract file | Actual SHA-256 |
|---|---|
| Frozen final `art/plans/d051.json` | `6f4407e9b26f8a27cf6727bbe5c7172c73838ae86de524481bbaa0c2acae9796` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen `characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| Frozen `characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| Frozen `characters/d051-aghasura/character.json` | `82803d614431d3ee0abba43124e81f4ed030fc3b0881a55847339a33eb8b9f0f` |
| Frozen `characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Frozen `characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Frozen `characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `content/sources/d051/reference-map.json` | `930f31bc3a4fc017156ee92c63e938a011a26adb27bc516c5ae1660e9f0ad282` |
| `intake/D051/photo-captions.txt` | `24ecea4d23018284ead9c6b22d0c209a8354dda99513d21ca681efba1236ab82` |

## Image findings

All review times below are **2026-11-28 06:31:45 UTC**. Image hashes are the verified hashes from the launch brief. Each verdict applies only to the exact checksum shown.

### Stanza 1 — v005

Candidate SHA-256: `8d7708e1308c76997bddc0e927f1b8699305e1564d2ce82b06a6334161f694dc`  
Review time: 2026-11-28 06:31:45 UTC  
Verdict: **needs-fix**

- **Anatomy and faces:** Krishna and four boys have connected, ordinary proportions; faces are distinct, with no duplicate person or malformed face. The ten open hands across the five walkers show five fingers each where fully resolved. Their ten visible feet show ordinary five-toe outlines; the smallest toe marks are fine at native size and show no visible error.
- **Clothing and cast:** Krishna has one face, two arms and legs, yellow dhoti, muted red-orange shawl, low band and upright peacock feather. The boys wear modest dhotis and food bundles; their bare upper torsos are ordinary traditional dress. The calf herd is broad and readable.
- **Text/signature artifacts:** No lettering, caption, signature, logo, watermark, or border is visible, including in the ground and corners.
- **Scene/reference fidelity:** The mapped photo 001 broadly shows Krishna, cowherds and cattle in a pasture; it does not clearly show carried food or establish the early hour, as disclosed in plan stanza 1. The candidate adds visible food baskets and a forest path, matching the planned departure scene.
- **Character contract and color:** Krishna's forehead is plain and his skin is matte blue. A 32×32 skin-only patch on a boy's torso at candidate pixels x=190–221, y=330–361 has median RGB (204, 123, 61), R−B **143**. At full size the boys' skin reads orange/copper rather than warm brown. This is a visible cast-color mismatch; the image needs warm-brown skin. The measured high R−B supports the visual finding.

### Stanza 2 — v009

Candidate SHA-256: `d67681f39b09760d88b850b7cde07c8e192b27c10ded3359aae2cce6098c4a5e`  
Review time: 2026-11-28 06:31:45 UTC  
Verdict: **pass**

- **Anatomy and faces:** Krishna is two-armed and correctly proportioned. The three mature sages have distinct faces, connected arms, hands and legs; the kneeling poses read clearly. Their resolvable open hands show five digits; overlapping fingers at the left sage's dust-gathering hands remain legible and do not fuse. Krishna is distant; individual digits and toes there are too small to resolve at native size and show no visible error.
- **Clothing and cast:** Sages wear modest cream/saffron ascetic cloth and beads. Bare male upper torsos are ordinary dress. Krishna retains his youthful cowherd clothes and feather.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or border appears in the path, foliage, or corners.
- **Scene/reference fidelity:** Photo 002 shows Krishna and cattle but omits the sages and dust action; that disclosed omission is present. The candidate correctly places kneeling sages gathering/applying path dust while Krishna and the herd continue in the background.
- **Character contract and color:** A 32×32 skin patch on the right sage's forearm at x=1280–1311, y=515–546 gives median RGB (182, 115, 65), R−B **117**; it reads as natural warm brown. Krishna's forehead is unmarked, and his palette and dress are consistent with the youth contract.

### Stanza 3 — v003

Candidate SHA-256: `c5769c3846ad1aa3d43942c47ece535889e36b39b7eaf76d0d38552bc40a6aaa`  
Review time: 2026-11-28 06:31:45 UTC  
Verdict: **pass**

- **Anatomy and faces:** Krishna and four boys have connected limbs and distinct expressions; no cloned face, fused body, or extra limb is visible. Counted five digits on each fully visible open hand of the children and Krishna; fully shown feet have five toe outlines. Aghasura has one continuous python body, one coherent head and mouth, and no detached coil or duplicate head.
- **Clothing and cast:** The boys' dhotis are modest; bare torsos are ordinary dress. Krishna has the expected yellow dhoti, red-orange shawl and upright feather.
- **Text/signature artifacts:** No lettering or signature-like marks are visible on grass, path, rocks, or corners.
- **Scene/reference fidelity:** Photo 003 suggests a giant serpent on green terrain but leaves Krishna and the blocked route unclear, as disclosed. The candidate clarifies the single python blocking the forest path with Krishna, boys and cattle paused before it.
- **Character contract and color:** A 32×32 skin-only patch on a boy's torso at x=210–241, y=620–651 gives median RGB (151.5, 108, 47.5), R−B **104**; the cast reads warm brown. Aghasura's matte earth-brown and muted-olive scales stay within his contract.

### Stanza 4 — v008

Candidate SHA-256: `30ed86b6789708e798c765f75a89f15ef38bdd5e8e45efaf5cc5cee175f5f60a`  
Review time: 2026-11-28 06:31:45 UTC  
Verdict: **needs-fix**

- **Anatomy and faces:** The boys and calves are attached and readable; there is no duplicate body. The main defect is Aghasura's head: at approximately x=940–990, y=40–90 there is a small closed eye-like slit, while at x=1380–1450, y=35–100 the other eye is many times larger and open. In the enlarged head crop the pair makes the face visibly malformed at full-image scale. This is a specific creature-anatomy defect.
- **Hands/feet:** Resolvable hands on the entering boys show five digits; visible feet have five toe outlines. Tiny Krishna at the distant path is too small for exact digit counting and has no visible defect.
- **Clothing and cast:** Boys wear modest wraps/dhotis; their exposed upper torsos are ordinary dress. Krishna retains his prescribed youth silhouette and dress.
- **Text/signature artifacts:** Reference 004 contains the readable title “AGHASURA”; the candidate omits it. No new text, signature, logo, watermark, or border appears in the candidate.
- **Scene/reference fidelity:** The reference is a snake-shaped cave landscape with unclear gopa entry and the disclosed title. The candidate correctly shows boys and calves entering the cave-like mouth while Krishna remains behind at a distance.
- **Character contract and color:** A 32×32 patch on a boy's torso at x=450–481, y=580–611 gives median RGB (179, 109, 53), R−B **126**; the boys still read as warm brown at full size. Aghasura's broad body at approximately x=250–1660, y=30–790 is saturated yellow-orange, with a vivid orange-red mouth. His contract calls for matte earth ochre, dark brown and muted olive and explicitly avoids saturated orange. The snake's color is a second visible contract mismatch.

### Stanza 5 — v003

Candidate SHA-256: `14b783645cc8a7da311ab21822848fa9898bdaa7553d349783176fb285c0ad16`  
Review time: 2026-11-28 06:31:45 UTC  
Verdict: **pass**

- **Anatomy and faces:** Krishna has two connected arms and legs and a natural stepping pose. Four boys have distinct faces and attached limbs; no fused figure or duplicate is visible. Main open hands show five fingers where resolved, and visible feet show five toe outlines. Calves remain separate, correctly connected animals.
- **Clothing and cast:** Boys wear modest wraps/dhotis; bare torsos are ordinary dress. Sweat beads on the boys visibly communicate the heat and are not unexplained marks. Krishna's traditional clothing is intact.
- **Text/signature artifacts:** No text, signature, logo, watermark, or border is visible.
- **Scene/reference fidelity:** Photo 005 shows Krishna outside a large open serpent mouth, while the canonical action centers on trapped, overheated boys and calves and Krishna entering to save them. The candidate shows the boys and calves inside, sweat on the boys, and Krishna deliberately stepping across the lip toward them.
- **Character contract and color:** A 16×16 skin-only patch on the standing boy at x=430–445, y=470–485 gives median RGB (154.5, 99, 52), R−B **102.5**; it reads as natural warm brown, not orange. Krishna's skin is matte blue, with plain forehead and one upright feather.

### Stanza 6 — v010

Candidate SHA-256: `d0f32086ebf4b10908f207a84962c77cdf659167672ab1a6aea45616f7bb8a44`  
Review time: 2026-11-28 06:31:45 UTC  
Verdict: **needs-fix**

- **Anatomy and faces:** Krishna's two arms and legs remain connected as he braces inside the mouth. The snake has one coherent head/neck and continuous body; cracking lines show strain without gore. Four boys and two calves emerge with separate bodies; calf legs were inspected in an enlargement and remain connected. No duplicate or malformed face is visible.
- **Hands/feet:** Counted five digits on Krishna's visible spread hands and five toes on each fully shown foot. Boys' resolvable open hands and feet show no extra or fused digits; a peripheral boy's arm/leg runs naturally toward the mural edge and is an observation only.
- **Clothing and cast:** Krishna's shawl and dhoti match the contract; boys wear modest wraps, and bare upper torsos are ordinary dress.
- **Text/signature artifacts:** No lettering, signature, logo, watermark, or border appears on the snake, ground, foliage, or corners.
- **Scene/reference fidelity:** Photo 006 shows Krishna engaging the serpent mouth but does not clearly show the herd's safe emergence. The candidate shows the constricted neck and the boys and calves safe outside, in keeping with the planned rescue.
- **Character contract and color:** A 16×16 skin-only patch on the first boy's bare torso/upper arm at x=860–875, y=570–585 gives median RGB (184, 105, 49), R−B **135**. The full-size boys' skin reads orange/copper rather than warm brown, a visible cast-color mismatch.

### Stanza 7 — v004

Candidate SHA-256: `5f3f199f6908ae38333faf36a191e7479f0c9ec7ffe49927a49ba1e1b959b0c2`  
Review time: 2026-11-28 06:31:45 UTC  
Verdict: **needs-fix**

- **Anatomy and faces:** Krishna has one youthful face, two connected arms and two legs. Three distinct dancing/singing devas have ordinary attached limbs; their open hands show five fingers and their resolved feet show five toe outlines. No duplicate person or malformed face is visible.
- **Clothing and cast:** Traditional cream, saffron, maroon and olive wraps are modest; bare male upper torsos are ordinary dress. Krishna's plain forehead, low band and upright feather are consistent.
- **Text/signature artifacts:** No lettering, caption, signature, logo, watermark, or border appears in the sky or corners.
- **Scene/reference fidelity:** Photo 007 shows seated Krishna under a serpent hood, a clear disclosed mismatch. The candidate instead shows the great light merging into Krishna and gods dancing/singing, with a soft glow and no beams or shafts.
- **Character contract and color:** A 32×32 skin-only patch on the left dancer's chest at x=350–381, y=190–221 gives median RGB (197, 124, 63), R−B **134**. At full size the devas' skin reads orange/peach, not warm brown. This is a visible celestial-witness color mismatch.

### Stanza 8 — v003

Candidate SHA-256: `999296662fef5f19902a06af462aa22ef476fb6bd3160b99b7c3ef62fc2e1a9d`  
Review time: 2026-11-28 06:31:45 UTC  
Verdict: **pass**

- **Anatomy and faces:** Krishna has two attached arms and legs. Brahma has four visibly attached arms/hands holding the lotus, beads, scripture and pot; three distinct faces are visible from the front, consistent with the contract's frontal depiction of the four-headed creator. The cowherd boys and two devas have distinct faces and connected limbs; no duplicate or fused person is visible. Resolvable open hands show five digits and fully shown feet have five toe outlines.
- **Clothing and cast:** The boys wear modest wraps; bare upper torsos are ordinary dress. Brahma's cream/saffron garments, sacred thread, beard and restrained ochre head ornaments fit his contract; the props contain no writing. Krishna's clothing and feather match.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or border is visible.
- **Scene/reference fidelity:** Photo 008's meal crowd reads largely as women and does not clearly identify Brahma/devas; that disclosed mismatch is present. The candidate shows Krishna with cowherd boys and Brahma/devas watching, and correctly omits Balarama.
- **Character contract and color:** A 32×32 skin-only patch on a boy at x=600–631, y=560–591 gives median RGB (179, 98, 51), R−B **128**. Despite being slightly above the guide, the full-size cast reads natural warm brown rather than orange. Brahma's skin reads muted rose-ochre.

### Stanza 9 — v004

Candidate SHA-256: `f7c8828ca5e4fbf7c7af2dc96c6f74eacd3b9fed374e18c19a460849dc8c68f3`  
Review time: 2026-11-28 06:31:45 UTC  
Verdict: **pass**

- **Anatomy and faces:** One Krishna is present, with two connected arms and legs. Three boys have distinct laughing faces and ordinary seated proportions; no duplicate or fused body is visible. Krishna's open speaking hand shows five fingers; the food-holding hand is curled around one morsel. Resolvable feet show five toes; no digit error is visible.
- **Clothing and cast:** Boys wear modest dhotis/wraps, and their bare torsos are ordinary dress. Krishna has the expected yellow dhoti, shawl, plain forehead and feather.
- **Text/signature artifacts:** No text, signature, logo, watermark, or border is visible in the field or corners.
- **Scene/reference fidelity:** Photo 009's crowd includes women and repeated-looking Krishna figures and does not clearly show the waist props or gopa conversation, as disclosed. The candidate shows one Krishna with a rice morsel, flute and horn at his waist, laughing boys, and watching devas.
- **Character contract and color:** A 32×32 skin-only patch on the left boy at x=270–301, y=520–551 gives median RGB (148, 100, 57), R−B **91**; it reads warm brown. Krishna remains matte blue and youthful.

### Stanza 10 — v007

Candidate SHA-256: `50c10ae7099043b6050018e061877d8031fb64da6fca5b923759984a79735ad4`  
Review time: 2026-11-28 06:31:45 UTC  
Verdict: **pass**

- **Anatomy and faces:** Krishna has one face and two attached arms; the feeding gesture connects cleanly to the boy. Three boys and two devas have distinct faces and connected limbs. Counted five fingers on resolvable open hands and five toes on fully resolved feet; no malformed digit or extra limb is visible.
- **Clothing and cast:** Modest wraps and dhotis, ordinary bare upper torsos, and Krishna's prescribed yellow dhoti and red-orange shawl. The small unoccupied altar is visible at upper right.
- **Text/signature artifacts:** No writing on the altar, ground, sky, or corners; no signature, logo, watermark, or border.
- **Scene/reference fidelity:** Photo 010 shows a meal crowd with women and no clear sacrificial comparison; that disclosed deviation is present. The candidate depicts Krishna's meal with boys, gods praising from above and the small altar signaling the gods' sacrificial feast comparison.
- **Character contract and color:** A 32×32 skin-only patch on the left boy at x=260–291, y=570–601 gives median RGB (168, 100, 50), R−B **118**; it reads warm brown. Krishna is matte blue with plain forehead and the prescribed band/feather.

## Recommendation and inventory

Regenerate or revise the exact candidates for stanzas 1, 4, 6 and 7, then obtain a fresh independent checksum-bound review. Stanza 1 and stanza 6 need warm-brown human skin; stanza 4 needs Aghasura's malformed eye depiction and saturated palette corrected; stanza 7 needs warm-brown deva skin. Stanzas 2, 3, 5, 8, 9 and 10 pass this visual review only for the exact hashes above.

I found no unresolved choice requiring the captain during this review. The pending captain art approval is the standing approval state, not a decision raised here. Captain-call inventory for this review is **empty**. This report records independent review findings only and does not approve any artwork.
