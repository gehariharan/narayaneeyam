# D023 independent landscape review B

Review performed on 2026-11-30. This is an independent exact-checksum visual review of the nine selected landscape candidates. It does not approve artwork or change an approval manifest. The verdicts below apply only to the exact candidate checksums listed.

## Method and evidence

- Ran `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d023-review-b/expected.sha256'` exactly as supplied. Every listed line returned `OK`, including all nine candidates, the source-map and caption file, and every frozen contract.
- Read `STUDIO.md`, the frozen D023 plan, the series bible, the character sheets named below, `content/daskams/d023.json`, `content/sources/d023/reference-map.json`, and `intake/D023/photo-captions.txt`. The plan entries and source map identify each selected photo by the same stanza number; the photo itself is context while the Sanskrit-led scene brief controls the mural.
- Opened each candidate separately at native resolution, then inspected focused crops created with ImageMagick `magick ... -crop ... +repage <absolute-output>` under `/home/gehariharan/.treehouse-narayaneeyam-mate/.treehouse/narayaneeyam-9a4f64/2/narayaneeyam/.review-scratch/`. Crop outputs stayed outside `artifacts/` and `intake/`; no input image was modified. `identify -format '%f %wx%h'` reported 1672×941 for S001, S004–S007, S009–S011; S008 was 1670×942.
- Skin measurements use ImageMagick per-channel median values from the skin-only pixel rectangles noted in each entry; reported `R−B` is the difference of the rounded channel medians. The guide in the frozen plan and character sheets is warm brown, usually R−B 110–130, and the captain’s review rule allows up to about 140–145 only when the image visibly reads warm brown.
- Inspected the mapped numbered JPEGs individually. The matching numbered photos in `/home/gehariharan/OneDrive/Pictures/Narayaneeyam Studio/intake/D023/` were present and byte-identical to the local references. Reference hashes below are the source-map values.
- Review time is the real UTC time I finished the final focused inspection of that individual candidate. Coordinates refer to native candidate pixels, origin at upper left.

### Frozen contract SHA-256 values

All values below match the expected checksums in the supplied list.

| Contract file | SHA-256 |
|---|---|
| `art/plans/d023.json` (frozen final plan) | `c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28` |
| `art/bible/series.json` | `cd883d8f451aa26812932ed2f35332d677e52cb7dd905e1d0972b17c92f07aaa` |
| `art/bible/characters/adishesha/character.json` | `d5c14279a218432cf99035e86436523e156167af06563c7890a3ae5954f5790c` |
| `art/bible/characters/apsaras/character.json` | `7cb70047c6f0788f396556702e428409ca82ff6bd51eb289d423fc9eabf1a6cc` |
| `art/bible/characters/asuras/character.json` | `00c00f503c33706c54306461c404e467e54ffcc40266f89190e0376a7d4afded` |
| `art/bible/characters/d023-asikni/character.json` | `c2532434eae868a777ab29bf0189fcd53d6940aa13a20209a748e4af336ec350` |
| `art/bible/characters/d023-chitraketu/character.json` | `8447f44ba03ed2e4b279a8320086de875615c0cf2769a650cb04dccface9e14e` |
| `art/bible/characters/d023-daksha/character.json` | `3bdfe9473e87f7e889f2d2b09e99a8bfe46385ba15c890d7890df60998c6927e` |
| `art/bible/characters/d023-diti/character.json` | `5db0666802aebf18ed10afb2da35d8ec9b6688238b4b3fec24ca7d09b182338d` |
| `art/bible/characters/d023-vishvarupa/character.json` | `e6d166e63068631b3c5eff75cca907fc3a569d9b5cd5ff651bcaa13f2f518ed7` |
| `art/bible/characters/d023-vritrasura/character.json` | `97895729b21c6e57c54b9f1b5c080ca771adf5aed238f725e17a12db0d2a6d8f` |
| `art/bible/characters/d027-vishnu/character.json` | `65205c3f838ba8af093f79cda39978a8b0de3d0cdbc8a0a9aa2510491906bd24` |
| `art/bible/characters/devas/character.json` | `e6b8240053a9bf48c4b2a1843394000aa4f360ec9de318400c21dcdaf4e2f138` |
| `art/bible/characters/indra/character.json` | `1830d705fd78f05ded85faab1fb11787e426ffcc0f7c3f4326005c3ccee20195` |
| `art/bible/characters/narada/character.json` | `841aa373baad9230944390a5019523cea424d23fd3f96ef81b149e7aa4f98806` |
| `art/bible/characters/sages/character.json` | `4c8c717e6cb38c11f39463c131d2bec5528d65fc20c564ccdd203240eaf1152c` |
| `art/bible/characters/shiva-d029/character.json` | `9e87b3de6832e1a62d6d8608635d56af0b72a08a03edcd531529c0b35a22de11` |
| `art/bible/characters/uma-d029/character.json` | `10a67fe2054d31325697e899df1f9905700e4145fed6acf4a9c8bb7ed10e8d03` |
| `art/bible/characters/d023-vishvarupa/character-v002.json` | `5549075f09c9b44368ddba2647f134e93e0327f35cf16ea47e26b1172aa0d7b4` |

The additional read-only source hashes are `content/sources/d023/reference-map.json` — `ac3d0955405b10baa82ae7285d52c17b383b887864a8ac30da6da745c0788355` — and `intake/D023/photo-captions.txt` — `66a0b0251001fbf969dcb916b277bab3163f6b518a3c8b5ea24985412a2ba356`.

Relevant contract locations: frozen plan stanza entries begin at lines 55, 191, 234, 278, 323, 367, 410, 455 and 500 respectively. Series style and its no-text/no-watermark/signature rules are in `art/bible/series.json`. Chitraketu’s identity, skin and restrained-crown requirements are in `art/bible/characters/d023-chitraketu/character.json:10-17`; Vritrasura’s continuation and skin rules are in `art/bible/characters/d023-vritrasura/character.json:10-17`; Daksha’s and Diti’s skin/clothing rules are in their character files at lines 10-17. The source-map records selected photo mappings at lines 12, 67, 78, 89, 100, 111, 122, 133 and 144, in stanza order. The stanza-specific scene and photo guidance are in the corresponding frozen plan entries.

## Candidate reviews

### Stanza 1 — landscape candidate-v005

- **Candidate / exact SHA-256:** `artifacts/d023/s001/landscape/candidate-v005.png` — `493298a014578c7fe340edd7dbf2a8d6a5811a7b3f0ac10b1b4b10ab852d4b1d` (verified OK).
- **Reference:** `intake/D023/001.jpg`, map hash `4dcc5a520e63ad13fe2604cdbcbbb2612a647410b5ebe0f7bafcce5bc631d5a3`; plan entry starts at frozen plan line 55. The source is a Daksha portrait without Asikni or the Lord; the candidate follows the plan’s distinct Daksha–Asikni encounter with the eight-armed Lord.
- **Reviewed:** 2026-11-30T12:17:54Z.
- **Anatomy:** Daksha and Asikni each read as one connected two-armed, two-legged adult. Vishnu has exactly eight attached arms. No duplicated or fused person, malformed face, or cut-off focal extremity is visible.
- **Faces:** Daksha’s and Asikni’s faces are distinct and legible; neither is malformed. The Lord’s single face is proportionate.
- **Hands / feet:** The three clearly open Vishnu palms each show five digits; his attribute/grasping hands remain attached. Daksha’s and Asikni’s joined hands each show five fingers per hand. Both pairs of their visible feet show five toes per foot; the Lord’s two feet show five toes each.
- **Clothing / cast:** Both humans are modestly dressed in cream/ochre traditional clothing. Their ornaments are restrained. The cast includes the required bride, devotee and Lord.
- **Text / signature artifacts:** No readable text, signature or watermark appears in the foliage, ground, river or corners.
- **Scene / reference fidelity:** The quiet grove, boon gesture and bride match the Sanskrit-led plan. The photo’s disclosed omission of Asikni and the Lord is context only; the candidate supplies both.
- **Character / deity contract:** Daksha’s skin-only patch at (430,420), 80×80 px, measured median R=212, B=44, R−B=168; it visibly reads orange/copper, outside the allowed range. Asikni’s arm patch at (275,500), 35×35 px, measured R=250, B=123, R−B=127; the patch is within the numeric guide, but her exposed skin still reads saturated orange in the full image. The Lord is muted indigo, with the planned eight arms and restrained crown.
- **Verdict: needs-fix.** The orange/copper human skin is prominent at full-image size, especially Daksha’s face, chest and limbs.

### Stanza 4 — landscape candidate-v005

- **Candidate / exact SHA-256:** `artifacts/d023/s004/landscape/candidate-v005.png` — `5726706b43f916f54d8551c399c9c47eba161ca513dbb4378652200eced758a6` (verified OK).
- **Reference:** `intake/D023/004.jpg`, map hash `25d3f1e92750814e6921cde78b6e569dc45298037f547739566f7e34d1dba3ef`; plan entry starts at line 191. The reference is a grief scene; the mural appropriately avoids showing a dead child or violence.
- **Reviewed:** 2026-11-30T12:18:04Z.
- **Anatomy:** Chitraketu has one head, two attached arms and legs; the queen and sage also have connected, ordinary proportions. No fused or duplicated person is visible. The empty cradle is distinct from the draped figures.
- **Faces:** Faces are sorrowful but readable. Chitraketu’s face at roughly x=875–1030, y=190–350 has a loose, fuller hair/beard silhouette and heavier face than the clean-cheeked tied-hair Chitraketu in S005–S010; this is visible continuity drift against the character sheet’s same-face requirement.
- **Hands / feet:** Angirasa’s open hand at x=415–500, y=310–385 shows five digits. Chitraketu’s hand at his brow and hand on his knee are attached; the queen’s hands remain connected while holding cloth. Their feet are covered by the seated garments and are not cut off by the frame.
- **Clothing / cast:** Traditional clothing is modest. Chitraketu’s bare upper torso is ordinary dress. The queen, king, sage and background household figures match the grieving household scene.
- **Text / signature artifacts:** No text, signature or watermark is visible in the floor, drapery or corner regions.
- **Scene / reference fidelity:** Grief, the empty cradle, queen and small sage presence match the plan; the photo’s more literal dead-child depiction is not repeated.
- **Character / deity contract:** Chitraketu’s skin patch at (880,440), 90×90 px, measured R=198, B=36, R−B=162; it reads orange/copper. The queen’s upper-arm patch at (560,420), 50×50 px, measured R=168, B=41, R−B=127; Angirasa’s arm patch at (120,390), 50×50 px, measured R=199, B=40, R−B=159. The bright central ornament on Chitraketu’s restrained ochre crown is part of the crown; no separate forehead stroke is clearly distinguishable at native size.
- **Verdict: needs-fix.** Chitraketu’s orange/copper skin is prominent and his facial/hair treatment drifts from the recurring S005–S010 identity.

### Stanza 5 — landscape candidate-v005

- **Candidate / exact SHA-256:** `artifacts/d023/s005/landscape/candidate-v005.png` — `2b71736dd4d228d0bf75fd6ab7cf79a48a0ba7c7439c1447461a88a2ef2751f6` (verified OK).
- **Reference:** `intake/D023/005.jpg`, map hash `cea267e37559c10a12770f3ce5f37e337e03a297d4f16a0121f38f1a0d87f06c`; plan entry starts at line 234. The candidate adds the plan’s subtle soul form above the empty cradle, rather than reproducing the photo’s crowd and glow.
- **Reviewed:** 2026-11-30T12:18:16Z.
- **Anatomy:** Narada, Angirasa and Chitraketu each have one head and two attached arms. The small soul-form’s digits are too small to resolve at the image’s pixel size; no visible defect at that scale. No duplicated body or clipped focal limb appears.
- **Faces:** The three adult faces are distinct and intact. Chitraketu’s tied hair and moustache remain recognizable, although his cleaner, rounder profile contrasts with S004’s loose fuller hair and heavier face.
- **Hands / feet:** Narada’s two open gestures and Angirasa’s two open gestures each show five digits per hand. Chitraketu’s joined hands show five fingers per hand. The seated figures’ feet are covered; no main foot is cropped.
- **Clothing / cast:** Sage and royal clothing is modest. The soul is a separate, subtle, non-graphic figure; the required Narada, Angirasa and Chitraketu are present.
- **Text / signature artifacts:** No letters, signature or watermark are visible in the dark wall, floor or borders of the frame.
- **Scene / reference fidelity:** The soul’s question is conveyed without speech text, and the empty cradle preserves the planned restraint. It follows the mapped #5 event.
- **Character / deity contract:** Chitraketu’s skin-only patch at (1340,430), 75×75 px, measured R=215, B=41, R−B=174; Narada’s patch at (95,520), 50×50 px, measured R=218, B=42, R−B=176; Angirasa’s patch at (500,360), 50×50 px, measured R=208, B=39, R−B=169. All three read orange/copper rather than warm brown. Chitraketu’s simple headband/circlet is not a tall tiered crown.
- **Verdict: needs-fix.** The main figures’ large exposed skin areas visibly read orange/copper, with measured differences above the captain’s 145 ceiling.

### Stanza 6 — landscape candidate-v005

- **Candidate / exact SHA-256:** `artifacts/d023/s006/landscape/candidate-v005.png` — `61334565043d7b6de07191b2e8186e39f2c25fd7e4c1aa378735bd6946743404` (verified OK).
- **Reference:** `intake/D023/006.jpg`, map hash `d402db0f9b24f6b8b701b5a0411a954ad34e8ad839423df9062d184a88bde159`; plan entry starts at line 278. The mural uses the planned Shesha-resting Lord, Narada and Chitraketu, plus a small celestial procession.
- **Reviewed:** 2026-11-30T12:18:25Z.
- **Anatomy:** Narada and Chitraketu each have two attached arms; the reclining Lord has two arms and a connected body. The separate Shesha couch has a coherent continuous coil and orderly hood fan. Tiny procession figures have details too small to resolve; nothing visible at that scale is wrong.
- **Faces:** The main faces are readable and not malformed. Chitraketu’s curled moustache and dark wavy hair are recognizable, but his head and regal decoration differ from the simpler S005 portrayal.
- **Hands / feet:** Narada’s open teaching hand shows five digits; Chitraketu’s joined hands show five per hand. The reclining Lord’s visible resting hand is five-fingered, and his visible foot shows five toes. Small airborne figures’ digits are unresolvable at this scale.
- **Clothing / cast:** Traditional garments are modest. Chitraketu wears a conspicuously tall, tiered crown with multiple jeweled bands at x≈480–615, y≈345–445, despite the plan’s devotional (not royal) moment and the restrained-crown character contract. The Narada, devotee and Lord cast is present.
- **Text / signature artifacts:** No readable text, signature or watermark is visible among the foliage, water or corners.
- **Scene / reference fidelity:** The instruction/adoration tableau and celestial procession satisfy the planned scene; the mapped photo is used as context.
- **Character / deity contract:** Chitraketu’s exposed arm patch at (520,500), 75×75 px, measured R=183, B=38, R−B=145; Narada’s patch at (90,440), 50×50 px, measured R=193, B=42, R−B=151. Both read orange/copper, including Chitraketu at the allowed upper edge. The Lord’s skin is the expected deep blue.
- **Verdict: needs-fix.** The devotional scene gives Chitraketu an unmistakably tiered royal crown and orange/copper skin.

### Stanza 7 — landscape candidate-v007

- **Candidate / exact SHA-256:** `artifacts/d023/s007/landscape/candidate-v007.png` — `fdaca3ed876cb23c8e8092fd4293fc9277e8dfcb4390820be66c6cd76fae4874` (verified OK).
- **Reference:** `intake/D023/007.jpg`, map hash `aa1efcb4035986b2dac5d0b947a4e1843023920cee8836f8cdcf3fffb61fd4fb`; plan entry starts at line 323. The source’s four-armed Lord is the disclosed mismatch. The candidate instead depicts the planned lotus-white, thousand-headed Shesha manifestation.
- **Reviewed:** 2026-11-30T12:18:36Z.
- **Anatomy:** Chitraketu and the Siddhas have ordinary two-armed bodies. The Lord is represented by one connected white serpent body with an orderly many-hood fan; the humanlike face is integrated into that manifestation rather than shown as a second blue Lord. No malformed or fused human is apparent.
- **Faces:** Chitraketu’s profile is legible; the white Lord’s face is proportionate. The many small serpent faces are intentional heads, not duplicate people.
- **Hands / feet:** Chitraketu’s joined hands have five fingers per hand; one seated foot is visible with five toes, while the other is tucked under the garment. The Siddhas’ small joined hands and feet are too small to resolve; no visible error at that scale.
- **Clothing / cast:** The foreground devotee wears a tall, tiered crown at x≈425–550, y≈375–485, beyond the restrained matte-ochre crown allowed for Chitraketu. The Siddhas are distinct and modestly dressed.
- **Text / signature artifacts:** No readable text, signature or watermark appears in the forest, soil or corners.
- **Scene / reference fidelity:** The image clearly follows the white Shesha form and praising Siddhas required by the stanza, correcting the disclosed photo mismatch.
- **Character / deity contract:** Chitraketu’s shoulder patch at (450,580), 75×75 px, measured R=201, B=38, R−B=163 and visibly reads orange/copper. The deity is lotus-white as required; the crown is a clear character-contract departure.
- **Verdict: needs-fix.** The protagonist’s tiered crown and orange/copper skin are visible at full-image size.

### Stanza 8 — landscape candidate-v004

- **Candidate / exact SHA-256:** `artifacts/d023/s008/landscape/candidate-v004.png` — `00861564a7c7f40bbe6b25f3024ce7195ca7e41b31dae51b9da281fec5dd80b0` (verified OK).
- **Reference:** `intake/D023/008.jpg`, map hash `791e113cf80fbe195b48ef893b79929466bbdd8896763b6f4d937f733e804371`; plan entry starts at line 367. The captioned source omits the celestial women; the candidate includes them as required by the Sanskrit and plan.
- **Reviewed:** 2026-11-30T12:18:48Z.
- **Anatomy:** Chitraketu and the two adult celestial women have connected limbs and coherent seated bodies. Hands on the veena and drum are attached to the correct figures. No fused person or malformed face is visible.
- **Faces:** The three faces are intact and separate. Chitraketu is recognizable through his moustache and dark wavy hair; his closed eyes suit the singing scene.
- **Hands / feet:** The instrument-playing hands are small but visible; their fingers do not show extra or fused digits. The adults’ feet are covered by their seated garments, not clipped by the frame.
- **Clothing / cast:** The women wear modest saris and have restrained ornaments. Chitraketu wears a highly ornate, raised ochre-gold headpiece with clustered jewels at x≈535–685, y≈105–235; it exceeds the restrained crown allowed for the king and is especially prominent in this non-royal travel scene.
- **Text / signature artifacts:** No letters or signature are visible in the sky, cloud bands, conveyance, terrain or corners.
- **Scene / reference fidelity:** The celestial conveyance, musical praise and two women meet the plan. Cloud cities and the swan-shaped conveyance are decorative context, not a missing scene element.
- **Character / deity contract:** Chitraketu’s arm patch at (630,350), 75×75 px, measured R=188, B=38, R−B=150; the left woman’s patch at (350,330), 50×50 px, measured R=200, B=33, R−B=167; the right woman’s patch at (1000,330), 50×50 px, measured R=195, B=44, R−B=151. All visibly read orange/copper rather than warm brown.
- **Verdict: needs-fix.** The orange/copper skin and prominent elaborate crown breach the character contract.

### Stanza 9 — landscape candidate-v005

- **Candidate / exact SHA-256:** `artifacts/d023/s009/landscape/candidate-v005.png` — `a0cfdeba87ea4c8a08db79e3f921768f7f14173851f543a3da2e4d17275cb4ad` (verified OK).
- **Reference:** `intake/D023/009.jpg`, map hash `2073757efa6a0fc79481a77b11df2de584c5d9859b866aa469a640717227cd2a`; plan entry starts at line 410. The photo includes Shiva, Uma and sages but not Chitraketu; the candidate follows the plan by adding his approach and Uma’s curse gesture.
- **Reviewed:** 2026-11-30T12:18:58Z.
- **Anatomy:** Chitraketu, Shiva and Uma each have one head and two attached arms; the seated sages are separate. No accidental duplication or fused bodies appear.
- **Faces:** Main faces are cleanly outlined and intact. Shiva’s pale blue-grey deity color is distinct from the warm-brown humans.
- **Hands / feet:** Chitraketu’s two open gestures each show five digits; Uma’s raised palm shows five. Shiva and Uma’s visible feet each show five toes; Chitraketu’s visible foot shows five toes. Fine digits on the small sages are too small to resolve and show no visible error.
- **Clothing / cast:** Shiva’s tiger-pattern cloth, Uma’s maroon sari and the sages’ simple ascetic garments are modest. Shiva’s three horizontal forehead strokes and central fleck at about x=1340–1390, y=155–190, and Uma’s central forehead dot at about x=1140–1170, y=160–185, are visible marks not disclosed in this plan or either character contract. They are reportable under the review’s explicit forehead-mark rule.
- **Text / signature artifacts:** No text, signature or watermark appears in the mountain, foliage, rocks or corners.
- **Scene / reference fidelity:** Shiva seated with Uma, the sages and Chitraketu’s address match the plan’s correction of the caption’s mistaken claim that he mocked Uma. Uma’s raised hand signals the curse.
- **Character / deity contract:** Chitraketu’s skin patch at (320,420), 75×75 px, measured R=176, B=40, R−B=136; it reads warm brown and is within the captain’s allowance. Uma’s patch at (1160,250), 50×50 px, measured R=215, B=56, R−B=159; it reads orange/copper, above the ceiling. Shiva’s hair/crescent and blue-grey skin follow his appearance contract, but the forehead strokes are undisclosed.
- **Verdict: needs-fix.** Uma’s orange/copper skin and both characters’ undisclosed forehead marks are clearly visible; the Chitraketu patch itself passes the warm-brown test.

### Stanza 10 — landscape candidate-v005

- **Candidate / exact SHA-256:** `artifacts/d023/s010/landscape/candidate-v005.png` — `5029ee738054f1b490371945a1c9334f53083effb2774fb17f5969938c16e0d9` (verified OK).
- **Reference:** `intake/D023/010.jpg`, map hash `8115f7fd07688f97710576b35c1cb69acc4dc6df750714cffc8d0e55f4a44779`; plan entry starts at line 455. The source is a monstrous battle image and omits the teaching exchange; the candidate uses the planned non-graphic pause between Vritrasura and Indra.
- **Reviewed:** 2026-11-30T12:19:10Z.
- **Anatomy:** Vritrasura and Indra each have one head, two arms and two legs. The open hand and folded gesture are connected. Background soldiers are miniature; their digits are too small to resolve and no visible limb error appears. No distorted asura anatomy or gore is present.
- **Faces:** Vritrasura’s profile, wavy hair and moustache remain recognizable as the transformed Chitraketu; Indra’s face is distinct and proportionate.
- **Hands / feet:** Vritrasura’s open teaching hand shows five digits; his hand against his chest has five visible digits. His visible foot has five toes. Indra’s joined hands show five fingers per hand; his rear foot is partly hidden by clothing, not cut by the frame.
- **Clothing / cast:** Both main figures wear modest traditional garments. Vritrasura has a maroon wrap and ochre/cream cloth; there is no palace-like crown. The small deva/asura groups are distinct.
- **Text / signature artifacts:** No text, signature or watermark appears in the sky, battlefield ground or corners.
- **Scene / reference fidelity:** The quiet, devotional exchange amid the battle and background armies follow the stanza and plan; the photo mismatch is disclosed and corrected.
- **Character / deity contract:** Vritrasura’s skin-only arm patch at (500,390), 75×75 px, measured R=144, B=33, R−B=111; it visibly reads warm brown and is within target. Indra’s upper-arm patch at (1280,410), 40×40 px, measured R=208, B=28, R−B=180; it reads orange/copper. A bright white U-shaped forehead mark at about x=400–435, y=90–135 is clearly visible on Vritrasura. The plan and character sheets do not disclose it; the Krishna-only namam exception does not apply.
- **Verdict: needs-fix.** The oversized white U-shaped forehead mark on Vritrasura and Indra’s orange/copper skin are viewer-visible defects.

### Stanza 11 — landscape candidate-v005

- **Candidate / exact SHA-256:** `artifacts/d023/s011/landscape/candidate-v005.png` — `f329898b875855a1ca672db5a6bf89eb69324e15ffb0bfd20c32c2f013ab7209` (verified OK).
- **Reference:** `intake/D023/011.jpg`, map hash `6da29df0748f12a3a3e09fc3ea74b3f5070d9afd1518291056a7c8506010c0db`; plan entry starts at line 500. The mapped picture is a celestial chariot without Diti’s vow or the Maruts’ friendship; the candidate depicts both planned elements.
- **Reviewed:** 2026-11-30T12:19:25Z.
- **Anatomy:** Diti, Indra and the three young Maruts each have one head and two connected arms and legs. The central man’s shoulder-touch and lower open gesture are two attached arms, not an extra limb. No fused bodies or duplicated faces appear.
- **Faces:** Diti’s praying face and the young figures’ faces are distinct and readable. No malformed face is visible.
- **Hands / feet:** Diti’s joined hands show five fingers on each hand. Indra’s open lower hand shows five digits; his other hand rests on the youth’s shoulder. The central Marut’s joined hands show five per hand. The visible bare feet of Diti and the main standing figures show five toes each; the lifted foot is naturally posed, and smaller toe details remain legible without an extra digit.
- **Clothing / cast:** Diti’s sari is modest and sober, with restrained ornaments. The modest ochre headband on Indra is not an elaborate tiered crown. The young Maruts stand in a friendly group beside him.
- **Text / signature artifacts:** No letters, watermark or signature appear in the hut, altar, ground, river or corners.
- **Scene / reference fidelity:** Diti’s prayer and the calm alliance with Indra communicate the reversed outcome specified in the plan; no childbirth or violence is shown.
- **Character / deity contract:** Diti’s arm patch at (235,460), 75×75 px, measured R=197, B=36, R−B=161; Indra’s patch at (650,360), 50×50 px, measured R=187, B=31, R−B=156; and a Marut patch at (900,360), 50×50 px, measured R=188, B=30, R−B=158. The named and young figures visibly read orange/copper, not warm brown.
- **Verdict: needs-fix.** Diti and the central cast have prominent orange/copper skin, exceeding the character contract.

## Overall recommendation and approval state

All nine exact candidate versions need-fix; none is an uncertain or passing review. Repaint the identified skin tones, remove the uncontracted marks, reduce Chitraketu’s crowns in S006–S008, and align the S004 face with the recurring S005–S010 identity. Re-review any replacement as a new version bound to its own checksum and the same frozen contract bytes. The source photographs’ disclosed scene differences are present and were judged against the plan in each entry. No captain call was created by this review: recommendations are clear work items, and the pending captain art approval is only the standing approval state. All artwork remains unapproved.

Captain-call inventory for this review: **empty**.
