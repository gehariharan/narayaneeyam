# D071 independent landscape candidate review

## Scope and result

I independently reviewed four landscape candidates against the frozen D071 plan, applicable character and series contracts, and the mapped numbered reference photos. Each candidate was checked at native resolution and in enlarged crops for anatomy, faces, hands and feet, clothing, scene content, text artifacts, and relevant skin color. I did not change project files, candidates, masters, or approval manifests. These findings are independent review evidence, not artwork approval; every candidate remains unapproved.

The plan bytes reviewed were bound by SHA-256 `e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1`, the expected frozen final-plan checksum. The candidate hash gate passed for all four inputs, and all 12 listed frozen contract checksums matched their expected values. The sole needs-fix is s009 v004: prominent human skin reads copper-orange and exceeds the allowed R−B range.

## Contract and source hashes

All paths below are the frozen read-only files under `/home/gehariharan/firstmate-narayaneeyam-mate/data/d071-production/review-contract-d/`. Actual SHA-256 values:

| Contract file | SHA-256 |
|---|---|
| `art/plans/d071.json` | `e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| `art/bible/characters/d071-keshi-horse/character-v001.json` | `e39856c41ec499d16586bff4b6a8a5308d4fb11b21a58e812b152a2a38490197` |
| `art/bible/characters/d071-vyomasura/character-v001.json` | `2e8455d9be6b3ff5928454b373a674a7bdfe6d8b1cc898b39202217709766b88` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/kamsa/character.json` | `350e683816ad1e7a3edc8ecb6dac2b3a1c4a8dd910a34a3af9d2cf41983b0ab6` |
| `art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |

Read-only source hashes from the asset-bearing slot 2 checkout:

- `content/sources/d071/reference-map.json`: `a82e35e9835e515c0b28aef06f08d70ace5e45da0d7f847b5b3fbe4ed7052197`.
- The requested `content/sources/d071/photo-captions.txt` path is absent. Its caption source exists at `intake/D071/photo-captions.txt`, SHA-256 `3cde047bad68b5fd6ea57d7981f7ec232ad1d98d878e671deba16d906e4f2ab0`.
- The mapped primary reference photos were each checked against the hashes recorded in the reference map: `002.jpg` `5eaac9bb35de5f7cd7787ec35225754dc510d4a9ae8e6bcd2158f821398d530b`; `007.jpg` `cc09dc349dfd172aa05f63a408f644cd48b55c95a4547f49a74edbd859eb47e4`; `008.jpg` `eaa8299b275d08cf3e4d20d8134adfdfc372299d252bbbd73af48e9b941ec73f`; `009.jpg` `a5fbd9b0f64c3abfeeecc8a0f68614e23dcc24c7953b7bd29cf9f8866798754c`. All four reference checks returned `OK`.

The source and contract anchors are locatable in the read-only files: plan s002 at lines 89–127, s007 at 306–347, s008 at 349–391, and s009 at 393–432; chapter Sanskrit/commentary at `content/daskams/d071.json` lines 33–42, 118–127, 135–144, and 152–161; reference-map stanza/photo/hash entries at lines 23–26, 78–81, 89–92, and 100–103. The plan itself records the scene/reference distinctions at lines 104–112 (s002), 319–327 (s007), 364–372 (s008), and 408–416 (s009).

Relevant contract clauses: the series matte mural, framing and palette rules are in `art/bible/series.json` lines 5–24 and 34–55; the bound human-skin rule is in `art/bible/series-amendment-v001.json` lines 8–13; Krishna youth, skin, forehead, crown and anatomy are in `characters/krishna-vrindavan-youth/character-v002.json` lines 6–14; Keśī’s horse anatomy is in `characters/d071-keshi-horse/character-v001.json` lines 6–18; Vyomāsura form and scene rules are in `characters/d071-vyomasura/character-v001.json` lines 6–17; Nārada is covered at `characters/narada/character.json` lines 16–28; young cowherd boys at `characters/d046-cowherd-boys/character.json` lines 10–25; and the generic gopa group at `characters/gopas/character.json` lines 15–28.

## Candidate findings

### Stanza 8 — v006 landscape

- **Candidate:** `artifacts/d071/s008/landscape/candidate-v006.png`; 1672×941 px; SHA-256 `dad7b10f667dd675792e0dade9a7527d5960cf22e04a9c441172e8e73c3d0e02` (verified `OK`).
- **Inspection finished:** `2026-12-03T13:34:40Z` (`date -u`).
- **Anatomy:** Krishna and Vyomāsura each have one face, two attached arms and two legs. Their proportions and connections read cleanly in the enlarged figure crops. The boys are separate figures; I see no fused or duplicated people.
- **Faces:** Krishna is youthful and calm; Vyomāsura reads as a forceful adult. The boys’ visible faces are distinct. Krishna’s small U-shaped forehead mark is allowed.
- **Hands/feet:** Counted five digits on each of Krishna’s two open hands and five toes on each visible foot. Vyomāsura’s two open hands each show five digits; both grounded feet show five toes. The smaller background boys’ extremities are too small for reliable digit counting at native size, with no visible error.
- **Clothing and cast:** Modest traditional wraps and dhotis. Vyomāsura’s bare upper torso is ordinary male traditional dress. The cast is Krishna, a small group of boys and the approaching demon; no cloned boy or second Krishna is visible.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark. I checked the ground, foliage, water and corners.
- **Scene and reference fidelity:** The mapped `008.jpg` reference shows Vyomāsura alone, without Krishna, the boys, forest play or hide-and-seek. This disclosed mismatch is present. The candidate follows the verse-led plan by showing boys hiding among trees while Vyomāsura approaches; the scene remains legible and uses the reference only for demon identity/context.
- **Character/deity contract:** Krishna has matte indigo-blue skin, a low band and one upright feather. Skin-only 16×16 patches, measured at native coordinates `(1320,430)` on Vyomāsura’s torso and `(1505,195)` on a boy’s face, have median R−B values of **142** and **130** respectively. Both read warm brown in the image, not orange. The demon’s simple headband and clothing fit his contract. No contract defect observed.
- **Verdict: pass.**

### Stanza 2 — v002 landscape

- **Candidate:** `artifacts/d071/s002/landscape/candidate-v002.png`; 1672×941 px; SHA-256 `70a2eec1758134140b7feb50da4d987116d20760e14c705cf9ed89d6301380aa` (verified `OK`).
- **Inspection finished:** `2026-12-03T13:30:42Z` (`date -u`).
- **Anatomy:** Keśī reads as one coherent horse with one head and four attached legs; the two raised forelegs and two hind legs are distinct. Krishna has ordinary two-arm/two-leg youth anatomy. The three retreating residents are separate, connected figures.
- **Faces:** Horse face is fierce without grotesque distortion. Krishna’s face reads youthful; the residents’ faces are distinct at native size. Krishna’s forehead is bare.
- **Hands/feet:** Krishna’s hands are closed at his sides, not open palms; both visible feet show five toes. Resident hands and feet are smaller supporting details; no visible digit or limb defect at native size.
- **Clothing and cast:** Krishna’s yellow dhoti, muted red-orange shawl, low band and single feather fit the contract. The residents wear ordinary dhotis and wraps; bare male upper torsos are normal traditional dress. No sexualized framing.
- **Text/signature artifacts:** No readable text, captions, signature, logo or watermark; checked ground, sound marks, foliage and corners.
- **Scene and reference fidelity:** Reference `002.jpg` shows Keśī rearing before Krishna and broadly matches the confrontation, but does not show the alarmed residents/roar disturbance. That disclosed difference is present. The candidate adds three retreating residents, cattle and stylized sound-wave strokes to make the required roar visible. The curved strokes read as sound cues, not celestial rays or light shafts.
- **Character/deity contract:** Krishna’s skin is opaque matte indigo-blue and he has two arms and one face. A skin-only 16×16 patch on a resident’s face at native `(560,376)` has median R−B **120.5** (median RGB 168.5, 96, 46); the skin reads warm brown in context. Keśī’s anatomy and matte rendering are coherent. No contract defect observed.
- **Verdict: pass.**

### Stanza 7 — v005 landscape

- **Candidate:** `artifacts/d071/s007/landscape/candidate-v005.png`; 1671×941 px; SHA-256 `5f9aea6e0d07bfea6fc65a8927625626e9474f97f70ac503be1010704e460f07` (verified `OK`).
- **Inspection finished:** `2026-12-03T13:30:46Z` (`date -u`).
- **Anatomy:** Krishna and Nārada each have one face, two attached arms and two legs. The seated poses and veena do not obscure or fuse the figures; I see no duplicate person.
- **Faces:** Krishna is youthful and attentive; his small U-shaped forehead mark is allowed. Nārada has a composed sage expression.
- **Hands/feet:** Krishna’s speaking hand shows five digits and his relaxed hand on his lap shows five; both visible feet show five toes. Nārada’s joined hands read as a single prayer gesture; one foot is visible with five toes, the other is concealed by his seated pose and veena. No malformed digits are visible.
- **Clothing and cast:** Nārada wears simple cream/ochre ascetic clothing, with a modest veena at rest. His bare upper torso is ordinary traditional dress. Krishna wears his expected dhoti and shawl; no elaborate crown or disallowed ornament.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark; checked ground, foliage and all corners.
- **Scene and reference fidelity:** Mapped reference `007.jpg` depicts Nārada before a radiant, crowned four-armed cosmic deity. The plan discloses this mismatch. The candidate instead shows the required quiet meeting with youthful two-armed Krishna and no rays, halo or extra divine form.
- **Character/deity contract:** Krishna’s skin is matte indigo-blue. A skin-only 16×16 cheek patch on Nārada at native `(430,258)` has median R−B **137** (median RGB 179, 98, 42); in the full image and crop it reads as warm brown, not orange. Nārada’s face, two arms, clothing and resting veena are within his source-derived contract.
- **Verdict: pass.**

### Stanza 9 — v004 landscape

- **Candidate:** `artifacts/d071/s009/landscape/candidate-v004.png`; 1672×941 px; SHA-256 `53d3a279760e87089bbba6cdb7e5378b4d3bd55476681e7515db9159a2db1ed6` (verified `OK`).
- **Inspection finished:** `2026-12-03T13:34:44Z` (`date -u`).
- **Anatomy:** Krishna and Vyomāsura each have one face and two attached arms. The grapple and both figures’ legs remain connected; no duplicated person or creature is visible.
- **Faces:** Krishna’s face is calm and youthful; Vyomāsura’s is expressive without grotesque distortion. Krishna’s forehead is bare.
- **Hands/feet:** Vyomāsura’s raised hand and braced hand each show five digits. His two visible feet show five toes each. Krishna’s hands are gripping rather than open; his visible feet show five toes. No malformed digits observed.
- **Clothing and cast:** Both wear ordinary traditional clothing; Vyomāsura’s bare upper torso is ordinary male traditional dress. His headband and painted ornaments are not a tall tiered or clearly palace-like crown. Boys and cattle are visible inside the cave.
- **Text/signature artifacts:** No readable text, caption, signature, logo or watermark; checked ground, foliage, water and corners.
- **Scene and reference fidelity:** Mapped reference `009.jpg` shows Krishna over Vyomāsura in a struggle but not the stolen boys, cattle, cave or entrance stone. This disclosed mismatch is present. The candidate follows the plan with the cave group at left, a distinct large blocking stone, and Krishna subduing Vyomāsura at right. The boys and cattle remain visible in the cave shadow.
- **Character/deity contract:** Krishna’s matte indigo-blue skin and youth depiction fit the bound contract. For warm-brown human skin, native 16×16 skin-only patches on Vyomāsura’s cheek `(1445,445)` and upper arm `(1520,540)` have median R−B values of **153** and **155** (median RGB 204, 115, 51 and 209.5, 117, 55). The prominent face and arm visibly read copper-orange, not warm brown. Both measurements exceed the captain’s approximately 140–145 tolerance, so this is a genuine, visible character-palette defect.
- **Verdict: needs-fix.** Redraw Vyomāsura’s exposed skin to read warm brown and fall within the bound R−B tolerance, then obtain a new independent checksum-bound review.

## Verification record

Commands and checks used:

1. `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d071-review-d/expected.sha256'` — all four candidate lines returned `OK`.
2. A Python SHA-256 comparison of each frozen contract file against its supplied expected value — all 12 returned `OK`; the actual values are listed above.
3. A checksum list was generated programmatically from the reference-map entries for stanzas 2, 7, 8 and 9, then checked with `sha256sum -c`; all four reference photos returned `OK`.
4. `identify` confirmed candidate dimensions. `view_image` was used for each full native image and mapped photo. `magick -crop` produced only focused scratch crops under this worktree’s `.review-scratch/d071/`; no candidate or reference input was modified. ImageMagick pixel output plus a Python median calculation supplied the skin-only R−B samples.
5. `date -u +%Y-%m-%dT%H:%M:%SZ` was run separately for each image after its visual inspection; the distinct results are recorded beside each candidate.

I found no unresolved captain choice in this review. The pending captain art approval remains the standing project state; this report neither raises nor grants that approval. My captain-call inventory for this review is empty.
