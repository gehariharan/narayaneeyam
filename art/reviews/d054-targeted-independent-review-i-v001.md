# Independent visual review — Dasakam 54 landscape candidates

## Scope and method

I independently reviewed the nine selected landscape candidates against the exact frozen final plan, the series bible, their referenced character contracts, the chapter text, and the mapped numbered reference photos. Each candidate was opened at native size (seven files are 1672×941; S006 and S010 are 1671×941) and in focused enlargements for faces, hands, feet, and group/creature anatomy. Crops and raw color-patch samples were written only to `.review-scratch/d054-review-i/` in my worktree. No input image, approval manifest, or project file was changed. No image was generated and no approval is conferred.

The required verification command was `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d054-review-i/expected.sha256'`. It returned `OK` for all 20 entries: the nine candidate images, the reference map, captions, and nine frozen contract files. Contract hashes below are the actual `sha256sum` output for the bytes read. Candidate verdicts are bound only to the listed candidate SHA-256 and this exact plan SHA-256.

For skin, I sampled representative skin-only patches from the native PNG with ImageMagick to raw RGB, then calculated each channel median from the patch bytes with Python's `statistics.median`. Coordinates below are native image x,y; the red-minus-blue or blue-minus-red value is calculated from those channel medians. A numeric value near the guide is considered together with how the skin reads in the full image. The scene plan gives warm human skin a guide of red-minus-blue below about 120 and Krishna deep indigo-blue a blue-minus-red of at least 40 (plan entries listed below).

## Exact contract and source bytes reviewed

| File | SHA-256 |
|---|---|
| Frozen final `art/plans/d054.json` | `49261fbee4c5e4b24a46a0f505e733c79ae576cf30897ac51ffb43aedbb74eac` |
| Frozen `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Frozen `characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| Frozen `characters/d054-cattle/character.json` | `deca33ca2cad0cfe51fd1ed7edd87ac7a960e5a89cf108465875b731fe43acc5` |
| Frozen `characters/d054-kaliya/character.json` | `825f0dfc8758c79f6f1bb4a71e51bd78a6a2987cea15899f276c997442896d9f` |
| Frozen `characters/d054-saubhari/character.json` | `be064191b42755329932b785aca466b18479b53a0c0646ac01c64faa68b5bb8e` |
| Frozen `characters/garuda/character.json` | `574f6ce4c4488129b475bf6967dd8e0219e16bb213a27212f4fd35d446755035` |
| Frozen `characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| Frozen `characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `content/sources/d054/reference-map.json` | `cc4fb8ce78c9a188736655f66a244a8235b75e54b31b1872fefa218daad86bec` |
| `intake/D054/photo-captions.txt` | `53db276f41ef496705bd0b5b1de133ee52481dac797dbb45b0c23f4bebe29490` |

## Per-candidate findings

### Stanza 1 — landscape v005

- Candidate: `artifacts/d054/s001/landscape/candidate-v005.png`; SHA-256 `c77af5c098349fa39bb03f747ea410a72236f34660761a86a726aae50fbb8a7f`; independently inspected at **2026-11-28T09:12:04Z**.
- Anatomy: Saubhari is seated with connected arms and crossed legs; Garuda's two wings are attached to one bird body, with two arms and two taloned feet. No duplicated person or animal is visible.
- Faces: Saubhari's bearded face and Garuda's hooked eagle face are distinct and readable. No malformed face is visible.
- Hands/feet: Saubhari's joined lap hands and feet do not expose separate digits. Garuda's two forward hands each show a thumb and four fingers; each bird foot shows three forward talons. No extra or fused digit is apparent.
- Clothing and cast: Saubhari's cream waist wrap and bare upper torso are ordinary ascetic dress; Garuda wears a simple ochre wrap. The only cast is the planned sage, bird, and fish shoal.
- Text/signature artifacts: None visible in the image, water, ground, or corners.
- Scene/reference fidelity: The candidate uses one continuous underwater/surface composition, with Saubhari, fish, and Garuda overhead, as required by plan stanza 1 (`art/plans/d054.json:153,162-175`). The disclosed deviation in mapped photo 001 is present: it is a split collage combining the sage and Garuda taking a fish (`reference-map.json:13-18`); the candidate does not copy that layout and follows the stanza instead.
- Character contract: The ascetic form is coherent, but the sampled skin patch at `(390,660)`, 50×50 px, has median RGB `(154,88,35)`, red-minus-blue **119**. Despite being just below the numeric guide, Saubhari's large exposed skin fields visibly read orange/terracotta in the full image, contrary to the explicit “clearly brown rather than orange” contract (`d054-saubhari/character.json:13`).
- **Verdict: needs-fix.** A viewer sees orange skin over Saubhari's face, chest, and arms (roughly x285–540, y445–790), a main figure area.

### Stanza 2 — landscape v010

- Candidate: `artifacts/d054/s002/landscape/candidate-v010.png`; SHA-256 `da82c75775c356e83806b92138931e9db4586d471fec2b6659bafeb053b02d2f`; independently inspected at **2026-11-28T09:13:29Z**.
- Anatomy: Saubhari's raised arm joins his shoulder naturally; Garuda has one bird body, two attached wings, two arms, and two bird feet. The fish hangs from Garuda's beak without visible gore. No extra or missing limb is apparent.
- Faces: Saubhari's speaking face and Garuda's eagle face are distinct and expressive; neither is malformed.
- Hands/feet: Saubhari's raised hand has five digits: the index finger extended, the thumb and three fingers folded. Garuda's side hands are relaxed rather than open; the visible bird feet have separated talons, with no extra digit apparent.
- Clothing and cast: Saubhari's cream shoulder cloth and bare upper torso are ordinary ascetic dress. Garuda's ochre drape is simple. No duplicate people or creatures are present.
- Text/signature artifacts: None visible, including the patterned bank and water.
- Scene/reference fidelity: The candidate depicts Garuda taking one fish while Saubhari curses him at the river surface, as required by plan stanza 2 (`art/plans/d054.json:193,202-215`). The disclosed deviation in mapped photo 002 is present: that reference shows only underwater meditation, without Garuda, fish-taking, or curse (`reference-map.json:23-28`). The candidate follows the canonical scene.
- Character contract: Saubhari's 45×45 px skin patch at `(300,700)` has median RGB `(158,91,42)`, red-minus-blue **116**. The patch is under the numeric guide, but face, chest, and arm skin visibly reads orange rather than the muted warm brown required (`d054-saubhari/character.json:13`).
- **Verdict: needs-fix.** The orange skin is conspicuous across Saubhari's exposed face, torso, and raised arm (roughly x140–630, y475–860).

### Stanza 3 — landscape v005

- Candidate: `artifacts/d054/s003/landscape/candidate-v005.png`; SHA-256 `5640b63dccb05c6b4d7a85d99d24e103bd9272fc455ece675ccf267b3d31f981`; independently inspected at **2026-11-28T09:13:49Z**.
- Anatomy: Kaliya's multiple raised hoods emerge from one continuous neck/body and the body enters the river; multiple hoods are intentional under the contract. Garuda has two connected wings, two clawed forelimbs, and bird legs; no detached or duplicated body part is visible.
- Faces: Garuda's hooked beak and Kaliya's separate hood faces are legible. No malformed face is visible.
- Hands/feet: Garuda's two clawed forelimbs show separated curved digits; both bird feet show separated talons. No extra or missing digit is visible at this scale. Kaliya has no humanoid limbs, as contracted.
- Clothing and cast: Garuda's simple ochre cloth does not read as elaborate regalia. The only animal cast is Garuda and the single many-hooded serpent; no duplicate person or creature appears.
- Text/signature artifacts: None visible in the patterned sky, river, offering plate, or corners.
- Scene/reference fidelity: The continuous chase into the Kalindi and offering on the bank satisfy plan stanza 3 (`art/plans/d054.json:233,242-255`). The mapped photo 003 aligns thematically with Garuda pursuing a many-hooded serpent; its prior offering theft and refuge context are supplied by the canonical scene (`reference-map.json:33-38`).
- Character contract: Kaliya reads as a single dark indigo/charcoal serpent with distinct hoods and no humanoid arms or legs (`d054-kaliya/character.json:11-17`). Garuda's broad bird body, two attached wings, hooked beak, and muted brown/ochre fields fit the provisional contract (`garuda/character.json:7-8`). No human skin patch applies.
- **Verdict: pass.**

### Stanza 4 — landscape v010

- Candidate: `artifacts/d054/s004/landscape/candidate-v010.png`; SHA-256 `483e4010aaeec768efd1d14848b06e0520eb72c6db479e5ecbb2f90c28daff7c`; independently inspected at **2026-11-28T09:14:15Z**.
- Anatomy: One youthful Krishna has two connected arms and two legs. No duplicated person or malformed limb is visible.
- Faces: Krishna's single youthful face is intact and compassionate. Tiny paint flecks on the forehead do not resolve as a separate tilak or other mark at native size.
- Hands/feet: The outstretched hand shows a thumb plus four fingers (five total); the hand over his chest shows five separated fingers. The front-facing foot shows five toes; the turned foot shows three toes from its side angle, with no missing-toe appearance.
- Clothing and cast: Yellow dhoti, muted red-orange shawl, low ochre-gold band, and one upright feather match the Krishna contract. His upper torso is bare in ordinary traditional dress. Only Krishna is present.
- Text/signature artifacts: None visible. The orange swirls are painted background ornament, not lettering or watermark.
- Scene/reference fidelity: Two separate dried trees, falling birds, dark poisoned water, and Krishna's compassionate gesture follow plan stanza 4 (`art/plans/d054.json:273,281-294`). The mapped cartoon reference shows a damaged riverbank and panel number; the candidate retains the scene idea without copying those details (`reference-map.json:43-48`).
- Character contract: Krishna's 50×50 px skin patch at `(300,250)` has median RGB `(54,68,96)`, blue-minus-red **42**, meeting the plan's minimum guide. His skin is matte blue, with a single low band and feather; the tiny forehead flecks are not a visible mark, and no halo, rays, or Kaliya appear (`krishna-vrindavan-youth/character.json:8-14,48`).
- **Verdict: pass.**

### Stanza 5 — landscape v004

- Candidate: `artifacts/d054/s005/landscape/candidate-v004.png`; SHA-256 `038065bd316c05749ea4eea2edb8ea2e68f6d6e7cbf43aaeb4dc8a73494fcc8f`; independently inspected at **2026-11-28T09:14:51Z**.
- Anatomy: Krishna, three cowherds, and the drinking herd have connected, proportionate bodies. The visible cows and calves have separate heads and bodies, with attached legs and tails; overlap at the waterline does not form fused animals. No duplicated person is visible.
- Faces: Krishna's face and the three cowherds' faces are distinct; no malformed face is visible.
- Hands/feet: Krishna's two relaxed hands each show five fingers; both feet show five toes. The foreground crouching cowherd's cupped drinking hands each show five digits; his two visible feet show five toes each. The other drinkers' lower extremities are partly hidden by the herd or frame; no wrong digit is visible.
- Clothing and cast: Muted traditional shawls and dhotis are modest; Krishna's low band and feather are correct. Krishna is present but does not drink; Balarama is absent as required.
- Text/signature artifacts: None visible in the trees, ground, water, or corners.
- Scene/reference fidelity: The hot riverbank and thirsty cowherds/cows drinking poisoned water match plan stanza 5 (`art/plans/d054.json:312` and its scene brief). Mapped photo 005 broadly aligns with the poisoned-water episode; this candidate stays with the canonical moment and excludes unsupported staging (`reference-map.json:53-58`).
- Character contract: A skin-only patch on the foreground cowherd at `(530,400)`, 45×45 px, has median RGB `(124,45,24)`, red-minus-blue **100**, and reads as deep warm brown. Krishna's skin patch at `(1100,190)`, 45×45 px, has median RGB `(53,56,96)`, blue-minus-red **43**, meeting the minimum; the visual reads deep matte indigo-blue. Cattle remain a modest, distinct supporting herd with no anatomy defect (`d054-cattle/13-16`; Krishna contract `8-14`).
- **Verdict: pass.**

### Stanza 6 — landscape v012

- Candidate: `artifacts/d054/s006/landscape/candidate-v012.png`; SHA-256 `7136f9aae0c31f68880d323af6736856d86e0f8a1724de116ae7a265abb31617`; independently inspected at **2026-11-28T09:15:22Z**.
- Anatomy: Krishna and three recovering cowherds have connected limbs and distinct bodies. The three cows have separate heads, bodies, legs, and tails; the right-edge cow is naturally peripheral. No fused or duplicated figure is visible.
- Faces: Krishna and each cowherd have separate, readable faces. No malformed face is visible.
- Hands/feet: Krishna's outstretched hand shows five digits and his hand at his chest shows five; both exposed feet show five toes each. The seated cowherd's exposed foot shows five toes; the reclining cowherd's two exposed feet show five toes each. The other folded foot is covered. No extra or missing digit is visible.
- Clothing and cast: Simple cowherd wraps are modest; bare male torsos are ordinary traditional dress. Krishna's yellow dhoti, red-orange shawl, low band, and feather fit the contract. No Balarama or Kaliya is introduced.
- Text/signature artifacts: None visible in the stream, foliage, ground, or corners.
- Scene/reference fidelity: Krishna approaches the fallen group and restores them without beams or rays; one cowherd sits up while two others are newly recovered, consistent with plan stanza 6 (`art/plans/d054.json:353` and its scene brief). Photo 006 shows the same restoration episode, in a different crowded painterly style (`reference-map.json:63-68`).
- Character contract: The gopa patch at `(770,470)`, 45×45 px, has median RGB `(90,56,37)`, red-minus-blue **53**, and reads as natural dark warm brown. Krishna's patch at `(330,280)`, 45×45 px, has median RGB `(58,89,139)`, blue-minus-red **81**. The cows meet the distinct small-herd contract (`d054-cattle/13-16`); Krishna's forehead is bare and the feather band is low (`krishna-vrindavan-youth/8-14,48`).
- **Verdict: pass.**

### Stanza 7 — landscape v014

- Candidate: `artifacts/d054/s007/landscape/candidate-v014.png`; SHA-256 `dd879a23bcf91f35220e10f6d38d1ed2e5aa1039640f800fa8fb03e7130fb314`; independently inspected at **2026-11-28T09:15:54Z**.
- Anatomy: The embrace is crowded but resolves into Krishna and three distinct cowherds. The arms crossing the group connect to shoulders/torso; no definite extra or fused limb is visible. All four faces are distinguishable.
- Faces: The three cowherd faces differ in expression and features; Krishna's face is youthful and intact.
- Hands/feet: Krishna's two shoulder-resting hands show five digits each where visible. The gopas' overlapping embrace hands are partly occluded but show no malformed or extra digit. Fully visible feet show five toes each; one foot is partly hidden by clothing and the embrace.
- Clothing and cast: Cowherd dhotis and shawls are modest, and the bare upper torsos are ordinary traditional dress. Krishna's simple band and feather are allowed; no other ornament is elaborate.
- Text/signature artifacts: None visible in the scene, ground, or corners.
- Scene/reference fidelity: Three cowherds rise and embrace Krishna, as required by plan stanza 7 (`art/plans/d054.json:394` and its scene brief). The disclosed deviation in mapped photo 007 is present: it shows Krishna playing a flute among seated boys, not the embrace (`reference-map.json:73-78`). This candidate follows the planned stanza.
- Character contract: The gopa patch at `(505,400)`, 45×45 px, has median RGB `(179,99,39)`, red-minus-blue **140**, and the exposed skin visibly reads golden-orange rather than brown. Krishna's patch at `(735,290)`, 45×45 px, has median RGB `(80,81,137)`, blue-minus-red **57**. A distinct orange vertical mark is visible on Krishna's forehead at approximately native pixels **x794–804, y121–142**, contrary to the smooth bare forehead contract (`krishna-vrindavan-youth/11-13,48`).
- **Verdict: needs-fix.** Two viewer-visible defects: orange-reading skin across the cowherds' exposed arms/chests (for example, left gopa torso around x380–650, y300–520), and the forehead mark in the pixel region above. The mark is a clear short painted stroke, not merely a low gold band or feather.

### Stanza 9 — landscape v008

- Candidate: `artifacts/d054/s009/landscape/candidate-v008.png`; SHA-256 `254e2673209fb2844798b2ee43bdc4a27d3afe88b6ff3a052a946cfffdf09fce`; independently inspected at **2026-11-28T09:16:31Z**.
- Anatomy: Krishna, two praying cowherds, and one prostrating cowherd are distinct, with connected limbs. The prostrating figure has a continuous torso and arms; no duplicated person or malformed body is visible.
- Faces: Krishna's face and each cowherd face are intact and distinct.
- Hands/feet: Krishna's raised hand has four fingers plus a thumb (five total); both feet show five toes. The prostrate gopa's two outstretched hands each show five separated fingertips; his visible feet show five toes where exposed. The other two cowherds' hands are pressed together in prayer; no digit error is visible.
- Clothing and cast: Cowherds wear simple wraps; bare upper torsos are ordinary traditional dress. Krishna wears the contracted youth costume and single feather band. The group is small and not duplicated.
- Text/signature artifacts: None visible in sky, foliage, ground, or corners.
- Scene/reference fidelity: The gopas' wonder, visible gooseflesh, prayer, and prostration before Krishna follow plan stanza 9 (`art/plans/d054.json:474,483-496`). The disclosed deviation in mapped photo 009 is present: it shows a pastoral cow-and-calf scene without the prostration or praise (`reference-map.json:93-98`). The candidate follows the canonical scene.
- Character contract: Gopa patch `(520,420)`, 45×45 px, median RGB `(188,117,59)`, red-minus-blue **129**; a second skin-only patch `(200,400)`, 45×45 px, gives **124**. Both are slightly above the plan's approximate guide, but the full image reads as tawny warm brown rather than conspicuously orange. Krishna's patch `(1230,280)`, 45×45 px, is RGB `(61,109,166)`, blue-minus-red **105**, and reads deep matte blue. His forehead is bare; the feather and band are simple (`krishna-vrindavan-youth/8-14,48`).
- **Verdict: pass.** The near-guide skin measurements are recorded rather than hidden; they do not produce orange-reading skin in this image.

### Stanza 10 — landscape v009

- Candidate: `artifacts/d054/s010/landscape/candidate-v009.png`; SHA-256 `dafe7c1d0f7f7bd57867d56c846cdb722185f92da75085dd5ee2fb6630ba0c7c`; independently inspected at **2026-11-28T09:17:05Z**.
- Anatomy: Bhattathiri sits cross-legged in prayer before Krishna; Krishna has two connected arms and legs. Two cowherds stand separately. No duplicated or malformed figure is visible.
- Faces: Bhattathiri's face is older, clean-shaven, and calm; Krishna's face is youthful. The two cowherds have separate faces. The sacred-ash bands are visible on Bhattathiri.
- Hands/feet: Krishna's blessing hand shows four fingers plus thumb (five total); his exposed foot shows five toes. The standing cowherds' visible feet show five toes each. Bhattathiri's prayer hands are pressed together; his feet are covered by the dhoti.
- Clothing and cast: Bhattathiri has a cream dhoti, sacred thread, and restrained prayer beads; his bare upper torso is ordinary traditional dress. The two cowherds wear modest wraps, and Krishna's yellow dhoti, red-orange shawl, low band, and feather are contracted. No palace-like regalia is present.
- Text/signature artifacts: None visible in the river, foliage, ground, or corners.
- Scene/reference fidelity: The prayer for protection and release from illness, with two recovered cowherds nearby, follows the devotional closing in plan stanza 10. Bhattathiri sits cross-legged rather than in the plan’s stated kneeling pose, but the prayer and beneficiary figures remain clear; I record this as a pose variation, not a missing scene element. See plan stanza 10 (`art/plans/d054.json:514,524-537`). The disclosed deviation in mapped photo 010 is present: it is a broad cattle procession, not Bhattathiri's healing prayer (`reference-map.json:103-108`). The candidate follows the planned closing scene.
- Character contract: Bhattathiri's skin-only patch `(600,400)`, 45×45 px, has median RGB `(182,107,48)`, red-minus-blue **134**; a gopa patch `(300,160)` has median RGB `(183,108,50)`, red-minus-blue **133**. Both read copper/orange across broad exposed skin instead of the required warm medium brown (`bhattathiri/character.json:19`; gopas/character.json:18). Krishna's patch `(1190,300)`, 45×45 px, has median RGB `(60,81,124)`, blue-minus-red **64**, and reads blue. His forehead is bare, with only the permitted simple band and feather (`krishna-vrindavan-youth/8-14,48`).
- **Verdict: needs-fix.** The orange-reading skin is plainly visible on Bhattathiri's face, chest, and arms (roughly x530–790, y250–650), as well as the standing cowherds' exposed skin (for example x260–500, y70–300).

## Recommendation and completion inventory

Regenerate S001 v005 and S002 v010 to make Saubhari's skin clearly brown; regenerate S007 v014 to correct both the cowherds' orange skin and Krishna's forehead mark; regenerate S010 v009 to make Bhattathiri and the gopas' skin brown. The other five selected candidates pass this independent review. Every item remains **unapproved**; only an explicit user approval may update `art/approved/d054.json`.

The captain-call inventory raised by this review is empty. The pending captain art approval is the standing state, not a decision this review raises. The report is a text report as requested; it is not an artwork approval or a producer observation.

## Evidence and source references

- Exact checksum validation: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d054-review-i/expected.sha256'` — all 20 entries `OK`.
- Native dimensions: `identify -format '%f %wx%h\n' <nine candidate paths>` — outputs recorded in Scope and method.
- Visual evidence: each listed candidate opened individually with `view_image` at its native dimensions; focused enlargement crops made using `magick <candidate> -crop <WxH+X+Y> +repage -filter Lanczos -resize <enlarged WxH> <absolute .review-scratch output>`. Skin measurements used `magick <candidate> -crop <patch WxH+X+Y> +repage -depth 8 RGB:<absolute .review-scratch patch>` and Python median calculation. All scratch paths were under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/1/narayaneeyam/.review-scratch/d054-review-i/`, outside `artifacts/` and `intake/`.
- Plan line references: stanza entries begin at `art/plans/d054.json:153` (S001), `:193` (S002), `:233` (S003), `:273` (S004), `:312` (S005), `:353` (S006), `:394` (S007), `:474` (S009), `:514` (S010). The plan skin guide is in those scene briefs; required Krishna forehead and anatomy are also in `characters/krishna-vrindavan-youth/character.json:8-14,48`.
- Series style and text/watermark constraints: `art/bible/series.json:6,34-51`. Character contracts: `characters/d054-saubhari/character.json:10-19`, `characters/garuda/character.json:7-8`, `characters/d054-kaliya/character.json:10-17`, `characters/d054-cattle/character.json:10-16`, `characters/gopas/character.json:15-25`, `characters/bhattathiri/character.json:16-25`, and `characters/krishna-vrindavan-youth/character.json:6-14,46-54`.
- Numbered reference mappings and disclosed mismatches: `content/sources/d054/reference-map.json:13-18` (001), `:23-28` (002), `:33-38` (003), `:43-48` (004), `:53-58` (005), `:63-68` (006), `:73-78` (007), `:93-98` (009), `:103-108` (010). The captions are preserved in `intake/D054/photo-captions.txt` under the verified hash above.
