# D050 landscape selection: independent exact-checksum visual review (review E)

- Reviewer: crewmate task `d050-review-e` (independent review. This is not producer evidence and it is not artwork approval. **All ten images remain unapproved**; only the captain can approve art.)
- Review window (real UTC): 2026-11-27T23:53:13Z to 2026-11-28T00:01:58Z
- Scope: the ten selected dasakam 50 landscape candidates listed in the brief, each reviewed separately against the frozen final plan, series bible and character contracts listed below.
- Not read, as the brief required: anything under `artifacts/d050/reviews`, any `art/reviews` or `visual-reviews.json` record, producer review notes, other review reports under `data/`, and the producing task's status and evidence files.
- Method: hashes were verified mechanically first. Each full image was viewed, then cropped from the native-resolution original into `.review-scratch/crops/` inside this task's worktree (slot 8) and enlarged: faces, hands, feet, torsos, groups, creatures and all four corners. Every crop was written to an explicit absolute output path that was checked to be outside `artifacts/` and `intake/`. No input file was modified (no mogrify, no in-place edits). Skin colour was measured as per-pixel medians over small skin-only patches, read with `magick -crop … rgb:-` and processed with `python3 -I` (script `.review-scratch/skin.py`). I viewed every patch image to confirm it held skin only, and discarded patches that hit cloth, hair or grass. All coordinates below are **native pixels (x, y) in the 1672×941 (S9: 1671×941) original**.

## 1. Contract and input hashes (actual SHA-256 of the files read)

The verification lists were generated programmatically from the brief text and from inbox message 001 (the added character files), then checked with `sha256sum -c`. **All entries: OK.**

| File | Actual SHA-256 | Expected match |
|---|---|---|
| FINAL plan `…/review-contract-c/art/plans/d050.json` | `b0147714e422b9faac0e8682939f7ed9a716edbae255fd786287ddfcdbb6368e` | OK |
| `…/review-contract-c/art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` | OK |
| `…/characters/d046-cowherd-boys/character.json` | `72f2876be4d885c91eddbcd26abdd4b2012e6ae63cbec81b55e13c9bdc968496` | OK |
| `…/characters/d050-bakasura/character.json` | `71d51fcaea9a8a81733ce533e21a42e52daac5f8eb5dab1007def5950178bd42` | OK |
| `…/characters/d050-vatsasura/character.json` | `e71775bf42e95156f8338b2f1e31b76a690d1e0be944f35922202a75b3ff61d7` | OK |
| `…/characters/d072-balarama-vraja-youth/character.json` | `d2fa330bf7a21fe9430fe1e5a05400fed866366200c4574fac06cda652cdabdc` | OK |
| `…/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` | OK |
| `…/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` | OK |
| `…/characters/krishna-vrindavan-youth/character.json` | `bde3b6c529fbf0c2fbf24d7c553cc1df1050a6f9aab3a2417b3624912770db2d` | OK |
| `…/characters/nandagopan/character.json` | `56c05bed530c956487d19773766dee57e2e1365511e99f084143491cb1241c36` | OK |
| `…/characters/yashoda/character.json` | `4184ee9aaad05fe1ecb5e2cf392ed82c88cba7ae20bb51b6527ddb6ea8601d1d` | OK |
| slot-2 `content/sources/d050/reference-map.json` | `017b4edc812ad7fb5f0fe68d513824a143258fb33fea6e2326949bf1a090e75d` | recorded |
| slot-2 `intake/D050/photo-captions.txt` | `5660eb4e4c87350f5f040e98e8e3beaacce1e1f343556f155e2053d7241cc5d5` | recorded |
| slot-2 `content/daskams/d050.json` (chapter content, read for mapping) | `51f4c107d3aff30d1a8226c41eee0222e9eb4ec40265dca6ede60f52bc60dc06` | recorded |

The Krishna identity references, which were read only to judge ornament and colour, match the hashes in the character contract: d066-s002 v004 `295c2fd8…7068`, d066-s010 v004 `e39a40b5…f66c96f`, d066-s004 face `20b761b8…fcf9`, d066-s008 face `0fc3a1ba…ccf11`.

## 2. Reference mapping (applies to all ten stanzas)

- In the plan, `continuity.source_policy` reads: "All ten stanzas are no-reference scenes … no D050 scene photographs or captions are used or mapped." Every stanza has `caption_anchor: null`, and every `reference_guidance` says "No D050 scene photograph or stanza caption is assigned or used."
- `content/sources/d050/reference-map.json` has `"stanza_reference_mapping": {}` and `"no_reference_stanzas": [1,2,3,4,5,6,7,8,9,10]`. `content/daskams/d050.json` has `reference_map` pointing to that file, and every stanza has an empty translation and commentary.
- `intake/D050/` does contain Facebook photos captioned with stanza numbers: 001, 002, 003, 004, 006, 007, 008, 008-2 and 009, plus three nostanza photos. The OneDrive copy at `…/Narayaneeyam Studio/intake/D050/` is byte-identical (a sha256 diff over every `.jpg` and `photo-captions.txt` showed no differences). The plan explicitly declines to map these photos.
- **Consequence for every candidate below:** each one is a disclosed no-reference stanza, and that disclosed deviation is present. No image is judged against an intake photo. Each is judged on every other area against its plan entry, the series bible and the character contracts. For each stanza, the only scene-specific reference in the plan is the shared Krishna identity set plus the D030 skin-colour patch.

## 3. Shared colour limits used

- Ordinary human skin: the plan limit is median **R−B below 120**.
- Krishna: the plan requires "deep indigo-blue with **B−R at least 40**". The contract says "deep matte blue".
- For context, I measured clean face skin on the primary identity reference d066-s002 v004 at RGB (102,122,146), B−R 45.

---

## S1: stanza 1, `artifacts/d050/s001/landscape/candidate-v018.png`

- Verified SHA-256: `415a630a7c5a2f417a90a5d8050ef690e2170743a97488091170cbe756bd1ff9` (sha256sum -c OK)
- Reviewed (UTC): 2026-11-27T23:53:13Z to 23:54:50Z. Native size 1672×941.
- **Anatomy:** One Krishna, one Balarama, three cowherd boys and four calves. Every person has two attached arms and two legs, with no fusion or duplication. Calf legs: left calf 4, right calf 4, front-centre grazing calf 4. The calf behind it is partly hidden, as expected.
- **Faces:** All five faces are distinct and well formed. Krishna's forehead is plain (checked at 200%): no tilak or mark.
- **Hands and feet:**
  - Krishna, staff hand (≈990–1050, 280–340): thumb and four fingers. Flute hand: four curled fingers, thumb behind the flute.
  - Balarama, open raised hand (≈640–720, 260–330): one thumb and four fingers.
  - Krishna's front (right-hand) foot (≈930–1030, 860–905): 5 toes.
  - Krishna's back foot (≈700–800, 800–880) is heel-raised and steeply foreshortened. Four toe tips are visible, and the fifth reads as hidden in the foreshortening. This is an observation, not a missing-toe defect.
  - Balarama's feet: front 5 toes, back foot foreshortened.
  - The right-hand boy's two feet show 5 toes each. Boys' hands on the calf and at their sides: thumb and four fingers where visible.
- **Clothing and cast:**
  - Balarama: cool-blue dhoti and cream upper cloth, one shoulder and part of the chest bare. This is ordinary traditional dress (observation).
  - Boys: modest dhotis with olive, maroon or cream wraps. The right-hand boy's maroon wrap has short sleeves, which is acceptable.
  - Krishna: yellow dhoti, muted red-orange shawl, one low gold band, one upright peacock feather, long dark curly hair. His earrings, armlets and bangles match ornament on the primary identity references (observation).
- **Text, signature or watermark:** None found. All four corners, the grass and the tree were inspected at 150–250%.
- **Scene fidelity:** Krishna with flute and herding crook, Balarama, a small group of boys and distinct calves in a flowering grove. No horn, no water, no duplicate Krishna. Krishna and Balarama are near the centre. This matches `must_show` and `composition`.
- **Character and deity contract:**
  - Skin, median R−B: Balarama's chest 93; boys 94, 92, 97 and 90. This reads as natural warm brown, not orange.
  - Krishna's chest: B−R 55, RGB (54,69,109), a deep indigo-blue.
  - Balarama's ornament (hair ring, earring, bangles) is painted ochre: sparse and non-metallic.
- **Verdict: PASS**

## S2: stanza 2, `artifacts/d050/s002/landscape/candidate-v009.png`

- Verified SHA-256: `c5bbc0c57e6643de94742c22ec0291a18c4d615834294fc5712743fdf4c644b8` (OK)
- Reviewed (UTC): 2026-11-27T23:54:50Z to 23:55:32Z. 1672×941.
- **Anatomy:** One Krishna, walking, with two attached arms and two legs. No other figures.
- **Faces:** Krishna's face is well formed and youthful. **There is a faint, thin, pale diagonal stroke on his forehead** above the left brow, at ≈(725–735, 140–156). Measured pixels are ≈#939E9C against surrounding skin ≈#6A7E96, about 40 brighter in R and 25 in G, with no change in B. It is roughly 2 px wide and 15 px long. It is barely perceptible at full-image scale and clearly visible at 220–800%. It may be a residual forehead mark or only a brush-texture streak. The contract requires "no forehead tilak or mark".
- **Hands and feet:**
  - Raised right hand (≈870–1050, 250–370): thumb and four fingers.
  - Lowered left hand (≈520–640, 480–630): thumb and four fingers.
  - Front foot (≈720–860, 820–900): 5 toes.
  - Back foot (≈500–660, 800–890), 3/4 view: four toe tips recede in size away from the big toe. The smallest toe reads as hidden behind the fourth (observation).
- **Clothing and cast:** Yellow dhoti and red-orange shawl, bare upper torso in ordinary dress. One low band and one feather. An earring and bangles are within the identity references.
- **Text, signature or watermark:** None found in the corners, water, field rows or foliage.
- **Scene fidelity:** Krishna's feet are grounded on Vrindavan earth among flowering trees, a creeper on the trunk, a winding river with lotuses, hills and cultivated fields. No bystanders, animals, birds, butterflies or buildings. This matches `must_show`. The plan's `alt` text ("among calm cattle") contradicts its own `must_show` ("No … animals"); the image follows `must_show`.
- **Character and deity contract:** Krishna B−R is 50 (chest), 50 (arm), 51 (face), 44 (shin) and 52 (hand), RGB ≈(89–102, 112–125, 141–155). That is a lighter slate-blue than S1, but it passes the limit and matches the primary identity reference. The deep blue sky is an observation.
- **Verdict: UNCERTAIN.** The only open point is the faint forehead stroke at (725–735, 140–156). A human check at 100% should decide whether it reads as a mark. Everything else passes.

## S3: stanza 3, `artifacts/d050/s003/landscape/candidate-v007.png`

- Verified SHA-256: `509b0e561cecbeae4132cfadf23e318fe0a73f1ebc3ef1e1887af26cf7a7b553` (OK)
- Reviewed (UTC): 2026-11-27T23:55:32Z to 23:56:15Z. 1672×941.
- **Anatomy:** Krishna is seated on a rock playing the flute, with two arms. Four calves (spotted, brown, cream right, cream front) each have four legs, one head and one tail.
- **Faces:** Krishna's face is well formed and his forehead is plain at 230%. The suspicious brown calf (≈960–1260, 280–500) has a narrowed, side-eyed stare. It is clearly distinct from the grazing calves and not grotesque.
- **Hands and feet:**
  - Flute hands (≈90–470, 300–520): front hand shows four fingers on the flute; back hand shows three fingertips plus the thumb, with one finger hidden behind the flute. Both read naturally.
  - Right (viewer-right) foot (≈440–560, 830–910): 5 toes.
  - **Left (viewer-left) foot, ≈(300–410, 830–905): only four toes.** This is a near-frontal view: a big toe and three smaller toes, each fully separated by a dark gap with its own nail, and the outer contour closes straight after the fourth toe. No overlap or foreshortening could hide a fifth toe. It is Krishna's foot in the lower-left foreground, about 100 px wide, and the toes are legible at native size.
- **Clothing and cast:** Yellow dhoti and red-orange shawl. There is a small white sheen highlight on the shawl at the shoulder (≈395–415, 365–400), which runs against the plan's "no gloss, silk sheen" (observation). No human companions, as required.
- **Text, signature or watermark:** None found.
- **Scene fidelity:** Flute in the left foreground, calves on a riverside meadow, the suspicious calf apart in the middle distance, the broad Yamuna, and a distant hill standing for Govardhana. This matches `must_show` and `composition`.
- **Character and deity contract:** Krishna B−R is 44 on chest and arm, and 36 on one clean face patch, RGB ≈(90–103, 110–120, 135–139). His body passes the limit and the face sits slightly below it. One band and one feather. Vatsasura is muted brown with natural anatomy, consistent with its contract.
- **Verdict: NEEDS-FIX.** Krishna's left foot at (300–410, 830–905) has four toes in an open frontal view. A viewer counting the main figure's toes would notice it.

## S4: stanza 4, `artifacts/d050/s004/landscape/candidate-v007.png`

- Verified SHA-256: `27eb432a009a704a5f92557a94519acb3ada68ddac32f239f2fb27d8cb97b96d` (OK)
- Reviewed (UTC): 2026-11-27T23:56:15Z to 23:56:43Z. 1672×941.
- **Anatomy:** Krishna is alone, in a wide lunge with two arms gripping. The calf-demon has four legs: the two hind legs are in Krishna's hands and the two forelegs reach toward the tree. It has one head, two ears, two small horns and one tail. There are no extra limbs.
- **Faces:** **Krishna has a clear white U-shaped (namam-style) tilak on his forehead at ≈(326–349, 223–250).** It is plainly visible at full scale.
- **Hands and feet:**
  - Lower gripping hand: thumb and four fingers wrapped round the hind leg, with that leg's hoof showing past the fist. Upper hand: four fingers plus thumb, the hoof hidden in the grip. Both are coherent.
  - Back foot (≈120–240, 860–920): 5 toes. The fifth is small, with a faint nail, and confirmed at 700%.
  - Front foot: side profile with only the big toe visible, which is natural for that view.
  - A small pale-ochre scratch mark sits on Krishna's chest and arm skin at ≈(365–375, 395–405) (minor observation).
- **Clothing and cast:** Yellow dhoti and red-orange shawl, one band and one feather, a stud earring.
- **Text, signature or watermark:** None found. The motion-arc strokes are paint, not text.
- **Scene fidelity:** Strong diagonal from Krishna's grip, the calf whirling toward one large tree, no blood, no gore, no companions. This matches `must_show`.
- **Character and deity contract:**
  - **The forehead mark violates the Krishna contract:** "no forehead tilak or mark" (captain-selected detail) and the plan's "plain bare forehead (no tilak or mark)".
  - **Krishna's blue is below the plan limit.** Clean patches measured B−R 30 (cheek), 30 (arm), 23 (forearm) and 38 (neck), RGB ≈(92–108, 111–121, 130–133). It reads as greyish slate rather than deep indigo.
  - Vatsasura is a coherent calf, though the horns are slightly prominent for a calf (observation).
- **Verdict: NEEDS-FIX.** (1) A forehead tilak at (326–349, 223–250), which the contract forbids and which is obvious at full view. (2) Krishna's skin is below B−R 40, reading slate-grey rather than deep blue.

## S5: stanza 5, `artifacts/d050/s005/landscape/candidate-v021.png`

- Verified SHA-256: `2966568e6affccfdebdc0fc1ebae6d4a04c287d38d6a1ed8a6e9a644b3029c99` (OK)
- Reviewed (UTC): 2026-11-27T23:56:43Z to 23:57:50Z. 1672×941.
- **Anatomy:** Krishna is standing with one hand on his hip and one lowered. The fallen calf-demon lies on its side with eyes closed and a peaceful face, four legs (three hooves visible, the fourth leg folded under the head) and one tail. It is non-graphic.
- **Faces:** Krishna's forehead is plain at 300%. His headband carries a small round clasp at the base of the feather (≈380–400, 90–110). It is still a single low band, read as part of the band-and-feather (observation).
- **Hands and feet:**
  - Hip hand: four fingers visible, thumb behind the hip, which is natural.
  - **The lowered left hand at ≈(455–545, 500–610) is malformed.** At 550–900% it shows six digit ends:
    - a short thumb-like digit with a nail at ≈(476,563);
    - four fingertips at ≈(479,586), (485,596), (492,597) and (504,592);
    - a sixth narrow digit along the right edge ending in an orange nail at ≈(515,562).
    - A stray ochre crescent also sits inside the back of the hand at ≈(493–498, 554–562).
  - Feet: front foot (≈160–230, 840–900) 5 toes. Second foot in profile with the big and second toe visible, which is natural.
- **Clothing and cast:** Yellow dhoti, red-orange shawl, earrings and bangles. No other people and no devas as figures, as required.
- **Text, signature or watermark:** None found. Small observations: a tiny orange flame-like flick behind the broken branch at ≈(1300–1310, 360–410), and petals with faint red glow edges.
- **Scene fidelity:** Calf-demon fallen on the grove floor, one damaged tree with a split branch, petals and flowers falling over Krishna. This matches `must_show`.
- **Character and deity contract:** Krishna B−R is 50 (chest), 52 (cheek) and 40 (arm), RGB ≈(95–98, 115–116, 141–148). It passes, as slate-blue.
- **Verdict: NEEDS-FIX.** The lowered left hand at (455–545, 500–610) has six digit ends and a stray nail crescent. That is a digit error on the main figure in the mid-foreground.

## S6: stanza 6, `artifacts/d050/s006/landscape/candidate-v009.png`

- Verified SHA-256: `68352e3411db72e2365712599b384c086f5f4e6f043c87a7b235f01fc3a3c31a` (OK)
- Reviewed (UTC): 2026-11-27T23:57:50Z to 23:59:00Z. 1672×941.
- **Anatomy:** Krishna is seated beneath the tree. Four seated cowherd boys are on the left. Each figure has two arms and connected legs, with no fusion.
- **Faces:**
  - The four boys are drawn from one mural face type, in two headband pairs: two red and two cream. Head angle, hair and expression differ, and there are no literal clones (observation).
  - Krishna's forehead is plain at 250%.
  - No demon appears, as required.
- **Hands and feet:**
  - Krishna's raised hand: thumb and four fingers. Knee hand: thumb and four fingers. Visible foot (≈910–1000, 820–880): 5 toes.
  - Front boy's open hand (≈470–580, 520–590): thumb and four fingers. His knee hand shows four fingers. His foot (≈470–560, 830–880): 5 toes.
  - **The middle (green-wrap) boy's foot at ≈(630–740, 680–745) has only four toes.** It is a lateral top-down view, each toe fully separated with its own nail, and the sole contour closes after the fourth toe. It sits mid-image and is about 90 px long, so it is legible at native size.
- **Clothing and cast:** Boys wear cream dhotis with cream or olive upper cloths, chests partly bare. This is ordinary traditional dress (observation). Krishna wears yellow and red-orange. No gopis or adults.
- **Text, signature or watermark:** None found.
- **Scene fidelity:** Boys look up at petals falling from the tree. Krishna smiles and gestures toward the canopy. The boys are gathered to one side. This matches `must_show`. Krishna sits right of centre rather than centred (minor composition observation).
- **Character and deity contract:** Boys' skin R−B is 106, 105, 108 and 85, RGB ≈(134–149, 80–84, 38–42). That is warm medium brown, slightly ruddy, but not orange and under 120. Krishna B−R is 51 and 54.
- **Verdict: NEEDS-FIX.** The middle boy's foot at (630–740, 680–745) has four toes in an open view where a fifth should show. It is a visible digit error in the central group.

## S7: stanza 7, `artifacts/d050/s007/landscape/candidate-v011.png`

- Verified SHA-256: `95df1694d8d819f9e15f5c7b2ed9080d5e499c73e4842e393628f8d68bd9cf2b` (OK)
- Reviewed (UTC): 2026-11-27T23:59:00Z to 23:59:45Z. 1672×941.
- **Anatomy:**
  - Krishna kneels at the water's edge, cupping water.
  - There are three boys:
    - the white-headband boy, kneeling, with one hand on the front boy's shoulder;
    - the front boy, crawling on all fours, both arms reaching the ground;
    - the back boy, hand on his chest.
  - The kneeling legs at bottom-left read as the front boy's shins, under a shared mass of cream cloth. Coherent.
  - The crane is enormous, with one head, a closed beak, two spread wings, two legs and four toes per foot. It matches the Bakasura contract.
- **Faces:** All faces are distinct. Krishna's forehead is plain at 220%.
- **Hands and feet:**
  - Krishna's cupped hands: fingers overlap naturally, thumb visible.
  - Crawling boy's hands (≈380–560, 850–910): four fingers each where visible, thumbs tucked.
  - Krishna's tucked foot (≈330–400, 770–830): four toe tips recede in size toward the far side, consistent with the little toe being hidden in that view (observation).
- **Clothing and cast:** Modest dhotis and wraps, chests partly bare, which is ordinary dress. No cattle or other animals, as required.
- **Text, signature or watermark:** None found. The water drops are paint.
- **Scene fidelity:** Boys and Krishna drink at the Yamuna. One huge crane occupies the opposite side, wings in motion, beak closed. It is a clear pre-attack moment. There is a yellow sun disc, but the deep blue sky gives a weak "hot day" cue and could read as a moonlit night (observation).
- **Character and deity contract:** Boys' skin R−B is 107.5, 114, 100, 113 and 111, RGB ≈(154–163, 87–95, 43–50). That is warm brown with a ruddy lean, under 120 and not orange. Krishna B−R is 44 (arm) and 47 (back).
- **Verdict: PASS**

## S8: stanza 8, `artifacts/d050/s008/landscape/candidate-v016.png`

- Verified SHA-256: `10e5d9f4e644b2b676fb6469aeab6985046a05468b3e6d2e1825544144ebd671` (OK)
- Reviewed (UTC): 2026-11-27T23:59:45Z to 2026-11-28T00:00:27Z. 1672×941.
- **Anatomy:**
  - Krishna stands in a lunge, his two attached arms gripping the upper and lower halves of the opened beak.
  - The crane has one head, one beak (shown as two halves being torn apart, which its contract allows), one eye and one wing visible. Its two feet show five talons in total, consistent with two bird feet (3+1 and 2 visible). The body runs naturally off the right edge.
  - Three boys on the left.
- **Faces:** Krishna's forehead is plain at 250%, with a small stud earring. The white-turban and red-headband boys share one mural face type, with different headwear, hair and angle (observation). Faces are well formed.
- **Hands and feet:**
  - Krishna's raised fist on the upper beak: four fingers and a wrapped thumb. Hand on the lower beak: four fingers, thumb behind.
  - Krishna's left foot: 5 toes. Right foot (≈880–1010, 820–900): 3/4 view, toes receding (observation).
  - Front boy's joined palms: four fingers visible. Boys' feet: 5 toes visible on the lower-left foot. The other feet are partial or overlapped, which is natural.
- **Clothing and cast:** Boys wear modest dhotis with chests partly bare. Krishna wears his contract costume.
- **Text, signature or watermark:** None found.
- **Scene fidelity:** Krishna free and unharmed with hands on each beak half. The ochre swirl motif behind him is a modest warm echo of the fire image, with no literal flame or rays. No gore. The companions are secondary. This matches `must_show`.
- **Character and deity contract:** Boys' skin R−B is 107, 97.5, 102 and 112: warm brown. Krishna B−R is 64 (arm). Bakasura is muted cream, with a red-ochre beak interior and grey legs.
- **Verdict: PASS**

## S9: stanza 9, `artifacts/d050/s009/landscape/candidate-v015.png`

- Verified SHA-256: `0abadbd0391c16817ef34b9716ee497e1a7c453784490e50acc8274fe5db8dd6` (OK)
- Reviewed (UTC): 2026-11-28T00:00:27Z to 00:00:49Z. **1671×941** (one pixel narrower than the other nine; still effectively 16:9).
- **Anatomy:** Krishna walks a path with both arms open. A small, intact fallen crane in the distance at ≈(220–410, 445–490) has one head, one beak, a wing, a tail and a tucked foot. There are no other people or animals.
- **Faces:** Krishna's forehead is plain at 250%, with a small stud earring.
- **Hands and feet:**
  - Left hand (≈520–680, 480–600): thumb and four fingers. Right hand (≈970–1130, 480–600): thumb and four fingers.
  - Back foot: 5 toes. Front foot (≈770–970, 840–940): 5 toes.
- **Clothing and cast:** Contract costume.
- **Text, signature or watermark:** None found. The red wave frieze on the house wall is decoration, not lettering.
- **Scene fidelity:** A calm homeward walk along a Vrindavan path under falling flowers, a small distant crane, and a thatched Vraja house with a pot and a fence as the destination. This matches `must_show` and `composition`.
- **Character and deity contract:** Krishna B−R is 73, 71 and 74, RGB ≈(73–93, 100–117, 149–164). That is a more saturated mid-blue than the other images, but still within the blue family (observation).
- **Verdict: PASS**

## S10: stanza 10, `artifacts/d050/s010/landscape/candidate-v010.png`

- Verified SHA-256: `b9a629bbd187539518ffaa3bbab30be1ea259e20c54e20b0afe1e096f5fe5fbb` (OK)
- Reviewed (UTC): 2026-11-28T00:00:49Z to 00:01:58Z. 1672×941.
- **Anatomy:** Krishna leans against the tree playing the flute. Three distinct gopis approach from the left, each with two arms and two legs. No fused or duplicated women.
- **Faces:**
  - The gopis' faces are distinct. Two have a small sindoor or ochre line at the hair parting, which is ordinary traditional iconography for this cast (observation).
  - Krishna's forehead is plain at 600%.
- **Hands and feet:**
  - Front gopi's two outstretched hands (≈790–900, 360–500): thumb and four fingers each.
  - Middle gopi's joined palms: fingers visible. Left gopi's hands holding her sari: fingers wrapped naturally.
  - Gopis' feet: the left gopi's trailing foot and the middle and front gopis' feet show 5 toes each. The forward foot of the front gopi is in profile, which is natural.
  - Krishna's flute hands: four fingers on the flute, thumbs placed naturally.
  - Krishna's left foot (≈1140–1210, 840–910): 5 toes. Right foot: 3/4 view, receding (observation).
- **Clothing and cast:** Village saris in olive, maroon and cream with blouses. Arms and midriff are modestly covered. Modest earrings, bangles and hair flowers, with no palace finery. The plan says gopis only and no animals; none appear.
- **Text, signature or watermark:** None found.
- **Scene fidelity:**
  - Gopis approach joyfully toward Krishna and his flute. The Vraja home behind has a garland over the door and a pot inside, which implies the welcoming household.
  - The plan's composition asks for "Krishna and flute near the center". Here he stands right of centre (≈1080–1380), with the house in the middle (observation).
  - The pot and garland are ordinary household elements. Whether they count as "unsupported objects" is an observation, not a defect.
- **Character and deity contract:**
  - Gopis' skin R−B is 104, 114, 109 and 94.5: warm brown.
  - **Krishna's blue is below the plan limit.** Every clean skin patch measures B−R 33 to 38: chest 35, arm 36, cheek 33, forehead 33, shin 36, foot 38. RGB ≈(85–96, 99–108, 120–130). Against the warm ground, Krishna reads as muted slate or grey-blue, visibly greyer than the deep indigo of S1 and below the primary identity reference (B−R 45).
- **Verdict: NEEDS-FIX.** Krishna's skin measures B−R 33–38 everywhere, failing the plan's B−R ≥ 40 requirement. It reads as grey-slate rather than the contract's deep matte blue. No anatomy, clothing or text defect was found in this image.

---

## 4. Summary of verdicts (each holds only for the exact checksum stated)

| Stanza | Version | SHA-256 (prefix) | Verdict | Decisive finding |
|---|---|---|---|---|
| 1 | v018 | 415a630a | **pass** | none |
| 2 | v009 | c5bbc0c5 | **uncertain** | faint pale stroke on Krishna's forehead (725–735, 140–156) |
| 3 | v007 | 509b0e56 | **needs-fix** | Krishna's left foot has four toes (300–410, 830–905) |
| 4 | v007 | 27eb432a | **needs-fix** | white U-shaped tilak on Krishna's forehead (326–349, 223–250); Krishna B−R 23–38 |
| 5 | v021 | 2966568e | **needs-fix** | Krishna's lowered left hand shows six digit ends plus a stray nail crescent (455–545, 500–610) |
| 6 | v009 | 68352e34 | **needs-fix** | middle boy's foot has four toes (630–740, 680–745) |
| 7 | v011 | 95df1694 | **pass** | none |
| 8 | v016 | 10e5d9f4 | **pass** | none |
| 9 | v015 | 0abadbd0 | **pass** | none |
| 10 | v010 | b9a629bb | **needs-fix** | Krishna B−R 33–38, below the plan limit of 40; reads grey-slate |

Totals: 4 pass, 1 uncertain, 5 needs-fix. **No image has artwork approval from this review; all remain unapproved.**

## 5. Recommendations

- Regenerate or fix S3, S4, S5, S6 and S10 with ImageGen as new versions, never overwriting existing ones, aimed at the cited regions:
  - S3: a five-toed left foot.
  - S4: a plain forehead and a deeper blue skin.
  - S5: a correctly formed lowered hand.
  - S6: five toes on the middle boy's foot.
  - S10: a deeper indigo Krishna, keeping the composition.
- S2: one human look at 100% at (725–735, 140–156). If the stroke reads as a mark, treat it as needs-fix.
- Plan text inconsistency, for the plan owner: the S2 `alt` mentions "calm cattle" while its `must_show` forbids animals.
- Consistency observation (not a defect): Krishna's blue varies across the set, from deep indigo in S1 to slate in S2–S6 to saturated mid-blue in S9. Only S4 and S10 fall below the numeric limit.
- Any revised version needs its own fresh exact-checksum review bound to the same plan bytes.

## 6. Captain-call inventory

I inventoried the whole report. It raises **no** question that belongs to the captain. The needs-fix and uncertain items are production defects for the producer and firstmate to act on. The pending captain art approval is the standing state, not a decision this review raises. The inventory is attested empty with `fm-captain-hold.sh complete d050-review-e --none`. It printed "complete: d050-review-e captain-call inventory reviewed" and exited 0.

## 7. Evidence trail

- Hash lists generated from the brief and inbox 001: `.review-scratch/expected.sha256` and `.review-scratch/contract.sha256` in worktree slot 8, both checked with `sha256sum -c`. Every line printed `OK`.
- Crops and skin patches: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/8/narayaneeyam/.review-scratch/crops/`. This is a disposable worktree, so the numbers that matter are recorded in this report.
- Inbox message 001 (adding the character files to the contract list) was read, acted on (11 contract hashes verified) and moved to `handled/`.
