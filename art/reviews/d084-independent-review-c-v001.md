# D084 independent landscape candidate review

## Scope and method

I independently inspected the three selected landscape candidates at native resolution and in focused enlargements. This review is bound to the exact frozen plan and contract bytes listed below and to each candidate's verified SHA-256. I mapped references through the final plan and `content/sources/d084/reference-map.json`, then compared the numbered photos. I checked faces, limbs, hands and feet, attire, scene composition, text/signature artifacts (including corners, ground and vegetation), skin color, and character contracts. Crops and enlargements were written only to `.review-scratch/` in my worktree; candidate, source, contract, and reference inputs were not edited.

The supplied checksum check was run as requested:

```text
sha256sum -c /home/gehariharan/firstmate-narayaneeyam-mate/data/d084-review-c/expected.sha256
.../artifacts/d084/s009/landscape/candidate-v001.png: OK
.../artifacts/d084/s010/landscape/candidate-v002.png: OK
.../artifacts/d084/s011/landscape/candidate-v004.png: OK
```

The three candidates are 1672×941, 1671×941, and 1672×941 respectively. I used ImageMagick `identify` and `magick ... -crop ... +repage` with explicit outputs under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/15/narayaneeyam/.review-scratch/`. Skin patches were measured from the original PNG pixels with a small Python/`magick ... txt:-` script that computes per-channel medians; the reported regions are skin-only.

## Exact bytes reviewed

All actual contract hashes equal the expected hashes in the task brief. The frozen final plan hash is repeated in each candidate section to make the byte binding explicit.

| Frozen contract | SHA-256 |
|---|---|
| `art/plans/d084.json` | `dfc903835772bd33b700445bb1bd0c61d1f36553a14195337d99c818cd9a51d4` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/brahmins/character.json` | `ee6f618e0dd1b82fae4f7ab0a37abdee5cf6edb7a0544410a55e5fbc996f7b07` |
| `art/bible/characters/draupadi/character-v001.json` | `e46169f8ab32130aaab1329bdb1db83ef54ed6e845b69e6c37ac270f56c43202` |
| `art/bible/characters/gopas/character.json` | `06ba363afb4ceff408375ee6460f0ba83fc05d7c55dad42beb4d775d07d6bdb0` |
| `art/bible/characters/gopikas/character.json` | `a467a2342ad1504311a8ca82cc388c25940823adb8b5705be1bcf641f8b17665` |
| `art/bible/characters/krishna-dwaraka-adult/character-v001.json` | `9ca8670ca55e04588cd67a9d803a6520a51b5e56278a304fa52cdf4780ee7355` |
| `art/bible/characters/radha/character-v001.json` | `21e18755185bcb0e69099f2b08d5e8c47f74b6e80aadd4e22650dcd9697534c5` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/vasudeva/character.json` | `b48f743c0d11b884adecf7f61e0d33d26f5f58a5b58dbb21197c1469c54d0ec8` |
| `art/bible/characters/yadavas/character-v001.json` | `49502205b91d08b98ae7e245da213f27d4e20c97145c0df40d00d9a72728aada` |
| `art/bible/series-amendment-v001.json` | `1f9eb6feea1f78827d1597a9eb74cc16cd6a2aca363ae4719da31c8a7d592476` |

Project source hashes: `content/sources/d084/reference-map.json` is `39f0f1f36fa9bf3aae5a96eeb79815ff2e49b8a72efcbdb712dc68303822bbae`. The specified `content/sources/d084/photo-captions.txt` was not present (`sha256sum` returned “No such file or directory”), so it has no hash to report. The reference-map entries and final plan still identify the photo numbers and summarize the disclosed mismatches. Each mapped project photo 009.jpg, 010.jpg, and 011.jpg has the same SHA-256 as its corresponding OneDrive copy; hashes match the values in the map.

Relevant line references:

- Frozen plan stanzas 9–11 and each candidate version/hash/reference assessment: `/home/gehariharan/firstmate-narayaneeyam-mate/data/d084-production/review-contract-c/art/plans/d084.json:519`, `:577`, `:635` (entries end at lines 575, 633, 690).
- Reference map entries for stanzas 9–11: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/content/sources/d084/reference-map.json:100`, `:111`, `:122`.
- Canonical stanza records: `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/4/narayaneeyam/content/daskams/d084.json:153`, `:170`, `:187`.
- Adult Krishna contract (blue skin, bare forehead, costume/jewelry, anatomy): frozen `.../characters/krishna-dwaraka-adult/character-v001.json:15-23`; Radha skin/clothing/anatomy: frozen `.../characters/radha/character-v001.json:8-20`; Vasudeva skin/clothing: frozen `.../characters/vasudeva/character.json:20-26`; sage group: frozen `.../characters/sages/character.json:7-19`.

## Candidate reviews

### Dasakam 84, stanza 9 — landscape v001

- **Candidate:** `artifacts/d084/s009/landscape/candidate-v001.png`
- **Verified candidate SHA-256:** `29575b0dc7fec4b3d117600cd36ec8c380791bbbd754e329d8c468d33119d290`
- **Plan binding:** frozen `art/plans/d084.json`, SHA-256 `dfc903835772bd33b700445bb1bd0c61d1f36553a14195337d99c818cd9a51d4`.
- **Inspection finished:** `2026-12-06 03:27:14 UTC` (from `date -u` at completion of this image's inspection).
- **Anatomy:** Krishna, Vasudeva, and the sages are distinct and proportionate; I saw no extra, fused, detached, duplicated, or malformed bodies or limbs. Krishna has one face, two arms, and two legs. The sages' gestures, folded legs, and feet appear attached and ordinary.
- **Faces:** Faces are legible and not duplicated. A pale ochre vertical stroke is visible on Krishna's forehead, approximately native pixels `x=285–294, y=169–184`. The adult Krishna contract requires a bare, unmarked forehead; this is a visible contract defect.
- **Hands/feet:** Krishna's overlapping lap hands show five digits on the upper hand; the lower hand is partly occluded, with no visible extra or fused digit. Both blue feet show five toe tips each in the enlarged view. Vasudeva's joined consultation gesture has five visible fingertips on each pressed palm; one folded bare foot shows five toes and the other is occluded by his pose. No malformed extremity is visible.
- **Clothing and cast:** Vasudeva wears a plain ivory dhoti and cream drape, with no royal finery; the sages are a small distinct group in cream/saffron and ochre. Vasudeva's partly bare upper torso is ordinary traditional male dress and is not a defect. Clothing is opaque and modest.
- **Text/signature artifacts:** None found in the full image or inspected ground, altar, and corners; no readable text, signature, logo, or watermark.
- **Scene and reference fidelity:** The scene shows Vasudeva consulting sages, Krishna quietly present, their amused expressions, and a modest sacrificial altar. Reference 009.jpg depicts sages around a fire but omits Vasudeva and Krishna; that disclosed deviation is present in the source photo, and the candidate correctly follows the stanza plan. No required scene element is missing.
- **Character/deity contract and color:** Krishna's skin-only patch at native `x=250–270, y=220–240` has median RGB `(52, 95, 165)`, B−R `113`, consistent with the deep indigo contract. A sage skin-only patch at `x=1068–1088, y=243–263` has median RGB `(191, 109, 42)`, R−B `149`; at full size it reads orange/copper rather than natural warm brown and exceeds the amendment's approximately 140 ceiling. This is a viewer-noticeable palette defect.
- **Verdict: needs-fix.** The forehead stroke and copper-reading sage skin are independently visible defects for this exact candidate checksum.

### Dasakam 84, stanza 10 — landscape v002

- **Candidate:** `artifacts/d084/s010/landscape/candidate-v002.png`
- **Verified candidate SHA-256:** `ba8f4ef905f5f993a50bbe80afcf25d1fe28186b4828a5b32928ebaf2e125c7c`
- **Plan binding:** frozen `art/plans/d084.json`, SHA-256 `dfc903835772bd33b700445bb1bd0c61d1f36553a14195337d99c818cd9a51d4`.
- **Inspection finished:** `2026-12-06 03:29:30 UTC` (from `date -u` at completion of this image's inspection).
- **Anatomy:** Krishna and the surrounding Yadava friends and gopas are distinct, attached, and proportionate; I saw no duplicated or fused people or extra limbs. Krishna has one face, two arms, and two legs. His extended hand has five visible digits; the lap hand has five, with the thumb partly tucked. The visible blue foot has five toe tips in the enlarged view; the other is overlapped by cloth. No malformed hands or feet are apparent.
- **Faces:** Faces are distinct and legible. A narrow pale ochre vertical stroke appears on Krishna's forehead at approximately native pixels `x=680–692, y=244–261`. His adult contract requires a bare, unmarked forehead; this is a visible contract defect.
- **Hands/feet:** The open right hand's four fingers and thumb are individually resolved. Four fingers and a tucked thumb are visible on the lap hand. Five toe tips are resolved on the exposed foot; the opposite foot is mostly hidden by the dhoti. No wrong or fused digits are visible.
- **Clothing and cast:** The Yadavas and gopas wear opaque traditional garments in the plan's muted palette. Krishna's matte ochre painted necklace, armlets, and bangles remain flat rather than metallic or reflective; no tall crown is present. No exposed or sexualized framing.
- **Text/signature artifacts:** None found on the canopy, ground, vegetation, offerings, or corners; no readable text, signature, logo, or watermark.
- **Scene and reference fidelity:** The candidate centers Krishna among the friends and cowherds at a restrained yajna gathering, with a modest altar and offerings. Reference 010.jpg depicts a large yajna but does not clearly center Krishna or the gopas; that disclosed deviation is present, and the candidate follows the complete canonical scene. No required cast member or scene element is missing.
- **Character/deity contract and color:** Krishna's skin-only patch at native `x=665–685, y=275–295` has median RGB `(66, 102, 145)`, B−R `79`, meeting the indigo-blue requirement. A human skin-only arm patch at `x=380–400, y=490–510` has median RGB `(233, 185, 114)`, R−B `119`; it reads warm brown at full size. The visible forehead stroke remains the confirmed contract issue.
- **Verdict: needs-fix.** The unallowed forehead stroke is visible at full size for this exact candidate checksum.

### Dasakam 84, stanza 11 — landscape v004

- **Candidate:** `artifacts/d084/s011/landscape/candidate-v004.png`
- **Verified candidate SHA-256:** `ce285c26de79171a9852d395f29f32ae687c9f5f0d49b7920ce72ae127c4b764`
- **Plan binding:** frozen `art/plans/d084.json`, SHA-256 `dfc903835772bd33b700445bb1bd0c61d1f36553a14195337d99c818cd9a51d4`.
- **Inspection finished:** `2026-12-06 03:33:01 UTC` (from `date -u` at completion of this image's inspection).
- **Anatomy:** Krishna and Radha are distinct, with attached limbs and ordinary proportions. I saw no duplicate or fused people. The two harnessed horses are separately recognizable, with distinct heads and legs; no malformed creature anatomy is visible. Krishna has one face, two arms, and two legs.
- **Faces:** Faces are legible and not malformed. Krishna has a bright ochre vertical fleck at approximately `x=770–780, y=143–159`, contrary to the adult contract's bare forehead. Radha has an ochre fleck near `x=739–746, y=232–243` and a pale vertical/curved stroke near `x=778–784, y=247–262`; neither mark is disclosed in her character contract or the scene plan. These are visible face-mark defects. Krishna's head, circlet, and feather remain within the image; I did not find a face or extremity cut off by the frame.
- **Hands/feet:** Krishna's visible hand across Radha's back shows five fingers; his second hand is wrapped behind her waist, with digits largely occluded. Radha's hand against his chest shows five fingers; her other hand is hidden. Krishna's nearer foot shows five toe tips, while the far foot is partly overlapped; Radha's feet are visible beneath her sari with five toes each. No wrong or fused digits are visible.
- **Clothing and cast:** Radha wears an opaque village sari with restrained jewelry; Krishna wears a fully covering dhoti and upper cloth. Their embrace is gentle and devotional, without a kiss or eroticized framing. Chariot attendants are distinct supporting figures in modest traditional dress.
- **Text/signature artifacts:** None found in the flowers, ground, road, corners, or chariot; no readable text, signature, logo, or watermark.
- **Scene and reference fidelity:** The pair share a respectful farewell in a grove; the road, waiting chariot, and attendants suggest Krishna's return. Reference 011.jpg is an intimate pair in a starry floral setting, unlike the canonical farewell and return; that disclosed deviation is present, while the candidate follows the plan's peaceful farewell. No required scene element is missing.
- **Character/deity contract and color:** A Krishna skin-only patch at native `x=740–760, y=190–210` has median RGB `(71, 89, 123)`, B−R `52`, meeting the deep indigo requirement. A Radha cheek patch at `x=760–780, y=230–250` has median RGB `(203, 112, 43)`, R−B `160`; it visibly reads orange/copper, not warm brown, and exceeds the amendment's approximately 140 ceiling. This is a viewer-noticeable palette defect.
- **Verdict: needs-fix.** The unapproved marks on Krishna and Radha and the orange/copper-reading Radha skin are visible defects for this exact candidate checksum.

## Recommendation and review state

Revise all three candidates to address the image-specific defects above, then request a fresh independent review bound to the new image checksums and the same frozen plan/contract bytes. This review does not approve artwork or update any approval manifest; all three candidates remain unapproved. I found no new captain decision to raise: the pending captain art approval is the existing standing state, not a decision from this review. My captain-call inventory for this review is empty.
