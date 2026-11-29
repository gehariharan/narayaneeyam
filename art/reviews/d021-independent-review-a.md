# Independent visual review — D021 landscape candidates

**Review time:** 2026-11-29T15:03:58Z (UTC; each selected image inspected separately at native resolution and in focused crops during this review session).  
**Scope:** Selected landscape candidates S001–S012 only. This is independent visual review bound to each listed SHA-256 and to the exact frozen plan and character-contract bytes below. It is not artwork approval. All art remains unapproved.

## Outcome

- **Needs-fix:** S001, S002, S003, S004, S005, S008, S009, S010, S012.
- **Pass:** S006, S007, S011.
- **Uncertain:** none.

The needs-fix findings are visible defects or plan/contract violations, not producer observations carried over as independent review. The disclosed photo mismatches for S005, S006, S010, S011 and S012 are present; in each case I judged the candidate against the canonical plan as instructed. S010's previously reported pale forehead streak is not visible in the inspected v004 face crop. It still needs-fix for the top-edge crop described below.

## Integrity, references, and method

The specified ready-made list was checked without modification using:

```sh
sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d021-review-a/expected.sha256'
```

Every line returned `OK`, including all 12 selected candidates, the reference map and captions, and every frozen contract. Candidate hashes are repeated per image below. Candidate native dimensions are 1670–1672 × 941 pixels. I opened each selected candidate separately at native resolution, then made enlargement crops in `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/3/narayaneeyam/.review-scratch/d021-review-a/`; those scratch files are outside `artifacts/` and `intake/`. No input image was altered. I also opened numbered references `001.jpg` through `012.jpg` separately and confirmed their bytes match the same-named OneDrive intake photos. The unmapped `nostanza-01.jpg` was not used as a stanza reference.

Reference-to-stanza mapping is one-to-one, photos 001–012, per [reference-map.json](/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/7/narayaneeyam/content/sources/d021/reference-map.json:2) and chapter entries [d021.json](/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/7/narayaneeyam/content/daskams/d021.json:16). The photo captions are at `intake/D021/photo-captions.txt`; the relevant stanza caption anchors are in the plan entries cited below. The five disclosed mismatches are documented in the frozen plan: S005 (hybrid human-fish photo; plan lines 248–257), S006 (humanoid deity seated on tortoise; 292–301), S010 (labelled modern map; 470–479), S011 (labelled scorpion; 514–523), and S012 (reclining Lord on separate serpent couch; 559–568).

### Contract and source hashes actually read

All actual hashes below match the expected frozen values. The per-stanza visual directions are in the cited stanza entry of the final plan. The relevant character sheets were read from the frozen `art/bible/characters/` tree.

| File | SHA-256 |
|---|---|
| `art/plans/d021.json` (final frozen plan) | `cfde5f611ae1de18d40f765ef8b7792e7580cb9f7f05494abef1ff19f062ad7c` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `characters/aryama/character.json` | `ce0cb8285ee40f547c2585cd6ee8595f2dd350786f28e19e96fd350d28d4fa41` |
| `characters/bhattathiri/character.json` | `85250f4fee4e6928bb7ba41d5c54aaccdb226879e7880d2cf79951e01897b535` |
| `characters/bhudevi/character.json` | `8fba662e0bf6f7257c4b09e3efd6d75a78fa242728f66fa5e39a73562dad04bf` |
| `characters/brahma/character.json` | `839148939946eb9fa1931b0bc34e015026a21a423c3234cd03a373d3c7dd2389` |
| `characters/d027-kurma/character.json` | `0e88aac21ec005cc069c7f0e7a467bfbf64d8e795978c20ea47ae0ea14a525b6` |
| `characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `characters/d031-prahlada/character.json` | `36d52eab32fa0cd267acef13136e96d8fbe4bd3ba9498de9ba9bca2c30b409b7` |
| `characters/d056-naga-wives/character.json` | `ec09c81912b6d0914d8d702c49578d89dec2d132a8f1e218400d2fd2360d0666` |
| `characters/hanuman/character.json` | `f9293002bf7389ea3bee583a5cd2c4f4d5b20642ae44a6590ce0c614e244b8a9` |
| `characters/lakshmi/character.json` | `541fc9d30aed43e142a7bd195b994710bd91d834df484a6b9e4eba2f7c74ef8c` |
| `characters/matsya/character.json` | `a9a4c1bb33d50c6ad9f6f58c43e256647e6f4393193e99ae0d4919d485b58ff9` |
| `characters/nara/character.json` | `d471169d678bac66c0dbbc738db053428631dd89457f8f21d2596965419be628` |
| `characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `characters/rama/character.json` | `6cddaa94cec95d18971ae728ec1dce2a77e99f5b673d1e17353d4df030912063` |
| `characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `characters/shishumara/character.json` | `5c364f0d2784ebc20b1c1457f03d942853214deb33abc76dddd9d697dc0caa6b` |
| `characters/shiva/character.json` | `cf55e863899b7c948208f234295ad20ed723393ee879d4b16f8cd9251010228f` |
| `characters/uma-d029/character.json` | `10a67fe2054d31325697e899df1f9905700e4145fed6acf4a9c8bb7ed10e8d03` |
| `characters/varaha/character.json` | `76a352c0d1a766a95deec6db9c42bdf13eeafd3aac48fbefb3545f5df1f94ed3` |
| `content/sources/d021/reference-map.json` | `bf2c17c8f9d53cc814b3321a4f47a0c2cffb43364aa6bd1c847cb51293b40420` |
| `intake/D021/photo-captions.txt` | `e01078b0944311062f6ba2d1cd918248a9ca096b3e049eb118f5d126f208077a` |

Human-skin measurements below are channel medians from the stated skin-only source-pixel boxes; `R−B` is median red minus median blue. They are local measurements, not copied producer values. A warm-brown result is judged by both the number and how it reads at full image size. I used native image view plus ImageMagick inspection/crops; no software tests were used as a substitute for viewing.

## Image-by-image findings

### S001 — candidate-v004.png

**Candidate SHA-256:** `2565b2ff0326cc609d5710b0c5cc1e65be7561ffde3c6483be78a857519b4574`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:58` stanza entry; scene action and composition at lines 75–80.

- **Anatomy:** One four-armed Sankarshana, Shiva, Gauri and three other women are distinct; no fused or duplicated bodies observed.
- **Faces:** Faces are coherent and recognizable. Sankarshana has a clearly visible U-shaped forehead mark at approximately x=1330–1355, y=165–205. The plan and D027 sheet do not disclose it; the allowed U-shaped namam exception is for young Krishna. This is a visible contract defect.
- **Hands/feet:** The deity's four hands hold attributes without a visible extra limb. Shiva's joined hands and folded feet show no clear defect; small toe separations on the folded feet are not reliably resolvable at native size.
- **Clothing and cast:** Modest traditional clothing; bare male upper torso is ordinary traditional dress. The women read as natural warm brown. A skin-only patch at x=460–484, y=400–424 has median RGB 179/108/45, R−B **134**; it reads warm brown.
- **Text/signature artifacts:** None seen in the full frame, ground, foliage, or corners.
- **Scene/reference fidelity:** Photo 001 is the Shiva/Sankarshana woodland cue and the candidate uses the canonical devotional scene. However, Shiva is seated cross-legged at lower left (approximately x=45–330, y=350–900), not kneeling as the plan specifies. This is plainly visible at full size.
- **Character/deity contract:** The U mark is undisclosed; the image otherwise keeps deep indigo Sankarshana and cool blue-grey Shiva.
- **Verdict: needs-fix** — remove the uncontracted forehead mark and place Shiva in the planned kneeling posture.

### S002 — candidate-v003.png

**Candidate SHA-256:** `0bb1923ec5bfbfc6f32e299996f83db14f5d2782adb8076b529b1570974cc05b`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:103`; scene and all-visible-heads/hands direction at lines 119–124.

- **Anatomy:** Horse-headed Lord has one head, four attached arms and a recognizable calm muzzle; three distinct sages are present. No extra or fused limbs observed.
- **Faces:** The horse face and sages' faces are distinct and undistorted; no unexplained forehead stroke was seen.
- **Hands/feet:** The Lord's lower blessing hand has five visible digits; the attribute hands connect to wrists. His visible bare foot has five discernible toes. Sages' prayer fingers are small but no wrong digit is visible.
- **Clothing and cast:** Sages wear cream/ochre traditional cloth; a sage skin-only patch at x=80–94, y=600–614 has median RGB 178/108/57, R−B **121**, and reads warm brown. The deity is matte deep blue.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** Photo 002 depicts Hayashirsha under a tree; the candidate follows the horse-headed form, three-sage group, and broad-tree setting.
- **Character/deity contract:** The crown at approximately x=970–1115, y=25–205 is a conspicuous tall, stacked multi-tier crown, rather than the restrained crown/diadem and modest sacred attributes in the D027 sheet and plan. This is visible as elaborate regalia.
- **Verdict: needs-fix** — reduce the tall tiered crown to the restrained contract form.

### S003 — candidate-v003.png

**Candidate SHA-256:** `4894c351a4097ef2f7bf8153e4f716f67e9cd59506ec34bc33d5181f72e32808`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:147`; canonical calm-white Narasimha and Prahlada direction at lines 160–169.

- **Anatomy:** One tall Narasimha with four attached arms, one kneeling Prahlada and two distinct background devotees; no fusion or duplicate people observed.
- **Faces:** Narasimha is calm and pale cream-white. A narrow U-shaped forehead mark is visible around x=925–945, y=90–120, not disclosed by the plan or character sheet. Prahlada is rendered as a curly-haired young boy, visibly at odds with the referenced Prahlada contract's mature proportions/identity.
- **Hands/feet:** Narasimha's attribute hands connect correctly; Prahlada's joined hands show no visible digit error. Feet are present and not cut off; their toe divisions are too small to resolve reliably at native size.
- **Clothing and cast:** Modest traditional garments. A Prahlada skin-only patch at x=500–514, y=550–564 has median RGB 116/59/7, R−B **109**; it reads brown, not orange.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** Photo 003 is a crowded, ornate throne scene; the candidate correctly follows the plan's quiet knowledge-giving scene rather than copying the throne, glow, or crowded source composition.
- **Character/deity contract:** The uncontracted forehead mark and boy-like Prahlada conflict with the plan's referenced mature character contract.
- **Verdict: needs-fix** — remove the forehead mark and depict Prahlada at the contracted mature stage.

### S004 — candidate-v003.png

**Candidate SHA-256:** `e8435329af01b735af72108bcd8882394201c470af2948a3206f1660b8b5f963`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:192`; two-armed Kamadeva form and composition at lines 209–214.

- **Anatomy:** The Lord has two arms; Lakshmi is seated, and three distinct male worshippers are present. No fused or duplicate figures observed.
- **Faces:** Main faces are coherent. The Lord has a large red/yellow U-shaped forehead mark at approximately x=810–845, y=150–205; no such mark is disclosed by this plan or D027 sheet. Lakshmi's small red bindi is allowed by her character sheet.
- **Hands/feet:** The visible lower Lord foot reaches the bottom image edge. At approximately x=760–890, y=900–940 its toe ends are visibly intersected by the canvas edge; fewer than five complete toes can be verified. This is an actual frame crop of a main figure extremity, not a miniature-resolution issue. Lakshmi's hand holds the lotus; her resting hand is natural.
- **Clothing and cast:** Traditional dress; the three sages and Lakshmi are distinct. Lakshmi skin patch x=1320–1334, y=570–584 has median RGB 174/105/56, R−B **118**, and reads warm brown.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** Photo 004 is an ornate Cupid-like source. The candidate uses one Lord, small bow and perched parrot, Lakshmi, and three worshippers without a separate Cupid; the devotional scene is correct.
- **Character/deity contract:** The uncontracted forehead mark and bottom-edge-clipped foot violate the stated rules.
- **Verdict: needs-fix** — remove the forehead mark and recompose with the whole main foot inside the frame.

### S005 — candidate-v004.png

**Candidate SHA-256:** `0d7bb8d415f158995a92f70940084046f40b19d2ac0896c40cc7e661cb66b096`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:237`; disclosed source mismatch and fish-only form at lines 248–257.

- **Anatomy:** Matsya is one coherent fish with a single horn, natural fins and full tail; no human torso or arms. Manu is one intact worshipper.
- **Faces:** Manu's face is coherent; the fish eye and mouth are cleanly drawn.
- **Hands/feet:** Manu's joined hands show no visible extra or missing digit. Both feet are visible; five toes are individually discernible on each at the enlarged crop.
- **Clothing and cast:** Manu's simple dhoti and wrap are modest; bare upper torso is ordinary traditional dress. Producer disclosed Manu R−B 176. My skin-only 15×15 patch at x=250–264, y=400–414 has median RGB 184/103/37, R−B **147**. At full size and enlarged view his skin reads orange/copper; this exceeds the cap and fails visually.
- **Text/signature artifacts:** None seen in the grass, water, or corners.
- **Scene/reference fidelity:** Photo 005 uses the disclosed humanoid half-fish. Candidate v004 correctly shows a coherent fish in the water and Manu worshipping from shore, per canonical plan.
- **Character/deity contract:** Fish palette and anatomy conform; Manu's orange/copper skin fails the required warm-brown appearance.
- **Verdict: needs-fix** — recolor Manu's skin to visibly warm brown.

### S006 — candidate-v002.png

**Candidate SHA-256:** `8411a6533c838ad8b989cb5b532711c7a572e1f114b7b610abdd63639b54255c`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:280`; disclosed source mismatch and Kurma/Mandara contact at lines 292–301.

- **Anatomy:** Kurma is a non-humanoid tortoise with one head, one shell, four attached legs and a short tail; the mountain base contacts the shell. Aryama stands on shore. No human arms or torso are added to Kurma.
- **Faces:** Aryama's face is clean and distinct; Kurma has one natural tortoise head.
- **Hands/feet:** Aryama's visible main foot at approximately x=160–250, y=850–900 shows five toes; the joined hands show no visible digit defect.
- **Clothing and cast:** Aryama's cream/ochre clothing is modest. His skin-only patch at x=190–204, y=430–444 has median RGB 169/88/29, R−B **140**; it visibly reads warm brown, not orange/copper.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** Photo 006 depicts a humanoid deity seated on a tortoise (the disclosed mismatch). The candidate follows the canonical tortoise-body form and cross-section composition, with Mandara borne directly by the shell.
- **Character/deity contract:** Kurma's anatomy and Aryama's palette conform.
- **Verdict: pass** — no visible defect under the review standard.

### S007 — candidate-v003.png

**Candidate SHA-256:** `2fe9d32b547278770c3bb9889e678c14f40558ba4d7c94e2e2dfa709ab08f05b`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:324`; Varaha and distinct kneeling Bhudevi at lines 336–345.

- **Anatomy:** Varaha has one recognizable boar head, long snout, tusks and four natural legs/hooves. Bhudevi is one separate two-armed goddess, not fused with the boar or earth.
- **Faces:** Both faces are coherent; no uncontracted forehead stroke seen.
- **Hands/feet:** Bhudevi's joined hands are attached and natural. Varaha's four hooves are visible; no malformed hoof or extra leg. Bhudevi's feet are concealed by her seated sari, not cropped.
- **Clothing and cast:** Bhudevi's sari is modest. Her skin-only forearm patch at x=360–374, y=620–634 has median RGB 179/99/42, R−B **137**; it reads warm brown. Varaha's matte blue is consistent with the plan's divine palette.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** Photo 007 is used as a deity-and-goddess cue; the candidate follows the plan's unmistakable boar head and calm Uttarakuru worship scene rather than copying its humanoid form.
- **Character/deity contract:** Boar identity and distinct goddess anatomy conform.
- **Verdict: pass** — no visible defect under the review standard.

### S008 — candidate-v001.png

**Candidate SHA-256:** `09566e9905ee8185110e659fb89bfef26b5e91c777b4a37bccfa5be17a2f20cc`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:368`; one Rama and one Hanuman composition at lines 380–389.

- **Anatomy:** One two-armed Rama and one simian-faced Hanuman with two arms, two legs and one continuous attached tail. No duplicate Rama or inset figures.
- **Faces:** Hanuman's face is recognizably simian and Rama's face is clear. Rama has a conspicuous white/yellow U-shaped forehead mark at approximately x=950–980, y=90–135, not disclosed by the Rama sheet or plan.
- **Hands/feet:** Rama's open blessing hand has five visible digits; both visible Rama feet show five toes each. Hanuman's joined hands are connected without a visible error; his exposed foot shows five toes.
- **Clothing and cast:** Rama's blue is muted and Hanuman's fur is tawny brown; both are modestly dressed.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** Photo 008 contains multiple Ram Darbar insets and an oversized Hanuman; the candidate correctly presents one standing Rama and one kneeling Hanuman in a quiet landscape.
- **Character/deity contract:** The Rama forehead mark is unauthorized; Hanuman's single tail remains attached.
- **Verdict: needs-fix** — remove the undisclosed forehead mark.

### S009 — candidate-v002.png

**Candidate SHA-256:** `85f8061cc080a0ac80c1c2a12ef14ac92afa261b735f932c1073ab5521decff0`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:412`; pair, Narada, and sages composition at lines 426–435. D027 arm contract is at `characters/d027-vishnu/character.json:15–18`; Nara skin rule is in `characters/nara/character.json`.

- **Anatomy:** Narayana has four attached arms and one head. Nara is only partly inside the frame: at the right edge, approximately x=1630–1671, y=150–600, his face and body are cut off. This is a key named figure, not a peripheral limb running naturally off the mural edge.
- **Faces:** Narayana's U-shaped forehead mark at approximately x=825–850, y=95–130 is not disclosed by the plan or D027 sheet. The foreground veena bearer at approximately x=170–430, y=340–700 reads as a woman (face, floral hair adornment and sari-like dress), not the planned mature ascetic Narada.
- **Hands/feet:** Narayana's open blessing palm shows five digits; the other hands connect to attributes. The deity's visible foot shows five toes. Narada's veena is held with connected hands; small sage digits are not resolvable, with no visible error.
- **Clothing and cast:** Nara's skin-only patch at x=1600–1614, y=400–414 has median RGB 249/141/64, R−B **185**, and reads orange/copper, above the character's warm-brown limit. The foreground veena bearer has a warm-brown patch at x=350–364, y=370–384 with RGB 177/99/45, R−B **132**.
- **Text/signature artifacts:** None seen.
- **Scene/reference fidelity:** Photo 009 is a devotional gathering cue. The candidate includes Narayana, Nara, Narada/veena and worshippers, but Nara is cropped despite the planned clear central pair; the source does not establish Narada likeness.
- **Character/deity contract:** The undisclosed mark, cropped Nara, orange Nara skin, and feminine-coded foreground Narada depiction conflict with the scene/character directions.
- **Verdict: needs-fix** — restore the full Nara figure in frame, remove Narayana's forehead mark, correct the warm-brown Nara skin, and depict Narada as the contracted ascetic sage.

### S010 — candidate-v004.png

**Candidate SHA-256:** `2105a7beffd6458b00b8cc039eea6de9a6d914e8035a8808bebb44f4825fcf4e`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:458`; disclosed source mismatch and six-form direction at lines 470–479.

- **Anatomy:** Six elemental/cosmological forms are legible, including Brahma with four heads and four arms; no malformed hand or duplicated figure visible. The small forms are too small for reliable digit counts and show no visible wrong digit.
- **Faces:** The corrected top blue figure's forehead is clear from headband to brow; no pale vertical streak, fleck, or mark is visible in v004. The top figure's hair/bun is cut by the upper frame edge at approximately x=755–840, y=0–20; this is a visible crop of a key deity's head.
- **Hands/feet:** Elemental figures are miniature in the full panorama; digits and toes are below reliable resolution, an observation only. No visible wrong limb or hand.
- **Clothing and cast:** The six personifications use scene-appropriate muted divine tones; Brahma reads rose-ochre. No warm-brown human skin patch applies to these principal figures.
- **Text/signature artifacts:** No text, labels, or map lettering copied from photo 010; no signature/watermark seen.
- **Scene/reference fidelity:** Photo 010 is a labelled modern-style map (disclosed mismatch). Candidate v004 replaces it with six text-free cosmological bands and the six named forms.
- **Character/deity contract:** The forehead correction is present. The top-edge crop still violates the no-cutoff rule for a key figure.
- **Verdict: needs-fix** — recompose the top wind-form figure fully inside the frame.

### S011 — candidate-v002.png

**Candidate SHA-256:** `692ce8da96659dbf21b4efb66c7333dc446dfea9bd33441059431ff3fce2e012`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:502`; disclosed scorpion mismatch and coherent aquatic form at lines 514–523. Shishumara contract: `characters/shishumara/character.json:11–24`.

- **Anatomy:** One continuous aquatic creature with one head, fins and tail; no humanoid arms/legs, scorpion pincers, segmented scorpion tail, or detached body parts.
- **Faces:** The creature's single face is clean; no human/deity forehead mark issue.
- **Hands/feet:** The three sages are small, distinct worshippers. Their folded digits and covered feet are miniature and not reliably resolvable; no visible defect.
- **Clothing and cast:** Traditional sage garments. A sage skin-only patch at x=150–164, y=600–614 has median RGB 173/99/45, R−B **128**, and reads warm brown. Sky and creature are deep matte indigo.
- **Text/signature artifacts:** No photo caption or scorpion label copied; no star labels, signature, or watermark.
- **Scene/reference fidelity:** Photo 011 visibly labels and depicts a scorpion (disclosed mismatch). Candidate instead gives the planned dolphin-like cosmic Shishumara; one bright star sits near the tail.
- **Character/deity contract:** Aquatic anatomy, celestial markers and matte palette conform.
- **Verdict: pass** — no visible defect under the review standard.

### S012 — candidate-v004.png

**Candidate SHA-256:** `a85ef0b380e11655ae1f3df6ddca945214a4b7f998777b92b1e601e21cad1b6b`  
**Reviewed UTC:** 2026-11-29T15:03:58Z  
**Plan reference:** `art/plans/d021.json:546`; disclosed source mismatch and Shesha/plough/attendants direction at lines 559–568. D027 arm contract at `characters/d027-vishnu/character.json:15–18`; naga anatomy at `characters/d056-naga-wives/character.json:9–15`; Bhattathiri continuity at `characters/bhattathiri/character.json:17–27`.

- **Anatomy:** The Lord has two arms, one blessing hand and one holding the plough; the fan of attached hoods belongs to one Shesha form. Three naga women have separate upper bodies and tails; no fusion or duplicated face/tail observed.
- **Faces:** Lord and attendants are coherent. The Lord has a conspicuous orange U-shaped forehead mark at approximately x=795–820, y=190–235, undisclosed by the plan and D027 sheet. Bhattathiri shows his horizontal ash stripes; a separate central mark is not clearly discernible at native size.
- **Hands/feet:** Lord's open palm has five visible digits; plough hand remains attached. Naga women's prayer hands are connected. Lord's feet are covered by his blue garments; attendants' tails, not human feet, are visible.
- **Clothing and cast:** Modest traditional wraps; no nudity or sexualized framing. Producer disclosed Bhattathiri R−B 154 and naga-wife range 147–156. My skin-only patches measured: Bhattathiri at x=205–229,y=600–624 RGB 199/110/45, R−B **154**; naga wife 1 at x=1250–1274,y=510–534 RGB 200/111/45, R−B **155**; wife 2 at x=1400–1424,y=500–524 RGB 177/107/19, R−B **158**; wife 3 at x=1450–1464,y=455–469 RGB 197/109/43, R−B **154**. The naga-woman samples and Bhattathiri sample exceed the 145 ceiling; the naga skin reads orange/copper, and Bhattathiri does not meet the required warm-brown measurement.
- **Text/signature artifacts:** None seen in cave, ground, water, or corners.
- **Scene/reference fidelity:** Photo 012 shows a reclining Lord on a separate serpent couch (disclosed mismatch). Candidate correctly shows the blue-clad Shesha form seated with a held plough, Bhattathiri kneeling and three attending naga women.
- **Character/deity contract:** Forehead mark and measured skin residuals violate the stated constraints. Hood count and serpent-woman anatomy are coherent.
- **Verdict: needs-fix** — remove the undisclosed forehead mark and recolor Bhattathiri and naga-wife skin to visibly warm brown within the stated range.

## Recommendation and approval state

Regenerate the needs-fix versions listed above, preserving these candidates unchanged as historical versions. S006, S007, and S011 pass only for their exact hashes shown here. This review does not approve any image or authorize an approval-manifest change. **Captain-call inventory for this review: empty**; the pending art approval is the standing state, not a new decision raised by these findings.
