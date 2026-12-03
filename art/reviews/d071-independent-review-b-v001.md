# D071 independent landscape candidate review

## Scope and method

I independently reviewed the five selected landscape candidates against the frozen final plan and the listed series/character contracts. Each original was opened at full native dimensions, and I inspected focused crops of faces, hands, feet, torsos, the crowded or small figures, and scene details. Crop outputs are scratch-only files under `.review-scratch/` in this worktree; candidate and reference files were not modified. The candidates remain unapproved. This is an independent image review, not artwork approval.

The exact supplied checksum list passed with `sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d071-review-b/expected.sha256`: all five candidate entries returned `OK`. All frozen contracts below matched their supplied expected SHA-256 values. Candidate dimensions from `magick identify` were 1671×941 (S006), 1671×941 (S007), 1672×941 (S008), 1672×941 (S009), and 1671×941 (S010).

I used `magick -crop ... +repage <absolute scratch path>` for focused detail crops, then viewed those crops and the original candidates. For skin checks, I exported skin-only sample patches with `magick <image> -crop ... -depth 8 txt:-` and mechanically calculated the median of pixelwise red-minus-blue values. Coordinates below are in the original candidate image, with `(x,y,width,height)` notation. The appearance judgment is also stated separately because the numeric value alone is not decisive.

The reference map binds stanza 6–10 to `intake/D071/006.jpg` through `010.jpg` (reference-map lines 67–115). I visually checked the corresponding numbered photos in the OneDrive intake. The final plan explicitly discloses the reference mismatches for all five selected stanzas (plan lines 276–277, 319–320, 364–365, 408–409, and 450–451). Each disclosed deviation is present: 006 depicts Govardhana, 007 depicts a radiant four-armed cosmic deity with rays, 008 shows Vyomāsura alone, 009 depicts the Keśī episode, and 010 depicts Krishna among gopis at a meal. I judged each candidate against the canonical stanza and all other plan/contract requirements. The source mapping is documented in `content/sources/d071/reference-map.json`; chapter stanza text is at `content/daskams/d071.json:101–185`; caption entries are at the numbered headers in `photo-captions.txt` lines 36–68.

The worktree's `content/sources/d071/photo-captions.txt` is absent. Its OneDrive intake copy was present and read; its SHA-256 is recorded below. I did not inspect any existing review records, review reports, or producer notes.

## Contract and source hashes

Actual SHA-256 values for the frozen files read:

| File | SHA-256 |
|---|---|
| `art/plans/d071.json` (frozen final plan) | `e119780bebe09a17b3bc0ba9c47a39b50b913dca2845382448867d948f0ebad1` |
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

Read-only source hashes:

- `content/sources/d071/reference-map.json`: `a82e35e9835e515c0b28aef06f08d70ace5e45da0d7f847b5b3fbe4ed7052197`
- Local `content/sources/d071/photo-captions.txt`: absent (no hash available).
- `/home/gehariharan/OneDrive/Pictures/Narayaneeyam Studio/intake/D071/photo-captions.txt`: `3cde047bad68b5fd6ea57d7981f7ec232ad1d98d878e671deba16d906e4f2ab0`

## Image findings

### D071 stanza 6 — landscape candidate v002

- **Verified candidate SHA-256:** `070d0e8cba564b554fd041d13f86e7da187a24a9da4c0461563146b200e04549`
- **Finished inspection:** `2026-12-03T12:37:05Z` (UTC)
- **Anatomy:** Krishna and the three devas each have one face, two attached arms, and two legs. Limbs connect naturally; the distant fallen-horse silhouette is miniature and not treated as a defect.
- **Faces:** Faces are distinct and legible at native size; no malformed or duplicated person is visible.
- **Hands/feet:** Krishna's two clear hands each show five digits; his two feet each show five toes. The devas' visible hands show five-digit forms, including their joined prayer hands (where fingers overlap naturally); their eight visible feet show five toes each. No extra or fused digits are visible.
- **Clothing and cast:** Traditional clothing is modest. The scene has the required three distinct praising devas and Krishna, with a small fallen horse far behind. **Needs-fix:** the devas' crowns and layered neck/arm ornaments are conspicuously elaborate (not modest crowns), e.g. the left deva's high tiered crown around x=80–190,y=165–260 and the right deva's wide ornamented crown and multiple necklaces around x=1210–1400,y=100–410. The ornament density is prominent at full size and exceeds the devas contract.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or stray mark found; inspected corners, ground, and foliage.
- **Scene/reference fidelity:** The candidate shows Krishna being praised after Keśī's defeat and does not reproduce the disclosed Govardhana source mismatch. It follows the plan's calm forest-edge praise scene.
- **Character/deity contract:** Krishna is youthful, two-armed, matte indigo-blue with low band and one peacock feather; no forehead mark. Skin samples on the three devas (24×24 skin-only patches at x=185,y=390; x=370,y=350; x=1270,y=350) measured median R−B values **120, 128, and 108.5**. They read as warm brown. Krishna's painted ochre ornaments are restrained and within the stated allowance. Deva crowns/ornament are the defect above.
- **Verdict: needs-fix.** The visible regalia exceeds the expressly modest deva crown contract.

### D071 stanza 7 — landscape candidate v005

- **Verified candidate SHA-256:** `5f9aea6e0d07bfea6fc65a8927625626e9474f97f70ac503be1010704e460f07`
- **Finished inspection:** `2026-12-03T12:37:12Z` (UTC)
- **Anatomy:** Nārada and Krishna each have one face, two attached arms, and two legs; no malformed or duplicated figure is visible.
- **Faces:** Both faces are natural and distinct. Krishna's forehead has a small U-shaped namam permitted by the bound youth contract. **Needs-fix:** Nārada has a prominent white-and-orange U-shaped forehead mark centered approximately at x=390–430,y=185–220. The Nārada plan and character contract disclose no forehead mark; the mark is clearly visible on his face at full image size.
- **Hands/feet:** Nārada's joined prayer hands show five digits on each hand, with natural overlap; Krishna's open gesture hand shows five digits and his resting hand shows five visible digit ends. Krishna's two feet show five toes apiece; Nārada's one visible foot shows five toes, while the other is covered by his seated pose and veena. No digit defect is visible.
- **Clothing and cast:** Modest cream/ochre ascetic dress and a modest veena; no extra divine form or duplicate Krishna. Nārada's bare upper torso is ordinary traditional dress.
- **Text/signature artifacts:** No text, signature, logo, watermark, or stray marks found, including around the corners and ground.
- **Scene/reference fidelity:** The disclosed reference mismatch is present in photo 007 (four-armed radiant cosmic deity and rays). The candidate instead shows the required quiet meeting of Nārada and youthful Krishna; no rays or extra divine figure are present.
- **Character/deity contract:** Krishna is two-armed, youthful, matte blue, with one low band, one upright feather, and permitted U-shaped mark. Nārada is mature, calm, two-armed, with a modest veena. Nārada's skin-only patch (24×24 at x=420,y=260) measured median R−B **139** and reads as natural warm brown under the bound series amendment.
- **Verdict: needs-fix.** The undisclosed forehead mark on Nārada is a visible contract violation.

### D071 stanza 8 — landscape candidate v005

- **Verified candidate SHA-256:** `1f0f3dafdc7e3e7c2f9cae1a1d6a3b993dc22288cae6ec337259ca57f609f615`
- **Finished inspection:** `2026-12-03T12:37:18Z` (UTC)
- **Anatomy:** Krishna and Vyomāsura each have one face, two attached arms, and two legs. No disconnected, fused, or extra limb is visible. The three boys are distinct; their digits are too small to resolve at image scale, which is not a defect.
- **Faces:** Krishna, Vyomāsura, and the boys have legible, distinct faces. No malformed or duplicated person is visible.
- **Hands/feet:** Krishna's open hand toward Vyomāsura shows five digits; his hand at his waist is partly closed and shows no extra digit. Vyomāsura's reaching hand and lowered hand each show five digits. Krishna's two feet and Vyomāsura's two feet each show five toes. The boys' hands/feet are small or occluded; no visible anomaly at that scale.
- **Clothing and cast:** Boys wear modest village clothing; Vyomāsura's bare upper torso is ordinary traditional dress. **Needs-fix:** Vyomāsura's face/headband/upper-torso area (approximately x=1110–1470,y=175–440) combines a jeweled headband, large earring, layered necklaces with prominent pendants, armlets, wrist ornaments, and richly ornamented costume. The central antagonist's stacked regalia reads as palace-like and exceeds the character contract's restrained crown/headband and muted garments; this is obvious at full size.
- **Text/signature artifacts:** No text, signature, logo, watermark, or stray mark found, including ground and corners.
- **Scene/reference fidelity:** The disclosed source mismatch is present: photo 008 depicts Vyomāsura alone. The candidate follows the stanza and plan by showing him approach Krishna and boys at hide-and-seek in a forest.
- **Character/deity contract:** Krishna is a two-armed, youthful, matte blue cowherd with the permitted small U-shaped mark. Vyomāsura has one face and ordinary two-arm form. His skin-only patch (24×24 at x=1190,y=250) measured median R−B **131** and reads as warm brown. The excessive regalia is the contract failure.
- **Verdict: needs-fix.** Vyomāsura's prominent layered, jeweled regalia exceeds the restrained character design.

### D071 stanza 9 — landscape candidate v004

- **Verified candidate SHA-256:** `53d3a279760e87089bbba6cdb7e5378b4d3bd55476681e7515db9159a2db1ed6`
- **Finished inspection:** `2026-12-03T12:37:28Z` (UTC)
- **Anatomy:** Krishna and Vyomāsura each have one face and two attached arms; their visible limbs connect naturally. No duplicate/fused person or malformed face is visible. The boys and cattle inside the cave are small but distinct.
- **Faces:** Krishna and Vyomāsura have legible faces; the three visible cowherd boys and two cattle in the cave remain distinct. No duplicated face is visible.
- **Hands/feet:** Vyomāsura's two splayed hands each show five digits. Krishna's two hands are gripping fabric rather than open; no extra digit is visible. Krishna's two visible feet each show five toes. One Vyomāsura foot is visible with five toes; his other foot is covered by the prone pose and clothing. Small cave figures' digits are not resolvable at image size and show no visible defect.
- **Clothing and cast:** Modest garments; Vyomāsura's bare upper torso is ordinary traditional dress. The cast includes the required boys and cattle inside the cave.
- **Text/signature artifacts:** No text, signature, logo, watermark, or stray marks found in the ground, water, or corners.
- **Scene/reference fidelity:** The disclosed source mismatch is present in photo 009 (Keśī rather than the Vyomāsura cave rescue). The candidate shows a cave opening, a single separate blocking stone, boys and cattle visible in the cave, and Krishna subduing Vyomāsura outside; it follows the plan without gore.
- **Character/deity contract:** Krishna is two-armed, youthful, and matte blue. Vyomāsura is one-faced and two-armed. His skin-only cheek patch (18×18 at x=1425,y=420) measured median R−B **153**, above the bound amendment's approximate 140–145 ceiling. At full size, his cheek and exposed torso read copper/orange rather than warm brown. A second skin-only patch on a cave gopa (24×24 at x=275,y=340) measured median R−B **119** and reads warm brown.
- **Verdict: needs-fix.** Vyomāsura's visible copper/orange skin and measured R−B 153 exceed the human-skin contract.

### D071 stanza 10 — landscape candidate v002

- **Verified candidate SHA-256:** `6888638e8dbc28172ac372054dd3eee9e801671d7f81ad437be9226288ef9e59`
- **Finished inspection:** `2026-12-03T12:37:46Z` (UTC)
- **Anatomy:** Krishna and the three gopas have ordinary, connected limbs and distinct faces. No extra, fused, or duplicated figure is visible.
- **Faces:** Krishna and all three gopas have distinct, legible faces. No malformed or duplicated face is visible.
- **Hands/feet:** The central gopa's open gesturing hand shows five digits. Krishna's hands hold the flute; the visible grip digits are naturally grouped and show no excess. The eight visible human feet (two each for Krishna and the three gopas) each show five toes. The smaller distant cow's hooves are not treated as human digits.
- **Clothing and cast:** Modest dhotis and shawls; the central gopa's bare upper torso is ordinary traditional dress. The scene contains Krishna, three distinct gopas, and a cow in a peaceful village/forest edge; no gopi crowd or banquet is shown.
- **Text/signature artifacts:** No readable text, signature, logo, watermark, or stray mark found, including along the path and image corners.
- **Scene/reference fidelity:** The disclosed mismatch is present in photo 010, which depicts Krishna among gopis at a meal. The candidate follows the plan's general Vraja-joy scene, with three cowherd boys, village trees/path, and Krishna's flute at rest.
- **Character/deity contract:** Krishna is youthful, two-armed, matte indigo-blue, with the low band, one feather, and a small U-shaped namam allowed by the bound version-002 sheet. Gopa skin-only patch (24×24 at x=620,y=250) measured median R−B **122** and reads warm brown. Krishna's small painted ochre ornaments are within the stated allowance.
- **Verdict: pass.** No defect meeting the stated full-image threshold was visible.

## Recommendation and captain-call inventory

Regenerate S006, S007, S008, and S009 as new candidate versions, correcting only the stated contract defects while retaining the planned stanza scenes. S010 v002 passes this independent visual review for its exact checksum. No image is approved by this report.

Captain-call inventory for this review: **empty**. The pending captain art approval remains the standing state and is not a decision raised by this review; the findings above require no unresolved product or destructive-action choice.
