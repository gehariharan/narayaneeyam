# D056 independent landscape review A — Narayaneeyam dasakam 56

Reviewer: crewmate `d056-review-a` (independent; did not read any existing D056 review, visual-review record, producer review file or note, or the producing task's status/evidence files).
Scope: read-only visual review of the 10 selected landscape candidates. No project file, approval manifest or image was changed. **All artwork stays unapproved; nothing in this report confers artwork approval.**

Summary of verdicts (each holds only for the exact SHA-256 listed):

| Stanza | Version | Verdict | Main reason |
|---|---|---|---|
| 1 | v005 | **needs-fix** | Krishna's right foot shows 4 toes; devas are saturated orange-gold (face R−B 203–208), not warm brown; Kaliya reads as five separate cobras with two separate coil bodies |
| 2 | v005 | **pass** | — |
| 3 | v008 | **needs-fix** | Ochre vertical tilak stroke on Krishna's forehead; Kaliya recoloured to tan/ochre with leopard-like spots instead of contract dark indigo-green |
| 4 | v002 | **needs-fix** | Large pale halo disc behind Krishna (not in contract; plan treats halo as a forbidden addition) |
| 5 | v002 | **needs-fix** | Same halo disc behind Krishna |
| 6 | v002 | **needs-fix** | Same halo disc behind Krishna |
| 7 | v003 | **pass** | — |
| 8 | v003 | **pass** | — |
| 9 | v007 | **pass** | — |
| 10 | v002 | **pass** | — |

Result: 5 pass, 5 needs-fix, 0 uncertain.

---

## 1. What I did

1. Generated the expected-hash lists by script from the operational brief (`grep -oE` over the brief message, not retyped) and ran `sha256sum -c`:
   - `.review-scratch/cand.sha256` (10 candidates) — all `OK`.
   - `.review-scratch/contract.sha256` (7 contract files) — all `OK`.
2. Read the frozen plan, series bible, all five character contracts, `content/sources/d056/reference-map.json`, `intake/D056/photo-captions.txt` and `content/daskams/d056.json` (stanza romanisation + caption commentary).
3. Confirmed the 10 numbered reference photos in the slot-11 intake are byte-identical to the OneDrive copies (`/home/gehariharan/OneDrive/Pictures/Narayaneeyam Studio/intake/D056/001.jpg`–`010.jpg`). Their hashes also match the hashes in `reference-map.json`. I viewed each reference photo next to its candidate.
4. For each candidate: I viewed the full image at native resolution (all are about 1670×941). Then I made my own point-sampled enlargements (250–1000%) of faces, foreheads, hands, feet, torsos, groups, creature anatomy and the four corners. I counted digits on every visible open hand and foot of the main figures, and measured skin with skin-only patch medians. To verify placement, I drew each sampling box onto a scratch copy and re-sampled any box that hit jewellery, cloth or background.
5. Every crop, mark-up and scratch file was written only under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/.review-scratch/`. The crop script refuses any output path outside that directory or containing `/artifacts/` or `/intake/`. Inputs were only read by `magick … -crop … <explicit output>`, and `mogrify` was never used.

Tools: ImageMagick 7 `magick` (crop, point resize, `rgb:-` export), Python 3 `statistics.median` for the patch medians (run with `-I`), `sha256sum`.

## 2. Contract and source file hashes (actual, as read)

| File | SHA-256 | vs expected |
|---|---|---|
| `/home/gehariharan/firstmate-narayaneeyam-mate/data/d056-production/review-contract-a/art/plans/d056.json` (FINAL plan) | `357185edbecc0dafbda050d67e5a696f469fbacc2cb5e13a6ff8c00ad1f520b7` | match |
| `…/review-contract-a/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` | match |
| `…/review-contract-a/art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` | match |
| `…/review-contract-a/art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` | match |
| `…/review-contract-a/art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` | match |
| `…/review-contract-a/art/bible/characters/d056-kaliya/character.json` | `39c53d882b334b1bfb76b600b8958fe05e374387dde49fdf83d3fb6abc15c7b2` | match |
| `…/review-contract-a/art/bible/characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` | match |
| slot-11 `content/sources/d056/reference-map.json` | `ac99f403b5dcdce2c3666aa59dedb12dcde6784dc26185d923464b5796e32daf` | recorded |
| slot-11 `intake/D056/photo-captions.txt` | `002f7a485e56688cbb50e94bcc77e48cbcc7c84f96474b5fafad052cb71e3d36` | recorded |
| slot-11 `content/daskams/d056.json` (read for stanza mapping) | `b195d3d4d75faca0a46b7362f59abbc0cee07d8dbfcd0dc27f63ae6266983fcb` | recorded |

Reference mapping: the plan and `reference-map.json` map `intake/D056/NNN.jpg` to stanza N for N = 1–10. There are no second pictures and no gaps, and `nostanza-01/02.jpg` stay unmapped. Plan disclosures: #1, #3 and #4 partially align; #2 and #5 conflict with the canonical verse; #7 is an unusable text screenshot; #8, #9 and #10 are partial or symbolic. Canonical Sanskrit governs.

Skin metric: median over a skin-only patch of (R − B) for warm-brown skin (guide below about 120), and of (B − R) for Krishna (plan: at least 40). All coordinates are in candidate pixels as (x, y), with patch size W×H at +X+Y.

---

## 3. Per-candidate findings

### Stanza 1 — `artifacts/d056/s001/landscape/candidate-v005.png`
- Verified SHA-256: `4426dac4da1c17045f9a02e2c2c8a2352eff3099a6361f5dc55709d2bf515072` (1672×941)
- Review completed: 2026-11-27T22:51:08Z
- **Anatomy:** Krishna has one face, two attached raised arms and two attached legs in a wide dancing stance. Kaliya has five cobra heads in a row. Each head rises from the water on its own separate neck. There is a separate coiled body on the far left (x≈40–300, y≈640–860) and another on the far right (x≈1330–1600, y≈680–860). No continuous body joins the hoods below. The plan's composition requires "One continuous serpent body remains below the hoods", and the Kaliya contract requires "One connected serpent body and one coherent neck/head structure… no duplicated serpent body". As painted, a viewer sees a row of five separate cobras rather than one many-hooded serpent king. → defect.
- **Faces:** Krishna's face is serene and youthful, with eyes closed. Earrings swing with painted motion arcs, as stanza 1 requires. The four devas have distinct, well-formed faces. On Krishna's forehead, just under the hairline at (836–840, 106–113), there is a tiny reddish-brown fleck about 3×6 px. It is barely visible at full size. I note it as an undisclosed mark that the fix should remove, but I do not treat it as the decisive defect.
- **Hands/feet (counted):** left hand: thumb + 4 fingers. Right hand: thumb + 4 fingers. Left foot on the 2nd hood (≈505–645, 620–710): 5 toes. **Right foot on the 4th hood (≈950–1100, 680–780): 4 toes only** — big toe plus three, and the outer contour closes with no fifth toe. The foot is about 100 px wide and in the centre foreground, so a viewer of the full image can see it. → defect. Deva hands: each holds a stick and rests one hand on a drum; I saw no malformation at their scale.
- **Clothing and cast:** Krishna wears a yellow dhoti, a red-orange shawl, a low gold band and one peacock feather, with a bare upper torso (ordinary dress). Four devas sit on clouds with two arms each and two-headed drums; the cast is complete. Their crowns are tall, conical, tiered kiritas (observation against "modest crowns"). Each deva also has a small forehead dot, which the deva contract does not address (observation).
- **Text/signature artifacts:** none in the corners, waves, clouds or foliage.
- **Scene/reference fidelity:** The dance on the hoods, the swinging earrings and the distant deva drummers are all present. As the plan instructs, the source photo's halo, forehead mark, heavy jewellery and cinematic light are omitted.
- **Character/deity contract:** Krishna skin: cheek B−R 113, chest 113, arm 113 (`20x16+850+150`, `30x30+800+300`, `20x20+610+215`), which is deep indigo. **Deva skin: deva 1 face R−B 206, chest 189; deva 2 face 203, arm 158; deva 3 face 204, arm 209; deva 4 face 208** (`14x14+204+165`, `14x12+183+225`, `14x12+410+155`, `14x14+355+215`, `14x14+1320+120`, `12x12+1380+180`, `12x12+1520+150`). Median RGB is about (250,156,42), which reads as saturated yellow-orange or golden, not warm brown. The devas contract requires "warm brown pigment", and the plan sets a guide of R−B < 120. A viewer sees orange-gold figures. → defect.
- **Verdict: needs-fix** — (1) right foot has 4 toes (≈950–1100, 680–780); (2) devas are rendered orange-gold, R−B 158–209 (all four deva figures, ≈100–560 × 80–330 and ≈1180–1660 × 50–310); (3) Kaliya is drawn as five separately-necked cobras with two separate coil bodies, not one continuous serpent (whole lower band, y≈600–941). The forehead fleck at (836–840, 106–113) should also be cleared.

### Stanza 2 — `artifacts/d056/s002/landscape/candidate-v005.png`
- Verified SHA-256: `8f7c1d086c9a8cc98c50299accbf9e1e138f0d487ca741ea613464bbabaee7f6` (1670×942)
- Review completed: 2026-11-27T22:51:45Z
- **Anatomy:** Krishna has one face, two arms raised to the front and two legs: the left leg is planted, the right knee is raised and stepping. Kaliya shows four raised cobra hoods plus one hood pressed down under Krishna's left foot. All of them join one coiled body that loops continuously through the water (≈60–1450, 560–900). The serpent reads as one serpent, and nothing is detached.
- **Faces:** youthful and calm, with the eyes open and turned toward the hands. The forehead is bare (checked at 300%).
- **Hands/feet (counted):** left hand: thumb + 4 fingers. Right hand: thumb + 4 fingers, with clear separation (10 digits). Left foot on the lowered hood: 5 toes. Right foot on the raised hood: 5 toes.
- **Clothing and cast:** yellow dhoti, red-orange shawl, low band, one feather, and ordinary ornaments (earrings, beaded necklace, bangles, anklets, a waist medallion). No other figures.
- **Text/signature artifacts:** none.
- **Scene/reference fidelity:** Krishna steps from a lowered hood onto a raised one with his hands up in a clap. Observation: the palms are a few pixels apart rather than touching, and the right palm faces the viewer, so the clap reads as about to happen. The river carries broad red-ochre bands, although stanza 2 does not name blood (that is stanza 3); this is a palette observation. The source photo's extra arms, tall crown, mark and beams are omitted, as the plan instructs.
- **Character/deity contract:** Krishna B−R: cheek 68, chest 66, shin 69. Kaliya is matte green and blue-green with ochre belly scales, as the contract specifies.
- **Verdict: pass** (observations only: the clap stops just before contact; there is red banding in the river).

### Stanza 3 — `artifacts/d056/s003/landscape/candidate-v008.png`
- Verified SHA-256: `345d3e42fa5ce659f9cfff418a346f8afe9cb779009d1028011bb437966f915f` (1670×942)
- Review completed: 2026-11-27T22:52:50Z
- **Anatomy:** Krishna stands frontally with both feet on top of the serpent's coils. Below them, eight hoods droop forward in a fan, with eyes closed and no fangs, reading as exhausted. There are three naga wives, each with one human upper body joined under her sari to her own spotted serpent tail. Each tail coils separately: wife 1 at ≈60–330 × 520–690, wife 2 at ≈120–460 × 690–900, wife 3 at ≈1270–1640 × 640–870. Nothing is fused or detached.
- **Faces:** Krishna's eyes are lowered and he smiles gently. **His forehead carries a vertical ochre tilak stroke** about 2–3 px wide and 12 px tall at (865–868, 104–118). It is clearly visible in the 300% face crop and visible at native size on the blue forehead. The Krishna contract says "no forehead tilak or mark; keep the forehead plain and smooth". → defect. The three wives have distinct faces looking up in devotion.
- **Hands/feet (counted):** Krishna's left hand (open, palm up): thumb + 4. Right hand: thumb + 4. Left foot: 5 toes. Right foot: 5 toes. The wives' hands are joined in anjali, with digits clean at their scale.
- **Clothing and cast:** Krishna wears a yellow dhoti and a red-orange shawl, with the band in the style of an ornate beaded diadem (observation). The wives wear blouses and saris with small visible midriffs, which is ordinary traditional dress. On the far bank (≈1440–1600, 250–320) there is a miniature group of 4–5 villagers, two cows and a hut. These are miniature-scale observations, not called for by the plan.
- **Text/signature artifacts:** none in the corners, water or foliage.
- **Scene/reference fidelity:** The exhausted hoods, the wives surrendering at Krishna's feet and the red river are all present. Observation: the whole river is painted a saturated red-brown, rather than the plan's "subtle red-ochre current in otherwise dark river water". There is no gore and no visible wound. The image also has a softer, filtered or textured finish than the matte mural norm (observation).
- **Character/deity contract:** **Kaliya is painted tan/ochre with dark leopard-like rosette spots.** The Kaliya contract specifies "One continuous dark indigo-green serpent body… matte green, deep blue-green and muted earth-ochre scales… keep the king recognizable as one serpent across the six scenes". The same serpent is green in stanzas 1, 2, 4, 5 and 6, so the colour change is obvious to a viewer of the series. → defect (creature rendered in a clearly different colour from its contract). Krishna B−R: face 105, chest 132, shin 132. Wives' skin R−B: w1 cheek 127, w1 arm 125, w2 cheek 126, w2 arm 107, w2 midriff 120, w3 cheek 129, w3 arm 124 (`10x10+367+310`, `10x14+348+465`, `10x10+513+490`, `10x14+506+620`, `14x8+470+655`, `10x10+1300+415`, `10x14+1325+590`). Median RGB is about (166,93,39). This is a medium sienna brown that reads as natural warm brown, not orange, so a viewer would not see orange skin. The measurement is 4–9 above the guide (observation, not a defect on its own).
- **Verdict: needs-fix** — (1) forehead tilak stroke at (865–868, 104–118); (2) Kaliya recoloured tan/ochre and leopard-spotted (whole serpent mass ≈470–1290 × 560–860) against the indigo-green contract. Observations: the river is fully red rather than subtly tinted; wives' R−B is 124–129, slightly above the guide but visually warm brown.

### Stanza 4 — `artifacts/d056/s004/landscape/candidate-v002.png`
- Verified SHA-256: `5b18cccf4d4c080eb03578a1b79e0905d2af86e213ad180dd7797691d90feb48` (1671×941)
- Review completed: 2026-11-27T22:53:45Z
- **Anatomy:** Krishna stands on a rock with one face, two arms and two legs. The three wives each have one face, two arms and one green serpent lower body descending into the water (separate, not fused). Kaliya has one body coiled through the water. From one neck base fan seven hoods behind and one lowered head in front, with eyes closed in submission. He reads as one serpent.
- **Faces:** Krishna's face is calm with an open gaze, and the forehead is bare (checked at 200%). Wife 1 differs in pose and angle. **Wives 2 and 3 have near-identical faces**: same profile, same serpent crest ornament and same earrings, differing only in blouse colour and small lip and eye differences (side-by-side crop). Observation; it is close to the contract's "do not clone faces" line, but they are not pixel clones.
- **Hands/feet (counted):** Krishna's out-stretched hand: thumb + 4 (foreshortened). Hand at side: thumb + 4. Front foot: 5 toes. The back foot is in side view, showing the big toe and two toe separations, which fits the turned angle; nothing wrong is visible. The wives' anjali hands are clean.
- **Clothing and cast:** Krishna wears a yellow dhoti and a long red-orange shawl. His ornaments are a double necklace, a long beaded chain, armlets, bangles and a waist medallion, which is traditional ornament, not palace regalia (observation). The wives wear modest blouses and saris with garlands. There are no sages or extra narrators.
- **Text/signature artifacts:** none. The "S"-shaped swirls on the backs of the hoods are decorative hood markings with no letter-like form.
- **Scene/reference fidelity:** The wives praise a calmly listening Krishna beside the subdued Kaliya. The source photo's flute is omitted, as the plan requires.
- **Character/deity contract:** **A large flat pale cream disc stands directly behind Krishna's head and shoulders (≈1240–1515 × 25–300)** and reads unmistakably as a halo. Neither the Krishna contract nor the stanza 4 plan entry discloses a halo. The plan's chapter-level reference mapping explicitly classes a halo as a "forbidden" addition (image #1 "adds forbidden halo…"). It dominates the upper right of the frame, so every viewer sees it. → defect (an undisclosed element on the character that the plan treats as forbidden). Krishna B−R: face 82, arm 97. Wives' R−B: w1 cheek 119, arm 113; w2 cheek 116, arm 114; w3 cheek 118, arm 113 — natural warm brown.
- **Verdict: needs-fix** — halo disc behind Krishna at ≈1240–1515 × 25–300. Observation: wives 2 and 3 have near-identical faces.

### Stanza 5 — `artifacts/d056/s005/landscape/candidate-v002.png`
- Verified SHA-256: `296ff007a3db13b1424de06d921888aaab6b127192d1300c34f5178b082e66d4` (1672×941)
- Review completed: 2026-11-27T22:54:30Z
- **Anatomy:** Krishna stands on the grassy bank, well clear of the serpent, with one face, two arms and two legs. Kaliya's five hooded heads on necks merge into one body that bows toward Krishna. A long serpent body loops behind the wives (≈1190–1672 × 280–520) and stays attached behind the figures; it is not detached. The three wives each have their own green tail curling separately in the water.
- **Faces:** Krishna's face is gentle and compassionate, and the forehead is bare (checked at 200%). The wives' faces are distinct, although wives 2 and 3 are similar in profile (observation).
- **Hands/feet (counted):** raised abhaya hand: thumb + 4. Out-stretched hand: thumb + 4. Front foot: 5 toes. Back foot in side view: big toe plus partial toes, consistent with the angle. The wives' anjali hands are clean.
- **Clothing and cast:** Krishna is dressed as the contract specifies. The wives wear blouses and saris, and wife 2 shows a small midriff (ordinary traditional dress). One of Kaliya's heads carries a tiny ochre crest-gem (observation).
- **Text/signature artifacts:** none.
- **Scene/reference fidelity:** Krishna has lifted his feet off Kaliya, who bows in surrender while the wives pray. This correctly avoids the source photo's standing-on-Kaliya pose, which the plan discloses as a direct mismatch.
- **Character/deity contract:** **Pale halo disc behind Krishna's head (≈185–480 × 30–290)**: the same defect and rationale as in stanza 4. Krishna B−R: face 70, chest 62, arm 60. Wives' R−B: w1 cheek 109, arm 108; w2 cheek 109, arm 106; w3 cheek 108, arm 107 — natural warm brown. Kaliya is matte green, as the contract specifies.
- **Verdict: needs-fix** — halo disc behind Krishna at ≈185–480 × 30–290. Every other area is clean.

### Stanza 6 — `artifacts/d056/s006/landscape/candidate-v002.png`
- Verified SHA-256: `9ea8f066634d63288dc46c3d8232a8c70e1f76db520e026ff2fa72562757082d` (1672×941)
- Review completed: 2026-11-27T22:55:34Z
- **Anatomy:** Krishna stands on a rock with one arm extended toward the island and the other hand on his hip; he has one face, two arms and two legs. Kaliya has one long body undulating across the river (≈340–1470 × 600–810), rising at the right into three heads that face the island. Their broad flat necks read as hoods in profile, though no flared hood front is shown (observation). The three wives each rise on their own tail. At 350% the tails pass behind Kaliya's body, separated by its contour line (junctions ≈500–740 × 620–760 and ≈780–1020 × 600–740). At a glance they look as if they ride on his back, but they are not fused (observation).
- **Faces:** Krishna's face is calm. On his forehead there is a faint mauve 1-px diagonal line about 10 px long at (343–347, 220–232). It has very low contrast (no pixel there has R > B) and is not legible as a mark at native size. I record it as an observation that the fix should clean, not as a defect. The wives' faces are distinct.
- **Hands/feet (counted):** out-stretched hand: thumb + 4. Hand on hip: thumb + 4. Front foot: 5 toes. Back foot in side view: partial toes, consistent with the angle.
- **Clothing and cast:** dress as the contract specifies, with ordinary ornaments. The wives wear modest blouses and saris. There is a moon in the sky and a palm island at the upper right (≈1180–1670 × 100–290).
- **Text/signature artifacts:** none.
- **Scene/reference fidelity:** Krishna directs the serpent family to a distant ocean island and they depart together; there is no Garuda. This matches the plan and the source's departure cue.
- **Character/deity contract:** **Pale halo disc behind Krishna's head (≈185–420 × 115–355)**: the same defect and rationale as in stanza 4. Krishna B−R: face 65, chest 69, arm 70. Wives' R−B: w1 cheek 108, w2 cheek 118, w2 arm 119, w3 cheek 115 — warm brown.
- **Verdict: needs-fix** — halo disc behind Krishna at ≈185–420 × 115–355. Observations: Kaliya's heads lack frontal hood flare; the wives' tails disappear behind Kaliya's body; there is a faint forehead line.

### Stanza 7 — `artifacts/d056/s007/landscape/candidate-v003.png`
- Verified SHA-256: `53ae37e9083fb69f92960336aa6aadc5e70dd50c66a8511672b19429df90c1b9` (1670×941)
- Review completed: 2026-11-27T22:56:42Z
- **Anatomy:** Krishna and an elder gopa embrace. I traced both of Krishna's arms. The right arm passes behind the elder's neck and its hand is hidden. The left forearm crosses to a blue hand on the elder's shoulder, and the elder's brown hand grasps that forearm. All limbs connect and there are no extra hands. The two other gopas on the left and one on the right each have two arms. Two cows are present.
- **Faces:** Five distinct faces: Krishna; a white-haired elder; a bearded gopa with a hair-knot; a curly-haired, moustached gopa; and a turbaned young gopa. The painted tear streaks match "tearful joy". Krishna's forehead is bare (checked at 250%).
- **Hands/feet (counted):** Krishna's visible hand on the shoulder shows 4 fingers, with the thumb hidden behind the shoulder. Elder's hand on Krishna: thumb + 4. Bearded gopa: two open hands, each thumb + 4. Moustached gopa: anjali, clean. Turbaned gopa: two open hands, each thumb + 4. Krishna's right foot: 5 toes. His left foot in three-quarter view: big toe + 3 visible, with the little toe hidden by the angle. Nothing wrong is visible, so this is an observation. Gopa feet at the bottom: right gopa's front foot 5 toes; others partly hidden by cloth.
- **Clothing and cast:** Krishna wears gifted red-gem necklaces and gem armlets, which is restrained painted ornament matching "gems offered by the naga wives". The gopas wear simple dhotis and shawls in cream, olive and maroon with bare upper torsos (ordinary traditional dress).
- **Text/signature artifacts:** none.
- **Scene/reference fidelity:** It is evening on the Yamuna bank and the gopas welcome Krishna with tearful joy, all present. The source (#7) is a text screenshot with a blurred inset, a deviation the plan discloses; I confirm that no screenshot or text was reproduced. Observation: the dusk sky is mauve-purple with orange clouds, which is a local palette drift from the series' mineral family.
- **Character/deity contract:** Krishna B−R: face 62, arm 65, chest (shaded) 42. Gopa R−B: elder cheek 92, arm 95, back 96; bearded hand 95; moustached cheek 80, arm 98; turbaned cheek 94, arm 92 — natural warm brown.
- **Verdict: pass** (observations: purple dusk sky; turned left foot shows 4 toes because of the angle).

### Stanza 8 — `artifacts/d056/s008/landscape/candidate-v003.png`
- Verified SHA-256: `af5d290cf70d1ce4fb980170c6c8b803db4ce957d1a678d01557308419933e08` (1670×941)
- Review completed: 2026-11-27T22:57:35Z
- **Anatomy:** Krishna reclines against a tree with one face, two arms and his legs under the dhoti, one foot visible. Three gopas sleep: an elder at the lower left, a turbaned bearded gopa in the middle and a moustached gopa at the right. Their limbs connect and their bodies are distinct. The moustached gopa rests his head beside Krishna's foot with his hand on it, which shows the refuge at Krishna's feet.
- **Faces:** all eyes are closed and the faces are distinct. Krishna's forehead is bare. At 1000% the only feature is faint background-texture grain, not a mark.
- **Hands/feet (counted):** Krishna's hanging hand: thumb + 4. His hand on the ground: 4 fingers, with the thumb under the hand. His visible foot: 5 toes. The gopa's hand on Krishna's foot: 4 fingers, with the thumb hidden. Moustached gopa's foot at the bottom right: 5 toes. The turbaned gopa's foot is in side view, consistent.
- **Clothing and cast:** simple dhotis and shawls; the gopas wear prayer-bead necklaces; ordinary dress.
- **Text/signature artifacts:** none.
- **Scene/reference fidelity:** It is deep indigo night, the gopas sleep on the riverbank taking refuge at Krishna's feet, and there is a line of forest fire. The blue shafts in the source photo are not copied. Observations: the fire runs as one band along the far bank (≈0–1670 × 250–330) rather than encircling the clearing; the flames are bright orange-yellow rather than restrained ochre.
- **Character/deity contract:** Krishna B−R: face 70, arm 66, chest (shaded) 46. Gopa R−B: elder cheek 65, shoulder 98; turbaned cheek 81, back 95; moustached cheek 95, back 97 — warm brown.
- **Verdict: pass** (observations: the fire sits only on the far bank; the flames are bright).

### Stanza 9 — `artifacts/d056/s009/landscape/candidate-v007.png`
- Verified SHA-256: `10fa83940c234482cfbf8e4a668d0476b1f5af0333bff85ae1a499cb72004812` (1670×942)
- Review completed: 2026-11-27T22:58:10Z
- **Anatomy:** Krishna sits cross-legged on a rock with one face, two arms resting on his knees and two legs. Three awakened gopas kneel at the right: a bearded gopa reaching out with both hands, a turbaned white-bearded elder cupping one hand to his mouth with the other at his chest, and a moustached gopa in anjali. All limbs connect.
- **Faces:** Krishna's mouth is open and composed, with the forehead bare. The gopas have open, crying mouths and distinct faces.
- **Hands/feet (counted):** Krishna's left hand on the knee: 4 fingers, thumb on the far side. Right hand: thumb + 4 (partly overlapped). Visible foot: 5 toes. Bearded gopa: two open hands, each thumb + 4. Elder: cupped hand thumb + 4; chest hand clean. Moustached gopa: anjali, clean. The gopa feet at the bottom are partially covered; the visible toes are well formed. A small outlined shape by the shawl end at about (110–135, 775–792) is a rock pebble, not anatomy.
- **Clothing and cast:** ordinary dhotis and shawls.
- **Text/signature artifacts:** none in the corners, flames or ground.
- **Scene/reference fidelity:** One continuous curling stream of fire travels from the burning forest into Krishna's open mouth while the awakened gopas cry for help, under a dark indigo sky with no rays. This is clearer than the source photo, which the plan discloses as incomplete. Observation: the fire is very large and saturated orange-yellow, filling the upper right, rather than "restrained painted ochre".
- **Character/deity contract:** Krishna B−R: face 73, chest 70, arm 74. Gopa R−B: bearded forehead 111, back 107, forearm 112; elder cheek 117, hand 112, arm 112; moustached cheek 116, upper arm 122 and 117, hand 114. Only one patch, the moustached gopa's upper arm (`14x14+1530+580`), exceeds 120, by 2. All read as natural warm brown, not orange.
- **Verdict: pass** (observations: the fire is not restrained; one skin patch is at R−B 122).

### Stanza 10 — `artifacts/d056/s010/landscape/candidate-v002.png`
- Verified SHA-256: `0acc98152e46b62e934115aa6f52874cc9aa75b085e429f7e261ecd37e75f84e` (1671×941)
- Review completed: 2026-11-27T22:59:04Z
- **Anatomy:** One Krishna sits on a rock with his chin on one hand and the other hand on his knee; one face, two arms (traced) and two legs. Three gopas: a moustached speaker gesturing, a turbaned bearded gopa behind with hands clasped low, and a young gopa in anjali. All limbs connect.
- **Faces:** Krishna's face is calm, listening and gently smiling, with the forehead bare (checked at 250%). The gopas' faces are distinct.
- **Hands/feet (counted):** The hand under Krishna's chin is a foreshortened, curled fist with no individual digit wrong (observation). Hand on the knee: 4 fingers, with the thumb on the far side. Front foot: 5 toes. Rear foot: partly hidden behind the front foot, with 3 nails visible (observation). Speaking gopa: open hand thumb + 4, chest hand clean. Turbaned gopa: clasped hands, clean. Young gopa: anjali, clean.
- **Clothing and cast:** ordinary dhotis and shawls with prayer beads.
- **Text/signature artifacts:** none.
- **Scene/reference fidelity:** It is the quiet riverbank after the fire. The gopas praise Krishna, and a small ash patch with an ochre-gold ember remnant on the ground (≈620–960 × 820–880) suggests the yellow-fire wordplay without any glow. Following the plan, the source's symbolic glowing flute close-up is not copied.
- **Character/deity contract:** Krishna B−R: face 76, chest 76, arm 74. Gopa R−B: speaker cheek 109, chest 109; turbaned cheek 109, chest 109; young gopa cheek 111, arm 109 — warm brown.
- **Verdict: pass** (observations: the chin hand is a foreshortened fist; the rear foot is partly hidden).

---

## 4. Recommendations

Re-generation targets for the producing lane (each fix needs a new ImageGen candidate and a fresh review; never edit the existing files):
1. **S1:** draw Kaliya as one continuous serpent with several hoods; give Krishna's right foot five toes; paint the devas in warm brown (R−B < 120), not gold-orange; keep the forehead free of any fleck.
2. **S3:** remove the forehead tilak; return Kaliya (and the wives' tails) to the contract's matte indigo-green/blue-green scales; reduce the river to a subtle red-ochre current. Optionally bring the wives' skin a little below R−B 120.
3. **S4, S5, S6:** remove the halo disc behind Krishna. Otherwise these three are clean. Optionally vary the near-identical faces of wives 2 and 3 in S4.

Optional, non-blocking notes for the passes: S2 clap contact; S7 purple dusk sky; S8 and S9 fire intensity and coverage.

## 5. Captain-call inventory

Empty. Every finding above is a production fix within the existing contracts, not a decision for the captain. The pending captain art approval is the standing state and is not a new decision raised by this review. All artwork remains unapproved.
