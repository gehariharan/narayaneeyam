# D055 landscape candidate review — review-contract-f

## Scope and method

I independently inspected the ten selected landscape candidates against the frozen D055 plan, the bound character contracts, and the mapped numbered intake references. This report is tied to the exact plan and candidate bytes listed below. It records visual review only; it does not approve any artwork or change an approval manifest. All ten artworks remain unapproved.

I read `STUDIO.md`, the frozen plan, the chapter content, `content/sources/d055/reference-map.json`, `intake/D055/photo-captions.txt`, the frozen series bible, its bound amendment, the six character contracts, and the bound Krishna v2 contract. I reviewed each source image individually at native resolution with `view_image`, then opened focused crops/enlargements created with ImageMagick under `.review-scratch/d055-review-f/` in this worktree. No input image was modified. I checked faces, limbs, hands and feet, Kaliya's connected hood/body anatomy, clothing, forehead marks, frame edges, water/grass, and corners for readable text or signature artifacts.

Checksum command and result:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-review-f/expected.sha256'
```

All 10 candidate lines, both mapped-source metadata lines, and all 10 frozen-contract lines returned `OK`. I also checked native dimensions with `identify`; candidates are 1670–1672 × 941 pixels. Skin measurements below are medians of R−B computed from manually selected skin-only rectangular patches in the unmodified candidate pixels, using ImageMagick `-crop ... -depth 8 txt:-` parsed for each RGB value. The listed boxes use source-image pixel coordinates as `x,y,width,height`.

## Exact contract and source hashes

All contract hashes below were measured with `sha256sum` and matched the provided expected list.

| Read-only file | SHA-256 |
|---|---|
| Frozen final plan `/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-production/review-contract-f/art/plans/d055.json` | `61c0235c3c25944e5dc0d9c3234b9c8b9010ed61b42b8cfbb17f00f57c634176` |
| Series bible `/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-production/review-contract-f/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| Bhattathiri `/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-production/review-contract-f/art/bible/characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| Devas `/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-production/review-contract-f/art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| Gopas `/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-production/review-contract-f/art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| Kaliya `/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-production/review-contract-f/art/bible/characters/kaliya/character.json` | `53e4ef84c76bb42484ce7ee3d8df72acfead8d81ca6773a8fc0085be1b4dfd71` |
| Krishna youth base `/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-production/review-contract-f/art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| Sages `/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-production/review-contract-f/art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| Bound Krishna v2 `/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-production/review-contract-f/art/bible/characters/krishna-vrindavan-youth/character-v002.json` | `eb5648dd98fdedb612963d9847b95bc47bde3cca7bb9cadb3a540277d2d15454` |
| Bound series amendment `/home/gehariharan/firstmate-narayaneeyam-mate/data/d055-production/review-contract-f/art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |
| `content/sources/d055/reference-map.json` | `1cfd3ec05360a35f81b06712321eef1502db1bcdd0fa6e449179712dbac11977` |
| `intake/D055/photo-captions.txt` | `07792ec7f043ee6369ecf7246af3b8b9bd6790baf567ff10f61bc76bc3aef39c` |

The frozen plan binds the amendment and Krishna v2 via its `series_bible_ref` and `character_bible_bindings` fields. The scene entries are at plan lines 34, 86, 138, 190, 243, 295, 347, 397, 451, and 504. The reference map associates stanzas 1–10 with `001.jpg`–`010.jpg` at lines 12–113. The plan's line 22 discloses that reference 007 shows women rather than the planned gopas and that reference 008 shows the later dance and a woman rather than stanza 8's release/emergence.

## Image-specific findings

Review time for each final verdict: **2026-11-28T20:25:17Z**. Each verdict is bound only to the candidate SHA-256 in its stanza heading.

### Stanza 1 — `candidate-v008.png` — 1671 × 941

- **Candidate SHA-256:** `48b67c76fcb5d912fc902483d2273c65fdeb03adf8fc1305aa20be4defb83669`
- **Candidate path:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d055/s001/landscape/candidate-v008.png`
- **Plan/reference:** frozen plan stanza 1 (line 34); `intake/D055/001.jpg` (reference map lines 12–20). The source photo supplies the Kadamba/Yamuna story cue; the plan says not to copy its pale skin, forehead mark, jewelry, framing, or rendering.
- **Anatomy:** One full Krishna with attached arms and legs; no duplicate figure or malformed torso. The tree and Krishna both remain inside frame.
- **Face:** Youthful face is coherent and distinct; forehead is bare.
- **Hands/feet:** Raised open hand shows one thumb and four fingers. Both feet show five toe ends in the enlarged crop.
- **Clothing and cast:** Yellow dhoti and muted red-orange shawl; one figure only. Painted ochre necklace, armlet, wrist ornaments, earrings, and low band/feather remain restrained against the captain-liked identity reference; they are not palace-like regalia.
- **Text/signature artifacts:** None seen in the sky, tree, ground, water, or corners.
- **Scene/reference fidelity:** A dry, curled-leaf Kadamba canopy dominates the riverside and Yamuna is visible. This follows the Sanskrit and plan; it does not copy the reference's pale Krishna or its non-dried canopy.
- **Character/deity contract:** Deep matte indigo-blue skin, low band with one upright feather, yellow dhoti, shawl, and no forehead mark meet the bound youth contract.
- **Verdict: PASS.**

### Stanza 2 — `candidate-v005.png` — 1672 × 941

- **Candidate SHA-256:** `6f90f45b70c9607130a08aa1caad4524f1a96359d9cadff626bb1a218f807774`
- **Candidate path:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d055/s002/landscape/candidate-v005.png`
- **Plan/reference:** frozen plan stanza 2 (line 86); `intake/D055/002.jpg` (reference map lines 23–31). The reference guides the leap and turbulent water, not its jewelry or rendering.
- **Anatomy:** One airborne Krishna with one attached body, two arms, and two legs; no sequential duplicate. No extremity is cut by the frame.
- **Face:** Youthful and readable; forehead is bare.
- **Hands/feet:** Both open hands show a thumb plus four fingers. Both feet are visible and attached; the painted toe ends appear five per foot at the enlarged view.
- **Clothing and cast:** Yellow dhoti, red-orange shawl, low band and single feather; bare torso is ordinary traditional dress. No second cast member.
- **Text/signature artifacts:** None seen in the water, sky, tree, or corners.
- **Scene/reference fidelity:** Krishna leaps from the same dry Kadamba setting into broad swirling Yamuna waves, matching the plan and the reference's action cue.
- **Character/deity contract:** Deep blue youth, simple low headband/feather, and restrained painted ochre ornament are within contract.
- **Verdict: PASS.**

### Stanza 3 — `candidate-v005.png` — 1672 × 941

- **Candidate SHA-256:** `a2ebc835f4f223baf228956a89477c2926c91326da2589c6fa6248664e828c3e`
- **Candidate path:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d055/s003/landscape/candidate-v005.png`
- **Plan/reference:** frozen plan stanza 3 (line 138); `intake/D055/003.jpg` (reference map lines 34–42). The reference suggests immense weight; this image uses the plan's river cross-section and layered water symbolism rather than its glow.
- **Anatomy:** One Krishna in a broad river cutaway; limbs remain attached and no second Krishna appears. The displaced water and visible bed convey the stanza without numerals or a literal measuring device.
- **Face:** Youthful and intact; forehead is bare.
- **Hands/feet:** Both open hands show a thumb and four fingers. The left foot resolves to five toes. In the enlarged source-pixel crop of the right foot (around x 785–895, y 800–865), four toe separations are clear; a fifth may be merged into the contour. This is a visible ambiguity at the exact candidate resolution, not a confirmed extra or missing toe.
- **Clothing and cast:** Yellow dhoti and red-orange shawl; one Krishna only. No exposed skin issue or unwanted ornament.
- **Text/signature artifacts:** None seen in the water rings, riverbed, sky, or corners.
- **Scene/reference fidelity:** The swollen water, lower riverbed, and layered rings express the three-world weight motif required by the plan. It does not add a second figure or a numeric scale.
- **Character/deity contract:** Deep blue skin, youthful proportions, ordinary two-arm/two-leg form, and bare forehead fit the bound contract.
- **Verdict: UNCERTAIN — right-foot toe count is not resolvable as five at native size.**

### Stanza 4 — `candidate-v005.png` — 1671 × 941

- **Candidate SHA-256:** `5929effa59c3a8f126166212017aa5678a17881f8b96ca941e615a1c19531cfc`
- **Candidate path:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d055/s004/landscape/candidate-v005.png`
- **Plan/reference:** frozen plan stanza 4 (line 190); `intake/D055/004.jpg` (reference map lines 45–53). The photo is a close-up story cue for a many-hood serpent.
- **Anatomy:** Krishna's two arms and two legs are attached; one Kaliya body rises from the water into a joined fan of hoods. No detached hood or second serpent body is visible.
- **Face:** Krishna's face is coherent and forehead bare; the snake heads have distinct natural serpent muzzles.
- **Hands/feet:** The two visible open hands each show five digits; both feet are fully inside frame with five toe ends visible.
- **Clothing and cast:** Krishna wears the planned dhoti, shawl, low band and feather. No additional person or sexualized framing.
- **Text/signature artifacts:** None seen in the river, foliage, bank, or corners.
- **Scene/reference fidelity:** Kaliya surges across the agitated river toward Krishna but has not yet coiled around him, as required. Krishna remains on the bank.
- **Character/deity contract:** Krishna is a single deep-blue youth; Kaliya reads as one connected dark serpent with a compact hood fan. No beams or purple storm color.
- **Verdict: PASS.**

### Stanza 5 — `candidate-v004.png` — 1672 × 941

- **Candidate SHA-256:** `cb900124d1a1c1ebe3b17db0216b83f88acd34e74e4de4c19577c989af56f7a8`
- **Candidate path:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d055/s005/landscape/candidate-v004.png`
- **Plan/reference:** frozen plan stanza 5 (line 243); `intake/D055/005.jpg` (reference map lines 56–64). The photo's many-serpent cue is reinterpreted as one connected serpent king.
- **Anatomy:** The dense hood fan converges into a continuous body; no disconnected head or unrelated snake is visible. Krishna is a single small, attached figure.
- **Face:** Krishna remains identifiable with a bare forehead; visible serpent faces are serpentine, not human.
- **Hands/feet:** The raised open hand shows one thumb plus four fingers; the lowered relaxed hand has five attached digits. The left foot resolves to five toe ends. On the side-facing right foot, the farther toe separations are too small/occluded at native size to distinguish and show no visible anomaly; this remains an observation rather than uncertainty.
- **Clothing and cast:** Krishna has the yellow dhoti, shawl, and low band/feather. Ochre ornaments are within the character reference; no other human cast is present.
- **Text/signature artifacts:** None seen in the sky, water, or corners.
- **Scene/reference fidelity:** The dark mountain-like hood mass, restrained ember-like venom marks, and separate foreground Krishna follow the stanza brief. There are no projecting flames or beams.
- **Character/deity contract:** The large multi-hood form is intentional and connected as Kaliya's one body; Krishna remains a normal two-arm youth. The forehead is bare.
- **Verdict: PASS.**

### Stanza 6 — `candidate-v002.png` — 1672 × 941

- **Candidate SHA-256:** `612616b37d0037131af092467878f5733635c50874d444f68e7e9a722fa0b4ea`
- **Candidate path:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d055/s006/landscape/candidate-v002.png`
- **Plan/reference:** frozen plan stanza 6 (line 295); `intake/D055/006.jpg` (reference map lines 67–75), which cues the coils obscuring Krishna.
- **Anatomy:** Kaliya's coils pass in front and behind Krishna and connect to the serpent body. No visible human limb is detached or fused into a coil; the scene shows one serpent and one Krishna.
- **Face:** Krishna's face remains visible, youthful, uninjured, and calm; forehead is bare. Serpent heads are distinct.
- **Hands/feet:** No Krishna hands or feet are visible to count; they are intentionally concealed by the required coils. No malformed extremity is visible.
- **Clothing and cast:** Only small areas of the yellow dhoti and shawl show between coils; no other person is present.
- **Text/signature artifacts:** None seen in the sky, river, or corners.
- **Scene/reference fidelity:** The centered coils largely obscure Krishna while leaving face and indigo skin visible, as the plan specifies.
- **Character/deity contract:** Kaliya reads as one continuous connected serpent; Krishna retains one face and ordinary youth identity without visible injury.
- **Verdict: PASS.**

### Stanza 7 — `candidate-v008.png` — 1670 × 941

- **Candidate SHA-256:** `8d01cea8362c3d38cb65177e4aafd6acd0ec9495ccc0d2ac47b9aa295d15f204`
- **Candidate path:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d055/s007/landscape/candidate-v008.png`
- **Plan/reference:** frozen plan stanza 7 (line 347); `intake/D055/007.jpg` (reference map lines 78–86). **The disclosed reference deviation is present:** photo 007 depicts women, while the candidate correctly follows the canonical plan with male cowherds and boys rather than copying those women.
- **Anatomy:** Four distinct running men and three calves are visible. The men have attached arms and legs, with no duplicated or fused body. Calves have natural four-legged silhouettes. The open hand of the central runner shows a thumb and four fingers; the other visible hands are closed or too small for a digit count.
- **Faces:** The men have distinguishable hair, headwear, and facial silhouettes; no duplicate face is apparent.
- **Hands/feet:** The central runner's open hand shows five digits. Running feet remain connected and inside the composition; small toe marks on the calves are not resolved and show no visible error.
- **Clothing and cast:** Muted dhotis and shawls; bare male torsos are ordinary traditional dress. No women or Krishna appear. Skin-only patch at x=808,y=332,26×26 has RGB median (164,98,50), R−B median **114**; it reads as warm brown in the full composition, not saturated orange.
- **Text/signature artifacts:** None seen in the trembling pot, house wall, path, river, foliage, or corners.
- **Scene/reference fidelity:** The village edge, trembling pot, running male group, calves, and visible Yamuna follow the plan despite the disclosed photo mismatch.
- **Character/deity contract:** The supporting gopa group is varied and secondary to the movement; no named recurring figure is inserted.
- **Verdict: PASS.**

### Stanza 8 — `candidate-v009.png` — 1672 × 941

- **Candidate SHA-256:** `a657f9850c67ea6aa0f6c5b49751a057f155d0205e60d3d8c641288562dd49e1`
- **Candidate path:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d055/s008/landscape/candidate-v009.png`
- **Plan/reference:** frozen plan stanza 8 (line 397); `intake/D055/008.jpg` (reference map lines 89–97). **The disclosed reference deviation is present:** photo 008 shows Krishna already dancing above Kaliya with a woman; the candidate follows the stanza's release and smiling emergence and shows gopas instead.
- **Anatomy:** One Krishna rises from the water, with two attached arms and the lower body continuing into the river. Kaliya's loosening coils and raised hoods remain one connected body. The bank witnesses are distinct and no one is in the water.
- **Face:** Krishna's face reads as smiling and youthful; forehead is bare. The three gopa faces are distinct and normally formed.
- **Hands/feet:** Krishna's two open hands each show a thumb and four fingers. Feet are submerged and not visible to count. No distorted hand is visible among the bank group.
- **Clothing and cast:** Yellow dhoti and muted shawl; a small group of male gopas stands/kneels at the bank. The bare torsos are ordinary traditional dress. Krishna's painted ochre ornaments stay within the identity reference.
- **Text/signature artifacts:** None seen in the foliage, water, sky, or corners.
- **Scene/reference fidelity:** The coils visibly loosen below the smiling emergent Krishna; the gopas show alarm turning to relief. This is earlier than the later dance and matches stanza 8.
- **Character/deity contract:** One deep-blue Krishna, bare forehead, and one connected Kaliya; no woman from the mismatched reference is copied.
- **Verdict: PASS.**

### Stanza 9 — `candidate-v005.png` — 1672 × 941

- **Candidate SHA-256:** `9813c9f8379a774c1b194556760ae786533a006d0722e1825264992a04fa2504`
- **Candidate path:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d055/s009/landscape/candidate-v005.png`
- **Plan/reference:** frozen plan stanza 9 (line 451); `intake/D055/009.jpg` (reference map lines 100–108), which depicts Krishna dancing on Kaliya's hoods.
- **Anatomy:** One Krishna dances above Kaliya with two attached arms and legs; no motion duplicate or extra arm is visible. The hoods form a joined platform connected to one serpent body.
- **Face:** Youthful, coherent face and bare forehead. No malformed serpent muzzle is visible.
- **Hands/feet:** The raised open hand shows a thumb and four fingers. The planted foot shows five toe separations. The raised foot at approximately x=830–900,y=520–590 shows four clear toe separations; the fifth toe may be merged or occluded by the foreshortened angle. This is an actual unresolved digit ambiguity in the enlarged detail crop.
- **Clothing and cast:** Yellow dhoti, muted red-orange shawl, low band/feather, painted necklace/armlets/bangles and anklets. Ornament is comparable in scale and painted ochre treatment to the captain-liked identity reference; it does not read as palace regalia.
- **Text/signature artifacts:** None seen in the sky, waves, or corners.
- **Scene/reference fidelity:** Krishna dances lightly atop the rising hoods; water and posture carry the rhythm without text or light effects.
- **Character/deity contract:** A single deep-blue youth and single connected Kaliya; no unintended second figure.
- **Verdict: UNCERTAIN — the raised-foot toe count is ambiguous at native size.**

### Stanza 10 — `candidate-v008.png` — 1670 × 941

- **Candidate SHA-256:** `15a5ef49208223496021f647c432f60d22cfa241bb6751153def5c8fa06a73b5`
- **Candidate path:** `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/10/narayaneeyam/artifacts/d055/s010/landscape/candidate-v008.png`
- **Plan/reference:** frozen plan stanza 10 (line 504); `intake/D055/010.jpg` (reference map lines 111–119), a dance scene with witnesses.
- **Anatomy:** One central Krishna has two attached arms and two legs; no extra physical Krishna appears. The gopas, two sages, two devas, and lower-corner Bhattathiri are distinct figures without visible fused bodies. Each small deva shows two arms, one holding a flower bowl and one scattering flowers. Kaliya's hoods connect to one serpent body.
- **Face:** The witness faces are readable at their depicted size. Bhattathiri is older and clean-shaven. Krishna has a thin ochre stroke running from the center hairline down onto the forehead (approximately x=848–861,y=60–90); it is not a small U-shaped namam. This violates the bound forehead rule and is visible in the full scene.
- **Hands/feet:** Krishna's two open hands show a thumb and four fingers each. The standing foot and raised foot are attached; the raised foot's toe ends are crowded at native size, with no additional certain limb defect.
- **Clothing and cast:** Gopas, sages, devas, and Bhattathiri are present in the planned roles; Bhattathiri wears modest cream cloth and prays with folded hands. Human-skin patches measured: gopa chest x=105,y=353,22×22 RGB median (182,108,26), R−B **133**; deva cheek x=430,y=78,10×10 RGB median (188,110,52), R−B **131**; other deva cheek x=1287,y=78,10×10 RGB median (200,116,58), R−B **141**; Bhattathiri cheek x=151,y=637,10×10 RGB median (174,119,100), R−B **68**; sage cheek x=1434,y=370,10×10 RGB median (166,138,118), R−B **43**. The gopa and deva patches read copper-orange/ochre rather than natural warm brown in the full-frame viewing; their values are within the numerical tolerance only conditionally, and fail the appearance condition. The sage and Bhattathiri patches read brown.
- **Text/signature artifacts:** None seen in the water, sky, flower fall, ground, or corners.
- **Scene/reference fidelity:** Central dance, rejoicing gopas, watching sages, flower-showering devas, and praying Bhattathiri make one coherent scene. The inclusion of the prayer figure is the plan's small devotional witness, not a second deity.
- **Character/deity contract:** Kaliya's intentionally multi-hooded form is connected; Krishna is the single youthful deep-blue figure. The non-U forehead stroke and copper-orange gopa/deva skin are contract defects.
- **Verdict: NEEDS-FIX — remove or replace the non-U forehead stroke at the cited pixels and correct gopa/deva skin to read warm brown.**

## Recommendation and captain-call inventory

Rework the stanza 10 candidate for its forehead and witness-skin defects. Treat stanzas 3 and 9 as unresolved for their respective toe counts; do not treat either as visually cleared. The remaining seven candidates pass this independent visual gate on their exact listed checksums. These are review outcomes only, not artwork approvals.

Captain-call inventory for this review: **empty**. The pending human art approval remains the standing workflow state and is not a decision raised by this report. No captain choice is needed to resolve these evidence-based findings.
