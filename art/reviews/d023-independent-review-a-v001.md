# D023 landscape candidate review

## Scope and method

I independently reviewed the 11 selected landscape candidates against the frozen D023 plan, the listed character and series contracts, the mapped numbered intake photos, and the canonical stanza source file. Each candidate was opened individually at native size and in a manually produced left/right crop. The crops are scratch-only files under this worktree at `.review-scratch/sNNN-left.png` and `.review-scratch/sNNN-right.png`; source candidates and reference photos were read only. I also checked the corresponding numbered OneDrive photos; their SHA-256 values match the intake copies exactly. No image, candidate, master, source text, project file, review record, or approval manifest was changed.

Commands/evidence: `sha256sum -c '/home/gehariharan/firstmate-narayaneeyam-mate/data/d023-review-a/expected.sha256'` returned `OK` for all 11 candidate files, both source mapping files, and every frozen contract listed below. Candidate dimensions were read with `identify`; all are 1670–1672 × 941–942 pixels. The manually cropped detail views were produced with `magick <candidate> -crop 836x941+0+0` and `-crop 836x941+836+0`, with explicit scratch output paths. Skin measurements used ImageMagick channel medians on a 25×25-pixel skin-only patch at the listed candidate coordinate: `magick <file> -crop 25x25+X+Y +repage -channel R/B -separate -format '%[fx:median*255]' info:`; R−B is the rounded red median minus blue median. Patch coordinates and values are recorded per image below. The reported inspection time for each image is when its final focused crop was inspected.

The plan entries used are the frozen `art/plans/d023.json` stanza entries at lines 55, 99, 144, 191, 234, 278, 323, 367, 410, 455, and 500. Corresponding Sanskrit/caption stanza entries in `content/daskams/d023.json` begin at lines 16, 33, 50, 67, 84, 101, 118, 135, 152, 169, and 186. The reference mapping is `content/sources/d023/reference-map.json`; preserved captions are `intake/D023/photo-captions.txt`.

## Hashes of inputs reviewed

Frozen review contract files (actual SHA-256; each matched the task’s expected value):

| Contract file | SHA-256 |
|---|---|
| `art/plans/d023.json` | `c0111f229a9001b3a1b4d846febe2398864b6bc6ec001d4c13d7c1696e7cac28` |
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

Additional source hashes: `content/sources/d023/reference-map.json` `ac3d0955405b10baa82ae7285d52c17b383b887864a8ac30da6da745c0788355`; `intake/D023/photo-captions.txt` `66a0b0251001fbf969dcb916b277bab3163f6b518a3c8b5ea24985412a2ba356`.

## Per-candidate findings

### Stanza 1 — v003

- **Exact candidate:** `artifacts/d023/s001/landscape/candidate-v003.png` — SHA-256 `66cf5940a2c5846975cc23c2986e1ab820d231abd035adf2943877b73139d915`; 1672×941. **Inspected:** 2026-11-30T11:16:16Z.
- **Anatomy:** Daksha and Asikni each have one head, two attached arms and two legs. Vishnu has exactly eight attached arms, as required by the S001 plan; the layered arm positions and attribute attachments read coherently. No fused or duplicated person.
- **Faces / hands / feet:** Faces are legible. The visible open hands show five fingers each; the joined hands are coherent. All visible feet show five toes each. No malformed face or cut-off focal extremity.
- **Clothing and cast:** Asikni’s muted sari is modest; Daksha’s bare upper torso is ordinary traditional dress. Vishnu’s ochre ornament is painted flat, though its density is high. Skin-only medians: Daksha at (430,400), RGB median 176/98/42, R−B **134**; Asikni at (230,420), 173/96/37, R−B **136**. Both read warm brown at full size, not orange. Vishnu’s skin is bright cobalt/royal blue across the torso (approximately x960–1160, y240–520), not the contract’s deep muted indigo-blue.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark in the candidate.
- **Scene/reference fidelity:** Daksha and Asikni face the eight-armed Lord in a grove, with boon shown by gesture. Photo 001 shows Daksha alone and omits Asikni and the Lord; this deviation is explicitly disclosed in the plan, and the candidate follows the planned scene rather than copying the photo.
- **Character/deity contract:** The tiny colored forehead mark on Vishnu (approximately x1030–1050, y115–140) is not disclosed by the plan or character contract. The cobalt skin also fails the stated deity color contract. These are visible at the focused crop.
- **Verdict: needs-fix.** Correct Vishnu’s skin toward muted indigo and remove the undisclosed forehead mark.

### Stanza 2 — v003

- **Exact candidate:** `artifacts/d023/s002/landscape/candidate-v003.png` — SHA-256 `ecd1194812d245a0a7365875f545cfd4f8516366f992be83d98eeeb7ce7745d8`; 1672×941. **Inspected:** 2026-11-30T11:16:24Z.
- **Anatomy:** Daksha and Narada are distinct, naturally proportioned foreground figures. The departing sons are small figures; their digits are too small to resolve at native size, with no visible error at that scale. No extra or fused limbs.
- **Faces / hands / feet:** Main faces are clear and distinct. Daksha’s pointing hand shows five fingers; his other hand is closed. Narada’s joined hands are coherent. Visible main-figure feet show five toes. The sage group has no malformed faces or bodies.
- **Clothing and cast:** Daksha’s bare upper torso is ordinary traditional dress. Narada’s cream/ochre clothing, veena, and garland fit the sage role; the three foreground sages are distinct enough in hair/beards and pose. Skin-only medians: Daksha at (470,360), RGB 174/92/35, R−B **139**; Narada at (1300,450), 152/87/22, R−B **130**. Both read warm brown. The palette is saturated, but matte with drawn contours rather than glossy.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** Narada and Daksha speak in the foreground while a small group of sons departs; the curse/wandering theme is suggested without crowd clutter. Both mapped photos 002 and 002-2 were inspected; they are contextual depictions of Narada and his teaching, as disclosed in the plan.
- **Character/deity contract:** No uncontracted forehead mark, excessive crown, or other visible identity-contract departure.
- **Verdict: pass.**

### Stanza 3 — v003

- **Exact candidate:** `artifacts/d023/s003/landscape/candidate-v003.png` — SHA-256 `8116f74d8c6c0cdba6cf9715aeadf20d08436c6ce1929d1cd345656d578d0a25`; 1672×941. **Inspected:** 2026-11-30T11:16:35Z.
- **Anatomy:** Five distinct daughter figures, one seated Indra, one seated human Vishvarupa, and two small distant Asuras are present. The Asuras’ digits are too small to resolve, with no visible error at that scale. Main figures have two attached arms and ordinary proportions.
- **Faces / hands / feet:** Vishvarupa’s face is clear and his forehead is unmarked. His open teaching hand shows five fingers and his resting hand is intact. Indra’s joined hands and visible foot show five digits/toes. No malformed or cloned daughter faces at the visible scale.
- **Clothing and cast:** Vishvarupa wears simple cream ritual clothing and a sacred thread, without crown or Shiva marks. Indra’s crown is low and matte rather than tiered; dress is cream/ochre. Skin-only medians: Vishvarupa at (1280,440), RGB 171/95/37, R−B **134**; Indra at (450,500), 162/90/36, R−B **126**. Both read warm brown.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** The daughters, teacher-student exchange, and distant battlefield figures are present. Both mapped photos 003 and 003-2 were inspected. The plan explicitly says the primary multi-form Lord and the extra battle image do not depict Vishvarupa teaching Indra; this disclosed deviation is present, and the candidate follows the canonical scene instead.
- **Character/deity contract:** Vishvarupa is human, distinct from Shiva and the cosmic Vishvarupa, and has an unmarked forehead. No contract breach observed. Matte earth colors are vivid but not glossy or pastel.
- **Verdict: pass.**

### Stanza 4 — v003

- **Exact candidate:** `artifacts/d023/s004/landscape/candidate-v003.png` — SHA-256 `078b67dd22a16a8103959219b53a5c00012add4e690692f6e72d4360af0477d0`; 1670×942. **Inspected:** 2026-11-30T11:16:43Z.
- **Anatomy:** The king, queen, and sage have connected limbs and natural proportions. Visible open hands and exposed toes show five digits each. The empty cradle contains no body; no violence is depicted.
- **Faces / hands / feet:** Grief is legible in Chitraketu and the first queen. The three women behind the king have very similar faces and matching flowered hair; at full size they read as repeated faces in the group (approximately x1285–1640, y55–700), not merely small indistinct figures.
- **Clothing and cast:** The queen is modestly dressed. Chitraketu’s tall, multi-row jeweled crown and layered necklaces (approximately x925–1110, y175–300; chest x1080–1290, y340–560) are palace-like regalia, beyond the restrained matte ochre crown allowed by his contract. Skin-only median for Chitraketu at (1210,440): RGB 172/95/43, R−B **129**; visibly warm brown.
- **Text/signature artifacts:** No readable words or signature. The thin wall frieze has small glyph-like marks but they do not resolve as readable text at native size.
- **Scene/reference fidelity:** The palace chamber, grieving couple, small Angirasa presence, and empty cradle match the plan. Photo 004 shows a dead child; the plan explicitly prohibits depicting that body, and the candidate correctly omits it.
- **Character/deity contract:** The repeated-looking background faces and Chitraketu’s elaborate crown are noticeable departures from the no-duplicate and restrained-crown requirements.
- **Verdict: needs-fix.** Replace the repeated background faces with distinct figures and simplify Chitraketu’s crown/ornament.

### Stanza 5 — v004

- **Exact candidate:** `artifacts/d023/s005/landscape/candidate-v004.png` — SHA-256 `6c1db90253a479ed10ba9bc73400369f292cc4043c1ad2f7693bef0a3fad63ff`; 1672×941. **Inspected:** 2026-11-30T11:16:56Z.
- **Anatomy:** Narada, Angirasa, and Chitraketu have connected, naturally proportioned bodies. Visible open hands show five fingers; Chitraketu’s joined hands are intact. The soul is small, serene, and non-graphic; its digits are too small to resolve, with no visible error at that scale.
- **Faces / hands / feet:** Main faces are legible. A conspicuous white U-shaped forehead mark appears on Narada (approximately x185–210, y285–330) and another on Angirasa (approximately x585–625, y175–220). Neither character contract nor the stanza plan discloses these marks. The small soul’s face is calm, with no malformed features.
- **Clothing and cast:** The soul form is separate from the figures and cradle. Chitraketu wears a tall, heavily jeweled crown (approximately x1330–1515, y185–300), beyond his restrained-crown contract. Skin-only median for Chitraketu at (1400,520): RGB 179/94/44, R−B **135**; it reads warm brown.
- **Text/signature artifacts:** No readable text, signature, logo, or watermark; no written speech.
- **Scene/reference fidelity:** Narada and Angirasa present the soul above an empty cradle while the king responds. The mapped photo 005 shows the deathbed scene; this candidate follows the plan’s non-graphic soul and empty-cradle treatment.
- **Character/deity contract:** The two uncontracted forehead marks and the elaborate crown are visible contract violations.
- **Verdict: needs-fix.** Remove the marks and simplify Chitraketu’s crown.

### Stanza 6 — v003

- **Exact candidate:** `artifacts/d023/s006/landscape/candidate-v003.png` — SHA-256 `459057081ffefc7d7ef30888ff33ba8e57a06cded493b76db7fbb90827373c5f`; 1672×941. **Inspected:** 2026-11-30T11:17:10Z.
- **Anatomy:** Narada and Chitraketu each have two attached arms; the reclining Lord and the continuous Adishesha couch read as coherent. The celestial procession is miniature; its digits are too small to resolve, with no visible error at that scale.
- **Faces / hands / feet:** Narada’s open teaching hand shows five fingers; Chitraketu’s joined hands show five digits per hand. Visible main feet show five toes. Main faces are intact.
- **Clothing and cast:** Chitraketu is clean-shaven and noticeably youthful here, unlike the mature, mustached Chitraketu shown in S004 and S005 (and again in S009/S010); his face does not remain recognizable across the required sequence. Skin-only median for Chitraketu at (600,500): RGB 179/101/43, R−B **136**; it reads warm brown. The Lord’s blue is saturated but remains a deep blue; the serpent hoods are orderly and the small procession does not obscure the scene.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** Narada instructs the praying Chitraketu before the Lord resting on Shesha; the small celestial procession suggests the Vidyadhara leadership. This is consistent with the plan and the stanza; the contextual photo does not control the deity form.
- **Character/deity contract:** The identity shift from mature Chitraketu to a youthful clean-shaven figure is visible against the sequence continuity requirement. No other major contract defect observed.
- **Verdict: needs-fix.** Restore the mature Chitraketu face/identity from the neighboring D023 scenes.

### Stanza 7 — v003

- **Exact candidate:** `artifacts/d023/s007/landscape/candidate-v003.png` — SHA-256 `aff3e0747f3192577719dab6e5fac6b967fc34f9b0b4cb51056f5cff85593130`; 1670×941. **Inspected:** 2026-11-30T11:17:18Z.
- **Anatomy:** The Lord is one connected white serpent manifestation with an orderly, many-hooded fan; the numerous repeated cobra heads are intentional and not duplicate people. Chitraketu and the Siddhas have natural connected bodies. Chitraketu’s joined hands and visible toes show five digits; the Siddhas are small and their digits are not resolved, with no visible error at that scale.
- **Faces / hands / feet:** The central divine face is coherent. A bright orange U-shaped forehead mark is visible on it (approximately x840–880, y300–340); this mark is not disclosed by the S007 scene plan or character contract.
- **Clothing and cast:** The serpent form is lotus-white, not a separate couch beneath an indigo humanoid Vishnu. Chitraketu is mustached and reads as the same mature devotee seen in S004/S005. Skin-only median for Chitraketu at (480,570): RGB 179/91/39, R−B **140**; visibly brown, within the captain’s upper tolerance.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** The many-hooded white Ananta/Shesha form and small praising Siddha group follow the plan. Photo 007 depicts a four-armed seated Lord; the plan discloses that mismatch and requires the white thousand-headed form. The candidate follows the disclosed plan.
- **Character/deity contract:** The uncontracted forehead mark is a visible character-contract departure. The large fan is intentional multi-headed iconography, not malformed anatomy.
- **Verdict: needs-fix.** Remove the undisclosed forehead mark.

### Stanza 8 — v003

- **Exact candidate:** `artifacts/d023/s008/landscape/candidate-v003.png` — SHA-256 `9111ed122e6610d12c195a92debfabc7da6360c8e2bbaaa2766e4dc5e96b2334`; 1670×941. **Inspected:** 2026-11-30T11:17:25Z.
- **Anatomy:** Chitraketu and the two celestial women have two attached arms and legs with natural proportions. Their visible hands on the veena, cymbals, and drum are coherent; the small instrument-hand digits are not all individually resolvable, with no visible error at the candidate’s native size. No exposed feet or cut-off focal extremities.
- **Faces / hands / feet:** Faces are distinct and intact; no duplicate women. Chitraketu’s face is clean-shaven and youthful relative to the mature mustached identity in S004/S005/S007/S009, making the recurring-character change visible in the sequence.
- **Clothing and cast:** Clothing is modest and the celestial conveyance is not sexualized. Chitraketu’s skin-only median at (680,400) is RGB 167/90/49, R−B **118**, visibly warm brown. Painted ochre ornament is matte; the carved conveyance is ornate but not metallic or glossy.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** Chitraketu travels through a shallow sequence of worlds and sings with a small group of celestial women. Photo 008 is contextual; the candidate follows the plan’s travel scene.
- **Character/deity contract:** The clean-shaven youthful face does not preserve the mature, mustached Chitraketu identity shown in the neighboring D023 scenes.
- **Verdict: needs-fix.** Restore the recurring Chitraketu identity.

### Stanza 9 — v002

- **Exact candidate:** `artifacts/d023/s009/landscape/candidate-v002.png` — SHA-256 `5ca7fac98bab2436d2de2f4dff04c9a8677bac9472bd47ac3de5d755c4ee1fa0`; 1672×941. **Inspected:** 2026-11-30T11:17:32Z.
- **Anatomy:** Shiva and Uma each have one head and two connected arms; Chitraketu and the sages are also proportionate. The visible open hands show five fingers and the exposed feet show five toes; no fused limbs or malformed faces.
- **Faces / hands / feet:** Shiva’s ash-pale blue-grey skin, crescent, and tripundra read as ordinary Shiva iconography. Uma’s raised hand conveys the curse; her other hand rests naturally. Chitraketu’s address is legible and not cut off.
- **Clothing and cast:** Traditional clothing is modest. Chitraketu’s tall, elaborate gold crown and layered jewelry (approximately x275–410, y145–300; chest x310–440, y300–430) exceed the restrained matte ochre crown allowed by his contract. Skin-only medians: Chitraketu at (410,400), RGB 135/63/13, R−B **122**; Uma at (1100,490), 152/50/37, R−B **115**. Both read brown.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** Shiva is seated with Uma on his lap; Chitraketu addresses them and Uma raises her hand to curse him. The photo caption says Chitraketu mocked Uma, while the plan discloses that Sanskrit names Shiva as the one mocked; the disclosed deviation is present, and the candidate follows the plan’s Shiva/Uma scene.
- **Character/deity contract:** The oversized crown is beyond the restrained-crown contract. Shiva’s traditional crescent and tripundra are ordinary iconography; no other undisclosed face mark observed.
- **Verdict: needs-fix.** Reduce Chitraketu’s crown and jewelry to the restrained contract.

### Stanza 10 — v004

- **Exact candidate:** `artifacts/d023/s010/landscape/candidate-v004.png` — SHA-256 `c020c5e07d02b83b2e8a75143122a1b90652d8e15f8d726277d3134c765621ef`; 1672×941. **Inspected:** 2026-11-30T11:17:42Z.
- **Anatomy:** Vritrasura and Indra each have one head, two attached arms, and natural adult proportions. The small background devas/asuras are miniatures; fine digits are not resolvable, with no visible defect at that scale. Main open hand and both exposed feet on each focal figure show five fingers/toes.
- **Faces / hands / feet:** Faces are distinct and intact; the exchange reads as calm devotion amid combat. No gore or cut-off extremity.
- **Clothing and cast:** Vritrasura has a large jeweled crown, heavy ornaments, and broad armlets (approximately x330–510, y15–145; chest x330–530, y205–390), beyond the muted maroon/ochre armor-cloth contract. Indra wears a conspicuously tall tiered crown (approximately x1240–1370, y100–235), despite the modest low-crown contract. Skin-only medians: Vritrasura at (430,320), RGB 178/94/40, R−B **138**; Indra at (1260,350), 188/105/46, R−B **142**. Both read warm brown, within the captain’s upper tolerance.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** The encounter is paused and non-graphic, with a devotional gesture and distinct small background groups. Photo 010 is a violent demon image; this disclosed contextual mismatch is present, and the candidate follows the plan’s non-graphic scene.
- **Character/deity contract:** Both the Vritrasura regalia and Indra’s tiered crown are clear contract violations.
- **Verdict: needs-fix.** Remove the palace-like regalia and give Indra the modest low matte ochre crown.

### Stanza 11 — v004

- **Exact candidate:** `artifacts/d023/s011/landscape/candidate-v004.png` — SHA-256 `7d23af26124af3c5d1ccdfd28d9fae0207d0e51cb73f32ae350f42da47b0a319`; 1672×941. **Inspected:** 2026-11-30T11:17:52Z.
- **Anatomy:** Diti and the central adult (Indra) have two connected arms and natural proportions. Diti’s joined hands and visible foot show five digits/toes; Indra’s hand at his chest and lowered hand show five fingers each, and both feet show five toes. The three young Maruts have no visible malformed limbs.
- **Faces / hands / feet:** The three Maruts at approximately x1000–1610, y190–870 have the same face, hair, headband/crown, and body repeated in a row, with only garment color changed. At full size this reads as cloned people, not distinct young Maruts. Indra’s face is intact.
- **Clothing and cast:** Diti’s cream/deep-maroon sari is modest and fits her prayer scene. Indra’s crown is a tall multi-tiered gold crown (approximately x765–900, y45–180), not a modest ochre crown. Skin-only medians: Diti at (270,470), RGB 188/98/40, R−B **148**; Indra at (800,330), 189/101/41, R−B **148**. Both Diti and Indra exceed the captain’s 145 ceiling; their skin patches read copper-orange.
- **Text/signature artifacts:** None visible.
- **Scene/reference fidelity:** Diti prays at a hermitage and the young Maruts stand with Indra, expressing friendship without childbirth or violence. Photo 011 shows a celestial chariot rather than Diti’s vow or the Maruts; this mismatch is expressly disclosed in the plan, and the candidate follows the stanza.
- **Character/deity contract:** Cloned Marut faces, Indra’s tiered crown, and the R−B 148 copper-orange skin patches on both Diti and Indra violate the visible cast/character rules.
- **Verdict: needs-fix.** Make the Maruts visually distinct, simplify Indra’s crown, and bring both Diti’s and Indra’s skin back within the warm-brown contract.

## Conclusion

Independent exact-checksum review verdicts: **2 pass** (stanzas 2 and 3), **9 needs-fix** (stanzas 1, 4–11). None is marked uncertain. These verdicts are bound to the candidate checksums above and the exact frozen plan/contract hashes above. They are review findings only; all artwork remains unapproved. Captain-call inventory is empty: the pending captain art approval remains the standing state, and this review raises no captain call.
