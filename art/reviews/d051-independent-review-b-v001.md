# D051 independent visual review B: landscape candidates for stanzas 2, 4, 6 and 10

Reviewer: crewmate task `d051-review-b` (independent review, read-only).
Report written: 2026-11-27T20:09:28Z (UTC).
Scope: four repaired D051 landscape candidates, each judged against the frozen final plan, the series bible, the character contracts listed in the plan for that stanza, and the stanza's reference photo.
**All artwork stays unapproved.** This review gives no artwork approval and does not stand in for the captain's approval. Each verdict holds only for the exact SHA-256 shown.

## Summary

| Stanza | Version | SHA-256 | Verdict | Blocking finding(s) |
|---|---|---|---|---|
| 2 | candidate-v003 | `2bda8c95f10c682f5afdd4a5e96aec5b1a3425ab9f0a6425cd06ebae0f51cc85` | **needs-fix** | Krishna has no low gold band (feather is tucked into bare hair), which the contract and plan both require. Anatomy, digits and skin are clean. |
| 4 | candidate-v005 | `dfca0f75280f569ddb8d58cf3d420ddb03469eb2b41dbaa3f03985934eec5eba` | **needs-fix** | All four boys have one cloned face (same profile, eye, nose, smile and ear). The contract says "no cloned or duplicated face". |
| 6 | candidate-v004 | `90ffd1525411b85354bad42ecb48955f77f76f93db48591ef3a3a552de3efb3d` | **needs-fix** | Gold tilak on Krishna's forehead (forbidden). Krishna's skin is slate grey (B−R ≈ 8–14 against the plan's ≥ 40). Boys' skin reads orange (R−B ≈ 143–147). The four boys are stamped copies in the same stride. |
| 10 | candidate-v005 | `9bf8b567ead341e4598096d744f1c7a49e21defbc9cbd7b386334f41d0c16ea3` | **needs-fix** | The two devas are mirror copies of one figure, where the contract and plan call for distinct gods. The left deva's chest contour can read as a female bust. Boys' and devas' skin is over the R−B guide (≈ 128–140) and leans caramel-orange. |

No candidate passes. All 18 expected hashes matched, both at the start and again when the report was written.

## Method and safety

- **Hash check.** A Python script extracted every path and expected hash straight from the brief text and wrote `sha256sum` lines to `.review-scratch/sums.txt` in this worktree. I never retyped a hash. `sha256sum -c` passed all 18 lines (4 candidates, 4 references, 8 contract files, the reference map and the captions). I ran it again at 2026-11-27T20:09:28Z and it returned 18 OK.
- **Working copies.** I copied each candidate and reference into the scratch directory `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/.review-scratch/` and hashed the copies, which matched. Every crop was written there with an explicit absolute output path (`magick <copy> -crop … <scratch>/cN/<name>.png`). I edited no input file in place and wrote nothing under `artifacts/` or `intake/`.
- **Detail views.** I inspected each image at native resolution (1672×941; S006 is 1671×941). I then made enlarged crops at 2–16×, using Lanczos for reading shapes and point filtering for counting pixels. The crops covered faces, hands, feet, torsos, groups, serpent anatomy, deity heads and arms, all four corners and the bottom strip (ground, grass, water), and looked for text or signatures.
- **Skin measurement.** `.review-scratch/skin.py` crops a rectangle with ImageMagick and reports the median R, G and B and the median per-pixel R−B and B−R. I checked every patch visually in a montage. Patches that picked up an eye, contour line, cloth or background were thrown away and resampled. Only clean patches are reported below.
- **Reference photos.** I compared each candidate with its numbered photo. The OneDrive copies at `/home/gehariharan/OneDrive/Pictures/Narayaneeyam Studio/intake/D051/002|004|006|010.jpg` are byte-identical to the intake copies (`cmp`).
- **What I did not read.** I did not read anything under `artifacts/d051/reviews`, any existing review record or report, `visual-reviews.json`, producer notes, other reports under `data/`, or the producing task's status or evidence files.
  - Disclosure: one `identify` command used a glob that also printed the dimensions of other candidate versions in the same folders (s002 v001–v002, s004 v002–v004, s006 v001–v003, s010 v002–v004). I only saw their pixel sizes. I did not open or inspect them.

## Contract files read (actual SHA-256, all equal to expected)

| File | SHA-256 |
|---|---|
| `/home/gehariharan/firstmate-narayaneeyam-mate/data/d051-production/review-contract-a/art/plans/d051.json` (FINAL plan) | `6f4407e9b26f8a27cf6727bbe5c7172c73838ae86de524481bbaa0c2acae9796` |
| `…/review-contract-a/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `…/review-contract-a/art/bible/characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` (not cast in stanzas 2/4/6/10) |
| `…/review-contract-a/art/bible/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` |
| `…/review-contract-a/art/bible/characters/d051-aghasura/character.json` | `82803d614431d3ee0abba43124e81f4ed030fc3b0881a55847339a33eb8b9f0f` |
| `…/review-contract-a/art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `…/review-contract-a/art/bible/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` |
| `…/review-contract-a/art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `<slot3>/content/sources/d051/reference-map.json` | `930f31bc3a4fc017156ee92c63e938a011a26adb27bc516c5ae1660e9f0ad282` |
| `<slot3>/intake/D051/photo-captions.txt` | `24ecea4d23018284ead9c6b22d0c209a8354dda99513d21ca681efba1236ab82` |

`<slot3>` = `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam`. I also read the chapter content at `<slot3>/content/daskams/d051.json`: Sanskrit and captions for 51-2, 51-4, 51-6 and 51-10.

Contract points applied to all four candidates:
- **Krishna** (krishna-vrindavan-youth and the plan's avoid line):
  - youthful and two-armed;
  - plain forehead with no mark;
  - deep matte blue or indigo skin, with skin-only B−R of at least 40 (plan `continuity.palette_arc`);
  - yellow dhoti and muted red-orange shawl;
  - "one simple low gold band with a single upright peacock feather".
- **Cowherd boys:** "distinct child faces … varied expressions", "warm medium-brown Indian skin, clearly brown rather than orange", "no cloned or duplicated face".
- **Human skin** (plan): clearly warm brown, skin-only R−B below about 120.
- **Style:** flat matte South Indian temple mural with firm dark contours.

---

## Stanza 2: `artifacts/d051/s002/landscape/candidate-v003.png`

- **Verified SHA-256:** `2bda8c95f10c682f5afdd4a5e96aec5b1a3425ab9f0a6425cd06ebae0f51cc85` (1672×941)
- **Review time (UTC):** inspected 2026-11-27T20:02:36Z – 20:04:05Z
- **Reference:** `intake/D051/002.jpg` (ec98f656…). It shows Krishna walking through a herd with dust and no sages. The plan discloses this omission ("photo shows Krishna and cattle but omits the sages and their act"), and that disclosed deviation is present in the reference. The candidate correctly supplies the sages from the canonical stanza.

**Cast seen:**
- Krishna, walking down the path at the centre.
- Three sages:
  - S-L: white-haired, cream cloth, front left, gathering dust in cupped hands;
  - S-M: grey-black topknot, saffron cloth, kneeling with palms raised;
  - S-R: grey beard, saffron cloth, front right, touching dust to his forehead with one hand and holding the other hand open.
- Two adult cows, two calves, and one or two more cows in the background.
- No cowherd boys. The plan's composition asks only for "Krishna and the walking herd", so this is an observation.

**Anatomy:** Every figure has normal proportions and joined limbs. Each sage has two arms. Krishna has two arms and two legs. The cattle have plausible legs and heads (calf crops `c2/calf-left.png`, `c2/cows-right.png`). Nothing is fused, duplicated or extra.

**Faces:** The three sages have clearly different faces, ages and hair. Krishna's face is serene and youthful with almond eyes and is not infant-like (`c2/k-head.png`).

**Hands and feet (counted):**
- S-L: cupped hands show four fingertips on the upper hand and a visible thumb on the lower hand, which is consistent. Left foot has 5 toes.
- S-M: both raised hands show a thumb plus overlapping fingers, with nothing extra. Visible foot has 5 toes.
- S-R: open hand (≈1265–1390, 575–665) has a thumb and 4 fingers, 5 in all. The hand on his forehead shows 4 fingers with the thumb hidden. Right foot has 5 toes.
- Krishna: both hands hang relaxed and half-curled. They are not open, and nothing is wrong with them. Front foot 5 toes, rear foot 5 toes (`c2/k-feet.png`).
- The footprints in the path show 5 toe impressions.

**Clothing:**
- Sages wear ordinary ascetic cloth with rudraksha beads and bare shoulders or upper torsos. This is an observation, not a defect.
- Krishna wears a yellow dhoti (median RGB 240,158,27) and a red-orange shawl (172,71,12, which reads as burnt red-orange). Modest.

**Text, signature, artifacts:** None in the four corners, the bottom ground strip or the path (`c2/corners.png`, `c2/bottom.png`).

**Skin (skin-only medians):**

| Patch | R−B |
|---|---|
| sage S-L back | 116 |
| sage S-L forearm | 110 |
| sage S-L face | 111 |
| sage S-M chest | 116 |
| sage S-R upper arm | 117 |
| sage S-R raised arm | 111 |

All six are below 120. A viewer sees a natural warm reddish-brown, not orange. Krishna's chest has B−R 67 and his forehead 65, which meets the ≥ 40 guide. The hue is a medium steel or cornflower blue (≈ 87,120,154), lighter than "deep indigo" but clearly within the blue deity family (observation).

**Scene and reference fidelity:**
- Matches stanza 51-2: sages receive the dust from Krishna's footprints. One gathers it from the ground, one applies it to his forehead, and one gazes up in joy. Footprints run from Krishna toward the sages.
- Krishna and the cattle sit behind, as the plan asks.
- Better than the reference, which has no sages.

**Character and deity contract:**
- **Defect:** Krishna has no low gold band. The peacock feather is pushed straight into bare curly hair (`c2/k-hairline.png`, region ≈ x 930–1040, y 55–115).
  - The contract `visual_bible.crown` says "One simple low gold band with a single upright peacock feather".
  - `captain_selected_details.headwear` repeats this as the captain's continuity choice.
  - The plan's avoid line also says "low band and one upright peacock feather".
  - This is a captain-chosen identity marker that is plainly missing at full-image scale, and the S006 and S010 candidates do show the band, so the chapter is inconsistent.
- Forehead is plain. Two arms. Not infant-like.

**Style (observation):** This is a soft, painterly, semi-naturalistic illustration with modelled shading and fine texture. It is not the flat matte mural with firm dark contours that the series bible asks for, and it differs visibly from the mural treatment of S006 and S010.

**Verdict: needs-fix.** The only blocking finding is the missing low gold band required by the Krishna contract. Anatomy, digits, faces, skin, clothing and scene fidelity are otherwise clean.

---

## Stanza 4: `artifacts/d051/s004/landscape/candidate-v005.png`

- **Verified SHA-256:** `dfca0f75280f569ddb8d58cf3d420ddb03469eb2b41dbaa3f03985934eec5eba` (1672×941)
- **Review time (UTC):** inspected 2026-11-27T20:04:08Z – 20:05:55Z
- **Reference:** `intake/D051/004.jpg` (2c26dbe9…). A snake-shaped cave in a green landscape with tiny unclear figures and the readable word "AGHASURA". The plan discloses this ("its tiny figures are unclear; exclude the source's readable word"), and that disclosed deviation is present in the reference. The candidate has no such word.

**Cast seen:**
- Krishna, small, far back on the path at upper left (≈ 90–190, 210–455).
- Four boys walking toward the mouth, in maroon, blue, olive and cream wraps.
- At left: one adult cow and two calves. Inside the mouth: two calves.
- Aghasura: one giant moss-draped python head with an open mouth at right and a long body arcing to the left.

**Anatomy:**
- Boys have normal child proportions and joined limbs.
- Cattle have four legs each (`c4/cows.png`, `c4/calves-mouth.png`).
- Serpent:
  - One head, one mouth, two upper fangs and two lower fangs. No duplicate head.
  - The body forms a U-shaped coil: an upper arc and a lower run, joined by a loop at the far left (≈ 230–400, 250–380). Both ends of the coil pass behind the head. The tail is not visible.
  - The serpent still reads as one coherent snake. Observation, not a defect.

**Faces:**
- **Defect:** the four boys share one face. Side-by-side crops (`c4/faces.png`) show the same right-facing profile, eye shape and position, nose, open-mouthed smile, ear, jaw and skin tone. Only the hair texture changes (boys 1–2 wavy, boys 3–4 curly).
- Face regions: boy 1 ≈ (425–515, 480–570), boy 2 ≈ (575–665, 455–545), boy 3 ≈ (770–860, 475–565), boy 4 ≈ (990–1080, 455–545).
- Their bodies and poses are also nearly the same: torso leaning forward, one arm down, one hand raised.
- At full-image scale the row reads as one child repeated four times.
- Krishna's face is about 25 px wide. At 2× and above, his irises render as pale amber dots (pixel values ≈ 241,210,153) that look slightly glowing, and a 1–2 px dark hair strand runs down the middle of his forehead. Neither can be resolved at native size, so under the miniature rule both are observations.

**Hands and feet (counted):**
- Boy 1: lowered hand thumb + 4 = 5; raised hand thumb + 4 = 5.
- Boy 2: lowered hand 5; raised hand 3 fingers visible with the thumb outside the crop. Nothing wrong.
- Boy 3: lower hand 5, upper hand 5.
- Boy 4: lowered hand 5, raised hand 5.
- The front-facing boys' feet show 5 toes. Side-view feet taper normally (`c4/feet123.png`, `c4/feet4.png`).
- Krishna's hands are about 15 px across. The right hand reads as thumb + 4. The left hand cannot be resolved at native pixel size (`c4/k-lhand-px.png`). Miniature observation, nothing visibly wrong.

**Clothing:** The boys wear short hip wraps with bare upper torsos and no shawls. The contract asks for "short wraps or shawls". This is ordinary traditional dress (observation). Boy 4's wrap rides up to mid-thigh because he is stepping up. Not sexualised.

**Text, signature, artifacts:** None in the corners, ground, rocks or serpent scales (`c4/corners.png`, `c4/bottom.png`). The reference's "AGHASURA" word is absent.

**Skin (skin-only medians):**
- Boys' R−B: boy 1 chest 108, boy 1 thigh 102, boy 2 chest 105, boy 3 chest 107, boy 4 chest 108. All below 120.
- Colour ≈ (193–206, 133–147, 83–99). A viewer sees a light tan or beige-brown, not orange. It is lighter than the "medium-brown" the contract asks for (observation).
- Krishna's chest B−R is 120: a saturated royal blue (58,90,178), within the blue family.

**Scene and reference fidelity:** Matches 51-4. The boys and calves walk into a cave-like open mouth on a hill-sized serpent while Krishna stands well back. The mouth is clearly a serpent's mouth, not a literal cave, as the Aghasura contract requires.

**Character contract:**
- Krishna has no gold band. The feather is held only by a small gold clasp in his hair (`c4/k-face.png`). This is the same deviation as S002, but at miniature scale.
- Boys: "no cloned or duplicated face" and "distinct child faces … varied expressions" are breached, as described above.
- Aghasura: one head, one connected body, matte olive and ochre scales. The serpent's eye (upper right) is rendered with semi-realistic depth (observation).

**Style (observation):** A smooth, semi-3D storybook rendering with soft gradients and slight sheen on the boys' shoulders. It is not the flat matte mural style.

**Verdict: needs-fix.** The four boys have one cloned face, which a viewer of the full image notices and which the cowherd-boys contract explicitly forbids. Secondary: Krishna's gold band is missing.

---

## Stanza 6: `artifacts/d051/s006/landscape/candidate-v004.png`

- **Verified SHA-256:** `90ffd1525411b85354bad42ecb48955f77f76f93db48591ef3a3a552de3efb3d` (1671×941; one pixel narrower than the others, which still rounds to 16:9, observation)
- **Review time (UTC):** inspected 2026-11-27T20:05:59Z – 20:07:20Z
- **Reference:** `intake/D051/006.jpg` (00831f67…). A cartoon Krishna in a halo, braced against a giant open jaw. The plan discloses that it "shows a struggle at the mouth but not the throat action or the safe emergence", and that disclosed deviation is present in the reference.

**Cast seen:**
- Krishna, enlarged and muscular, standing inside the open mouth at left and pushing the jaws apart.
- Two calves stepping out of the mouth.
- Four boys walking away to the right, in cream, olive, maroon and cream wraps.
- Aghasura: one head at left, the body running right, and a tapered tail curling up at upper right (`c6/tail.png`).

**Anatomy:**
- Krishna has two arms and two legs. His bulky torso fits the plan's "expanded" form.
- Calves have four legs each (`c6/calves.png`).
- Serpent: one head and one continuous body ending in a proper tail.
  - The neck leaves from the right rear edge of the gaping jaw (≈ 600–760, 330–440) rather than clearly from behind the head. It is acceptable as stylisation (observation).
  - The neck shows no strain or breaking, and Krishna is shown in the mouth rather than "in the throat". The plan's composition ("snake head and neck under strain … fills the throat") is therefore only partly realised. The emergence of the boys and calves is shown.

**Faces and duplication:**
- **Defect:** the four boys are stamped repeats. All four share the same walking stride and leg placement and the same pose with both arms lowered and hands open (`c6/boys.png`, row ≈ 760–1660 × 430–930).
- Boys 3 and 4 have essentially the same face, and boy 1 is the same template with curlier hair (`c6/faces.png`). Only boy 2, with cropped hair, differs.
- Boys 1 and 4 also wear the same cream wrap.
- At full-image scale this reads as one boy copied four times in lockstep.
- Breaches the contract's "no cloned or duplicated face" and "distinct … varied expressions".

**Hands and feet (counted):**
- Krishna's left palm (≈ 105–195, 320–430) shows thumb + 4 overlapping fingers. His right palm (≈ 540–630, 320–430) shows thumb + 4.
- Krishna's left foot has 5 toes and his right foot 5 toes (`c6/k-feet.png`).
- Each boy's open hands read as thumb + 4 (`c6/hands.png`). Every boy's foot shows 5 toes (`c6/feet.png`).

**Clothing:** Boys wear dhotis with a cloth over one shoulder. Modest. Krishna wears a yellow dhoti and an orange shawl.

**Text, signature, artifacts:** None in the corners or bottom strip (`c6/corners.png`, `c6/bottom.png`).

**Skin (skin-only medians):**
- **Boys — defect.** R−B: boy 1 chest 145, boy 1 face 143, boy 2 chest 146, boy 3 chest 147.
  - Colour ≈ (174–179, 98–100, 31–32): hue about 28°, HSV saturation about 0.82.
  - A viewer sees saturated orange-ochre skin, not natural warm brown.
  - Breaches the plan's guide (below about 120) and the contract's "clearly brown rather than orange".
- **Krishna — defect.** B−R: chest 9, belly 14, cheek 10, arm 12, shin 8.
  - Colour ≈ (78–85, 81–90, 86–99): an almost neutral slate grey.
  - The plan requires deep matte indigo with B−R of at least 40. Next to the red mouth he looks grey-blue at best. Clearly a different colour from the contract.

**Scene and reference fidelity:** Partial, as noted above. Krishna is braced in the mouth and the herd is emerging. The throat expansion and neck breaking are not visible. No gore, as the plan requires.

**Character and deity contract:**
- **Defect:** Krishna has a gold or ochre vertical tilak on his forehead, at x 383–386, y 258–274 (pixel values ≈ #C39741–#CFA23B; `c6/k-head.png`, `c6/tilak-px.png`).
  - The contract says "no forehead tilak or mark; keep the forehead plain and smooth", and the plan's avoid line says "bare forehead".
  - The yellow stripe on his face is easy to see at full scale.
- The gold band and the single upright feather are present.

**Style:** Closest of the four to the flat matte mural contract: firm dark contours and flat colour fields.

**Verdict: needs-fix.** Four blocking findings:
1. A forehead mark the contract forbids.
2. Krishna's skin is slate grey, not deep indigo (B−R ≈ 10 against ≥ 40).
3. The boys' skin reads as orange (R−B ≈ 145).
4. The four boys are cloned copies in the same stride.

---

## Stanza 10: `artifacts/d051/s010/landscape/candidate-v005.png`

- **Verified SHA-256:** `9bf8b567ead341e4598096d744f1c7a49e21defbc9cbd7b386334f41d0c16ea3` (1672×941)
- **Review time (UTC):** inspected 2026-11-27T20:07:24Z – 20:09:20Z
- **Reference:** `intake/D051/010.jpg` (7157d29a…). A crowded, glossy meal scene. The plan discloses that it "misses the gods' praise and sacrifice comparison; it includes figures that read as women", and that disclosed deviation is present in the reference. The candidate adds gods on clouds and an altar.

**Cast seen:**
- Krishna, seated at the centre, feeding a ball of rice to the boy on his left.
- Three boys: olive wrap at left, cream wrap at centre-right being fed, maroon wrap at right.
- Two devas seated cross-legged on clouds with hands folded in añjali.
- A small, empty stone altar at upper right (≈ 1400–1640, 285–395).
- A plantain leaf with food in the foreground.

**Anatomy:** Every figure has normal proportions and joined limbs. Krishna and each deva have exactly two arms. Nothing is fused or extra.

**Faces and duplication:**
- The three boys' faces are similar in style but differ in head angle, hair and expression. Acceptable.
- **Defect:** the two devas are one figure mirrored (`c10/devas-native.png`). Deva 1 is at ≈ (430–730, 20–320) and deva 2 at ≈ (990–1290, 20–320).
  - They share the same face, the same plain gold headband, the same earring, the same long wavy hair, the same smile and the same pose.
  - Only the shawl colour differs: cream for deva 1, maroon-striped for deva 2.
  - At full scale a viewer sees identical twins, not "distinct gods" (plan composition) or "distinct adult deva witnesses" (devas contract).
- **Ambiguous:** deva 1's bare chest contour (≈ x 584–600, y 160–182; `c10/deva1-chest.png`) forms a rounded curve with a shadow like cleavage. With the soft faces, long hair and earrings, both devas can read as female. The plan flags the reference's "figures that read as women" as something to correct. I see this as ambiguous rather than certain, and I record it as a further concern, not the main reason for the verdict.

**Hands and feet (counted):**
- Krishna: hand on his knee shows thumb + 4 = 5; feeding hand shows thumb + 4 = 5 (`c10/k-hands.png`). Visible foot has 5 toes.
- Devas: añjali hands show 4 fingertips plus thumb on each. Each deva's visible foot has 5 toes (`c10/kd-feet.png`).
- Boy 1 (left): hand at mouth shows 4 curled fingers. Both feet have 5 toes.
- Boy 2 (fed): cupped hands show thumb + 4 each. Both feet have 5 toes.
- Boy 3 (right): rice hand shows 4 fingers with the thumb hidden. Foot has 5 toes (`c10/b-feet.png`).

**Clothing:** Boys wear dhotis with shoulder cloths, which is modest. Devas wear a shawl over one shoulder and dhotis. Devas have plain headbands instead of the "modest crowns" in the devas contract (minor observation).

**Text, signature, artifacts:** None in the corners, the food leaf, the grass or the altar face (`c10/corners.png`, `c10/bottom.png`, `c10/altar.png`).

**Skin (skin-only medians):**
- Boys' R−B: boy 1 chest 137, boy 1 cheek 140, boy 2 cheek 135, boy 2 arm 137, boy 3 chest 136.
- Devas' R−B: deva 1 arm 140, deva 1 face 130, deva 2 chest 132, deva 2 cheek 128 (this cheek patch touches a contour line).
- Colour ≈ (202–211, 127–134, 66–74): hue about 27°, HSV saturation about 0.67.
- All exceed the plan's guide of below about 120. A viewer sees a light caramel or apricot that leans orange, rather than natural medium brown. It is less saturated than S006, but over the guide.
- Krishna: B−R 37 on the face, 38 on the chest, 40 on the arm. Colour ≈ (101–109, 116–122, 141–146): a muted periwinkle or slate blue that is borderline against the ≥ 40 guide. It reads clearly blue in the scene (observation).

**Scene and reference fidelity:** Matches 51-10. Krishna shares food with the boys in the foreground, gods praise from a higher plane, and a small unoccupied altar stands for the sacrificial comparison without displacing the meal. Tone is devotional.

**Character and deity contract:**
- Krishna has the gold band, one upright feather, a plain forehead, two arms, a yellow dhoti and a red-orange shawl. Conforms.
- Devas: two arms each, with a warm skin palette. They are not distinct (mirrored copies), and their headbands are not crowns.

**Style:** Flat matte mural with firm contours. Conforms.

**Verdict: needs-fix.** The two deva witnesses are mirror copies of one figure. Contributing: boys' and devas' skin is over the R−B guide and leans orange, and deva 1's chest contour is ambiguous and can read as a female bust.

---

## Cross-candidate observations for the producer (not verdicts)

- **Style.** S002 and S004 are soft painterly or semi-3D illustrations. S006 and S010 use the flat matte mural treatment. As a chapter batch they do not match.
- **Krishna's iconography is inconsistent.**
  - Low gold band: missing in S002 and S004, present in S006 and S010.
  - Forehead mark: present only in S006.
  - Skin B−R: 65–67 in S002, about 120 in S004, about 10 in S006, 37–40 in S010.
- **Repeated boys.** Cloned boys are a recurring generation failure (S004, S006). Prompts that give each boy a different face, height, hair and pose may help.

## Recommendation

Regenerate all four, aiming each fix at that image's blocking findings above:
- **S002:** add the low gold band.
- **S004:** give the boys distinct faces and poses.
- **S006:** plain forehead; deep indigo Krishna with B−R ≥ 40; warm-brown boys; distinct boys.
- **S010:** distinct, clearly male devas; skin brought under R−B 120.

Re-review any new version against these same contract hashes. Nothing here needs a source-code change or a decision from the captain.

## Captain-call inventory

Empty. Every finding above can be fixed by regenerating the image under the existing contracts. No unresolved choice belongs to the captain. Captain approval of the art is still pending; that is the standing state, not a new decision raised by this review.

## Evidence index (scratch, disposable)

All files are under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/12/narayaneeyam/.review-scratch/`:
- `sums.txt`: the generated hash list.
- `skin.py`: the patch sampler.
- `corners.sh`: the corner montage script.
- `c2/`, `c4/`, `c6/`, `c10/`: per-stanza crops and skin-patch montages (`p*/`).

These go away when the worktree is torn down. The coordinates and values above are the durable record.
